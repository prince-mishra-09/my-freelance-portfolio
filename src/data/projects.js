export const projects = [
  {
    id: "city-express",
    title: "City Express",
    subtitle: "Hyperlocal Food & Grocery Delivery Ecosystem",
    category: "App Development · Multi-App System",
    layout: "ecosystem",
    status: "completed",
    statusLabel: "Featured App Ecosystem",
    liveStatus: "Demo on Request",
    url: null,
    slug: "/work/city-express",
    tier: 1,
    featured: true,
    description: "A complete multi-app hyperlocal delivery ecosystem combining a Customer App (Food + Grocery), Restaurant Partner KDS App, Delivery Partner Network, and Web Admin Operations Hub with live GPS tracking.",
    coverImage: "/images/projects/city-express/admin/fleet-map.png",
    secondaryImage: "/images/projects/city-express/customer/tracking.png",
    filterTag: "App Development",
    tags: ["Customer App", "Restaurant KDS", "Live GPS Fleet", "Admin Web Hub"],

    positioning: "One unified product ecosystem built so customers order seamlessly, kitchens accept in real time, riders navigate with live GPS, and operations teams control every hub from a single dashboard.",
    metadata: {
      industry: "Quick-Commerce & Food Delivery",
      scope: "Mobile Apps, Kitchen KDS & Web Admin Hub",
      website: "Demo walkthrough on request",
      year: "2026 · App Ecosystem"
    },
    businessContext: "Running a local food and grocery delivery business requires far more than a single customer-facing app. Orders fail when kitchens miss notifications, dispatchers cannot see riders, or customers are left guessing where their food is. City Express brings every stakeholder onto one connected platform.",
    challenge: "Designing four distinct experiences (Customers, Restaurant Kitchens, Delivery Riders, and HQ Operations) that stay visually cohesive, fast to learn on budget Android phones, and tightly synchronized during peak lunch and dinner rushes.",
    objective: "Create an intuitive, reliable end-to-end delivery suite covering discovery, customization, checkout, real-time kitchen acceptance, GPS route tracking with 4-digit PIN handoff, and multi-hub operations control.",
    strategy: "Split the product into role-specific interfaces so nobody sees clutter they do not need: bright yellow/green clarity for shoppers, loud high-contrast Accept/Reject cards for kitchens, and a crisp web command center for HQ operators managing dark stores, payouts, and live riders.",
    ux: "Customers toggle smoothly between Grocery and Food inside a single bottom navigation bar, customize dishes with variants/add-ons, and verify doorstep delivery with a 4-digit PIN. Partner restaurants use instant New/Cooking/Ready counters, one-tap stock toggles, and loud order alert controls.",
    visualDirection: "High-visibility quick-commerce design system anchored by Express Green (#14532D), energetic Brand Yellow (#FACC15), and Alert Amber (#D97706) against crisp white cards so text stays effortlessly legible outdoors and inside busy kitchens.",
    palette: [
      { name: "Express Green", hex: "#14532D" },
      { name: "Brand Yellow", hex: "#FACC15" },
      { name: "Alert Amber", hex: "#D97706" },
      { name: "Pure Surface", hex: "#FFFFFF" },
      { name: "Soft Canvas", hex: "#F5F5F0" }
    ],
    keyScreens: [
      "/images/projects/city-express/admin/fleet-map.png",
      "/images/projects/city-express/customer/grocery-home.png",
      "/images/projects/city-express/customer/food-home.png",
      "/images/projects/city-express/customer/tracking.png",
      "/images/projects/city-express/restaurant/kds-pending.png",
      "/images/projects/city-express/admin/dashboard.png"
    ],
    screens: [
      {
        src: "/images/projects/city-express/admin/fleet-map.png",
        label: "Admin Live Fleet Map",
        mode: "desktop",
        caption: "Real-time delivery rider map tracking active hubs (dark store & warehouse), vehicle speeds, and rider availability."
      },
      {
        src: "/images/projects/city-express/customer/tracking.png",
        label: "Customer Live Tracking",
        mode: "mobile",
        caption: "Doorstep ETA, 4-digit delivery verification PIN, live GPS route preview, and assigned EV rider contact."
      },
      {
        src: "/images/projects/city-express/restaurant/kds-pending.png",
        label: "Restaurant KDS App",
        mode: "mobile",
        caption: "Live Kitchen Display feed with New/Cooking/Ready counters, cooking notes, and instant Accept/Reject controls."
      },
      {
        src: "/images/projects/city-express/admin/dashboard.png",
        label: "Admin Operations Hub",
        mode: "desktop",
        caption: "Multi-store operations dashboard showing revenue velocity, order volume trajectory, low-stock alerts, and hub SLA health."
      }
    ],
    appModules: [
      {
        id: "customer",
        title: "Customer App",
        badge: "8 Screens · Mobile",
        mode: "mobile",
        summary: "A dual-purpose Food & Grocery mobile app built for rapid everyday discovery, custom dish add-ons, clear billing, and reassuring live GPS order tracking.",
        screens: [
          {
            step: "01",
            src: "/images/projects/city-express/customer/welcome.png",
            label: "Welcome & Onboarding",
            caption: "Clean trust-first entry screen explaining fresh quality, fair pricing, and hygienic doorstep delivery."
          },
          {
            step: "02",
            src: "/images/projects/city-express/customer/grocery-home.png",
            label: "Grocery Home Hub",
            caption: "GPS location header, quick search, daily deals banner, direct switch into Food Delivery, and category shortcuts."
          },
          {
            step: "03",
            src: "/images/projects/city-express/customer/food-home.png",
            label: "Food Discovery Home",
            caption: "Pure Veg filter pill, cuisine carousel, live kitchen badges, estimated delivery times, and nearby restaurant cards."
          },
          {
            step: "04",
            src: "/images/projects/city-express/customer/food-list.png",
            label: "Nearby Restaurants Feed",
            caption: "Scrollable listing highlighting ratings, distance, dish counts, minimum order values, and Pure Veg tags."
          },
          {
            step: "05",
            src: "/images/projects/city-express/customer/menu.png",
            label: "Restaurant Menu View",
            caption: "Hero banner with rating, prep time, distance, FSSAI license badge, veg/non-veg indicators, and quick ADD controls."
          },
          {
            step: "06",
            src: "/images/projects/city-express/customer/customize.png",
            label: "Portion & Add-On Sheet",
            caption: "Bottom sheet for selecting required portion sizes (Regular / Family Handi) and optional pairings with live total updates."
          },
          {
            step: "07",
            src: "/images/projects/city-express/customer/checkout.png",
            label: "Food Checkout",
            caption: "Live GPS delivery address, cooking instructions for the chef, promo code input, itemized fees, and one-tap order placement."
          },
          {
            step: "08",
            src: "/images/projects/city-express/customer/tracking.png",
            label: "Live GPS Tracking & PIN",
            caption: "Real-time ETA card, 4-digit doorstep verification PIN, live route map with rider speed, and assigned delivery partner card."
          }
        ]
      },
      {
        id: "restaurant",
        title: "Restaurant Partner & KDS",
        badge: "4 Screens · Mobile",
        mode: "mobile",
        summary: "Built for fast-paced Indian kitchens so owners and chefs can accept incoming orders loudly, control dish stock in one tap, and toggle outlet availability.",
        screens: [
          {
            step: "01",
            src: "/images/projects/city-express/restaurant/kds-pending.png",
            label: "Live Kitchen KDS Feed",
            caption: "Real-time incoming order cards with Live Feed status, New/Cooking/Ready tabs, cooking instructions, customer call button, and Accept/Reject actions."
          },
          {
            step: "02",
            src: "/images/projects/city-express/restaurant/orders.png",
            label: "Partner Orders & Sales",
            caption: "Summary counters for Total Orders, Total Sales, Active Cooking, and Ready for Pickup with searchable filter pills."
          },
          {
            step: "03",
            src: "/images/projects/city-express/restaurant/menu.png",
            label: "Menu & Stock Control",
            caption: "Live in-stock toggles, transparent partner vs app pricing, prep times, variant/add-on counts, edit/delete actions, and quick Add Dish button."
          },
          {
            step: "04",
            src: "/images/projects/city-express/restaurant/outlet.png",
            label: "Outlet Settings & Alerts",
            caption: "Outlet Online switch, hours, FSSAI details, commission summary, loud order chime toggle, push alert health, and ringtone tester."
          }
        ]
      },
      {
        id: "admin",
        title: "Admin Web Operations Hub",
        badge: "6 Screens · Desktop",
        mode: "desktop",
        summary: "A centralized web command center for HQ operators to monitor revenue, dark stores, live delivery fleet GPS, web KDS backups, order fulfillment, and restaurant onboarding.",
        screens: [
          {
            step: "01",
            src: "/images/projects/city-express/admin/dashboard.png",
            label: "Operations Dashboard",
            caption: "Executive overview tracking revenue velocity, order volume trajectory, active customers, low-stock alerts, and dark store / warehouse SLA health."
          },
          {
            step: "02",
            src: "/images/projects/city-express/admin/fleet-map.png",
            label: "Live Fleet GPS Map",
            caption: "Interactive live rider map displaying active pins, hub radii, vehicle telemetry (speed, EV/bike type), and online/available/offline fleet status."
          },
          {
            step: "03",
            src: "/images/projects/city-express/admin/kds-web.png",
            label: "Kitchen Live KDS (Web)",
            caption: "Browser-based kitchen backup allowing operators to accept orders with custom 15m/20m/25m/35m prep time estimates and monitor counters."
          },
          {
            step: "04",
            src: "/images/projects/city-express/admin/orders.png",
            label: "Order Fulfillment Queue",
            caption: "Searchable multi-store order table with status filters, CSV export, rider assignment column, and clear fulfillment badges."
          },
          {
            step: "05",
            src: "/images/projects/city-express/admin/order-detail.png",
            label: "Order Detail & Packing Slip",
            caption: "Complete item breakdown, destination instructions, payment method, fulfillment facility code, assigned rider card, and print packing slip."
          },
          {
            step: "06",
            src: "/images/projects/city-express/admin/restaurants.png",
            label: "Restaurant Partners Directory",
            caption: "Manage onboarding, city filtering, FSSAI compliance, prep times, delivery radii, commission percentages, menus, and quick KDS access."
          }
        ]
      }
    ],
    orderFlow: [
      {
        num: "01",
        title: "Customer Orders",
        actor: "Customer App",
        summary: "Shopper picks food or groceries, customizes portions & add-ons, adds chef notes, and checks out with live GPS address detection.",
        screen: "/images/projects/city-express/customer/checkout.png",
        mode: "mobile",
        caption: "Itemized checkout with live GPS location, cooking instructions, promo codes, and transparent fee breakdown."
      },
      {
        num: "02",
        title: "Kitchen Accepts (KDS)",
        actor: "Restaurant Partner App",
        summary: "The order rings live on the restaurant's KDS feed with veg/non-veg indicators, cooking notes, and one-tap Accept or Reject.",
        screen: "/images/projects/city-express/restaurant/kds-pending.png",
        mode: "mobile",
        caption: "Kitchen staff immediately see every item, customer note, and order total inside the live feed."
      },
      {
        num: "03",
        title: "Fleet Dispatched (Live GPS)",
        actor: "Admin Operations Hub",
        summary: "HQ tracks active riders, dark store hubs, vehicle speed, and delivery assignments in real time from the Live Fleet Map.",
        screen: "/images/projects/city-express/admin/fleet-map.png",
        mode: "desktop",
        caption: "Dispatch teams monitor rider telemetry, hub coverage radii, and active delivery assignments across the city."
      },
      {
        num: "04",
        title: "PIN-Verified Delivery",
        actor: "Customer Live Tracking",
        summary: "The customer tracks the approaching rider on the live map and completes handoff securely using a unique 4-digit delivery PIN.",
        screen: "/images/projects/city-express/customer/tracking.png",
        mode: "mobile",
        caption: "Live ETA, real-time route map, assigned partner details, and secure 4-digit doorstep verification PIN."
      }
    ],
    interactiveHighlights: [
      "Unified Grocery + Food Ordering Experience",
      "Real-Time Kitchen KDS with Sound Alerts & Stock Toggles",
      "Live Fleet GPS Map with Rider Telemetry & Hub Radii",
      "4-Digit PIN Delivery Verification Flow",
      "Multi-Store Admin Operations Hub & CSV Exports",
      "Dedicated Role-Specific Interfaces (Zero Clutter)"
    ],
    responsiveExperience: "Mobile apps are built for one-handed outdoor and kitchen use with large tap targets and clear contrast; the Operations Hub maximizes wide desktop screens for dense tables, charts, and fleet maps.",
    decisions: "Separated high-urgency kitchen workflows (loud chimes, giant Accept/Mark Ready buttons) from deep HQ analytics (payouts, commissions, stock transfers) so every user gets the fastest screen for their exact job.",
    outcome: "A full-scale showcase demonstrating end-to-end product architecture across consumer mobile apps, merchant operations, and real-time logistics dashboards. Note: Preview screens display structured demo data. Request a guided walkthrough on WhatsApp.",
    technology: ["Mobile Apps (Customer & Partner)", "Admin Web Hub", "Live GPS Fleet Tracking", "Real-Time Kitchen KDS", "Multi-Hub Order Workflow"]
  },
  {
    id: "atelier-kora",
    title: "Atelier Kora",
    subtitle: "Quiet Form · Modern Craft",
    category: "3D Interactive Fashion & Wardrobe",
    status: "completed",
    statusLabel: "Featured Live Build",
    liveStatus: "Live",
    url: "https://modern-3d-clothing.vercel.app/",
    slug: "/work/atelier-kora",
    tier: 1,
    featured: false,
    overallProgress: 100,
    description: "An interactive 3D clothing and virtual wardrobe storefront where shoppers browse garments on a drifting hanging line and inspect pieces inside a real-time 3D viewer.",
    coverImage: "/images/projects/atelier-kora/atelier-kora-wardrobe.jpg",
    secondaryImage: "/images/projects/atelier-kora/atelier-kora-3d-product.jpg",
    filterTag: "3D / Interactive",
    tags: ["3D GLB Viewer", "Interactive Wardrobe", "AI Stylist", "Modern Fashion"],

    /* Case Study Extended Schema */
    positioning: "A tactile, 3D-first clothing storefront reimagining how shoppers explore fabrics, silhouettes, and complete wardrobes online.",
    metadata: {
      industry: "Fashion & 3D E-commerce",
      scope: "3D Interactive UI, Product Experience & Frontend Engineering",
      website: "modern-3d-clothing.vercel.app",
      year: "2026 · Live"
    },
    businessContext: "Standard apparel websites reduce thoughtfully crafted garments to flat grid thumbnails. Atelier Kora was built to bring the calm, physical feeling of browsing a boutique rack into the browser — pairing warm minimalist editorial design with interactive 3D product inspection.",
    challenge: "Making real-time 3D garment models (GLB) and a smoothly drifting wardrobe line feel effortless, lightweight, and fast — without overwhelming shoppers or losing the clarity needed to pick colour, size, and check out.",
    objective: "Design and engineer a modern clothing experience where visitors can drift across hanging pieces by category, inspect any garment in 3D from Front, Side, Back, and Detail angles, and ask an integrated AI Stylist for outfit guidance.",
    strategy: "Instead of a cluttered megastore grid, we introduced a serene virtual clothes line featuring wooden hangers, category filter pills (Shirts, T-Shirts, Dresses, Jackets, Hoodies, Traditional), and hover-to-pause drift controls that naturally encourage exploration.",
    ux: "Each product page pairs an Interactive 3D · GLB viewer (with Play, Reset, Expand, and Front/Side/Back/Detail view buttons) alongside clean decision tools: colour swatches (Beige, Ivory, Sage), size selector (XS–XL), size guide, stock status, quantity stepper, Add to Bag, Buy Now, and a floating 'Ask Your AI Stylist' assistant.",
    visualDirection: "Quiet, tactile luxury anchored by warm linen cream, soft sand, muted sage, terracotta discount tags, and deep charcoal ink — pairing editorial serif display typography with crisp sans-serif product details.",
    palette: [
      { name: "Linen Cream", hex: "#F5F1E9" },
      { name: "Warm Sand", hex: "#E5DDD0" },
      { name: "Charcoal Ink", hex: "#1F1F1D" },
      { name: "Muted Sage", hex: "#767D71" },
      { name: "Terracotta", hex: "#C26D4F" }
    ],
    keyScreens: [
      "/images/projects/atelier-kora/atelier-kora-wardrobe.jpg",
      "/images/projects/atelier-kora/atelier-kora-3d-product.jpg"
    ],
    screens: [
      {
        src: "/images/projects/atelier-kora/atelier-kora-wardrobe.jpg",
        label: "Interactive Wardrobe Line",
        mode: "desktop",
        caption: "Drifting hanging wardrobe with category filters (All Pieces, Shirts, T-Shirts, Dresses, Jackets, Hoodies, Traditional), pause-drift control, and direct quick-view cards."
      },
      {
        src: "/images/projects/atelier-kora/atelier-kora-3d-product.jpg",
        label: "3D GLB Product Viewer",
        mode: "desktop",
        caption: "Interactive 3D · GLB garment inspection featuring Front, Side, Back, and Detail camera presets, rotate/reset/expand controls, colour swatches, size selector, and AI Stylist."
      }
    ],
    buildProgress: [
      {
        phase: "01",
        title: "Brand Direction & Visual System",
        status: "completed",
        percent: 100,
        detail: "Established the Quiet Form · Modern Craft aesthetic, warm linen/charcoal palette, editorial serif + clean sans typography, and top navigation structure."
      },
      {
        phase: "02",
        title: "Interactive Hanging Wardrobe Line",
        status: "completed",
        percent: 100,
        detail: "Built the drifting clothesline carousel with wooden hangers, category filter pills covering 14 pieces, pause-drift toggle, and product quick-view overlays."
      },
      {
        phase: "03",
        title: "3D GLB Garment Viewer & Camera Controls",
        status: "completed",
        percent: 100,
        detail: "Integrated optimized GLB clothing models with Front / Side / Back / Detail camera switching, auto-rotate play toggle, reset view, and fullscreen expand."
      },
      {
        phase: "04",
        title: "AI Stylist & Smart Sizing Guide",
        status: "completed",
        percent: 100,
        detail: "Launched the floating 'Ask Your AI Stylist' drawer alongside colour swatches, size selection (XS–XL), and stock indicators."
      },
      {
        phase: "05",
        title: "Deployment & Live Launch",
        status: "completed",
        percent: 100,
        detail: "Deployed live with responsive polish and smooth interactive product flows."
      }
    ],
    interactiveHighlights: [
      "3D GLB Garment Viewer (Front / Side / Back / Detail)",
      "Drifting Hanging Wardrobe Carousel with Pause Control",
      "Category Filtering Across 14 Pieces",
      "Live Colour Swatch & Size Selection",
      "Floating AI Stylist Companion"
    ],
    responsiveExperience: "Engineered with responsive layout scaling, touch-friendly controls for the wardrobe rack, and lightweight GLB presentation so shoppers can browse smoothly across desktop and mobile.",
    decisions: "Chose warm neutral studio backdrops and soft contact shadows inside the 3D stage so linen textures, folds, and garment proportions stay the clear hero rather than flashy neon lighting.",
    outcome: "Now live — a flagship demonstration of how interactive 3D product storytelling can elevate modern Indian fashion and D2C storefronts.",
    technology: ["Next.js", "React", "Interactive 3D / GLB", "AI Stylist UI", "Vercel"]
  },
  {
    id: "agrawal-dental",
    title: "Agrawal Dental Care",
    subtitle: "Gentle Pediatric & Family Dentistry",
    category: "Healthcare / Dental Clinic",
    status: "completed",
    url: "https://dentist09.onrender.com/",
    slug: "/work/agrawal-dental",
    tier: 1,
    description: "A calm, trust-first pediatric dental clinic website designed to reassure parents, highlight clinic credibility, and turn visitors into WhatsApp or appointment bookings.",
    coverImage: "/images/projects/agrawal-dental/agrawal-dental-desktop.jpg",
    filterTag: "Healthcare",
    tags: ["Appointment Booking", "WhatsApp CTA", "Trust Badges", "Healthcare UX"],

    /* Case Study Extended Schema */
    positioning: "A reassuring, conversion-focused digital home for a pediatric dental clinic where anxious parents immediately feel safe booking an appointment.",
    metadata: {
      industry: "Healthcare & Pediatric Dentistry",
      scope: "Clinic Web Design, Trust Architecture & Booking UX",
      website: "dentist09.onrender.com",
      year: "2026 · Live"
    },
    businessContext: "When parents in Indore search for a pediatric dentist for infants, children, or teens, trust and gentleness matter more than anything else. Agrawal Dental Care needed a website that immediately feels spotless, welcoming, and easy to contact.",
    challenge: "Most local dental clinic websites feel dated, text-heavy, or intimidating — failing to reassure nervous parents or surface simple ways to call, WhatsApp, or schedule a visit.",
    objective: "Build a crisp, approachable hero experience that communicates safety and clinical credibility within seconds, while putting Book Appointment and WhatsApp Now buttons front and center.",
    strategy: "Paired warm, empathetic messaging ('Transform Your Child's Smile. Build Lasting Confidence.') with layered visual proof directly around the clinic photograph so parents notice experience, patient volume, and certification without scrolling.",
    ux: "Top navigation stays clean (Home, Services, Results, Doctor, Reviews, Contact) with a clickable phone number (+91 99774 51132) and primary Book Appointment CTA. The hero pairs dual booking actions (Book Appointment + WhatsApp Now) with star-rated review cues and a floating chat assistant trigger.",
    visualDirection: "Clean clinical white and airy sky tint accented by trustworthy royal blue and calming dental teal — pairing refined editorial serif display headlines with crisp, legible sans-serif body text.",
    palette: [
      { name: "Clinic White", hex: "#FFFFFF" },
      { name: "Sky Surface", hex: "#F3F7FE" },
      { name: "Royal Trust", hex: "#2563EB" },
      { name: "Dental Teal", hex: "#10B981" },
      { name: "Deep Navy", hex: "#0F172A" }
    ],
    keyScreens: [
      "/images/projects/agrawal-dental/agrawal-dental-desktop.jpg"
    ],
    screens: [
      {
        src: "/images/projects/agrawal-dental/agrawal-dental-desktop.jpg",
        label: "Clinic Homepage Hero",
        mode: "desktop",
        caption: "Empathetic pediatric dental hero with dual Book Appointment & WhatsApp Now CTAs, floating trust cards (15+ Years Experience, 5,000+ Happy Patients, ISO Certified Clinic), and rating summary."
      }
    ],
    interactiveHighlights: [
      "Dual Booking Path (Book Appointment + WhatsApp Now)",
      "Direct Clickable Phone Number in Header",
      "Layered Clinic Photo with Floating Trust Badges",
      "Dedicated Sections for Results, Doctor & Reviews",
      "Floating Instant Chat Widget"
    ],
    responsiveExperience: "Built with clean spacing and clear thumb-friendly CTA buttons so busy parents searching on their phones can call, WhatsApp, or book in seconds.",
    decisions: "Combined royal blue with soft teal highlights inside the serif headline to balance medical professionalism with a friendly, reassuring tone appropriate for children and parents.",
    outcome: "Live now — delivering a welcoming, credible clinic presence designed around parent reassurance and frictionless appointment inquiries.",
    technology: ["React", "Modern CSS", "WhatsApp Integration", "Render"]
  },
  {
    id: "gourmet-noir",
    title: "Gourmet Noir",
    subtitle: "Fine Dining · Grill & Delivery",
    category: "Hospitality / Fine Dining",
    status: "completed",
    liveStatus: "Live",
    url: "https://restaurant-rose-nine.vercel.app/",
    slug: "/work/gourmet-noir",
    tier: 1,
    description: "A moody, appetite-first restaurant and dining website engineered to drive table reservations, direct orders, and limited-time evening offers.",
    coverImage: "/images/projects/gourmet-noir/gourmet-noir-desktop.jpg",
    filterTag: "Hospitality",
    tags: ["Table Reservations", "Direct Ordering", "Special Countdown", "Concierge Chat"],

    /* Case Study Extended Schema */
    positioning: "An atmospheric culinary showcase combining dark editorial hospitality design with urgency-driven reservation and ordering flows.",
    metadata: {
      industry: "Hospitality & Fine Dining",
      scope: "Restaurant Web Design, Conversion UX & Visual Direction",
      website: "restaurant-rose-nine.vercel.app",
      year: "2026 · Live"
    },
    businessContext: "Fine-dining restaurants and gourmet kitchens lose margins when diners rely solely on third-party delivery apps. Gourmet Noir was crafted to give the brand its own appetizing digital flagship that invites both table bookings and direct orders.",
    challenge: "Balancing moody, candlelit restaurant ambiance with sharp conversion mechanics — making guests crave the food visually while keeping booking, ordering, and specials effortlessly legible.",
    objective: "Create a dramatic first impression that pairs sizzling hero food photography with instant Table Reservation, Order Now, and concierge assistance paths.",
    strategy: "Anchored the hero around punchy culinary copy ('Flame-Seared. Butter-Drenched. Unforgettable.'), clear dual CTAs, a live countdown strip for tonight's Chef's Tasting Menu special, and a carousel spotlighting the most-ordered dish.",
    ux: "Minimal top navigation (Menu, Our Story, Experience, Book a Table) removes distraction. A subtle proof bar surfaces review cues, daily order activity, hygiene certification, chef credentials, and delivery radius, while a floating 'Gourmet Concierge' bubble invites quick reservation help.",
    visualDirection: "Deep charcoal obsidian background illuminated by warm ember orange highlights, crisp cream serif typography, and rich cast-iron food photography that evokes evening dining warmth.",
    palette: [
      { name: "Obsidian Dark", hex: "#14110F" },
      { name: "Espresso Card", hex: "#211C18" },
      { name: "Ember Orange", hex: "#FF6B1A" },
      { name: "Warm Cream", hex: "#F5EFE6" },
      { name: "Amber Gold", hex: "#D97706" }
    ],
    keyScreens: [
      "/images/projects/gourmet-noir/gourmet-noir-desktop.jpg"
    ],
    screens: [
      {
        src: "/images/projects/gourmet-noir/gourmet-noir-desktop.jpg",
        label: "Restaurant Hero & Specials",
        mode: "desktop",
        caption: "Dark fine-dining hero featuring Most Ordered skillet carousel, Book Your Table & Order Now buttons, Tonight's Special countdown timer, trust strip, and Gourmet Concierge chat trigger."
      }
    ],
    interactiveHighlights: [
      "Dual Hospitality CTAs (Book Your Table + Order Now)",
      "Tonight's Special Countdown Timer Strip",
      "Most-Ordered Signature Dish Carousel",
      "Floating Gourmet Concierge Reservation Bubble",
      "Hygiene, Chef & Delivery Trust Strip"
    ],
    responsiveExperience: "Designed to preserve rich dark contrast, crisp button legibility, and appetizing photography framing on both widescreen desktops and mobile phones.",
    decisions: "Used warm ember orange strictly for high-intent interactive accents (Book a Table, Order Now, countdown digits, dish badges) so the food photography remains the undisputed centerpiece.",
    outcome: "Now live — a high-impact hospitality showcase designed to turn hungry browsers into booked tables and direct orders.",
    technology: ["Next.js", "React", "Modern CSS", "Vercel"]
  },
  {
    id: "taxpex",
    title: "Taxpex",
    category: "Accounting & Compliance",
    status: "completed",
    url: "https://taxpex.vercel.app/",
    slug: "/work/taxpex",
    tier: 1,
    description: "A professional digital presence designed around credibility, clarity and enquiries.",
    coverImage: "/images/projects/taxpex/taxpex-desktop.webp",
    filterTag: "Professional",

    /* Case Study Extended Schema */
    positioning: "A professional digital presence designed around credibility, clarity and enquiries.",
    metadata: {
      industry: "Accounting & Compliance",
      scope: "Website Design & Development",
      website: "taxpex.vercel.app",
      year: "2024"
    },
    businessContext: "Taxpex is a professional accounting firm needing a digital presence that reflects their expertise and reliability. The website serves businesses and individuals seeking tax and compliance services.",
    challenge: "The firm needed to stand out from generic, template-based accounting websites while ensuring that complex financial services were easy to understand for potential clients.",
    objective: "Create a trustworthy, high-converting digital experience that clearly articulates their services, builds immediate credibility, and makes contacting the firm frictionless.",
    strategy: "We focused on a clean, editorial layout using strong typography and a restrained color palette. The content hierarchy was designed to surface expertise and proof immediately.",
    ux: "Information architecture was simplified into core service pillars. We implemented a sticky navigation and prominent contact paths to ensure the user is never more than one click away from an enquiry.",
    visualDirection: "A calm, professional aesthetic using deep blues and high-contrast typography to evoke stability. Spacing was kept generous to prevent cognitive overload when reading about financial services.",
    palette: [
      { name: "Slate Navy", hex: "#0F172A" },
      { name: "Trust Blue", hex: "#1E40AF" },
      { name: "Crisp Canvas", hex: "#F8FAFC" },
      { name: "Border Mist", hex: "#E2E8F0" }
    ],
    keyScreens: [
      "/images/projects/taxpex/taxpex-screen-1.webp",
      "/images/projects/taxpex/taxpex-screen-2.webp",
      "/images/projects/taxpex/taxpex-screen-3.webp"
    ],
    screens: [
      {
        src: "/images/projects/taxpex/taxpex-desktop.webp",
        label: "Hero Overview",
        mode: "desktop",
        caption: "Primary landing experience built to communicate trust and direct service access above the fold."
      },
      {
        src: "/images/projects/taxpex/taxpex-screen-1.webp",
        label: "Service Pillars",
        mode: "desktop",
        caption: "Structured breakdown of accounting, taxation, and compliance services in clear business language."
      },
      {
        src: "/images/projects/taxpex/taxpex-screen-2.webp",
        label: "Credibility & Flow",
        mode: "desktop",
        caption: "Clean editorial spacing and hierarchy engineered to reduce overwhelm when evaluating financial partners."
      },
      {
        src: "/images/projects/taxpex/taxpex-screen-3.webp",
        label: "Enquiry Section",
        mode: "desktop",
        caption: "Frictionless contact path ensuring prospective clients are never more than one click from an enquiry."
      }
    ],
    interactiveHighlights: [
      "Sticky Editorial Navigation",
      "Structured Service Pillar Architecture",
      "One-Click Consultation Enquiry Flow",
      "High-Contrast Readable Typography"
    ],
    responsiveExperience: "The editorial layout was carefully adapted for mobile, ensuring that long-form service descriptions remain highly readable without horizontal scrolling or tiny text.",
    decisions: "We opted against using generic stock photography of calculators or handshakes. Instead, we used clean, typographic hero sections and subtle abstract geometric shapes to represent structure.",
    outcome: "A stronger visual credibility that positions the firm as a premium partner, alongside an easier enquiry path for new business clients.",
    technology: ["Next.js", "CSS Modules", "Vercel"]
  },
  {
    id: "interior-design",
    title: "Interior Design",
    category: "Interior / Architecture",
    status: "completed",
    url: "https://interior-design-omega-five.vercel.app/",
    slug: "/work/interior-design",
    tier: 1,
    description: "A premium visual experience designed to position a design studio as sophisticated and credible.",
    coverImage: "/images/projects/interior/interior-design-desktop.webp",
    filterTag: "Premium",

    /* Case Study Extended Schema */
    positioning: "A sophisticated visual portfolio positioning a bespoke interior design studio as high-end, artistic, and trustworthy.",
    metadata: {
      industry: "Interior Design & Architecture",
      scope: "Visual Identity, Portfolio Curation & Web Development",
      website: "interior-design-omega-five.vercel.app",
      year: "2024"
    },
    businessContext: "Premium residential and commercial clients do not select interior designers based on cheap pricing; they evaluate taste, refinement, spatial sensibility, and meticulous attention to detail.",
    challenge: "Displaying high-resolution project photography without slowing down mobile performance or creating visual clutter.",
    objective: "Craft an architectural, magazine-grade digital portfolio that commands premium design fees and attracts discerning high-ticket homeowners and commercial developers.",
    strategy: "Editorial layout inspired by architectural monographs. Generous whitespace, refined typography, and immersive project galleries that let the craftsmanship speak.",
    ux: "Fluid gallery navigation, project categorization by room and style (Minimalist, Contemporary, Neo-Classical), and a private project inquiry questionnaire.",
    visualDirection: "Warm neutral palette, stone and charcoal tones, restrained contrast, and smooth transitions that reflect luxury residential interiors.",
    palette: [
      { name: "Stone Plaster", hex: "#E7E5E4" },
      { name: "Warm Charcoal", hex: "#292524" },
      { name: "Bronze Accent", hex: "#A16207" },
      { name: "Gallery Off-White", hex: "#FAFAF9" }
    ],
    keyScreens: [
      "/images/projects/interior/interior-design-desktop.webp",
      "/images/projects/interior/interior-design-mobile.webp"
    ],
    screens: [
      {
        src: "/images/projects/interior/interior-design-desktop.webp",
        label: "Desktop Monograph",
        mode: "desktop",
        caption: "Edge-to-edge architectural presentation with editorial typography and generous breathing room."
      },
      {
        src: "/images/projects/interior/interior-design-mobile.webp",
        label: "Mobile Experience",
        mode: "mobile",
        caption: "Smooth vertical visual flow built to retain high visual fidelity on smartphone screens."
      }
    ],
    interactiveHighlights: [
      "Monograph-Style Visual Gallery",
      "Room & Aesthetic Categorization",
      "Optimized High-Res WebP Delivery",
      "Private Consultation Inquiry Flow"
    ],
    responsiveExperience: "Adaptive grid layout ensuring edge-to-edge photography renders crisply on both Retina MacBook screens and mobile devices.",
    decisions: "Used next/image with WebP compression to deliver pristine visual fidelity while maintaining sub-second load times.",
    outcome: "Successfully elevated client positioning from a local decorator to a premium architectural design studio capable of closing high-ticket turnkey interior projects.",
    technology: ["Next.js", "React", "CSS Modules", "Vercel"]
  },
  {
    id: "jk-hospital",
    title: "JK Hospital",
    category: "Healthcare",
    status: "completed",
    url: "https://jkhospital-ckt.vercel.app/",
    slug: "/work/jk-hospital",
    tier: 1,
    description: "A trust-focused digital experience for an orthopedic and specialty hospital.",
    coverImage: "/images/projects/jk-hospital/jk-hospital-desktop.webp",
    filterTag: "Healthcare",

    /* Case Study Extended Schema */
    positioning: "A compassionate, trust-centered digital experience designed for patient clarity, doctor credentials, and 1-tap appointments.",
    metadata: {
      industry: "Healthcare & Orthopedic Surgery",
      scope: "Patient UX & Clinic Website Development",
      website: "jkhospital-ckt.vercel.app",
      year: "2024"
    },
    businessContext: "JK Hospital is a specialized medical facility providing orthopedic, trauma, and surgical care. Patients and their families visiting the website are frequently dealing with urgent healthcare decisions and need immediate assurance.",
    challenge: "Hospital websites in India are often cluttered with medical jargon, slow loading speeds, and buried contact numbers, causing patient anxiety and high bounce rates.",
    objective: "Create an empathetic, crystal-clear website that builds immediate patient trust, highlights specialist doctor credentials, and makes booking a consultation frictionless.",
    strategy: "We centered the experience around patient intent: finding the right doctor, understanding treatment options, locating the hospital on Google Maps, and contacting the emergency or appointment desk in one tap.",
    ux: "Implemented prominent appointment actions, clear specialty cards (Joint Replacement, Trauma Care, Arthroscopy), doctor profiles with qualification badges, and accessible operating hours.",
    visualDirection: "Soothing clinical blues, clean whites, high legibility typefaces, and authentic department imagery to evoke hygiene and medical competence.",
    palette: [
      { name: "Clinical Blue", hex: "#0284C7" },
      { name: "Deep Care", hex: "#0C4A6E" },
      { name: "Pure White", hex: "#FFFFFF" },
      { name: "Calm Tint", hex: "#F0F9FF" }
    ],
    keyScreens: [
      "/images/projects/jk-hospital/jk-hospital-desktop.webp",
      "/images/projects/jk-hospital/jk-hospital-mobile.webp"
    ],
    screens: [
      {
        src: "/images/projects/jk-hospital/jk-hospital-desktop.webp",
        label: "Desktop View",
        mode: "desktop",
        caption: "Patient-first desktop layout with clear specialty overview, doctor credentials, and instant appointment calls to action."
      },
      {
        src: "/images/projects/jk-hospital/jk-hospital-mobile.webp",
        label: "Mobile View",
        mode: "mobile",
        caption: "Mobile-optimized emergency and appointment view tailored for families checking details on the go."
      }
    ],
    interactiveHighlights: [
      "1-Tap Phone & WhatsApp Appointment Paths",
      "Clear Specialty & Treatment Cards",
      "Doctor Credential Highlights",
      "Mobile-First Emergency Accessibility"
    ],
    responsiveExperience: "100% mobile-first optimization so anxious patients or family members can open directions or call the hospital directly from any smartphone.",
    decisions: "Prioritized direct phone and WhatsApp booking over complicated multi-step medical intake forms that frustrate Indian patients.",
    outcome: "Drastically reduced patient confusion, elevated local search visibility, and streamlined phone and WhatsApp appointment inquiries.",
    technology: ["Next.js", "React", "CSS Modules", "Vercel"]
  },
  {
    id: "tiles-shop",
    title: "Tiles Shop",
    category: "Retail / Showroom",
    status: "completed",
    url: "https://tiles-shop-rho.vercel.app/",
    slug: "/work/tiles-shop",
    tier: 1,
    description: "A product-led showroom experience focused on visual discovery and enquiry.",
    coverImage: "/images/projects/tiles-shop/tiles-shop-desktop.webp",
    filterTag: "Retail",

    /* Case Study Extended Schema */
    positioning: "A product-led showroom catalog turning online visual discovery into showroom visits and bulk WhatsApp quote inquiries.",
    metadata: {
      industry: "Ceramic Tiles & Sanitaryware Showroom",
      scope: "Digital Catalog & Retail Showroom Website",
      website: "tiles-shop-rho.vercel.app",
      year: "2024"
    },
    businessContext: "Physical tile showrooms lose immense footfall if architects, interior contractors, and homeowners cannot browse textures, tile sizes, and finishes online before visiting.",
    challenge: "Presenting hundreds of tile varieties (marble finishes, matte, glossy, outdoor vitrified) without overwhelming visitors with clunky e-commerce cart mechanics that don't match how building materials are bought in India.",
    objective: "Create an intuitive visual discovery platform that allows buyers to shortlist designs and click 'Enquire on WhatsApp for Price & Stock'.",
    strategy: "Categorized products into living room, bathroom, kitchen, and exterior collections. Placed instant WhatsApp and location buttons prominently.",
    ux: "High-resolution texture zoom, dimensional specifications (600x1200mm, 800x1600mm), surface finish tags, and 1-tap quote requests.",
    visualDirection: "Earthy neutral background allowing the marble veining and tile textures to stand out prominently.",
    palette: [
      { name: "Travertine", hex: "#E6DFD5" },
      { name: "Espresso Slate", hex: "#2D2926" },
      { name: "Clay Neutral", hex: "#9A8F82" },
      { name: "Showroom White", hex: "#F7F5F2" }
    ],
    keyScreens: [
      "/images/projects/tiles-shop/tiles-shop-desktop.webp",
      "/images/projects/tiles-shop/tiles-shop-mobile.jpg"
    ],
    screens: [
      {
        src: "/images/projects/tiles-shop/tiles-shop-desktop.webp",
        label: "Digital Showroom",
        mode: "desktop",
        caption: "Product-led catalog showcasing marble finishes, dimensions, and direct WhatsApp price inquiries."
      },
      {
        src: "/images/projects/tiles-shop/tiles-shop-mobile.jpg",
        label: "Mobile View",
        mode: "mobile",
        caption: "Mobile-first Kajaria Display Centre Chitrakoot storefront with Hindi/English clarity, Collection browsing, WhatsApp enquiry, and sticky Call Now bar."
      }
    ],
    interactiveHighlights: [
      "Collection & Room-Based Discovery",
      "Dimension & Surface Finish Specifications",
      "1-Tap WhatsApp Quote & Stock Check",
      "Showroom Footfall Conversion Flow"
    ],
    responsiveExperience: "Mobile-optimized touch gestures for scrolling through texture swatches and showroom galleries.",
    decisions: "Avoided unnecessary online cart checkout, as Indian tile purchases require custom quantity calculation (sq. ft / boxes), shipping logistics, and dealer negotiations.",
    outcome: "Significant increase in qualified buyer leads visiting the showroom with shortlisted screenshots on their phones ready to order.",
    technology: ["Next.js", "React", "CSS Modules", "Vercel"]
  },
  {
    id: "devaksa",
    title: "Devaksa",
    category: "Corporate / Business",
    status: "completed",
    url: "https://devaksa.org/",
    slug: "/work/devaksa",
    tier: 1,
    description: "A professional digital experience built to drive business goals and enterprise credibility.",
    coverImage: "/images/projects/devaksa/devaksa.png",
    filterTag: "Professional",

    /* Case Study Extended Schema */
    positioning: "A modern, credible digital presence for a fast-growing business organization.",
    metadata: {
      industry: "Corporate & Technology Solutions",
      scope: "Brand Architecture & Full-Stack Web Development",
      website: "devaksa.org",
      year: "2024"
    },
    businessContext: "Devaksa needed an authoritative corporate website that communicates reliability, technical capability, and corporate standing to enterprise clients and partners.",
    challenge: "Balancing corporate seriousness with modern digital elegance without falling into generic stock corporate templates.",
    objective: "Build a high-speed, responsive digital experience that clearly positions Devaksa as an industry leader, inspires trust, and streamlines partner inquiries.",
    strategy: "Focused on clean grid layouts, strong typographic hierarchy, and prominent proof points. Clear service breakdown and frictionless contact paths.",
    ux: "Streamlined navigation, clear value proposition above the fold, and instant inquiry triggers.",
    visualDirection: "Minimalist luxury aesthetic with deep dark accents, crisp white space, and subtle micro-interactions.",
    palette: [
      { name: "Obsidian Ink", hex: "#0A0A0A" },
      { name: "Pure Paper", hex: "#FFFFFF" },
      { name: "Slate Muted", hex: "#64748B" },
      { name: "Accent Royal", hex: "#2563EB" }
    ],
    keyScreens: [
      "/images/projects/devaksa/devaksa.png"
    ],
    screens: [
      {
        src: "/images/projects/devaksa/devaksa.png",
        label: "Corporate Homepage",
        mode: "desktop",
        caption: "Authoritative corporate overview designed for enterprise clarity, credibility, and partner inquiries."
      }
    ],
    interactiveHighlights: [
      "Strong Typographic Hierarchy",
      "Direct Partner Inquiry Flows",
      "Verified Client Testimonial Proof",
      "Fast Next.js Static Delivery"
    ],
    responsiveExperience: "Optimized for mobile and desktop, ensuring lightning-fast load times even on mobile connections.",
    decisions: "Avoided bloated third-party CMS platforms in favor of modern Next.js for security, speed, and 100% asset control.",
    outcome: "Directly led to verified client praise (Nishant Singh Chahuhaan testimonial) and enhanced corporate credibility with prospective enterprise clients.",
    technology: ["Next.js", "React", "CSS Modules", "Vercel"]
  },
  {
    id: "luckoptic",
    title: "LuckOptic",
    category: "Optical E-commerce",
    status: "completed",
    url: "https://luckoptic.vercel.app/",
    slug: "/work/luckoptic",
    tier: 2,
    description: "Sleek e-commerce experience for eyewear.",
    coverImage: "/images/projects/luckoptic/luckoptic-desktop.webp",
    filterTag: "E-commerce",

    /* Case Study Extended Schema */
    positioning: "A sleek, modern digital storefront designed for eyewear discovery, lens customization, and mobile checkout.",
    metadata: {
      industry: "Optical Goods & Eyewear Retail",
      scope: "E-Commerce UX Design & Next.js Storefront",
      website: "luckoptic.vercel.app",
      year: "2024"
    },
    businessContext: "Modern eyewear buyers expect clean product aesthetics, accurate frame dimensions, face-shape guides, and quick checkout without technical lag.",
    challenge: "Overcoming consumer hesitation around frame fit and prescription lens options in an online retail environment.",
    objective: "Design an ultra-responsive e-commerce interface that makes frame discovery intuitive and converts mobile shoppers.",
    strategy: "Minimalist product cards, multiple angle photography, frame size filters (Narrow, Medium, Wide), and clear prescription lens guides.",
    ux: "Instant filter search, quick view modals, smooth cart slide-over, and 1-click WhatsApp order confirmation option.",
    visualDirection: "High-contrast monochrome palette with clean typographic styling to match contemporary lifestyle and eyewear fashion brands.",
    palette: [
      { name: "Optical Black", hex: "#111111" },
      { name: "Studio White", hex: "#FAFAFA" },
      { name: "Frame Graphite", hex: "#525252" },
      { name: "Lens Tint", hex: "#3B82F6" }
    ],
    keyScreens: [
      "/images/projects/luckoptic/luckoptic-desktop.webp"
    ],
    screens: [
      {
        src: "/images/projects/luckoptic/luckoptic-desktop.webp",
        label: "Eyewear Storefront",
        mode: "desktop",
        caption: "High-contrast eyewear discovery layout with frame sizing clarity and streamlined mobile shopping."
      }
    ],
    interactiveHighlights: [
      "Frame Fit & Width Filtering",
      "Prescription Lens Guidance UI",
      "Slide-Over Cart Experience",
      "WhatsApp Order Confirmation Option"
    ],
    responsiveExperience: "Supercharged for mobile buying with sticky 'Add to Bag' buttons and thumb-friendly navigation.",
    decisions: "Kept the frontend decoupled on Next.js to achieve sub-1.5s page loads, far outperforming standard bloated Shopify stores.",
    outcome: "A polished, trustworthy digital storefront that establishes brand credibility and reduces abandoned carts.",
    technology: ["Next.js", "React", "CSS Modules", "Vercel"]
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    category: "Marketplace / Commerce",
    status: "completed",
    url: "https://e-com-ten-lime.vercel.app/",
    slug: "/work/ecommerce",
    tier: 2,
    description: "High-speed grocery and e-commerce delivery interface.",
    coverImage: "/images/projects/ecommerce/ecommerce-desktop.webp",
    filterTag: "E-commerce",

    /* Case Study Extended Schema */
    positioning: "A lightning-fast, mobile-optimized grocery and lifestyle marketplace interface engineered for speed.",
    metadata: {
      industry: "Quick-Commerce & Grocery Delivery",
      scope: "High-Speed Marketplace UI/UX & Web Application",
      website: "e-com-ten-lime.vercel.app",
      year: "2024"
    },
    businessContext: "Quick-commerce and delivery platforms require zero-latency catalog browsing, instantaneous cart updates, and flawless mobile navigation under high traffic.",
    challenge: "Managing extensive product categories, discounts, and real-time cart states without causing UI lag or battery drain on budget smartphones.",
    objective: "Build a high-performance, frictionless delivery interface with intuitive visual categories and rapid checkout flows.",
    strategy: "Focused on high-density visual grids, immediate visual feedback on cart operations, and streamlined checkout sequences.",
    ux: "Sticky category scrollbar, quick quantity stepper (+/-), sub-second search filter, and clear delivery timeline estimation.",
    visualDirection: "Clean, vibrant product presentation with crisp badges for discounts and delivery speed.",
    palette: [
      { name: "Fresh Lime", hex: "#16A34A" },
      { name: "Clean Canvas", hex: "#F9FAFB" },
      { name: "Ink Slate", hex: "#18181B" },
      { name: "Promo Amber", hex: "#F59E0B" }
    ],
    keyScreens: [
      "/images/projects/ecommerce/ecommerce-desktop.webp"
    ],
    screens: [
      {
        src: "/images/projects/ecommerce/ecommerce-desktop.webp",
        label: "Marketplace Interface",
        mode: "desktop",
        caption: "High-density quick-commerce grid with instant quantity steppers, discount badges, and responsive search."
      }
    ],
    interactiveHighlights: [
      "Sticky Category Navigation",
      "Instant +/- Quantity Steppers",
      "Zero-Lag Client-Side Search",
      "Clear Delivery Timeline Badges"
    ],
    responsiveExperience: "Engineered specifically for single-handed mobile thumb interactions.",
    decisions: "Built using React state management and CSS Modules for zero runtime style overhead and instant page responsiveness.",
    outcome: "A high-converting marketplace frontend that demonstrates engineering precision and smooth user delight.",
    technology: ["Next.js", "React", "CSS Modules", "Vercel"]
  }
];
