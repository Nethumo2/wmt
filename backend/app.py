from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
from typing import List, Dict

# Import YOUR components
from components.itinerary_generator import ItineraryGenerator

app = FastAPI(
    title="Sri Lanka Itinerary API",
    description="AI-powered travel itinerary generator",
    version="1.0.0"
)

# CORS - Allow frontend to access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize YOUR main component
itinerary_gen = ItineraryGenerator()

# Request/Response Models
class ItineraryRequest(BaseModel):
    archetype: str
    user_vector: List[float]
    scored_locations: List[tuple]
    budget: float
    duration: int
    travel_month: int

class ItineraryDay(BaseModel):
    day: int
    location: str
    region: str
    coordinates: Dict[str, float]
    accommodation_tier: str
    estimated_cost: float
    description: str
    match_score: float
    activities: List[str]

class ItineraryResponse(BaseModel):
    status: str
    itinerary: List[ItineraryDay]
    total_cost: float
    total_distance_km: float
    budget_utilization: float
    preferences_used: Dict[str, float]

@app.get("/")
def root():
    return {
        "message": "Sri Lanka Itinerary Planner API",
        "version": "1.0",
        "status": "running"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "components": {
            "itinerary_generator": True,
            "personality_mapper": True,
            "route_optimizer": True,
            "budget_optimizer": True
        }
    }

@app.post("/api/generate-itinerary")
def generate_itinerary(request: ItineraryRequest):
    """
    Generate personalized itinerary
    """
    try:
        # Validate
        if request.budget < 500:
            raise HTTPException(status_code=400, detail="Budget too low")
        if not 3 <= request.duration <= 21:
            raise HTTPException(status_code=400, detail="Duration must be 3-21 days")
        if not 1 <= request.travel_month <= 12:
            raise HTTPException(status_code=400, detail="Invalid month")

        # Convert user_vector to numpy array
        user_vector = np.array(request.user_vector)

        # Generate itinerary using YOUR ML components
        result = itinerary_gen.generate_itinerary(
            archetype=request.archetype,
            user_vector=user_vector,
            scored_locations=request.scored_locations,
            budget=request.budget,
            duration=request.duration,
            travel_month=request.travel_month
        )

        return {
            "status": "success",
            **result
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/locations")
def get_locations():
    """Get all available locations"""
    from data.locations import sri_lanka_locations
    return {
        "locations": [
            {"name": name, "region": data["region"]}
            for name, data in sri_lanka_locations.items()
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)