import React from 'react';

export const Skeleton = ({ className = '', ...props }) => {
  return (
    <div
      className={`animate-pulse bg-slate-200/80 rounded-2xl ${className}`}
      {...props}
    />
  );
};

export const RestaurantCardSkeleton = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-4 space-y-4 shadow-subtle">
      {/* Image skeleton */}
      <Skeleton className="h-48 w-full rounded-2xl" />
      
      {/* Content */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-2/3 rounded-lg" />
          <Skeleton className="h-5 w-12 rounded-lg" />
        </div>
        
        <div className="flex gap-2">
          <Skeleton className="h-4 w-16 rounded-md" />
          <Skeleton className="h-4 w-20 rounded-md" />
          <Skeleton className="h-4 w-14 rounded-md" />
        </div>
        
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <Skeleton className="h-4 w-28 rounded-md" />
          <Skeleton className="h-4 w-20 rounded-md" />
        </div>
      </div>
    </div>
  );
};

export const DishCardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-4 flex justify-between gap-4 shadow-sm">
      <div className="flex-1 space-y-2.5">
        <Skeleton className="h-4 w-12 rounded" />
        <Skeleton className="h-5 w-3/4 rounded-lg" />
        <Skeleton className="h-4 w-16 rounded" />
        <Skeleton className="h-3 w-full rounded" />
        <Skeleton className="h-3 w-4/5 rounded" />
      </div>
      <div className="flex-shrink-0 flex flex-col items-center">
        <Skeleton className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl" />
        <Skeleton className="w-16 h-7 rounded-xl -mt-3.5 z-10" />
      </div>
    </div>
  );
};

export const DetailHeroSkeleton = () => {
  return (
    <div className="bg-slate-900 text-white p-8 sm:p-12 rounded-b-3xl space-y-4 animate-pulse">
      <Skeleton className="h-6 w-32 bg-slate-800 rounded-lg" />
      <Skeleton className="h-10 w-2/3 sm:w-1/2 bg-slate-800 rounded-xl" />
      <Skeleton className="h-4 w-3/4 sm:w-1/3 bg-slate-800 rounded-md" />
      <div className="flex gap-4 pt-4">
        <Skeleton className="h-8 w-28 bg-slate-800 rounded-xl" />
        <Skeleton className="h-8 w-36 bg-slate-800 rounded-xl" />
      </div>
    </div>
  );
};
