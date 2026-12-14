import React from 'react';
import { BarChart2 } from 'lucide-react';
import { teamDistributions } from '../../data/teamsData';

export const TeamOverviewCard: React.FC = () => {
  // SVG Donut Calculations for radius=36, circumference=226.19
  const radius = 36;
  const circumference = 2 * Math.PI * radius; // ~226.19

  let accumulatedPercent = 0;
  const segments = teamDistributions.map((item) => {
    const strokeDasharray = `${(item.percentage / 100) * circumference} ${circumference}`;
    const strokeDashoffset = -((accumulatedPercent / 100) * circumference);
    accumulatedPercent += item.percentage;
    return {
      ...item,
      strokeDasharray,
      strokeDashoffset
    };
  });

  return (
    <div className="rounded-xl overflow-hidden shadow-2xs border border-[#e8ded3] bg-white transition-all hover:shadow-xs">
      {/* Header Bar matching Image 2 */}
      <div className="bg-[#0c342b] px-3.5 py-2 flex items-center gap-2">
        <BarChart2 className="w-3.5 h-3.5 text-white" />
        <h3 className="text-xs font-semibold text-white tracking-normal">Team Overview</h3>
      </div>

      {/* Body Content */}
      <div className="p-3.5 flex items-center justify-between gap-2.5">
        {/* Donut Chart with center text */}
        <div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            {/* Background ring */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="transparent"
              stroke="#f0ece6"
              strokeWidth="11"
            />
            {/* Segments */}
            {segments.map((seg, i) => (
              <circle
                key={i}
                cx="50"
                cy="50"
                r={radius}
                fill="transparent"
                stroke={seg.color}
                strokeWidth="11"
                strokeDasharray={seg.strokeDasharray}
                strokeDashoffset={seg.strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-700"
              />
            ))}
          </svg>

          {/* Center Label: 48 Members */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <span className="text-lg font-bold text-[#11241c] leading-none tracking-tight font-display">
              48
            </span>
            <span className="text-[10px] font-medium text-[#71887c] mt-0.5">Members</span>
          </div>
        </div>

        {/* Legend matching Image 2 */}
        <div className="flex-1 space-y-1.5 pl-1.5">
          {teamDistributions.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-[#3c5246] font-medium">{item.category}</span>
              </div>
              <span className="font-bold text-[#11241c]">{item.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
