import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { EnquiryTopic } from './Navbar';

interface StudioEditorialCarouselProps {
  onOpenEnquiry: (topic?: EnquiryTopic, tierId?: string) => void;
  requestedSlide?: { index: number; nonce: number } | null;
}

const STAGES = [
  {
    num: '01',
    badge: 'Day 1',
    title: 'Start with a quick hello',
    description:
      'Pick a start date and tell us what you do, who you want to reach, and the feel you are going for.',
  },
  {
    num: '02',
    badge: '2 to 5 days',
    title: 'Shape the pages & words',
    description:
      'We plan out each page, write clear words your visitors actually enjoy reading, and share custom looks.',
  },
  {
    num: '03',
    badge: '1 to 3 weeks',
    title: 'Design & build by hand',
    description:
      'Clean lettering, smooth motion, and dependable code that feels right at home on phones and desktops.',
  },
  {
    num: '04',
    badge: '1 to 2 days',
    title: 'Check everything & go live',
    description:
      'We check readability, speed, and keyboard access, hook up your domain, and stay on hand for 15 days.',
  },
  {
    num: '05',
    badge: 'Clear pricing',
    title: 'Honest prices & timelines',
    description:
      'Simple one-time rates with no surprises—whether you need a focused one-page site or a full online shop.',
  },
] as const;

const TOTAL_STAGES = STAGES.length;
const EASE = [0.16, 1, 0.3, 1] as const;

