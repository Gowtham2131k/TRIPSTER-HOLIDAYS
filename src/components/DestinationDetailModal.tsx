import { useState, useEffect, type FormEvent } from 'react';
import {
  X,
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  MessageCircle,
  Users,
  ArrowRight,
} from 'lucide-react';
import { getSpotDetail, type SelectedSpot } from '../data/spotDetails';
import { buildWhatsAppUrl } from '../data/destinations';

interface DestinationDetailModalProps {
  spot: SelectedSpot | null;
  onClose: () => void;
}

type TripCategory = 'College IV' | 'Family' | 'Honeymoon' | 'Corporate';

interface SpotEnquiryRecord {
  refId: string;
  destination: string;
  state: string;
  fullName: string;
  phone: string;
  travelDates: string;
  groupSize: number;
  tripCategory: TripCategory;
  createdAt: string;
}

const TRIP_CATEGORIES: TripCategory[] = [
  'College IV',
  'Family',
  'Honeymoon',
  'Corporate',
];

export default function DestinationDetailModal({
  spot,
  onClose,
}: DestinationDetailModalProps) {
  const [step, setStep] = useState<'details' | 'enquiry' | 'confirmed'>('details');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [travelDates, setTravelDates] = useState('');
  const [groupSize, setGroupSize] = useState(4);
  const [tripCategory, setTripCategory] = useState<TripCategory>('Family');
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<SpotEnquiryRecord | null>(null);

  useEffect(() => {
    if (spot) {
      setStep('details');
      setError('');
      setConfirmation(null);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [spot]);

  useEffect(() => {
    if (!spot) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [spot, onClose]);

  if (!spot) return null;

  const meta = getSpotDetail(spot);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const digits = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (digits.length < 8) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!travelDates.trim()) {
      setError('Please enter your preferred travel dates.');
      return;
    }

    setError('');
    const record: SpotEnquiryRecord = {
      refId: `TH-${Math.floor(100000 + Math.random() * 900000)}`,
      destination: spot.name,
      state: spot.state,
      fullName: cleanName,
      phone: phone.trim(),
      travelDates: travelDates.trim(),
      groupSize: Math.max(1, groupSize),
      tripCategory,
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('tripster_enquiries') || '[]');
      localStorage.setItem(
        'tripster_enquiries',
        JSON.stringify([record, ...existing].slice(0, 12)),
      );
    } catch {
      // Ignore storage errors cleanly
    }

    setConfirmation(record);
    setStep('confirmed');
  };

  const whatsappText = confirmation
    ? `Hi Tripster Holidays! Enquiry ${confirmation.refId}\n\nDestination: ${confirmation.destination} (${confirmation.state})\nName: ${confirmation.fullName}\nPhone: ${confirmation.phone}\nTravel Dates: ${confirmation.travelDates}\nGroup Size: ${confirmation.groupSize} travelers\nCategory: ${confirmation.tripCategory}`
    : `Hi Tripster Holidays! I'd like a quote for ${spot.name} (${spot.state}).`;

  return (
    <div
      className="fixed inset-0 z-[160] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spot-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-rise relative flex max-h-[92svh] w-full max-w-[620px] flex-col overflow-hidden rounded-[6px] border border-[#FACC15]/35 bg-[#1a1a19] shadow-[0_30px_80px_rgba(0,0,0,0.75)]">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close destination details"
          className="absolute right-3.5 top-3.5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-colors hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#14120d]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Scrollable Inner Content */}
        <div className="overflow-y-auto">
          {step === 'details' && (
            <>
              {/* Step 1: Banner Image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#111110]">
                {spot.image ? (
                  <img
                    src={spot.image}
                    alt={spot.name}
                    style={
                      spot.objectPosition
                        ? { objectPosition: spot.objectPosition }
                        : undefined
                    }
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#242321] text-[#FACC15]">
                    <MapPin className="h-12 w-12" />
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a1a19] via-[#1a1a19]/35 to-black/25"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-5 right-14 sm:left-7">
                  <span className="mb-2 inline-block rounded-[2px] bg-[#FACC15] px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-[#14120d] shadow-sm">
                    {spot.state} · {spot.tag}
                  </span>
                  <h2
                    id="spot-detail-title"
                    className="font-heading text-2xl font-extrabold text-white sm:text-3xl"
                  >
                    {spot.name}
                  </h2>
                </div>
              </div>

              {/* Body */}
              <div className="space-y-6 p-5 sm:p-7">
                <p className="text-sm leading-relaxed text-[#cfc8bc] sm:text-[0.95rem]">
                  {spot.description}
                </p>

                {/* Suggested Days & Best Time */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-start gap-3 rounded-[4px] border border-[#FACC15]/20 bg-[#242321] p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] bg-[#FACC15]/15 text-[#FACC15]">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#aaa398]">
                        Suggested Days
                      </span>
                      <span className="mt-0.5 block font-heading text-sm font-bold text-white sm:text-[0.95rem]">
                        {meta.suggestedDays}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-[4px] border border-[#FACC15]/20 bg-[#242321] p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] bg-[#FACC15]/15 text-[#FACC15]">
                      <Calendar className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#aaa398]">
                        Best Time to Visit
                      </span>
                      <span className="mt-0.5 block font-heading text-sm font-bold text-white sm:text-[0.95rem]">
                        {meta.bestTime}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Top Sightseeing Spots */}
                <div>
                  <h3 className="mb-3 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#FACC15]">
                    Top Sightseeing Spots
                  </h3>
                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {meta.sightseeingSpots.map((landmark) => (
                      <li
                        key={landmark}
                        className="flex items-center gap-2.5 rounded-[3px] border border-white/10 bg-[#141413] px-3.5 py-2.5 text-sm text-white/90"
                      >
                        <MapPin className="h-4 w-4 shrink-0 text-[#FACC15]" />
                        <span>{landmark}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Primary CTA */}
                <button
                  type="button"
                  onClick={() => setStep('enquiry')}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-[3px] bg-[#FACC15] px-6 py-3.5 font-heading text-xs font-extrabold uppercase tracking-[0.09em] text-[#14120d] shadow-lg shadow-[#FACC15]/20 transition-all hover:bg-[#fde047]"
                >
                  Get Quote / Enquire Now
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </>
          )}

          {step === 'enquiry' && (
            <>
              {/* Step 2 Header */}
              <div className="border-b border-[#FACC15]/20 bg-gradient-to-r from-[#2e2412] to-[#141413] px-5 py-5 pr-16 sm:px-7">
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setStep('details');
                  }}
                  className="mb-2.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#FACC15] transition-opacity hover:opacity-80"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Details
                </button>
                <h2
                  id="spot-detail-title"
                  className="font-heading text-xl font-bold text-white sm:text-2xl"
                >
                  Enquire for {spot.name}
                </h2>
                <p className="mt-1 text-xs text-[#aaa398]">
                  {spot.state} · {meta.suggestedDays}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-7" noValidate>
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
                    <label
                      htmlFor="modal-fullname"
                      className="mb-1.5 block text-xs font-medium text-white/85"
                    >
                      Full Name *
                    </label>
                    <input
                      id="modal-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Arun Kumar"
                      className="min-h-[44px] w-full rounded-[3px] border border-white/15 bg-[#242321] px-3.5 text-sm text-white placeholder-[#8e8679] outline-none transition-colors focus:border-[#FACC15]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal-phone"
                      className="mb-1.5 block text-xs font-medium text-white/85"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="modal-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="min-h-[44px] w-full rounded-[3px] border border-white/15 bg-[#242321] px-3.5 text-sm text-white placeholder-[#8e8679] outline-none transition-colors focus:border-[#FACC15]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="modal-dates"
                      className="mb-1.5 block text-xs font-medium text-white/85"
                    >
                      Travel Dates *
                    </label>
                    <input
                      id="modal-dates"
                      type="text"
                      required
                      value={travelDates}
                      onChange={(e) => setTravelDates(e.target.value)}
                      placeholder="e.g. 15 Jan – 18 Jan 2027"
                      className="min-h-[44px] w-full rounded-[3px] border border-white/15 bg-[#242321] px-3.5 text-sm text-white placeholder-[#8e8679] outline-none transition-colors focus:border-[#FACC15]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal-group"
                      className="mb-1.5 block text-xs font-medium text-white/85"
                    >
                      Group Size (Travelers)
                    </label>
                    <div className="relative">
                      <input
                        id="modal-group"
                        type="number"
                        min={1}
                        max={200}
                        value={groupSize}
                        onChange={(e) =>
                          setGroupSize(Math.max(1, Number(e.target.value) || 1))
                        }
                        className="min-h-[44px] w-full rounded-[3px] border border-white/15 bg-[#242321] px-3.5 pr-10 text-sm text-white outline-none transition-colors focus:border-[#FACC15] tabular-nums"
                      />
                      <Users className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#aaa398]" />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-category"
                    className="mb-1.5 block text-xs font-medium text-white/85"
                  >
                    Trip Category
                  </label>
                  <select
                    id="modal-category"
                    value={tripCategory}
                    onChange={(e) => setTripCategory(e.target.value as TripCategory)}
                    className="min-h-[44px] w-full rounded-[3px] border border-white/15 bg-[#242321] px-3.5 text-sm text-white outline-none transition-colors focus:border-[#FACC15]"
                  >
                    {TRIP_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex min-h-[50px] w-full items-center justify-center rounded-[3px] bg-[#FACC15] px-6 py-3.5 font-heading text-xs font-extrabold uppercase tracking-[0.09em] text-[#14120d] shadow-lg shadow-[#FACC15]/20 transition-colors hover:bg-[#fde047]"
                >
                  Submit Enquiry
                </button>
              </form>
            </>
          )}

          {step === 'confirmed' && confirmation && (
            <div className="space-y-5 p-6 text-center sm:p-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FACC15]/15 text-[#FACC15]">
                <CheckCircle2 className="h-9 w-9" />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FACC15] tabular-nums">
                  Enquiry Ref: {confirmation.refId}
                </p>
                <h2
                  id="spot-detail-title"
                  className="mt-2 font-heading text-2xl font-bold text-white"
                >
                  Quote Request Sent!
                </h2>
                <p className="mx-auto mt-2 max-w-[420px] text-sm leading-relaxed text-[#aaa398]">
                  Thank you, <strong className="text-white">{confirmation.fullName}</strong>. Our Tripster Holidays team will reach out shortly on <strong className="text-white">{confirmation.phone}</strong> with your custom {confirmation.destination} quote.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 rounded-[4px] border border-white/10 bg-[#141413] p-4 text-left text-sm sm:grid-cols-2">
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#8e8679]">
                    Destination
                  </span>
                  <span className="font-semibold text-white">
                    {confirmation.destination} ({confirmation.state})
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#8e8679]">
                    Travel Dates
                  </span>
                  <span className="font-semibold text-white">
                    {confirmation.travelDates}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#8e8679]">
                    Group Size
                  </span>
                  <span className="font-semibold text-white tabular-nums">
                    {confirmation.groupSize} Travelers
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#8e8679]">
                    Trip Category
                  </span>
                  <span className="font-semibold text-[#FACC15]">
                    {confirmation.tripCategory}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-[3px] bg-[#25D366] px-5 py-3 font-heading text-xs font-bold uppercase tracking-[0.06em] text-[#0c1a11] transition-colors hover:bg-[#32e174]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-[3px] border border-[#FACC15]/45 px-5 py-3 font-heading text-xs font-bold uppercase tracking-[0.06em] text-[#FACC15] transition-colors hover:bg-[#FACC15]/10"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
