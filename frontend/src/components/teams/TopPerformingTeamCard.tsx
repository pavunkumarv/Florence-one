import React from 'react';
import { Star, ArrowRight } from 'lucide-react';

interface TopPerformingTeamCardProps {
  onViewDetails?: () => void;
}

export const TopPerformingTeamCard: React.FC<TopPerformingTeamCardProps> = ({
  onViewDetails
}) => {
  return (
    <div className="rounded-xl overflow-hidden shadow-2xs border border-[#e8ded3] bg-white transition-all hover:shadow-xs">
      {/* Header Bar matching Image 2 */}
      <div className="bg-[#0c342b] px-3.5 py-2 flex items-center gap-2">
        <Star className="w-3.5 h-3.5 text-white fill-white" />
        <h3 className="text-xs font-semibold text-white tracking-normal">Top Performing Team</h3>
      </div>

      {/* Body Content */}
      <div className="p-3.5 flex flex-col justify-between gap-2.5">
        <div className="flex items-center gap-3">
          {/* Trophy Badge */}
          <div className="w-11 h-11 rounded-full bg-[#fdf2e2] border border-[#f8e1c6] flex items-center justify-center flex-shrink-0 shadow-2xs">
            <svg
              className="w-5 h-5 text-[#d97706]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
              <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
              <path d="M4 22h16" />
              <path d="M10 14.66V17c0 .55-.45 1-1 1H8c-.55 0-1 .45-1 1v1c0 .55.45 1 1 1h8c.55 0 1-.45 1-1v-1c0-.55-.45-1-1-1h-1c-.55 0-1-.45-1-1v-2.34" />
              <path d="M6 4h12a2 2 0 0 1 2 2v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6V6a2 2 0 0 1 2-2Z" />
            </svg>
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            <h4 className="text-xs sm:text-[12.5px] font-bold text-[#11241c] truncate">
              Frontend Development
            </h4>
            <p className="text-[10.5px] text-[#71887c] mt-0.5">95% Task Completion</p>
          </div>
        </div>

        {/* View Details Button at bottom right */}
        <div className="flex justify-end pt-0.5">
          <button
            onClick={onViewDetails}
            className="h-6.5 inline-flex items-center gap-1 px-3 rounded-full bg-[#dff0e6] text-[#0c342b] text-[10.5px] font-semibold hover:bg-[#d0ebd9] transition-colors cursor-pointer group"
          >
            <span>View Details</span>
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
