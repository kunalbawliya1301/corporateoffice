'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Heart, Sparkles, Send, Gift, Clock } from 'lucide-react';
import StatCounter from '@/components/StatCounter';

const values = [
  {
    icon: <Sparkles className="text-amber-600" size={22} />,
    title: 'Design-First Philosophy',
    desc: 'We believe corporate gifts should be beautiful. We discard generic items in favor of retail-grade design, curation, and premium presentation.'
  },
  {
    icon: <ShieldCheck className="text-amber-600" size={22} />,
    title: 'Flawless Execution',
    desc: 'From high-accuracy brand spacing guidelines to strict dispatch calendars, we treat corporate gifting with operational rigor.'
  },
  {
    icon: <Heart className="text-amber-600" size={22} />,
    title: 'Customer Centered',
    desc: 'Each corporate client works with a dedicated account manager who acts as their internal coordinator, saving time and hassle.'
  },
  {
    icon: <Send className="text-amber-600" size={22} />,
    title: 'Sustainable Initiatives',
    desc: 'We are committed to reducing corporate landfill waste by expanding our organic cork, bamboo, and recycled PET collections.'
  }
];

const team = [
  {
    name: 'Ananya Sharma',
    role: 'Founder & CEO',
    avatar: '/images/products/tumbler.jpg', // cohesive fallback image
    bio: 'Ex-Brand Director with 12+ years experience in luxury retail packaging and enterprise client relations.'
  },
  {
    name: 'Marcus Vance',
    role: 'Lead Curation Designer',
    avatar: '/images/products/welcome-kit.jpg',
    bio: 'Industrial designer passionate about minimalist desk accessories and premium tactile unboxing experiences.'
  },
  {
    name: 'Rahul Mehta',
    role: 'Global Logistics Lead',
    avatar: '/images/products/backpack.jpg',
    bio: 'Customs and shipping specialist ensuring B2B drop-shipping and clearance operations flow without delays.'
  }
];

const milestones = [
  { year: '2020', title: 'Company Founded', desc: 'Started with a mission to eliminate generic, low-quality plastic corporate swag.' },
  { year: '2022', title: 'Global Delivery Setup', desc: 'Launched direct drop-shipping to individual remote worker addresses across 10+ countries.' },
  { year: '2024', title: 'Sustainable Swag Launch', desc: 'Introduced 100% plastic-free boxes, natural cork organizers, and organic cotton bags catalog.' },
  { year: '2026', title: 'Industry Leader', desc: 'Proudly delivered over 50,000 corporate gifts to team members globally.' }
];

export default function AboutPage() {
  return (
    <div className="bg-slate-50/50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="text-xs font-semibold text-slate-400 mb-6 uppercase tracking-wider">
          <Link href="/" className="hover:text-slate-650 transition">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-slate-700">About Us</span>
        </nav>

        {/* Top Header */}
        <div className="relative bg-slate-900 rounded-3xl overflow-hidden p-8 md:p-12 mb-16 border border-slate-800 shadow-xl">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-amber-500/10 rounded-full filter blur-3xl" />
          
          <div className="relative z-10 max-w-2xl text-left text-white">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-amber-400 bg-amber-500/10 rounded-full border border-amber-400/20 uppercase tracking-widest mb-4">
              Our Story
            </span>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
              Corporate Gifting, Elevated
            </h1>
            <p className="text-sm md:text-base text-slate-300 mt-4 leading-relaxed">
              We started Corporate Office Solutionind with a simple conviction: corporate gifts, printing, and stationery should be items people actually look forward to receiving, use daily, and keep for years.
            </p>
          </div>
        </div>

        {/* Company Narrative & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-center mb-20 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="lg:col-span-7 text-left space-y-4">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Who We Are</span>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
              Say Goodbye to Boring Corporate Swag
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              Most corporate gifting consists of cheap plastic pens and generic mugs that end up discarded. Corporate Office Solutionind was built to change that. We partner with premium retail brands and organic manufacturers to curate functional, high-utility products.
            </p>
            <p className="text-sm md:text-base text-slate-650 leading-relaxed">
              We operate a fully integrated gifting logistics network. We don’t just print logos; we manage your inventory, handle luxury box packing with custom tissue wrapping, draft greeting cards, and drop-ship to multiple employee doorsteps globally.
            </p>
          </div>
          <div className="lg:col-span-5 relative aspect-video md:aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-sm">
            <img src="/images/products/welcome-kit.jpg" alt="Swag Curation" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Mission & Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Our Foundation</span>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mt-2">Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={i} className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm text-left hover:shadow-md transition">
                <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center mb-4 text-amber-600">
                  {v.icon}
                </div>
                <h3 className="font-bold text-slate-955 text-base tracking-tight">{v.title}</h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements stats banner */}
        <div className="py-12 bg-slate-900 text-white rounded-3xl mb-20 text-center grid grid-cols-2 lg:grid-cols-4 gap-8 shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />
          <div>
            <div className="text-3xl font-black text-amber-500">
              <StatCounter value={50000} suffix="+" />
            </div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mt-1">Gifts Shipped</p>
          </div>
          <div>
            <div className="text-3xl font-black text-amber-500">
              <StatCounter value={250} suffix="+" />
            </div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mt-1">B2B Clients</p>
          </div>
          <div>
            <div className="text-3xl font-black text-amber-500">
              <StatCounter value={99} suffix=".4%" />
            </div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mt-1">On-Time Fulfillment</p>
          </div>
          <div>
            <div className="text-3xl font-black text-amber-500">
              <StatCounter value={14} suffix="+" />
            </div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mt-1">Countries Supported</p>
          </div>
        </div>

        {/* Timeline Achievements */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Milestones</span>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mt-2">Company Timeline</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {milestones.map((m, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative text-left">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-650 bg-amber-50 px-2.5 py-0.5 rounded-full mb-3">
                  <Clock size={12} />
                  {m.year}
                </span>
                <h3 className="font-bold text-slate-900 text-sm tracking-tight">{m.title}</h3>
                <p className="text-xs text-slate-550 mt-1.5 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Members */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">People Behind Corporate Office Solutionind</span>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mt-2">Our Executive Team</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((t, i) => (
              <div key={i} className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition text-center flex flex-col items-center">
                <div className="w-24 h-24 rounded-full overflow-hidden bg-slate-100 border-2 border-slate-100 shadow-inner mb-4">
                  <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg tracking-tight">{t.name}</h3>
                <span className="text-xs text-amber-600 font-bold tracking-wide uppercase">{t.role}</span>
                <p className="text-xs text-slate-500 mt-3 leading-relaxed max-w-xs">{t.bio}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
