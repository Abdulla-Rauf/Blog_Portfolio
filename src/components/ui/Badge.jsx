import React from 'react';

export const Badge = ({ children, variant = 'default', size = 'sm', className = '' }) => {
  const baseStyles = 'inline-flex items-center font-mono font-medium rounded-none uppercase select-none tracking-wider';

  const variants = {
    default: 'bg-surface-card text-zinc-300 border border-white/10',
    volt: 'bg-volt/10 text-volt border border-volt/30',
    white: 'bg-white/10 text-white border border-white/20',
    outline: 'border border-zinc-700 text-zinc-400',
    success: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30',
  };

  const sizes = {
    xs: 'px-2 py-0.5 text-[10px]',
    sm: 'px-2.5 py-1 text-[11px]',
    md: 'px-3 py-1.5 text-xs',
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
