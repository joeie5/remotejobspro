import React, { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';
import JobCard from '../components/JobCard';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

function Matches() {
  const { user } = useAuth();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) fetchMatches();
  }, [user]);

  async function fetchMatches() {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('job_alerts')
        .select(`
          id,
          match_score,
          remote_jobs (*)
        `)
        .eq('user_id', user.id)
        .order('match_score', { ascending: false });

      if (error) throw error;
      setMatches(data || []);
    } catch (err) {
      console.error('Error fetching matches:', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4">
      <header className="mb-12 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-2xl text-indigo-500 mb-4">
          <Zap className="w-8 h-8 fill-current" />
        </div>
        <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2">Smart Matches</h1>
        <p className="text-slate-600 font-medium max-w-md mx-auto">
          AI-powered opportunities tailored to your skills and preferences.
        </p>
      </header>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-64 bg-slate-100 animate-pulse rounded-[2.5rem]"></div>
          ))}
        </div>
      ) : matches.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {matches.map(match => (
            <div key={match.id} className="relative">
              <div className="absolute -top-3 -right-3 z-10 bg-indigo-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                {Math.round(match.match_score * 100)}% Match
              </div>
              <JobCard job={match.remote_jobs} />
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-slate-50 rounded-[2.5rem] p-12 text-center border-2 border-dashed border-slate-200">
          <h3 className="text-xl font-bold text-slate-900 mb-2">No matches yet</h3>
          <p className="text-slate-600">Update your profile to help our AI find the best roles for you.</p>
        </div>
      )}
    </div>
  );
}

export default Matches;
