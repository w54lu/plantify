from typing import List, Optional
from sqlmodel import SQLModel, Field, Relationship
from datetime import date

class Plant(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    species: str
    last_watered: Optional[date] = None
    watering_interval_days: int
    health_notes: Optional[str] = None

    watering_history: List["WateringHistory"] = Relationship(back_populates="plant")


class WateringHistory(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    plant_id: int = Field(foreign_key="plant.id")
    date_watered: date
    notes: Optional[str] = None

    plant: Optional[Plant] = Relationship(back_populates="watering_history")

Plant.update_forward_refs()
WateringHistory.update_forward_refs()