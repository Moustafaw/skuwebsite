
import React, { useState } from 'react';
import { SITE } from '../data/mockData';

const Logo: React.FC<{ className?: string }> = ({ className = "h-16" }) => {
  const [imgError, setImgError] = useState(false);

  // If a logo image is provided in SITE, prefer it. If it fails to load, fall back to SVG + text.
  if (SITE?.logo && !imgError) {
    return (
      <div className={`flex items-center overflow-visible ${className}`}>
        <img
          src={SITE.logo}
          alt="SKU"
          className="h-full w-auto max-h-full object-contain"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center leading-tight ${className}`}>
      {/* Hand-drawn style wavy icon */}
      <svg viewBox="0 0 100 60" className="h-2/3" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 45C30 20 70 20 90 45" stroke="#F4911F" strokeWidth="4" strokeLinecap="round" />
        <path d="M20 50C40 30 60 30 80 50" stroke="#F4911F" strokeWidth="4" strokeLinecap="round" />
        <path d="M30 55C45 40 55 40 70 55" stroke="#F4911F" strokeWidth="4" strokeLinecap="round" />
        <path d="M15 35C45 15 55 15 85 35" stroke="#F4911F" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <div className="flex flex-col items-center">
        <span className="text-2xl font-black tracking-tighter text-[#112229]">SKU</span>
        <div className="h-[1px] w-full bg-[#112229]/30 mt-0.5"></div>
        <span className="text-[7px] font-medium tracking-widest text-[#112229] uppercase italic mt-1">
          Seek · Knowledge · Unite
        </span>
      </div>
    </div>
  );
};

export default Logo;
