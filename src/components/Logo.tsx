import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function Logo({ variant = 'dark', compact = false }: LogoProps) {
  const isLightText = variant === 'light';
  return (
    <div className="inline-flex items-center gap-3 select-none group">
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-ink shadow-md ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8"
          aria-hidden="true"
        >
          {/* Architectural concrete strata + valley V mark */}
          <path
            d="M6 12L16.5 32H22L11.5 12H6Z"
            fill="#F7F6F2"
          />
          <path
            d="M38 12L27.5 32H22L32.5 12H38Z"
            fill="#EA580C"
          />
          <path
            d="M17 12L22 21.8L27 12H17Z"
            fill="#94A3B8"
          />
          <rect x="6" y="34.5" width="32" height="3" rx="1.5" fill="#EA580C" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-base sm:text-lg font-extrabold tracking-tight ${
            isLightText ? 'text-white' : 'text-slate-ink'
          }`}
        >
          Valleyrock Concrete
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[11px] font-bold uppercase tracking-[0.2em] ${
              isLightText ? 'text-orange-400' : 'text-copper'
            }`}
          >
            Cibolo, TX
          </span>
        )}
      </div>
    </div>
  );
}
