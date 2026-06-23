import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { InquiryProvider } from '@/context/InquiryContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InquiryModal from '@/components/InquiryModal';
import CustomCursor from '@/components/CustomCursor';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Corporate Office Solutionind | Premium Corporate Gifting, Printing & Stationery Solutions',
  description: 'Custom B2B corporate gifting, printing, and stationery. Order bespoke employee welcome kits, luxury festive hampers, branded tech accessories, and sustainable office essentials. Global delivery, price on request.',
  keywords: 'corporate office solutionind, corporate gifting, printing, stationery, B2B gifts, welcome kit, employee onboarding, luxury hampers, sustainable corporate gifts',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-50/50 flex flex-col text-slate-900 font-sans selection:bg-amber-100 selection:text-amber-900">
        <InquiryProvider>
          <CustomCursor />
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <InquiryModal />
        </InquiryProvider>
      </body>
    </html>
  );
}
