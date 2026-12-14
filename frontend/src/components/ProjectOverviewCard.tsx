import React from 'react';
import { BarChart3, ArrowRight } from 'lucide-react';

interface ProjectOverviewCardProps {
  onViewDetails?: () => void;
}

export const ProjectOverviewCard: React.FC<ProjectOverviewCardProps> = ({
  onViewDetails
}) => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-[#eedfd1] shadow-[0_2px_8px_rgba(11,61,46,0.04)] flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#f4ede4]">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-[#0b3d2e]" />
          <h3 className="text-sm font-bold text-[#11241c]">Project Overview</h3>
        </div>
        <button
          onClick={onViewDetails}
          className="text-xs font-semibold text-[#0b3d2e] hover:text-[#186a51] flex items-center gap-1 transition-colors"
        >
          <span>View Details</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Donut Chart & Legend */}
      <div className="flex items-center justify-between gap-4 py-4">
        {/* SVG Donut Chart */}
        <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            {/* Background circle track */}
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="transparent"
              stroke="#f5ebe0"
              strokeWidth="12"
            />
            {/* 10% Delayed - Soft Salmon/Coral */}
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="transparent"
              stroke="#fca5a5"
              strokeWidth="12"
              strokeDasharray={`${(10 / 100) * 238.76} 238.76`}
              strokeDashoffset={`-${((75 + 15) / 100) * 238.76}`}
              strokeLinecap="round"
            />
            {/* 15% At Risk - Warm Amber / Sand */}
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="transparent"
              stroke="#fed7aa"
              strokeWidth="12"
              strokeDasharray={`${(15 / 100) * 238.76} 238.76`}
              strokeDashoffset={`-${(75 / 100) * 238.76}`}
              strokeLinecap="round"
            />
            {/* 75% On Track - Deep Forest Green */}
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="transparent"
              stroke="#0b3d2e"
              strokeWidth="12"
              strokeDasharray={`${(75 / 100) * 238.76} 238.76`}
              strokeDashoffset="0"
              strokeLinecap="round"
            />
          </svg>

          {/* Center Callout */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
            <span className="text-xl font-extrabold text-[#11241c] leading-tight">
              75%
            </span>
            <span className="text-[10px] font-semibold text-[#5f756a]">
              On Track
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-2.5 pl-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0b3d2e]" />
              <span className="font-medium text-[#11241c]">On Track</span>
            </div>
            <span className="font-bold text-[#11241c]">75%</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#fed7aa]" />
              <span className="font-medium text-[#11241c]">At Risk</span>
            </div>
            <span className="font-bold text-[#11241c]">15%</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#fca5a5]" />
              <span className="font-medium text-[#11241c]">Delayed</span>
            </div>
            <span className="font-bold text-[#11241c]">10%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
