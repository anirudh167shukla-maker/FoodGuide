import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  ShieldAlert,
  Users,
  Store,
  BarChart3,
  LogOut,
  ChevronLeft,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AdminSidebar = () => {
  const { logout, user } = useAuth();

  const links = [
    { to: '/admin/dashboard', label: 'Overview & KPIs', icon: BarChart3 },
    { to: '/admin/users', label: 'User Management', icon: Users },
    { to: '/admin/restaurants', label: 'Restaurants Moderation', icon: Store },
    { to: '/admin/orders', label: 'Order Analytics', icon: ShieldAlert },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-[calc(100vh-4rem)] flex flex-col justify-between p-4 border-r border-slate-800">
      <div className="space-y-6">
        {/* Admin Badge */}
        <div className="bg-purple-950/60 rounded-2xl p-4 border border-purple-800/40">
          <div className="flex items-center gap-2 mb-1">
            <div className="p-1.5 bg-purple-600/30 text-purple-400 rounded-lg">
              <ShieldAlert size={16} />
            </div>
            <span className="text-xs font-extrabold text-purple-300 uppercase tracking-wider">
              Admin Console
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1 truncate">
            Signed in as {user?.name || 'Administrator'}
          </p>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-3 mb-2">
            System Oversight
          </p>
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`
              }
            >
              <Icon size={16} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom Actions */}
      <div className="pt-4 border-t border-slate-800 space-y-2">
        <Link
          to="/"
          className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <ChevronLeft size={14} />
          <span>Go to Customer App</span>
        </Link>
        <button
          onClick={logout}
          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
        >
          <LogOut size={14} />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};
