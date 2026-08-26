import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Compass, ShoppingBag, Clock, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export const MobileBottomNav = () => {
  const { itemCount, setIsDrawerOpen } = useCart();
  const { isAuthenticated, isOwner, isAdmin } = useAuth();
  const location = useLocation();

  // Hide bottom nav in admin or owner portal views to avoid clutter
  if (location.pathname.startsWith('/admin') || location.pathname.startsWith('/owner')) {
    return null;
  }

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200/80 px-2 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-around">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-col items-center py-1 px-3 rounded-xl text-[10px] font-bold transition-colors ${
              isActive ? 'text-orange-600' : 'text-slate-500 hover:text-slate-800'
            }`
          }
        >
          <Home size={20} className="mb-0.5" />
          <span>Home</span>
        </NavLink>

        <NavLink
          to="/restaurants"
          className={({ isActive }) =>
            `flex flex-col items-center py-1 px-3 rounded-xl text-[10px] font-bold transition-colors ${
              isActive ? 'text-orange-600' : 'text-slate-500 hover:text-slate-800'
            }`
          }
        >
          <Compass size={20} className="mb-0.5" />
          <span>Explore</span>
        </NavLink>

        {/* Cart Drawer Trigger */}
        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          className="relative flex flex-col items-center py-1 px-3 rounded-xl text-[10px] font-bold text-slate-500 hover:text-orange-600 transition-colors"
        >
          <div className="relative">
            <ShoppingBag size={20} className="mb-0.5" />
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-orange-600 text-white font-extrabold text-[10px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-white animate-pulse">
                {itemCount}
              </span>
            )}
          </div>
          <span>Cart</span>
        </button>

        <NavLink
          to="/orders"
          className={({ isActive }) =>
            `flex flex-col items-center py-1 px-3 rounded-xl text-[10px] font-bold transition-colors ${
              isActive ? 'text-orange-600' : 'text-slate-500 hover:text-slate-800'
            }`
          }
        >
          <Clock size={20} className="mb-0.5" />
          <span>Orders</span>
        </NavLink>

        <NavLink
          to={isAuthenticated ? '/profile' : '/login'}
          className={({ isActive }) =>
            `flex flex-col items-center py-1 px-3 rounded-xl text-[10px] font-bold transition-colors ${
              isActive ? 'text-orange-600' : 'text-slate-500 hover:text-slate-800'
            }`
          }
        >
          <User size={20} className="mb-0.5" />
          <span>{isAuthenticated ? 'Profile' : 'Login'}</span>
        </NavLink>
      </div>
    </div>
  );
};
