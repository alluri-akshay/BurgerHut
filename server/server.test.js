import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, unlinkSync, rmdirSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { once } from "node:events";

test("local orders, reservations and messages persist and validate", async t => {
  const directory = mkdtempSync(join(tmpdir(), "burgerhut-test-"));
  const dataPath = join(directory, "records.json");
  const child = spawn(process.execPath, ["server/index.js"], {
    env: { ...process.env, PORT: "0", BURGERHUT_DATA_FILE: dataPath },
    stdio: ["ignore", "pipe", "pipe"],
  });
  t.after(async () => {
    child.kill();
    if (child.exitCode === null && child.signalCode === null) await once(child, "exit");
    if (existsSync(dataPath)) unlinkSync(dataPath);
    if (existsSync(dataPath + ".tmp")) unlinkSync(dataPath + ".tmp");
    rmdirSync(directory);
  });
  const baseUrl = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Local server did not start")), 5000);
    child.stdout.on("data", chunk => {
      const url = chunk.toString().match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
      if (url) { clearTimeout(timer); resolve(url); }
    });
    child.once("error", error => { clearTimeout(timer); reject(error); });
    child.once("exit", code => { clearTimeout(timer); reject(new Error("Server exited: " + code)); });
  });
  const post = async (name, payload) => {
    const response = await fetch(baseUrl + "/api/" + name, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return { status: response.status, data: await response.json() };
  };
  const order = { requestId: "order-test", items: [{ id: 1, quantity: 2, price: 1 }, { id: 6, quantity: 1 }] };
  const first = await post("orders", order);
  assert.equal(first.status, 201);
  assert.equal(first.data.total, 260);
  assert.equal((await post("orders", order)).data.id, first.data.id);
  assert.equal((await post("orders", { ...order, items: [{ id: 1, quantity: 1 }] })).status, 400);
  assert.equal((await post("orders", { requestId: "invalid", items: [{ id: 1, quantity: 0 }] })).status, 400);
  assert.equal((await post("orders", { requestId: "unknown", items: [{ id: 999, quantity: 1 }] })).status, 400);
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const date = [tomorrow.getFullYear(), String(tomorrow.getMonth()+1).padStart(2,"0"), String(tomorrow.getDate()).padStart(2,"0")].join("-");
  const reservation = { requestId: "reservation-test", name: "Local Test", email: "test@example.invalid", date, time: "12:30", guests: 2 };
  assert.equal((await post("reservations", reservation)).status, 201);
  assert.equal((await post("reservations", { ...reservation, requestId: "past", date: "2000-01-01" })).status, 400);
  assert.equal((await post("reservations", { ...reservation, requestId: "bad-date", date: "2029-02-31" })).status, 400);
  assert.equal((await post("reservations", { ...reservation, requestId: "bad-guests", guests: 0 })).status, 400);
  const message = { requestId: "message-test", name: "Local Test", email: "test@example.invalid", message: "Isolated test message" };
  assert.equal((await post("messages", message)).status, 201);
  assert.equal((await post("messages", { ...message, requestId: "bad-message", message: " " })).status, 400);
  assert.equal((await post("messages", { ...message, requestId: "bad-email", email: "invalid" })).status, 400);
  const stored = JSON.parse(readFileSync(dataPath, "utf8"));
  assert.equal(stored.orders.length, 1);
  assert.equal(stored.orders[0].items[0].unitPrice, 100);
  assert.equal(stored.reservations.length, 1);
  assert.equal(stored.messages.length, 1);
  assert.ok(stored.orders.concat(stored.reservations, stored.messages).every(record => record.status === "local_demo"));
  const listResponse = await fetch(baseUrl + "/api/admin");
  assert.equal(listResponse.status, 200);
  const admin = await listResponse.json();
  assert.equal(admin.orders[0].adminStatus, "new");
  assert.equal(admin.reservations[0].adminStatus, "pending");
  assert.equal(admin.messages[0].adminStatus, "unread");
  assert.equal(admin.orders[0].requestId, undefined);
  async function setStatus(collection, id, adminStatus, headers = {}) {
    const response = await fetch(baseUrl + "/api/admin/" + collection + "/" + id, {
      method: "PATCH", headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify({ adminStatus }),
    });
    return { status: response.status, data: await response.json() };
  }
  assert.equal((await setStatus("orders", admin.orders[0].id, "preparing")).data.adminStatus, "preparing");
  assert.equal((await setStatus("reservations", admin.reservations[0].id, "reviewed")).status, 200);
  assert.equal((await setStatus("messages", admin.messages[0].id, "read")).status, 200);
  assert.equal((await setStatus("orders", admin.orders[0].id, "invalid")).status, 400);
  assert.equal((await setStatus("orders", "unknown", "new")).status, 404);
  assert.equal((await setStatus("messages", admin.messages[0].id, "archived", { Origin: "https://example.invalid" })).status, 400);
  const reloaded = await (await fetch(baseUrl + "/api/admin")).json();
  assert.equal(reloaded.orders[0].adminStatus, "preparing");
  assert.equal(reloaded.reservations[0].adminStatus, "reviewed");
  assert.equal(reloaded.messages[0].adminStatus, "read");
  const updatedStore = JSON.parse(readFileSync(dataPath, "utf8"));
  assert.equal(updatedStore.orders[0].adminStatus, "preparing");
  assert.equal(updatedStore.reservations[0].adminStatus, "reviewed");
  assert.equal(updatedStore.messages[0].adminStatus, "read");
  assert.equal(updatedStore.orders[0].status, "local_demo");
  const expandedOrder = await post("orders", {
    requestId: "expanded-menu-test",
    items: [{ id: 7, quantity: 1 }, { id: 8, quantity: 2 }, { id: 9, quantity: 1 }],
  });
  assert.equal(expandedOrder.status, 201);
  assert.equal(expandedOrder.data.total, 460);
  const expandedStore = JSON.parse(readFileSync(dataPath, "utf8"));
  const newItems = expandedStore.orders.find(record => record.id === expandedOrder.data.id).items;
  assert.deepEqual(newItems.map(item => item.name), ["Crispy Chicken Burger", "Paneer Tikka Burger", "Garden Veggie Burger"]);
});


