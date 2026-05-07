from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class EmergencyRouteRequest(BaseModel):
    vehicle_id: str
    current_lat: float
    current_lng: float
    destination_lat: float
    destination_lng: float

@router.post("/simulate-emergency-route")
async def simulate_emergency(request: EmergencyRouteRequest):
    return {
        "status": "Priority Routing Active",
        "signal_overrides": ["Signal_A1", "Signal_B4", "Signal_C2"],
        "estimated_arrival": "4 mins",
        "path": [
            {"lat": request.current_lat, "lng": request.current_lng},
            {"lat": request.destination_lat, "lng": request.destination_lng}
        ]
    }
