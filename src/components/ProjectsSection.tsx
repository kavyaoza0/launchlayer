import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { EnquiryTopic } from './Navbar';

export interface ShowcaseProject {
  id: string;
  title: string;
  category: string;
  location?: string;
  summary: string;
  images: Array<{
    src: string;
    label: string;
    alt: string;
  }>;
  liveUrl?: string;
}

export const SHARED_PROJECTS: ShowcaseProject[] = [
  {
    id: 'chronova',
    title: 'CHRONOVA',
    category: 'Watches',
    location: 'Geneva',
    summary: 'Independent watchmaking website highlighting the titanium Calibre C-01.',
    images: [
      {
        src: '/assets/aistudio/image_1294e776.png',
        label: 'Home screen',
        alt: 'CHRONOVA independent haute horlogerie website featuring titanium watch',
      },
    ],
    liveUrl: 'https://vjhhjv-lx2q.vercel.app/',
  },
  {
    id: 'lumen-roof',
    title: 'Lumen Roof',
    category: 'Clean Energy',
    summary: 'Solar roofing website featuring interactive morning and night home previews.',
    images: [
      {
        src: '/assets/aistudio/image_815f63d1.png',
        label: 'Home screen',
        alt: 'Lumen Roof solar roofing website with night illumination preview',
      },
    ],
    liveUrl: 'https://lumen-roof-2.ai.studio/',
  },
  {
    id: 'vante-skincare',
    title: 'Vante Cellular Barrier Skincare',
    category: 'Beauty',
    summary: 'Botanical skincare experience built around bio-fermented cellular radiance.',
    images: [
      {
        src: '/assets/aistudio/image_2feaa283.png',
        label: 'Home screen',
        alt: 'Vante Cellular Barrier Skincare editorial beauty website',
      },
    ],
    liveUrl:
      'https://vante-cellular-barrier-skincare-git-main-kavyaoza0s-projects.vercel.app/',
  },
  {
    id: 'noir-form-studio',
    title: 'Noir / Form Studio',
    category: 'Creative Studio',
    location: 'Milan & Tokyo',
    summary: 'Interactive creative studio website pairing bold type with 3D motion.',
    images: [
      {
        src: '/assets/aistudio/image_c3126744.png',
        label: 'Home screen',
        alt: 'Noir / Form Studio interactive creative agency website',
      },
    ],
    liveUrl: 'https://noir-alpha-six.vercel.app/',
  },
  {
    id: 'house-of-nandini',
    title: 'House of Nandini',
    category: 'Fashion',
    location: 'India',
    summary: 'Online storefront for hand-loomed artisanal garments and collections.',
    images: [
      {
        src: '/assets/aistudio/Screenshot_2026-12-01_13.09.28_2da7604e.png',
        label: 'Storefront',
        alt: 'House of Nandini fashion website displaying embroidered maroon garment',
      },
    ],
    liveUrl: 'https://agrawal-fashion-1094996008929.asia-southeast1.run.app/',
  },
  {
    id: 'atelier-luxe',
    title: 'Atelier Luxe',
    category: 'Interior Design',
    location: 'Ahmedabad',
    summary: 'Warm residential and spatial interior architecture website (ATELIER / 08).',
    images: [
      {
        src: '/assets/aistudio/Screenshot_2026-12-01_09.27.45_2_a70b814c.jpg',
        label: 'Home screen',
        alt: 'Atelier Luxe interior design website featuring warm plaster and travertine living room',
      },
    ],
    liveUrl: 'https://atelier-luxe-vert.vercel.app/',
  },
  {
    id: 'designing-timeless-spaces',
    title: 'Designing Timeless Spaces',
    category: 'Architecture',
    location: 'Copenhagen',
    summary: 'AURA residential architecture showcase built around stone, timber, and light.',
    images: [
      {
        src: '/assets/aistudio/Screenshot_2026-12-01_09.28.51_2_ddd8cf57.jpg',
        label: 'Home screen',
        alt: 'AURA Designing Timeless Spaces architectural website featuring twilight lakeside house',
      },
    ],
    liveUrl: 'https://desigining-timeless-space.vercel.app/',
  },
  {
    id: 'kaelen-voss',
    title: 'Kaelen Voss',
    category: 'Portfolio',
    summary: 'Personal website and work showcase for a creative technologist.',
    images: [
      {
        src: '/assets/aistudio/Screenshot_2026-12-01_09.31.19_2_b5f7c81d.jpg',
        label: 'Home screen',
        alt: 'Kaelen Voss creative technologist personal portfolio homepage',
      },
    ],
    liveUrl: 'https://kaelen-voss-creative-technologist-portfolio.ai.studio',
  },
  {
    id: 'forma-atelier',
    title: 'FORMA ATELIER',
    category: 'Architecture',
    location: 'Ahmedabad · Mumbai · Pune',
    summary: 'Architecture and construction studio website with story and material views.',
    images: [
      {
        src: '/assets/aistudio/Screenshot_2026-12-01_09.29.39_2_ea481f89.jpg',
        label: 'About studio',
        alt: 'FORMA ATELIER about section showing modern timber house and stone swatches',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-01_09.29.16_2_91e614b3.jpg',
        label: 'Opening hero',
        alt: 'FORMA ATELIER dark editorial homepage hero screen',
      },
    ],
  },
];

