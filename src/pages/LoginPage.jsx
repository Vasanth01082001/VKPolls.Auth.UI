import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="bg-[#1a1d23] font-display text-slate-100 min-h-screen selection:bg-primary selection:text-white">
      <div className="fixed inset-0 pointer-events-none gritty-overlay"></div>
      <div className="relative flex flex-col min-h-screen w-full max-w-md mx-auto border-x border-primary/10 bg-[#1a1d23] shadow-2xl">
        <header className="flex items-center p-4 justify-between border-b border-primary/20 bg-[#1a1d23]/80 backdrop-blur-md sticky top-0 z-50">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 hover:bg-primary/10 rounded-full transition-colors">
            <span className="material-symbols-outlined text-primary">arrow_back</span>
          </button>
          <h2 className="text-slate-100 text-sm font-black uppercase tracking-[0.2em]">System Access</h2>
          <div className="w-10"></div>
        </header>
        <main className="flex-1 flex flex-col px-6 py-8">
          <div className="mb-12 text-center">
            <div className="inline-block mb-4 p-3 rounded-full bg-primary/10 border border-primary/20">
              <span className="material-symbols-outlined text-primary text-4xl">shield_person</span>
            </div>
            <h1 className="stencil-text text-4xl md:text-5xl font-extrabold text-slate-100 mb-2 tracking-tighter">
              RESTORE <br />
              <span className="text-primary">CONNECTION</span>
            </h1>
            <p className="text-slate-400 text-sm font-medium tracking-wide uppercase">Encrypted Access Only</p>
          </div>
        </main>
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Identification / Uplink</label>
              <span className="material-symbols-outlined text-xs text-primary">badge</span>
            </div>
            <div className="relative">
              <input
                required
                className="w-full bg-primary/5 border border-primary/20 rounded-none h-14 px-4 text-white placeholder:text-primary/30 focus:ring-0 focus:border-primary focus:bg-primary/10 transition-all font-mono text-sm uppercase tracking-wider"
                placeholder="ENTER IDENTIFIER"
                type="text"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Access Key</label>
              <span className="material-symbols-outlined text-xs text-primary">key</span>
            </div>
            <div className="relative flex items-stretch">
              <input
                required
                className="w-full bg-primary/5 border border-primary/20 border-r-0 rounded-none h-14 px-4 text-white placeholder:text-primary/30 focus:ring-0 focus:border-primary focus:bg-primary/10 transition-all font-mono text-sm"
                placeholder="********"
                type={showPassword ? "text" : "password"}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="bg-primary/5 border border-primary/20 border-l-0 px-4 rounded-none text-primary/50 hover:text-primary hover:bg-primary/10 transition-colors flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-sm">
                  {showPassword ? "visibility" : "visibility_off"}
                </span>
              </button>
            </div>
          </div>

          <div className="flex justify-end mt-[-1rem]">
            <a href="#" className="text-primary/60 hover:text-primary text-[10px] font-bold uppercase tracking-widest transition-colors tracking-[0.1em]">
              Lost credentials?
            </a>
          </div>

          <div className="pt-2">
            <button
              onClick={() => navigate('/feed')}
              className="group relative w-full h-16 bg-primary overflow-hidden transition-transform active:scale-[0.98]"
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative flex items-center justify-center gap-3">
                <span className="text-white text-lg font-black uppercase tracking-tighter">Initialize Login</span>
                <span className="material-symbols-outlined text-white">login</span>
              </div>
              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-white/40"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-white/40"></div>
            </button>
          </div>

          <button className="w-full flex items-center justify-center gap-3 bg-primary/5 border border-primary/20 hover:bg-primary/10 text-slate-100 font-bold py-4 rounded-none text-sm tracking-[0.2em] transition-all uppercase group mt-4 active:scale-[0.98]">
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform opacity-80" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
            </svg>
            <span className="font-black italic">OVERRIDE WITH GOOGLE CORE</span>
          </button>
          
          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-primary/20"></div>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-tighter">
              <span className="bg-[#1a1d23] px-4 text-slate-500 font-bold">New Operative?</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/register')}
            className="group relative w-full h-14 bg-transparent border border-primary/30 overflow-hidden transition-transform active:scale-[0.98] hover:border-primary/60"
          >
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative flex items-center justify-center gap-3">
              <span className="text-slate-300 group-hover:text-white text-[12px] font-bold uppercase tracking-widest transition-colors">Register Account</span>
            </div>
            <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-primary/50"></div>
            <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-primary/50"></div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;