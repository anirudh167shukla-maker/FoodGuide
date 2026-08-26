import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Sparkles, ArrowRight, UserCheck, Store, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, demoLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath = location.state?.from?.pathname;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await login(email, password);
      if (res.success) {
        if (redirectPath) {
          navigate(redirectPath);
        } else if (res.user.role === 'RESTAURANT_OWNER') {
          navigate('/owner/dashboard');
        } else if (res.user.role === 'ADMIN') {
          navigate('/admin/dashboard');
        } else {
          navigate('/restaurants');
        }
      } else {
        setError(res.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = async (role) => {
    setError('');
    setLoading(true);
    try {
      const res = await demoLogin(role);
      if (res.success) {
        if (role === 'RESTAURANT_OWNER') navigate('/owner/dashboard');
        else if (role === 'ADMIN') navigate('/admin/dashboard');
        else navigate('/restaurants');
      } else {
        setError(res.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex w-12 h-12 rounded-2xl bg-orange-500 text-white items-center justify-center text-2xl shadow-lg shadow-orange-500/25 mb-1">
            🍔
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Welcome Back</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Sign in to manage orders, menus, or taste delicious food
          </p>
        </div>

        {/* 1-Click Demo Persona Switcher */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-2xl border border-amber-200/70 shadow-sm space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
            <Sparkles size={14} className="text-amber-600" />
            <span>Fast 1-Click Demo Sign-in</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemo('CUSTOMER')}
              className="p-2 bg-white hover:bg-emerald-50 hover:border-emerald-300 border border-slate-200 rounded-xl text-center transition-all group"
            >
              <UserCheck size={14} className="mx-auto text-emerald-600 mb-1" />
              <p className="text-[11px] font-bold text-slate-800 group-hover:text-emerald-700">Customer</p>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemo('RESTAURANT_OWNER')}
              className="p-2 bg-white hover:bg-orange-50 hover:border-orange-300 border border-slate-200 rounded-xl text-center transition-all group"
            >
              <Store size={14} className="mx-auto text-orange-600 mb-1" />
              <p className="text-[11px] font-bold text-slate-800 group-hover:text-orange-700">Owner</p>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemo('ADMIN')}
              className="p-2 bg-white hover:bg-purple-50 hover:border-purple-300 border border-slate-200 rounded-xl text-center transition-all group"
            >
              <ShieldAlert size={14} className="mx-auto text-purple-600 mb-1" />
              <p className="text-[11px] font-bold text-slate-800 group-hover:text-purple-700">Admin</p>
            </button>
          </div>
        </div>

        {/* Login Form Card */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 space-y-4">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs font-semibold text-rose-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-orange-500 focus:bg-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-orange-500 focus:bg-white transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-orange-500/25 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
              <ArrowRight size={16} />
            </button>
          </form>

          <div className="pt-2 text-center text-xs text-slate-500">
            Don't have an account?{' '}
            <Link to="/register" className="font-bold text-orange-600 hover:text-orange-700">
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
