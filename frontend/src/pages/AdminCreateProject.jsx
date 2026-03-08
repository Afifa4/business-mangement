/** Admin create project – split layout: teal left panel + form right (like Login). */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import { createProject } from '../api/projects.js';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Completed'];

export default function AdminCreateProject() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }
    setSubmitting(true);
    try {
      await createProject({ title: title.trim(), description: description.trim(), status });
      navigate('/admin/projects');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create project.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />
      <main className="flex-1 flex min-h-[calc(100vh-4rem)]">
        {/* Left: form */}
        <div className="flex-1 flex items-center justify-center p-6 bg-white overflow-auto">
          <div className="w-full max-w-md">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">New project</h1>
            <p className="text-slate-500 text-sm mb-6">Fill in the details below.</p>
            {error && (
              <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-xl text-sm">{error}</div>
            )}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none text-slate-900"
                  placeholder="Project title"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none text-slate-900"
                  placeholder="Brief description"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none text-slate-900"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 disabled:opacity-50"
              >
                {submitting ? 'Creating...' : 'Create Project'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin/projects')}
                className="w-full mt-2 py-3 rounded-xl border-2 border-slate-300 text-slate-700 font-semibold hover:bg-slate-50"
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
        {/* Right: teal welcome panel */}
        <div
          className="hidden md:flex md:w-2/5 lg:w-2/5 flex-col justify-between items-center text-center p-10 text-white rounded-l-[3rem]"
          style={{ background: 'var(--gradient-auth)' }}
        >
          <div className="flex flex-col items-center w-full">
            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold mb-2">Create Project</h2>
            <p className="text-white/90 text-sm max-w-xs">Add a new project (Admin).</p>
          </div>
          <Link
            to="/admin/projects"
            className="w-full text-center py-3 rounded-full bg-white font-semibold mt-6"
            style={{ color: 'var(--color-primary-dark)' }}
          >
            Back to projects
          </Link>
        </div>
      </main>
    </div>
  );
}
