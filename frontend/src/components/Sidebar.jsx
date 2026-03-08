/**
 * Sidebar - nav links with blue accent for active state; clean light style.
 */
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/useAuth.js';

export default function Sidebar() {
  const { user } = useAuth();
  const location = useLocation();
  const isAdmin = user?.role === 'admin';

  const linkClass = (path) =>
    `block px-4 py-2.5 rounded-xl text-sm font-medium ${location.pathname === path ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`;

  if (isAdmin) {
    return (
      <aside className="w-56 bg-white border-r border-slate-200 min-h-[calc(100vh-4rem)] p-4">
        <nav className="space-y-1">
          <Link to="/admin" className={linkClass('/admin')}>Dashboard</Link>
          <Link to="/admin/users" className={linkClass('/admin/users')}>Users</Link>
          <Link to="/admin/projects" className={linkClass('/admin/projects')}>Projects</Link>
          <Link to="/admin/projects/new" className={linkClass('/admin/projects/new')}>New Project</Link>
        </nav>
      </aside>
    );
  }

  return (
    <aside className="w-56 bg-white border-r border-slate-200 min-h-[calc(100vh-4rem)] p-4">
      <nav className="space-y-1">
        <Link to="/dashboard" className={linkClass('/dashboard')}>Dashboard</Link>
        <Link to="/projects/new" className={linkClass('/projects/new')}>New Project</Link>
        <Link to="/profile" className={linkClass('/profile')}>Profile</Link>
      </nav>
    </aside>
  );
}
