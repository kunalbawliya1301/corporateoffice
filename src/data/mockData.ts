import { Product, Category, CaseStudy, Testimonial, FAQItem } from '../types';

export const categories: Category[] = [
  {
    slug: 'welcome-kits',
    name: 'Welcome Kits',
    description: 'Perfect onboarding experiences for new hires with custom branded gear in premium packaging.',
    image: '/images/products/welcome-kit.jpg',
    count: 6,
  },
  {
    slug: 'drinkware',
    name: 'Drinkware',
    description: 'Double-walled vacuum insulated tumblers, eco-friendly bamboo bottles, and matte finish mugs.',
    image: '/images/products/tumbler.jpg',
    count: 8,
  },
  {
    slug: 'electronics',
    name: 'Electronics',
    description: 'High-quality wireless chargers, fast-charging power banks, and premium audio gear.',
    image: '/images/products/power-bank.jpg',
    count: 5,
  },
  {
    slug: 'bags',
    name: 'Bags & Backpacks',
    description: 'Anti-theft executive backpacks, travel duffels, and minimalist tech organizer pouches.',
    image: '/images/products/backpack.jpg',
    count: 4,
  },
  {
    slug: 'sustainable',
    name: 'Sustainable Gifts',
    description: 'Eco-conscious gifts made from recycled PET, cork, bamboo, and wheat straw materials.',
    image: '/images/products/desk-mat.jpg',
    count: 5,
  },
  {
    slug: 'office-essentials',
    name: 'Office Essentials',
    description: 'Sleek desk mats, customizable journals, executive pens, and organizers.',
    image: '/images/products/journal.jpg',
    count: 6,
  },
  {
    slug: 'tech-accessories',
    name: 'Tech Accessories',
    description: 'Desk mats, phone stands, cord organizers, and premium mouse pads.',
    image: '/images/products/tech-pouch.jpg',
    count: 4,
  },
  {
    slug: 'lifestyle',
    name: 'Lifestyle Gifts',
    description: 'Premium apparel, travel comfort kits, and curated luxury hampers.',
    image: '/images/products/lifestyle-kit.jpg',
    count: 4,
  }
];

