import React from 'react';
import { FolderKanban, CheckCircle2, Clock, Users, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { StatItem } from '../types';

interface StatCardsProps {
  stats: StatItem[];
}

export const StatCards: React.FC<StatCardsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      {stats.map((stat) => {
        let IconComponent = FolderKanban;
        let iconBg = 'bg-[#e2f3eb] text-[#0c342b]';
        let strokeColor = '#10b981';

        if (stat.type === 'completed') {
          IconComponent = CheckCircle2;
          iconBg = 'bg-[#e2f3eb] text-[#0c342b]';
          strokeColor = '#10b981';
        } else if (stat.type === 'delayed') {
          IconComponent = Clock;
          iconBg = 'bg-[#fef3c7] text-[#b45309]';
          strokeColor = '#f97316';
        } else if (stat.type === 'team') {
          IconComponent = Users;
          iconBg = 'bg-[#e2f3eb] text-[#0c342b]';
          strokeColor = '#10b981';
        }

        return (
          <div
            key={stat.id}
            className="bg-white rounded-2xl p-4 border border-[#ebdcd0] shadow-[0_1px_3px_rgba(12,52,43,0.04)] relative overflow-hidden flex flex-col justify-between"
          >
            {/* Top row: Icon, Stat numbers, Trend badge */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${iconBg}`}>
                  <IconComponent className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[22px] font-bold text-[#11241c] leading-tight font-display">
                    {stat.value}
                  </div>
                  <div className="text-[11px] font-medium text-[#697d72] mt-0.5">
                    {stat.title}
                  </div>
                </div>
              </div>

              {/* Trend Pill */}
              <div
                className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                  stat.isPositive
                    ? 'bg-[#e7f8ee] text-[#15803d]'
                    : 'bg-[#fee2e2] text-[#b91c1c]'
                }`}
              >
                {stat.isPositive ? (
                  <ArrowUpRight className="w-3 h-3" />
                ) : (
                  <ArrowDownRight className="w-3 h-3" />
                )}
                <span>{stat.change}</span>
              </div>
            </div>

            {/* Sparkline wave curve */}
            <div className="mt-3 pt-1 -mx-4 -mb-4 px-4">
              <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="w-full h-8">
                <defs>
                  <linearGradient id={`grad-${stat.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={strokeColor} stopOpacity="0.18" />
                    <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {stat.isPositive ? (
                  <>
                    <path
                      d="M 0 32 C 35 34, 65 24, 100 18 C 135 12, 165 22, 200 8 L 200 40 L 0 40 Z"
                      fill={`url(#grad-${stat.id})`}
                    />
                    <path
                      d="M 0 32 C 35 34, 65 24, 100 18 C 135 12, 165 22, 200 8"
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="1.75"
                      strokeLinecap="round"
                    />
                  </>
                ) : (
                  <>
                    <path
                      d="M 0 14 C 35 12, 75 22, 115 26 C 155 30, 180 28, 200 34 L 200 40 L 0 40 Z"
                      fill={`url(#grad-${stat.id})`}
                    />
                    <path
                      d="M 0 14 C 35 12, 75 22, 115 26 C 155 30, 180 28, 200 34"
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="1.75"
                      strokeLinecap="round"
                    />
                  </>
                )}
              </svg>
            </div>
          </div>
        );
      })}
    </div>
  );
};
