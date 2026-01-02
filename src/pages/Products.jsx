import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [selectedType, setSelectedType] = useState('bikes');
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = [
    {
      name: 'Bikes',
      subcategories: ['Mountain', 'Road', 'Hybrid', 'Electric']
    },
    {
      name: 'Accessories',
      subcategories: ['Helmets', 'Locks', 'Lights', 'Bags', 'Tools']
    }
  ];

  const bikes = [
    {
      id: 1,
      name: 'Mountain Pro X1',
      description: 'Premium mountain bike with full suspension and advanced gear system',
      price: 1299,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
      category: 'Mountain'
    },
    {
      id: 2,
      name: 'Road Racer Elite',
      description: 'Lightweight road bike perfect for speed and performance',
      price: 1599,
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=400&fit=crop',
      category: 'Road'
    },
    {
      id: 3,
      name: 'Hybrid Commuter',
      description: 'Versatile hybrid bike for city and trail riding',
      price: 899,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
      category: 'Hybrid'
    },
    {
      id: 4,
      name: 'E-Bike Power',
      description: 'Electric bike with long battery life and powerful motor',
      price: 2299,
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=400&fit=crop',
      category: 'Electric'
    },
    {
      id: 5,
      name: 'Mountain Trail Blazer',
      description: 'Durable mountain bike built for rough terrains',
      price: 1099,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
      category: 'Mountain'
    },
    {
      id: 6,
      name: 'Road Speedster',
      description: 'High-performance road bike for racing enthusiasts',
      price: 1899,
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=400&fit=crop',
      category: 'Road'
    }
  ];

  const accessories = [
    {
      id: 1,
      name: 'Premium Helmet',
      description: 'Safety-certified helmet with ventilation system',
      price: 89,
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=400&fit=crop',
      category: 'Helmets'
    },
    {
      id: 2,
      name: 'U-Lock Pro',
      description: 'Heavy-duty U-lock with anti-theft protection',
      price: 49,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
      category: 'Locks'
    },
    {
      id: 3,
      name: 'LED Bike Light Set',
      description: 'Bright LED lights for front and rear visibility',
      price: 35,
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=400&fit=crop',
      category: 'Lights'
    },
    {
      id: 4,
      name: 'Waterproof Pannier',
      description: 'Spacious bike bag with waterproof material',
      price: 79,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
      category: 'Bags'
    },
    {
      id: 5,
      name: 'Multi-Tool Kit',
      description: 'Complete toolkit for bike maintenance and repairs',
      price: 29,
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=400&fit=crop',
      category: 'Tools'
    },
    {
      id: 6,
      name: 'Aero Helmet',
      description: 'Aerodynamic helmet for speed and style',
      price: 129,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
      category: 'Helmets'
    }
  ];

  const products = selectedType === 'bikes' ? bikes : accessories;
  const filteredProducts = selectedCategory 
    ? products.filter(p => p.category === selectedCategory)
    : products;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex gap-8">
        {/* Sidebar */}
        <Sidebar 
          categories={categories}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
        />

        {/* Main Content */}
        <div className="flex-1">
          {/* Type Toggle */}
          <div className="glass-card mb-6">
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setSelectedType('bikes');
                  setSelectedCategory(null);
                }}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                  selectedType === 'bikes'
                    ? 'bg-white/40 dark:bg-white/20'
                    : 'hover:bg-white/20 dark:hover:bg-white/10'
                }`}
              >
                Bikes
              </button>
              <button
                onClick={() => {
                  setSelectedType('accessories');
                  setSelectedCategory(null);
                }}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                  selectedType === 'accessories'
                    ? 'bg-white/40 dark:bg-white/20'
                    : 'hover:bg-white/20 dark:hover:bg-white/10'
                }`}
              >
                Accessories
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              {selectedCategory || selectedType === 'bikes' ? 'Bikes' : 'Accessories'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;


