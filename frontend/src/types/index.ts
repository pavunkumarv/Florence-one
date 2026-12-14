export type ProjectStatus = 'In Progress' | 'On Hold' | 'Completed' | 'In Review' | 'Backlog';

export interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  role?: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  name: string;
  client: string;
  progress: number;
  status: ProjectStatus;
  deadline: string;
  team: TeamMember[];
  categoryIcon: 'code' | 'mobile' | 'design' | 'server';
}

export interface DeadlineItem {
  id: string;
  title: string;
  projectCode: string;
  dueText: string;
  priority: 'High' | 'Medium' | 'Low';
  iconType: 'code' | 'design' | 'doc';
}

export interface StatItem {
  id: string;
  title: string;
  value: number | string;
  change: string;
  isPositive: boolean;
  type: 'total' | 'completed' | 'delayed' | 'team';
}
