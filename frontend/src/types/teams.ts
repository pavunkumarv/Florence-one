export interface TeamItem {
  id: string;
  name: string;
  description: string;
  iconType: 'code' | 'server' | 'design' | 'qa' | 'devops' | 'research';
  membersCount: number;
  utilization: number;
  activeProjects: number;
  status: 'Active' | 'Inactive';
}

export interface TeamsStatItem {
  id: string;
  title: string;
  value: string | number;
  change: string;
  type: 'teams' | 'members' | 'utilization' | 'projects';
}

export interface TeamMemberDistribution {
  category: string;
  percentage: number;
  color: string;
}

export interface UpcomingEventItem {
  id: string;
  title: string;
  time: string;
  iconType: 'video' | 'calendar';
}
