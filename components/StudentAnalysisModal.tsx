
import React, { useState, useEffect } from 'react';
import { Student, RiskLevel } from '../types';
import { calculateRisk, getRiskColor, getRiskBadge } from '../utils';
import { generateCounsellingScript } from '../services/geminiService';

interface StudentAnalysisModalProps {
  student: Student;
  onClose: () => void;
}

const StudentAnalysisModal: React.FC<StudentAnalysisModalProps> = ({ student, onClose }) => {
  const risk = calculateRisk(student);
  const [script, setScript] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (risk.overallRisk !== RiskLevel.SURVIVED) {
      handleGenerateScript();
    } else {
      setScript("Student is performing well. No counselling required.");
    }
  }, [student]);

  const handleGenerateScript = async () => {
    setLoading(true);
    const result = await generateCounsellingScript(student, risk);
    setScript(result);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-300">
        
        {/* Modal Header */}
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-black text-xl">
              {student.name.charAt(0)}
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">{student.name}</h3>
              <p className="text-sm text-slate-500 font-medium">{student.rollNo}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full transition text-slate-400 hover:text-slate-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Risk Dashboard */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Risk Assessment (Day 60)</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className={`p-4 rounded-xl border ${getRiskColor(risk.attendanceRisk)}`}>
                    <p className="text-xs font-bold uppercase mb-1">Attendance Risk</p>
                    <p className="text-xl font-black">{risk.attendanceRisk}</p>
                    <p className="text-xs mt-1 opacity-70">Present: {student.daysPresent}/60 | Max Poss: {risk.maxPossibleAttendance.toFixed(1)}%</p>
                  </div>
                  <div className={`p-4 rounded-xl border ${getRiskColor(risk.academicRisk)}`}>
                    <p className="text-xs font-bold uppercase mb-1">Academic Risk</p>
                    <p className="text-xl font-black">{risk.academicRisk}</p>
                    <p className="text-xs mt-1 opacity-70">Weighted Score: {risk.averageMarks.toFixed(1)}%</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Marks Breakdown</h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span>CAT 1 (Mid-term)</span>
                      <span>{student.cat1}/30</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500" style={{ width: `${(student.cat1/30)*100}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span>CAT 2 (Mid-term)</span>
                      <span>{student.cat2}/30</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500" style={{ width: `${(student.cat2/30)*100}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span>AAT (Internal)</span>
                      <span>{student.aat}/10</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-pink-500" style={{ width: `${(student.aat/10)*100}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Counselling Sidebar */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Counselling Script</h4>
                {risk.overallRisk !== RiskLevel.SURVIVED && (
                  <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">ACTION REQUIRED</span>
                )}
              </div>
              
              <div className="flex-1 min-h-[300px] text-sm text-slate-600 bg-slate-50 rounded-xl p-4 overflow-y-auto whitespace-pre-wrap font-serif">
                {loading ? (
                  <div className="flex flex-col items-center justify-center h-full space-y-3">
                    <div className="animate-spin h-6 w-6 border-2 border-indigo-600 border-t-transparent rounded-full" />
                    <p className="animate-pulse">AI is generating script...</p>
                  </div>
                ) : (
                  script
                )}
              </div>

              {risk.overallRisk !== RiskLevel.SURVIVED && (
                <button 
                  onClick={handleGenerateScript}
                  className="mt-4 w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold py-2 rounded-lg text-xs transition border border-indigo-100"
                >
                  Regenerate Script
                </button>
              )}
            </div>

          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-8 py-4 bg-white border-t border-slate-100 flex justify-end space-x-3">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition"
          >
            Close
          </button>
          <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 transition">
            Save Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentAnalysisModal;
