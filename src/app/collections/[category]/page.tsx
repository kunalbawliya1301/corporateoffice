'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { categories, products } from '@/data/mockData';
import { useInquiry } from '@/context/InquiryContext';
import { Search, SlidersHorizontal, ArrowUpDown, ArrowLeft, Layers } from 'lucide-react';

export default function CategoryListingPage({ 
  params 
}: { 
  params: Promise<{ category: string }> 
}) {
  const { category: categorySlug } = React.use(params);
  const { openInquiry } = useInquiry();

  // Find Category
  const category = categories.find(c => c.slug === categorySlug);
  if (!category) {
    notFound();
  }

  // Get Products in this category
  const categoryProducts = products.filter(p => p.categorySlug === categorySlug);

  // States
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name-asc');
  const [filterBranding, setFilterBranding] = useState<string>('all');

  // Perform filtering & sorting
  const processedProducts = categoryProducts
    .filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter(p => {
      if (filterBranding === 'all') return true;
      return p.brandingOptions.some(opt => opt.toLowerCase().includes(filterBranding.toLowerCase()));
    })
    .sort((a, b) => {
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
      return 0;
    });

  // Extract unique branding options for filter list
  const allBrandingOptions = Array.from(
    new Set(categoryProducts.flatMap(p => p.brandingOptions.map(opt => opt.split(' (')[0])))
  );

  return (
    <div className="bg-slate-50/50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="text-xs font-semibold text-slate-400 mb-6 uppercase tracking-wider flex items-center gap-2">
          <Link href="/" className="hover:text-slate-650 transition">Home</Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-slate-650 transition">Collections</Link>
          <span>/</span>
          <span className="text-slate-700">{category.name}</span>
        </nav>

        {/* Back link */}
        <Link 
          href="/collections"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition mb-6"
        >
          <ArrowLeft size={14} />
          <span>Back to All Collections</span>
        </Link>

        {/* Category Header */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm flex flex-col md:flex-row gap-8 items-center mb-12">
          <div className="w-full md:w-1/3 aspect-video md:aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shrink-0 shadow-inner">
            <img 
              src={category.image} 
              alt={category.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-left w-full">
            <span className="inline-block px-2.5 py-1 text-xs font-semibold text-amber-800 bg-amber-50 rounded-full mb-3">
              Catalog Category
            </span>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">{category.name}</h1>
            <p className="text-slate-500 mt-3 text-sm md:text-base leading-relaxed max-w-2xl">{category.description}</p>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Filters */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm space-y-6">
              
              {/* Filter Header */}
              <div className="flex items-center gap-2 text-slate-900 font-bold border-b border-slate-50 pb-3">
                <SlidersHorizontal size={16} />
                <h3 className="text-sm uppercase tracking-wider">Filters</h3>
              </div>

              {/* Branding Customization Filter */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Branding Option
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm text-slate-650 cursor-pointer">
                    <input 
                      type="radio" 
                      name="branding" 
                      value="all"
                      checked={filterBranding === 'all'}
                      onChange={() => setFilterBranding('all')}
                      className="rounded text-amber-600 focus:ring-amber-500" 
                    />
                    <span>All Branding</span>
                  </label>
                  {allBrandingOptions.map((opt) => (
                    <label key={opt} className="flex items-center gap-2 text-sm text-slate-650 cursor-pointer">
                      <input 
                        type="radio" 
                        name="branding" 
                        value={opt}
                        checked={filterBranding === opt}
                        onChange={() => setFilterBranding(opt)}
                        className="rounded text-amber-600 focus:ring-amber-500" 
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Reset button */}
              {(filterBranding !== 'all' || searchQuery !== '') && (
                <button
                  onClick={() => {
                    setFilterBranding('all');
                    setSearchQuery('');
                  }}
                  className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-bold rounded-lg transition"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* Catalog Area */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Search and Sort Toolbar */}
            <div className="bg-white p-4 rounded-2xl border border-slate-150 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative w-full md:max-w-xs">
                <Search size={16} className="absolute left-3 top-3 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search in this category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900 bg-slate-50/50 focus:bg-white transition"
                />
              </div>

              {/* Sort & Count */}
              <div className="flex items-center gap-4 justify-between w-full md:w-auto shrink-0">
                <span className="text-xs text-slate-500 font-medium">
                  Showing {processedProducts.length} items
                </span>

                <div className="flex items-center gap-1.5 text-xs">
                  <ArrowUpDown size={14} className="text-slate-450" />
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-slate-200 rounded-lg p-1.5 focus:outline-none focus:ring-1 focus:ring-slate-900 font-medium"
                  >
                    <option value="name-asc">Sort: A to Z</option>
                    <option value="name-desc">Sort: Z to A</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Products Listing Grid */}
            {processedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {processedProducts.map((prod) => (
                  <div 
                    key={prod.slug}
                    className="group bg-white rounded-2xl border border-slate-100 p-4 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300 hover:border-slate-200"
                  >
                    <div>
                      {/* Image */}
                      <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-55 mb-4 shadow-inner">
                        <img 
                          src={prod.images[0]} 
                          alt={prod.name}
                          className="w-full h-full object-cover group-hover:scale-103 transition duration-500"
                        />
                      </div>
                      
                      {/* Branding tags */}
                      <div className="flex flex-wrap gap-1 mb-2">
                        {prod.brandingOptions.slice(0, 2).map((opt) => (
                          <span key={opt} className="text-[9px] font-semibold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">
                            {opt.split(' (')[0]}
                          </span>
                        ))}
                      </div>

                      {/* Name */}
                      <Link href={`/products/${prod.slug}`}>
                        <h3 className="text-sm font-bold text-slate-900 hover:text-amber-600 transition tracking-tight line-clamp-1">
                          {prod.name}
                        </h3>
                      </Link>

                      {/* Snippet */}
                      <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                        {prod.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-50">
                      {/* Pricing Tag */}
                      <div className="mb-3">
                        <span className="block text-[9px] uppercase tracking-wider text-slate-450 font-medium">B2B Quote</span>
                        <span className="text-xs font-bold text-slate-700 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                          Price Available on Request
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="grid grid-cols-2 gap-2">
                        <Link 
                          href={`/products/${prod.slug}`}
                          className="py-1.5 text-center bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg transition"
                        >
                          Details
                        </Link>
                        <button
                          onClick={() => openInquiry(prod.name)}
                          className="py-1.5 bg-slate-900 hover:bg-amber-600 text-white text-xs font-semibold rounded-lg transition"
                        >
                          Inquire
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div className="mx-auto w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 mb-4">
                  <Layers size={20} />
                </div>
                <h3 className="text-sm font-bold text-slate-900">No items match your filter criteria</h3>
                <p className="text-xs text-slate-500 mt-1">Try resetting the branding filter or searching another term.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
