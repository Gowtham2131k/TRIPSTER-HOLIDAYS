import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/destinations';

interface FloatingActionsProps {
  currentDestination?: string;
}

export default function FloatingActions({ currentDestination }: FloatingActionsProps) {
  const message = currentDestination
    ? `Hi Tripster Holidays! I'm interested in your ${currentDestination} tour package. Please share itinerary and pricing details.`
    : "Hi Tripster Holidays! I'd like to plan a South India trip. Could you share your latest packages?";

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Quick chat on WhatsApp with Tripster Holidays"
      className="group fixed bottom-5 right-4 z-[120] inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-[#25D366]/60 bg-[#25D366] px-4 py-2.5 text-[#0c1a11] shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-1 hover:bg-[#32e174] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:bottom-6 sm:right-6 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0 fill-current" />
      <span className="font-heading text-xs font-extrabold uppercase tracking-[0.06em] whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
}
