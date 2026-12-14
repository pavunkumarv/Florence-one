import React from 'react';
import { Calendar, ChevronDown } from 'lucide-react';

interface GreetingBannerProps {
  onDateRangeChange?: (range: string) => void;
}

export const GreetingBanner: React.FC<GreetingBannerProps> = () => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-1 pb-1">
      {/* Decorative Organic Vector Shape + Greeting Text */}
      <div className="flex items-center gap-3.5">
        {/* Abstract Leaf / Gem Graphic from Image 1 */}
        <div className="w-11 h-11 rounded-2xl bg-[#0c342b] flex items-center justify-center p-2 shadow-sm shadow-[#0c342b]/15 shrink-0">
          <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
            <path
              d="M20 4 C10 4 4 14 4 24 C4 34 16 36 20 36 C24 36 36 34 36 24 C36 14 30 4 20 4 Z"
              fill="#2ad198"
              fillOpacity="0.4"
            />
            <path
              d="M20 7 C13 11 10 19 12 27 C14 33 20 35 20 35 C20 35 26 33 28 27 C30 19 27 11 20 7 Z"
              fill="#fef6eb"
              fillOpacity="0.9"
            />
            <circle cx="20" cy="18" r="3" fill="#0c342b" />
          </svg>
        </div>

        <div>
          <h1 className="text-xl sm:text-[22px] font-bold text-[#11241c] tracking-tight font-display">
            Good morning, Super Admin!
          </h1>
          <p className="text-xs text-[#697d72] mt-0.5 font-normal">
            Here's what's happening with your projects today.
          </p>
        </div>
      </div>

      {/* Date Filter Pill Dropdown */}
      <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-[#e8ded2] rounded-xl text-xs font-medium text-[#11241c] hover:bg-[#faf5ee] transition-colors shadow-2xs">
        <Calendar className="w-3.5 h-3.5 text-[#697d72]" />
        <span>This Month</span>
        <ChevronDown className="w-3 h-3 text-[#7d9287]" />
      </button>
    </div>
  );
};
