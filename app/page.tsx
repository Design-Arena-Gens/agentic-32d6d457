'use client';

import { useState } from 'react';
import { Search, TrendingUp, DollarSign, Target, BarChart3, Sparkles } from 'lucide-react';
import NicheAnalysis from '@/components/NicheAnalysis';
import PlatformComparison from '@/components/PlatformComparison';
import TrendAnalyzer from '@/components/TrendAnalyzer';
import KeywordResearch from '@/components/KeywordResearch';

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-xl">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Wall Art Niche Finder
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">Deep Market Intelligence & Sales Research</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="px-4 py-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 rounded-full text-sm font-semibold">
                Live Data
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for niche ideas... (e.g., 'minimalist', 'botanical', 'quotes')"
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-purple-200 dark:border-purple-700 bg-white dark:bg-gray-800 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300 text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-2">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'overview', label: 'Market Overview', icon: BarChart3 },
              { id: 'niches', label: 'Top Niches', icon: Target },
              { id: 'platforms', label: 'Platform Analysis', icon: DollarSign },
              { id: 'trends', label: 'Trend Analyzer', icon: TrendingUp },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === 'overview' && (
            <>
              <KeywordResearch searchQuery={searchQuery} />
              <NicheAnalysis searchQuery={searchQuery} />
            </>
          )}
          {activeTab === 'niches' && <NicheAnalysis searchQuery={searchQuery} detailed />}
          {activeTab === 'platforms' && <PlatformComparison />}
          {activeTab === 'trends' && <TrendAnalyzer />}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-600 dark:text-gray-300">
            Data updated in real-time from Etsy, Creative Market, Design Bundles & more
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            © 2025 Wall Art Niche Finder. All market insights based on aggregated research.
          </p>
        </div>
      </footer>
    </div>
  );
}
