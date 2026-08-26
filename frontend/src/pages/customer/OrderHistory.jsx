import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Clock, Store, ArrowRight, Star, ChevronRight } from 'lucide-react';
import { orderService } from '../../services/api';
import { OrderStatusBadge } from '../../components/common/Badge';

export const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('ALL'); // 'ALL', 'ACTIVE', 'COMPLETED'

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const res = await orderService.getOrders();
        if (res.success && Array.isArray(res.data)) {
          setOrders(res.data);
        }
      } catch {
        // Fallback demo orders
        setOrders([
          {
            id: 1,
            order_number: 'FG-20260824-0001',
            restaurant_name: "Mario's Authentic Italian",
            order_status: 'DELIVERED',
            total_amount: 44.21,
            created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
            items_count: 2,
            has_reviewed: true,
          },
          {
            id: 3,
            order_number: 'FG-20260824-0003',
            restaurant_name: 'BurgerCraft & Artisanal Shakes',
            order_status: 'PREPARING',
            total_amount: 25.36,
            created_at: new Date().toISOString(),
            items_count: 2,
            has_reviewed: false,
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const filteredOrders = orders.filter((order) => {
    if (activeTab === 'ACTIVE') {
      return ['PLACED', 'CONFIRMED', 'PREPARING', 'OUT_FOR_DELIVERY'].includes(order.order_status);
    }
    if (activeTab === 'COMPLETED') {
      return ['DELIVERED', 'CANCELLED'].includes(order.order_status);
    }
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Your Orders</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Track active deliveries and review your past food orders
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl text-xs font-bold self-start sm:self-auto">
          {['ALL', 'ACTIVE', 'COMPLETED'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-1.5 rounded-xl transition-all ${
                activeTab === tab
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab === 'ALL' ? 'All Orders' : tab === 'ACTIVE' ? 'Active Orders' : 'Past Orders'}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-28 bg-slate-100 rounded-3xl animate-pulse" />
          ))}
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center text-slate-400 border border-slate-100 space-y-3">
          <div className="text-4xl">📦</div>
          <h3 className="text-base font-bold text-slate-700">No orders found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            You haven't placed any orders yet. Discover top restaurants and order your next meal!
          </p>
          <Link
            to="/restaurants"
            className="mt-2 inline-flex items-center gap-1.5 px-5 py-2.5 bg-orange-500 text-white text-xs font-bold rounded-xl"
          >
            <span>Browse Restaurants</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-subtle hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-500">#{order.order_number}</span>
                  <OrderStatusBadge status={order.order_status} />
                </div>

                <div className="flex items-center gap-2">
                  <Store size={18} className="text-orange-500 flex-shrink-0" />
                  <h3 className="text-base font-bold text-slate-900">
                    {order.restaurant_name || 'Restaurant Partner'}
                  </h3>
                </div>

                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <div className="flex items-center gap-1">
                    <Clock size={13} />
                    <span>{new Date(order.created_at).toLocaleString()}</span>
                  </div>
                  <span>•</span>
                  <span>{order.items_count || (order.items ? order.items.length : 1)} Items</span>
                </div>
              </div>

              {/* Price & Action Button */}
              <div className="flex items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-0 border-slate-100">
                <div className="text-left sm:text-right">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Total Paid</p>
                  <p className="text-lg font-black text-slate-900">
                    ${Number(order.total_amount).toFixed(2)}
                  </p>
                </div>

                <Link
                  to={`/orders/${order.id}`}
                  className="px-4 py-2.5 bg-orange-50 hover:bg-orange-100 text-orange-600 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors"
                >
                  <span>Track / View</span>
                  <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
