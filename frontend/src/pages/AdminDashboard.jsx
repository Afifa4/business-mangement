/** Admin dashboard - shows counts (users, projects, completed). Uses useState and useEffect. */
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import { getDashboard } from '../api/admin.js';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalUsers: 0, totalProjects: 0, completedProjects: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getDashboard()
      .then((res) => setStats(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load dashboard.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex">
        <Sidebar />
        <main className="flex-1 p-6"><p className="text-slate-500">Loading...</p></main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />
      <main className="flex-1 p-4 md:p-6">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">Admin Dashboard</h1>
        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-xl text-sm">{error}</div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <p className="text-slate-500 text-sm font-medium">Total Users</p>
            <p className="text-3xl font-bold text-slate-800 mt-1">{stats.totalUsers}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <p className="text-slate-500 text-sm font-medium">Total Projects</p>
            <p className="text-3xl font-bold text-slate-800 mt-1">{stats.totalProjects}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <p className="text-slate-500 text-sm font-medium">Completed Projects</p>
            <p className="text-3xl font-bold text-slate-800 mt-1">{stats.completedProjects}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/admin/users" className="px-5 py-2.5 bg-teal-600 text-white rounded-full font-medium hover:bg-teal-700">
            Manage Users
          </Link>
          <Link to="/admin/projects" className="px-5 py-2.5 bg-teal-600 text-white rounded-full font-medium hover:bg-teal-700">
            Manage Projects
          </Link>
          <Link to="/admin/projects/new" className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-full font-medium hover:bg-slate-50">
            New Project
          </Link>
        </div>
      </main>
    </div>
  );
}
