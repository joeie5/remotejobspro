import os
import firebase_admin
from firebase_admin import credentials, messaging
from supabase import create_client, Client
from dotenv import load_dotenv
import json

load_dotenv()

# Supabase Setup
url: str = os.environ.get("SUPABASE_URL")
key: str = os.environ.get("SUPABASE_SERVICE_ROLE_KEY")
supabase: Client = create_client(url, key)

# Firebase Setup
cred_path = os.environ.get("FIREBASE_SERVICE_ACCOUNT_PATH")
if cred_path and os.path.exists(cred_path):
    cred = credentials.Certificate(cred_path)
    firebase_admin.initialize_app(cred)
else:
    print("Firebase credentials not found. Notifications will be logged to console.")

def calculate_match_score(user, job):
    score = 0
    
    # 1. Category Match (40 pts)
    if job['category'] in (user['job_categories'] or []):
        score += 40
    
    # 2. Timezone Match (20 pts)
    # Basic check (user's preferred timezone in job's required timezones)
    # (Need better timezone math later)
    if not job['timezones_required'] or user['preferred_timezone'] in job['timezones_required']:
        score += 20
    
    # 3. Salary Match (20 pts)
    if job['salary_min'] and user['min_salary_usd']:
        if job['salary_min'] >= user['min_salary_usd']:
            score += 20
    
    # 4. Skills Match (20 pts)
    user_skills = set(user['skills'] or [])
    job_skills = set(job['tech_stack'] or [])
    matching_skills = user_skills.intersection(job_skills)
    if matching_skills:
        score += (len(matching_skills) / len(user_skills)) * 20
        
    return int(score)

def send_notification(user, job, score):
    title = f"New Job Match: {job['title']} at {job['company']}"
    body = f"Match Score: {score}/100. Salary: {job.get('salary_min', 'N/A')} - {job.get('salary_max', 'N/A')}"
    
    token = user.get('fcm_token')
    if token:
        message = messaging.Message(
            notification=messaging.Notification(
                title=title,
                body=body,
            ),
            token=token,
            data={
                "job_id": str(job['id']),
                "url": job['url']
            }
        )
        try:
            response = messaging.send(message)
            print(f"Successfully sent notification: {response}")
        except Exception as e:
            print(f"Error sending FCM: {e}")
    else:
        print(f"NO TOKEN for user {user['id']}. Skipping notification.")

def run_matcher():
    # Fetch active jobs from the last hour
    res_jobs = supabase.table("remote_jobs").select("*").eq("is_active", True).execute()
    jobs = res_jobs.data

    # Fetch users with preferences
    res_users = supabase.table("users").select("*").execute()
    users = res_users.data

    for user in users:
        for job in jobs:
            score = calculate_match_score(user, job)
            if score >= 75:
                # Check if we already alerted this user for this job
                existing = supabase.table("job_alerts").select("id").eq("user_id", user['id']).eq("job_id", job['id']).execute()
                if not existing.data:
                    # Save the alert
                    supabase.table("job_alerts").insert({
                        "user_id": user['id'],
                        "job_id": job['id'],
                        "match_score": score
                    }).execute()
                    
                    # Send notification
                    send_notification(user, job, score)

if __name__ == "__main__":
    run_matcher()
