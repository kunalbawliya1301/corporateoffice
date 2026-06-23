'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, CheckCircle, MessageCircle, Send, Clock, Building } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    interest: 'welcome-kits',
    budget: 'under-5000',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid work email';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.company.trim()) newErrors.company = 'Company is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        interest: 'welcome-kits',
        budget: 'under-5000',
        message: ''
      });
    }, 1200);
  };

  const handleWhatsApp = () => {
    const text = `Hi, I am interested in exploring B2B corporate gifting. Let's schedule a call to review options.`;
    window.open(`https://wa.me/919999999999?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="bg-slate-50/50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="text-xs font-semibold text-slate-400 mb-6 uppercase tracking-wider">
          <Link href="/" className="hover:text-slate-650 transition">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-slate-700">Contact Us</span>
        </nav>

        {/* Top Header */}
        <div className="relative bg-slate-900 rounded-3xl overflow-hidden p-8 md:p-12 mb-16 border border-slate-800 shadow-xl">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          <div className="absolute -left-20 -top-20 w-80 h-80 bg-amber-500/10 rounded-full filter blur-3xl" />
          
          <div className="relative z-10 max-w-2xl text-left text-white">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-amber-400 bg-amber-500/10 rounded-full border border-amber-400/20 uppercase tracking-widest mb-4">
              Get in Touch
            </span>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
              Connect With Gifting Experts
            </h1>
            <p className="text-sm md:text-base text-slate-300 mt-4 leading-relaxed">
              Have a bulk order, custom unboxing requirement, or employee kit request? Share your details below, and our account executives will contact you with mockups.
            </p>
          </div>
        </div>

        {/* Form and Info Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-start">
          
          {/* Left Column: Details & Map */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Info Cards */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6 text-left">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-b border-slate-50 pb-3">
                Corporate Office
              </h3>
              
              <ul className="space-y-4 text-sm text-slate-600">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-slate-900">Headquarters</h5>
                    <p className="mt-0.5">101 Innovation Boulevard, Tech Park, Suite 400, NY 10001</p>
                  </div>
                </li>
                
                <li className="flex items-start gap-3">
                  <Phone size={18} className="text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-slate-900">Call Us</h5>
                    <p className="mt-0.5 hover:text-amber-600 transition">
                      <a href="tel:+919999999999">+91 99999 99999</a>
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail size={18} className="text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-slate-900">Email Inquiry</h5>
                    <p className="mt-0.5 hover:text-amber-600 transition">
                      <a href="mailto:sales@solutionind.com">sales@solutionind.com</a>
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock size={18} className="text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-slate-900">Business Hours</h5>
                    <p className="mt-0.5">Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                  </div>
                </li>
              </ul>

              <div className="pt-2">
                <button
                  onClick={handleWhatsApp}
                  className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <MessageCircle size={16} />
                  <span>Start Live WhatsApp Chat</span>
                </button>
              </div>
            </div>

            {/* Google Map Mockup */}
            <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm relative h-64 overflow-hidden flex flex-col justify-end text-left">
              {/* Mock map style */}
              <div className="absolute inset-0 bg-slate-100 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-40" />
              {/* Map pin marker icon */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="relative">
                  <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-white border-2 border-white shadow-md animate-bounce">
                    <Building size={16} />
                  </div>
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1.5 bg-slate-900/10 rounded-full filter blur-sm" />
                </div>
              </div>

              <div className="relative z-10 bg-slate-950/80 backdrop-blur-md text-white p-3.5 rounded-xl text-xs flex items-center justify-between shadow-md">
                <div>
                  <span className="block font-bold">Corporate Office Solutionind Center</span>
                  <span className="block text-[10px] text-slate-350">Suite 400, Tech Park Boulevard</span>
                </div>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  className="px-2.5 py-1 bg-amber-650 hover:bg-amber-700 text-[10px] font-bold rounded-lg transition"
                >
                  Directions
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Inquiry Intake Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm">
              
              {!isSuccess ? (
                <div>
                  <div className="mb-6 text-left">
                    <span className="inline-block px-2.5 py-1 text-xs font-semibold text-amber-800 bg-amber-50 rounded-full mb-2">
                      Inquiry Intake
                    </span>
                    <h3 className="text-xl font-bold text-slate-900">Request Custom Catalog</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Our corporate design team reviews assets and logos to return digital mockups within 24 hours.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4 text-left">
                    
                    {/* Grid (Name, Email) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                        <input 
                          type="text" 
                          placeholder="Jane Doe"
                          className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 transition ${errors.name ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-200'}`}
                          value={formData.name}
                          onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                      </div>
                      
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Work Email</label>
                        <input 
                          type="email" 
                          placeholder="jane@company.com"
                          className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 transition ${errors.email ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-200'}`}
                          value={formData.email}
                          onChange={e => setFormData({ ...formData, email: e.target.value })}
                        />
                        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Grid (Company, Phone) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Company Name</label>
                        <input 
                          type="text" 
                          placeholder="Acme Corporation"
                          className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 transition ${errors.company ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-200'}`}
                          value={formData.company}
                          onChange={e => setFormData({ ...formData, company: e.target.value })}
                        />
                        {errors.company && <p className="text-xs text-red-500 mt-1">{errors.company}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Contact Number</label>
                        <input 
                          type="text" 
                          placeholder="+1 (555) 000-0000"
                          className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 transition ${errors.phone ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-200'}`}
                          value={formData.phone}
                          onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        />
                        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    {/* Grid (Interest, Budget) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Gifting Requirement</label>
                        <select 
                          className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 transition appearance-none"
                          value={formData.interest}
                          onChange={e => setFormData({ ...formData, interest: e.target.value })}
                        >
                          <option value="welcome-kits">Onboarding Welcome Kits</option>
                          <option value="drinkware">Insulated Drinkware</option>
                          <option value="hampers">Festive Gift Hampers</option>
                          <option value="electronics">Branded Tech & Swag</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Estimated Budget</label>
                        <select 
                          className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 transition appearance-none"
                          value={formData.budget}
                          onChange={e => setFormData({ ...formData, budget: e.target.value })}
                        >
                          <option value="under-5000">Under $5,000</option>
                          <option value="5000-10000">$5,000 - $10,000</option>
                          <option value="10000-25000">$10,000 - $25,000</option>
                          <option value="25000+">$25,000+</option>
                        </select>
                      </div>
                    </div>

                    {/* Message Details */}
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Additional Project Details</label>
                      <textarea 
                        rows={4}
                        placeholder="Please details target dates, logo details, print colors, packaging customization ideas..."
                        className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 transition resize-none"
                        value={formData.message}
                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button 
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 bg-slate-900 text-white font-semibold text-sm rounded-lg hover:bg-slate-800 transition shadow-sm flex items-center justify-center gap-1.5"
                      >
                        {isSubmitting ? (
                          <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <Send size={14} />
                            <span>Request Catalogs & Custom Proposal</span>
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-emerald-50 text-emerald-500 mb-4 border border-emerald-100">
                    <CheckCircle size={36} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Inquiry Intake Complete</h3>
                  <p className="text-xs text-slate-500 mt-2 px-4 max-w-sm mx-auto leading-relaxed">
                    Thank you for contacting Corporate Office Solutionind! A corporate advisor has received your project details and will send catalog listings and logo mockups within 24 hours.
                  </p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="mt-6 px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition"
                  >
                    Send Another Request
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
