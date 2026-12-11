export interface DetailedService {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  icon: string;
  highlights: string[];
  deliverables: { title: string; detail: string }[];
  process: { step: string; title: string; detail: string }[];
}

export const siteConfig = {
  brandName: "Rising India",
  tagline: "Leading Digital Marketing & Growth Agency",
  logoPath: "/images/rising-india-logo.jpg",
  contact: {
    address: "B, Vyas Colony, Vidyadhar Nagar, Jaipur, Jaipur Nagar Nigam Area, Rajasthan 302039",
    email: "risingindiaofficialmail@gmail.com",
    phone: "+91-89494-60336",
    coursePhone: "+91-89494-60336",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us" },
    { label: "Services", href: "/services", hasDropdown: true },
    { label: "Blog", href: "/blog" },
  ],
};

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  content: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "best-ecommerce-growth-strategy-guide",
    title: "Best E-Commerce Growth Strategy | Scale Your Online Store Fast",
    category: "Ecommerce",
    excerpt:
      "Learn how to launch, optimize, and scale a profitable online store using conversion-focused design, technical SEO, and high-ROAS shopping campaigns.",
    date: "December 8, 2026",
    readTime: "5 min read",
    author: "Rising India Team",
    content: [
      "Building an online store is only step one — turning casual browsers into repeat buyers requires a full-funnel e-commerce growth strategy.",
      "At Rising India, we focus on three pillars: mobile-first storefront speed, high-intent product SEO, and precision retargeting ads across Google Shopping and Meta.",
      "Start by streamlining your product pages with clear social proof, fast UPI and card checkout flows, and structured schema markup so your catalog ranks organically.",
    ],
  },
  {
    slug: "ppc-agency-get-real-leads-for-your-business",
    title: "PPC Management Guide | Get Real Leads for Your Business",
    category: "PPC",
    excerpt:
      "Tired of wasting ad budget on irrelevant clicks? Discover how tightly structured Google Search and Meta lead funnels deliver measurable ROI.",
    date: "December 4, 2026",
    readTime: "4 min read",
    author: "Rising India Team",
    content: [
      "Pay-per-click advertising is the fastest way to put your offer in front of buyers who are actively searching for your service right now.",
      "The difference between burning budget and scaling profitably comes down to negative keyword hygiene, landing page message match, and accurate conversion tracking.",
      "Our performance strategists audit every search term weekly and run continuous creative A/B tests to lower cost per acquisition month after month.",
    ],
  },
  {
    slug: "modern-web-development-guide-start-building",
    title: "Modern Web Development Guide | Build Websites That Convert",
    category: "Web Development",
    excerpt:
      "Want a fast, responsive website that ranks on Google and turns visitors into inquiries? Here is the exact modern web architecture we recommend.",
    date: "December 2, 2026",
    readTime: "6 min read",
    author: "Rising India Team",
    content: [
      "Your website is your 24/7 digital storefront. If it takes more than three seconds to load on mobile, more than half of your visitors leave before reading a single headline.",
      "Using modern frameworks like Next.js, TypeScript, and Tailwind CSS ensures instant page loads, crisp responsive layouts, and clean semantic HTML that search engines love.",
      "Pair great engineering with clear call-to-action placement, trust signals, and frictionless inquiry forms to maximize every visitor.",
    ],
  },
  {
    slug: "social-media-optimization-grow-organically",
    title: "Social Media Optimization (SMO) | Turn Profiles Into Lead Magnets",
    category: "SEO",
    excerpt:
      "Ever wondered why some Instagram and LinkedIn profiles grow effortlessly while others stall? Master profile optimization, reels hooks, and consistency.",
    date: "December 2, 2026",
    readTime: "5 min read",
    author: "Rising India Team",
    content: [
      "Social Media Optimization bridges the gap between creative storytelling and search discoverability on platforms like Instagram, YouTube, and LinkedIn.",
      "Optimize your bio with clear niche keywords, design consistent visual templates, and hook viewers in the first 3 seconds of every reel.",
      "Track saves, shares, and profile visits rather than vanity likes to build an audience that actually converts into paying customers.",
    ],
  },
  {
    slug: "digital-marketing-career-guide-2026",
    title: "Complete Digital Marketing Career Guide: Skills That Matter Most",
    category: "Digital Marketing",
    excerpt:
      "Explore the highest-demand digital marketing skills — from SEO and paid media to analytics and short-form video strategy.",
    date: "November 30, 2026",
    readTime: "7 min read",
    author: "Rising India Team",
    content: [
      "Digital marketing continues to be one of the fastest-growing career paths for both creative thinkers and analytical problem solvers.",
      "Brands today look for T-shaped marketers: professionals who understand the full funnel while going deep into a specialty like Technical SEO, Performance Ads, or Video Growth.",
      "Hands-on execution on real campaigns, portfolio case studies, and continuous testing will set you apart faster than theory alone.",
    ],
  },
  {
    slug: "local-seo-checklist-rank-first-page-google",
    title: "Local SEO Checklist | Dominate Google Maps & 1st Page Search",
    category: "SEO",
    excerpt:
      "Step-by-step local SEO tactics to optimize your Google Business Profile, earn authentic 5-star reviews, and outrank local competitors.",
    date: "November 28, 2026",
    readTime: "5 min read",
    author: "Rising India Team",
    content: [
      "When customers search for services near them, the top three Google Map Pack results capture the vast majority of phone calls and website visits.",
      "Keep your Name, Address, and Phone (NAP) consistent across directories, publish weekly Google Business updates, and build location-specific service pages.",
      "Encourage happy customers to leave detailed reviews mentioning the specific service you provided — it boosts both rankings and trust.",
    ],
  },
  {
    slug: "web-design-principles-that-get-customers",
    title: "Web Design That Gets Customers: 7 High-Converting UI Principles",
    category: "Web Designing",
    excerpt:
      "Great design is not just about looking pretty — it guides your visitor smoothly from curiosity to clicking Contact Us.",
    date: "November 28, 2026",
    readTime: "4 min read",
    author: "Rising India Team",
    content: [
      "Visual hierarchy, generous whitespace, and strong color contrast make your value proposition effortless to scan in seconds.",
      "Use a focused two-color brand system — like deep navy for authority paired with vibrant orange for action buttons — so users always know where to click next.",
      "Always design mobile-first, test every form on real phones, and keep navigation clean and predictable.",
    ],
  },
  {
    slug: "social-media-marketing-grow-your-brand-fast",
    title: "Social Media Marketing Playbook | Grow Your Brand Fast",
    category: "Social Media Marketing",
    excerpt:
      "How to combine short-form video reels, carousel storytelling, and targeted Meta ads to build an unforgettable brand online.",
    date: "November 27, 2026",
    readTime: "5 min read",
    author: "Rising India Team",
    content: [
      "Consistency beats occasional viral spikes. A repeatable weekly content calendar mixing educational tips, client wins, and behind-the-scenes clips builds lasting trust.",
      "Repurpose every long-form insight into short-form reels, LinkedIn carousels, and blog posts so your brand stays top-of-mind everywhere.",
      "Once a post performs strongly organically, amplify it with targeted paid spend to multiply reach among ideal buyers.",
    ],
  },
  {
    slug: "video-editing-for-high-converting-ad-creatives",
    title: "Video Editing Secrets for High-Converting Reels & Ad Creatives",
    category: "Video Editing",
    excerpt:
      "Discover the pacing, captions, motion graphics, and 3-second hook techniques our editors use to boost ad click-through rates.",
    date: "November 25, 2026",
    readTime: "4 min read",
    author: "Rising India Team",
    content: [
      "In today's feed, video is the highest-leverage creative asset your brand can produce.",
      "Most viewers watch with sound off at first — bold, well-timed captions and dynamic visual cuts every 2–3 seconds keep retention high.",
      "Always close your video with a clear visual and verbal call-to-action directing viewers to book a call or visit your landing page.",
    ],
  },
];

