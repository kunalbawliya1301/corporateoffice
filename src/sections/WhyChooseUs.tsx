'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Truck, Users, Award, ShieldCheck, HeartHandshake } from 'lucide-react';

const reasons = [
  {
    icon: <Award className="text-amber-600" size={24} />,
    title: 'Uncompromising Quality',
    desc: 'We source only premium materials, ensuring every item—from mugs to tech accessories—feels premium and lasts.'
  },
  {
    icon: <Sparkles className="text-amber-600" size={24} />,
    title: 'High-Precision Customization',
    desc: 'From laser engraving and debossing to bespoke box packaging, we execute branding to strict design guidelines.'
  },
  {
    icon: <Users className="text-amber-600" size={24} />,
    title: 'Dedicated Account Managers',
    desc: 'You\'ll work with a single expert who manages everything from concept, digital mockups, to production and dispatch.'
  },
  {
    icon: <Truck className="text-amber-600" size={24} />,
    title: 'End-to-End Warehousing & Shipping',
    desc: 'We store your swag and ship individual welcome boxes directly to your remote employees\' doorsteps globally.'
  },
  {
    icon: <ShieldCheck className="text-amber-600" size={24} />,
    title: 'Strict Quality Inspection',
    desc: 'Every single package goes through a triple inspection process to ensure branding is flawless before shipment.'
  },
  {
    icon: <HeartHandshake className="text-amber-600" size={24} />,
    title: 'Transparent Pricing & Simple Billing',
    desc: 'No hidden setup fees. Itemized corporate billing, flexible payment terms, and price-on-request consistency.'
  }
];

export default function WhyChooseUs() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring' as const, stiffness: 100, damping: 15 }
    }
  };

  return (
    <section className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full">
            Our Standards
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3 tracking-tight">
            The Corporate Office Solutionind Experience
          </h2>
          <p className="text-slate-500 mt-4 leading-relaxed">
            Corporate gifting shouldn&apos;t be a logistical nightmare. We streamline everything, acting as a reliable extension of your HR and Brand teams.
          </p>
        </div>

        {/* Reason Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="p-6 bg-slate-50 rounded-2xl border border-slate-100/80 hover:bg-white hover:border-slate-200 transition-all duration-300 group hover:shadow-lg hover:shadow-slate-100/50"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-slate-100 shadow-sm group-hover:bg-amber-50 transition duration-300">
                {reason.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mt-4 tracking-tight">
                {reason.title}
              </h3>
              <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
