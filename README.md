# Corporate Office Solutionind

A premium, design-first B2B corporate gifting, onboarding unboxing, and stationery catalog platform built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **Framer Motion**.

This platform is engineered to modernize and streamline the corporate gifting lifecycle—offering high-end unboxing curation, eco-friendly sustainable swag, and a seamless inquiry/quote system for HR and Brand management teams.

---

## 🏗️ Application Architecture

```mermaid
graph TD
    Client([Corporate Client]) -->|Explores Catalog| UI[Next.js App Router UI]
    UI -->|Customizes Qty / Action| Context[Inquiry Context & Modal]
    Context -->|Submits Request| API[Mock API / WhatsApp Integration]
    UI -->|Navigates Pages| Routes[Home, Collections, Products, About, Contact]
    Routes -->|Consumes Schemas| Data[Static Mock Data Store]
    Data -->|Types| Types[TypeScript Interfaces]
```

---

## ✅ What is Done (Completed Features)

### 1. Visual Experience & Design Language
*   **Rich Aesthetics**: Curated, dark-mode slate grids combined with premium warm amber/yellow accents representing luxury unboxing.
*   **Custom Interactive Cursor (`CustomCursor.tsx`)**: An advanced, spring-animated cursor that shifts size and shape dynamically when hovering over action blocks (displays tags like `view` and `read`), blends into interactive links, and hides completely on text inputs.
*   **Micro-Animations**: Smooth scroll-triggered fade-ins, card glows, accordion expanders, and button animations powered by **Framer Motion**.
*   **Responsive Shell**: Adaptive `Navbar` and `Footer` with sticky states, slide-out mobile drawer menus, and a product mega-menu listing all major catalog sections.

### 2. Page Router Directory (`src/app/`)
*   **Home Page (`/`)**: Integrates 12 marketing blocks including a trusted brand wall, custom category grids, product highlight showcases, testimonies, stat counters, and FAQ accordions.
*   **Collections (`/collections`)**: Complete search-supported catalog landing page categorizing products into categories like *Welcome Kits*, *Drinkware*, *Bags*, *Sustainable Gifts*, and *Tech Accessories*.
*   **Category Catalog Listing (`/collections/[category]`)**: Dynamic catalog pages allowing users to search products, sort (A to Z, Z to A), and filter dynamically based on brand execution methods (e.g., *Laser Engraving*, *Debossing*, *Screen Printing*, *UV Printing*).
*   **Product Detail Showcase (`/products/[slug]`)**: Implements an interactive image carousel, branding capability indicators, tabular specs sheet, related product widgets, and mobile-friendly sticky action panels.
*   **About Us (`/about`)**: Fully responsive company narrative featuring milestone timeline markers, corporate values cards, and executive team bios.
*   **Contact & Location (`/contact`)**: Centralized contact board featuring physical office coordinates, interactive map preview mockup, and live WhatsApp redirection.

### 3. Inquiry Intake Workflow
*   **React Context Store (`InquiryContext.tsx`)**: Global context managing quote modals, allowing any catalog button to pass down selected product reference data.
*   **Interactive Modal (`InquiryModal.tsx`)**: An overlay form validating work emails, company profiles, and expected B2B quantity ranges. Displays submission states and confirmation screens.
*   **WhatsApp Integrator**: Pre-populates customizable query templates (`Hi! I want to request a bulk quote for ...`) to initiate mobile text conversations directly.

### 4. Static Database & Modeling
*   **TypeScript Types (`src/types/index.ts`)**: Structured schemas for `Product`, `Category`, `CaseStudy`, `Testimonial`, and `FAQItem`.
*   **Data Store (`src/data/mockData.ts`)**: Complete dataset containing detailed descriptions, features lists, exact capacities, and branding configurations.
*   **Assets Pipeline**: All image assets (testimonials, packaging, products, brand logos) are organized inside `/public/images/`.

---

## ❌ What is Incomplete (Known Gaps)

1.  **Live Database & Backend API Integration**:
    *   Submitting the Inquiry Modal or Contact forms only triggers a simulated `setTimeout` transition. Form submissions are not stored in any database or dispatched to an email service.
2.  **Protected Administration Panel**:
    *   No back-office dashboard exists for sales or procurement executives to review, catalog, export, or assign client inquiries.
3.  **Real-Time 3D Product Personalization Canvas**:
    *   Although the client description mentions "3D digital branding mockups," there is no WebGL workspace permitting corporate users to upload SVG/PNG logos to view them live on drinkware or notebooks.
4.  **Client Accounts & Assets Locker**:
    *   Corporate clients cannot register or log in to manage vector brand resources, view historical unboxing specifications, or track shipment records.
5.  **Payment Gateway Integration**:
    *   No checkout integration (such as Stripe or Razorpay) exists to pay for pre-production samples or secure deposits.

---

## 🚀 Future Roadmap & Implementation Steps

### Phase 1: Persistence Layer & Webhooks (Database & Email)
*   Integrate a PostgreSQL or MongoDB database using **Prisma ORM**.
*   Write Next.js API Routes (`/api/inquiry`) to parse incoming requests.
*   Integrate **Resend** or **SendGrid** to dispatch custom quote PDFs and automated verification emails to clients.
*   Configure Slack or Discord webhooks to alert sales representatives immediately upon receipt of a high-value B2B request.

### Phase 2: User Accounts & Brand Library
*   Set up secure authentication via **Clerk** or **NextAuth.js**.
*   Build a client dashboard (`/dashboard`) allowing clients to save branding specifications (HSL codes, typography rules) and store vector files (`.ai`, `.svg`).

### Phase 3: Three.js 3D Product Visualizer
*   Build a dynamic, client-side canvas utilizing **React Three Fiber (R3F)**.
*   Create 3D meshes (`.gltf` / `.glb`) for core products like the *Premium Corporate Tumbler* and *Vegan Leather Journal*, enabling customers to preview logo placement, scaling, and engraving depths in real-time.

### Phase 4: Admin Portal & Order Tracking
*   Create a secure `/admin` workspace for internal staff.
*   Integrate a bulk shipping tracking pipeline (e.g., DHL or FedEx APIs) to display shipment progress indicators.

---

## 🛠️ Getting Started & Commands

### Prerequisites
*   Node.js (v18.x or later recommended)
*   npm, yarn, or pnpm

### Installation
```bash
# Clone the repository and install dependencies
npm install
```

### Running Locally
To launch the Hot Module Replacement (HMR) development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Creating a Production Build
To compile static pages and build code optimization bundles:
```bash
npm run build
```

### Code Quality (Linting)
Verify syntax standard compliance:
```bash
npm run lint
```
