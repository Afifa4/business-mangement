/**
 * Top navigation – pill-style bar with active link highlight (reference style).
 */
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/useAuth.js';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const isAdmin = user?.role === 'admin';
  const pathname = location.pathname;

  const handleLogout = () => {
    logout();
    navigate('/login');
    setOpen(false);
  };

  const isActive = (path) =>
    pathname === path || (path !== '/' && pathname.startsWith(path + '/'));

  // Build pill nav links for desktop
  const pillLinks = [];
  if (user) {
    if (isAdmin) {
      pillLinks.push({ to: '/admin', label: 'Dashboard' });
    } else {
      pillLinks.push({ to: '/dashboard', label: 'Dashboard' });
      pillLinks.push({ to: '/projects/new', label: 'New Project' });
      pillLinks.push({ to: '/profile', label: 'Profile' });
    }
  } else {
    pillLinks.push({ to: '/', label: 'Home' });
  }

  return (
    <nav className="bg-slate-100/80 border-b border-slate-200/80 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-14 sm:h-16 gap-4">
          {/* Logo */}
          <Link
            to={user ? (isAdmin ? '/admin' : '/dashboard') : '/'}
            className="flex items-center gap-2.5 text-slate-800 hover:text-teal-600 transition-colors shrink-0"
          >
            <span className="w-9 h-9 rounded-lg bg-teal-500 flex items-center justify-center text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </span>
            <span className="font-semibold text-lg tracking-tight hidden sm:inline">Business Manager</span>
          </Link>

          {/* Desktop: pill nav + user/actions */}
          <div className="hidden md:flex items-center flex-1 justify-center">
            {/* Outer pill container */}
            <div className="inline-flex items-center gap-0.5 p-1 rounded-full bg-slate-200/90 shadow-inner min-w-0">
              {pillLinks.map(({ to, label }) => {
                const active = isActive(to);
                return (
                  <Link
                    key={to}
                    to={to}
                    className={`relative px-5 py-2 rounded-full text-sm font-semibold transition-colors min-w-0 ${
                      active
                        ? 'bg-teal-500 text-white shadow-sm'
                        : 'text-slate-700 hover:text-slate-900 hover:bg-slate-300/50'
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            {user ? (
              <>
                <span className="text-slate-600 text-sm font-medium truncate max-w-[120px]">{user.name}</span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded-full text-slate-600 hover:text-slate-800 hover:bg-slate-200/80 text-sm font-medium transition-colors"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-3 py-1.5 rounded-full text-slate-600 hover:bg-slate-200/80 text-sm font-medium transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-full bg-teal-500 text-white text-sm font-semibold hover:bg-teal-600 transition-colors shadow-sm"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-full text-slate-600 hover:bg-slate-200/80 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu – pill-style list */}
        {open && (
          <div className="md:hidden border-t border-slate-200/80 bg-white/90 py-4">
            <div className="rounded-2xl bg-slate-100 p-2 space-y-1 max-w-xs mx-auto">
              {user ? (
                <>
                  {isAdmin ? (
                    <Link to="/admin" className="block py-2.5 px-4 rounded-xl text-slate-700 font-semibold hover:bg-teal-500 hover:text-white" onClick={() => setOpen(false)}>Dashboard</Link>
                  ) : (
                    <>
                      <Link to="/dashboard" className="block py-2.5 px-4 rounded-xl text-slate-700 font-semibold hover:bg-teal-500 hover:text-white" onClick={() => setOpen(false)}>Dashboard</Link>
                      <Link to="/projects/new" className="block py-2.5 px-4 rounded-xl text-slate-700 font-semibold hover:bg-teal-500 hover:text-white" onClick={() => setOpen(false)}>New Project</Link>
                      <Link to="/profile" className="block py-2.5 px-4 rounded-xl text-slate-700 font-semibold hover:bg-teal-500 hover:text-white" onClick={() => setOpen(false)}>Profile</Link>
                    </>
                  )}
                  <div className="pt-2 mt-2 border-t border-slate-200">
                    <p className="py-2 px-4 text-slate-500 text-sm">{user.name}</p>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full text-left py-2.5 px-4 rounded-xl text-slate-600 font-medium hover:bg-slate-200"
                    >
                      Log out
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <Link to="/" className="block py-2.5 px-4 rounded-xl text-slate-700 font-semibold hover:bg-teal-500 hover:text-white" onClick={() => setOpen(false)}>Home</Link>
                  <div className="flex gap-2 pt-2 mt-2 border-t border-slate-200">
                    <Link to="/login" className="flex-1 py-2.5 px-4 rounded-xl text-slate-700 font-medium text-center hover:bg-slate-200" onClick={() => setOpen(false)}>Log in</Link>
                    <Link to="/register" className="flex-1 py-2.5 px-4 rounded-xl bg-teal-500 text-white font-semibold text-center hover:bg-teal-600" onClick={() => setOpen(false)}>Sign up</Link>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
