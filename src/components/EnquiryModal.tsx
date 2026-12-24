import { useState, useEffect, type FormEvent } from 'react';
import { X, CheckCircle2, MessageCircle, Calendar, Users, MapPin } from 'lucide-react';
import { DESTINATIONS, buildWhatsAppUrl, type TransportMode } from '../data/destinations';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultDestination?: string;
  defaultTransport?: TransportMode['mode'];
}

interface SavedEnquiry {
  refId: string;
  fullName: string;
  phone: string;
  email: string;
  destination: string;
  travelDate: string;
  travellers: number;
  transport: TransportMode['mode'];
  notes: string;
  createdAt: string;
}

const DESTINATION_OPTIONS = [
  ...DESTINATIONS.map((d) => d.state),
  'Custom Multi-State Tour',
];

export default function EnquiryModal({
  isOpen,
  onClose,
  defaultDestination = 'Kerala',
  defaultTransport = 'Tourist Bus',
}: EnquiryModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [destination, setDestination] = useState(defaultDestination);
  const [travelDate, setTravelDate] = useState('');
  const [travellers, setTravellers] = useState(2);
  const [transport, setTransport] = useState<TransportMode['mode']>(defaultTransport);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SavedEnquiry | null>(null);

  useEffect(() => {
    if (isOpen) {
      setDestination(defaultDestination || 'Kerala');
      setTransport(defaultTransport || 'Tourist Bus');
      setError('');
      setSubmitted(null);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, defaultDestination, defaultTransport]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isCustomDestination =
    destination && !DESTINATION_OPTIONS.includes(destination);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    const enquiry: SavedEnquiry = {
      refId: `TH-${Math.floor(100000 + Math.random() * 900000)}`,
      fullName: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      destination,
      travelDate: travelDate || 'Flexible dates',
      travellers,
      transport,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('tripster_enquiries') || '[]');
      localStorage.setItem(
        'tripster_enquiries',
        JSON.stringify([enquiry, ...existing].slice(0, 10)),
      );
    } catch {
      // Ignore storage quota errors cleanly
    }

    setSubmitted(enquiry);
  };

  const whatsappSummary = submitted
    ? `Hi Tripster Holidays! I just submitted enquiry ${submitted.refId}.\n\nName: ${submitted.fullName}\nDestination: ${submitted.destination}\nDates: ${submitted.travelDate}\nTravellers: ${submitted.travellers}\nTransport: ${submitted.transport}${
        submitted.notes ? `\nNotes: ${submitted.notes}` : ''
      }`
    : `Hi Tripster Holidays! I'd like to enquire about a ${destination} package for ${travellers} travellers via ${transport}.`;

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-rise relative max-h-[92svh] w-full max-w-[560px] overflow-y-auto rounded-[4px] border border-[#FACC15]/35 bg-[#1a1a19] shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#FACC15]/20 bg-gradient-to-r from-[#2e2412] to-[#141413] px-5 py-5 sm:px-7">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#FACC15]">
              Tripster Holidays Booking Desk
            </span>
            <h2
              id="enquiry-modal-title"
              className="mt-1 font-heading text-xl font-bold text-white sm:text-2xl"
            >
              {submitted ? 'Enquiry Received' : 'Enquire Now / Book Package'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] border border-white/10 text-white/80 transition-colors hover:border-[#FACC15]/50 hover:text-[#FACC15]"
            aria-label="Close enquiry modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7">
          {submitted ? (
            <div className="space-y-5 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FACC15]/15 text-[#FACC15]">
                <CheckCircle2 className="h-8 w-8" />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FACC15] tabular-nums">
                  Ref: {submitted.refId}
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-bold text-white">
                  Thanks, {submitted.fullName}!
                </h3>
                <p className="mt-2 text-sm text-[#aaa398]">
                  Your trip request for <strong className="text-white">{submitted.destination}</strong> is saved. Our travel desk will share your custom quote shortly.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 rounded-[3px] border border-white/10 bg-[#141413] p-4 text-left text-sm sm:grid-cols-2">
                <div className="flex items-center gap-2.5 text-white/85">
                  <MapPin className="h-4 w-4 shrink-0 text-[#FACC15]" />
                  <span className="truncate">{submitted.destination}</span>
                </div>
                <div className="flex items-center gap-2.5 text-white/85">
                  <Calendar className="h-4 w-4 shrink-0 text-[#FACC15]" />
                  <span>{submitted.travelDate}</span>
                </div>
                <div className="flex items-center gap-2.5 text-white/85">
                  <Users className="h-4 w-4 shrink-0 text-[#FACC15]" />
                  <span className="tabular-nums">{submitted.travellers} Travellers</span>
                </div>
                <div className="text-white/85">
                  <span className="text-[#aaa398]">Transport: </span>
                  <span className="font-medium text-white">{submitted.transport}</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(whatsappSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-[3px] bg-[#25D366] px-5 py-3 font-heading text-xs font-bold uppercase tracking-[0.06em] text-[#0c1a11] transition-colors hover:bg-[#32e174]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-[3px] border border-[#FACC15]/45 px-5 py-3 font-heading text-xs font-bold uppercase tracking-[0.06em] text-[#FACC15] transition-colors hover:bg-[#FACC15]/10"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div
                  role="alert"
                  className="rounded-[3px] border border-red-400/40 bg-red-950/50 px-3.5 py-2.5 text-sm text-red-200"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="enq-name" className="mb-1.5 block text-xs font-medium text-white/85">
                    Full Name *
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Karthik Raja"
                    className="min-h-[44px] w-full rounded-[3px] border border-white/15 bg-[#242321] px-3.5 text-sm text-white placeholder-[#8e8679] outline-none transition-colors focus:border-[#FACC15]"
                  />
                </div>

                <div>
                  <label htmlFor="enq-phone" className="mb-1.5 block text-xs font-medium text-white/85">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="enq-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="min-h-[44px] w-full rounded-[3px] border border-white/15 bg-[#242321] px-3.5 text-sm text-white placeholder-[#8e8679] outline-none transition-colors focus:border-[#FACC15]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="enq-email" className="mb-1.5 block text-xs font-medium text-white/85">
                  Email Address *
                </label>
                <input
                  id="enq-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="min-h-[44px] w-full rounded-[3px] border border-white/15 bg-[#242321] px-3.5 text-sm text-white placeholder-[#8e8679] outline-none transition-colors focus:border-[#FACC15]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="enq-dest" className="mb-1.5 block text-xs font-medium text-white/85">
                    Destination / Package
                  </label>
                  <select
                    id="enq-dest"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="min-h-[44px] w-full rounded-[3px] border border-white/15 bg-[#242321] px-3 text-sm text-white outline-none transition-colors focus:border-[#FACC15]"
                  >
                    {isCustomDestination && (
                      <option value={destination}>{destination}</option>
                    )}
                    {DESTINATION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-transport" className="mb-1.5 block text-xs font-medium text-white/85">
                    Preferred Transport
                  </label>
                  <select
                    id="enq-transport"
                    value={transport}
                    onChange={(e) => setTransport(e.target.value as TransportMode['mode'])}
                    className="min-h-[44px] w-full rounded-[3px] border border-white/15 bg-[#242321] px-3 text-sm text-white outline-none transition-colors focus:border-[#FACC15]"
                  >
                    <option value="Tourist Bus">Luxury Volvo Tourist Bus</option>
                    <option value="Railway">Railway (AC / Sleeper)</option>
                    <option value="Air Travel">Air Travel (Flights)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="enq-date" className="mb-1.5 block text-xs font-medium text-white/85">
                    Preferred Travel Date
                  </label>
                  <input
                    id="enq-date"
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="min-h-[44px] w-full rounded-[3px] border border-white/15 bg-[#242321] px-3.5 text-sm text-white outline-none transition-colors focus:border-[#FACC15] [color-scheme:dark]"
                  />
                </div>

                <div>
                  <label htmlFor="enq-travellers" className="mb-1.5 block text-xs font-medium text-white/85">
                    Number of Travellers
                  </label>
                  <input
                    id="enq-travellers"
                    type="number"
                    min={1}
                    max={60}
                    value={travellers}
                    onChange={(e) => setTravellers(Math.max(1, Number(e.target.value) || 1))}
                    className="min-h-[44px] w-full rounded-[3px] border border-white/15 bg-[#242321] px-3.5 text-sm text-white outline-none transition-colors focus:border-[#FACC15] tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="enq-notes" className="mb-1.5 block text-xs font-medium text-white/85">
                  Special Requests (Optional)
                </label>
                <textarea
                  id="enq-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Departure city, hotel preference, college/family group size..."
                  className="w-full rounded-[3px] border border-white/15 bg-[#242321] px-3.5 py-2.5 text-sm text-white placeholder-[#8e8679] outline-none transition-colors focus:border-[#FACC15]"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-[3px] bg-[#FACC15] px-6 py-3 font-heading text-xs font-bold uppercase tracking-[0.08em] text-[#14120d] shadow-md transition-colors hover:bg-[#fde047]"
                >
                  Submit Enquiry
                </button>
                <a
                  href={buildWhatsAppUrl(whatsappSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[3px] border border-[#25D366]/60 bg-[#25D366]/10 px-5 py-3 font-heading text-xs font-bold uppercase tracking-[0.06em] text-[#4ade80] transition-colors hover:bg-[#25D366] hover:text-[#0c1a11]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
