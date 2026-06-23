'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Gift, Mail, Phone, MapPin, Send, ArrowUpRight } from 'lucide-react';
import { categories } from '@/data/mockData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
        {/* Column 1: Brand & Desc */}
        <div className="lg:col-span-2 space-y-4">
          <Link href="/" className="flex items-center gap-2 group">
            <img 
              src="/logo-light.png" 
              alt="Corporate Office Solutionind" 
              className="h-10 md:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>
          <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
            Elevating professional relationships through custom-curated premium corporate gifting, high-precision printing, and professional office stationery solutions.
          </p>
          
          {/* Newsletter Form */}
          <div className="pt-2">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-2">
              Subscribe to catalogs & trends
            </h4>
            <form onSubmit={handleSubscribe} className="relative max-w-sm">
              <input 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter work email..." 
                className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition pr-12"
              />
              <button 
                type="submit"
                className="absolute right-1.5 top-1.5 p-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-md transition"
              >
                <Send size={14} />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-emerald-400 mt-2">
                Thank you! Catalog subscription confirmed.
              </p>
            )}
          </div>
        </div>

        {/* Column 2: Collections */}
        <div>
          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
            Collections
          </h3>
          <ul className="space-y-2.5 text-sm">
            {categories.slice(0, 5).map((cat) => (
              <li key={cat.slug}>
                <Link 
                  href={`/collections/${cat.slug}`} 
                  className="hover:text-amber-500 transition-colors flex items-center group/link justify-between text-slate-400"
                >
                  <span>{cat.name}</span>
                  <ArrowUpRight size={10} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Quick Links */}
        <div>
          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
            Corporate
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li>
              <Link href="/about" className="hover:text-amber-500 transition">About Us</Link>
            </li>
            <li>
              <Link href="/case-studies" className="hover:text-amber-500 transition">Case Studies</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-amber-500 transition">Inquire Now</Link>
            </li>
            <li>
              <Link href="/collections" className="hover:text-amber-500 transition">All Products</Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact info */}
        <div>
          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
            Get in touch
          </h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="text-amber-500 shrink-0 mt-0.5" />
              <span>101 Innovation Boulevard, Tech Park, Suite 400</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="text-amber-500 shrink-0" />
              <a href="tel:+919999999999" className="hover:text-amber-500 transition">+91 99999 99999</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="text-amber-500 shrink-0" />
              <a href="mailto:sales@solutionind.com" className="hover:text-amber-500 transition">sales@solutionind.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-center lg:flex lg:justify-between lg:text-left text-xs text-slate-500">
        <p>
          &copy; {new Date().getFullYear()} Corporate Office Solutionind. All rights reserved. Corporate Office Solutionind is a mock demo agency project.
        </p>
        <p className="mt-2 lg:mt-0">
          Designed and built for high-performance premium B2B corporate branding.
        </p>
      </div>
    </footer>
  );
}
