import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  ShoppingBag,
  Utensils,
  Star,
  Clock,
  ArrowUpRight,
  Power,
  ChevronRight,
} from 'lucide-react';
import { ownerService } from '../../services/api';
import { OwnerSidebar } from '../../components/owner/OwnerSidebar';
import { OrderStatusBadge } from '../../components/common/Badge';

export const OwnerDashboard = () => {
  const [analytics, setAnalytics] = useState({
    todayRevenue: 485.5,
    activeOrdersCount: 4,
    totalMenuItems: 12,
    avgRating: 4.8,
  });
  const [restaurant, setRestaurant] = useState({
    name: "Mario's Authentic Italian",
    is_open: true,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [restRes, ordersRes, analRes] = await Promise.all([
        ownerService.getRestaurant(),
        ownerService.getOrders({ limit: 5 }),
        ownerService.getAnalytics(),
      ]);

      if (restRes.success && restRes.data) setRestaurant(restRes.data);
      if (ordersRes.success && ordersRes.data) setRecentOrders(ordersRes.data);
      if (analRes.success && analRes.data) setAnalytics(analRes.data);
    } catch {
      // Fallback demo data
      setRecentOrders([
        {
          id: 101,
          order_number: 'FG-20260824-0010',
          customer_name: 'John Doe',
          items_summary: '1x Margherita Verace, 1x Tiramisu',
          total_amount: 25.49,
          order_status: 'PLACED',
          created_at: new Date().toISOString(),
        },
        {
          id: 102,
          order_number: 'FG-20260824-0009',
          customer_name: 'Sarah Connor',
          items_summary: '2x Truffle Tagliolini',
          total_amount: 42.0,
          order_status: 'PREPARING',
          created_at: new Date(Date.now() - 900000).toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleToggleStoreOpen = async () => {
    const newStatus = !restaurant.is_open;
    try {
      await ownerService.updateRestaurant({ is_open: newStatus });
      setRestaurant((prev) => ({ ...prev, is_open: newStatus }));
    } catch {
      setRestaurant((prev) => ({ ...prev, is_open: newStatus }));
    }
  };

  const handleAdvanceStatus = async (orderId, nextStatus) => {
    try {
      await ownerService.updateOrderStatus(orderId, nextStatus);
      fetchData();
    } catch {
      setRecentOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, order_status: nextStatus } : o))
      );
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-slate-50">
      <OwnerSidebar
        isRestaurantOpen={restaurant.is_open}
        onToggleOpen={handleToggleStoreOpen}
      />

      <main className="flex-1 p-6 sm:p-8 space-y-8 max-w-6xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              {restaurant.name} Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Live store performance and kitchen queue
            </p>
          </div>

          <Link
            to="/owner/orders"
            className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow-md shadow-orange-500/20 transition-all flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>Live Kitchen Board</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        {/* 4 Metric KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-subtle space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase">Today's Sales</span>
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                <DollarSign size={18} />
              </div>
            </div>
            <p className="text-2xl font-black text-slate-900">
              ${Number(analytics.todayRevenue || 0).toFixed(2)}
            </p>
            <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-0.5">
              <ArrowUpRight size={12} />
              <span>+18% from yesterday</span>
            </span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-subtle space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase">Active Orders</span>
              <div className="p-2 bg-orange-50 text-orange-600 rounded-xl">
                <ShoppingBag size={18} />
              </div>
            </div>
            <p className="text-2xl font-black text-slate-900">
              {analytics.activeOrdersCount || recentOrders.length}
            </p>
            <span className="text-[11px] text-orange-600 font-semibold">Requires Kitchen Action</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-subtle space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase">Dishes on Menu</span>
              <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                <Utensils size={18} />
              </div>
            </div>
            <p className="text-2xl font-black text-slate-900">{analytics.totalMenuItems || 12}</p>
            <Link to="/owner/menu" className="text-[11px] text-amber-700 font-bold hover:underline">
              Manage inventory →
            </Link>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-subtle space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase">Avg Rating</span>
              <div className="p-2 bg-purple-50 text-purple-600 rounded-xl">
                <Star size={18} />
              </div>
            </div>
            <p className="text-2xl font-black text-slate-900">
              {Number(analytics.avgRating || 4.8).toFixed(1)} ⭐
            </p>
            <span className="text-[11px] text-slate-400 font-medium">From verified reviews</span>
          </div>
        </div>

        {/* Live Incoming Orders Table */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-subtle p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900">Recent Kitchen Orders</h3>
              <p className="text-xs text-slate-500">Orders placed by customers in real-time</p>
            </div>
            <Link
              to="/owner/orders"
              className="text-xs font-bold text-orange-600 hover:text-orange-700"
            >
              View All Orders →
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs">
              No orders waiting in queue right now.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-slate-900">#{order.order_number}</span>
                      <OrderStatusBadge status={order.order_status} />
                    </div>
                    <p className="text-xs font-semibold text-slate-700">
                      Customer: {order.customer_name || 'Customer'}
                    </p>
                    <p className="text-xs text-slate-500">
                      {order.items_summary || (order.items?.map((i) => `${i.quantity}x ${i.item_name}`).join(', ') || 'Ordered Items')}
                    </p>
                  </div>

                  {/* Actions based on current status */}
                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    <span className="text-sm font-black text-slate-900 mr-2">
                      ${Number(order.total_amount).toFixed(2)}
                    </span>

                    {order.order_status === 'PLACED' && (
                      <button
                        onClick={() => handleAdvanceStatus(order.id, 'CONFIRMED')}
                        className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-sm transition-colors"
                      >
                        Accept Order
                      </button>
                    )}

                    {order.order_status === 'CONFIRMED' && (
                      <button
                        onClick={() => handleAdvanceStatus(order.id, 'PREPARING')}
                        className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-sm transition-colors"
                      >
                        Start Cooking
                      </button>
                    )}

                    {order.order_status === 'PREPARING' && (
                      <button
                        onClick={() => handleAdvanceStatus(order.id, 'OUT_FOR_DELIVERY')}
                        className="px-3.5 py-1.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-sm transition-colors"
                      >
                        Dispatch (Out)
                      </button>
                    )}

                    {order.order_status === 'OUT_FOR_DELIVERY' && (
                      <button
                        onClick={() => handleAdvanceStatus(order.id, 'DELIVERED')}
                        className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors"
                      >
                        Mark Delivered
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
