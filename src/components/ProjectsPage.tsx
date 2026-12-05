import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  LayoutGrid,
  List,
  Maximize2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SHARED_PROJECTS, type ShowcaseProject } from '../data/projects';
import type { EnquiryTopic } from './Navbar';
import { TesseloMark } from './TesseloMark';

interface ProjectsPageProps {
  onBackHome: (targetSectionId?: string) => void;
  onOpenBioPage: () => void;
  onOpenEnquiry: (topic?: EnquiryTopic, tierId?: string) => void;
}

type ViewMode = 'gallery' | 'index';

const EASE = [0.22, 1, 0.36, 1] as const;
const FOCUS_RING =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black';

function padTwo(n: number): string {
  return String(n).padStart(2, '0');
}

function ProjectPlate({
  project,
  imageIndex,
  aspectClass,
  failed,
  onImageError,
  onOpen,
  priority = false,
  prefersReducedMotion,
}: {
  project: ShowcaseProject;
  imageIndex: number;
  aspectClass: string;
  failed: boolean;
  onImageError: (src: string) => void;
  onOpen: () => void;
  priority?: boolean;
  prefersReducedMotion: boolean;
}) {
  const image = project.images[imageIndex] ?? project.images[0];

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Inspect ${project.title} (${image.label}) in fullscreen preview`}
      className={`group relative block w-full overflow-hidden rounded-[20px] border border-white/[0.15] bg-[#060A11] text-left shadow-[0_24px_60px_rgba(0,0,0,0.82)] transition-[border-color,box-shadow] duration-500 hover:border-[#94CAF2]/55 hover:shadow-[0_28px_72px_rgba(0,0,0,0.92),0_0_0_1px_rgba(148,202,242,0.18)] cursor-pointer sm:rounded-[24px] ${FOCUS_RING}`}
    >
      {/* Subtle top bezel hairline so dark-mode screenshots stay crisply framed on black */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent transition-opacity duration-300 group-hover:via-[#94CAF2]/75"
      />

      <div className={`relative w-full overflow-hidden bg-[#080D16] ${aspectClass}`}>
        {failed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_50%_30%,rgba(116,177,226,0.14),rgba(6,10,17,0.98)_70%)] p-8 text-center">
            <span className="font-space-mono text-[11px] tracking-[0.2em] uppercase text-[#94CAF2] tabular-nums">
              {project.index} · {project.category}
            </span>
            <span className="font-heading text-3xl text-[#FBF9F5] sm:text-4xl">
              {project.title}
            </span>
            <span className="font-body text-[13px] text-white/70">
              Preview unavailable — open live site below
            </span>
          </div>
        ) : (
          <img
            src={image.src}
            alt={image.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => onImageError(image.src)}
            className={`h-full w-full object-cover object-top ${
              prefersReducedMotion
                ? ''
                : 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.028]'
            }`}
          />
        )}

        {/* Quiet corner expand cue visible on hover or keyboard focus */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 bottom-3.5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:right-4 sm:bottom-4"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      </div>
    </button>
  );
}

