from fastapi import APIRouter, Depends, HTTPException
from datetime import date
from sqlmodel import Session
from typing import Optional
from ..models import Plant, WateringHistory
from ..database import get_session

router = APIRouter(prefix="/watering", tags=["watering"])

@router.post("/{plant_id}")
def water_plant(plant_id: int, notes: Optional[str] = None, session: Session = Depends(get_session)):
    plant = session.get(Plant, plant_id)
    if not plant:
        raise HTTPException(status_code=404, detail="Plant not found")
    
    record = WateringHistory(plant_id=plant_id, date_watered=date.today(), notes=notes)
    session.add(record)
    plant.last_watered = date.today()
    session.add(plant)
    session.commit()
    session.refresh(record)
    return {"message": f"{plant.name} watered", "watering_record": record}
