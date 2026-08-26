import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { Home, Briefcase, MapPin, Check } from 'lucide-react';

export const AddressModal = ({ isOpen, onClose, onSave, initialData = null }) => {
  const [formData, setFormData] = useState({
    label: 'Home',
    street_address: '',
    city: 'New York',
    state: 'NY',
    postal_code: '',
    delivery_notes: '',
    is_default: false,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        label: initialData.label || 'Home',
        street_address: initialData.street_address || '',
        city: initialData.city || 'New York',
        state: initialData.state || 'NY',
        postal_code: initialData.postal_code || '',
        delivery_notes: initialData.delivery_notes || '',
        is_default: Boolean(initialData.is_default),
      });
    } else {
      setFormData({
        label: 'Home',
        street_address: '',
        city: 'New York',
        state: 'NY',
        postal_code: '',
        delivery_notes: '',
        is_default: false,
      });
    }
  }, [initialData, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.street_address || !formData.city) return;
    setLoading(true);
    try {
      await onSave(formData);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Edit Address' : 'Add New Address'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Label Selector */}
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
            Address Type
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'Home', icon: Home },
              { id: 'Work', icon: Briefcase },
              { id: 'Other', icon: MapPin },
            ].map(({ id, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setFormData({ ...formData, label: id })}
                className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                  formData.label === id
                    ? 'border-orange-500 bg-orange-50 text-orange-600 shadow-sm'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon size={14} />
                <span>{id}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Street Address */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Street Address / Apartment / Suite *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. 742 Evergreen Terrace, Apt 4B"
            value={formData.street_address}
            onChange={(e) => setFormData({ ...formData, street_address: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-all"
          />
        </div>

        {/* City & State & Postal */}
        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-1">
            <label className="block text-xs font-bold text-slate-700 mb-1">City *</label>
            <input
              type="text"
              required
              placeholder="City"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">State</label>
            <input
              type="text"
              placeholder="State"
              value={formData.state}
              onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Zip Code</label>
            <input
              type="text"
              placeholder="10001"
              value={formData.postal_code}
              onChange={(e) => setFormData({ ...formData, postal_code: e.target.value })}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white"
            />
          </div>
        </div>

        {/* Delivery Notes */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Delivery Notes (Optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Ring bell, leave at reception"
            value={formData.delivery_notes}
            onChange={(e) => setFormData({ ...formData, delivery_notes: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white"
          />
        </div>

        {/* Set as Default */}
        <label className="flex items-center gap-2 cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={formData.is_default}
            onChange={(e) => setFormData({ ...formData, is_default: e.target.checked })}
            className="w-4 h-4 text-orange-600 rounded border-slate-300 focus:ring-orange-500"
          />
          <span className="text-xs font-semibold text-slate-700">Set as my default delivery address</span>
        </label>

        {/* Action Buttons */}
        <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-orange-500/20 disabled:opacity-50"
          >
            {loading ? 'Saving...' : initialData ? 'Update Address' : 'Save Address'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