export const products: Product[] = [
  {
    slug: 'premium-corporate-tumbler',
    name: 'Premium Insulated Corporate Tumbler',
    category: 'Drinkware',
    categorySlug: 'drinkware',
    description: 'A double-walled vacuum insulated bottle that keeps beverages cold for 24 hours or hot for 12 hours. Featuring a sweat-free powder coat matte finish.',
    longDescription: 'Crafted from food-grade 18/8 stainless steel, this premium corporate tumbler is the gold standard for office and travel hydration. Its double-wall vacuum insulation maintains the ideal drink temperature while the condensation-free exterior ensures a confident grip. The sleek leak-proof lid comes with a sliding cover. Customizable with high-precision laser engraving or screen printing of your corporate logo.',
    features: [
      'Double-wall 18/8 Stainless Steel vacuum insulation',
      'Leak-proof BPA-free slider lid',
      'Keeps hot for 12h, cold for 24h',
      'Condensation-free matte powder coat finish',
      'Fits standard cup holders'
    ],
    brandingOptions: [
      'Laser Engraving (Silver / Gold finish)',
      'Screen Printing (Up to 4 colors)',
      'Custom Box Sleeve Packaging'
    ],
    images: [
      '/images/products/tumbler.jpg',
      '/images/products/tumbler-detail-1.jpg',
      '/images/products/tumbler-detail-2.jpg'
    ],
    specs: {
      'Capacity': '500 ml / 17 oz',
      'Material': '18/8 Food-Grade Stainless Steel',
      'Dimensions': '7cm x 22.5cm',
      'Weight': '290g',
      'Certifications': 'FDA Approved, BPA-Free'
    },
    isFeatured: true,
    isHero: true
  },
  {
    slug: 'executive-welcome-kit',
    name: 'Executive Employee Welcome Kit',
    category: 'Welcome Kits',
    categorySlug: 'welcome-kits',
    description: 'Showcase your brand and welcome new employees with a high-end curated gift box containing onboarding essentials.',
    longDescription: 'Make a powerful first impression on day one. Our signature Executive Welcome Kit is carefully arranged in a premium black matte presentation box with customized foil stamping. The set includes a premium hardbound vegan leather journal, an elegant matte black executive gel pen, a 500ml insulated stainless steel tumbler, and a water-resistant tech organizer pouch. Everything is secured in custom die-cut foam.',
    features: [
      'Premium black rigid gift box with magnetic closure',
      'Vegan leather A5 journal (160 pages, ruled)',
      'Matte black executive rollerball gel pen',
      '500ml vacuum insulated steel tumbler',
      'Water-resistant canvas tech organizer pouch'
    ],
    brandingOptions: [
      'Foil Stamping (Gold/Silver/Rose Gold on box)',
      'Debossing on Journal Cover',
      'Laser Engraving on Tumbler & Pen',
      'Direct UV Print on Box Cover'
    ],
    images: [
      '/images/products/welcome-kit.jpg',
      '/images/products/welcome-kit-detail-1.jpg',
      '/images/products/welcome-kit-detail-2.jpg'
    ],
    specs: {
      'Box Size': '32cm x 26cm x 10cm',
      'Total Weight': '1.2 kg',
      'Journal Size': 'A5 (14.8cm x 21cm)',
      'Lead Time': '10-15 business days'
    },
    isFeatured: true
  },
  {
    slug: 'eco-friendly-starter-kit',
    name: 'Eco-Friendly Starter Kit',
    category: 'Welcome Kits',
    categorySlug: 'welcome-kits',
    description: 'An eco-conscious onboarding package made entirely from renewable, biodegradable, and sustainable materials.',
    longDescription: 'Demonstrate your company’s commitment to sustainability from day one. The Eco-Friendly Starter Kit features our signature bamboo-wrapped insulated flask, a soft-touch cork-bound notebook with recycled paper pages, a bamboo writing pen, and a natural jute tote bag. Packed in a 100% recycled kraft paper gift box with wood shavings filler.',
    features: [
      'Recycled Kraft gift box with personalized kraft sleeve',
      '450ml bamboo-wrapped stainless steel insulated flask',
      'A5 notebook with premium cork cover & recycled pages',
      'Retractable natural bamboo gel pen',
      'Eco-friendly natural jute tote bag with cotton handles'
    ],
    brandingOptions: [
      'Screen Printing (Organic inks on jute bag)',
      'Laser Engraving on Bamboo Flask & Pen',
      'Debossing or Laser Engraving on Cork Journal',
      'Eco-friendly card stock greeting card insert'
    ],
    images: [
      '/images/products/eco-kit.jpg',
      '/images/products/eco-kit-detail.jpg'
    ],
    specs: {
      'Box Size': '30cm x 25cm x 8.5cm',
      'Total Weight': '950g',
      'Flask Volume': '450 ml',
      'Paper Type': '100% Recycled Post-Consumer Waste'
    },
    isFeatured: true
  },
  {
    slug: 'sleek-power-bank',
    name: 'Sleek 10,000mAh Power Bank',
    category: 'Electronics',
    categorySlug: 'electronics',
    description: 'High-speed, pocket-sized external battery with carbon fiber pattern and multi-device fast charging.',
    longDescription: 'Keep your team connected on the go. This ultra-slim 10,000mAh power bank features Power Delivery (PD) 20W fast charging via USB-C and Quick Charge 3.0 via USB-A. Made with a durable fire-retardant ABS carbon fiber textured shell, it offers high impact resistance and a premium modern hand-feel. Fully customizable with high-resolution UV digital printing.',
    features: [
      '10,000mAh Lithium-Polymer capacity',
      'Dual output: USB-A (QC 3.0) and USB-C (PD 20W)',
      'Smart LED power indicator screen',
      'Ultra-thin profile (only 14mm thick)',
      'Built-in short-circuit and overcharge protection'
    ],
    brandingOptions: [
      'Full Color UV Digital Printing',
      'Laser Engraving on Metal Accent Bar',
      'Custom Gift Box Packaging'
    ],
    images: [
      '/images/products/power-bank.jpg',
      '/images/products/power-bank-detail.jpg'
    ],
    specs: {
      'Capacity': '10,000 mAh / 37Wh',
      'Input Port': 'USB-C (PD 18W)',
      'Output Ports': '1x USB-C (PD 20W), 1x USB-A (18W)',
      'Dimensions': '13.5cm x 6.8cm x 1.4cm',
      'Weight': '198g'
    },
    isFeatured: true
  },
  {
    slug: 'sleek-laptop-backpack',
    name: 'Sleek Anti-Theft Laptop Backpack',
    category: 'Bags & Backpacks',
    categorySlug: 'bags',
    description: 'Minimalist water-resistant executive backpack with TSA-friendly flat opening and integrated USB port.',
    longDescription: 'The ultimate backpack for modern professionals. Designed with a clean, hard-shell front profile using water-resistant Oxford fabric, it features a hidden back zipper design to prevent theft. Inside, dedicated padded compartments protect laptops up to 16 inches and tablets. Integrated external USB charging port keeps electronics powered up during long commutes.',
    features: [
      'Hidden anti-theft zipper layout',
      'Water-resistant and scratch-proof Oxford fabric',
      'Padded compartment for laptops up to 16 inches',
      '180-degree TSA lay-flat opening for easy airport checks',
      'Luggage pass-through strap for travel convenience'
    ],
    brandingOptions: [
      'Premium metal badge with laser engraved logo',
      'Reflective screen printing',
      'Custom rubber zipper pulls'
    ],
    images: [
      '/images/products/backpack.jpg',
      '/images/products/backpack-detail.jpg'
    ],
    specs: {
      'Capacity': '18 Liters',
      'Dimensions': '44cm x 30cm x 14cm',
      'Weight': '820g',
      'Laptop Sleeve': 'Fits up to 16" MacBook Pro'
    },
    isFeatured: false
  },
  {
    slug: 'cork-desk-mat',
    name: 'Minimalist Cork & Felt Desk Mat',
    category: 'Sustainable Gifts',
    categorySlug: 'sustainable',
    description: 'A premium double-sided desk blotter crafted from natural organic cork and soft merino wool felt.',
    longDescription: 'Elevate your team\'s workspace. This large premium desk mat is reversible: one side features smooth natural organic cork (harvested responsibly), providing a water-resistant, easy-to-clean workspace. The other side features luxurious merino wool felt, offering warmth and padding. Provides a steady, anti-slip surface for laptops, keyboards, and mice.',
    features: [
      'Reversible design: Natural Cork or Soft Wool Felt',
      'Water-resistant, stain-resistant cork surface',
      'Protects desk from scratches, spills, and heat',
      'Large surface area accommodates laptop, mouse, and keyboard',
      'Eco-friendly, biodegradable, and sustainable'
    ],
    brandingOptions: [
      'Laser Burn Engraving on cork',
      'Stitched leatherette logo tag',
      'Custom Kraft paper roll packaging'
    ],
    images: [
      '/images/products/desk-mat.jpg',
      '/images/products/desk-mat-detail.jpg'
    ],
    specs: {
      'Dimensions': '80cm x 40cm x 0.3cm',
      'Materials': 'Natural Portuguese Oak Cork, Merino Wool Felt',
      'Thickness': '3 mm',
      'Cleaning': 'Wipe clean with damp cloth'
    },
    isFeatured: false
  },
  {
    slug: 'noise-cancelling-earbuds',
    name: 'Pro ANC Wireless Earbuds',
    category: 'Electronics',
    categorySlug: 'electronics',
    description: 'Active Noise Cancelling Bluetooth 5.3 earbuds in a premium soft-touch matte black charging case.',
    longDescription: 'Help your employees stay focused in open-office environments or during transit. The Pro ANC Earbuds offer hybrid Active Noise Cancelling (up to 30dB) along with transparency mode. Engineered with 10mm dynamic drivers, they deliver rich, crisp audio. Featuring smart touch controls, IPX5 water resistance, and 30 hours of total playtime with the compact charging case.',
    features: [
      'Hybrid Active Noise Cancelling (ANC) & Transparency mode',
      'Bluetooth 5.3 for seamless multi-device connection',
      'Up to 6 hours playtime on single charge (30h with case)',
      'IPX5 sweat and water resistance',
      'Quad-microphone array with clear-call beamforming technology'
    ],
    brandingOptions: [
      'High-precision UV printing on charging case lid',
      'Laser engraving on metal hinges',
      'Customized premium gift sleeve'
    ],
    images: [
      '/images/products/earbuds.jpg',
      '/images/products/earbuds-detail.jpg'
    ],
    specs: {
      'Bluetooth Version': 'V5.3',
      'Battery (Case)': '400 mAh Type-C',
      'Driver Size': '10 mm',
      'Charging Time': '1.5 Hours'
    },
    isFeatured: true
  },
  {
    slug: 'premium-tech-pouch',
    name: 'Premium Tech Organizer Pouch',
    category: 'Tech Accessories',
    categorySlug: 'tech-accessories',
    description: 'An accordion-style organizer for chargers, cables, dongles, and travel accessories.',
    longDescription: 'Tame the cable clutter. Our Premium Tech Organizer Pouch features an accordion-style interior layout with elastic loops, mesh pockets, and zipped compartments to neatly house power bricks, mouse, cables, and flash drives. Constructed with a heavy-duty, water-repellent recycled polyester canvas exterior and YKK zippers.',
    features: [
      'Accordion-style layout for high visibility access',
      'Water-repellent recycled 900D polyester canvas shell',
      '12 elastic loops, 4 mesh pockets, 1 zipper compartment',
      'External pocket with cable pass-through for charging',
      'Side handles and dual zipper pull system'
    ],
    brandingOptions: [
      'Laser engraved metal badge',
      'Heat transfer print (Full color)',
      'Custom zip tags with debossed logo'
    ],
    images: [
      '/images/products/tech-pouch.jpg',
      '/images/products/tech-pouch-detail.jpg'
    ],
    specs: {
      'Volume': '2 Liters',
      'Dimensions': '24cm x 15cm x 9cm',
      'Material': 'Recycled PET 900D Polyester',
      'Weight': '210g'
    },
    isFeatured: false
  }
];

