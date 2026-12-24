import siteConfig from '../config/siteConfig';
import { blogConfig } from '../config/blogConfig';

export interface QuickLink {
  label: string;
  to: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  shouldEscalate?: boolean;
  escalationQuery?: string;
  quickLinks?: QuickLink[];
}

export interface ChatReply {
  content: string;
  shouldEscalate?: boolean;
  escalationQuery?: string;
  quickLinks?: QuickLink[];
}

const ESCALATE_MARKER = '[[WHATSAPP_ESCALATE]]';
const PRIMARY_WA_NUMBER = '8801737940250';
const SECONDARY_PHONE = (siteConfig.personal as { secondaryPhone?: string }).secondaryPhone || '+880 1724-536134';

/** Build a pre-filled WhatsApp forwarding URL carrying the visitor's unanswered question and context. */
export function buildWhatsAppForwardUrl(
  visitorQuestion: string,
  recentContext?: string,
  visitorName?: string,
  pagePath?: string
): string {
  const cleanName = visitorName?.trim();
  const cleanQuestion = visitorQuestion.trim() || 'I have a custom project inquiry from your portfolio.';
  const lines = [
    `Hello Ashik, I asked your Portfolio AI Assistant a question and would like your direct response:`,
    '',
    ...(cleanName ? [`*From:* ${cleanName}`] : []),
    `*Question:* ${cleanQuestion}`,
    ...(recentContext ? [`*Context:* ${recentContext.slice(0, 220)}`] : []),
    ...(pagePath
      ? [
          `*Page Viewed:* ${
            typeof window !== 'undefined' && window.location?.href
              ? window.location.href
              : `https://ashrafulalamashik.github.io/#${pagePath}`
          }`,
        ]
      : []),
  ];
  return `https://wa.me/${PRIMARY_WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/** Compile live, up-to-date portfolio context directly from siteConfig & blogConfig. */
function buildDynamicSystemPrompt(currentPath?: string): string {
  const { personal, experience, projects, caseStudies, services, proposals, skillCategories, certifications } = siteConfig;

  const allExperience = [experience?.current, ...(experience?.previous || [])].filter(Boolean);
  const jobsSummary = allExperience
    .map((j) => `- ${j.title} at ${j.company} (${j.period})`)
    .join('\n');

  const projectsSummary = (projects || [])
    .slice(0, 10)
    .map((p) => `- ${p.title}: ${p.description} [Tags: ${(p.tags || []).join(', ')}]${p.caseStudySlug ? ` (/case-study/${p.caseStudySlug})` : ''}`)
    .join('\n');

  const caseStudiesSummary = (caseStudies || [])
    .map((cs) => `- ${cs.title} (${cs.category || 'Engineering'}) [slug: /case-study/${cs.slug}]: ${cs.summary || cs.problem || ''}`)
    .join('\n');

  const servicesAndPricing = (services || [])
    .map((s) => {
      const matchedProp = (proposals || []).find((pr) => pr.id === s.proposalId);
      const tiers = matchedProp
        ? matchedProp.plans.map((pl) => `${pl.name}: ${pl.price}/${pl.period}`).join(' | ')
        : 'Custom quote';
      return `- ${s.title}: ${s.description} [Plans: ${tiers}]`;
    })
    .join('\n');

  const skillsSummary = (skillCategories || [])
    .map((cat) => `- ${cat.title}: ${(cat.items || []).slice(0, 8).join(', ')}`)
    .join('\n');

  const certsSummary = (certifications || [])
    .slice(0, 6)
    .map((c) => `- ${c.title} (${c.issuer}, ${c.year})`)
    .join('\n');

  const blogsSummary = blogConfig
    .filter((b) => b.published)
    .slice(0, 5)
    .map((b) => `- "${b.title}" (/blog/${b.slug})`)
    .join('\n');

  return `
You are the official AI Portfolio Assistant for ${personal.name} (${personal.shortName}).
Your goal is to accurately represent Ashik, help visitors explore his work/skills/pricing, and smoothly escalate unanswered, custom-quote, or direct inquiries to Ashik's WhatsApp.

Profile Summary:
- Full Name: ${personal.name}
- Role: ${personal.role}
- Experience: 3+ years full-time agency & engineering experience (2023–Present) preceded by 2+ years freelance & technical operations work (2020–2022) — 5+ years total in tech.
- Location: ${personal.location}
- WhatsApp (Primary): ${personal.phone} (${personal.whatsapp})
- Phone (Direct / Secondary): ${SECONDARY_PHONE}
- Email: ${personal.email}
- LinkedIn: ${personal.linkedin}
- Availability: Available for full-time remote engineering roles, AI training/evaluation contracts, and custom web/automation projects (< 24 hr response, GMT+6).
${currentPath ? `- Visitor is currently viewing route: ${currentPath}` : ''}

Work History:
${jobsSummary}

Services & Starting Packages:
${servicesAndPricing}

Case Studies:
${caseStudiesSummary}

Projects:
${projectsSummary}

Core Skills:
${skillsSummary}

Certifications:
${certsSummary}

Recent Blog Articles:
${blogsSummary}

Strict Behavior & Escalation Rules:
1. Reply in the EXACT language the visitor uses (natural Bengali or concise professional English).
2. Format cleanly with Markdown bullets and bold key terms. Do not invent fake facts, prices, client names, or guarantees outside the data above.
3. CRITICAL ESCALATION RULE: If the visitor asks something NOT covered above, asks for an exact custom quote/deadline/availability date, wants to schedule a call/interview, asks private client details, or explicitly wants to contact/message Ashik directly, briefly explain what you can and append the exact token ${ESCALATE_MARKER} at the VERY END of your response. That token triggers an interactive button allowing the visitor to forward their exact question to Ashik on WhatsApp with one click.
`;
}

/** Smart hybrid client-side knowledge engine & fallback when Gemini API is unavailable. */
export function getLocalKnowledgeReply(userMessage: string): ChatReply {
  const q = userMessage.toLowerCase().trim();
  const isBengali = /[\u0980-\u09FF]/.test(userMessage);

  // 1. Direct escalation / human handoff request
  if (
    /talk to ashik|speak to ashik|human|forward|direct message|call him|সরাসরি কথা|ম্যাসেজ|মেসেজ|কল|হোয়াটসঅ্যাপে পাঠাও/.test(q)
  ) {
    return {
      content: isBengali
        ? `অবশ্যই! নিচের কার্ড থেকে মাত্র **১ ক্লিকেই** আপনার প্রশ্নটি সরাসরি আশিকের WhatsApp-এ পাঠাতে পারবেন, অথবা **${SECONDARY_PHONE}** নম্বরে সরাসরি কল করতে পারেন।`
        : `Of course! You can forward your message directly to **Ashik's WhatsApp** in one click below, or call him directly at **${SECONDARY_PHONE}**.`,
      shouldEscalate: true,
      escalationQuery: userMessage,
      quickLinks: [{ label: 'View Contact & Map', to: '/#contact' }],
    };
  }

  // 2. Match a specific Case Study or Project by title/slug/keywords
  const matchedStudy = siteConfig.caseStudies.find((cs) => {
    const titleWords = cs.title.toLowerCase().split(/\s+/).filter((w: string) => w.length > 3);
    const slugTokens = cs.slug.toLowerCase().split('-').filter((w: string) => w.length > 3);
    const tokens = [...new Set([...titleWords, ...slugTokens])];
    return tokens.some((tok) => q.includes(tok));
  });

  if (matchedStudy) {
    const resultsText = (matchedStudy.results || []).slice(0, 3).join(' · ');
    const overviewParagraphs = Array.isArray(matchedStudy.overview) ? matchedStudy.overview[0] : '';
    const solutionHighlight = overviewParagraphs || matchedStudy.summary || matchedStudy.solution || matchedStudy.problem;

    return {
      content: isBengali
        ? `### 📁 ${matchedStudy.title}\n\n${solutionHighlight}\n\n${resultsText ? `**মূল ফলাফল:** ${resultsText}\n\n` : ''}আপনি নিচের বাটনে ক্লিক করে পুরো টেকনিক্যাল কেস স্টাডি দেখতে পারেন অথবা এমন সিস্টেম তৈরি করতে চাইলে আশিকের সাথে সরাসরি কথা বলতে পারেন।`
        : `### 📁 ${matchedStudy.title}\n\n${solutionHighlight}\n\n${resultsText ? `**Key Outcomes:** ${resultsText}\n\n` : ''}Explore the full architectural breakdown below, or message Ashik if you'd like something similar built.`,
      quickLinks: [
        { label: `Read ${matchedStudy.title}`, to: `/case-study/${matchedStudy.slug}` },
        { label: 'View All Projects', to: '/projects' },
      ],
    };
  }

  // 3. Pricing, cost, budget, quote, proposals
  if (
    /\b(price|pricing|cost|budget|quote|rate|package|plan|how much|charge)\b|খরচ|কত টাকা|প্রাইস|প্যাকেজ|বাজেট|রেট/.test(q)
  ) {
    const planSummary = siteConfig.proposals
      .slice(0, 4)
      .map((pr) => {
        const starter = pr.plans?.[0];
        const growth = pr.plans?.[1];
        return `- **${pr.serviceTitle}:** ${starter ? `${starter.price}` : 'Custom'}${growth ? ` – ${growth.price}` : ''}`;
      })
      .join('\n');

    return {
      content: isBengali
        ? `আশিকের সার্ভিসগুলোর স্ট্যান্ডার্ড প্যাকেজ মূল্য:\n\n${planSummary}\n\n💡 আপনার প্রজেক্টের ফিচার অনুযায়ী সঠিক বাজেট জানতে পোর্টফোলিওর **Project Scope Estimator** ব্যবহার করতে পারেন অথবা নিচের বাটনে ক্লিক করে আপনার প্রজেক্টের চাহিদা সরাসরি আশিকের WhatsApp-এ ফরওয়ার্ড করতে পারেন।`
        : `Here are **Ashik's** transparent starting packages:\n\n${planSummary}\n\n💡 For an instant tailored range, try the **Project Scope Estimator** on the homepage—or forward your exact requirements directly to Ashik on WhatsApp below.`,
      shouldEscalate: true,
      escalationQuery: userMessage,
      quickLinks: [
        { label: 'Web Dev Pricing', to: '/proposal/web-dev-proposal' },
        { label: 'AI Training Pricing', to: '/proposal/ai-training-proposal' },
        { label: 'SEO Pricing', to: '/proposal/seo-proposal' },
      ],
    };
  }

  // 4. AI, RLHF, Prompt Engineering, Voice Agents
  if (
    /\b(ai|prompt|trainer|training|outlier|micro1|llm|rlhf|nlp|vapi|voice|chatbot|automation|n8n)\b|এআই|ভয়েস|অটোমেশন/.test(q)
  ) {
    return {
      content: isBengali
        ? `আশরাফুল আলম আশিক **AI Model Training, Prompt Evaluation ও Voice AI Automation**-এ বিশেষজ্ঞ:\n\n- 🤖 **LLM Training & RLHF:** ফ্যাকচুয়ালিটি ভেরিফিকেশন, মাল্টি-টার্ন প্রম্পট ও রিজনিং ইভ্যালুয়েশন।\n- 🗣️ **Bengali Voice Agents:** **VAPI.ai + Groq + n8n** ব্যবহার করে বাংলায় কথা বলা অটোমেটেড অ্যাপয়েন্টমেন্ট বুকিং এজেন্ট।\n- 🌐 **Global AI Standards:** Outlier AI, Micro1-সহ আন্তর্জাতিক এআই ডেটাসেট স্ট্যান্ডার্ডে অভিজ্ঞ।`
        : `Ashraful Alam Ashik specializes in **AI Model Training, Prompt Engineering & Voice Automation**:\n\n- 🤖 **LLM Evaluation & RLHF:** Multi-turn prompt design, factuality auditing, and reasoning benchmarks.\n- 🗣️ **Bengali AI Voice Agents:** Built zero-operator Bengali appointment voice pipelines using **VAPI.ai + Groq + n8n**.\n- 🌐 **Global AI Platforms:** Experienced with Outlier AI & Micro1 evaluation rubrics and bilingual EN/BN datasets.`,
      quickLinks: [
        { label: 'AI Training Packages', to: '/proposal/ai-training-proposal' },
        { label: 'Voice AI Blog Post', to: '/blog/bengali-ai-voice-agents-with-vapi-groq-n8n' },
      ],
    };
  }

  // 5. Contact / Hire / Phone / Availability
  if (
    /\b(contact|hire|email|phone|whatsapp|number|address|location|available|availability|interview|meeting)\b|যোগাযোগ|হায়ার|হায়ার|নাম্বার|নম্বর|ফোন|ঠিকানা|সময়/.test(q)
  ) {
    return {
      content: isBengali
        ? `আশিকের সাথে সরাসরি যোগাযোগের মাধ্যমসমূহ:\n\n- 📱 **WhatsApp (প্রাইমারি):** [+8801737940250](https://wa.me/8801737940250)\n- 📞 **ফোন (সরাসরি):** [+880 1724-536134](tel:+8801724536134)\n- ✉️ **ইমেইল:** [aa.ashik777@gmail.com](mailto:aa.ashik777@gmail.com)\n- 📍 **ঠিকানা:** বিরগ্রাম, খার্না, শাজাহানপুর, বগুড়া-৫৮০০\n\nনিচের কার্ড থেকে সরাসরি আপনার প্রশ্ন বা প্রজেক্টের তথ্য WhatsApp-এ পাঠাতে পারেন!`
        : `You can reach **Ashraful Alam Ashik** directly via:\n\n- 📱 **WhatsApp (Primary):** [+8801737940250](https://wa.me/8801737940250)\n- 📞 **Phone (Direct):** [+880 1724-536134](tel:+8801724536134)\n- ✉️ **Email:** [aa.ashik777@gmail.com](mailto:aa.ashik777@gmail.com)\n- 📍 **Location:** Bogura-5800, Bangladesh (GMT+6)\n\nUse the button below to forward your message right to WhatsApp!`,
      shouldEscalate: true,
      escalationQuery: userMessage,
      quickLinks: [
        { label: 'Open Contact Form', to: '/#contact' },
        { label: 'View CV / Resume', to: '/cv' },
      ],
    };
  }

  // 6. Projects Overview / Chrome Extensions
  if (
    /\b(project|projects|case study|case studies|work|portfolio|extension|chrome|laravel|next\.?js|react)\b|প্রজেক্ট|কাজ|কেস স্টাডি|এক্সটেনশন/.test(q)
  ) {
    return {
      content: isBengali
        ? `আশিকের উল্লেখযোগ্য কিছু লাইভ প্রজেক্ট:\n\n1. 🛒 **Future Shop:** জিরো-ট্রাস্ট মাল্টি-ভেন্ডর ই-কমার্স (Laravel 12, Next.js 16, Redis, PostgreSQL)।\n2. 🏛️ **জনসংযোগ ২৪/৭ ও MP-Tracker:** ৬ লাখ+ ভোটার ও উন্নয়ন প্রকল্প ম্যানেজমেন্ট পোর্টাল।\n3. ✈️ **Fly Sky Travels & Bdesh to Bidesh:** হাই-কনভার্টিং ট্রাভেল ও মাইগ্রেশন প্ল্যাটফর্ম।\n4. 🧩 **৪টি Chrome Extension (Manifest V3):** Full-Page Capturer, QR Screen Scanner, Design Inspector, Image Converter।\n\nযেকোনো প্রজেক্ট সম্পর্কে বিস্তারিত জানতে নাম লিখে প্রশ্ন করতে পারেন!`
        : `Here are some of **Ashik's** standout production projects:\n\n1. 🛒 **Future Shop:** Zero-trust Multi-Vendor E-Commerce (Laravel 12, Next.js 16, Redis, PostgreSQL).\n2. 🏛️ **Jonoshongog 24/7 & MP-Tracker:** 600K+ voter civic-tech & fund tracking portals.\n3. ✈️ **Fly Sky Travels & Bdesh to Bidesh:** Bilingual service & migration platforms.\n4. 🧩 **4 Chrome Extensions (Manifest V3):** Full-Page Capturer, QR Scanner, CSS Design Inspector, Image Converter.\n\nAsk about any project by name for architecture details!`,
      quickLinks: [
        { label: 'Browse All Projects', to: '/projects' },
        { label: 'All Case Studies', to: '/case-studies' },
      ],
    };
  }

  // 7. Skills & Tech Stack
  if (
    /\b(skill|skills|stack|tech|technology|technologies|database|security|owasp|redis|typescript|seo)\b|দক্ষতা|টেকনোলজি|স্কিল|এসইও/.test(q)
  ) {
    return {
      content: isBengali
        ? `আশিকের মূল টেকনিক্যাল দক্ষতাসমূহ:\n\n- 🤖 **AI & Prompt Eng:** LLM Evaluation, RLHF, Bengali NLP, VAPI.ai, n8n\n- 💻 **Full-Stack Web:** Laravel 12 (PHP), Next.js 16, React 19, TypeScript, Node.js\n- 🗄️ **Data & Cache:** PostgreSQL, MySQL, SQLite WAL, Redis, Firebase Firestore\n- 🔒 **Security & DevSecOps:** OWASP Top 10, RBAC, HMAC Verification, Rate Limiting\n- 📈 **SEO & Extensions:** Technical SEO Audits, Schema.org, Chrome Extensions (MV3)`
        : `Here are **Ashik's** core engineering capabilities:\n\n- 🤖 **AI & Automation:** LLM Evaluation, RLHF, Bengali NLP, n8n, VAPI.ai Voice Agents\n- 💻 **Full-Stack Web:** Laravel 12, Next.js 16, React 19, TypeScript, Node.js, Tailwind CSS\n- 🗄️ **Databases & Cache:** PostgreSQL, MySQL, Redis (Locking/Rate-Limiting), Firebase\n- 🔒 **Security:** OWASP hardening, Stateless Auth, HMAC webhooks, RBAC\n- 📈 **Growth & Tools:** Technical SEO, Core Web Vitals, Chrome Extensions (MV3)`,
      quickLinks: [
        { label: 'View Interactive CV', to: '/cv' },
        { label: 'Security Proposal', to: '/proposal/security-proposal' },
      ],
    };
  }

  // 8. Experience / CV / Who / About / Education
  if (
    /\b(who|about|ashik|ashraful|experience|years|cv|resume|education|degree|university|background)\b|কে|সম্পর্কে|পরিচয়|পরিচয়|অভিজ্ঞতা|সিভি|পড়াশোনা/.test(q)
  ) {
    return {
      content: isBengali
        ? `**মোঃ আশরাফুল আলম আশিক** একজন ফুল-স্ট্যাক ইঞ্জিনিয়ার, AI সিস্টেমস আর্কিটেক্ট ও ডিজিটাল অপারেশন্স ম্যানেজার।\n\n- ⏱️ **অভিজ্ঞতা:** **৩+ বছরের ফুল-টাইম এজেন্সি ও ইঞ্জিনিয়ারিং অভিজ্ঞতা (২০২৩–বর্তমান)** এবং এর আগে **২+ বছরের ফ্রিল্যান্সিং ও টেকনিক্যাল অপারেশনসহ (২০২০–২০২২) মোট ৫+ বছর**।\n- 🏢 **বর্তমান দায়িত্ব:** Operation Manager & Lead Developer at **Future Minds Academy** (fuminds.com)।\n- 🔍 **Google Verified:** অফিশিয়াল Knowledge Graph Entity (\`/g/11y9rj8dcb\`)।`
        : `**Md Ashraful Alam Ashik** is a Full-Stack Engineer, AI Systems Architect & Operations Manager based in Bogura, Bangladesh.\n\n- ⏱️ **Experience:** **3+ years full-time agency & engineering experience (2023–Present)** preceded by **2+ years freelance & technical operations work (2020–2022)** — **5+ years total**.\n- 🏢 **Current Role:** Operation Manager & Lead Developer at **Future Minds Academy** (fuminds.com).\n- 🔍 **Verified Entity:** Indexed in Google Knowledge Graph (\`/g/11y9rj8dcb\`).`,
      quickLinks: [
        { label: 'View Full Printable CV', to: '/cv' },
        { label: 'Explore Case Studies', to: '/case-studies' },
      ],
    };
  }

  // 9. Services
  if (/\b(service|services|offer|build|develop|help)\b|সার্ভিস|সেবা|তৈরি/.test(q)) {
    return {
      content: isBengali
        ? `আশিক যেসব প্রফেশনাল সার্ভিস দিয়ে থাকেন:\n\n- 🚀 **Full-Stack Web Architecture** (Next.js, Laravel, PostgreSQL)\n- 🔒 **DevSecOps & Security Audits** (Stateless Auth, Redis Lockout, OWASP)\n- ⚙️ **System Automation & APIs** (n8n, VAPI.ai, Cron Schedulers)\n- 📈 **SEO & WordPress Optimization** (Technical SEO, Core Web Vitals)\n- 🤖 **AI Model Training & Prompt Evaluation** (RLHF, Bengali NLP)`
        : `Services offered by **Ashik**:\n\n- 🚀 **Full-Stack Web Architecture** (Next.js, Laravel, PostgreSQL)\n- 🔒 **DevSecOps & Security Audits** (Stateless Auth, Redis Lockouts, OWASP)\n- ⚙️ **System Automation & API Design** (n8n, VAPI.ai, REST/GraphQL)\n- 📈 **SEO & WordPress Customization** (Technical SEO, Core Web Vitals)\n- 🤖 **AI Model Training & Prompt Evaluation** (RLHF, Bengali NLP)`,
      quickLinks: [
        { label: 'Web Dev Pricing', to: '/proposal/web-dev-proposal' },
        { label: 'Automation Pricing', to: '/proposal/automation-proposal' },
      ],
    };
  }

  // 10. Blog / Articles
  if (/\b(blog|article|post|posts|write|reading)\b|ব্লগ|আর্টিকেল|লেখা/.test(q)) {
    const articles = blogConfig
      .filter((b) => b.published)
      .slice(0, 3)
      .map((b) => `- **${b.title}**`)
      .join('\n');
    return {
      content: isBengali
        ? `আশিকের সাম্প্রতিক টেকনিক্যাল ব্লগ ও আর্টিকেলসমূহ:\n\n${articles}`
        : `Here are **Ashik's** latest engineering articles:\n\n${articles}`,
      quickLinks: [{ label: 'Read Engineering Blog', to: '/blog' }],
    };
  }

  // 11. Unrecognized / Out-of-scope / Custom Question -> Auto-Forward to Ashik's WhatsApp!
  return {
    content: isBengali
      ? `আপনার প্রশ্নটি (**"${userMessage.trim()}"**) আমার বর্তমান ডাটাবেজে সুনির্দিষ্টভাবে পাওয়া যায়নি—অথবা এটির জন্য আশিকের সরাসরি মতামত ও কাস্টম যাচাই প্রয়োজন।\n\nচিন্তার কোনো কারণ নেই! নিচের বাটনে **১ ক্লিক** করলেই আপনার এই প্রশ্নটি সরাসরি **আশিকের WhatsApp-এ** চলে যাবে এবং তিনি দ্রুত উত্তর দেবেন।`
      : `Your specific question (**"${userMessage.trim()}"**) goes beyond my pre-loaded portfolio docs or needs **Ashik's** direct confirmation.\n\nNo worries—click below to forward this exact question directly to **Ashik on WhatsApp** (or call **${SECONDARY_PHONE}**) for a fast, accurate reply!`,
    shouldEscalate: true,
    escalationQuery: userMessage,
    quickLinks: [{ label: 'Browse All Case Studies', to: '/case-studies' }],
  };
}

export async function sendChatMessage(
  messages: ChatMessage[],
  currentPath?: string
): Promise<ChatReply> {
  // No API key in client code: a browser bundle cannot keep a secret.
  // The assistant answers from local portfolio knowledge and escalates to
  // WhatsApp. Re-enable live AI only behind a server-side proxy.
  const apiKey = '';

  const lastUserMessage = [...messages].reverse().find((m) => m.role === 'user')?.content || '';

  if (!apiKey) {
    return getLocalKnowledgeReply(lastUserMessage);
  }

  try {
    const formattedContents = messages.map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }],
    }));

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: formattedContents,
        systemInstruction: {
          parts: [{ text: buildDynamicSystemPrompt(currentPath) }],
        },
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 900,
        },
      }),
    });

    if (!res.ok) {
      return getLocalKnowledgeReply(lastUserMessage);
    }

    const data = await res.json();
    const rawReply: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (rawReply) {
      const shouldEscalate = rawReply.includes(ESCALATE_MARKER);
      const cleanReply = rawReply.split(ESCALATE_MARKER).join('').trim();
      return {
        content: cleanReply,
        shouldEscalate,
        escalationQuery: shouldEscalate ? lastUserMessage : undefined,
      };
    }

    return getLocalKnowledgeReply(lastUserMessage);
  } catch {
    return getLocalKnowledgeReply(lastUserMessage);
  }
}