export const detailedServices: DetailedService[] = [
  {
    slug: "seo-services",
    title: "Search Engine Optimization (SEO)",
    shortTitle: "SEO Service",
    tagline: "Rank on the 1st page of Google and turn organic searches into qualified leads.",
    description:
      "Our data-driven SEO services combine technical audits, high-intent keyword research, on-page optimization, and authoritative link building to sustainably grow your organic traffic and revenue.",
    icon: "Search",
    highlights: [
      "Complete Technical & Site Speed Audit",
      "Local SEO & Google Business Profile Optimization",
      "High-Intent Keyword & Competitor Mapping",
      "Transparent Monthly Ranking & Traffic Reports",
    ],
    deliverables: [
      {
        title: "On-Page & Content SEO",
        detail: "Optimized headings, metadata, internal linking, and search-focused landing pages.",
      },
      {
        title: "Technical SEO",
        detail: "Core Web Vitals, schema markup, crawlability fixes, and clean site architecture.",
      },
      {
        title: "Off-Page Authority",
        detail: "White-hat backlink acquisition, digital PR, and local citation building.",
      },
    ],
    process: [
      { step: "01", title: "Audit & Discovery", detail: "Deep dive into your website health, rankings, and competitors." },
      { step: "02", title: "Keyword Roadmap", detail: "Identify profitable search terms with high buyer intent." },
      { step: "03", title: "On-Page & Tech Fixes", detail: "Optimize pages, speed, and indexing for search engines." },
      { step: "04", title: "Authority & Reporting", detail: "Build quality links and track monthly ROI growth." },
    ],
  },
  {
    slug: "web-development",
    title: "Web Design & Development",
    shortTitle: "Web Developer",
    tagline: "Fast, responsive, conversion-engineered websites tailored to your brand.",
    description:
      "We build modern, mobile-first websites and web applications using cutting-edge technologies that load fast, look premium, and convert visitors into paying customers.",
    icon: "Globe",
    highlights: [
      "Custom UI/UX Design & Responsive Layouts",
      "Next.js, React, WordPress & E-Commerce Builds",
      "SEO-Ready Structure & Lightning-Fast Speed",
      "Ongoing Maintenance & Security Support",
    ],
    deliverables: [
      {
        title: "Custom Business Websites",
        detail: "Tailored corporate and agency sites built to showcase your brand authority.",
      },
      {
        title: "High-Converting Landing Pages",
        detail: "Focused campaign pages designed specifically to capture leads and boost ROAS.",
      },
      {
        title: "CMS & Speed Optimization",
        detail: "Easy content management paired with 90+ Core Web Vitals performance.",
      },
    ],
    process: [
      { step: "01", title: "Wireframing & UX", detail: "Map user journeys and page structures for clarity." },
      { step: "02", title: "Visual Design", detail: "Craft a clean, branded interface aligned with your identity." },
      { step: "03", title: "Development", detail: "Write clean, responsive, SEO-friendly production code." },
      { step: "04", title: "QA & Launch", detail: "Cross-device testing, speed checks, and seamless deployment." },
    ],
  },
  {
    slug: "video-editing",
    title: "Video Editing & Production",
    shortTitle: "Video Editor",
    tagline: "Scroll-stopping reels, ad creatives, and brand videos that capture attention.",
    description:
      "From viral Instagram Reels and YouTube Shorts to polished corporate explainers and performance ad videos, our video editors craft high-retention visual stories.",
    icon: "Video",
    highlights: [
      "Instagram Reels, YouTube Shorts & Promo Ads",
      "Motion Graphics, Captions & Color Grading",
      "Hook-Driven Pacing for Maximum Retention",
      "Fast Turnaround for Weekly Content Calendars",
    ],
    deliverables: [
      {
        title: "Short-Form Social Reels",
        detail: "Dynamic cuts, trending audio sync, and kinetic typography built for reach.",
      },
      {
        title: "Performance Ad Creatives",
        detail: "Conversion-focused video ads engineered for Meta, YouTube, and Google Ads.",
      },
      {
        title: "Corporate & YouTube Edits",
        detail: "Clean long-form storytelling with professional sound design and graphics.",
      },
    ],
    process: [
      { step: "01", title: "Script & Hook Planning", detail: "Structure the first 3 seconds to stop the scroll." },
      { step: "02", title: "Assembly & Pacing", detail: "Tight edits that keep viewers watching to the CTA." },
      { step: "03", title: "Motion & Sound", detail: "Add branded titles, transitions, color grading, and SFX." },
      { step: "04", title: "Delivery", detail: "Export in crisp formats ready for every platform." },
    ],
  },
  {
    slug: "content-writing",
    title: "Content Writing & Marketing",
    shortTitle: "Content Writing",
    tagline: "Compelling, SEO-optimized copy that builds authority and drives action.",
    description:
      "Great content powers search rankings and earns customer trust. Our writers craft blogs, website copy, ad scripts, and social captions tailored to your brand voice.",
    icon: "FileText",
    highlights: [
      "SEO-Optimized Blog Posts & Long-Form Guides",
      "Persuasive Website & Landing Page Copy",
      "Social Media Captions & Ad Scripts",
      "100% Original, Research-Backed Writing",
    ],
    deliverables: [
      {
        title: "Website & Sales Copy",
        detail: "Clear, persuasive messaging that communicates your value proposition instantly.",
      },
      {
        title: "SEO Blog & Article Engine",
        detail: "Consistent keyword-targeted articles that attract organic traffic month after month.",
      },
      {
        title: "Brand & Social Storytelling",
        detail: "Engaging carousels, captions, email newsletters, and campaign scripts.",
      },
    ],
    process: [
      { step: "01", title: "Brand Voice Alignment", detail: "Define tone, audience pain points, and messaging pillars." },
      { step: "02", title: "Topic & Keyword Research", detail: "Plan high-impact topics your buyers actively search." },
      { step: "03", title: "Writing & Editing", detail: "Draft, fact-check, and optimize for readability and SEO." },
      { step: "04", title: "Publish & Measure", detail: "Track engagement, rankings, and lead conversions." },
    ],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing (SMM)",
    shortTitle: "Social Media",
    tagline: "Build a loyal community and turn social channels into a growth engine.",
    description:
      "We manage your end-to-end social presence across Instagram, Facebook, LinkedIn, and YouTube — combining creative design, consistent calendars, and paid amplification.",
    icon: "Share2",
    highlights: [
      "Monthly Content Calendars & Grid Planning",
      "Creative Graphics, Carousels & Reel Strategy",
      "Community Management & Audience Growth",
      "Monthly Analytics & Engagement Insights",
    ],
    deliverables: [
      {
        title: "Full Account Management",
        detail: "Consistent posting, hashtag research, and profile optimization.",
      },
      {
        title: "Creative Campaign Design",
        detail: "On-brand visuals and seasonal campaigns that stand out in busy feeds.",
      },
      {
        title: "Paid Social Growth",
        detail: "Targeted follower and lead campaigns on Meta and LinkedIn.",
      },
    ],
    process: [
      { step: "01", title: "Profile Audit", detail: "Refine bios, highlights, and visual consistency." },
      { step: "02", title: "Content Strategy", detail: "Build a monthly calendar mixing education, proof, and offers." },
      { step: "03", title: "Production & Posting", detail: "Design, schedule, and actively engage with followers." },
      { step: "04", title: "Optimize & Scale", detail: "Double down on top-performing formats every month." },
    ],
  },
  {
    slug: "ppc-management",
    title: "PPC & Performance Advertising",
    shortTitle: "PPC Management",
    tagline: "High-ROI Google Ads, Facebook Ads, and Instagram Ads built for real leads.",
    description:
      "Stop wasting ad spend on unverified clicks. We structure, launch, and optimize precision-targeted paid campaigns focused on lowering cost per lead and scaling profitable sales.",
    icon: "TrendingUp",
    highlights: [
      "Google Search, Display & YouTube Campaigns",
      "Meta (Facebook & Instagram) Lead Generation",
      "Conversion Tracking & Pixel Setup",
      "Continuous A/B Testing & Bid Optimization",
    ],
    deliverables: [
      {
        title: "Campaign Architecture",
        detail: "Tightly themed ad groups, negative keyword lists, and audience segmentation.",
      },
      {
        title: "Ad Copy & Creative Testing",
        detail: "Multiple angles tested continuously to maximize click-through and conversion rates.",
      },
      {
        title: "Live ROI Reporting",
        detail: "Clear visibility into spend, leads, cost per acquisition, and ROAS.",
      },
    ],
    process: [
      { step: "01", title: "Funnel & Tracking Setup", detail: "Configure GA4, pixels, and call/form conversion events." },
      { step: "02", title: "Campaign Launch", detail: "Deploy targeted search and social ad sets." },
      { step: "03", title: "Daily Optimization", detail: "Prune wasted spend and refine winning bids." },
      { step: "04", title: "Scale Winners", detail: "Expand budgets on the highest-converting audiences." },
    ],
  },
  {
    slug: "brand-development",
    title: "Brand Development & ORM",
    shortTitle: "Brand Development",
    tagline: "Shape a memorable brand identity and protect your online reputation.",
    description:
      "From brand positioning and visual identity systems to online reputation management, we help businesses look authoritative, consistent, and trustworthy everywhere customers search.",
    icon: "ShieldCheck",
    highlights: [
      "Brand Positioning & Visual Identity Systems",
      "Online Reputation & Review Management",
      "Consistent Brand Guidelines Across Channels",
      "Trust-Building PR & Social Proof Strategy",
    ],
    deliverables: [
      {
        title: "Identity & Brand Kit",
        detail: "Typography, color palettes, messaging frameworks, and visual templates.",
      },
      {
        title: "Reputation Monitoring",
        detail: "Proactive review generation and brand sentiment protection across Google and social.",
      },
      {
        title: "Authority Positioning",
        detail: "Thought-leadership assets that differentiate you from local competitors.",
      },
    ],
    process: [
      { step: "01", title: "Brand Discovery", detail: "Clarify your mission, audience, and competitive edge." },
      { step: "02", title: "Identity Design", detail: "Create cohesive visual and verbal brand assets." },
      { step: "03", title: "Reputation Rollout", detail: "Align listings, reviews, and social profiles." },
      { step: "04", title: "Ongoing Stewardship", detail: "Monitor sentiment and reinforce brand trust." },
    ],
  },
  {
    slug: "app-development",
    title: "Mobile App Development",
    shortTitle: "App Development",
    tagline: "Intuitive iOS and Android apps engineered for speed and user retention.",
    description:
      "We design and build cross-platform and native mobile applications that bring your services directly to your customers' pockets with smooth UX and reliable backend architecture.",
    icon: "Smartphone",
    highlights: [
      "Cross-Platform iOS & Android Development",
      "Clean, Intuitive Mobile UI/UX Design",
      "API Integrations & Secure Cloud Backends",
      "App Store & Play Store Launch Support",
    ],
    deliverables: [
      {
        title: "Interactive Prototypes",
        detail: "Clickable mobile flows validated before engineering begins.",
      },
      {
        title: "Production Mobile Apps",
        detail: "Smooth, responsive apps built for performance and scale.",
      },
      {
        title: "Post-Launch Support",
        detail: "Analytics integration, updates, and feature iterations.",
      },
    ],
    process: [
      { step: "01", title: "Product Scoping", detail: "Define core features, user roles, and technical stack." },
      { step: "02", title: "UI/UX Prototyping", detail: "Design every screen for thumb-friendly usability." },
      { step: "03", title: "Engineering & QA", detail: "Build, integrate APIs, and test across devices." },
      { step: "04", title: "Store Release", detail: "Publish smoothly to Apple App Store and Google Play." },
    ],
  },
  {
    slug: "ecommerce",
    title: "E-Commerce Solutions",
    shortTitle: "E-Commerce",
    tagline: "Launch and scale high-converting online stores that sell 24/7.",
    description:
      "Whether you are launching your first D2C store or scaling an established catalog, we deliver end-to-end e-commerce development, checkout optimization, and marketplace growth.",
    icon: "ShoppingBag",
    highlights: [
      "Shopify, WooCommerce & Custom Storefronts",
      "High-Converting Product Pages & Checkout",
      "Payment Gateway & Shipping Integrations",
      "E-Commerce SEO & Performance Ad Scaling",
    ],
    deliverables: [
      {
        title: "Storefront Design & Setup",
        detail: "Mobile-first shopping experiences engineered to reduce cart abandonment.",
      },
      {
        title: "Catalog & Payment Ops",
        detail: "Seamless UPI, card payments, inventory sync, and automated order emails.",
      },
      {
        title: "Conversion Rate Growth",
        detail: "Upsells, retargeting funnels, and analytics to grow average order value.",
      },
    ],
    process: [
      { step: "01", title: "Store Architecture", detail: "Plan categories, filters, and checkout flows." },
      { step: "02", title: "Build & Integrate", detail: "Connect payments, shipping, and tracking pixels." },
      { step: "03", title: "Launch Campaigns", detail: "Drive qualified shoppers via SEO and Shopping Ads." },
      { step: "04", title: "Scale AOV & LTV", detail: "Optimize retention with email and retargeting." },
    ],
  },
];

