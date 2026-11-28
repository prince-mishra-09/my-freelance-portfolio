export const pricingTiers = [
  {
    id: "starter",
    name: "Starter / Business Launch",
    popular: false,
    tagline: "For independent doctors, consultants, clinics & local professional services needing an authentic, high-trust digital presence.",
    price: "₹14,999",
    billingNote: "One-time investment · Starting from",
    deliveryTime: "5 – 7 Working Days",
    revisions: "2 Rounds of Revisions",
    features: [
      "1 to 4 Custom Designed Responsive Pages",
      "Mobile-First Design (Optimized for Android & iPhone)",
      "Instant WhatsApp Inquiry Button Integration",
      "Direct Inquiry Form with Email Alerts",
      "Google Business Profile & Google Maps Embedding",
      "Core SEO Setup (Meta tags, Open Graph, Sitemap)",
      "High-Speed Performance (<1.5s load time on mobile)",
      "14 Days Post-Launch Support & Bug Fixes"
    ],
    notIncluded: [
      "Domain & Cloud Hosting (Billed at actuals ~₹1,200/yr)",
      "Payment Gateway or Shopping Cart",
      "Custom Backend / Database Features"
    ],
    ctaText: "Choose Starter Package",
    ctaLink: "/contact?package=starter"
  },
  {
    id: "growth",
    name: "Growth / Professional Firm",
    popular: true,
    tagline: "Most popular for established clinics, accounting firms, interior studios, showrooms & growing businesses that rely on digital credibility.",
    price: "₹29,999",
    billingNote: "One-time investment · Starting from",
    deliveryTime: "10 – 14 Working Days",
    revisions: "3 Rounds of Revisions",
    features: [
      "5 to 8 Custom Designed Pages (Home, Services, Case Studies, About, Contact)",
      "Custom Visual Design System (No generic pre-made templates)",
      "Interactive Project / Portfolio Showcase with Case Study Pages",
      "Smart Inquiry Qualification Form (WhatsApp + Email routing)",
      "Full On-Page Technical SEO + Rich Schema Markup for Google",
      "Google Analytics & Search Console Setup",
      "Social Media Previews (Open Graph) for WhatsApp & LinkedIn",
      "30 Days Post-Launch Dedicated Support & Content Updates"
    ],
    notIncluded: [
      "Domain & Cloud Hosting (Billed at actuals)",
      "Multi-vendor marketplace functionality",
      "Ongoing monthly content creation (available as retainer)"
    ],
    ctaText: "Choose Growth Package",
    ctaLink: "/contact?package=growth"
  },
  {
    id: "custom",
    name: "Custom / E-Commerce & Showroom",
    popular: false,
    tagline: "For product showrooms, tile/marble studios, optical brands & businesses requiring catalog filtering or custom online ordering.",
    price: "₹49,999+",
    billingNote: "Custom quotation based on project scope",
    deliveryTime: "3 – 4 Weeks",
    revisions: "Dedicated Iterations until Launch",
    features: [
      "Comprehensive Digital Storefront / Product Catalog",
      "Filterable Product Showcase (Categories, Collections, Tiers)",
      "Razorpay / Cashfree Payment Gateway or 'Enquire on WhatsApp' Cart",
      "Advanced Interactions & Editorial Animations",
      "Complete Brand Visual Strategy & Typography Curation",
      "Lead Capture CRM Integration (Google Sheets, Notion, or Email)",
      "Speed Optimized for 100+ Catalog Items",
      "60 Days Post-Launch Priority Support & 1-on-1 Admin Training"
    ],
    notIncluded: [
      "Third-party payment gateway transaction fees (standard ~2%)",
      "High-volume catalog photography (client provides photos)"
    ],
    ctaText: "Discuss Custom Scope",
    ctaLink: "/contact?package=custom"
  }
];

export const pricingFaqs = [
  {
    question: "Are domain and hosting charges included in these prices?",
    answer: "No, domain (~₹800–₹1,200/year from Namecheap/GoDaddy) and high-speed cloud hosting (often ₹0–₹1,000/year via Vercel/Cloudflare) are billed directly at actuals. We deliberately keep this separate so that YOU retain 100% legal ownership of your domain and assets forever."
  },
  {
    question: "What is your payment milestone structure?",
    answer: "We work with a straightforward 50-50 milestone schedule: 50% advance to initiate discovery and design system, and the remaining 50% upon final website review and approval before live deployment."
  },
  {
    question: "Are there any hidden monthly or yearly maintenance fees?",
    answer: "None. Once the project is delivered, there are zero mandatory monthly charges. You own your code and website completely. If you later want continuous monthly content updates or ongoing SEO management, an optional monthly retainer can be arranged."
  },
  {
    question: "What happens if I need changes after the website goes live?",
    answer: "Every package comes with 14 to 60 days of complimentary post-launch support for any bug fixes, minor text tweaks, and adjustments. After this period, minor updates are handled at simple hourly or per-task rates."
  },
  {
    question: "Why not use a cheap ₹3,000 template from a local provider?",
    answer: "A ₹3,000 website is almost always an unoptimized WordPress theme or generic template that loads slowly, breaks on mobile, and looks identical to thousands of other businesses. XWAKED builds custom, bespoke digital experiences on Next.js designed specifically to build trust, load in under 1.5 seconds, and convert Indian business owners into paying clients."
  }
];
