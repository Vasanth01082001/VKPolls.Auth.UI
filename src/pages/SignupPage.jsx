import React from 'react';
import { useNavigate } from 'react-router-dom';

const SignupPage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#1a1d23] font-display text-slate-100 min-h-screen selection:bg-primary selection:text-white pb-10">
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
          <div className="mb-10">
            <div className="flex justify-between items-end mb-2">
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Initialization Phase 01</span>
              <span className="text-[10px] font-bold text-primary/60 uppercase tracking-widest">33% Complete</span>
            </div>
            <div className="h-1 w-full bg-primary/10 flex gap-1">
              <div className="h-full w-1/3 bg-primary relative">
                <div className="absolute inset-0 bg-white/20"></div>
              </div>
              <div className="h-full w-1/3 bg-primary/10"></div>
              <div className="h-full w-1/3 bg-primary/10"></div>
            </div>
          </div>

          <div className="mb-8">
            <h1 className="text-slate-100 text-4xl font-black leading-none mb-4 uppercase italic">
              Join The <span className="text-primary">Movement</span>
            </h1>
            <p className="text-slate-400 text-sm font-medium leading-relaxed border-l-2 border-primary pl-4">
              Enter your credentials to join the global resistance. Secure encrypted link required for full operational clearance.
            </p>
          </div>

          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); navigate('/verify-otp'); }}>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email / Mobile Uplink</label>
                <span className="material-symbols-outlined text-xs text-primary">lock</span>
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
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Security Cipher</label>
                <span className="material-symbols-outlined text-xs text-primary">shield</span>
              </div>
              <div className="relative">
                <input
                  required
                  className="w-full bg-primary/5 border border-primary/20 rounded-none h-14 px-4 text-white placeholder:text-primary/30 focus:ring-0 focus:border-primary focus:bg-primary/10 transition-all font-mono text-sm"
                  placeholder="********"
                  type="password"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Verify Cipher</label>
                <span className="material-symbols-outlined text-xs text-primary">verified_user</span>
              </div>
              <div className="relative">
                <input
                  required
                  className="w-full bg-primary/5 border border-primary/20 rounded-none h-14 px-4 text-white placeholder:text-primary/30 focus:ring-0 focus:border-primary focus:bg-primary/10 transition-all font-mono text-sm"
                  placeholder="********"
                  type="password"
                />
              </div>
            </div>

            <div className="pt-6">
              <button
                type="submit"
                className="group relative w-full h-16 bg-primary overflow-hidden transition-transform active:scale-[0.98]"
              >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative flex items-center justify-center gap-3">
                  <span className="text-white text-lg font-black uppercase tracking-tighter">Initialize Registration</span>
                  <span className="material-symbols-outlined text-white">bolt</span>
                </div>
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-white/40"></div>
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-white/40"></div>
              </button>
            </div>
          </form>

          <div className="mt-10 py-8">
            <p className="text-[10px] text-center text-primary/40 uppercase tracking-[0.3em] leading-relaxed">
              All communications are end-to-end encrypted.<br />
              By proceeding, you accept the protocol terms.
            </p>
          </div>
        </main>

        {/* Decorative UI Elements */}
        <div className="absolute bottom-4 left-4 pointer-events-none opacity-20 hidden lg:block">
          <div className="text-[8px] font-mono text-primary">
            LOC_DATA: REQ_0492<br />
            SIG_STRENGTH: OPTIMAL<br />
            ENC_TYPE: AES-256
          </div>
        </div>
        <div className="absolute top-1/2 -right-4 w-8 h-32 bg-primary/10 border-l border-primary/20 flex flex-col items-center justify-around py-4 pointer-events-none hidden lg:flex">
          <div className="w-1 h-1 bg-primary rounded-full"></div>
          <div className="w-1 h-1 bg-primary rounded-full opacity-50"></div>
          <div className="w-1 h-1 bg-primary rounded-full opacity-25"></div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;