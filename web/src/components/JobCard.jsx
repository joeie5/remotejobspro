import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, EyeOff, MapPin, Clock, DollarSign } from 'lucide-react';
import { cn } from '../lib/utils';

function JobCard({ job, onSave, onHide }) {
  const navigate = useNavigate();
  const {
    id,
    title,
    company,
    company_logo_url,
    salary_min,
    salary_max,
    salary_currency,
    location = "Worldwide",
    job_type = "Full-time",
    is_featured = false
  } = job;

  const formattedSalary = salary_min && salary_max 
    ? `${salary_currency} ${Math.round(salary_min/1000)}k - ${Math.round(salary_max/1000)}k`
    : "Salary hidden";

  const handleNavigate = () => {
    navigate(`/jobs/${id}`);
  };

  return (
    <div 
      onClick={handleNavigate}
      className={cn(
        "bg-surface-container rounded-3xl p-6 flex flex-col md:flex-row gap-6 items-start md:items-center hover:scale-[1.02] hover:bg-surface-container-lowest transition-all duration-300 shadow-sm hover:shadow-xl group border border-transparent hover:border-primary-container/20 cursor-pointer",
        is_featured && "border-primary/30 bg-primary/5"
      )}
    >
      <div className="w-16 h-16 rounded-2xl bg-surface-container-highest flex items-center justify-center p-3 shadow-inner">
        {company_logo_url ? (
          <img src={company_logo_url} alt={company} className="w-full h-full object-contain" />
        ) : (
          <div className="text-2xl font-bold text-primary/40">{company?.charAt(0)}</div>
        )}
      </div>

      <div className="flex-grow">
        <div className="flex flex-wrap gap-2 mb-2">
          <span className="label-font text-[10px] font-bold uppercase bg-primary-container/20 text-primary px-2 py-1 rounded-md flex items-center gap-1">
            <MapPin className="w-3 h-3" /> {location}
          </span>
          <span className="label-font text-[10px] font-bold uppercase bg-secondary-container/20 text-on-secondary-container px-2 py-1 rounded-md flex items-center gap-1">
            <Clock className="w-3 h-3" /> {job_type}
          </span>
        </div>
        <h4 className="text-xl font-extrabold text-on-surface tracking-tight group-hover:text-primary transition-colors capitalize">
          {title}
        </h4>
        <p className="text-on-surface-variant font-medium">{company}</p>
      </div>

      <div className="flex md:flex-col items-center md:items-end justify-between w-full md:w-auto gap-4">
        <div className="flex items-center gap-1 text-on-surface font-bold">
          <DollarSign className="w-4 h-4 text-primary" />
          <span className="label-font">{formattedSalary}</span>
        </div>
        
        <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
          <button 
            onClick={() => onSave?.(job.id)}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-high text-primary hover:bg-primary hover:text-on-primary transition-all active:scale-90"
          >
            <Bookmark className="w-5 h-5" />
          </button>
          <button 
            onClick={() => onHide?.(job.id)}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-high text-outline hover:bg-error hover:text-on-error transition-all active:scale-90"
          >
            <EyeOff className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default JobCard;
