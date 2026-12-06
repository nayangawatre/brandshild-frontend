import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HiShieldCheck, HiBell, HiArrowRightOnRectangle, HiBars3 } from 'react-icons/hi2';
import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Navbar({ onMenuToggle }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (user) {
      api.get('/alerts/unread-count')
        .then((res) => setUnreadCount(res.data.count))
        .catch(() => {});
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-40 bg-slate-950/75 backdrop-blur-xl border-b border-slate-800/80 px-3 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between gap-2 shadow-lg shadow-black/20">
      {/* Left: Mobile Menu Toggle + Brand Logo & Name */}
      <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
        {onMenuToggle && (
          <button
            type="button"
            onClick={onMenuToggle}
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/70 border border-slate-800/80 transition cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            <HiBars3 className="text-xl" />
          </button>
        )}

        <Link to="/dashboard" className="flex items-center gap-2 sm:gap-2.5 group min-w-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#0f1a3d] border border-slate-700/80 flex items-center justify-center group-hover:border-cyan-500/60 transition-colors shrink-0">
            <HiShieldCheck className="text-cyan-400 text-lg sm:text-xl" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm sm:text-base font-semibold tracking-tight text-white leading-none truncate">
              Brand<span className="text-cyan-400">Shield</span>
            </span>
            <span className="hidden sm:block text-[10px] tracking-wide text-slate-400 mt-0.5">
              Defense Console
            </span>
          </div>
        </Link>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-5 shrink-0">
        {/* Alerts Bell with Ping indicator */}
        <Link
          to="/alerts"
          className="relative p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/70 border border-transparent hover:border-slate-700/60 transition-all duration-200"
          title="Security Alerts"
        >
          <HiBell className="text-xl" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4.5 w-4.5 bg-red-500 text-white text-[10px] font-bold items-center justify-center">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            </span>
          )}
        </Link>

        {/* User Profile Pill */}
        <div className="flex items-center gap-2 sm:gap-2.5 bg-slate-900/80 border border-slate-800 rounded-full py-1 sm:py-1.5 pl-2 sm:pl-3 pr-2 sm:pr-3.5 shadow-xs">
          <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-[11px] font-bold text-white shadow-xs">
            {user?.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
          </div>
          <span className="hidden sm:inline text-xs font-medium text-slate-200 max-w-[120px] truncate">
            {user?.fullName || 'User'}
          </span>
          <span className="hidden md:inline px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-950/80 text-blue-300 border border-blue-800/60 uppercase tracking-wider">
            {user?.role || 'USER'}
          </span>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all duration-200 cursor-pointer"
          title="Sign Out"
        >
          <HiArrowRightOnRectangle className="text-xl" />
        </button>
      </div>
    </nav>
  );
}
