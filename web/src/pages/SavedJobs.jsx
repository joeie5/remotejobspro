import React, { useState, useEffect } from 'react';
import { Bookmark, Trash2 } from 'lucide-react';
import JobCard from '../components/JobCard';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

function SavedJobs() {
  const { user } = useAuth();
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) fetchSavedJobs();
  }, [user]);

  async function fetchSavedJobs() {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('saved_jobs')
        .select(`
          id,
          remote_jobs (*)
        `)
        .eq('user_id', user.id);

      if (error) throw error;
      setSavedJobs(data || []);
    } catch (err) {
      console.error('Error fetching saved jobs:', err);
    } finally {
      setLoading(false);
    }
  }

  async function unsaveJob(savedJobId) {
    try {
      const { error } = await supabase
        .from('saved_jobs')
        .delete()
        .eq('id', savedJobId);
      
      if (error) throw error;
      setSavedJobs(prev => prev.filter(item => item.id !== savedJobId));
    } catch (err) {
      console.error('Error unsaving job:', err);
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <header className="mb-10 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl text-primary mb-4">
          <Bookmark className="w-8 h-8 fill-current" />
        </div>
        <h1 className="text-4xl font-black tracking-tight text-on-surface mb-2">Saved Opportunities</h1>
        <p className="text-on-surface-variant font-medium max-w-md mx-auto">
          Your personal collection of remote roles you're interested in.
        </p>
      </header>

      <div className="space-y-6">
        {loading ? (
          [1, 2].map(i => (
            <div key={i} className="h-40 bg-surface-container animate-pulse rounded-[2.5rem]"></div>
          ))
        ) : savedJobs.length > 0 ? (
          savedJobs.map(item => (
            <div key={item.id} className="relative group">
              <JobCard 
                job={item.remote_jobs} 
                onSave={() => unsaveJob(item.id)}
              />
            </div>
          ))
        ) : (
          <div className="bg-surface-container rounded-[2.5rem] p-12 text-center border-2 border-dashed border-outline/20">
            <h3 className="text-xl font-bold text-on-surface mb-2">Empty list</h3>
            <p className="text-on-surface-variant mb-6">You haven't saved any jobs yet. Start exploring!</p>
            <button className="bg-primary text-on-primary px-8 py-4 rounded-2xl font-bold shadow-lg shadow-primary/20">
              Browse Jobs
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default SavedJobs;
