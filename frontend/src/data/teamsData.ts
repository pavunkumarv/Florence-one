import { TeamItem, TeamsStatItem, TeamMemberDistribution, UpcomingEventItem } from '../types/teams';

export const initialTeamsStats: TeamsStatItem[] = [
  {
    id: 'total-teams',
    title: 'Total Teams',
    value: 6,
    change: '↑ 1',
    type: 'teams'
  },
  {
    id: 'team-members',
    title: 'Team Members',
    value: 48,
    change: '↑ 2',
    type: 'members'
  },
  {
    id: 'overall-utilization',
    title: 'Overall Utilization',
    value: '92%',
    change: '↑ 3%',
    type: 'utilization'
  },
  {
    id: 'active-projects',
    title: 'Active Projects',
    value: 12,
    change: '↑ 1',
    type: 'projects'
  }
];

export const initialTeams: TeamItem[] = [
  {
    id: '1',
    name: 'Frontend Development',
    description: 'UI/UX and frontend development',
    iconType: 'code',
    membersCount: 8,
    utilization: 95,
    activeProjects: 3,
    status: 'Active'
  },
  {
    id: '2',
    name: 'Backend Development',
    description: 'APIs and server-side logic',
    iconType: 'server',
    membersCount: 10,
    utilization: 90,
    activeProjects: 3,
    status: 'Active'
  },
  {
    id: '3',
    name: 'UI/UX Design',
    description: 'Design and user experience',
    iconType: 'design',
    membersCount: 5,
    utilization: 88,
    activeProjects: 2,
    status: 'Active'
  },
  {
    id: '4',
    name: 'Quality Assurance',
    description: 'Testing and quality control',
    iconType: 'qa',
    membersCount: 6,
    utilization: 92,
    activeProjects: 2,
    status: 'Active'
  },
  {
    id: '5',
    name: 'DevOps & Infrastructure',
    description: 'Deployment and infrastructure',
    iconType: 'devops',
    membersCount: 4,
    utilization: 85,
    activeProjects: 1,
    status: 'Active'
  },
  {
    id: '6',
    name: 'Product Research',
    description: 'Research and innovation',
    iconType: 'research',
    membersCount: 3,
    utilization: 80,
    activeProjects: 1,
    status: 'Active'
  }
];

export const teamDistributions: TeamMemberDistribution[] = [
  { category: 'Developers', percentage: 60, color: '#13523f' },
  { category: 'Designers', percentage: 15, color: '#8db89d' },
  { category: 'Testers', percentage: 13, color: '#f2a93b' },
  { category: 'Others', percentage: 12, color: '#cfd6d1' }
];

export const upcomingEvents: UpcomingEventItem[] = [
  {
    id: 'e1',
    title: 'Team Sync Meeting',
    time: 'Today, 4:00 PM',
    iconType: 'video'
  },
  {
    id: 'e2',
    title: 'Sprint Planning',
    time: 'Tomorrow, 10:00 AM',
    iconType: 'calendar'
  }
];
