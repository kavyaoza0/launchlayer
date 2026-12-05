import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  FEATURED_PREVIEW_IDS,
  SHARED_PROJECTS,
  type ShowcaseProject,
} from '../data/projects';
import type { EnquiryTopic } from './Navbar';

export { SHARED_PROJECTS, type ShowcaseProject };

interface ProjectsSectionProps {
  onOpenEnquiry?: (topic?: EnquiryTopic) => void;
  onOpenProjectsPage?: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;
const FOCUS_RING =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black';

export function ProjectsSection({ onOpenProjectsPage }: ProjectsSectionProps) {
  const prefersReducedMotion = !!useReducedMotion();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const previewProjects = useMemo(() => {
    return FEATURED_PREVIEW_IDS.map((id) =>
      SHARED_PROJECTS.find((project) => project.id === id)
    ).filter((project): project is ShowcaseProject => Boolean(project));
  }, []);

  const totalLabel = String(SHARED_PROJECTS.length).padStart(2, '0');
  const liveCount = String(
    SHARED_PROJECTS.filter((project) => Boolean(project.liveUrl)).length
  ).padStart(2, '0');

  const handleOpenArchive = () => {
    if (onOpenProjectsPage) {
      onOpenProjectsPage();
    } else if (typeof window !== 'undefined') {
      window.location.hash = '#projects';
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-portal-heading"
      className="ll-section-seam ll-section-pad relative w-full bg-black font-body text-white"
    >
      <div className="ll-container">
        {/* Quiet Editorial Header */}
        <div className="grid grid-cols-1 items-end gap-6 border-b border-white/[0.12] pb-8 sm:pb-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="mb-3 flex items-center gap-2.5 font-space-mono text-[11px] tracking-[0.2em] uppercase text-[#94CAF2] tabular-nums">
              <span>04</span>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <span>Selected work · {totalLabel} builds</span>
            </p>
            <h2
              id="projects-portal-heading"
              className="font-heading text-[clamp(2.35rem,min(4.8vw,6.9dvh),4.5rem)] font-normal leading-[0.96] tracking-tight text-[#FBF9F5]"
            >
              Every project, <span className="ll-remarkable-text italic">in full room</span>.
            </h2>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-[44ch] font-body text-[15px] leading-[1.66] text-white/80 sm:text-[15.5px]">
              Our complete archive lives on its own quiet page — with discipline filters, an
              editorial index, and fullscreen inspection.
            </p>
            <button
              type="button"
              onClick={handleOpenArchive}
              className={`group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#F0F6FF] px-6 py-3 font-body text-[14px] font-medium text-[#071122] shadow-[0_10px_28px_rgba(0,0,0,0.82),inset_0_0_14px_rgba(116,177,226,0.28)] transition-colors hover:bg-white whitespace-nowrap shrink-0 cursor-pointer ${FOCUS_RING}`}
            >
              <span>View all {totalLabel} projects</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Compact 3-Frame Portal Preview */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 md:grid-cols-3 md:gap-7 lg:gap-9">
          {previewProjects.map((project, idx) => {
            const cover = project.images[0];
            const isFailed = Boolean(failedImages[cover.src]);

            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.62,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                  ease: EASE,
                }}
                className="group flex flex-col"
              >
                <button
                  type="button"
                  onClick={handleOpenArchive}
                  aria-label={`Open Projects archive — previewing ${project.title}, ${project.category}`}
                  className={`flex w-full flex-col text-left cursor-pointer rounded-[20px] ${FOCUS_RING}`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-white/[0.15] bg-[#060A11] shadow-[0_18px_46px_rgba(0,0,0,0.8)] transition-colors duration-300 group-hover:border-[#94CAF2]/55">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent group-hover:via-[#94CAF2]/70"
                    />
                    {isFailed ? (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-[radial-gradient(circle_at_50%_30%,rgba(116,177,226,0.14),rgba(6,10,17,0.98)_70%)] p-6 text-center">
                        <span className="font-space-mono text-[11px] tracking-[0.18em] uppercase text-[#94CAF2] tabular-nums">
                          {project.index}
                        </span>
                        <span className="font-heading text-2xl text-[#FBF9F5]">
                          {project.title}
                        </span>
                      </div>
                    ) : (
                      <img
                        src={cover.src}
                        alt={cover.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [cover.src]: true }))
                        }
                        className={`h-full w-full object-cover object-top ${
                          prefersReducedMotion
                            ? ''
                            : 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]'
                        }`}
                      />
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <div>
                      <p className="font-space-mono text-[11px] tracking-[0.14em] uppercase text-white/68 tabular-nums">
                        <span className="text-[#94CAF2]">{project.index}</span>
                        <span aria-hidden="true" className="mx-1.5 text-white/35">
                          /
                        </span>
                        <span>{project.category}</span>
                      </p>
                      <h3 className="mt-1 font-heading text-[1.7rem] font-normal leading-tight text-[#FBF9F5] transition-colors group-hover:text-[#94CAF2]">
                        {project.title}
                      </h3>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-white/55 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#94CAF2]"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>

        {/* Quiet Tabular Footer Line */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.1] pt-5 font-space-mono text-[11px] tracking-[0.14em] uppercase text-white/68 tabular-nums">
          <span>
            {totalLabel} Projects · {liveCount} Live sites · Gallery &amp; Index views
          </span>
          <button
            type="button"
            onClick={handleOpenArchive}
            className={`group inline-flex min-h-[44px] items-center gap-1.5 rounded-sm px-1 text-[#94CAF2] transition-colors hover:text-white cursor-pointer ${FOCUS_RING}`}
          >
            <span>Open full projects page</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
