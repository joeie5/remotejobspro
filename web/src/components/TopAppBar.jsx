import React from 'react';
import { Menu, User, Bell } from 'lucide-react';

function TopAppBar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-background/80 backdrop-blur-xl shadow-[0_20px_40px_rgba(50,41,79,0.06)] border-b border-surface-variant/20">
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-surface-variant/20 rounded-full transition-colors">
          <Menu className="w-6 h-6 text-primary" />
        </button>
        <h1 className="text-lg font-black tracking-tighter text-primary">REMOTEJOBPULSE</h1>
      </div>
      
      <div className="flex items-center gap-3">
        <button className="p-2 hover:bg-surface-variant/20 rounded-full transition-colors relative">
          <Bell className="w-6 h-6 text-outline" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-background"></span>
        </button>
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container p-0.5">
          <div className="w-full h-full rounded-full bg-primary/10 flex items-center justify-center">
            <User className="w-6 h-6 text-primary" />
          </div>
        </div>
      </div>
    </header>
  );
}

export default TopAppBar;
