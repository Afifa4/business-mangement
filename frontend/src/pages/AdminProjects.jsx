/**
 * Admin Projects page - lists all projects for admins with search and filter.
 * Uses only useState, useEffect, and React Router (useNavigate, useParams via ProjectCard links).
 */
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import FilterDropdown from '../components/FilterDropdown.jsx';
import { getAdminProjects, deleteAdminProject } from '../api/admin.js';

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [error, setError] = useState('');

  // Load projects when search or filter changes (defer setState so it's not synchronous in effect)
  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) {
        setLoading(true);
        setError('');
      }
    });
    getAdminProjects({ search: search || undefined, status: statusFilter || undefined })
      .then((res) => {
        if (!cancelled) setProjects(res.data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.response?.data?.message || 'Failed to load projects.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [search, statusFilter]);

  const handleDelete = (id) => {
    if (!window.confirm('Delete this project?')) return;
    deleteAdminProject(id)
      .then(() => setProjects((prev) => prev.filter((p) => p._id !== id)))
      .catch((err) => setError(err.response?.data?.message || 'Delete failed.'));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />
      <main className="flex-1 p-4 md:p-6">
        <div className="max-w-4xl">
          <h1 className="text-2xl font-bold text-slate-800 mb-4">Manage Projects</h1>
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <SearchBar value={search} onChange={setSearch} placeholder="Search projects..." />
            <FilterDropdown value={statusFilter} onChange={setStatusFilter} />
            <Link
              to="/admin/projects/new"
              className="px-5 py-2.5 bg-teal-600 text-white rounded-full text-sm font-medium hover:bg-teal-700 text-center shadow-sm"
            >
              New Project
            </Link>
          </div>
          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-xl text-sm">{error}</div>
          )}
          {loading ? (
            <p className="text-slate-600">Loading projects...</p>
          ) : projects.length === 0 ? (
            <p className="text-slate-600">No projects found.</p>
          ) : (
            <div className="space-y-3">
              {projects.map((project) => (
                <ProjectCard
                  key={project._id}
                  project={project}
                  onDelete={handleDelete}
                  showLaunchStatus={true}
                  isAdmin={true}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
