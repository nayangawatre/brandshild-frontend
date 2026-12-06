import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  HiOutlineHome,
  HiOutlineShieldCheck,
  HiOutlineExclamationTriangle,
  HiOutlineBell,
  HiOutlineCog6Tooth,
  HiXMark,
} from 'react-icons/hi2';

const navItems = [
  { to: '/dashboard', label: 'Overview', icon: HiOutlineHome },
  { to: '/brands', label: 'Monitored Brands', icon: HiOutlineShieldCheck },
  { to: '/threats', label: 'Threat Intel', icon: HiOutlineExclamationTriangle },
  { to: '/alerts', label: 'Security Alerts', icon: HiOutlineBell },
];

const adminItems = [
  { to: '/admin', label: 'Admin Console', icon: HiOutlineCog6Tooth },
];

export default function Sidebar({ isOpen = false, onClose }) {
  const { user } = useAuth();
  const items = user?.role === 'ADMIN' ? [...navItems, ...adminItems] : navItems;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-950/95 lg:bg-slate-950/70 backdrop-blur-xl border-r border-slate-800/80 min-h-screen lg:min-h-[calc(100vh-65px)] p-4 flex flex-col justify-between shadow-xl transform transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between px-3 mb-2">
              <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                Navigation
              </p>
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="lg:hidden p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800/70 transition cursor-pointer"
                  aria-label="Close navigation menu"
                >
                  <HiXMark className="text-lg" />
                </button>
              )}
            </div>
            <nav className="space-y-1.5">
              {items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `relative flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors group ${
                      isActive
                        ? 'bg-cyan-500/10 text-cyan-300 border-l-2 border-cyan-400 font-semibold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <item.icon
                        className={`text-lg transition-colors duration-200 ${
                          isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-cyan-300'
                        }`}
                      />
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.9)]" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>

        {/* Engine Status Card */}
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/90 text-xs">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-semibold text-slate-200">DNS &amp; RDAP Engine</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Real-time typosquatting and live host inspection active.
          </p>
        </div>
      </aside>
    </>
  );
}
