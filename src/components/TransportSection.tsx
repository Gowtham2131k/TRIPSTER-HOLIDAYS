import { Bus, TrainFront, Plane, Check } from 'lucide-react';
import { TRANSPORT_MODES, type TransportMode } from '../data/destinations';
import DestinationImage from './DestinationImage';

interface TransportSectionProps {
  onSelectTransport: (mode: TransportMode['mode']) => void;
}

function ModeIcon({ name }: { name: TransportMode['icon'] }) {
  const cls = 'h-6 w-6';
  if (name === 'bus') return <Bus className={cls} />;
  if (name === 'train') return <TrainFront className={cls} />;
  return <Plane className={cls} />;
}

export default function TransportSection({ onSelectTransport }: TransportSectionProps) {
  return (
    <section id="transport" className="bg-[#111110] py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-[640px] text-center sm:mb-14">
          <span className="mb-3 inline-block font-heading text-xs font-semibold uppercase tracking-[0.22em] text-[#FACC15]">
            How You Travel
          </span>
          <h2 className="mb-4 font-heading text-[clamp(1.9rem,4vw,2.75rem)] font-bold text-white">
            Transport Modes
          </h2>
          <p className="text-[1.02rem] leading-relaxed text-[#aaa398]">
            Comfortable, reliable journeys across South India. Pick the mode that suits your pace, route, and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {TRANSPORT_MODES.map((t) => (
            <article
              key={t.mode}
              className="group flex h-full flex-col overflow-hidden rounded-[3px] border border-[#FACC15]/15 bg-[#242321] shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FACC15]/55 hover:shadow-[0_20px_42px_rgba(0,0,0,0.45)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141413]">
                <DestinationImage
                  src={t.image}
                  alt={t.mode === 'Tourist Bus' ? 'Luxury Volvo multi-axle tourist coach' : t.mode}
                  accentTone="gold"
                />
                <span className="absolute left-3.5 top-3.5 rounded-[2px] bg-[#FACC15] px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-wider text-[#14120d]">
                  {t.mode === 'Tourist Bus' ? 'Multi-Axle Volvo' : t.mode === 'Railway' ? 'Scenic Rail' : 'Express Air'}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="mb-3.5 flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] bg-[#FACC15]/15 text-[#FACC15]">
                    <ModeIcon name={t.icon} />
                  </span>
                  <h3 className="font-heading text-xl font-bold text-white">{t.mode}</h3>
                </div>

                <p className="mb-5 flex-1 text-sm leading-relaxed text-[#aaa398]">
                  {t.desc}
                </p>

                <ul className="mb-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                  {t.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-xs font-medium text-[#e6dfd5]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#FACC15]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectTransport(t.mode)}
                  className="mt-auto inline-flex min-h-[42px] w-full items-center justify-center rounded-[3px] border border-[#FACC15]/45 px-4 py-2 font-heading text-xs font-bold uppercase tracking-[0.07em] text-[#FACC15] transition-colors hover:bg-[#FACC15] hover:text-[#14120d]"
                >
                  Book via {t.mode}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
