import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Store,
  ChevronLeft,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const Cart = () => {
  const {
    cartItems,
    restaurant,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    deliveryFee,
    tax,
    totalAmount,
  } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-24 h-24 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl">
          🛒
        </div>
        <h2 className="text-2xl font-black text-slate-900">Your Basket is Empty</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-sm mx-auto">
          Explore delicious cuisines from nearby restaurants and add dishes to start your order.
        </p>
        <Link
          to="/restaurants"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md shadow-orange-500/20 transition-all"
        >
          <span>Find Restaurants</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Link
              to={`/restaurant/${restaurant?.id}`}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1"
            >
              <ChevronLeft size={14} />
              <span>Back to Restaurant</span>
            </Link>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">Review Your Order</h1>
        </div>

        <button
          onClick={clearCart}
          className="text-xs font-bold text-rose-500 hover:text-rose-700 px-3 py-1.5 rounded-xl border border-rose-200 hover:bg-rose-50 transition-colors"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Items */}
        <div className="lg:col-span-8 space-y-4">
          {/* Restaurant Details Strip */}
          <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-100 shadow-subtle flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-orange-100 text-orange-600 rounded-2xl">
                <Store size={20} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">{restaurant?.name}</h3>
                <p className="text-xs text-slate-500">{restaurant?.city} • {restaurant?.cuisine_type}</p>
              </div>
            </div>

            <Link
              to={`/restaurant/${restaurant?.id}`}
              className="text-xs font-bold text-orange-600 hover:underline"
            >
              + Add more items
            </Link>
          </div>

          {/* Cart Items List */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-subtle divide-y divide-slate-100 overflow-hidden">
            {cartItems.map((item) => (
              <div key={item.id} className="p-4 sm:p-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={item.image_url || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=200'}
                    alt={item.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          item.is_veg ? 'bg-emerald-500' : 'bg-rose-500'
                        }`}
                      />
                      <h4 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                        {item.name}
                      </h4>
                    </div>
                    <p className="text-xs font-bold text-slate-700 mt-0.5">
                      ${Number(item.price).toFixed(2)}
                    </p>
                    {item.specialInstructions && (
                      <p className="text-[11px] text-amber-600 italic mt-1 truncate">
                        Note: "{item.specialInstructions}"
                      </p>
                    )}
                  </div>
                </div>

                {/* Quantity & Remove */}
                <div className="flex items-center gap-4 flex-shrink-0">
                  <div className="flex items-center gap-2 bg-slate-100 rounded-2xl px-3 py-1.5">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="p-1 hover:text-orange-600 rounded"
                    >
                      {item.quantity === 1 ? <Trash2 size={13} className="text-rose-500" /> : <Minus size={13} />}
                    </button>
                    <span className="text-xs font-bold w-5 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-1 hover:text-orange-600 rounded"
                    >
                      <Plus size={13} />
                    </button>
                  </div>

                  <span className="text-sm font-black text-slate-900 w-16 text-right">
                    ${(Number(item.price) * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Bill Summary */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-subtle space-y-4">
            <h3 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
              Bill Details
            </h3>

            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Item Subtotal</span>
                <span className="font-semibold text-slate-800">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Partner Fee</span>
                <span className="font-semibold text-slate-800">${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes & Restaurant Charges (5%)</span>
                <span className="font-semibold text-slate-800">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-black text-slate-900 pt-3 border-t border-slate-100">
                <span>To Pay</span>
                <span className="text-orange-600">${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm rounded-2xl transition-all shadow-md shadow-orange-500/25 flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
