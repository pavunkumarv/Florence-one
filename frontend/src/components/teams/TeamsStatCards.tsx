import React from 'react';
import { Users, Code2, RefreshCw, Calendar } from 'lucide-react';
import { TeamsStatItem } from '../../types/teams';

interface TeamsStatCardsProps {
  stats: TeamsStatItem[];
}

export const TeamsStatCards: React.FC<TeamsStatCardsProps> = ({ stats }) => {
  const getIcon = (type: TeamsStatItem['type']) => {
    switch (type) {
      case 'teams':
        return <Users className="w-5 h-5 text-[#124337]" />;
      case 'members':
        return <Code2 className="w-5 h-5 text-[#124337]" />;
      case 'utilization':
        return <RefreshCw className="w-5 h-5 text-[#124337]" />;
      case 'projects':
        return <Calendar className="w-5 h-5 text-[#124337]" />;
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="relative bg-white rounded-2xl p-5 border border-[#e8ded3] shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
        >
          {/* Top Row: Icon + Value & Change Badge */}
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 rounded-xl bg-[#e8f4ed] flex items-center justify-center flex-shrink-0">
              {getIcon(stat.type)}
            </div>
            <div className="flex items-center gap-1 bg-[#eaf4ee] text-[#166044] text-xs font-semibold px-2 py-0.5 rounded-full">
              <span>{stat.change}</span>
            </div>
          </div>

          {/* Metric & Label with generous sizing matching Image 1 */}
          <div className="mt-3.5 z-10">
            <div className="text-2xl sm:text-3xl font-bold text-[#11241c] tracking-tight leading-none font-display">
              {stat.value}
            </div>
            <div className="text-xs text-[#6e8578] font-medium mt-1.5">
              {stat.title}
            </div>
          </div>

          {/* Subtle wavy chart SVG matching Image 1 */}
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
      ))}
    </div>
  );
};
