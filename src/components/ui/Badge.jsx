import React from 'react';

export const Badge = ({ children, variant = 'default', size = 'sm', className = '' }) => {
  const baseStyles =
    'inline-flex items-center font-mono font-bold rounded-none uppercase select-none tracking-wider';

  const variants = {
    default: 'bg-[#EAE3D5] text-[#1D1D1B]',
    volt: 'bg-[#F6B81D] text-[#1D1D1B]',
    white: 'bg-white text-[#1D1D1B] border border-[#1D1D1B]/30',
    outline: 'border border-[#1D1D1B] text-[#1D1D1B]',
    success: 'bg-[#2E9E5B] text-white',
  };

  const sizes = {
    xs: 'px-2 py-0.5 text-[10px]',
    sm: 'px-2.5 py-1 text-[11px]',
    md: 'px-3 py-1.5 text-xs',
  };

  return (
    <span className={`${baseStyles} ${variants[variant] || variants.default} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
