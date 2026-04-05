import React, { useState } from 'react';
import { User, Mail, Globe, MapPin, Calculator, ShieldCheck, Tag } from 'lucide-react';
import { cn } from '../lib/utils';

const FormSection = ({ title, icon: Icon, children }) => (
  <div className="bg-surface-container rounded-3xl p-6 border border-surface-variant/20 mb-6">
    <div className="flex items-center gap-3 mb-6">
      <div className="p-2 bg-primary/10 rounded-xl text-primary">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="text-lg font-black tracking-tight text-on-surface">{title}</h3>
    </div>
    <div className="space-y-4">
      {children}
    </div>
  </div>
);

function Profile() {
  const [profile, setProfile] = useState({
    full_name: 'John Doe',
    email: 'john@example.com',
    country: 'United States',
    preferred_timezone: 'UTC-5',
    min_salary_usd: 120000,
    job_categories: ['engineering', 'design'],
    skills: ['React', 'Python', 'Node.js', 'PostgreSQL'],
    visa_required: false
  });

  return (
    <div className="max-w-2xl mx-auto">
      <header className="text-center mb-10">
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 border-4 border-background shadow-xl">
          <User className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-3xl font-black tracking-tight text-on-surface">{profile.full_name}</h1>
        <p className="text-on-surface-variant font-medium">{profile.email}</p>
      </header>

      <FormSection title="Account Details" icon={User}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-outline tracking-widest pl-1">Full Name</label>
            <input type="text" value={profile.full_name} className="w-full bg-surface-container-low border-none rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary/40 transition-all font-medium" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-outline tracking-widest pl-1">Email</label>
            <input type="email" value={profile.email} disabled className="w-full bg-surface-container-low border-none rounded-xl p-4 text-on-surface-variant cursor-not-allowed font-medium" />
          </div>
        </div>
      </FormSection>

      <FormSection title="Job Preferences" icon={Globe}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-outline tracking-widest pl-1">Preferred Timezone</label>
            <select className="w-full bg-surface-container-low border-none rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary/40 transition-all font-medium appearance-none">
              <option value="UTC-5">{profile.preferred_timezone}</option>
              <option value="UTC+0">UTC+0</option>
              <option value="UTC+8">UTC+8</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-outline tracking-widest pl-1">Min Salary (USD Annual)</label>
            <div className="relative">
               <Calculator className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
               <input type="number" value={profile.min_salary_usd} className="w-full bg-surface-container-low border-none rounded-xl py-4 pl-12 pr-4 text-on-surface focus:ring-2 focus:ring-primary/40 transition-all font-medium" />
            </div>
          </div>
        </div>

        <div className="space-y-2 mt-4">
          <label className="text-[10px] uppercase font-bold text-outline tracking-widest pl-1">Skills</label>
          <div className="flex flex-wrap gap-2 p-2 bg-surface-container-low rounded-xl">
            {profile.skills.map(skill => (
              <span key={skill} className="bg-primary/10 text-primary px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-2">
                {skill} <button className="hover:text-error">×</button>
              </span>
            ))}
            <input type="text" placeholder="Add skill..." className="bg-transparent border-none focus:ring-0 text-sm p-1 flex-grow" />
          </div>
        </div>
      </FormSection>

      <FormSection title="Work Authorization" icon={ShieldCheck}>
        <div className="flex items-center justify-between p-2">
          <div>
            <p className="font-bold text-on-surface">Require Visa Sponsorship</p>
            <p className="text-xs text-on-surface-variant font-medium">Toggle if you need companies to sponsor your visa.</p>
          </div>
          <button className={cn(
            "w-12 h-6 rounded-full transition-all duration-300 relative",
            profile.visa_required ? "bg-primary" : "bg-outline/30"
          )}>
            <div className={cn(
              "w-4 h-4 bg-white rounded-full absolute top-1 transition-all duration-300",
              profile.visa_required ? "right-1" : "left-1"
            )} />
          </button>
        </div>
      </FormSection>

      <button className="w-full bg-primary text-on-primary py-5 rounded-3xl font-black text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-primary/30 mb-12">
        Save Profile Changes
      </button>
    </div>
  );
}

export default Profile;
