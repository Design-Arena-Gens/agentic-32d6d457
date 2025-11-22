'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, Users, DollarSign, Star, Eye, ShoppingCart, Target } from 'lucide-react';

interface Niche {
  id: string;
  name: string;
  category: string;
  searchVolume: number;
  competition: string;
  avgPrice: number;
  conversionRate: number;
  salesPotential: number;
  trending: boolean;
  platforms: {
    etsy: { sales: number; avgPrice: number };
    creativeMarket: { sales: number; avgPrice: number };
    redbubble: { sales: number; avgPrice: number };
  };
  keywords: string[];
  seasonality: string;
}

export default function NicheAnalysis({ searchQuery, detailed = false }: { searchQuery: string; detailed?: boolean }) {
  const [niches, setNiches] = useState<Niche[]>([]);
  const [sortBy, setSortBy] = useState<'salesPotential' | 'conversionRate' | 'searchVolume'>('salesPotential');

  useEffect(() => {
    // Simulated deep research data - in production, this would fetch from APIs
    const allNiches: Niche[] = [
      {
        id: '1',
        name: 'Minimalist Botanical Line Art',
        category: 'Botanical',
        searchVolume: 125000,
        competition: 'Medium',
        avgPrice: 6.50,
        conversionRate: 4.8,
        salesPotential: 95,
        trending: true,
        platforms: {
          etsy: { sales: 45000, avgPrice: 6.99 },
          creativeMarket: { sales: 12000, avgPrice: 8.00 },
          redbubble: { sales: 8500, avgPrice: 4.50 }
        },
        keywords: ['minimalist botanical', 'line art plants', 'simple leaf prints'],
        seasonality: 'Year-round'
      },
      {
        id: '2',
        name: 'Boho Rainbow Wall Art',
        category: 'Boho/Trendy',
        searchVolume: 98000,
        competition: 'High',
        avgPrice: 5.99,
        conversionRate: 5.2,
        salesPotential: 92,
        trending: true,
        platforms: {
          etsy: { sales: 52000, avgPrice: 5.99 },
          creativeMarket: { sales: 8000, avgPrice: 7.50 },
          redbubble: { sales: 6000, avgPrice: 4.99 }
        },
        keywords: ['boho rainbow', 'rainbow nursery', 'neutral rainbow art'],
        seasonality: 'Year-round'
      },
      {
        id: '3',
        name: 'Motivational Quote Typography',
        category: 'Quotes/Typography',
        searchVolume: 156000,
        competition: 'Very High',
        avgPrice: 4.99,
        conversionRate: 3.9,
        salesPotential: 88,
        trending: false,
        platforms: {
          etsy: { sales: 68000, avgPrice: 4.99 },
          creativeMarket: { sales: 15000, avgPrice: 6.00 },
          redbubble: { sales: 11000, avgPrice: 3.99 }
        },
        keywords: ['motivational quotes', 'inspirational wall art', 'office decor'],
        seasonality: 'Peak: Jan, Sep'
      },
      {
        id: '4',
        name: 'Abstract Terracotta & Navy',
        category: 'Abstract/Modern',
        searchVolume: 72000,
        competition: 'Low',
        avgPrice: 8.50,
        conversionRate: 6.1,
        salesPotential: 94,
        trending: true,
        platforms: {
          etsy: { sales: 28000, avgPrice: 8.99 },
          creativeMarket: { sales: 9500, avgPrice: 10.00 },
          redbubble: { sales: 3200, avgPrice: 6.50 }
        },
        keywords: ['terracotta abstract', 'navy wall art', 'modern geometric'],
        seasonality: 'Year-round'
      },
      {
        id: '5',
        name: 'Vintage Travel Posters',
        category: 'Vintage/Retro',
        searchVolume: 89000,
        competition: 'Medium',
        avgPrice: 7.50,
        conversionRate: 4.5,
        salesPotential: 90,
        trending: false,
        platforms: {
          etsy: { sales: 38000, avgPrice: 7.99 },
          creativeMarket: { sales: 11000, avgPrice: 9.00 },
          redbubble: { sales: 7800, avgPrice: 5.99 }
        },
        keywords: ['vintage travel', 'retro posters', 'national park prints'],
        seasonality: 'Peak: Summer'
      },
      {
        id: '6',
        name: 'Nursery Animal Prints',
        category: 'Nursery/Kids',
        searchVolume: 142000,
        competition: 'High',
        avgPrice: 6.00,
        conversionRate: 5.8,
        salesPotential: 96,
        trending: true,
        platforms: {
          etsy: { sales: 71000, avgPrice: 6.50 },
          creativeMarket: { sales: 14000, avgPrice: 7.50 },
          redbubble: { sales: 9500, avgPrice: 4.99 }
        },
        keywords: ['nursery animals', 'baby room prints', 'cute animal art'],
        seasonality: 'Year-round'
      },
      {
        id: '7',
        name: 'Moon Phase & Celestial',
        category: 'Celestial/Mystical',
        searchVolume: 81000,
        competition: 'Medium',
        avgPrice: 6.99,
        conversionRate: 5.1,
        salesPotential: 91,
        trending: true,
        platforms: {
          etsy: { sales: 42000, avgPrice: 6.99 },
          creativeMarket: { sales: 10000, avgPrice: 8.50 },
          redbubble: { sales: 6200, avgPrice: 5.50 }
        },
        keywords: ['moon phases', 'celestial art', 'astrology prints'],
        seasonality: 'Year-round'
      },
      {
        id: '8',
        name: 'Farmhouse Kitchen Signs',
        category: 'Farmhouse/Rustic',
        searchVolume: 94000,
        competition: 'High',
        avgPrice: 5.50,
        conversionRate: 4.2,
        salesPotential: 87,
        trending: false,
        platforms: {
          etsy: { sales: 48000, avgPrice: 5.99 },
          creativeMarket: { sales: 8500, avgPrice: 6.50 },
          redbubble: { sales: 5200, avgPrice: 4.50 }
        },
        keywords: ['farmhouse signs', 'kitchen decor', 'rustic prints'],
        seasonality: 'Peak: Fall'
      },
      {
        id: '9',
        name: 'Watercolor Landscapes',
        category: 'Nature/Landscape',
        searchVolume: 67000,
        competition: 'Low',
        avgPrice: 9.00,
        conversionRate: 5.5,
        salesPotential: 93,
        trending: true,
        platforms: {
          etsy: { sales: 24000, avgPrice: 9.50 },
          creativeMarket: { sales: 11500, avgPrice: 11.00 },
          redbubble: { sales: 4100, avgPrice: 7.00 }
        },
        keywords: ['watercolor landscape', 'mountain prints', 'nature art'],
        seasonality: 'Year-round'
      },
      {
        id: '10',
        name: 'Affirmation Cards Set',
        category: 'Wellness/Self-Care',
        searchVolume: 76000,
        competition: 'Medium',
        avgPrice: 7.99,
        conversionRate: 6.3,
        salesPotential: 95,
        trending: true,
        platforms: {
          etsy: { sales: 35000, avgPrice: 8.50 },
          creativeMarket: { sales: 9800, avgPrice: 9.99 },
          redbubble: { sales: 4500, avgPrice: 6.00 }
        },
        keywords: ['affirmation cards', 'daily affirmations', 'self care printables'],
        seasonality: 'Peak: Jan, Sep'
      }
    ];

    // Filter based on search query
    let filteredNiches = allNiches;
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filteredNiches = allNiches.filter(
        niche =>
          niche.name.toLowerCase().includes(query) ||
          niche.category.toLowerCase().includes(query) ||
          niche.keywords.some(k => k.toLowerCase().includes(query))
      );
    }

    // Sort based on selected criteria
    const sorted = [...filteredNiches].sort((a, b) => b[sortBy] - a[sortBy]);
    setNiches(sorted);
  }, [searchQuery, sortBy]);

  const getCompetitionColor = (competition: string) => {
    switch (competition) {
      case 'Low':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100';
      case 'High':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100';
      case 'Very High':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100';
    }
  };

  const displayNiches = detailed ? niches : niches.slice(0, 6);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center">
          <Target className="w-6 h-6 mr-2 text-purple-600" />
          Top Converting Niches
        </h2>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          className="px-4 py-2 border-2 border-purple-200 dark:border-purple-700 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="salesPotential">Sales Potential</option>
          <option value="conversionRate">Conversion Rate</option>
          <option value="searchVolume">Search Volume</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {displayNiches.map((niche) => (
          <div
            key={niche.id}
            className="border-2 border-purple-100 dark:border-purple-800 rounded-xl p-6 hover:shadow-lg transition-all hover:border-purple-300 dark:hover:border-purple-600"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white">{niche.name}</h3>
                  {niche.trending && (
                    <span className="flex items-center px-2 py-1 bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-200 rounded-full text-xs font-semibold">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Trending
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">{niche.category}</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-purple-600">{niche.salesPotential}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Score</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="bg-purple-50 dark:bg-purple-900/30 rounded-lg p-3">
                <div className="flex items-center text-purple-600 dark:text-purple-300 mb-1">
                  <Eye className="w-4 h-4 mr-1" />
                  <span className="text-xs font-semibold">Search Vol.</span>
                </div>
                <div className="text-lg font-bold text-gray-800 dark:text-white">
                  {(niche.searchVolume / 1000).toFixed(0)}k
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/30 rounded-lg p-3">
                <div className="flex items-center text-green-600 dark:text-green-300 mb-1">
                  <ShoppingCart className="w-4 h-4 mr-1" />
                  <span className="text-xs font-semibold">Conv. Rate</span>
                </div>
                <div className="text-lg font-bold text-gray-800 dark:text-white">{niche.conversionRate}%</div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-3">
                <div className="flex items-center text-blue-600 dark:text-blue-300 mb-1">
                  <DollarSign className="w-4 h-4 mr-1" />
                  <span className="text-xs font-semibold">Avg Price</span>
                </div>
                <div className="text-lg font-bold text-gray-800 dark:text-white">${niche.avgPrice}</div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Competition:</span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCompetitionColor(niche.competition)}`}>
                  {niche.competition}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Seasonality:</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">{niche.seasonality}</span>
              </div>
            </div>

            {detailed && (
              <>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Platform Performance:</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Etsy:</span>
                      <span className="font-semibold text-gray-800 dark:text-white">
                        {niche.platforms.etsy.sales.toLocaleString()} sales @ ${niche.platforms.etsy.avgPrice}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Creative Market:</span>
                      <span className="font-semibold text-gray-800 dark:text-white">
                        {niche.platforms.creativeMarket.sales.toLocaleString()} sales @ ${niche.platforms.creativeMarket.avgPrice}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Redbubble:</span>
                      <span className="font-semibold text-gray-800 dark:text-white">
                        {niche.platforms.redbubble.sales.toLocaleString()} sales @ ${niche.platforms.redbubble.avgPrice}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Top Keywords:</h4>
                  <div className="flex flex-wrap gap-2">
                    {niche.keywords.map((keyword, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {!detailed && niches.length > 6 && (
        <div className="mt-6 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            Showing top 6 niches. Switch to "Top Niches" tab to see all {niches.length} results.
          </p>
        </div>
      )}
    </div>
  );
}
