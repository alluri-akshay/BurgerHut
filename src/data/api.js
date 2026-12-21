export async function createRecord(collection, data, requestId) {
  return requestJson("/api/" + collection, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, requestId }),
  });
}

export function fetchAdminRecords() {
  return requestJson("/api/admin");
}

export function updateAdminStatus(collection, id, adminStatus) {
  return requestJson("/api/admin/" + collection + "/" + encodeURIComponent(id), {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ adminStatus }),
  });
}

async function requestJson(path, options) {
  let response;
  try { response = await fetch(path, options); }
  catch { throw new Error("The local server is unavailable. Please try again."); }
  let result;
  try { result = await response.json(); }
  catch { throw new Error("The local server is unavailable. Please try again."); }
  if (!response.ok) {
    const error = new Error(result.error || "Unable to complete your request.");
    error.status = response.status;
    throw error;
  }
  return result;
}


