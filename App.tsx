
import React, { useState, useEffect } from 'react';
import { AuthState, Student, Mentor } from './types';
import { STUDENTS, MENTORS } from './data';
import Login from './components/Login';
import MentorDashboard from './components/MentorDashboard';
import FacultyDashboard from './components/FacultyDashboard';

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({ user: null });
  const [activeTab, setActiveTab] = useState<'faculty' | 'student' | 'mentor'>('mentor');

  // Basic session check if any
  useEffect(() => {
    const saved = localStorage.getItem('aisam_auth');
    if (saved) {
      try {
        setAuth({ user: JSON.parse(saved) });
      } catch (e) {
        localStorage.removeItem('aisam_auth');
      }
    }
  }, []);

  const handleLogin = (userId: string, role: 'faculty' | 'mentor' | 'student', name?: string) => {
    const newUser = { id: userId, role, name };
    setAuth({ user: newUser });
    localStorage.setItem('aisam_auth', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setAuth({ user: null });
    localStorage.removeItem('aisam_auth');
  };

  if (!auth.user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white/10 backdrop-blur-xl rounded-3xl p-1 shadow-2xl overflow-hidden mb-8">
           <div className="flex bg-white/20 p-1 rounded-2xl">
            <button 
              onClick={() => setActiveTab('mentor')}
              className={`flex-1 py-2 rounded-xl text-sm font-semibold transition ${activeTab === 'mentor' ? 'bg-white text-indigo-700 shadow-sm' : 'text-white hover:bg-white/10'}`}
            >
              Mentor
            </button>
            <button 
              onClick={() => setActiveTab('faculty')}
              className={`flex-1 py-2 rounded-xl text-sm font-semibold transition ${activeTab === 'faculty' ? 'bg-white text-indigo-700 shadow-sm' : 'text-white hover:bg-white/10'}`}
            >
              Faculty
            </button>
            <button 
              onClick={() => setActiveTab('student')}
              className={`flex-1 py-2 rounded-xl text-sm font-semibold transition ${activeTab === 'student' ? 'bg-white text-indigo-700 shadow-sm' : 'text-white hover:bg-white/10'}`}
            >
              Student
            </button>
          </div>
        </div>

        <div className="max-w-md w-full">
           <Login mode={activeTab} onLogin={handleLogin} />
        </div>

        <div className="mt-8 text-white/70 text-sm">
          AISAM v1.0 • CSD Academic Management System
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold mr-3 shadow-lg shadow-indigo-200">
                A
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                AISAM
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex flex-col items-end mr-2">
                <span className="text-sm font-semibold text-slate-700">{auth.user.name || auth.user.id}</span>
                <span className="text-xs text-slate-500 uppercase tracking-wider">{auth.user.role}</span>
              </div>
              <button 
                onClick={handleLogout}
                className="p-2 text-slate-400 hover:text-red-600 transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {auth.user.role === 'mentor' && (
          <MentorDashboard mentorId={auth.user.id} />
        )}
        {auth.user.role === 'faculty' && (
          <FacultyDashboard />
        )}
      </main>

      <footer className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 border-t border-slate-200 mt-12">
        <p className="text-center text-slate-400 text-sm">
          &copy; 2024 VCE - Computer Science and Design (CSD) Branch. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default App;
