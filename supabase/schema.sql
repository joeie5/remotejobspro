-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Remote Jobs Table
CREATE TABLE IF NOT EXISTS remote_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source TEXT NOT NULL,
  external_id TEXT,
  title TEXT NOT NULL,
  company TEXT,
  company_logo_url TEXT,
  description TEXT,
  job_type TEXT,         -- 'full_time'|'contract'|'part_time'
  category TEXT,         -- 'engineering'|'design'|'marketing'|'customer_support'
  salary_min NUMERIC, 
  salary_max NUMERIC, 
  salary_currency TEXT DEFAULT 'USD',
  salary_type TEXT,      -- 'annual'|'hourly'|'monthly'
  salary_usd_annual NUMERIC,  -- normalized to USD annual
  timezones_required TEXT[],  -- ['UTC-5 to UTC+2']
  visa_sponsored BOOLEAN DEFAULT false,
  countries_allowed TEXT[],   -- ['worldwide'] or specific list
  countries_excluded TEXT[],
  tech_stack TEXT[],
  experience_level TEXT,      -- 'junior'|'mid'|'senior'|'lead'
  url TEXT NOT NULL,
  posted_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true,
  UNIQUE(source, external_id)
);

-- Users Table (extends Supabase Auth)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  subscription_tier TEXT DEFAULT 'free',
  country TEXT,
  preferred_timezone TEXT,
  skills TEXT[],
  min_salary_usd INTEGER,
  job_categories TEXT[],
  visa_required BOOLEAN DEFAULT false,
  fcm_token TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Job Alerts Table
CREATE TABLE IF NOT EXISTS job_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  job_id UUID REFERENCES remote_jobs(id),
  match_score INTEGER,
  sent_at TIMESTAMPTZ DEFAULT NOW()
);

-- Saved Jobs Table
CREATE TABLE IF NOT EXISTS saved_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  job_id UUID REFERENCES remote_jobs(id),
  status TEXT DEFAULT 'saved', -- 'saved'|'applied'|'ignored'
  applied_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, job_id)
);

-- RLS Policies
ALTER TABLE remote_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_jobs ENABLE ROW LEVEL SECURITY;

-- Remote Jobs: Everyone can read active jobs
CREATE POLICY "Public can read active jobs" ON remote_jobs
  FOR SELECT USING (is_active = true);

-- Users: Users can only read/write their own profile
CREATE POLICY "Users can manage own profile" ON users
  USING (auth.uid() = id);

-- Job Alerts: Users can only read their own alerts
CREATE POLICY "Users can read own alerts" ON job_alerts
  FOR SELECT USING (auth.uid() = user_id);

-- Saved Jobs: Users can manage their own saved jobs
CREATE POLICY "Users can manage own saved jobs" ON saved_jobs
  USING (auth.uid() = user_id);
