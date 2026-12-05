import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Grid,
  Monitor,
  MoveHorizontal,
  Play,
  RotateCcw,
  Smartphone,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { EnquiryTopic } from './Navbar';
import { TesseloMark, TesseloWordmark } from './TesseloMark';

interface BioPageProps {
  onBackHome: (targetSectionId?: string) => void;
  onOpenProjectsPage?: () => void;
  onOpenEnquiry: (topic?: EnquiryTopic, tierId?: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;
const FAST_SPRING = { type: 'spring', stiffness: 420, damping: 30, mass: 0.7 } as const;

interface PhraseTrigger {
  phrase: string;
  hint: string;
  onActivate: () => void;
}

interface StoryChapter {
  id: string;
  num: string;
  label: string;
  heading: string;
  paragraph: string;
  note: string;
}

const STORY_CHAPTERS: readonly StoryChapter[] = [
  {
    id: 'origin',
    num: '01',
    label: 'The idea',
    heading: 'A site that feels like yours',
    paragraph:
      'Tesselo started with a simple idea: every business should have a website that feels like its own.',
    note: 'Try switching the style, color, or layout to see how the feel changes.',
  },
  {
    id: 'people',
    num: '02',
    label: 'The people',
    heading: 'Fresh start or thoughtful refresh',
    paragraph:
      "We enjoy taking an idea, understanding the people behind it, and figuring out how to bring it to life online. Sometimes that means starting from scratch, sometimes it means rethinking what's already there.",
    note: 'Compare an older crowded page with a calmer refresh, or build from a blank page.',
  },
  {
    id: 'craft',
    num: '03',
    label: 'Little things',
    heading: 'Clear and easy on every device',
    paragraph:
      "We take our time with the little things, from how a page looks to how it actually works. Because we believe a good website isn't just about looking nice. It should feel right for the business and make sense to the people visiting it.",
    note: 'Switch between phone and desktop, adjust text size, or test the button.',
  },
  {
    id: 'on-the-web',
    num: '04',
    label: 'On the web',
    heading: 'From first sketch to live site',
    paragraph:
      "That's pretty much what we do. We design, build, and bring ideas to life on the web.",
    note: 'Step through how we turn an early idea into a finished website.',
  },
] as const;

const BIO_SOCIALS = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@tesselo.studio',
    note: 'Work in progress, layouts, and visual notes.',
    href: 'https://www.instagram.com/tesselo.studio?cnvx=MWxxcGpqY2VlZHFudg==',
  },
] as const;

const SITE_STYLES = [
  {
    id: 'editorial',
    label: 'Editorial',
    kicker: 'Story-led website',
    headline: 'Warm, confident storytelling',
    cta: 'Read our story',
  },
  {
    id: 'shop',
    label: 'Online store',
    kicker: 'Retail & products',
    headline: 'Simple browsing from first look to checkout',
    cta: 'Shop collection',
  },
  {
    id: 'tool',
    label: 'Simple app',
    kicker: 'Everyday web tool',
    headline: 'Clear, fast, and easy to pick up',
    cta: 'Open workspace',
  },
] as const;

const COLOR_CHOICES = [
  { id: 'sky', label: 'Sky blue', hex: '#74B1E2' },
  { id: 'ice', label: 'Soft ice', hex: '#DCE9F9' },
  { id: 'ivory', label: 'Warm white', hex: '#FBF9F5' },
] as const;

const PAGE_SECTIONS = [
  { id: 'hero', label: 'Intro header' },
  { id: 'gallery', label: 'Photo gallery' },
  { id: 'contact', label: 'Contact button' },
] as const;

const FOCUS_RING =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060C18]';

function renderInteractiveParagraph(
  text: string,
  triggers: PhraseTrigger[],
  isActiveChapter: boolean,
  onSelectChapter: () => void
): ReactNode {
  if (triggers.length === 0) return text;

  const segments: Array<{ text: string; trigger?: PhraseTrigger }> = [];
  let cursor = 0;

  const matches = triggers
    .map((trigger) => ({
      trigger,
      index: text.toLowerCase().indexOf(trigger.phrase.toLowerCase()),
    }))
    .filter((m) => m.index !== -1)
    .sort((a, b) => a.index - b.index);

  for (const match of matches) {
    if (match.index < cursor) continue;
    if (match.index > cursor) {
      segments.push({ text: text.slice(cursor, match.index) });
    }
    segments.push({
      text: text.slice(match.index, match.index + match.trigger.phrase.length),
      trigger: match.trigger,
    });
    cursor = match.index + match.trigger.phrase.length;
  }

  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor) });
  }

  return segments.map((seg, idx) => {
    if (!seg.trigger) {
      return <span key={idx}>{seg.text}</span>;
    }

    const { trigger } = seg;
    return (
      <button
        key={`${idx}-${seg.text}`}
        type="button"
        title={trigger.hint}
        aria-label={`${seg.text} — ${trigger.hint}`}
        onClick={(e) => {
          e.stopPropagation();
          onSelectChapter();
          trigger.onActivate();
        }}
        className={`inline cursor-pointer rounded px-1 -mx-0.5 py-0.5 text-left transition-colors duration-150 ${FOCUS_RING} ${
          isActiveChapter
            ? 'bg-[#74B1E2]/18 text-[#F5F9FF] underline decoration-[#94CAF2] decoration-1 underline-offset-4 hover:bg-[#74B1E2]/30'
            : 'text-white underline decoration-white/40 decoration-dotted underline-offset-4 hover:bg-[#74B1E2]/16 hover:text-[#DCE9F9]'
        }`}
      >
        {seg.text}
      </button>
    );
  });
}

