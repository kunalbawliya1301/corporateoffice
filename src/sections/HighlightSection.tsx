'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useInquiry } from '@/context/InquiryContext';
import { Gift, CheckCircle2, Box, Send, Sparkles } from 'lucide-react';

export default function HighlightSection() {
  const { openInquiry } = useInquiry();

  const benefits = [
    {
      icon: <CheckCircle2 className="text-amber-500 shrink-0" size={18} />,
      title: '100% Bespoke Branding',
      desc: 'Debossed leather notebook covers, laser-engraved steel tumblers, and custom boxes printed in high resolution.'
    },
    {
      icon: <Box className="text-amber-500 shrink-0" size={18} />,
      title: 'Premium Unboxing Presentation',
      desc: 'Secured inside rigid black matte boxes with magnetic closures, styled with custom tissue paper, stickers, and cards.'
    },
    {
      icon: <Send className="text-amber-500 shrink-0" size={18} />,
      title: 'Global Employee Drop-Shipping',
      desc: 'Send us your recipient addresses and we\'ll deliver kits directly to their homes, handling customs and tracking.'
    }
  ];

  return (
    <section className="py-20 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Product Illustration */}
          <motion.div 
            className="lg:col-span-6 relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            {/* Visual Backdrops */}
            <div className="absolute -top-8 -left-8 w-48 h-48 bg-amber-500/5 rounded-full filter blur-3xl" />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-blue-500/5 rounded-full filter blur-3xl" />
            
            {/* Card Frame */}
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-100 bg-white p-3">
              <div className="relative h-[380px] md:h-[450px] rounded-xl overflow-hidden">
                <img 
                  src="/images/products/welcome-kit.jpg" 
                  alt="Corporate Welcome Kit"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1">
                  <Sparkles size={12} className="text-amber-400" />
                  <span>Onboarding Bestseller</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Copy & Benefits */}
          <motion.div 
            className="lg:col-span-6 text-left"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="text-xs font-bold text-amber-600 uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full">
              New Hire Onboarding
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3 tracking-tight">
              Create an Unforgettable Day-One Experience
            </h2>
            <p className="text-slate-500 mt-4 leading-relaxed">
              Day one defines the employee journey. We design and ship custom onboarding packages that convey your company culture and make your hires feel like part of the family immediately, wherever they are in the world.
            </p>

            <div className="mt-8 space-y-5">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-4">
                  {benefit.icon}
                  <div>
                    <h4 className="text-base font-bold text-slate-900">{benefit.title}</h4>
                    <p className="text-sm text-slate-500 mt-0.5 leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => openInquiry('Executive Welcome Kit')}
                className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg shadow-md hover:scale-[1.02] transition-all"
              >
                Inquire About Welcome Kits
              </button>
              <Link
                href="/case-studies/employee-welcome-kits-techcorp"
                className="px-6 py-3 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold rounded-lg transition"
              >
                Read Case Study
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
