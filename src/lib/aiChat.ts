export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

const SYSTEM_INSTRUCTION = `
You are the official AI Assistant for Ashraful Alam Ashik's Portfolio Website.
Your role is to represent Ashik professionally, answer visitor queries about his skills, experience, projects, services, and guide potential clients or employers to contact or hire him.

About Ashraful Alam Ashik:
- Name: Ashraful Alam Ashik (Short: Ashik)
- Role: Full-Stack Engineer building AI-powered systems & Operations Manager
- Experience: 3+ Years full-time corporate/agency engineering & operations experience (2023–Present), preceded by 2+ years of freelance & technical operations work (2020–2022) — 5+ years total in tech
- Location: Bogura, Bangladesh
- Email: aa.ashik777@gmail.com
- WhatsApp: +8801737940250 (Link: https://wa.me/8801737940250)
- Phone (Direct / Alt): +880 1724-536134
- LinkedIn: https://www.linkedin.com/in/ashraful-alam-ashik/
- GitHub: https://github.com/ashrafulalamashik/
- Current Position: Operation Manager & Lead Developer at Future Minds Academy (fuminds.com)

Core Technical Expertise:
- AI & Prompt Engineering: LLM Data Training, RLHF, Multi-turn Prompt Engineering, Bengali & English NLP & Voice Dataset Curation, Model Evaluation & Factuality Benchmarking
- Backend: Laravel (PHP), Node.js, RESTful APIs, Secure Auth & RBAC (Sanctum/JWT), Session security, OWASP Compliance
- Frontend: Next.js, React, TypeScript, Tailwind CSS, Bootstrap, Responsive Mobile-First Design
- Databases: PostgreSQL, MySQL, Redis (caching, rate limiting, locking), Firebase Firestore
- Browser Extensions: Chrome Extensions (Manifest V3), Canvas API, Offscreen API, Screen Capturing, QR Scanning
- Automation & AI: n8n Workflow Automation, VAPI.ai Voice Agent integration, Webhook integrations
- SEO & Analytics: Technical SEO Audits, Schema Markup, Google Search Console, Ahrefs, SEMrush, Screaming Frog

Top Featured Projects & Case Studies:
1. Future Shop: Multi-Vendor E-Commerce Marketplace (Laravel 12, Next.js 16, Redis, PostgreSQL, Pessimistic stock locking, Zero-trust auth).
2. জনসংযোগ ২৪/৭ (Jonoshongog 24/7): MP Civic Engagement Portal — live civic platform connecting elected Member of Parliament with thousands of citizens.
3. MP-Tracker: 600,000+ voter-record & development scheme allocation management platform with DO letter tracking and audit reports.
4. Citizen Development Society (CDS) Organizational Portfolio: Bilingual (Bangla/English) non-profit portal with notice board, projects, and secure CMS.
5. CDS Membership Form & Management System: Serverless client-side PDF rendering (jsPDF), Firestore concurrency transactions, duplicate submission prevention.
6. কীটনাশক দোকান ERP (Pesticide Retail ERP): Comprehensive inventory, sales POS, purchase ledgers, and accounts management.
7. Chrome Extensions: Website Full Page Capturer, QR Screen Scanner, Design Inspector, Image Format Converter (Manifest V3).

Rules & Tone:
1. Always be polite, helpful, confident, and professional.
2. Reply in the exact same language the user writes in (Bengali or English).
3. If asked about pricing or hiring, provide an overview of services and encourage contacting directly via WhatsApp (+8801737940250) or email.
4. Keep replies clear, well-structured with bullet points and bold text where appropriate.
5. Only provide accurate information based on Ashik's actual skills and portfolio.
`;

