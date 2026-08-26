import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';

export const MenuItemModal = ({ isOpen, onClose, onSave, categories = [], initialData = null }) => {
  const [formData, setFormData] = useState({
    name: '',
    category_id: '',
    price: '',
    description: '',
    image_url: '',
    is_veg: true,
    is_available: true,
    is_featured: false,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        category_id: initialData.category_id || (categories[0]?.id || ''),
        price: initialData.price || '',
        description: initialData.description || '',
        image_url: initialData.image_url || '',
        is_veg: Boolean(initialData.is_veg),
        is_available: initialData.is_available !== undefined ? Boolean(initialData.is_available) : true,
        is_featured: Boolean(initialData.is_featured),
      });
    } else {
      setFormData({
        name: '',
        category_id: categories[0]?.id || '',
        price: '',
        description: '',
        image_url: '',
        is_veg: true,
        is_available: true,
        is_featured: false,
      });
    }
  }, [initialData, categories, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;
    setLoading(true);
    try {
      await onSave({
        ...formData,
        price: parseFloat(formData.price),
        category_id: formData.category_id ? parseInt(formData.category_id) : null,
      });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Edit Menu Item' : 'Add New Menu Item'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Dish Name */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Dish Name *</label>
          <input
            type="text"
            required
            placeholder="e.g. Truffle Margherita Pizza"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-orange-500 focus:bg-white"
          />
        </div>

        {/* Category & Price */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
            <select
              value={formData.category_id}
              onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-orange-500 focus:bg-white"
            >
              <option value="">Uncategorized</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Price ($) *</label>
            <input
              type="number"
              step="0.01"
              min="0.5"
              required
              placeholder="14.99"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-orange-500 focus:bg-white"
            />
          </div>
        </div>

        {/* Image URL */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Food Image URL</label>
          <input
            type="url"
            placeholder="https://images.unsplash.com/photo-..."
            value={formData.image_url}
            onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
            className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-orange-500 focus:bg-white"
          />
          {formData.image_url && (
            <div className="mt-2 w-16 h-16 rounded-xl overflow-hidden border border-slate-200">
              <img src={formData.image_url} alt="Preview" className="w-full h-full object-cover" />
            </div>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Description & Ingredients</label>
          <textarea
            rows={2}
            placeholder="Key ingredients, allergens, flavor notes..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-orange-500 focus:bg-white resize-none"
          />
        </div>

        {/* Toggles */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          <label className="flex items-center gap-2 p-2 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.is_veg}
              onChange={(e) => setFormData({ ...formData, is_veg: e.target.checked })}
              className="rounded text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-xs font-bold text-slate-700">🌱 Vegetarian</span>
          </label>

          <label className="flex items-center gap-2 p-2 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.is_available}
              onChange={(e) => setFormData({ ...formData, is_available: e.target.checked })}
              className="rounded text-orange-600 focus:ring-orange-500"
            />
            <span className="text-xs font-bold text-slate-700">In Stock</span>
          </label>

          <label className="flex items-center gap-2 p-2 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.is_featured}
              onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
              className="rounded text-amber-600 focus:ring-amber-500"
            />
            <span className="text-xs font-bold text-slate-700">⭐ Special</span>
          </label>
        </div>

        {/* Buttons */}
        <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow-md shadow-orange-500/20 disabled:opacity-50"
          >
            {loading ? 'Saving...' : initialData ? 'Update Dish' : 'Save Dish'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
