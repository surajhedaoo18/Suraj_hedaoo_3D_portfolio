import React, { useState } from 'react';
import { SiteSettings } from '../types';

interface LogoProps {
  siteSettings?: SiteSettings;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
  darkMode?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  siteSettings,
  size = 'md',
  showText = true,
  className = '',
  darkMode = true,
}) => {
  const [imageError, setImageError] = useState(false);
  const logoUrl = siteSettings?.logoUrl;

  React.useEffect(() => {
    setImageError(false);
  }, [logoUrl]);

  // Size mappings
  const logoDimensions = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  }[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        className={`${logoDimensions} relative flex items-center justify-center shrink-0 overflow-hidden rounded-xl border border-[#D97706]/40 bg-[#0E1014] shadow-md group-hover:scale-105 group-hover:border-[#F6B73C] transition-all duration-300`}
      >
        {logoUrl && !imageError ? (
          <img
            src={logoUrl}
            alt={`${siteSettings?.artistName || 'Suraj Hedaoo'} Logo`}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover rounded-xl"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full border border-[#D97706] rotate-45 flex items-center justify-center bg-[#0E1014]">
            <span className="-rotate-45 font-bold text-[10px] text-[#D97706]">SH</span>
          </div>
        )}
      </div>

      {showText && (
        <div className="flex flex-col justify-center">
          <span
            className={`block text-[11px] font-bold tracking-[0.25em] uppercase font-sans transition-colors ${
              darkMode ? 'text-[#F5F7FA] group-hover:text-[#F6B73C]' : 'text-slate-900 group-hover:text-[#D97706]'
            }`}
          >
            {siteSettings?.artistName || 'SURAJ HEDAOO'}
          </span>
          <span className="block text-[9px] tracking-widest text-[#D97706] font-mono uppercase font-semibold">
            {siteSettings?.professionalTitle || '3D ENVIRONMENT ARTIST'}
          </span>
        </div>
      )}
    </div>
  );
};
