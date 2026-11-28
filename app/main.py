from uuid import uuid4

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from .models import Event, EventIn
from .storage import load_events, save_events

app = FastAPI(title="Campus Events API")


@app.get("/api/health")
def health():
    return {"status": "ok"}


# TODO 4.3: add GET /api/events. It returns load_events().


@app.post("/api/events", status_code=201)
def create_event(event_in: EventIn) -> Event:
    return Event(id=uuid4(), **event_in.model_dump())


# TODO 4.4: mount StaticFiles at "/" with directory="static" and html=True.
# It must be the last line, after the API routes.
