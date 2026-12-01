import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useScrollToTraverse } from '../hooks/useScrollToTraverse';
import type { EnquiryTopic } from './Navbar';
import {
  Card01Discovery,
  Card02Direction,
  Card03DesignBuild,
  Card04AccessibilityLaunch,
  Card05Investment,
} from './editorial-carousel/EditorialCards';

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

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function StudioEditorialCarousel({
  onOpenEnquiry,
  requestedSlide,
}: StudioEditorialCarouselProps) {
  const headerInnerRef = useRef<HTMLDivElement | null>(null);
  const localTrackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const rimRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const metricsRef = useRef({ contentLeft: 0, maxTravel: 0 });
  const prefersReducedMotionRef = useRef(false);
  const isCoarseOrMobileRef = useRef(false);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  const lastTrackTxRef = useRef('');
  const lastCardCacheRef = useRef(
    Array.from({ length: TOTAL_STAGES }, () => ({ transform: '', opacity: '', rimOpacity: '' }))
  );
  const spotRafRef = useRef(0);
  const spotPendingRef = useRef<{ el: HTMLElement; x: number; y: number } | null>(null);

  useEffect(() => {
    return () => {
      if (spotRafRef.current) window.cancelAnimationFrame(spotRafRef.current);
    };
  }, []);

  const handleTrackProgress = useCallback((progress: number) => {
    const track = localTrackRef.current;
    if (!track) return;

    const { contentLeft, maxTravel } = metricsRef.current;
    const t = progress / Math.max(TOTAL_STAGES - 1, 1);
    const tx = contentLeft - t * maxTravel;
    const nextTrackTransform = `translate3d(${tx.toFixed(2)}px, 0, 0)`;
    if (nextTrackTransform !== lastTrackTxRef.current) {
      track.style.transform = nextTrackTransform;
      lastTrackTxRef.current = nextTrackTransform;
    }

    const reduced = prefersReducedMotionRef.current;
    const isMobile = isCoarseOrMobileRef.current;
    const cache = lastCardCacheRef.current;
    for (let i = 0; i < TOTAL_STAGES; i++) {
      const card = cardRefs.current[i];
      if (!card) continue;

      const dist = i - progress;
      const focus = clamp(1 - Math.abs(dist), 0, 1);
      const smoothFocus = focus * focus * (3 - 2 * focus);

      let nextTransform = 'none';
      let nextOpacity = '1';
      if (!reduced && isMobile) {
        const scale = 0.96 + 0.04 * smoothFocus;
        const opacity = 0.52 + 0.48 * smoothFocus;
        nextTransform = `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
        nextOpacity = opacity.toFixed(3);
      } else if (!reduced) {
        const scale = 0.945 + 0.055 * smoothFocus;
        const rotateY = clamp(dist * -4.2, -5.5, 5.5);
        const opacity = 0.44 + 0.56 * smoothFocus;
        nextTransform = `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1) rotateY(${rotateY.toFixed(2)}deg)`;
        nextOpacity = opacity.toFixed(3);
      }

      if (nextTransform !== cache[i].transform) {
        card.style.transform = nextTransform;
        cache[i].transform = nextTransform;
      }
      if (nextOpacity !== cache[i].opacity) {
        card.style.opacity = nextOpacity;
        cache[i].opacity = nextOpacity;
      }

      const rim = rimRefs.current[i];
      if (rim) {
        const nextRim = smoothFocus.toFixed(3);
        if (nextRim !== cache[i].rimOpacity) {
          rim.style.opacity = nextRim;
          cache[i].rimOpacity = nextRim;
        }
      }
    }
  }, []);

  const {
    sectionRef,
    trackRef,
    progressBarRef,
    currentProgressRef,
    activeSlide,
    prefersReducedMotion,
    announceMode,
    scrollToSlide,
    setDragging,
  } = useScrollToTraverse({
    totalSlides: TOTAL_STAGES,
    onProgress: handleTrackProgress,
  });

  prefersReducedMotionRef.current = prefersReducedMotion;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px), (pointer: coarse)');
    const syncDeviceTier = () => {
      const mobile = mq.matches;
      isCoarseOrMobileRef.current = mobile;
      setIsMobileViewport(mobile);
    };
    syncDeviceTier();
    mq.addEventListener('change', syncDeviceTier);
    return () => mq.removeEventListener('change', syncDeviceTier);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsSectionVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.01 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionRef]);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const header = headerInnerRef.current;
      if (!track || !header) return;

      const headerRect = header.getBoundingClientRect();
      const styles = window.getComputedStyle(header);
      const padLeft = parseFloat(styles.paddingLeft) || 0;
      const padRight = parseFloat(styles.paddingRight) || 0;
      const contentWidth = Math.max(1, headerRect.width - padLeft - padRight);

      metricsRef.current = {
        contentLeft: headerRect.left + padLeft,
        maxTravel: Math.max(0, track.scrollWidth - contentWidth),
      };

      handleTrackProgress(currentProgressRef.current);
    };

    measure();
    window.addEventListener('resize', measure, { passive: true });
    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => measure()) : null;
    if (ro && headerInnerRef.current) ro.observe(headerInnerRef.current);
    if (ro && trackRef.current) ro.observe(trackRef.current);

    return () => {
      window.removeEventListener('resize', measure);
      ro?.disconnect();
    };
  }, [currentProgressRef, handleTrackProgress, trackRef]);

  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocityPxPerMs: 0,
    lockedAxis: null as 'x' | 'y' | null,
    inertiaRaf: 0,
  });

  useEffect(() => {
    if (!requestedSlide) return;
    const clamped = clamp(requestedSlide.index, 0, TOTAL_STAGES - 1);
    scrollToSlide(clamped);
  }, [requestedSlide, scrollToSlide]);

  const stopInertia = useCallback(() => {
    if (dragRef.current.inertiaRaf) {
      window.cancelAnimationFrame(dragRef.current.inertiaRaf);
      dragRef.current.inertiaRaf = 0;
    }
  }, []);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d.active) return;

      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;

      if (!d.lockedAxis) {
        if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return;
        d.lockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
        if (d.lockedAxis === 'y') {
          d.active = false;
          setDragging(false);
          return;
        }
      }

      const now = performance.now();
      const dt = Math.max(1, now - d.lastTime);
      const stepDx = e.clientX - d.lastX;
      d.velocityPxPerMs = d.velocityPxPerMs * 0.55 + (stepDx / dt) * 0.45;
      d.lastX = e.clientX;
      d.lastTime = now;

      window.scrollBy({ top: -stepDx * 1.4, behavior: 'auto' });
    };

    const finishDrag = () => {
      const d = dragRef.current;
      if (!d.active) return;
      d.active = false;
      setDragging(false);

      let v = clamp(d.velocityPxPerMs * 18, -36, 36);
      if (Math.abs(v) > 1.2 && d.lockedAxis === 'x' && !prefersReducedMotionRef.current) {
        const glide = () => {
          v *= 0.91;
          if (Math.abs(v) < 0.35) {
            d.inertiaRaf = 0;
            return;
          }
          window.scrollBy({ top: -v, behavior: 'auto' });
          d.inertiaRaf = window.requestAnimationFrame(glide);
        };
        stopInertia();
        d.inertiaRaf = window.requestAnimationFrame(glide);
      }
      d.lockedAxis = null;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', finishDrag, { passive: true });
    window.addEventListener('pointercancel', finishDrag, { passive: true });

    return () => {
      stopInertia();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', finishDrag);
      window.removeEventListener('pointercancel', finishDrag);
    };
  }, [setDragging, stopInertia]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (activeSlide < TOTAL_STAGES - 1) scrollToSlide(activeSlide + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (activeSlide > 0) scrollToSlide(activeSlide - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      scrollToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      scrollToSlide(TOTAL_STAGES - 1);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    stopInertia();
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocityPxPerMs: 0,
      lockedAxis: null,
      inertiaRaf: 0,
    };
    setDragging(true);
  };

  const handleCardSpotlightMove = (e: React.PointerEvent<HTMLElement>) => {
    if (isCoarseOrMobileRef.current || prefersReducedMotionRef.current || e.pointerType === 'touch') return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    spotPendingRef.current = { el, x: e.clientX - rect.left, y: e.clientY - rect.top };
    if (!spotRafRef.current) {
      spotRafRef.current = window.requestAnimationFrame(() => {
        spotRafRef.current = 0;
        const p = spotPendingRef.current;
        if (!p) return;
        p.el.style.setProperty('--mx', `${p.x.toFixed(1)}px`);
        p.el.style.setProperty('--my', `${p.y.toFixed(1)}px`);
      });
    }
  };

  return (
    <section
      id="presentation"
      ref={sectionRef}
      role="region"
      aria-roledescription="carousel"
      aria-labelledby="better-seen-heading"
      className="ll-section-seam relative w-full bg-black font-body text-white"
      style={{ height: '340dvh' }}
    >
      <div className="sr-only" aria-live={announceMode} aria-atomic="true">
        Stage {activeSlide + 1} of {TOTAL_STAGES}: {STAGES[activeSlide].title} —{' '}
        {STAGES[activeSlide].description}
      </div>

      {/* Full-Viewport Sticky Showcase */}
      <div className="sticky top-0 flex min-h-dvh w-full flex-col justify-between overflow-x-clip bg-black">
        {/* Top Editorial Header */}
        <div
          ref={headerInnerRef}
          className="ll-container relative z-10 shrink-0 pt-6 pb-3 sm:pt-9 sm:pb-4 lg:pt-11 lg:pb-5 [@media(max-height:600px)]:pt-3 [@media(max-height:600px)]:pb-1.5"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div>
              <p className="mb-2 flex items-center gap-2.5 font-space-mono text-[10.5px] tracking-[0.2em] uppercase text-[#74B1E2]">
                <span>02</span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span>From first hello to launch day</span>
              </p>

              <div className="flex items-baseline gap-2.5 sm:gap-3">
                <h2
                  id="better-seen-heading"
                  className="font-heading text-[clamp(2rem,min(4.2vw,6dvh),3.85rem)] font-normal leading-[0.95] tracking-tight text-[#FBF9F5]"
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
                      key={activeSlide}
                      initial={prefersReducedMotion ? false : { y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { y: -10, opacity: 0 }}
                      transition={{ duration: 0.18, ease: EASE }}
                      className="inline-block"
                    >
                      0{activeSlide + 1}
                    </motion.span>
                  </AnimatePresence>
                  <span>)</span>
                </div>
              </div>

              <p className="mt-2 max-w-[54ch] text-[13.5px] leading-[1.58] text-white/78 sm:text-[14.5px] [@media(max-height:580px)]:hidden">
                Five calm steps from your first message to going live—built with clear words,
                thoughtful craft, and care for every visitor.
              </p>
            </div>

            <span className="hidden font-space-mono text-[11px] tracking-[0.16em] uppercase text-white/65 md:inline">
              Scroll or drag
            </span>
          </motion.div>
        </div>

        {/* Horizontal Liquid-Glass Card Deck */}
        <div
          tabIndex={0}
          aria-label="Studio process stages carousel. Scroll, drag horizontally, or press left and right arrow keys to move between cards."
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          className="relative z-10 flex w-full flex-1 cursor-grab active:cursor-grabbing items-center overflow-x-clip overflow-y-visible py-2 sm:py-4 touch-pan-y select-none [perspective:1600px] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/75"
        >
          <div
            ref={(el) => {
              trackRef.current = el;
              localTrackRef.current = el;
            }}
            className="flex items-stretch gap-4 will-change-transform sm:gap-6 lg:gap-8"
          >
            {STAGES.map((stage, idx) => {
              const isActive = activeSlide === idx;

              return (
                <article
                  key={stage.num}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  id={`carousel-panel-${idx}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Stage ${stage.num} of 0${TOTAL_STAGES}: ${stage.title}`}
                  onPointerMove={handleCardSpotlightMove}
                  onClick={() => {
                    if (!isActive) scrollToSlide(idx);
                  }}
                  className={`apple-liquid-glass group/card relative flex min-h-[365px] w-[88vw] shrink-0 flex-col justify-between rounded-[28px] transition-[border-color] duration-200 ease-out sm:min-h-[420px] sm:w-[70vw] sm:rounded-[34px] md:w-[54vw] md:will-change-[transform,opacity] lg:min-h-[445px] lg:w-[44vw] max-w-[590px] shadow-[0_20px_48px_rgba(0,0,0,0.88),inset_0_0_24px_rgba(116,177,226,0.18)] ${
                    isActive
                      ? 'border-[#74B1E2]/45'
                      : 'cursor-pointer'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] bg-[linear-gradient(166deg,rgba(116,177,226,0.08)_0%,rgba(116,177,226,0.03)_26%,transparent_54%,rgba(116,177,226,0.05)_100%)]"
                  />

                  <span
                    ref={(el) => {
                      rimRefs.current[idx] = el;
                    }}
                    aria-hidden="true"
                    style={{ opacity: idx === 0 ? 1 : 0 }}
                    className="pointer-events-none absolute inset-x-10 top-0 z-30 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-[#74B1E2] to-transparent"
                  />

                  {isActive && !prefersReducedMotion && !isMobileViewport && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
                      style={{
                        background:
                          'radial-gradient(360px circle at var(--mx, 50%) var(--my, 35%), rgba(116,177,226,0.18), transparent 68%)',
                      }}
                    />
                  )}

                  {/* Top Editorial Copy Chamber */}
                  <div className="relative z-20 flex shrink-0 flex-col gap-2.5 px-5 pt-5 pb-3.5 sm:gap-3 sm:px-7 sm:pt-6 sm:pb-4 [@media(max-height:540px)]:gap-1.5 [@media(max-height:540px)]:py-3">
                    <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-2.5">
                      <span
                        className={`inline-flex items-center gap-2 font-heading text-[21px] italic leading-none transition-colors duration-300 sm:text-[23px] ${
                          isActive ? 'll-remarkable-text' : 'text-white/50'
                        }`}
                      >
                        <span>{stage.num}</span>
                      </span>

                      <span className="font-space-mono text-[10px] tracking-[0.16em] uppercase text-[#74B1E2]">
                        {stage.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-heading text-[1.65rem] font-normal leading-tight tracking-tight text-white sm:text-[2rem] [@media(max-height:540px)]:text-[1.4rem]">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 max-w-[44ch] text-[13px] leading-[1.5] text-white/80 sm:mt-2 sm:text-[14px] [@media(max-height:540px)]:hidden">
                        {stage.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Inset Concentric Glass Chamber (r_inner = r_outer - padding) */}
                  <div className="ll-glass-chamber relative z-20 mx-3 mb-3 min-h-0 flex-1 overflow-hidden rounded-[18px] px-4 py-3.5 sm:mx-4 sm:mb-4 sm:rounded-[20px] sm:px-5 sm:py-4 [@media(max-height:540px)]:py-2.5">
                    <div className="relative z-10 h-full">
                      {idx === 0 && (
                        <Card01Discovery
                          isActive={isActive}
                          isVisible={isSectionVisible}
                          prefersReducedMotion={prefersReducedMotion}
                          onRequestFocus={() => {
                            if (!isActive) scrollToSlide(idx);
                          }}
                        />
                      )}
                      {idx === 1 && (
                        <Card02Direction
                          isActive={isActive}
                          isVisible={isSectionVisible}
                          prefersReducedMotion={prefersReducedMotion}
                          onRequestFocus={() => {
                            if (!isActive) scrollToSlide(idx);
                          }}
                        />
                      )}
                      {idx === 2 && (
                        <Card03DesignBuild
                          isActive={isActive}
                          isVisible={isSectionVisible}
                          prefersReducedMotion={prefersReducedMotion}
                          onRequestFocus={() => {
                            if (!isActive) scrollToSlide(idx);
                          }}
                        />
                      )}
                      {idx === 3 && (
                        <Card04AccessibilityLaunch
                          isActive={isActive}
                          isVisible={isSectionVisible}
                          prefersReducedMotion={prefersReducedMotion}
                          onRequestFocus={() => {
                            if (!isActive) scrollToSlide(idx);
                          }}
                        />
                      )}
                      {idx === 4 && (
                        <Card05Investment
                          isActive={isActive}
                          isVisible={isSectionVisible}
                          prefersReducedMotion={prefersReducedMotion}
                          onRequestFocus={() => {
                            if (!isActive) scrollToSlide(idx);
                          }}
                          onSelectPricing={(tierId) => onOpenEnquiry('Pricing', tierId)}
                        />
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Floating Apple Liquid-Glass Slide Progress Dock */}
        <div className="ll-container relative z-10 flex shrink-0 items-center justify-center pt-2 pb-[max(1.25rem,calc(env(safe-area-inset-bottom)+14px))] sm:pt-3 sm:pb-7">
          <div className="apple-liquid-pill flex w-full max-w-[740px] items-center gap-3.5 rounded-full px-4 py-2.5 sm:gap-5 sm:px-5 sm:py-3">
            <span className="shrink-0 font-space-mono text-[11px] tracking-[0.12em] text-[#74B1E2] tabular-nums sm:text-[11.5px]">
              {STAGES[activeSlide].num} <span className="text-white/50">/ 0{TOTAL_STAGES}</span>
            </span>

            <div className="relative h-[2.5px] flex-1 overflow-hidden rounded-full bg-white/14">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#74B1E2] to-[#F0F6FF] will-change-transform"
                style={{ transform: `scaleX(${(1 / TOTAL_STAGES).toFixed(4)})` }}
              />
            </div>

            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={activeSlide}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: EASE }}
                className="inline max-w-[140px] truncate pr-1 font-body text-[12px] font-medium text-white/95 sm:max-w-none sm:pr-2 sm:text-[13px]"
              >
                {STAGES[activeSlide].title}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
