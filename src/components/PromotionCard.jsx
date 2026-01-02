import React from 'react';
import GlassCard from './GlassCard';

const PromotionCard = ({ promotion }) => {
  return (
    <GlassCard className="cursor-pointer">
      <div className="relative h-48 mb-4 rounded-xl overflow-hidden group">
        <img 
          src={promotion.image} 
          alt={promotion.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {promotion.discount}% OFF
        </div>
      </div>
      <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
        {promotion.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
        {promotion.description}
      </p>
      <div className="text-xs text-gray-500 dark:text-gray-400">
        Valid until {promotion.endDate}
      </div>
    </GlassCard>
  );
};

export default PromotionCard;

