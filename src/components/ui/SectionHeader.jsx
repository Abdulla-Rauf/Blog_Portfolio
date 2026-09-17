import React from 'react';

export const SectionHeader = ({
  number,
  kicker,
  title,
  subtitle,
  align = 'left',
  className = '',
}) => {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col mb-12 md:mb-20 ${alignClass} ${className}`}>
      {/* Category Kicker with Number */}
      <div className="flex items-center gap-3 mb-4">
        {number && (
          <span className="font-mono text-xs text-volt font-bold tracking-widest px-2 py-0.5 bg-volt/10 border border-volt/30">
            {number}
          </span>
        )}
        {kicker && (
          <span className="font-mono text-xs text-zinc-400 uppercase tracking-widest">
            {kicker}
          </span>
        )}
      </div>

      {/* Main Title */}
      <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-tighter text-white leading-none">
        {title}
      </h2>

      {/* Subtitle */}
      {subtitle && (
        <p className="mt-4 max-w-2xl text-zinc-400 text-sm md:text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
