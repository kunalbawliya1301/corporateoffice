export interface Product {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  description: string;
  longDescription?: string;
  features: string[];
  brandingOptions: string[];
  images: string[];
  specs: Record<string, string>;
  isFeatured?: boolean;
  isHero?: boolean;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
  count: number;
}

export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  client: string;
  overview: string;
  deliverables: string[];
  gallery: string[];
  results: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
