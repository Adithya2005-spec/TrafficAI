from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from ml.traffic_model import predictor
from datetime import datetime

router = APIRouter()

class TrafficRequest(BaseModel):
    latitude: float
    longitude: float
    timestamp: datetime = None

@router.post("/predict-traffic")
async def predict_traffic(request: TrafficRequest):
    ts = request.timestamp or datetime.now()
    hour = ts.hour
    day_of_week = ts.weekday()
    
    result = predictor.predict(hour, day_of_week, request.latitude, request.longitude)
    return result

@router.get("/traffic-heatmap")
async def get_traffic_heatmap():
    # Mock heatmap data
    return [
        {"lat": 40.7128, "lng": -74.0060, "intensity": 0.8},
        {"lat": 40.7138, "lng": -74.0070, "intensity": 0.5},
        {"lat": 40.7148, "lng": -74.0080, "intensity": 0.9},
    ]
