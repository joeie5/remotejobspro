import React from 'react';
import { NavLink } from 'react-router-dom';
import { Briefcase, Bookmark, User, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

const NavItem = ({ to, icon: Icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      cn(
        "flex flex-col items-center justify-center px-5 py-2 transition-all duration-300 rounded-2xl gap-1",
        isActive
          ? "bg-tertiary-container text-on-tertiary-container scale-110 shadow-lg shadow-tertiary-container/20"
          : "text-primary/60 hover:text-primary hover:bg-primary/5"
      )
    }
  >
    <Icon className="w-6 h-6" />
    <span className="text-[11px] font-semibold uppercase tracking-wider">{label}</span>
  </NavLink>
);

function BottomNavBar() {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-4 bg-background/80 backdrop-blur-xl rounded-t-3xl shadow-[0_-10px_40px_rgba(50,41,79,0.04)] border-t border-surface-variant/20">
      <NavItem to="/jobs" icon={Briefcase} label="Jobs" />
      <NavItem to="/matches" icon={Zap} label="Matches" />
      <NavItem to="/saved" icon={Bookmark} label="Saved" />
      <NavItem to="/profile" icon={User} label="Profile" />
    </nav>
  );
}

export default BottomNavBar;
