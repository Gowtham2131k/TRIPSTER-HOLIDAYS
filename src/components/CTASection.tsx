import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/destinations';

interface CTASectionProps {
  onOpenEnquiry: () => void;
}

export default function CTASection({ onOpenEnquiry }: CTASectionProps) {
  return (
    <section className="bg-[#1a1a19] py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[3px] border border-[#FACC15]/35 bg-gradient-to-br from-[#3a2b14] via-[#201a11] to-[#141311] p-7 sm:p-12 lg:p-14">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FACC15]/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-[560px]">
              <h2 className="mb-3 font-heading text-[clamp(1.6rem,3.4vw,2.25rem)] font-bold text-white">
                Ready for Your South India Adventure?
              </h2>
              <p className="text-base leading-relaxed text-white/80">
                Let Tripster Holidays craft your perfect itinerary across Tamil Nadu, Kerala, Karnataka, Goa, Dandeli, Gokarna, and Udupi. Send an enquiry today and start packing.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-[3px] bg-[#FACC15] px-7 py-3.5 font-heading text-xs font-bold uppercase tracking-[0.08em] text-[#14120d] transition-colors hover:bg-[#fde047]"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={buildWhatsAppUrl(
                  "Hi Tripster Holidays! I'd like help planning a custom South India holiday package.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-[3px] border border-[#25D366]/60 bg-[#25D366]/10 px-6 py-3.5 font-heading text-xs font-bold uppercase tracking-[0.08em] text-[#4ade80] transition-colors hover:bg-[#25D366] hover:text-[#0c1a11]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
