
import { Student, RiskAnalysis, RiskLevel } from './types';

export const calculateRisk = (student: Student): RiskAnalysis => {
  const TOTAL_SEMESTER_DAYS = 90;
  const CURRENT_DAYS = 60;
  const REMAINING_DAYS = TOTAL_SEMESTER_DAYS - CURRENT_DAYS;
  const ATTENDANCE_THRESHOLD = 0.75; // 75% requirement

  const currentAttendancePercentage = (student.daysPresent / CURRENT_DAYS) * 100;
  const maxPossibleAttendance = ((student.daysPresent + REMAINING_DAYS) / TOTAL_SEMESTER_DAYS) * 100;

  let attendanceRisk: RiskLevel = RiskLevel.SURVIVED;
  if (maxPossibleAttendance < 75) {
    attendanceRisk = RiskLevel.RISK;
  } else if (currentAttendancePercentage < 75) {
    attendanceRisk = RiskLevel.MEDIUM;
  }

  // Academic Risk: Based on CSV, CAT1=30, CAT2=30, AAT=10. Total = 70.
  const totalObtained = student.cat1 + student.cat2 + student.aat;
  const averageMarks = (totalObtained / 70) * 100;

  let academicRisk: RiskLevel = RiskLevel.SURVIVED;
  if (averageMarks < 40) {
    academicRisk = RiskLevel.RISK;
  } else if (averageMarks < 65) {
    academicRisk = RiskLevel.MEDIUM;
  }

  // Overall Risk: Prioritize highest risk
  let overallRisk = RiskLevel.SURVIVED;
  if (attendanceRisk === RiskLevel.RISK || academicRisk === RiskLevel.RISK) {
    overallRisk = RiskLevel.RISK;
  } else if (attendanceRisk === RiskLevel.MEDIUM || academicRisk === RiskLevel.MEDIUM) {
    overallRisk = RiskLevel.MEDIUM;
  }

  return {
    attendanceRisk,
    academicRisk,
    overallRisk,
    currentAttendancePercentage,
    maxPossibleAttendance,
    averageMarks
  };
};

export const getRiskColor = (level: RiskLevel): string => {
  switch (level) {
    case RiskLevel.RISK: return 'text-red-600 bg-red-50 border-red-200';
    case RiskLevel.MEDIUM: return 'text-amber-600 bg-amber-50 border-amber-200';
    case RiskLevel.SURVIVED: return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    default: return 'text-slate-600 bg-slate-50 border-slate-200';
  }
};

export const getRiskBadge = (level: RiskLevel): string => {
  switch (level) {
    case RiskLevel.RISK: return 'bg-red-500 text-white';
    case RiskLevel.MEDIUM: return 'bg-amber-500 text-white';
    case RiskLevel.SURVIVED: return 'bg-emerald-500 text-white';
    default: return 'bg-slate-500 text-white';
  }
};