export const heroContent = {
  badge: "Digital Marketing Services in Jaipur",
  headline: "Take The Fast Lane To 1st Page Result",
  subheadline:
    "We Know You Rarely Visit Google's Second Page. So Why Let Your Customers Find Your Business There?",
  primaryCta: "Our Google Profile",
  secondaryCta: "Explore Our Services",
};

export const aboutContent = {
  eyebrow: "About Rising India",
  title: "Take Your Business to New Heights with Rising India's Digital Marketing Services in Jaipur",
  description:
    "Looking to grow your business online? Rising India is here to help you reach more customers and get better results. We are a trusted digital marketing company in Jaipur, helping local businesses build a strong online presence. Our digital marketing services include SEO, Google Ads, social media marketing, website development, and lead generation. Whether you run a small business or a growing company, we create the right marketing plan to help your business get noticed, attract more customers, and grow online. With Rising India, take your business to the next level!",
  stats: [
    { value: "250+", label: "Successfully Developed Projects" },
    { value: "125+", label: "Unique Ideas Submitted" },
    { value: "150+", label: "Satisfied Customers" },
  ],
};

export const aboutPageContent = {
  eyebrow: "About Us",
  headline: "Rising India — A Leading Digital Marketing Agency",
  intro:
    "We're not your average digital marketing agency — we're driven by strong values and a mission to uplift our clients.",
  paragraphs: [
    "Our commitment? To provide you with a complete 360° digital marketing solution. It all starts with a careful evaluation of your project, followed by crafting a strategy tailored just for you. We firmly believe that every project and partnership is unique, deserving a strategy that's as special as you are.",
    "Our dedicated and experienced team covers everything from web development to online marketing, sales optimization to search engine optimization, and creative video production. With a blend of innovation and measurable execution in every project, we're here to not only meet but exceed all your objectives.",
    "Whether it's boosting brand awareness, increasing sales, generating qualified leads, or driving conversions — consider it done. We're not just about delivering results; we're here to bring you new customers and a transparent partnership you can always count on.",
  ],
  allyTitle: "Rising India | Your Trusted Digital Marketing Ally",
  allyTags: [
    "Web Design & Development",
    "Search Engine Optimization (SEO)",
    "SMO (Social Media Optimization)",
    "PPC (Pay Per Click)",
    "Content Writing & Marketing",
    "Video Editing & Production",
    "Brand Development",
  ],
  mission: {
    title: "Our Mission",
    body: "At Rising India, our mission is simple and clear: we deliver innovative digital marketing solutions that help your business grow and achieve lasting success. Our strategies help you reach your ideal audience, build long-term trust, and generate real, measurable ROI.",
  },
  vision: {
    title: "Our Vision",
    body: "We strive to empower every business — from startups to established enterprises — to leverage digital marketing, stay ahead of emerging trends, and lead their market. By pairing cutting-edge technology with creative storytelling, we transform digital presences into standout success stories.",
  },
  cta: {
    eyebrow: "Ready to transform your digital presence?",
    title: "Let's create something remarkable.",
    subtitle:
      "Have a business idea or looking to grow your brand? Let's discuss how Rising India can help you move forward.",
  },
};

