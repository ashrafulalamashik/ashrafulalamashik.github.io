import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Printer, 
  Download, 
  Share2, 
  Check, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Linkedin, 
  Github, 
  Code2, 
  GraduationCap, 
  Award, 
  User, 
  FileDown, 
  Sparkles,
  Layers
} from 'lucide-react';
import siteConfig from '../config/siteConfig';

export default function CVPage() {
  const [copied, setCopied] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const cvContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `MD. ASHRAFUL ALAM ASHIK — Full-Stack Developer CV`;
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPdf = async () => {
    setIsGeneratingPdf(true);
    try {
      // @ts-ignore
      if (typeof window !== 'undefined' && !window.html2pdf) {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
        script.integrity = 'sha512-GsLlZN/3F2ErC5ifS5QtgpiJtWd43JWSuIgh7mbzZ8zBps+dvLusV+eNQATqgA/HdeKFVgA5v3S/cIrLF7QnIg==';
        script.crossOrigin = 'anonymous';
        script.referrerPolicy = 'no-referrer';
        await new Promise<void>((resolve, reject) => {
          script.onload = () => resolve();
          script.onerror = () => reject(new Error('Failed to load html2pdf'));
          document.head.appendChild(script);
        });
      }
      const element = cvContainerRef.current;
      if (element) {
        // @ts-ignore
        if (window.html2pdf) {
          // @ts-ignore
          await window.html2pdf().set({
            margin: 0,
            filename: 'FullStack_Developer_CV_MD_Ashraful_Alam_Ashik.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
            pagebreak: { mode: ['css', 'legacy'] }
          }).from(element).save();
          setDownloadSuccess(true);
          setTimeout(() => setDownloadSuccess(false), 3000);
        } else { window.print(); }
      }
    } catch { window.print(); }
    finally { setIsGeneratingPdf(false); }
  };

  return (
    <div className="cv-page-root min-h-screen bg-[#09090e] text-zinc-100 font-sans pb-16">
      
      {/* ── Print-only CSS ── */}
      <style>{`
        @page { 
          size: A4 portrait; 
          margin: 0; 
        }
        @media print {
          *, *::before, *::after {
            box-shadow: none !important;
            text-shadow: none !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          html, body, #root {
            margin: 0 !important; 
            padding: 0 !important;
            width: 210mm !important; 
            height: auto !important;
            min-height: 0 !important; 
            overflow: visible !important;
            background: #ffffff !important; 
            color: #0f172a !important;
            font-size: 8.8pt !important;
            line-height: 1.28 !important;
          }
          .cv-page-root {
            min-height: 0 !important; 
            padding: 0 !important;
            margin: 0 !important; 
            background: #ffffff !important;
          }
          .no-print { display: none !important; }

          .cv-container {
            max-width: 210mm !important; 
            width: 210mm !important;
            padding: 0 !important; 
            margin: 0 !important;
          }
          .cv-container > div {
            width: 210mm !important; 
            gap: 0 !important;
          }

          .cv-sheet {
            width: 210mm !important; 
            max-width: 210mm !important;
            min-height: 297mm !important;
            max-height: 297mm !important;
            padding: 8mm 12mm !important; 
            margin: 0 !important;
            border: none !important; 
            border-radius: 0 !important;
            box-shadow: none !important; 
            background: #ffffff !important;
            box-sizing: border-box !important;
            overflow: hidden !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }

          .cv-photo {
            width: 22mm !important;
            height: 26mm !important;
            object-fit: cover !important;
          }

          .cv-page-1 {
            page-break-after: always !important;
            break-after: page !important;
            margin-bottom: 0 !important;
          }
          .cv-page-2 {
            page-break-before: always !important;
            break-before: page !important;
            page-break-after: avoid !important;
            break-after: avoid !important;
          }
        }
      `}</style>

      {/* ── Top Action Bar ── */}
      <div className="no-print sticky top-0 z-50 backdrop-blur-xl bg-[#09090e]/90 border-b border-zinc-800 px-4 sm:px-8 py-3 shadow-xl">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Portfolio
          </Link>
          <div className="flex items-center flex-wrap gap-2">
            <button onClick={handleCopyLink} className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 transition-all active:scale-95 cursor-pointer">
              {copied ? <Check className="w-3.5 h-3.5 text-[#16a34a]" /> : <Share2 className="w-3.5 h-3.5 text-zinc-400" />}
              <span>{copied ? 'Copied!' : 'Share'}</span>
            </button>
            <button onClick={handlePrint} className="inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 transition-all active:scale-95 cursor-pointer">
              <Printer className="w-3.5 h-3.5 text-zinc-400" />
              Print / Save PDF
            </button>
            <button onClick={handleDownloadPdf} disabled={isGeneratingPdf} className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-lg bg-[#16a34a] hover:bg-[#15803d] text-white shadow-md shadow-[#16a34a]/20 active:scale-95 disabled:opacity-75 cursor-pointer transition-all">
              {downloadSuccess ? (<><Check className="w-4 h-4" /> Downloaded!</>) : isGeneratingPdf ? (<><div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Creating PDF...</>) : (<><Download className="w-4 h-4" /> Download PDF</>)}
            </button>
            <a href="/Professional CV - Ashraful Alam Ashik.pdf" download className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 transition-all active:scale-95">
              <FileDown className="w-3.5 h-3.5 text-zinc-400" /> Original PDF
            </a>
          </div>
        </div>
      </div>

      {/* ── CV Container ── */}
      <main className="cv-container max-w-[840px] mx-auto px-2 sm:px-4 py-6 sm:py-8">
        <div ref={cvContainerRef} className="flex flex-col gap-8 items-center">

          {/* ══════════════════════════════════════════════════ */}
          {/* ════════════════════ PAGE 1 ══════════════════════ */}
          {/* ══════════════════════════════════════════════════ */}
          <div className="cv-sheet cv-page-1 w-full bg-white text-slate-900 rounded-sm shadow-2xl p-6 sm:p-8 border border-slate-200/80 box-border text-left">

            {/* Header: Web Dev Highlights */}
            <header className="border-b-2 border-[#16a34a] pb-3 mb-3 text-left">
              <div className="flex flex-row items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-950 uppercase leading-none">
                    MD. ASHRAFUL ALAM ASHIK
                  </h1>
                  <p className="text-[13.5px] sm:text-[14.5px] font-bold text-[#16a34a] leading-tight">
                    Full-Stack Web Developer & Technical Operations Lead
                  </p>
                  <p className="text-[11px] text-slate-600 font-medium">
                    Next.js 16 · React 19 · TypeScript · Laravel 12 · PostgreSQL / Redis · Technical SEO · n8n
                  </p>
                </div>

                {/* Profile Photo - Formal Passport Size */}
                <img 
                  src={`/${siteConfig.about.aboutImgPath || siteConfig.personal.profileImgPath || 'Passport pic.png'}`} 
                  alt="Ashik" 
                  className="cv-photo w-20 h-24 sm:w-24 sm:h-28 rounded-md object-cover border-2 border-slate-300 shadow-sm flex-shrink-0"
                  onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                />
              </div>
            </header>

            {/* Two-Column Grid: Page 1 */}
            <div className="grid grid-cols-12 gap-4 text-left">

              {/* Left Column (36%) */}
              <aside className="col-span-12 sm:col-span-4 space-y-3 border-r-0 sm:border-r border-slate-200 sm:pr-3.5 text-left">

                {/* Contact */}
                <section>
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#16a34a] border-b border-slate-200 pb-0.5 mb-1.5 flex items-center gap-1">
                    <Phone className="w-3 h-3 text-[#16a34a]" />
                    <span>Contact</span>
                  </h2>
                  <div className="space-y-1 text-slate-700 text-[11px] leading-tight">
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3 h-3 text-[#16a34a] flex-shrink-0" />
                      <a href="tel:+8801737940250" className="hover:text-[#16a34a] font-semibold text-slate-900">+880 1737-940250</a>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Mail className="w-3 h-3 text-[#16a34a] flex-shrink-0" />
                      <a href="mailto:aa.ashik777@gmail.com" className="hover:text-[#16a34a] truncate font-medium text-slate-800">aa.ashik777@gmail.com</a>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <MapPin className="w-3 h-3 text-[#16a34a] flex-shrink-0 mt-0.5" />
                      <span className="text-slate-600 leading-snug">Birgram, Kharna, Shajahanpur, Bogura-5800</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Globe className="w-3 h-3 text-[#16a34a] flex-shrink-0" />
                      <a href="https://ashrafulalamashik.github.io" target="_blank" rel="noreferrer" className="hover:text-[#16a34a] font-medium text-slate-700 truncate">ashrafulalamashik.github.io</a>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Linkedin className="w-3 h-3 text-[#16a34a] flex-shrink-0" />
                      <a href="https://www.linkedin.com/in/ashraful-alam-ashik/" target="_blank" rel="noreferrer" className="hover:text-[#16a34a] font-medium text-slate-700 truncate">in/ashraful-alam-ashik</a>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Github className="w-3 h-3 text-[#16a34a] flex-shrink-0" />
                      <a href="https://github.com/ashrafulalamashik" target="_blank" rel="noreferrer" className="hover:text-[#16a34a] font-medium text-slate-700 truncate">github/ashrafulalamashik</a>
                    </div>
                  </div>
                </section>

                {/* Education */}
                <section>
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#16a34a] border-b border-slate-200 pb-0.5 mb-1.5 flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Education</span>
                  </h2>
                  <div className="space-y-1.5 text-slate-700 text-[11px]">
                    <div>
                      <div className="font-bold text-slate-900 text-[11.5px]">BBA in Management</div>
                      <div className="text-[10px] text-slate-600">Government Sherpur College, Bogura</div>
                      <div className="text-[10px] font-semibold text-[#16a34a]">Expected 2027</div>
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 text-[11.5px]">HSC (Business Studies)</div>
                      <div className="text-[10px] text-slate-600">Bogra Government College</div>
                      <div className="text-[10px] font-medium text-slate-500">2020 | GPA: 4.50</div>
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 text-[11.5px]">SSC (Science)</div>
                      <div className="text-[10px] text-slate-600">Kharna Nadur Pukur Islamiya High School</div>
                      <div className="text-[10px] font-medium text-slate-500">2018 | GPA: 4.22</div>
                    </div>
                  </div>
                </section>

                {/* Languages */}
                <section>
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#16a34a] border-b border-slate-200 pb-0.5 mb-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#16a34a]" />
                    <span>Languages</span>
                  </h2>
                  <div className="space-y-0.5 text-slate-700 text-[11px]">
                    <div><strong className="text-slate-900">Bangla:</strong> Native Proficiency</div>
                    <div><strong className="text-slate-900">English:</strong> Professional Working</div>
                  </div>
                </section>

                {/* Soft Skills */}
                <section>
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#16a34a] border-b border-slate-200 pb-0.5 mb-1">
                    Soft Skills
                  </h2>
                  <ul className="space-y-0.5 text-slate-700 text-[11px] list-disc list-inside">
                    <li>Engineering Leadership</li>
                    <li>Analytical Problem-Solving</li>
                    <li>Fast Learning & Adaptability</li>
                    <li>Process & Workflow Optimization</li>
                    <li>Cross-Functional Collaboration</li>
                    <li>Technical Client Communication</li>
                  </ul>
                </section>

              </aside>

              {/* Right Column (64%) */}
              <main className="col-span-12 sm:col-span-8 space-y-3 text-left">

                {/* Professional Summary - Web Dev Priority */}
                <section className="text-left">
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#16a34a] border-b border-slate-200 pb-0.5 mb-1">
                    Professional Summary
                  </h2>
                  <p className="text-slate-700 leading-normal text-left text-[11.5px]">
                    Results-driven <strong>Full-Stack Web Developer & Technical Operations Lead</strong> with 5+ years of experience architecting high-performance web platforms (Laravel 12, Next.js 16, React 19, TypeScript, PostgreSQL, Redis) and secure cloud server infrastructure. Proven track record in engineering enterprise e-commerce platforms with zero-trust concurrency control, high-concurrency civic-tech systems (600K+ records), Chrome Extensions (Manifest V3), and AI-powered workflow automations (n8n + VAPI.ai). Complementary expertise in Technical SEO optimization and leading 200+ personnel in cross-functional digital operations.
                  </p>
                </section>

                {/* Professional Experience - Web Dev Priority */}
                <section className="text-left">
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#16a34a] border-b border-slate-200 pb-0.5 mb-1.5 flex items-center gap-1">
                    <Code2 className="w-3.5 h-3.5 text-[#16a34a]" />
                    <span>Professional Experience</span>
                  </h2>

                  <div className="space-y-2.5">

                    {/* Job 1: Future Minds Academy */}
                    <div className="space-y-0.5 text-left">
                      <div className="flex justify-between items-baseline">
                        <h3 className="font-bold text-slate-950 text-[12px]">
                          Lead Full-Stack Developer & Operations Manager
                        </h3>
                        <span className="font-bold text-[#16a34a] text-[11px] whitespace-nowrap">2025 – Present</span>
                      </div>
                      <div className="text-[11px] font-semibold text-slate-600 italic">
                        Future Minds Academy · Bogura, Bangladesh
                      </div>
                      <ul className="list-disc list-outside ml-3.5 space-y-0.5 text-slate-700 leading-normal text-[11px] pt-0.5 text-left">
                        <li>Architected and launched <strong className="text-slate-900">Future Shop</strong> — zero-trust multi-vendor e-commerce platform using <strong>Laravel 12 REST API, Next.js 16, Redis caching, and PostgreSQL</strong> with pessimistic inventory locking.</li>
                        <li>Engineered 2 high-concurrency civic-tech platforms for a sitting MP: <strong className="text-slate-900">জনসংযোগ ২৪/৭</strong> and <strong className="text-slate-900">MP-Tracker</strong> (managing a <strong>600,000+ voter database</strong> with real-time analytics).</li>
                        <li>Developed 4 Chrome Extensions (Manifest V3) and deployed Bengali conversational AI voice pipelines (<strong className="text-slate-900">VAPI.ai + n8n automation</strong>).</li>
                        <li>Configured and managed secure cloud server deployments and performance tuning on <strong className="text-slate-900">Hostinger VPS</strong>.</li>
                        <li>Directed cross-functional development lifecycles and digital operations ensuring 98%+ SLA delivery.</li>
                      </ul>
                    </div>

                    {/* Job 2: SEO Expate Bangladesh Ltd. */}
                    <div className="space-y-0.5 text-left">
                      <div className="flex justify-between items-baseline">
                        <h3 className="font-bold text-slate-950 text-[12px]">
                          Web Development & Technical Operations Specialist
                        </h3>
                        <span className="font-semibold text-slate-600 text-[11px] whitespace-nowrap">2023 – 2025</span>
                      </div>
                      <div className="text-[11px] font-semibold text-slate-600 italic">
                        SEO Expate Bangladesh Ltd. · Bogura, Bangladesh
                      </div>
                      
                      {/* Progressive Supporting Roles */}
                      <div className="bg-emerald-50/60 border border-emerald-100 rounded p-1.5 my-1 text-[10px] text-slate-700 text-left">
                        <span className="font-bold text-emerald-800 block mb-0.5">Progressive Roles & Operational Growth:</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-0.5 text-slate-700">
                          <div>• <span className="font-semibold">Assistant Operation</span> <span className="text-slate-500">(Nov 2024 – Nov 2025)</span></div>
                          <div>• <span className="font-semibold">SEO In-Charge</span> <span className="text-slate-500">(May 2024 – Nov 2024)</span></div>
                          <div>• <span className="font-semibold">SEO Team Leader</span> <span className="text-slate-500">(Dec 2023 – May 2024)</span></div>
                          <div>• <span className="font-semibold">SEO Worker</span> <span className="text-slate-500">(Sep 2023 – Dec 2023)</span></div>
                        </div>
                      </div>

                      <ul className="list-disc list-outside ml-3.5 space-y-0.5 text-slate-700 leading-normal text-[11px] text-left">
                        <li>Developed and customized responsive WordPress websites and PHP web solutions for client portfolios.</li>
                        <li>Engineered automated workflow pipelines using <strong className="text-slate-900">n8n</strong> to streamline data ingestion and client reporting.</li>
                        <li>Implemented advanced Technical SEO architectures (Schema markup, Core Web Vitals), driving <strong className="text-slate-900">+140% organic keyword growth</strong>.</li>
                        <li>Managed and supervised <strong className="text-slate-900">200+ team professionals</strong>, enforcing quality assurance and timely delivery.</li>
                      </ul>
                    </div>

                  </div>
                </section>

              </main>

            </div>

          </div>

          {/* ══════════════════════════════════════════════════ */}
          {/* ════════════════════ PAGE 2 ══════════════════════ */}
          {/* ══════════════════════════════════════════════════ */}
          <div className="cv-sheet cv-page-2 w-full bg-white text-slate-900 rounded-sm shadow-2xl p-6 sm:p-8 border border-slate-200/80 box-border text-left">

            {/* Page 2 Top Header */}
            <header className="border-b-2 border-[#16a34a] pb-2 mb-3 flex justify-between items-end text-left">
              <div>
                <h2 className="text-base sm:text-lg font-black tracking-tight text-slate-950 uppercase leading-none">
                  MD. ASHRAFUL ALAM ASHIK
                </h2>
                <p className="text-[11px] font-bold text-[#16a34a]">
                  Curriculum Vitae · Page 2
                </p>
              </div>
              <div className="text-[10px] text-slate-500 text-right">
                Email: aa.ashik777@gmail.com | Phone: +880 1737-940250
              </div>
            </header>

            {/* Two-Column Grid: Page 2 */}
            <div className="grid grid-cols-12 gap-4 text-left">

              {/* Left Column (36%) */}
              <aside className="col-span-12 sm:col-span-4 space-y-3 border-r-0 sm:border-r border-slate-200 sm:pr-3.5 text-left">

                {/* Technical Skills Matrix - Web Dev on TOP */}
                <section>
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#16a34a] border-b border-slate-200 pb-0.5 mb-1.5 flex items-center gap-1">
                    <Layers className="w-3 h-3 text-[#16a34a]" />
                    <span>Technical Skills</span>
                  </h2>
                  
                  <div className="space-y-1.5 text-slate-700 text-[11px]">
                    <div>
                      <div className="font-bold text-emerald-800 text-[11px]">Modern Full-Stack:</div>
                      <p className="leading-snug text-slate-600 text-[10.5px]">Next.js 16 (App Router), React 19, TypeScript, Laravel 12, Tailwind CSS, Node.js, REST & GraphQL APIs, Git.</p>
                    </div>

                    <div>
                      <div className="font-bold text-emerald-800 text-[11px]">Databases & Cloud VPS:</div>
                      <p className="leading-snug text-slate-600 text-[10.5px]">PostgreSQL, MySQL, Redis Caching, SQLite, Hostinger VPS, Linux, OWASP Security Standards.</p>
                    </div>

                    <div>
                      <div className="font-bold text-emerald-800 text-[11px]">WordPress & Automation:</div>
                      <p className="leading-snug text-slate-600 text-[10.5px]">WordPress Customization, PHP Workflows, n8n Automation, Landing Page Optimization, AI Prompt Engineering.</p>
                    </div>

                    <div>
                      <div className="font-bold text-emerald-800 text-[11px]">Technical SEO & Analytics:</div>
                      <p className="leading-snug text-slate-600 text-[10.5px]">Schema Markup (JSON-LD), Core Web Vitals, GSC, GA4, Ahrefs, SEMrush, Screaming Frog Audits.</p>
                    </div>
                  </div>
                </section>

                {/* Personal Details - Clean Align Grid */}
                <section>
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#16a34a] border-b border-slate-200 pb-0.5 mb-1.5 flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    <span>Personal Details</span>
                  </h2>
                  <div className="space-y-1 text-[10.5px] text-slate-700">
                    <div className="grid grid-cols-[85px_1fr] items-baseline">
                      <span className="text-slate-500 font-medium">Father's Name:</span>
                      <span className="font-semibold text-slate-900">Md. Nozmul Haque</span>
                    </div>
                    <div className="grid grid-cols-[85px_1fr] items-baseline">
                      <span className="text-slate-500 font-medium">Mother's Name:</span>
                      <span className="font-semibold text-slate-900">Mst. Anowara Begum</span>
                    </div>
                    <div className="grid grid-cols-[85px_1fr] items-baseline">
                      <span className="text-slate-500 font-medium">Date of Birth:</span>
                      <span className="font-semibold text-slate-900">01 January 2003</span>
                    </div>
                    <div className="grid grid-cols-[85px_1fr] items-baseline">
                      <span className="text-slate-500 font-medium">Marital Status:</span>
                      <span className="font-semibold text-slate-900">Married</span>
                    </div>
                    <div className="grid grid-cols-[85px_1fr] items-baseline">
                      <span className="text-slate-500 font-medium">Spouse Name:</span>
                      <span className="font-semibold text-slate-900">Mst Tanjila Khatun</span>
                    </div>
                    <div className="grid grid-cols-[85px_1fr] items-baseline">
                      <span className="text-slate-500 font-medium">Religion:</span>
                      <span className="font-semibold text-slate-900">Islam</span>
                    </div>
                    <div className="grid grid-cols-[85px_1fr] items-baseline">
                      <span className="text-slate-500 font-medium">Nationality:</span>
                      <span className="font-semibold text-slate-900">Bangladeshi</span>
                    </div>
                    <div className="grid grid-cols-[85px_1fr] items-baseline">
                      <span className="text-slate-500 font-medium">Blood Group:</span>
                      <span className="font-bold text-[#16a34a]">O+ (Positive)</span>
                    </div>
                    <div className="grid grid-cols-[85px_1fr] items-baseline">
                      <span className="text-slate-500 font-medium">Home District:</span>
                      <span className="font-semibold text-slate-900">Bogura</span>
                    </div>
                  </div>
                </section>

              </aside>

              {/* Right Column (64%) */}
              <main className="col-span-12 sm:col-span-8 space-y-3 text-left">

                {/* Core Competencies - Web Dev Priority */}
                <section className="text-left">
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#16a34a] border-b border-slate-200 pb-0.5 mb-1">
                    Core Competencies
                  </h2>
                  
                  <div className="space-y-1 text-slate-700 text-[11px] leading-normal">
                    <div>
                      <span className="font-bold text-slate-900">Full-Stack Web Architecture: </span>
                      <span>Next.js & Laravel development, REST API design, database modeling & indexing, Redis caching, micro-interactions, responsive UI/UX, and OWASP security standards.</span>
                    </div>

                    <div>
                      <span className="font-bold text-slate-900">Workflow Automation & AI Integration: </span>
                      <span>n8n automated pipelines, Chrome Extensions (Manifest V3), AI prompt engineering, VAPI.ai conversational voice agents, and third-party API webhooks.</span>
                    </div>

                    <div>
                      <span className="font-bold text-slate-900">Technical SEO & Digital Operations: </span>
                      <span>Core Web Vitals speed optimization, Schema markup, technical audits, multi-branch operations management, and team leadership (200+ professionals).</span>
                    </div>
                  </div>
                </section>

                {/* Training & Certifications - Web Dev Priority */}
                <section className="text-left">
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#16a34a] border-b border-slate-200 pb-0.5 mb-1 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" />
                    <span>Training & Certifications</span>
                  </h2>

                  <div className="space-y-1 text-[11px]">
                    <div className="flex justify-between items-start bg-slate-50 border border-slate-200/80 rounded px-2.5 py-1">
                      <div>
                        <div className="font-bold text-slate-900">Website Design & WordPress Customization</div>
                        <div className="text-[10px] text-slate-600">Institute of Technical & ITIT</div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-600 bg-slate-200/60 px-1.5 py-0.5 rounded">2024</span>
                    </div>

                    <div className="flex justify-between items-start bg-slate-50 border border-slate-200/80 rounded px-2.5 py-1">
                      <div>
                        <div className="font-bold text-slate-900">Search Engine Optimization (SEO)</div>
                        <div className="text-[10px] text-slate-600">SEO Expate Bangladesh Ltd.</div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-600 bg-slate-200/60 px-1.5 py-0.5 rounded">2023</span>
                    </div>

                    <div className="flex justify-between items-start bg-slate-50 border border-slate-200/80 rounded px-2.5 py-1">
                      <div>
                        <div className="font-bold text-slate-900">Leadership & Team Management</div>
                        <div className="text-[10px] text-slate-600">SEO Expate Bangladesh Ltd.</div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-600 bg-slate-200/60 px-1.5 py-0.5 rounded">2024</span>
                    </div>

                    <div className="flex justify-between items-start bg-slate-50 border border-slate-200/80 rounded px-2.5 py-1">
                      <div>
                        <div className="font-bold text-slate-900">Computer Office Application</div>
                        <div className="text-[10px] text-slate-600">Institute of Technical & ITIT</div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-600 bg-slate-200/60 px-1.5 py-0.5 rounded">Jan – Jun 2019</span>
                    </div>
                  </div>
                </section>

                {/* Earlier Experience */}
                <section className="text-left">
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#16a34a] border-b border-slate-200 pb-0.5 mb-1">
                    Earlier Experience
                  </h2>
                  <div className="space-y-0.5 text-[11px]">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-bold text-slate-950">Computer Operator & Office Assistant</h4>
                      <span className="text-slate-500 text-[10px] font-medium">2020 – 2022</span>
                    </div>
                    <div className="text-[10.5px] text-slate-600 italic">Chanchal Computer & Photocopy · Bogura</div>
                    <p className="text-slate-700 leading-snug text-[10.5px]">
                      Handled online service applications, typed official documents in Bangla & English with accuracy, and managed document archiving workflows.
                    </p>
                  </div>
                </section>

                {/* Declaration & Signature */}
                <section className="pt-2 border-t border-slate-200 text-left">
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 mb-0.5">
                    Declaration
                  </h2>
                  <p className="text-[10px] text-slate-600 italic leading-snug mb-2">
                    I hereby declare that all information provided above is true and accurate to the best of my knowledge.
                  </p>

                  <div className="flex justify-end items-end pt-1">
                    <div className="text-right">
                      <div className="text-[12px] font-bold text-slate-950 font-serif">Md. Ashraful Alam Ashik</div>
                      <div className="text-[9.5px] text-slate-500">Authorized Signature</div>
                    </div>
                  </div>
                </section>

              </main>

            </div>

          </div>

        </div>
      </main>

      {/* Mobile Bottom Bar */}
      <div className="no-print sm:hidden fixed bottom-4 left-4 right-4 z-40 bg-slate-900/95 backdrop-blur-md border border-slate-700 p-2.5 rounded-xl shadow-2xl flex items-center justify-between gap-2">
        <Link to="/" className="text-xs font-medium text-slate-300 px-3 py-2">Back</Link>
        <div className="flex items-center gap-2">
          <button onClick={handlePrint} className="text-xs font-medium px-3 py-2 bg-slate-800 rounded-lg text-white cursor-pointer">Print</button>
          <button onClick={handleDownloadPdf} className="text-xs font-bold px-4 py-2 bg-[#16a34a] text-white rounded-lg flex items-center gap-1.5 cursor-pointer"><Download className="w-3.5 h-3.5" /> Download</button>
        </div>
      </div>
    </div>
  );
}
