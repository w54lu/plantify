from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from typing import List
from ..models import Plant
from ..database import get_session

router = APIRouter(prefix="/plants", tags=["plants"])

@router.get("/", response_model=List[Plant])
def read_plants(session: Session = Depends(get_session)):
    return session.exec(select(Plant)).all()

@router.post("/")
def create_plant(plant: Plant, session: Session = Depends(get_session)):
    session.add(plant)
    session.commit()
    session.refresh(plant)
    return plant

@router.get("/{plant_id}", response_model=Plant)
def read_plant(plant_id: int, session: Session = Depends(get_session)):
    plant = session.get(Plant, plant_id)
    print("Plants", plant)
    if not plant:
        raise HTTPException(status_code=404, detail="Plant not found")
    return plant
