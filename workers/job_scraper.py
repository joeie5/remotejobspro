import os
import requests
import feedparser
from bs4 import BeautifulSoup
from dotenv import load_dotenv
from supabase import create_client, Client
import json
import time

load_dotenv()

# Supabase Setup
url: str = os.environ.get("SUPABASE_URL")
key: str = os.environ.get("SUPABASE_SERVICE_ROLE_KEY")
supabase: Client = create_client(url, key)

SOURCES = [
    {"name": "remotive", "url": "https://remotive.com/api/remote-jobs", "type": "json"},
    {"name": "weworkremotely_all", "url": "https://weworkremotely.com/remote-jobs.rss", "type": "rss"},
    {"name": "remoteok", "url": "https://remoteok.com/api", "type": "json"},
    {"name": "jobicy", "url": "https://jobicy.com/api/v2/remote-jobs", "type": "json"},
    {"name": "arbeitnow", "url": "https://www.arbeitnow.com/api/job-board-api", "type": "json"},
    {"name": "themuse", "url": "https://www.themuse.com/api/public/jobs?location=Flexible%20%2F%20Remote&page=1", "type": "json"},
    {"name": "himalayas", "url": "https://himalayas.app/jobs/api", "type": "json"},
    {"name": "weworkremotely_cs", "url": "https://weworkremotely.com/categories/remote-customer-support-jobs.rss", "type": "rss"},
    {"name": "authenticjobs", "url": "https://authenticjobs.com/feed/", "type": "rss"},
    {"name": "fossjobs", "url": "https://www.fossjobs.net/rss/all/", "type": "rss"},
]

def fetch_json(url):
    try:
        response = requests.get(url, headers={'User-Agent': 'RemoteJobPulse Scraper/1.0'})
        return response.json()
    except Exception as e:
        print(f"Error fetching JSON from {url}: {e}")
        return None

def fetch_rss(url):
    try:
        return feedparser.parse(url)
    except Exception as e:
        print(f"Error fetching RSS from {url}: {e}")
        return None

def parse_remotive(data):
    jobs = []
    if not data or 'jobs' not in data: return jobs
    for item in data['jobs']:
        jobs.append({
            "source": "remotive",
            "external_id": str(item.get('id')),
            "title": item.get('title'),
            "company": item.get('company_name'),
            "company_logo_url": item.get('company_logo'),
            "description": item.get('description'),
            "category": item.get('category'),
            "url": item.get('url'),
            "posted_at": item.get('publication_date'),
            "countries_allowed": [item.get('candidate_required_location')] if item.get('candidate_required_location') else ["worldwide"]
        })
    return jobs

def parse_weworkremotely(data):
    jobs = []
    if not data or 'entries' not in data: return jobs
    for entry in data.entries:
        jobs.append({
            "source": "weworkremotely",
            "external_id": entry.get('id', entry.link),
            "title": entry.get('title'),
            "company": entry.get('author'),
            "description": entry.get('summary'),
            "url": entry.get('link'),
            "posted_at": entry.get('updated') or entry.get('published'),
        })
    return jobs

def parse_remoteok(data):
    jobs = []
    if not data or not isinstance(data, list): return jobs
    # Skip the first item as it's often metadata/legal
    for item in data[1:]:
        jobs.append({
            "source": "remoteok",
            "external_id": str(item.get('id')),
            "title": item.get('position'),
            "company": item.get('company'),
            "company_logo_url": item.get('company_logo'),
            "description": item.get('description'),
            "url": item.get('url'),
            "posted_at": item.get('date'),
            "tech_stack": item.get('tags', []),
        })
    return jobs

def save_jobs(jobs):
    for job in jobs:
        try:
            # Check for existing job to avoid duplication if Upsert is not working well
            supabase.table("remote_jobs").upsert(job, on_conflict="source,external_id").execute()
        except Exception as e:
            print(f"Error saving job {job.get('external_id')} from {job.get('source')}: {e}")

def parse_jobicy(data):
    jobs = []
    if not data or 'jobs' not in data: return jobs
    for item in data['jobs']:
        jobs.append({
            "source": "jobicy",
            "external_id": str(item.get('id')),
            "title": item.get('jobTitle'),
            "company": item.get('companyName'),
            "company_logo_url": item.get('companyLogo'),
            "description": item.get('jobDescription'),
            "url": item.get('url'),
            "posted_at": item.get('pubDate'),
            "countries_allowed": [item.get('jobGeo')] if item.get('jobGeo') else ["worldwide"]
        })
    return jobs

def parse_arbeitnow(data):
    jobs = []
    if not data or 'data' not in data: return jobs
    for item in data['data']:
        jobs.append({
            "source": "arbeitnow",
            "external_id": item.get('slug'),
            "title": item.get('title'),
            "company": item.get('company_name'),
            "description": item.get('description'),
            "url": item.get('url'),
            "posted_at": item.get('created_at'),
            "countries_allowed": ["Europe"] # Arbeitnow is mostly European
        })
    return jobs

def parse_themuse(data):
    jobs = []
    if not data or 'results' not in data: return jobs
    for item in data['results']:
        jobs.append({
            "source": "themuse",
            "external_id": str(item.get('id')),
            "title": item.get('name'),
            "company": item.get('company', {}).get('name'),
            "description": item.get('contents'),
            "url": item.get('refs', {}).get('landing_page'),
            "posted_at": item.get('publication_date'),
        })
    return jobs

def main():
    all_jobs = []
    for source in SOURCES:
        print(f"Fetching from {source['name']}...")
        data = None
        if source['type'] == 'json':
            data = fetch_json(source['url'])
            if not data: continue
            
            if source['name'] == 'remotive':
                all_jobs.extend(parse_remotive(data))
            elif source['name'] == 'remoteok':
                all_jobs.extend(parse_remoteok(data))
            elif source['name'] == 'jobicy':
                all_jobs.extend(parse_jobicy(data))
            elif source['name'] == 'arbeitnow':
                all_jobs.extend(parse_arbeitnow(data))
            elif source['name'] == 'themuse':
                all_jobs.extend(parse_themuse(data))
        elif source['type'] == 'rss':
            data = fetch_rss(source['url'])
            if not data: continue
            all_jobs.extend(parse_weworkremotely(data))
        
        time.sleep(1) # Respectful delay

    print(f"Parsed {len(all_jobs)} jobs. Saving to database...")
    save_jobs(all_jobs)

if __name__ == "__main__":
    main()
