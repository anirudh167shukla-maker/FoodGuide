import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Sparkles, ChevronRight } from 'lucide-react';
import { restaurantService } from '../../services/api';
import { DishCard } from '../../components/customer/DishCard';

export const Menu = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      try {
        const res = await restaurantService.getRestaurants();
        if (res.success && Array.isArray(res.data)) {
          setRestaurants(res.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-extrabold rounded-full uppercase tracking-wider">
          Explore Dishes
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
          Discover All Menus & Specialties
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Search dishes directly across all restaurants or browse by store
        </p>

        <div className="relative max-w-md mx-auto pt-2">
          <Search size={18} className="absolute left-4 top-5 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for pizza, burger, biryani, pasta..."
            className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs sm:text-sm shadow-sm focus:outline-none focus:border-orange-500 transition-all"
          />
        </div>
      </div>

      {/* Restaurant List with Menus */}
      {loading ? (
        <div className="space-y-8">
          {[1, 2].map((i) => (
            <div key={i} className="h-64 bg-slate-100 rounded-3xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-12">
          {restaurants.map((rest) => (
            <div key={rest.id} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-subtle space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <img
                    src={rest.image_url}
                    alt={rest.name}
                    className="w-12 h-12 rounded-2xl object-cover"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{rest.name}</h3>
                    <p className="text-xs text-slate-500">{rest.cuisine_type} • {rest.city}</p>
                  </div>
                </div>

                <Link
                  to={`/restaurant/${rest.id}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 hover:text-orange-700"
                >
                  <span>Visit Restaurant Full Menu</span>
                  <ChevronRight size={14} />
                </Link>
              </div>

              {/* Dish Previews */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(rest.menu_items || []).slice(0, 4).map((item) => (
                  <DishCard key={item.id} item={item} restaurant={rest} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
