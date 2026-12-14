import React from 'react';
import { Users, TrendingUp, Trophy } from 'lucide-react';
import { statusDistributionData, topPerformerData } from '../../data/employeesData';

interface EmployeeTopCardsProps {
  totalCount: number;
}

export const EmployeeTopCards: React.FC<EmployeeTopCardsProps> = ({ totalCount }) => {
  // SVG Donut Calculations for Employee Status card: radius=34, circumference=213.63
  const radius = 34;
  const circumference = 2 * Math.PI * radius; // ~213.63

  let accumulatedPercent = 0;
  const segments = statusDistributionData.map((item) => {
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* 1. Total Employees Card */}
      <div className="relative bg-white rounded-2xl p-5 border border-[#e8ded3] shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="w-11 h-11 rounded-xl bg-[#e8f4ed] flex items-center justify-center flex-shrink-0 text-[#124337]">
            <Users className="w-5 h-5" />
          </div>
          <div className="flex items-center gap-1 bg-[#eaf4ee] text-[#166044] text-xs font-semibold px-2 py-0.5 rounded-full">
            <span>↑ 2%</span>
          </div>
        </div>

        <div className="mt-3.5 z-10">
          <div className="text-2xl sm:text-3xl font-bold text-[#11241c] tracking-tight leading-none font-display">
            {totalCount}
          </div>
          <div className="text-xs text-[#6e8578] font-medium mt-1.5">
            Total Employees
          </div>
        </div>

        {/* Decorative Wave */}
        <div className="absolute right-0 bottom-0 w-32 h-11 opacity-70 pointer-events-none">
          <svg
            className="w-full h-full text-[#34d399]/40"
            viewBox="0 0 120 40"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M0 32 C 20 35, 40 25, 60 20 C 80 15, 100 22, 120 8"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* 2. Overall Productivity Card */}
      <div className="relative bg-white rounded-2xl p-5 border border-[#e8ded3] shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="w-11 h-11 rounded-xl bg-[#e8f4ed] flex items-center justify-center flex-shrink-0 text-[#124337]">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="flex items-center gap-1 bg-[#eaf4ee] text-[#166044] text-xs font-semibold px-2 py-0.5 rounded-full">
            <span>↑ 5%</span>
          </div>
        </div>

        <div className="mt-3.5 z-10">
          <div className="text-2xl sm:text-3xl font-bold text-[#11241c] tracking-tight leading-none font-display">
            92%
          </div>
          <div className="text-xs text-[#6e8578] font-medium mt-1.5">
            Overall Productivity
          </div>
        </div>

        {/* Decorative Wave */}
        <div className="absolute right-0 bottom-0 w-32 h-11 opacity-70 pointer-events-none">
          <svg
            className="w-full h-full text-[#34d399]/40"
            viewBox="0 0 120 40"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M0 35 C 25 38, 50 18, 75 22 C 90 25, 105 15, 120 10"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* 3. Employee Status Donut Card matching Image template */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#e8ded3] shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
        <div className="text-xs sm:text-[13px] font-bold text-[#11241c] mb-2">
          Employee Status
        </div>

        <div className="flex items-center justify-between gap-3">
          {/* Donut Chart */}
          <div className="relative w-24 h-24 flex-shrink-0 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 90 90">
              <circle
                cx="45"
                cy="45"
                r={radius}
                fill="transparent"
                stroke="#f0ece6"
                strokeWidth="10"
              />
              {segments.map((seg, i) => (
                <circle
                  key={i}
                  cx="45"
                  cy="45"
                  r={radius}
                  fill="transparent"
                  stroke={seg.color}
                  strokeWidth="10"
                  strokeDasharray={seg.strokeDasharray}
                  strokeDashoffset={seg.strokeDashoffset}
                  strokeLinecap="round"
                  className="transition-all duration-700"
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="text-base font-bold text-[#11241c] leading-none font-display">
                {totalCount}
              </span>
              <span className="text-[10px] text-[#71887c] mt-0.5">Total</span>
            </div>
          </div>

          {/* Legend */}
          <div className="flex-1 space-y-1 pl-1">
            {statusDistributionData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-[#3c5246] font-medium">{item.label}</span>
                </div>
                <span className="font-bold text-[#11241c]">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Top Performer This Month Card matching Image template */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#e8ded3] shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs sm:text-[13px] font-bold text-[#11241c]">
            Top Performer This Month
          </span>
          <span className="bg-[#eaf4ee] text-[#166044] text-xs font-semibold px-2 py-0.5 rounded-full">
            {topPerformerData.trend}
          </span>
        </div>

        <div className="flex items-center gap-3.5 pt-1">
          <div className="w-12 h-12 rounded-xl bg-[#e8f4ed] flex items-center justify-center flex-shrink-0 text-[#124337] shadow-2xs">
            <Trophy className="w-6 h-6 text-[#124337]" />
          </div>

          <div className="min-w-0">
            <h4 className="text-sm sm:text-base font-bold text-[#11241c] truncate">
              {topPerformerData.name}
            </h4>
            <p className="text-xs text-[#71887c] mt-0.5">
              {topPerformerData.productivity}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
