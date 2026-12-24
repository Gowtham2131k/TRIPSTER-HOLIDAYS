import { useEffect } from 'react';
import { ArrowLeft, CalendarCheck } from 'lucide-react';
import { DESTINATIONS, type DestinationId, type DestinationState } from '../data/destinations';
import TiltCard from './TiltCard';
import DestinationImage from './DestinationImage';

interface StateDetailPageProps {
  destination: DestinationState;
  onBack: () => void;
  onSelectState: (state: DestinationId) => void;
  onEnquire: (destinationLabel: string) => void;
}

export default function StateDetailPage({
  destination,
  onBack,
  onSelectState,
  onEnquire,
}: StateDetailPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [destination.state]);

  return (
    <section className="min-h-screen bg-[#111110] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <div className="mx-auto mb-8 max-w-[680px] text-center sm:mb-10">
          <span className="mb-3 inline-block font-heading text-xs font-semibold uppercase tracking-[0.22em] text-[#FACC15]">
            {destination.eyebrow}
          </span>
          <h1 className="mb-4 font-heading text-[clamp(2rem,4.5vw,3rem)] font-bold text-white">
            {destination.pageTitle}
          </h1>
          <p className="text-base leading-relaxed text-[#aaa398]">
            {destination.pageSubtitle}
          </p>
        </div>

        {/* Back & Quick State Switcher */}
        <div className="mb-10 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-[3px] border border-[#FACC15]/55 bg-white/5 px-5 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#fef08a] transition-all hover:border-[#FACC15] hover:bg-[#FACC15]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Destinations
          </button>

          <div
            className="flex w-full max-w-full items-center gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible"
            role="tablist"
            aria-label="Switch destination"
          >
            {DESTINATIONS.map((item) => {
              const active = item.state === destination.state;
              return (
                <button
                  key={item.state}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectState(item.state)}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-[3px] px-4 py-2 font-heading text-xs font-semibold tracking-wide transition-colors ${
                    active
                      ? 'bg-[#FACC15] text-[#14120d]'
                      : 'border border-white/10 bg-[#1a1a19] text-white/80 hover:border-[#FACC15]/45 hover:text-[#FACC15]'
                  }`}
                >
                  {item.state}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inner Sightseeing Cards — matching exact design & #FACC15 yellow tags */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {destination.innerDestinations.map((place) => (
            <TiltCard
              key={place.name}
              className="group flex h-full flex-col overflow-hidden rounded-[3px] border border-[#FACC15]/15 bg-[#242321] shadow-[0_12px_32px_rgba(0,0,0,0.3)] hover:border-[#FACC15]/55"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161615]">
                <DestinationImage
                  src={place.image}
                  alt={place.name}
                  objectPosition={place.imagePosition}
                  accentTone={place.accentTone}
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#242321]/70 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute left-3.5 top-3.5 rounded-[2px] bg-[#FACC15] px-3 py-1 font-heading text-[11px] font-bold tracking-wide text-[#14120d] shadow-md">
                  {place.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h2 className="mb-2.5 font-heading text-[1.35rem] font-bold text-white">
                  {place.name}
                </h2>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-[#aaa398]">
                  {place.description}
                </p>

                <div className="mb-5 flex flex-wrap gap-2">
                  {place.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded-[2px] bg-[#FACC15] px-2.5 py-1 text-[11px] font-bold text-[#14120d]"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onEnquire(`${destination.state} — ${place.name}`)}
                  className="mt-auto inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[3px] border border-[#FACC15]/45 bg-[#FACC15]/10 px-4 py-2 font-heading text-xs font-bold uppercase tracking-[0.07em] text-[#FACC15] transition-colors hover:bg-[#FACC15] hover:text-[#14120d]"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Enquire This Spot
                </button>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Bottom package banner */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[3px] border border-[#FACC15]/35 bg-gradient-to-br from-[#332713] to-[#171614] p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#FACC15]">
              {destination.duration} · Starting at {destination.startingPrice} per person
            </p>
            <h3 className="font-heading text-2xl font-bold text-white">
              Plan a Custom {destination.state} Package
            </h3>
            <p className="mt-2 max-w-[540px] text-sm text-white/75">
              Includes Volvo coach / train / flight options, handpicked stays, and guided sightseeing across {destination.state}.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onEnquire(destination.state)}
            className="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center whitespace-nowrap rounded-[3px] bg-[#FACC15] px-7 py-3 font-heading text-xs font-bold uppercase tracking-[0.08em] text-[#14120d] transition-colors hover:bg-[#fde047] sm:w-auto"
          >
            Book {destination.state} Trip
          </button>
        </div>
      </div>
    </section>
  );
}
