'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useInquiry } from '@/context/InquiryContext';
import { categories } from '@/data/mockData';
import { ChevronDown, Menu, X, PhoneCall, Gift, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const { openInquiry } = useInquiry();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

  // Monitor scroll for header background opacity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on page change
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMobileMenuOpen(false);
      setIsMegaMenuOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Collections', href: '/collections', hasDropdown: true },
    { name: 'Case Studies', href: '/case-studies' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-100 py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <img 
                src="/logo.png" 
                alt="Corporate Office Solutionind" 
                className="h-10 md:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                
                if (link.hasDropdown) {
                  return (
                    <div 
                      key={link.name} 
                      className="relative"
                      onMouseEnter={() => setIsMegaMenuOpen(true)}
                      onMouseLeave={() => setIsMegaMenuOpen(false)}
                    >
                      <button
                        className={`flex items-center gap-1.5 text-sm font-medium transition py-2 ${
                          isActive || isMegaMenuOpen ? 'text-amber-600' : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        {link.name}
                        <ChevronDown size={14} className={`transition-transform duration-200 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {/* Mega Menu */}
                      <AnimatePresence>
                        {isMegaMenuOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.15 }}
                            className="absolute left-1/2 -translate-x-1/2 top-full w-[600px] bg-white rounded-2xl shadow-xl border border-slate-100 p-6 grid grid-cols-3 gap-6"
                          >
                            {/* Columns 1 & 2: Categories */}
                            <div className="col-span-2">
                              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 px-3">
                                Browse Categories
                              </h4>
                              <div className="grid grid-cols-2 gap-1">
                                {categories.map((cat) => (
                                  <Link
                                    key={cat.slug}
                                    href={`/collections/${cat.slug}`}
                                    className="p-2.5 rounded-lg hover:bg-slate-50 transition text-left group/item"
                                  >
                                    <span className="block text-sm font-medium text-slate-800 group-hover/item:text-amber-600 transition">
                                      {cat.name}
                                    </span>
                                    <span className="block text-xs text-slate-400 mt-0.5 line-clamp-1">
                                      {cat.description}
                                    </span>
                                  </Link>
                                ))}
                              </div>
                            </div>

                            {/* Column 3: Feature Callout */}
                            <div className="bg-slate-50 rounded-xl p-4 flex flex-col justify-between border border-slate-100">
                              <div>
                                <span className="inline-block px-2 py-0.5 text-[10px] font-bold text-white bg-slate-900 rounded mb-2">
                                  BEST SELLER
                                </span>
                                <h4 className="text-sm font-bold text-slate-900">
                                  Employee Onboarding Welcome Kits
                                </h4>
                                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                                  Complete customizable kits packed in luxury magnetic boxes.
                                </p>
                              </div>
                              <Link 
                                href="/collections/welcome-kits" 
                                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-amber-700 transition mt-3"
                              >
                                View Kits
                                <ArrowRight size={12} />
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-sm font-medium transition py-2 ${
                      isActive ? 'text-amber-600 font-semibold' : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              <a 
                href="tel:+919999999999" 
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-950 transition"
              >
                <PhoneCall size={14} className="text-slate-400" />
                <span>+91 99999 99999</span>
              </a>
              <button
                onClick={() => openInquiry()}
                className="px-4 py-2 bg-slate-900 text-white font-medium text-sm rounded-lg hover:bg-amber-600 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-sm btn-shine"
              >
                Request Quote
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-3">
              <button
                onClick={() => openInquiry()}
                className="px-3 py-1.5 bg-slate-900 text-white font-medium text-xs rounded-lg hover:bg-slate-800 transition"
              >
                Inquire
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition"
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-40 md:hidden bg-slate-900/40 backdrop-blur-sm">
            {/* Drawer Backdrop click close */}
            <motion.div 
              className="absolute inset-0"
              onClick={() => setIsMobileMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Drawer Body */}
            <motion.div
              className="absolute top-0 right-0 h-full w-[280px] bg-white p-6 shadow-2xl flex flex-col justify-between"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-50 pb-4">
                  <span className="text-lg font-bold text-slate-900">Menu</span>
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1 text-slate-400 hover:text-slate-700"
                  >
                    <X size={20} />
                  </button>
                </div>

                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                    return (
                      <div key={link.name}>
                        <Link
                          href={link.href}
                          className={`block text-base font-medium py-1.5 transition ${
                            isActive ? 'text-amber-600 font-semibold' : 'text-slate-600 hover:text-slate-950'
                          }`}
                        >
                          {link.name}
                        </Link>
                        {link.hasDropdown && (
                          <div className="pl-4 mt-2 border-l border-slate-100 flex flex-col gap-2">
                            {categories.slice(0, 4).map((cat) => (
                              <Link
                                key={cat.slug}
                                href={`/collections/${cat.slug}`}
                                className="text-xs text-slate-500 hover:text-amber-600 py-1 block"
                              >
                                {cat.name}
                              </Link>
                            ))}
                            <Link
                              href="/collections"
                              className="text-xs text-amber-600 font-bold hover:underline py-1 block"
                            >
                              All Collections &rarr;
                            </Link>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-slate-50 pt-6 space-y-4">
                <a 
                  href="tel:+919999999999" 
                  className="flex items-center gap-2 text-sm text-slate-600 font-medium hover:text-slate-950"
                >
                  <PhoneCall size={16} />
                  <span>+91 99999 99999</span>
                </a>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openInquiry();
                  }}
                  className="w-full py-2.5 bg-slate-900 text-white font-medium text-sm rounded-lg text-center hover:bg-slate-800 transition shadow-sm btn-shine"
                >
                  Request Quote
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
