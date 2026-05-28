from sqlalchemy import Column, Integer, String, Text, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.database import Base

class Environment(Base):
    __tablename__ = "environments"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50), unique=True, index=True, nullable=False)
    description = Column(Text)

    servers = relationship("Server", back_populates="environment")

class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), unique=True, index=True, nullable=False)
    business_unit = Column(String(100))
    description = Column(Text)

    servers = relationship("Server", back_populates="application")

class Owner(Base):
    __tablename__ = "owners"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    department = Column(String(100))

    servers = relationship("Server", back_populates="owner")

class Server(Base):
    __tablename__ = "servers"

    id = Column(Integer, primary_key=True, index=True)
    hostname = Column(String(255), unique=True, index=True, nullable=False)
    ip_address = Column(String(45))
    os = Column(String(100))
    location = Column(String(100))
    support_group = Column(String(100))
    source = Column(String(50), default='manual')
    
    environment_id = Column(Integer, ForeignKey("environments.id"))
    application_id = Column(Integer, ForeignKey("applications.id"))
    owner_id = Column(Integer, ForeignKey("owners.id"))
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now(), server_default=func.now())

    environment = relationship("Environment", back_populates="servers")
    application = relationship("Application", back_populates="servers")
    owner = relationship("Owner", back_populates="servers")

class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_email = Column(String(100))
    action = Column(String(255), nullable=False)
    query = Column(Text)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())

class SyncStatus(Base):
    __tablename__ = "sync_status"

    id = Column(Integer, primary_key=True, index=True)
    source = Column(String(50), nullable=False)
    status = Column(String(50), nullable=False)
    records_processed = Column(Integer, default=0)
    started_at = Column(DateTime(timezone=True), server_default=func.now())
    completed_at = Column(DateTime(timezone=True))
