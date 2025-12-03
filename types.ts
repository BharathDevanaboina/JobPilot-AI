export enum View {
  LANDING = 'LANDING',
  DASHBOARD = 'DASHBOARD',
  TASK_QUEUE = 'TASK_QUEUE',
  ARCHITECTURE = 'ARCHITECTURE',
  MOBILE_FARM = 'MOBILE_FARM',
  PROFILE = 'PROFILE',
  ACTIVITY = 'ACTIVITY',
}

export interface StatMetric {
  label: string;
  value: string | number;
  trend: number;
  positive: boolean;
}

export interface Task {
  id: string;
  question: string;
  draftAnswer: string;
  polishedAnswer?: string;
  status: 'pending' | 'completed';
  jobTitle: string;
  company: string;
}

export interface BackendSpecSection {
  title: string;
  content: string;
  code?: string;
  language?: string;
}

export interface FarmingDevice {
  id: string;
  name: string;
  type: 'Emulator' | 'Physical';
  status: 'Active' | 'Idle' | 'Error' | 'Maintenance';
  currentAction: string;
  batteryLevel: number;
  lastPing: string;
  assignedUser: string;
}

export interface ActivityLog {
  id: string;
  type: 'APPLICATION' | 'DM_SENT' | 'HR_REPLY' | 'COMMENT';
  title: string;
  subtitle: string;
  timestamp: string;
  platform: 'LinkedIn' | 'Indeed' | 'Email';
}