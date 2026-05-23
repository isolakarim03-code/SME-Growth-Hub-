import { FAQItem, Testimonial, BonusItem, PainPoint, DayStep } from './types';

export const FAQS: FAQItem[] = [
  {
    question: "Why is the upfront payment only ₦10,000?",
    answer: "We know SMEs are tired of getting burned by unreliable freelancers who take massive deposits and disappear. By charging only ₦10,000 commitment fee, we carry 90% of the risk. You only pay the balance of ₦40,000 when you see, test, and approve your live website."
  },
  {
    question: "What happens if you fail to deliver within 5 days?",
    answer: "Our 5-Day Delivery Guarantee is absolute. If we fail to send you the staging link of your 3-5 page web presence within 5 key business days of getting your content, we will instantly refund your ₦10,000 upfront payment AND build the entire website for you completely FREE of charge."
  },
  {
    question: "What is a .com.ng domain, and can I use my own instead?",
    answer: "A `.com.ng` is the official certified Nigerian commercial domain extension, which is exceptional for local Google SEO authority. If you already have a custom `.com` or `.net`, we can connect it to our high-speed server free of charge."
  },
  {
    question: "What are the renewal fees after the first year?",
    answer: "Transparency is our foundation. Standard hosting, security renewals, and `.com.ng` domain registration totals only ₦25,000 per year starting from Year 2. No hidden fees, no sudden price spikes."
  },
  {
    question: "Do I have to write the website copy myself?",
    answer: "No! Part of our SME Visibility Package includes AI-optimized sales copy generation. We will schedule a short 15-minute onboarding text or call to extract your core benefits, and our team handles the heavy lifting."
  },
  {
    question: "Are there any hidden charges?",
    answer: "Absolutely none. The ₦10,000 upfront + ₦40,000 upon completion covers the full package: custom layout design, free host, domain registration, SSL setup, and Google Business setup."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Chidi Egwu",
    role: "Founder",
    company: "SwiftCourier Express Logistics",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    content: "I quoted other agencies ₦350,000 and 5 weeks timeline. SME Growth Hub had our parcel booking website live in 4 days. We got 12 new corporate client bookings within the first week of going live on search!",
    rating: 5,
    tags: ["Logistics", "Lagos"],
    metrics: "+320% Search Visibility"
  },
  {
    name: "Adesola Adeniran",
    role: "Creative Director",
    company: "Sola Styles & Couture",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    content: "Our boutique didn't have any online presence other than Instagram which was saturated. Having an elegant website linked directly on our bio made customers trust us instantly. Best ₦10,000 commitment I ever made.",
    rating: 5,
    tags: ["Fashion Retail", "Abuja"],
    metrics: "+180% Trust Authority"
  },
  {
    name: "Dr. Faruk Bello",
    role: "Lead Administrator",
    company: "Apex Dental Services",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    content: "The Google profile optimization was the key feature for us. Local patients looking for dental services in our estate now find us in the Google Maps top suggestions. Patient bookings increased immediately.",
    rating: 5,
    tags: ["Healthcare", "Port Harcourt"],
    metrics: "+45 Appointment Signups"
  }
];

export const BONUSES: BonusItem[] = [
  {
    title: "Instant SSL Shield Security",
    value: "₦15,000",
    description: "Get the prestigious lock icon and HTTPS security to prevent dangerous site warnings, build user confidence, and encrypt customer forms.",
    icon: "Lock"
  },
  {
    title: "Ultra-Responsive Mobile Layout",
    value: "₦25,000",
    description: "Your platform automatically morphs and matches mobile screens, tablets, and desktops. Zero zoom-in delays, blazing speed.",
    icon: "Smartphone"
  },
  {
    title: "Local Search SEO Optimisation",
    value: "₦35,000",
    description: "We optimize title tags, compress high-res assets, and write schema markup so search crawlers rank you ahead of slow legacy rivals.",
    icon: "Search"
  },
  {
    title: "Verified Google Business Setup",
    value: "₦20,000",
    description: "We orchestrate, index, and list your business directly on Google Maps with custom keywords to trigger high-volume local discoverability.",
    icon: "MapPin"
  }
];

export const PAIN_POINTS: PainPoint[] = [
  {
    problem: "Zero Visibility & Loss To Rivals",
    consequence: "When target prospects search for your service on Google/Maps and find your rivals instead, you're literally funding their business growth with your target market.",
    solution: "A modern, authoritative 3-5 page web presence makes you the first choice. You show up as the active authority ready to do business."
  },
  {
    problem: "Outrageous Costs & False Promises",
    consequence: "Agencies demand ₦300k to ₦500k upfront with no delivery guarantees, taking 60+ days to deliver slow, buggy templates that don't capture leads.",
    solution: "SME Growth Hub delivers a bespoke, responsive system in 5 business days with ₦10,000 commitment risk. If we're late, you pay absolutely ₦0."
  },
  {
    problem: "Confusing Tech & Admin Stress",
    consequence: "Dealing with cPanel, configuring secure MX records, buying hosting plans, and fixing broken links can take days of stressful trial and error.",
    solution: "We handle 100% of the architecture. We configure hosting, link the domain, set up secure emails, and deploy your site, leaving you to focus on sales."
  }
];

export const STEPS: DayStep[] = [
  {
    day: 1,
    title: "15-Min Onboarding & Content Kick-Off",
    description: "Quickly fill our simplified questionnaire or consult with our lead manager on your design goals, colors, and industry targets.",
    deliverable: "Onboarding Blueprint Completed"
  },
  {
    day: 2,
    title: "AI-Powered Copywriting & Wireframe Draft",
    description: "Our marketing systems write compelling, benefit-focused sales copy tailored directly to trigger the desires of your local customers.",
    deliverable: "Sitemap & Layout Blueprint Signed"
  },
  {
    day: 3,
    title: "Bespoke Modern Coding & Hosting Link",
    description: "We deploy code on our high-speed, secure cloud hosting clusters. Responsive frameworks render your pages instantly with zero layout shifts.",
    deliverable: "Pre-live Staging Link Active"
  },
  {
    day: 4,
    title: "SEO Auditing & Google Business Map Listing",
    description: "Our SEO engineers inject structured JSON schema, secure your custom domain, set up your standard business registry on Google, and deploy SSL certificates.",
    deliverable: "Indexed Search Status Verified"
  },
  {
    day: 5,
    title: "Staging Handover & Growth Handshake",
    description: "You preview the final stunning workspace, test mobile forms, and check all custom pages. When you are 100% happy, you pay the balance and go live!",
    deliverable: "Live Launch & High-Converting Domain Active!"
  }
];
