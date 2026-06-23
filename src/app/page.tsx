'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useInquiry } from '@/context/InquiryContext';
import { products, caseStudies, testimonials } from '@/data/mockData';
import HomeHero from '@/sections/HomeHero';
import CategoryGrid from '@/sections/CategoryGrid';
import HighlightSection from '@/sections/HighlightSection';
import WhyChooseUs from '@/sections/WhyChooseUs';
import ProcessSteps from '@/sections/ProcessSteps';
import FAQ from '@/sections/FAQ';
import StatCounter from '@/components/StatCounter';
import { ArrowRight, Star, Quote, ArrowUpRight, MessageSquare, Briefcase } from 'lucide-react';

export default function Home() {
  const { openInquiry } = useInquiry();
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);


  return (
    <div className="w-full">
      {/* 1. Hero */}
      <HomeHero />

      {/* 2. Trusted By Logo Wall */}
      <section className="py-10 bg-slate-900 overflow-hidden border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold text-slate-500 uppercase tracking-widest mb-6">
            Trusted by dynamic teams worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-300">
            {['TechCorp', 'Apex Capital', 'Fintech Inc', 'GreenSphere', 'Innovate Global'].map((name, i) => (
              <span key={i} className="text-lg font-bold tracking-tight text-white hover:text-amber-500 transition duration-300">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Categories */}
      <CategoryGrid />

      {/* 4. Onboarding Kit Highlight */}
      <HighlightSection />

      {/* 5. Featured Products Catalog */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold text-amber-600 uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full">
                Trending Swag
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3 tracking-tight">
                Featured Corporate Gifts
              </h2>
            </div>
            <Link 
              href="/collections" 
              className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-600 hover:text-amber-700 transition mt-4 md:mt-0"
            >
              <span>View Full Catalog</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((prod) => (
              <div 
                key={prod.slug}
                data-cursor="view"
                className="group bg-slate-50/50 rounded-2xl border border-slate-100 p-4 flex flex-col justify-between hover:bg-white hover:border-slate-200 transition-all duration-300 hover:shadow-lg hover:shadow-slate-100/60 card-glow"
              >
                <div>
                  {/* Image wrapper */}
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-100 mb-4">
                    <img 
                      src={prod.images[0]} 
                      alt={prod.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  
                  {/* Category tag */}
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {prod.category}
                  </span>
                  
                  {/* Product Title */}
                  <Link href={`/products/${prod.slug}`}>
                    <h3 className="text-base font-bold text-slate-900 mt-1 hover:text-amber-600 transition tracking-tight line-clamp-1">
                      {prod.name}
                    </h3>
                  </Link>

                  {/* Description */}
                  <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                    {prod.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100">
                  {/* B2B Price available on request */}
                  <div className="mb-3">
                    <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-medium">Bulk Pricing</span>
                    <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">Price Available on Request</span>
                  </div>

                  {/* Action buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <Link 
                      href={`/products/${prod.slug}`}
                      className="py-1.5 text-center bg-white border border-slate-200 hover:border-slate-350 text-slate-700 text-xs font-semibold rounded-lg transition"
                    >
                      Details
                    </Link>
                    <button
                      onClick={() => openInquiry(prod.name)}
                      className="py-1.5 bg-slate-900 hover:bg-amber-600 text-white text-xs font-semibold rounded-lg transition btn-shine"
                    >
                      Inquire
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <WhyChooseUs />

      {/* 7. Our Process */}
      <ProcessSteps />

      {/* 8. B2B Case Studies */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold text-amber-600 uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full">
                Success Stories
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3 tracking-tight">
                Gifting Programs in Action
              </h2>
            </div>
            <Link 
              href="/case-studies" 
              className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-600 hover:text-amber-700 transition mt-4 md:mt-0"
            >
              <span>View All Projects</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((cs) => (
              <div 
                key={cs.slug}
                data-cursor="read"
                className="group relative rounded-2xl overflow-hidden shadow-sm border border-slate-100 bg-white hover:shadow-lg transition duration-300"
              >
                {/* Image */}
                <div className="relative h-60 w-full overflow-hidden bg-slate-100">
                  <img 
                    src={cs.image} 
                    alt={cs.title}
                    className="w-full h-full object-cover group-hover:scale-103 transition duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {cs.client}
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition tracking-tight leading-snug line-clamp-2">
                    {cs.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                    {cs.overview}
                  </p>
                  
                  {/* Key results highlights */}
                  <div className="mt-4 pt-4 border-t border-slate-50 space-y-2">
                    <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Key Achievement</span>
                    <p className="text-xs font-bold text-slate-800 line-clamp-1 flex items-center gap-1.5">
                      <Briefcase size={12} className="text-amber-500 shrink-0" />
                      {cs.results[0]}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <Link 
                      href={`/case-studies`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 group-hover:text-amber-600 transition"
                    >
                      <span>Read Full Case Study</span>
                      <ArrowUpRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Testimonials Section */}
      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full">
              Client Feedback
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3 tracking-tight">
              What Our Clients Say
            </h2>
          </div>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div 
                key={t.id}
                className="bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-sm relative flex flex-col justify-between"
              >
                <div>
                  <Quote className="text-slate-100 absolute top-4 right-4" size={40} />
                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 text-sm italic leading-relaxed relative z-10">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3.5 mt-6 pt-4 border-t border-slate-50">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                    <img src={t.avatar} alt={t.author} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 tracking-tight">{t.author}</h4>
                    <p className="text-[11px] text-slate-500">{t.role}, <span className="font-medium text-slate-700">{t.company}</span></p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Stat counters */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-amber-500">
              <StatCounter value={50000} suffix="+" />
            </div>
            <p className="text-xs md:text-sm text-slate-400 uppercase tracking-widest font-semibold mt-2">Gifts Delivered</p>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-amber-500">
              <StatCounter value={250} suffix="+" />
            </div>
            <p className="text-xs md:text-sm text-slate-400 uppercase tracking-widest font-semibold mt-2">B2B Clients</p>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-amber-500">
              <StatCounter value={14} suffix="+" />
            </div>
            <p className="text-xs md:text-sm text-slate-400 uppercase tracking-widest font-semibold mt-2">Countries Shipped</p>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-amber-500">
              <StatCounter value={99} suffix=".4%" />
            </div>
            <p className="text-xs md:text-sm text-slate-400 uppercase tracking-widest font-semibold mt-2">On-Time delivery</p>
          </div>
        </div>
      </section>

      {/* 11. FAQs */}
      <FAQ />

      {/* 12. Contact / Inquiry CTA Banner */}
      <section className="py-20 bg-slate-950 text-white relative overflow-hidden">
        {/* Background visual dots */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-amber-500/10 rounded-full filter blur-3xl pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-amber-400 bg-amber-500/10 rounded-full border border-amber-400/20 uppercase tracking-widest mb-4">
            Partner With Us
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Ready to Elevate Your Gifting Program?
          </h2>
          <p className="text-slate-400 mt-4 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Whether welcoming new hires or thanking clients, we make branding and logistics effortless. Get in touch for custom digital mockups.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => openInquiry('Full Program Quote')}
              className="px-8 py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg transition shadow-lg shadow-amber-600/10 btn-shine"
            >
              Get Custom Quote & Proposal
            </button>
            <Link
              href="/contact"
              className="px-8 py-3.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white font-semibold rounded-lg transition"
            >
              Contact Account Executive
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
