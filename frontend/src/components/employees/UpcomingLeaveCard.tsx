import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { upcomingLeaveData } from '../../data/employeesData';

interface UpcomingLeaveCardProps {
  onViewAll?: () => void;
}

export const UpcomingLeaveCard: React.FC<UpcomingLeaveCardProps> = ({ onViewAll }) => {
  return (
    <div className="bg-white rounded-2xl border border-[#e8ded3] p-5 shadow-xs hover:shadow-md transition-all space-y-3.5">
      {/* Header matching Image 2 */}
      <div className="flex items-center justify-between pb-3 border-b border-[#f0eae1]">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#11241c]" />
          <h3 className="text-xs sm:text-sm font-bold text-[#11241c]">Upcoming Leave</h3>
        </div>
        <button
          onClick={onViewAll}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0c342b] hover:text-[#196546] transition-colors cursor-pointer group"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* Leave Entries */}
      <div className="space-y-3">
        {upcomingLeaveData.map((leave) => (
          <div key={leave.id} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#f1f6f3] border border-[#d6e5dc] flex items-center justify-center text-xs font-bold text-[#124337] flex-shrink-0">
                {leave.initials}
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#11241c]">{leave.name}</h4>
                <p className="text-[11px] text-[#71887c]">{leave.dates}</p>
              </div>
            </div>

            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                leave.status === 'Approved'
                  ? 'bg-[#ffedd5] text-[#c2410c]'
                  : 'bg-[#dbeafe] text-[#1e40af]'
              }`}
            >
              {leave.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
