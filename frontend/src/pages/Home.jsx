/** Landing page – hero and stylish "Learn more about process" section. */
import { Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth.js';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="bg-linear-to-b from-teal-50 to-slate-50 border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-20 md:py-28">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-5">
              Manage your projects{' '}
              <span className="text-teal-600">in one place</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Create projects, track status, and keep everything organized. Simple and clear for you and your team.
            </p>
            {user ? (
              <Link
                to={user.role === 'admin' ? '/admin' : '/dashboard'}
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-teal-600 text-white font-semibold shadow-md shadow-teal-600/25 hover:bg-teal-700"
              >
                Go to {user.role === 'admin' ? 'Admin' : 'Dashboard'}
              </Link>
            ) : (
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-teal-600 text-white font-semibold shadow-md shadow-teal-600/25 hover:bg-teal-700"
                >
                  Get started
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-white text-slate-700 font-semibold border border-slate-300 hover:bg-slate-50"
                >
                  Log in
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Process steps */}
      <section className="bg-linear-to-b from-white to-teal-50/30 py-20 md:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-12 sm:gap-6">
            <div className="flex flex-col items-center text-center flex-1">
              <span className="w-8 h-8 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-sm font-bold mb-4">1</span>
              <div className="w-24 h-24 rounded-full flex items-center justify-center ring-4 ring-teal-200 bg-teal-50 shrink-0">
                <svg className="w-11 h-11 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="font-bold text-slate-900 mt-5 mb-2 text-lg">Create</h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-xs">Add projects with title, description, and status in one place.</p>
            </div>

            <div className="hidden sm:block flex-1 min-w-[24px] border-t-2 border-dashed border-teal-200 mt-14 self-center" aria-hidden="true" />

            <div className="flex flex-col items-center text-center flex-1">
              <span className="w-8 h-8 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-sm font-bold mb-4">2</span>
              <div className="w-24 h-24 rounded-full flex items-center justify-center ring-4 ring-teal-200 bg-teal-50 shrink-0">
                <svg className="w-11 h-11 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="font-bold text-slate-900 mt-5 mb-2 text-lg">Track</h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-xs">Move tasks from Pending to In Progress to Completed.</p>
            </div>

            <div className="hidden sm:block flex-1 min-w-[24px] border-t-2 border-dashed border-teal-200 mt-14 self-center" aria-hidden="true" />

            <div className="flex flex-col items-center text-center flex-1">
              <span className="w-8 h-8 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-sm font-bold mb-4">3</span>
              <div className="w-24 h-24 rounded-full flex items-center justify-center ring-4 ring-teal-200 bg-teal-50 shrink-0">
                <svg className="w-11 h-11 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
              </div>
              <h3 className="font-bold text-slate-900 mt-5 mb-2 text-lg">Organize</h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-xs">Search and filter so you always find what you need.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
