from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import plants, watering

app = FastAPI()

# CORS settings
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(plants.router)
app.include_router(watering.router)