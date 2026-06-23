'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FileSearch, Palette, FileCheck, Award, Ship } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: <FileSearch className="text-amber-600" size={20} />,
    title: 'Select & Curate',
    desc: 'Browse our catalog of individual products or share details of your target budget, theme, or custom items.'
  },
  {
    number: '02',
    icon: <Palette className="text-amber-600" size={20} />,
    title: 'Free Digital Mockups',
    desc: 'Submit your brand assets. Within 24 hours, our design team returns realistic digital branding mockups.'
  },
  {
    number: '03',
    icon: <FileCheck className="text-amber-600" size={20} />,
    title: 'Sample Approval',
    desc: 'Review high-resolution photos or a physical sample kit to verify quality and branding details.'
  },
  {
    number: '04',
    icon: <Award className="text-amber-600" size={20} />,
    title: 'Precision Production',
    desc: 'Upon approval, we run production, apply triple quality assurance inspections, and pack the items.'
  },
  {
    number: '05',
    icon: <Ship className="text-amber-600" size={20} />,
    title: 'Bulk or Drop-ship Delivery',
    desc: 'We ship the entire order to your office, or dropship custom individual boxes directly to remote addresses.'
  }
];

export default function ProcessSteps() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full">
            Our Process
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3 tracking-tight">
            How It Works
          </h2>
          <p className="text-slate-500 mt-4 leading-relaxed">
            We handle the heavy lifting of sourcing, branding, packing, and shipping so you can focus on building relationships.
          </p>
        </div>

        {/* Timeline Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative">
          
          {/* Connecting line (Desktop) */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-[60px] hidden lg:block z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative bg-white p-6 rounded-2xl border border-slate-100 flex flex-col items-center text-center shadow-sm z-10 hover:shadow-md transition-shadow duration-300"
            >
              {/* Number Circle */}
              <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center border-2 border-white shadow-md text-amber-700 font-bold text-sm -mt-10 mb-4 z-20">
                {step.number}
              </div>

              {/* Icon */}
              <div className="p-3 bg-slate-50 rounded-xl mb-3 border border-slate-100">
                {step.icon}
              </div>

              {/* Content */}
              <h3 className="font-bold text-slate-900 text-base tracking-tight">{step.title}</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
