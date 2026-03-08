/** Profile page – split layout: teal left panel + form/view right (like Login). */
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import { getProfile, updateProfile } from '../api/users.js';

export default function Profile() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    getProfile()
      .then((res) => {
        setName(res.data.name);
        setEmail(res.data.email);
      })
      .catch((err) => setError(err.response?.data?.message || 'Failed to load profile.'))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!name.trim()) {
      setError('Name is required.');
      return;
    }
    if (!email.trim()) {
      setError('Email is required.');
      return;
    }
    setSubmitting(true);
    try {
      await updateProfile({ name: name.trim(), email: email.trim() });
      setSuccess('Profile updated.');
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed.');
    } finally {
      setSubmitting(false);
    }
  };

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
      <main className="flex-1 flex min-h-[calc(100vh-4rem)]">
        {/* Left: form content */}
        <div className="flex-1 flex items-center justify-center p-6 bg-white overflow-auto">
          <div className="w-full max-w-md">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Your account</h1>
            <p className="text-slate-500 text-sm mb-6">View or edit your name and email.</p>
            {error && (
              <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-xl text-sm">{error}</div>
            )}
            {success && (
              <div className="mb-4 p-3 bg-teal-50 text-teal-800 rounded-xl text-sm font-medium">{success}</div>
            )}

            {!editing ? (
              <>
                <dl className="space-y-5">
                  <div>
                    <dt className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Name</dt>
                    <dd className="text-slate-900 text-lg font-medium">{name || '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Email</dt>
                    <dd className="text-slate-900 text-lg font-medium">{email || '—'}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="mt-8 w-full py-3 rounded-xl border-2 border-teal-500 text-teal-600 font-semibold hover:bg-teal-50"
                >
                  Edit profile
                </button>
              </>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none text-slate-900"
                  />
                </div>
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
                    onClick={() => setEditing(false)}
                    className="px-6 py-3 rounded-xl border-2 border-slate-300 text-slate-700 font-semibold hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
        {/* Right: teal welcome panel */}
        <div
          className="hidden md:flex md:w-2/5 lg:w-2/5 flex-col justify-between items-center text-center p-10 text-white rounded-l-[3rem]"
          style={{ background: 'var(--gradient-auth)' }}
        >
          <div className="flex flex-col items-center w-full">
            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold mb-2">Profile</h2>
            <p className="text-white/90 text-sm max-w-xs">Manage your account details and keep your info up to date.</p>
          </div>
          <Link
            to="/dashboard"
            className="w-full text-center py-3 rounded-full bg-white font-semibold mt-6"
            style={{ color: 'var(--color-primary-dark)' }}
          >
            Back to Dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}
