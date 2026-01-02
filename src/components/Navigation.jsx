import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();
  const isRetailer = location.pathname.startsWith('/retailer');

  return (
    <nav className="glass sticky top-0 z-50 mx-4 mt-4 rounded-2xl px-6 py-4 backdrop-blur-2xl">
      <div className="flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-gray-800 dark:text-white hover:opacity-80 transition-opacity">
          🚴 Bike Store
        </Link>
        
        <div className="flex gap-4">
          {!isRetailer ? (
            <>
              <Link 
                to="/" 
                className={`px-4 py-2 rounded-lg transition-all text-gray-700 dark:text-gray-200 ${
                  location.pathname === '/' 
                    ? 'bg-white/40 dark:bg-white/20 font-semibold' 
                    : 'hover:bg-white/20 dark:hover:bg-white/10'
                }`}
              >
                Home
              </Link>
              <Link 
                to="/products" 
                className={`px-4 py-2 rounded-lg transition-all text-gray-700 dark:text-gray-200 ${
                  location.pathname === '/products' 
                    ? 'bg-white/40 dark:bg-white/20 font-semibold' 
                    : 'hover:bg-white/20 dark:hover:bg-white/10'
                }`}
              >
                Products
              </Link>
              <Link 
                to="/cart" 
                className={`px-4 py-2 rounded-lg transition-all text-gray-700 dark:text-gray-200 ${
                  location.pathname === '/cart' 
                    ? 'bg-white/40 dark:bg-white/20 font-semibold' 
                    : 'hover:bg-white/20 dark:hover:bg-white/10'
                }`}
              >
                Cart
              </Link>
            </>
          ) : (
            <>
              <Link 
                to="/retailer/promotions" 
                className={`px-4 py-2 rounded-lg transition-all text-gray-700 dark:text-gray-200 ${
                  location.pathname === '/retailer/promotions' 
                    ? 'bg-white/40 dark:bg-white/20 font-semibold' 
                    : 'hover:bg-white/20 dark:hover:bg-white/10'
                }`}
              >
                Promotions
              </Link>
              <Link 
                to="/retailer/predictions" 
                className={`px-4 py-2 rounded-lg transition-all text-gray-700 dark:text-gray-200 ${
                  location.pathname === '/retailer/predictions' 
                    ? 'bg-white/40 dark:bg-white/20 font-semibold' 
                    : 'hover:bg-white/20 dark:hover:bg-white/10'
                }`}
              >
                Predictions
              </Link>
            </>
          )}
          
          <Link 
            to={isRetailer ? "/" : "/retailer/promotions"} 
            className="px-4 py-2 rounded-lg hover:bg-white/20 dark:hover:bg-white/10 transition-all text-gray-700 dark:text-gray-200"
          >
            {isRetailer ? 'Customer View' : 'Retailer View'}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

