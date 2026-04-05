import React from 'react';
import { X, Search, Globe, Clock, Wallet, Shield, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

const FilterSection = ({ title, children }) => (
  <div className="mb-6">
    <h3 className="text-on-surface-variant text-xs font-bold uppercase tracking-[0.2em] mb-4 pl-1">{title}</h3>
    <div className="space-y-3">
      {children}
    </div>
  </div>
);

const Checkbox = ({ label, checked, onChange }) => (
  <label className="flex items-center gap-3 cursor-pointer group">
    <div className={cn(
      "w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200",
      checked ? "bg-primary border-primary" : "border-outline group-hover:border-primary/50"
    )}>
      {checked && <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>}
    </div>
    <span className={cn(
      "text-sm font-medium transition-colors",
      checked ? "text-on-surface" : "text-on-surface-variant group-hover:text-on-surface"
    )}>{label}</span>
  </label>
);

function FilterSidebar({ filters, onUpdate, onClose, isOpen }) {
  return (
    <aside className={cn(
      "fixed inset-y-0 left-0 z-[60] w-full max-w-xs bg-background shadow-2xl transform transition-transform duration-300 ease-in-out md:static md:translate-x-0 md:shadow-none md:z-0",
      isOpen ? "translate-x-0" : "-translate-x-full"
    )}>
      <div className="h-full flex flex-col p-6">
        <div className="flex justify-between items-center mb-8 md:hidden">
          <h2 className="text-xl font-black tracking-tight text-primary">Filters</h2>
          <button onClick={onClose} className="p-2 hover:bg-surface-variant/20 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar">
          <FilterSection title="Categories">
            <Checkbox label="Engineering" checked={filters.category?.includes('engineering')} onChange={() => {}} />
            <Checkbox label="Design" checked={filters.category?.includes('design')} onChange={() => {}} />
            <Checkbox label="Marketing" checked={filters.category?.includes('marketing')} onChange={() => {}} />
            <Checkbox label="Customer Support" checked={filters.category?.includes('customer_support')} onChange={() => {}} />
          </FilterSection>

          <FilterSection title="Salary (USD Annual)">
            <div className="px-1">
              <input 
                type="range" 
                min="0" 
                max="300000" 
                step="10000"
                className="w-full h-2 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary" 
              />
              <div className="flex justify-between mt-2 text-[10px] font-bold text-outline uppercase tracking-wider">
                <span>$0</span>
                <span>$300k+</span>
              </div>
            </div>
          </FilterSection>

          <FilterSection title="Work Authorization">
            <Checkbox label="Visa Sponsorship" checked={filters.visa_sponsored} onChange={() => {}} />
            <Checkbox label="Worldwide / No restrictions" checked={filters.worldwide} onChange={() => {}} />
          </FilterSection>

          <FilterSection title="Experience Level">
            <Checkbox label="Junior" checked={filters.experience?.includes('junior')} onChange={() => {}} />
            <Checkbox label="Mid-Level" checked={filters.experience?.includes('mid')} onChange={() => {}} />
            <Checkbox label="Senior" checked={filters.experience?.includes('senior')} onChange={() => {}} />
            <Checkbox label="Lead / Exec" checked={filters.experience?.includes('lead')} onChange={() => {}} />
          </FilterSection>
        </div>

        <div className="pt-6 mt-auto">
          <button className="w-full bg-primary text-on-primary py-4 rounded-2xl font-bold tracking-tight hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-primary/20">
            Apply Filters
          </button>
        </div>
      </div>
    </aside>
  );
}

export default FilterSidebar;
