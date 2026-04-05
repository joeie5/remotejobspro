import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  MapPin, 
  Clock, 
  DollarSign, 
  Globe, 
  ShieldCheck, 
  ExternalLink,
  Share2,
  Bookmark
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { cn } from '../lib/utils';

function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    fetchJob();
  }, [id]);

  async function fetchJob() {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('remote_jobs')
        .select('*')
        .eq('id', id)
        .single();
      if (error) throw error;
      setJob(data);
    } catch (err) {
      console.error('Error fetching job details:', err);
    } finally {
      setLoading(false);
    }
  }

  const shareJob = () => {
    if (navigator.share) {
      navigator.share({
        title: job.title,
        text: `Check out this job: ${job.title} at ${job.company}`,
        url: window.location.href,
      });
    }
  };

  if (loading) return (
    <div className=\"flex flex-col gap-6 animate-pulse\">
      <div className=\"h-10 w-32 bg-surface-container rounded-xl\"></div>
      <div className=\"h-64 bg-surface-container rounded-3xl\"></div>
      <div className=\"h-96 bg-surface-container rounded-3xl\"></div>
    </div>
  );

  if (!job) return <div>Job not found.</div>;

  return (
    <div className=\"max-w-3xl mx-auto pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700\">
      <button 
        onClick={() => navigate(-1)}
        className=\"flex items-center gap-2 text-primary font-bold mb-6 hover:-translate-x-1 transition-transform group\"
      >
        <ChevronLeft className=\"w-5 h-5 group-hover:scale-125 transition-transform\" /> Back to Jobs
      </button>

      <div className=\"bg-surface-container rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-primary-container/10 mb-8\">
        <div className=\"flex flex-col md:flex-row gap-8 items-start mb-10\">
          <div className=\"w-24 h-24 rounded-3xl bg-surface-container-highest flex items-center justify-center p-4 shadow-inner\">
            {job.company_logo_url ? (
              <img src={job.company_logo_url} alt={job.company} className=\"w-full h-full object-contain\" />
            ) : (
              <div className=\"text-4xl font-black text-primary/30 uppercase\">{job.company?.charAt(0)}</div>
            )}
          </div>
          
          <div className=\"flex-grow\">
            <h1 className=\"text-3xl md:text-5xl font-black tracking-tight text-on-surface mb-3 leading-tight\">
              {job.title}
            </h1>
            <div className=\"flex flex-wrap gap-4 text-on-surface-variant font-semibold\">
              <span className=\"flex items-center gap-1.5\"><Globe className=\"w-5 h-5 text-primary/60\" /> {job.company}</span>
              <span className=\"flex items-center gap-1.5\"><MapPin className=\"w-5 h-5 text-primary/60\" /> {job.location || 'Worldwide'}</span>
              <span className=\"flex items-center gap-1.5\"><Clock className=\"w-5 h-5 text-primary/60\" /> {job.job_type || 'Full-time'}</span>
            </div>
          </div>
        </div>

        <div className=\"grid grid-cols-1 md:grid-cols-3 gap-4 mb-10\">
          <div className=\"bg-primary/5 rounded-[2rem] p-5 border border-primary/10\">
            <p className=\"text-[10px] uppercase font-bold text-primary mb-2 tracking-widest\">Salary Estimate</p>
            <p className=\"text-xl font-black text-on-surface text-balance\">
              {job.salary_min ? `${job.salary_currency} ${Math.round(job.salary_min/1000)}k - ${Math.round(job.salary_max/1000)}k` : 'Not disclosed'}
            </p>
          </div>
          <div className={cn(\"rounded-[2rem] p-5 border\", job.visa_sponsored ? \"bg-tertiary-container/10 border-tertiary/20\" : \"bg-surface-container-highest/20 border-outline/10\")}>
            <p className=\"text-[10px] uppercase font-bold text-on-surface-variant mb-2 tracking-widest\">Visa Support</p>
            <p className={\"text-xl font-black flex items-center gap-2 \" + (job.visa_sponsored ? \"text-tertiary\" : \"text-on-surface-variant\")}>
               {job.visa_sponsored ? <ShieldCheck className=\"w-6 h-6\" /> : null}
               {job.visa_sponsored ? 'Available' : 'Unavailable'}
            </p>
          </div>
          <div className=\"bg-secondary-container/10 rounded-[2rem] p-5 border border-secondary/10\">
            <p className=\"text-[10px] uppercase font-bold text-secondary mb-2 tracking-widest\">Experience</p>
            <p className=\"text-xl font-black text-on-surface capitalize\">{job.experience_level || 'Mid-Senior'}</p>
          </div>
        </div>

        <h3 className=\"text-sm font-black uppercase tracking-[0.2em] text-outline mb-6\">Role Description</h3>
        <div 
          className=\"prose prose-on-surface max-w-none mb-10 text-on-surface/80 leading-relaxed\"
          dangerouslySetInnerHTML={{ __html: job.description }}
        ></div>

        {job.tech_stack?.length > 0 && (
          <div className=\"mb-10\">
            <h3 className=\"text-sm font-black uppercase tracking-[0.2em] text-outline mb-6\">Tech Stack</h3>
            <div className=\"flex flex-wrap gap-3\">
              {job.tech_stack.map(tech => (
                <span key={tech} className=\"bg-surface-container-high text-primary px-5 py-2.5 rounded-2xl text-sm font-bold border border-primary/5 hover:bg-primary hover:text-on-primary transition-all duration-300 cursor-default\">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className=\"flex flex-wrap md:flex-nowrap gap-4 pt-10 border-t border-surface-variant/20\">
          <a 
            href={job.url} 
            target=\"_blank\" 
            rel=\"noopener noreferrer\"
            className=\"w-full flex items-center justify-center gap-2 bg-primary text-on-primary px-10 py-5 rounded-[2rem] font-black text-xl hover:scale-[1.03] active:scale-95 transition-all shadow-2xl shadow-primary/30\"
          >
            Apply Now <ExternalLink className=\"w-6 h-6\" />
          </a>
          <div className=\"flex gap-4 w-full md:w-auto\">
            <button 
              onClick={() => setIsSaved(!isSaved)}
              className={cn(
                \"flex-grow md:flex-none p-5 rounded-[2rem] transition-all\",
                isSaved ? \"bg-secondary text-on-secondary shadow-lg shadow-secondary/20\" : \"bg-surface-container-high text-primary hover:bg-primary/10\"
              )}
            >
              <Bookmark className={cn(\"w-7 h-7\", isSaved && \"fill-current\")} />
            </button>
            <button 
              onClick={shareJob}
              className=\"flex-grow md:flex-none p-5 bg-surface-container-high rounded-[2rem] text-primary hover:bg-primary/10 transition-all font-bold\"
            >
              <Share2 className=\"w-7 h-7\" />
            </button>
          </div>
        </div>
      </div>

      <div className=\"bg-surface-container-low rounded-3xl p-8 border border-surface-variant/10 text-center\">
        <p className=\"text-on-surface-variant font-semibold\">Know someone for this role?</p>
        <p className=\"text-outline text-sm\">Job originally posted on {new Date(job.posted_at).toLocaleDateString()}</p>
      </div>
    </div>
  );\n}\n\nexport default JobDetail;\n
