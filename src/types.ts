export interface Agent {
  id: string;
  name: string;
  avatar: string;
  email: string;
  country: string;
  flag: string;
  studentsSubmitted: number;
  scholarshipsApproved: number;
  visaProcessing: number;
  approvalRate: number;
  status: 'Approved' | 'Pending' | 'Rejected';
  joinedDate: string;
  agencyName: string;
  phone: string;
  rating: number;
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  email: string;
  agentName: string;
  country: string;
  targetUniversity: string;
  program: string;
  scholarshipName: string;
  scholarshipAmount: string;
  status: 'Approved' | 'Under Review' | 'Visa Processing' | 'Rejected' | 'Documents Pending';
  visaStatus: 'Not Started' | 'Documents Submitted' | 'Biometrics Booked' | 'Interview Scheduled' | 'Visa Issued' | 'Visa Refused';
  appliedDate: string;
  gpa: string;
}

export interface Scholarship {
  id: string;
  title: string;
  organization: string;
  country: string;
  coverage: string;
  amount: string;
  deadline: string;
  eligibleLevel: string;
  totalSeats: number;
  allocatedSeats: number;
  status: 'Active' | 'Closing Soon' | 'Completed';
  category: 'Full Tuition' | 'Partial' | 'STEM Excellence' | 'Merit Based';
}

export interface University {
  id: string;
  name: string;
  logo: string;
  country: string;
  ranking: string;
  activePrograms: number;
  enrolledStudents: number;
  partnerSince: string;
  acceptanceRate: string;
}

export interface StatMetric {
  id: string;
  title: string;
  value: number;
  formattedValue: string;
  change: string;
  changeType: 'increase' | 'decrease' | 'neutral';
  comparison: string;
  iconName: string;
  accentColor: string;
  bgLight: string;
}

export interface MonthlyApplicationData {
  month: string;
  applications: number;
  approved: number;
  rejected: number;
}

export interface StudentStatusDistribution {
  name: string;
  value: number;
  percentage: number;
  color: string;
}

export interface TopAgentPerformance {
  name: string;
  students: number;
  approved: number;
  rate: number;
  agency: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  time: string;
  category: 'agent' | 'student' | 'scholarship' | 'visa' | 'document';
  badgeColor: string;
  userAvatar?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  timeAgo: string;
  read: boolean;
  type: 'agent' | 'approval' | 'scholarship' | 'document' | 'visa';
}

export type ViewTab =
  | 'dashboard'
  | 'agents-all'
  | 'agents-approved'
  | 'agents-pending'
  | 'students-all'
  | 'students-scholarship'
  | 'students-visa'
  | 'students-selected'
  | 'scholarships-available'
  | 'scholarships-applications'
  | 'scholarships-approved'
  | 'scholarships-rejected'
  | 'universities'
  | 'documents'
  | 'reports'
  | 'settings';
