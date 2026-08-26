import React, { useState, useEffect } from 'react';
import { Search, Store, Star, CheckCircle, AlertTriangle, XCircle, Power } from 'lucide-react';
import { adminService } from '../../services/api';
import { AdminSidebar } from '../../components/admin/AdminSidebar';
import { Badge } from '../../components/common/Badge';

export const RestaurantManagement = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const fetchRestaurants = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (statusFilter !== 'ALL') params.status = statusFilter;
      const res = await adminService.getRestaurants(params);
      if (res.success && Array.isArray(res.data)) {
        setRestaurants(res.data);
      }
    } catch {
      // Fallback
      setRestaurants([
        {
          id: 1,
          name: "Mario's Authentic Italian",
          owner_name: 'Mario Rossi',
          city: 'New York',
          cuisine_type: 'Italian, Pizza, Pasta',
          status: 'APPROVED',
          avg_rating: 4.8,
          total_reviews: 24,
          is_open: true,
        },
        {
          id: 2,
          name: 'Spice Hub Royal Kitchen',
          owner_name: 'Priya Sharma',
          city: 'New York',
          cuisine_type: 'Indian, Biryani, Curries',
          status: 'APPROVED',
          avg_rating: 4.7,
          total_reviews: 18,
          is_open: true,
        },
        {
          id: 3,
          name: 'BurgerCraft & Artisanal Shakes',
          owner_name: 'David Chen',
          city: 'New York',
          cuisine_type: 'Burgers, American, Fast Food',
          status: 'APPROVED',
          avg_rating: 4.9,
          total_reviews: 32,
          is_open: true,
        },
        {
          id: 4,
          name: 'Tokyo Ramen House',
          owner_name: 'Kenji Sato',
          city: 'San Francisco',
          cuisine_type: 'Japanese, Ramen, Asian',
          status: 'PENDING',
          avg_rating: 0.0,
          total_reviews: 0,
          is_open: false,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, [search, statusFilter]);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await adminService.updateRestaurantStatus(id, newStatus);
    } catch {
      // Fallback
    }
    setRestaurants((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );
  };

  const getStatusBadge = (status) => {
    if (status === 'APPROVED') return <Badge variant="success">Approved</Badge>;
    if (status === 'PENDING') return <Badge variant="warning">Pending Review</Badge>;
    if (status === 'SUSPENDED') return <Badge variant="danger">Suspended</Badge>;
    return <Badge variant="default">{status}</Badge>;
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-slate-50">
      <AdminSidebar />

      <main className="flex-1 p-6 sm:p-8 space-y-6 max-w-6xl">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            Restaurant Moderation
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Approve new partner applications and regulate active restaurant listings
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-100 shadow-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="w-full sm:w-80 relative">
            <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by restaurant or owner..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-purple-500 focus:bg-white"
            />
          </div>

          <div className="flex items-center gap-1.5 self-start sm:self-auto bg-slate-100 p-1 rounded-2xl text-xs font-bold">
            {['ALL', 'APPROVED', 'PENDING', 'SUSPENDED'].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-xl transition-all ${
                  statusFilter === s
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {s === 'ALL' ? 'All' : s}
              </button>
            ))}
          </div>
        </div>

        {/* Restaurants Table */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-subtle overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-3.5 px-6">Restaurant</th>
                  <th className="py-3.5 px-6">Owner</th>
                  <th className="py-3.5 px-6">City & Cuisine</th>
                  <th className="py-3.5 px-6">Rating</th>
                  <th className="py-3.5 px-6">Status</th>
                  <th className="py-3.5 px-6 text-right">Moderation Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {restaurants.map((rest) => (
                  <tr key={rest.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm">
                          🏪
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{rest.name}</p>
                          <p className="text-[11px] text-slate-400">ID: #{rest.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-semibold text-slate-800">{rest.owner_name || 'Partner'}</td>
                    <td className="py-4 px-6">
                      <p className="font-semibold text-slate-800">{rest.city}</p>
                      <p className="text-slate-400 text-[11px] truncate max-w-[150px]">{rest.cuisine_type}</p>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1 font-bold text-amber-700">
                        <Star size={12} className="fill-amber-500 text-amber-500" />
                        <span>{Number(rest.avg_rating).toFixed(1)}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">{getStatusBadge(rest.status)}</td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {rest.status !== 'APPROVED' && (
                          <button
                            onClick={() => handleUpdateStatus(rest.id, 'APPROVED')}
                            className="px-2.5 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold rounded-lg text-[11px] transition-colors"
                          >
                            Approve
                          </button>
                        )}
                        {rest.status !== 'SUSPENDED' && (
                          <button
                            onClick={() => handleUpdateStatus(rest.id, 'SUSPENDED')}
                            className="px-2.5 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 font-bold rounded-lg text-[11px] transition-colors"
                          >
                            Suspend
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};
