'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products } from '@/data/mockData';
import { useInquiry } from '@/context/InquiryContext';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, CheckCircle2, ChevronRight, MessageCircle, 
  Sparkles, Layers, Printer, ShieldCheck, Box
} from 'lucide-react';

export default function ProductDetailPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = React.use(params);
  const { openInquiry } = useInquiry();

  // Find Product
  const product = products.find(p => p.slug === slug);
  if (!product) {
    notFound();
  }

  // States
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [inquiryQty, setInquiryQty] = useState('50');

  // Related Products (exclude current)
  const relatedProducts = products
    .filter(p => p.categorySlug === product.categorySlug && p.slug !== product.slug)
    .slice(0, 3);

  const handleWhatsApp = () => {
    const text = `Hi! I want to request a bulk quote for "${product.name}". Expected Quantity: ${inquiryQty} units. Please share options and catalog.`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/919999999999?text=${encoded}`, '_blank');
  };

  return (
    <div className="bg-slate-50/50 min-h-screen py-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="text-xs font-semibold text-slate-400 mb-6 uppercase tracking-wider flex items-center gap-2">
          <Link href="/" className="hover:text-slate-650 transition">Home</Link>
          <ChevronRight size={10} />
          <Link href="/collections" className="hover:text-slate-650 transition">Collections</Link>
          <ChevronRight size={10} />
          <Link href={`/collections/${product.categorySlug}`} className="hover:text-slate-650 transition">
            {product.category}
          </Link>
          <ChevronRight size={10} />
          <span className="text-slate-700">{product.name}</span>
        </nav>

        {/* Back link */}
        <Link 
          href={`/collections/${product.categorySlug}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition mb-8"
        >
          <ArrowLeft size={14} />
          <span>Back to {product.category}</span>
        </Link>

        {/* Main Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-start">
          
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white p-3 rounded-3xl border border-slate-100 shadow-sm">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-50">
                <motion.img 
                  key={activeImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  src={product.images[activeImageIndex]} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-20 h-20 rounded-xl overflow-hidden bg-white border-2 p-1 transition ${
                      activeImageIndex === idx ? 'border-amber-500 shadow-sm' : 'border-slate-100 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.name} thumbnail`} className="w-full h-full object-cover rounded-lg" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Details & Inquiry Trigger */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* Title / Badges */}
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-amber-800 bg-amber-50 rounded-full mb-3 border border-amber-100">
                <Sparkles size={12} className="text-amber-600" />
                Customizable Swag
              </span>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                {product.name}
              </h1>
              <span className="block text-sm font-semibold text-slate-400 mt-1 uppercase tracking-wider">
                Category: {product.category}
              </span>
            </div>

            {/* B2B Pricing Callout */}
            <div className="p-5 bg-amber-50/40 rounded-2xl border border-amber-100/60 text-left">
              <span className="block text-xs uppercase tracking-wider text-amber-800 font-bold">B2B Bulk Pricing</span>
              <div className="flex flex-wrap items-baseline gap-2 mt-1">
                <span className="text-2xl font-black text-slate-900">Price Available on Request</span>
              </div>
              <p className="text-xs text-amber-900/70 mt-1.5 leading-relaxed">
                Pricing depends on branding options, order quantity, and packaging selection. Submit your request for a customized B2B quotation.
              </p>
            </div>

            {/* Descriptions */}
            <div className="space-y-4 text-slate-600 text-sm md:text-base leading-relaxed">
              <p className="font-medium text-slate-800">{product.description}</p>
              {product.longDescription && (
                <p className="text-slate-500 text-sm">{product.longDescription}</p>
              )}
            </div>

            {/* Features */}
            <div>
              <h3 className="text-sm uppercase tracking-widest text-slate-400 font-bold mb-3">Key Features</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-slate-700">
                {product.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-amber-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Branding Capabilities */}
            <div className="p-5 bg-white border border-slate-150 rounded-2xl shadow-sm">
              <h3 className="text-sm font-bold text-slate-950 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                <Printer size={16} className="text-slate-450" />
                Branding Capabilities
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {product.brandingOptions.map((opt, i) => (
                  <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-100/80 text-left">
                    <span className="block text-[11px] font-bold text-slate-900 leading-tight">
                      {opt.split(' (')[0]}
                    </span>
                    <span className="block text-[10px] text-slate-400 mt-1">
                      {opt.includes('(') ? opt.substring(opt.indexOf('(') + 1, opt.indexOf(')')) : 'Multi-position'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Specifications */}
            {Object.keys(product.specs).length > 0 && (
              <div>
                <h3 className="text-sm uppercase tracking-widest text-slate-400 font-bold mb-3 flex items-center gap-1.5">
                  <Layers size={16} className="text-slate-400" />
                  Product Specifications
                </h3>
                <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
                  <table className="w-full text-sm">
                    <tbody>
                      {Object.entries(product.specs).map(([key, val], idx) => (
                        <tr 
                          key={key} 
                          className={`border-b border-slate-50 last:border-0 ${idx % 2 === 0 ? 'bg-slate-50/30' : ''}`}
                        >
                          <td className="px-5 py-3 font-semibold text-slate-700 text-left w-1/3">{key}</td>
                          <td className="px-5 py-3 text-slate-500 text-left">{val}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Quick Bulk Inquiry Widget */}
            <div className="p-6 bg-slate-900 text-white rounded-3xl space-y-4 shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />
              
              <div>
                <span className="block text-[10px] text-amber-400 uppercase tracking-widest font-bold">Fast Conversion</span>
                <h3 className="text-lg font-bold tracking-tight mt-0.5">Quick Inquiry</h3>
              </div>

              {/* Qty Selector */}
              <div className="grid grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-1">
                    Required Quantity
                  </label>
                  <select 
                    value={inquiryQty}
                    onChange={(e) => setInquiryQty(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2 px-3 text-xs text-white focus:outline-none focus:border-amber-500 appearance-none"
                  >
                    <option value="50">50 units (MOQ)</option>
                    <option value="100">100 units</option>
                    <option value="250">250 units</option>
                    <option value="500">500+ units</option>
                  </select>
                </div>

                <div className="text-right">
                  <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Lead Time</span>
                  <span className="text-xs font-bold text-slate-200 mt-1 block">7 - 10 Business Days</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => openInquiry(product.name)}
                  className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 shadow-md shadow-amber-600/10"
                >
                  <Box size={14} />
                  <span>Request Proposal</span>
                </button>
                <button
                  onClick={handleWhatsApp}
                  className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp Inquiry</span>
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-10 border-t border-slate-150">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-8">Related Gifting Ideas</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map((prod) => (
                <div 
                  key={prod.slug}
                  className="group bg-white rounded-2xl border border-slate-100 p-4 flex flex-col justify-between shadow-sm hover:shadow-lg hover:border-slate-200 transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-50 mb-3 shadow-inner">
                      <img src={prod.images[0]} alt={prod.name} className="w-full h-full object-cover group-hover:scale-103 transition duration-500" />
                    </div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{prod.category}</span>
                    <Link href={`/products/${prod.slug}`}>
                      <h3 className="text-sm font-bold text-slate-900 mt-0.5 hover:text-amber-600 transition tracking-tight line-clamp-1">
                        {prod.name}
                      </h3>
                    </Link>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[10px] text-slate-550 font-bold bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                      Quote on Request
                    </span>
                    <Link 
                      href={`/products/${prod.slug}`}
                      className="text-xs font-bold text-amber-600 hover:text-amber-700 transition"
                    >
                      View &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Sticky Bottom Action Panel for Mobile Devices */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-slate-200 py-3 px-4 shadow-xl flex md:hidden items-center justify-between">
        <div>
          <span className="block text-[9px] uppercase text-slate-400 font-bold truncate max-w-[140px]">{product.name}</span>
          <span className="text-xs font-black text-slate-700">Price on Request</span>
        </div>
        <button
          onClick={() => openInquiry(product.name)}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition"
        >
          Inquire Now
        </button>
      </div>

    </div>
  );
}
