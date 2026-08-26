import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CUISINES_DATA = [
  { id: 'All', name: 'All Cuisines', emoji: '✨', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200' },
  { id: 'Pizza', name: 'Pizza', emoji: '🍕', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200' },
  { id: 'Burgers', name: 'Burgers', emoji: '🍔', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200' },
  { id: 'Indian', name: 'Indian', emoji: '🍛', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200' },
  { id: 'Pasta', name: 'Pasta', emoji: '🍝', image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281691?w=200' },
  { id: 'Biryani', name: 'Biryani', emoji: '🥘', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200' },
  { id: 'Italian', name: 'Italian', emoji: '🧀', image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=200' },
  { id: 'Asian', name: 'Asian & Noodles', emoji: '🍜', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200' },
  { id: 'Desserts', name: 'Desserts & Sweets', emoji: '🍰', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=200' },
  { id: 'American', name: 'American', emoji: '🍟', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=200' },
];

export const CuisineSlider = ({ activeCuisine = 'All', onSelectCuisine }) => {
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -260 : 260;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleSelect = (cuisineId) => {
    if (onSelectCuisine) {
      onSelectCuisine(cuisineId);
    } else {
      if (cuisineId === 'All') navigate('/restaurants');
      else navigate(`/restaurants?cuisine=${cuisineId}`);
    }
  };

  return (
    <div className="relative group">
      {/* Left Scroll Button */}
      <button
        type="button"
        onClick={() => handleScroll('left')}
        className="hidden md:flex absolute -left-3.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white shadow-lg border border-slate-100 items-center justify-center text-slate-700 hover:text-orange-600 hover:scale-110 active:scale-95 transition-all"
        aria-label="Scroll left"
      >
        <ChevronLeft size={18} />
      </button>

      {/* Slider Container */}
      <div
        ref={scrollRef}
        className="flex items-center gap-3 sm:gap-4 overflow-x-auto scrollbar-none py-2 px-1 scroll-smooth"
      >
        {CUISINES_DATA.map((cuisine) => {
          const isActive = activeCuisine.toLowerCase() === cuisine.id.toLowerCase();
          return (
            <button
              key={cuisine.id}
              type="button"
              onClick={() => handleSelect(cuisine.id)}
              className={`flex-shrink-0 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/25 scale-[1.03]'
                  : 'bg-white text-slate-700 border-slate-200/80 hover:border-slate-300 hover:bg-slate-50 shadow-subtle'
              }`}
            >
              <span className="text-xl">{cuisine.emoji}</span>
              <span className="text-xs sm:text-sm font-bold tracking-tight whitespace-nowrap">
                {cuisine.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Scroll Button */}
      <button
        type="button"
        onClick={() => handleScroll('right')}
        className="hidden md:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white shadow-lg border border-slate-100 items-center justify-center text-slate-700 hover:text-orange-600 hover:scale-110 active:scale-95 transition-all"
        aria-label="Scroll right"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
};
