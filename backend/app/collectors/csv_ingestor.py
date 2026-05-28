import pandas as pd
import os
from app.db.database import SessionLocal
from app.db import models

class CSVIngestor:
    def __init__(self, file_path: str):
        self.file_path = file_path

    def process(self):
        """
        Reads CSV/Excel file, normalizes data, and imports into the database.
        """
        try:
            if self.file_path.endswith('.csv'):
                df = pd.read_csv(self.file_path)
            elif self.file_path.endswith('.xlsx'):
                df = pd.read_excel(self.file_path)
            else:
                raise ValueError("Unsupported file format. Use .csv or .xlsx")
                
            return self._normalize_and_import(df)
        except Exception as e:
            print(f"Error processing file {self.file_path}: {str(e)}")
            return False, str(e)

    def _normalize_and_import(self, df: pd.DataFrame):
        # Basic normalization: lower casing column names
        df.columns = [col.strip().lower().replace(' ', '_') for col in df.columns]
        
        # Required columns for servers
        required_cols = ['hostname', 'ip_address', 'os', 'environment', 'application', 'owner']
        for col in required_cols:
            if col not in df.columns:
                raise ValueError(f"Missing required column: {col}")

        # Drop complete duplicates
        df = df.drop_duplicates(subset=['hostname'])

        db = SessionLocal()
        records_processed = 0
        try:
            for _, row in df.iterrows():
                # 1. Resolve or Create Environment
                env_name = str(row.get('environment', 'Unknown'))
                env = db.query(models.Environment).filter_by(name=env_name).first()
                if not env:
                    env = models.Environment(name=env_name)
                    db.add(env)
                    db.commit()
                
                # 2. Resolve or Create Application
                app_name = str(row.get('application', 'Unknown'))
                app = db.query(models.Application).filter_by(name=app_name).first()
                if not app:
                    app = models.Application(name=app_name)
                    db.add(app)
                    db.commit()

                # 3. Resolve or Create Owner
                owner_name = str(row.get('owner', 'Unknown'))
                # Just mock an email for now since Excel might not have it
                owner_email = f"{owner_name.lower().replace(' ', '.')}@travelport.com"
                owner = db.query(models.Owner).filter_by(email=owner_email).first()
                if not owner:
                    owner = models.Owner(name=owner_name, email=owner_email)
                    db.add(owner)
                    db.commit()

                # 4. Create or Update Server
                hostname = str(row['hostname'])
                server = db.query(models.Server).filter_by(hostname=hostname).first()
                
                if not server:
                    server = models.Server(
                        hostname=hostname,
                        ip_address=str(row.get('ip_address', '')),
                        os=str(row.get('os', '')),
                        location=str(row.get('location', 'Unknown')),
                        support_group=str(row.get('support_group', 'L1')),
                        source='Excel/CSV Import',
                        environment_id=env.id,
                        application_id=app.id,
                        owner_id=owner.id
                    )
                    db.add(server)
                else:
                    server.ip_address = str(row.get('ip_address', server.ip_address))
                    server.os = str(row.get('os', server.os))
                    server.environment_id = env.id
                    server.application_id = app.id
                    server.owner_id = owner.id
                    server.source = 'Excel/CSV Import Update'
                
                records_processed += 1
                db.commit()
                
            return True, f"Successfully processed {records_processed} records."
        except Exception as e:
            db.rollback()
            raise e
        finally:
            db.close()
