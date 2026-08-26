import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  DollarSign,
  Flame,
  Utensils,
  Smile,
  Clock,
  RotateCcw,
  Check,
  Plus,
  ArrowRight,
  Store,
  Star,
  Info,
} from 'lucide-react';
import { recommendationService } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { DishCardSkeleton } from '../../components/common/Skeleton';
import { EmptyState } from '../../components/common/EmptyState';

const DIETARY_OPTIONS = [
  { id: 'ANY', label: 'Anything Goes', icon: '🍽️' },
  { id: 'VEGETARIAN', label: 'Vegetarian Only', icon: '🌱' },
  { id: 'NON_VEG', label: 'Non-Vegetarian', icon: '🍗' },
];

const CUISINE_OPTIONS = [
  { id: 'ANY', label: 'Any Cuisine', icon: '✨' },
  { id: 'Italian', label: 'Italian & Pizza', icon: '🍕' },
  { id: 'Indian', label: 'Indian & Biryani', icon: '🍛' },
  { id: 'Burgers', label: 'Burgers & Fries', icon: '🍔' },
  { id: 'Asian', label: 'Asian & Noodles', icon: '🍜' },
  { id: 'Desserts', label: 'Desserts & Sweets', icon: '🍰' },
];

const SPICE_OPTIONS = [
  { id: 'MILD', label: 'Mild & Gentle', icon: '🟢' },
  { id: 'MEDIUM', label: 'Medium Balance', icon: '🟡' },
  { id: 'SPICY', label: 'Spicy Kick', icon: '🌶️' },
  { id: 'EXTRA_HOT', label: 'Extra Fiery', icon: '🔥' },
];

const MEAL_OPTIONS = [
  { id: 'LUNCH', label: 'Lunch', icon: '🥪' },
  { id: 'DINNER', label: 'Dinner', icon: '🍽️' },
  { id: 'SNACK', label: 'Quick Snack', icon: '🥨' },
  { id: 'LATE_NIGHT', label: 'Late Night', icon: '🌙' },
  { id: 'DESSERT', label: 'Dessert Time', icon: '🍰' },
];

const MOOD_OPTIONS = [
  { id: 'COMFORT', label: 'Comfort Food', desc: 'Warm, cheesy, and deeply satisfying', icon: '🍕' },
  { id: 'HEALTHY', label: 'Healthy & Light', desc: 'Nutritious, fresh, and guilt-free', icon: '🥗' },
  { id: 'FEAST', label: 'Celebration Feast', desc: 'Lavish, rich, and celebratory', icon: '🎉' },
  { id: 'QUICK', label: 'Quick Bite', desc: 'Fast, delicious, and on-the-go', icon: '⚡' },
  { id: 'COZY', label: 'Cozy & Warm', desc: 'Slow-cooked curries & steamy dishes', icon: '🍲' },
  { id: 'SWEET', label: 'Sweet Tooth', desc: 'Decadent desserts & creamy shakes', icon: '🍫' },
];

