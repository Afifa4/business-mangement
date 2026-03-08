/** Edit project form – split layout: teal left panel + form right (like Login). */
import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import { getProject, updateProject } from '../api/projects.js';
import { useAuth } from '../context/useAuth.js';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Completed'];

export default function EditProject() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');
  const [launchStatus, setLaunchStatus] = useState('active');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getProject(id)
      .then((res) => {
        setTitle(res.data.title);
        setDescription(res.data.description || '');
        setStatus(res.data.status);
        setLaunchStatus(res.data.launchStatus || 'active');
      })
      .catch((err) => setError(err.response?.data?.message || 'Project not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }
    setSubmitting(true);
    try {
      const payload = { title: title.trim(), description: description.trim(), status };
      if (isAdmin) payload.launchStatus = launchStatus;
      await updateProject(id, payload);
      navigate(isAdmin ? '/admin/projects' : '/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const backPath = isAdmin ? '/admin/projects' : '/dashboard';

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex">
        <Sidebar />
        <main className="flex-1 p-6"><p className="text-slate-600">Loading...</p></main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />
      <main className="flex-1 flex min-h-[calc(100vh-4rem)]">
        {/* Left: form */}
        <div className="flex-1 flex items-center justify-center p-6 bg-white overflow-auto">
          <div className="w-full max-w-md">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Update project</h1>
            <p className="text-slate-500 text-sm mb-6">Change the details below.</p>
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
              {isAdmin && (
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Launch Status</label>
                  <select
                    value={launchStatus}
                    onChange={(e) => setLaunchStatus(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none text-slate-900"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              )}
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 disabled:opacity-50"
                >
                  {submitting ? 'Saving...' : 'Save'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate(backPath)}
                  className="px-6 py-3 rounded-xl border-2 border-slate-300 text-slate-700 font-semibold hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold mb-2">Edit Project</h2>
            <p className="text-white/90 text-sm max-w-xs">Update title, description and status.</p>
          </div>
          <Link
            to={backPath}
            className="w-full text-center py-3 rounded-full bg-white font-semibold mt-6"
            style={{ color: 'var(--color-primary-dark)' }}
          >
            Back to list
          </Link>
        </div>
      </main>
    </div>
  );
}
