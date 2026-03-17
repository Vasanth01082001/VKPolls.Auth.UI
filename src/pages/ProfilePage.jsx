import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-[#211112] font-display text-slate-100 min-h-screen flex flex-col relative overflow-hidden">
            <style dangerouslySetInnerHTML={{__html: `
                .glitch-border {
                    position: relative;
                    border: 2px solid #e63746;
                }
                .glitch-border::before {
                    content: '';
                    position: absolute;
                    top: -4px; left: -4px; right: -4px; bottom: -4px;
                    border: 1px solid rgba(230, 55, 70, 0.3);
                    pointer-events: none;
                }
                .industrial-grid {
                    background-image: radial-gradient(circle, #e6374615 1px, transparent 1px);
                    background-size: 20px 20px;
                }
            `}} />
            <div className="flex-1 flex flex-col w-full max-w-md mx-auto industrial-grid border-x border-primary/10 shadow-2xl pb-24">
                {/* Header */}
                <header className="flex items-center p-4 justify-between border-b border-primary/20 bg-[#211112]/80 backdrop-blur-md sticky top-0 z-10">
                    <div onClick={() => navigate('/feed')} className="flex size-10 shrink-0 items-center justify-center rounded-lg hover:bg-primary/10 cursor-pointer">
                        <span className="material-symbols-outlined text-primary">arrow_back</span>
                    </div>
                    <h2 className="text-primary text-lg font-extrabold leading-tight tracking-widest uppercase">Operative Profile</h2>
                    <div className="flex size-10 items-center justify-center rounded-lg hover:bg-primary/10 cursor-pointer">
                        <span className="material-symbols-outlined text-primary">settings</span>
                    </div>
                </header>

                {/* Profile Section */}
                <div className="flex p-6 flex-col items-center gap-6">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full"></div>
                        <div className="relative bg-center bg-no-repeat aspect-square bg-cover rounded-xl min-h-36 w-36 glitch-border overflow-hidden" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD92dWLYGbKjC_9cgU9mOscwXSqQxVPHyDAe1p0vZ-uGLqyuVlhsgVOoTaTCkL_HCLVuhFqLyuyAj4sS4cGj7YQz-C-9gQiR0T6On_dmkHOfpxRkewXNi8aL6i-Oj7DKgs1uTRU6-d4rD_0ZIFFsrubTQ2u2--AXZtTS7klcLPAXmNMDylFQLy6IU-wZgcoQ1VMjFtSyJj5lHGN_-UZF7cwhbBOtfijN088MPq3YixQwuJQHMHdKAPyUOl_S2dIiMvkHZ_CAEgjtaE")' }}>
                            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
                            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent"></div>
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-primary text-white p-1 rounded shadow-lg">
                            <span className="material-symbols-outlined text-sm">verified_user</span>
                        </div>
                    </div>
                    <div className="flex flex-col items-center justify-center text-center">
                        <p className="text-slate-100 text-2xl font-black leading-tight tracking-tighter uppercase italic">X-OPERATIVE 7721</p>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="size-2 bg-primary rounded-full animate-pulse"></span>
                            <p className="text-primary text-sm font-bold tracking-widest uppercase">Vanguard Class</p>
                        </div>
                    </div>
                    <button className="flex min-w-[200px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-slate-100 text-sm font-black leading-normal tracking-[0.2em] w-full border-b-4 border-red-900 active:border-b-0 active:translate-y-1 transition-all">
                        <span className="truncate uppercase flex items-center gap-2">
                            <span className="material-symbols-outlined text-lg">terminal</span>
                            Edit Tactical Data
                        </span>
                    </button>
                </div>

                {/* Stats Grid */}
                <div className="flex flex-wrap gap-3 px-6 py-4">
                    <div className="flex min-w-[100px] flex-1 basis-[fit-content] flex-col gap-1 rounded-xl border border-primary/20 bg-primary/5 p-4 items-center text-center backdrop-blur-sm">
                        <p className="text-primary tracking-tighter text-3xl font-black leading-tight italic">42</p>
                        <p className="text-slate-400 text-[10px] font-bold tracking-[0.15em] uppercase">Missions</p>
                    </div>
                    <div className="flex min-w-[100px] flex-1 basis-[fit-content] flex-col gap-1 rounded-xl border border-primary/20 bg-primary/5 p-4 items-center text-center backdrop-blur-sm">
                        <p className="text-primary tracking-tighter text-3xl font-black leading-tight italic">1.2K</p>
                        <p className="text-slate-400 text-[10px] font-bold tracking-[0.15em] uppercase">Votes Cast</p>
                    </div>
                    <div className="flex min-w-[100px] flex-1 basis-[fit-content] flex-col gap-1 rounded-xl border border-primary/20 bg-primary/5 p-4 items-center text-center backdrop-blur-sm">
                        <p className="text-primary tracking-tighter text-3xl font-black leading-tight italic">89</p>
                        <p className="text-slate-400 text-[10px] font-bold tracking-[0.15em] uppercase">Allies</p>
                    </div>
                </div>

                {/* Bio Section */}
                <div className="px-6 py-4 space-y-3">
                    <div className="flex items-center gap-2">
                        <div className="h-px bg-primary flex-1"></div>
                        <h3 className="text-primary text-xs font-black leading-tight tracking-[0.3em] uppercase">Personnel Bio</h3>
                        <div className="h-px bg-primary flex-1"></div>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed font-medium bg-[#211112]/40 p-4 border-l-2 border-primary italic">
                        Active in the subterranean networks since the 2021 blackout. Specialized in data extraction and community mobilization. Known for the Neo-Tokyo bypass.
                    </p>
                </div>

                {/* Operative Details */}
                <div className="px-6 py-4 space-y-4 mb-20">
                    <h3 className="text-primary text-xs font-black leading-tight tracking-[0.3em] uppercase mb-4">Operative Details</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-primary/5 border border-primary/10 p-3 rounded-lg">
                            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Gender Identity</p>
                            <p className="text-slate-100 font-bold mt-1 uppercase italic">Non-Binary / X</p>
                        </div>
                        <div className="bg-primary/5 border border-primary/10 p-3 rounded-lg">
                            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Date of Birth</p>
                            <p className="text-slate-100 font-bold mt-1 uppercase italic">12.08.1994</p>
                        </div>
                        <div className="bg-primary/5 border border-primary/10 p-3 rounded-lg">
                            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Origin Sector</p>
                            <p className="text-slate-100 font-bold mt-1 uppercase italic">District 9</p>
                        </div>
                        <div className="bg-primary/5 border border-primary/10 p-3 rounded-lg">
                            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Trust Index</p>
                            <p className="text-slate-100 font-bold mt-1 uppercase italic text-primary">98.4%</p>
                        </div>
                    </div>
                </div>

                {/* Bottom Navigation Bar */}
                <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto border-t border-primary/30 bg-[#211112]/95 backdrop-blur-xl px-4 pb-6 pt-3 flex gap-2 z-20">
                    <button onClick={() => navigate('/feed')} className="flex flex-1 flex-col items-center justify-end gap-1 text-slate-500 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined">dashboard</span>
                        <p className="text-[10px] font-bold tracking-widest uppercase">Hub</p>
                    </button>
                    <button className="flex flex-1 flex-col items-center justify-end gap-1 text-slate-500 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined">track_changes</span>
                        <p className="text-[10px] font-bold tracking-widest uppercase">Missions</p>
                    </button>
                    <button className="flex flex-1 flex-col items-center justify-end gap-1 text-slate-500 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined">groups</span>
                        <p className="text-[10px] font-bold tracking-widest uppercase">Community</p>
                    </button>
                    <button className="flex flex-1 flex-col items-center justify-end gap-1 text-primary">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
                        <p className="text-[10px] font-bold tracking-widest uppercase">Profile</p>
                    </button>
                </nav>
            </div>
        </div>
    );
};

export default ProfilePage;
