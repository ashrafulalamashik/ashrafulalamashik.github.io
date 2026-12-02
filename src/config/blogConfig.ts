import type { BlogPost } from '../types/blog';

export const blogConfig: BlogPost[] = [
  {
    id: "post-004",
    slug: "technical-seo-and-cwv-playbook-for-react-spas",
    title: "Technical SEO & Core Web Vitals Playbook for React SPAs on GitHub Pages",
    excerpt: "How we solved the empty HTML shell problem, eliminated 404 sitemap errors, and achieved 99/100 technical health scores for React portfolios and SaaS apps.",
    content: `## Why React SPAs Struggle on GitHub Pages

Single-Page Applications (SPAs) hosted on static CDNs often suffer from two silent SEO killers:

1. **The Empty HTML Shell**: Crawlers initially see \`<div id="root"></div>\` with 0 indexable words and no \`<h1>\` heading.
2. **Client-Side 404s**: Navigating directly to \`/projects\` or \`/case-study/future-shop\` returns HTTP 404 unless static route shells exist.

### What Actually Fixes It

- **Pre-Rendered Semantic Fallback Shell**: Embedding clean semantic HTML inside \`#root\` gives Googlebot 1,000+ meaningful words and an explicit \`<h1>\` on the very first pass, before React seamlessly hydrates.
- **200 OK Route Directories + \`404.html\`**: Generating lightweight static \`index.html\` entry points for every route guarantees clean \`sitemap.xml\` crawling with zero 404 rejections.
- **Linked Schema.org \`@graph\`**: Connecting \`Person\`, \`ProfessionalService\`, and \`WebSite\` entities with verified Knowledge Graph IDs dramatically improves Answer Engine Optimization (AEO).
`,
    date: "2026-11-26",
    lang: "en",
    tags: ["Technical SEO", "React", "Core Web Vitals", "GitHub Pages"],
    featured: true,
    published: true,
  },
  {
    id: "post-003",
    slug: "bengali-ai-voice-agents-with-vapi-groq-n8n",
    title: "Building Zero-Operator Bengali AI Voice Agents with VAPI.ai, Groq & n8n",
    excerpt: "Lessons from deploying an automated conversational voice booking pipeline for clinics using low-latency LLMs and webhook orchestration.",
    content: `## Bridging Voice AI for Local Healthcare

Hospital front desks in Bangladesh handle hundreds of repetitive appointment calls daily. By pairing **VAPI.ai** telephony streams with **Groq** inference and **n8n** workflow orchestration, we built a Bengali-speaking voice agent capable of booking patient slots with zero human operators.

### Key Architecture Decisions

- **Low-Latency Turn Detection**: Tuned silence thresholds and concise Bengali system prompts to keep conversational turn latency natural.
- **Webhook Slot Validation**: Connected VAPI function calls directly to n8n workflows that validate doctor availability and prevent double bookings in real time.
- **Graceful Fallback Routing**: Any ambiguous medical emergency automatically transfers to an on-duty coordinator.
`,
    date: "2026-10-14",
    lang: "en",
    tags: ["AI Voice Agents", "VAPI.ai", "n8n", "Bengali NLP"],
    featured: true,
    published: true,
  },
  {
    id: "post-002",
    slug: "zero-trust-ecommerce-architecture-laravel-nextjs",
    title: "Architecting Zero-Trust Multi-Vendor E-Commerce with Laravel 12 & Next.js 16",
    excerpt: "Hardening checkout webhooks, preventing OTP brute-force drain with Redis lockouts, and stopping flash-sale race conditions using pessimistic DB locking.",
    content: `## Security-First Lessons from Future Shop

Building a multi-vendor marketplace for real regional commerce means defending against every classic exploit vector from day one.

### 3 Non-Negotiable Safeguards

1. **Redis-Backed OTP Rate Limiting**: After 5 failed phone verification attempts, the IP and phone number trigger a 60-minute Redis lockout to stop SMS gateway abuse.
2. **Pessimistic Stock Locking**: Wrapping checkout inventory decrements in database transactions with \`lockForUpdate()\` guarantees zero overselling under concurrent load.
3. **Tamper-Proof Webhooks**: Always verify SHA-256 HMAC signatures and re-check exact server-side totals and currency before marking any order as paid.
`,
    date: "2026-08-18",
    lang: "en",
    tags: ["Laravel 12", "Next.js 16", "DevSecOps", "E-Commerce"],
    featured: true,
    published: true,
  },
  {
    id: "post-001",
    slug: "welcome-to-my-blog",
    title: "Welcome to My Blog",
    excerpt: "Starting a space to share what I learn in Full-Stack development, SEO, and digital operations.",
    content: `## Hello World!\n\nThis is my first blog post. I will be sharing insights about:\n\n- Full-Stack web development with **Laravel** and **Next.js**\n- Technical SEO strategies that actually work\n- Automation workflows with n8n\n- My project case studies and lessons learned\n\nStay tuned for more content!\n`,
    date: "2025-06-22",
    lang: "en",
    tags: ["General", "Introduction"],
    featured: false,
    published: true,
  },
];
