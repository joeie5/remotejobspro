import React, { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, RefreshCw } from 'lucide-react';
import JobCard from '../components/JobCard';
import FilterSidebar from '../components/FilterSidebar';
import { supabase } from '../lib/supabase';
import { cn } from '../lib/utils';

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: [],
    salary_min: 0,
    visa_sponsored: false,
    experience: [],
    search: ''
  });

  useEffect(() => {
    fetchJobs();
  }, [filters]);

  async function fetchJobs() {
    setLoading(true);
    try {
      let query = supabase
        .from('remote_jobs')
        .select('*')
        .eq('is_active', true)
        .order('posted_at', { ascending: false });

      if (filters.search) {
        query = query.or(`title.ilike.%${filters.search}%,company.ilike.%${filters.search}%,tech_stack.cs.{${filters.search}}`);
      }
      
      if (filters.category.length > 0) {
        query = query.in('category', filters.category);
      }

      if (filters.salary_min > 0) {
        query = query.gte('salary_min', filters.salary_min);
      }

      if (filters.visa_sponsored) {
        query = query.eq('visa_sponsored', true);
      }

      const { data, error } = await query;
      if (error) throw error;
      setJobs(data || []);
    } catch (err) {
      console.error('Error fetching jobs:', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex gap-8 relative">
      <FilterSidebar 
        filters={filters} 
        onUpdate={setFilters} 
        isOpen={isFilterOpen} 
        onClose={() => setIsFilterOpen(false)} 
      />

      <div className="flex-grow">
        {/* Search & Mobile Filter Toggle */}
        <section className="mb-8 flex gap-3">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
            <input 
              className="w-full bg-surface-container-low border-none rounded-2xl py-4 pl-12 pr-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/40 focus:bg-surface-container-lowest transition-all duration-300 shadow-sm" 
              placeholder="Search roles, skills, or companies" 
              type="text"
              value={filters.search}
              onChange={(e) => setFilters({...filters, search: e.target.value})}
            />
          </div>
          <button 
            onClick={() => setIsFilterOpen(true)}
            className="md:hidden bg-surface-container-high text-primary p-4 rounded-2xl hover:bg-primary hover:text-on-primary transition-all duration-300 shadow-sm"
          >
            <SlidersHorizontal className="w-6 h-6" />
          </button>
        </section>

        {/* Featured Section (example) */}
        {!filters.search && jobs.length > 0 && (
          <section className="mb-10 animate-fade-in">
             <div className="flex justify-between items-center mb-6 px-2">
                <h2 className="text-on-surface-variant text-xs font-bold uppercase tracking-[0.2em]">Featured Spotlight</h2>
             </div>
             <JobCard job={jobs[0]} is_featured={true} />
          </section>
        )}

        {/* List Section */}
        <section>
          <div className="flex justify-between items-center mb-6 px-2">
            <h2 className="text-on-surface-variant text-xs font-bold uppercase tracking-[0.2em]">
              {loading ? 'Discovering Jobs...' : `Showing ${jobs.length} Results`}
            </h2>
            <button 
              onClick={fetchJobs}
              className="text-primary font-bold text-sm flex items-center gap-1 hover:underline active:rotate-180 transition-transform duration-500"
            >
              <RefreshCw className={cn("w-4 h-4", loading && "animate-spin")} />
            </button>
          </div>

          <div className="space-y-4">
            {loading ? (
              // Skeleton UI
              [1, 2, 3].map(i => (
                <div key={i} className="h-32 bg-surface-container animate-pulse rounded-3xl w-full"></div>
              ))
            ) : jobs.length > 0 ? (
              jobs.map(job => (
                <JobCard key={job.id} job={job} />
              ))
            ) : (
              <div className="py-20 text-center">
                <p className="text-on-surface-variant font-medium">No results found for your filters.</p>
                <button 
                  onClick={() => setFilters({category: [], salary_min: 0, visa_sponsored: false, experience: [], search: ''})}
                  className="mt-4 text-primary font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Jobs;
