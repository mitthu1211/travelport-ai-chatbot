from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
from contextlib import asynccontextmanager

from app.api import chat, search, auth, ingest
from app.db.database import engine, Base
from app.db import models
from app.collectors.scheduler import start_scheduler, stop_scheduler

# Create database tables
Base.metadata.create_all(bind=engine)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Initialize DB, setup schedules, etc.
    print("Starting up Travelport AI Chatbot Backend...")
    start_scheduler()
    yield
    # Shutdown
    stop_scheduler()
    print("Shutting down...")

app = FastAPI(
    title="Travelport AI Infrastructure Chatbot",
    description="API for managing and querying server infrastructure using AI.",
    version="1.0.0",
    lifespan=lifespan
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "healthy"}

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(chat.router, prefix="/api/chat", tags=["Chatbot"])
app.include_router(search.router, prefix="/api/search", tags=["Search"])
app.include_router(ingest.router, prefix="/api/ingest", tags=["Ingestion"])

if __name__ == "__main__":
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
