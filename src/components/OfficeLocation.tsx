import { forwardRef, useState, useEffect } from 'react';
import { 
  MapPin, 
  Navigation, 
  Mail, 
  MessageCircle, 
  ExternalLink, 
  Building2, 
  Clock, 
  ShieldCheck, 
  Search,
  Copy,
  Check,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import siteConfig from '../config/siteConfig';

export interface OfficeLocationProps {
  id?: string;
  className?: string;
}

export const OfficeLocation = forwardRef<HTMLElement, OfficeLocationProps>(
  ({ id = 'contact', className = '' }, ref) => {
    const { personal } = siteConfig;
    const kgmid = '/g/11y9rj8dcb';
    const googleSearchUrl = `https://www.google.com/search?kgmid=${kgmid}&q=Md+Ashraful+Alam+Ashik`;
    const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=Md+Ashraful+Alam+Ashik,+Bogura,+Bangladesh';
    const embedMapUrl = 'https://maps.google.com/maps?q=Md%20Ashraful%20Alam%20Ashik,%20Bogura&t=&z=15&ie=UTF8&iwloc=&output=embed';

    const [copiedAddress, setCopiedAddress] = useState(false);
    const [iframeLoaded, setIframeLoaded] = useState(false);

    // Direct Inquiry Form state
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      service: 'Full-Stack Web Architecture',
      budget: '$500 – $1,500',
      message: ''
    });
    const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [formFeedback, setFormFeedback] = useState('');
    const [dhakaTime, setDhakaTime] = useState<string>(() =>
      new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Dhaka',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(new Date())
    );

    useEffect(() => {
      const updateClock = () => {
        setDhakaTime(
          new Intl.DateTimeFormat('en-US', {
            timeZone: 'Asia/Dhaka',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }).format(new Date())
        );
      };
      const timer = setInterval(updateClock, 30000);
      return () => clearInterval(timer);
    }, []);

    useEffect(() => {
      const handlePrefill = (e: Event) => {
        const detail = (e as CustomEvent<{ service?: string; budget?: string; message?: string }>).detail;
        if (!detail) return;
        setFormData((prev) => ({
          ...prev,
          service: detail.service || prev.service,
          budget: detail.budget || prev.budget,
          message: detail.message || prev.message,
        }));
      };
      window.addEventListener('prefill-project-inquiry', handlePrefill);
      return () => window.removeEventListener('prefill-project-inquiry', handlePrefill);
    }, []);

    const verifiedName = 'Md Ashraful Alam Ashik';
    const streetAddress = 'Birgram, Kharna, Shajahanpur, Bogura-5800';
    const fullAddress = `${streetAddress}, Rajshahi, Bangladesh`;
    const email = 'aa.ashik777@gmail.com';
    const phone = personal.phone || '+8801737940250';
    const secondaryPhone = (personal as { secondaryPhone?: string }).secondaryPhone || '+880 1724-536134';
    const whatsappUrl = personal.whatsapp || 'https://wa.me/8801737940250';

    const handleCopyAddress = () => {
      navigator.clipboard.writeText(fullAddress);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    };

    const handleInquirySubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
        setFormStatus('error');
        setFormFeedback('Please fill in your name, email, and project details.');
        return;
      }

      setFormStatus('submitting');
      setFormFeedback('');

      try {
        const res = await fetch('https://formsubmit.co/ajax/aa.ashik777@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            _subject: `New Portfolio Inquiry: ${formData.service} (${formData.budget})`,
            service: formData.service,
            budget: formData.budget,
            message: formData.message
          })
        });

        if (res.ok) {
          setFormStatus('success');
          setFormFeedback('Thank you! Your inquiry has been sent. I will reply within 24 hours.');
          setFormData({
            name: '',
            email: '',
            service: 'Full-Stack Web Architecture',
            budget: '$500 – $1,500',
            message: ''
          });
        } else {
          throw new Error('Submission failed');
        }
      } catch {
        setFormStatus('error');
        setFormFeedback('Direct form service is currently unavailable. Please send via WhatsApp or Email below.');
      }
    };

    const handleSendViaWhatsApp = () => {
      const text = `Hello Ashik,%0A*Name:* ${encodeURIComponent(formData.name || 'Client')}%0A*Email:* ${encodeURIComponent(formData.email || 'N/A')}%0A*Service:* ${encodeURIComponent(formData.service)}%0A*Budget:* ${encodeURIComponent(formData.budget)}%0A*Details:* ${encodeURIComponent(formData.message || 'Interested in working together.')}`;
      window.open(`${whatsappUrl}?text=${text}`, '_blank', 'noopener,noreferrer');
    };

    return (
      <section 
        ref={ref} 
        id={id} 
        className={`min-h-screen flex items-center py-20 sm:py-32 px-4 sm:px-6 lg:px-8 relative bg-[#0A0A0A] ${className}`}
      >
        {/* Section Watermark */}
        <span className="watermark top-1/2 left-0 -translate-y-1/2 -translate-x-1/4 select-none pointer-events-none">
          10
        </span>

        <div className="office-location-content max-w-6xl mx-auto w-full relative z-10">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block px-4 py-1.5 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full text-[#22C55E] text-sm font-medium mb-4">
              Get in Touch & Visit
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">
              Contact & Office Location
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto">
              Verified Google Business Profile & headquarters based in Bogura, Bangladesh. Available for remote enterprise partnerships and in-person consultations.
            </p>
          </div>

          {/* Two-Column Grid: NAP Details (Left) + Interactive Map (Right) */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: NAP Cards & Verified Credentials */}
            <div className="lg:col-span-5 min-w-0 space-y-4 sm:space-y-6">
              {/* Verified Knowledge Graph Entity Badge Card */}
              <div className="bg-gradient-to-br from-[#141414] to-[#0A0A0A] border border-[#262626] rounded-2xl p-5 sm:p-6 hover:border-[#22C55E]/40 transition-all shadow-xl shadow-black/40">
                <div className="flex items-center gap-3.5 mb-3.5">
                  <div className="w-11 h-11 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-xl flex items-center justify-center text-[#22C55E] flex-shrink-0">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-white text-base">Google Verified Entity</h3>
                      <span className="px-2 py-0.5 rounded-full bg-[#22C55E]/15 border border-[#22C55E]/40 text-[#22C55E] text-[11px] font-mono font-semibold">
                        GMB Active
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5 font-mono">
                      Knowledge Graph: <span className="text-[#22C55E] font-semibold">{kgmid}</span>
                    </p>
                  </div>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                  Officially recognized and indexed in the Google Knowledge Graph as an independent Software Engineering & Operations management entity.
                </p>
                <a
                  href={googleSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#22C55E] hover:text-[#16A34A] transition-colors group"
                >
                  <Search size={14} className="group-hover:scale-110 transition-transform" />
                  <span>View Google Knowledge Panel & Search Card</span>
                  <ExternalLink size={12} />
                </a>
              </div>

              {/* NAP Information Card */}
              <div className="bg-gradient-to-br from-[#141414]/90 to-[#0A0A0A]/90 border border-[#262626] rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl shadow-black/30">
                {/* Name & Title */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#22C55E] flex-shrink-0 mt-0.5">
                    <Building2 size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Entity / Principal</h4>
                    <p className="text-white text-sm font-semibold">{verifiedName}</p>
                    <p className="text-xs text-zinc-400">{personal.role || 'Full-Stack Engineer & Operations Manager'}</p>
                  </div>
                </div>

                {/* Physical Location / Address */}
                <div className="flex items-start gap-3.5 pt-3.5 border-t border-[#262626]">
                  <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#22C55E] flex-shrink-0 mt-0.5">
                    <MapPin size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Office Address</h4>
                      <button
                        onClick={handleCopyAddress}
                        className="text-[11px] text-zinc-400 hover:text-[#22C55E] flex items-center gap-1 transition-colors px-1.5 py-0.5 rounded hover:bg-zinc-800"
                        title="Copy full address to clipboard"
                      >
                        {copiedAddress ? (
                          <>
                            <Check size={12} className="text-[#22C55E]" />
                            <span className="text-[#22C55E]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={12} />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-zinc-200 text-sm font-medium leading-snug">{streetAddress}</p>
                    <p className="text-xs text-zinc-400 mt-0.5">Bogura, Rajshahi, Bangladesh (Postal: 5800)</p>
                  </div>
                </div>

                {/* Communication Channels */}
                <div className="grid sm:grid-cols-2 gap-3.5 pt-3.5 border-t border-[#262626]">
                  <div>
                    <h4 className="text-xs text-zinc-500 uppercase tracking-wider font-semibold flex items-center gap-1.5 mb-1">
                      <Phone size={13} className="text-[#22C55E]" /> Phone & WhatsApp
                    </h4>
                    <div className="space-y-1">
                      <a 
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-200 hover:text-[#22C55E] text-sm font-medium transition-colors block"
                      >
                        {phone}
                      </a>
                      {secondaryPhone && (
                        <a 
                          href={`tel:${secondaryPhone.replace(/[\s-]/g, '')}`}
                          className="text-zinc-200 hover:text-[#22C55E] text-sm font-medium transition-colors block"
                        >
                          {secondaryPhone}
                        </a>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs text-zinc-500 uppercase tracking-wider font-semibold flex items-center gap-1.5 mb-1">
                      <Mail size={13} className="text-[#22C55E]" /> Direct Email
                    </h4>
                    <a 
                      href={`mailto:${email}`}
                      className="text-zinc-200 hover:text-[#22C55E] text-sm font-medium transition-colors break-all block"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                {/* Availability / Operating Hours */}
                <div className="flex items-start gap-3.5 pt-3.5 border-t border-[#262626]">
                  <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#22C55E] flex-shrink-0 mt-0.5">
                    <Clock size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Consultation Hours</h4>
                    <p className="text-zinc-300 text-sm">Mon – Sat: 9:00 AM – 8:00 PM (GMT+6)</p>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-xs text-emerald-400 font-medium flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse"></span>
                        24/7 Digital Operations
                      </span>
                      <span className="text-[11px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-300 px-2 py-0.5 rounded-md max-w-full">
                        Local: {dhakaTime} GMT+6
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:flex-1 px-5 py-3.5 bg-gradient-to-r from-[#22C55E] to-[#16A34A] hover:brightness-110 text-white rounded-xl font-medium text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-[#22C55E]/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <MessageCircle size={17} />
                  <span>Message on WhatsApp</span>
                </a>
                <a
                  href={`mailto:${email}`}
                  className="w-full sm:w-auto px-5 py-3.5 bg-[#141414] border border-[#262626] hover:border-[#22C55E]/50 text-zinc-200 hover:text-white rounded-xl font-medium text-sm flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Mail size={17} />
                  <span>Send Email</span>
                </a>
              </div>
            </div>

            {/* Right Column: High-Precision Dark Mode Interactive Map Container */}
            <div className="lg:col-span-7 min-w-0 flex flex-col space-y-4">
              <div className="bg-gradient-to-br from-[#141414] to-[#0A0A0A] border border-[#262626] rounded-2xl p-4 sm:p-5 shadow-2xl shadow-black/50 hover:border-zinc-700 transition-all">
                {/* Map Header Status Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-[#262626] text-xs text-zinc-400">
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22C55E]"></span>
                    </span>
                    <span className="font-semibold text-white">Google Maps Live Location</span>
                    <span className="hidden sm:inline text-zinc-500">• Bogura (24.8465° N, 89.3777° E)</span>
                  </div>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-zinc-800/80 border border-zinc-700/60 text-zinc-300 font-mono">
                    GMB / Knowledge Graph
                  </span>
                </div>

                {/* Reserved Aspect Ratio Container for Zero CLS */}
                <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9] min-h-[340px] max-h-[480px] rounded-xl overflow-hidden border border-[#262626] bg-[#0A0A0A]">
                  {/* Pre-render Skeleton to prevent layout jumping */}
                  <div 
                    className={`absolute inset-0 bg-zinc-900/70 animate-pulse flex flex-col items-center justify-center gap-3 text-zinc-500 z-0 pointer-events-none transition-opacity duration-700 ${
                      iframeLoaded ? 'opacity-0' : 'opacity-100'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/30 flex items-center justify-center text-[#22C55E] animate-bounce">
                      <MapPin size={24} />
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-mono text-zinc-300 font-medium">Loading Verified Office Location...</p>
                      <p className="text-[11px] text-zinc-500 mt-0.5">Bogura, Rajshahi, Bangladesh</p>
                    </div>
                  </div>

                  {/* Lazy-Loaded Google Map Iframe */}
                  <iframe
                    src={embedMapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    onLoad={() => setIframeLoaded(true)}
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Google Maps Office Location - Md Ashraful Alam Ashik"
                    className={`w-full h-full border-0 relative z-10 transition-opacity duration-500 ${
                      iframeLoaded ? 'opacity-100' : 'opacity-85'
                    }`}
                  />
                </div>

                {/* Map Footer Action Strip */}
                <div className="mt-4 pt-3.5 border-t border-[#262626] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-zinc-400 flex items-center gap-1.5">
                    <MapPin size={14} className="text-[#22C55E] flex-shrink-0" />
                    <span>Birgram, Kharna, Shajahanpur, Bogura-5800</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-800 hover:bg-[#22C55E] text-zinc-200 hover:text-black text-xs font-semibold border border-zinc-700 transition-all hover:scale-105 active:scale-95"
                    >
                      <Navigation size={13} />
                      <span>Get Directions</span>
                    </a>
                    <a
                      href={googleSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 hover:text-white text-xs font-semibold border border-zinc-700 transition-all hover:scale-105 active:scale-95"
                    >
                      <ExternalLink size={13} />
                      <span>View on Google</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Project Inquiry Form */}
          <div id="direct-inquiry-form" className="mt-10 sm:mt-12 bg-gradient-to-br from-[#141414] to-[#0A0A0A] border border-[#262626] rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#262626]">
              <div>
                <span className="inline-block px-3 py-1 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full text-[#22C55E] text-xs font-medium mb-2">
                  Direct Project Inquiry
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Send a Message or Request a Quote
                </h3>
                <p className="text-zinc-400 text-sm mt-1">
                  Share your project requirements and get a tailored technical proposal within 24 hours.
                </p>
              </div>
              <div className="text-xs text-zinc-400 font-mono bg-zinc-900/80 border border-zinc-800 px-3.5 py-2 rounded-lg self-start md:self-center">
                Response time: &lt; 24 hrs (GMT+6)
              </div>
            </div>

            <form onSubmit={handleInquirySubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label htmlFor="inquiry-name" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full rounded-xl bg-zinc-900/90 border border-zinc-800 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-[#22C55E] transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="inquiry-email" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full rounded-xl bg-zinc-900/90 border border-zinc-800 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-[#22C55E] transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="inquiry-service" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                    Service Needed
                  </label>
                  <select
                    id="inquiry-service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full rounded-xl bg-zinc-900/90 border border-zinc-800 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#22C55E] transition-colors cursor-pointer"
                  >
                    <option value="Full-Stack Web Architecture">Full-Stack Web Architecture</option>
                    <option value="AI Model Training & Prompt Evaluation">AI Model Training &amp; Evaluation</option>
                    <option value="DevSecOps & Security Audits">DevSecOps &amp; Security Audits</option>
                    <option value="System Automation & API Design">System Automation &amp; APIs</option>
                    <option value="SEO & WordPress Customization">SEO &amp; WordPress Optimization</option>
                    <option value="Custom Chrome Extension">Custom Chrome Extension</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="inquiry-budget" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                    Estimated Budget
                  </label>
                  <select
                    id="inquiry-budget"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full rounded-xl bg-zinc-900/90 border border-zinc-800 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#22C55E] transition-colors cursor-pointer"
                  >
                    <option value="Under $500">Under $500</option>
                    <option value="$500 – $1,500">$500 – $1,500</option>
                    <option value="$1,500 – $3,500">$1,500 – $3,500</option>
                    <option value="$3,500+ Enterprise">$3,500+ Enterprise</option>
                    <option value="Monthly Retainer">Monthly Retainer</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="inquiry-message" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                  Project Brief / Message *
                </label>
                <textarea
                  id="inquiry-message"
                  rows={3}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your goals, timeline, and key features..."
                  className="w-full rounded-xl bg-zinc-900/90 border border-zinc-800 px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-[#22C55E] transition-colors resize-y"
                />
              </div>

              {formFeedback && (
                <div
                  className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm border ${
                    formStatus === 'success'
                      ? 'bg-[#22C55E]/10 border-[#22C55E]/40 text-[#22C55E]'
                      : 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                  }`}
                >
                  {formStatus === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                  <span>{formFeedback}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="px-6 py-3.5 bg-gradient-to-r from-[#22C55E] to-[#16A34A] hover:brightness-110 disabled:opacity-60 text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#22C55E]/20 transition-all cursor-pointer"
                >
                  <Send size={16} />
                  <span>{formStatus === 'submitting' ? 'Sending Inquiry...' : 'Send Inquiry by Email'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSendViaWhatsApp}
                  className="px-6 py-3.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-[#22C55E] border border-zinc-700/80 hover:border-[#22C55E]/50 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <MessageCircle size={16} />
                  <span>Send Details on WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    );
  }
);

OfficeLocation.displayName = 'OfficeLocation';

export default OfficeLocation;
