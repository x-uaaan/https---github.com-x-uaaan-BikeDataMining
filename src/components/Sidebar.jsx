import React, { useState } from 'react';
import GlassCard from './GlassCard';

const Sidebar = ({ categories, selectedCategory, onCategorySelect }) => {
  const [expandedCategory, setExpandedCategory] = useState(null);

  const toggleCategory = (categoryName) => {
    setExpandedCategory(expandedCategory === categoryName ? null : categoryName);
  };

  return (
    <GlassCard className="w-64">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
        Categories
      </h2>
      <div className="space-y-2">
        {categories.map((category) => (
          <div key={category.name}>
            <button
              onClick={() => toggleCategory(category.name)}
              className={`w-full text-left px-4 py-2 rounded-lg transition-all flex items-center justify-between ${
                selectedCategory === category.name
                  ? 'bg-white/40 dark:bg-white/20 font-semibold'
                  : 'hover:bg-white/20 dark:hover:bg-white/10'
              }`}
            >
              <span className="text-gray-700 dark:text-gray-300">{category.name}</span>
              <span className="text-gray-500">
                {expandedCategory === category.name ? '−' : '+'}
              </span>
            </button>
            {expandedCategory === category.name && category.subcategories && (
              <div className="ml-4 mt-2 space-y-1">
                {category.subcategories.map((subcat) => (
                  <button
                    key={subcat}
                    onClick={() => onCategorySelect(subcat)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-all text-sm ${
                      selectedCategory === subcat
                        ? 'bg-white/30 dark:bg-white/15 font-medium'
                        : 'hover:bg-white/15 dark:hover:bg-white/5 text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    {subcat}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </GlassCard>
  );
};

export default Sidebar;


