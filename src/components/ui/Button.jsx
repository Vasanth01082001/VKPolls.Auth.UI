import React from 'react';

export const Button = ({ children, className = '', variant = 'primary', ...props }) => {
  const baseStyle = "w-full font-bold uppercase transition-all flex items-center justify-center gap-3";
  const variants = {
    primary: "bg-primary hover:bg-primary/90 text-white py-4 rounded-lg text-lg tracking-widest shadow-lg shadow-primary/20 active:scale-[0.98]",
    secondary: "border-2 border-slate-800 hover:border-slate-700 text-slate-300 py-4 rounded-lg text-sm tracking-widest active:scale-[0.98]",
    google: "bg-black border border-primary/60 hover:border-primary text-slate-100 py-4 rounded-lg text-sm tracking-[0.2em] shadow-[0_0_15px_rgba(230,55,70,0.2)] hover:shadow-[0_0_25px_rgba(230,55,70,0.4)] active:scale-[0.98] group"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
