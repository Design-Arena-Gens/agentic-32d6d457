'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { ShoppingBag, Users, TrendingUp, Award } from 'lucide-react';

export default function PlatformComparison() {
  const platformData = [
    {
      platform: 'Etsy',
      avgSales: 45000,
      avgPrice: 6.99,
      conversionRate: 4.8,
      totalListings: 2800000,
      competitionLevel: 85,
      sellerCount: 450000,
      fees: 8.5,
      topCategories: ['Nursery', 'Quotes', 'Botanical'],
      pros: ['Huge marketplace', 'Built-in traffic', 'Easy setup'],
      cons: ['High competition', 'Fee structure', 'Algorithm changes']
    },
    {
      platform: 'Creative Market',
      avgSales: 12000,
      avgPrice: 9.50,
      conversionRate: 3.2,
      totalListings: 850000,
      competitionLevel: 55,
      sellerCount: 85000,
      fees: 30,
      topCategories: ['Abstract', 'Typography', 'Watercolor'],
      pros: ['Higher prices', 'Professional buyers', 'Design community'],
      cons: ['Higher fees', 'Smaller market', 'Review process']
    },
    {
      platform: 'Redbubble',
      avgSales: 8500,
      avgPrice: 5.00,
      conversionRate: 2.8,
      totalListings: 1500000,
      competitionLevel: 70,
      sellerCount: 320000,
      fees: 15,
      topCategories: ['Pop Culture', 'Quotes', 'Abstract'],
      pros: ['Print-on-demand', 'No inventory', 'Global reach'],
      cons: ['Lower margins', 'Less control', 'Commodity pricing']
    },
    {
      platform: 'Design Bundles',
      avgSales: 9800,
      avgPrice: 7.50,
      conversionRate: 3.9,
      totalListings: 620000,
      competitionLevel: 45,
      sellerCount: 52000,
      fees: 25,
      topCategories: ['Craft Templates', 'SVG Files', 'Clipart'],
      pros: ['Lower competition', 'Bundle sales', 'Loyal customers'],
      cons: ['Smaller audience', 'Niche focus', 'Marketing needed']
    },
    {
      platform: 'Society6',
      avgSales: 6200,
      avgPrice: 8.00,
      conversionRate: 2.5,
      totalListings: 980000,
      competitionLevel: 60,
      sellerCount: 180000,
      fees: 10,
      topCategories: ['Abstract', 'Nature', 'Geometric'],
      pros: ['Curated feel', 'Multiple products', 'Artist-friendly'],
      cons: ['Slower growth', 'Limited control', 'Market saturation']
    }
  ];

  const monthlyTrends = [
    { month: 'Jan', etsy: 52000, creativeMarket: 14000, redbubble: 9500 },
    { month: 'Feb', etsy: 48000, creativeMarket: 13200, redbubble: 8800 },
    { month: 'Mar', etsy: 51000, creativeMarket: 13800, redbubble: 9200 },
    { month: 'Apr', etsy: 49000, creativeMarket: 13500, redbubble: 9000 },
    { month: 'May', etsy: 46000, creativeMarket: 12800, redbubble: 8600 },
    { month: 'Jun', etsy: 44000, creativeMarket: 12200, redbubble: 8200 },
    { month: 'Jul', etsy: 42000, creativeMarket: 11800, redbubble: 7900 },
    { month: 'Aug', etsy: 45000, creativeMarket: 12500, redbubble: 8400 },
    { month: 'Sep', etsy: 53000, creativeMarket: 14500, redbubble: 9800 },
    { month: 'Oct', etsy: 56000, creativeMarket: 15200, redbubble: 10200 },
    { month: 'Nov', etsy: 62000, creativeMarket: 16800, redbubble: 11500 },
    { month: 'Dec', etsy: 68000, creativeMarket: 18500, redbubble: 12800 }
  ];

  const salesComparisonData = platformData.map(p => ({
    name: p.platform,
    'Avg Monthly Sales': p.avgSales,
    'Avg Price': p.avgPrice * 1000
  }));

  const competitionData = platformData.map(p => ({
    name: p.platform,
    'Competition Level': p.competitionLevel,
    'Conversion Rate': p.conversionRate * 10
  }));

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl p-6 text-white shadow-xl">
          <ShoppingBag className="w-12 h-12 mb-4 opacity-80" />
          <h3 className="text-3xl font-bold mb-2">5+</h3>
          <p className="text-purple-100">Major Platforms Analyzed</p>
        </div>
        <div className="bg-gradient-to-br from-pink-500 to-pink-700 rounded-2xl p-6 text-white shadow-xl">
          <Users className="w-12 h-12 mb-4 opacity-80" />
          <h3 className="text-3xl font-bold mb-2">1.1M+</h3>
          <p className="text-pink-100">Active Sellers Tracked</p>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-6 text-white shadow-xl">
          <Award className="w-12 h-12 mb-4 opacity-80" />
          <h3 className="text-3xl font-bold mb-2">$6.99</h3>
          <p className="text-blue-100">Average Sale Price</p>
        </div>
      </div>

      {/* Sales Comparison Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center">
          <BarChart className="w-6 h-6 mr-2 text-purple-600" />
          Platform Sales Comparison
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={salesComparisonData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Avg Monthly Sales" fill="#8b5cf6" />
            <Bar dataKey="Avg Price" fill="#ec4899" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Monthly Trends */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center">
          <TrendingUp className="w-6 h-6 mr-2 text-purple-600" />
          Monthly Sales Trends
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyTrends}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="etsy" stroke="#8b5cf6" strokeWidth={2} />
            <Line type="monotone" dataKey="creativeMarket" stroke="#ec4899" strokeWidth={2} />
            <Line type="monotone" dataKey="redbubble" stroke="#3b82f6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
          Peak season: September - December (Holiday shopping surge)
        </p>
      </div>

      {/* Competition Analysis */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
          Competition vs Conversion Rate
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={competitionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Competition Level" fill="#f59e0b" />
            <Bar dataKey="Conversion Rate" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed Platform Analysis */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Detailed Platform Breakdown</h3>
        <div className="space-y-6">
          {platformData.map((platform, idx) => (
            <div key={idx} className="border-2 border-gray-200 dark:border-gray-700 rounded-xl p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{platform.platform}</h4>
                  <div className="flex flex-wrap gap-2">
                    {platform.topCategories.map((cat, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200 rounded-full text-xs font-semibold"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Competition</div>
                  <div className="text-2xl font-bold text-purple-600">{platform.competitionLevel}%</div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Avg Monthly Sales</div>
                  <div className="text-xl font-bold text-gray-800 dark:text-white">
                    {(platform.avgSales / 1000).toFixed(1)}k
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Avg Price</div>
                  <div className="text-xl font-bold text-gray-800 dark:text-white">${platform.avgPrice}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Conversion Rate</div>
                  <div className="text-xl font-bold text-gray-800 dark:text-white">{platform.conversionRate}%</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Platform Fees</div>
                  <div className="text-xl font-bold text-gray-800 dark:text-white">{platform.fees}%</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="text-sm font-semibold text-green-600 dark:text-green-400 mb-2">✓ Pros</h5>
                  <ul className="space-y-1">
                    {platform.pros.map((pro, i) => (
                      <li key={i} className="text-sm text-gray-700 dark:text-gray-300">• {pro}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-red-600 dark:text-red-400 mb-2">✗ Cons</h5>
                  <ul className="space-y-1">
                    {platform.cons.map((con, i) => (
                      <li key={i} className="text-sm text-gray-700 dark:text-gray-300">• {con}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <strong>Market Size:</strong> {platform.totalListings.toLocaleString()} total listings from{' '}
                  {platform.sellerCount.toLocaleString()} sellers
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendation */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl shadow-xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-4">🎯 Recommended Strategy</h3>
        <div className="space-y-3 text-purple-50">
          <p className="text-lg">
            <strong>Best for Beginners:</strong> Start with Design Bundles (lower competition) or Etsy (high traffic)
          </p>
          <p className="text-lg">
            <strong>Best for Premium Pricing:</strong> Creative Market ($9.50 avg) with professional designs
          </p>
          <p className="text-lg">
            <strong>Best for Volume:</strong> Multi-platform approach - List on Etsy + Creative Market + Redbubble simultaneously
          </p>
          <p className="text-lg">
            <strong>Highest ROI:</strong> Focus on low-competition niches (Abstract Terracotta, Watercolor Landscapes) across all platforms
          </p>
        </div>
      </div>
    </div>
  );
}
