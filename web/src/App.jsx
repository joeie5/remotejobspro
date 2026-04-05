import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Jobs from './pages/Jobs';
import JobDetail from './pages/JobDetail';
import Profile from './pages/Profile';
import SavedJobs from './pages/SavedJobs';
import Matches from './pages/Matches';
import TopAppBar from './components/TopAppBar';
import BottomNavBar from './components/BottomNavBar';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-background text-on-surface">
        <TopAppBar />
        
        <main className="flex-grow pt-16 pb-24 px-4 max-w-5xl mx-auto w-full">
          <Routes>
            <Route path="/" element={<Navigate to="/jobs" replace />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:id" element={<JobDetail />} />
            <Route path="/matches" element={<Matches />} />
            <Route path="/saved" element={<SavedJobs />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>

        <BottomNavBar />
      </div>
    </Router>
  );
}

export default App;
