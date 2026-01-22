
import React from 'react';

const FacultyDashboard: React.FC = () => {
  const handleERPRedirect = () => {
    window.location.href = 'https://erp.vce.ac.in/attendance-entry';
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-12 text-center">
        <div className="w-20 h-20 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900">Attendance Management</h1>
        <p className="text-slate-500 max-w-lg mx-auto mt-4 text-lg">
          The 60-day historical data is locked in the system. Please update the daily attendance for day 61 and onwards through the official ERP portal.
        </p>
        
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <button 
            onClick={handleERPRedirect}
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 transition active:scale-95 w-full sm:w-auto"
          >
            Update ERP Attendance
          </button>
          <button 
            className="px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-bold transition w-full sm:w-auto"
          >
            Download CSD-60 Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Students', value: '71', color: 'text-indigo-600' },
          { label: 'Active Mentors', value: '4', color: 'text-purple-600' },
          { label: 'Branch Avg Attendance', value: '78.4%', color: 'text-emerald-600' }
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
            <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <p className={`text-3xl font-black mt-2 ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FacultyDashboard;
