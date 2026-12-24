import { useState } from 'react';
import { Mountain, Waves, Compass, Trees, Landmark } from 'lucide-react';

interface DestinationImageProps {
  src?: string;
  alt: string;
  objectPosition?: string;
  className?: string;
  accentTone?: 'gold' | 'emerald' | 'ocean' | 'amber' | 'terracotta';
}

const TONE_STYLES: Record<string, string> = {
  gold: 'from-[#2e2410] via-[#1c1a16] to-[#111110]',
  emerald: 'from-[#11261e] via-[#191d1a] to-[#111110]',
  ocean: 'from-[#102430] via-[#161b1e] to-[#111110]',
  amber: 'from-[#2d1f12] via-[#1b1815] to-[#111110]',
  terracotta: 'from-[#2c1914] via-[#1c1715] to-[#111110]',
};

function FallbackIcon({ tone }: { tone: string }) {
  const cls = 'h-10 w-10 text-[#FACC15]/80';
  if (tone === 'ocean') return <Waves className={cls} />;
  if (tone === 'emerald') return <Mountain className={cls} />;
  if (tone === 'amber') return <Landmark className={cls} />;
  if (tone === 'terracotta') return <Trees className={cls} />;
  return <Compass className={cls} />;
}

export default function DestinationImage({
  src,
  alt,
  objectPosition = 'center center',
  className = '',
  accentTone = 'gold',
}: DestinationImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br ${
          TONE_STYLES[accentTone] || TONE_STYLES.gold
        } px-4 text-center`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#FACC15]/35 bg-[#FACC15]/10">
          <FallbackIcon tone={accentTone} />
        </div>
        <span className="font-heading text-sm font-semibold tracking-wide text-white/90">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${className}`}
    />
  );
}
