import {
  EmployeeItem,
  StatusDistributionItem,
  TopPerformerInfo
} from '../types/employees';

export const initialEmployees: EmployeeItem[] = [
  {
    id: '1',
    employeeId: 'FLO-001',
    name: 'Arun Kumar',
    initials: 'AK',
    designation: 'Backend Developer',
    designationBadge: { bg: '#e2efe8', text: '#124337' },
    team: 'Backend Development',
    teamIcon: 'server',
    workEmail: 'arun@florenceone.com',
    status: 'Active',
    joinDate: 'Jan 15, 2024',
    productivity: 96
  },
  {
    id: '2',
    employeeId: 'FLO-002',
    name: 'Priya Sharma',
    initials: 'PS',
    designation: 'UI/UX Designer',
    designationBadge: { bg: '#ede9fe', text: '#6d28d9' },
    team: 'UI/UX Design',
    teamIcon: 'design',
    workEmail: 'priya@florenceone.com',
    status: 'Active',
    joinDate: 'Mar 03, 2024',
    productivity: 92
  },
  {
    id: '3',
    employeeId: 'FLO-003',
    name: 'Rahul Mehta',
    initials: 'RM',
    designation: 'Senior Backend Dev',
    designationBadge: { bg: '#dbeafe', text: '#1d4ed8' },
    team: 'Backend Development',
    teamIcon: 'server',
    workEmail: 'rahul@florenceone.com',
    status: 'Active',
    joinDate: 'Feb 20, 2024',
    productivity: 94
  },
  {
    id: '4',
    employeeId: 'FLO-004',
    name: 'Sneha Nair',
    initials: 'SN',
    designation: 'QA Engineer',
    designationBadge: { bg: '#fef3c7', text: '#b45309' },
    team: 'Quality Assurance',
    teamIcon: 'qa',
    workEmail: 'sneha@florenceone.com',
    status: 'Active',
    joinDate: 'Apr 12, 2024',
    productivity: 90
  },
  {
    id: '5',
    employeeId: 'FLO-005',
    name: 'Vikram Das',
    initials: 'VD',
    designation: 'Project Manager',
    designationBadge: { bg: '#dcfce7', text: '#15803d' },
    team: 'Project Management',
    teamIcon: 'management',
    workEmail: 'vikram@florenceone.com',
    status: 'Active',
    joinDate: 'Jan 10, 2024',
    productivity: 95
  },
  {
    id: '6',
    employeeId: 'FLO-006',
    name: 'Meera Thomas',
    initials: 'MT',
    designation: 'Frontend Developer',
    designationBadge: { bg: '#e2efe8', text: '#124337' },
    team: 'Frontend Development',
    teamIcon: 'code',
    workEmail: 'meera@florenceone.com',
    status: 'On Leave',
    joinDate: 'Mar 28, 2024',
    productivity: 88
  },
  {
    id: '7',
    employeeId: 'FLO-007',
    name: 'Sanjay Reddy',
    initials: 'SR',
    designation: 'DevOps Engineer',
    designationBadge: { bg: '#e0f2fe', text: '#0369a1' },
    team: 'DevOps & Infrastructure',
    teamIcon: 'devops',
    workEmail: 'sanjay@florenceone.com',
    status: 'Active',
    joinDate: 'Feb 05, 2024',
    productivity: 93
  },
  {
    id: '8',
    employeeId: 'FLO-008',
    name: 'Kavya Varma',
    initials: 'KV',
    designation: 'QA Tester',
    designationBadge: { bg: '#f3e8ff', text: '#7e22ce' },
    team: 'Quality Assurance',
    teamIcon: 'qa',
    workEmail: 'kavya@florenceone.com',
    status: 'Active',
    joinDate: 'Apr 18, 2024',
    productivity: 89
  },
  {
    id: '9',
    employeeId: 'FLO-009',
    name: 'Rohan Gupta',
    initials: 'RG',
    designation: 'Frontend Developer',
    designationBadge: { bg: '#e2efe8', text: '#124337' },
    team: 'Frontend Development',
    teamIcon: 'code',
    workEmail: 'rohan@florenceone.com',
    status: 'Active',
    joinDate: 'May 02, 2024',
    productivity: 91
  },
  {
    id: '10',
    employeeId: 'FLO-010',
    name: 'Ananya Roy',
    initials: 'AR',
    designation: 'Product Designer',
    designationBadge: { bg: '#ede9fe', text: '#6d28d9' },
    team: 'UI/UX Design',
    teamIcon: 'design',
    workEmail: 'ananya@florenceone.com',
    status: 'Active',
    joinDate: 'May 14, 2024',
    productivity: 93
  },
  {
    id: '11',
    employeeId: 'FLO-011',
    name: 'Karthik Raja',
    initials: 'KR',
    designation: 'Backend Developer',
    designationBadge: { bg: '#dbeafe', text: '#1d4ed8' },
    team: 'Backend Development',
    teamIcon: 'server',
    workEmail: 'karthik@florenceone.com',
    status: 'On Leave',
    joinDate: 'Jun 01, 2024',
    productivity: 87
  },
  {
    id: '12',
    employeeId: 'FLO-012',
    name: 'Divya Pillai',
    initials: 'DP',
    designation: 'Security Specialist',
    designationBadge: { bg: '#fef3c7', text: '#b45309' },
    team: 'DevOps & Infrastructure',
    teamIcon: 'devops',
    workEmail: 'divya@florenceone.com',
    status: 'Active',
    joinDate: 'Jun 19, 2024',
    productivity: 94
  }
];

export const statusDistributionData: StatusDistributionItem[] = [
  { label: 'On Projects', percentage: 60, color: '#13523f' },
  { label: 'Unassigned', percentage: 15, color: '#f59e0b' },
  { label: 'On Leave', percentage: 13, color: '#86b899' },
  { label: 'Inactive', percentage: 12, color: '#cbd5e1' }
];

export const topPerformerData: TopPerformerInfo = {
  name: 'Arjun Kumar',
  productivity: '96% Productivity',
  trend: '↑ 12%'
};

export const initialEmployeesStats = [
  { id: 'total-employees', title: 'Total Employees', value: 48, change: '↑ 2%', icon: 'users' as const },
  { id: 'active-members', title: 'Active Members', value: 42, change: '↑ 2%', icon: 'screen' as const },
  { id: 'on-leave', title: 'On Leave', value: 6, change: '→ 0%', icon: 'clock' as const },
  { id: 'overall-productivity', title: 'Overall Productivity', value: '92%', change: '↑ 5%', icon: 'star' as const }
];

export const employeeInsightsData = {
  activeCount: 44,
  onLeaveCount: 4,
  inactiveCount: 0,
  activePercentage: 92
};

export const topSkillsData: string[] = ['React', 'Java', 'Python', 'AWS', 'UI/UX'];

export const upcomingLeaveData = [
  {
    id: '1',
    name: 'Meera Thomas',
    initials: 'MT',
    dates: 'Mar 28 – Apr 02, 2024',
    status: 'Approved' as const
  },
  {
    id: '2',
    name: 'Rohit Sharma',
    initials: 'RS',
    dates: 'Apr 01 – Apr 05, 2024',
    status: 'Pending' as const
  }
];
