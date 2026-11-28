from uuid import uuid4

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from .models import Event, EventIn
from .storage import load_events, save_events

app = FastAPI(title="Campus Events API")


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/events")
def list_events():
    return load_events()


@app.post("/api/events", status_code=201)
def create_event(event_in: EventIn) -> Event:
    events = load_events()
    event = Event(id=uuid4(), **event_in.model_dump())
    events.append(event.model_dump(mode="json"))
    save_events(events)
    return event


# TODO 4.4: mount StaticFiles at "/" with directory="static" and html=True.
# It must be the last line, after the API routes.
