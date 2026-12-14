import { ProjectItem, DeadlineItem, StatItem } from '../types';

export const initialStats: StatItem[] = [
  {
    id: 'total-projects',
    title: 'Total Projects',
    value: 12,
    change: '+12%',
    isPositive: true,
    type: 'total'
  },
  {
    id: 'completed-projects',
    title: 'Completed Projects',
    value: 8,
    change: '+8%',
    isPositive: true,
    type: 'completed'
  },
  {
    id: 'delayed-projects',
    title: 'Delayed Projects',
    value: 2,
    change: '-5%',
    isPositive: false,
    type: 'delayed'
  },
  {
    id: 'active-team',
    title: 'Active Team Members',
    value: 24,
    change: '+4%',
    isPositive: true,
    type: 'team'
  }
];

export const initialProjects: ProjectItem[] = [
  {
    id: '1',
    code: 'PRJ-001',
    name: 'E-commerce Website',
    client: 'TechNova Ltd.',
    progress: 80,
    status: 'In Progress',
    deadline: '25 Oct 2026',
    categoryIcon: 'code',
    team: [
      { id: 'u1', name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces' },
      { id: 'u2', name: 'Sophia Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces' },
      { id: 'u3', name: 'Marcus Bell', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces' }
    ]
  },
  {
    id: '2',
    code: 'PRJ-002',
    name: 'Mobile App Development',
    client: 'Innovate Solutions',
    progress: 45,
    status: 'On Hold',
    deadline: '28 Oct 2026',
    categoryIcon: 'mobile',
    team: [
      { id: 'u4', name: 'David Kim', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces' },
      { id: 'u5', name: 'Emma Wilson', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=faces' },
      { id: 'u6', name: 'James Patel', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=faces' },
      { id: 'u7', name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=faces' }
    ]
  },
  {
    id: '3',
    code: 'PRJ-003',
    name: 'AI Analytics Dashboard',
    client: 'DataMind',
    progress: 100,
    status: 'Completed',
    deadline: '20 Oct 2026',
    categoryIcon: 'code',
    team: [
      { id: 'u8', name: 'Liam Vance', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=faces' },
      { id: 'u9', name: 'Zoe Miller', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=faces' }
    ]
  },
  {
    id: '4',
    code: 'PRJ-004',
    name: 'Corporate Website Redesign',
    client: 'Future Corp',
    progress: 30,
    status: 'In Progress',
    deadline: '30 Oct 2026',
    categoryIcon: 'design',
    team: [
      { id: 'u10', name: 'Noah Adams', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=faces' },
      { id: 'u11', name: 'Chloe Taylor', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=faces' },
      { id: 'u12', name: 'Ethan Hunt', avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop&crop=faces' }
    ]
  },
  {
    id: '5',
    code: 'PRJ-005',
    name: 'CRM System Upgrade',
    client: 'GrowthHub',
    progress: 60,
    status: 'In Review',
    deadline: '2 Nov 2026',
    categoryIcon: 'server',
    team: [
      { id: 'u13', name: 'Oliver Scott', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop&crop=faces' },
      { id: 'u14', name: 'Grace Lee', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=faces' }
    ]
  }
];

export const upcomingDeadlines: DeadlineItem[] = [
  {
    id: 'd1',
    title: 'E-commerce Website Development',
    projectCode: 'Project #PRJ-001',
    dueText: 'Due in 2 days',
    priority: 'High',
    iconType: 'code'
  },
  {
    id: 'd2',
    title: 'Dashboard UI Redesign',
    projectCode: 'Project #PRJ-002',
    dueText: 'Due in 3 days',
    priority: 'Medium',
    iconType: 'design'
  },
  {
    id: 'd3',
    title: 'API Integration for Mobile App',
    projectCode: 'Project #PRJ-003',
    dueText: 'Due in 5 days',
    priority: 'Medium',
    iconType: 'doc'
  }
];
