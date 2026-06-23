'use client';

import React, { useState } from 'react';
import { useInquiry } from '@/context/InquiryContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, Building, User, Layers, MessageSquare, CheckCircle, MessageCircle } from 'lucide-react';

export default function InquiryModal() {
  const { isOpen, productName, closeInquiry } = useInquiry();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    quantity: '50',
    message: '',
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
      newErrors.email = 'Invalid email address';
    }
    if (!formData.company.trim()) newErrors.company = 'Company name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleWhatsApp = () => {
    const text = `Hi, I am interested in bulk inquiry for "${productName || 'Corporate Gifts'}". Details: Company: ${formData.company || 'N/A'}, Quantity: ${formData.quantity || '50'}. Please share catalogs.`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/919999999999?text=${encoded}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        {/* Backdrop click close */}
        <motion.div 
          className="absolute inset-0" 
          onClick={closeInquiry}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        {/* Modal Card */}
        <motion.div 
          className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white p-6 shadow-2xl z-10 border border-slate-100"
          initial={{ scale: 0.95, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        >
          {/* Close Button */}
          <button 
            onClick={closeInquiry}
            className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition"
          >
            <X size={20} />
          </button>

          {!isSuccess ? (
            <div>
              <div className="mb-5">
                <span className="inline-block px-2.5 py-1 text-xs font-semibold text-amber-800 bg-amber-50 rounded-full mb-2">
                  Bulk Quote Request
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  {productName ? `Inquire: ${productName}` : 'Request Custom Catalog & Pricing'}
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Fill out the form below. Our corporate executive will share catalogs and high-accuracy mockups within 24 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-3 text-slate-400" />
                    <input 
                      type="text"
                      className={`w-full pl-9 pr-3 py-2 text-sm rounded-lg border bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 transition ${errors.name ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-200'}`}
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>

                {/* Grid (Email, Phone) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Work Email</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-3 text-slate-400" />
                      <input 
                        type="email"
                        className={`w-full pl-9 pr-3 py-2 text-sm rounded-lg border bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 transition ${errors.email ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-200'}`}
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Contact Number</label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3 top-3 text-slate-400" />
                      <input 
                        type="text"
                        className={`w-full pl-9 pr-3 py-2 text-sm rounded-lg border bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 transition ${errors.phone ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-200'}`}
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Grid (Company, Quantity) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Company Name</label>
                    <div className="relative">
                      <Building size={16} className="absolute left-3 top-3 text-slate-400" />
                      <input 
                        type="text"
                        className={`w-full pl-9 pr-3 py-2 text-sm rounded-lg border bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 transition ${errors.company ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-200'}`}
                        placeholder="Tech Solutions Ltd"
                        value={formData.company}
                        onChange={e => setFormData({ ...formData, company: e.target.value })}
                      />
                    </div>
                    {errors.company && <p className="text-xs text-red-500 mt-1">{errors.company}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Expected Quantity</label>
                    <div className="relative">
                      <Layers size={16} className="absolute left-3 top-3 text-slate-400" />
                      <select 
                        className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 transition appearance-none"
                        value={formData.quantity}
                        onChange={e => setFormData({ ...formData, quantity: e.target.value })}
                      >
                        <option value="20-50">20 - 50 units (MOQ)</option>
                        <option value="50-100">50 - 100 units</option>
                        <option value="100-500">100 - 500 units</option>
                        <option value="500+">500+ units</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Message / Branding Requirements</label>
                  <div className="relative">
                    <MessageSquare size={16} className="absolute left-3 top-3.5 text-slate-400" />
                    <textarea 
                      rows={3}
                      className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 transition resize-none"
                      placeholder="Logo engraving, custom box sleeves, delivery location, target date..."
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-2 pt-2">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 bg-slate-900 text-white font-medium text-sm rounded-lg hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 transition disabled:opacity-75 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      'Request Quote & Catalogs'
                    )}
                  </button>
                  <button 
                    type="button"
                    onClick={handleWhatsApp}
                    className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-medium text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={18} />
                    <span>Inquire via WhatsApp</span>
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <motion.div 
              className="text-center py-8"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-emerald-50 text-emerald-500 mb-4 border border-emerald-100">
                <CheckCircle size={36} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Quote Request Received!</h3>
              <p className="text-sm text-slate-500 mt-2 px-4 max-w-sm mx-auto">
                Thank you! A corporate gifting advisor has been assigned to your inquiry. We will email your custom proposal, catalogs, and a digital 3D logo mockup within 24 hours.
              </p>
              <button 
                onClick={closeInquiry}
                className="mt-6 px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition"
              >
                Close Window
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
