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
    'inline-flex items-center justify-center font-mono font-bold uppercase tracking-wider transition-colors duration-150 rounded-none text-xs md:text-sm group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const variants = {
    primary: 'bg-[#1D1D1B] text-[#F3EFE6] hover:bg-[#EE4B22]',
    volt: 'bg-[#F6B81D] text-[#1D1D1B] border border-[#1D1D1B] hover:bg-[#1D1D1B] hover:text-[#F3EFE6]',
    outline: 'border border-[#1D1D1B] text-[#1D1D1B] hover:bg-[#F6B81D] bg-transparent',
    ghost: 'text-[#6E6A61] hover:text-[#1D1D1B] bg-transparent',
    danger: 'bg-[#EE4B22] text-white hover:bg-[#1D1D1B]',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-[11px]',
    md: 'px-5 py-2.5 text-xs',
    lg: 'px-7 py-3.5 text-sm',
    icon: 'p-2.5',
  };

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight className="ml-1.5 w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size]} ${className}`}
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
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size]} ${className}`}
      {...props}
    >
      {content}
    </button>
  );
};

export default Button;
