from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Optional
from app.api.auth import get_current_user
from app.chatbot.rag_engine import RAGEngine
from app.db.database import SessionLocal
from app.db import models
from datetime import datetime

router = APIRouter()
rag_engine = RAGEngine()

class ChatRequest(BaseModel):
    message: str
    history: Optional[List[Dict[str, str]]] = []

class ChatResponse(BaseModel):
    response: str

@router.post("/", response_model=ChatResponse)
async def chat_with_bot(request: ChatRequest, current_user: dict = Depends(get_current_user)):
    try:
        # Generate response using RAG
        answer = rag_engine.chat(
            user_id=current_user['username'],
            question=request.message,
            history=request.history
        )
        
        # Log to audit_logs
        db = SessionLocal()
        try:
            audit_log = models.AuditLog(
                user_email=current_user['username'],
                action="Chat Query",
                query=request.message,
                timestamp=datetime.utcnow()
            )
            db.add(audit_log)
            db.commit()
        finally:
            db.close()

        return {"response": answer}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
