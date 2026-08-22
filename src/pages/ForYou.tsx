import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, 
  Sparkles, 
  Music, 
  Volume2, 
  VolumeX, 
  Clock, 
  Gift, 
  ChevronRight, 
  ChevronLeft, 
  X, 
  RotateCcw,
  Camera
} from 'lucide-react';
import { Link } from 'react-router-dom';

// Type definitions
interface MemoryItem {
  id: number;
  title: string;
  date: string;
  image: string;
  caption: string;
  tag: string;
}

interface ReasonCard {
  id: number;
  emoji: string;
  title: string;
  description: string;
  color: string;
}

export default function ForYou() {
  // State for Envelope Entrance
  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  
  // Audio state
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  // Active section for mobile navigation
  const [activeTab, setActiveTab] = useState<'all' | 'letter' | 'counter' | 'memories' | 'reasons' | 'game'>('all');

  // Relationship Counter Start Date (Anniversary: 18 April 2024)
  const [startDate] = useState<Date>(() => new Date('2024-04-18T00:00:00'));

  const [timeTogether, setTimeTogether] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Flipped reasons tracker
  const [flippedCards, setFlippedCards] = useState<number[]>([]);

  // Runaway Game state
  const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });
  const [noAttempts, setNoAttempts] = useState(0);
  const [hasSaidYes, setHasSaidYes] = useState(false);
  const [funnyQuoteIndex, setFunnyQuoteIndex] = useState(0);

  // Photo Lightbox modal
  const [selectedPhoto, setSelectedPhoto] = useState<MemoryItem | null>(null);

  // Active memory index for carousel
  const [activeMemoryIndex, setActiveMemoryIndex] = useState(0);

  // Touch Heart Canvas Ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Funny quotes for "No" button dodges
  const funnyQuotes = [
    "ধরা যাবে না! 😜",
    "আরেহ না কেন চাপছো? 😂",
    "এখানে শুধু YES চাপার নিয়ম! 💕",
    "সোনা মুনা, 'No' বাটন তো ফাঁকি দিবেই! 🏃‍♂️💨",
    "এত সহজে না বলতে দিব না! 💖",
    "চেষ্টা করে লাভ নাই, YES চাপতেই হবে! 🥰",
    "হাহাহা আবার মিস! 🙈",
    "Love you too much to let you click NO! 💍"
  ];

  // Reasons Why I Love You list
  const reasons: ReasonCard[] = [
    {
      id: 1,
      emoji: '🌸',
      title: 'তোমার মিষ্টি হাসি',
      description: 'তুমি যখন হাসো, আমার পুরো দিনের সব ক্লান্তি এক সেকেন্ডে দূর হয়ে যায়।',
      color: 'from-pink-500/20 to-rose-500/30'
    },
    {
      id: 2,
      emoji: '☕',
      title: 'তোমার আদর ও যত্ন',
      description: 'আমার প্রতিটা ছোট ছোট বিষয়ের এত খেয়াল তুমি যেভাবে রাখো, তা পৃথিবীর আর কেউ পারে না।',
      color: 'from-rose-500/20 to-purple-500/30'
    },
    {
      id: 3,
      emoji: '✨',
      title: 'তোমার সরল মন',
      description: 'তোমার নিষ্পাপ আর সুন্দর মনটাই আমাকে প্রতিদিন তোমার প্রেমে নতুন করে ফেলে।',
      color: 'from-purple-500/20 to-pink-500/30'
    },
    {
      id: 4,
      emoji: '🌙',
      title: 'আমাদের গভীর আড্ডা',
      description: 'তোমার সাথে ঘণ্টার পর ঘণ্টা কথা বললেও কখনো সময় শেষ হতে মন চায় না।',
      color: 'from-pink-500/20 to-amber-500/30'
    },
    {
      id: 5,
      emoji: '🤍',
      title: 'আমার পাশে থাকা',
      description: 'ভালো কিংবা খারাপ—সব পরিস্থিতিতে তুমি আমার সবচেয়ে বড় শক্তি ও ভরসার জায়গা।',
      color: 'from-rose-500/20 to-red-500/30'
    },
    {
      id: 6,
      emoji: '🐣',
      title: 'তোমার কিউট দুষ্টুমি',
      description: 'তোমার অভিমান আর মিষ্টি রাগগুলো দেখার মুহূর্তগুলো আমার সবচেয়ে প্রিয়!',
      color: 'from-amber-500/20 to-pink-500/30'
    },
    {
      id: 7,
      emoji: '🌟',
      title: 'তুমি আমার অনুপ্রেরণা',
      description: 'তোমার ভালোবাসা আমাকে প্রতিদিন একজন ভালো মানুষ ও সফল হওয়ার সাহস জোগায়।',
      color: 'from-purple-500/20 to-rose-500/30'
    },
    {
      id: 8,
      emoji: '💍',
      title: 'সারাজীবন একসাথে',
      description: 'পৃথিবীর শেষ দিন পর্যন্ত তোমার হাত ধরে পাশে চলার প্রতিটি স্বপ্ন শুধুই তোমাকে ঘিরে।',
      color: 'from-rose-500/20 to-pink-600/30'
    }
  ];

  // Beautiful Memories with Personalized Dates
  const memories: MemoryItem[] = [
    {
      id: 1,
      title: 'আমাদের শুভ বিবাহ / Anniversary 💍',
      date: '18 April 2024',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop',
      caption: 'যেদিন সারাজীবনের জন্য তুমি আমার হলে। আমার জীবনের সবচেয়ে স্মরণীয় ও আনন্দের দিন!',
      tag: 'Anniversary 💍'
    },
    {
      id: 2,
      title: 'সোনা মুনার জন্মদিন 🎂✨',
      date: '24 December 2000',
      image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800&auto=format&fit=crop',
      caption: 'যেদিন এই পৃথিবীতে আমার রাজকন্যার জন্ম হয়েছিল আমার পুরো দুনিয়া রঙিন করে দিতে।',
      tag: 'Birthday 🎂'
    },
    {
      id: 3,
      title: 'হাত ধরে হাঁটা পথ 🌹',
      date: 'Together Forever',
      image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=800&auto=format&fit=crop',
      caption: 'তোমার হাত ধরে হাঁটার চেয়ে সুন্দর অনুভূতি এই দুনিয়ায় আর কিছু হতে পারে না।',
      tag: 'Together'
    },
    {
      id: 4,
      title: 'সব আনন্দ শুধুই তোমায় নিয়ে 🌙',
      date: 'My Queen',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
      caption: 'তুমি আছো বলেই আমার প্রতিটি দিন এত রঙিন, সুন্দর আর ভালোবাসায় ভরা!',
      tag: 'Endless Love'
    }
  ];

  // Real-time counter calculation
  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = now - startDate.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeTogether({ days, hours, minutes, seconds });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [startDate]);

  // Audio Player setup (Web Audio Synth for smooth, reliable romantic music)
  useEffect(() => {
    let audioCtx: AudioContext | null = null;
    let oscInterval: any = null;

    if (isPlayingMusic) {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        audioCtx = new AudioContextClass();

        // Romantic melody notes (Pentatonic gentle lullaby)
        const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
        let noteIdx = 0;

        oscInterval = setInterval(() => {
          if (!audioCtx || audioCtx.state === 'suspended') return;
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();

          osc.type = 'sine';
          const freq = notes[noteIdx % notes.length];
          noteIdx = (noteIdx + Math.floor(Math.random() * 3) + 1) % notes.length;
          osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

          gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 0.3);
          gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.8);

          osc.connect(gain);
          gain.connect(audioCtx.destination);

          osc.start();
          osc.stop(audioCtx.currentTime + 2.0);
        }, 600);
      } catch (e) {
        console.log("Audio not supported or permitted yet", e);
      }
    }

    return () => {
      if (oscInterval) clearInterval(oscInterval);
      if (audioCtx) {
        audioCtx.close().catch(() => {});
      }
    };
  }, [isPlayingMusic]);

  // Interactive Touch Canvas Heart Particle System
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    interface Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      color: string;
      rotation: number;
      rotSpeed: number;
    }

    const particles: Particle[] = [];
    const colors = ['#f43f5e', '#ec4899', '#fb7185', '#fda4af', '#f472b6', '#ffd700'];

    const spawnHeart = (x: number, y: number, count = 3) => {
      for (let i = 0; i < count; i++) {
        particles.push({
          x: x + (Math.random() - 0.5) * 20,
          y: y + (Math.random() - 0.5) * 20,
          size: Math.random() * 14 + 10,
          speedX: (Math.random() - 0.5) * 2.5,
          speedY: -Math.random() * 2.5 - 1.2,
          opacity: 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: (Math.random() - 0.5) * 0.5,
          rotSpeed: (Math.random() - 0.5) * 0.05
        });
      }
    };

    // Ambient floating hearts
    const ambientTimer = setInterval(() => {
      if (particles.length < 35) {
        spawnHeart(Math.random() * width, height + 10, 1);
      }
    }, 400);

    const handleTouch = (e: TouchEvent) => {
      for (let i = 0; i < e.touches.length; i++) {
        spawnHeart(e.touches[i].clientX, e.touches[i].clientY, 4);
      }
    };

    const handleClick = (e: MouseEvent) => {
      spawnHeart(e.clientX, e.clientY, 6);
    };

    window.addEventListener('touchmove', handleTouch, { passive: true });
    window.addEventListener('touchstart', handleTouch, { passive: true });
    window.addEventListener('click', handleClick);

    const drawHeart = (x: number, y: number, size: number, color: string, opacity: number, rotation: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = Math.max(0, opacity);
      ctx.fillStyle = color;
      ctx.beginPath();
      const topCurveHeight = size * 0.3;
      ctx.moveTo(0, topCurveHeight);
      ctx.bezierCurveTo(-size / 2, -topCurveHeight, -size, topCurveHeight / 3, 0, size);
      ctx.bezierCurveTo(size, topCurveHeight / 3, size / 2, -topCurveHeight, 0, topCurveHeight);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;
        p.opacity -= 0.008;

        drawHeart(p.x, p.y, p.size, p.color, p.opacity, p.rotation);

        if (p.opacity <= 0 || p.y < -50) {
          particles.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      clearInterval(ambientTimer);
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('touchmove', handleTouch);
      window.removeEventListener('touchstart', handleTouch);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  // Handle Envelope Open Action
  const handleOpenEnvelope = () => {
    setIsOpening(true);
    setIsPlayingMusic(true);

    setTimeout(() => {
      setIsEnvelopeOpened(true);
      setIsOpening(false);
    }, 900);
  };

  // Toggle reason card flip
  const toggleFlip = (id: number) => {
    setFlippedCards((prev) => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  // Runaway No Button Handler
  const handleNoInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    const maxX = 120;
    const maxY = 100;
    const newX = (Math.random() - 0.5) * maxX * 2;
    const newY = (Math.random() - 0.5) * maxY * 2;

    setNoBtnPosition({ x: newX, y: newY });
    setNoAttempts((prev) => prev + 1);
    setFunnyQuoteIndex((prev) => (prev + 1) % funnyQuotes.length);
  };

  // Confetti / Heart explosion on YES
  const handleYes = () => {
    setHasSaidYes(true);
  };

  return (
    <div className="min-h-screen bg-[#0a050d] text-white selection:bg-rose-500 selection:text-white relative overflow-x-hidden font-sans pb-24">
      {/* Floating Canvas for Touch Heart Particles */}
      <canvas 
        ref={canvasRef} 
        className="fixed inset-0 pointer-events-none z-50 w-full h-full"
      />

      {/* Romantic Ambient Glowing Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-rose-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Floating Music Control Widget */}
      <div className="fixed top-4 right-4 z-40">
        <button
          onClick={() => setIsPlayingMusic(!isPlayingMusic)}
          className={`flex items-center gap-2 px-3 py-2 rounded-full backdrop-blur-md border text-xs font-medium transition-all shadow-lg active:scale-95 ${
            isPlayingMusic 
              ? 'bg-rose-500/80 border-rose-300 text-white shadow-rose-500/30' 
              : 'bg-white/10 border-white/20 text-rose-200 hover:bg-white/20'
          }`}
          title="Play/Pause Romantic Melody"
        >
          <div className={`p-1 rounded-full bg-white/20 ${isPlayingMusic ? 'animate-spin' : ''}`}>
            <Music size={14} className="text-white" />
          </div>
          <span className="hidden sm:inline">
            {isPlayingMusic ? 'Playing Melody 🎵' : 'Play Melody 🎵'}
          </span>
          {isPlayingMusic ? <Volume2 size={14} /> : <VolumeX size={14} />}
        </button>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 💌 PHASE 1: "TAP TO OPEN" ROMANTIC ENVELOPE ENTRANCE          */}
      {/* ------------------------------------------------------------- */}
      {!isEnvelopeOpened && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center p-4 bg-gradient-to-b from-[#140818] via-[#0d0411] to-[#08020a]">
          {/* Twinkling Stars Background Effect */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
            <div className="w-full h-full bg-[radial-gradient(#f43f5e_1px,transparent_1px)] [background-size:24px_24px]" />
          </div>

          <div className="relative z-10 flex flex-col items-center max-w-sm w-full text-center">
            {/* Sparkle badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-widest mb-6 animate-bounce">
              <Sparkles size={14} className="text-rose-400" />
              Special Surprise for Suna Muna
              <Sparkles size={14} className="text-rose-400" />
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-pink-300 to-rose-400 mb-2 leading-tight">
              To My Queen <br />
              <span className="text-rose-400 drop-shadow-[0_0_15px_rgba(244,63,94,0.6)]">
                Suna Muna ❤️
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-rose-200/80 mb-8 max-w-xs">
              আমার মনের কিছু কথা আর ভালোবাসার ছোট্ট একটা উপহার তোমার জন্য...
            </p>

            {/* 3D Animated Envelope Card */}
            <div 
              onClick={handleOpenEnvelope}
              className={`group cursor-pointer relative w-64 sm:w-72 h-44 sm:h-48 bg-gradient-to-br from-rose-900/60 via-pink-900/40 to-purple-950/70 rounded-2xl border-2 border-rose-500/40 backdrop-blur-xl shadow-[0_0_40px_rgba(244,63,94,0.35)] flex flex-col items-center justify-center p-6 transition-all duration-700 active:scale-95 hover:scale-105 hover:border-rose-400 ${
                isOpening ? 'scale-110 opacity-0 -translate-y-12' : 'animate-pulse'
              }`}
            >
              {/* Envelope Flap Overlay Triangle */}
              <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-rose-600/30 to-transparent pointer-events-none rounded-t-2xl border-b border-rose-400/20" />

              {/* Glowing Wax Seal */}
              <div className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-tr from-rose-600 to-pink-500 border-2 border-rose-200/80 shadow-[0_0_20px_rgba(244,63,94,0.8)] flex items-center justify-center text-white mb-2 group-hover:rotate-12 transition-transform duration-300">
                <Heart size={28} className="fill-white text-white drop-shadow" />
              </div>

              <div className="relative z-10 flex items-center gap-1.5 text-rose-100 font-bold text-sm sm:text-base tracking-wide">
                <span>Tap to Open 💌</span>
              </div>
              <span className="text-[11px] text-rose-300/80 mt-1">
                (স্ক্রিনে টাচ করে চিঠিটি খুলুন)
              </span>

              {/* Floating Little Hearts around envelope */}
              <div className="absolute -top-3 -right-2 text-rose-400 animate-bounce">
                💖
              </div>
              <div className="absolute -bottom-2 -left-2 text-pink-400 animate-pulse">
                ✨
              </div>
            </div>

            {/* Quick Helper */}
            <div className="mt-8 flex items-center gap-2 text-xs text-rose-300/60">
              <Sparkles size={14} />
              <span>Mobile-optimized with love 🎧</span>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 💖 PHASE 2: MAIN ROMANTIC PORTAL (AFTER ENVELOPE OPENS)       */}
      {/* ------------------------------------------------------------- */}
      {isEnvelopeOpened && (
        <div className="relative z-10 max-w-2xl mx-auto px-4 pt-6 sm:pt-10 transition-opacity duration-1000">
          
          {/* Header Banner */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold mb-3">
              <Heart size={12} className="fill-rose-400 text-rose-400" />
              Dedicated with love to my Suna Muna
              <Heart size={12} className="fill-rose-400 text-rose-400" />
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-pink-200 to-rose-400 leading-tight">
              My Suna Muna ❤️
            </h1>
            <p className="text-rose-200/80 text-xs sm:text-sm mt-1">
              তুমি আমার জীবনের সবচেয়ে সুন্দর উপহার। Love you forever and always! 🌸
            </p>

            {/* Replay Envelope Button */}
            <button
              onClick={() => setIsEnvelopeOpened(false)}
              className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 text-xs text-rose-400/80 hover:text-rose-300 hover:underline transition-colors"
            >
              <RotateCcw size={12} />
              <span>খামটি আবার দেখুন</span>
            </button>
          </div>

          {/* Quick Mobile Category Tabs */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 mb-8 no-scrollbar text-xs font-medium">
            {[
              { id: 'all', label: 'সবগুলো 💖' },
              { id: 'letter', label: 'প্রেমের চিঠি 💌' },
              { id: 'counter', label: 'ভালোবাসার দিন ⏳' },
              { id: 'reasons', label: '৮টি কারণ 🃏' },
              { id: 'memories', label: 'স্মৃতিগুলো 📸' },
              { id: 'game', label: 'মজার গেম 🎮' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all border ${
                  activeTab === tab.id
                    ? 'bg-rose-600 text-white border-rose-400 shadow-md shadow-rose-600/30'
                    : 'bg-white/5 border-white/10 text-rose-200 hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* ========================================================= */}
          {/* ⏳ SECTION: RELATIONSHIP LIVE COUNTER                      */}
          {/* ========================================================= */}
          {(activeTab === 'all' || activeTab === 'counter') && (
            <section className="mb-10">
              <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-rose-950/40 via-purple-950/30 to-pink-950/40 border border-rose-500/30 backdrop-blur-xl shadow-[0_0_30px_rgba(244,63,94,0.15)] relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                  <Clock size={100} className="text-rose-400" />
                </div>

                {/* Special Milestone Badges */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="p-2.5 rounded-2xl bg-white/5 border border-pink-500/20 flex items-center gap-2">
                    <span className="text-xl">🎂</span>
                    <div className="text-left">
                      <span className="block text-[10px] text-rose-300 uppercase font-semibold">Birthday (DOB)</span>
                      <span className="text-xs sm:text-sm font-bold text-rose-100">24 Dec 2000</span>
                    </div>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-white/5 border border-rose-500/20 flex items-center gap-2">
                    <span className="text-xl">💍</span>
                    <div className="text-left">
                      <span className="block text-[10px] text-rose-300 uppercase font-semibold">Anniversary</span>
                      <span className="text-xs sm:text-sm font-bold text-rose-100">18 Apr 2024</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-rose-300 text-xs font-bold uppercase tracking-wider mb-2">
                  <Clock size={14} className="text-rose-400" />
                  <span>Days of Loving You (Since 18 Apr 2024)</span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-rose-100 mb-1">
                  আমাদের ভালোবাসার দিনগুলো 💖
                </h2>
                <p className="text-xs text-rose-300/70 mb-5">
                  ১৮ এপ্রিল ২০২৪ থেকে আজ পর্যন্ত প্রতিটা সেকেন্ড শুধুই তোমার ভালোবাসায় ঘেরা:
                </p>

                {/* Counter Grid */}
                <div className="grid grid-cols-4 gap-2 sm:gap-3 text-center">
                  <div className="p-3 rounded-2xl bg-black/40 border border-rose-500/20 backdrop-blur-sm">
                    <span className="block text-2xl sm:text-3xl font-extrabold text-rose-300 font-mono">
                      {timeTogether.days}
                    </span>
                    <span className="text-[10px] sm:text-xs text-rose-200/70 uppercase">দিন</span>
                  </div>

                  <div className="p-3 rounded-2xl bg-black/40 border border-rose-500/20 backdrop-blur-sm">
                    <span className="block text-2xl sm:text-3xl font-extrabold text-pink-300 font-mono">
                      {String(timeTogether.hours).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] sm:text-xs text-rose-200/70 uppercase">ঘণ্টা</span>
                  </div>

                  <div className="p-3 rounded-2xl bg-black/40 border border-rose-500/20 backdrop-blur-sm">
                    <span className="block text-2xl sm:text-3xl font-extrabold text-purple-300 font-mono">
                      {String(timeTogether.minutes).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] sm:text-xs text-rose-200/70 uppercase">মিনিট</span>
                  </div>

                  <div className="p-3 rounded-2xl bg-black/40 border border-rose-500/20 backdrop-blur-sm animate-pulse">
                    <span className="block text-2xl sm:text-3xl font-extrabold text-rose-400 font-mono">
                      {String(timeTogether.seconds).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] sm:text-xs text-rose-200/70 uppercase">সেকেন্ড</span>
                  </div>
                </div>

                <div className="mt-4 text-center">
                  <span className="inline-block px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-[11px] text-rose-300 font-medium">
                    ✨ 18 April 2024 – Forever & Beyond with Suna Muna! 💍
                  </span>
                </div>
              </div>
            </section>
          )}

          {/* ========================================================= */}
          {/* 💌 SECTION: THE ROMANTIC LOVE LETTER                       */}
          {/* ========================================================= */}
          {(activeTab === 'all' || activeTab === 'letter') && (
            <section className="mb-10">
              <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#220d1c]/90 via-[#180914]/90 to-[#12050f]/90 border border-rose-400/30 backdrop-blur-xl shadow-[0_0_35px_rgba(244,63,94,0.2)]">
                {/* Stamp & Ribbon */}
                <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/30 text-rose-300 text-[11px]">
                  <span>💌 Sealed with Love</span>
                </div>

                <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider mb-4">
                  <Heart size={14} className="fill-rose-500" />
                  <span>My Heartfelt Words</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-rose-200 mb-4">
                  প্রিয় সোনা মুনা (Suna Muna),
                </h3>

                <div className="space-y-4 text-rose-100/90 text-sm sm:text-base leading-relaxed font-light">
                  <p>
                    পৃথিবীতে কত মানুষ থাকে, কিন্তু তোমার মতো এত সহজ, সরল আর মিষ্টি একটা মানুষ আমার জীবনে আসাটা আমার ভাগ্যের সবচেয়ে বড় পাওয়া।
                  </p>
                  <p>
                    আমার প্রতিটি ভালো লাগা, প্রতিটি স্বপ্ন আর প্রতিটি ভবিষ্যতের পরিকল্পনায় সবসময় শুধু তুমিই আছো। তোমার একটুখানি হাসি দেখার জন্য আমি পৃথিবীর সবকিছু করতে রাজি।
                  </p>
                  <p>
                    কখনো যদি মন খারাপ হয় বা দূরে থাকি, মনে রাখবে এই পৃথিবীতে একজন মানুষ আছে যে তোমাকে নিজের জীবনের চেয়েও বেশি ভালোবাসে আর সবসময় তোমার পাশে আছে।
                  </p>
                  <p className="font-medium text-rose-300 pt-2">
                    তুমি আমার জীবনের সবচেয়ে সুন্দর গল্প। সারাজীবন তোমার হাত ধরে এভাবেই ভালোবেসে যেতে চাই! 🌹
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-rose-500/20 flex items-center justify-between">
                  <div>
                    <span className="block text-xs text-rose-300/70">Forever Yours,</span>
                    <span className="font-bold text-rose-200 text-base">Ashik ❤️</span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-rose-600/30 border border-rose-400/50 flex items-center justify-center text-rose-300">
                    💍
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ========================================================= */}
          {/* 🃏 SECTION: 8 REASONS WHY I LOVE YOU (3D FLIP CARDS)      */}
          {/* ========================================================= */}
          {(activeTab === 'all' || activeTab === 'reasons') && (
            <section className="mb-10">
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-1.5 text-rose-400 text-xs font-bold uppercase tracking-wider mb-1">
                  <Gift size={14} />
                  <span>Reasons Why I Love You</span>
                </div>
                <h2 className="text-2xl font-bold text-rose-100">
                  তোমাকে ভালোবাসার কারণগুলো 🃏
                </h2>
                <p className="text-xs text-rose-300/70">
                  (কার্ডগুলোতে ট্যাপ করে মনের কথাগুলো আনলক করো!)
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 sm:gap-4">
                {reasons.map((reason) => {
                  const isFlipped = flippedCards.includes(reason.id);
                  return (
                    <div
                      key={reason.id}
                      onClick={() => toggleFlip(reason.id)}
                      className={`cursor-pointer rounded-2xl p-4 sm:p-5 border transition-all duration-300 transform active:scale-95 min-h-[160px] sm:min-h-[180px] flex flex-col justify-between ${
                        isFlipped 
                          ? 'bg-gradient-to-br from-rose-900/80 via-pink-900/70 to-purple-900/80 border-rose-400/80 shadow-[0_0_20px_rgba(244,63,94,0.3)]'
                          : 'bg-white/5 border-white/10 hover:border-rose-500/40 hover:bg-white/10'
                      }`}
                    >
                      {!isFlipped ? (
                        <div className="flex flex-col items-center justify-center text-center h-full my-auto">
                          <span className="text-3xl sm:text-4xl mb-2 animate-bounce">
                            {reason.emoji}
                          </span>
                          <h4 className="font-bold text-rose-100 text-xs sm:text-sm mb-1">
                            {reason.title}
                          </h4>
                          <span className="text-[10px] text-rose-400 flex items-center gap-1 mt-2">
                            <Sparkles size={10} /> Tap to reveal
                          </span>
                        </div>
                      ) : (
                        <div className="flex flex-col justify-between h-full text-left">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-2xl">{reason.emoji}</span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/30 text-rose-200">
                              #{reason.id}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-rose-100 leading-snug">
                            {reason.description}
                          </p>
                          <span className="text-[9px] text-rose-300/60 mt-2 block text-right">
                            Tap to close ↩️
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* ========================================================= */}
          {/* 📸 SECTION: POLAROID MEMORIES (SWIPEABLE / TOUCH)          */}
          {/* ========================================================= */}
          {(activeTab === 'all' || activeTab === 'memories') && (
            <section className="mb-10">
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-1.5 text-rose-400 text-xs font-bold uppercase tracking-wider mb-1">
                  <Camera size={14} />
                  <span>Our Beautiful Moments</span>
                </div>
                <h2 className="text-2xl font-bold text-rose-100">
                  আমাদের সুন্দর কিছু স্মৃতি 📸
                </h2>
                <p className="text-xs text-rose-300/70">
                  প্রতিটা ছবিতেই জড়িয়ে আছে এক একটা সুন্দর গল্প
                </p>
              </div>

              {/* Memory Carousel Card */}
              <div className="relative">
                <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-b from-[#1c0c19] to-[#0e040c] border border-rose-500/30 shadow-xl">
                  {/* Polaroid Frame */}
                  <div 
                    onClick={() => setSelectedPhoto(memories[activeMemoryIndex])}
                    className="cursor-pointer group relative bg-white/5 p-3 rounded-2xl border border-white/10 overflow-hidden"
                  >
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-3">
                      <img 
                        src={memories[activeMemoryIndex].image} 
                        alt={memories[activeMemoryIndex].title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] text-rose-300 font-semibold border border-white/10">
                        {memories[activeMemoryIndex].tag}
                      </div>
                    </div>

                    <h3 className="font-bold text-rose-100 text-base mb-1">
                      {memories[activeMemoryIndex].title}
                    </h3>
                    <p className="text-xs sm:text-sm text-rose-200/80 leading-relaxed mb-2">
                      {memories[activeMemoryIndex].caption}
                    </p>
                    <div className="flex items-center justify-between text-[11px] text-rose-400">
                      <span>{memories[activeMemoryIndex].date}</span>
                      <span className="flex items-center gap-1 underline">
                        Tap to zoom 🔍
                      </span>
                    </div>
                  </div>

                  {/* Navigation Controls */}
                  <div className="flex items-center justify-between mt-4">
                    <button
                      onClick={() => setActiveMemoryIndex((prev) => (prev > 0 ? prev - 1 : memories.length - 1))}
                      className="p-2.5 rounded-full bg-white/10 hover:bg-rose-500/30 text-rose-200 border border-white/10 transition-all active:scale-95"
                    >
                      <ChevronLeft size={18} />
                    </button>

                    <div className="flex items-center gap-1.5">
                      {memories.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveMemoryIndex(idx)}
                          className={`w-2.5 h-2.5 rounded-full transition-all ${
                            activeMemoryIndex === idx ? 'w-6 bg-rose-500' : 'bg-white/20'
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      onClick={() => setActiveMemoryIndex((prev) => (prev < memories.length - 1 ? prev + 1 : 0))}
                      className="p-2.5 rounded-full bg-white/10 hover:bg-rose-500/30 text-rose-200 border border-white/10 transition-all active:scale-95"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ========================================================= */}
          {/* 🎮 SECTION: "WILL YOU BE MY VALENTINE?" PLAYFUL GAME        */}
          {/* ========================================================= */}
          {(activeTab === 'all' || activeTab === 'game') && (
            <section className="mb-14">
              <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-rose-950/60 via-purple-950/40 to-pink-950/60 border-2 border-rose-500/40 backdrop-blur-xl shadow-[0_0_35px_rgba(244,63,94,0.25)] text-center overflow-hidden">
                
                {!hasSaidYes ? (
                  <>
                    <div className="w-16 h-16 rounded-full bg-rose-500/20 border border-rose-400/40 mx-auto flex items-center justify-center text-3xl mb-3 animate-bounce">
                      💍
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-rose-100 mb-2">
                      Will You Be Mine Forever? 💖
                    </h2>
                    <p className="text-xs sm:text-sm text-rose-200/80 mb-6 max-w-sm mx-auto">
                      সোনা মুনা, তুমি কি সারাজীবন আমার এভাবেই পাশে থাকবে?
                    </p>

                    {/* Dynamic Funny Quote if tried to click NO */}
                    {noAttempts > 0 && (
                      <div className="mb-4 inline-block px-4 py-1.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 text-xs font-bold animate-pulse">
                        {funnyQuotes[funnyQuoteIndex]}
                      </div>
                    )}

                    {/* Interactive Choice Buttons */}
                    <div className="relative min-h-[100px] flex items-center justify-center gap-4">
                      {/* Big Glowing YES Button */}
                      <button
                        onClick={handleYes}
                        className="px-8 py-3.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white font-bold text-base shadow-[0_0_25px_rgba(244,63,94,0.6)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2 z-10"
                      >
                        <Heart size={18} className="fill-white" />
                        <span>YES, Forever! 💖</span>
                      </button>

                      {/* Playful Dodging NO Button */}
                      <button
                        onMouseEnter={handleNoInteraction}
                        onTouchStart={handleNoInteraction}
                        onClick={handleNoInteraction}
                        style={{
                          transform: `translate(${noBtnPosition.x}px, ${noBtnPosition.y}px)`,
                          transition: 'transform 0.15s ease-out'
                        }}
                        className="px-5 py-3 rounded-full bg-white/10 border border-white/20 text-rose-300 text-sm font-medium hover:bg-white/20 active:scale-75 transition-all select-none"
                      >
                        No 🙈
                      </button>
                    </div>
                  </>
                ) : (
                  /* Celebratory State on YES */
                  <div className="py-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-rose-500 to-pink-500 mx-auto flex items-center justify-center text-4xl shadow-[0_0_40px_rgba(244,63,94,0.8)] mb-4 animate-bounce">
                      🎉
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-pink-300 to-rose-400 mb-3">
                      I Knew It! Love You Suna Muna! 💍💖
                    </h2>

                    <p className="text-sm sm:text-base text-rose-100/90 max-w-md mx-auto leading-relaxed mb-6">
                      তুমি আমার জীবনের সেরা সিদ্ধান্ত ও শ্রেষ্ঠ উপহার। <br />
                      সারাজীবন তোমার মুখে এই হাসিটাই ধরে রাখতে চাই! 🥰
                    </p>

                    <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-200 font-bold text-sm">
                      <Heart size={16} className="fill-rose-400 text-rose-400" />
                      Forever & Always Together
                      <Heart size={16} className="fill-rose-400 text-rose-400" />
                    </div>
                  </div>
                )}

              </div>
            </section>
          )}

          {/* Footer Back Home & Love Tag */}
          <div className="text-center pt-4 pb-12 text-xs text-rose-300/60 flex flex-col items-center gap-3">
            <div className="flex items-center gap-2">
              <span>Made with all my heart for Suna Muna</span>
              <Heart size={12} className="fill-rose-500 text-rose-500 inline" />
            </div>
            <Link
              to="/"
              className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-rose-300 hover:bg-white/10 hover:text-white transition-all text-xs"
            >
              ← Back to Ashik's Portfolio
            </Link>
          </div>

        </div>
      )}

      {/* Photo Zoom Lightbox Modal */}
      {selectedPhoto && (
        <div 
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full bg-[#160814] border border-rose-500/40 rounded-3xl p-4 sm:p-5 shadow-2xl"
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-3 right-3 p-2 rounded-full bg-white/10 text-rose-200 hover:bg-white/20 transition-all z-10"
            >
              <X size={18} />
            </button>

            <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-4 border border-white/10">
              <img 
                src={selectedPhoto.image} 
                alt={selectedPhoto.title}
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="text-lg font-bold text-rose-100 mb-1">{selectedPhoto.title}</h3>
            <p className="text-xs sm:text-sm text-rose-200/80 leading-relaxed mb-3">{selectedPhoto.caption}</p>
            <div className="flex items-center justify-between text-xs text-rose-400">
              <span>{selectedPhoto.date}</span>
              <span>{selectedPhoto.tag}</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
