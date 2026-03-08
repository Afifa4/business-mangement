/** Login page - split layout: form left, teal welcome panel right. */
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/useAuth.js';
import { login as apiLogin } from '../api/auth.js';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) {
      setError('Email is required.');
      return;
    }
    if (!password) {
      setError('Password is required.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await apiLogin(email.trim(), password);
      const { token, ...userData } = res.data;
      login(userData, token);
      navigate(userData.role === 'admin' ? '/admin' : from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left: form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-white">
        <div className="w-full max-w-md">
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Login</h1>
          <p className="text-slate-500 text-sm mb-6">Enter your email and password.</p>
          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-xl text-sm">{error}</div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none"
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password *</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none"
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-full bg-teal-600 text-white font-semibold hover:bg-teal-700 disabled:opacity-50"
            >
              {submitting ? 'Logging in...' : 'Login'}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">
            Don&apos;t have an account? <Link to="/register" className="font-medium hover:underline" style={{ color: 'var(--color-primary-dark)' }}>Register</Link>
          </p>
        </div>
      </div>
      {/* Right: welcome panel – teal gradient */}
      <div
        className="hidden md:flex md:w-2/5 lg:w-2/5 flex-col justify-between items-center text-center p-10 text-white rounded-l-[3rem]"
        style={{ background: 'var(--gradient-auth)' }}
      >
        <div className="flex flex-col items-center w-full">
          <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-6">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold mb-2">Welcome back</h2>
          <p className="text-white/90 text-sm max-w-xs">Sign in to manage your projects and stay organized.</p>
        </div>
        <Link
          to="/register"
          className="w-full text-center py-3 rounded-full bg-white font-semibold mt-6"
          style={{ color: 'var(--color-primary-dark)' }}
        >
          Register
        </Link>
      </div>
    </div>
  );
}
