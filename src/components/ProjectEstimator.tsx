import { useState, useMemo, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Calculator,
  Check,
  Clock,
  Cpu,
  MessageCircle,
  Sparkles,
  ArrowDownRight,
  Layers,
} from 'lucide-react';

interface ProjectTypeOption {
  id: string;
  label: string;
  inquiryService: string;
  baseMin: number;
  baseMax: number;
  baseWeeks: [number, number];
  stack: string[];
}

interface ModuleOption {
  id: string;
  label: string;
  addMin: number;
  addMax: number;
  addWeeks: number;
}

const PROJECT_TYPES: ProjectTypeOption[] = [
  {
    id: 'fullstack',
    label: 'Full-Stack Web App / SaaS',
    inquiryService: 'Full-Stack Web Architecture',
    baseMin: 450,
    baseMax: 900,
    baseWeeks: [2, 4],
    stack: ['Next.js 16', 'React 19', 'Laravel 12', 'PostgreSQL'],
  },
  {
    id: 'ecommerce',
    label: 'Multi-Vendor E-Commerce',
    inquiryService: 'Full-Stack Web Architecture',
    baseMin: 700,
    baseMax: 1500,
    baseWeeks: [3, 6],
    stack: ['Laravel 12', 'Next.js', 'Redis Locking', 'PostgreSQL'],
  },
  {
    id: 'ai-automation',
    label: 'AI Agent / n8n Automation',
    inquiryService: 'AI Model Training & Prompt Evaluation',
    baseMin: 350,
    baseMax: 800,
    baseWeeks: [1, 3],
    stack: ['VAPI.ai', 'n8n', 'Gemini / OpenAI API', 'Webhooks'],
  },
  {
    id: 'extension',
    label: 'Chrome Extension (MV3)',
    inquiryService: 'Custom Chrome Extension',
    baseMin: 200,
    baseMax: 500,
    baseWeeks: [1, 2],
    stack: ['Manifest V3', 'TypeScript', 'Canvas / Offscreen API'],
  },
  {
    id: 'seo-wp',
    label: 'Technical SEO & WordPress',
    inquiryService: 'SEO & WordPress Customization',
    baseMin: 150,
    baseMax: 450,
    baseWeeks: [1, 2],
    stack: ['Technical SEO', 'Schema.org JSON-LD', 'Core Web Vitals'],
  },
];

const FEATURE_MODULES: ModuleOption[] = [
  { id: 'auth', label: 'Role-Based Auth & OTP Lockout', addMin: 100, addMax: 200, addWeeks: 0.5 },
  { id: 'payments', label: 'Payment Gateway (Stripe / SSLCommerz)', addMin: 150, addMax: 300, addWeeks: 1 },
  { id: 'dashboard', label: 'Admin Analytics & Reporting', addMin: 150, addMax: 350, addWeeks: 1 },
  { id: 'automation', label: 'n8n / AI Webhook Workflows', addMin: 120, addMax: 280, addWeeks: 0.5 },
  { id: 'bilingual', label: 'Bilingual (EN / BN) Support', addMin: 100, addMax: 220, addWeeks: 0.5 },
  { id: 'security', label: 'OWASP Hardening & Redis Cache', addMin: 120, addMax: 250, addWeeks: 0.5 },
];

type TimelineMode = 'standard' | 'priority' | 'retainer';

