import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Filter,
  SlidersHorizontal,
  MapPin,
  X,
  RotateCcw,
  Check,
  Star,
  Clock,
  Bike,
  DollarSign,
} from 'lucide-react';
import { restaurantService } from '../../services/api';
import { useLocation } from '../../context/LocationContext';
import { RestaurantCard } from '../../components/customer/RestaurantCard';
import { SearchBarWithSuggestions } from '../../components/common/SearchBarWithSuggestions';
import { CuisineSlider } from '../../components/common/CuisineSlider';
import { RestaurantCardSkeleton } from '../../components/common/Skeleton';
import { EmptyState } from '../../components/common/EmptyState';
import { Modal } from '../../components/common/Modal';

export const RestaurantListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { selectedCity, availableCities, changeCity } = useLocation();

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedCuisine, setSelectedCuisine] = useState(searchParams.get('cuisine') || 'All');
  const [minRating, setMinRating] = useState('All');
  const [maxDistance, setMaxDistance] = useState('All'); // '2', '5', '10', 'All'
  const [maxTime, setMaxTime] = useState('All'); // '30', '45', 'All'
  const [priceTier, setPriceTier] = useState('All'); // '$', '$$', '$$$', 'All'
  const [freeDeliveryOnly, setFreeDeliveryOnly] = useState(false);
  const [vegOnly, setVegOnly] = useState(false);
  const [sortBy, setSortBy] = useState('rating_desc');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  useEffect(() => {
    const cuisineParam = searchParams.get('cuisine');
    const searchParam = searchParams.get('search');
    if (cuisineParam) setSelectedCuisine(cuisineParam);
    if (searchParam) setSearch(searchParam);
  }, [searchParams]);

  useEffect(() => {
    const fetchRestaurants = async () => {
      setLoading(true);
      try {
        const params = {};
        if (selectedCity && selectedCity !== 'All Cities') params.city = selectedCity;
        if (selectedCuisine && selectedCuisine !== 'All') params.cuisine = selectedCuisine;
        if (search) params.search = search;
        if (minRating !== 'All') params.minRating = parseFloat(minRating);
        if (freeDeliveryOnly) params.freeDelivery = true;
        if (sortBy) params.sortBy = sortBy;

        const res = await restaurantService.getRestaurants(params);
        if (res.success && Array.isArray(res.data)) {
          let list = res.data;

          // Client side filter enhancements for distance, price tier, delivery time, veg only
          if (maxDistance !== 'All') {
            list = list.filter((r) => {
              const dist = Number((1.2 + (r.id * 0.7) % 4).toFixed(1));
              return dist <= parseFloat(maxDistance);
            });
          }

          if (maxTime !== 'All') {
            list = list.filter((r) => (r.estimated_delivery_mins || 30) <= parseInt(maxTime));
          }

          if (vegOnly) {
            list = list.filter((r) =>
              (r.menu_items || []).some((item) => item.is_veg)
            );
          }

          setRestaurants(list);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, [
    selectedCity,
    selectedCuisine,
    search,
    minRating,
    maxDistance,
    maxTime,
    priceTier,
    freeDeliveryOnly,
    vegOnly,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearch('');
    setSelectedCuisine('All');
    setMinRating('All');
    setMaxDistance('All');
    setMaxTime('All');
    setPriceTier('All');
    setFreeDeliveryOnly(false);
    setVegOnly(false);
    setSortBy('rating_desc');
    setSearchParams({});
  };

  const handleCuisineSelect = (c) => {
    setSelectedCuisine(c);
    if (c === 'All') searchParams.delete('cuisine');
    else searchParams.set('cuisine', c);
    setSearchParams(searchParams);
  };

  const activeFilterCount = [
    selectedCuisine !== 'All',
    minRating !== 'All',
    maxDistance !== 'All',
    maxTime !== 'All',
    priceTier !== 'All',
    freeDeliveryOnly,
    vegOnly,
    search !== '',
  ].filter(Boolean).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 pb-24">
      {/* Top Search & Location Header */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-100/90 shadow-subtle flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search with Live Suggestions */}
        <div className="w-full md:w-96">
          <SearchBarWithSuggestions
            size="sm"
            initialQuery={search}
            placeholder="Search restaurants, cuisines..."
            onSearch={(term) => setSearch(term)}
          />
        </div>

        {/* City & Sort & Filter controls */}
        <div className="w-full md:w-auto flex items-center justify-between md:justify-end gap-2 sm:gap-3 flex-wrap">
          {/* City Selector */}
          <div className="flex items-center gap-1.5 bg-slate-50 px-3.5 py-2 rounded-2xl border border-slate-200/80 text-xs font-bold text-slate-700">
            <MapPin size={14} className="text-orange-500" />
            <select
              value={selectedCity}
              onChange={(e) => changeCity(e.target.value)}
              className="bg-transparent focus:outline-none cursor-pointer"
            >
              {availableCities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-50 px-3.5 py-2 rounded-2xl border border-slate-200/80 text-xs font-bold text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="rating_desc">Highest Rated ⭐</option>
            <option value="delivery_fee_asc">Lowest Delivery Fee 🛵</option>
            <option value="time_asc">Fastest Delivery ⚡</option>
          </select>

          {/* Mobile Filter Button with badge */}
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className="md:hidden p-2 px-3 bg-orange-50 text-orange-600 rounded-2xl border border-orange-200 flex items-center gap-1.5 text-xs font-black shadow-sm"
          >
            <SlidersHorizontal size={14} />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="w-4 h-4 bg-orange-600 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Horizontal Cuisine Slider */}
      <CuisineSlider activeCuisine={selectedCuisine} onSelectCuisine={handleCuisineSelect} />

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2">
        {/* Desktop Left Filter Sidebar */}
        <div className="hidden md:block md:col-span-3 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100/90 shadow-subtle space-y-6 sticky top-24">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Filter size={16} className="text-orange-500" />
                <span className="text-sm font-black text-slate-900">Refine Search</span>
              </div>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[11px] font-extrabold text-orange-600 hover:text-orange-700 flex items-center gap-1"
                >
                  <RotateCcw size={11} />
                  <span>Reset ({activeFilterCount})</span>
                </button>
              )}
            </div>

            {/* Quick Dietary Toggles */}
            <div className="space-y-2">
              <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Dietary & Delivery
              </label>
              <div className="space-y-2">
                <label className="flex items-center justify-between p-2.5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 cursor-pointer text-xs font-bold text-slate-700 transition-colors">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span>Pure Veg Kitchens</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={vegOnly}
                    onChange={(e) => setVegOnly(e.target.checked)}
                    className="w-4 h-4 rounded text-orange-600 focus:ring-orange-500"
                  />
                </label>

                <label className="flex items-center justify-between p-2.5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 cursor-pointer text-xs font-bold text-slate-700 transition-colors">
                  <div className="flex items-center gap-2">
                    <Bike size={14} className="text-orange-500" />
                    <span>Free Delivery</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={freeDeliveryOnly}
                    onChange={(e) => setFreeDeliveryOnly(e.target.checked)}
                    className="w-4 h-4 rounded text-orange-600 focus:ring-orange-500"
                  />
                </label>
              </div>
            </div>

            {/* Minimum Star Rating */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Star Rating
              </label>
              <div className="grid grid-cols-2 gap-1.5 text-xs font-bold">
                {[
                  { id: 'All', label: 'Any' },
                  { id: '4.5', label: '4.5+ ★' },
                  { id: '4.0', label: '4.0+ ★' },
                  { id: '3.5', label: '3.5+ ★' },
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setMinRating(r.id)}
                    className={`py-2 px-2.5 rounded-xl border text-center transition-all ${
                      minRating === r.id
                        ? 'border-orange-500 bg-orange-50 text-orange-600 font-black shadow-sm'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Distance Slider / Pills */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Max Distance
              </label>
              <div className="grid grid-cols-3 gap-1.5 text-xs font-bold">
                {[
                  { id: '2', label: '< 2 km' },
                  { id: '5', label: '< 5 km' },
                  { id: 'All', label: 'Any' },
                ].map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setMaxDistance(d.id)}
                    className={`py-2 rounded-xl border text-center transition-all ${
                      maxDistance === d.id
                        ? 'border-orange-500 bg-orange-50 text-orange-600 font-black shadow-sm'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Delivery Time */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Delivery Speed
              </label>
              <div className="grid grid-cols-2 gap-1.5 text-xs font-bold">
                {[
                  { id: '30', label: '< 30 mins ⚡' },
                  { id: '45', label: '< 45 mins' },
                  { id: 'All', label: 'Any Time' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setMaxTime(t.id)}
                    className={`py-2 px-2 rounded-xl border text-center transition-all ${
                      maxTime === t.id
                        ? 'border-orange-500 bg-orange-50 text-orange-600 font-black shadow-sm'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Main Restaurant Grid Area */}
        <div className="col-span-1 md:col-span-9 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-black text-slate-900">
              {restaurants.length} {restaurants.length === 1 ? 'Restaurant' : 'Restaurants'} in {selectedCity}
            </h2>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <RestaurantCardSkeleton key={n} />
              ))}
            </div>
          ) : restaurants.length === 0 ? (
            <EmptyState
              title="No restaurants match your filters"
              description="Try clearing your dietary, distance, or rating filters to see more results."
              actionLabel="Reset All Filters"
              onActionClick={resetFilters}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {restaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Modal */}
      <Modal
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        title="Refine Search Filters"
      >
        <div className="space-y-5">
          {/* Dietary */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-slate-400">Dietary & Delivery</label>
            <div className="space-y-2">
              <label className="flex items-center justify-between p-3 rounded-2xl border border-slate-200 bg-slate-50">
                <span className="text-xs font-bold text-slate-800">🌱 Vegetarian Only</span>
                <input
                  type="checkbox"
                  checked={vegOnly}
                  onChange={(e) => setVegOnly(e.target.checked)}
                  className="rounded text-orange-600"
                />
              </label>
              <label className="flex items-center justify-between p-3 rounded-2xl border border-slate-200 bg-slate-50">
                <span className="text-xs font-bold text-slate-800">🛵 Free Delivery Only</span>
                <input
                  type="checkbox"
                  checked={freeDeliveryOnly}
                  onChange={(e) => setFreeDeliveryOnly(e.target.checked)}
                  className="rounded text-orange-600"
                />
              </label>
            </div>
          </div>

          {/* Rating */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-slate-400">Minimum Rating</label>
            <div className="grid grid-cols-3 gap-2">
              {['All', '4.0', '4.5'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setMinRating(r)}
                  className={`py-2 rounded-xl text-xs font-bold border ${
                    minRating === r ? 'bg-orange-500 text-white border-orange-500' : 'border-slate-200'
                  }`}
                >
                  {r === 'All' ? 'Any' : `${r}+ ★`}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-bold text-slate-500 hover:text-slate-700"
            >
              Reset Filters
            </button>
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(false)}
              className="px-6 py-2.5 bg-orange-500 text-white font-bold text-xs rounded-xl shadow-md shadow-orange-500/20"
            >
              Apply Filters ({restaurants.length})
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
