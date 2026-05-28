from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.db import models
from app.api.auth import get_current_user

router = APIRouter()

@router.get("/servers")
def get_servers(skip: int = 0, limit: int = 100, db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    servers = db.query(models.Server).offset(skip).limit(limit).all()
    # Serialize relationships
    result = []
    for s in servers:
        result.append({
            "id": s.id,
            "hostname": s.hostname,
            "ip_address": s.ip_address,
            "os": s.os,
            "environment": s.environment.name if s.environment else None,
            "application": s.application.name if s.application else None,
            "owner": s.owner.name if s.owner else None,
            "location": s.location,
            "support_group": s.support_group,
            "source": s.source,
            "updated_at": s.updated_at
        })
    return result

@router.get("/dashboard/stats")
def get_dashboard_stats(db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    total_servers = db.query(models.Server).count()
    total_apps = db.query(models.Application).count()
    total_envs = db.query(models.Environment).count()
    return {
        "total_servers": total_servers,
        "total_applications": total_apps,
        "total_environments": total_envs
    }
