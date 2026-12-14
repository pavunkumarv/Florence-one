import React, { useState } from 'react';
import {
  Users,
  Search,
  Filter,
  ChevronDown,
  MoreVertical,
  Code2,
  Server,
  Palette,
  ShieldCheck,
  TrendingUp,
  Lightbulb
} from 'lucide-react';
import { TeamItem } from '../../types/teams';

interface TeamsTableProps {
  teams: TeamItem[];
  onTeamClick?: (team: TeamItem) => void;
}

export const TeamsTable: React.FC<TeamsTableProps> = ({ teams, onTeamClick }) => {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'members' | 'utilization' | 'projects'>('name');

  const getTeamIcon = (iconType: TeamItem['iconType']) => {
    switch (iconType) {
      case 'code':
        return <Code2 className="w-4 h-4 text-[#34d399]" />;
      case 'server':
        return <Server className="w-4 h-4 text-[#34d399]" />;
      case 'design':
        return <Palette className="w-4 h-4 text-[#34d399]" />;
      case 'qa':
        return <ShieldCheck className="w-4 h-4 text-[#34d399]" />;
      case 'devops':
        return <TrendingUp className="w-4 h-4 text-[#34d399]" />;
      case 'research':
        return <Lightbulb className="w-4 h-4 text-[#34d399]" />;
    }
  };

  const filtered = teams.filter(
    (t) =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'members') return b.membersCount - a.membersCount;
    if (sortBy === 'utilization') return b.utilization - a.utilization;
    if (sortBy === 'projects') return b.activeProjects - a.activeProjects;
    return 0;
  });

  return (
    <div className="bg-white rounded-2xl border border-[#e8ded3] shadow-xs overflow-hidden">
      {/* Header toolbar with generous spacing matching Image 1 */}
      <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#f0eae1]">
        {/* Left: Title & Count */}
        <div className="flex items-center gap-2.5">
          <Users className="w-4 h-4 text-[#11241c]" />
          <h3 className="text-sm sm:text-base font-bold text-[#11241c]">
            All Teams ({teams.length})
          </h3>
        </div>

        {/* Right: Search, Filter, Sort with comfortable dimensions */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#8ca094] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search teams..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 pl-9 pr-3 text-xs sm:text-sm rounded-xl border border-[#e2d8cb] bg-white text-[#11241c] placeholder-[#8ca094] focus:outline-hidden focus:border-[#0c342b] w-40 sm:w-48 transition-all"
            />
          </div>

          {/* Filter Button */}
          <button className="h-9 flex items-center gap-1.5 px-3 rounded-xl border border-[#e2d8cb] bg-white text-xs font-semibold text-[#3b5245] hover:bg-[#faf4ee] transition-colors cursor-pointer">
            <Filter className="w-3.5 h-3.5 text-[#6c8577]" />
            <span>Filter</span>
          </button>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="h-9 appearance-none pl-3 pr-7 rounded-xl border border-[#e2d8cb] bg-white text-xs font-semibold text-[#3b5245] hover:bg-[#faf4ee] focus:outline-hidden cursor-pointer"
            >
              <option value="name">Sort by: Name</option>
              <option value="members">Sort by: Members</option>
              <option value="utilization">Sort by: Utilization</option>
              <option value="projects">Sort by: Projects</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#6c8577] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Table Container with comfortable row heights */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="border-b border-[#f0eae1] text-[#71887c] font-semibold text-xs bg-[#faf6f1]/60">
              <th className="py-3 px-6 font-semibold">Team Name</th>
              <th className="py-3 px-4 text-center font-semibold">Members</th>
              <th className="py-3 px-4 font-semibold">Utilization</th>
              <th className="py-3 px-4 text-center font-semibold">Active Projects</th>
              <th className="py-3 px-4 text-center font-semibold">Status</th>
              <th className="py-3 px-4 text-center font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f3ede5]">
            {sorted.map((team) => (
              <tr
                key={team.id}
                onClick={() => onTeamClick?.(team)}
                className="hover:bg-[#faf6f1] transition-colors cursor-pointer group"
              >
                {/* Team Name with Icon */}
                <td className="py-3.5 px-6">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#0c342b] flex items-center justify-center flex-shrink-0 shadow-xs text-[#34d399]">
                      {getTeamIcon(team.iconType)}
                    </div>
                    <div>
                      <div className="font-bold text-[#11241c] text-sm group-hover:text-[#0c342b] transition-colors">
                        {team.name}
                      </div>
                      <div className="text-xs text-[#71887c] mt-0.5">
                        {team.description}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Members */}
                <td className="py-3.5 px-4 text-center font-semibold text-[#11241c]">
                  {team.membersCount}
                </td>

                {/* Utilization with Progress Bar */}
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-[#11241c] text-xs w-8">
                      {team.utilization}%
                    </span>
                    <div className="w-24 sm:w-28 h-2 rounded-full bg-[#e8ded3] overflow-hidden">
                      <div
                        className="h-full bg-[#0c342b] rounded-full transition-all duration-500"
                        style={{ width: `${team.utilization}%` }}
                      />
                    </div>
                  </div>
                </td>

                {/* Active Projects */}
                <td className="py-3.5 px-4 text-center font-semibold text-[#11241c]">
                  {team.activeProjects}
                </td>

                {/* Status */}
                <td className="py-3.5 px-4 text-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#e2efe8] text-[#124337]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                    <span>{team.status}</span>
                  </span>
                </td>

                {/* Actions */}
                <td className="py-3.5 px-4 text-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onTeamClick?.(team);
                    }}
                    className="p-1 rounded-md text-[#8fa397] hover:text-[#11241c] hover:bg-[#e8ded3]/50 transition-colors cursor-pointer"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {sorted.length === 0 && (
          <div className="py-10 text-center text-xs text-[#71887c]">
            No teams found matching your search.
          </div>
        )}
      </div>
    </div>
  );
};
