import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';

export const AuthLayout = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex flex-col relative overflow-x-hidden">
      <div className="fixed inset-0 grain-overlay z-0"></div>
      
      <div className="relative z-10 flex flex-col min-h-screen w-full max-w-md mx-auto px-4">
        {/* Top Header - Typical in Auth Screens */}
        <div className="flex items-center pt-8 pb-4 justify-between">
          <button 
            onClick={() => navigate(-1)} 
            className="text-slate-400 hover:text-primary transition-colors"
          >
           {/* Fallback to simple arrow if material icons aren't loaded */}
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
          <div className="h-1 w-12 bg-primary/40 rounded-full"></div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col justify-center pb-8">
            <Outlet />
        </div>
      </div>
    </div>
  );
};
