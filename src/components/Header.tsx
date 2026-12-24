import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import TripsterLogo from './TripsterLogo';

interface HeaderProps {
  onNavigateHome: (sectionHref?: string) => void;
  onOpenEnquiry: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Transport', href: '#transport' },
  { label: 'Contact', href: '#contact' },
];

export default function Header({ onNavigateHome, onOpenEnquiry }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    onNavigateHome(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#111110]/95 backdrop-blur-md border-b border-[#FACC15]/25 py-3 shadow-lg shadow-black/30'
          : 'bg-[#0b0b0a]/35 backdrop-blur-sm py-4'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        <button
          type="button"
          onClick={() => handleLinkClick('#home')}
          className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] rounded"
          aria-label="Tripster Holidays Home"
        >
          <TripsterLogo compact />
        </button>

        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleLinkClick(link.href)}
              className="relative whitespace-nowrap shrink-0 text-[12px] font-medium uppercase tracking-[0.1em] text-white/85 transition-colors hover:text-[#FACC15] focus-visible:outline-none focus-visible:text-[#FACC15] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#FACC15] after:transition-all after:duration-250 hover:after:w-full"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenEnquiry();
            }}
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-[3px] bg-[#FACC15] px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-[0.08em] text-[#14120d] shadow-md shadow-[#FACC15]/15 transition-all duration-200 hover:bg-[#fde047] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Enquire Now
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-[3px] border border-[#FACC15]/30 bg-[#1a1a19]/80 text-white transition-colors hover:border-[#FACC15] hover:text-[#FACC15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="md:hidden border-t border-[#FACC15]/20 bg-[#111110] px-4 pb-5 pt-2 shadow-2xl"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleLinkClick(link.href)}
                className="flex min-h-[46px] w-full items-center border-b border-white/10 text-left font-heading text-sm font-medium tracking-wide text-white/90 transition-colors hover:text-[#FACC15]"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenEnquiry();
              }}
              className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-[3px] bg-[#FACC15] font-heading text-xs font-bold uppercase tracking-[0.08em] text-[#14120d] transition-colors hover:bg-[#fde047]"
            >
              Enquire Now / Book Package
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
