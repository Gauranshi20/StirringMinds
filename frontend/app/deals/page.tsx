'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Sparkles, Lock, Unlock, Clock, Tag } from 'lucide-react';
import Link from 'next/link';

export default function DealsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  const placeholderDeals = Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    title: `Premium SaaS Deal ${i + 1}`,
    partnerName: `Tech Company ${i + 1}`,
    category: ['Productivity', 'Marketing', 'Development', 'Design', 'Analytics', 'Sales'][i],
    isLocked: i % 2 === 0,
    discountPercentage: 50 + (i * 10),
    expiryDate: new Date(Date.now() + (30 + i * 10) * 24 * 60 * 60 * 1000).toISOString(),
  }));

  const categories = ['all', 'Productivity', 'Marketing', 'Development', 'Design', 'Analytics', 'Sales'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"
    >
      <div className="container mx-auto px-4 py-8">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Sparkles className="h-8 w-8 text-purple-400" />
              <h1 className="text-3xl font-bold text-white">Exclusive Deals</h1>
            </div>
            <Link
              href="/"
              className="text-gray-300 hover:text-white transition-colors"
            >
              ← Back to Home
            </Link>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search deals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-white/10 border border-white/20 rounded-lg text-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category} className="bg-slate-800">
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {placeholderDeals.map((deal, index) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover-lift"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  {deal.isLocked ? (
                    <Lock className="h-5 w-5 text-yellow-400" />
                  ) : (
                    <Unlock className="h-5 w-5 text-green-400" />
                  )}
                  <span className="text-sm text-gray-300">
                    {deal.isLocked ? 'Verified Only' : 'Public'}
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <Tag className="h-4 w-4 text-purple-400" />
                  <span className="text-sm text-purple-400">{deal.category}</span>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">
                {deal.title}
              </h3>
              
              <p className="text-gray-300 mb-4">
                Partner: {deal.partnerName}
              </p>

              <div className="flex items-center justify-between mb-4">
                <div className="text-2xl font-bold text-green-400">
                  {deal.discountPercentage}% OFF
                </div>
                <div className="flex items-center text-sm text-gray-400">
                  <Clock className="h-4 w-4 mr-1" />
                  {Math.ceil((new Date(deal.expiryDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))} days left
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-2 rounded-lg font-medium transition-colors ${
                  deal.isLocked
                    ? 'bg-yellow-600/20 text-yellow-400 border border-yellow-600/50'
                    : 'bg-purple-600 hover:bg-purple-700 text-white'
                }`}
              >
                {deal.isLocked ? 'Verify to Claim' : 'Claim Deal'}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-600 rounded mb-4 w-1/2"></div>
                  <div className="h-6 bg-gray-600 rounded mb-2"></div>
                  <div className="h-4 bg-gray-600 rounded mb-4 w-3/4"></div>
                  <div className="h-8 bg-gray-600 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