export const servicesContent = {
  eyebrow: "What We Do",
  title: "Welcome to Our 360° Digital Marketing Services",
  subtitle:
    "Our 360° digital marketing services serve as a catalyst for growth and innovation. Combining deep market insight with modern digital trends, we deliver specialized solutions across SEO, social media, content, video, and web development.",
  items: detailedServices.slice(0, 6).map((s) => ({
    id: s.slug,
    slug: s.slug,
    title: s.title,
    description: s.description,
    icon: s.icon,
  })),
};

export const missionContent = {
  missionTitle: "Our Mission",
  missionBody:
    "We provide top-notch digital marketing that turns ambition into measurable success. We take pride in crafting unmatched digital strategies that act as catalysts for growth — from agile startups to well-established enterprises, we customize every campaign to your exact goals.",
  courseTitle: "Digital Marketing Course",
  courseBody:
    "A hands-on program that teaches you how to advertise and grow brands online, covering practical strategies, tools, and platforms including Social Media, SEO, Email Marketing, and Data Analytics.",
  ctaTitle: "Wanna Work With Us?",
  ctaBody:
    "Whether you have inquiries, want to collaborate, or simply have questions, our dedicated team at Rising India is here to assist you. Reach out via social media or drop us an email — we look forward to connecting with you.",
};