export function ProjectEstimator() {
  const [selectedTypeId, setSelectedTypeId] = useState<string>('fullstack');
  const [selectedModules, setSelectedModules] = useState<string[]>(['auth', 'dashboard']);
  const [timeline, setTimeline] = useState<TimelineMode>('standard');

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const id = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => clearTimeout(id);
  }, []);

  const selectedType = PROJECT_TYPES.find((t) => t.id === selectedTypeId) || PROJECT_TYPES[0];

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const chosenMods = FEATURE_MODULES.filter((m) => selectedModules.includes(m.id));
    const rawMin = selectedType.baseMin + chosenMods.reduce((acc, m) => acc + m.addMin, 0);
    const rawMax = selectedType.baseMax + chosenMods.reduce((acc, m) => acc + m.addMax, 0);
    const extraWeeks = chosenMods.reduce((acc, m) => acc + m.addWeeks, 0);

    const multiplier = timeline === 'priority' ? 1.25 : 1;
    const minPrice = Math.round((rawMin * multiplier) / 50) * 50;
    const maxPrice = Math.round((rawMax * multiplier) / 50) * 50;

    let minW = Math.max(1, Math.round(selectedType.baseWeeks[0] + extraWeeks * 0.6));
    let maxW = Math.max(minW + 1, Math.round(selectedType.baseWeeks[1] + extraWeeks));
    if (timeline === 'priority') {
      minW = Math.max(1, Math.floor(minW * 0.7));
      maxW = Math.max(minW + 1, Math.ceil(maxW * 0.75));
    }

    const budgetBucket =
      maxPrice <= 500
        ? 'Under $500'
        : maxPrice <= 1500
          ? '$500 – $1,500'
          : maxPrice <= 3500
            ? '$1,500 – $3,500'
            : '$3,500+ Enterprise';

    const modLabels = chosenMods.map((m) => m.label);

    return {
      minPrice,
      maxPrice,
      minW,
      maxW,
      budgetBucket,
      modLabels,
    };
  }, [selectedType, selectedModules, timeline]);

  const specSummaryText = useMemo(() => {
    const mods = estimate.modLabels.length ? estimate.modLabels.join(', ') : 'Core setup only';
    const timingLabel =
      timeline === 'priority'
        ? 'Priority Fast-Track'
        : timeline === 'retainer'
          ? 'Monthly Retainer'
          : 'Standard Delivery';

    return `Project Type: ${selectedType.label}\nModules: ${mods}\nTimeline Mode: ${timingLabel} (~${estimate.minW}–${estimate.maxW} weeks)\nEstimated Budget: $${estimate.minPrice.toLocaleString()} – $${estimate.maxPrice.toLocaleString()}`;
  }, [selectedType, estimate, timeline]);

  const whatsappSpecUrl = `https://wa.me/8801737940250?text=${encodeURIComponent(
    `Hello Ashik, I generated a project estimate on your portfolio:\n\n${specSummaryText}\n\nLet's discuss the next steps!`
  )}`;

  const handlePrefillInquiryForm = () => {
    window.dispatchEvent(
      new CustomEvent('prefill-project-inquiry', {
        detail: {
          service: selectedType.inquiryService,
          budget: timeline === 'retainer' ? 'Monthly Retainer' : estimate.budgetBucket,
          message: `Hi Ashik,\n\nI used the Portfolio Scope Estimator and would like a formal proposal:\n${specSummaryText}`,
        },
      })
    );
    ScrollTrigger.refresh();
    const formEl = document.getElementById('direct-inquiry-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="estimator" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="text-center mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full text-[#22C55E] text-sm font-medium mb-4">
            <Calculator size={14} />
            Interactive Scope Estimator
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Estimate Your Project Budget
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto">
            Select your platform type and core modules to preview an instant ballpark range, timeline, and recommended architecture.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Builder Controls */}
          <div className="lg:col-span-7 bg-gradient-to-br from-zinc-900/90 to-zinc-950 border border-zinc-800 rounded-2xl p-5 sm:p-7 space-y-6 shadow-xl">
            {/* Step 1: Category */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#22C55E]/15 text-[#22C55E] inline-flex items-center justify-center text-[11px] font-bold">
                  1
                </span>
                Choose Project Category
              </h3>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {PROJECT_TYPES.map((type) => {
                  const active = type.id === selectedTypeId;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setSelectedTypeId(type.id)}
                      className={`text-left px-3.5 py-3 rounded-xl border text-sm font-medium transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        active
                          ? 'bg-[#22C55E]/15 border-[#22C55E] text-white shadow-sm shadow-[#22C55E]/15'
                          : 'bg-zinc-900/70 border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:text-white'
                      }`}
                    >
                      <span>{type.label}</span>
                      {active && <Check size={15} className="text-[#22C55E] flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Modules */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#22C55E]/15 text-[#22C55E] inline-flex items-center justify-center text-[11px] font-bold">
                  2
                </span>
                Add Required Modules
              </h3>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {FEATURE_MODULES.map((mod) => {
                  const checked = selectedModules.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleModule(mod.id)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-2.5 ${
                        checked
                          ? 'bg-[#22C55E]/10 border-[#22C55E]/60 text-zinc-100'
                          : 'bg-zinc-900/50 border-zinc-800/80 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center border flex-shrink-0 ${
                          checked
                            ? 'bg-[#22C55E] border-[#22C55E] text-black'
                            : 'border-zinc-600'
                        }`}
                      >
                        {checked && <Check size={11} strokeWidth={3} />}
                      </span>
                      <span className="leading-snug">{mod.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Timeline */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#22C55E]/15 text-[#22C55E] inline-flex items-center justify-center text-[11px] font-bold">
                  3
                </span>
                Engagement Speed
              </h3>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'standard', label: 'Standard', sub: 'Regular pace' },
                  { id: 'priority', label: 'Fast-Track', sub: '+25% priority' },
                  { id: 'retainer', label: 'Retainer', sub: 'Ongoing monthly' },
                ].map((opt) => {
                  const active = timeline === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTimeline(opt.id as TimelineMode)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        active
                          ? 'bg-[#22C55E]/15 border-[#22C55E] text-white'
                          : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                      }`}
                    >
                      <div className="text-xs sm:text-sm font-semibold">{opt.label}</div>
                      <div className="text-[11px] text-zinc-400 mt-0.5">{opt.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Estimate Summary */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#141414] via-zinc-950 to-zinc-950 border border-[#22C55E]/35 rounded-2xl p-6 sm:p-7 space-y-5 shadow-2xl shadow-[#22C55E]/5">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#22C55E] flex items-center gap-1.5">
                  <Sparkles size={13} /> Estimated Investment
                </span>
                <div className="text-3xl sm:text-4xl font-bold text-white mt-1.5 tracking-tight">
                  ${estimate.minPrice.toLocaleString()} – ${estimate.maxPrice.toLocaleString()}
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  {timeline === 'retainer'
                    ? 'Flexible monthly engineering & ops allocation available'
                    : 'Includes source code, documentation & deployment'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-3.5">
                <div className="text-[11px] text-zinc-500 uppercase font-semibold flex items-center gap-1">
                  <Clock size={12} className="text-[#22C55E]" /> Est. Delivery
                </div>
                <div className="text-base font-bold text-white mt-1">
                  {estimate.minW}–{estimate.maxW} Weeks
                </div>
              </div>
              <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-3.5">
                <div className="text-[11px] text-zinc-500 uppercase font-semibold flex items-center gap-1">
                  <Layers size={12} className="text-[#22C55E]" /> Modules Selected
                </div>
                <div className="text-base font-bold text-white mt-1">
                  {selectedModules.length} Add-on{selectedModules.length === 1 ? '' : 's'}
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
                <Cpu size={13} className="text-[#22C55E]" /> Recommended Tech Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedType.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs bg-zinc-900 border border-zinc-700/70 text-zinc-200 px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 space-y-2.5">
              <a
                href={whatsappSpecUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#16A34A] hover:brightness-110 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#22C55E]/20 transition-all"
              >
                <MessageCircle size={17} />
                <span>Send This Estimate on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handlePrefillInquiryForm}
                className="w-full py-3 px-5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-[#22C55E] border border-zinc-700/80 hover:border-[#22C55E]/50 font-medium text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <ArrowDownRight size={16} />
                <span>Auto-Fill Direct Inquiry Form</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectEstimator;
