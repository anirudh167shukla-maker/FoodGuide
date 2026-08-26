import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const CartDrawer = () => {
  const {
    isDrawerOpen,
    setIsDrawerOpen,
    cartItems,
    restaurant,
    updateQuantity,
    removeFromCart,
    subtotal,
    deliveryFee,
    tax,
    totalAmount,
    clearCart,
  } = useCart();
  const navigate = useNavigate();

  if (!isDrawerOpen) return null;

  const handleCheckout = () => {
    setIsDrawerOpen(false);
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity"
        onClick={() => setIsDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-orange-100 text-orange-600 rounded-xl">
                <ShoppingBag size={20} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-800">Your Cart</h2>
                {restaurant && (
                  <p className="text-xs font-medium text-slate-500 truncate max-w-[200px]">
                    from {restaurant.name}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {cartItems.length > 0 && (
                <button
                  onClick={clearCart}
                  className="text-xs font-medium text-rose-500 hover:text-rose-700 px-2 py-1"
                >
                  Clear
                </button>
              )}
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 py-12">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-300">
                  <ShoppingBag size={36} />
                </div>
                <h3 className="text-base font-semibold text-slate-700">Your cart is empty</h3>
                <p className="text-sm text-slate-500 mt-1 max-w-[220px]">
                  Explore top restaurants and add your favorite dishes!
                </p>
                <button
                  onClick={() => {
                    setIsDrawerOpen(false);
                    navigate('/restaurants');
                  }}
                  className="mt-6 px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
                >
                  Browse Food
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-2xl"
                >
                  {item.image_url ? (
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-lg flex-shrink-0">
                      🍽️
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          item.is_veg ? 'bg-emerald-500' : 'bg-rose-500'
                        }`}
                        title={item.is_veg ? 'Vegetarian' : 'Non-Veg'}
                      />
                      <h4 className="text-sm font-bold text-slate-800 truncate">{item.name}</h4>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">${Number(item.price).toFixed(2)} each</p>
                    {item.specialInstructions && (
                      <p className="text-[11px] text-amber-600 italic truncate mt-0.5">
                        "{item.specialInstructions}"
                      </p>
                    )}
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-2 py-1">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="p-1 text-slate-500 hover:text-orange-600 hover:bg-slate-100 rounded"
                    >
                      {item.quantity === 1 ? <Trash2 size={13} className="text-rose-500" /> : <Minus size={13} />}
                    </button>
                    <span className="text-xs font-bold text-slate-800 w-4 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-1 text-slate-500 hover:text-orange-600 hover:bg-slate-100 rounded"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Bill & Checkout */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-slate-100 bg-slate-50 space-y-3">
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="font-semibold">${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (5%)</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-200">
                  <span>Total Amount</span>
                  <span className="text-orange-600">${totalAmount.toFixed(2)}</span>
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  onClick={() => {
                    setIsDrawerOpen(false);
                    navigate('/cart');
                  }}
                  className="flex-1 py-3 px-4 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-semibold rounded-xl text-sm transition-colors text-center"
                >
                  View Cart
                </button>
                <button
                  onClick={handleCheckout}
                  className="flex-2 py-3 px-5 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-orange-500/20 flex items-center justify-center gap-2"
                >
                  <span>Checkout</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
