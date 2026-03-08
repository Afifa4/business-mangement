/**
 * Card showing one project - title, description, status, and Edit/Delete actions.
 * editPath changes based on isAdmin so admin goes to admin edit page.
 */
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge.jsx';

export default function ProjectCard({ project, onDelete, showLaunchStatus, isAdmin }) {
  const editPath = isAdmin ? `/admin/projects/${project._id}/edit` : `/projects/${project._id}/edit`;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow">
      <div className="flex justify-between items-start gap-2">
        <div className="min-w-0 flex-1">
          <Link to={editPath} className="font-medium text-slate-900 hover:text-teal-600 line-clamp-1">
            {project.title}
          </Link>
          {project.description && (
            <p className="text-sm text-slate-500 mt-1 line-clamp-2">{project.description}</p>
          )}
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <StatusBadge status={project.status} />
            {showLaunchStatus && (
              <span className={`text-xs px-2 py-0.5 rounded-lg ${project.launchStatus === 'active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                {project.launchStatus === 'active' ? 'Launched' : 'Inactive'}
              </span>
            )}
            {project.createdBy?.name && (
              <span className="text-xs text-slate-400">by {project.createdBy.name}</span>
            )}
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          <Link
            to={editPath}
            className="text-sm px-3 py-1.5 bg-teal-50 text-teal-700 hover:bg-teal-100 rounded-full font-medium"
          >
            Edit
          </Link>
          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(project._id)}
              className="text-sm px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-full font-medium"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