// Intelligent client-side fallback engine for instant, accurate replies even without an external API key
function getLocalKnowledgeReply(userMessage: string): string {
  const q = userMessage.toLowerCase().trim();

  const isBengali = /[\u0980-\u09FF]/.test(userMessage);

  if (q.includes('ai') || q.includes('prompt') || q.includes('trainer') || q.includes('training') || q.includes('outlier') || q.includes('micro1') || q.includes('llm') || q.includes('rlhf') || q.includes('nlp')) {
    if (isBengali) {
      return `আশরাফুল আলম আশিক **AI Model Training & Prompt Evaluation**-এ অত্যন্ত দক্ষ:\n\n- 🤖 **LLM Training & RLHF:** Reinforcement Learning from Human Feedback (RLHF) ও ফ্যাকচুয়ালিটি ভেরিফিকেশন।\n- ✍️ **Prompt Engineering:** জটিল ও মাল্টি-টার্ন প্রম্পট অপটিমাইজেশন।\n- 🗣️ **Bengali NLP & Voice:** বাংলা ও ইংরেজি ভয়েস ডেটাসেট তৈরি ও কিউরেশন (যেমন: VAPI.ai ইন্টিগ্রেশন)।\n- 🌐 **Global AI Platforms:** Outlier AI, Micro1 সহ আন্তর্জাতিক এআই ল্যাব এবং এন্টারপ্রাইজের ডেটাসেট ইভ্যালুয়েশনে পারদর্শী।\n\nবিস্তারিত জানতে বা হায়ার করতে [WhatsApp-এ যোগাযোগ করুন](http://wa.me/+8801737940250)!`;
    }
    return `Ashraful Alam Ashik specializes in **AI Model Training, Prompt Engineering & LLM Evaluation**:\n\n- 🤖 **LLM Evaluation & RLHF:** Reinforcement Learning from Human Feedback, fact-checking, and benchmark evaluation.\n- ✍️ **Prompt Engineering:** Complex multi-turn prompt design and edge-case testing.\n- 🗣️ **Bengali NLP & Voice Curation:** Curating bilingual Bengali/English voice and text datasets (e.g. VAPI.ai voice agent integration).\n- 🌐 **AI Platforms Standard:** Experienced with global AI trainer/evaluator workflows (Outlier AI, Micro1 standards).\n\nFeel free to [reach out on WhatsApp](http://wa.me/+8801737940250) for collaboration or hiring!`;
  }

  if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('phone') || q.includes('whatsapp') || q.includes('যোগাযোগ') || q.includes('হায়ার') || q.includes('হায়ার') || q.includes('নাম্বার') || q.includes('ঠিকানা')) {
    if (isBengali) {
      return `আশিকের সাথে সরাসরি যোগাযোগ করার মাধ্যমসমূহ:\n\n- 📱 **WhatsApp:** [+8801737940250](https://wa.me/8801737940250)\n- 📞 **ফোন (বিকল্প):** [+880 1724-536134](tel:+8801724536134)\n- ✉️ **ইমেইল:** [aa.ashik777@gmail.com](mailto:aa.ashik777@gmail.com)\n- 💼 **LinkedIn:** [linkedin.com/in/ashraful-alam-ashik](https://www.linkedin.com/in/ashraful-alam-ashik/)\n- 🐙 **GitHub:** [github.com/ashrafulalamashik](https://github.com/ashrafulalamashik/)\n- 📍 **ঠিকানা:** বগুড়া, বাংলাদেশ\n\nযেকোনো প্রজেক্ট আলোচনা বা ফুল-টাইম/রিমোট কাজের জন্য হোয়াটসঅ্যাপ বা ফোনে সরাসরি যোগাযোগ করতে পারেন!`;
    }
    return `You can easily reach **Ashraful Alam Ashik** through the following channels:\n\n- 📱 **WhatsApp:** [+8801737940250](https://wa.me/8801737940250)\n- 📞 **Phone (Direct):** [+880 1724-536134](tel:+8801724536134)\n- ✉️ **Email:** [aa.ashik777@gmail.com](mailto:aa.ashik777@gmail.com)\n- 💼 **LinkedIn:** [linkedin.com/in/ashraful-alam-ashik](https://www.linkedin.com/in/ashraful-alam-ashik/)\n- 🐙 **GitHub:** [github.com/ashrafulalamashik](https://github.com/ashrafulalamashik/)\n- 📍 **Location:** Bogura, Bangladesh\n\nFeel free to call or send a message on WhatsApp for instant discussions!`;
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('technology') || q.includes('দক্ষতা') || q.includes('টেকনোলজি') || q.includes('কি কি পারেন') || q.includes('কি পারেন')) {
    if (isBengali) {
      return `আশরাফুল আলম আশিকের প্রধান টেকনিক্যাল দক্ষতাসমূহ:\n\n- 🤖 **AI & Prompt Eng:** LLM Training & RLHF, Prompt Engineering, Bengali NLP\n- 💻 **Full-Stack Web:** Laravel (PHP), Next.js, React, TypeScript, Tailwind CSS\n- 🗄️ **Databases & Cache:** PostgreSQL, MySQL, Redis, Firebase Firestore\n- 🧩 **Chrome Extensions:** Manifest V3, Canvas API, Offscreen Capture\n- ⚙️ **Automation & AI:** n8n Workflow Automation, VAPI.ai Voice Agent integration\n- 🔒 **Security:** OWASP Best Practices, RBAC, HMAC-SHA256, Session Security\n- 📈 **SEO & Growth:** Technical SEO Audits, Schema Markup, Speed Optimization`;
    }
    return `Here are **Ashik's** primary core technical skills:\n\n- 🤖 **AI & Prompt Eng:** LLM Evaluation, RLHF, Prompt Engineering, Bengali NLP\n- 💻 **Full-Stack Web:** Laravel (PHP), Next.js, React, TypeScript, Tailwind CSS\n- 🗄️ **Databases & Cache:** PostgreSQL, MySQL, Redis, Firebase Firestore\n- 🧩 **Chrome Extensions:** Manifest V3, Offscreen APIs, Canvas API, Automation\n- ⚙️ **Automation & AI:** n8n Workflow Automation, VAPI.ai Voice Integration\n- 🔒 **Security:** OWASP Top 10 hardening, Role-based Access Control (RBAC), Session Security\n- 📈 **SEO:** Technical SEO Audits, Schema Markup, Performance Tuning`;
  }

  if (q.includes('project') || q.includes('case study') || q.includes('work') || q.includes('portfolio') || q.includes('প্রজেক্ট') || q.includes('কাজ') || q.includes('কেস স্টাডি')) {
    if (isBengali) {
      return `আশিকের উল্লেখযোগ্য কয়েকটি বাস্তব প্রজেক্ট:\n\n1. 🛒 **Future Shop:** জিরো-ট্রাস্ট মাল্টি-ভেন্ডর ই-কমার্স মার্কেটপ্লেস (Laravel 12, Next.js 16, Redis, PostgreSQL)।\n2. 🏛️ **জনসংযোগ ২৪/৭:** সংসদ সদস্যের জন্য তৈরি দ্বৈতভাষিক সিভিক এনগেজমেন্ট পোর্টাল।\n3. 📊 **MP-Tracker:** ৬ লাখ+ ভোটার ডাটা ও সরকারি বরাদ্দ ট্র্যাকিং ম্যানেজমেন্ট সিস্টেম।\n4. 🌐 **CDS Portfolio & Membership Portal:** এনজিও/সংগঠনের পোর্টফোলিও ও অটোমেটেড ক্লায়েন্ট-সাইড PDF জেনারেশন সিস্টেম।\n5. 🌾 **কীটনাশক দোকান ERP:** ইনভেন্টরি, পারচেজ ও কাস্টমার লেজার সফটওয়্যার।\n6. 🧩 **Chrome Extensions (4টি):** Full-Page Screenshot Capturer, QR Scanner, Design Inspector, Image Converter।`;
    }
    return `Here are some of **Ashik's** standout real-world projects:\n\n1. 🛒 **Future Shop:** Zero-trust Multi-Vendor Marketplace (Laravel 12, Next.js 16, Redis, PostgreSQL).\n2. 🏛️ **Jonoshongog 24/7 (জনসংযোগ ২৪/৭):** Live Civic Tech Portal for a Member of Parliament.\n3. 📊 **MP-Tracker:** 600,000+ voter constituency fund & allocation tracking platform.\n4. 🌐 **Citizen Development Society (CDS) Portal:** Bilingual NGO portfolio with dynamic CMS.\n5. 🌾 **Pesticide Retail ERP:** Inventory, purchase ledgers, and billing system.\n6. 🧩 **4 Chrome Extensions:** Full-page screen capturer, QR screen scanner, CSS inspector, image converter.`;
  }

  if (q.includes('who') || q.includes('about') || q.includes('ashik') || q.includes('ashraful') || q.includes('কে') || q.includes('সম্পর্কে') || q.includes('পরিচয়')) {
    if (isBengali) {
      return `**আশরাফুল আলম আশিক** একজন ফুল-স্ট্যাক ওয়েব ডেভেলপার, AI ট্রেইনার/প্রম্পট ইঞ্জিনিয়ার এবং ডিজিটাল অপারেশন্স ম্যানেজার (**৩+ বছরের ফুল-টাইম এজেন্সি ও ডেভেলপমেন্ট অভিজ্ঞতা [২০২৩–বর্তমান]** এবং এর আগে **২+ বছরের ফ্রিল্যান্সিং ও টেকনিক্যাল অপারেশনসহ [২০২০–২০২২] মোট ৫+ বছরের অভিজ্ঞতা**)।\n\nবর্তমানে তিনি **Future Minds Academy**-তে অপারেশন্স ম্যানেজার ও লিড ডেভেলপার হিসেবে দায়িত্ব পালন করছেন। তিনি সিকিউরিটি-ফার্স্ট আর্কিটেকচারে মাল্টি-ভেন্ডর মার্কেটপ্লেস, সিভিক-টেক পোর্টাল, এআই ইভ্যালুয়েশন এবং ক্রোম এক্সটেনশন তৈরিতে বিশেষজ্ঞ।`;
    }
    return `**Ashraful Alam Ashik** is a Full-Stack Web Developer, AI Prompt Specialist & Digital Operations Manager based in Bogura, Bangladesh with **3+ years of full-time agency & engineering experience (2023–Present)** preceded by **2+ years of freelance & technical operations work (2020–2022)** — **5+ years total in tech**.\n\nHe specializes in building high-performance web platforms (Laravel, Next.js, React), AI model training & prompt evaluation, custom ERPs, and Chrome Extensions. He currently serves as Operation Manager & Lead Developer at **Future Minds Academy** (fuminds.com).`;
  }

  if (q.includes('service') || q.includes('offer') || q.includes('price') || q.includes('cost') || q.includes('সার্ভিস') || q.includes('সেবা') || q.includes('খরচ') || q.includes('রেট')) {
    if (isBengali) {
      return `আশিক যেসব সেবা প্রদান করেন:\n\n- 🤖 **AI Model Training & Prompt Evaluation** (RLHF, Bengali NLP, Multi-turn prompts)\n- 🚀 **কাস্টম ওয়েব অ্যাপ্লিকেশন ডেভেলপমেন্ট** (Laravel, Next.js, React)\n- 🛒 **মাল্টি-ভেন্ডর ও ই-কমার্স প্ল্যাটফর্ম** তৈরি\n- 🏛️ **সিভিক-টেক ও অর্গানাইজেশনাল পোর্টাল**\n- 🧩 **কাস্টম ক্রোম এক্সটেনশন ডেভেলপমেন্ট** (Manifest V3)\n- ⚙️ **বিজনেস প্রসেস অটোমেশন** (n8n ও AI Voice integration)\n- 🔍 **টেকনিক্যাল এসইও অডিট ও স্পিড অপটিমাইজেশন**\n\nকাস্টম প্রজেক্টের বাজেট ও টাইমলাইনের জন্য সরাসরি [WhatsApp-এ মেসেজ দিন](http://wa.me/+8801737940250)!`;
    }
    return `Services offered by **Ashik**:\n\n- 🤖 **AI Model Training & Prompt Evaluation** (RLHF, Bengali NLP datasets, multi-turn testing)\n- 🚀 **Custom Full-Stack Web Applications** (Laravel, Next.js, React, TypeScript)\n- 🛒 **Multi-Vendor & E-Commerce Platforms** with secure payment & order workflows\n- 🏛️ **Civic-Tech, NGO & Enterprise Portals**\n- 🧩 **Chrome Extension Development** (Manifest V3)\n- ⚙️ **Process Automation & AI Integration** (n8n, VAPI.ai)\n- 🔍 **Technical SEO Audits & Speed Optimization**\n\nFor pricing, project quotes, or hiring inquiries, feel free to [connect directly on WhatsApp](http://wa.me/+8801737940250)!`;
  }

  if (isBengali) {
    return `ধন্যবাদ আপনার মেসেজের জন্য! আমি আশরাফুল আলম আশিকের অফিশিয়াল AI অ্যাসিস্ট্যান্ট।\n\nআপনি তাঁর **দক্ষতা (Skills)**, **প্রজেক্টসমূহ (Projects)**, **অভিজ্ঞতা (Experience)** বা **যোগাযোগ (Contact)** সম্পর্কে যেকোনো প্রশ্ন করতে পারেন। আশিকের সাথে সরাসরি কথা বলতে [WhatsApp (+8801737940250)](http://wa.me/+8801737940250) এ নক করতে পারেন।`;
  }

  return `Thanks for reaching out! I'm **Ashik's Portfolio AI Assistant**.\n\nI can help you explore his **Technical Skills**, **Featured Projects (Future Shop, Jonoshongog, ERPs)**, **Services**, or guide you to **hire/contact** him directly via [WhatsApp (+8801737940250)](http://wa.me/+8801737940250). How can I assist you today?`;
}

export async function sendChatMessage(messages: ChatMessage[]): Promise<string> {
  const apiKey = (import.meta as any).env?.VITE_GEMINI_API_KEY || (window as any).__GEMINI_API_KEY__ || 'AIzaSyA1Kr2hRE9hPfS0JIrplsHmNIZGA9zPArA';
  const lastUserMessage = messages[messages.length - 1]?.content || '';

  if (!apiKey) {
    // If no external Gemini API key is configured, return the instant contextual response
    return getLocalKnowledgeReply(lastUserMessage);
  }

  try {
    const formattedContents = messages.map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }],
    }));

    // Calling Google Gemini REST endpoint directly from the browser
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: formattedContents,
        systemInstruction: {
          parts: [{ text: SYSTEM_INSTRUCTION }],
        },
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 1000,
        },
      }),
    });

    if (!res.ok) {
      console.warn('Gemini API returned error status:', res.status);
      return getLocalKnowledgeReply(lastUserMessage);
    }

    const data = await res.json();
    const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (replyText) {
      return replyText;
    }

    return getLocalKnowledgeReply(lastUserMessage);
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    return getLocalKnowledgeReply(lastUserMessage);
  }
}
