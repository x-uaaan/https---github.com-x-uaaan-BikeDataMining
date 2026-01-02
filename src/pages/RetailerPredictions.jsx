import React, { useState } from 'react';
import GlassCard from '../components/GlassCard';

const RetailerPredictions = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('quarter');

  const predictions = {
    quarter: {
      period: 'Next Quarter',
      predictedSales: 1250,
      predictedRevenue: 1625000,
      predictedProfit: 406250,
      growthRate: 12.5,
      currentSales: 1111,
      currentRevenue: 1444300,
      currentProfit: 361075
    },
    halfYear: {
      period: 'Next Half Year',
      predictedSales: 2850,
      predictedRevenue: 3705000,
      predictedProfit: 926250,
      growthRate: 15.2,
      currentSales: 2472,
      currentRevenue: 3213600,
      currentProfit: 803400
    },
    nextYear: {
      period: 'Next Year',
      predictedSales: 6200,
      predictedRevenue: 8060000,
      predictedProfit: 2015000,
      growthRate: 18.8,
      currentSales: 5220,
      currentRevenue: 6786000,
      currentProfit: 1696500
    }
  };

  const current = predictions[selectedPeriod];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-8">
        Sales & Profit Predictions
      </h1>

      {/* Period Selector */}
      <GlassCard className="mb-8">
        <div className="flex gap-4">
          <button
            onClick={() => setSelectedPeriod('quarter')}
            className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
              selectedPeriod === 'quarter'
                ? 'bg-white/40 dark:bg-white/20'
                : 'hover:bg-white/20 dark:hover:bg-white/10'
            }`}
          >
            Next Quarter
          </button>
          <button
            onClick={() => setSelectedPeriod('halfYear')}
            className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
              selectedPeriod === 'halfYear'
                ? 'bg-white/40 dark:bg-white/20'
                : 'hover:bg-white/20 dark:hover:bg-white/10'
            }`}
          >
            Next Half Year
          </button>
          <button
            onClick={() => setSelectedPeriod('nextYear')}
            className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
              selectedPeriod === 'nextYear'
                ? 'bg-white/40 dark:bg-white/20'
                : 'hover:bg-white/20 dark:hover:bg-white/10'
            }`}
          >
            Next Year
          </button>
        </div>
      </GlassCard>

      {/* Prediction Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard>
          <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">Predicted Sales</div>
          <div className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            {current.predictedSales.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Current: {current.currentSales.toLocaleString()}
          </div>
          <div className="text-sm text-green-600 dark:text-green-400 font-semibold mt-2">
            +{current.growthRate}% growth
          </div>
        </GlassCard>
        <GlassCard>
          <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">Predicted Revenue</div>
          <div className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            ${current.predictedRevenue.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Current: ${current.currentRevenue.toLocaleString()}
          </div>
          <div className="text-sm text-green-600 dark:text-green-400 font-semibold mt-2">
            +{current.growthRate}% growth
          </div>
        </GlassCard>
        <GlassCard>
          <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">Predicted Profit</div>
          <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
            ${current.predictedProfit.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Current: ${current.currentProfit.toLocaleString()}
          </div>
          <div className="text-sm text-green-600 dark:text-green-400 font-semibold mt-2">
            +{current.growthRate}% growth
          </div>
        </GlassCard>
      </div>

      {/* Comparison Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <GlassCard>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
            Sales Comparison
          </h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 dark:text-gray-300">Current Period</span>
                <span className="font-semibold text-gray-800 dark:text-white">
                  {current.currentSales.toLocaleString()}
                </span>
              </div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: '100%' }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 dark:text-gray-300">Predicted ({current.period})</span>
                <span className="font-semibold text-green-600 dark:text-green-400">
                  {current.predictedSales.toLocaleString()}
                </span>
              </div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-green-500 rounded-full"
                  style={{ width: `${(current.predictedSales / current.currentSales) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
            Profit Comparison
          </h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 dark:text-gray-300">Current Period</span>
                <span className="font-semibold text-gray-800 dark:text-white">
                  ${current.currentProfit.toLocaleString()}
                </span>
              </div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: '100%' }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 dark:text-gray-300">Predicted ({current.period})</span>
                <span className="font-semibold text-green-600 dark:text-green-400">
                  ${current.predictedProfit.toLocaleString()}
                </span>
              </div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-green-500 rounded-full"
                  style={{ width: `${(current.predictedProfit / current.currentProfit) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Growth Visualization */}
      <GlassCard>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
          Growth Trend
        </h2>
        <div className="h-64 flex items-end justify-center gap-8">
          <div className="flex flex-col items-center">
            <div className="w-16 bg-blue-500 rounded-t-lg mb-2" style={{ height: '60%' }} />
            <div className="text-sm text-gray-600 dark:text-gray-300">Current</div>
            <div className="text-xs font-semibold text-gray-800 dark:text-white">
              {current.currentSales}
            </div>
          </div>
          <div className="text-2xl text-gray-400">→</div>
          <div className="flex flex-col items-center">
            <div className="w-16 bg-green-500 rounded-t-lg mb-2" style={{ height: '100%' }} />
            <div className="text-sm text-gray-600 dark:text-gray-300">Predicted</div>
            <div className="text-xs font-semibold text-green-600 dark:text-green-400">
              {current.predictedSales}
            </div>
          </div>
        </div>
        <div className="text-center mt-4">
          <span className="text-lg font-semibold text-green-600 dark:text-green-400">
            Expected Growth: +{current.growthRate}%
          </span>
        </div>
      </GlassCard>
    </div>
  );
};

export default RetailerPredictions;


