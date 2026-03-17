import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="bg-[#110809] font-display text-slate-100 min-h-screen flex flex-col relative overflow-x-hidden">
      <div className="fixed inset-0 grain-overlay z-0"></div>
      <div className="relative z-10 flex flex-col min-h-screen w-full max-w-md mx-auto px-4">
        <div className="flex items-center pt-8 pb-4 justify-between">
          <button className="text-slate-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
          <div className="h-1 w-12 bg-primary/40 rounded-full"></div>
        </div>
        <div className="flex-1 flex flex-col justify-center">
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
          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <label className="text-slate-300 text-xs font-bold uppercase tracking-widest pl-1">Identification</label>
              <div className="relative group">
                <input
                  className="w-full bg-slate-900/50 border border-slate-800 focus:border-primary focus:ring-1 focus:ring-primary/30 rounded-lg h-14 px-12 text-slate-100 placeholder:text-slate-600 transition-all font-display"
                  placeholder="Email or Mobile Number"
                  type="text"
                />
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors">
                  alternate_email
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-slate-300 text-xs font-bold uppercase tracking-widest pl-1">Access Key</label>
              <div className="relative group flex items-stretch">
                <div className="relative flex-1">
                  <input
                    className="w-full bg-slate-900/50 border border-slate-800 border-r-0 focus:border-primary focus:ring-1 focus:ring-primary/30 rounded-lg rounded-r-none h-14 px-12 text-slate-100 placeholder:text-slate-600 transition-all font-display"
                    placeholder="••••••••"
                    type={showPassword ? "text" : "password"}
                  />
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors">
                    lock
                  </span>
                </div>
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="bg-slate-900/50 border border-slate-800 border-l-0 px-4 rounded-r-lg text-slate-500 hover:text-slate-300 transition-colors"
                >
                  <span className="material-symbols-outlined">
                    {showPassword ? "visibility" : "visibility_off"}
                  </span>
                </button>
              </div>
            </div>
            <div className="flex justify-end">
              <a href="#" className="text-primary/80 hover:text-primary text-sm font-semibold transition-colors">
                Lost credentials?
              </a>
            </div>
            <button
              onClick={() => navigate('/feed')}
              className="w-full bg-primary hover:bg-primary/90 text-white font-black py-4 rounded-lg text-lg tracking-widest shadow-lg shadow-primary/20 transition-all active:scale-[0.98] uppercase"
            >
              INITIALIZE LOGIN
            </button>
            <button className="w-full flex items-center justify-center gap-3 bg-black border border-primary/60 hover:border-primary text-slate-100 font-bold py-4 rounded-lg text-sm tracking-[0.2em] transition-all uppercase group mt-4 shadow-[0_0_15px_rgba(230,55,70,0.2)] hover:shadow-[0_0_25px_rgba(230,55,70,0.4)] active:scale-[0.98]">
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
                <div className="w-full border-t border-slate-800"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-tighter">
                <span className="bg-[#110809] px-4 text-slate-500 font-bold">New Operative?</span>
              </div>
            </div>
            <button
              onClick={() => navigate('/register')}
              className="w-full border-2 border-slate-800 hover:border-slate-700 text-slate-300 font-bold py-4 rounded-lg text-sm tracking-widest transition-all uppercase"
            >
              Register Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;