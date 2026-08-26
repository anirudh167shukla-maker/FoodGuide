import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  ShoppingBag,
  Users,
  Store,
  TrendingUp,
  ArrowUpRight,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { adminService } from '../../services/api';
import { AdminSidebar } from '../../components/admin/AdminSidebar';

export const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalRevenue: 12450.75,
    totalOrders: 320,
    totalUsers: 85,
    totalRestaurants: 14,
    recentOrders: [],
    topRestaurants: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminStats = async () => {
      setLoading(true);
      try {
        const res = await adminService.getAnalytics();
        if (res.success && res.data) {
          setStats(res.data);
        }
      } catch {
        // Fallback demo metrics
        setStats({
          totalRevenue: 15820.5,
          totalOrders: 412,
          totalUsers: 96,
          totalRestaurants: 16,
          topRestaurants: [
            { id: 1, name: "Mario's Authentic Italian", total_orders: 145, revenue: 5820.0, avg_rating: 4.8 },
            { id: 2, name: 'Spice Hub Royal Kitchen', total_orders: 110, revenue: 4210.5, avg_rating: 4.7 },
            { id: 3, name: 'BurgerCraft & Artisanal Shakes', total_orders: 98, revenue: 3450.0, avg_rating: 4.9 },
          ],
        });
      } finally {
        setLoading(false);
      }
    };
    fetchAdminStats();
  }, []);

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-slate-50">
      <AdminSidebar />

      <main className="flex-1 p-6 sm:p-8 space-y-8 max-w-6xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Platform Administration
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Live overview of FoodGuide system performance, revenue, and active entities
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>All Systems Operational</span>
            </span>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-subtle space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase">Gross Platform Sales</span>
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                <DollarSign size={18} />
              </div>
            </div>
            <p className="text-2xl font-black text-slate-900">
              ${Number(stats.totalRevenue).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>
            <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-0.5">
              <ArrowUpRight size={12} />
              <span>+24.5% this month</span>
            </span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-subtle space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase">Total Completed Orders</span>
              <div className="p-2 bg-purple-50 text-purple-600 rounded-xl">
                <ShoppingBag size={18} />
              </div>
            </div>
            <p className="text-2xl font-black text-slate-900">{stats.totalOrders}</p>
            <Link to="/admin/orders" className="text-[11px] text-purple-700 font-bold hover:underline">
              View audit log →
            </Link>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-subtle space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase">Registered Users</span>
              <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                <Users size={18} />
              </div>
            </div>
            <p className="text-2xl font-black text-slate-900">{stats.totalUsers}</p>
            <Link to="/admin/users" className="text-[11px] text-blue-700 font-bold hover:underline">
              Manage users →
            </Link>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-subtle space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase">Partner Restaurants</span>
              <div className="p-2 bg-orange-50 text-orange-600 rounded-xl">
                <Store size={18} />
              </div>
            </div>
            <p className="text-2xl font-black text-slate-900">{stats.totalRestaurants}</p>
            <Link to="/admin/restaurants" className="text-[11px] text-orange-700 font-bold hover:underline">
              Moderation queue →
            </Link>
          </div>
        </div>

        {/* Top Performing Restaurants */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-subtle p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900">Top Performing Restaurants</h3>
              <p className="text-xs text-slate-500">Ranked by revenue and order volumes</p>
            </div>
            <Link
              to="/admin/restaurants"
              className="text-xs font-bold text-purple-600 hover:text-purple-700"
            >
              All Restaurants →
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {(stats.topRestaurants || []).map((rest, idx) => (
              <div
                key={rest.id}
                className="py-3.5 flex items-center justify-between gap-4 text-xs font-semibold"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs">
                    #{idx + 1}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{rest.name}</h4>
                    <p className="text-slate-400 text-[11px]">{rest.total_orders} Orders Fulfilled</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-1 bg-amber-50 text-amber-800 px-2 py-0.5 rounded-lg border border-amber-200">
                    <Star size={12} className="fill-amber-500 text-amber-500" />
                    <span>{Number(rest.avg_rating).toFixed(1)}</span>
                  </div>
                  <span className="font-black text-sm text-slate-900 w-24 text-right">
                    ${Number(rest.revenue).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
