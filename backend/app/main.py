from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from app.api import traffic, auth, routes, emergency
import os

app = FastAPI(
    title="Intelligent Traffic Assistant API",
    description="AI-Powered Smart City Mobility Backend",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(traffic.router, prefix="/api/traffic", tags=["Traffic"])
app.include_router(routes.router, prefix="/api/routes", tags=["Routing"])
app.include_router(emergency.router, prefix="/api/emergency", tags=["Emergency"])

# Serve static files
frontend_path = os.path.join(os.path.dirname(__file__), "..", "..", "web_frontend")
if os.path.exists(frontend_path):
    app.mount("/", StaticFiles(directory=frontend_path, html=True), name="static")
