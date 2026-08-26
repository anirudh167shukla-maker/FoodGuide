import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Bike, MapPin, Heart, Sparkles, Tag } from 'lucide-react';

export const RestaurantCard = ({ restaurant }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const {
    id,
    name,
    cuisine_type,
    image_url,
    avg_rating,
    total_reviews,
    delivery_fee,
    estimated_delivery_mins,
    city,
    is_open,
    price_tier = '$$',
    distance_km = (1.2 + (id * 0.7) % 4).toFixed(1), // Realistic dynamic distance
  } = restaurant;

  const cuisines = cuisine_type ? cuisine_type.split(',').map((c) => c.trim()) : [];
  const ratingNum = Number(avg_rating) || 0;

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  return (
    <Link
      to={`/restaurant/${id}`}
      className="group bg-white rounded-3xl border border-slate-100/90 shadow-subtle hover:shadow-elevated transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1 relative"
    >
      {/* Top Media Container */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-100">
        <img
          src={image_url || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600'}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />

        {/* Top Badges (Promo Ribbon / Status) */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <div className="flex items-center gap-1.5 flex-wrap">
            {!is_open ? (
              <span className="px-2.5 py-1 bg-rose-600/90 backdrop-blur-md text-white text-[11px] font-extrabold rounded-xl uppercase tracking-wider shadow-sm">
                Closed Now
              </span>
            ) : ratingNum >= 4.8 ? (
              <span className="px-2.5 py-1 bg-amber-500/95 backdrop-blur-md text-white text-[11px] font-extrabold rounded-xl flex items-center gap-1 shadow-sm">
                <Sparkles size={11} className="fill-white" />
                <span>Featured</span>
              </span>
            ) : Number(delivery_fee) === 0 ? (
              <span className="px-2.5 py-1 bg-emerald-600/95 backdrop-blur-md text-white text-[11px] font-extrabold rounded-xl flex items-center gap-1 shadow-sm">
                <Tag size={11} />
                <span>Free Delivery</span>
              </span>
            ) : null}
          </div>

          {/* Favorite Heart Button */}
          <button
            type="button"
            onClick={toggleFavorite}
            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all shadow-md active:scale-90 ${
              isFavorite
                ? 'bg-rose-500 text-white'
                : 'bg-white/80 hover:bg-white text-slate-700 hover:text-rose-500'
            }`}
            aria-label="Save to favorites"
          >
            <Heart size={16} className={isFavorite ? 'fill-white' : ''} />
          </button>
        </div>

        {/* Bottom Banner Stats (Delivery time, distance, price range) */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-bold">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-xl">
              <Clock size={13} className="text-orange-400" />
              <span>{estimated_delivery_mins || 30} mins</span>
            </div>

            <div className="flex items-center gap-1 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-xl">
              <MapPin size={12} className="text-amber-400" />
              <span>{distance_km} km</span>
            </div>
          </div>

          <span className="bg-slate-900/80 backdrop-blur-md px-2 py-1 rounded-xl text-[11px] text-slate-200">
            {price_tier}
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Title & Rating */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-extrabold text-slate-900 group-hover:text-orange-600 transition-colors line-clamp-1">
              {name}
            </h3>

            {/* Rating pill */}
            <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 font-extrabold text-xs px-2 py-0.5 rounded-lg border border-emerald-200/60 flex-shrink-0">
              <Star size={12} className="fill-emerald-600 text-emerald-600" />
              <span>{ratingNum > 0 ? ratingNum.toFixed(1) : 'New'}</span>
              {Number(total_reviews) > 0 && (
                <span className="text-[10px] text-emerald-700/70 font-medium">
                  ({total_reviews})
                </span>
              )}
            </div>
          </div>

          {/* Cuisines & City */}
          <div className="flex items-center gap-1.5 flex-wrap mt-1.5">
            <span className="text-xs text-slate-400 font-medium">{city} •</span>
            {cuisines.slice(0, 3).map((cuisine, idx) => (
              <span
                key={idx}
                className="text-[11px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md"
              >
                {cuisine}
              </span>
            ))}
          </div>
        </div>

        {/* Footer info: Delivery fee + CTA */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
          <div className="flex items-center gap-1.5 font-medium">
            <Bike size={14} className="text-slate-400" />
            <span>
              {Number(delivery_fee) === 0 ? (
                <span className="text-emerald-600 font-extrabold">Free Delivery</span>
              ) : (
                `$${Number(delivery_fee).toFixed(2)} delivery`
              )}
            </span>
          </div>

          <span className="text-orange-600 font-bold text-xs group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
            <span>Menu</span>
            <span>→</span>
          </span>
        </div>
      </div>
    </Link>
  );
};
