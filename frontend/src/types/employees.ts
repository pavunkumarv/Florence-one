export type EmployeeStatus = 'Active' | 'On Leave' | 'Inactive';

export interface DesignationBadge {
  bg: string;
  text: string;
}

export interface EmployeeItem {
  id: string;
  employeeId: string; // e.g. "FLO-001"
  name: string;
  initials: string;
  designation: string; // e.g. "Backend Developer"
  designationBadge: DesignationBadge;
  team: string; // e.g. "Backend Development"
  teamIcon: 'code' | 'design' | 'server' | 'qa' | 'management' | 'devops' | 'research';
  workEmail: string; // e.g. "arun@florenceone.com"
  status: EmployeeStatus;
  joinDate?: string;
  productivity?: number;
}

export interface EmployeesStatItem {
  id: string;
  title: string;
  value: string | number;
  change: string;
  icon: 'users' | 'screen' | 'clock' | 'star';
}

export interface StatusDistributionItem {
  label: string;
  percentage: number;
  color: string;
}

export interface TopPerformerInfo {
  name: string;
  productivity: string;
  trend: string;
}

export interface UpcomingLeaveItem {
  id: string;
  name: string;
  initials: string;
  dates: string;
  status: 'Approved' | 'Pending';
}
