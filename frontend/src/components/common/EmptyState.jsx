import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, ShoppingBag, MapPin, Utensils, RotateCcw } from 'lucide-react';

export const EmptyState = ({
  icon = '🔍',
  title = 'No results found',
  description = 'We could not find anything matching your criteria. Try adjusting your filters or search terms.',
  actionLabel = 'Explore Restaurants',
  actionTo = '/restaurants',
  onActionClick,
  className = '',
}) => {
  return (
    <div
      className={`bg-white rounded-3xl border border-slate-100/80 p-8 sm:p-14 text-center shadow-subtle max-w-lg mx-auto space-y-4 ${className}`}
    >
      <div className="w-20 h-20 bg-orange-50 text-orange-600 rounded-3xl flex items-center justify-center text-4xl mx-auto shadow-inner">
        {icon}
      </div>

      <div className="space-y-1.5">
        <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">{title}</h3>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
          {description}
        </p>
      </div>

      {(actionTo || onActionClick) && (
        <div className="pt-2">
          {onActionClick ? (
            <button
              onClick={onActionClick}
              className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md shadow-orange-500/20 transition-all hover:scale-105 active:scale-95"
            >
              <RotateCcw size={15} />
              <span>{actionLabel}</span>
            </button>
          ) : (
            <Link
              to={actionTo}
              className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md shadow-orange-500/20 transition-all hover:scale-105 active:scale-95"
            >
              <span>{actionLabel}</span>
              <ArrowRight size={15} />
            </Link>
          )}
        </div>
      )}
    </div>
  );
};
