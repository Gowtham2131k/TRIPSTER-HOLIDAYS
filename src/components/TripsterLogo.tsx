const TRIPSTER_LOGO_URL =
  '/assets/aistudio/WhatsApp_Image_2026-12-23_at_11.46.26_AM_7cacfb85.jpeg';

interface TripsterLogoProps {
  compact?: boolean;
}

export default function TripsterLogo({ compact = false }: TripsterLogoProps) {
  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`relative shrink-0 overflow-hidden mix-blend-lighten transition-transform duration-200 group-hover:scale-105 ${
          compact
            ? 'h-9 w-[44px] sm:h-10 sm:w-[48px]'
            : 'h-11 w-[54px] sm:h-12 sm:w-[58px]'
        }`}
      >
        <img
          src={TRIPSTER_LOGO_URL}
          alt="Tripster Holidays logo"
          className="pointer-events-none absolute left-1/2 -top-[27%] w-[160%] max-w-none -translate-x-1/2 select-none"
        />
      </span>
      <span className="flex flex-col leading-none text-left">
        <span
          className={`font-heading font-extrabold tracking-[0.14em] text-white ${
            compact ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
          }`}
        >
          TRIPSTER
        </span>
        <span className="mt-0.5 text-[9px] font-semibold tracking-[0.42em] text-[#FACC15]">
          HOLIDAYS
        </span>
      </span>
    </span>
  );
}
