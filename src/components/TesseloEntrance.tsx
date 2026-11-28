import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface TesseloEntranceProps {
  onComplete: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

// Initial outward letter offsets so tracking breathes inward as each glyph draws in
const GLYPH_START_X = [-24, -16, -8, 0, 8, 16, 24] as const;

export function TesseloEntrance({ onComplete }: TesseloEntranceProps) {
  const prefersReducedMotion = !!useReducedMotion();
  const [phase, setPhase] = useState<'ignition' | 'assemble' | 'lock' | 'exiting'>('ignition');
  const finishedRef = useRef(false);

  const finishEntrance = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    window.scrollTo({ top: 0, behavior: 'auto' });
    setPhase('exiting');
    window.setTimeout(() => {
      onComplete();
    }, prefersReducedMotion ? 160 : 760);
  }, [onComplete, prefersReducedMotion]);

  // Lock page scrolling during entrance so site always begins cleanly at the Hero
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    const prevHtmlOverflow = htmlEl.style.overflow;
    const prevBodyOverflow = bodyEl.style.overflow;

    htmlEl.style.overflow = 'hidden';
    bodyEl.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishEntrance();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      htmlEl.style.overflow = prevHtmlOverflow;
      bodyEl.style.overflow = prevBodyOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [finishEntrance]);

  // Orchestrate ignition -> vector assembly & stroke-draw -> luminous hold -> depth exit
  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase('lock');
      const quickTimer = window.setTimeout(finishEntrance, 550);
      return () => window.clearTimeout(quickTimer);
    }

    const assembleTimer = window.setTimeout(() => setPhase('assemble'), 140);
    const lockTimer = window.setTimeout(() => setPhase('lock'), 1650);
    const exitTimer = window.setTimeout(() => finishEntrance(), 2850);

    return () => {
      window.clearTimeout(assembleTimer);
      window.clearTimeout(lockTimer);
      window.clearTimeout(exitTimer);
    };
  }, [finishEntrance, prefersReducedMotion]);

  const isAssembling = phase === 'assemble' || phase === 'lock' || phase === 'exiting';
  const isLocked = phase === 'lock';
  const isExiting = phase === 'exiting';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Tesselo studio entrance"
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: prefersReducedMotion ? 0.16 : 0.76, ease: EASE }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black select-none"
    >
      {/* Sculpted Dark Silk Curves & Warm Obsidian Atmosphere (pure SVG + CSS gradients) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Radial Center Studio Spotlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.65 }}
          animate={{
            opacity: isExiting ? 0 : isLocked ? 1 : isAssembling ? 0.75 : 0.3,
            scale: isExiting ? 1.2 : 1,
          }}
          transition={{ duration: 1.1, ease: EASE }}
          className="absolute left-1/2 top-1/2 h-[min(86vw,760px)] w-[min(96vw,920px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(248,236,216,0.1)_0%,rgba(232,218,194,0.03)_40%,transparent_72%)]"
        />

        {/* Top-Left Sculpted Metallic Silk Curve (echoing the logo backdrop) */}
        <motion.svg
          viewBox="0 0 600 420"
          initial={prefersReducedMotion ? false : { opacity: 0, x: -48, y: -36 }}
          animate={{
            opacity: isExiting ? 0 : isAssembling ? 0.92 : 0.35,
            x: isExiting ? -60 : 0,
            y: isExiting ? -42 : 0,
          }}
          transition={{ duration: 1.15, ease: EASE }}
          className="absolute -left-16 -top-10 h-[38vh] w-[58vw] max-w-[640px] sm:-left-8 sm:-top-6 sm:h-[46vh]"
          fill="none"
        >
          <defs>
            <linearGradient id="silkTopLeftFill" x1="0%" y1="0%" x2="85%" y2="85%">
              <stop offset="0%" stopColor="#1A1816" stopOpacity="0.95" />
              <stop offset="62%" stopColor="#090909" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="silkTopLeftRim" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E8DAC2" stopOpacity="0" />
              <stop offset="48%" stopColor="#FBF9F5" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#E8DAC2" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <path
            d="M 0 0 H 430 C 310 155, 175 265, 0 340 Z"
            fill="url(#silkTopLeftFill)"
          />
          <motion.path
            d="M -20 352 C 165 272, 315 158, 438 -10"
            stroke="url(#silkTopLeftRim)"
            strokeWidth="1.25"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: isAssembling ? 1 : 0.2 }}
            transition={{ duration: 1.25, ease: EASE }}
          />
          <path
            d="M -10 265 C 115 210, 225 120, 315 -10"
            stroke="rgba(255,255,255,0.09)"
            strokeWidth="0.9"
          />
        </motion.svg>

        {/* Bottom-Right Sculpted Metallic Silk Curve */}
        <motion.svg
          viewBox="0 0 600 420"
          initial={prefersReducedMotion ? false : { opacity: 0, x: 48, y: 36 }}
          animate={{
            opacity: isExiting ? 0 : isAssembling ? 0.92 : 0.35,
            x: isExiting ? 60 : 0,
            y: isExiting ? 42 : 0,
          }}
          transition={{ duration: 1.15, ease: EASE }}
          className="absolute -bottom-10 -right-16 h-[38vh] w-[58vw] max-w-[640px] sm:-bottom-6 sm:-right-8 sm:h-[46vh]"
          fill="none"
        >
          <defs>
            <linearGradient id="silkBottomRightFill" x1="100%" y1="100%" x2="15%" y2="15%">
              <stop offset="0%" stopColor="#1B1917" stopOpacity="0.95" />
              <stop offset="60%" stopColor="#090909" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="silkBottomRightRim" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E8DAC2" stopOpacity="0.06" />
              <stop offset="52%" stopColor="#FBF9F5" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#E8DAC2" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 600 420 H 160 C 275 268, 415 152, 600 84 Z"
            fill="url(#silkBottomRightFill)"
          />
          <motion.path
            d="M 150 432 C 270 270, 412 150, 616 78"
            stroke="url(#silkBottomRightRim)"
            strokeWidth="1.25"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: isAssembling ? 1 : 0.2 }}
            transition={{ duration: 1.25, delay: 0.08, ease: EASE }}
          />
          <path
            d="M 275 430 C 375 305, 485 215, 612 162"
            stroke="rgba(255,255,255,0.09)"
            strokeWidth="0.9"
          />
        </motion.svg>

        {/* Precision Orbital Hairline & Optical Pulse Upon Lock */}
        {!prefersReducedMotion && (
          <>
            <motion.svg
              viewBox="0 0 640 640"
              initial={{ opacity: 0, scale: 0.84, rotate: -25 }}
              animate={{
                opacity: isExiting ? 0 : isLocked ? 0.2 : isAssembling ? 0.12 : 0.04,
                scale: isExiting ? 1.18 : 1,
                rotate: 42,
              }}
              transition={{
                opacity: { duration: 0.8, ease: EASE },
                scale: { duration: 1.2, ease: EASE },
                rotate: { duration: 4.4, ease: 'linear' },
              }}
              className="absolute left-1/2 top-1/2 h-[min(86vw,640px)] w-[min(86vw,640px)] -translate-x-1/2 -translate-y-1/2"
              fill="none"
            >
              <circle
                cx="320"
                cy="320"
                r="276"
                stroke="#E8DAC2"
                strokeOpacity="0.55"
                strokeWidth="0.75"
                strokeDasharray="2 16"
              />
            </motion.svg>

            {isLocked && (
              <motion.div
                initial={{ opacity: 0.5, scale: 0.62 }}
                animate={{ opacity: 0, scale: 1.85 }}
                transition={{ duration: 1.05, ease: EASE }}
                className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E8DAC2]/50"
              />
            )}
          </>
        )}
      </div>

      {/* Quiet Corner Brackets & Studio Header */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: isExiting ? 0 : 1 }}
        transition={{ duration: 0.65, ease: EASE }}
        className="pointer-events-none absolute inset-4 z-10 sm:inset-7 lg:inset-10"
      >
        <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-[#E8DAC2]/25" />
        <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-[#E8DAC2]/25" />
        <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-[#E8DAC2]/25" />
        <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[#E8DAC2]/25" />

        <div className="flex items-center justify-between px-4 pt-3 font-space-mono text-[10px] tracking-[0.2em] uppercase text-[#E8DAC2]/55 sm:px-5 sm:pt-3.5">
          <span>Tesselo Studio</span>
          <span className="hidden sm:inline">Ahmedabad · Worldwide</span>
        </div>
      </motion.div>

      {/* Live Animated Vector Lockup: Folded Ribbon "T" + Geometric "T E S S E L O" */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{
          opacity: isExiting ? 0 : 1,
          scale: isExiting ? 1.06 : 1,
          y: isExiting ? -16 : 0,
        }}
        transition={{ duration: 0.78, ease: EASE }}
        className="relative z-10 flex w-full max-w-[680px] flex-col items-center px-6 text-center"
      >
        {/* 1. Sculpted Folded-Ribbon "T" Mark */}
        <div className="relative flex items-center justify-center">
          <svg
            viewBox="0 0 180 136"
            aria-hidden="true"
            className="h-[88px] w-auto overflow-visible drop-shadow-[0_14px_34px_rgba(232,218,194,0.12)] sm:h-[112px] md:h-[126px]"
            fill="none"
          >
            <defs>
              {/* Left Ribbon Wing: Soft Brushed Pearl */}
              <linearGradient id="tesseloLeftWingGrad" x1="12%" y1="15%" x2="92%" y2="85%">
                <stop offset="0%" stopColor="#FAF7F0" />
                <stop offset="58%" stopColor="#ECE5D9" />
                <stop offset="100%" stopColor="#C8BFB1" />
              </linearGradient>

              {/* Right Continuous Folded Ribbon + Stem */}
              <linearGradient id="tesseloRightRibbonGrad" x1="92%" y1="10%" x2="22%" y2="95%">
                <stop offset="0%" stopColor="#FBF9F4" />
                <stop offset="36%" stopColor="#EFE9DE" />
                <stop offset="68%" stopColor="#DDD4C6" />
                <stop offset="100%" stopColor="#F5F0E6" />
              </linearGradient>

              {/* Crease Shadow Overlay Where the Ribbon Folds Into the Stem */}
              <linearGradient id="tesseloFoldShadow" x1="25%" y1="10%" x2="85%" y2="85%">
                <stop offset="0%" stopColor="#141210" stopOpacity="0.62" />
                <stop offset="48%" stopColor="#26221D" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#FAF7F0" stopOpacity="0" />
              </linearGradient>

              {/* Diagonal Moving Specular Gleam Clip */}
              <clipPath id="tesseloEmblemClip">
                <path d="M 16 54 L 42 20 H 92 C 80 25, 72 37, 70 54 H 16 Z" />
                <path d="M 110 20 H 162 L 136 54 H 114 C 109 54, 106 57, 106 64 V 82 C 106 102, 92 116, 74 124 V 58 C 74 36, 90 20, 110 20 Z" />
              </clipPath>
              <linearGradient id="emblemGleamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Left Ribbon Wing sliding cleanly into place */}
            <motion.path
              d="M 16 54 L 42 20 H 92 C 80 25, 72 37, 70 54 H 16 Z"
              fill="url(#tesseloLeftWingGrad)"
              initial={prefersReducedMotion ? false : { opacity: 0, x: -24, y: -6, scale: 0.92 }}
              animate={
                isAssembling
                  ? { opacity: 1, x: 0, y: 0, scale: 1 }
                  : { opacity: 0, x: -24, y: -6, scale: 0.92 }
              }
              transition={{ duration: 0.78, delay: 0.08, ease: EASE }}
            />

            {/* Right Folded Ribbon + Vertical Stem unfolding down */}
            <motion.g
              initial={prefersReducedMotion ? false : { opacity: 0, x: 22, y: -14, scale: 0.92 }}
              animate={
                isAssembling
                  ? { opacity: 1, x: 0, y: 0, scale: 1 }
                  : { opacity: 0, x: 22, y: -14, scale: 0.92 }
              }
              transition={{ duration: 0.86, delay: 0.16, ease: EASE }}
            >
              <path
                d="M 110 20 H 162 L 136 54 H 114 C 109 54, 106 57, 106 64 V 82 C 106 102, 92 116, 74 124 V 58 C 74 36, 90 20, 110 20 Z"
                fill="url(#tesseloRightRibbonGrad)"
              />
              {/* Subtle 3D ribbon fold shadow at the inner bend */}
              <path
                d="M 110 20 C 90 20, 74 36, 74 58 V 86 C 84 68, 96 58, 114 54 H 118 C 104 42, 102 28, 110 20 Z"
                fill="url(#tesseloFoldShadow)"
              />
              {/* Crisp hairline inner highlight edge */}
              <path
                d="M 110 20.5 H 161 M 74.5 58 C 74.5 36.5, 90 20.5, 110 20.5"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="0.9"
              />
            </motion.g>

            {/* Specular Light Gleam Traveling Across the Sculpted Ribbon */}
            {!prefersReducedMotion && isAssembling && (
              <g clipPath="url(#tesseloEmblemClip)">
                <motion.rect
                  x="-70"
                  y="0"
                  width="54"
                  height="150"
                  fill="url(#emblemGleamGrad)"
                  transform="skewX(-20)"
                  initial={{ x: -80, opacity: 0 }}
                  animate={{ x: 250, opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 1.05, delay: 0.95, ease: EASE }}
                />
              </g>
            )}
          </svg>
        </div>

        {/* 2. Wide-Tracked Geometric "T ☰ S S E L O" Vector Wordmark */}
        <h1 className="sr-only">Tesselo</h1>
        <div aria-hidden="true" className="relative mt-4 w-full max-w-[330px] sm:mt-5 sm:max-w-[460px] md:max-w-[540px]">
          <svg viewBox="0 0 620 46" className="w-full overflow-visible" fill="none">
            {/* 0: T */}
            <motion.g
              initial={prefersReducedMotion ? false : { opacity: 0, x: GLYPH_START_X[0], y: 10 }}
              animate={isAssembling ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: GLYPH_START_X[0], y: 10 }}
              transition={{ duration: 0.72, delay: 0.44, ease: EASE }}
              stroke="#FBF9F5"
              strokeWidth="2.75"
              strokeLinecap="square"
            >
              <motion.path
                d="M 36 10 H 68"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: isAssembling ? 1 : 0 }}
                transition={{ duration: 0.55, delay: 0.46, ease: EASE }}
              />
              <motion.path
                d="M 52 10 V 36"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: isAssembling ? 1 : 0 }}
                transition={{ duration: 0.55, delay: 0.5, ease: EASE }}
              />
            </motion.g>

            {/* 1: ☰ (Three-bar minimalist geometric E matching the brand emblem) */}
            <motion.g
              initial={prefersReducedMotion ? false : { opacity: 0, x: GLYPH_START_X[1], y: 10 }}
              animate={isAssembling ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: GLYPH_START_X[1], y: 10 }}
              transition={{ duration: 0.72, delay: 0.5, ease: EASE }}
              stroke="#FBF9F5"
              strokeWidth="2.75"
              strokeLinecap="square"
            >
              <motion.path
                d="M 124 10 H 152"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: isAssembling ? 1 : 0 }}
                transition={{ duration: 0.48, delay: 0.52, ease: EASE }}
              />
              <motion.path
                d="M 124 23 H 152"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: isAssembling ? 1 : 0 }}
                transition={{ duration: 0.48, delay: 0.57, ease: EASE }}
              />
              <motion.path
                d="M 124 36 H 152"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: isAssembling ? 1 : 0 }}
                transition={{ duration: 0.48, delay: 0.62, ease: EASE }}
              />
            </motion.g>

            {/* 2: S */}
            <motion.g
              initial={prefersReducedMotion ? false : { opacity: 0, x: GLYPH_START_X[2], y: 10 }}
              animate={isAssembling ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: GLYPH_START_X[2], y: 10 }}
              transition={{ duration: 0.72, delay: 0.56, ease: EASE }}
            >
              <motion.path
                d="M 237 14.5 C 236 10.5, 230.5 9.2, 224 9.2 C 216.5 9.2, 211.5 12, 211.5 16 C 211.5 20.5, 217 21.8, 224.5 22.8 C 232.5 23.8, 238 25.5, 238 30.2 C 238 34.4, 232 36.8, 224 36.8 C 216.5 36.8, 211 34.2, 210 30.2"
                stroke="#FBF9F5"
                strokeWidth="2.75"
                strokeLinecap="round"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: isAssembling ? 1 : 0 }}
                transition={{ duration: 0.68, delay: 0.58, ease: EASE }}
              />
            </motion.g>

            {/* 3: S */}
            <motion.g
              initial={prefersReducedMotion ? false : { opacity: 0, x: GLYPH_START_X[3], y: 10 }}
              animate={isAssembling ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: GLYPH_START_X[3], y: 10 }}
              transition={{ duration: 0.72, delay: 0.62, ease: EASE }}
            >
              <motion.path
                d="M 323 14.5 C 322 10.5, 316.5 9.2, 310 9.2 C 302.5 9.2, 297.5 12, 297.5 16 C 297.5 20.5, 303 21.8, 310.5 22.8 C 318.5 23.8, 324 25.5, 324 30.2 C 324 34.4, 318 36.8, 310 36.8 C 302.5 36.8, 297 34.2, 296 30.2"
                stroke="#FBF9F5"
                strokeWidth="2.75"
                strokeLinecap="round"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: isAssembling ? 1 : 0 }}
                transition={{ duration: 0.68, delay: 0.64, ease: EASE }}
              />
            </motion.g>

            {/* 4: E */}
            <motion.g
              initial={prefersReducedMotion ? false : { opacity: 0, x: GLYPH_START_X[4], y: 10 }}
              animate={isAssembling ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: GLYPH_START_X[4], y: 10 }}
              transition={{ duration: 0.72, delay: 0.68, ease: EASE }}
              stroke="#FBF9F5"
              strokeWidth="2.75"
              strokeLinecap="square"
            >
              <motion.path
                d="M 409 10 H 383 V 36 H 409"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: isAssembling ? 1 : 0 }}
                transition={{ duration: 0.62, delay: 0.7, ease: EASE }}
              />
              <motion.path
                d="M 383 23 H 405"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: isAssembling ? 1 : 0 }}
                transition={{ duration: 0.45, delay: 0.78, ease: EASE }}
              />
            </motion.g>

            {/* 5: L */}
            <motion.g
              initial={prefersReducedMotion ? false : { opacity: 0, x: GLYPH_START_X[5], y: 10 }}
              animate={isAssembling ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: GLYPH_START_X[5], y: 10 }}
              transition={{ duration: 0.72, delay: 0.74, ease: EASE }}
            >
              <motion.path
                d="M 470 9.5 V 36 H 495"
                stroke="#FBF9F5"
                strokeWidth="2.75"
                strokeLinecap="square"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: isAssembling ? 1 : 0 }}
                transition={{ duration: 0.58, delay: 0.76, ease: EASE }}
              />
            </motion.g>

            {/* 6: O */}
            <motion.g
              initial={prefersReducedMotion ? false : { opacity: 0, x: GLYPH_START_X[6], y: 10 }}
              animate={isAssembling ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: GLYPH_START_X[6], y: 10 }}
              transition={{ duration: 0.72, delay: 0.8, ease: EASE }}
            >
              <motion.ellipse
                cx="568"
                cy="23"
                rx="16.5"
                ry="13.8"
                stroke="#FBF9F5"
                strokeWidth="2.75"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: isAssembling ? 1 : 0 }}
                transition={{ duration: 0.68, delay: 0.82, ease: EASE }}
              />
            </motion.g>
          </svg>
        </div>

        {/* 3. Illuminated Champagne Baseline & Editorial Tagline */}
        <div
          aria-hidden="true"
          className="relative mt-7 h-px w-[min(56vw,310px)] overflow-hidden bg-white/12 sm:mt-8"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isLocked || isExiting ? 1 : isAssembling ? 0.62 : 0.08 }}
            transition={{ duration: prefersReducedMotion ? 0 : 1.05, ease: EASE }}
            className="h-full w-full origin-center bg-gradient-to-r from-transparent via-[#E8DAC2] to-transparent shadow-[0_0_14px_rgba(232,218,194,0.65)]"
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 6, letterSpacing: '0.32em' }}
          animate={{
            opacity: isAssembling && !isExiting ? 0.78 : 0,
            y: isAssembling && !isExiting ? 0 : 6,
            letterSpacing: isLocked ? '0.2em' : '0.3em',
          }}
          transition={{ duration: 0.72, delay: 0.75, ease: EASE }}
          className="mt-4 font-space-mono text-[10px] uppercase text-[#E8DAC2]/85 sm:text-[11px]"
        >
          Web Design &amp; Development
        </motion.p>
      </motion.div>

      {/* Subtle Apple Liquid Glass Skip Control */}
      <button
        type="button"
        onClick={finishEntrance}
        className="apple-liquid-pill fixed bottom-7 right-7 z-20 inline-flex min-h-[44px] items-center rounded-full px-5 font-space-mono text-[11px] tracking-[0.16em] uppercase text-[#FBF9F5]/85 transition-transform duration-150 hover:scale-[1.03] hover:text-white active:scale-[0.97] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:bottom-10 sm:right-11 lg:bottom-12 lg:right-14"
      >
        Skip
      </button>
    </motion.div>
  );
}

export default TesseloEntrance;
