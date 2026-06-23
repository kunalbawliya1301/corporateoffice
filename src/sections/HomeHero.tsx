'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInquiry } from '@/context/InquiryContext';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const slides = [
  {
    image: '/images/products/welcome-kit.jpg',
    badge: 'Onboarding Excellence',
    title: 'Custom Welcome Kits for Modern Teams',
    description: 'Welcome new hires on day one with custom branded tech, notebooks, and drinkware arranged in luxury packaging.',
    ctaText: 'Design a Kit',
    product: 'Executive Welcome Kit'
  },
  {
    image: '/images/products/tumbler.jpg',
    badge: 'Sustainable Hydration',
    title: 'Premium Insulated Corporate Drinkware',
    description: 'Double-walled matte finish stainless steel tumblers designed to keep beverages hot or cold. High-precision laser engraving.',
    ctaText: 'Request Tumbler Quote',
    product: 'Premium Corporate Tumbler'
  },
  {
    image: '/images/products/eco-kit.jpg',
    badge: 'Eco-Friendly Gifts',
    title: 'Sustainably Sourced Corporate Hampers',
    description: 'Show your team and clients that you care about the planet with organic bamboo tea sets, cork notebooks, and recycled gear.',
    ctaText: 'Get Eco Quote',
    product: 'Eco-Friendly Starter Kit'
  }
];

export default function HomeHero() {
  const { openInquiry } = useInquiry();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((currentSlide + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((currentSlide - 1 + slides.length) % slides.length);

  return (
    <section className="relative w-full h-[600px] md:h-[650px] bg-slate-950 overflow-hidden">
      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Background Image with Overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-[6000ms] scale-105"
            style={{ backgroundImage: `url('${slides[currentSlide].image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent" />
          
          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-xl md:max-w-2xl text-left text-white">
                <motion.span
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-amber-400 bg-amber-500/10 rounded-full border border-amber-400/20 uppercase tracking-widest mb-4"
                >
                  <Sparkles size={12} />
                  {slides[currentSlide].badge}
                </motion.span>
                
                <motion.h1
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight"
                >
                  {slides[currentSlide].title}
                </motion.h1>
                
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="text-base md:text-lg text-slate-300 mt-4 leading-relaxed max-w-lg"
                >
                  {slides[currentSlide].description}
                </motion.p>
                
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="mt-8 flex flex-wrap gap-4"
                >
                  <button
                    onClick={() => openInquiry(slides[currentSlide].product)}
                    className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-amber-600/10 transition flex items-center gap-2 btn-shine"
                  >
                    <span>{slides[currentSlide].ctaText}</span>
                    <ArrowRight size={16} />
                  </button>
                  <button
                    onClick={() => openInquiry('Corporate Gift Catalog')}
                    className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-lg backdrop-blur-sm transition"
                  >
                    Download Catalog
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Nav Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/30 hover:bg-slate-900/60 border border-white/10 text-white transition hidden md:block"
      >
        <ChevronLeft size={24} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/30 hover:bg-slate-900/60 border border-white/10 text-white transition hidden md:block"
      >
        <ChevronRight size={24} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              currentSlide === index ? 'bg-amber-500 w-6' : 'bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
