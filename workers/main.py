import os
import time
from fastapi import FastAPI, BackgroundTasks
from apscheduler.schedulers.background import BackgroundTasks as APSchedulerBackgroundTasks
from apscheduler.schedulers.background import BackgroundScheduler
import uvicorn
from contextlib import asynccontextmanager

# Import our workers
import job_scraper
import salary_extractor
import job_matcher

app = FastAPI(title="RemoteJobPulse Worker Service")

def run_all_jobs():
    print(f"--- Starting Scheduled Job Run: {time.ctime()} ---")
    try:
        print("1. Running Job Scraper...")
        job_scraper.main()
        
        print("2. Running Salary Extractor...")
        salary_extractor.process_jobs()
        
        print("3. Running Job Matcher...")
        job_matcher.run_matcher()
        
        print(f"--- Completed Scheduled Job Run: {time.ctime()} ---")
    except Exception as e:
        print(f"!!! Error in scheduled job run: {e}")

# Scheduler setup
scheduler = BackgroundScheduler()
scheduler.add_job(run_all_jobs, 'interval', hours=1)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Start the scheduler
    print("Starting background scheduler...")
    scheduler.start()
    # Trigger an immediate run so we don't wait an hour for the first one
    run_all_jobs()
    yield
    # Shutdown: Stop the scheduler
    print("Shutting down background scheduler...")
    scheduler.shutdown()

app.router.lifespan_context = lifespan

@app.get("/")
def health_check():
    return {
        "status": "healthy",
        "service": "RemoteJobPulse Workers",
        "next_run": str(scheduler.get_jobs()[0].next_run_time) if scheduler.get_jobs() else "N/A"
    }

@app.post("/trigger-run")
def trigger_run(background_tasks: BackgroundTasks):
    background_tasks.add_task(run_all_jobs)
    return {"message": "Job run triggered in background."}

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8080))
    uvicorn.run("main:app", host="0.0.0.0", port=port)
