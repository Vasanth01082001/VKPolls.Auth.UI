import React, { useState } from 'react';

export const Input = ({ label, type = 'text', icon, placeholder, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const currentType = isPassword && showPassword ? 'text' : type;

  return (
    <div className="flex flex-col gap-2">
      <label className="text-slate-300 text-xs font-bold uppercase tracking-widest pl-1">
        {label}
      </label>
      <div className="relative group flex items-stretch">
        <div className="relative flex-1">
          <input
            type={currentType}
            className={`form-input w-full bg-slate-900/50 border border-slate-800 focus:border-primary focus:ring-1 focus:ring-primary/30 rounded-lg h-14 ${icon ? 'px-12' : 'px-4'} text-slate-100 placeholder:text-slate-600 transition-all ${isPassword ? 'rounded-r-none border-r-0' : ''}`}
            placeholder={placeholder}
            {...props}
          />
          {icon && (
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors">
              {icon}
            </span>
          )}
        </div>
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="bg-slate-900/50 border border-slate-800 border-l-0 px-4 rounded-r-lg text-slate-500 hover:text-slate-300 transition-colors"
          >
            <span className="material-symbols-outlined">
              {showPassword ? 'visibility_off' : 'visibility'}
            </span>
          </button>
        )}
      </div>
    </div>
  );
};