export const WhatToEat = () => {
  const [budget, setBudget] = useState(20);
  const [dietary, setDietary] = useState('ANY');
  const [cuisine, setCuisine] = useState('ANY');
  const [spiceLevel, setSpiceLevel] = useState('MEDIUM');
  const [mealType, setMealType] = useState('DINNER');
  const [mood, setMood] = useState('COMFORT');

  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [addedItemIds, setAddedItemIds] = useState([]);

  const { addToCart, setIsDrawerOpen } = useCart();
  const navigate = useNavigate();

  const handleGetRecommendations = async () => {
    setLoading(true);
    setRecommendations(null);

    const preferences = {
      budget,
      dietary,
      cuisine,
      spice_level: spiceLevel,
      meal_type: mealType,
      mood,
    };

    try {
      const res = await recommendationService.getRecommendations(preferences);
      if (res.success && Array.isArray(res.data)) {
        setRecommendations(res.data);
      }
    } catch {
      // Handled in service fallback
    } finally {
      setLoading(false);
    }
  };

  const handleAddDish = (dish) => {
    addToCart(dish, dish.restaurant, 1, `AI Recommendation match for ${mood.toLowerCase()} craving`);
    setAddedItemIds((prev) => [...prev, dish.id]);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10 pb-28">
      {/* Header Banner */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-purple-900 text-xs font-black uppercase tracking-wider shadow-sm">
          <Sparkles size={14} className="text-purple-600 animate-spin" />
          <span>AI Food Assistant</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
          What Should I Eat?
        </h1>

        <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
          Tell us your budget, mood, and cravings. Our AI will analyze menus across all available kitchens and recommend your ideal dish with reasoning.
        </p>
      </div>

      {/* Preferences Form Container */}
      {!recommendations && (
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-100/90 shadow-xl space-y-8 animate-in fade-in duration-300">
          {/* 1. Budget Slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs sm:text-sm font-black text-slate-900 flex items-center gap-2">
                <DollarSign size={16} className="text-emerald-600" />
                <span>Maximum Budget Per Dish</span>
              </label>
              <span className="text-lg font-black text-emerald-600 bg-emerald-50 px-3 py-0.5 rounded-xl border border-emerald-200/60">
                ${budget}
              </span>
            </div>

            <input
              type="range"
              min="8"
              max="35"
              step="1"
              value={budget}
              onChange={(e) => setBudget(parseInt(e.target.value))}
              className="w-full accent-orange-500 cursor-pointer h-2 bg-slate-200 rounded-lg"
            />

            <div className="flex justify-between text-[11px] font-bold text-slate-400">
              <span>$8 (Budget)</span>
              <span>$20 (Standard)</span>
              <span>$35 (Gourmet)</span>
            </div>
          </div>

          {/* 2. Current Mood */}
          <div className="space-y-3">
            <label className="text-xs sm:text-sm font-black text-slate-900 flex items-center gap-2">
              <Smile size={16} className="text-amber-500" />
              <span>What's your vibe or mood?</span>
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {MOOD_OPTIONS.map((item) => {
                const isSelected = mood === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMood(item.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'border-orange-500 bg-orange-50/70 ring-2 ring-orange-500/20 shadow-sm'
                        : 'border-slate-200/80 bg-slate-50/40 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-2xl mb-1">{item.icon}</span>
                    <div>
                      <p className="text-xs font-black text-slate-900">{item.label}</p>
                      <p className="text-[10px] text-slate-500 leading-snug mt-0.5">{item.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Dietary Preference */}
          <div className="space-y-3">
            <label className="text-xs sm:text-sm font-black text-slate-900 flex items-center gap-2">
              <span>🌱</span>
              <span>Dietary Requirement</span>
            </label>

            <div className="grid grid-cols-3 gap-3">
              {DIETARY_OPTIONS.map((item) => {
                const isSelected = dietary === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setDietary(item.id)}
                    className={`py-3 px-3 rounded-2xl border text-center transition-all flex items-center justify-center gap-2 ${
                      isSelected
                        ? 'border-orange-500 bg-orange-50/70 font-black text-orange-700 shadow-sm'
                        : 'border-slate-200/80 text-slate-700 hover:bg-slate-50 font-bold text-xs'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span className="text-xs">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Cuisine Preference */}
          <div className="space-y-3">
            <label className="text-xs sm:text-sm font-black text-slate-900 flex items-center gap-2">
              <Utensils size={16} className="text-orange-500" />
              <span>Preferred Cuisine Style</span>
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {CUISINE_OPTIONS.map((item) => {
                const isSelected = cuisine === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCuisine(item.id)}
                    className={`py-2.5 px-3 rounded-2xl border text-xs font-bold transition-all flex items-center gap-2 ${
                      isSelected
                        ? 'border-orange-500 bg-orange-50 text-orange-700 font-black shadow-sm'
                        : 'border-slate-200/80 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Spice Level & Meal Type in 2 cols */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
            {/* Spice Level */}
            <div className="space-y-2.5">
              <label className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                <Flame size={15} className="text-rose-500" />
                <span>Spice Tolerance</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {SPICE_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSpiceLevel(item.id)}
                    className={`py-2 px-2.5 rounded-xl border text-[11px] font-bold transition-all flex items-center gap-1.5 ${
                      spiceLevel === item.id
                        ? 'border-rose-500 bg-rose-50 text-rose-700 font-black'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Meal Type */}
            <div className="space-y-2.5">
              <label className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                <Clock size={15} className="text-blue-500" />
                <span>Meal Type</span>
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {MEAL_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMealType(item.id)}
                    className={`py-2 px-1.5 rounded-xl border text-[11px] font-bold transition-all text-center ${
                      mealType === item.id
                        ? 'border-blue-500 bg-blue-50 text-blue-700 font-black'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{item.icon} {item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action CTA */}
          <div className="pt-4">
            <button
              type="button"
              onClick={handleGetRecommendations}
              disabled={loading}
              className="w-full py-4 sm:py-5 bg-gradient-to-r from-purple-600 via-orange-500 to-amber-500 hover:from-purple-700 hover:via-orange-600 hover:to-amber-600 text-white font-black text-sm sm:text-base rounded-2xl shadow-xl shadow-orange-500/25 transition-all hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-2.5 disabled:opacity-50"
            >
              <Sparkles size={20} className="fill-white" />
              <span>{loading ? 'Analyzing Menus with AI...' : 'Find My Perfect Dishes'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Loading Skeletons */}
      {loading && (
        <div className="space-y-6">
          <div className="text-center space-y-2 py-4">
            <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-600 rounded-full animate-spin mx-auto" />
            <p className="text-sm font-black text-slate-800">Scoring database dishes...</p>
            <p className="text-xs text-slate-500">Matching criteria against {mood.toLowerCase()} mood and ${budget} budget.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <DishCardSkeleton key={n} />
            ))}
          </div>
        </div>
      )}

      {/* Recommendations Results Deck */}
      {recommendations && (
        <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-slate-100 shadow-subtle">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-black text-slate-900">
                  {recommendations.length} Recommended Matches
                </span>
                <span className="px-2.5 py-0.5 bg-purple-100 text-purple-900 text-xs font-black rounded-full">
                  AI Tailored
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Filtered for ${budget} max • {mood.toLowerCase()} mood • {cuisine !== 'ANY' ? cuisine : 'All cuisines'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setRecommendations(null)}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5 self-start sm:self-auto"
            >
              <RotateCcw size={14} />
              <span>Modify Preferences</span>
            </button>
          </div>

          {recommendations.length === 0 ? (
            <EmptyState
              icon="🪄"
              title="No exact dish matches found"
              description="Try expanding your budget or setting your cuisine to 'Any' to discover more dishes."
              actionLabel="Try Again"
              onActionClick={() => setRecommendations(null)}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommendations.map((dish) => {
                const isAdded = addedItemIds.includes(dish.id);

                return (
                  <div
                    key={dish.id}
                    className="bg-white rounded-3xl border border-slate-100/90 shadow-subtle hover:shadow-elevated transition-all p-5 sm:p-6 flex flex-col justify-between space-y-4 relative overflow-hidden"
                  >
                    {/* Match percentage Ribbon */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-3 h-3 rounded-full ${
                            dish.is_veg ? 'bg-emerald-500' : 'bg-rose-500'
                          }`}
                          title={dish.is_veg ? 'Vegetarian' : 'Non-Vegetarian'}
                        />
                        <span className="text-xs font-bold text-slate-500">
                          {dish.restaurant?.name}
                        </span>
                      </div>

                      <span className="px-3 py-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black text-xs rounded-full shadow-sm flex items-center gap-1">
                        <Sparkles size={11} className="fill-white" />
                        <span>{dish.match_percentage}% Match</span>
                      </span>
                    </div>

                    {/* Dish Preview */}
                    <div className="flex gap-4 items-start">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base sm:text-lg font-black text-slate-900">
                          {dish.name}
                        </h3>
                        <p className="text-sm font-black text-slate-900 mt-0.5">
                          ${Number(dish.price).toFixed(2)}
                        </p>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                          {dish.description}
                        </p>
                      </div>

                      <img
                        src={dish.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300'}
                        alt={dish.name}
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover flex-shrink-0 shadow-sm"
                      />
                    </div>

                    {/* AI Reasoning Box */}
                    <div className="p-3.5 bg-gradient-to-r from-purple-50 to-orange-50/50 rounded-2xl border border-purple-100 text-xs text-slate-700 leading-relaxed">
                      <div className="flex items-center gap-1.5 text-purple-900 font-extrabold text-[11px] uppercase tracking-wider mb-1">
                        <Sparkles size={12} className="text-purple-600" />
                        <span>Why this fits you</span>
                      </div>
                      <p className="italic text-slate-800 text-[11px]">{dish.ai_reasoning}</p>
                    </div>

                    {/* Footer Actions */}
                    <div className="pt-2 flex items-center justify-between border-t border-slate-100 gap-3">
                      <Link
                        to={`/restaurant/${dish.restaurant?.id}`}
                        className="text-xs font-bold text-slate-600 hover:text-orange-600 flex items-center gap-1"
                      >
                        <Store size={14} />
                        <span>View Store</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleAddDish(dish)}
                        className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
                          isAdded
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'bg-orange-500 hover:bg-orange-600 text-white shadow-md shadow-orange-500/20 active:scale-95'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check size={14} />
                            <span>Added to Basket</span>
                          </>
                        ) : (
                          <>
                            <Plus size={14} />
                            <span>Add to Basket</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