interface Point {
  x: number;
  y: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function buildSmoothCurvePath(pts: Point[]): string {
  if (pts.length < 2) return '';
  const parts: string[] = [`M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`];

  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(i + 2, pts.length - 1)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    parts.push(
      `C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
    );
  }

  return parts.join(' ');
}

export function StudioEditorialCarousel({
  onOpenEnquiry,
  requestedSlide,
}: StudioEditorialCarouselProps) {
  const prefersReducedMotion = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const journeyRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  const auraOuterRef = useRef<SVGPathElement | null>(null);
  const auraInnerRef = useRef<SVGPathElement | null>(null);
  const drawPathRef = useRef<SVGPathElement | null>(null);
  const orbGroupRef = useRef<SVGGElement | null>(null);

  const [pathData, setPathData] = useState('');
  const [svgSize, setSvgSize] = useState({ width: 0, height: 0 });
  const [activeStage, setActiveStage] = useState(0);
  const [reachedCount, setReachedCount] = useState(prefersReducedMotion ? TOTAL_STAGES : 1);

  const pathLengthRef = useRef(0);
  const stageThresholdsRef = useRef<number[]>([0.1, 0.3, 0.5, 0.72, 0.9]);
  const targetProgressRef = useRef(prefersReducedMotion ? 1 : 0);
  const currentProgressRef = useRef(prefersReducedMotion ? 1 : 0);
  const activeStageRef = useRef(0);
  const reachedCountRef = useRef(prefersReducedMotion ? TOTAL_STAGES : 1);
  const rafRef = useRef(0);
  const lastNowRef = useRef(0);

  const scrollToStage = useCallback(
    (idx: number) => {
      const clamped = clamp(idx, 0, TOTAL_STAGES - 1);
      const row = rowRefs.current[clamped];
      if (row) {
        row.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'center',
        });
      }
    },
    [prefersReducedMotion]
  );

  useEffect(() => {
    if (!requestedSlide) return;
    const clamped = clamp(requestedSlide.index, 0, TOTAL_STAGES - 1);
    if (clamped === 0) {
      sectionRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    } else {
      scrollToStage(clamped);
    }
  }, [prefersReducedMotion, requestedSlide, scrollToStage]);

  // Construct wide alternating S-curve SVG path framing left/right stage destinations
  const measureJourneyPath = useCallback(() => {
    const container = journeyRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    const isDesktop = width >= 768;

    const rowCentersY: number[] = [];
    for (let i = 0; i < TOTAL_STAGES; i++) {
      const row = rowRefs.current[i];
      if (!row) continue;
      const rr = row.getBoundingClientRect();
      rowCentersY.push(rr.top - rect.top + rr.height * 0.5);
    }

    if (rowCentersY.length < TOTAL_STAGES) return;

    const xLeftArc = width * (isDesktop ? 0.11 : 0.06);
    const xRightArc = width * (isDesktop ? 0.87 : 0.94);
    const xEntry = width * (isDesktop ? 0.85 : 0.9);
    const xStep01Pass = width * (isDesktop ? 0.65 : 0.88);
    const xExit = width * (isDesktop ? 0.52 : 0.45);

    const waypoints: Point[] = [
      { x: xEntry, y: 0 },
      { x: xStep01Pass, y: rowCentersY[0] }, // Sweeps past Stage 01 (left) heading left
      { x: xLeftArc, y: rowCentersY[1] },     // Wide left arc framing Stage 02 (right)
      { x: xRightArc, y: rowCentersY[2] },    // Wide right arc framing Stage 03 (left)
      { x: xLeftArc, y: rowCentersY[3] },     // Wide left arc framing Stage 04 (right)
      { x: xRightArc, y: rowCentersY[4] },    // Wide right arc framing Stage 05 (left)
      { x: xExit, y: height },
    ];

    stageThresholdsRef.current = rowCentersY.map((cy) => clamp(cy / Math.max(height, 1), 0.05, 0.95));

    setSvgSize({ width, height });
    setPathData(buildSmoothCurvePath(waypoints));
  }, []);

  useLayoutEffect(() => {
    measureJourneyPath();
    const container = journeyRef.current;
    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => measureJourneyPath()) : null;
    if (ro && container) ro.observe(container);
    window.addEventListener('resize', measureJourneyPath, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measureJourneyPath);
    };
  }, [measureJourneyPath]);

  const applyDrawProgress = useCallback(
    (progress: number) => {
      const len = pathLengthRef.current;
      const p = prefersReducedMotion ? 1 : clamp(progress, 0, 1);
      const drawn = len * p;
      const dashArray = `${len.toFixed(2)}`;
      const dashOffset = (len - drawn).toFixed(2);

      if (drawPathRef.current && len > 0) {
        drawPathRef.current.style.strokeDasharray = dashArray;
        drawPathRef.current.style.strokeDashoffset = dashOffset;
      }
      if (auraInnerRef.current && len > 0) {
        auraInnerRef.current.style.strokeDasharray = dashArray;
        auraInnerRef.current.style.strokeDashoffset = dashOffset;
      }
      if (auraOuterRef.current && len > 0) {
        auraOuterRef.current.style.strokeDasharray = dashArray;
        auraOuterRef.current.style.strokeDashoffset = dashOffset;
      }

      if (orbGroupRef.current && drawPathRef.current && len > 0) {
        if (prefersReducedMotion || p <= 0.005 || p >= 0.995) {
          orbGroupRef.current.style.opacity = '0';
        } else {
          const pt = drawPathRef.current.getPointAtLength(drawn);
          orbGroupRef.current.setAttribute(
            'transform',
            `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)})`
          );
          orbGroupRef.current.style.opacity = '1';
        }
      }

      const thresholds = stageThresholdsRef.current;
      let nextReached = 1;
      for (let i = 0; i < thresholds.length; i++) {
        if (p >= thresholds[i] - 0.035) {
          nextReached = i + 1;
        }
      }
      if (prefersReducedMotion) nextReached = TOTAL_STAGES;

      const nextActive = clamp(nextReached - 1, 0, TOTAL_STAGES - 1);
      if (nextReached !== reachedCountRef.current) {
        reachedCountRef.current = nextReached;
        setReachedCount(nextReached);
      }
      if (nextActive !== activeStageRef.current) {
        activeStageRef.current = nextActive;
        setActiveStage(nextActive);
      }
    },
    [prefersReducedMotion]
  );

  useLayoutEffect(() => {
    const pathEl = drawPathRef.current;
    if (!pathEl || !pathData) return;
    pathLengthRef.current = pathEl.getTotalLength();
    applyDrawProgress(currentProgressRef.current);
  }, [pathData, applyDrawProgress]);

  // Smooth 60fps scroll-percentage-driven SVG drawing loop
  useEffect(() => {
    const computeScrollTarget = () => {
      const container = journeyRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const focalY = vh * 0.6;
      const raw = (focalY - rect.top) / Math.max(rect.height, 1);
      targetProgressRef.current = clamp(raw, 0, 1);
    };

    const tick = (now: number) => {
      rafRef.current = 0;

      if (prefersReducedMotion) {
        currentProgressRef.current = 1;
        applyDrawProgress(1);
        return;
      }

      const dtSec = lastNowRef.current
        ? clamp((now - lastNowRef.current) / 1000, 0.001, 0.05)
        : 1 / 60;
      lastNowRef.current = now;

      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const diff = target - current;
      const alpha = 1 - Math.exp(-15 * dtSec);
      const next = Math.abs(diff) < 0.0005 ? target : current + diff * alpha;

      currentProgressRef.current = next;
      applyDrawProgress(next);

      if (Math.abs(target - next) >= 0.0005) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        lastNowRef.current = 0;
      }
    };

    const onScrollOrResize = () => {
      computeScrollTarget();
      if (!rafRef.current) {
        lastNowRef.current = 0;
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    computeScrollTarget();
    currentProgressRef.current = prefersReducedMotion ? 1 : targetProgressRef.current;
    applyDrawProgress(currentProgressRef.current);

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [applyDrawProgress, prefersReducedMotion]);

  return (
    <section
      id="presentation"
      ref={sectionRef}
      aria-labelledby="better-seen-heading"
      className="ll-section-seam ll-section-pad relative w-full overflow-x-clip bg-black font-body text-white"
    >
      <div className="ll-container relative z-10">
        {/* Top Editorial Header (Preserved Tesselo Style & Palette) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-8 md:flex-row md:items-end md:pb-10"
        >
          <div>
            <p className="mb-2.5 flex items-center gap-2.5 font-space-mono text-[10.5px] tracking-[0.2em] uppercase text-[#74B1E2]">
              <span>02</span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span>From first hello to launch day</span>
            </p>

            <div className="flex items-baseline gap-2.5 sm:gap-3">
              <h2
                id="better-seen-heading"
                className="font-heading text-[clamp(2.1rem,min(4.5vw,6.4dvh),4.1rem)] font-normal leading-[0.95] tracking-tight text-[#FBF9F5]"
              >
                A better way <span className="ll-remarkable-text italic">to be seen</span>.
              </h2>

              <div
                aria-hidden="true"
                className="relative inline-flex h-[1.2em] items-center overflow-hidden font-space-mono text-[12.5px] font-medium text-[#74B1E2] tabular-nums sm:text-[13px]"
              >
                <span>(</span>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={activeStage}
                    initial={prefersReducedMotion ? false : { y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { y: -10, opacity: 0 }}
                    transition={{ duration: 0.18, ease: EASE }}
                    className="inline-block"
                  >
                    0{activeStage + 1}
                  </motion.span>
                </AnimatePresence>
                <span>)</span>
              </div>
            </div>

            <p className="mt-3 max-w-[54ch] text-[14px] leading-[1.6] text-white/78 sm:text-[15.5px]">
              Five calm steps from your first message to going live—built with clear words,
              thoughtful craft, and care for every visitor.
            </p>
          </div>

          <div
            role="navigation"
            aria-label="Process steps"
            className="flex flex-wrap items-center gap-2 md:justify-end"
          >
            {STAGES.map((stage, idx) => {
              const reached = idx < reachedCount;
              const isCurrent = idx === activeStage;
              return (
                <button
                  key={stage.num}
                  type="button"
                  onClick={() => scrollToStage(idx)}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={`Jump to step ${stage.num}: ${stage.title}`}
                  className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border px-3 font-space-mono text-[11px] tracking-[0.1em] tabular-nums transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
                    isCurrent
                      ? 'border-[#94CAF2]/85 bg-[#74B1E2]/[0.18] text-[#F0F6FF]'
                      : reached
                        ? 'border-white/28 bg-white/[0.05] text-white/88 hover:border-[#94CAF2]/55 hover:text-white'
                        : 'border-white/18 bg-transparent text-white/70 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {stage.num}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Sweeping Full-Width Scroll-Drawn SVG Journey Canvas */}
        <div ref={journeyRef} className="relative py-16 sm:py-24 lg:py-28">
          {/* Background Sweeping SVG Path Layer */}
          <svg
            aria-hidden="true"
            width={svgSize.width || undefined}
            height={svgSize.height || undefined}
            viewBox={svgSize.width > 0 ? `0 0 ${svgSize.width} ${svgSize.height}` : undefined}
            className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id="journey-sapphire-line" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#5E92CC" />
                <stop offset="42%" stopColor="#74B1E2" />
                <stop offset="78%" stopColor="#DCE9F9" />
                <stop offset="100%" stopColor="#FFFFFF" />
              </linearGradient>
            </defs>

            {pathData && (
              <>
                {/* Subtle full-length guide path ahead */}
                <path
                  d={pathData}
                  stroke="rgba(255, 255, 255, 0.1)"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                />

                {/* Soft wide sapphire halo around active drawn segment */}
                <path
                  ref={auraOuterRef}
                  d={pathData}
                  stroke="rgba(116, 177, 226, 0.12)"
                  strokeWidth={18}
                  strokeLinecap="round"
                />
                <path
                  ref={auraInnerRef}
                  d={pathData}
                  stroke="rgba(116, 177, 226, 0.28)"
                  strokeWidth={7}
                  strokeLinecap="round"
                />

                {/* Crisp foreground SVG line drawn forward with scroll percentage */}
                <path
                  ref={drawPathRef}
                  d={pathData}
                  stroke="url(#journey-sapphire-line)"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                />

                {/* Luminous tip beacon moving smoothly along the curve */}
                <g ref={orbGroupRef} style={{ opacity: 0 }}>
                  <circle r={10} fill="rgba(116, 177, 226, 0.24)" />
                  <circle r={4.5} fill="#74B1E2" />
                  <circle r={2} fill="#FFFFFF" />
                </g>
              </>
            )}
          </svg>

          {/* Alternating Left & Right Editorial Destinations */}
          <div className="relative z-10 flex flex-col gap-28 sm:gap-40 lg:gap-48">
            {STAGES.map((stage, idx) => {
              const isLeft = idx % 2 === 0;
              const isReached = idx < reachedCount;
              const isCurrent = idx === activeStage;

              return (
                <div
                  key={stage.num}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  className="relative flex w-full"
                >
                  {isLeft ? (
                    /* Left Destination: Text right-aligned facing its glowing beacon dot */
                    <div
                      className={`mr-auto flex w-[80%] items-center justify-end gap-4 transition-opacity duration-500 sm:w-[70%] sm:gap-6 md:ml-[6%] md:w-[44%] lg:ml-[9%] lg:w-[41%] ${
                        isReached || prefersReducedMotion ? 'opacity-100' : 'opacity-65'
                      }`}
                    >
                      <div className="text-right">
                        <p className="font-space-mono text-[11px] tracking-[0.18em] uppercase text-[#94CAF2]">
                          Step {stage.num}{' '}
                          <span aria-hidden="true" className="mx-1 text-white/35">
                            ·
                          </span>{' '}
                          <span className="text-white/78">{stage.badge}</span>
                        </p>

                        <h3 className="mt-1.5 font-heading text-[clamp(1.75rem,3.6vw,3rem)] font-normal leading-[1.04] tracking-tight text-[#FBF9F5]">
                          {stage.title}
                        </h3>

                        <p className="mt-2.5 ml-auto max-w-[38ch] font-body text-[14px] leading-[1.62] text-white/82 sm:text-[15px]">
                          {stage.description}
                        </p>

                        {idx === TOTAL_STAGES - 1 && (
                          <div className="mt-5 flex justify-end">
                            <button
                              type="button"
                              onClick={() => onOpenEnquiry('Pricing')}
                              className="apple-liquid-pill group inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 font-body text-[13.5px] font-medium text-white transition-colors hover:text-[#F0F6FF] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                            >
                              <span>Start your project</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 text-[#94CAF2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Glowing Destination Beacon Dot (44px accessible hit target) */}
                      <button
                        type="button"
                        onClick={() => scrollToStage(idx)}
                        aria-label={`Center on step ${stage.num}: ${stage.title}`}
                        className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute h-8 w-8 rounded-full transition-all duration-500 ${
                            isCurrent
                              ? 'scale-110 bg-[#74B1E2]/28 shadow-[0_0_24px_rgba(116,177,226,0.6)]'
                              : isReached
                                ? 'scale-100 bg-[#74B1E2]/20'
                                : 'scale-75 bg-white/[0.08]'
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className={`relative h-3 w-3 rounded-full transition-all duration-300 ${
                            isCurrent
                              ? 'scale-110 bg-[#F0F6FF] shadow-[0_0_12px_rgba(220,233,249,0.9)]'
                              : isReached
                                ? 'bg-[#74B1E2]'
                                : 'bg-white/40'
                          }`}
                        />
                      </button>
                    </div>
                  ) : (
                    /* Right Destination: Glowing beacon dot on left facing left-aligned editorial text */
                    <div
                      className={`ml-auto flex w-[80%] items-center justify-start gap-4 transition-opacity duration-500 sm:w-[70%] sm:gap-6 md:ml-[50%] md:w-[44%] lg:ml-[50%] lg:w-[41%] ${
                        isReached || prefersReducedMotion ? 'opacity-100' : 'opacity-65'
                      }`}
                    >
                      {/* Glowing Destination Beacon Dot (44px accessible hit target) */}
                      <button
                        type="button"
                        onClick={() => scrollToStage(idx)}
                        aria-label={`Center on step ${stage.num}: ${stage.title}`}
                        className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#94CAF2] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute h-8 w-8 rounded-full transition-all duration-500 ${
                            isCurrent
                              ? 'scale-110 bg-[#74B1E2]/28 shadow-[0_0_24px_rgba(116,177,226,0.6)]'
                              : isReached
                                ? 'scale-100 bg-[#74B1E2]/20'
                                : 'scale-75 bg-white/[0.08]'
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className={`relative h-3 w-3 rounded-full transition-all duration-300 ${
                            isCurrent
                              ? 'scale-110 bg-[#F0F6FF] shadow-[0_0_12px_rgba(220,233,249,0.9)]'
                              : isReached
                                ? 'bg-[#74B1E2]'
                                : 'bg-white/40'
                          }`}
                        />
                      </button>

                      <div className="text-left">
                        <p className="font-space-mono text-[11px] tracking-[0.18em] uppercase text-[#94CAF2]">
                          Step {stage.num}{' '}
                          <span aria-hidden="true" className="mx-1 text-white/35">
                            ·
                          </span>{' '}
                          <span className="text-white/78">{stage.badge}</span>
                        </p>

                        <h3 className="mt-1.5 font-heading text-[clamp(1.75rem,3.6vw,3rem)] font-normal leading-[1.04] tracking-tight text-[#FBF9F5]">
                          {stage.title}
                        </h3>

                        <p className="mt-2.5 max-w-[38ch] font-body text-[14px] leading-[1.62] text-white/82 sm:text-[15px]">
                          {stage.description}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
