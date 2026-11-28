import { ArrowUpRight } from 'lucide-react';
import type { EnquiryTopic } from './Navbar';

interface HeroSectionProps {
  onOpenEnquiry: (topic?: EnquiryTopic) => void;
  entranceDone?: boolean;
}

export function HeroSection({ onOpenEnquiry, entranceDone = true }: HeroSectionProps) {
  return (
    <section
      id="top"
      tabIndex={-1}
      aria-label="Studio Introduction"
      className="relative z-10 mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-5 pt-6 pb-8 text-center sm:px-8 sm:py-10 lg:px-14 [@media(max-height:580px)]:py-3 focus:outline-none"
    >
      {/* Subtle Architectural Registration Frame (desktop only, ultra-low contrast) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 inset-y-6 hidden lg:inset-x-14 lg:inset-y-8 md:block"
      >
        <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-white/15" />
        <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-white/15" />
        <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-white/15" />
        <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-white/15" />
      </div>

      <div
        key={entranceDone ? 'hero-ready' : 'hero-wait'}
        className={`relative z-10 flex w-full max-w-[960px] flex-col items-center transition-opacity duration-700 ${
          entranceDone ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Quiet Architectural Studio Eyebrow */}
        <p className="ll-anim-rise ll-hero-text-shadow mb-5 flex items-center justify-center gap-3.5 font-space-mono text-[10.5px] font-normal tracking-[0.2em] uppercase text-[#E8DAC2]/85 sm:mb-6 sm:text-[11px]">
          <span aria-hidden="true" className="hidden h-px w-10 bg-gradient-to-r from-transparent to-[#E8DAC2]/45 sm:inline-block" />
          <span>Ahmedabad, India · Working with clients worldwide</span>
          <span aria-hidden="true" className="hidden h-px w-10 bg-gradient-to-l from-transparent to-[#E8DAC2]/45 sm:inline-block" />
        </p>

        {/* Centered Editorial Headline with Calligraphic Script Focal Phrase */}
        <h1 className="ll-anim-rise flex flex-col items-center font-heading text-[clamp(2.45rem,min(5.2vw,7.2dvh),5rem)] font-normal leading-[0.95] tracking-[-0.022em] text-[#FBF9F5] [text-wrap:balance]">
          <span className="ll-hero-text-shadow">Websites shaped with</span>
          <span className="ll-script-shimmer -my-1 inline-block px-6 py-2 font-script text-[clamp(3.85rem,min(9vw,11.8dvh),7.8rem)] font-normal leading-[0.86] tracking-[0.01em] sm:-my-1.5 sm:px-10">
            editorial clarity
          </span>
          <span className="ll-hero-text-shadow text-[#FBF9F5]/95">and quiet precision.</span>
        </h1>

        {/* Refined Studio Descriptor */}
        <p className="ll-anim-rise ll-hero-text-shadow mt-5 max-w-[48ch] font-body text-[15px] font-normal leading-[1.68] tracking-[0.005em] text-white/85 sm:mt-6 sm:text-[16.5px] [@media(max-height:540px)]:mt-3">
          We design and build thoughtful websites, online shops, and custom web tools for small
          teams and growing brands.
        </p>

        {/* Sculpted Frosted Service Capabilities Bar */}
        <div className="ll-anim-rise mt-6 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-full border border-white/12 bg-black/35 px-5 py-2 font-space-mono text-[10.5px] tracking-[0.1em] text-white/80 tabular-nums sm:text-[11px]">
          <span>One-Page Sites</span>
          <span aria-hidden="true" className="text-[#E8DAC2]/45">
            /
          </span>
          <span>Business Websites</span>
          <span aria-hidden="true" className="text-[#E8DAC2]/45">
            /
          </span>
          <span>Online Shops</span>
          <span aria-hidden="true" className="text-[#E8DAC2]/45">
            /
          </span>
          <span className="font-medium text-[#F5EAD6]">From $249 · ₹19,999</span>
        </div>

        {/* Centered CTA Pair */}
        <div className="ll-anim-rise mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:mt-9 sm:gap-4 [@media(max-height:540px)]:mt-4">
          <button
            type="button"
            onClick={() => onOpenEnquiry('General')}
            className="apple-liquid-pill group flex min-h-[48px] items-center gap-2.5 rounded-full px-7 py-2.5 font-body text-[14px] font-medium text-white transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <span>Book a Call</span>
            <ArrowUpRight className="h-4 w-4 text-[#E8DAC2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() =>
              document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="group flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#F7F2EA] px-7 py-2.5 font-body text-[14px] font-medium text-[#11100E] shadow-[0_14px_38px_rgba(0,0,0,0.6),0_0_26px_rgba(247,242,234,0.14)] transition-all duration-200 hover:scale-[1.03] hover:bg-white active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <span>See Pricing</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </div>

        {/* Quiet Editorial Scroll Stem */}
        <button
          type="button"
          onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
          className="ll-anim-rise ll-hero-text-shadow group mt-7 inline-flex min-h-[44px] flex-col items-center gap-2 rounded-full px-4 font-space-mono text-[10px] tracking-[0.22em] uppercase text-white/60 transition-colors hover:text-white cursor-pointer sm:mt-9 [@media(max-height:660px)]:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span>See our work</span>
          <span
            aria-hidden="true"
            className="h-5 w-px bg-gradient-to-b from-[#E8DAC2]/70 to-transparent transition-all duration-300 group-hover:h-7 group-hover:from-white"
          />
        </button>
      </div>
    </section>
  );
}
