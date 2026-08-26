import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  UtensilsCrossed,
  ShoppingBag,
  Store,
  LogOut,
  Power,
  ChevronLeft,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const OwnerSidebar = ({ isRestaurantOpen = true, onToggleOpen }) => {
  const { logout, user } = useAuth();

  const links = [
    { to: '/owner/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/owner/menu', label: 'Menu & Dishes', icon: UtensilsCrossed },
    { to: '/owner/orders', label: 'Live Orders', icon: ShoppingBag },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-[calc(100vh-4rem)] flex flex-col justify-between p-4 border-r border-slate-800">
      <div className="space-y-6">
        {/* Restaurant Status Card */}
        <div className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase text-slate-400">Store Status</span>
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isRestaurantOpen ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'
              }`}
            />
          </div>
          <p className="text-sm font-bold text-white mb-3">
            {isRestaurantOpen ? 'Accepting Orders' : 'Store is Closed'}
          </p>
          {onToggleOpen && (
            <button
              onClick={onToggleOpen}
              className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                isRestaurantOpen
                  ? 'bg-rose-500/20 text-rose-400 hover:bg-rose-500/30'
                  : 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-md shadow-emerald-500/20'
              }`}
            >
              <Power size={13} />
              <span>{isRestaurantOpen ? 'Go Offline (Close)' : 'Go Online (Open)'}</span>
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-3 mb-2">
            Owner Management
          </p>
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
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

      {/* Bottom Profile / Exit */}
      <div className="pt-4 border-t border-slate-800 space-y-2">
        <Link
          to="/"
          className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <ChevronLeft size={14} />
          <span>Switch to Customer App</span>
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
