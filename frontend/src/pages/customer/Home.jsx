import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Clock,
  Star,
  ShieldCheck,
  ChevronRight,
  TrendingUp,
  Award,
  Zap,
  Flame,
  Bot,
  ArrowRight,
} from 'lucide-react';
import { restaurantService } from '../../services/api';
import { useLocation } from '../../context/LocationContext';
import { RestaurantCard } from '../../components/customer/RestaurantCard';
import { SearchBarWithSuggestions } from '../../components/common/SearchBarWithSuggestions';
import { CuisineSlider } from '../../components/common/CuisineSlider';
import { RestaurantCardSkeleton } from '../../components/common/Skeleton';
import { EmptyState } from '../../components/common/EmptyState';

export const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const { selectedCity } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTopRestaurants = async () => {
      setLoading(true);
      try {
        const params = { limit: 6 };
        if (selectedCity && selectedCity !== 'All Cities') {
          params.city = selectedCity;
        }
        const res = await restaurantService.getRestaurants(params);
        if (res.success && Array.isArray(res.data)) {
          setRestaurants(res.data);
        }
      } catch {
        // Handled
      } finally {
        setLoading(false);
      }
    };

    fetchTopRestaurants();
  }, [selectedCity]);

  return (
    <div className="space-y-12 sm:space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-orange-50/70 via-white to-slate-50 pt-8 pb-16 sm:pt-16 sm:pb-24 border-b border-orange-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Heading & Live Search */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/90 text-orange-900 text-xs font-extrabold tracking-wide uppercase shadow-sm">
                <Flame size={14} className="text-orange-600 fill-orange-600 animate-bounce" />
                <span>Express Food Delivery in {selectedCity}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
                Discover & Taste <br />
                <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500 bg-clip-text text-transparent">
                  Exceptional Dining
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Handcrafted pizzas, fragrant biryanis, gourmet smash burgers, and artisanal desserts from the best restaurants near you.
              </p>

              {/* Integrated Search with Auto-suggestions */}
              <div className="max-w-xl mx-auto lg:mx-0 pt-1">
                <SearchBarWithSuggestions
                  placeholder="Search 'Truffle Pizza', 'Butter Chicken', 'Burger'..."
                  onSearch={(term) => navigate(`/restaurants?search=${encodeURIComponent(term)}`)}
                />
              </div>

              {/* Trust Badges */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-600 font-semibold">
                <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-slate-200/60 shadow-sm">
                  <Zap size={15} className="text-orange-500" />
                  <span>25-35 Min Average Delivery</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-slate-200/60 shadow-sm">
                  <Award size={15} className="text-amber-500 fill-amber-500" />
                  <span>Top-Rated Local Chefs</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-slate-200/60 shadow-sm">
                  <ShieldCheck size={15} className="text-emerald-500" />
                  <span>100% Quality Guarantee</span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual Card */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="w-full aspect-[4/3] sm:aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                  <img
                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800"
                    alt="Delicious Gourmet Dish"
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Floating promo badge */}
                <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white p-3.5 sm:p-4 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-3.5 animate-in slide-in-from-bottom duration-500">
                  <div className="w-12 h-12 bg-gradient-to-tr from-orange-500 to-amber-500 text-white rounded-2xl flex items-center justify-center text-2xl shadow-md shadow-orange-500/30">
                    🍕
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-900">Artisanal Pizza</p>
                    <p className="text-[11px] text-slate-500">Over 50+ Wood-Fired specials</p>
                  </div>
                </div>

                {/* Floating Rating Badge */}
                <div className="absolute -top-4 -right-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-1.5 text-xs font-black text-slate-900">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  <span>4.9 Star Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Recommendation Banner Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 border border-purple-500/20">
          <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-3xl shadow-lg shadow-purple-500/30 flex-shrink-0">
              🪄
            </div>
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/30 text-purple-200 text-[10px] font-black uppercase tracking-wider">
                <Sparkles size={11} className="text-pink-300" />
                <span>AI Meal Decision Engine</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Can't decide what to eat today?
              </h3>
              <p className="text-xs text-purple-200/80 max-w-lg">
                Enter your budget, spice level, dietary preferences, and mood. We'll pick the best dish for you with personalized reasoning!
              </p>
            </div>
          </div>

          <Link
            to="/what-to-eat"
            className="px-6 py-3.5 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-black text-xs sm:text-sm rounded-2xl shadow-lg shadow-purple-500/30 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 flex-shrink-0"
          >
            <span>Ask AI Advisor</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Cuisines Slider Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">Explore Cuisines</h2>
            <p className="text-xs text-slate-500 mt-0.5">Satisfy your cravings by culinary category</p>
          </div>
          <Link
            to="/restaurants"
            className="text-xs sm:text-sm font-extrabold text-orange-600 hover:text-orange-700 flex items-center gap-1 group"
          >
            <span>See All</span>
            <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <CuisineSlider />
      </section>

      {/* Featured / Top Rated Restaurants */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Top Rated in {selectedCity}
              </h2>
              <span className="px-2.5 py-0.5 bg-orange-100 text-orange-800 text-[11px] font-extrabold rounded-full">
                Handpicked
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Highest scoring restaurants ready to deliver fresh food right now
            </p>
          </div>
          <Link
            to="/restaurants"
            className="text-xs sm:text-sm font-extrabold text-orange-600 hover:text-orange-700 flex items-center gap-1 group"
          >
            <span>Explore All</span>
            <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <RestaurantCardSkeleton key={n} />
            ))}
          </div>
        ) : restaurants.length === 0 ? (
          <EmptyState
            title={`No restaurants open in ${selectedCity}`}
            description="We haven't launched in this area yet. Try switching your city to New York or San Francisco!"
            actionLabel="View All Locations"
            actionTo="/restaurants"
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl text-center sm:text-left">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-black rounded-full uppercase tracking-wider">
              Special Welcome Gift
            </span>
            <h3 className="text-2xl sm:text-3xl font-black">
              Get 50% Off Your First FoodGuide Order
            </h3>
            <p className="text-xs sm:text-sm text-orange-100 leading-relaxed font-medium">
              Use promotional coupon code <strong className="bg-white/25 px-2 py-0.5 rounded-md font-mono">WELCOME50</strong> during checkout to save up to $15!
            </p>
          </div>

          <Link
            to="/restaurants"
            className="px-6 py-3.5 bg-white text-orange-600 hover:bg-orange-50 font-black text-xs sm:text-sm rounded-2xl shadow-xl transition-all hover:scale-105 active:scale-95 flex-shrink-0"
          >
            Order Now & Save
          </Link>
        </div>
      </section>
    </div>
  );
};
