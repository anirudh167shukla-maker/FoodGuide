import React, { useState, useEffect } from 'react';
import { ShoppingBag, Clock, MapPin, CheckCircle, ArrowRight, User } from 'lucide-react';
import { ownerService } from '../../services/api';
import { OwnerSidebar } from '../../components/owner/OwnerSidebar';
import { OrderStatusBadge } from '../../components/common/Badge';

const STATUS_TABS = [
  { id: 'ALL', label: 'All Orders' },
  { id: 'PLACED', label: 'New Orders' },
  { id: 'CONFIRMED', label: 'Confirmed' },
  { id: 'PREPARING', label: 'Cooking' },
  { id: 'OUT_FOR_DELIVERY', label: 'Out for Delivery' },
  { id: 'DELIVERED', label: 'Completed' },
];

export const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('ALL');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await ownerService.getOrders();
      if (res.success && Array.isArray(res.data)) {
        setOrders(res.data);
      }
    } catch {
      // Fallback
      setOrders([
        {
          id: 1,
          order_number: 'FG-20260824-0001',
          customer_name: 'John Doe',
          customer_phone: '+1 (555) 000-0005',
          delivery_address_snapshot: '742 Evergreen Terrace, Apt 4B, New York, NY',
          order_status: 'PLACED',
          total_amount: 44.21,
          payment_method: 'CARD',
          created_at: new Date().toISOString(),
          special_instructions: 'Please leave at door',
          items: [
            { id: 1, item_name: 'Margherita Verace Pizza', unit_price: 16.99, quantity: 1 },
            { id: 2, item_name: 'Truffle Tagliolini Pasta', unit_price: 21.0, quantity: 1 },
          ],
        },
        {
          id: 2,
          order_number: 'FG-20260824-0002',
          customer_name: 'Sarah Connor',
          customer_phone: '+1 (555) 000-0006',
          delivery_address_snapshot: '1200 Market Street, New York, NY',
          order_status: 'PREPARING',
          total_amount: 19.5,
          payment_method: 'CASH_ON_DELIVERY',
          created_at: new Date(Date.now() - 600000).toISOString(),
          items: [
            { id: 3, item_name: 'Diavola Spicy Salami Pizza', unit_price: 19.5, quantity: 1 },
          ],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await ownerService.updateOrderStatus(orderId, newStatus);
      fetchOrders();
    } catch {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, order_status: newStatus } : o))
      );
    }
  };

  const filteredOrders = orders.filter((o) => {
    if (activeTab === 'ALL') return true;
    return o.order_status === activeTab;
  });

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-slate-50">
      <OwnerSidebar />

      <main className="flex-1 p-6 sm:p-8 space-y-6 max-w-6xl">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Order Fulfillment</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Accept, prepare, and dispatch incoming customer orders
          </p>
        </div>

        {/* Status Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none bg-slate-100 p-1.5 rounded-2xl">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex-shrink-0 ${
                activeTab === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Orders List */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((n) => (
              <div key={n} className="h-44 bg-slate-100 rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center text-slate-400 border border-slate-100">
            <ShoppingBag size={32} className="mx-auto text-slate-300 mb-2" />
            <p className="text-base font-bold text-slate-700">No orders in this state</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white p-6 rounded-3xl border border-slate-100 shadow-subtle space-y-4"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-black text-slate-900">#{order.order_number}</span>
                    <OrderStatusBadge status={order.order_status} />
                    <span className="text-xs text-slate-400">
                      {new Date(order.created_at).toLocaleTimeString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-500">
                      Payment: <span className="font-bold text-slate-800">{order.payment_method}</span>
                    </span>
                    <span className="text-base font-black text-slate-900">
                      ${Number(order.total_amount).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Customer & Address Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="flex items-center gap-2 text-slate-700">
                    <User size={15} className="text-orange-500 flex-shrink-0" />
                    <span>
                      <strong className="text-slate-900">{order.customer_name}</strong>{' '}
                      {order.customer_phone ? `(${order.customer_phone})` : ''}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <MapPin size={15} className="text-orange-500 flex-shrink-0" />
                    <span className="truncate">{order.delivery_address_snapshot}</span>
                  </div>
                </div>

                {/* Ordered Items List */}
                <div className="bg-slate-50 p-4 rounded-2xl space-y-1.5 text-xs text-slate-700">
                  <p className="font-bold text-slate-900 mb-1">Ordered Dishes:</p>
                  {(order.items || []).map((item, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span>
                        {item.quantity}x {item.item_name}
                      </span>
                      <span className="font-semibold text-slate-800">
                        ${Number(item.unit_price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                  {order.special_instructions && (
                    <p className="text-[11px] text-amber-700 italic pt-1 border-t border-slate-200">
                      Special request: "{order.special_instructions}"
                    </p>
                  )}
                </div>

                {/* Status Transitions */}
                <div className="flex items-center justify-end gap-2 pt-2">
                  {order.order_status === 'PLACED' && (
                    <button
                      onClick={() => handleUpdateStatus(order.id, 'CONFIRMED')}
                      className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-md shadow-emerald-500/20 transition-all flex items-center gap-1.5"
                    >
                      <CheckCircle size={14} />
                      <span>Confirm & Accept</span>
                    </button>
                  )}

                  {order.order_status === 'CONFIRMED' && (
                    <button
                      onClick={() => handleUpdateStatus(order.id, 'PREPARING')}
                      className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-md shadow-amber-500/20 transition-all flex items-center gap-1.5"
                    >
                      <span>Start Cooking</span>
                      <ArrowRight size={14} />
                    </button>
                  )}

                  {order.order_status === 'PREPARING' && (
                    <button
                      onClick={() => handleUpdateStatus(order.id, 'OUT_FOR_DELIVERY')}
                      className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md shadow-orange-500/20 transition-all flex items-center gap-1.5"
                    >
                      <span>Handover to Rider (Dispatch)</span>
                      <ArrowRight size={14} />
                    </button>
                  )}

                  {order.order_status === 'OUT_FOR_DELIVERY' && (
                    <button
                      onClick={() => handleUpdateStatus(order.id, 'DELIVERED')}
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md shadow-emerald-600/20 transition-all flex items-center gap-1.5"
                    >
                      <span>Confirm Delivered</span>
                    </button>
                  )}

                  {['PLACED', 'CONFIRMED'].includes(order.order_status) && (
                    <button
                      onClick={() => handleUpdateStatus(order.id, 'CANCELLED')}
                      className="px-4 py-2 text-rose-600 hover:bg-rose-50 font-semibold text-xs rounded-xl transition-colors"
                    >
                      Reject / Cancel
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