export const caseStudies: CaseStudy[] = [
  {
    slug: 'employee-welcome-kits-techcorp',
    title: 'Onboarding Excellence: 1,200 Welcome Kits for TechCorp',
    subtitle: 'Setting the right tone from Day 1 for a globally distributed workforce.',
    image: '/images/case-studies/welcome-kits-techcorp.jpg',
    client: 'TechCorp Solutions',
    overview: 'TechCorp, a fast-growing global SaaS company, needed a reliable partner to curate, brand, warehouse, and drop-ship premium onboarding kits to 1,200 new hires across 14 countries. The objective was to create a unified first-day onboarding experience that excited employees and made them feel connected to the company culture, even while working remotely.',
    deliverables: [
      'Curated Custom Rigid Boxes with magnetic lids and metallic gold foil stamping',
      'Custom-branded matte black insulated tumblers with laser engraved logos',
      'A5 Vegan leather notebooks with embossed company brand guidelines',
      'High-performance sleek PD power banks with customized prints',
      'Customized printed welcome booklet and handwritten greetings notes'
    ],
    results: [
      '1,200 onboarding kits successfully delivered across 14 countries with zero breakages',
      '94% onboarding satisfaction rate reported by new employees in TechCorp HR surveys',
      'Over 400+ organic employee posts on LinkedIn showing off their welcome boxes, generating massive positive brand exposure',
      'Reduced HR logistics management overhead by outsourcing full fulfillment'
    ],
    gallery: [
      '/images/case-studies/techcorp-1.jpg',
      '/images/case-studies/techcorp-2.jpg',
      '/images/case-studies/techcorp-3.jpg'
    ]
  },
  {
    slug: 'diwali-gift-hampers-fintech',
    title: 'Festive Cheer: Premium Diwali Hampers for Fintech Giant',
    subtitle: 'Spreading warmth and appreciation with luxury custom-curated festive boxes.',
    image: '/images/case-studies/diwali-fintech.jpg',
    client: 'Apex Capital',
    overview: 'Apex Capital, a premium wealth management and investment firm, wanted to express gratitude to their top 500 VIP clients and corporate partners during the Diwali festive season. They requested custom hampers that blended traditional Indian heritage with contemporary premium aesthetics, avoiding generic corporate gift options.',
    deliverables: [
      'Handcrafted pine wood presentation boxes with slide-out acrylic tops and laser engraving',
      'Hand-poured organic soy wax candles in brass containers',
      'Gourmet artisanal nut mixes in customized glass jars with cork lids',
      'Sustainably sourced organic bamboo-wood tea sets with vacuum canisters',
      'Eco-friendly seed-paper greeting cards printed with soy inks'
    ],
    results: [
      '500 luxury hampers prepared, hand-packed, and delivered directly to VIP residences',
      'Excellent positive client feedback, leading to an increase in corporate account retention',
      '100% plastic-free packaging, aligning with Apex Capital’s Net Zero commitment'
    ],
    gallery: [
      '/images/case-studies/diwali-1.jpg',
      '/images/case-studies/diwali-2.jpg'
    ]
  },
  {
    slug: 'branded-merchandise-innovate',
    title: 'Brand Unity: Custom Corporate Swag for Innovate Conference',
    subtitle: 'Equipping 3,000 conference attendees with high-utility branded merchandise.',
    image: '/images/case-studies/innovate-conf.jpg',
    client: 'Innovate Global',
    overview: 'Innovate Global hosted their flagship annual developer conference in San Francisco. They needed 3,000 high-quality swag bags for attendees that would actually be kept and used, rather than discarded as landfill trash. The items had to reflect the modern tech-forward vibe of the conference.',
    deliverables: [
      'Eco-friendly recycled cotton canvas tote bags with full-color screen print',
      'Custom shaped PVC keychains and premium sticker sheets',
      'Pro ANC Earbuds with customized conference branding on the charging case',
      'Premium metal clicker gel pens with matte finish body'
    ],
    results: [
      '3,000 swag bags fully produced and delivered to the venue 2 days ahead of schedule',
      'Huge popularity at the swag booth, with 100% of inventory distributed',
      'High post-conference utility: attendee feedback indicated the earbuds and bags became daily use items'
    ],
    gallery: [
      '/images/case-studies/innovate-1.jpg',
      '/images/case-studies/innovate-2.jpg'
    ]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: "The team simplified our onboarding process entirely. The welcome kits are incredibly premium, and our new hires constantly share photos on LinkedIn. Their quality control and global shipping coordination are outstanding.",
    author: "Sarah Jenkins",
    role: "VP of People Operations",
    company: "TechCorp Solutions",
    avatar: "/images/testimonials/avatar-1.jpg"
  },
  {
    id: '2',
    quote: "We ordered 800 custom brass-and-wood hampers for our festive gifting. The design was absolutely breathtaking, and they took care of shipping directly to our VIP clients' homes. A truly flawless end-to-end service.",
    author: "Vikram Malhotra",
    role: "Director of Brand Marketing",
    company: "Apex Capital",
    avatar: "/images/testimonials/avatar-2.jpg"
  },
  {
    id: '3',
    quote: "Finding high-quality, eco-friendly gifts for corporate events is usually difficult. Their sustainable gifts range is extensive, actually premium, and highly customizable. It was a massive hit at our annual summit.",
    author: "Elena Rostova",
    role: "Head of Events",
    company: "GreenSphere Tech",
    avatar: "/images/testimonials/avatar-3.jpg"
  }
];

