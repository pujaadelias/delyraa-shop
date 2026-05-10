import React from 'react';

const ProductSkeleton = () => {
  return (
    <div className="bg-white rounded-[2.5rem] p-4 shadow-soft border border-transparent animate-pulse h-full flex flex-col">
      <div className="relative aspect-square overflow-hidden rounded-[2rem] mb-6 bg-gray-200 flex-shrink-0"></div>
      <div className="px-2 space-y-3 flex-grow">
        <div className="flex space-x-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-3 h-3 bg-gray-200 rounded-full"></div>
          ))}
        </div>
        <div className="h-5 bg-gray-200 rounded-full w-3/4"></div>
        <div className="h-3 bg-gray-200 rounded-full w-1/2"></div>
        <div className="flex justify-between items-center mt-auto">
          <div className="h-6 bg-gray-200 rounded-full w-1/3"></div>
          <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default ProductSkeleton;
