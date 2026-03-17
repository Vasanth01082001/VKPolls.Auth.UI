import React from 'react';
import { Outlet } from 'react-router-dom';
import { BottomNavigation } from '../ui/BottomNavigation';

export const AppLayout = ({ title = "ACTIVIST FEED" }) => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen relative overflow-x-hidden">
      {/* Background Effect */}
      <div className="fixed inset-0 grain-overlay z-0"></div>

      {/* Top Header */}
      <header className="sticky top-0 z-40 flex items-center bg-background-light dark:bg-background-dark/95 backdrop-blur-md p-4 border-b border-primary/10 justify-between lg:max-w-md lg:mx-auto">
        <div className="flex size-10 shrink-0 items-center justify-center cursor-pointer">
          <span className="material-symbols-outlined text-primary text-3xl">menu</span>
        </div>
        
        <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center truncate px-2">
            {title}
        </h2>
        
        <div className="flex w-10 items-center justify-end">
          <button className="relative flex items-center justify-center rounded h-10 w-10 bg-transparent text-primary hover:opacity-80 transition-opacity">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 max-w-md mx-auto min-h-screen pb-24">
        <Outlet />
      </main>

      {/* Footer Navigation */}
      <BottomNavigation />
    </div>
  );
};
