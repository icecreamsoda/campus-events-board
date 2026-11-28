export async function getEvents() {
  // TODO 5.1: fetch from "/api/events" instead of the Module 3 seed file.
  const response = await fetch("./data/seed.json");

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json();
}

// createEvent() is ready for Module 5: it POSTs JSON and pulls out
// Pydantic's message when the API returns 422.
export async function createEvent(event) {
  const response = await fetch("/api/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(event),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.detail?.[0]?.msg ?? `HTTP ${response.status}`);
  }

  return response.json();
}
