
export interface Student {
  rollNo: string;
  name: string;
  mentorId: string;
  daysPresent: number;
  cat1: number;
  cat2: number;
  aat: number;
}

export interface Mentor {
  id: string;
  name: string;
  department: string;
  role: string;
  email: string;
  menteeRange: string;
}

export enum RiskLevel {
  RISK = 'RISK',
  MEDIUM = 'MEDIUM',
  SURVIVED = 'SURVIVED'
}

export interface RiskAnalysis {
  attendanceRisk: RiskLevel;
  academicRisk: RiskLevel;
  overallRisk: RiskLevel;
  currentAttendancePercentage: number;
  maxPossibleAttendance: number;
  averageMarks: number;
}

export interface AuthState {
  user: {
    id: string;
    role: 'faculty' | 'mentor' | 'student';
    name?: string;
  } | null;
}
