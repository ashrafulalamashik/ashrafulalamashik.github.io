import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Bot,
  BookOpen,
  Briefcase,
  Calculator,
  Copy,
  FileText,
  FolderGit2,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from './ui/command';
import siteConfig from '../config/siteConfig';
import { blogConfig } from '../config/blogConfig';

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const onOpenTrigger = () => setOpen(true);

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', onOpenTrigger);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', onOpenTrigger);
    };
  }, []);

  const jumpToRoute = (to: string) => {
    setOpen(false);
    if (to.startsWith('/#')) {
      const targetId = to.replace('/#', '');
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 350);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    navigate(to);
  };

  const copyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      setTimeout(() => setCopiedLabel(null), 1500);
    } catch {
      // ignore clipboard restrictions
    }
    setOpen(false);
  };

  const openAiAssistant = () => {
    setOpen(false);
    window.dispatchEvent(new CustomEvent('open-ai-assistant'));
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title="Portfolio Quick Search"
      description="Jump to case studies, projects, pricing, CV, or contact Ashik"
      className="bg-zinc-950 border border-zinc-800 text-zinc-100 max-w-xl shadow-2xl"
    >
      <CommandInput
        placeholder="Search case studies, projects, pricing, or actions..."
        className="text-zinc-100 placeholder:text-zinc-500"
      />
      <CommandList className="max-h-[360px] text-zinc-200">
        <CommandEmpty className="py-8 text-center text-sm text-zinc-400">
          No matching item found. Try &ldquo;Ask AI Assistant&rdquo; or press Esc.
        </CommandEmpty>

        <CommandGroup heading="Quick Actions">
          <CommandItem
            onSelect={openAiAssistant}
            className="cursor-pointer data-[selected=true]:bg-[#22C55E]/15 data-[selected=true]:text-[#22C55E]"
          >
            <Bot className="text-[#22C55E]" />
            <span>Ask Ashik AI Assistant 2.0</span>
            <CommandShortcut>AI</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() => jumpToRoute('/#estimator')}
            className="cursor-pointer data-[selected=true]:bg-[#22C55E]/15 data-[selected=true]:text-[#22C55E]"
          >
            <Calculator className="text-[#22C55E]" />
            <span>Estimate Project Scope & Budget</span>
          </CommandItem>
          <CommandItem
            onSelect={() => jumpToRoute('/cv')}
            className="cursor-pointer data-[selected=true]:bg-[#22C55E]/15 data-[selected=true]:text-[#22C55E]"
          >
            <FileText className="text-[#22C55E]" />
            <span>View & Download Printable CV / Resume</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              setOpen(false);
              window.open('https://wa.me/8801737940250', '_blank', 'noopener,noreferrer');
            }}
            className="cursor-pointer data-[selected=true]:bg-[#22C55E]/15 data-[selected=true]:text-[#22C55E]"
          >
            <MessageCircle className="text-[#22C55E]" />
            <span>Message on WhatsApp (+880 1737-940250)</span>
          </CommandItem>
          <CommandItem
            onSelect={() => copyText('+880 1724-536134', 'Secondary Phone')}
            className="cursor-pointer data-[selected=true]:bg-[#22C55E]/15 data-[selected=true]:text-[#22C55E]"
          >
            <Phone className="text-[#22C55E]" />
            <span>
              {copiedLabel === 'Secondary Phone'
                ? 'Copied +880 1724-536134!'
                : 'Copy Direct Phone (+880 1724-536134)'}
            </span>
          </CommandItem>
          <CommandItem
            onSelect={() => copyText(siteConfig.personal.email, 'Email')}
            className="cursor-pointer data-[selected=true]:bg-[#22C55E]/15 data-[selected=true]:text-[#22C55E]"
          >
            <Mail className="text-[#22C55E]" />
            <span>Copy Email ({siteConfig.personal.email})</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator className="bg-zinc-800" />

        <CommandGroup heading="Case Studies">
          {siteConfig.caseStudies.map((cs) => (
            <CommandItem
              key={cs.slug}
              onSelect={() => jumpToRoute(`/case-study/${cs.slug}`)}
              className="cursor-pointer data-[selected=true]:bg-[#22C55E]/15 data-[selected=true]:text-[#22C55E]"
            >
              <Briefcase className="text-zinc-400" />
              <span className="truncate">{cs.title}</span>
              <CommandShortcut className="text-zinc-500">Case Study</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator className="bg-zinc-800" />

        <CommandGroup heading="Service Pricing Plans">
          {siteConfig.proposals.map((prop) => (
            <CommandItem
              key={prop.id}
              onSelect={() => jumpToRoute(`/proposal/${prop.id}`)}
              className="cursor-pointer data-[selected=true]:bg-[#22C55E]/15 data-[selected=true]:text-[#22C55E]"
            >
              <Sparkles className="text-zinc-400" />
              <span className="truncate">{prop.serviceTitle}</span>
              <CommandShortcut className="text-zinc-500">Pricing</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator className="bg-zinc-800" />

        <CommandGroup heading="Projects & Engineering Blog">
          <CommandItem
            onSelect={() => jumpToRoute('/projects')}
            className="cursor-pointer data-[selected=true]:bg-[#22C55E]/15 data-[selected=true]:text-[#22C55E]"
          >
            <FolderGit2 className="text-zinc-400" />
            <span>Browse All Portfolio Projects ({siteConfig.projects.length})</span>
          </CommandItem>
          {blogConfig
            .filter((b) => b.published)
            .map((post) => (
              <CommandItem
                key={post.slug}
                onSelect={() => jumpToRoute(`/blog/${post.slug}`)}
                className="cursor-pointer data-[selected=true]:bg-[#22C55E]/15 data-[selected=true]:text-[#22C55E]"
              >
                <BookOpen className="text-zinc-400" />
                <span className="truncate">{post.title}</span>
                <CommandShortcut className="text-zinc-500">Blog</CommandShortcut>
              </CommandItem>
            ))}
          <CommandItem
            onSelect={() => copyText(siteConfig.personal.phone, 'Primary Phone')}
            className="cursor-pointer data-[selected=true]:bg-[#22C55E]/15 data-[selected=true]:text-[#22C55E]"
          >
            <Copy className="text-zinc-400" />
            <span>Copy Primary WhatsApp Number ({siteConfig.personal.phone})</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

export default CommandPalette;
