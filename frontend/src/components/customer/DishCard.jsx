import React, { useState } from 'react';
import { Plus, Minus, Check, MessageSquare, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const DishCard = ({ item, restaurant }) => {
  const { cartItems, addToCart, updateQuantity } = useCart();
  const [showNotesInput, setShowNotesInput] = useState(false);
  const [instructions, setInstructions] = useState('');

  const cartItem = cartItems.find((i) => i.id === item.id);
  const quantityInCart = cartItem ? cartItem.quantity : 0;
  const isAvailable = item.is_available !== undefined ? Boolean(item.is_available) : true;

  const handleAdd = () => {
    if (!isAvailable) return;
    addToCart(item, restaurant, 1, instructions);
    setInstructions('');
    setShowNotesInput(false);
  };

  return (
    <div
      className={`bg-white rounded-3xl border border-slate-100/90 p-4 sm:p-5 shadow-subtle hover:shadow-md transition-all duration-200 flex flex-col justify-between ${
        !isAvailable ? 'opacity-60 bg-slate-50/70' : ''
      }`}
    >
      <div className="flex gap-4">
        {/* Left Column: Dish Info */}
        <div className="flex-1 min-w-0 space-y-1.5">
          {/* Veg/Non-Veg & Special Badges */}
          <div className="flex items-center gap-2">
            <span
              className={`w-4 h-4 rounded-md border-2 flex items-center justify-center ${
                item.is_veg
                  ? 'border-emerald-600 bg-emerald-50'
                  : 'border-rose-600 bg-rose-50'
              }`}
              title={item.is_veg ? 'Vegetarian' : 'Non-Vegetarian'}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  item.is_veg ? 'bg-emerald-600' : 'bg-rose-600'
                }`}
              />
            </span>

            {item.is_featured && (
              <span className="inline-flex items-center gap-1 text-[10px] uppercase font-extrabold text-amber-700 bg-amber-100/80 px-2 py-0.5 rounded-md">
                <Sparkles size={10} className="fill-amber-600" />
                <span>Bestseller</span>
              </span>
            )}
          </div>

          <h4 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
            {item.name}
          </h4>

          <p className="text-sm font-black text-slate-900">
            ${Number(item.price).toFixed(2)}
          </p>

          {item.description && (
            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed pt-0.5">
              {item.description}
            </p>
          )}
        </div>

        {/* Right Column: Dish Photo & Add Button */}
        <div className="relative flex-shrink-0 flex flex-col items-center">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-slate-100 border border-slate-100 shadow-inner group">
            {item.image_url ? (
              <img
                src={item.image_url}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-3xl text-slate-300">
                🍽️
              </div>
            )}
          </div>

          {/* Action Button: Add or Quantity incrementer */}
          <div className="-mt-4 z-10">
            {!isAvailable ? (
              <span className="px-3 py-1 bg-slate-200 text-slate-600 font-bold text-[11px] rounded-xl shadow-sm block">
                Sold Out
              </span>
            ) : quantityInCart > 0 ? (
              <div className="flex items-center gap-2 bg-orange-600 text-white rounded-xl px-2.5 py-1 shadow-lg shadow-orange-600/30 animate-in zoom-in-95 duration-150">
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, -1)}
                  className="p-1 hover:bg-orange-700 active:scale-90 rounded transition-all"
                  aria-label="Decrease quantity"
                >
                  <Minus size={13} />
                </button>
                <span className="text-xs font-black w-4 text-center">{quantityInCart}</span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, 1)}
                  className="p-1 hover:bg-orange-700 active:scale-90 rounded transition-all"
                  aria-label="Increase quantity"
                >
                  <Plus size={13} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleAdd}
                className="px-4 sm:px-5 py-1.5 bg-white hover:bg-orange-50 text-orange-600 font-black text-xs uppercase tracking-wider rounded-xl border border-orange-200 shadow-md shadow-orange-500/10 hover:border-orange-400 active:scale-95 transition-all flex items-center gap-1"
              >
                <span>Add</span>
                <Plus size={13} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Special Cooking Note Toggle */}
      {isAvailable && (
        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
          {!showNotesInput ? (
            <button
              type="button"
              onClick={() => setShowNotesInput(true)}
              className="text-[11px] text-slate-400 hover:text-orange-600 font-semibold flex items-center gap-1 transition-colors"
            >
              <MessageSquare size={12} />
              <span>Special cooking instructions?</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5 w-full animate-in fade-in duration-150">
              <input
                type="text"
                placeholder="e.g. less spicy, dressing on side..."
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white"
              />
              <button
                type="button"
                onClick={handleAdd}
                className="px-2.5 py-1.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 active:scale-95 transition-all flex items-center gap-1 text-xs font-bold"
              >
                <Check size={13} />
                <span>Save</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
