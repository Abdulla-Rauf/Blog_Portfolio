import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  icon = false,
  className = '',
  onClick,
  href,
  target,
  rel,
  disabled = false,
  type = 'button',
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-display font-bold uppercase tracking-wider transition-all duration-300 rounded-none text-xs md:text-sm group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const variants = {
    primary:
      'bg-white text-black hover:bg-volt hover:text-black shadow-sm hover:shadow-[0_0_20px_rgba(212,255,0,0.3)]',
    volt:
      'bg-volt text-black hover:bg-white hover:text-black font-extrabold shadow-[0_0_25px_rgba(212,255,0,0.25)]',
    outline:
      'border border-white/20 text-white hover:border-volt hover:text-volt bg-transparent backdrop-blur-sm',
    ghost:
      'text-zinc-400 hover:text-white bg-transparent hover:bg-white/5',
    danger:
      'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-[11px]',
    md: 'px-5 py-3 text-xs tracking-widest',
    lg: 'px-7 py-4 text-sm tracking-widest',
    icon: 'p-2.5',
  };

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight className="ml-1.5 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        onClick={onClick}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {content}
    </button>
  );
};

export default Button;
