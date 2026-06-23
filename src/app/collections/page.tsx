'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { categories } from '@/data/mockData';
import { Search, Gift, ArrowRight } from 'lucide-react';

export default function CollectionsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-slate-50/50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="text-xs font-semibold text-slate-400 mb-6 uppercase tracking-wider">
          <Link href="/" className="hover:text-slate-650 transition">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-slate-700">Collections</span>
        </nav>

        {/* Hero / Header */}
        <div className="relative bg-slate-900 rounded-3xl overflow-hidden p-8 md:p-12 mb-12 border border-slate-800 shadow-xl">
          {/* Decorative gradients */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-amber-500/10 rounded-full filter blur-3xl" />
          
          <div className="relative z-10 max-w-2xl text-left text-white">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-amber-400 bg-amber-500/10 rounded-full border border-amber-400/20 uppercase tracking-widest mb-4">
              Corporate Catalog
            </span>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
              Corporate Gifting Collections
            </h1>
            <p className="text-sm md:text-base text-slate-300 mt-4 leading-relaxed">
              Explore our range of curated corporate gifts. From onboarding kits to premium electronics, sustainable swag to client hampers, every item is selected for utility and brand impact.
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-10 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-3.5 text-slate-450" size={18} />
            <input
              type="text"
              placeholder="Search collections..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-slate-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-900 transition"
            />
          </div>
        </div>

        {/* Categories Grid */}
        {filteredCategories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCategories.map((cat) => (
              <div
                key={cat.slug}
                className="group bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Category Image */}
                  <div className="relative h-56 bg-slate-100 overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-103 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                    <span className="absolute bottom-4 left-4 text-xs font-bold text-white bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-md">
                      {cat.count} Products
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition tracking-tight">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="px-6 pb-6 pt-3 border-t border-slate-50">
                  <Link
                    href={`/collections/${cat.slug}`}
                    className="w-full py-2.5 bg-slate-50 hover:bg-slate-900 hover:text-white text-slate-800 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5"
                  >
                    <span>Explore Catalog</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <div className="mx-auto w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 mb-4">
              <Gift size={24} />
            </div>
            <h3 className="text-base font-bold text-slate-900">No collections found</h3>
            <p className="text-xs text-slate-500 mt-1">Try refining your search terms.</p>
          </div>
        )}

      </div>
    </div>
  );
}
