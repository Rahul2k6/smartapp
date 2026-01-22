
import React, { useState } from 'react';
import { MENTORS } from '../data';

interface LoginProps {
  mode: 'faculty' | 'student' | 'mentor';
  onLogin: (userId: string, role: 'faculty' | 'mentor' | 'student', name?: string) => void;
}

const Login: React.FC<LoginProps> = ({ mode, onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'student') {
      window.location.href = 'https://erp.vce.ac.in'; // Redirection as requested
      return;
    }

    if (mode === 'faculty') {
      if (username === 'vce@f' && password === 'vce@p') {
        onLogin(username, 'faculty', 'Branch Admin');
      } else {
        setError('Invalid faculty credentials');
      }
      return;
    }

    if (mode === 'mentor') {
      // Normalizing to uppercase as per CSV standard provided
      const normalizedId = username.toUpperCase();
      const mentor = MENTORS.find(m => m.id.toUpperCase() === normalizedId);
      if (mentor && password === 'vce@p') {
        onLogin(mentor.id, 'mentor', mentor.name);
      } else {
        setError('Invalid mentor ID or password (use vce@p)');
      }
      return;
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 transition-all duration-300">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-slate-900 capitalize">{mode} Login</h2>
        <p className="text-slate-500 mt-2">
          {mode === 'student' ? 'Access official ERP portal' : 'Sign in to access AISAM dashboard'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            {mode === 'faculty' ? 'Faculty Username' : mode === 'mentor' ? 'Mentor ID' : 'Roll Number'}
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
            placeholder={mode === 'mentor' ? 'e.g. VCE101' : mode === 'faculty' ? 'vce@f' : '24881A...'}
            required
          />
        </div>

        {mode !== 'student' && (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              placeholder="••••••••"
              required
            />
          </div>
        )}

        {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-[0.98]"
        >
          {mode === 'student' ? 'Go to Official ERP' : 'Enter Dashboard'}
        </button>

        {mode === 'mentor' && (
          <div className="mt-4 p-4 bg-indigo-50 rounded-xl">
             <p className="text-xs text-indigo-700 font-medium">
               Trial Credentials: <br/>
               Mentor ID: VCE101 to VCE104 <br/>
               Password: vce@p
             </p>
          </div>
        )}
      </form>
    </div>
  );
};

export default Login;
