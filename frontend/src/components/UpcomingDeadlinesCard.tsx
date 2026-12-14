import React from 'react';
import { Calendar, ArrowRight, Code, Image as ImageIcon, FileText } from 'lucide-react';
import { DeadlineItem } from '../types';

interface UpcomingDeadlinesCardProps {
  deadlines: DeadlineItem[];
  onViewAll?: () => void;
}

export const UpcomingDeadlinesCard: React.FC<UpcomingDeadlinesCardProps> = ({
  deadlines,
  onViewAll
}) => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-[#eedfd1] shadow-[0_2px_8px_rgba(11,61,46,0.04)] flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#f4ede4]">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#0b3d2e]" />
          <h3 className="text-sm font-bold text-[#11241c]">Upcoming Deadlines</h3>
        </div>
        <button
          onClick={onViewAll}
          className="text-xs font-semibold text-[#0b3d2e] hover:text-[#186a51] flex items-center gap-1 transition-colors"
        >
          <span>View All</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Deadlines List */}
      <div className="py-2 space-y-3 flex-1 flex flex-col justify-center">
        {deadlines.map((item) => {
          let IconComp = Code;
          let iconBg = 'bg-[#e5f5ed] text-[#0b3d2e]';

          if (item.iconType === 'design') {
            IconComp = ImageIcon;
            iconBg = 'bg-[#e8f0fe] text-[#1d4ed8]';
          } else if (item.iconType === 'doc') {
            IconComp = FileText;
            iconBg = 'bg-[#e5f5ed] text-[#0b3d2e]';
          }

          return (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 p-2 rounded-xl hover:bg-[#faf5ee] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${iconBg}`}>
                  <IconComp className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#11241c] truncate">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-[#6c8277] truncate mt-0.5">
                    {item.projectCode} • <span className="text-[#11241c] font-medium">{item.dueText}</span>
                  </div>
                </div>
              </div>

              {/* Priority Badge */}
              <div
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                  item.priority === 'High'
                    ? 'bg-[#fee2e2] text-[#b91c1c]'
                    : 'bg-[#fef3c7] text-[#b45309]'
                }`}
              >
                {item.priority}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