export function BioPage({ onBackHome, onOpenProjectsPage, onOpenEnquiry }: BioPageProps) {
  const prefersReducedMotion = !!useReducedMotion();

  const [activeChapter, setActiveChapter] = useState(0);
  const [titleBounce, setTitleBounce] = useState(0);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  // Part 1: Style switcher
  const [styleIdx, setStyleIdx] = useState(0);
  const [layoutMode, setLayoutMode] = useState<'centered' | 'side'>('centered');
  const [colorIdx, setColorIdx] = useState(0);

  // Part 2: Refresh slider vs From scratch
  const [buildPath, setBuildPath] = useState<'refresh' | 'scratch'>('refresh');
  const [splitPercent, setSplitPercent] = useState(50);
  const [scratchLayers, setScratchLayers] = useState<Record<string, boolean>>({
    menu: true,
    headline: true,
    button: true,
  });

  // Part 3: Little things & device accessibility
  const [deviceView, setDeviceView] = useState<'desktop' | 'phone'>('desktop');
  const [showGuides, setShowGuides] = useState(false);
  const [textSize, setTextSize] = useState<'standard' | 'large'>('standard');
  const [buttonTapped, setButtonTapped] = useState(false);
  const [tapRippleKey, setTapRippleKey] = useState(0);

  // Part 4: Design -> Build -> Go live
  const [stepIdx, setStepIdx] = useState<0 | 1 | 2>(0);
  const [autoPlaying, setAutoPlaying] = useState(false);
  const [pickedSections, setPickedSections] = useState<Record<string, boolean>>({
    hero: true,
    gallery: true,
    contact: true,
  });
  const [saidHello, setSaidHello] = useState(false);

  // Copy feedback
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Refs
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const previewPanelRef = useRef<HTMLDivElement | null>(null);
  const splitBoxRef = useRef<HTMLDivElement | null>(null);
  const beforeLayerRef = useRef<HTMLDivElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const splitValRef = useRef(50);

  useEffect(() => {
    if (!copiedKey) return;
    const t = window.setTimeout(() => setCopiedKey(null), 1800);
    return () => window.clearTimeout(t);
  }, [copiedKey]);

  useEffect(() => {
    if (!autoPlaying) return;
    const t = window.setTimeout(() => {
      setStepIdx((prev) => {
        if (prev === 0) return 1;
        setAutoPlaying(false);
        return 2;
      });
    }, 1100);
    return () => window.clearTimeout(t);
  }, [autoPlaying, stepIdx]);

  const selectChapter = (idx: number, announce = true) => {
    setActiveChapter(idx);
    if (announce) {
      setLiveAnnouncement(`Showing part ${idx + 1}: ${STORY_CHAPTERS[idx].label}`);
    }
  };

  const scrollPreviewIntoViewOnMobile = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      previewPanelRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % STORY_CHAPTERS.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + STORY_CHAPTERS.length) % STORY_CHAPTERS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = STORY_CHAPTERS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      selectChapter(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const applySplitVisual = (pct: number) => {
    const clamped = Math.min(88, Math.max(12, pct));
    splitValRef.current = clamped;
    if (beforeLayerRef.current) {
      beforeLayerRef.current.style.clipPath = `inset(0 ${(100 - clamped).toFixed(2)}% 0 0)`;
    }
    if (dividerRef.current) {
      dividerRef.current.style.left = `${clamped.toFixed(2)}%`;
    }
  };

  const updateSplitFromPointer = (clientX: number) => {
    const box = splitBoxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const pct = ((clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    applySplitVisual(pct);
  };

  const handleCopy = (key: string, value: string, label: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    setLiveAnnouncement(`${label} copied to clipboard`);
  };

  const handlePlayTour = () => {
    setSaidHello(false);
    setStepIdx(0);
    setAutoPlaying(true);
    setLiveAnnouncement('Playing three-step walkthrough');
  };

  const chapter = STORY_CHAPTERS[activeChapter];
  const currentStyle = SITE_STYLES[styleIdx];
  const currentColor = COLOR_CHOICES[colorIdx];
  const selectedSectionCount = Object.values(pickedSections).filter(Boolean).length;

  const triggersByChapter: Record<number, PhraseTrigger[]> = {
    0: [
      {
        phrase: 'simple idea',
        hint: 'See the editorial style',
        onActivate: () => {
          setStyleIdx(0);
          scrollPreviewIntoViewOnMobile();
        },
      },
      {
        phrase: 'feels like its own',
        hint: 'Try the next site style',
        onActivate: () => {
          setStyleIdx((prev) => (prev + 1) % SITE_STYLES.length);
          scrollPreviewIntoViewOnMobile();
        },
      },
    ],
    1: [
      {
        phrase: 'starting from scratch',
        hint: 'Build from a blank page',
        onActivate: () => {
          setBuildPath('scratch');
          scrollPreviewIntoViewOnMobile();
        },
      },
      {
        phrase: "rethinking what's already there",
        hint: 'Compare old vs. refreshed site',
        onActivate: () => {
          setBuildPath('refresh');
          scrollPreviewIntoViewOnMobile();
        },
      },
    ],
    2: [
      {
        phrase: 'how a page looks',
        hint: 'Toggle alignment guides',
        onActivate: () => {
          setShowGuides((g) => !g);
          scrollPreviewIntoViewOnMobile();
        },
      },
      {
        phrase: 'how it actually works',
        hint: 'Test the button response',
        onActivate: () => {
          setButtonTapped((v) => !v);
          setTapRippleKey((k) => k + 1);
          scrollPreviewIntoViewOnMobile();
        },
      },
    ],
    3: [
      {
        phrase: 'design',
        hint: 'Show step 1: Design',
        onActivate: () => {
          setAutoPlaying(false);
          setStepIdx(0);
          scrollPreviewIntoViewOnMobile();
        },
      },
      {
        phrase: 'build',
        hint: 'Show step 2: Build',
        onActivate: () => {
          setAutoPlaying(false);
          setStepIdx(1);
          scrollPreviewIntoViewOnMobile();
        },
      },
      {
        phrase: 'bring ideas to life on the web',
        hint: 'Show step 3: Live site',
        onActivate: () => {
          setAutoPlaying(false);
          setStepIdx(2);
          setSaidHello(false);
          scrollPreviewIntoViewOnMobile();
        },
      },
    ],
  };

  return (
    <motion.div
      key="bio-page-root"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: EASE }}
      className="relative min-h-screen w-full overflow-x-clip bg-black text-white"
    >
      {/* Screen-reader live updates */}
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </span>

      {/* Soft top ambient blue glow (single radial gradient, GPU fast) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_56%_46%_at_50%_0%,rgba(116,177,226,0.16)_0%,rgba(8,18,36,0.42)_55%,transparent_100%)]"
      />

      <main
        id="main-content"
        tabIndex={-1}
        aria-label="About Tesselo"
        className="ll-container relative z-10 pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 focus:outline-none"
      >
        {/* Top Return Row */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: EASE }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.1] pb-5"
        >
          <button
            type="button"
            onClick={() => onBackHome()}
            className={`group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-[#080F1E] px-5 py-2 font-body text-[13.5px] font-medium text-white/95 transition-colors duration-150 hover:border-[#74B1E2]/60 hover:text-white active:scale-[0.98] cursor-pointer whitespace-nowrap ${FOCUS_RING}`}
          >
            <ArrowLeft
              className="h-4 w-4 text-[#94CAF2] transition-transform duration-150 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to home</span>
          </button>

          <p className="flex items-center gap-2.5 text-[13.5px] text-white/70">
            <span className="font-medium text-[#94CAF2]">About us</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              Part {activeChapter + 1} of {STORY_CHAPTERS.length}
            </span>
          </p>
        </motion.div>

        {/* Hero Heading */}
        <section className="pt-9 pb-8 sm:pt-12 sm:pb-10">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.03, ease: EASE }}
            className="mb-4 flex items-center gap-2.5 text-[13.5px] font-medium text-[#94CAF2]"
          >
            <TesseloMark className="h-[15px] w-auto" />
            <span>Our story</span>
          </motion.p>

          <h1 className="relative max-w-[20ch] font-heading text-[clamp(2.85rem,7.4vw,5.75rem)] font-normal leading-[0.98] tracking-tight text-[#FBF9F5] [text-wrap:balance]">
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
              className="inline-block"
            >
              So, what is
            </motion.span>{' '}
            <motion.button
              key={titleBounce}
              type="button"
              onClick={() => setTitleBounce((b) => b + 1)}
              aria-label="Tesselo"
              initial={
                prefersReducedMotion
                  ? false
                  : titleBounce === 0
                  ? { opacity: 0, y: 14, scale: 0.96 }
                  : { scale: 0.94, rotate: -1.2 }
              }
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.025, y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              transition={FAST_SPRING}
              className={`group relative inline-block cursor-pointer align-baseline rounded-xl text-left font-script text-[1.22em] font-normal leading-none ${FOCUS_RING}`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-6 -inset-y-2 -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(116,177,226,0.28)_0%,rgba(95,156,216,0.08)_52%,transparent_76%)] opacity-85 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span className="ll-script-blue-fill whitespace-nowrap select-none">
                Tesselo?
              </span>
            </motion.button>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.12, ease: EASE }}
            className="mt-4 max-w-xl font-body text-[15.5px] leading-relaxed text-white/70"
          >
            Pick a section or tap any highlighted words to try a quick example. Works smoothly on
            phone, tablet, keyboard, and desktop.
          </motion.p>

          {/* Accessible Horizontal-Safe Chapter Tabs (44px+ touch targets, arrow-key navigation) */}
          <div
            role="tablist"
            aria-label="Our story sections"
            className="-mx-1 mt-6 flex items-center gap-2 overflow-x-auto px-1 pb-1 sm:mt-8 sm:flex-wrap sm:overflow-visible"
          >
            {STORY_CHAPTERS.map((item, idx) => {
              const selected = idx === activeChapter;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`bio-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="bio-example-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectChapter(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 font-body text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 active:scale-[0.98] cursor-pointer ${FOCUS_RING} ${
                    selected
                      ? 'border-[#DCE9F9] bg-[#F0F6FF] text-[#060D1A]'
                      : 'border-white/15 bg-[#070D19] text-white/80 hover:border-[#74B1E2]/55 hover:text-white'
                  }`}
                >
                  <span
                    className={`font-space-mono text-[11px] tabular-nums ${
                      selected ? 'text-[#2F639C]' : 'text-[#94CAF2]'
                    }`}
                  >
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Clean Two-Column Layout: Story List (Left) + Single-Surface Interactive Panel (Right) */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Clean Editorial Story Rows (hairline dividers instead of heavy stacked cards) */}
          <div className="lg:col-span-6">
            <div className="divide-y divide-white/[0.1] border-t border-b border-white/[0.1]">
              {STORY_CHAPTERS.map((item, idx) => {
                const isActive = idx === activeChapter;
                return (
                  <motion.div
                    key={item.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.36, delay: 0.06 + idx * 0.04, ease: EASE }}
                    onClick={() => selectChapter(idx)}
                    className={`relative py-6 transition-colors duration-200 sm:py-7 ${
                      isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-start gap-4 sm:gap-5">
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 shrink-0 font-heading text-[1.9rem] italic leading-none tabular-nums transition-colors duration-200 ${
                          isActive ? 'text-[#94CAF2]' : 'text-white/35'
                        }`}
                      >
                        {item.num}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              selectChapter(idx);
                            }}
                            aria-current={isActive ? 'step' : undefined}
                            className={`inline-flex min-h-[32px] items-center gap-2 rounded text-left text-[13px] font-medium transition-colors cursor-pointer ${FOCUS_RING} ${
                              isActive ? 'text-[#94CAF2]' : 'text-white/75 hover:text-white'
                            }`}
                          >
                            <span>{item.label}</span>
                          </button>

                          {isActive ? (
                            <span className="text-[12.5px] text-white/65">Showing example</span>
                          ) : (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                selectChapter(idx);
                                scrollPreviewIntoViewOnMobile();
                              }}
                              className={`text-[12.5px] text-white/65 underline-offset-4 hover:text-white hover:underline cursor-pointer rounded px-1 ${FOCUS_RING}`}
                            >
                              Try example
                            </button>
                          )}
                        </div>

                        <p
                          className={`font-body text-[16px] leading-[1.72] sm:text-[17.5px] ${
                            isActive ? 'text-[#FBF9F5]' : 'text-white/82'
                          }`}
                        >
                          {renderInteractiveParagraph(
                            item.paragraph,
                            triggersByChapter[idx] ?? [],
                            isActive,
                            () => selectChapter(idx)
                          )}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Clean Single-Surface Interactive Example Panel (no nested card clutter) */}
          <div
            ref={previewPanelRef}
            id="bio-example-panel"
            role="tabpanel"
            aria-labelledby={`bio-tab-${chapter.id}`}
            className="lg:sticky lg:top-8 lg:col-span-6"
          >
            <div className="rounded-2xl border border-white/[0.14] bg-[#070D19] p-5 sm:p-7">
              {/* Quiet Header + Prev/Next */}
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.09] pb-4">
                <p className="flex items-center gap-2 text-[13px] text-white/70">
                  <span className="font-medium text-[#94CAF2]">Try it out</span>
                  <span aria-hidden="true">·</span>
                  <span>{chapter.label}</span>
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous part"
                    onClick={() =>
                      selectChapter(
                        (activeChapter - 1 + STORY_CHAPTERS.length) % STORY_CHAPTERS.length
                      )
                    }
                    className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white/85 transition-colors hover:border-[#94CAF2]/70 hover:text-white active:scale-95 cursor-pointer ${FOCUS_RING}`}
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next part"
                    onClick={() => selectChapter((activeChapter + 1) % STORY_CHAPTERS.length)}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white/85 transition-colors hover:border-[#94CAF2]/70 hover:text-white active:scale-95 cursor-pointer ${FOCUS_RING}`}
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Clean Progress Line */}
              <div className="h-px w-full overflow-hidden bg-white/[0.08]">
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{ scaleX: (activeChapter + 1) / STORY_CHAPTERS.length }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="h-full w-full origin-left bg-[#74B1E2]"
                />
              </div>

              {/* Demo Body */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={chapter.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: EASE }}
                  className="pt-5 space-y-6"
                >
                  <div>
                    <h2 className="font-heading text-[1.95rem] font-normal leading-[1.08] tracking-tight text-[#FBF9F5]">
                      {chapter.heading}
                    </h2>
                    <p className="mt-1.5 font-body text-[14.5px] leading-relaxed text-white/72">
                      {chapter.note}
                    </p>
                  </div>

                  {/* DEMO 01: Style, color & layout */}
                  {activeChapter === 0 && (
                    <div className="space-y-5">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="text-[13px] text-white/70">Website style</span>
                          <div className="flex items-center gap-2" role="group" aria-label="Accent color">
                            {COLOR_CHOICES.map((opt, idx) => (
                              <button
                                key={opt.id}
                                type="button"
                                aria-label={`Color: ${opt.label}`}
                                aria-pressed={colorIdx === idx}
                                title={opt.label}
                                onClick={() => setColorIdx(idx)}
                                className={`flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-150 cursor-pointer ${FOCUS_RING} ${
                                  colorIdx === idx
                                    ? 'border-white scale-105'
                                    : 'border-white/20 opacity-75 hover:opacity-100'
                                }`}
                              >
                                <span
                                  className="h-5 w-5 rounded-full"
                                  style={{ backgroundColor: opt.hex }}
                                />
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2" role="group" aria-label="Website style">
                          {SITE_STYLES.map((item, idx) => (
                            <button
                              key={item.id}
                              type="button"
                              aria-pressed={styleIdx === idx}
                              onClick={() => setStyleIdx(idx)}
                              className={`min-h-[44px] rounded-full border px-4 py-2 text-[13px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${FOCUS_RING} ${
                                styleIdx === idx
                                  ? 'border-[#DCE9F9] bg-[#F0F6FF] text-[#060D1A]'
                                  : 'border-white/15 bg-black/40 text-white/80 hover:border-white/35 hover:text-white'
                              }`}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <span className="text-[13px] text-white/70">Layout</span>
                          <div
                            className="inline-flex rounded-full border border-white/15 bg-black/60 p-1"
                            role="group"
                            aria-label="Layout alignment"
                          >
                            {(
                              [
                                { id: 'centered', label: 'Centered' },
                                { id: 'side', label: 'Side by side' },
                              ] as const
                            ).map((mode) => (
                              <button
                                key={mode.id}
                                type="button"
                                aria-pressed={layoutMode === mode.id}
                                onClick={() => setLayoutMode(mode.id)}
                                className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${FOCUS_RING} ${
                                  layoutMode === mode.id
                                    ? 'bg-[#74B1E2]/28 text-white'
                                    : 'text-white/70 hover:text-white'
                                }`}
                              >
                                {mode.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Single Clean Preview Stage */}
                      <div className="rounded-xl border border-white/[0.12] bg-[#040811] p-6">
                        <div
                          className={`flex gap-5 ${
                            layoutMode === 'centered'
                              ? 'flex-col items-center text-center'
                              : 'flex-col items-start text-left sm:flex-row sm:items-center sm:justify-between'
                          }`}
                        >
                          <div className={layoutMode === 'centered' ? 'max-w-xs' : 'max-w-[270px]'}>
                            <span
                              className="text-[12.5px] font-medium transition-colors duration-200"
                              style={{ color: currentColor.hex }}
                            >
                              {currentStyle.kicker}
                            </span>
                            <motion.h3
                              key={currentStyle.id}
                              initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.18, ease: EASE }}
                              className="mt-1.5 font-heading text-[1.6rem] leading-[1.1] text-white"
                            >
                              {currentStyle.headline}
                            </motion.h3>
                          </div>

                          <span
                            style={{ backgroundColor: currentColor.hex }}
                            className="inline-flex min-h-[42px] shrink-0 items-center rounded-full px-5 py-2 text-[13px] font-medium text-[#060D1A] transition-colors duration-200"
                          >
                            {currentStyle.cta}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* DEMO 02: Before/After direct-DOM drag slider vs Blank page */}
                  {activeChapter === 1 && (
                    <div className="space-y-5">
                      <div
                        className="grid grid-cols-1 gap-2 sm:grid-cols-2"
                        role="group"
                        aria-label="Choose starting point"
                      >
                        <button
                          type="button"
                          aria-pressed={buildPath === 'refresh'}
                          onClick={() => setBuildPath('refresh')}
                          className={`min-h-[44px] rounded-full border px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${FOCUS_RING} ${
                            buildPath === 'refresh'
                              ? 'border-[#DCE9F9] bg-[#F0F6FF] text-[#060D1A]'
                              : 'border-white/15 bg-black/40 text-white/80 hover:border-white/35 hover:text-white'
                          }`}
                        >
                          Refresh an old site
                        </button>
                        <button
                          type="button"
                          aria-pressed={buildPath === 'scratch'}
                          onClick={() => setBuildPath('scratch')}
                          className={`min-h-[44px] rounded-full border px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${FOCUS_RING} ${
                            buildPath === 'scratch'
                              ? 'border-[#DCE9F9] bg-[#F0F6FF] text-[#060D1A]'
                              : 'border-white/15 bg-black/40 text-white/80 hover:border-white/35 hover:text-white'
                          }`}
                        >
                          Start from scratch
                        </button>
                      </div>

                      {buildPath === 'refresh' ? (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-[13px] text-white/70">
                            <span>Old site</span>
                            <span className="text-[#94CAF2]">After Tesselo</span>
                          </div>

                          <div
                            ref={splitBoxRef}
                            aria-hidden="true"
                            onPointerDown={(e) => {
                              draggingRef.current = true;
                              e.currentTarget.setPointerCapture(e.pointerId);
                              updateSplitFromPointer(e.clientX);
                            }}
                            onPointerMove={(e) => {
                              if (!draggingRef.current) return;
                              updateSplitFromPointer(e.clientX);
                            }}
                            onPointerUp={() => {
                              draggingRef.current = false;
                              setSplitPercent(Math.round(splitValRef.current));
                            }}
                            onPointerCancel={() => {
                              draggingRef.current = false;
                              setSplitPercent(Math.round(splitValRef.current));
                            }}
                            className="relative h-[196px] select-none overflow-hidden rounded-xl border border-white/15 bg-black cursor-ew-resize touch-none"
                          >
                            {/* AFTER */}
                            <div className="absolute inset-0 flex flex-col justify-between bg-[#081325] p-5">
                              <div className="flex items-center justify-between">
                                <TesseloMark className="h-3.5 w-auto" />
                                <span className="text-[12px] font-medium text-[#94CAF2]">
                                  After Tesselo
                                </span>
                              </div>
                              <div>
                                <p className="font-heading text-[1.55rem] leading-tight text-white">
                                  Clear story, room to breathe.
                                </p>
                                <p className="mt-1 text-[13px] text-white/75">
                                  Visitors immediately understand what you offer.
                                </p>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="rounded-full bg-[#F0F6FF] px-3.5 py-1.5 text-[12px] font-medium text-[#060D1A]">
                                  Get in touch
                                </span>
                                <span className="text-[12px] text-white/70">See work</span>
                              </div>
                            </div>

                            {/* BEFORE */}
                            <div
                              ref={beforeLayerRef}
                              className="absolute inset-0 flex flex-col justify-between bg-[#18191E] p-5"
                              style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-[12px] text-white/65">Old site</span>
                                <span className="h-2 w-12 rounded bg-white/20" />
                              </div>
                              <div className="space-y-2">
                                <div className="h-3 w-4/5 rounded bg-white/25" />
                                <div className="h-2.5 w-3/5 rounded bg-white/15" />
                                <div className="mt-2.5 grid grid-cols-3 gap-2">
                                  <div className="h-11 rounded border border-white/15 bg-white/[0.05]" />
                                  <div className="h-11 rounded border border-white/15 bg-white/[0.05]" />
                                  <div className="h-11 rounded border border-white/15 bg-white/[0.05]" />
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <span className="h-6 w-16 rounded bg-white/25" />
                                <span className="h-6 w-14 rounded border border-white/20" />
                              </div>
                            </div>

                            {/* Handle */}
                            <div
                              ref={dividerRef}
                              style={{ left: `${splitPercent}%` }}
                              className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-[#94CAF2]"
                            >
                              <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#94CAF2] bg-[#060D1A] text-white shadow-lg">
                                <MoveHorizontal className="h-4 w-4" />
                              </div>
                            </div>
                          </div>

                          {/* Full-width accessible keyboard/touch slider */}
                          <label className="block pt-1">
                            <span className="sr-only">
                              Compare old site with refreshed Tesselo site
                            </span>
                            <input
                              type="range"
                              min={12}
                              max={88}
                              value={splitPercent}
                              aria-valuetext={`${splitPercent}% showing old site, ${100 - splitPercent}% showing refreshed site`}
                              onChange={(e) => {
                                const next = Number(e.target.value);
                                setSplitPercent(next);
                                applySplitVisual(next);
                              }}
                              className={`h-8 w-full cursor-pointer accent-[#74B1E2] ${FOCUS_RING}`}
                            />
                          </label>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="flex flex-wrap gap-2" role="group" aria-label="Page parts">
                            {(
                              [
                                { id: 'menu', label: 'Top menu' },
                                { id: 'headline', label: 'Your message' },
                                { id: 'button', label: 'Contact button' },
                              ] as const
                            ).map((layer) => {
                              const on = !!scratchLayers[layer.id];
                              return (
                                <button
                                  key={layer.id}
                                  type="button"
                                  aria-pressed={on}
                                  onClick={() =>
                                    setScratchLayers((prev) => ({
                                      ...prev,
                                      [layer.id]: !prev[layer.id],
                                    }))
                                  }
                                  className={`min-h-[44px] rounded-full border px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${FOCUS_RING} ${
                                    on
                                      ? 'border-[#94CAF2]/75 bg-[#74B1E2]/20 text-white'
                                      : 'border-white/15 bg-black/40 text-white/70 hover:text-white'
                                  }`}
                                >
                                  {on ? `✓ ${layer.label}` : `+ ${layer.label}`}
                                </button>
                              );
                            })}
                          </div>

                          <div className="flex min-h-[164px] flex-col justify-between rounded-xl border border-dashed border-white/25 bg-[#040811] p-5">
                            {scratchLayers.menu ? (
                              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                                <TesseloWordmark className="h-2.5 w-auto" />
                                <span className="text-[12px] text-white/65">Work · About</span>
                              </div>
                            ) : (
                              <div className="h-4" />
                            )}

                            {scratchLayers.headline ? (
                              <p className="my-3 font-heading text-[1.5rem] leading-tight text-white">
                                Shaped around your own words, never forced into a box.
                              </p>
                            ) : (
                              <p className="my-3 text-[13.5px] text-white/60">
                                Turn on &ldquo;Your message&rdquo; above to see it here.
                              </p>
                            )}

                            {scratchLayers.button ? (
                              <div className="flex items-center justify-between">
                                <span className="rounded-full bg-[#F0F6FF] px-4 py-1.5 text-[12.5px] font-medium text-[#060D1A]">
                                  Say hello
                                </span>
                                <span className="text-[12.5px] text-[#94CAF2]">Ready to share</span>
                              </div>
                            ) : (
                              <div className="h-6" />
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* DEMO 03: Device Accessibility (Phone vs Desktop, Text Size, Guides, Tap Feel) */}
                  {activeChapter === 2 && (
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <div
                          className="inline-flex rounded-full border border-white/15 bg-black/60 p-1"
                          role="group"
                          aria-label="Preview device size"
                        >
                          <button
                            type="button"
                            aria-pressed={deviceView === 'desktop'}
                            onClick={() => setDeviceView('desktop')}
                            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${FOCUS_RING} ${
                              deviceView === 'desktop'
                                ? 'bg-[#F0F6FF] text-[#060D1A]'
                                : 'text-white/75 hover:text-white'
                            }`}
                          >
                            <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Desktop</span>
                          </button>
                          <button
                            type="button"
                            aria-pressed={deviceView === 'phone'}
                            onClick={() => setDeviceView('phone')}
                            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${FOCUS_RING} ${
                              deviceView === 'phone'
                                ? 'bg-[#F0F6FF] text-[#060D1A]'
                                : 'text-white/75 hover:text-white'
                            }`}
                          >
                            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Phone</span>
                          </button>
                        </div>

                        <button
                          type="button"
                          aria-pressed={textSize === 'large'}
                          onClick={() =>
                            setTextSize((s) => (s === 'standard' ? 'large' : 'standard'))
                          }
                          className={`inline-flex min-h-[44px] items-center rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${FOCUS_RING} ${
                            textSize === 'large'
                              ? 'border-[#94CAF2]/75 bg-[#74B1E2]/20 text-white'
                              : 'border-white/15 bg-black/40 text-white/80 hover:text-white'
                          }`}
                        >
                          {textSize === 'large' ? 'Larger text: On' : 'Larger text'}
                        </button>

                        <button
                          type="button"
                          aria-pressed={showGuides}
                          onClick={() => setShowGuides((g) => !g)}
                          className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${FOCUS_RING} ${
                            showGuides
                              ? 'border-[#94CAF2]/75 bg-[#74B1E2]/20 text-white'
                              : 'border-white/15 bg-black/40 text-white/80 hover:text-white'
                          }`}
                        >
                          <Grid className="h-3.5 w-3.5 text-[#94CAF2]" aria-hidden="true" />
                          <span>Guides</span>
                        </button>
                      </div>

                      <div className="flex justify-center rounded-xl border border-white/[0.12] bg-[#040811] p-5">
                        <div
                          className={`relative w-full overflow-hidden rounded-xl border transition-all duration-200 ${
                            deviceView === 'phone'
                              ? 'max-w-[270px] border-white/25 bg-[#081223] p-4'
                              : 'border-transparent bg-transparent p-1'
                          }`}
                        >
                          {showGuides && (
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 grid grid-cols-6 gap-2 opacity-40"
                            >
                              {Array.from({ length: 6 }).map((_, col) => (
                                <div key={col} className="h-full border-x border-[#74B1E2]/35" />
                              ))}
                            </div>
                          )}

                          <div className="relative z-10 space-y-4">
                            <p className="text-[12.5px] font-medium text-[#94CAF2]">
                              {deviceView === 'phone'
                                ? 'Phone layout · Easy to tap'
                                : 'Desktop layout · Comfortable reading'}
                            </p>

                            <h3
                              className={`font-heading leading-[1.1] text-white transition-all duration-200 ${
                                textSize === 'large'
                                  ? 'text-[1.75rem]'
                                  : deviceView === 'phone'
                                  ? 'text-[1.35rem]'
                                  : 'text-[1.5rem]'
                              }`}
                            >
                              Readable text, clear contrast, and buttons sized for real thumbs.
                            </h3>

                            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                              <motion.button
                                type="button"
                                aria-pressed={buttonTapped}
                                whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
                                whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                                transition={FAST_SPRING}
                                onClick={() => {
                                  setButtonTapped((v) => !v);
                                  setTapRippleKey((k) => k + 1);
                                  setLiveAnnouncement('Sample button pressed');
                                }}
                                className={`relative inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2 text-[13px] font-medium transition-colors cursor-pointer ${FOCUS_RING} ${
                                  deviceView === 'phone' ? 'w-full' : ''
                                } ${
                                  buttonTapped
                                    ? 'bg-[#74B1E2] text-[#060D1A]'
                                    : 'bg-[#F0F6FF] text-[#060D1A]'
                                }`}
                              >
                                {!prefersReducedMotion && tapRippleKey > 0 && (
                                  <motion.span
                                    key={tapRippleKey}
                                    aria-hidden="true"
                                    initial={{ scale: 0.88, opacity: 0.6 }}
                                    animate={{ scale: 1.35, opacity: 0 }}
                                    transition={{ duration: 0.4, ease: EASE }}
                                    className="pointer-events-none absolute inset-0 rounded-full border border-[#94CAF2]"
                                  />
                                )}
                                {buttonTapped ? (
                                  <>
                                    <Check className="h-4 w-4" aria-hidden="true" />
                                    <span>Feels smooth</span>
                                  </>
                                ) : (
                                  <span>Test this button</span>
                                )}
                              </motion.button>

                              {deviceView === 'desktop' && (
                                <span className="text-[12.5px] text-white/70">
                                  {buttonTapped ? 'Nice and responsive' : '44px touch target'}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* DEMO 04: Design -> Build -> Go live */}
                  {activeChapter === 3 && (
                    <div className="space-y-5">
                      <div className="grid grid-cols-3 gap-2" role="group" aria-label="Build stages">
                        {(
                          [
                            { idx: 0, num: '1', label: 'Design' },
                            { idx: 1, num: '2', label: 'Build' },
                            { idx: 2, num: '3', label: 'Go live' },
                          ] as const
                        ).map((st) => {
                          const active = stepIdx === st.idx;
                          const done = stepIdx > st.idx;
                          return (
                            <button
                              key={st.num}
                              type="button"
                              aria-pressed={active}
                              onClick={() => {
                                setAutoPlaying(false);
                                setStepIdx(st.idx);
                                if (st.idx !== 2) setSaidHello(false);
                              }}
                              className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${FOCUS_RING} ${
                                active
                                  ? 'border-[#DCE9F9] bg-[#F0F6FF] text-[#060D1A]'
                                  : done
                                  ? 'border-[#74B1E2]/55 bg-[#74B1E2]/16 text-white'
                                  : 'border-white/15 bg-black/40 text-white/75 hover:text-white'
                              }`}
                            >
                              <span
                                className={`hidden font-space-mono text-[11px] tabular-nums sm:inline ${
                                  active ? 'text-[#2F639C]' : 'text-[#94CAF2]'
                                }`}
                              >
                                0{st.num}
                              </span>
                              <span>{st.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="min-h-[188px] rounded-xl border border-white/[0.12] bg-[#040811] p-5">
                        <AnimatePresence mode="wait" initial={false}>
                          {stepIdx === 0 && (
                            <motion.div
                              key="s-design"
                              initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.15 }}
                              className="space-y-3.5"
                            >
                              <div className="flex items-center justify-between gap-2 text-[13px]">
                                <span className="font-medium text-[#94CAF2]">
                                  1. Sketch the layout
                                </span>
                                <button
                                  type="button"
                                  onClick={handlePlayTour}
                                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-2.5 text-white/80 hover:text-white cursor-pointer ${FOCUS_RING}`}
                                >
                                  <Play className="h-3.5 w-3.5 text-[#94CAF2]" aria-hidden="true" />
                                  <span>Auto-play</span>
                                </button>
                              </div>

                              <svg
                                viewBox="0 0 280 90"
                                className="h-[90px] w-full rounded-lg border border-white/10 bg-[#071122]"
                                role="img"
                                aria-label="Simple page sketch showing header, intro column, and visual frame"
                              >
                                <motion.rect
                                  x="14"
                                  y="12"
                                  width="252"
                                  height="14"
                                  rx="4"
                                  fill="none"
                                  stroke="rgba(148,202,242,0.8)"
                                  strokeWidth="1.2"
                                  initial={prefersReducedMotion ? false : { pathLength: 0 }}
                                  animate={{ pathLength: 1 }}
                                  transition={{ duration: 0.5, ease: EASE }}
                                />
                                <motion.rect
                                  x="14"
                                  y="35"
                                  width="156"
                                  height="42"
                                  rx="6"
                                  fill="none"
                                  stroke="rgba(220,233,249,0.6)"
                                  strokeWidth="1.2"
                                  initial={prefersReducedMotion ? false : { pathLength: 0 }}
                                  animate={{ pathLength: 1 }}
                                  transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
                                />
                                <motion.rect
                                  x="180"
                                  y="35"
                                  width="86"
                                  height="42"
                                  rx="6"
                                  fill="rgba(116,177,226,0.18)"
                                  stroke="rgba(148,202,242,0.85)"
                                  strokeWidth="1.2"
                                  initial={prefersReducedMotion ? false : { pathLength: 0 }}
                                  animate={{ pathLength: 1 }}
                                  transition={{ duration: 0.6, delay: 0.14, ease: EASE }}
                                />
                              </svg>

                              <div className="flex items-center justify-between gap-2 text-[13px]">
                                <span className="text-white/70">Clear plan before coding.</span>
                                <button
                                  type="button"
                                  onClick={() => setStepIdx(1)}
                                  className={`inline-flex min-h-[36px] items-center gap-1 rounded px-1 font-medium text-[#94CAF2] hover:text-white cursor-pointer whitespace-nowrap ${FOCUS_RING}`}
                                >
                                  <span>Next: Build</span>
                                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            </motion.div>
                          )}

                          {stepIdx === 1 && (
                            <motion.div
                              key="s-build"
                              initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.15 }}
                              className="space-y-3.5"
                            >
                              <div className="flex items-center justify-between gap-2 text-[13px]">
                                <span className="font-medium text-[#94CAF2]">
                                  2. Pick your sections
                                </span>
                                <span className="text-white/70 tabular-nums">
                                  {selectedSectionCount} selected
                                </span>
                              </div>

                              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                                {PAGE_SECTIONS.map((sec) => {
                                  const on = !!pickedSections[sec.id];
                                  return (
                                    <button
                                      key={sec.id}
                                      type="button"
                                      aria-pressed={on}
                                      onClick={() =>
                                        setPickedSections((prev) => ({
                                          ...prev,
                                          [sec.id]: !prev[sec.id],
                                        }))
                                      }
                                      className={`min-h-[58px] rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${FOCUS_RING} ${
                                        on
                                          ? 'border-[#94CAF2]/75 bg-[#74B1E2]/18 text-white'
                                          : 'border-white/14 bg-white/[0.02] text-white/65 hover:text-white'
                                      }`}
                                    >
                                      <span className="block text-[13px] font-medium">
                                        {sec.label}
                                      </span>
                                      <span className="mt-0.5 block text-[12px] text-white/70">
                                        {on ? 'Included' : 'Hidden'}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>

                              <div className="flex items-center justify-between gap-2 pt-1 text-[13px]">
                                <span className="text-white/70">Built for every screen size.</span>
                                <button
                                  type="button"
                                  onClick={() => setStepIdx(2)}
                                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#F0F6FF] px-4 py-1.5 text-[12.5px] font-medium text-[#060D1A] hover:bg-white cursor-pointer whitespace-nowrap ${FOCUS_RING}`}
                                >
                                  <span>See it live</span>
                                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            </motion.div>
                          )}

                          {stepIdx === 2 && (
                            <motion.div
                              key="s-live"
                              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.16 }}
                              className="space-y-3.5"
                            >
                              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-[12.5px]">
                                <span className="font-space-mono text-[11.5px] text-[#94CAF2]">
                                  yourbusiness.com
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setStepIdx(0);
                                    setSaidHello(false);
                                  }}
                                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded px-2 text-white/75 hover:text-white cursor-pointer ${FOCUS_RING}`}
                                >
                                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Start over</span>
                                </button>
                              </div>

                              <div className="space-y-3 pt-1">
                                {pickedSections.hero && (
                                  <p className="font-heading text-[1.45rem] leading-tight text-white">
                                    Your business, online and ready.
                                  </p>
                                )}
                                {pickedSections.gallery && (
                                  <div className="grid grid-cols-3 gap-2">
                                    <div className="h-8 rounded bg-white/[0.1]" />
                                    <div className="h-8 rounded bg-[#74B1E2]/30" />
                                    <div className="h-8 rounded bg-white/[0.1]" />
                                  </div>
                                )}
                                {pickedSections.contact && (
                                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setSaidHello((v) => !v);
                                        setLiveAnnouncement('Preview contact button clicked');
                                      }}
                                      className={`min-h-[40px] rounded-full bg-[#F0F6FF] px-4 py-1.5 text-[12.5px] font-medium text-[#060D1A] transition active:scale-95 cursor-pointer ${FOCUS_RING}`}
                                    >
                                      {saidHello ? 'Message sent!' : 'Try contact button'}
                                    </button>
                                    <span className="text-[12.5px] text-[#94CAF2]">Live site</span>
                                  </div>
                                )}
                                {selectedSectionCount === 0 && (
                                  <p className="text-[13.5px] text-white/70">
                                    Turn on a section in step 2 to preview it here.
                                  </p>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Direct Contact Actions */}
              <div className="mt-6 flex flex-col gap-3 border-t border-white/[0.09] pt-5 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry('Studio')}
                  className={`inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#F0F6FF] px-5 py-2.5 font-body text-[14px] font-medium text-[#060D1A] transition-colors hover:bg-white active:scale-[0.98] cursor-pointer whitespace-nowrap ${FOCUS_RING}`}
                >
                  <span>Start a project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      'email',
                      'tesselo.studio@gmail.com',
                      'Email tesselo.studio@gmail.com'
                    )
                  }
                  className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/15 bg-black/50 px-5 py-2.5 font-body text-[13.5px] text-white/95 transition-colors hover:border-[#94CAF2]/65 hover:text-white active:scale-[0.98] cursor-pointer whitespace-nowrap ${FOCUS_RING}`}
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="h-4 w-4 text-[#94CAF2]" aria-hidden="true" />
                      <span className="text-[#94CAF2]">Copied email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#94CAF2]" aria-hidden="true" />
                      <span>tesselo.studio@gmail.com</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Socials */}
        <section aria-labelledby="bio-socials-heading" className="mt-16 sm:mt-20">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-t border-white/[0.1] pt-10">
            <div>
              <p className="text-[13.5px] font-medium text-[#94CAF2]">Connect with us</p>
              <h2
                id="bio-socials-heading"
                className="mt-1 font-heading text-[clamp(1.9rem,3.6vw,2.85rem)] font-normal leading-tight text-[#FBF9F5]"
              >
                Find Tesselo <span className="text-[#94CAF2] italic">around the web</span>.
              </h2>
            </div>

            <span className="text-[13.5px] text-white/70">Say hello anytime</span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {BIO_SOCIALS.map((social, idx) => {
              const handleCopied = copiedKey === social.id;
              return (
                <motion.div
                  key={social.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.36, delay: idx * 0.05, ease: EASE }}
                  className="group flex flex-col justify-between gap-5 rounded-2xl border border-white/[0.1] bg-[#070D19] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#74B1E2]/50 sm:flex-row sm:items-center sm:p-6"
                >
                  <div className="min-w-0">
                    <span className="block text-[13.5px] font-medium text-[#94CAF2]">
                      {social.label}
                    </span>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-1.5 inline-block rounded font-heading text-[1.7rem] leading-tight text-white transition-colors hover:text-[#DCE9F9] ${FOCUS_RING}`}
                    >
                      {social.handle}
                    </a>
                    <p className="mt-1 font-body text-[14px] leading-relaxed text-white/72">
                      {social.note}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Copy ${social.label} handle ${social.handle}`}
                      onClick={() =>
                        handleCopy(social.id, social.handle, `${social.label} handle`)
                      }
                      className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white/85 transition-colors hover:border-[#94CAF2]/70 hover:text-white cursor-pointer ${FOCUS_RING}`}
                    >
                      {handleCopied ? (
                        <Check className="h-4 w-4 text-[#94CAF2]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>

                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open Tesselo on ${social.label} (opens in a new tab)`}
                      className={`inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 font-body text-[13.5px] font-medium text-white/90 transition-colors group-hover:border-[#DCE9F9] group-hover:bg-[#F0F6FF] group-hover:text-[#060D1A] ${FOCUS_RING}`}
                    >
                      <span>Follow</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Quiet Standalone Bottom Bar */}
        <footer
          aria-label="About page navigation"
          className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.1] pt-6 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-2.5 text-[13.5px] text-white/70">
            <TesseloMark className="h-4 w-auto opacity-90" />
            <span>© 2026 Tesselo · Ahmedabad</span>
          </div>

          <nav aria-label="Quick links" className="flex flex-wrap items-center gap-2 text-[13.5px]">
            <button
              type="button"
              onClick={() => (onOpenProjectsPage ? onOpenProjectsPage() : onBackHome('projects'))}
              className={`min-h-[44px] rounded-full px-3.5 text-white/80 transition hover:text-[#94CAF2] cursor-pointer ${FOCUS_RING}`}
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => onBackHome('pricing')}
              className={`min-h-[44px] rounded-full px-3.5 text-white/80 transition hover:text-[#94CAF2] cursor-pointer ${FOCUS_RING}`}
            >
              Pricing
            </button>
            <button
              type="button"
              onClick={() => onBackHome()}
              className={`min-h-[44px] rounded-full px-3.5 font-medium text-[#94CAF2] transition hover:text-white cursor-pointer ${FOCUS_RING}`}
            >
              Back to home
            </button>
          </nav>
        </footer>
      </main>
    </motion.div>
  );
}

export default BioPage;
