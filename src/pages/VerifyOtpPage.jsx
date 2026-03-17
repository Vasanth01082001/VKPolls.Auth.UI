import React from 'react';
import { useNavigate } from 'react-router-dom';

const VerifyOtpPage = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-[#1a1d23] font-display text-slate-100 min-h-screen selection:bg-primary selection:text-white">
            <style dangerouslySetInnerHTML={{
                __html: `
                .tactical-glow { text-shadow: 0 0 10px rgba(230, 55, 70, 0.5); }
                .industrial-border { border-width: 3px; }
            `}} />
            <div className="fixed inset-0 pointer-events-none gritty-overlay"></div>
            <div className="relative flex flex-col min-h-screen w-full max-w-md mx-auto border-x border-primary/10 bg-[#1a1d23] shadow-2xl">
                {/* Top App Bar / Header */}
                <header className="flex items-center p-4 justify-between border-b border-primary/20 bg-[#1a1d23]/80 backdrop-blur-md sticky top-0 z-50">
                    <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 hover:bg-primary/10 rounded-full transition-colors">
                        <span className="material-symbols-outlined text-primary">arrow_back</span>
                    </button>
                    <h2 className="text-slate-100 text-sm font-black uppercase tracking-[0.2em]">Node Verification</h2>
                    <div className="w-10"></div>
                </header>

                <main className="flex-1 flex flex-col px-6 py-8">
                    {/* Title Section */}
                    <div className="mb-12">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="h-[2px] w-8 bg-primary"></div>
                            <span className="text-xs font-mono font-bold text-primary tracking-tighter uppercase">Signal Identified</span>
                        </div>
                        <h1 className="text-slate-100 font-mono text-4xl font-black leading-none tracking-tighter tactical-glow mb-4 italic">
                            VALIDATE <br />FREQUENCY
                        </h1>
                        <p className="text-slate-400 font-mono text-sm leading-relaxed max-w-[280px] border-l-2 border-primary/40 pl-4">
                            ENTER THE 4-DIGIT CODE SENT TO YOUR MOBILE DEVICE TO OVERRIDE SYSTEM LOCK.
                        </p>
                    </div>

                    {/* OTP Inputs */}
                    <div className="flex justify-between gap-3 mb-12">
                        <input className="w-16 h-20 bg-primary/5 border-primary industrial-border text-center text-3xl font-mono font-bold text-primary focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all" maxLength="1" placeholder="0" type="text" />
                        <input className="w-16 h-20 bg-primary/5 border-primary industrial-border text-center text-3xl font-mono font-bold text-primary focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all" maxLength="1" placeholder="0" type="text" />
                        <input className="w-16 h-20 bg-primary/5 border-primary industrial-border text-center text-3xl font-mono font-bold text-primary focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all" maxLength="1" placeholder="0" type="text" />
                        <input className="w-16 h-20 bg-primary/5 border-primary industrial-border text-center text-3xl font-mono font-bold text-primary focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all" maxLength="1" placeholder="0" type="text" />
                    </div>

                    {/* Signal Decay Timer */}
                    <div className="flex flex-col gap-4 p-5 bg-primary/5 border border-primary/20 rounded-lg mb-8">
                        <div className="flex justify-between items-end">
                            <div>
                                <p className="text-primary text-[10px] font-mono font-bold tracking-widest uppercase mb-1">Status</p>
                                <p className="text-slate-100 text-sm font-mono font-bold">SIGNAL DECAY</p>
                            </div>
                            <div className="text-right">
                                <p className="text-primary text-2xl font-mono font-black italic">59<span className="text-xs ml-1">S</span></p>
                            </div>
                        </div>
                        <div className="relative h-4 w-full bg-slate-800 rounded-sm overflow-hidden border border-primary/30">
                            <div className="absolute top-0 left-0 h-full bg-primary" style={{ width: '85%' }}></div>
                            {/* Scanline effect overlay */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent w-20 translate-x-1/2"></div>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                            <p className="text-primary/70 text-[10px] font-mono tracking-widest uppercase">Decaying channel integrity...</p>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-auto space-y-4">
                        <button onClick={() => navigate('/feed')} className="w-full bg-primary hover:bg-primary/90 text-[#1a1d23] font-mono font-black py-5 uppercase tracking-tighter text-lg transition-colors flex items-center justify-center gap-3">
                            Establish Connection
                            <span className="material-symbols-outlined text-xl">sensors</span>
                        </button>
                        <button className="w-full bg-transparent border border-slate-700 text-slate-600 font-mono font-bold py-4 uppercase tracking-tighter text-sm flex items-center justify-center gap-2 cursor-not-allowed" disabled>
                            <span className="material-symbols-outlined text-base">refresh</span>
                            Resend Signal
                        </button>
                        <div className="flex justify-center pt-4">
                            <p className="text-[9px] font-mono text-primary/40 uppercase tracking-[0.2em] text-center">
                                Secure Layer 7 Encryption // Node: 0xF29-K8
                            </p>
                        </div>
                    </div>
                </main>

                {/* Background subtle elements */}
                <div className="absolute inset-0 pointer-events-none opacity-5 overflow-hidden z-[0]">
                    <div className="absolute top-1/4 -left-20 w-80 h-80 border-4 border-primary rounded-full"></div>
                    <div className="absolute bottom-10 -right-20 w-60 h-60 border-2 border-primary rotate-45"></div>
                    <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(230, 55, 70, 0.2) 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
                </div>
            </div>
        </div>
    );
};

export default VerifyOtpPage;
