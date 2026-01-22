
import React, { useState, useMemo } from 'react';
import { STUDENTS, MENTORS } from '../data';
import { Student, RiskLevel } from '../types';
import { calculateRisk, getRiskColor, getRiskBadge } from '../utils';
import StudentAnalysisModal from './StudentAnalysisModal';

interface MentorDashboardProps {
  mentorId: string;
}

const MentorDashboard: React.FC<MentorDashboardProps> = ({ mentorId }) => {
  const mentor = MENTORS.find(m => m.id === mentorId);
  const mentees = useMemo(() => STUDENTS.filter(s => s.mentorId === mentorId), [mentorId]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const filteredMentees = useMemo(() => {
    return mentees.filter(m => 
      m.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [mentees, searchTerm]);

  const stats = useMemo(() => {
    const analysed = mentees.map(m => calculateRisk(m));
    return {
      total: mentees.length,
      risk: analysed.filter(a => a.overallRisk === RiskLevel.RISK).length,
      medium: analysed.filter(a => a.overallRisk === RiskLevel.MEDIUM).length,
      safe: analysed.filter(a => a.overallRisk === RiskLevel.SURVIVED).length,
    };
  }, [mentees]);

  if (!mentor) return <div>Mentor not found</div>;

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Mentor Profile Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-indigo-600 to-purple-600"></div>
          <div className="px-8 pb-8 -mt-12">
            <div className="flex flex-col sm:flex-row items-center sm:items-end space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="w-24 h-24 rounded-2xl bg-white p-1 shadow-lg">
                <img 
                  src={`https://picsum.photos/seed/${mentorId}/200`} 
                  className="w-full h-full rounded-xl object-cover" 
                  alt="Mentor"
                />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-2xl font-bold text-slate-900">{mentor.name}</h1>
                <p className="text-slate-500 font-medium">{mentor.role} • {mentor.department}</p>
              </div>
              <div className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg border border-indigo-100 font-bold">
                {mentor.id}
              </div>
            </div>
            
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">Email</p>
                <p className="text-slate-700 font-medium">{mentor.email}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">Mentee Responsibility</p>
                <p className="text-slate-700 font-medium">{mentor.menteeRange}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Column */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 flex flex-col justify-center space-y-6">
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">CSD Performance Overview</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 font-medium">Total Mentees</span>
              <span className="text-xl font-bold text-slate-900">{stats.total}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 font-medium flex items-center">
                <span className="w-3 h-3 rounded-full bg-red-500 mr-2"></span>
                Critical Risk
              </span>
              <span className="text-xl font-bold text-red-600">{stats.risk}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 font-medium flex items-center">
                <span className="w-3 h-3 rounded-full bg-amber-500 mr-2"></span>
                Need Monitoring
              </span>
              <span className="text-xl font-bold text-amber-600">{stats.medium}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 font-medium flex items-center">
                <span className="w-3 h-3 rounded-full bg-emerald-500 mr-2"></span>
                Performing Well
              </span>
              <span className="text-xl font-bold text-emerald-600">{stats.safe}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mentee Table Section */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Your Mentees</h2>
            <p className="text-sm text-slate-500">Mentee mapping: {mentor.menteeRange}</p>
          </div>
          <div className="relative">
            <input 
              type="text"
              placeholder="Search Roll No or Name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-slate-100 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 transition w-full md:w-64"
            />
            <svg className="h-5 w-5 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-8 py-4">Roll No</th>
                <th className="px-8 py-4">Student Name</th>
                <th className="px-8 py-4">Attendance (60D)</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMentees.map(student => {
                const risk = calculateRisk(student);
                return (
                  <tr 
                    key={student.rollNo} 
                    className="hover:bg-slate-50/80 cursor-pointer transition group"
                    onClick={() => setSelectedStudent(student)}
                  >
                    <td className="px-8 py-5 font-semibold text-slate-900">{student.rollNo}</td>
                    <td className="px-8 py-5 text-slate-700 font-medium">{student.name}</td>
                    <td className="px-8 py-5">
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 h-2 bg-slate-100 rounded-full w-24">
                          <div 
                            className={`h-full rounded-full ${risk.currentAttendancePercentage < 75 ? 'bg-amber-400' : 'bg-emerald-400'}`}
                            style={{ width: `${risk.currentAttendancePercentage}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-slate-500">{Math.round(risk.currentAttendancePercentage)}%</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight ${getRiskBadge(risk.overallRisk)}`}>
                        {risk.overallRisk}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <button className="text-indigo-600 hover:text-indigo-800 font-bold text-sm transition group-hover:underline">
                        Analyse AI
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredMentees.length === 0 && (
            <div className="p-12 text-center text-slate-500">
              No mentees found matching your search.
            </div>
          )}
        </div>
      </div>

      {/* Mentor Report Summary Section */}
      <div className="bg-gradient-to-br from-slate-900 to-indigo-900 rounded-3xl p-8 text-white shadow-xl shadow-indigo-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Consolidated Mentor Report</h2>
          <span className="bg-indigo-500/30 px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-widest border border-indigo-400/30">
            Automated Generation
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <h4 className="text-indigo-300 font-bold text-sm uppercase mb-4">Urgent Actions Needed</h4>
            <div className="space-y-3">
              {mentees.filter(m => calculateRisk(m).overallRisk === RiskLevel.RISK).slice(0, 3).map(m => (
                <div key={m.rollNo} className="flex items-center justify-between">
                  <span className="text-white/80">{m.name}</span>
                  <span className="text-red-400 font-bold text-xs">COUNSELLING REQ</span>
                </div>
              ))}
              {mentees.filter(m => calculateRisk(m).overallRisk === RiskLevel.RISK).length === 0 && (
                <p className="text-white/40 italic">No critical risk students at the moment.</p>
              )}
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <h4 className="text-indigo-300 font-bold text-sm uppercase mb-4">Mentor Observations</h4>
            <p className="text-white/70 text-sm leading-relaxed">
              Based on the 60-day snapshot, the group is showing stable academic progression. 
              Focus areas for the remaining 30 days should be consistent laboratory attendance and AAT assignments.
            </p>
          </div>
        </div>
      </div>

      {selectedStudent && (
        <StudentAnalysisModal 
          student={selectedStudent} 
          onClose={() => setSelectedStudent(null)} 
        />
      )}
    </div>
  );
};

export default MentorDashboard;
