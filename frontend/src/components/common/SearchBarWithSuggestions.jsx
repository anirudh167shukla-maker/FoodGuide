import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, TrendingUp, Clock, Store, Utensils, Star, ArrowRight } from 'lucide-react';
import { restaurantService } from '../../services/api';

const POPULAR_SEARCHES = ['Wood-Fired Pizza', 'Smash Burger', 'Dum Biryani', 'Truffle Pasta', 'Butter Chicken', 'Tiramisu'];

export const SearchBarWithSuggestions = ({
  placeholder = 'Search restaurants, cuisines, or favorite dishes...',
  initialQuery = '',
  onSearch,
  className = '',
  size = 'lg',
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [isOpen, setIsOpen] = useState(false);
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      const saved = localStorage.getItem('foodguide_recent_searches');
      return saved ? JSON.parse(saved) : ['Pizza', 'Burger', 'Biryani'];
    } catch {
      return ['Pizza', 'Burger'];
    }
  });

  const navigate = useNavigate();
  const containerRef = useRef(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  // Load all restaurants once to provide instant search suggestions
  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const res = await restaurantService.getRestaurants();
        if (res.success && Array.isArray(res.data)) {
          setAllRestaurants(res.data);
        }
      } catch {
        // Handled
      }
    };
    fetchRestaurants();
  }, []);

  // Handle outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const saveRecentSearch = (searchTerm) => {
    if (!searchTerm.trim()) return;
    const updated = [searchTerm.trim(), ...recentSearches.filter((s) => s.toLowerCase() !== searchTerm.trim().toLowerCase())].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('foodguide_recent_searches', JSON.stringify(updated));
  };

  const clearRecentSearches = (e) => {
    e.stopPropagation();
    setRecentSearches([]);
    localStorage.removeItem('foodguide_recent_searches');
  };

  const handleSelectSearch = (term) => {
    setQuery(term);
    saveRecentSearch(term);
    setIsOpen(false);
    if (onSearch) onSearch(term);
    else navigate(`/restaurants?search=${encodeURIComponent(term)}`);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      saveRecentSearch(query.trim());
      setIsOpen(false);
      if (onSearch) onSearch(query.trim());
      else navigate(`/restaurants?search=${encodeURIComponent(query.trim())}`);
    } else {
      navigate('/restaurants');
    }
  };

  // Find matching restaurants and dishes
  const q = query.toLowerCase().trim();

  const matchingRestaurants = q
    ? allRestaurants.filter((r) =>
        r.name?.toLowerCase().includes(q) ||
        r.cuisine_type?.toLowerCase().includes(q) ||
        r.city?.toLowerCase().includes(q)
      ).slice(0, 3)
    : [];

  const allDishes = allRestaurants.flatMap((r) =>
    (r.menu_items || []).map((item) => ({ ...item, restaurant_id: r.id, restaurant_name: r.name }))
  );

  const matchingDishes = q
    ? allDishes.filter((d) =>
        d.name?.toLowerCase().includes(q) ||
        d.description?.toLowerCase().includes(q)
      ).slice(0, 4)
    : [];

  const isCompact = size === 'sm';

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {/* Search Input Box */}
      <form onSubmit={handleFormSubmit} className="relative w-full">
        <div
          className={`flex items-center bg-white rounded-2xl border transition-all duration-200 ${
            isOpen
              ? 'border-orange-500 ring-4 ring-orange-500/10 shadow-lg'
              : 'border-slate-200/80 hover:border-slate-300 shadow-sm'
          } ${isCompact ? 'p-1.5 px-3' : 'p-2 sm:p-2.5 px-3 sm:px-4'}`}
        >
          <Search
            size={isCompact ? 16 : 20}
            className={`text-slate-400 flex-shrink-0 transition-colors ${
              isOpen ? 'text-orange-500' : ''
            }`}
          />

          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder={placeholder}
            className={`w-full bg-transparent border-none text-slate-800 placeholder:text-slate-400 focus:outline-none px-3 font-medium ${
              isCompact ? 'text-xs py-1' : 'text-xs sm:text-sm py-1.5'
            }`}
          />

          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                if (onSearch) onSearch('');
              }}
              className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors mr-1 flex-shrink-0"
            >
              <X size={14} />
            </button>
          )}

          <button
            type="submit"
            className={`bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-bold rounded-xl sm:rounded-2xl transition-all shadow-md shadow-orange-500/20 flex-shrink-0 flex items-center justify-center gap-1.5 ${
              isCompact
                ? 'px-3 py-1.5 text-xs'
                : 'px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm'
            }`}
          >
            <span>Search</span>
            {!isCompact && <ArrowRight size={14} className="hidden sm:inline" />}
          </button>
        </div>
      </form>

      {/* Auto-suggestions Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-3xl shadow-2xl border border-slate-100/90 py-3 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150 divide-y divide-slate-100 max-h-[75vh] overflow-y-auto">
          {/* Query is Empty: Show Recent and Trending */}
          {!q && (
            <div className="space-y-4 p-4">
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-1">
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      <span>Recent Searches</span>
                    </span>
                    <button
                      type="button"
                      onClick={clearRecentSearches}
                      className="text-slate-400 hover:text-rose-500 text-[10px] lowercase"
                    >
                      clear
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {recentSearches.map((term, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleSelectSearch(term)}
                        className="px-3 py-1.5 bg-slate-50 hover:bg-orange-50 hover:text-orange-600 text-slate-700 text-xs font-semibold rounded-xl border border-slate-200/60 transition-colors flex items-center gap-1.5"
                      >
                        <Clock size={11} className="text-slate-400" />
                        <span>{term}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-1">
                  <TrendingUp size={12} className="text-orange-500" />
                  <span>Popular Trending Foods</span>
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {POPULAR_SEARCHES.map((item, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleSelectSearch(item)}
                      className="px-3 py-1.5 bg-orange-50/60 hover:bg-orange-100 text-orange-800 text-xs font-semibold rounded-xl border border-orange-200/60 transition-colors"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Query is NOT empty: Show Matching Restaurants and Matching Dishes */}
          {q && (
            <div className="space-y-3">
              {/* Restaurants Match */}
              {matchingRestaurants.length > 0 && (
                <div className="p-3">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-3 mb-2 flex items-center gap-1">
                    <Store size={12} className="text-orange-500" />
                    <span>Restaurants</span>
                  </p>
                  <div className="space-y-1">
                    {matchingRestaurants.map((r) => (
                      <div
                        key={r.id}
                        onClick={() => {
                          setIsOpen(false);
                          navigate(`/restaurant/${r.id}`);
                        }}
                        className="flex items-center justify-between p-2.5 hover:bg-orange-50/70 rounded-2xl cursor-pointer transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={r.image_url}
                            alt={r.name}
                            className="w-10 h-10 rounded-xl object-cover"
                          />
                          <div>
                            <h4 className="text-xs font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                              {r.name}
                            </h4>
                            <p className="text-[11px] text-slate-400">{r.cuisine_type} • {r.city}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 font-extrabold text-[11px] px-2 py-0.5 rounded-lg border border-emerald-200/60">
                          <Star size={11} className="fill-emerald-600 text-emerald-600" />
                          <span>{Number(r.avg_rating).toFixed(1)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Dishes Match */}
              {matchingDishes.length > 0 && (
                <div className="p-3">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-3 mb-2 flex items-center gap-1">
                    <Utensils size={12} className="text-orange-500" />
                    <span>Dishes</span>
                  </p>
                  <div className="space-y-1">
                    {matchingDishes.map((d) => (
                      <div
                        key={d.id}
                        onClick={() => {
                          setIsOpen(false);
                          navigate(`/restaurant/${d.restaurant_id}`);
                        }}
                        className="flex items-center justify-between p-2.5 hover:bg-orange-50/70 rounded-2xl cursor-pointer transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={d.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100'}
                            alt={d.name}
                            className="w-10 h-10 rounded-xl object-cover"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  d.is_veg ? 'bg-emerald-500' : 'bg-rose-500'
                                }`}
                              />
                              <h4 className="text-xs font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                                {d.name}
                              </h4>
                            </div>
                            <p className="text-[11px] text-slate-400">from {d.restaurant_name}</p>
                          </div>
                        </div>

                        <span className="text-xs font-extrabold text-slate-900">
                          ${Number(d.price).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {matchingRestaurants.length === 0 && matchingDishes.length === 0 && (
                <div className="p-6 text-center text-slate-400 text-xs">
                  No instant matches for "{query}". Press <strong>Enter</strong> to search all listings.
                </div>
              )}

              {/* View all search results link */}
              <div className="p-2 bg-slate-50 text-center">
                <button
                  type="button"
                  onClick={handleFormSubmit}
                  className="text-xs font-bold text-orange-600 hover:text-orange-700 py-1"
                >
                  See all results for "{query}" →
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
