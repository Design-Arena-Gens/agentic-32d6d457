'use client';

import { useState } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Calendar, Flame } from 'lucide-react';

export default function TrendAnalyzer() {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('month');

  const trendingNiches = [
    {
      name: 'Dopamine Decor',
      growth: '+287%',
      trend: 'up',
      status: 'Rising Fast',
      keywords: ['colorful art', 'maximalist', 'happy colors'],
      peakMonths: ['Jan', 'Feb', 'Mar']
    },
    {
      name: 'Cottagecore Aesthetic',
      growth: '+156%',
      trend: 'up',
      status: 'Steady Growth',
      keywords: ['cottagecore', 'pastoral', 'vintage floral'],
      peakMonths: ['Apr', 'May', 'Jun']
    },
    {
      name: 'Dark Academia',
      growth: '+198%',
      trend: 'up',
      status: 'Rising Fast',
      keywords: ['dark academia', 'vintage books', 'moody aesthetic'],
      peakMonths: ['Sep', 'Oct', 'Nov']
    },
    {
      name: 'Grandmillennial Style',
      growth: '+124%',
      trend: 'up',
      status: 'Emerging',
      keywords: ['granny chic', 'traditional patterns', 'vintage inspired'],
      peakMonths: ['Year-round']
    },
    {
      name: 'Live Laugh Love',
      growth: '-42%',
      trend: 'down',
      status: 'Declining',
      keywords: ['live laugh love', 'basic quotes', 'farmhouse sayings'],
      peakMonths: ['Declining']
    }
  ];

  const yearlyData = [
    { month: 'Jan 24', dopamine: 45, cottagecore: 62, darkAcademia: 48, grandmillennial: 35 },
    { month: 'Feb 24', dopamine: 58, cottagecore: 68, darkAcademia: 52, grandmillennial: 38 },
    { month: 'Mar 24', dopamine: 72, cottagecore: 75, darkAcademia: 55, grandmillennial: 42 },
    { month: 'Apr 24', dopamine: 89, cottagecore: 88, darkAcademia: 58, grandmillennial: 46 },
    { month: 'May 24', dopamine: 105, cottagecore: 95, darkAcademia: 62, grandmillennial: 51 },
    { month: 'Jun 24', dopamine: 126, cottagecore: 102, darkAcademia: 68, grandmillennial: 56 },
    { month: 'Jul 24', dopamine: 142, cottagecore: 98, darkAcademia: 72, grandmillennial: 62 },
    { month: 'Aug 24', dopamine: 158, cottagecore: 95, darkAcademia: 85, grandmillennial: 68 },
    { month: 'Sep 24', dopamine: 168, cottagecore: 92, darkAcademia: 112, grandmillennial: 75 },
    { month: 'Oct 24', dopamine: 175, cottagecore: 88, darkAcademia: 138, grandmillennial: 82 },
    { month: 'Nov 24', dopamine: 182, cottagecore: 85, darkAcademia: 152, grandmillennial: 88 },
    { month: 'Dec 24', dopamine: 195, cottagecore: 82, darkAcademia: 165, grandmillennial: 95 }
  ];

  const seasonalData = [
    { season: 'Winter', nursery: 95, quotes: 88, botanical: 72, abstract: 85 },
    { season: 'Spring', nursery: 88, quotes: 75, botanical: 95, abstract: 82 },
    { season: 'Summer', nursery: 78, quotes: 68, botanical: 88, abstract: 90 },
    { season: 'Fall', nursery: 92, quotes: 82, botanical: 75, abstract: 95 }
  ];

  const upcomingTrends = [
    {
      name: 'AI-Generated Abstract',
      probability: 92,
      timeframe: '3-6 months',
      description: 'AI-assisted abstract art is gaining massive traction',
      estimatedROI: 'Very High'
    },
    {
      name: 'Maximalist Wallpaper',
      probability: 88,
      timeframe: '2-4 months',
      description: 'Bold, busy patterns for accent walls',
      estimatedROI: 'High'
    },
    {
      name: 'Sustainable Living Art',
      probability: 85,
      timeframe: '4-8 months',
      description: 'Eco-conscious themes and natural elements',
      estimatedROI: 'Medium-High'
    },
    {
      name: 'Nostalgic Y2K',
      probability: 79,
      timeframe: '6-12 months',
      description: 'Early 2000s aesthetic revival',
      estimatedROI: 'Medium'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Period Selector */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center">
            <TrendingUp className="w-6 h-6 mr-2 text-purple-600" />
            Trend Analysis Dashboard
          </h2>
          <div className="flex space-x-2">
            {(['week', 'month', 'year'] as const).map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  selectedPeriod === period
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Trending Niches Cards */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center">
          <Flame className="w-6 h-6 mr-2 text-orange-500" />
          Hot Trending Niches
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trendingNiches.map((niche, idx) => (
            <div
              key={idx}
              className={`border-2 rounded-xl p-4 ${
                niche.trend === 'up'
                  ? 'border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-900/20'
                  : 'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/20'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <h4 className="font-bold text-gray-800 dark:text-white">{niche.name}</h4>
                {niche.trend === 'up' ? (
                  <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-red-600 dark:text-red-400" />
                )}
              </div>
              <div className="space-y-2">
                <div
                  className={`text-2xl font-bold ${
                    niche.trend === 'up'
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {niche.growth}
                </div>
                <div
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    niche.status === 'Rising Fast'
                      ? 'bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-200'
                      : niche.status === 'Steady Growth'
                      ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200'
                      : niche.status === 'Emerging'
                      ? 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {niche.status}
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {niche.keywords.map((keyword, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded text-xs"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
                <div className="flex items-center text-xs text-gray-600 dark:text-gray-400 mt-2">
                  <Calendar className="w-3 h-3 mr-1" />
                  Peak: {niche.peakMonths.join(', ')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Yearly Trend Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
          12-Month Growth Trajectory
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={yearlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="dopamine" stroke="#ec4899" strokeWidth={3} name="Dopamine Decor" />
            <Line type="monotone" dataKey="cottagecore" stroke="#10b981" strokeWidth={3} name="Cottagecore" />
            <Line type="monotone" dataKey="darkAcademia" stroke="#8b5cf6" strokeWidth={3} name="Dark Academia" />
            <Line type="monotone" dataKey="grandmillennial" stroke="#f59e0b" strokeWidth={3} name="Grandmillennial" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Seasonal Analysis */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
          Seasonal Performance Analysis
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={seasonalData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="season" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="nursery" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
            <Area type="monotone" dataKey="quotes" stackId="1" stroke="#ec4899" fill="#ec4899" fillOpacity={0.6} />
            <Area type="monotone" dataKey="botanical" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
            <Area type="monotone" dataKey="abstract" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} />
          </AreaChart>
        </ResponsiveContainer>
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
            <div className="font-semibold text-purple-600 dark:text-purple-300">Winter</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Nursery, Holiday</div>
          </div>
          <div className="text-center p-3 bg-green-50 dark:bg-green-900/30 rounded-lg">
            <div className="font-semibold text-green-600 dark:text-green-300">Spring</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Botanical, Refresh</div>
          </div>
          <div className="text-center p-3 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg">
            <div className="font-semibold text-yellow-600 dark:text-yellow-300">Summer</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Abstract, Minimal</div>
          </div>
          <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/30 rounded-lg">
            <div className="font-semibold text-orange-600 dark:text-orange-300">Fall</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Cozy, Warm tones</div>
          </div>
        </div>
      </div>

      {/* Upcoming Trends Prediction */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
          🔮 Predicted Upcoming Trends
        </h3>
        <div className="space-y-4">
          {upcomingTrends.map((trend, idx) => (
            <div key={idx} className="border-2 border-purple-200 dark:border-purple-700 rounded-xl p-5">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-1">{trend.name}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{trend.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-purple-600">{trend.probability}%</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Probability</div>
                </div>
              </div>
              <div className="flex justify-between items-center mt-4">
                <div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Timeframe: </span>
                  <span className="font-semibold text-gray-800 dark:text-white">{trend.timeframe}</span>
                </div>
                <div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">ROI: </span>
                  <span
                    className={`font-semibold ${
                      trend.estimatedROI === 'Very High'
                        ? 'text-green-600 dark:text-green-400'
                        : trend.estimatedROI === 'High'
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-orange-600 dark:text-orange-400'
                    }`}
                  >
                    {trend.estimatedROI}
                  </span>
                </div>
              </div>
              <div className="mt-3 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full"
                  style={{ width: `${trend.probability}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actionable Insights */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-4">💡 Action Plan Based on Trends</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-bold text-lg mb-3">Immediate Actions (This Month)</h4>
            <ul className="space-y-2 text-blue-50">
              <li>✓ Create 10-15 Dopamine Decor designs (highest growth)</li>
              <li>✓ Launch Dark Academia collection (seasonal peak)</li>
              <li>✓ Optimize listings with trending keywords</li>
              <li>✓ Test AI-generated abstract designs</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3">Strategic Focus (Next 3-6 Months)</h4>
            <ul className="space-y-2 text-blue-50">
              <li>✓ Build Maximalist Wallpaper portfolio</li>
              <li>✓ Develop Sustainable Living themed series</li>
              <li>✓ Phase out declining niches (save resources)</li>
              <li>✓ Position early in Y2K nostalgia trend</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