export const faqs: FAQItem[] = [
  {
    question: "What is the minimum order quantity (MOQ)?",
    answer: "Our Minimum Order Quantity (MOQ) depends on the product category. For custom welcome kits, the MOQ is 20 units. For individual items like drinkware, electronics, or notebooks, the standard MOQ is 50 units. Please contact us if you have a special request."
  },
  {
    question: "Can we customize individual items with employee names?",
    answer: "Yes! We specialize in personalization. In addition to printing your company logo, we can engrave or print individual names on notebooks, pens, tumblers, and boxes for a truly customized onboarding experience."
  },
  {
    question: "How long does production and delivery take?",
    answer: "Standard production takes 7 to 10 business days after digital mockups are approved. Shipping takes an additional 2 to 5 business days depending on location. For international deliveries or high-volume custom requests (1000+ units), we recommend planning 3 to 4 weeks in advance."
  },
  {
    question: "Do you offer international shipping?",
    answer: "Yes, we ship globally! We handle custom clearances, duties, and local drop-shipping to your offices or individual employee addresses worldwide. We provide full tracking logs for every shipment."
  },
  {
    question: "Can we mix and match items to create custom kits?",
    answer: "Absolutely. Our predefined kits are just templates. You can fully customize your boxes by choosing from any items in our catalog, selecting custom box sizes, filler materials, and card insert designs."
  },
  {
    question: "How do we request pricing and get a mockup?",
    answer: "Simply click the 'Request Quote' button on any product page, fill out the quick form with your required quantity and custom options, or click the WhatsApp button to chat with a dedicated account manager. We will provide pricing and a free 3D digital branding mockup within 24 hours."
  }
];
