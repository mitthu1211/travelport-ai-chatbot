import requests
import os
from typing import List, Dict, Any
from app.db.database import SessionLocal
from app.db import models
from datetime import datetime

class ServiceNowClient:
    def __init__(self):
        self.url = os.getenv("SERVICENOW_URL", "https://dev.service-now.com")
        self.username = os.getenv("SERVICENOW_USERNAME", "admin")
        self.password = os.getenv("SERVICENOW_PASSWORD", "admin")
        # In a real scenario, this would point to the cmdb_ci_server table API
        self.api_endpoint = f"{self.url}/api/now/table/cmdb_ci_server"

    def fetch_servers(self, limit: int = 100, offset: int = 0) -> List[Dict[str, Any]]:
        """
        Mock implementation of fetching server inventory from ServiceNow.
        In a real app, this would use self.url and authentication.
        """
        print(f"Fetching records from ServiceNow (Limit: {limit}, Offset: {offset})")
        # Mocking data payload
        return [
            {
                "name": f"SN-APP-{offset+1}",
                "ip_address": f"10.50.1.{offset+1}",
                "os": "Windows Server 2019",
                "environment": "PROD",
                "application": "Reporting Engine",
                "assigned_to": "David Walker",
                "location": "London"
            },
            {
                "name": f"SN-DB-{offset+2}",
                "ip_address": f"10.50.2.{offset+2}",
                "os": "Oracle Linux 8",
                "environment": "PROD",
                "application": "Reporting Engine",
                "assigned_to": "Sarah Connor",
                "location": "London"
            }
        ]

    def sync(self):
        """
        Main synchronization task to pull data and update the database.
        """
        db = SessionLocal()
        
        # Log sync start
        sync_log = models.SyncStatus(source="ServiceNow", status="IN_PROGRESS")
        db.add(sync_log)
        db.commit()
        db.refresh(sync_log)
        
        try:
            records = self.fetch_servers()
            processed = 0
            
            for row in records:
                # Normalization
                env_name = row.get('environment', 'Unknown')
                env = db.query(models.Environment).filter_by(name=env_name).first()
                if not env:
                    env = models.Environment(name=env_name)
                    db.add(env)
                    db.commit()
                    
                app_name = row.get('application', 'Unknown')
                app = db.query(models.Application).filter_by(name=app_name).first()
                if not app:
                    app = models.Application(name=app_name)
                    db.add(app)
                    db.commit()

                owner_name = row.get('assigned_to', 'Unknown')
                owner_email = f"{owner_name.lower().replace(' ', '.')}@travelport.com"
                owner = db.query(models.Owner).filter_by(email=owner_email).first()
                if not owner:
                    owner = models.Owner(name=owner_name, email=owner_email)
                    db.add(owner)
                    db.commit()
                
                hostname = row['name']
                server = db.query(models.Server).filter_by(hostname=hostname).first()
                if not server:
                    server = models.Server(
                        hostname=hostname,
                        ip_address=row.get('ip_address', ''),
                        os=row.get('os', ''),
                        location=row.get('location', 'Unknown'),
                        source='ServiceNow',
                        environment_id=env.id,
                        application_id=app.id,
                        owner_id=owner.id
                    )
                    db.add(server)
                else:
                    server.ip_address = row.get('ip_address', server.ip_address)
                    server.source = 'ServiceNow Update'
                
                processed += 1
                db.commit()
                
            sync_log.status = "SUCCESS"
            sync_log.records_processed = processed
            sync_log.completed_at = datetime.utcnow()
            db.commit()
            print(f"ServiceNow Sync Completed: {processed} records.")
        except Exception as e:
            sync_log.status = "FAILED"
            sync_log.completed_at = datetime.utcnow()
            db.commit()
            print(f"ServiceNow Sync Failed: {str(e)}")
        finally:
            db.close()
