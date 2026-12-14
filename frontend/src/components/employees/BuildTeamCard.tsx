import React from 'react';
import { Rocket, ArrowRight } from 'lucide-react';

interface BuildTeamCardProps {
  onLearnMore?: () => void;
}

export const BuildTeamCard: React.FC<BuildTeamCardProps> = ({ onLearnMore }) => {
  return (
    <div className="relative bg-[#0c342b] rounded-2xl p-5 text-white overflow-hidden shadow-xs hover:shadow-md transition-all">
      {/* Decorative background growth graph/arrow */}
      <div className="absolute right-0 bottom-0 w-32 h-24 opacity-25 pointer-events-none">
        <svg viewBox="0 0 100 80" fill="none" className="w-full h-full text-[#34d399]">
          <path
            d="M10 70 L 40 45 L 65 50 L 95 10"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M75 10 L 95 10 L 95 30"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="relative z-10 space-y-2">
        {/* Header Icon + Title */}
        <div className="flex items-center gap-2">
          <Rocket className="w-4 h-4 text-[#34d399]" />
          <h3 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Build a stronger team
          </h3>
        </div>

        {/* Description */}
        <p className="text-[11px] sm:text-xs text-[#a0b5aa] leading-relaxed">
          Explore productivity tools, track performance, and achieve more with Florence One.
        </p>

        {/* Action Button */}
        <div className="pt-2">
          <button
            onClick={onLearnMore}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#0c342b] text-xs font-bold hover:bg-white/90 transition-colors shadow-xs cursor-pointer group"
          >
            <span>Learn More</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