export const reviewsContent = {
  rating: "4.9",
  totalReviews: "269",
  items: [
    {
      name: "Khushpreet Tiwana",
      role: "Business Owner",
      text: "Rising India is the best SEO and website company we have worked with. Their attention to detail, keyword expertise, and personalized strategies have given my business a real competitive edge.",
    },
    {
      name: "Ghanshyam Suthar",
      role: "Founder",
      text: "Fantastic experience working with Rising India! From SEO to SMO, their team excels in every area and keeps us updated with transparent reporting.",
    },
    {
      name: "Maryam Shahryar",
      role: "Brand Manager",
      text: "The team at Rising India truly understands how to build a brand online. Their SEO services helped us rank on the first page, and their social media strategies boosted our presence.",
    },
    {
      name: "Sandeep Dubey",
      role: "Entrepreneur",
      text: "Top-notch digital marketing agency. We saw a clear jump in qualified leads within the first couple of months and are truly satisfied with the ROI.",
    },
    {
      name: "Ajeet Nirvan",
      role: "Marketing Lead",
      text: "Insightful and practical digital marketing sessions paired with a super responsive execution team. Highly recommended for anyone looking to scale.",
    },
    {
      name: "Harshal Kirodiwal",
      role: "Course Alumni",
      text: "Best digital marketing institute and agency team. Real-world projects, clear mentorship, and up-to-date growth frameworks.",
    },
  ],
};

