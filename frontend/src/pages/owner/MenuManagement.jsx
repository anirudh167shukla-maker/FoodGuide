import React, { useState, useEffect } from 'react';
import { Plus, Edit3, Trash2, Utensils, Check, X, Tag } from 'lucide-react';
import { ownerService } from '../../services/api';
import { OwnerSidebar } from '../../components/owner/OwnerSidebar';
import { MenuItemModal } from '../../components/owner/MenuItemModal';
import { Modal } from '../../components/common/Modal';

export const MenuManagement = () => {
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategoryId, setSelectedCategoryId] = useState('All');

  // Modals state
  const [isDishModalOpen, setIsDishModalOpen] = useState(false);
  const [editingDish, setEditingDish] = useState(null);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');

  const fetchMenuData = async () => {
    setLoading(true);
    try {
      const [catsRes, itemsRes] = await Promise.all([
        ownerService.getCategories(),
        ownerService.getMenuItems(),
      ]);
      if (catsRes.success && Array.isArray(catsRes.data)) setCategories(catsRes.data);
      if (itemsRes.success && Array.isArray(itemsRes.data)) setMenuItems(itemsRes.data);
    } catch {
      // Fallback
      setCategories([
        { id: 1, name: 'Wood-Fired Pizzas' },
        { id: 2, name: 'Handmade Pastas' },
        { id: 3, name: 'Desserts & Beverages' },
      ]);
      setMenuItems([
        {
          id: 1,
          name: 'Margherita Verace Pizza',
          category_id: 1,
          price: 16.99,
          is_veg: true,
          is_available: true,
          is_featured: true,
          image_url: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=300',
          description: 'San Marzano tomato sauce, fresh buffalo mozzarella, fragrant basil.',
        },
        {
          id: 2,
          name: 'Diavola Spicy Salami Pizza',
          category_id: 1,
          price: 19.5,
          is_veg: false,
          is_available: true,
          is_featured: true,
          image_url: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300',
          description: 'Tomato sauce, fior di latte, spicy Calabrian salami, red chili flakes.',
        },
        {
          id: 3,
          name: 'Truffle Tagliolini Pasta',
          category_id: 2,
          price: 21.0,
          is_veg: true,
          is_available: true,
          is_featured: true,
          image_url: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281691?w=300',
          description: 'Fresh egg tagliolini, rich black truffle cream, aged Parmigiano Reggiano.',
        },
        {
          id: 4,
          name: 'Classic Venetian Tiramisu',
          category_id: 3,
          price: 8.5,
          is_veg: true,
          is_available: false,
          is_featured: false,
          image_url: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300',
          description: 'Espresso-soaked Savoiardi ladyfingers, velvety mascarpone cream.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenuData();
  }, []);

  const handleSaveDish = async (dishData) => {
    if (editingDish) {
      try {
        await ownerService.updateMenuItem(editingDish.id, dishData);
      } catch {
        setMenuItems((prev) =>
          prev.map((item) => (item.id === editingDish.id ? { ...item, ...dishData } : item))
        );
      }
    } else {
      try {
        const res = await ownerService.addMenuItem(dishData);
        if (res.success && res.data) {
          setMenuItems((prev) => [...prev, res.data]);
        }
      } catch {
        setMenuItems((prev) => [...prev, { id: Date.now(), ...dishData }]);
      }
    }
    setEditingDish(null);
    fetchMenuData();
  };

  const handleToggleAvailability = async (id, currentVal) => {
    const newVal = !currentVal;
    try {
      await ownerService.toggleItemAvailability(id, newVal);
    } catch {
      // Local fallback
    }
    setMenuItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, is_available: newVal } : item))
    );
  };

  const handleDeleteDish = async (id) => {
    if (!window.confirm('Are you sure you want to delete this menu item?')) return;
    try {
      await ownerService.deleteMenuItem(id);
    } catch {
      // Fallback
    }
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    try {
      const res = await ownerService.addCategory(newCategoryName.trim());
      if (res.success && res.data) {
        setCategories((prev) => [...prev, res.data]);
      }
    } catch {
      setCategories((prev) => [...prev, { id: Date.now(), name: newCategoryName.trim() }]);
    }
    setNewCategoryName('');
    setIsCategoryModalOpen(false);
  };

  const filteredItems = menuItems.filter((item) => {
    if (selectedCategoryId === 'All') return true;
    return item.category_id === parseInt(selectedCategoryId);
  });

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-slate-50">
      <OwnerSidebar />

      <main className="flex-1 p-6 sm:p-8 space-y-6 max-w-6xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Menu Management</h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Add dishes, categorize menu, and toggle item stock in real-time
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsCategoryModalOpen(true)}
              className="px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl shadow-sm transition-colors flex items-center gap-1.5"
            >
              <Tag size={14} className="text-orange-500" />
              <span>+ Category</span>
            </button>
            <button
              onClick={() => {
                setEditingDish(null);
                setIsDishModalOpen(true);
              }}
              className="px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md shadow-orange-500/20 transition-all flex items-center gap-1.5"
            >
              <Plus size={15} />
              <span>Add New Dish</span>
            </button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedCategoryId('All')}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all flex-shrink-0 ${
              selectedCategoryId === 'All'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            All Dishes ({menuItems.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategoryId(cat.id.toString())}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all flex-shrink-0 ${
                selectedCategoryId === cat.id.toString()
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Dishes Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-32 bg-slate-100 rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center text-slate-400 border border-slate-100">
            <Utensils size={32} className="mx-auto text-slate-300 mb-2" />
            <p className="text-base font-bold text-slate-700">No dishes found in this category</p>
            <p className="text-xs text-slate-500 mt-1">Click "+ Add New Dish" above to create one.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredItems.map((dish) => (
              <div
                key={dish.id}
                className={`bg-white p-4 sm:p-5 rounded-3xl border border-slate-100 shadow-subtle flex items-start justify-between gap-4 transition-all ${
                  !dish.is_available ? 'bg-slate-50/60 opacity-75' : ''
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <img
                    src={dish.image_url || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=200'}
                    alt={dish.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          dish.is_veg ? 'bg-emerald-500' : 'bg-rose-500'
                        }`}
                      />
                      <h4 className="text-sm font-bold text-slate-900 truncate">{dish.name}</h4>
                    </div>

                    <p className="text-xs font-bold text-orange-600 mt-0.5">
                      ${Number(dish.price).toFixed(2)}
                    </p>

                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                      {dish.description || 'Freshly prepared specialty dish.'}
                    </p>
                  </div>
                </div>

                {/* Right Actions: Availability Switch & Edit/Delete */}
                <div className="flex flex-col items-end gap-3 flex-shrink-0">
                  {/* Availability Pill */}
                  <button
                    onClick={() => handleToggleAvailability(dish.id, dish.is_available)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 transition-all ${
                      dish.is_available
                        ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                        : 'bg-rose-100 text-rose-800 hover:bg-rose-200'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        dish.is_available ? 'bg-emerald-500' : 'bg-rose-500'
                      }`}
                    />
                    <span>{dish.is_available ? 'In Stock' : 'Unavailable'}</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setEditingDish(dish);
                        setIsDishModalOpen(true);
                      }}
                      className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                      title="Edit dish"
                    >
                      <Edit3 size={15} />
                    </button>
                    <button
                      onClick={() => handleDeleteDish(dish.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Delete dish"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add/Edit Dish Modal */}
        <MenuItemModal
          isOpen={isDishModalOpen}
          onClose={() => {
            setIsDishModalOpen(false);
            setEditingDish(null);
          }}
          onSave={handleSaveDish}
          categories={categories}
          initialData={editingDish}
        />

        {/* Add Category Modal */}
        <Modal
          isOpen={isCategoryModalOpen}
          onClose={() => setIsCategoryModalOpen(false)}
          title="Create New Category"
        >
          <form onSubmit={handleAddCategory} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Gourmet Pizzas, Artisanal Drinks"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-orange-500 focus:bg-white"
              />
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsCategoryModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md shadow-orange-500/20"
              >
                Save Category
              </button>
            </div>
          </form>
        </Modal>
      </main>
    </div>
  );
};
