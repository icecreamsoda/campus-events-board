import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class EventIn(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    title: str = Field(min_length=3, max_length=80)
    date: datetime.date
    venue: str = Field(min_length=2, max_length=80)
    description: str = Field(default="", max_length=500)


class Event(EventIn):
    id: UUID
