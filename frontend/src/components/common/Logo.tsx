import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl md:text-2xl',
    lg: 'text-3xl md:text-4xl',
    xl: 'text-5xl md:text-6xl',
  };

  const iconSizes = {
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-10 w-10',
    xl: 'h-14 w-14',
  };

  return (
    <div className={`relative font-bold tracking-tight select-none flex items-center gap-2 filter drop-shadow-[0_2px_8px_rgba(15,10,42,0.85)] ${sizeClasses[size]} ${className}`}>
      <div className={`${iconSizes[size]} rounded-lg flex items-center justify-center bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] shadow-[0_0_20px_rgba(139,92,246,0.3)]`}>
        <svg viewBox="0 0 24 24" fill="none" className="w-[60%] h-[60%]" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
          <path d="M13 13l6 6" />
        </svg>
      </div>
      <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-[#A78BFA] to-[#8B5CF6]">
        Vantage
      </span>
    </div>
  );
}
