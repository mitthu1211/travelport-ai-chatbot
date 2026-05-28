from apscheduler.schedulers.background import BackgroundScheduler
from app.collectors.servicenow_client import ServiceNowClient

scheduler = BackgroundScheduler()

def scheduled_servicenow_sync():
    """
    Job to run the ServiceNow sync every 6 hours.
    """
    print("Starting scheduled ServiceNow Sync...")
    client = ServiceNowClient()
    client.sync()

def start_scheduler():
    if not scheduler.running:
        # Run sync every 6 hours
        scheduler.add_job(scheduled_servicenow_sync, 'interval', hours=6, id='sn_sync_job')
        scheduler.start()
        print("Background scheduler started.")

def stop_scheduler():
    if scheduler.running:
        scheduler.shutdown()
        print("Background scheduler stopped.")
