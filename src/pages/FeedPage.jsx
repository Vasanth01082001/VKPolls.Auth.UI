import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const FeedPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="bg-[#211112] text-slate-100 font-display min-h-screen pb-24 relative overflow-x-hidden">
        {/* Header */}
        <header className="sticky top-0 z-50 flex items-center bg-[#211112]/95 backdrop-blur-md p-4 border-b border-primary/10 justify-between">
            <div className="flex size-10 shrink-0 items-center justify-center">
                <span className="material-symbols-outlined text-primary text-3xl cursor-pointer">menu</span>
            </div>
            <h2 className="text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center">ACTIVIST FEED</h2>
            <div className="flex w-10 items-center justify-end">
                <button className="relative flex items-center justify-center rounded h-10 w-10 bg-transparent text-primary">
                    <span className="material-symbols-outlined">notifications</span>
                    <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-primary"></span>
                </button>
            </div>
        </header>

        {/* Main Feed Area */}
        <main className="max-w-2xl mx-auto p-4 space-y-6">
            {/* Poll Card 1 */}
            <article className="industrial-border bg-slate-900/40 rounded shadow-2xl overflow-hidden border border-white/5">
                <div className="p-6">
                    <div className="mb-6">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">Urgent</span>
                            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">Climate Action &bull; 2h left</span>
                        </div>
                        <h3 className="text-white text-2xl font-black leading-tight mb-2 uppercase italic tracking-tighter">City-Wide Carbon Tax 2025</h3>
                        <p className="text-slate-300 text-sm font-medium leading-relaxed">Should our municipal council prioritize a 15% carbon levy on industrial transport by the start of the next fiscal year?</p>
                    </div>

                    <div className="space-y-3 mb-6">
                        <button className="w-full flex items-center justify-between border-2 border-slate-700 bg-slate-800 hover:bg-primary hover:border-primary transition-all p-4 group">
                            <span className="text-white font-bold uppercase tracking-tight">Full Implementation</span>
                            <span className="text-slate-500 group-hover:text-white font-mono">42%</span>
                        </button>
                        <button className="w-full flex items-center justify-between border-2 border-slate-700 bg-slate-800 hover:bg-primary hover:border-primary transition-all p-4 group">
                            <span className="text-white font-bold uppercase tracking-tight">Phased Approach (3 Years)</span>
                            <span className="text-slate-500 group-hover:text-white font-mono">38%</span>
                        </button>
                        <button className="w-full flex items-center justify-between border-2 border-slate-700 bg-slate-800 hover:bg-primary hover:border-primary transition-all p-4 group">
                            <span className="text-white font-bold uppercase tracking-tight">Oppose Policy</span>
                            <span className="text-slate-500 group-hover:text-white font-mono">20%</span>
                        </button>
                    </div>

                    <div className="flex gap-4 pt-4 border-t border-slate-800">
                        <button className="flex items-center gap-2 text-primary font-bold uppercase text-xs tracking-widest hover:opacity-80">
                            <span className="material-symbols-outlined text-lg">volunteer_activism</span>
                            Support
                        </button>
                        <button className="flex items-center gap-2 text-slate-400 font-bold uppercase text-xs tracking-widest hover:text-white transition-colors">
                            <span className="material-symbols-outlined text-lg">share</span>
                            Share
                        </button>
                        <div className="flex-1 flex justify-end">
                            <span className="text-slate-500 text-[10px] font-mono">ID: #ACT-7721</span>
                        </div>
                    </div>
                </div>
            </article>

            {/* Poll Card 2 */}
            <article className="industrial-border bg-slate-900/40 rounded shadow-2xl overflow-hidden border border-white/5">
                <div className="p-6">
                    <div className="mb-6">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="bg-primary/20 text-primary text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">National</span>
                            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">Social Justice &bull; 1d left</span>
                        </div>
                        <h3 className="text-white text-2xl font-black leading-tight mb-2 uppercase italic tracking-tighter">Universal Basic Income Pilot</h3>
                        <p className="text-slate-300 text-sm font-medium leading-relaxed">Proposal to launch a localized UBI trial for 5,000 households in high-need districts to evaluate community health impact.</p>
                    </div>
                    <div className="space-y-3 mb-6">
                        <button className="w-full flex items-center justify-between border-2 border-slate-700 bg-slate-800 hover:bg-primary hover:border-primary transition-all p-4 group">
                            <span className="text-white font-bold uppercase tracking-tight">Vote Yes (Authorize)</span>
                            <span className="text-slate-500 group-hover:text-white font-mono">65%</span>
                        </button>
                        <button className="w-full flex items-center justify-between border-2 border-slate-700 bg-slate-800 hover:bg-primary hover:border-primary transition-all p-4 group">
                            <span className="text-white font-bold uppercase tracking-tight">Needs Revision</span>
                            <span className="text-slate-500 group-hover:text-white font-mono">22%</span>
                        </button>
                    </div>
                    <div className="flex gap-4 pt-4 border-t border-slate-800">
                        <button className="flex items-center gap-2 text-primary font-bold uppercase text-xs tracking-widest hover:opacity-80">
                            <span className="material-symbols-outlined text-lg">volunteer_activism</span>
                            Support
                        </button>
                        <button className="flex items-center gap-2 text-slate-400 font-bold uppercase text-xs tracking-widest hover:text-white transition-colors">
                            <span className="material-symbols-outlined text-lg">share</span>
                            Share
                        </button>
                    </div>
                </div>
            </article>

            {/* Poll Card 3 */}
            <article className="industrial-border bg-slate-900/40 rounded shadow-2xl overflow-hidden border border-white/5 opacity-80">
                <div className="p-6">
                    <div className="mb-6">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="bg-primary/20 text-primary text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">Regional</span>
                            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">Infrastructure &bull; 4d left</span>
                        </div>
                        <h3 className="text-white text-2xl font-black leading-tight mb-2 uppercase italic tracking-tighter">Green Public Transit Expansion</h3>
                        <p className="text-slate-300 text-sm font-medium leading-relaxed">Should $50M in infrastructure funds be diverted from highway maintenance to electric light rail development?</p>
                    </div>
                    <div className="space-y-3 mb-6">
                        <button className="w-full flex items-center justify-between border-2 border-slate-700 bg-slate-800 hover:bg-primary hover:border-primary transition-all p-4 group">
                            <span className="text-white font-bold uppercase tracking-tight">Support Rail Move</span>
                            <span className="text-slate-500 group-hover:text-white font-mono">81%</span>
                        </button>
                        <button className="w-full flex items-center justify-between border-2 border-slate-700 bg-slate-800 hover:bg-primary hover:border-primary transition-all p-4 group">
                            <span className="text-white font-bold uppercase tracking-tight">Maintain Highways</span>
                            <span className="text-slate-500 group-hover:text-white font-mono">19%</span>
                        </button>
                    </div>
                    <div className="flex gap-4 pt-4 border-t border-slate-800">
                        <button className="flex items-center gap-2 text-primary font-bold uppercase text-xs tracking-widest hover:opacity-80">
                            <span className="material-symbols-outlined text-lg">volunteer_activism</span>
                            Support
                        </button>
                        <button className="flex items-center gap-2 text-slate-400 font-bold uppercase text-xs tracking-widest hover:text-white transition-colors">
                            <span className="material-symbols-outlined text-lg">share</span>
                            Share
                        </button>
                    </div>
                </div>
            </article>
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#211112]/95 backdrop-blur-lg border-t border-primary/20 px-6 py-3 flex items-center justify-between max-w-3xl mx-auto shadow-[0_-10px_20px_rgba(0,0,0,0.5)]">
            <button onClick={() => navigate('/feed')} className={`flex flex-col items-center gap-1 ${isActive('/feed') ? 'text-primary' : 'text-slate-500 hover:text-slate-300'}`}>
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: isActive('/feed') ? "'FILL' 1" : "" }}>front_hand</span>
                <span className="text-[10px] font-bold uppercase tracking-tighter">Feed</span>
            </button>
            <button onClick={() => navigate('/create-poll')} className="flex flex-col items-center justify-center -mt-8 size-14 rounded-full bg-primary text-white shadow-lg shadow-primary/30 active:scale-95 transition-transform">
                <span className="material-symbols-outlined text-3xl">add</span>
            </button>
            <button onClick={() => navigate('/profile')} className={`flex flex-col items-center gap-1 ${isActive('/profile') ? 'text-primary' : 'text-slate-500 hover:text-slate-300'}`}>
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: isActive('/profile') ? "'FILL' 1" : "" }}>person</span>
                <span className="text-[10px] font-bold uppercase tracking-tighter">Profile</span>
            </button>
        </nav>
    </div>
  );
};

export default FeedPage;
