from fastapi import APIRouter, Depends, UploadFile, File, HTTPException, BackgroundTasks
from app.api.auth import get_current_user
from app.collectors.csv_ingestor import CSVIngestor
from app.collectors.servicenow_client import ServiceNowClient
from app.chatbot.vector_db import VectorDBClient
import shutil
import os

router = APIRouter()
UPLOAD_DIR = "./temp_uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

def sync_vector_db_task():
    vdb = VectorDBClient()
    vdb.sync_from_postgres()

@router.post("/upload")
async def upload_file(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...), 
    current_user: dict = Depends(get_current_user)
):
    if current_user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to upload data")
        
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    ingestor = CSVIngestor(file_path)
    success, message = ingestor.process()
    
    # Clean up file
    if os.path.exists(file_path):
        os.remove(file_path)
        
    if not success:
        raise HTTPException(status_code=400, detail=message)
        
    # Trigger background vector DB sync
    background_tasks.add_task(sync_vector_db_task)
    
    return {"status": "success", "message": message}

@router.post("/sync/servicenow")
async def trigger_servicenow_sync(
    background_tasks: BackgroundTasks,
    current_user: dict = Depends(get_current_user)
):
    if current_user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Not authorized")
        
    client = ServiceNowClient()
    
    def run_sync():
        client.sync()
        sync_vector_db_task()
        
    background_tasks.add_task(run_sync)
    return {"status": "success", "message": "ServiceNow sync started in the background."}
