export type PortfolioCardItem = {
  id: string;
  slug?: string;
  name: string;
  client?: string;
  year?: string;
  category: string;
  summary: string;
  impact?: string;
  image?: string;
  unoptimized?: boolean;
  technologies: string[];
};

export type CaseStudyMetric = {
  value: string;
  label: string;
  sublabel: string;
  highlight?: boolean;
};

export type CaseStudyDeliverable = {
  name: string;
  detail: string;
  result: string;
};

export type PortfolioDetailItem = PortfolioCardItem & {
  slug: string;
  deliverables: string;
  headline: string;
  subheadline: string;
  overviewParagraphs: string[];
  solutionHeadline: string;
  solutionParagraphs: string[];
  mobileHeadline: string;
  mobileDescription: string;
  outcomesHeadline: string;
  outcomesDescription: string;
  heroCaption: string;
  spreadCaptions: [string, string];
  mobileCaptions: [string, string, string];
  gallery: string[];
  metrics: CaseStudyMetric[];
  deliverablesTable: CaseStudyDeliverable[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
  projectUrl?: string;
  /** parts of the case-study page to show (all when not given); set from the CMS */
  show?: Partial<Record<"overview" | "solution" | "mobile" | "outcomes" | "testimonial" | "metrics", boolean>>;
};

const DEFAULT_METRICS: CaseStudyMetric[] = [
  {
    value: "3.4x",
    label: "Conversion Rate Lift",
    sublabel: "Measured 90 days post-launch",
  },
  {
    value: "#01",
    label: "Industry UX Benchmark",
    sublabel: "Category speed & usability",
    highlight: true,
  },
  {
    value: "+70%",
    label: "Faster Task Completion",
    sublabel: "Streamlined primary flows",
  },
  {
    value: "99.8%",
    label: "Core Web Vitals Pass",
    sublabel: "Sub-second page transitions",
  },
];

const DEFAULT_DELIVERABLES_TABLE: CaseStudyDeliverable[] = [
  {
    name: "Core User Experience & IA",
    detail: "Complete information architecture & journey mapping",
    result: "100%",
  },
  {
    name: "Responsive Frontend System",
    detail: "Modular React & Next.js design token implementation",
    result: "+70%",
  },
  {
    name: "Performance & SEO Optimization",
    detail: "Server-side rendering, edge caching & schema markup",
    result: "99/100",
  },
  {
    name: "QA, Accessibility & Launch",
    detail: "Cross-device browser matrix & WCAG AA compliance",
    result: "Zero P1",
  },
];

export const CURATED_PORTFOLIO: PortfolioDetailItem[] = [
  {
    id: "pulse-studio",
    slug: "pulse-creative-studio",
    name: "Pulse Creative Studio",
    client: "Pulse Hardware Lab",
    year: "2024",
    category: "Web Design",
    deliverables: "Brand Strategy, UI/UX, Interactive WebGL, Full-Stack Dev",
    summary:
      "Interactive 3D product showcase and high-converting studio storefront engineered for custom mechanical peripherals.",
    impact: "+145% product launch conversions",
    image: "/project4.webp",
    technologies: ["Next.js", "Three.js", "Tailwind CSS", "Framer Motion"],
    headline: "Pulse Creative Studio reimagined for tactile hardware storytelling.",
    subheadline:
      "Combining precision industrial photography, real-time configurators, and friction-free direct checkout.",
    overviewParagraphs: [
      "Pulse Hardware Lab needed a flagship digital storefront that matched the tactile craft of their custom mechanical keyboards and rotary studio controllers.",
      "Our research revealed that enthusiasts wanted to explore switch feel, aluminum chassis finishes, and keycap acoustics before committing to bespoke pre-orders.",
      "We partnered closely with their industrial design team to create a clean editorial narrative paired with sub-second interactive product views and localized currency checkout.",
    ],
    solutionHeadline: "Tactile storytelling, clear specs, and fast customization.",
    solutionParagraphs: [
      "We built a modular editorial layout with sticky specification panels, instant finish comparisons, and high-resolution macro media optimized for WebP delivery.",
      "Behind the sleek surface, streamlined cart drawer logic boosted bundle attachment rates and eliminated drop-offs during limited hardware drops.",
    ],
    mobileHeadline: "Engineered for one-handed mobile discovery.",
    mobileDescription:
      "Over 68% of drop traffic arrives from mobile social links. Every configurator control and spec sheet adapts effortlessly for thumb-friendly exploration.",
    outcomesHeadline: "Clean engineering backed by measurable commercial lift.",
    outcomesDescription:
      "Structured metadata, edge image optimization, and guided bundle steps drove immediate day-one revenue gains.",
    heroCaption: "Flagship launch showcase highlighting rotary encoder hardware & pre-order CTAs.",
    spreadCaptions: [
      "Detailed tactile material & switch breakdown cards.",
      "Editorial launch calendar & drop waitlist workflows.",
    ],
    mobileCaptions: [
      "Mobile Hero Overview",
      "Switch Spec Selector",
      "Instant Checkout Drawer",
    ],
    gallery: [
      "/project4.webp",
      "/project1.webp",
      "/project5.webp",
      "/project3.webp",
      "/app-dev1.webp",
      "/app-dev2.webp",
    ],
    metrics: [
      { value: "3.4x", label: "Pre-Order Conversion Lift", sublabel: "First 60 days post-launch" },
      { value: "#01", label: "Product Drop Speed Score", sublabel: "Handles 25k concurrent users", highlight: true },
      { value: "+68%", label: "Bundle Attachment Rate", sublabel: "Driven by inline accessories" },
      { value: "99.8%", label: "Lighthouse Performance", sublabel: "Across mobile & desktop" },
    ],
    deliverablesTable: DEFAULT_DELIVERABLES_TABLE,
    testimonial: {
      quote:
        "ProManage captured the precision feel of our industrial hardware online. Our flagship keyboard batch sold out three times faster than previous drops, with zero checkout friction.",
      author: "Arjun Malhotra",
      role: "Co-Founder, Pulse Hardware Lab",
    },
  },
  {
    id: "bloom-botanicals",
    slug: "bloom-cosmetics",
    name: "Bloom Cosmetics",
    client: "Bloom Skincare",
    year: "2025",
    category: "Web Design",
    deliverables: "eCommerce Strategy, UI/UX, Shopify Plus, CRO",
    summary:
      "Editorial clean-beauty eCommerce experience with custom shade finder, bundles, and ultra-fast mobile checkout.",
    impact: "+165% online store revenue",
    image: "/project2.webp",
    technologies: ["Shopify Plus", "React", "Liquid", "Klaviyo"],
    headline: "A sunlit digital flagship celebrating clean botanical skincare.",
    subheadline:
      "Personalized regimen recommendations and effortless subscription replenishment built on Shopify Plus.",
    overviewParagraphs: [
      "Bloom Skincare wanted to replace an overloaded template theme with a serene, magazine-grade shopping journey that builds instant clinical trust.",
      "Shoppers often struggled to pick the right serums for their skin type, leading to hesitation and high exit rates on collection pages.",
      "We architected a guided 3-step routine builder and clean ingredient breakdown panels integrated directly into every product card.",
    ],
    solutionHeadline: "Guided routine discovery paired with instant replenishment.",
    solutionParagraphs: [
      "We crafted serene off-white surfaces, macro botanical imagery, and frictionless auto-refill toggles right above the fold.",
      "Combined with automated post-purchase Klaviyo flows, repeat customer retention climbed within the first quarter.",
    ],
    mobileHeadline: "Mobile shopping crafted like a beauty lookbook.",
    mobileDescription:
      "Swipeable regimen carousels and sticky Add-to-Bag controls keep mobile shoppers engaged from discovery to one-tap Apple Pay checkout.",
    outcomesHeadline: "Sustainable growth across organic and repeat cohorts.",
    outcomesDescription:
      "Clean technical SEO structure and fast storefront hydration propelled category rankings and average order value.",
    heroCaption: "Clean editorial PDP showcasing active ingredients & subscription savings.",
    spreadCaptions: [
      "Interactive skin-type quiz & bundle builder.",
      "Editorial ingredient transparency glossary.",
    ],
    mobileCaptions: [
      "Mobile Lookbook View",
      "Regimen Bundle Builder",
      "One-Tap Recharge Cart",
    ],
    gallery: [
      "/project2.webp",
      "/case-luxera.webp",
      "/verdant-branding-showcase.webp",
      "/shopify2.webp",
      "/project6.webp",
      "/project1.webp",
    ],
    metrics: [
      { value: "+165%", label: "Online Store Revenue", sublabel: "YoY growth after redesign" },
      { value: "4.9★", label: "Verified Customer UX", sublabel: "Post-checkout feedback", highlight: true },
      { value: "+44%", label: "Subscription Opt-Ins", sublabel: "Via inline PDP toggle" },
      { value: "0.9s", label: "Largest Contentful Paint", sublabel: "Edge-cached media assets" },
    ],
    deliverablesTable: DEFAULT_DELIVERABLES_TABLE,
    testimonial: {
      quote:
        "Our conversion rate jumped immediately after launch, and customers constantly compliment how calm and intuitive it feels to build their daily routine.",
      author: "Meera Kapoor",
      role: "Head of Digital, Bloom Skincare",
    },
  },
  {
    id: "novatech-platform",
    slug: "novatech-website",
    name: "NovaTech Website",
    client: "NovaTech Systems",
    year: "2025",
    category: "Web Design",
    deliverables: "B2B UX Architecture, Interactive Demos, Next.js CMS",
    summary:
      "Enterprise B2B SaaS marketing site with interactive ROI calculators, CMS integration, and sub-second page speeds.",
    impact: "3.2x qualified demo bookings",
    image: "/project1.webp",
    technologies: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS"],
    headline: "Transforming complex enterprise cloud infrastructure into clear buyer value.",
    subheadline:
      "Interactive ROI calculators, role-based solution hubs, and lightning-fast static generation.",
    overviewParagraphs: [
      "NovaTech Systems needed their enterprise web presence to speak equally clearly to CTOs evaluating security compliance and VP Operations focused on turnaround metrics.",
      "Their legacy WordPress build suffered from slow loads and rigid landing templates that stalled campaign launches.",
      "We engineered a modular Next.js platform backed by a headless CMS so marketing teams publish campaign pages in minutes without developer bottlenecks.",
    ],
    solutionHeadline: "Clear architecture, live interactive calculators, and instant publishing.",
    solutionParagraphs: [
      "Interactive slider calculators quantify time savings in real time and pre-fill discovery context directly into the consultation request form.",
      "Structured JSON-LD schema and semantic heading hierarchies strengthened organic enterprise search visibility across core product terms.",
    ],
    mobileHeadline: "Executive readability across phones & tablets.",
    mobileDescription:
      "Dense comparison matrices gracefully transform into crisp tabbed comparisons on mobile devices.",
    outcomesHeadline: "Accelerated inbound pipeline and faster marketing agility.",
    outcomesDescription:
      "Improved page speed and sharper ICP messaging delivered immediate uplifts in demo completions.",
    heroCaption: "Enterprise platform hero highlighting security certifications & live demo CTA.",
    spreadCaptions: [
      "Interactive enterprise ROI & cost estimator.",
      "Role-specific capability comparison matrix.",
    ],
    mobileCaptions: [
      "Executive Summary Mobile",
      "ROI Slider Controls",
      "Consultation Scheduling",
    ],
    gallery: [
      "/project1.webp",
      "/saas-dashboard-showcase.webp",
      "/project5.webp",
      "/case-educlimb.webp",
      "/app-dev2.webp",
      "/app-dev3.webp",
    ],
    metrics: [
      { value: "3.2x", label: "Qualified Demo Requests", sublabel: "First 90 days in market" },
      { value: "99/100", label: "Technical SEO Score", sublabel: "Structured schema & CWV", highlight: true },
      { value: "5x", label: "Faster Page Publishing", sublabel: "Headless block workflows" },
      { value: "-41%", label: "Paid Acquisition CAC", sublabel: "Higher landing relevance" },
    ],
    deliverablesTable: DEFAULT_DELIVERABLES_TABLE,
    testimonial: {
      quote:
        "ProManage translated deep technical capabilities into a clean story our enterprise buyers actually enjoy reading. Demo volume tripled inside a single quarter.",
      author: "Vikram Sethi",
      role: "VP Growth, NovaTech Systems",
    },
  },
  {
    id: "arclight-interior",
    slug: "arclight-interior",
    name: "Arclight Interior",
    client: "Arclight Architecture",
    year: "2024",
    category: "Web Design",
    deliverables: "Spatial Portfolio UX, Editorial Typography, Consultation Flow",
    summary:
      "Minimalist architectural portfolio highlighting spatial case studies, booking flows, and responsive galleries.",
    impact: "48% higher consultation inquiries",
    image: "/project6.webp",
    technologies: ["React", "GSAP", "Node.js", "Headless CMS"],
    headline: "Warm minimalism that lets spatial craft take center stage.",
    subheadline:
      "High-resolution lookbooks, blueprint comparisons, and private consultation booking.",
    overviewParagraphs: [
      "Arclight Architecture creates serene residential and boutique hospitality spaces, yet their older site cramped large-format photography inside small boxed grids.",
      "We crafted an airy visual rhythm balancing generous negative space, crisp project metadata, and seamless full-bleed floorplan inspection.",
    ],
    solutionHeadline: "Gallery-first layouts paired with private inquiry capture.",
    solutionParagraphs: [
      "Custom progressive image loading keeps crisp architectural photography snappy on every connection while preserving subtle color fidelity.",
      "Contextual consultation drawers let prospective homeowners attach project location and timeline directly from any case study.",
    ],
    mobileHeadline: "Effortless swipe lookbooks on site visits.",
    mobileDescription:
      "Architects and clients browse project galleries together seamlessly on phones and iPads during consultations.",
    outcomesHeadline: "Elevated brand prestige and higher-value retainers.",
    outcomesDescription:
      "Average project inquiry budget rose significantly within months of the portfolio launch.",
    heroCaption: "Full-bleed spatial gallery showcasing natural timber & daylight studies.",
    spreadCaptions: [
      "Interactive floorplan & material palette boards.",
      "Project timeline & studio methodology index.",
    ],
    mobileCaptions: [
      "Project Gallery Feed",
      "Blueprint Spec Sheet",
      "Private Consultation Form",
    ],
    gallery: [
      "/project6.webp",
      "/project2.webp",
      "/case-urban.webp",
      "/case-luxera.webp",
      "/project4.webp",
      "/project1.webp",
    ],
    metrics: [
      { value: "+48%", label: "Consultation Inquiries", sublabel: "Qualified residential leads" },
      { value: "2.4x", label: "Time on Case Studies", sublabel: "High gallery engagement", highlight: true },
      { value: "98%", label: "Mobile Image Fidelity", sublabel: "Retina AVIF/WebP pipeline" },
      { value: "< 1.1s", label: "Route Navigation Time", sublabel: "Instant client transitions" },
    ],
    deliverablesTable: DEFAULT_DELIVERABLES_TABLE,
    testimonial: {
      quote:
        "Clients routinely mention our online case studies during their very first call. The restraint and polish reflect how we design physical spaces.",
      author: "Nadia Deshmukh",
      role: "Principal Architect, Arclight",
    },
  },
  {
    id: "diasporaheart-app",
    slug: "diasporaheart-social-platform",
    name: "DiasporaHeart Social Platform",
    client: "DiasporaHeart Inc.",
    year: "2025",
    category: "Mobile App",
    deliverables: "iOS & Android Apps, Real-Time Chat, Trust & Verification",
    summary:
      "Cross-platform mobile community app featuring verified profiles, smart matching, and real-time encrypted messaging.",
    impact: "4.9★ rating & 50k+ users",
    image: "/sneaker-mobile-showcase.webp",
    technologies: ["React Native", "Firebase", "Node.js", "WebSockets"],
    headline: "Authentic global connections engineered for safety and speed.",
    subheadline:
      "Cross-platform iOS and Android experience with verified onboarding and real-time voice prompts.",
    overviewParagraphs: [
      "DiasporaHeart set out to connect global professionals meaningfully through shared cultural values while solving trust and verification fatigue.",
      "Our product team engineered seamless KYC verification, expressive icebreaker cards, and low-latency chat powered by scalable WebSockets.",
    ],
    solutionHeadline: "Playful warmth backed by enterprise safety controls.",
    solutionParagraphs: [
      "Optimistic UI updates make swiping, audio prompts, and live chat instantaneous even across variable cellular networks.",
      "Automated moderation hooks and clear safety toggles built community confidence from day one.",
    ],
    mobileHeadline: "Native 60fps gestures on iOS and Android.",
    mobileDescription:
      "Custom spring animations and haptic feedback make daily browsing rewarding and natural.",
    outcomesHeadline: "Rapid organic word-of-mouth adoption.",
    outcomesDescription:
      "High onboarding completion and five-star app store reviews fueled steady city-by-city launches.",
    heroCaption: "Verified profile cards & live matching feed built with React Native.",
    spreadCaptions: [
      "Expressive voice-prompt & cultural affinity cards.",
      "Real-time WebSocket chat & read receipts.",
    ],
    mobileCaptions: [
      "Discovery Stack",
      "Verified Badge Flow",
      "Live Conversation UI",
    ],
    gallery: [
      "/sneaker-mobile-showcase.webp",
      "/app-dev1.webp",
      "/app-dev2.webp",
      "/app-dev3.webp",
      "/project3.webp",
      "/app-dev4.webp",
    ],
    metrics: [
      { value: "4.9★", label: "App Store Rating", sublabel: "Across 3,200+ reviews" },
      { value: "50k+", label: "Active Community Members", sublabel: "Across 14 global metros", highlight: true },
      { value: "84%", label: "Profile Verification Rate", sublabel: "Seamless selfie check" },
      { value: "< 45ms", label: "Message Delivery Latency", sublabel: "Global socket cluster" },
    ],
    deliverablesTable: DEFAULT_DELIVERABLES_TABLE,
    testimonial: {
      quote:
        "ProManage took our mobile vision from wireframes to a 4.9-star production release ahead of schedule.",
      author: "Daniel Okafor",
      role: "Founder, DiasporaHeart",
    },
  },
  {
    id: "horizon-mobile-ui",
    slug: "horizon-mobile-banking",
    name: "Horizon Mobile Banking",
    client: "Horizon FinTech",
    year: "2025",
    category: "Mobile App",
    deliverables: "Mobile Product Design, Flutter Engineering, Security UX",
    summary:
      "Streamlined mobile banking and expense automation companion built with biometric sign-in and live alerts.",
    impact: "92% daily active retention",
    image: "/project3.webp",
    technologies: ["Flutter", "TypeScript", "REST APIs", "AWS"],
    headline: "Personal cash-flow clarity without spreadsheet overwhelm.",
    subheadline:
      "Automated expense categorization, virtual cards, and biometric approvals in seconds.",
    overviewParagraphs: [
      "Horizon FinTech wanted a mobile banking interface that turns real-time card spending into proactive savings nudges instead of confusing statements.",
      "We crafted bold typography contrast, instant biometric locks, and zero-clutter category summaries.",
    ],
    solutionHeadline: "Instant card controls and automated budget intelligence.",
    solutionParagraphs: [
      "Smart merchant tagging and single-tap virtual card provisioning let founders and freelancers separate expenses effortlessly.",
    ],
    mobileHeadline: "Built natively around biometric speed.",
    mobileDescription:
      "FaceID approval flows and swipeable budget rings put financial clarity one glance away.",
    outcomesHeadline: "Industry-leading retention & support ticket reduction.",
    outcomesDescription:
      "Clear self-serve disputes and card freeze controls cut support contacts dramatically.",
    heroCaption: "Real-time cashflow rings & virtual card management.",
    spreadCaptions: [
      "Smart category analytics & anomaly notifications.",
      "Single-tap international wire approvals.",
    ],
    mobileCaptions: [
      "Account Balance Hub",
      "Virtual Card Controls",
      "Monthly Spend Digest",
    ],
    gallery: [
      "/project3.webp",
      "/app-dev2.webp",
      "/app-dev1.webp",
      "/project5.webp",
      "/sneaker-mobile-showcase.webp",
      "/project1.webp",
    ],
    metrics: [
      { value: "92%", label: "Weekly Active Retention", sublabel: "Among onboarded accounts" },
      { value: "-54%", label: "Support Ticket Volume", sublabel: "Via self-serve controls", highlight: true },
      { value: "1.4s", label: "App Cold Start Time", sublabel: "Compiled Flutter engine" },
      { value: "100%", label: "PCI Security Audit Pass", sublabel: "Encrypted token vault" },
    ],
    deliverablesTable: DEFAULT_DELIVERABLES_TABLE,
    testimonial: {
      quote:
        "Our users genuinely enjoy opening their banking app now. Onboarding completion jumped immediately on release.",
      author: "Rohan Mehta",
      role: "Product Lead, Horizon FinTech",
    },
  },
  {
    id: "velore-fleet-app",
    slug: "velore-mobility-app",
    name: "Velore Mobility App",
    client: "Velore Transit",
    year: "2024",
    category: "Mobile App",
    deliverables: "IoT Mobile App, Live Telemetry UX, Fleet Companion",
    summary:
      "EV scooter and fleet diagnostics companion app featuring live battery telemetry, route history, and unlocking.",
    impact: "4.8★ App Store rating",
    image: "/app-dev1.webp",
    technologies: ["React Native", "GraphQL", "BLE IoT", "Stripe"],
    headline: "Connected urban mobility controlled cleanly from any pocket.",
    subheadline:
      "Sub-second Bluetooth vehicle pairing, battery health analytics, and route telemetry.",
    overviewParagraphs: [
      "Velore Transit needed a reliable rider companion capable of instant Bluetooth Low Energy vehicle pairing even inside underground garages.",
      "We paired rugged telemetry gauges with calm dark-mode legibility for night commuting.",
    ],
    solutionHeadline: "Resilient BLE pairing & live range intelligence.",
    solutionParagraphs: [
      "Background state recovery seamlessly restores rider locks and uploads diagnostics once connectivity resumes.",
    ],
    mobileHeadline: "Legible at a glance in sunlight or rain.",
    mobileDescription:
      "High-contrast typographic readouts prioritize remaining range and trip status cleanly.",
    outcomesHeadline: "Higher rider utilization across city fleets.",
    outcomesDescription:
      "Reliable unlock times raised average weekly trips per active rider.",
    heroCaption: "Connected EV dashboard showing live charge & telemetry diagnostics.",
    spreadCaptions: [
      "Real-time route efficiency & regenerative metrics.",
      "Instant NFC & BLE vehicle unlock screen.",
    ],
    mobileCaptions: [
      "Live Charge Gauge",
      "Trip Telemetry Map",
      "Subscription Pass Wallet",
    ],
    gallery: [
      "/app-dev1.webp",
      "/case-velore-main.webp",
      "/app-dev3.webp",
      "/project3.webp",
      "/app-dev4.webp",
      "/project5.webp",
    ],
    metrics: [
      { value: "4.8★", label: "Store Rating", sublabel: "iOS & Android combined" },
      { value: "< 0.8s", label: "Vehicle BLE Unlock", sublabel: "Direct handshake protocol", highlight: true },
      { value: "+39%", label: "Weekly Trips / Rider", sublabel: "Post-UX overhaul" },
      { value: "99.9%", label: "Crash-Free Sessions", sublabel: "Continuous telemetry QA" },
    ],
    deliverablesTable: DEFAULT_DELIVERABLES_TABLE,
    testimonial: {
      quote:
        "Pairing speed and dark-mode legibility completely elevated how riders feel interacting with our fleet.",
      author: "Elena Vance",
      role: "Head of Connected Mobility, Velore",
    },
  },
  {
    id: "vertex-analytics-ux",
    slug: "vertex-analytics-suite",
    name: "Vertex Analytics Suite",
    client: "Vertex Cloud",
    year: "2024",
    category: "UI/UX Design",
    deliverables: "Design System, Data Visualization UX, Frontend Architecture",
    summary:
      "Comprehensive design system and executive telemetry dashboard crafted for high-density data workflows.",
    impact: "64% faster operator onboarding",
    image: "/project5.webp",
    technologies: ["Figma", "Design System", "React", "D3.js"],
    headline: "Turning multi-million row logs into decisive visual clarity.",
    subheadline:
      "Tokenized React component library and customizable executive analytics canvas.",
    overviewParagraphs: [
      "Vertex Cloud operators previously toggled between six fragmented legacy views to diagnose latency spikes and revenue anomalies.",
      "We consolidated all signals into one calm, keyboard-first workspace backed by a documented Figma and React token system.",
    ],
    solutionHeadline: "Hierarchy, progressive disclosure, and crisp chart contrast.",
    solutionParagraphs: [
      "Contextual drill-down drawers expose granular traces without losing the top-level KPI view.",
    ],
    mobileHeadline: "Executive snapshots tailored for on-call leads.",
    mobileDescription:
      "Critical anomaly summaries and SLA pulse bars adapt cleanly to phone screens.",
    outcomesHeadline: "Dramatically faster incident triage & UI consistency.",
    outcomesDescription:
      "Shared tokens eliminated frontend UI drift across four engineering squads.",
    heroCaption: "Executive analytics overview with synchronized spline & donut metrics.",
    spreadCaptions: [
      "Tokenized Figma & React component library.",
      "Interactive anomaly drill-down workspace.",
    ],
    mobileCaptions: [
      "Executive Pulse Card",
      "Incident Triage Feed",
      "Filter Preset Drawer",
    ],
    gallery: [
      "/project5.webp",
      "/saas-dashboard-showcase.webp",
      "/uiux-architecture.webp",
      "/project1.webp",
      "/case-urban.webp",
      "/case-educlimb.webp",
    ],
    metrics: [
      { value: "-64%", label: "Operator Onboarding Time", sublabel: "Measured across enterprise teams" },
      { value: "42", label: "Reusable UI Primitives", sublabel: "Figma & React synced", highlight: true },
      { value: "2.8x", label: "Faster Anomaly Triage", sublabel: "Unified drilldown flows" },
      { value: "WCAG AA", label: "Contrast & A11y Pass", sublabel: "Keyboard navigable" },
    ],
    deliverablesTable: DEFAULT_DELIVERABLES_TABLE,
    testimonial: {
      quote:
        "ProManage brought visual calm to our densest operational screens without sacrificing a single data point our engineers depend on.",
      author: "Kabir Sharma",
      role: "Director of Product Design, Vertex Cloud",
    },
  },
  {
    id: "gvs-verification-ux",
    slug: "genuine-verification-services",
    name: "Genuine Verification Services",
    client: "GVS Global Screening",
    year: "2025",
    category: "UI/UX Design",
    deliverables: "UX Audit, Corporate Web Platform, Automated Workflows",
    summary:
      "End-to-end UX overhaul and verification portal redesign simplifying complex compliance and screening flows.",
    impact: "3x faster screening turnaround",
    image: "/case-educlimb.webp",
    technologies: ["Figma", "UI/UX Audit", "Next.js", "PostgreSQL"],
    headline: "Frictionless enterprise background screening built for trust.",
    subheadline:
      "Clarifying multi-country compliance requests into an intuitive guided client portal.",
    overviewParagraphs: [
      "GVS serves HR teams across regulated industries that demand audit precision without bureaucratic form fatigue.",
      "We redesigned both their public corporate identity and authenticated candidate verification pipeline.",
    ],
    solutionHeadline: "Structured confidence paired with transparent live status.",
    solutionParagraphs: [
      "Clean step indicators and automated document validation lowered incomplete submissions dramatically.",
    ],
    mobileHeadline: "Effortless document uploads from any candidate phone.",
    mobileDescription:
      "Guided mobile camera verification helps candidates finish identity checks in under two minutes.",
    outcomesHeadline: "Higher completion rates & faster HR turnaround.",
    outcomesDescription:
      "Drop-off rates fell sharply while organic B2B inquiries rose consistently.",
    heroCaption: "Corporate platform & candidate screening experience for GVS.",
    spreadCaptions: [
      "Guided multi-step compliance workflow.",
      "Candidate verification status & document uploader.",
    ],
    mobileCaptions: [
      "Candidate Mobile Flow",
      "Document Verification",
      "Instant Status Timeline",
    ],
    gallery: [
      "/case-educlimb.webp",
      "/project1.webp",
      "/uiux-architecture.webp",
      "/saas-dashboard-showcase.webp",
      "/case-urban.webp",
      "/project5.webp",
    ],
    metrics: [
      { value: "3.0x", label: "Faster Screening Turnaround", sublabel: "Automated document triage" },
      { value: "94%", label: "Candidate Completion Rate", sublabel: "Clean guided mobile flow", highlight: true },
      { value: "+58%", label: "Enterprise RFPs", sublabel: "Post-rebrand launch" },
      { value: "99.9%", label: "Audit Trail Accuracy", sublabel: "Timestamped workflows" },
    ],
    deliverablesTable: DEFAULT_DELIVERABLES_TABLE,
    testimonial: {
      quote:
        "Both enterprise buyers and job candidates immediately noticed how much smoother our verification process became.",
      author: "Priya Nair",
      role: "Operations Head, GVS Screening",
    },
  },
  {
    id: "lifestrong-crm",
    slug: "lifestrong-custom-crm",
    name: "LifeStrong Custom CRM",
    client: "LifeStrong Enterprise",
    year: "2025",
    category: "SaaS Product",
    deliverables: "Custom CRM Engineering, Role-Based Pipelines, Analytics",
    summary:
      "B2B healthcare operations and sales CRM tailored around automated lead nurturing, scheduling, and analytics.",
    impact: "42% boost in pipeline efficiency",
    image: "/saas-dashboard-showcase.webp",
    technologies: ["React", "TypeScript", "Custom CRM", "Node.js"],
    headline: "A bespoke healthcare CRM tailored around clinical & sales velocity.",
    subheadline:
      "Automated lead routing, patient scheduling calendars, and real-time clinic reporting.",
    overviewParagraphs: [
      "Off-the-shelf CRMs forced LifeStrong coordinators to maintain manual spreadsheets alongside bloated enterprise licenses.",
      "We engineered a purpose-built CRM combining drag-and-drop sales stages with HIPAA-conscious patient scheduling.",
    ],
    solutionHeadline: "Built directly around exact coordinator workflows.",
    solutionParagraphs: [
      "Automated SMS reminders, calendar conflict checks, and single-click follow-up templates reclaimed hours per rep daily.",
    ],
    mobileHeadline: "Field coordinators stay synced anywhere.",
    mobileDescription:
      "Quick appointment updates and lead status actions run seamlessly on tablets and phones.",
    outcomesHeadline: "Measurable productivity & zero spreadsheet workarounds.",
    outcomesDescription:
      "Adoption hit 100% across regional branches within the first two weeks.",
    heroCaption: "Unified patient scheduling calendar & sales pipeline CRM.",
    spreadCaptions: [
      "Automated coordinator intake & assignment queue.",
      "Multi-clinic conversion & attendance reporting.",
    ],
    mobileCaptions: [
      "Daily Schedule Feed",
      "Lead Quick Actions",
      "Branch KPI Digest",
    ],
    gallery: [
      "/saas-dashboard-showcase.webp",
      "/custom-crm-hero-frame.webp",
      "/project5.webp",
      "/case-pawsome.webp",
      "/case-urban.webp",
      "/project1.webp",
    ],
    metrics: [
      { value: "+42%", label: "Pipeline Efficiency", sublabel: "Fewer manual touchpoints" },
      { value: "100%", label: "Team Adoption Rate", sublabel: "Replaced 4 legacy tools", highlight: true },
      { value: "12 hrs", label: "Saved Weekly / Rep", sublabel: "Automated follow-up flows" },
      { value: "-36%", label: "No-Show Appointments", sublabel: "Smart SMS confirmations" },
    ],
    deliverablesTable: DEFAULT_DELIVERABLES_TABLE,
    testimonial: {
      quote:
        "Having a CRM designed for how our coordinators actually work paid for itself in the very first month.",
      author: "Dr. Sanjay Kulkarni",
      role: "Director, LifeStrong Enterprise",
    },
  },
  {
    id: "praxis-tracker-saas",
    slug: "praxis-tracker-saas",
    name: "Praxis Tracker SaaS",
    client: "Praxis Operations",
    year: "2024",
    category: "SaaS Product",
    deliverables: "SaaS Product Architecture, Real-Time Timeline Engine, Billing",
    summary:
      "Agile sprint planning and timeline tracking workspace with real-time Gantt boards and automated reporting.",
    impact: "68% less status overhead",
    image: "/case-urban.webp",
    technologies: ["Next.js", "GraphQL", "AWS", "Redis"],
    headline: "Real-time delivery timelines teams actually love updating.",
    subheadline:
      "Collaborative Gantt boards, instant dependency cascading, and automated executive digests.",
    overviewParagraphs: [
      "Operations teams needed clear cross-functional visibility without spending half of Monday writing status slides.",
      "We engineered fast timeline interactions backed by GraphQL subscriptions so schedule updates propagate instantly across every collaborator tab.",
    ],
    solutionHeadline: "Instant keyboard speed meets clear executive rollups.",
    solutionParagraphs: [
      "Auto-generated weekly digests summarize blockers and milestone shifts straight into Slack and email.",
    ],
    mobileHeadline: "Approve blockers on the move.",
    mobileDescription:
      "Compact milestone cards let leads review shifts and sign off directly from mobile notifications.",
    outcomesHeadline: "Faster project cadence & higher on-time delivery.",
    outcomesDescription:
      "Teams reduced weekly status meetings substantially while catching critical-path delays early.",
    heroCaption: "Interactive sprint Gantt board & milestone health view.",
    spreadCaptions: [
      "Dependency cascading & resource load bars.",
      "Automated weekly stakeholder snapshot.",
    ],
    mobileCaptions: [
      "Sprint Status View",
      "Milestone Sign-Off",
      "Blocker Notification Feed",
    ],
    gallery: [
      "/case-urban.webp",
      "/project5.webp",
      "/saas-dashboard-showcase.webp",
      "/case-educlimb.webp",
      "/project1.webp",
      "/project4.webp",
    ],
    metrics: [
      { value: "-68%", label: "Status Meeting Overhead", sublabel: "Automated live digests" },
      { value: "< 30ms", label: "Drag-and-Drop Response", sublabel: "Optimistic GraphQL cache", highlight: true },
      { value: "+31%", label: "On-Time Milestones", sublabel: "Early blocker detection" },
      { value: "99.95%", label: "Platform Uptime SLA", sublabel: "Multi-AZ AWS cluster" },
    ],
    deliverablesTable: DEFAULT_DELIVERABLES_TABLE,
    testimonial: {
      quote:
        "Praxis Tracker gave our delivery leads a clean live source of truth we never achieved with heavy enterprise suites.",
      author: "Hannah Brooks",
      role: "COO, Praxis Operations",
    },
  },
  {
    id: "medidocx-portal",
    slug: "medidocx-patient-portal",
    name: "MedidocX Patient Portal",
    client: "MedidocX Health",
    year: "2025",
    category: "SaaS Product",
    deliverables: "HealthTech Portal, Telehealth Video, Lab Diagnostics UX",
    summary:
      "HIPAA-ready telehealth SaaS platform connecting doctors and patients with live diagnostics and virtual visits.",
    impact: "120k+ consultations completed",
    image: "/case-pawsome.webp",
    technologies: ["React", "CakePHP", "AWS Cloud", "WebRTC"],
    headline: "Human-centered telehealth designed for calm diagnostic clarity.",
    subheadline:
      "Integrated lab history, prescription renewals, and browser-native HD video visits.",
    overviewParagraphs: [
      "MedidocX set out to simplify digital clinical visits for patients of every age without forcing cumbersome plug-in installs.",
      "We unified clinician intake notes, visual body-region symptom mapping, and encrypted WebRTC video inside one responsive workspace.",
    ],
    solutionHeadline: "Clear diagnostic records & zero-install video care.",
    solutionParagraphs: [
      "Large legible controls, guided pre-call device checks, and instant e-prescription summaries raised patient satisfaction scores.",
    ],
    mobileHeadline: "One-tap doctor visits from any browser.",
    mobileDescription:
      "Zero app-download links let patients join encrypted video rooms directly from SMS appointment reminders.",
    outcomesHeadline: "Scaled reliably past 120k+ virtual appointments.",
    outcomesDescription:
      "Lowered clinic drop-offs while speeding up post-visit documentation cycles.",
    heroCaption: "Clinician diagnostics console paired with patient visit timeline.",
    spreadCaptions: [
      "Visual symptom & lab biomarker comparison.",
      "Zero-install encrypted WebRTC consult room.",
    ],
    mobileCaptions: [
      "One-Tap SMS Join",
      "Digital Prescription Card",
      "Follow-Up Booking",
    ],
    gallery: [
      "/case-pawsome.webp",
      "/saas-dashboard-showcase.webp",
      "/case-educlimb.webp",
      "/project5.webp",
      "/app-dev2.webp",
      "/case-urban.webp",
    ],
    metrics: [
      { value: "120k+", label: "Virtual Visits Completed", sublabel: "Across partner clinics" },
      { value: "97%", label: "Patient CSAT Score", sublabel: "Seamless video check-in", highlight: true },
      { value: "40%", label: "Faster Charting Time", sublabel: "Structured clinical notes" },
      { value: "HIPAA", label: "Security Ready Stack", sublabel: "End-to-end TLS & encryption" },
    ],
    deliverablesTable: DEFAULT_DELIVERABLES_TABLE,
    testimonial: {
      quote:
        "Patients connect effortlessly in one click, and our physicians have every lab marker organized clearly beside the video stream.",
      author: "Dr. Ananya Rao",
      role: "Chief Medical Officer, MedidocX",
    },
  },
];

export function findCuratedProject(slug: string): PortfolioDetailItem | undefined {
  return CURATED_PORTFOLIO.find((p) => p.slug === slug);
}

export function getRelatedProjects(currentSlug: string, limit = 3): PortfolioDetailItem[] {
  const pool = CURATED_PORTFOLIO.filter((p) => p.slug !== currentSlug);
  const current = findCuratedProject(currentSlug);
  if (!current) return pool.slice(0, limit);
  const sameCategory = pool.filter((p) => p.category === current.category);
  const others = pool.filter((p) => p.category !== current.category);
  return [...sameCategory, ...others].slice(0, limit);
}
