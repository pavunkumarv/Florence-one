import React, { useState } from 'react';
import { Home, Plus } from 'lucide-react';
import { TeamsStatCards } from './TeamsStatCards';
import { TeamsTable } from './TeamsTable';
import { TeamOverviewCard } from './TeamOverviewCard';
import { TopPerformingTeamCard } from './TopPerformingTeamCard';
import { UpcomingEventsCard } from './UpcomingEventsCard';
import { CreateTeamModal } from './CreateTeamModal';
import { initialTeams, initialTeamsStats } from '../../data/teamsData';
import { TeamItem, TeamsStatItem } from '../../types/teams';

interface TeamsViewProps {
  onNavigateHome?: () => void;
  onNotify?: (msg: string) => void;
}

export const TeamsView: React.FC<TeamsViewProps> = ({ onNavigateHome, onNotify }) => {
  const [teams, setTeams] = useState<TeamItem[]>(initialTeams);
  const [stats, setStats] = useState<TeamsStatItem[]>(initialTeamsStats);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCreateTeam = (newTeamData: Omit<TeamItem, 'id'>) => {
    const newId = String(teams.length + 1);
    const newTeam: TeamItem = {
      ...newTeamData,
      id: newId
    };

    const updated = [newTeam, ...teams];
    setTeams(updated);

    // Update stats dynamically
    setStats((prev) =>
      prev.map((s) => {
        if (s.id === 'total-teams') {
          return { ...s, value: updated.length, change: `↑ ${updated.length - 5}` };
        }
        if (s.id === 'team-members') {
          const totalMembers = updated.reduce((acc, curr) => acc + curr.membersCount, 0);
          return { ...s, value: totalMembers, change: '↑ 3' };
        }
        return s;
      })
    );

    onNotify?.(`Team "${newTeam.name}" successfully created!`);
  };

  return (
    <div className="p-6 sm:p-8 max-w-[1280px] w-full mx-auto space-y-6 pb-14 animate-in fade-in">
      {/* 1. Breadcrumb navigation */}
      <nav className="flex items-center gap-2 text-xs text-[#71887c]">
        <button
          onClick={onNavigateHome}
          className="hover:text-[#11241c] transition-colors flex items-center gap-1 cursor-pointer"
        >
          <Home className="w-4 h-4 text-[#71887c]" />
        </button>
        <span className="text-[#a5b8ad]">/</span>
        <span className="font-semibold text-[#11241c]">Teams</span>
      </nav>

      {/* 2. Top Header Title & Action Button with generous breathing room */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#11241c] tracking-tight font-display leading-tight">
            Teams
          </h1>
          <p className="text-xs sm:text-sm text-[#5a7266] mt-1 font-normal">
            Organize and manage your development teams efficiently.
          </p>
        </div>

        <div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="h-10 px-4 rounded-xl bg-[#0c342b] text-white text-xs sm:text-sm font-semibold hover:bg-[#144f41] transition-colors shadow-xs cursor-pointer inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Create Team</span>
          </button>
        </div>
      </div>

      {/* 3. Four Metric Stat Cards row */}
      <TeamsStatCards stats={stats} />

      {/* 4. Main 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: All Teams Table (~67%) */}
        <div className="lg:col-span-8">
          <TeamsTable
            teams={teams}
            onTeamClick={(team) => onNotify?.(`Selected ${team.name}`)}
          />
        </div>

        {/* Right Column: 3 Components from Image 2 (~33%) */}
        <div className="lg:col-span-4 space-y-4">
          <TeamOverviewCard />
          <TopPerformingTeamCard
            onViewDetails={() => onNotify?.('Viewing Frontend Development team details')}
          />
          <UpcomingEventsCard
            onViewCalendar={() => onNotify?.('Opening team calendar schedule')}
          />
        </div>
      </div>

      {/* Interactive Create Team Modal */}
      <CreateTeamModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleCreateTeam}
      />
    </div>
  );
};
