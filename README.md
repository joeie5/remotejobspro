# RemoteJobPulse 🌍

RemoteJobPulse is a premium, AI-powered remote job aggregator designed for the global workforce. It focuses on absolute transparency by extracting hidden metadata like salary ranges, timezone requirements, and visa sponsorship status using DeepSeek AI.

## 🚀 Features

- **Multi-Source Aggregation**: Real-time scraping from Remotive, We Work Remotely, RemoteOK, and more.
- **AI Salary Extraction**: Automatically identifies and estimates salary ranges from job descriptions using DeepSeek.
- **Smart Matching**: Connects your profile with the best jobs based on skills, timezone, and salary expectations.
- **Vibrant UI**: A modern, mobile-first design system with glassmorphism and beautiful micro-animations.
- **Instant Alerts**: Push notifications via Firebase Cloud Messaging for top-tier job matches.

## 🛠 Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Lucide Icons.
- **Database**: Supabase (PostgreSQL + Real-time).
- **Backend Workers**: Python, BeautifulSoup, DeepSeek API.
- **Notifications**: Firebase Cloud Messaging (FCM).

## 📦 Setup & Installation

### 1. Database (Supabase)
1. Create a new project on [Supabase](https://supabase.com).
2. Run the SQL located in `supabase/schema.sql` in the SQL Editor.

### 2. Backend Workers (Python)
1. Navigate to the `workers` folder: `cd workers`.
2. Create and activate a virtual environment.
3. Install dependencies: `pip install -r requirements.txt`.
4. Rename `.env` and add your `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `DEEPSEEK_API_KEY`.
5. Run the scraper: `python job_scraper.py`.
6. Run the AI extractor: `python salary_extractor.py`.

### 3. Frontend (React)
1. Navigate to the `web` folder: `cd web`.
2. Install dependencies: `npm install`.
3. Rename `.env` and add your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Start development server: `npm run dev`.

## 📜 License
MIT
