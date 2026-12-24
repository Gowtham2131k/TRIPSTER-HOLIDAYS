import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/destinations';

interface HeroProps {
  onExplore: () => void;
  onViewTransport: () => void;
  onOpenEnquiry: () => void;
}

export default function Hero({
  onExplore,
  onViewTransport,
  onOpenEnquiry,
}: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] sm:min-h-[760px] items-center overflow-hidden bg-[#111110]"
    >
      {/* Background image with grayscale moody treatment matching original theme */}
      <div
        className="hero-bg-zoom absolute inset-0 bg-cover bg-center grayscale-[72%] contrast-[1.1] brightness-[0.58]"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0a0a09]/95 via-[#0e0e0d]/78 to-[#0e0e0d]/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1a1a19] to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32">
        <span className="animate-fade-up-1 mb-5 inline-block rounded-[2px] border border-[#FACC15] bg-[#FACC15] px-4 py-1.5 font-heading text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#14120d] sm:text-xs">
          Your South India Travel Partner
        </span>

        <h1 className="animate-fade-up-2 mb-5 font-heading text-[clamp(2.75rem,8vw,6.75rem)] font-extrabold uppercase leading-[0.96] tracking-[0.04em] text-white">
          TRIPSTER
          <br />
          <span className="text-[#FACC15]">HOLIDAYS</span>
        </h1>

        <p className="animate-fade-up-3 mb-8 max-w-[590px] text-base leading-relaxed text-white/80 sm:text-[1.08rem]">
          From ancient temples in Tamil Nadu to serene backwaters in Kerala,
          misty hills in Karnataka, sun-kissed beaches in Goa, and wild Western
          Ghats escapes in Dandeli, Gokarna, and Udupi.
        </p>

        <div className="animate-fade-up-4 mb-12 flex flex-col gap-3.5 sm:mb-14 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 whitespace-nowrap rounded-[3px] bg-[#FACC15] px-7 py-3.5 font-heading text-xs font-bold uppercase tracking-[0.08em] text-[#14120d] shadow-lg shadow-[#FACC15]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fde047] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Explore Destinations
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenEnquiry}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 whitespace-nowrap rounded-[3px] border border-[#FACC15]/60 bg-white/10 px-7 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#fef08a] backdrop-blur-sm transition-all duration-200 hover:border-[#FACC15] hover:bg-[#FACC15]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
          >
            Book Package
          </button>

          <button
            type="button"
            onClick={onViewTransport}
            className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center whitespace-nowrap px-2 font-heading text-xs font-medium uppercase tracking-[0.08em] text-white/75 underline decoration-[#FACC15]/50 underline-offset-8 transition-colors hover:text-[#FACC15]"
          >
            View Transport Modes
          </button>
        </div>

        <div className="animate-fade-up-5 flex flex-wrap gap-x-10 gap-y-5 sm:gap-x-14">
          <div className="flex flex-col">
            <span className="font-heading text-3xl font-extrabold leading-none text-white tabular-nums sm:text-[2.6rem]">
              7
            </span>
            <span className="mt-1.5 text-xs tracking-wide text-white/65 sm:text-sm">
              Destinations Covered
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-3xl font-extrabold leading-none text-white tabular-nums sm:text-[2.6rem]">
              28+
            </span>
            <span className="mt-1.5 text-xs tracking-wide text-white/65 sm:text-sm">
              Sightseeing Spots
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-3xl font-extrabold leading-none text-white tabular-nums sm:text-[2.6rem]">
              10K+
            </span>
            <span className="mt-1.5 text-xs tracking-wide text-white/65 sm:text-sm">
              Happy Travellers
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
