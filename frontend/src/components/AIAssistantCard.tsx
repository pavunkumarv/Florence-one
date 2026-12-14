import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface AIAssistantCardProps {
  onExplore?: () => void;
}

export const AIAssistantCard: React.FC<AIAssistantCardProps> = ({
  onExplore
}) => {
  return (
    <div className="rounded-2xl p-6 bg-gradient-to-br from-[#0b3d2e] via-[#104d3b] to-[#17624b] text-white shadow-md shadow-[#0b3d2e]/15 relative overflow-hidden flex flex-col justify-between h-full border border-[#1b6b52]/40">
      {/* Background Decorative Ambient Leaves */}
      <div className="absolute right-0 bottom-0 pointer-events-none opacity-20">
        <svg width="220" height="180" viewBox="0 0 220 180" fill="none">
          <path
            d="M 120 180 C 120 90, 180 50, 220 30 C 220 100, 190 180, 120 180 Z"
            fill="#38e5a7"
          />
          <path
            d="M 60 180 C 60 110, 130 80, 180 60 C 170 130, 130 180, 60 180 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      {/* Top Sparkle & Content */}
      <div className="relative z-10">
        <div className="flex items-center gap-1.5 text-[#38e5a7] mb-2">
          <Sparkles className="w-4 h-4 fill-current" />
          <span className="text-[10px] font-bold tracking-wider uppercase">AI Intelligence</span>
        </div>

        <h3 className="text-xl font-bold text-white tracking-tight leading-snug max-w-[210px]">
          Let AI handle the heavy lifting
        </h3>

        <p className="text-xs text-white/80 mt-1.5 max-w-[210px] leading-relaxed">
          Generate tasks, analyze risks and get smart suggestions.
        </p>
      </div>

      {/* Button & Robot Character Layout */}
      <div className="relative z-10 mt-6 flex items-end justify-between">
        <button
          onClick={onExplore}
          className="px-4 py-2 bg-white text-[#0b3d2e] hover:bg-[#fff8ef] rounded-full text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-black/10 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Explore AI Assistant</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        {/* 3D AI Robot Mascot SVG with Laptop displaying Florence One Logo */}
        <div className="relative w-28 h-28 -mr-1 -mb-3 shrink-0">
          <svg viewBox="0 0 120 120" fill="none" className="w-full h-full drop-shadow-lg">
            {/* Soft Shadow */}
            <ellipse cx="60" cy="112" rx="35" ry="6" fill="#041a13" opacity="0.4" />

            {/* Robot Head */}
            <rect x="34" y="24" width="52" height="42" rx="16" fill="#ffffff" />
            <rect x="36" y="26" width="48" height="38" rx="14" fill="#f8fafc" />

            {/* Head Antenna */}
            <rect x="58" y="14" width="4" height="10" rx="2" fill="#cbd5e1" />
            <circle cx="60" cy="12" r="5" fill="#38e5a7" />

            {/* Face Screen */}
            <rect x="42" y="32" width="36" height="24" rx="8" fill="#0f172a" />

            {/* Cyan Glowing Eyes */}
            <circle cx="51" cy="44" r="3.5" fill="#38e5a7" />
            <circle cx="69" cy="44" r="3.5" fill="#38e5a7" />
            <circle cx="52" cy="43" r="1.2" fill="#ffffff" />
            <circle cx="70" cy="43" r="1.2" fill="#ffffff" />

            {/* Robot Body */}
            <path
              d="M 40 68 C 40 66, 80 66, 80 68 L 84 96 C 84 102, 36 102, 36 96 Z"
              fill="#ffffff"
            />
            {/* Robot Arm Left */}
            <ellipse cx="33" cy="78" rx="5" ry="12" transform="rotate(-15 33 78)" fill="#e2e8f0" />
            {/* Robot Arm Right */}
            <ellipse cx="87" cy="78" rx="5" ry="12" transform="rotate(15 87 78)" fill="#e2e8f0" />

            {/* Laptop Base */}
            <path
              d="M 38 98 L 82 98 L 86 103 L 34 103 Z"
              fill="#94a3b8"
            />
            {/* Laptop Screen / Lid Facing Us */}
            <rect x="44" y="80" width="32" height="20" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />

            {/* Florence One Star/Emblem on Laptop Lid */}
            <g transform="translate(60, 90)">
              {/* Mini 4-point Star Emblem */}
              <path
                d="M 0 -4 Q 0 0 4 0 Q 0 0 0 4 Q 0 0 -4 0 Q 0 0 0 -4 Z"
                fill="#0b3d2e"
              />
              <circle cx="0" cy="0" r="1.5" fill="#38e5a7" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
};
