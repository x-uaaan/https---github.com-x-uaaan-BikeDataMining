import React from 'react';
import GlassCard from '../components/GlassCard';

const RetailerPromotions = () => {
  const promotions = [
    {
      id: 1,
      title: 'Summer Bike Sale',
      discount: 30,
      startDate: '2024-06-01',
      endDate: '2024-08-31',
      sales: 245,
      revenue: 318255,
      profit: 95476.5,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Accessories Bundle',
      discount: 20,
      startDate: '2024-07-01',
      endDate: '2024-09-15',
      sales: 189,
      revenue: 14175,
      profit: 4252.5,
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'Electric Bike Special',
      discount: 25,
      startDate: '2024-08-01',
      endDate: '2024-09-30',
      sales: 156,
      revenue: 358644,
      profit: 89661,
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      title: 'Road Bike Collection',
      discount: 15,
      startDate: '2024-09-01',
      endDate: '2024-10-15',
      sales: 98,
      revenue: 155862,
      profit: 38965.5,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop'
    }
  ];

  const totalSales = promotions.reduce((sum, p) => sum + p.sales, 0);
  const totalRevenue = promotions.reduce((sum, p) => sum + p.revenue, 0);
  const totalProfit = promotions.reduce((sum, p) => sum + p.profit, 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-8">
        Promotion Analytics
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard>
          <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">Total Sales</div>
          <div className="text-3xl font-bold text-gray-800 dark:text-white">
            {totalSales.toLocaleString()}
          </div>
        </GlassCard>
        <GlassCard>
          <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">Total Revenue</div>
          <div className="text-3xl font-bold text-gray-800 dark:text-white">
            ${totalRevenue.toLocaleString()}
          </div>
        </GlassCard>
        <GlassCard>
          <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">Total Profit</div>
          <div className="text-3xl font-bold text-green-600 dark:text-green-400">
            ${totalProfit.toLocaleString()}
          </div>
        </GlassCard>
      </div>

      {/* Promotion Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {promotions.map((promotion) => (
          <GlassCard key={promotion.id}>
            <div className="relative h-48 mb-4 rounded-xl overflow-hidden">
              <img 
                src={promotion.image} 
                alt={promotion.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {promotion.discount}% OFF
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
              {promotion.title}
            </h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-sm text-gray-600 dark:text-gray-300 mb-1">Sales</div>
                <div className="text-xl font-semibold text-gray-800 dark:text-white">
                  {promotion.sales}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600 dark:text-gray-300 mb-1">Revenue</div>
                <div className="text-xl font-semibold text-gray-800 dark:text-white">
                  ${promotion.revenue.toLocaleString()}
                </div>
              </div>
            </div>
            <div className="border-t border-white/20 pt-4">
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-300 mb-1">Profit</div>
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                    ${promotion.profit.toLocaleString()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600 dark:text-gray-300 mb-1">Period</div>
                  <div className="text-sm text-gray-800 dark:text-white">
                    {promotion.startDate} to {promotion.endDate}
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Chart Visualization (Static) */}
      <GlassCard>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
          Sales Overview
        </h2>
        <div className="h-64 flex items-end justify-between gap-4">
          {promotions.map((promotion, index) => (
            <div key={promotion.id} className="flex-1 flex flex-col items-center">
              <div 
                className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg mb-2 transition-all hover:opacity-80"
                style={{ height: `${(promotion.sales / totalSales) * 100}%` }}
              />
              <div className="text-xs text-gray-600 dark:text-gray-300 text-center">
                {promotion.title.split(' ')[0]}
              </div>
              <div className="text-xs font-semibold text-gray-800 dark:text-white">
                {promotion.sales}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default RetailerPromotions;


