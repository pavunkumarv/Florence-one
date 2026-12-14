import React from 'react';
import { Calendar, Video, ArrowRight } from 'lucide-react';
import { upcomingEvents } from '../../data/teamsData';

interface UpcomingEventsCardProps {
  onViewCalendar?: () => void;
}

export const UpcomingEventsCard: React.FC<UpcomingEventsCardProps> = ({
  onViewCalendar
}) => {
  return (
    <div className="rounded-xl overflow-hidden shadow-2xs border border-[#e8ded3] bg-white transition-all hover:shadow-xs">
      {/* Header Bar matching Image 2 */}
      <div className="bg-[#0c342b] px-3.5 py-2 flex items-center gap-2">
        <Calendar className="w-3.5 h-3.5 text-white" />
        <h3 className="text-xs font-semibold text-white tracking-normal">Upcoming Events</h3>
      </div>

      {/* Body Content */}
      <div className="p-3.5 space-y-2.5">
        {upcomingEvents.map((event, idx) => (
          <React.Fragment key={event.id}>
            {idx > 0 && <div className="border-t border-[#f0eae1]" />}
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-[#f2f7f4] border border-[#d6e5dc] flex items-center justify-center flex-shrink-0 text-[#124337]">
                {event.iconType === 'video' ? (
                  <Video className="w-3.5 h-3.5 text-[#124337]" />
                ) : (
                  <Calendar className="w-3.5 h-3.5 text-[#124337]" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold text-[#11241c] truncate">{event.title}</h4>
                <p className="text-[10px] text-[#71887c] mt-0.5">{event.time}</p>
              </div>
            </div>
          </React.Fragment>
        ))}

        {/* View Calendar Link at bottom right */}
        <div className="flex justify-end pt-1">
          <button
            onClick={onViewCalendar}
            className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#0c342b] hover:text-[#196546] transition-colors cursor-pointer group"
          >
            <span>View Calendar</span>
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
