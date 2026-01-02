import React from 'react';
import GlassCard from './GlassCard';

const ProductCard = ({ product }) => {
  return (
    <GlassCard className="cursor-pointer">
      <div className="relative h-64 mb-4 rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-700 group">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
        {product.name}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
        {product.description}
      </p>
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
          ${product.price}
        </span>
        <button className="glass-button text-sm">
          Add to Cart
        </button>
      </div>
    </GlassCard>
  );
};

export default ProductCard;

