import os
import json
import time
from dotenv import load_dotenv
from supabase import create_client, Client
import google.generativeai as genai

load_dotenv()

# Supabase Setup
url: str = os.environ.get("SUPABASE_URL")
key: str = os.environ.get("SUPABASE_SERVICE_ROLE_KEY")
supabase: Client = create_client(url, key)

# Gemini API Setup
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY")
genai.configure(api_key=GEMINI_API_KEY)

# Using gemini-1.5-flash as it has more stable quota limits for free tier
model = genai.GenerativeModel(
    model_name="gemini-2.5-flash",
    generation_config={
        "response_mime_type": "application/json",
    }
)

def extract_metadata_from_description(description):
    if not description:
        return None

    prompt = f"""
    Based on this job description, extract salary, timezone, visa, and country information.
    If salary is not explicitly mentioned, provide an estimate based on the role, company, and requirements.
    
    Job Description:
    {description[:5000]} 
    
    Return a JSON object with this exact structure:
    {{
        "salary_min": number or null,
        "salary_max": number or null,
        "salary_currency": "USD" or other code,
        "salary_type": "annual" or "hourly" or "monthly",
        "timezones_required": ["UTC-5", "UTC+2"],
        "visa_sponsored": boolean,
        "countries_allowed": ["worldwide"] or specific list,
        "experience_level": "junior"|"mid"|"senior"|"lead",
        "confidence": "high"|"medium"|"low"
    }}
    """

    try:
        response = model.generate_content([
            {"text": "You are a specialized recruitment assistant that extracts structured data from job descriptions."},
            {"text": prompt}
        ])
        
        return json.loads(response.text)
    except Exception as e:
        print(f"Error calling Gemini: {e}")
        return None

def process_jobs():
    # Fetch recent jobs where metadata extraction hasn't been completed successfully
    res = supabase.table("remote_jobs").select("*").is_("salary_min", "null").order("posted_at", desc=True).limit(20).execute()
    jobs = res.data

    if not jobs:
        print("No pending jobs to process.")
        return

    for job in jobs:
        print(f"Processing job: {job['title']} at {job['company']}")
        metadata = extract_metadata_from_description(job['description'])
        
        if metadata:
            update_data = {
                "salary_min": metadata.get('salary_min'),
                "salary_max": metadata.get('salary_max'),
                "salary_currency": metadata.get('salary_currency'),
                "salary_type": metadata.get('salary_type'),
                "timezones_required": metadata.get('timezones_required'),
                "visa_sponsored": metadata.get('visa_sponsored'),
                "countries_allowed": metadata.get('countries_allowed'),
                "experience_level": metadata.get('experience_level'),
            }
            
            try:
                supabase.table("remote_jobs").update(update_data).eq("id", job['id']).execute()
                print(f"Successfully updated job metadata via Gemini: {job['title']}")
            except Exception as e:
                print(f"Error updating job {job['id']}: {e}")
        
        time.sleep(1) # Safety delay

if __name__ == "__main__":
    if not GEMINI_API_KEY or GEMINI_API_KEY == "PASTE_YOUR_GEMINI_KEY_HERE":
        print("GEMINI_API_KEY not found or not set in workers/.env.")
    else:
        process_jobs()
