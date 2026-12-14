import React from 'react';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { employeeInsightsData } from '../../data/employeesData';

interface EmployeeInsightsCardProps {
  onViewDetails?: () => void;
}

export const EmployeeInsightsCard: React.FC<EmployeeInsightsCardProps> = ({ onViewDetails }) => {
  // SVG Donut Calculations: radius=38, circumference=238.76
  const radius = 38;
  const circumference = 2 * Math.PI * radius; // ~238.76

  // 92% active, 8% on leave
  const activeLength = (employeeInsightsData.activePercentage / 100) * circumference;
  const leaveLength = ((100 - employeeInsightsData.activePercentage) / 100) * circumference;

  return (
    <div className="bg-white rounded-2xl border border-[#e8ded3] p-5 shadow-xs hover:shadow-md transition-all">
      {/* Header matching Image 2 */}
      <div className="flex items-center justify-between pb-3.5 border-b border-[#f0eae1]">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[#11241c]" />
          <h3 className="text-sm font-bold text-[#11241c]">Employee Insights</h3>
        </div>
        <button
          onClick={onViewDetails}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0c342b] hover:text-[#196546] transition-colors cursor-pointer group"
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* Donut Chart & Counts */}
      <div className="pt-4 flex items-center justify-between gap-4">
        {/* Donut Chart */}
        <div className="relative w-30 h-30 flex-shrink-0 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            {/* Background ring */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="transparent"
              stroke="#f0ece6"
              strokeWidth="12"
            />
            {/* Active Segment (92%) */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="transparent"
              stroke="#13523f"
              strokeWidth="12"
              strokeDasharray={`${activeLength} ${circumference}`}
              strokeDashoffset="0"
              strokeLinecap="round"
            />
            {/* On Leave Segment (8%) */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="transparent"
              stroke="#f59e0b"
              strokeWidth="12"
              strokeDasharray={`${leaveLength} ${circumference}`}
              strokeDashoffset={-activeLength}
              strokeLinecap="round"
            />
          </svg>

          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <span className="text-xl font-bold text-[#11241c] leading-none font-display">
              {employeeInsightsData.activePercentage}%
            </span>
            <span className="text-[11px] font-medium text-[#71887c] mt-0.5">Active</span>
          </div>
        </div>

        {/* Legend Breakdown matching Image 2 */}
        <div className="flex-1 space-y-2 pl-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#13523f]" />
              <span className="text-[#3c5246] font-medium">Active</span>
            </div>
            <span className="font-bold text-[#11241c]">{employeeInsightsData.activeCount}</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
              <span className="text-[#3c5246] font-medium">On Leave</span>
            </div>
            <span className="font-bold text-[#11241c]">{employeeInsightsData.onLeaveCount}</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#cbd5e1]" />
              <span className="text-[#3c5246] font-medium">Inactive</span>
            </div>
            <span className="font-bold text-[#11241c]">{employeeInsightsData.inactiveCount}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
