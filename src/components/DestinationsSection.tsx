import { ArrowUpRight } from 'lucide-react';
import { DESTINATIONS, type DestinationId } from '../data/destinations';
import TiltCard from './TiltCard';
import DestinationImage from './DestinationImage';

interface DestinationsSectionProps {
  onSelectState: (state: DestinationId) => void;
}

export default function DestinationsSection({ onSelectState }: DestinationsSectionProps) {
  return (
    <section id="destinations" className="bg-[#1a1a19] py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-[650px] text-center sm:mb-14">
          <span className="mb-3 inline-block font-heading text-xs font-semibold uppercase tracking-[0.22em] text-[#FACC15]">
            Where to Go
          </span>
          <h2 className="mb-4 font-heading text-[clamp(1.9rem,4vw,2.75rem)] font-bold text-white">
            Popular Destinations
          </h2>
          <p className="text-[1.02rem] leading-relaxed text-[#aaa398]">
            Four iconic states plus hidden coastal and wilderness gems. Tap any destination card to explore curated sightseeing spots and packages.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {DESTINATIONS.map((d) => (
            <TiltCard
              key={d.state}
              onClick={() => onSelectState(d.state)}
              ariaLabel={`Explore ${d.state} sightseeing destinations`}
              className="group flex h-full flex-col overflow-hidden rounded-[3px] border border-[#FACC15]/15 bg-[#242321] shadow-[0_12px_32px_rgba(0,0,0,0.28)] hover:border-[#FACC15]/55"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141413]">
                <DestinationImage src={d.image} alt={d.state} accentTone="gold" />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#242321]/75 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute left-3.5 top-3.5 rounded-[2px] bg-[#FACC15] px-3 py-1 font-heading text-[11px] font-bold tracking-wide text-[#14120d] shadow-md">
                  {d.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="mb-2 flex items-start justify-between gap-3">
                  <h3 className="font-heading text-xl font-bold text-white sm:text-[1.35rem]">
                    {d.state}
                  </h3>
                  <span className="shrink-0 text-xs font-medium text-[#aaa398] tabular-nums">
                    {d.duration} · {d.startingPrice}
                  </span>
                </div>

                <p className="mb-5 flex-1 text-sm leading-relaxed text-[#aaa398]">
                  {d.description}
                </p>

                <div className="mb-5 flex flex-wrap gap-2">
                  {d.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-[2px] bg-[#FACC15] px-2.5 py-1 text-[11px] font-bold text-[#14120d]"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#FACC15]">
                  <span>Explore {d.innerDestinations.length} Spots</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        <p className="mt-9 text-center text-sm text-[#aaa398]">
          Tap any destination card above to view all inner sightseeing places across Tamil Nadu, Kerala, Karnataka, Goa, Dandeli, Gokarna, and Udupi.
        </p>
      </div>
    </section>
  );
}
