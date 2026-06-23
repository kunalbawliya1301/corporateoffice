'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { caseStudies } from '@/data/mockData';
import { useInquiry } from '@/context/InquiryContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building, CheckCircle2, Award, Sparkles, Image as ImageIcon, 
  ArrowRight, Landmark, Calendar, MessageCircle
} from 'lucide-react';

export default function CaseStudiesPage() {
  const { openInquiry } = useInquiry();
  const [activeTab, setActiveTab] = useState(0);
  const activeCS = caseStudies[activeTab];

  return (
    <div className="bg-slate-50/50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="text-xs font-semibold text-slate-400 mb-6 uppercase tracking-wider">
          <Link href="/" className="hover:text-slate-650 transition">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-slate-700">Case Studies</span>
        </nav>

        {/* Top Header */}
        <div className="relative bg-slate-900 rounded-3xl overflow-hidden p-8 md:p-12 mb-12 border border-slate-800 shadow-xl">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          <div className="absolute -left-20 -top-20 w-85 h-85 bg-amber-500/10 rounded-full filter blur-3xl" />
          
          <div className="relative z-10 max-w-2xl text-left text-white">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-amber-400 bg-amber-500/10 rounded-full border border-amber-400/20 uppercase tracking-widest mb-4">
              Proven Success
            </span>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
              Gifting Programs in Action
            </h1>
            <p className="text-sm md:text-base text-slate-300 mt-4 leading-relaxed">
              Explore how we help leading enterprises design onboarding kits, luxury hampers, and conference swag that drive brand loyalty and engagement.
            </p>
          </div>
        </div>

        {/* Interactive Tab Switcher */}
        <div className="flex border-b border-slate-200 overflow-x-auto no-scrollbar mb-10 gap-2">
          {caseStudies.map((cs, idx) => (
            <button
              key={cs.slug}
              onClick={() => setActiveTab(idx)}
              className={`pb-4 px-4 text-sm font-bold whitespace-nowrap border-b-2 transition-all ${
                activeTab === idx 
                  ? 'border-amber-600 text-amber-650' 
                  : 'border-transparent text-slate-450 hover:text-slate-850 hover:border-slate-300'
              }`}
            >
              {cs.client}
            </button>
          ))}
        </div>

        {/* Case Study Details Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-start"
          >
            {/* Left Column: Visuals & Gallery */}
            <div className="lg:col-span-5 space-y-6">
              {/* Hero Image */}
              <div className="bg-white p-3 rounded-3xl border border-slate-100 shadow-sm">
                <div className="relative aspect-video lg:aspect-[4/3] rounded-2xl overflow-hidden bg-slate-50">
                  <img src={activeCS.image} alt={activeCS.title} className="w-full h-full object-cover" />
                </div>
              </div>

              {/* Gallery Grid */}
              {activeCS.gallery.length > 0 && (
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-slate-450 font-bold mb-3 flex items-center gap-1.5">
                    <ImageIcon size={14} />
                    Project Gallery
                  </h4>
                  <div className="grid grid-cols-3 gap-3">
                    {activeCS.gallery.map((img, idx) => (
                      <div key={idx} className="aspect-square rounded-xl overflow-hidden bg-white border border-slate-100 p-1">
                        <img src={img} alt={`Gallery image ${idx}`} className="w-full h-full object-cover rounded-lg" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Narrative */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Client & Title Header */}
              <div>
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  <span className="flex items-center gap-1">
                    <Building size={14} className="text-slate-400" />
                    {activeCS.client}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} className="text-slate-400" />
                    Annual Program
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight leading-tight">
                  {activeCS.title}
                </h2>
                <p className="text-sm font-semibold text-amber-600 mt-1.5">{activeCS.subtitle}</p>
              </div>

              {/* Overview */}
              <div>
                <h4 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-2">Overview</h4>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">{activeCS.overview}</p>
              </div>

              {/* Deliverables */}
              <div>
                <h4 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-3 flex items-center gap-1.5">
                  <Award size={14} className="text-slate-400" />
                  Key Deliverables
                </h4>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {activeCS.deliverables.map((del, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-amber-500 shrink-0 mt-0.5" />
                      <span className="leading-tight">{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Results Metrices */}
              <div>
                <h4 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-3 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-slate-450" />
                  Project Results & Impact
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeCS.results.map((res, i) => (
                    <div key={i} className="p-4 bg-amber-50/30 border border-amber-100/60 rounded-2xl text-left flex gap-3">
                      <CheckCircle2 size={18} className="text-amber-600 shrink-0 mt-0.5" />
                      <span className="text-xs md:text-sm font-semibold text-slate-750 leading-snug">
                        {res}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inquire widget */}
              <div className="p-6 bg-slate-900 text-white rounded-3xl space-y-4 shadow-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />
                
                <div>
                  <span className="block text-[10px] text-amber-400 uppercase tracking-widest font-bold">B2B Solutions</span>
                  <h3 className="text-lg font-bold tracking-tight mt-0.5">Need a Similar Gifting Solution?</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Get in touch with an account executive to design a custom program for your company.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={() => openInquiry(`Program: ${activeCS.client}`)}
                    className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 shadow-md shadow-amber-600/10"
                  >
                    <span>Request Similar Proposal</span>
                    <ArrowRight size={14} />
                  </button>
                  <a
                    href={`https://wa.me/919999999999?text=Hi! I am interested in a corporate gifting program similar to ${encodeURIComponent(activeCS.client)}.`}
                    target="_blank"
                    className="px-6 py-2.5 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle size={14} className="text-emerald-500" />
                    <span>WhatsApp Discuss</span>
                  </a>
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  );
}
