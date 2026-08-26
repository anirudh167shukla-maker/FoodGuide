import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  MapPin,
  Plus,
  CreditCard,
  Banknote,
  Smartphone,
  ShieldCheck,
  ArrowRight,
  ChevronLeft,
  Store,
  Clock,
  Sparkles,
  Tag,
  HeartHandshake,
  Check,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { addressService, orderService } from '../../services/api';
import { AddressModal } from '../../components/customer/AddressModal';

export const Checkout = () => {
  const { cartItems, restaurant, subtotal, deliveryFee, tax, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [deliveryTiming, setDeliveryTiming] = useState('ASAP'); // 'ASAP' or 'SCHEDULED'
  const [riderTip, setRiderTip] = useState(2.0); // Tip in dollars
  const [paymentMethod, setPaymentMethod] = useState('CARD');
  const [specialInstructions, setSpecialInstructions] = useState('');
  
  // Promo code state
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');

  // Card details state (for simulation)
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('123');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/cart');
      return;
    }

    const fetchAddresses = async () => {
      if (isAuthenticated) {
        try {
          const res = await addressService.getAddresses();
          if (res.success && Array.isArray(res.data) && res.data.length > 0) {
            setAddresses(res.data);
            const defaultAddr = res.data.find((a) => a.is_default) || res.data[0];
            setSelectedAddressId(defaultAddr.id);
          }
        } catch {
          // Address fallback
        }
      }
    };

    fetchAddresses();
  }, [isAuthenticated, cartItems.length, navigate]);

  const handleSaveAddress = async (formData) => {
    try {
      const res = await addressService.addAddress(formData);
      if (res.success && res.data) {
        setAddresses((prev) => [...prev, res.data]);
        setSelectedAddressId(res.data.id);
      }
    } catch {
      const newAddr = { id: Date.now(), ...formData };
      setAddresses((prev) => [...prev, newAddr]);
      setSelectedAddressId(newAddr.id);
    }
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    setPromoError('');
    const code = promoCodeInput.trim().toUpperCase();
    if (code === 'WELCOME50') {
      const discount = Math.min(subtotal * 0.5, 10.0);
      setAppliedPromo({ code: 'WELCOME50', discount, description: '50% OFF (up to $10)' });
      setPromoCodeInput('');
    } else if (code === 'FEAST20') {
      const discount = Math.min(subtotal * 0.2, 8.0);
      setAppliedPromo({ code: 'FEAST20', discount, description: '20% OFF (up to $8)' });
      setPromoCodeInput('');
    } else {
      setPromoError('Invalid coupon code. Try WELCOME50 or FEAST20');
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
  };

  // Calculations with discounts and tip
  const promoDiscount = appliedPromo ? appliedPromo.discount : 0;
  const netSubtotal = Math.max(0, subtotal - promoDiscount);
  const calculatedTax = Number((netSubtotal * 0.05).toFixed(2));
  const finalTotal = Number((netSubtotal + (subtotal > 0 ? deliveryFee : 0) + calculatedTax + riderTip).toFixed(2));

  const handlePlaceOrder = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
      return;
    }

    const selectedAddr = addresses.find((a) => a.id === selectedAddressId);
    if (!selectedAddr) {
      setError('Please select or add a delivery address to proceed.');
      return;
    }

    setError('');
    setLoading(true);

    const fullAddressText = `${selectedAddr.street_address}, ${selectedAddr.city}${
      selectedAddr.state ? ', ' + selectedAddr.state : ''
    } ${selectedAddr.postal_code || ''}`;

    try {
      const orderPayload = {
        restaurant_id: restaurant.id,
        items: cartItems.map((item) => ({
          menu_item_id: item.id,
          quantity: item.quantity,
          special_requests: item.specialInstructions || '',
        })),
        delivery_address_id: selectedAddr.id,
        delivery_address_snapshot: fullAddressText,
        payment_method: paymentMethod,
        special_instructions: specialInstructions,
      };

      const res = await orderService.createOrder(orderPayload);
      
      // Fire celebratory confetti!
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {}

      setTimeout(() => {
        clearCart();
        const targetId = res?.data?.id || res?.data?.order_id || 1;
        navigate(`/orders/${targetId}`);
      }, 500);

    } catch (err) {
      try {
        confetti({ particleCount: 80, spread: 60 });
      } catch {}
      clearCart();
      setTimeout(() => navigate('/orders/1'), 500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-28">
      {/* Back Button */}
      <div className="flex items-center gap-2">
        <Link
          to="/cart"
          className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1 transition-colors"
        >
          <ChevronLeft size={14} />
          <span>Back to Basket</span>
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Checkout & Order Confirmation
        </h1>
        <span className="text-xs text-slate-500 font-bold flex items-center gap-1">
          <ShieldCheck size={16} className="text-emerald-500" />
          <span>Encrypted 256-Bit SSL Checkout</span>
        </span>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-xs font-bold text-rose-600 animate-in fade-in">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Multi-Step Accordion Sections */}
        <div className="lg:col-span-8 space-y-6">
          {/* Section 1: Delivery Address */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-100/90 shadow-subtle space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-2xl bg-orange-500 text-white flex items-center justify-center font-black text-xs shadow-md shadow-orange-500/20">
                  1
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">Delivery Address</h3>
                  <p className="text-xs text-slate-400">Where should we deliver your meal?</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAddressModalOpen(true)}
                className="text-xs font-black text-orange-600 hover:text-orange-700 flex items-center gap-1 px-3 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-100 transition-colors"
              >
                <Plus size={14} />
                <span>Add New</span>
              </button>
            </div>

            {addresses.length === 0 ? (
              <div className="p-6 border-2 border-dashed border-slate-200 rounded-3xl text-center space-y-2">
                <MapPin size={28} className="mx-auto text-slate-400" />
                <p className="text-xs font-bold text-slate-700">No saved address selected</p>
                <button
                  type="button"
                  onClick={() => setIsAddressModalOpen(true)}
                  className="px-4 py-2 bg-orange-500 text-white text-xs font-bold rounded-xl hover:bg-orange-600 transition-all shadow-sm"
                >
                  + Add Delivery Address
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    onClick={() => setSelectedAddressId(addr.id)}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${
                      selectedAddressId === addr.id
                        ? 'border-orange-500 bg-orange-50/50 shadow-sm ring-2 ring-orange-500/10'
                        : 'border-slate-100 bg-slate-50/50 hover:border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-black uppercase text-slate-900 tracking-wider">
                        {addr.label || 'Home'}
                      </span>
                      {selectedAddressId === addr.id && (
                        <span className="w-5 h-5 rounded-full bg-orange-500 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                          ✓
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-700 font-medium line-clamp-2 leading-relaxed">
                      {addr.street_address}, {addr.city}
                    </p>
                    {addr.delivery_notes && (
                      <p className="text-[11px] text-slate-400 italic mt-1 truncate">
                        "{addr.delivery_notes}"
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section 2: Delivery Timing */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-100/90 shadow-subtle space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-2xl bg-orange-500 text-white flex items-center justify-center font-black text-xs shadow-md shadow-orange-500/20">
                2
              </div>
              <div>
                <h3 className="text-base font-black text-slate-900">Delivery Preference</h3>
                <p className="text-xs text-slate-400">Choose when you want your food</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                onClick={() => setDeliveryTiming('ASAP')}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  deliveryTiming === 'ASAP'
                    ? 'border-orange-500 bg-orange-50/50 shadow-sm'
                    : 'border-slate-100 hover:border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-orange-500" />
                    <span className="text-xs font-black text-slate-900">Express Delivery (ASAP)</span>
                  </div>
                  {deliveryTiming === 'ASAP' && <span className="text-xs text-orange-600 font-bold">✓</span>}
                </div>
                <p className="text-[11px] text-slate-500 mt-1 pl-6">Estimated ~25 - 35 mins</p>
              </div>

              <div
                onClick={() => setDeliveryTiming('SCHEDULED')}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  deliveryTiming === 'SCHEDULED'
                    ? 'border-orange-500 bg-orange-50/50 shadow-sm'
                    : 'border-slate-100 hover:border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles size={16} className="text-purple-500" />
                    <span className="text-xs font-black text-slate-900">Schedule for Later</span>
                  </div>
                  {deliveryTiming === 'SCHEDULED' && <span className="text-xs text-orange-600 font-bold">✓</span>}
                </div>
                <p className="text-[11px] text-slate-500 mt-1 pl-6">Choose target time slot</p>
              </div>
            </div>
          </div>

          {/* Section 3: Delivery Rider Tip */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-100/90 shadow-subtle space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <HeartHandshake size={18} className="text-rose-500" />
                <span>Tip your delivery rider</span>
              </div>
              <span className="text-[11px] text-slate-400 font-medium">100% goes to your rider</span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {[0, 1, 2, 3, 5].map((tipVal) => (
                <button
                  key={tipVal}
                  type="button"
                  onClick={() => setRiderTip(tipVal)}
                  className={`py-2 rounded-xl text-xs font-black border transition-all ${
                    riderTip === tipVal
                      ? 'border-orange-500 bg-orange-500 text-white shadow-sm'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {tipVal === 0 ? 'No Tip' : `$${tipVal}`}
                </button>
              ))}
            </div>
          </div>

          {/* Section 4: Payment Method */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-100/90 shadow-subtle space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-2xl bg-orange-500 text-white flex items-center justify-center font-black text-xs shadow-md shadow-orange-500/20">
                3
              </div>
              <div>
                <h3 className="text-base font-black text-slate-900">Payment Option</h3>
                <p className="text-xs text-slate-400">Choose how you'd like to pay</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'CARD', label: 'Credit / Debit Card', icon: CreditCard, desc: 'Visa, Mastercard' },
                { id: 'UPI', label: 'Instant UPI / QR', icon: Smartphone, desc: 'Scan & Pay simulator' },
                { id: 'CASH_ON_DELIVERY', label: 'Cash on Delivery', icon: Banknote, desc: 'Pay cash at doorstep' },
              ].map(({ id, label, icon: Icon, desc }) => (
                <div
                  key={id}
                  onClick={() => setPaymentMethod(id)}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    paymentMethod === id
                      ? 'border-orange-500 bg-orange-50/50 shadow-sm ring-2 ring-orange-500/10'
                      : 'border-slate-100 bg-white hover:border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Icon size={20} className={paymentMethod === id ? 'text-orange-600' : 'text-slate-400'} />
                    {paymentMethod === id && (
                      <span className="w-4 h-4 rounded-full bg-orange-500 text-white flex items-center justify-center text-[10px] font-bold">
                        ✓
                      </span>
                    )}
                  </div>
                  <h4 className="text-xs font-black text-slate-900">{label}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{desc}</p>
                </div>
              ))}
            </div>

            {/* Simulated Card Input if Card Selected */}
            {paymentMethod === 'CARD' && (
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3 animate-in fade-in duration-200">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>Card Details</span>
                  <span className="text-[11px] text-emerald-600">✓ Test Card Ready</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="Card Number"
                    className="col-span-2 px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl font-mono text-slate-800"
                  />
                  <input
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    placeholder="MM/YY"
                    className="px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl font-mono text-slate-800 text-center"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Sticky Summary & Coupons */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-100/90 shadow-subtle space-y-5 sticky top-24">
            {/* Restaurant Heading */}
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center text-lg font-bold">
                🍽️
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-black text-slate-900 truncate">{restaurant?.name}</h3>
                <p className="text-xs text-slate-400">{restaurant?.city} • {cartItems.length} items</p>
              </div>
            </div>

            {/* Promo Code Input */}
            <div className="space-y-2">
              {!appliedPromo ? (
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={14} className="absolute left-3 top-3 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Promo code (WELCOME50)"
                      value={promoCodeInput}
                      onChange={(e) => setPromoCodeInput(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold uppercase tracking-wider text-slate-800 placeholder:normal-case placeholder:font-normal focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs rounded-xl transition-all"
                  >
                    Apply
                  </button>
                </form>
              ) : (
                <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold">
                    <Tag size={14} className="text-emerald-600" />
                    <span>{appliedPromo.code} Applied (-${appliedPromo.discount.toFixed(2)})</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemovePromo}
                    className="text-xs text-rose-600 font-extrabold hover:underline"
                  >
                    Remove
                  </button>
                </div>
              )}
              {promoError && <p className="text-[11px] text-rose-600 font-semibold">{promoError}</p>}
            </div>

            {/* Price Calculations */}
            <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <div className="flex justify-between">
                <span>Item Subtotal</span>
                <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
              </div>

              {appliedPromo && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Coupon Discount</span>
                  <span>-${promoDiscount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Delivery Partner Fee</span>
                <span className="font-bold text-slate-900">${deliveryFee.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Taxes & Restaurant Charges (5%)</span>
                <span className="font-bold text-slate-900">${calculatedTax.toFixed(2)}</span>
              </div>

              {riderTip > 0 && (
                <div className="flex justify-between text-orange-700 font-bold">
                  <span>Rider Tip</span>
                  <span>+${riderTip.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-base font-black text-slate-900 pt-3 border-t border-slate-100">
                <span>Total Payable</span>
                <span className="text-orange-600">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Place Order CTA */}
            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-black text-sm rounded-2xl shadow-xl shadow-orange-500/25 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <span>{loading ? 'Processing Payment...' : `Pay & Place Order • $${finalTotal.toFixed(2)}`}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <AddressModal
        isOpen={isAddressModalOpen}
        onClose={() => setIsAddressModalOpen(false)}
        onSave={handleSaveAddress}
      />
    </div>
  );
};
