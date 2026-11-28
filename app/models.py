import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


# TODO 4.2: write EventIn and Event.
# EventIn: title, date, venue, description, with Field() rules from the slide.
# Event: everything EventIn has, plus an id assigned by the server (UUID).
class EventIn(BaseModel):
    pass


class Event(EventIn):
    pass