export const clientsList = [
  "Apex Ventures",
  "NovaTech Solutions",
  "Verve Lifestyle",
  "KisanFresh",
  "UrbanNest Realty",
  "SparkEdu Hub",
];

export const expertsList = [
  {
    name: "SEO & Growth Strategists",
    role: "Organic Search & Local SEO",
    description: "Data-backed keyword architecture, technical audits, and sustainable ranking growth.",
  },
  {
    name: "Performance Ad Specialists",
    role: "Google & Meta Ads",
    description: "Precision-targeted funnels and conversion tracking built to lower cost per acquisition.",
  },
  {
    name: "Creative & Web Engineers",
    role: "UI/UX, Video & Dev",
    description: "High-converting websites, scroll-stopping reels, and brand visuals that stand out.",
  },
];

export const faqItems = [
  {
    question: "What Are Digital Marketing Services and How Can They Help My Business?",
    answer:
      "Digital marketing services help your business reach more people through Google, social media, websites, and online ads. They make it easier for customers to find your products or services online. At Rising India, we help businesses in Jaipur improve their Google rankings, get more website visitors, receive customer enquiries, and grow their business with the right digital marketing plan.",
  },
  {
    question: "Which Digital Marketing Services Are Best for Small Businesses?",
    answer:
      "The best digital marketing services for small businesses depend on their goals and budget. SEO, Local SEO, Google Business Profile optimization, social media marketing, and Google Ads are some useful options. These services can help local shops, startups, restaurants, clinics, and other businesses reach more customers. At Rising India, we help you choose the right services based on your business needs.",
  },
  {
    question: "How Can I Choose the Best Digital Marketing Agency in Jaipur?",
    answer:
      "Before choosing a digital marketing agency in Jaipur, check its services, past work, customer reviews, and experience. A good agency should understand your business, explain its work clearly, and share regular updates about your campaign. Also, check whether it offers the services you need, such as SEO, Google Ads, social media marketing, and website development. Choose a team that focuses on your business goals rather than making big promises.",
  },
  {
    question: "What Is Included in 360° Digital Marketing Services?",
    answer:
      "360° digital marketing services cover different online marketing needs under one roof. These services can include SEO, local SEO, social media marketing, Google Ads, Facebook Ads, content writing, website development, and lead generation. At Rising India, we help businesses in Jaipur manage their online marketing in one place, so they can reach more people, get more enquiries, and build a strong online presence.",
  },
  {
    question: "How Long Does It Take to Rank a Website on Google's First Page?",
    answer:
      "The time needed to rank a website on Google's first page depends on your keywords, website condition, competition, and SEO work. In many cases, SEO takes around 3 to 6 months to show early improvements, while competitive keywords may take longer. At Rising India, we focus on website improvements, useful content, keyword research, and link building to help your website improve its Google rankings over time. No agency can promise a fixed ranking or timeline.",
  },
  {
    question: "Why Is My Website Not Showing on Google's First Page?",
    answer:
      "There can be several reasons why your website is not showing on Google's first page. Your website may have poor SEO, slow loading speed, weak content, technical issues, or strong competition. Sometimes, Google may not have properly indexed your pages. Our SEO team can check your website, find the problems, and suggest the right changes to help improve its search rankings.",
  },
  {
    question: "How Can I Get My Business on Google Maps?",
    answer:
      "To show your business on Google Maps, you need to create and verify your Google Business Profile. Add the correct business name, address, phone number, working hours, services, and photos. You should also keep your profile updated and ask real customers for honest reviews. Rising India helps businesses with Google Business Profile setup and local SEO to improve their chances of appearing in relevant local searches.",
  },
  {
    question: "How Can Local SEO Help My Business Get More Customers?",
    answer:
      "Local SEO helps your business appear when people nearby search for products or services on Google. For example, if someone searches for a restaurant, doctor, or digital marketing agency in Jaipur, local SEO can help your business become more visible in relevant searches. It includes Google Business Profile optimization, local keywords, customer reviews, and website improvements. This can help you get more calls, visits, and enquiries from nearby customers.",
  },
  {
    question: "What Is the Difference Between Google Ads and Facebook Ads?",
    answer:
      "Google Ads show your business to people who are searching for products or services on Google. Facebook Ads help you reach people based on their interests, location, age, and other details on Facebook and Instagram. Google Ads can help you reach people who are already looking for your services, while Facebook Ads can help you introduce your business to new customers. The right choice depends on your business, target audience, and budget.",
  },
  {
    question: "How Can I Choose the Best SEO Services in Jaipur?",
    answer:
      "When choosing SEO services in Jaipur, look for a team that offers keyword research, website SEO, technical SEO, local SEO, content improvement, and link building. Ask how they plan to improve your website rankings and whether they provide regular progress reports. Avoid agencies that promise instant results or guaranteed first-page rankings. At Rising India, we focus on practical SEO work that helps your website reach the right audience and bring more business enquiries.",
  },
];