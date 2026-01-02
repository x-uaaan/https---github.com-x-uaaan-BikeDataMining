import React from 'react';
import { Link } from 'react-router-dom';
import PromotionCard from '../components/PromotionCard';
import GlassCard from '../components/GlassCard';

const Home = () => {
  const promotions = [
    {
      id: 1,
      title: 'Summer Bike Sale',
      description: 'Get up to 30% off on all mountain bikes. Perfect for your next adventure!',
      discount: 30,
      endDate: '2024-08-31',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop'
    },
    {
      id: 2,
      title: 'Accessories Bundle',
      description: 'Buy any bike and get 20% off on all accessories. Helmets, locks, and more!',
      discount: 20,
      endDate: '2024-09-15',
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&h=400&fit=crop'
    },
    {
      id: 3,
      title: 'Electric Bike Special',
      description: 'Limited time offer on premium electric bikes. Eco-friendly and powerful!',
      discount: 25,
      endDate: '2024-09-30',
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&h=400&fit=crop'
    },
    {
      id: 4,
      title: 'Road Bike Collection',
      description: 'New collection of road bikes now available. Lightweight and fast!',
      discount: 15,
      endDate: '2024-10-15',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <GlassCard className="mb-12 text-center">
        <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
          Welcome to Bike Store
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
          Discover premium bikes and accessories for your next adventure
        </p>
        <Link to="/products" className="glass-button inline-block">
          Shop Now
        </Link>
      </GlassCard>

      {/* Promotions Section */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
          Current Promotions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {promotions.map((promotion) => (
            <PromotionCard key={promotion.id} promotion={promotion} />
          ))}
        </div>
      </div>

      {/* Featured Section */}
      <GlassCard>
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
          Why Choose Us?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-4xl mb-2">🚴</div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              Premium Quality
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Top brands and quality assurance
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-2">⚡</div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              Fast Delivery
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Quick and reliable shipping
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-2">🛡️</div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              Warranty Included
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Comprehensive warranty coverage
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

export default Home;


