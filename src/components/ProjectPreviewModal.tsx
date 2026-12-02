import { useState, useEffect } from 'react';
import { X, Smartphone, Tablet, Monitor, ExternalLink } from 'lucide-react';
import { createPortal } from 'react-dom';

type DeviceMode = 'mobile' | 'tablet' | 'desktop';

interface ProjectPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
  title: string;
}

export default function ProjectPreviewModal({ isOpen, onClose, url, title }: ProjectPreviewModalProps) {
  const [deviceMode, setDeviceMode] = useState<DeviceMode>('desktop');
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setIsAnimating(true);
    } else {
      document.body.style.overflow = '';
      const timer = setTimeout(() => setIsAnimating(false), 300);
      return () => clearTimeout(timer);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen && !isAnimating) return null;

  const getIframeClasses = () => {
    switch (deviceMode) {
      case 'mobile':
        return 'w-[375px] h-[667px] mx-auto rounded-3xl border-[12px] border-zinc-900 shadow-2xl';
      case 'tablet':
        return 'w-[768px] h-[1024px] mx-auto rounded-3xl border-[16px] border-zinc-900 shadow-2xl';
      case 'desktop':
      default:
        return 'w-full h-full rounded-xl border border-zinc-800 shadow-2xl';
    }
  };

  return createPortal(
    <div 
      role="dialog"
      aria-modal="true"
      aria-label={`${title} live preview`}
      className={`fixed inset-0 z-[100] flex flex-col transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      style={{
        background: 'rgba(10, 10, 10, 0.4)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
      onClick={onClose}
    >
      {/* Header */}
      <div 
        className="flex-none flex flex-wrap items-center justify-between gap-2 p-3 sm:p-4 bg-zinc-950/90 border-b border-zinc-800/80 backdrop-blur-md z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 min-w-0">
          <h2 className="text-white font-semibold text-base sm:text-lg truncate">{title}</h2>
          <span className="hidden sm:inline-block text-xs px-2 py-1 bg-[#22C55E]/10 text-[#22C55E] rounded-full border border-[#22C55E]/20 whitespace-nowrap">
            Live Preview
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Device Toggles */}
          <div className="flex items-center bg-zinc-900 rounded-lg p-1 mr-1 sm:mr-2 border border-zinc-800">
            <button
              onClick={() => setDeviceMode('mobile')}
              className={`p-2 rounded-md transition-colors ${deviceMode === 'mobile' ? 'bg-[#22C55E]/20 text-[#22C55E]' : 'text-zinc-400 hover:text-white'}`}
              title="Mobile (375x667)"
              aria-label="Mobile Preview"
            >
              <Smartphone size={18} />
            </button>
            <button
              onClick={() => setDeviceMode('tablet')}
              className={`p-2 rounded-md transition-colors ${deviceMode === 'tablet' ? 'bg-[#22C55E]/20 text-[#22C55E]' : 'text-zinc-400 hover:text-white'}`}
              title="Tablet (768x1024)"
              aria-label="Tablet Preview"
            >
              <Tablet size={18} />
            </button>
            <button
              onClick={() => setDeviceMode('desktop')}
              className={`p-2 rounded-md transition-colors ${deviceMode === 'desktop' ? 'bg-[#22C55E]/20 text-[#22C55E]' : 'text-zinc-400 hover:text-white'}`}
              title="Desktop (Full Width)"
              aria-label="Desktop Preview"
            >
              <Monitor size={18} />
            </button>
          </div>
          
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 hover:bg-[#22C55E] text-zinc-200 hover:text-black border border-zinc-700 hover:border-[#22C55E] rounded-lg text-xs font-medium transition-all"
              title="Open in new tab"
            >
              <span className="hidden sm:inline">Open Live Site</span>
              <ExternalLink size={15} />
            </a>
          )}

          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
            aria-label="Close Preview"
          >
            <X size={22} />
          </button>
        </div>
      </div>

      {/* Embedded Preview Helper Notice */}
      {url && (
        <div
          className="flex-none bg-zinc-950/75 border-b border-zinc-800/60 px-4 py-1.5 text-center text-[11px] text-zinc-400"
          onClick={(e) => e.stopPropagation()}
        >
          Some production sites restrict embedded frames for security. If blank,{' '}
          <a href={url} target="_blank" rel="noopener noreferrer" className="text-[#22C55E] hover:underline font-medium">
            open directly in a new tab ↗
          </a>
        </div>
      )}

      {/* Content Area */}
      <div className="flex-1 overflow-auto p-4 sm:p-8 flex items-center justify-center relative">
        {isOpen && (
          <div 
            className={`transition-all duration-500 ease-in-out relative ${getIframeClasses()}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Loading Indicator (shows behind iframe until it loads) */}
            <div className="absolute inset-0 flex items-center justify-center -z-10">
              <div className="w-8 h-8 border-4 border-[#22C55E]/30 border-t-[#22C55E] rounded-full animate-spin"></div>
            </div>
            <iframe
              src={url}
              title={`Preview of ${title}`}
              className="w-full h-full bg-white rounded-[inherit] outline-none border-none"
              sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
            />
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
