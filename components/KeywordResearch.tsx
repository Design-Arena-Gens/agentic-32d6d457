'use client';

import { useState, useEffect } from 'react';
import { Search, TrendingUp, Target, DollarSign } from 'lucide-react';

interface Keyword {
  term: string;
  volume: number;
  difficulty: number;
  cpc: number;
  opportunity: number;
  relatedTerms: string[];
}

export default function KeywordResearch({ searchQuery }: { searchQuery: string }) {
  const [keywords, setKeywords] = useState<Keyword[]>([]);
  const [sortBy, setSortBy] = useState<'opportunity' | 'volume' | 'difficulty'>('opportunity');

  useEffect(() => {
    const allKeywords: Keyword[] = [
      {
        term: 'minimalist wall art',
        volume: 89000,
        difficulty: 65,
        cpc: 1.45,
        opportunity: 92,
        relatedTerms: ['minimalist prints', 'simple wall art', 'scandinavian art']
      },
      {
        term: 'boho wall decor',
        volume: 72000,
        difficulty: 72,
        cpc: 1.28,
        opportunity: 88,
        relatedTerms: ['bohemian prints', 'boho chic art', 'macrame wall art']
      },
      {
        term: 'nursery wall art',
        volume: 156000,
        difficulty: 78,
        cpc: 1.65,
        opportunity: 95,
        relatedTerms: ['baby room prints', 'nursery decor', 'kids wall art']
      },
      {
        term: 'abstract printable art',
        volume: 54000,
        difficulty: 48,
        cpc: 1.89,
        opportunity: 94,
        relatedTerms: ['modern abstract', 'geometric prints', 'colorful abstract']
      },
      {
        term: 'botanical line art',
        volume: 43000,
        difficulty: 42,
        cpc: 1.52,
        opportunity: 96,
        relatedTerms: ['plant drawings', 'leaf prints', 'botanical sketches']
      },
      {
        term: 'motivational quote prints',
        volume: 98000,
        difficulty: 85,
        cpc: 1.12,
        opportunity: 82,
        relatedTerms: ['inspirational quotes', 'positive affirmations', 'office quotes']
      },
      {
        term: 'neutral wall art',
        volume: 67000,
        difficulty: 58,
        cpc: 1.38,
        opportunity: 91,
        relatedTerms: ['beige wall art', 'earth tone prints', 'neutral decor']
      },
      {
        term: 'farmhouse wall decor',
        volume: 81000,
        difficulty: 68,
        cpc: 1.25,
        opportunity: 86,
        relatedTerms: ['rustic wall art', 'farmhouse signs', 'country decor']
      },
      {
        term: 'vintage travel posters',
        volume: 39000,
        difficulty: 52,
        cpc: 1.72,
        opportunity: 90,
        relatedTerms: ['retro travel art', 'national park posters', 'vintage maps']
      },
      {
        term: 'moon phase print',
        volume: 58000,
        difficulty: 55,
        cpc: 1.48,
        opportunity: 89,
        relatedTerms: ['lunar phases', 'moon wall art', 'celestial prints']
      },
      {
        term: 'watercolor landscape',
        volume: 32000,
        difficulty: 38,
        cpc: 1.95,
        opportunity: 93,
        relatedTerms: ['mountain watercolor', 'nature paintings', 'scenic art']
      },
      {
        term: 'terracotta wall art',
        volume: 28000,
        difficulty: 32,
        cpc: 1.88,
        opportunity: 97,
        relatedTerms: ['terracotta abstract', 'rust color art', 'burnt orange prints']
      },
      {
        term: 'kitchen wall art',
        volume: 94000,
        difficulty: 70,
        cpc: 1.18,
        opportunity: 84,
        relatedTerms: ['kitchen signs', 'food prints', 'coffee art']
      },
      {
        term: 'affirmation cards',
        volume: 46000,
        difficulty: 45,
        cpc: 1.78,
        opportunity: 95,
        relatedTerms: ['daily affirmations', 'positive cards', 'wellness printables']
      },
      {
        term: 'dopamine decor',
        volume: 35000,
        difficulty: 28,
        cpc: 2.15,
        opportunity: 98,
        relatedTerms: ['colorful wall art', 'happy colors', 'maximalist art']
      },
      {
        term: 'dark academia prints',
        volume: 29000,
        difficulty: 35,
        cpc: 1.92,
        opportunity: 96,
        relatedTerms: ['vintage books art', 'gothic prints', 'moody aesthetic']
      },
      {
        term: 'bathroom wall art',
        volume: 76000,
        difficulty: 62,
        cpc: 1.32,
        opportunity: 87,
        relatedTerms: ['bathroom decor', 'spa prints', 'restroom signs']
      },
      {
        term: 'gallery wall set',
        volume: 88000,
        difficulty: 75,
        cpc: 1.55,
        opportunity: 85,
        relatedTerms: ['wall art sets', 'gallery wall bundle', 'coordinated prints']
      },
      {
        term: 'rainbow wall art',
        volume: 51000,
        difficulty: 48,
        cpc: 1.42,
        opportunity: 92,
        relatedTerms: ['rainbow prints', 'colorful nursery', 'rainbow decor']
      },
      {
        term: 'coastal wall art',
        volume: 64000,
        difficulty: 64,
        cpc: 1.35,
        opportunity: 88,
        relatedTerms: ['beach prints', 'nautical art', 'ocean wall decor']
      }
    ];

    let filteredKeywords = allKeywords;
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filteredKeywords = allKeywords.filter(
        kw =>
          kw.term.toLowerCase().includes(query) ||
          kw.relatedTerms.some(t => t.toLowerCase().includes(query))
      );
    }

    const sorted = [...filteredKeywords].sort((a, b) => {
      if (sortBy === 'difficulty') {
        return a[sortBy] - b[sortBy]; // Lower difficulty first
      }
      return b[sortBy] - a[sortBy]; // Higher is better for others
    });
    setKeywords(sorted);
  }, [searchQuery, sortBy]);

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty < 40) return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100';
    if (difficulty < 60) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100';
    if (difficulty < 75) return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100';
    return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100';
  };

  const getOpportunityColor = (opportunity: number) => {
    if (opportunity >= 95) return 'text-green-600 dark:text-green-400';
    if (opportunity >= 90) return 'text-blue-600 dark:text-blue-400';
    if (opportunity >= 85) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-orange-600 dark:text-orange-400';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center">
          <Search className="w-6 h-6 mr-2 text-purple-600" />
          Keyword Research & Opportunities
        </h2>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          className="px-4 py-2 border-2 border-purple-200 dark:border-purple-700 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="opportunity">Best Opportunity</option>
          <option value="volume">Search Volume</option>
          <option value="difficulty">Lowest Competition</option>
        </select>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-purple-50 dark:bg-purple-900/30 rounded-lg p-4">
          <div className="text-sm text-purple-600 dark:text-purple-300 mb-1">Total Keywords</div>
          <div className="text-2xl font-bold text-gray-800 dark:text-white">{keywords.length}</div>
        </div>
        <div className="bg-green-50 dark:bg-green-900/30 rounded-lg p-4">
          <div className="text-sm text-green-600 dark:text-green-300 mb-1">High Opportunity</div>
          <div className="text-2xl font-bold text-gray-800 dark:text-white">
            {keywords.filter(k => k.opportunity >= 90).length}
          </div>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-4">
          <div className="text-sm text-blue-600 dark:text-blue-300 mb-1">Low Competition</div>
          <div className="text-2xl font-bold text-gray-800 dark:text-white">
            {keywords.filter(k => k.difficulty < 50).length}
          </div>
        </div>
        <div className="bg-orange-50 dark:bg-orange-900/30 rounded-lg p-4">
          <div className="text-sm text-orange-600 dark:text-orange-300 mb-1">Avg. CPC</div>
          <div className="text-2xl font-bold text-gray-800 dark:text-white">
            ${(keywords.reduce((acc, k) => acc + k.cpc, 0) / keywords.length).toFixed(2)}
          </div>
        </div>
      </div>

      {/* Keywords Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-purple-200 dark:border-purple-700">
              <th className="text-left py-3 px-4 font-semibold text-gray-800 dark:text-white">Keyword</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-800 dark:text-white">
                <div className="flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  Volume
                </div>
              </th>
              <th className="text-center py-3 px-4 font-semibold text-gray-800 dark:text-white">
                <div className="flex items-center justify-center">
                  <Target className="w-4 h-4 mr-1" />
                  Difficulty
                </div>
              </th>
              <th className="text-center py-3 px-4 font-semibold text-gray-800 dark:text-white">
                <div className="flex items-center justify-center">
                  <DollarSign className="w-4 h-4 mr-1" />
                  CPC
                </div>
              </th>
              <th className="text-center py-3 px-4 font-semibold text-gray-800 dark:text-white">Opportunity</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-800 dark:text-white">Related Terms</th>
            </tr>
          </thead>
          <tbody>
            {keywords.slice(0, 10).map((keyword, idx) => (
              <tr
                key={idx}
                className="border-b border-gray-200 dark:border-gray-700 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors"
              >
                <td className="py-4 px-4">
                  <div className="font-semibold text-gray-800 dark:text-white">{keyword.term}</div>
                </td>
                <td className="py-4 px-4 text-center">
                  <div className="font-bold text-purple-600">{(keyword.volume / 1000).toFixed(1)}k</div>
                </td>
                <td className="py-4 px-4 text-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(keyword.difficulty)}`}>
                    {keyword.difficulty}
                  </span>
                </td>
                <td className="py-4 px-4 text-center">
                  <div className="font-semibold text-gray-800 dark:text-white">${keyword.cpc}</div>
                </td>
                <td className="py-4 px-4 text-center">
                  <div className={`text-2xl font-bold ${getOpportunityColor(keyword.opportunity)}`}>
                    {keyword.opportunity}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex flex-wrap gap-1">
                    {keyword.relatedTerms.slice(0, 3).map((term, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded text-xs"
                      >
                        {term}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-4">
          <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Search Volume</h4>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Monthly searches across platforms. Higher volume = more potential customers.
          </p>
        </div>
        <div className="bg-orange-50 dark:bg-orange-900/30 rounded-lg p-4">
          <h4 className="font-semibold text-orange-800 dark:text-orange-200 mb-2">Difficulty Score</h4>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Competition level (0-100). Lower = easier to rank. Target &lt;50 for quick wins.
          </p>
        </div>
        <div className="bg-green-50 dark:bg-green-900/30 rounded-lg p-4">
          <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Opportunity Score</h4>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Combined potential (volume + low competition + high CPC). 90+ = excellent opportunity.
          </p>
        </div>
      </div>

      {/* Quick Wins Section */}
      <div className="mt-6 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-6 text-white">
        <h3 className="text-xl font-bold mb-3">🎯 Quick Win Keywords</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {keywords
            .filter(k => k.difficulty < 40 && k.opportunity > 93)
            .slice(0, 4)
            .map((keyword, idx) => (
              <div key={idx} className="bg-white/20 backdrop-blur rounded-lg p-3">
                <div className="font-bold text-lg mb-1">{keyword.term}</div>
                <div className="flex justify-between text-sm">
                  <span>{(keyword.volume / 1000).toFixed(0)}k searches</span>
                  <span>Difficulty: {keyword.difficulty}</span>
                  <span>Score: {keyword.opportunity}</span>
                </div>
              </div>
            ))}
        </div>
        <p className="mt-4 text-green-50">
          These keywords have high search volume, low competition, and excellent opportunity scores. Start here for fastest results!
        </p>
      </div>
    </div>
  );
}
