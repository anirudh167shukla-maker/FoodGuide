import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Star,
  Clock,
  Bike,
  MapPin,
  Search,
  ChevronRight,
  Sparkles,
  AlertTriangle,
  Heart,
  Share2,
  Info,
} from 'lucide-react';
import { restaurantService } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { DishCard } from '../../components/customer/DishCard';
import { RatingStars } from '../../components/common/RatingStars';
import { Modal } from '../../components/common/Modal';
import { DetailHeroSkeleton, DishCardSkeleton } from '../../components/common/Skeleton';
import { EmptyState } from '../../components/common/EmptyState';

export const RestaurantDetails = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [dishSearch, setDishSearch] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);

  const {
    itemCount,
    totalAmount,
    setIsDrawerOpen,
    conflictModalOpen,
    resolveConflict,
    restaurant: activeCartRestaurant,
  } = useCart();

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const res = await restaurantService.getRestaurantById(id);
        if (res.success && res.data) {
          setRestaurant(res.data);
          setCategories(res.data.categories || []);
          setMenuItems(res.data.menu_items || []);
          setReviews(res.data.reviews || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="space-y-8 pb-20">
        <DetailHeroSkeleton />
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <DishCardSkeleton key={n} />
          ))}
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20">
        <EmptyState
          icon="🏪"
          title="Restaurant Not Found"
          description="The restaurant you are looking for does not exist or has been removed from our listings."
          actionLabel="Browse All Restaurants"
          actionTo="/restaurants"
        />
      </div>
    );
  }

  // Filter menu items by active category, veg switch, and search input
  const filteredDishes = menuItems.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      item.category_id === parseInt(selectedCategory) ||
      item.category_name === selectedCategory;
    const matchesVeg = !vegOnly || item.is_veg;
    const matchesSearch =
      !dishSearch.trim() ||
      item.name?.toLowerCase().includes(dishSearch.toLowerCase()) ||
      item.description?.toLowerCase().includes(dishSearch.toLowerCase());

    return matchesCategory && matchesVeg && matchesSearch;
  });

  const distance_km = (1.2 + (restaurant.id * 0.7) % 4).toFixed(1);

  return (
    <div className="pb-28">
      {/* Restaurant Hero Banner */}
      <div className="relative bg-slate-950 text-white">
        <div className="absolute inset-0 opacity-40">
          <img
            src={
              restaurant.banner_url ||
              restaurant.image_url ||
              'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200'
            }
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8 sm:pb-12">
          {/* Breadcrumbs & Share */}
          <div className="flex items-center justify-between gap-4 text-xs text-slate-400 mb-6">
            <div className="flex items-center gap-2">
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight size={12} />
              <Link to="/restaurants" className="hover:text-white transition-colors">
                Restaurants
              </Link>
              <ChevronRight size={12} />
              <span className="text-orange-400 font-bold truncate max-w-[180px]">
                {restaurant.name}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsFavorite(!isFavorite)}
                className={`p-2 rounded-full backdrop-blur-md border transition-all ${
                  isFavorite
                    ? 'bg-rose-500 text-white border-rose-500'
                    : 'bg-white/10 hover:bg-white/20 text-white border-white/10'
                }`}
                aria-label="Save restaurant"
              >
                <Heart size={15} className={isFavorite ? 'fill-white' : ''} />
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
            {/* Left Main Details */}
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-3 py-1 bg-orange-500 text-white text-xs font-black rounded-xl uppercase tracking-wider shadow-sm">
                  {restaurant.cuisine_type}
                </span>
                {!restaurant.is_open && (
                  <span className="px-3 py-1 bg-rose-600 text-white text-xs font-extrabold rounded-xl">
                    Closed for Orders
                  </span>
                )}
                {Number(restaurant.avg_rating) >= 4.8 && (
                  <span className="px-3 py-1 bg-amber-500/90 backdrop-blur-sm text-white text-xs font-extrabold rounded-xl flex items-center gap-1">
                    <Sparkles size={12} />
                    <span>Top Rated</span>
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                {restaurant.name}
              </h1>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl font-medium">
                {restaurant.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 pt-1">
                <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
                  <MapPin size={14} className="text-orange-400" />
                  <span>
                    {restaurant.address}, {restaurant.city} ({distance_km} km away)
                  </span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
                  <Clock size={14} className="text-amber-400" />
                  <span>
                    {restaurant.opening_time?.slice(0, 5)} - {restaurant.closing_time?.slice(0, 5)}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Metric Pill */}
            <div className="flex md:flex-col items-center md:items-end gap-3 bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/10 shadow-xl">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-emerald-500 text-white font-extrabold text-sm px-3 py-1 rounded-xl shadow-md">
                  <Star size={14} className="fill-white" />
                  <span>{Number(restaurant.avg_rating).toFixed(1)}</span>
                </div>
                <span className="text-xs text-slate-200 font-bold">
                  ({restaurant.total_reviews || reviews.length} Reviews)
                </span>
              </div>

              <div className="text-xs text-slate-300 flex items-center gap-2 font-semibold">
                <span>{restaurant.estimated_delivery_mins || 30} mins</span>
                <span>•</span>
                <span>
                  {Number(restaurant.delivery_fee) === 0
                    ? 'Free Delivery'
                    : `$${Number(restaurant.delivery_fee).toFixed(2)} Fee`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu & Category Navigation Sticky Bar */}
      <div className="sticky top-16 sm:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Category Tabs */}
          <div className="w-full sm:w-auto flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all flex-shrink-0 cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Dishes ({menuItems.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id.toString())}
                className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all flex-shrink-0 cursor-pointer ${
                  selectedCategory === cat.id.toString()
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search within Menu + Veg Only Switch */}
          <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-2">
            <div className="relative flex-1 sm:w-48">
              <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Find in menu..."
                value={dishSearch}
                onChange={(e) => setDishSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-orange-500 focus:bg-white transition-all"
              />
            </div>

            <label className="flex items-center gap-2 flex-shrink-0 cursor-pointer bg-slate-100 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-200/80 transition-colors">
              <input
                type="checkbox"
                checked={vegOnly}
                onChange={(e) => setVegOnly(e.target.checked)}
                className="rounded text-emerald-600 focus:ring-emerald-500"
              />
              <span>🌱 Veg Only</span>
            </label>
          </div>
        </div>
      </div>

      {/* Main Dishes Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900">
              {selectedCategory === 'All' ? 'Full Menu' : 'Dishes'} ({filteredDishes.length})
            </h2>
          </div>

          {filteredDishes.length === 0 ? (
            <EmptyState
              icon="🍽️"
              title="No dishes match your selection"
              description="Try adjusting your search keywords or toggle off the Pure Veg filter."
              actionLabel="Show All Dishes"
              onActionClick={() => {
                setDishSearch('');
                setVegOnly(false);
                setSelectedCategory('All');
              }}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {filteredDishes.map((item) => (
                <DishCard key={item.id} item={item} restaurant={restaurant} />
              ))}
            </div>
          )}
        </div>

        {/* Customer Reviews Section */}
        <div className="pt-10 border-t border-slate-200 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-black text-slate-900">Verified Customer Reviews</h3>
              <p className="text-xs text-slate-500">Real feedback from satisfied diners</p>
            </div>
            <div className="flex items-center gap-2 bg-amber-50 px-3 py-1.5 rounded-2xl border border-amber-200">
              <span className="text-xl font-black text-slate-900">
                {Number(restaurant.avg_rating).toFixed(1)}
              </span>
              <RatingStars rating={Number(restaurant.avg_rating)} size={16} />
            </div>
          </div>

          {reviews.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 text-center text-slate-400 border border-slate-100 text-xs">
              No reviews yet for this restaurant. Place an order and be the first to leave a review!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white p-5 rounded-3xl border border-slate-100/90 shadow-subtle space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-900">{rev.customer_name || 'Verified Customer'}</p>
                      <p className="text-[10px] text-slate-400">{new Date(rev.created_at).toLocaleDateString()}</p>
                    </div>
                    <RatingStars rating={rev.rating} size={14} />
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed italic">"{rev.comment}"</p>

                  {rev.reply && (
                    <div className="bg-orange-50/70 p-3 rounded-2xl border border-orange-100 text-xs space-y-1">
                      <p className="font-extrabold text-orange-900 text-[11px]">Owner Response:</p>
                      <p className="text-slate-700 text-[11px] leading-relaxed">{rev.reply}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Floating Bottom Cart Bar */}
      {itemCount > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 max-w-lg mx-auto">
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white p-4 rounded-3xl shadow-floating flex items-center justify-between transition-all transform hover:scale-[1.02] active:scale-95"
          >
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center font-black text-sm">
                {itemCount}
              </div>
              <div>
                <p className="text-[11px] font-bold text-orange-100 uppercase tracking-wider">
                  Basket • {restaurant.name}
                </p>
                <p className="text-sm font-black">${totalAmount.toFixed(2)} Total</p>
              </div>
            </div>
            <div className="flex items-center gap-1 font-bold text-xs bg-white text-orange-600 px-4 py-2 rounded-2xl shadow-sm">
              <span>View Cart</span>
              <ChevronRight size={14} />
            </div>
          </button>
        </div>
      )}

      {/* Multi-Restaurant Conflict Modal */}
      <Modal
        isOpen={conflictModalOpen}
        onClose={() => resolveConflict(false)}
        title="Start a new basket?"
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-200 text-amber-900 text-xs leading-relaxed">
            <AlertTriangle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <p>
              Your cart currently contains dishes from{' '}
              <strong className="font-black">{activeCartRestaurant?.name}</strong>. Adding items from{' '}
              <strong className="font-black">{restaurant.name}</strong> will reset your previous basket.
            </p>
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => resolveConflict(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
            >
              Keep Current Cart
            </button>
            <button
              type="button"
              onClick={() => resolveConflict(true)}
              className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow-md shadow-orange-500/20"
            >
              Start New Cart
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
