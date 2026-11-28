import { createEvent, getEvents } from "./api.js";
import { EventCard, StatusMessage } from "./render.js";


const list = document.querySelector("#event-list");
const form = document.querySelector("#event-form");
const search = document.querySelector("#search");
const feedback = document.querySelector("#feedback");
const submitButton = form.querySelector("button");

const state = {
  events: [],
  query: "",
  status: "loading",
  error: null,
};

function setSaving(saving) {
  submitButton.disabled = saving;
  submitButton.textContent = saving ? "Saving\u2026" : "Add event";
}

function showFeedback(message, type) {
  feedback.textContent = message;
  feedback.className = `feedback ${type}`;
}

async function loadEvents() {
  try {
    state.events = await getEvents();
    state.status = "ready";
    state.error = null;
  } catch (error) {
    state.status = "error";
    state.error = error.message;
  }
  render();
}

function visibleEvents() {
  const q = state.query.trim().toLowerCase();
  if (!q) return state.events;
  return state.events.filter(
    (e) =>
      e.title.toLowerCase().includes(q) || e.venue.toLowerCase().includes(q),
  );
}

function render() {
  if (state.status === "loading") {
    return list.replaceChildren(StatusMessage("Loading events..."));
  }
  if (state.status === "error") {
    return list.replaceChildren(StatusMessage(state.error, "error"));
  }
  const events = visibleEvents();
  if (events.length === 0) {
    const message = state.query.trim()
      ? "No events match your search."
      : "No events yet.";
    return list.replaceChildren(StatusMessage(message));
  }
  list.replaceChildren(...events.map(EventCard));
}

search?.addEventListener("input", () => {
  state.query = search.value;
  render();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  // TODO 5.2: setSaving(true); read the form with new FormData(form);
  // await createEvent(); add the saved event to state; form.reset();
  // showFeedback("Event added.", "success") or the error message; render().
});

loadEvents();
