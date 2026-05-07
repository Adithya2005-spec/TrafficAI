from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter()

class Location(BaseModel):
    lat: float
    lng: float

class RouteRequest(BaseModel):
    origin: Location
    destination: Location

@router.post("/best-route")
async def get_best_route(request: RouteRequest):
    # Mock route calculation
    return {
        "distance": "5.2 km",
        "duration": "12 mins",
        "points": [
            {"lat": request.origin.lat, "lng": request.origin.lng},
            {"lat": (request.origin.lat + request.destination.lat)/2, "lng": (request.origin.lng + request.destination.lng)/2},
            {"lat": request.destination.lat, "lng": request.destination.lng}
        ],
        "alternatives": [
            {"duration": "15 mins", "reason": "Avoids heavy traffic on Main St"}
        ]
    }
