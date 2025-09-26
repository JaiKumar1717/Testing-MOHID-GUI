from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import os
import json
import uuid
from datetime import datetime
import numpy as np
import pandas as pd

app = FastAPI(title="MOHID Water Modelling System GUI", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017/mohid_system")
client = AsyncIOMotorClient(MONGO_URL)
db = client.mohid_system

# Pydantic models
class Project(BaseModel):
    id: Optional[str] = None
    name: str
    description: str
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    configuration: Dict[str, Any] = {}

class SimulationConfig(BaseModel):
    project_id: str
    hydrodynamics: Dict[str, Any] = {}
    water_quality: Dict[str, Any] = {}
    sediment_transport: Dict[str, Any] = {}
    ecological_model: Dict[str, Any] = {}
    boundary_conditions: List[Dict[str, Any]] = []
    forcing_data: Dict[str, Any] = {}

class SimulationRun(BaseModel):
    id: Optional[str] = None
    project_id: str
    config_id: str
    status: str = "created"  # created, running, completed, failed
    start_time: Optional[datetime] = None
    end_time: Optional[datetime] = None
    progress: float = 0.0
    results: Dict[str, Any] = {}

@app.get("/api/")
async def root():
    return {"message": "MOHID Water Modelling System GUI API"}

# Project Management Endpoints
@app.post("/api/projects")
async def create_project(project: Project):
    project.id = str(uuid.uuid4())
    project.created_at = datetime.utcnow()
    project.updated_at = datetime.utcnow()
    
    result = await db.projects.insert_one(project.dict())
    if result.inserted_id:
        return {"id": project.id, "message": "Project created successfully"}
    raise HTTPException(status_code=500, detail="Failed to create project")

@app.get("/api/projects")
async def get_projects():
    projects = []
    cursor = db.projects.find()
    async for project in cursor:
        project["_id"] = str(project["_id"])
        projects.append(project)
    return projects

@app.get("/api/projects/{project_id}")
async def get_project(project_id: str):
    project = await db.projects.find_one({"id": project_id})
    if project:
        project["_id"] = str(project["_id"])
        return project
    raise HTTPException(status_code=404, detail="Project not found")

@app.put("/api/projects/{project_id}")
async def update_project(project_id: str, project: Project):
    project.updated_at = datetime.utcnow()
    result = await db.projects.update_one(
        {"id": project_id}, 
        {"$set": project.dict(exclude_unset=True)}
    )
    if result.modified_count:
        return {"message": "Project updated successfully"}
    raise HTTPException(status_code=404, detail="Project not found")

@app.delete("/api/projects/{project_id}")
async def delete_project(project_id: str):
    result = await db.projects.delete_one({"id": project_id})
    if result.deleted_count:
        return {"message": "Project deleted successfully"}
    raise HTTPException(status_code=404, detail="Project not found")

# Simulation Configuration Endpoints
@app.post("/api/simulations/config")
async def create_simulation_config(config: SimulationConfig):
    config_dict = config.dict()
    config_dict["id"] = str(uuid.uuid4())
    config_dict["created_at"] = datetime.utcnow()
    
    result = await db.simulation_configs.insert_one(config_dict)
    if result.inserted_id:
        return {"id": config_dict["id"], "message": "Configuration created successfully"}
    raise HTTPException(status_code=500, detail="Failed to create configuration")

@app.get("/api/simulations/config/{project_id}")
async def get_simulation_configs(project_id: str):
    configs = []
    cursor = db.simulation_configs.find({"project_id": project_id})
    async for config in cursor:
        config["_id"] = str(config["_id"])
        configs.append(config)
    return configs

# Simulation Run Endpoints
@app.post("/api/simulations/run")
async def start_simulation(run: SimulationRun):
    run.id = str(uuid.uuid4())
    run.start_time = datetime.utcnow()
    run.status = "running"
    
    result = await db.simulation_runs.insert_one(run.dict())
    if result.inserted_id:
        # Here you would integrate with actual MOHID simulation engine
        return {"id": run.id, "message": "Simulation started successfully"}
    raise HTTPException(status_code=500, detail="Failed to start simulation")

@app.get("/api/simulations/run/{run_id}/status")
async def get_simulation_status(run_id: str):
    run = await db.simulation_runs.find_one({"id": run_id})
    if run:
        return {"status": run["status"], "progress": run["progress"]}
    raise HTTPException(status_code=404, detail="Simulation run not found")

@app.get("/api/simulations/run/{run_id}/results")
async def get_simulation_results(run_id: str):
    run = await db.simulation_runs.find_one({"id": run_id})
    if run and run["status"] == "completed":
        return run["results"]
    elif run:
        raise HTTPException(status_code=400, detail="Simulation not completed yet")
    raise HTTPException(status_code=404, detail="Simulation run not found")

# Data Upload Endpoints
@app.post("/api/upload/bathymetry")
async def upload_bathymetry(file: UploadFile = File(...)):
    # Handle bathymetry data upload
    contents = await file.read()
    # Process the file based on format (HDF5, NetCDF, CSV, etc.)
    return {"message": f"Bathymetry file {file.filename} uploaded successfully"}

@app.post("/api/upload/forcing-data")
async def upload_forcing_data(file: UploadFile = File(...)):
    # Handle meteorological and forcing data upload
    contents = await file.read()
    return {"message": f"Forcing data file {file.filename} uploaded successfully"}

@app.post("/api/upload/boundary-conditions")
async def upload_boundary_conditions(file: UploadFile = File(...)):
    # Handle boundary conditions data upload
    contents = await file.read()
    return {"message": f"Boundary conditions file {file.filename} uploaded successfully"}

# Utility Endpoints
@app.get("/api/model-templates")
async def get_model_templates():
    """Get predefined model templates for different scenarios"""
    templates = [
        {
            "id": "coastal_2d",
            "name": "Coastal 2D Hydrodynamics",
            "description": "2D model for coastal areas with tidal forcing",
            "modules": ["hydrodynamics"]
        },
        {
            "id": "estuary_3d",
            "name": "Estuary 3D with Water Quality",
            "description": "3D model for estuarine systems with water quality",
            "modules": ["hydrodynamics", "water_quality"]
        },
        {
            "id": "full_ecosystem",
            "name": "Full Ecosystem Model",
            "description": "Complete model with all modules",
            "modules": ["hydrodynamics", "water_quality", "sediment_transport", "ecological_model"]
        }
    ]
    return templates

@app.get("/api/model-parameters/{module}")
async def get_model_parameters(module: str):
    """Get available parameters for each MOHID module"""
    parameters = {
        "hydrodynamics": {
            "time_step": {"type": "float", "default": 1.0, "unit": "seconds"},
            "viscosity": {"type": "float", "default": 1e-6, "unit": "m²/s"},
            "coriolis": {"type": "boolean", "default": True},
            "barotropic": {"type": "boolean", "default": True},
            "baroclinic": {"type": "boolean", "default": False}
        },
        "water_quality": {
            "temperature": {"type": "boolean", "default": True},
            "salinity": {"type": "boolean", "default": True},
            "oxygen": {"type": "boolean", "default": False},
            "nutrients": {"type": "boolean", "default": False}
        },
        "sediment_transport": {
            "cohesive_sediments": {"type": "boolean", "default": False},
            "non_cohesive_sediments": {"type": "boolean", "default": True},
            "erosion_rate": {"type": "float", "default": 1e-5, "unit": "kg/m²/s"},
            "settling_velocity": {"type": "float", "default": 0.001, "unit": "m/s"}
        },
        "ecological_model": {
            "phytoplankton": {"type": "boolean", "default": False},
            "zooplankton": {"type": "boolean", "default": False},
            "nutrients_cycling": {"type": "boolean", "default": False},
            "primary_production": {"type": "boolean", "default": False}
        }
    }
    
    if module in parameters:
        return parameters[module]
    raise HTTPException(status_code=404, detail="Module not found")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)