function ProjectMetaRow({
  project,
  activeImageIdx,
  onSelectImageIdx,
  onOpenLightbox,
  compact = false,
}: {
  project: ShowcaseProject;
  activeImageIdx: number;
  onSelectImageIdx: (idx: number) => void;
  onOpenLightbox: () => void;
  compact?: boolean;
}) {
  const hasMultipleScreens = project.images.length > 1;

  return (
    <div className="mt-5 flex flex-col gap-3 sm:mt-6">
      {/* Unboxed tabular index + discipline + location line */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 font-space-mono text-[11px] tracking-[0.14em] uppercase tabular-nums">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-white/70">
          <span className="text-[#94CAF2]">{project.index}</span>
          <span aria-hidden="true" className="text-white/35">
            /
          </span>
          <span>{project.category}</span>
          {project.location && (
            <>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <span>{project.location}</span>
            </>
          )}
        </div>
        <span className="text-white/65">{project.year}</span>
      </div>

      {/* Editorial serif title + concise summary */}
      <div className="flex flex-col gap-2">
        <h2
          className={`font-heading font-normal leading-[1.02] tracking-tight text-[#FBF9F5] ${
            compact
              ? 'text-[clamp(1.75rem,2.6vw,2.35rem)]'
              : 'text-[clamp(1.85rem,3.1vw,2.75rem)]'
          }`}
        >
          <button
            type="button"
            onClick={onOpenLightbox}
            className={`text-left transition-colors duration-200 hover:text-[#94CAF2] cursor-pointer rounded-sm ${FOCUS_RING}`}
          >
            {project.title}
          </button>
        </h2>
        <p className="max-w-[52ch] font-body text-[15px] leading-[1.62] text-white/78">
          {project.summary}
        </p>
      </div>

      {/* Quiet hairline action row (zero pill clutter) */}
      <div className="mt-1 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-white/[0.1] pt-3">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title} live website (opens in a new tab)`}
              className={`group/link inline-flex min-h-[44px] items-center gap-1.5 font-body text-[14px] font-medium text-[#F0F6FF] transition-colors hover:text-[#94CAF2] rounded-sm ${FOCUS_RING}`}
            >
              <span className="underline decoration-white/30 underline-offset-4 transition-colors group-hover/link:decoration-[#94CAF2]">
                Visit live site
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-[#94CAF2] transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          ) : (
            <span className="inline-flex min-h-[44px] items-center font-space-mono text-[11px] tracking-[0.14em] uppercase text-white/65">
              Live link coming soon
            </span>
          )}

          <button
            type="button"
            onClick={onOpenLightbox}
            className={`inline-flex min-h-[44px] items-center gap-1.5 font-body text-[13.5px] text-white/75 transition-colors hover:text-white cursor-pointer rounded-sm ${FOCUS_RING}`}
          >
            <span>Inspect</span>
          </button>
        </div>

        {hasMultipleScreens && (
          <div
            role="group"
            aria-label={`${project.title} preview screens`}
            className="flex items-center gap-1"
          >
            {project.images.map((img, idx) => {
              const isSelected = activeImageIdx === idx;
              return (
                <button
                  key={img.src}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`Show ${img.label} for ${project.title}`}
                  onClick={() => onSelectImageIdx(idx)}
                  className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border-b-2 px-2 font-space-mono text-[11px] tracking-[0.12em] tabular-nums transition-colors cursor-pointer ${FOCUS_RING} ${
                    isSelected
                      ? 'border-[#94CAF2] text-[#F0F6FF]'
                      : 'border-transparent text-white/65 hover:text-white'
                  }`}
                >
                  {padTwo(idx + 1)}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function LeadFeatureSpread({
  project,
  activeImageIdx,
  onSelectImageIdx,
  failed,
  onImageError,
  onOpenLightbox,
  prefersReducedMotion,
}: {
  project: ShowcaseProject;
  activeImageIdx: number;
  onSelectImageIdx: (idx: number) => void;
  failed: boolean;
  onImageError: (src: string) => void;
  onOpenLightbox: () => void;
  prefersReducedMotion: boolean;
}) {
  const hasMultipleScreens = project.images.length > 1;

  return (
    <motion.article
      aria-label={`Featured project ${project.title}`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: EASE }}
      className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-14"
    >
      <div className="lg:col-span-8">
        <ProjectPlate
          project={project}
          imageIndex={activeImageIdx}
          aspectClass="aspect-[16/10]"
          failed={failed}
          onImageError={onImageError}
          onOpen={onOpenLightbox}
          priority
          prefersReducedMotion={prefersReducedMotion}
        />
      </div>

      <div className="flex flex-col justify-center lg:col-span-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-space-mono text-[11px] tracking-[0.16em] uppercase tabular-nums text-white/70">
          <span className="text-[#94CAF2]">{project.index}</span>
          <span aria-hidden="true" className="text-white/35">
            /
          </span>
          <span>Featured</span>
          <span aria-hidden="true" className="text-white/35">
            ·
          </span>
          <span>{project.year}</span>
        </div>

        <h2 className="mt-4 font-heading text-[clamp(2.3rem,4.4vw,3.6rem)] font-normal leading-[0.98] tracking-tight text-[#FBF9F5]">
          <button
            type="button"
            onClick={onOpenLightbox}
            className={`text-left transition-colors duration-200 hover:text-[#94CAF2] cursor-pointer rounded-sm ${FOCUS_RING}`}
          >
            {project.title}
          </button>
        </h2>

        <p className="mt-4 font-body text-[16px] leading-[1.64] text-white/85">
          {project.summary}
        </p>
        <p className="mt-3 font-body text-[14.5px] leading-[1.66] text-white/72">
          {project.detail}
        </p>

        <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-white/[0.1] py-5">
          <div>
            <dt className="font-space-mono text-[11px] tracking-[0.14em] uppercase text-white/65">
              Discipline
            </dt>
            <dd className="mt-1 font-body text-[14px] text-[#FBF9F5]">{project.category}</dd>
          </div>
          <div>
            <dt className="font-space-mono text-[11px] tracking-[0.14em] uppercase text-white/65">
              Location
            </dt>
            <dd className="mt-1 font-body text-[14px] text-[#FBF9F5]">
              {project.location ?? 'Global'}
            </dd>
          </div>
          <div className="col-span-2">
            <dt className="font-space-mono text-[11px] tracking-[0.14em] uppercase text-white/65">
              Scope
            </dt>
            <dd className="mt-1 font-body text-[14px] text-white/85">{project.scope}</dd>
          </div>
        </dl>

        {hasMultipleScreens && (
          <div
            role="group"
            aria-label={`${project.title} preview screens`}
            className="mt-4 flex flex-wrap items-center gap-2"
          >
            {project.images.map((img, idx) => {
              const isSelected = activeImageIdx === idx;
              return (
                <button
                  key={img.src}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectImageIdx(idx)}
                  className={`inline-flex min-h-[44px] items-center gap-2 border-b-2 px-1 font-space-mono text-[11px] tracking-[0.12em] uppercase tabular-nums transition-colors cursor-pointer ${FOCUS_RING} ${
                    isSelected
                      ? 'border-[#94CAF2] text-[#F0F6FF]'
                      : 'border-transparent text-white/68 hover:text-white'
                  }`}
                >
                  <span>{padTwo(idx + 1)}</span>
                  <span>{img.label}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title} live website (opens in a new tab)`}
              className={`group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#F0F6FF] px-6 py-2.5 font-body text-[14px] font-medium text-[#071122] shadow-[0_10px_28px_rgba(0,0,0,0.75)] transition-colors hover:bg-white whitespace-nowrap shrink-0 ${FOCUS_RING}`}
            >
              <span>Visit live site</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          ) : (
            <span className="inline-flex min-h-[46px] items-center font-space-mono text-[11px] tracking-[0.14em] uppercase text-white/68">
              Live link coming soon
            </span>
          )}

          <button
            type="button"
            onClick={onOpenLightbox}
            className={`apple-liquid-pill inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 py-2.5 font-body text-[13.5px] font-medium text-white transition-colors hover:text-[#F0F6FF] whitespace-nowrap shrink-0 cursor-pointer ${FOCUS_RING}`}
          >
            <span>Inspect frame</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsPage({
  onBackHome,
  onOpenBioPage,
  onOpenEnquiry,
}: ProjectsPageProps) {
  const prefersReducedMotion = !!useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('gallery');
  const [cardImageIdx, setCardImageIdx] = useState<Record<string, number>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [hoveredIndexId, setHoveredIndexId] = useState<string>(SHARED_PROJECTS[0].id);

  // Lightbox state
  const [activeModalId, setActiveModalId] = useState<string | null>(null);
  const [modalImageIdx, setModalImageIdx] = useState(0);
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of SHARED_PROJECTS) {
      counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    }
    return [
      { name: 'All', count: SHARED_PROJECTS.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
  }, []);

  const uniqueDisciplineCount = categories.length - 1;
  const liveCount = useMemo(
    () => SHARED_PROJECTS.filter((p) => Boolean(p.liveUrl)).length,
    []
  );

  const visibleProjects = useMemo(() => {
    if (selectedCategory === 'All') return SHARED_PROJECTS;
    return SHARED_PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  // Keep sticky index preview pointed at a visible project
  const previewProject = useMemo(() => {
    return (
      visibleProjects.find((p) => p.id === hoveredIndexId) ??
      visibleProjects[0] ??
      SHARED_PROJECTS[0]
    );
  }, [hoveredIndexId, visibleProjects]);

  const activeModalIndex = useMemo(() => {
    if (!activeModalId) return -1;
    return visibleProjects.findIndex((p) => p.id === activeModalId);
  }, [activeModalId, visibleProjects]);

  const activeModalProject =
    activeModalIndex >= 0 ? visibleProjects[activeModalIndex] : null;

  const markImageFailed = (src: string) => {
    setFailedImages((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const getCardImageIdx = (id: string) => cardImageIdx[id] ?? 0;

  const setProjectImageIdx = (id: string, idx: number) => {
    setCardImageIdx((prev) => ({ ...prev, [id]: idx }));
  };

  const openLightbox = (project: ShowcaseProject, initialIdx?: number) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setActiveModalId(project.id);
    setModalImageIdx(initialIdx ?? getCardImageIdx(project.id));
  };

  const closeLightbox = () => {
    setActiveModalId(null);
  };

  // Focus trap, keyboard shortcuts, body scroll lock, and focus restoration for Lightbox
  useEffect(() => {
    if (!activeModalProject) {
      if (lastFocusedRef.current) {
        lastFocusedRef.current.focus();
        lastFocusedRef.current = null;
      }
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 20);

    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setActiveModalId(null);
        return;
      }
      if (e.key === 'ArrowRight' && visibleProjects.length > 1) {
        e.preventDefault();
        const next = visibleProjects[(activeModalIndex + 1) % visibleProjects.length];
        setActiveModalId(next.id);
        setModalImageIdx(0);
        return;
      }
      if (e.key === 'ArrowLeft' && visibleProjects.length > 1) {
        e.preventDefault();
        const prev =
          visibleProjects[
            (activeModalIndex - 1 + visibleProjects.length) % visibleProjects.length
          ];
        setActiveModalId(prev.id);
        setModalImageIdx(0);
        return;
      }
      if (e.key === 'Tab' && lightboxRef.current) {
        const focusables = lightboxRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeModalProject, activeModalIndex, visibleProjects]);

  const handleCategoryTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const total = categories.length;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % total;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + total) % total;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = total - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setSelectedCategory(categories[nextIdx].name);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const renderGalleryCard = (
    project: ShowcaseProject,
    aspectClass: string,
    extraClass = '',
    compact = false
  ) => {
    const imgIdx = getCardImageIdx(project.id);
    const activeSrc = (project.images[imgIdx] ?? project.images[0]).src;
    return (
      <motion.article
        key={project.id}
        aria-label={project.title}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: EASE }}
        className={`flex flex-col ${extraClass}`}
      >
        <ProjectPlate
          project={project}
          imageIndex={imgIdx}
          aspectClass={aspectClass}
          failed={Boolean(failedImages[activeSrc])}
          onImageError={markImageFailed}
          onOpen={() => openLightbox(project, imgIdx)}
          prefersReducedMotion={prefersReducedMotion}
        />
        <ProjectMetaRow
          project={project}
          activeImageIdx={imgIdx}
          onSelectImageIdx={(idx) => setProjectImageIdx(project.id, idx)}
          onOpenLightbox={() => openLightbox(project, imgIdx)}
          compact={compact}
        />
      </motion.article>
    );
  };

  const isUnfiltered = selectedCategory === 'All';

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.28 }}
      className="relative min-h-screen w-full overflow-x-clip bg-black font-body text-white"
    >
      {/* Ambient Sapphire Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_58%_46%_at_50%_0%,rgba(116,177,226,0.14)_0%,rgba(8,18,36,0.38)_54%,transparent_100%)]"
      />

      <main
        id="main-content"
        tabIndex={-1}
        aria-label="Tesselo selected projects archive"
        className="ll-container relative z-10 pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-14 focus:outline-none"
      >
        {/* Quiet Top Return Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.1] pb-5">
          <button
            type="button"
            onClick={() => onBackHome()}
            className={`group inline-flex min-h-[44px] items-center gap-2 rounded-full pr-3 font-body text-[14px] font-medium text-white/85 transition-colors hover:text-[#94CAF2] cursor-pointer ${FOCUS_RING}`}
          >
            <ArrowLeft
              className="h-4 w-4 text-[#94CAF2] transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to home</span>
          </button>

          <p className="font-space-mono text-[11px] tracking-[0.18em] uppercase text-white/70 tabular-nums">
            Archive · {padTwo(SHARED_PROJECTS.length)} Selected Works
          </p>
        </div>

        {/* Spacious Editorial Masthead */}
        <header className="pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-space-mono text-[11px] tracking-[0.2em] uppercase text-[#94CAF2]">
                Work · Full Archive
              </p>
              <h1 className="mt-4 font-heading text-[clamp(3rem,8vw,6.4rem)] font-normal leading-[0.94] tracking-[-0.02em] text-[#FBF9F5] [text-wrap:balance]">
                Selected <span className="ll-remarkable-text italic">projects</span>.
              </h1>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5 lg:pb-2">
              <p className="max-w-[44ch] font-body text-[16px] leading-[1.68] text-white/82 sm:text-[17px]">
                Websites crafted for independent brands, architects, studios, and storefronts —
                each designed around clarity, atmosphere, and lasting speed.
              </p>

              {/* Unboxed Tabular Summary */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.12] pt-4 font-space-mono text-[11.5px] tracking-[0.14em] uppercase tabular-nums text-white/78">
                <span>
                  <strong className="font-normal text-[#94CAF2]">
                    {padTwo(SHARED_PROJECTS.length)}
                  </strong>{' '}
                  Projects
                </span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span>
                  <strong className="font-normal text-[#94CAF2]">{padTwo(liveCount)}</strong> Live
                </span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span>
                  <strong className="font-normal text-[#94CAF2]">
                    {padTwo(uniqueDisciplineCount)}
                  </strong>{' '}
                  Disciplines
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Hairline Filter Tabs & View Mode Switcher */}
        <div className="flex flex-col justify-between gap-4 border-y border-white/[0.12] py-2 lg:flex-row lg:items-center lg:gap-6">
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="-mx-1 flex items-center gap-x-1 overflow-x-auto px-1 sm:gap-x-2 lg:flex-wrap lg:overflow-visible"
          >
            {categories.map((cat, idx) => {
              const isSelected = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`project-tab-${cat.name.toLowerCase().replace(/\s+/g, '-')}`}
                  aria-selected={isSelected}
                  aria-controls="projects-archive-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedCategory(cat.name)}
                  onKeyDown={(e) => handleCategoryTabKeyDown(e, idx)}
                  className={`relative inline-flex min-h-[44px] items-center gap-1.5 rounded-sm px-2.5 font-body text-[14px] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${FOCUS_RING} ${
                    isSelected ? 'font-medium text-[#FBF9F5]' : 'text-white/70 hover:text-white'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`font-space-mono text-[10.5px] tabular-nums ${
                      isSelected ? 'text-[#94CAF2]' : 'text-white/55'
                    }`}
                  >
                    {padTwo(cat.count)}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-2.5 bottom-1.5 h-[2px] origin-left bg-[#94CAF2] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isSelected ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] pt-2 lg:border-t-0 lg:pt-0 shrink-0">
            <p className="font-space-mono text-[11px] tracking-[0.14em] uppercase text-white/68 tabular-nums whitespace-nowrap lg:hidden">
              {padTwo(visibleProjects.length)} / {padTwo(SHARED_PROJECTS.length)}
            </p>

            <div
              role="group"
              aria-label="Choose projects layout view"
              className="apple-liquid-pill inline-flex items-center rounded-full p-1"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'gallery'}
                onClick={() => setViewMode('gallery')}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 font-space-mono text-[11px] tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${FOCUS_RING} ${
                  viewMode === 'gallery'
                    ? 'bg-[#F0F6FF] font-medium text-[#071122]'
                    : 'text-white/78 hover:text-white'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Gallery</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'index'}
                onClick={() => setViewMode('index')}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 font-space-mono text-[11px] tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${FOCUS_RING} ${
                  viewMode === 'index'
                    ? 'bg-[#F0F6FF] font-medium text-[#071122]'
                    : 'text-white/78 hover:text-white'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Index</span>
              </button>
            </div>
          </div>
        </div>

        {/* Screen-reader live announcement for filter & view updates */}
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          Showing {visibleProjects.length} of {SHARED_PROJECTS.length} projects in{' '}
          {selectedCategory === 'All' ? 'all disciplines' : selectedCategory}, {viewMode} view.
        </p>

        {/* Active Archive Panel */}
        <div
          id="projects-archive-panel"
          role="tabpanel"
          aria-labelledby={`project-tab-${selectedCategory.toLowerCase().replace(/\s+/g, '-')}`}
          className="pt-14 sm:pt-20 lg:pt-24"
        >
          {viewMode === 'gallery' ? (
            isUnfiltered ? (
              <div className="space-y-20 sm:space-y-28 lg:space-y-36">
                {/* Spread 1: Monumental 8/4 Lead Feature (01 CHRONOVA) */}
                <LeadFeatureSpread
                  project={SHARED_PROJECTS[0]}
                  activeImageIdx={getCardImageIdx(SHARED_PROJECTS[0].id)}
                  onSelectImageIdx={(idx) => setProjectImageIdx(SHARED_PROJECTS[0].id, idx)}
                  failed={Boolean(
                    failedImages[
                      (
                        SHARED_PROJECTS[0].images[getCardImageIdx(SHARED_PROJECTS[0].id)] ??
                        SHARED_PROJECTS[0].images[0]
                      ).src
                    ]
                  )}
                  onImageError={markImageFailed}
                  onOpenLightbox={() =>
                    openLightbox(SHARED_PROJECTS[0], getCardImageIdx(SHARED_PROJECTS[0].id))
                  }
                  prefersReducedMotion={prefersReducedMotion}
                />

                {/* Spread 2: Balanced Diptych (02 Lumen Roof & 03 Noir / Form Studio) */}
                <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-10 lg:gap-14">
                  {renderGalleryCard(SHARED_PROJECTS[1], 'aspect-[16/10]')}
                  {renderGalleryCard(SHARED_PROJECTS[2], 'aspect-[16/10]')}
                </div>

                {/* Spread 3: Asymmetric 7/5 Cadence (04 Vante & 05 House of Nandini) */}
                <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-14">
                  {renderGalleryCard(SHARED_PROJECTS[3], 'aspect-[16/10]', 'lg:col-span-7')}
                  {renderGalleryCard(
                    SHARED_PROJECTS[4],
                    'aspect-[4/3]',
                    'lg:col-span-5 lg:mt-20',
                    true
                  )}
                </div>

                {/* Spread 4: Asymmetric 5/7 Cadence (06 Atelier Luxe & 07 Designing Timeless Spaces) */}
                <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-14">
                  {renderGalleryCard(
                    SHARED_PROJECTS[5],
                    'aspect-[4/3]',
                    'lg:col-span-5 lg:mt-20',
                    true
                  )}
                  {renderGalleryCard(SHARED_PROJECTS[6], 'aspect-[16/10]', 'lg:col-span-7')}
                </div>

                {/* Spread 5: Closing Balanced Diptych (08 Kaelen Voss & 09 FORMA ATELIER) */}
                <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-10 lg:gap-14">
                  {renderGalleryCard(SHARED_PROJECTS[7], 'aspect-[16/10]')}
                  {renderGalleryCard(SHARED_PROJECTS[8], 'aspect-[16/10]')}
                </div>
              </div>
            ) : visibleProjects.length === 1 ? (
              <LeadFeatureSpread
                project={visibleProjects[0]}
                activeImageIdx={getCardImageIdx(visibleProjects[0].id)}
                onSelectImageIdx={(idx) => setProjectImageIdx(visibleProjects[0].id, idx)}
                failed={Boolean(
                  failedImages[
                    (
                      visibleProjects[0].images[getCardImageIdx(visibleProjects[0].id)] ??
                      visibleProjects[0].images[0]
                    ).src
                  ]
                )}
                onImageError={markImageFailed}
                onOpenLightbox={() =>
                  openLightbox(visibleProjects[0], getCardImageIdx(visibleProjects[0].id))
                }
                prefersReducedMotion={prefersReducedMotion}
              />
            ) : (
              <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-10 lg:gap-14">
                {visibleProjects.map((project) => renderGalleryCard(project, 'aspect-[16/10]'))}
              </div>
            )
          ) : (
            /* Swiss Editorial Index Archive with Sticky Desktop Preview */
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <div
                  aria-hidden="true"
                  className="hidden grid-cols-12 border-b border-white/[0.14] pb-3 font-space-mono text-[11px] tracking-[0.14em] uppercase text-white/65 sm:grid"
                >
                  <span className="col-span-1">No.</span>
                  <span className="col-span-5">Project</span>
                  <span className="col-span-3">Discipline</span>
                  <span className="col-span-3 text-right">Actions</span>
                </div>

                <ol className="divide-y divide-white/[0.1]">
                  {visibleProjects.map((project) => {
                    const isHighlighted = previewProject.id === project.id;
                    return (
                      <li
                        key={project.id}
                        onPointerEnter={() => setHoveredIndexId(project.id)}
                        className={`group grid grid-cols-1 items-center gap-3 py-5 transition-colors duration-200 sm:grid-cols-12 sm:gap-4 sm:py-6 ${
                          isHighlighted ? 'bg-white/[0.025]' : 'hover:bg-white/[0.02]'
                        }`}
                      >
                        <span
                          className={`font-space-mono text-[12px] tabular-nums sm:col-span-1 ${
                            isHighlighted ? 'text-[#94CAF2]' : 'text-white/65'
                          }`}
                        >
                          {project.index}
                        </span>

                        <div className="sm:col-span-5">
                          <button
                            type="button"
                            onFocus={() => setHoveredIndexId(project.id)}
                            onClick={() => openLightbox(project)}
                            className={`text-left font-heading text-[1.75rem] font-normal leading-[1.08] tracking-tight transition-colors cursor-pointer rounded-sm sm:text-[1.95rem] ${FOCUS_RING} ${
                              isHighlighted
                                ? 'text-[#F0F6FF]'
                                : 'text-[#FBF9F5] group-hover:text-[#94CAF2]'
                            }`}
                          >
                            {project.title}
                          </button>
                          <p className="mt-1 font-body text-[13.5px] text-white/70 sm:hidden">
                            {project.category}
                            {project.location ? ` · ${project.location}` : ''} · {project.year}
                          </p>
                          {project.location && (
                            <p className="mt-0.5 hidden font-body text-[13px] text-white/68 sm:block">
                              {project.location}
                            </p>
                          )}
                        </div>

                        <div className="hidden font-body text-[14px] text-white/78 sm:col-span-3 sm:block">
                          <span>{project.category}</span>
                          <span className="mt-0.5 block font-space-mono text-[11px] tabular-nums text-white/60">
                            {project.year}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 sm:col-span-3 sm:justify-end">
                          <button
                            type="button"
                            onFocus={() => setHoveredIndexId(project.id)}
                            onClick={() => openLightbox(project)}
                            className={`inline-flex min-h-[44px] items-center rounded-sm px-2 font-body text-[13.5px] text-white/80 transition-colors hover:text-white cursor-pointer ${FOCUS_RING}`}
                          >
                            Preview
                          </button>
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onFocus={() => setHoveredIndexId(project.id)}
                              aria-label={`Open ${project.title} live website (opens in a new tab)`}
                              className={`inline-flex min-h-[44px] items-center gap-1 rounded-sm px-2 font-body text-[13.5px] font-medium text-[#94CAF2] transition-colors hover:text-white ${FOCUS_RING}`}
                            >
                              <span>Live</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="inline-flex min-h-[44px] items-center px-2 font-space-mono text-[10.5px] tracking-[0.1em] uppercase text-white/60">
                              Soon
                            </span>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Sticky Desktop Preview Column */}
              <aside
                aria-label="Highlighted project preview"
                className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={previewProject.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE }}
                  >
                    <ProjectPlate
                      project={previewProject}
                      imageIndex={getCardImageIdx(previewProject.id)}
                      aspectClass="aspect-[16/10]"
                      failed={Boolean(
                        failedImages[
                          (
                            previewProject.images[getCardImageIdx(previewProject.id)] ??
                            previewProject.images[0]
                          ).src
                        ]
                      )}
                      onImageError={markImageFailed}
                      onOpen={() =>
                        openLightbox(previewProject, getCardImageIdx(previewProject.id))
                      }
                      prefersReducedMotion={prefersReducedMotion}
                    />
                    <div className="mt-5 border-t border-white/[0.1] pt-4">
                      <p className="font-space-mono text-[11px] tracking-[0.16em] uppercase text-[#94CAF2] tabular-nums">
                        {previewProject.index} · {previewProject.category}
                        {previewProject.location ? ` · ${previewProject.location}` : ''}
                      </p>
                      <h3 className="mt-2 font-heading text-[2rem] font-normal leading-tight text-[#FBF9F5]">
                        {previewProject.title}
                      </h3>
                      <p className="mt-2 font-body text-[14.5px] leading-[1.64] text-white/80">
                        {previewProject.detail}
                      </p>
                      <p className="mt-3 font-space-mono text-[11px] tracking-[0.1em] uppercase text-white/65">
                        {previewProject.scope}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </aside>
            </div>
          )}
        </div>

        {/* Quiet Closing Invitation Band */}
        <section
          aria-labelledby="projects-cta-heading"
          className="mt-24 sm:mt-32 lg:mt-36"
        >
          <div className="apple-liquid-glass rounded-[28px] p-8 sm:rounded-[34px] sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-space-mono text-[11px] tracking-[0.2em] uppercase text-[#94CAF2]">
                  Next project
                </p>
                <h2
                  id="projects-cta-heading"
                  className="mt-3 font-heading text-[clamp(2.2rem,5vw,4.1rem)] font-normal leading-[0.98] tracking-tight text-[#FBF9F5] [text-wrap:balance]"
                >
                  Have something worth <span className="ll-remarkable-text italic">building</span>?
                </h2>
                <p className="mt-4 max-w-[46ch] font-body text-[15.5px] leading-[1.66] text-white/80">
                  Tell us what you are launching or refining. We reply personally within one
                  business day with a clear scope and timeline.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry('Work')}
                  className={`group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#F0F6FF] px-7 py-3 font-body text-[14px] font-medium text-[#071122] shadow-[0_10px_28px_rgba(0,0,0,0.82)] transition-colors hover:bg-white whitespace-nowrap shrink-0 cursor-pointer ${FOCUS_RING}`}
                >
                  <span>Start a project</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onBackHome('pricing')}
                  className={`apple-liquid-pill inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-3 font-body text-[14px] font-medium text-white transition-colors hover:text-[#F0F6FF] whitespace-nowrap shrink-0 cursor-pointer ${FOCUS_RING}`}
                >
                  <span>See pricing</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Quiet Standalone Bottom Navigation */}
        <footer
          aria-label="Projects page navigation"
          className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.12] pt-6 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-2.5 text-[13.5px] text-white/72">
            <TesseloMark className="h-4 w-auto opacity-90" />
            <span>© 2026 Tesselo · Ahmedabad</span>
          </div>

          <nav aria-label="Quick links" className="flex flex-wrap items-center gap-2 text-[14px]">
            <button
              type="button"
              onClick={onOpenBioPage}
              className={`min-h-[44px] rounded-full px-3.5 text-white/80 transition-colors hover:text-[#94CAF2] cursor-pointer ${FOCUS_RING}`}
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onBackHome('pricing')}
              className={`min-h-[44px] rounded-full px-3.5 text-white/80 transition-colors hover:text-[#94CAF2] cursor-pointer ${FOCUS_RING}`}
            >
              Pricing
            </button>
            <button
              type="button"
              onClick={() => onBackHome()}
              className={`min-h-[44px] rounded-full px-3.5 font-medium text-[#94CAF2] transition-colors hover:text-white cursor-pointer ${FOCUS_RING}`}
            >
              Back to home
            </button>
          </nav>
        </footer>
      </main>

      {/* Accessible Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-project-title"
            aria-describedby="lightbox-project-summary"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6 lg:p-10"
          >
            <motion.div
              ref={lightboxRef}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-[24px] border border-white/[0.16] bg-[#060B16] shadow-[0_32px_100px_rgba(0,0,0,0.96)] sm:rounded-[28px]"
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.1] px-4 py-3.5 sm:px-6 sm:py-4">
                <div className="min-w-0">
                  <p className="font-space-mono text-[11px] tracking-[0.16em] uppercase text-[#94CAF2] tabular-nums">
                    {activeModalProject.index} / {padTwo(SHARED_PROJECTS.length)} ·{' '}
                    {activeModalProject.category}
                    {activeModalProject.location ? ` · ${activeModalProject.location}` : ''}
                  </p>
                  <h2
                    id="lightbox-project-title"
                    className="mt-0.5 truncate font-heading text-[1.75rem] font-normal leading-tight text-[#FBF9F5] sm:text-[2.1rem]"
                  >
                    {activeModalProject.title}
                  </h2>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {visibleProjects.length > 1 && (
                    <div className="hidden items-center gap-1.5 sm:flex">
                      <button
                        type="button"
                        aria-label="Previous project"
                        onClick={() => {
                          const prev =
                            visibleProjects[
                              (activeModalIndex - 1 + visibleProjects.length) %
                                visibleProjects.length
                            ];
                          setActiveModalId(prev.id);
                          setModalImageIdx(0);
                        }}
                        className={`apple-liquid-pill flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:text-[#94CAF2] cursor-pointer ${FOCUS_RING}`}
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next project"
                        onClick={() => {
                          const next =
                            visibleProjects[(activeModalIndex + 1) % visibleProjects.length];
                          setActiveModalId(next.id);
                          setModalImageIdx(0);
                        }}
                        className={`apple-liquid-pill flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:text-[#94CAF2] cursor-pointer ${FOCUS_RING}`}
                      >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  <button
                    ref={closeBtnRef}
                    type="button"
                    aria-label="Close project preview"
                    onClick={closeLightbox}
                    className={`apple-liquid-pill flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:text-[#94CAF2] cursor-pointer ${FOCUS_RING}`}
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Lightbox Image Stage */}
              <div className="relative flex-1 overflow-y-auto bg-[#04070E] p-3 sm:p-5">
                {(() => {
                  const activeImg =
                    activeModalProject.images[modalImageIdx] ?? activeModalProject.images[0];
                  const isFailed = Boolean(failedImages[activeImg.src]);
                  return (
                    <div className="mx-auto w-full overflow-hidden rounded-[16px] border border-white/[0.14] bg-[#080D16]">
                      {isFailed ? (
                        <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 p-8 text-center">
                          <span className="font-heading text-3xl text-[#FBF9F5]">
                            {activeModalProject.title}
                          </span>
                          <span className="font-body text-[14px] text-white/72">
                            Screenshot preview could not load.
                          </span>
                        </div>
                      ) : (
                        <img
                          src={activeImg.src}
                          alt={activeImg.alt}
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed(activeImg.src)}
                          className="max-h-[62dvh] w-full object-contain bg-[#04070E]"
                        />
                      )}
                    </div>
                  );
                })()}
              </div>

              {/* Lightbox Footer & Actions */}
              <div className="flex flex-col justify-between gap-4 border-t border-white/[0.1] px-4 py-4 sm:flex-row sm:items-center sm:px-6">
                <div className="max-w-xl">
                  <p
                    id="lightbox-project-summary"
                    className="font-body text-[14.5px] leading-relaxed text-white/85"
                  >
                    {activeModalProject.summary}
                  </p>
                  <p className="mt-1 font-space-mono text-[11px] tracking-[0.12em] uppercase text-white/68">
                    {activeModalProject.scope}
                  </p>

                  {activeModalProject.images.length > 1 && (
                    <div
                      role="group"
                      aria-label="Switch preview screen"
                      className="mt-2 flex flex-wrap items-center gap-3"
                    >
                      {activeModalProject.images.map((img, idx) => {
                        const selected = modalImageIdx === idx;
                        return (
                          <button
                            key={img.src}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setModalImageIdx(idx)}
                            className={`inline-flex min-h-[44px] items-center gap-1.5 border-b-2 px-1 font-space-mono text-[11px] tracking-[0.12em] uppercase tabular-nums transition-colors cursor-pointer ${FOCUS_RING} ${
                              selected
                                ? 'border-[#94CAF2] text-[#F0F6FF]'
                                : 'border-transparent text-white/68 hover:text-white'
                            }`}
                          >
                            <span>{padTwo(idx + 1)}</span>
                            <span>{img.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {visibleProjects.length > 1 && (
                    <div className="flex items-center gap-1.5 sm:hidden">
                      <button
                        type="button"
                        aria-label="Previous project"
                        onClick={() => {
                          const prev =
                            visibleProjects[
                              (activeModalIndex - 1 + visibleProjects.length) %
                                visibleProjects.length
                            ];
                          setActiveModalId(prev.id);
                          setModalImageIdx(0);
                        }}
                        className={`apple-liquid-pill flex h-11 w-11 items-center justify-center rounded-full text-white cursor-pointer ${FOCUS_RING}`}
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next project"
                        onClick={() => {
                          const next =
                            visibleProjects[(activeModalIndex + 1) % visibleProjects.length];
                          setActiveModalId(next.id);
                          setModalImageIdx(0);
                        }}
                        className={`apple-liquid-pill flex h-11 w-11 items-center justify-center rounded-full text-white cursor-pointer ${FOCUS_RING}`}
                      >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      closeLightbox();
                      onOpenEnquiry('Work');
                    }}
                    className={`apple-liquid-pill inline-flex min-h-[44px] items-center rounded-full px-5 py-2 font-body text-[13.5px] font-medium text-white transition-colors hover:text-[#94CAF2] whitespace-nowrap cursor-pointer ${FOCUS_RING}`}
                  >
                    Ask about a similar site
                  </button>

                  {activeModalProject.liveUrl ? (
                    <a
                      href={activeModalProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${activeModalProject.title} live website (opens in a new tab)`}
                      className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#F0F6FF] px-5 py-2 font-body text-[13.5px] font-medium text-[#071122] transition-colors hover:bg-white whitespace-nowrap ${FOCUS_RING}`}
                    >
                      <span>Visit live site</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex min-h-[44px] items-center px-2 font-space-mono text-[11px] tracking-[0.14em] uppercase text-white/65">
                      Link soon
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default ProjectsPage;
