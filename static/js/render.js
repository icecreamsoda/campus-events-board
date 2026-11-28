// TODO 3.1: export formatDate as an arrow function.
// It takes "2026-11-28" and returns a short label such as "Nov 28".

export const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

export function StatusMessage(message, type = "status") {
  return el("p", `status ${type}`, message);
}

// TODO 3.2: build the card.
// Use el("article", "event-card") and append() a <time>, an <h3>,
// a venue <p>, and a description <p>. Use formatDate(date).
export function EventCard(event) {
  const card = el("article", "event-card");
  card.append(el("time", "event-date", formatDate(event.date)));
  card.append(el("h3", "event-title", event.title));
  card.append(el("p", "event-venue", event.venue));
  card.append(el("p", "event-description", event.description));
  return card;
}

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });