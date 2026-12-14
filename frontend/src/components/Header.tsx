import React from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  unreadCount?: number;
  placeholder?: string;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
  unreadCount = 1,
  placeholder = 'Search anything...'
}) => {
  return (
    <header className="h-[70px] px-8 sm:px-10 flex items-center justify-between border-b border-[#ebdcd0] bg-[#fdf4eb] sticky top-0 z-20 select-none">
      {/* Search Input Bar with generous width and spacing */}
      <div className="relative w-full max-w-[420px] sm:max-w-[460px]">
        {/* Search Icon */}
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#71887c]">
          <Search className="w-4 h-4" />
        </div>

        {/* Input Field */}
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full h-11 pl-11 pr-14 text-xs sm:text-[13px] bg-white/90 hover:bg-white border border-[#e2d8cb] rounded-full text-[#11241c] placeholder-[#8ca094] focus:outline-none focus:bg-white focus:border-[#0c342b] focus:ring-2 focus:ring-[#0c342b]/10 shadow-2xs transition-all"
        />

        {/* Shortcut Badge (⌘ K) */}
        <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
          <span className="px-2 py-0.5 rounded-md bg-[#f4ebe1] text-[#71887c] text-[11px] font-semibold tracking-tight border border-[#e2d8cb]">
            ⌘ K
          </span>
        </div>
      </div>

      {/* Right Controls: Notification Bell + Super Admin Profile with proper spacing */}
      <div className="flex items-center gap-4 sm:gap-5">
        {/* Notification Bell in rounded container with red badge */}
        <button
          className="relative w-10 h-10 rounded-full bg-white/80 hover:bg-white border border-[#ebdcd0] flex items-center justify-center text-[#465c51] hover:text-[#0c342b] transition-all shadow-2xs cursor-pointer"
          title="Notifications"
        >
          <Bell className="w-4.5 h-4.5" />
          {unreadCount > 0 && (
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#ef4444] ring-2 ring-white" />
          )}
        </button>

        {/* User Profile Pill */}
        <div className="flex items-center gap-2.5 py-1 px-2 rounded-xl hover:bg-white/50 cursor-pointer transition-colors border border-transparent hover:border-[#ebdcd0]/60">
          <div className="w-8.5 h-8.5 rounded-full bg-[#0c342b] text-white flex items-center justify-center text-xs font-bold tracking-wider shadow-2xs">
            SA
          </div>
          <span className="text-xs font-bold text-[#11241c]">Super Admin</span>
          <ChevronDown className="w-3.5 h-3.5 text-[#7d9287]" />
        </div>
      </div>
    </header>
  );
};
