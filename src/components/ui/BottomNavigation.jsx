import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export const BottomNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background-dark/95 backdrop-blur-lg border-t border-primary/20 px-6 py-3 flex items-center justify-between mx-auto shadow-[0_-10px_20px_rgba(0,0,0,0.5)] lg:max-w-md lg:mx-auto lg:rounded-t-3xl">
      <button 
        onClick={() => navigate('/feed')}
        className={`flex flex-col items-center gap-1 ${isActive('/feed') ? 'text-primary' : 'text-slate-500 hover:text-slate-300'}`}
      >
        <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: isActive('/feed') ? "'FILL' 1" : "" }}>front_hand</span>
        <span className="text-[10px] font-bold uppercase tracking-tighter">Feed</span>
      </button>

      <button 
        onClick={() => navigate('/create-poll')}
        className="flex flex-col items-center justify-center -mt-8 size-14 rounded-full bg-primary text-white shadow-lg shadow-primary/30 active:scale-95 transition-transform"
      >
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>

      <button 
        onClick={() => navigate('/profile')}
        className={`flex flex-col items-center gap-1 ${isActive('/profile') ? 'text-primary' : 'text-slate-500 hover:text-slate-300'}`}
      >
        <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: isActive('/profile') ? "'FILL' 1" : "" }}>person</span>
        <span className="text-[10px] font-bold uppercase tracking-tighter">Profile</span>
      </button>
    </nav>
  );
};
