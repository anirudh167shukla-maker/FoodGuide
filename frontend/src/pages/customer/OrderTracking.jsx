import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Bike,
  Utensils,
  ShoppingBag,
  Store,
  MapPin,
  Star,
  ChevronLeft,
  XCircle,
  Sparkles,
} from 'lucide-react';
import { orderService } from '../../services/api';
import { OrderStatusBadge } from '../../components/common/Badge';
import { ReviewModal } from '../../components/customer/ReviewModal';

const STAGES = [
  { key: 'PLACED', label: 'Order Placed', desc: 'We received your order', icon: ShoppingBag },
  { key: 'CONFIRMED', label: 'Confirmed', desc: 'Restaurant confirmed the order', icon: CheckCircle2 },
  { key: 'PREPARING', label: 'Preparing Food', desc: 'Chef is cooking your fresh meal', icon: Utensils },
  { key: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', desc: 'Rider is on the way to you', icon: Bike },
  { key: 'DELIVERED', label: 'Delivered', desc: 'Enjoy your delicious meal!', icon: Star },
];

export const OrderTracking = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const fetchOrder = async () => {
    try {
      const res = await orderService.getOrderById(id);
      if (res.success && res.data) {
        setOrder(res.data);
      }
    } catch {
      // Mock fallback order for preview
      setOrder({
        id: id || 1,
        order_number: `FG-20260824-000${id || 1}`,
        restaurant_id: 1,
        restaurant_name: "Mario's Authentic Italian",
        restaurant_phone: "+1 (555) 111-0001",
        delivery_address_snapshot: "742 Evergreen Terrace, Apt 4B, New York, NY 10001",
        order_status: "PREPARING",
        payment_method: "CARD",
        payment_status: "PAID",
        subtotal: 37.99,
        delivery_fee: 2.99,
        tax: 3.23,
        total_amount: 44.21,
        created_at: new Date().toISOString(),
        items: [
          { id: 1, item_name: "Margherita Verace Pizza", unit_price: 16.99, quantity: 1, total_price: 16.99 },
          { id: 2, item_name: "Truffle Tagliolini Pasta", unit_price: 21.00, quantity: 1, total_price: 21.00 }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
    const interval = setInterval(fetchOrder, 8000); // Polling every 8 seconds
    return () => clearInterval(interval);
  }, [id]);

  const handleCancelOrder = async () => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    try {
      await orderService.cancelOrder(order.id, 'Customer requested cancellation');
      fetchOrder();
    } catch (err) {
      alert('Could not cancel order');
    }
  };

  const handleReviewSubmit = async (reviewData) => {
    try {
      await orderService.rateOrder(order.id, {
        restaurant_id: order.restaurant_id,
        rating: reviewData.rating,
        comment: reviewData.comment,
      });
      setReviewSubmitted(true);
      fetchOrder();
    } catch (err) {
      alert('Failed to submit review');
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-10 h-10 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin mx-auto" />
        <p className="text-xs font-semibold text-slate-500">Fetching live order status...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <p className="text-sm font-bold text-slate-800">Order not found.</p>
      </div>
    );
  }

  const isCancelled = order.order_status === 'CANCELLED';
  const isDelivered = order.order_status === 'DELIVERED';
  const currentStageIndex = STAGES.findIndex((s) => s.key === order.order_status);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            to="/orders"
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1 mb-1"
          >
            <ChevronLeft size={14} />
            <span>All My Orders</span>
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Order #{order.order_number}
            </h1>
            <OrderStatusBadge status={order.order_status} />
          </div>
        </div>

        {order.order_status === 'PLACED' && (
          <button
            onClick={handleCancelOrder}
            className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold rounded-xl border border-rose-200 transition-colors"
          >
            Cancel Order
          </button>
        )}

        {isDelivered && !reviewSubmitted && (
          <button
            onClick={() => setIsReviewModalOpen(true)}
            className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow-md shadow-orange-500/20 transition-all flex items-center gap-1.5"
          >
            <Sparkles size={14} />
            <span>Rate Restaurant</span>
          </button>
        )}
      </div>

      {/* Progress Timeline Stepper Card */}
      {!isCancelled ? (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-subtle space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Live Delivery Progress</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Estimated arrival: <span className="font-bold text-orange-600">~25-35 mins</span>
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Live Updates</span>
            </div>
          </div>

          {/* Stepper Steps */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 pt-4">
            {STAGES.map((stage, idx) => {
              const isCompleted = currentStageIndex >= idx;
              const isCurrent = currentStageIndex === idx;
              const Icon = stage.icon;

              return (
                <div
                  key={stage.key}
                  className={`relative p-4 rounded-2xl border-2 transition-all flex flex-col justify-between gap-3 ${
                    isCurrent
                      ? 'border-orange-500 bg-orange-50/60 shadow-sm'
                      : isCompleted
                      ? 'border-emerald-200 bg-emerald-50/40 text-emerald-950'
                      : 'border-slate-100 bg-slate-50 text-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${
                        isCurrent
                          ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30'
                          : isCompleted
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <span className="text-[11px] font-bold">Step {idx + 1}</span>
                  </div>

                  <div>
                    <h4 className={`text-xs font-bold ${isCompleted ? 'text-slate-900' : 'text-slate-500'}`}>
                      {stage.label}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                      {stage.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="bg-rose-50 border border-rose-200 p-6 rounded-3xl text-center text-rose-700 space-y-2">
          <XCircle size={32} className="mx-auto text-rose-500" />
          <h3 className="text-base font-bold">This order was cancelled</h3>
          <p className="text-xs max-w-md mx-auto">
            {order.cancellation_reason || 'The order was cancelled. Any charged amount will be refunded to your source payment method.'}
          </p>
        </div>
      )}

      {/* Details Split (Restaurant & Delivery Address + Receipt) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left Col: Store & Address */}
        <div className="md:col-span-6 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-subtle space-y-3">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="p-2.5 bg-orange-100 text-orange-600 rounded-2xl">
                <Store size={20} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">{order.restaurant_name}</h4>
                <p className="text-xs text-slate-500">{order.restaurant_phone || 'Customer Partner'}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-xs text-slate-700 pt-1">
              <MapPin size={16} className="text-orange-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">Delivering to:</p>
                <p className="text-slate-600 mt-0.5 leading-relaxed">{order.delivery_address_snapshot}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Receipt */}
        <div className="md:col-span-6 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-subtle space-y-4">
            <h3 className="text-sm font-bold text-slate-900 pb-2 border-b border-slate-100">
              Itemized Receipt
            </h3>

            <div className="space-y-2 text-xs">
              {(order.items || []).map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <span className="text-slate-700 font-medium">
                    {item.quantity}x {item.item_name}
                  </span>
                  <span className="font-bold text-slate-900">
                    ${Number(item.total_price || item.unit_price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-1.5 text-xs text-slate-600 pt-3 border-t border-slate-100">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${Number(order.subtotal).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>${Number(order.delivery_fee).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>${Number(order.tax).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-100">
                <span>Total Amount Paid</span>
                <span className="text-orange-600">${Number(order.total_amount).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        onSubmit={handleReviewSubmit}
        order={order}
      />
    </div>
  );
};
