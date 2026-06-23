'useContext'; // Note: React 19 App router client context pattern
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface InquiryContextType {
  isOpen: boolean;
  productName: string;
  openInquiry: (productName?: string) => void;
  closeInquiry: () => void;
}

const InquiryContext = createContext<InquiryContextType | undefined>(undefined);

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [productName, setProductName] = useState('');

  const openInquiry = (name?: string) => {
    setProductName(name || '');
    setIsOpen(true);
  };

  const closeInquiry = () => {
    setIsOpen(false);
    setProductName('');
  };

  return (
    <InquiryContext.Provider value={{ isOpen, productName, openInquiry, closeInquiry }}>
      {children}
    </InquiryContext.Provider>
  );
}

export function useInquiry() {
  const context = useContext(InquiryContext);
  if (!context) {
    throw new Error('useInquiry must be used within an InquiryProvider');
  }
  return context;
}
