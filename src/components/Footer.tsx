import { Instagram, Facebook, Twitter, Youtube, Mail } from 'lucide-react';
import { DESTINATIONS, CONTACT_EMAIL, type DestinationId } from '../data/destinations';
import TripsterLogo from './TripsterLogo';

interface FooterProps {
  onNavigateHome: (sectionHref?: string) => void;
  onSelectState: (state: DestinationId) => void;
  onOpenEnquiry: () => void;
}

const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { name: 'Facebook', href: 'https://facebook.com', icon: Facebook },
  { name: 'Twitter', href: 'https://twitter.com', icon: Twitter },
  { name: 'YouTube', href: 'https://youtube.com', icon: Youtube },
];

export default function Footer({
  onNavigateHome,
  onSelectState,
  onOpenEnquiry,
}: FooterProps) {
  return (
    <footer id="contact" className="border-t border-[#FACC15]/15 bg-[#0b0b0a] pt-16 text-[#a49c8f]">
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_1fr_1.1fr]">
          <div>
            <button
              type="button"
              onClick={() => onNavigateHome('#home')}
              className="group mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] rounded"
            >
              <TripsterLogo />
            </button>
            <p className="max-w-[290px] text-sm leading-relaxed text-[#a49c8f]">
              Your trusted partner for exploring the heritage, misty hills, coastal roads, and flavours of South India.
            </p>
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-[3px] border border-[#FACC15]/50 px-4 py-2 font-heading text-xs font-bold uppercase tracking-[0.07em] text-[#FACC15] transition-colors hover:bg-[#FACC15] hover:text-[#14120d]"
            >
              Plan Your Trip
            </button>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#FACC15]">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Destinations', href: '#destinations' },
                { label: 'Transport', href: '#transport' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => onNavigateHome(link.href)}
                    className="transition-colors hover:text-[#FACC15]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#FACC15]">
              Destinations
            </h4>
            <ul className="space-y-2.5 text-sm">
              {DESTINATIONS.map((d) => (
                <li key={d.state}>
                  <button
                    type="button"
                    onClick={() => onSelectState(d.state)}
                    className="transition-colors hover:text-[#FACC15]"
                  >
                    {d.state}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#FACC15]">
              Connect With Us
            </h4>
            <div className="mb-5 flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-white/10 bg-white/5 text-white/75 transition-all hover:-translate-y-0.5 hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#14120d]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 text-sm text-[#cfc6b7] transition-colors hover:text-[#FACC15] break-all"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#FACC15]" />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#FACC15]/15 px-4 py-5 text-center text-xs text-[#7e766b]">
        © 2026 Tripster Holidays. All rights reserved.
      </div>
    </footer>
  );
}
