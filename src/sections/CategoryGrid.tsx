'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CategoryGrid() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 85,
        damping: 16,
      },
    },
  };

  // 6 balanced categories mapping perfectly to 4-cols x 3-rows bento grid
  const bentoItems = [
    {
      slug: 'welcome-kits',
      name: 'Office Utility',
      image: '/images/products/welcome-kit.jpg',
      classes: 'md:col-span-2 md:row-span-2 h-[400px] md:h-[500px]',
    },
    {
      slug: 'bags',
      name: 'Bags',
      image: '/images/products/backpack.jpg',
      classes: 'md:col-span-1 md:row-span-1 h-[200px] md:h-[238px]',
    },
    {
      slug: 'electronics',
      name: 'Electronics',
      image: '/images/products/power-bank.jpg',
      classes: 'md:col-span-1 md:row-span-1 h-[200px] md:h-[238px]',
    },
    {
      slug: 'sustainable',
      name: 'Sustainable',
      image: '/images/products/desk-mat.jpg',
      classes: 'md:col-span-2 md:row-span-1 h-[200px] md:h-[238px]',
    },
    {
      slug: 'drinkware',
      name: 'Drinkware',
      image: '/images/products/tumbler.jpg',
      classes: 'md:col-span-2 md:row-span-1 h-[200px] md:h-[238px]',
    },
    {
      slug: 'tech-accessories',
      name: 'Tech Accessories',
      image: '/images/products/tech-pouch.jpg',
      classes: 'md:col-span-2 md:row-span-1 h-[200px] md:h-[238px]',
    }
  ];

  return (
    <section className="py-20 bg-white border-y border-slate-100 relative overflow-hidden">
      {/* Decorative background gradients */}
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -left-40 w-96 h-96 bg-blue-500/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1 border border-amber-100 shadow-sm">
            <Sparkles size={12} className="text-amber-500" />
            Curated Gifting Catalogs
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Corporate Gifting Collections
          </h2>
          <p className="text-slate-500 mt-4 text-sm md:text-base leading-relaxed">
            Every item in our collection is curated for quality and utility, ready to be custom-branded with your corporate logo.
          </p>
        </div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          {bentoItems.map((item) => (
            <motion.div
              key={item.slug}
              variants={itemVariants}
              data-cursor="explore" // Liquid cursor morph trigger
              className={`group relative rounded-3xl overflow-hidden shadow-md border border-slate-100 hover:shadow-2xl hover:border-amber-500/10 transition-all duration-500 ${item.classes}`}
            >
              {/* Category Image with Scale on Hover */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                style={{ backgroundImage: `url('${item.image}')` }}
              />
              
              {/* Soft backdrop overlay */}
              <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/30 transition duration-500" />
              
              {/* Subtle card borders */}
              <div className="absolute inset-0 border border-white/5 group-hover:border-white/10 rounded-3xl pointer-events-none transition duration-500" />

              {/* Minimal White Pill Label */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-max z-10">
                <Link
                  href={`/collections/${item.slug}`}
                  className="bg-white text-slate-800 px-6 py-2.5 rounded-lg text-xs font-extrabold shadow-md tracking-widest uppercase transition-all duration-350 hover:bg-slate-950 hover:text-white hover:scale-105"
                >
                  <span>{item.name}</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
