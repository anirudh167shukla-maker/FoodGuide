import React, { useState } from 'react';
import { Link, useNavigate, NavLink } from 'react-router-dom';
import {
  MapPin,
  ShoppingBag,
  User,
  LogOut,
  Compass,
  Sparkles,
  ChevronDown,
  Menu as MenuIcon,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useLocation } from '../../context/LocationContext';

export const Navbar = () => {
  const { user, isAuthenticated, logout, isOwner, isAdmin, loginAsDemo } = useAuth();
  const { itemCount, setIsDrawerOpen } = useCart();
  const { selectedCity, availableCities, changeCity } = useLocation();

  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100/80 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          {/* Left: Brand Logo & Location Picker */}
          <div className="flex items-center gap-4 sm:gap-6">
            <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center text-white text-xl font-black shadow-md shadow-orange-500/30 group-hover:scale-105 transition-transform">
                🍽️
              </div>
              <span className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-slate-900 via-slate-800 to-orange-600 bg-clip-text text-transparent">
                FoodGuide
              </span>
            </Link>

            {/* Location Selector Pill */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLocationDropdownOpen(!locationDropdownOpen)}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-orange-50/70 hover:bg-orange-100/70 text-orange-950 border border-orange-200/60 text-xs font-bold transition-colors cursor-pointer"
              >
                <MapPin size={14} className="text-orange-600" />
                <span className="max-w-[100px] truncate">{selectedCity}</span>
                <ChevronDown size={13} className="text-orange-700" />
              </button>

              {locationDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    Select Your City
                  </div>
                  {availableCities.map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        changeCity(city);
                        setLocationDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs font-bold flex items-center justify-between hover:bg-orange-50 hover:text-orange-600 transition-colors ${
                        selectedCity === city ? 'text-orange-600 bg-orange-50/50' : 'text-slate-700'
                      }`}
                    >
                      <span>{city}</span>
                      {selectedCity === city && <span className="text-orange-600">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6">
            <NavLink
              to="/restaurants"
              className={({ isActive }) =>
                `text-xs font-bold flex items-center gap-1.5 transition-colors ${
                  isActive ? 'text-orange-600' : 'text-slate-600 hover:text-slate-900'
                }`
              }
            >
              <Compass size={15} />
              <span>Explore Food</span>
            </NavLink>

            {/* AI Food Advisor Highlight */}
            <NavLink
              to="/what-to-eat"
              className={({ isActive }) =>
                `text-xs font-black flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all ${
                  isActive
                    ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                    : 'bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200/80 hover:scale-105'
                }`
              }
            >
              <Sparkles size={14} className="text-purple-600 fill-purple-600 animate-pulse" />
              <span>✨ What to Eat?</span>
            </NavLink>

            {isOwner && (
              <NavLink
                to="/owner/dashboard"
                className="text-xs font-extrabold text-amber-600 hover:text-amber-700 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200"
              >
                Owner Portal
              </NavLink>
            )}

            {isAdmin && (
              <NavLink
                to="/admin/dashboard"
                className="text-xs font-extrabold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-200"
              >
                Admin Panel
              </NavLink>
            )}
          </nav>

          {/* Right Action Items (Cart Drawer Trigger & Auth) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* AI Food Assistant Quick Pill for Mobile / Tablet */}
            <Link
              to="/what-to-eat"
              className="lg:hidden flex items-center gap-1 px-2.5 py-1.5 bg-purple-50 text-purple-700 border border-purple-200 rounded-xl text-xs font-black"
            >
              <Sparkles size={13} className="text-purple-600" />
              <span className="text-[11px]">AI Advisor</span>
            </Link>

            {/* Cart Trigger Button */}
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="relative p-2.5 sm:px-4 sm:py-2.5 rounded-2xl bg-orange-50 hover:bg-orange-100/80 text-orange-600 font-extrabold text-xs transition-all flex items-center gap-2 border border-orange-200/70 cursor-pointer active:scale-95 shadow-sm"
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag size={18} />
              <span className="hidden sm:inline">Cart</span>
              {itemCount > 0 && (
                <span className="bg-orange-600 text-white font-black text-[11px] w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Auth User Menu */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-2xl border border-slate-200/80 hover:border-slate-300 hover:bg-slate-50 transition-colors"
                >
                  <img
                    src={
                      user?.avatar_url ||
                      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'
                    }
                    alt={user?.name}
                    className="w-7 h-7 rounded-xl object-cover"
                  />
                  <span className="hidden md:inline text-xs font-black text-slate-800 max-w-[90px] truncate">
                    {user?.name?.split(' ')[0]}
                  </span>
                  <ChevronDown size={13} className="text-slate-400" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-3xl shadow-2xl border border-slate-100 py-2 z-50 animate-in fade-in zoom-in-95 duration-150 divide-y divide-slate-100">
                    <div className="px-4 py-2.5">
                      <p className="text-xs font-black text-slate-900 truncate">{user?.name}</p>
                      <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
                    </div>

                    <div className="py-1">
                      <Link
                        to="/profile"
                        onClick={() => setUserDropdownOpen(false)}
                        className="w-full px-4 py-2 text-xs font-bold text-slate-700 hover:bg-orange-50 hover:text-orange-600 flex items-center gap-2"
                      >
                        <User size={14} />
                        <span>My Account & Addresses</span>
                      </Link>
                      <Link
                        to="/orders"
                        onClick={() => setUserDropdownOpen(false)}
                        className="w-full px-4 py-2 text-xs font-bold text-slate-700 hover:bg-orange-50 hover:text-orange-600 flex items-center gap-2"
                      >
                        <ShoppingBag size={14} />
                        <span>Order History</span>
                      </Link>
                    </div>

                    <div className="py-1">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                      >
                        <LogOut size={14} />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3 sm:px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-3.5 sm:px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-extrabold shadow-md shadow-orange-500/20 transition-all hover:scale-105 active:scale-95"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
