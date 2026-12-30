import { createServer } from "node:http";
import { readFileSync, writeFileSync, mkdirSync, renameSync, statSync, createReadStream, existsSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { resolve, dirname, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { menuItems } from "../src/data/menu.js";
import { adminCollections } from "../src/data/admin.js";
import { sectionForPath } from "../src/data/routes.js";

const project = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const storeFile = resolve(process.env.BURGERHUT_DATA_FILE || resolve(project, "server/data/records.json"));
const staticRoot = resolve(process.env.BURGERHUT_STATIC_DIR || resolve(project, "dist"));
const publicRoot = resolve(project, "public");
const port = Number(process.env.PORT || 4174);
const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json; charset=utf-8" };

class RequestError extends Error {}
const requireValue = (condition, message) => { if (!condition) throw new RequestError(message); };
function requiredText(value, max, label) {
  requireValue(typeof value === "string" && value.trim().length > 0 && value.trim().length <= max, label + " is required and must be at most " + max + " characters.");
  return value.trim();
}
function emailAddress(value) {
  const email = requiredText(value, 254, "Email");
  requireValue(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), "Enter a valid email address.");
  return email;
}
function validate(collection, data) {
  if (collection === "orders") {
    requireValue(Array.isArray(data.items) && data.items.length > 0 && data.items.length <= menuItems.length, "Your basket must contain at least one burger.");
    const ids = new Set();
    const items = data.items.map(entry => {
      requireValue(entry && typeof entry === "object", "Invalid order item.");
      const product = menuItems.find(item => item.id === entry.id);
      requireValue(product && !ids.has(entry.id) && Number.isInteger(entry.quantity) && entry.quantity >= 1 && entry.quantity <= 99, "An item or quantity is invalid.");
      ids.add(entry.id);
      return { id: product.id, name: product.name, unitPrice: product.price, quantity: entry.quantity, subtotal: product.price * entry.quantity };
    });
    return { items, total: items.reduce((sum, item) => sum + item.subtotal, 0), currency: "INR" };
  }
  const name = requiredText(data.name, 100, "Name");
  const email = emailAddress(data.email);
  if (collection === "messages") return { name, email, message: requiredText(data.message, 2000, "Message") };
  requireValue(typeof data.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(data.date) && typeof data.time === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(data.time), "Enter a valid date and time.");
  const date = new Date(data.date + "T" + data.time);
  requireValue(Number.isFinite(date.getTime()) && date.getFullYear() === Number(data.date.slice(0, 4)) && date.getMonth() + 1 === Number(data.date.slice(5, 7)) && date.getDate() === Number(data.date.slice(8, 10)), "Enter a valid date.");
  requireValue(date.getTime() > Date.now(), "Choose a future date and time.");
  requireValue(Number.isInteger(data.guests) && data.guests >= 1 && data.guests <= 99, "Enter a guest count between 1 and 99.");
  return { name, email, date: data.date, time: data.time, guests: data.guests };
}
function readStore() {
  return existsSync(storeFile) ? JSON.parse(readFileSync(storeFile, "utf8")) : { orders: [], reservations: [], messages: [] };
}
function saveRecord(collection, data) {
  const requestId = requiredText(data.requestId, 100, "Request ID");
  const payload = validate(collection, data);
  const store = readStore();
  const existing = store[collection].find(record => record.requestId === requestId);
  if (existing) {
    requireValue(Object.entries(payload).every(([key, value]) => JSON.stringify(existing[key]) === JSON.stringify(value)), "Request ID already used for different details.");
    return existing;
  }
  const record = { id: randomUUID(), requestId, createdAt: new Date().toISOString(), status: "local_demo", ...payload };
  store[collection].push(record);
  persistStore(store);
  return record;
}
function persistStore(store) {
  mkdirSync(dirname(storeFile), { recursive: true });
  const temporary = storeFile + ".tmp";
  writeFileSync(temporary, JSON.stringify(store, null, 2), "utf8");
  renameSync(temporary, storeFile);
}
function adminRecord(collection, record) {
  const visible = { ...record };
  delete visible.requestId;
  return { ...visible, adminStatus: record.adminStatus || adminCollections[collection].initial };
}
function listAdminRecords() {
  const store = readStore();
  return Object.fromEntries(Object.keys(adminCollections).map(collection => [
    collection, store[collection].map(record => adminRecord(collection, record)).sort((first, second) => second.createdAt.localeCompare(first.createdAt)),
  ]));
}
function updateAdminRecord(collection, id, data) {
  requireValue(Object.hasOwn(adminCollections, collection), "Unknown record type.");
  requireValue(adminCollections[collection].states.includes(data.adminStatus), "Choose a valid status.");
  const store = readStore();
  const record = store[collection].find(entry => entry.id === id);
  if (!record) return null;
  record.adminStatus = data.adminStatus;
  record.updatedAt = new Date().toISOString();
  persistStore(store);
  return adminRecord(collection, record);
}
function checkLocalOrigin(req) {
  const host = new URL("http://" + req.headers.host);
  requireValue(["localhost", "127.0.0.1"].includes(host.hostname), "Only local requests are accepted.");
  if (req.headers.origin) {
    const source = new URL(req.headers.origin);
    requireValue(["localhost", "127.0.0.1"].includes(source.hostname) && source.host === host.host, "Only same-origin local requests are accepted.");
  }
  requireValue(req.headers["sec-fetch-site"] !== "cross-site", "Cross-site requests are not accepted.");
}
function json(res, status, value) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(value));
}
async function readBody(req) {
  requireValue(req.headers["content-type"]?.split(";")[0] === "application/json", "JSON content is required.");
  let body = "";
  for await (const chunk of req) {
    body += chunk;
    requireValue(Buffer.byteLength(body) <= 64 * 1024, "Request is too large.");
  }
  try {
    const value = JSON.parse(body);
    requireValue(value && typeof value === "object" && !Array.isArray(value), "Invalid request.");
    return value;
  } catch { throw new RequestError("Invalid JSON request."); }
}
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    if (pathname.startsWith("/api/")) {
      const collection = pathname.split("/")[2];
      if (req.method === "GET" && pathname === "/api/health") return json(res, 200, { local: true });
      checkLocalOrigin(req);
      if (req.method === "GET" && pathname === "/api/admin") return json(res, 200, listAdminRecords());
      const adminMatch = pathname.match(/^\/api\/admin\/(orders|reservations|messages)\/([^/]+)$/);
      if (req.method === "PATCH" && adminMatch) {
        const record = updateAdminRecord(adminMatch[1], adminMatch[2], await readBody(req));
        return record ? json(res, 200, record) : json(res, 404, { error: "Record not found." });
      }
      if (req.method !== "POST" || !["orders", "reservations", "messages"].includes(collection) || pathname !== "/api/" + collection) return json(res, 404, { error: "API route not found." });
      const record = saveRecord(collection, await readBody(req));
      return json(res, 201, { id: record.id, status: record.status, ...(collection === "orders" ? { total: record.total, currency: record.currency } : {}) });
    }
    if (req.method !== "GET" && req.method !== "HEAD") return json(res, 405, { error: "Method not allowed." });
    const normalizedPath = pathname.replace(/\/$/, "");
    if (normalizedPath === "/admin/login") {
      res.writeHead(302, { Location: "/admin", "Cache-Control": "no-store" });
      return res.end();
    }
    const root = pathname.startsWith("/images/") ? publicRoot : staticRoot;
    const file = resolve(root, "." + (sectionForPath(pathname) || ["/cart", "/admin"].includes(normalizedPath) ? "/index.html" : pathname));
    if (!file.startsWith(root + sep) || !existsSync(file) || !statSync(file).isFile()) return json(res, 404, { error: "Not found." });
    res.writeHead(200, { "Content-Type": mime[extname(file)] || "application/octet-stream", ...(normalizedPath.startsWith("/admin") ? { "Cache-Control": "no-store" } : {}) });
    if (req.method === "HEAD") return res.end();
    createReadStream(file).pipe(res);
  } catch (error) {
    if (error instanceof RequestError) return json(res, 400, { error: error.message });
    console.error(error.message);
    return json(res, 500, { error: "Local server could not save your request." });
  }
});
server.listen(port, "127.0.0.1", () => console.log("Burger Hut local server: http://127.0.0.1:" + server.address().port));








