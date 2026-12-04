import { useEffect, useRef, useState, useCallback, lazy, Suspense } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Globe, 
  Zap, 
  RefreshCw, 
  Settings, 
  Check, 
  ArrowUpRight,
  ArrowUp,
  MessageCircle, 
  Linkedin,
  Menu,
  X,

  Briefcase,
  Calendar,
  MapPin,
  GraduationCap,
  ExternalLink,
  Target,
  BarChart3,
  Layers,
  Medal,
  Code,
  Cpu,
  Github,
  Image as ImageIcon,
  BookOpen,
  Facebook,
  Twitter,
  Youtube,
  Instagram,
  Send,
  FileText,
  Search
} from 'lucide-react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselPrevious, 
  CarouselNext,
  type CarouselApi
} from './components/ui/carousel';
import siteConfig from './config/siteConfig';
import ProjectPreviewModal from './components/ProjectPreviewModal';
import ScreenshotModal from './components/ScreenshotModal';
import OfficeLocation from './components/OfficeLocation';

// Lazy-load page and heavy interactive components for better initial load performance
const FloatingAiWidget = lazy(() => import('./components/FloatingAiWidget'));
const CommandPalette = lazy(() => import('./components/CommandPalette'));
const ProjectEstimator = lazy(() => import('./components/ProjectEstimator'));
const SEOProposal = lazy(() => import('./pages/SEOProposal'));
const CaseStudyDetail = lazy(() => import('./pages/CaseStudyDetail'));
const Admin = lazy(() => import('./pages/Admin'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const AllProjects = lazy(() => import('./pages/AllProjects'));
const AllCaseStudies = lazy(() => import('./pages/AllCaseStudies'));
const CVPage = lazy(() => import('./pages/CVPage'));

gsap.registerPlugin(ScrollTrigger);

const CACHE_BUSTER = Date.now();

const renderSocialIcon = (iconName: string) => {
  const name = (iconName || '').toLowerCase();
  switch (name) {
    case 'messagecircle':
    case 'whatsapp':
      return <MessageCircle size={20} />;
    case 'linkedin':
      return <Linkedin size={20} />;
    case 'github':
      return <Github size={20} />;
    case 'facebook':
      return <Facebook size={20} />;
    case 'twitter':
    case 'x':
      return <Twitter size={20} />;
    case 'youtube':
      return <Youtube size={20} />;
    case 'instagram':
      return <Instagram size={20} />;
    case 'telegram':
    case 'send':
      return <Send size={20} />;
    case 'google':
    case 'maps':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      );
    default:
      return <Globe size={20} />;
  }
};

const renderCategoryIcon = (iconName: string) => {
  const name = (iconName || '').toLowerCase();
  switch (name) {
    case 'target':
      return <Target className="text-[#22C55E]" size={20} />;
    case 'globe':
      return <Globe className="text-[#22C55E]" size={20} />;
    case 'code':
      return <Code className="text-[#22C55E]" size={20} />;
    case 'barchart3':
    case 'analytics':
      return <BarChart3 className="text-[#22C55E]" size={20} />;
    case 'layers':
      return <Layers className="text-[#22C55E]" size={20} />;
    default:
      return <Cpu className="text-[#22C55E]" size={20} />;
  }
};

// Particle Component
function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    opacity: number;
  }>>([]);
  const animationRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Responsive particle count: fewer on mobile for performance
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile 
      ? Math.min(20, Math.floor(window.innerWidth / 40))
      : Math.min(50, Math.floor(window.innerWidth / 30));
    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.2
    }));

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let frameCount = 0;
    const animate = () => {
      frameCount++;
      if (frameCount % 2 === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particlesRef.current.forEach((particle, i) => {
          if (i % 5 === 0) {
            const dx = mouseRef.current.x - particle.x;
            const dy = mouseRef.current.y - particle.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
              particle.vx -= dx * 0.0001;
              particle.vy -= dy * 0.0001;
            }
          }

          particle.x += particle.vx;
          particle.y += particle.vy;

          if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(34, 197, 94, ${particle.opacity})`;
          ctx.fill();
        });

        for (let i = 0; i < particlesRef.current.length; i += 2) {
          for (let j = i + 1; j < particlesRef.current.length; j += 2) {
            const dx = particlesRef.current[i].x - particlesRef.current[j].x;
            const dy = particlesRef.current[i].y - particlesRef.current[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 100) {
              ctx.beginPath();
              ctx.moveTo(particlesRef.current[i].x, particlesRef.current[i].y);
              ctx.lineTo(particlesRef.current[j].x, particlesRef.current[j].y);
              ctx.strokeStyle = `rgba(34, 197, 94, ${0.1 * (1 - dist / 100)})`;
              ctx.stroke();
            }
          }
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.6 }}
    />
  );
}

// Animated Gradient Orbs
function GradientOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="orb orb-1 absolute w-[600px] h-[600px] rounded-full bg-gradient-to-r from-[#22C55E]/20 to-transparent blur-[100px] -top-48 -left-48 animate-float-slow" />
      <div className="orb orb-2 absolute w-[500px] h-[500px] rounded-full bg-gradient-to-l from-[#22C55E]/15 to-transparent blur-[80px] top-1/3 -right-32 animate-float-medium" />
      <div className="orb orb-3 absolute w-[400px] h-[400px] rounded-full bg-gradient-to-t from-[#22C55E]/10 to-transparent blur-[60px] bottom-1/4 left-1/4 animate-float-fast" />
      <div className="orb orb-4 absolute w-[300px] h-[300px] rounded-full bg-gradient-to-br from-[#22C55E]/25 to-transparent blur-[70px] bottom-0 right-1/4 animate-pulse-slow" />
    </div>
  );
}

// Typewriter Effect Component
function TypewriterText({ texts }: { texts: string[] }) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Reset index safely if texts list shrinks or changes
  useEffect(() => {
    if (texts && currentTextIndex >= texts.length) {
      setCurrentTextIndex(0);
      setCurrentText('');
      setIsDeleting(false);
    }
  }, [texts, currentTextIndex]);

  useEffect(() => {
    if (!texts || texts.length === 0) {
      setCurrentText('');
      return;
    }

    const safeIndex = currentTextIndex < texts.length ? currentTextIndex : 0;
    const fullText = texts[safeIndex] || '';

    // If typing is completed, pause for 2 seconds and switch to deleting
    if (!isDeleting && currentText === fullText) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }
    
    // If deleting is completed, switch to typing the next word
    if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentTextIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    // Schedule next character update
    const timeout = setTimeout(() => {
      setCurrentText((prev) => {
        if (isDeleting) {
          return prev.slice(0, -1);
        } else {
          if (prev.length >= fullText.length) return fullText;
          return fullText.slice(0, prev.length + 1);
        }
      });
    }, isDeleting ? 40 : 80);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentTextIndex, texts]);

  return (
    <span className="text-[#22C55E]">
      {currentText}
      <span className="animate-blink">|</span>
    </span>
  );
}

// Floating Stats Component
function FloatingStats() {
  const quickStats = siteConfig.about.quickStats;
  return (
    <div className="space-y-4 overflow-hidden relative w-full -mx-4 sm:-mx-0 px-4 sm:px-0">
      
      {/* Row 1: Right to Left */}
      <div className="flex w-max animate-marquee">
        <div className="flex">
          {quickStats.slice(0, 6).map((stat, idx) => (
            <div key={idx} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 hover:border-[#22C55E]/30 transition-colors flex-shrink-0 w-[160px] sm:w-[200px] mx-2 shadow-lg shadow-[#22C55E]/5 cursor-default text-center">
              <div className="text-[#22C55E] text-xl sm:text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-zinc-400 text-xs sm:text-sm whitespace-nowrap">{stat.label}</div>
            </div>
          ))}
        </div>
        <div className="flex">
          {quickStats.slice(0, 6).map((stat, idx) => (
            <div key={`dup-${idx}`} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 hover:border-[#22C55E]/30 transition-colors flex-shrink-0 w-[160px] sm:w-[200px] mx-2 shadow-lg shadow-[#22C55E]/5 cursor-default text-center">
              <div className="text-[#22C55E] text-xl sm:text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-zinc-400 text-xs sm:text-sm whitespace-nowrap">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Left to Right */}
      <div className="flex w-max animate-marquee-reverse">
        <div className="flex">
          {quickStats.slice(6, 12).map((stat, idx) => (
            <div key={idx} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 hover:border-[#22C55E]/30 transition-colors flex-shrink-0 w-[160px] sm:w-[200px] mx-2 shadow-lg shadow-[#22C55E]/5 cursor-default text-center">
              <div className="text-[#22C55E] text-xl sm:text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-zinc-400 text-xs sm:text-sm whitespace-nowrap">{stat.label}</div>
            </div>
          ))}
        </div>
        <div className="flex">
          {quickStats.slice(6, 12).map((stat, idx) => (
            <div key={`dup2-${idx}`} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 hover:border-[#22C55E]/30 transition-colors flex-shrink-0 w-[160px] sm:w-[200px] mx-2 shadow-lg shadow-[#22C55E]/5 cursor-default text-center">
              <div className="text-[#22C55E] text-xl sm:text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-zinc-400 text-xs sm:text-sm whitespace-nowrap">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Main Home Component
function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCertImage, setActiveCertImage] = useState<string | null>(null);
  const [emblaApi, setEmblaApi] = useState<CarouselApi | null>(null);
  const [previewData, setPreviewData] = useState<{isOpen: boolean, url: string, title: string}>({isOpen: false, url: '', title: ''});
  const [screenshotData, setScreenshotData] = useState<{isOpen: boolean, images: string[], title: string}>({isOpen: false, images: [], title: ''});
  const [activeSection, setActiveSection] = useState<string>('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    if (siteConfig.siteIdentity?.title) {
      document.title = siteConfig.siteIdentity.title;
    }

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const sectionIds = ['about', 'experience', 'projects', 'services', 'case-studies', 'certifications', 'skills', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 3000); // Auto-scroll every 3 seconds
    
    return () => clearInterval(interval);
  }, [emblaApi]);
  const mainRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const caseStudiesRef = useRef<HTMLDivElement>(null);
  const certificationsRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const whyRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline();
      heroTl
        .fromTo('.hero-image-container',
          { opacity: 0, scale: 0.8, rotateY: -30 },
          { opacity: 1, scale: 1, rotateY: 0, duration: 1, ease: 'back.out(1.7)' }
        )
        .fromTo('.hero-heading',
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
          '-=0.5'
        )
        .fromTo('.hero-subheading',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          '-=0.3'
        )
        .fromTo('.hero-cta',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
          '-=0.2'
        )
        .fromTo('.hero-meta',
          { opacity: 0 },
          { opacity: 1, duration: 0.6, ease: 'power2.out' },
          '-=0.2'
        );

      const sections = [
        { ref: aboutRef, class: '.about-content' },
        { ref: experienceRef, class: '.experience-content' },
        { ref: projectsRef, class: '.projects-content' },
        { ref: servicesRef, class: '.services-content' },
        { ref: caseStudiesRef, class: '.case-studies-content' },
        { ref: certificationsRef, class: '.certifications-content' },
        { ref: skillsRef, class: '.skills-content' },
        { ref: whyRef, class: '.why-content' },
        { ref: ctaRef, class: '.cta-content' },
        { ref: contactRef, class: '.office-location-content' },
      ];

      sections.forEach(({ ref, class: className }) => {
        if (ref.current) {
          gsap.fromTo(className,
            { opacity: 0, y: 60 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: ref.current,
                start: 'top 85%',
                toggleActions: 'play none none none'
              }
            }
          );
        }
      });

      gsap.fromTo('.service-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: servicesRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.case-card',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: caseStudiesRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.cert-card',
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: certificationsRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.skill-pill',
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: skillsRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.why-item',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: whyRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.timeline-item',
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: experienceRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = useCallback((ref: React.RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  }, []);

  const { personal, hero, about, experience, certifications, services, caseStudies, skills, whyWorkWithMe, education } = siteConfig;

  const refMap: { [key: string]: React.RefObject<HTMLElement | null> } = {
    '#about': aboutRef,
    '#experience': experienceRef,
    '#projects': projectsRef,
    '#services': servicesRef,
    '#case-studies': caseStudiesRef,
    '#certifications': certificationsRef,
    '#skills': skillsRef,
    '#contact': contactRef
  };

  const renderNavLink = (item: { label: string, href: string }, isMobile = false) => {
    const isHash = item.href.startsWith('#');
    const isActive = isHash && activeSection === item.href;
    const className = isMobile 
      ? `block w-full text-left py-2 transition-all ${isActive ? 'text-[#22C55E] font-medium pl-2' : 'text-zinc-400 hover:text-[#22C55E] hover:pl-2'}`
      : `transition-colors link-hover cursor-pointer ${isActive ? 'text-[#22C55E] font-medium' : 'text-zinc-400 hover:text-white'}`;
      
    if (isHash) {
      const ref = refMap[item.href];
      if (ref) {
        return (
          <button 
            key={item.label}
            onClick={() => scrollToSection(ref)} 
            className={className}
          >
            {item.label}
          </button>
        );
      }
    }
    
    const isExternal = item.href.startsWith('http') || item.href.startsWith('www.');
    if (isExternal) {
      return (
        <a 
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
          onClick={() => isMobile && setMobileMenuOpen(false)}
        >
          {item.label}
        </a>
      );
    }

    const routeClassName = isMobile
      ? "block w-full text-left text-zinc-400 hover:text-[#22C55E] py-2 hover:pl-2 transition-all"
      : "text-zinc-400 hover:text-[#22C55E] transition-colors link-hover";
      
    return (
      <Link 
        key={item.label}
        to={item.href} 
        className={routeClassName}
        onClick={() => isMobile && setMobileMenuOpen(false)}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <div ref={mainRef} className="min-h-screen bg-[#0A0A0A] text-white overflow-x-hidden relative">
      <ParticleBackground />
      <GradientOrbs />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/70 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#22C55E] to-[#16A34A] flex items-center justify-center text-white font-bold text-sm overflow-hidden">
                {siteConfig.siteIdentity?.logoType === 'image' && siteConfig.siteIdentity?.logoImgPath ? (
                  <img src={siteConfig.siteIdentity.logoImgPath} alt="Logo" className="w-full h-full object-cover" />
                ) : (
                  personal.initials
                )}
              </div>
              <span className="text-sm sm:text-base font-semibold tracking-tight hidden sm:block">
                {personal.shortName}
              </span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-4 text-sm">
              {(siteConfig.navigation || []).map(item => renderNavLink(item, false))}
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
                className="px-2.5 py-1.5 rounded-full text-xs bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-[#22C55E] border border-zinc-800 hover:border-[#22C55E]/50 transition-all flex items-center gap-1.5 cursor-pointer"
                title="Quick Search (Ctrl+K)"
                aria-label="Quick Search"
              >
                <Search size={13} />
                <span className="hidden xl:inline">Search</span>
                <kbd className="text-[10px] px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400 font-mono">⌘K</kbd>
              </button>
              <Link 
                to="/cv"
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/80 hover:border-[#22C55E]/60 hover:text-white transition-all flex items-center gap-1.5 shadow-sm"
              >
                <FileText size={13} className="text-[#22C55E]" />
                <span>CV / Resume</span>
              </Link>
              <button
                type="button"
                onClick={() => scrollToSection(contactRef)}
                className="bg-[#22C55E] text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-[#16A34A] transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#22C55E]/20 cursor-pointer"
              >
                Contact
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-2 hover:bg-zinc-800 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-white/5 transition-all duration-300 ${mobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="px-4 py-4 space-y-2">
            {(siteConfig.navigation || []).map(item => renderNavLink(item, true))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                window.dispatchEvent(new CustomEvent('open-command-palette'));
              }}
              className="flex items-center gap-2 text-zinc-300 hover:text-[#22C55E] py-2 border-t border-zinc-800/60 mt-1 w-full text-left cursor-pointer"
            >
              <Search size={16} className="text-[#22C55E]" />
              <span>Quick Search (Projects / Pricing / CV)</span>
            </button>
            <Link 
              to="/cv"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 text-zinc-300 hover:text-[#22C55E] py-2"
            >
              <FileText size={16} className="text-[#22C55E]" />
              <span>View & Download CV</span>
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection(contactRef)}
              className="block w-full bg-[#22C55E] text-white px-4 py-3 rounded-lg text-center font-medium hover:bg-[#16A34A] transition-colors mt-2 cursor-pointer"
            >
              Contact / Inquiry
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="min-h-screen flex items-center justify-center relative px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-20 sm:pb-8">
        <span className="watermark top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">01</span>
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-5 sm:gap-8 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <div className="mb-3 sm:mb-4">
                <span className="inline-block px-4 py-1.5 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full text-[#22C55E] text-xs sm:text-sm font-medium">
                  <TypewriterText texts={siteConfig.hero.typewriterTexts} />
                </span>
              </div>
              <h1 className="hero-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-3 sm:mb-6">
                {personal.name.split(' ').slice(0, 2).join(' ')}<br />
                <span className="text-[#22C55E]">{personal.name.split(' ').slice(2).join(' ')}</span>
              </h1>
              <p className="hero-subheading text-base sm:text-xl md:text-2xl text-zinc-400 mb-5 sm:mb-8">
                {personal.tagline}
              </p>
              <div className="hero-cta flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
                <a 
                  href={personal.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-btn bg-[#22C55E] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium flex items-center gap-2 text-sm sm:text-base shadow-lg shadow-[#22C55E]/20"
                >
                  <MessageCircle size={18} />
                  Contact on WhatsApp
                </a>
                <Link 
                  to="/cv"
                  className="cv-btn px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium flex items-center gap-2 text-sm sm:text-base bg-zinc-900/90 text-zinc-200 border border-zinc-700/80 hover:bg-zinc-800 hover:text-white hover:border-[#22C55E]/60 transition-all hover:scale-105 shadow-lg"
                >
                  <FileText size={18} className="text-[#22C55E]" />
                  View & Download CV
                </Link>
              </div>
              <div className="hero-meta mt-5 sm:mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 sm:gap-8 text-xs sm:text-sm text-zinc-500">
                {((hero && hero.metadata) || []).map((meta: string) => (
                  <span key={meta} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#22C55E] rounded-full animate-pulse"></span>
                    {meta}
                  </span>
                ))}
              </div>

              {/* Google Reviews Trust Badge */}
              <div className="mt-4 sm:mt-6 flex items-center justify-center lg:justify-start">
                <a
                  href="https://www.google.com/maps/place/Md+Ashraful+Alam+Ashik/@24.8296306,89.4148815,17z/data=!4m7!3m6!1s0x39fc532dff2bbaa7:0x70d291227a20ff29!8m2!3d24.8296306!4d89.4148815!16s%2Fg%2F11y9rj8dcb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2 bg-zinc-900/80 border border-zinc-700/60 rounded-full hover:border-[#22C55E]/40 hover:bg-zinc-800/80 transition-all group"
                  title="View Google Reviews"
                >
                  {/* Google 'G' logo */}
                  <svg viewBox="0 0 24 24" width="16" height="16" className="flex-shrink-0">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  {/* Stars */}
                  <div className="flex items-center gap-0.5">
                    {[1,2,3,4,5].map(i => (
                      <svg key={i} viewBox="0 0 20 20" width="12" height="12" fill="#F59E0B">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-zinc-200">5.0</span>
                  <span className="text-xs text-zinc-500">·</span>
                  <span className="text-xs text-zinc-400 group-hover:text-[#22C55E] transition-colors">3 Google Reviews</span>
                </a>
              </div>

            </div>

            {/* Right Content - Profile Image */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="hero-image-container relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#22C55E]/30 to-[#22C55E]/10 rounded-full blur-3xl scale-110 animate-pulse-slow"></div>
                
                <div className="relative w-36 h-36 sm:w-64 sm:h-64 lg:w-80 lg:h-80">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#22C55E] to-[#16A34A] rounded-full p-1">
                    <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900">
                      <img 
                        src={personal.profileImgPath || "/profile.png"} 
                        alt={personal.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  </div>
                  
                  <div className="absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-4 bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 sm:px-4 sm:py-2 shadow-xl animate-float">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#22C55E] rounded-full animate-pulse"></div>
                      <span className="text-xs sm:text-sm font-medium">Available for Work</span>
                    </div>
                  </div>

                  <div className="absolute inset-0 border-2 border-dashed border-[#22C55E]/30 rounded-full animate-spin-slow" style={{ animationDuration: '20s' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="stats-section mt-8 sm:mt-12">
            <FloatingStats />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} id="about" className="min-h-screen flex items-center py-20 sm:py-32 px-4 sm:px-6 lg:px-8 relative">
        <span className="watermark top-1/2 right-0 -translate-y-1/2 translate-x-1/3">02</span>
        <div className="about-content max-w-6xl mx-auto w-full relative z-10">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-16 items-start">
            <div>
              <span className="inline-block px-4 py-1.5 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full text-[#22C55E] text-sm font-medium mb-4">
                Who I Am
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 sm:mb-6">
                About Me
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-[#22C55E] to-[#16A34A] rounded-full mb-6"></div>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#22C55E]/10 to-transparent rounded-2xl blur-xl"></div>
                <img 
                  src={(about as any).aboutImgPath || personal.profileImgPath || "/profile.png"} 
                  alt={personal.name}
                  loading="lazy"
                  decoding="async"
                  className="relative w-full max-w-sm rounded-2xl border border-zinc-800 shadow-2xl"
                />
              </div>
            </div>
            <div className="space-y-4 sm:space-y-6">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index} className={`text-base sm:text-lg leading-relaxed ${index === 0 ? 'text-zinc-300' : 'text-zinc-400'}`}>
                  {paragraph}
                </p>
              ))}
              
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section ref={experienceRef} id="experience" className="min-h-screen flex items-center py-20 sm:py-32 px-4 sm:px-6 lg:px-8 relative">
        <span className="watermark top-1/2 left-0 -translate-y-1/2 -translate-x-1/4">03</span>
        <div className="experience-content max-w-5xl mx-auto w-full relative z-10">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block px-4 py-1.5 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full text-[#22C55E] text-sm font-medium mb-4">
              Career Journey
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Professional Experience
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto">
              Full-Stack Web Developer & Digital Operations Manager with 3+ years of full-time corporate/agency experience (2023–Present) and 2+ years of prior freelance & technical operations work (2020–2022) — 5+ years total building secure web platforms, civic-tech portals, e-commerce systems, and Chrome Extensions.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#22C55E] via-[#22C55E]/50 to-transparent"></div>
            
            {/* Current Position */}
            <div className="timeline-item relative pl-12 sm:pl-20 pb-12">
              <div className="absolute left-0 sm:left-4 w-8 h-8 bg-[#22C55E] rounded-full flex items-center justify-center border-4 border-[#0A0A0A]">
                <Briefcase size={14} className="text-white" />
              </div>
              <div className="bg-gradient-to-r from-zinc-900/80 to-zinc-900/40 border border-zinc-800 rounded-xl p-5 sm:p-6 hover:border-[#22C55E]/30 transition-all">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-[#22C55E]/20 text-[#22C55E] text-xs font-medium rounded-full">Current</span>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-1">{experience.current.title}</h3>
                <p className="text-[#22C55E] font-medium mb-3">{experience.current.company}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400 mb-4">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} />
                    {experience.current.period}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} />
                    {experience.current.location}
                  </span>
                </div>
                <ul className="space-y-2">
                  {experience.current.description.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-zinc-300 text-sm">
                      <Check size={14} className="text-[#22C55E] mt-1 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Previous Positions */}
            {experience.previous.map((job, index) => (
              <div key={index} className="timeline-item relative pl-12 sm:pl-20 pb-12">
                <div className="absolute left-0 sm:left-4 w-8 h-8 bg-zinc-800 rounded-full flex items-center justify-center border-4 border-[#0A0A0A]">
                  <Briefcase size={14} className="text-zinc-400" />
                </div>
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 sm:p-6 hover:border-zinc-700 transition-all">
                  <h3 className="text-lg font-semibold mb-1">{job.title}</h3>
                  <p className="text-zinc-400 font-medium mb-3">{job.company}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-500 mb-4">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} />
                      {job.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} />
                      {job.location}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {job.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-zinc-400 text-sm">
                        <Check size={14} className="text-zinc-500 mt-1 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section ref={projectsRef} id="projects" className="min-h-screen flex items-center py-20 sm:py-32 px-4 sm:px-6 lg:px-8 relative">
        <span className="watermark top-1/2 right-0 -translate-y-1/2 translate-x-1/3">04</span>
        <div className="projects-content max-w-6xl mx-auto w-full relative z-10">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block px-4 py-1.5 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full text-[#22C55E] text-sm font-medium mb-4">
              Featured Work
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Selected Projects
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto">
              A curated list of full-stack applications, software tools, and automation systems I have built
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {siteConfig.projects && siteConfig.projects.filter((p: any) => p.featured).slice(0, 4).map((project, index) => (
              <div 
                key={index} 
                className="project-item-card group bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 hover:border-[#22C55E]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#22C55E]/5 relative overflow-hidden flex flex-col justify-between"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#22C55E]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                {/* Thumbnail Image */}
                {(project as any).screenshots && (project as any).screenshots.length > 0 && (
                  <div 
                    className="w-full h-48 mb-6 rounded-xl overflow-hidden relative border border-zinc-800/50 cursor-pointer group-hover:border-[#22C55E]/30 transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setScreenshotData({ isOpen: true, images: (project as any).screenshots, title: project.title });
                    }}
                  >
                    <img 
                      src={(project as any).screenshots[0]} 
                      alt={project.title} 
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                      <div className="bg-[#22C55E]/90 text-white p-3 rounded-full translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
                        <ImageIcon size={20} />
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="relative">
                  {/* Show icon only if no screenshots */}
                  {!((project as any).screenshots && (project as any).screenshots.length > 0) && (
                    <div className="w-12 h-12 bg-gradient-to-br from-[#22C55E]/20 to-[#22C55E]/5 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                      <Code className="text-[#22C55E]" size={24} />
                    </div>
                  )}
                  
                  <h3 className="text-lg sm:text-xl font-bold mb-3 group-hover:text-[#22C55E] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>
                <div className="relative flex flex-col gap-4 mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tIndex) => (
                      <span 
                        key={tIndex} 
                        className="text-xs bg-zinc-800/80 text-zinc-300 border border-zinc-700/50 px-3 py-1.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-2">
                    {/* See Site / View GitHub Button */}
                    {(project as any).liveUrl && (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          const liveUrl = (project as any).liveUrl;
                          if (liveUrl.includes('github.com')) {
                            window.open(liveUrl, '_blank');
                          } else {
                            setPreviewData({ isOpen: true, url: liveUrl, title: project.title });
                          }
                        }}
                        className="flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 bg-zinc-900 text-white border border-zinc-700 hover:border-[#22C55E] hover:text-[#22C55E] rounded-lg text-sm font-medium transition-all group/btn z-20"
                      >
                        {((project as any).liveUrl || '').includes('github.com') ? (
                          <Github size={16} className="group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 transition-transform" />
                        ) : (
                          <ExternalLink size={16} className="group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 transition-transform" />
                        )}
                        {((project as any).liveUrl || '').includes('github.com') ? 'GitHub' : 'Website'}
                      </button>
                    )}
                    
                    {/* View Case Study Button */}
                    {(project as any).caseStudySlug && (
                      <Link
                        to={`/case-study/${(project as any).caseStudySlug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 bg-zinc-900 text-[#22C55E] border border-[#22C55E]/30 hover:bg-[#22C55E]/10 rounded-lg text-sm font-medium transition-all group/btn z-20"
                      >
                        <BookOpen size={16} className="group-hover/btn:scale-110 transition-transform" />
                        Case Study
                      </Link>
                    )}
                    
                    {/* View Screenshots Button */}
                    {(project as any).screenshots && (project as any).screenshots.length > 0 && (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setScreenshotData({ isOpen: true, images: (project as any).screenshots, title: project.title });
                        }}
                        className="flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 bg-zinc-900 text-white border border-zinc-700 hover:border-[#22C55E] hover:text-[#22C55E] rounded-lg text-sm font-medium transition-all group/btn z-20"
                      >
                        <ImageIcon size={16} className="group-hover/btn:scale-110 transition-transform" />
                        Gallery ({(project as any).screenshots.length})
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {siteConfig.projects && siteConfig.projects.filter((p: any) => p.featured).length > 4 && (
            <div className="text-center mt-12">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 border border-zinc-800 text-white rounded-full font-medium hover:bg-zinc-800 transition-colors hover:border-[#22C55E]/50 cursor-pointer"
              >
                See More Projects
                <ArrowUpRight size={16} className="text-[#22C55E]" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} id="services" className="min-h-screen flex items-center py-20 sm:py-32 px-4 sm:px-6 lg:px-8 relative">
        <span className="watermark top-1/2 right-0 -translate-y-1/2 translate-x-1/3">05</span>
        <div className="services-content max-w-6xl mx-auto w-full relative z-10">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block px-4 py-1.5 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full text-[#22C55E] text-sm font-medium mb-4">
              What I Offer
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Services
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to your business needs
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            {services.map((service, index) => (
              <div key={index} className="service-card group bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 hover:border-[#22C55E]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#22C55E]/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#22C55E]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#22C55E]/20 to-[#22C55E]/5 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                    {service.icon === 'Globe' && <Globe className="text-[#22C55E]" size={28} />}
                    {service.icon === 'Zap' && <Zap className="text-[#22C55E]" size={28} />}
                    {service.icon === 'RefreshCw' && <RefreshCw className="text-[#22C55E]" size={28} />}
                    {service.icon === 'Settings' && <Settings className="text-[#22C55E]" size={28} />}
                    {service.icon === 'Cpu' && <Cpu className="text-[#22C55E]" size={28} />}
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 group-hover:text-[#22C55E] transition-colors">{service.title}</h3>
                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {service.tags.map((tag, tIndex) => (
                      <span key={tIndex} className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1.5 rounded-full">{tag}</span>
                    ))}
                  </div>
                  {service.showPricing && (service as any).proposalId && (service as any).proposalId !== 'none' && (
                    <a
                      href={`#/proposal/${(service as any).proposalId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-4 py-2 text-xs font-semibold bg-zinc-800 hover:bg-[#22C55E] text-zinc-200 hover:text-black rounded-xl border border-zinc-700/60 hover:border-[#22C55E] flex items-center justify-center gap-1.5 transition-all active:scale-95 group/btn cursor-pointer inline-flex"
                    >
                      View Pricing & Details
                      <ArrowUpRight size={12} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section ref={caseStudiesRef} id="case-studies" className="min-h-screen flex items-center py-20 sm:py-32 px-4 sm:px-6 lg:px-8 relative">
        <span className="watermark top-1/2 left-0 -translate-y-1/2 -translate-x-1/4">06</span>
        <div className="case-studies-content max-w-6xl mx-auto w-full relative z-10">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block px-4 py-1.5 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full text-[#22C55E] text-sm font-medium mb-4">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Case Studies
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto">
              Real results from real projects
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
            {caseStudies.filter((c: any) => c.featured).slice(0, 4).map((study, index) => (
              <Link 
                key={index} 
                to={`/case-study/${(study as any).slug}`}
                className={`case-card block text-left group relative overflow-hidden rounded-2xl cursor-pointer ${study.featured ? 'md:row-span-2' : ''}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900"></div>
                {study.image && (
                  <img 
                    src={study.image} 
                    alt={study.title} 
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-20 group-hover:opacity-30" 
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-10"></div>
                <div className="absolute inset-0 bg-[#22C55E]/5 group-hover:bg-[#22C55E]/10 transition-colors z-[5]"></div>
                
                <div className="absolute inset-0 rounded-2xl border border-zinc-700 group-hover:border-[#22C55E]/50 transition-colors"></div>
                
                <div className={`relative z-20 h-full flex flex-col justify-end ${study.featured ? 'min-h-[280px] sm:min-h-[400px]' : ''} p-6 sm:p-8`}>
                  <span className="inline-block w-fit px-3 py-1 bg-[#22C55E]/20 text-[#22C55E] text-xs font-medium rounded-full mb-3">
                    {study.category}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 group-hover:text-[#22C55E] transition-colors">
                    {study.title}
                  </h3>
                  
                  <div className="mb-4">
                    <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Problem</p>
                    <p className="text-zinc-300 text-sm">{study.problem}</p>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Solution</p>
                    <p className="text-zinc-300 text-sm">{study.solution}</p>
                  </div>
                  
                  <div>
                    <p className="text-zinc-500 text-xs uppercase tracking-wider mb-2">Results</p>
                    <div className="flex flex-wrap items-center gap-2">
                      {study.results?.map((result, rIndex) => (
                        <span key={rIndex} className="flex items-center gap-1.5 bg-zinc-800/50 px-3 py-1.5 rounded-full text-xs text-zinc-300">
                          <Check size={12} className="text-[#22C55E]" />
                          {result}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {caseStudies && caseStudies.filter((c: any) => c.featured).length > 4 && (
            <div className="text-center mt-12">
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 border border-zinc-800 text-white rounded-full font-medium hover:bg-zinc-800 transition-colors hover:border-[#22C55E]/50 cursor-pointer"
              >
                See More Case Studies
                <ArrowUpRight size={16} className="text-[#22C55E]" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Certifications Section */}
      <section ref={certificationsRef} id="certifications" className="min-h-screen flex items-center py-20 sm:py-32 px-4 sm:px-6 lg:px-8 relative">
        <span className="watermark top-1/2 right-0 -translate-y-1/2 translate-x-1/4">07</span>
        <div className="certifications-content max-w-6xl mx-auto w-full relative z-10">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block px-4 py-1.5 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full text-[#22C55E] text-sm font-medium mb-4">
              Credentials
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Certifications
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto">
              Professional certifications and training
            </p>
          </div>

          <div className="relative px-0 md:px-12">
            <Carousel 
              setApi={setEmblaApi}
              opts={{ align: "start", loop: true }}
              className="w-full"
            >
              <CarouselContent className="-ml-4 sm:-ml-6">
                {certifications.map((cert, index) => (
                  <CarouselItem key={index} className="pl-4 sm:pl-6 basis-full sm:basis-1/2 lg:basis-1/3">
                    {cert.image ? (
                      <div 
                        className="cert-card group bg-zinc-950 border border-zinc-800 hover:border-[#22C55E]/40 rounded-2xl overflow-hidden transition-all duration-300 relative aspect-[4/3] w-full flex items-center justify-center cursor-pointer"
                        onClick={() => setActiveCertImage(cert.image)}
                      >
                        <img 
                          src={cert.image} 
                          alt={cert.title} 
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain group-hover:scale-105 transition-all duration-500"
                        />
                        
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 z-20">
                          <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 space-y-1">
                            <span className="inline-block px-2.5 py-0.5 bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E] rounded-full text-[9px] font-bold uppercase tracking-wider mb-1">
                              {cert.year}
                            </span>
                            <h3 className="text-sm sm:text-base font-bold text-white leading-tight line-clamp-2">
                              {cert.title}
                            </h3>
                            <p className="text-zinc-400 text-xs">
                              {cert.issuer}
                            </p>
                            <div className="pt-2 border-t border-zinc-800/60 mt-2 flex justify-between items-center">
                              <span className="text-[10px] text-zinc-500 group-hover:text-[#22C55E] transition-colors flex items-center gap-1 font-medium">
                                <ExternalLink size={10} /> Click to Zoom
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="cert-card group bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 hover:border-[#22C55E]/30 rounded-2xl p-5 transition-all duration-300 relative overflow-hidden flex flex-col justify-between aspect-[4/3] w-full">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#22C55E]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="relative z-10 flex-1 flex flex-col">
                          <div className="w-10 h-10 bg-[#22C55E]/10 border border-[#22C55E]/20 rounded-xl flex items-center justify-center mb-3 text-[#22C55E]">
                            <Medal size={20} />
                          </div>
                          <h3 className="text-sm sm:text-base font-bold mb-1 group-hover:text-[#22C55E] transition-colors line-clamp-2">{cert.title}</h3>
                          <p className="text-zinc-400 text-xs sm:text-sm">{cert.issuer}</p>
                        </div>
                        <div className="relative z-10 mt-3 pt-3 border-t border-zinc-800/60 flex justify-between items-center">
                          <span className="text-[#22C55E] text-xs sm:text-sm font-semibold">{cert.year}</span>
                          <span className="text-[10px] text-zinc-600 italic">Verified Badge</span>
                        </div>
                      </div>
                    )}
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex -left-4 border-zinc-800 hover:bg-[#22C55E]/10 hover:text-[#22C55E] bg-zinc-950 text-white cursor-pointer" />
              <CarouselNext className="hidden md:flex -right-4 border-zinc-800 hover:bg-[#22C55E]/10 hover:text-[#22C55E] bg-zinc-950 text-white cursor-pointer" />
            </Carousel>
          </div>

          {/* Education */}
          <div className="mt-12 sm:mt-16">
            <h3 className="text-xl sm:text-2xl font-bold mb-6 text-center">Education</h3>
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 max-w-3xl mx-auto">
              {education && education.map((edu, index) => (
                <div key={index} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 sm:p-6 hover:border-[#22C55E]/30 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#22C55E]/10 rounded-lg flex items-center justify-center">
                      <GraduationCap className="text-[#22C55E]" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold">{edu.degree}</h4>
                      <p className="text-zinc-400 text-sm">{edu.school}</p>
                    </div>
                  </div>
                  <p className="text-[#22C55E] text-sm">{edu.year}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section ref={skillsRef} id="skills" className="min-h-screen flex items-center py-20 sm:py-32 px-4 sm:px-6 lg:px-8 relative">
        <span className="watermark top-1/2 left-0 -translate-y-1/2 -translate-x-1/4">08</span>
        <div className="skills-content max-w-6xl mx-auto w-full relative z-10">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block px-4 py-1.5 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full text-[#22C55E] text-sm font-medium mb-4">
              Expertise
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Skills & Tools
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto">
              Technologies and methodologies I work with
            </p>
          </div>

          {/* Skill Categories */}
          <div className="flex flex-wrap justify-center gap-6 mb-10 w-full">
            {(siteConfig.skillCategories || [
              {
                title: "SEO",
                icon: "Target",
                items: ["Technical SEO", "On-page SEO", "Off-page SEO", "Keyword Research", "Schema Markup"]
              },
              {
                title: "WordPress & Web",
                icon: "Globe",
                items: ["WordPress", "PHP Customization", "HTML/CSS", "JavaScript", "Landing Page Design"]
              },
              {
                title: "Web & Software Dev",
                icon: "Code",
                items: [
                  "Laravel (PHP), Next.js, React",
                  "PostgreSQL, MySQL",
                  "RESTful API Design",
                  "Secure Auth & RBAC",
                  "Git & GitHub Control",
                  "n8n Workflow Automation",
                  "AI Integration (VAPI.ai)"
                ]
              },
              {
                title: "Analytics",
                icon: "BarChart3",
                items: ["Google Analytics", "Google Search Console", "Ahrefs", "SEMrush", "Screaming Frog"]
              },
              {
                title: "Operations",
                icon: "Layers",
                items: ["n8n Automation", "Team Leadership", "Project Management", "Process Optimization"]
              }
            ]).map((category: any, idx: number) => (
              <div 
                key={idx} 
                className={`bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex flex-col items-center text-center hover:border-[#22C55E]/30 transition-all duration-300 grow basis-[210px] max-w-[265px] ${
                  category.title === 'Web & Software Dev' ? 'border-[#22C55E]/20 hover:border-[#22C55E]/40' : ''
                }`}
              >
                <div className="flex items-center justify-center gap-2 mb-4 w-full">
                  {renderCategoryIcon(category.icon)}
                  <h3 className="font-semibold text-white">{category.title}</h3>
                </div>
                <div className="flex-1 flex flex-col justify-center w-full">
                  <ul className="space-y-2 text-sm text-zinc-400 text-center">
                    {category.items.map((item: string, itemIdx: number) => (
                      <li key={itemIdx} className="hover:text-[#22C55E] transition-colors duration-200">{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {skills.map((skill, index) => (
              <span 
                key={index}
                className="skill-pill group bg-zinc-900/50 border border-zinc-700 text-zinc-200 px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base font-medium cursor-default hover:border-[#22C55E]/50 hover:bg-[#22C55E]/10 hover:text-[#22C55E] transition-all duration-300 hover:scale-105"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Process ("How I Work") Section */}
      <section id="process" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block px-4 py-1.5 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full text-[#22C55E] text-sm font-medium mb-4">
              Execution Playbook
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
              How I Work With Clients
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto">
              A structured, transparent engineering workflow built for predictable delivery and zero surprises
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                step: '01',
                title: 'Discovery & Spec',
                desc: 'We align on business goals, database schema, user roles, and realistic timeline before writing a single line of code.',
              },
              {
                step: '02',
                title: 'UI & Security Blueprint',
                desc: 'Responsive component architecture paired with OWASP security, Redis rate-limiting, and zero-trust API validation.',
              },
              {
                step: '03',
                title: 'Agile Sprint Builds',
                desc: 'Weekly staging previews, clean Git commits, and clear progress checkpoints so you can test features live.',
              },
              {
                step: '04',
                title: 'QA, SEO & Handover',
                desc: 'Core Web Vitals tuning, Schema.org metadata, production deployment, full code ownership, and post-launch support.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-gradient-to-br from-zinc-900/90 to-zinc-950 border border-zinc-800 hover:border-[#22C55E]/40 rounded-2xl p-6 transition-all group"
              >
                <span className="inline-block text-xs font-mono font-bold text-[#22C55E] bg-[#22C55E]/10 border border-[#22C55E]/30 px-2.5 py-1 rounded-md mb-4">
                  STEP {item.step}
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-[#22C55E] transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Work With Me Section */}
      <section ref={whyRef} id="why" className="min-h-screen flex items-center py-20 sm:py-32 px-4 sm:px-6 lg:px-8 relative">
        <span className="watermark top-1/2 right-0 -translate-y-1/2 translate-x-1/4">09</span>
        <div className="why-content max-w-4xl mx-auto w-full relative z-10">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block px-4 py-1.5 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full text-[#22C55E] text-sm font-medium mb-4">
              Why Choose Me
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Why Work With Me
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto">
              What sets me apart from other consultants
            </p>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {whyWorkWithMe.map((item, index) => (
              <div key={index} className="why-item group flex gap-4 sm:gap-6 items-start bg-gradient-to-r from-zinc-900/80 to-zinc-900/40 border border-zinc-800 rounded-xl p-5 sm:p-6 hover:border-[#22C55E]/30 hover:from-zinc-900 hover:to-zinc-900/60 transition-all duration-300">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#22C55E]/20 to-[#22C55E]/5 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Check className="text-[#22C55E]" size={20} />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2 group-hover:text-[#22C55E] transition-colors">{item.title}</h3>
                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="min-h-[70vh] flex items-center py-20 sm:py-32 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#22C55E]/5 to-transparent"></div>
        <div className="cta-content max-w-4xl mx-auto w-full text-center relative z-10">
          <span className="inline-block px-4 py-1.5 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full text-[#22C55E] text-sm font-medium mb-6">
            Let's Work Together
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 sm:mb-6">
            Ready to Optimize Your<br className="hidden sm:block" />
            <span className="text-[#22C55E]">Digital Operations?</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto">
            Let's discuss how I can help your business grow. Free initial consultation—no obligations.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href={personal.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 text-base shadow-lg shadow-[#22C55E]/30 hover:shadow-xl hover:shadow-[#22C55E]/40 transition-all"
            >
              <MessageCircle size={20} />
              Contact on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Project Scope & Budget Estimator */}
      <Suspense fallback={null}>
        <ProjectEstimator />
      </Suspense>

      {/* Contact & Office Location Section */}
      <OfficeLocation ref={contactRef} />

      {/* Footer */}
      <footer className="border-t border-zinc-800/50 pt-8 pb-24 sm:py-12 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/50 to-transparent"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="flex items-center gap-3 justify-center md:justify-start mb-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#22C55E] to-[#16A34A] flex items-center justify-center text-white font-bold overflow-hidden">
                  {siteConfig.siteIdentity?.logoType === 'image' && siteConfig.siteIdentity?.logoImgPath ? (
                    <img src={siteConfig.siteIdentity.logoImgPath} alt="Logo" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  ) : (
                    personal.initials
                  )}
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-semibold">{personal.name}</div>
                  <div className="text-zinc-500 text-sm">{personal.tagline}</div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 sm:gap-6">
              {(personal.socials || [
                { platform: 'WhatsApp', url: personal.whatsapp, icon: 'MessageCircle' },
                { platform: 'LinkedIn', url: personal.linkedin, icon: 'Linkedin' }
              ]).map((soc: any, sIdx: number) => (
                soc.url ? (
                  <a 
                    key={sIdx}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-zinc-400 hover:text-[#22C55E] hover:bg-zinc-700 transition-all hover:scale-110"
                    aria-label={soc.platform}
                  >
                    {renderSocialIcon(soc.icon)}
                  </a>
                ) : null
              ))}
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-zinc-800/50 text-center text-zinc-500 text-xs sm:text-sm flex items-center justify-center">
            <span>© {new Date().getFullYear()} {personal.name}. All rights reserved.</span>
          </div>
        </div>
      </footer>




      {/* Certificate Lightbox Modal */}
      {activeCertImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-10 transition-all duration-300 animate-fade-in"
          onClick={() => setActiveCertImage(null)}
        >
          <button 
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer shadow-lg"
            onClick={() => setActiveCertImage(null)}
            title="Close"
          >
            <X size={24} />
          </button>
          <img 
            src={activeCertImage} 
            alt="Certificate Zoomed" 
            className="max-w-full max-h-[85vh] md:max-h-[90vh] object-contain rounded-lg border border-zinc-800 shadow-2xl animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Project Preview Modal */}
      <ProjectPreviewModal 
        isOpen={previewData.isOpen} 
        onClose={() => setPreviewData({ ...previewData, isOpen: false })} 
        url={previewData.url} 
        title={previewData.title} 
      />

      {/* Screenshot Modal */}
      <ScreenshotModal 
        isOpen={screenshotData.isOpen}
        onClose={() => setScreenshotData({ ...screenshotData, isOpen: false })}
        images={screenshotData.images}
        title={screenshotData.title}
      />

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 w-11 h-11 rounded-full bg-zinc-900/95 backdrop-blur-md border border-zinc-700/80 hover:border-[#22C55E]/60 text-zinc-300 hover:text-[#22C55E] flex items-center justify-center shadow-xl shadow-black/60 hover:scale-105 transition-all cursor-pointer"
          aria-label="Scroll to top"
          title="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
}

// Main App Component
function App() {
  useEffect(() => {
    // Set Document Title
    if (siteConfig.siteIdentity?.title) {
      document.title = siteConfig.siteIdentity.title;
    }

    // Set Description
    if (siteConfig.siteIdentity?.description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', siteConfig.siteIdentity.description);
    }

    // Dynamic OG & Twitter Card meta tags
    const siteTitle = siteConfig.siteIdentity?.title || 'Portfolio';
    const siteDesc = siteConfig.siteIdentity?.description || '';
    const profileImg = siteConfig.personal?.profileImgPath || siteConfig.siteIdentity?.faviconPath || '/profile.png';
    const ogImagePath = profileImg.startsWith('http') ? profileImg : `${profileImg.startsWith('/') ? '' : '/'}${profileImg}`;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const [attrName, attrVal] = selector.match(/\[(.+?)="(.+?)"\]/)?.slice(1) || [];
        if (attrName && attrVal) el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    // Open Graph
    setMeta('meta[property="og:title"]', 'content', siteTitle);
    setMeta('meta[property="og:description"]', 'content', siteDesc);
    setMeta('meta[property="og:image"]', 'content', ogImagePath);
    setMeta('meta[property="og:type"]', 'content', 'website');

    // Twitter Card
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'content', siteTitle);
    setMeta('meta[name="twitter:description"]', 'content', siteDesc);
    setMeta('meta[name="twitter:image"]', 'content', ogImagePath);

    // Set Favicon
    let favicon = document.getElementById('favicon-link') as HTMLLinkElement | null;
    if (!favicon) {
      favicon = document.createElement('link');
      favicon.id = 'favicon-link';
      favicon.rel = 'icon';
      document.head.appendChild(favicon);
    }
    if (siteConfig.siteIdentity?.faviconPath) {
      const originalPath = `${siteConfig.siteIdentity.faviconPath.startsWith('/') ? '' : '/'}${siteConfig.siteIdentity.faviconPath}?v=${CACHE_BUSTER}`;
      favicon.href = originalPath;

      // Draw the favicon as round dynamically
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = 64;
          canvas.height = 64;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.beginPath();
            ctx.arc(32, 32, 32, 0, Math.PI * 2);
            ctx.clip();
            ctx.drawImage(img, 0, 0, 64, 64);
            if (favicon) {
              favicon.href = canvas.toDataURL('image/png');
            }
          }
        } catch (e) {
          console.error("Failed to render circular favicon dynamically:", e);
        }
      };
      img.src = originalPath;
    }
  }, [siteConfig.siteIdentity?.title, siteConfig.siteIdentity?.description, siteConfig.siteIdentity?.faviconPath]);

  // Loading fallback for lazy-loaded pages
  const PageLoader = () => (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-[#22C55E] border-t-transparent rounded-full animate-spin" />
        <span className="text-zinc-500 text-sm">Loading...</span>
      </div>
    </div>
  );

  function AppContent() {
    const location = useLocation();
    const isSpecialPage = 
      location.pathname === '/cv' || 
      location.pathname === '/resume';

    useEffect(() => {
      if (location.pathname === '/' && siteConfig.siteIdentity?.title) {
        document.title = siteConfig.siteIdentity.title;
      }
    }, [location.pathname]);

    return (
      <>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/seo-proposal" element={<SEOProposal />} />
            <Route path="/proposal/:id" element={<SEOProposal />} />
            <Route path="/case-study/:slug" element={<CaseStudyDetail />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/projects" element={<AllProjects />} />
            <Route path="/case-studies" element={<AllCaseStudies />} />
            <Route path="/cv" element={<CVPage />} />
            <Route path="/resume" element={<CVPage />} />
          </Routes>
        </Suspense>
        {!isSpecialPage && (
          <Suspense fallback={null}>
            <FloatingAiWidget />
            <CommandPalette />
          </Suspense>
        )}
      </>
    );
  }

  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
