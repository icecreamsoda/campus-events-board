import { createEvent, getEvents } from "./api.js";
import { EventCard, StatusMessage, formatDate } from "./render.js";


const list = document.querySelector("#event-list");
const form = document.querySelector("#event-form");
const search = document.querySelector("#search");
const feedback = document.querySelector("#feedback");
const submitButton = form.querySelector("button");

const state = {
  events: [
    {
      id: "1",
      title: "Full-Stack Seminar",
      date: "2026-11-28",
      venue: "Engineering Hall",
      description: "Sample event for GA 3.2.",
    },
    {
      id: "2",
      title: "Hackathon Kickoff",
      date: "2026-12-03",
      venue: "Student Center",
      description: "Sample event for GA 3.2.",
    },
  ],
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
  // TODO 3.3: call getEvents(), then set state.status to "ready".
  // On failure, set state.status to "error" and state.error to error.message.
  // Call render() at the end either way.
}

function visibleEvents() {
  // TODO 3.4: return the events whose title or venue contains state.query.
  // Lowercase both sides so the search ignores case.
}

function render() {
  list.replaceChildren(...state.events.map(EventCard));
  // TODO 3.2: show the events with
  // list.replaceChildren(...state.events.map(EventCard));
}

search?.addEventListener("input", () => {
  // TODO 3.4: save search.value to state.query, then call render().
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  // TODO 5.2: setSaving(true); read the form with new FormData(form);
  // await createEvent(); add the saved event to state; form.reset();
  // showFeedback("Event added.", "success") or the error message; render().
});

render();

// TODO 3.3: when loadEvents() works, replace the render() above with loadEvents();
