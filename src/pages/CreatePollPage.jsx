import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreatePollPage = () => {
    const navigate = useNavigate();
    const [options, setOptions] = useState([
        { id: 1, text: 'Seize the broadcast tower' }, 
        { id: 2, text: 'Distribute the digital keys' }
    ]);
    const [title, setTitle] = useState('The Great Reclaim');
    const [description, setDescription] = useState('Define the terms of our independence. This choice determines the next phase of the underground movement.');

    const addOption = () => {
        setOptions([...options, { id: Date.now(), text: '' }]);
    };

    const removeOption = (id) => {
        if (options.length > 2) {
            setOptions(options.filter(o => o.id !== id));
        }
    };

    return (
        <div className="bg-[#211112] font-display text-slate-100 min-h-screen selection:bg-primary selection:text-white">
            <div className="fixed inset-0 gritty-overlay"></div>
            <div className="relative flex flex-col min-h-screen w-full max-w-2xl mx-auto border-x border-primary/10 bg-[#211112] shadow-2xl">
                {/* Header */}
                <header className="flex items-center p-6 justify-between border-b-2 border-primary/20">
                    <button onClick={() => navigate('/feed')} className="text-slate-100 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-3xl">close</span>
                    </button>
                    <h1 className="text-2xl font-black uppercase tracking-tighter italic">Assemble the Vote</h1>
                    <button className="text-slate-100 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-3xl">more_vert</span>
                    </button>
                </header>
                
                <main className="flex-1 p-6 space-y-12">
                    {/* Poll Name Field */}
                    <div className="group">
                        <label className="block mb-2">
                            <span className="text-xs font-bold uppercase tracking-widest text-primary">Mission Title</span>
                            <input 
                                className="w-full bg-transparent border-none px-0 py-4 text-3xl font-black uppercase placeholder:text-slate-500 focus:ring-0 industrial-underline transition-all focus:border-primary outline-none" 
                                placeholder="Enter the revolution title..." 
                                type="text" 
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                        </label>
                    </div>

                    {/* Description Field */}
                    <div className="group">
                        <label className="block mb-2">
                            <span className="text-xs font-bold uppercase tracking-widest text-primary">The Manifesto</span>
                            <textarea 
                                className="w-full bg-transparent border-none px-0 py-4 text-lg font-medium leading-relaxed placeholder:text-slate-500 focus:ring-0 industrial-underline min-h-[120px] resize-none outline-none" 
                                placeholder="What is our cause?"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </label>
                    </div>

                    {/* Poll Options Section */}
                    <section className="space-y-4">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xs font-bold uppercase tracking-widest text-primary">Strategic Options</h2>
                            <span className="text-[10px] uppercase font-bold px-2 py-1 bg-primary/10 text-primary border border-primary/20">Order of Priority</span>
                        </div>

                        {options.map((option, index) => (
                            <div key={option.id} className="flex items-center gap-4 bg-slate-800/30 p-4 border-l-4 border-primary group hover:bg-slate-800 transition-colors">
                                <div className="cursor-grab active:cursor-grabbing text-slate-400 group-hover:text-primary">
                                    <span className="material-symbols-outlined text-2xl">drag_indicator</span>
                                </div>
                                <div className="flex-1">
                                    <input 
                                        className="w-full bg-transparent border-none p-0 focus:ring-0 outline-none text-lg font-bold uppercase" 
                                        type="text" 
                                        value={option.text}
                                        onChange={(e) => {
                                            const newOptions = [...options];
                                            newOptions[index].text = e.target.value;
                                            setOptions(newOptions);
                                        }}
                                        placeholder="Add Strategy..."
                                    />
                                </div>
                                {options.length > 2 && (
                                    <button onClick={() => removeOption(option.id)} className="text-slate-500 hover:text-primary">
                                        <span className="material-symbols-outlined">close</span>
                                    </button>
                                )}
                            </div>
                        ))}

                        {/* Add Option Button */}
                        <button onClick={addOption} className="w-full flex items-center justify-center gap-2 py-4 border-2 border-dashed border-primary/30 hover:border-primary/60 hover:bg-primary/5 transition-all group">
                            <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">add_circle</span>
                            <span className="text-sm font-black uppercase tracking-tighter">Add Reinforcement Option</span>
                        </button>
                    </section>
                </main>

                {/* Footer / Action Area */}
                <footer className="p-6 pt-0 mt-auto relative z-10">
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2 px-2 py-2 bg-primary/5 border border-primary/10">
                            <span className="material-symbols-outlined text-primary text-sm">lock</span>
                            <span className="text-[10px] uppercase font-bold tracking-tight text-slate-500">Encrypted transmission active. Your identity remains anonymous.</span>
                        </div>
                        <button className="relative group overflow-hidden bg-primary text-white py-6 rounded-none shadow-[4px_4px_0px_0px_rgba(230,55,70,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all" onClick={() => navigate('/feed')}>
                            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                            <span className="relative z-10 text-xl font-black uppercase italic tracking-tighter">Publish to the Underground</span>
                        </button>
                    </div>
                </footer>

                {/* Gritty Industrial Accents */}
                <div className="absolute top-0 right-0 p-2 opacity-20 select-none pointer-events-none">
                    <span className="text-[8px] font-mono leading-none block text-right uppercase">System.Status: Active<br/>Protocol: V.09.2<br/>Sector: 004</span>
                </div>
            </div>
        </div>
    );
};

export default CreatePollPage;