interface ProjectsSectionProps {
  onOpenEnquiry?: (topic?: EnquiryTopic) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectsSection({ onOpenEnquiry }: ProjectsSectionProps) {
  const prefersReducedMotion = !!useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeModalId, setActiveModalId] = useState<string | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(SHARED_PROJECTS.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const visibleProjects = useMemo(() => {
    if (selectedCategory === 'All') return SHARED_PROJECTS;
    return SHARED_PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const activeProjectIndex = useMemo(() => {
    if (!activeModalId) return -1;
    return visibleProjects.findIndex((p) => p.id === activeModalId);
  }, [activeModalId, visibleProjects]);

  const activeProject =
    activeProjectIndex >= 0 ? visibleProjects[activeProjectIndex] : null;

  useEffect(() => {
    if (!activeProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModalId(null);
      } else if (e.key === 'ArrowRight' && visibleProjects.length > 1) {
        const nextIdx = (activeProjectIndex + 1) % visibleProjects.length;
        setActiveModalId(visibleProjects[nextIdx].id);
        setActiveImageIndex(0);
      } else if (e.key === 'ArrowLeft' && visibleProjects.length > 1) {
        const prevIdx =
          (activeProjectIndex - 1 + visibleProjects.length) % visibleProjects.length;
        setActiveModalId(visibleProjects[prevIdx].id);
        setActiveImageIndex(0);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject, activeProjectIndex, visibleProjects]);

  const openProject = (projectId: string) => {
    setActiveModalId(projectId);
    setActiveImageIndex(0);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-section-heading"
      className="ll-section-seam ll-section-pad relative w-full bg-black font-body text-white"
    >
      <div className="ll-container">
        {/* Clean Header + Category Filter Bar */}
        <div className="flex flex-col gap-6 border-b border-white/[0.1] pb-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="projects-section-heading"
                className="font-heading text-[clamp(2.4rem,5.2vw,4.1rem)] font-normal leading-[0.98] tracking-tight text-[#FBF9F5]"
              >
                Projects
              </h2>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-white/68">
                A clean look at websites we&apos;ve designed and built. Click any preview to
                enlarge, or visit the live site directly.
              </p>
            </div>

            <p className="text-[13px] text-white/55 tabular-nums whitespace-nowrap">
              Showing {visibleProjects.length} of {SHARED_PROJECTS.length}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="-mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible"
          >
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[42px] rounded-full border px-4 py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] ${
                    isSelected
                      ? 'border-[#DCE9F9] bg-[#F0F6FF] text-[#060D1A]'
                      : 'border-white/14 bg-transparent text-white/75 hover:border-white/32 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 3x3 Balanced Grid (2-up when filtered) */}
        <div
          className={`mt-10 grid grid-cols-1 gap-x-7 gap-y-10 sm:mt-12 sm:grid-cols-2 ${
            selectedCategory === 'All' ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
          }`}
        >
          {visibleProjects.map((project, idx) => {
            const cover = project.images[0];
            const imageFailed = !!failedImages[cover.src];

            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.38, delay: Math.min(idx * 0.04, 0.2), ease: EASE }}
                className="group flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => openProject(project.id)}
                  aria-label={`Preview ${project.title} (${project.category})`}
                  className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.12] bg-[#0B0F17] text-left transition-colors duration-200 group-hover:border-[#74B1E2]/55 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2]"
                >
                  {!imageFailed ? (
                    <img
                      src={cover.src}
                      alt={cover.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [cover.src]: true }))
                      }
                      className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#091120] p-6 text-center">
                      <span className="font-heading text-2xl text-white/90">{project.title}</span>
                      <span className="mt-1 text-[12.5px] text-white/60">{project.category}</span>
                    </div>
                  )}
                </button>

                {/* Clean Unboxed Metadata */}
                <div className="mt-3.5 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12.5px] text-white/60">
                      <span className="font-medium text-[#94CAF2]">{project.category}</span>
                      {project.location && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{project.location}</span>
                        </>
                      )}
                      {project.images.length > 1 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{project.images.length} views</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-1 font-heading text-[1.5rem] font-normal leading-tight text-[#FBF9F5]">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-[#DCE9F9] focus:outline-none focus-visible:underline"
                        >
                          {project.title}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openProject(project.id)}
                          className="text-left transition-colors hover:text-[#DCE9F9] cursor-pointer focus:outline-none focus-visible:underline"
                        >
                          {project.title}
                        </button>
                      )}
                    </h3>

                    <p className="mt-1 text-[14px] leading-relaxed text-white/68">
                      {project.summary}
                    </p>
                  </div>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title} live website (opens in a new tab)`}
                      className="inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-full border border-white/14 px-3.5 py-1.5 text-[12.5px] font-medium text-[#F0F6FF] transition-colors hover:border-[#94CAF2] hover:bg-[#F0F6FF] hover:text-[#060D1A] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2]"
                    >
                      <span>Visit</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="mt-2 shrink-0 text-[12.5px] text-white/50 whitespace-nowrap">
                      Link soon
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Clean Preview Lightbox Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveModalId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#070B12]"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-3.5 sm:px-6">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[12.5px] text-white/65">
                    <span className="font-medium text-[#94CAF2]">{activeProject.category}</span>
                    {activeProject.location && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{activeProject.location}</span>
                      </>
                    )}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="truncate font-heading text-[1.5rem] font-normal leading-tight text-white"
                  >
                    {activeProject.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {visibleProjects.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous project"
                        onClick={() => {
                          const prevIdx =
                            (activeProjectIndex - 1 + visibleProjects.length) %
                            visibleProjects.length;
                          setActiveModalId(visibleProjects[prevIdx].id);
                          setActiveImageIndex(0);
                        }}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/85 transition hover:border-white/40 hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2]"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next project"
                        onClick={() => {
                          const nextIdx = (activeProjectIndex + 1) % visibleProjects.length;
                          setActiveModalId(visibleProjects[nextIdx].id);
                          setActiveImageIndex(0);
                        }}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/85 transition hover:border-white/40 hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2]"
                      >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </>
                  )}
                  <button
                    ref={closeBtnRef}
                    type="button"
                    aria-label="Close preview"
                    onClick={() => setActiveModalId(null)}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/90 transition hover:border-white/40 hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Unobstructed High-Res Screenshot */}
              <div className="overflow-y-auto bg-black p-3 sm:p-5">
                <img
                  src={activeProject.images[activeImageIndex]?.src ?? activeProject.images[0].src}
                  alt={activeProject.images[activeImageIndex]?.alt ?? activeProject.images[0].alt}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[64vh] w-auto max-w-full rounded-lg border border-white/10 object-contain"
                />
              </div>

              {/* Modal Footer Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-5 py-3.5 sm:px-6">
                <div className="flex flex-wrap items-center gap-3">
                  {activeProject.images.length > 1 ? (
                    <div className="inline-flex rounded-full border border-white/15 bg-black p-0.5">
                      {activeProject.images.map((img, iIdx) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setActiveImageIndex(iIdx)}
                          className={`min-h-[38px] rounded-full px-3.5 py-1 text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            activeImageIndex === iIdx
                              ? 'bg-[#F0F6FF] text-[#060D1A]'
                              : 'text-white/70 hover:text-white'
                          }`}
                        >
                          {img.label}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[13.5px] text-white/70">{activeProject.summary}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {activeProject.liveUrl ? (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#F0F6FF] px-5 py-2 text-[13px] font-medium text-[#060D1A] transition hover:bg-white whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2]"
                    >
                      <span>Open live site</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-[13px] text-white/55 whitespace-nowrap">
                      Live link coming soon
                    </span>
                  )}

                  {onOpenEnquiry && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveModalId(null);
                        onOpenEnquiry('Work');
                      }}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-[13px] font-medium text-white/90 transition hover:border-[#94CAF2]/70 hover:text-white cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2]"
                    >
                      <span>Ask about a similar site</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default ProjectsSection;
