import React from 'react';
import { Link } from 'react-router-dom';
import GlassCard from '../components/GlassCard';

const Cart = () => {
  const cartItem = {
    id: 1,
    name: 'Mountain Pro X1',
    description: 'Premium mountain bike with full suspension',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    quantity: 1
  };

  const suggestedAccessories = [
    {
      id: 1,
      name: 'Premium Helmet',
      description: 'Safety-certified helmet with ventilation system',
      price: 89,
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=400&fit=crop',
      popularity: '92% of customers add this'
    },
    {
      id: 2,
      name: 'U-Lock Pro',
      description: 'Heavy-duty U-lock with anti-theft protection',
      price: 49,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
      popularity: '78% of customers add this'
    },
    {
      id: 3,
      name: 'LED Bike Light Set',
      description: 'Bright LED lights for front and rear visibility',
      price: 35,
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=400&fit=crop',
      popularity: '65% of customers add this'
    },
    {
      id: 4,
      name: 'Waterproof Pannier',
      description: 'Spacious bike bag with waterproof material',
      price: 79,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
      popularity: '58% of customers add this'
    },
    {
      id: 5,
      name: 'Multi-Tool Kit',
      description: 'Complete toolkit for bike maintenance',
      price: 29,
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=400&fit=crop',
      popularity: '45% of customers add this'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-8">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Summary */}
        <div className="lg:col-span-1">
          <GlassCard>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              Cart Summary
            </h2>
            
            <div className="mb-6">
              <div className="flex gap-4 mb-4">
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-700">
                  <img 
                    src={cartItem.image} 
                    alt={cartItem.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 dark:text-white mb-1">
                    {cartItem.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    Quantity: {cartItem.quantity}
                  </p>
                  <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                    ${cartItem.price}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/20 pt-4 mb-4">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 dark:text-gray-300">Subtotal</span>
                <span className="text-gray-800 dark:text-white font-semibold">
                  ${cartItem.price}
                </span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 dark:text-gray-300">Shipping</span>
                <span className="text-gray-800 dark:text-white font-semibold">
                  $29
                </span>
              </div>
              <div className="flex justify-between text-xl font-bold pt-4 border-t border-white/20">
                <span className="text-gray-800 dark:text-white">Total</span>
                <span className="text-blue-600 dark:text-blue-400">
                  ${cartItem.price + 29}
                </span>
              </div>
            </div>

            <button className="glass-button w-full mb-4">
              Proceed to Checkout
            </button>
            <Link to="/products" className="block text-center text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white">
              Continue Shopping
            </Link>
          </GlassCard>
        </div>

        {/* Suggested Accessories */}
        <div className="lg:col-span-2">
          <GlassCard>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              Recommended Accessories
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Most customers add these accessories after purchasing a bike
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {suggestedAccessories.map((accessory) => (
                <div key={accessory.id} className="glass-card">
                  <div className="flex gap-4">
                    <div className="w-32 h-32 rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-700 flex-shrink-0">
                      <img 
                        src={accessory.image} 
                        alt={accessory.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 dark:text-white mb-1">
                        {accessory.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2 line-clamp-2">
                        {accessory.description}
                      </p>
                      <p className="text-xs text-blue-600 dark:text-blue-400 mb-2 font-medium">
                        {accessory.popularity}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                          ${accessory.price}
                        </span>
                        <button className="glass-button text-sm">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Cart;

