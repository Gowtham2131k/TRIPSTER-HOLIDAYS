import { useState, useMemo, useRef, useEffect, type FormEvent } from 'react';
import {
  Moon,
  Sun,
  Users,
  MapPin,
  Check,
  CheckCircle2,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Bus,
  AlertTriangle,
  X,
  ArrowRight,
  Building2,
} from 'lucide-react';
import { buildWhatsAppUrl, DESTINATIONS, IMAGES } from '../data/destinations';
import {
  COLLEGE_SUGGESTIONS,
  SCHOOL_SUGGESTIONS,
  COMPANY_SUGGESTIONS,
  detectTamilNaduLocality,
  formatFullPickupLocation,
  getLocalitySuggestions,
} from '../data/tnAutocomplete';

export type CustomTripCategoryId =
  | 'college-iv'
  | 'school'
  | 'corporate'
  | 'honeymoon';

type DepartureTime = 'night' | 'morning';

type TourDurationId = '1d' | '2d1n' | '3d2n' | '4plus';

type BuilderStateName = 'Kerala' | 'Tamil Nadu' | 'Karnataka' | 'Goa';

interface TripCategoryOption {
  id: CustomTripCategoryId;
  label: string;
  subtitle: string;
  image: string;
  objectPosition?: string;
}

interface TourDurationOption {
  id: TourDurationId;
  label: string;
  shortLabel: string;
  days: number;
  nights: number;
  maxDestinations: number;
}

interface StateSpot {
  name: string;
  tag: string;
  image: string;
  objectPosition?: string;
}

interface ItineraryStep {
  badge: string;
  dateLabel: string;
  activity: string;
  isDepartureNight?: boolean;
}

interface SavedCustomTripQuote {
  refId: string;
  tripCategory: string;
  state: BuilderStateName;
  departureDate: string;
  departureTimeLabel: string;
  durationLabel: string;
  travelers: number;
  destinations: string[];
  itineraryPreview: string;
  itinerarySteps: ItineraryStep[];
  fullName: string;
  organizationLabel: string;
  organizationName: string;
  pickupLocation: string;
  phone: string;
  createdAt: string;
}

function getOrganizationMeta(categoryId: CustomTripCategoryId): {
  label: string;
  shortLabel: string;
  placeholder: string;
  required: boolean;
  suggestions: string[];
} {
  switch (categoryId) {
    case 'college-iv':
      return {
        label: 'College Name',
        shortLabel: 'College',
        placeholder: 'Type college name (e.g. SNS, PSG, KCT)',
        required: true,
        suggestions: COLLEGE_SUGGESTIONS,
      };
    case 'school':
      return {
        label: 'School Name',
        shortLabel: 'School',
        placeholder: 'Type school name (e.g. DPS, PSG Public)',
        required: true,
        suggestions: SCHOOL_SUGGESTIONS,
      };
    case 'corporate':
      return {
        label: 'Company Name',
        shortLabel: 'Company',
        placeholder: 'Type company name (e.g. Zoho, TCS, Cognizant)',
        required: true,
        suggestions: COMPANY_SUGGESTIONS,
      };
    case 'honeymoon':
      return {
        label: 'Group Name',
        shortLabel: 'Group Name',
        placeholder: 'e.g. Karthik & Priya (Optional)',
        required: false,
        suggestions: [],
      };
  }
}

const TRIP_CATEGORIES: TripCategoryOption[] = [
  {
    id: 'college-iv',
    label: 'College IV Trip',
    subtitle: 'Night bus, DJ nights & adventure combos',
    image: '/src/assets/images/trip_category_college_iv_1798051967869.jpg',
    objectPosition: 'center 35%',
  },
  {
    id: 'school',
    label: 'School Trip',
    subtitle: 'Safe guided excursions & heritage sites',
    image: '/src/assets/images/trip_category_school_excursion_1798051968957.jpg',
    objectPosition: 'center 35%',
  },
  {
    id: 'corporate',
    label: 'Corporate Trip',
    subtitle: 'Team offsites, resorts & hill retreats',
    image: '/src/assets/images/trip_category_corporate_outing_1798051969961.jpg',
    objectPosition: 'center 30%',
  },
  {
    id: 'honeymoon',
    label: 'Honeymoon',
    subtitle: 'Private houseboats & romantic sunsets',
    image: '/src/assets/images/trip_category_honeymoon_getaway_1798051968854.jpg',
    objectPosition: 'center 40%',
  },
];

const TOUR_DURATIONS: TourDurationOption[] = [
  {
    id: '1d',
    label: '1 Day',
    shortLabel: '1D',
    days: 1,
    nights: 0,
    maxDestinations: 1,
  },
  {
    id: '2d1n',
    label: '2 Days / 1 Night',
    shortLabel: '2D / 1N',
    days: 2,
    nights: 1,
    maxDestinations: 2,
  },
  {
    id: '3d2n',
    label: '3 Days / 2 Nights',
    shortLabel: '3D / 2N',
    days: 3,
    nights: 2,
    maxDestinations: 3,
  },
  {
    id: '4plus',
    label: '4+ Days',
    shortLabel: '4+ Days',
    days: 4,
    nights: 3,
    maxDestinations: Infinity,
  },
];

const BUILDER_STATES: BuilderStateName[] = [
  'Kerala',
  'Tamil Nadu',
  'Karnataka',
  'Goa',
];

const STATE_CARDS = BUILDER_STATES.map((stateName) => {
  const found = DESTINATIONS.find((d) => d.state === stateName);
  return {
    state: stateName,
    tag: found?.tag ?? 'South India',
    image: found?.image ?? IMAGES.keralaAlleppey,
    spotCount: found?.innerDestinations.length ?? 0,
  };
});

const STATE_DESTINATIONS: Record<BuilderStateName, StateSpot[]> = {
  Kerala: [
    {
      name: 'Vagamon',
      tag: 'Hill Station',
      image: '/assets/aistudio/image_copy_7_-_Copy_546595e6.png',
      objectPosition: 'center 30%',
    },
    {
      name: 'Kochi',
      tag: 'Culture & Coast',
      image: '/assets/aistudio/image_copy_9_5ed914e0.png',
      objectPosition: 'center 58%',
    },
    {
      name: 'Munnar',
      tag: 'Tea Country',
      image: '/assets/aistudio/image_copy_11_-_Copy_e6f2c57d.png',
    },
    {
      name: 'Alleppey',
      tag: 'Backwaters',
      image: '/assets/aistudio/image_copy_12_e3562128.png',
    },
    {
      name: 'Wayanad',
      tag: 'Misty Highlands',
      image: '/assets/aistudio/image_e675a499.png',
      objectPosition: 'center 68%',
    },
    {
      name: 'Kovalam',
      tag: 'Coastal Retreat',
      image: '/assets/aistudio/image_d7dc3310.png',
    },
    {
      name: 'Varkala',
      tag: 'Coastal Gem',
      image: '/assets/aistudio/image_copy_8_-_Copy_b0ab500f.png',
    },
    {
      name: 'Wonderla',
      tag: 'Theme Park',
      image: '/assets/aistudio/image_copy_10_-_Copy_3e96e856.png',
      objectPosition: 'center 42%',
    },
    {
      name: 'Kanthaloor',
      tag: 'Mountain Escape',
      image: '/assets/aistudio/image_copy_13_d4cd886b.png',
    },
  ],
  'Tamil Nadu': [
    {
      name: 'Ooty',
      tag: 'Hill Station',
      image: IMAGES.keralaMunnar,
      objectPosition: 'center 35%',
    },
    {
      name: 'Kodaikanal',
      tag: 'Hill Station',
      image: IMAGES.keralaMunnar,
      objectPosition: 'left 65%',
    },
    {
      name: 'Coimbatore',
      tag: 'City & Gateway',
      image: '/assets/aistudio/image_copy_3_-_Copy_04d75e2d.png',
    },
    {
      name: 'Madurai',
      tag: 'Temples & Heritage',
      image: '/assets/aistudio/image_copy_4_-_Copy_4ce3707d.png',
      objectPosition: 'center 62%',
    },
    {
      name: 'Rameswaram',
      tag: 'Pilgrimage & Coast',
      image: '/assets/aistudio/image_copy_5_-_Copy_030edd72.png',
    },
    {
      name: 'Kanyakumari',
      tag: 'Coastal Gem',
      image: '/assets/aistudio/image_copy_2_-_Copy_91451cd8.png',
    },
    {
      name: 'Yercaud',
      tag: 'Hill Station',
      image: '/assets/aistudio/image_copy_6_-_Copy_5d9b11af.png',
    },
  ],
  Karnataka: [
    {
      name: 'Coorg',
      tag: 'Coffee Country',
      image: '/assets/aistudio/image_copy_15_9258fbe4.png',
      objectPosition: 'center 32%',
    },
    {
      name: 'Chikmagalur',
      tag: 'Mountain Escape',
      image: '/assets/aistudio/image_copy_14_a686f8e1.png',
    },
    {
      name: 'Bellur',
      tag: 'Heritage & Adventure',
      image: '/assets/aistudio/image_copy_16_797ce3e2.png',
      objectPosition: 'center 25%',
    },
  ],
  Goa: [
    {
      name: 'North Goa',
      tag: 'Heritage & Coast',
      image: '/assets/aistudio/image_copy_17_8d7bf742.png',
    },
    {
      name: 'South Goa',
      tag: 'Peaceful Beaches',
      image: '/assets/aistudio/image_copy_18_62f7080b.png',
    },
  ],
};

function parseLocalDate(dateStr: string): Date | null {
  if (!dateStr) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

function addDays(dateStr: string, offset: number): Date | null {
  const base = parseLocalDate(dateStr);
  if (!base) return null;
  const next = new Date(base);
  next.setDate(next.getDate() + offset);
  return next;
}

function formatShortDate(dt: Date | null): string {
  if (!dt) return 'TBD';
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function formatFullDate(dateStr: string): string {
  const dt = parseLocalDate(dateStr);
  if (!dt) return 'TBD';
  return dt.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function getDefaultDepartureDate(): string {
  const dt = new Date();
  dt.setDate(dt.getDate() + 2);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function buildSmartItinerary(
  departureDate: string,
  departureTime: DepartureTime,
  duration: TourDurationOption,
  spots: string[],
  stateName: string,
): ItineraryStep[] {
  const steps: ItineraryStep[] = [];
  const startOffset = departureTime === 'night' ? 1 : 0;

  if (departureTime === 'night') {
    steps.push({
      badge: `Night of ${formatShortDate(parseLocalDate(departureDate))}`,
      dateLabel: formatShortDate(parseLocalDate(departureDate)),
      activity: 'Departure',
      isDepartureNight: true,
    });
  }

  const dayCount = duration.days;
  const buckets: string[][] = Array.from({ length: dayCount }, () => []);

  if (spots.length > 0) {
    if (spots.length <= dayCount) {
      spots.forEach((spot, idx) => {
        buckets[idx].push(spot);
      });
    } else {
      spots.forEach((spot, idx) => {
        const bucketIdx = Math.min(
          dayCount - 1,
          Math.floor((idx * dayCount) / spots.length),
        );
        buckets[bucketIdx].push(spot);
      });
    }
  }

  for (let i = 0; i < dayCount; i++) {
    const dayDate = formatShortDate(addDays(departureDate, startOffset + i));
    const isLastDay = i === dayCount - 1;
    const isFirstDay = i === 0;
    const assigned = buckets[i];

    let activity = '';
    if (assigned.length > 0) {
      activity = assigned.join(' + ');
    } else if (spots.length > 0) {
      activity = `${stateName} Sightseeing & Leisure`;
    } else {
      activity = `Select ${stateName} destination`;
    }

    if (departureTime === 'morning' && isFirstDay && dayCount > 1) {
      activity = `Morning Start · ${activity}`;
    }
    if (isLastDay) {
      activity = `${activity} & Return`;
    }

    steps.push({
      badge: `Day ${i + 1} (${dayDate})`,
      dateLabel: dayDate,
      activity,
    });
  }

  return steps;
}

export default function CustomTripBuilder() {
  const defaultDate = useMemo(() => getDefaultDepartureDate(), []);

  // Step 1
  const [selectedCategoryId, setSelectedCategoryId] =
    useState<CustomTripCategoryId>('college-iv');
  // Step 2
  const [departureDate, setDepartureDate] = useState(defaultDate);
  const [departureTime, setDepartureTime] = useState<DepartureTime>('night');
  const [durationId, setDurationId] = useState<TourDurationId>('2d1n');
  const [travelers, setTravelers] = useState(25);
  // Step 3
  const [selectedState, setSelectedState] = useState<BuilderStateName>('Kerala');
  // Step 4 (ordered multi-select)
  const [selectedSpots, setSelectedSpots] = useState<string[]>([
    'Vagamon',
    'Kochi',
  ]);
  // Step 1 inline details & autocomplete state
  const [showStep1Details, setShowStep1Details] = useState(false);
  const [showOrgDropdown, setShowOrgDropdown] = useState(false);
  const [showPickupDropdown, setShowPickupDropdown] = useState(false);

  // Quote form & validation toast
  const [fullName, setFullName] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [pickupLocation, setPickupLocation] = useState('');
  const [phone, setPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<'fullName' | 'organizationName' | 'pickupLocation' | 'phone', string>>
  >({});
  const [limitWarning, setLimitWarning] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<SavedCustomTripQuote | null>(
    null,
  );

  const step1DetailsRef = useRef<HTMLDivElement | null>(null);
  const step1OrgInputRef = useRef<HTMLInputElement | null>(null);
  const step2Ref = useRef<HTMLDivElement | null>(null);
  const step3Ref = useRef<HTMLDivElement | null>(null);
  const step4Ref = useRef<HTMLDivElement | null>(null);
  const summaryRef = useRef<HTMLElement | null>(null);
  const orgBoxRef = useRef<HTMLDivElement | null>(null);
  const pickupBoxRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const scrollToRef = (ref: { current: HTMLElement | null }) => {
    window.setTimeout(() => {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const triggerLimitWarning = (message: string) => {
    setLimitWarning(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setLimitWarning(null);
    }, 5000);
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (orgBoxRef.current && !orgBoxRef.current.contains(target)) {
        setShowOrgDropdown(false);
      }
      if (pickupBoxRef.current && !pickupBoxRef.current.contains(target)) {
        setShowPickupDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const activeCategory =
    TRIP_CATEGORIES.find((c) => c.id === selectedCategoryId) ??
    TRIP_CATEGORIES[0];

  const orgMeta = getOrganizationMeta(activeCategory.id);

  const filteredOrgSuggestions = useMemo(() => {
    if (orgMeta.suggestions.length === 0) return [];
    const q = organizationName.trim().toLowerCase();
    if (!q) return orgMeta.suggestions.slice(0, 8);
    return orgMeta.suggestions
      .filter((item) => item.toLowerCase().includes(q))
      .slice(0, 8);
  }, [orgMeta.suggestions, organizationName]);

  const detectedLocality = useMemo(
    () => detectTamilNaduLocality(pickupLocation),
    [pickupLocation],
  );

  const pickupSuggestions = useMemo(
    () => getLocalitySuggestions(pickupLocation),
    [pickupLocation],
  );

  const fullPickupDisplay = useMemo(
    () => formatFullPickupLocation(pickupLocation),
    [pickupLocation],
  );

  const activeDuration =
    TOUR_DURATIONS.find((d) => d.id === durationId) ?? TOUR_DURATIONS[1];

  const itinerarySteps = useMemo(
    () =>
      buildSmartItinerary(
        departureDate,
        departureTime,
        activeDuration,
        selectedSpots,
        selectedState,
      ),
    [departureDate, departureTime, activeDuration, selectedSpots, selectedState],
  );

  const itineraryLine = useMemo(
    () => itinerarySteps.map((s) => `${s.badge}: ${s.activity}`).join(' → '),
    [itinerarySteps],
  );

  const returnDateLabel = useMemo(() => {
    const startOffset = departureTime === 'night' ? 1 : 0;
    return formatShortDate(
      addDays(departureDate, startOffset + activeDuration.days - 1),
    );
  }, [departureDate, departureTime, activeDuration.days]);

  const handleCategorySelect = (categoryId: CustomTripCategoryId) => {
    setSelectedCategoryId(categoryId);
    setShowStep1Details(true);
    setShowOrgDropdown(false);
    setShowPickupDropdown(false);
    setFieldErrors((prev) => ({ ...prev, organizationName: undefined }));
    setFormError('');
    if (categoryId === 'college-iv') {
      setDepartureTime('night');
    }
    window.setTimeout(() => {
      step1DetailsRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      step1OrgInputRef.current?.focus({ preventScroll: true });
    }, 120);
  };

  const handleNextToDates = () => {
    setShowOrgDropdown(false);
    setShowPickupDropdown(false);
    scrollToRef(step2Ref);
  };

  const handleDurationSelect = (opt: TourDurationOption) => {
    setDurationId(opt.id);
    setLimitWarning(null);
    setSelectedSpots((prev) =>
      Number.isFinite(opt.maxDestinations) && prev.length > opt.maxDestinations
        ? prev.slice(0, opt.maxDestinations)
        : prev,
    );
    scrollToRef(step3Ref);
  };

  const handleStateChange = (state: BuilderStateName) => {
    setSelectedState(state);
    setSelectedSpots([]);
    setFormError('');
    setLimitWarning(null);
    scrollToRef(step4Ref);
  };

  const toggleSpot = (spotName: string) => {
    setFormError('');
    if (selectedSpots.includes(spotName)) {
      setSelectedSpots((prev) => prev.filter((name) => name !== spotName));
      setLimitWarning(null);
      return;
    }

    if (
      Number.isFinite(activeDuration.maxDestinations) &&
      selectedSpots.length >= activeDuration.maxDestinations
    ) {
      if (activeDuration.id === '1d') {
        triggerLimitWarning(
          'You selected a 1-Day trip! Change Tour Duration to 2 Days or more to select multiple destinations.',
        );
      } else {
        triggerLimitWarning(
          `Your ${activeDuration.label} trip allows up to ${activeDuration.maxDestinations} destinations. Choose a longer Tour Duration to add more places.`,
        );
      }
      return;
    }

    setLimitWarning(null);
    const nextSpots = [...selectedSpots, spotName];
    setSelectedSpots(nextSpots);

    // Auto-scroll to Live Trip Summary once required destination count is reached
    if (
      Number.isFinite(activeDuration.maxDestinations) &&
      nextSpots.length === activeDuration.maxDestinations
    ) {
      scrollToRef(summaryRef);
    }
  };

  const handleSubmitQuote = (e: FormEvent) => {
    e.preventDefault();
    const nextFieldErrors: Partial<
      Record<'fullName' | 'organizationName' | 'pickupLocation' | 'phone', string>
    > = {};
    const tripErrors: string[] = [];

    // Validate selected trip details
    if (!activeCategory) {
      tripErrors.push('Select a Trip Type in Step 1.');
    }
    if (!departureDate || !parseLocalDate(departureDate)) {
      tripErrors.push('Select a valid Departure Date in Step 2.');
    }
    if (departureTime !== 'night' && departureTime !== 'morning') {
      tripErrors.push('Choose a Departure Shift (Night or Morning) in Step 2.');
    }
    if (!activeDuration) {
      tripErrors.push('Select a Tour Duration in Step 2.');
    }
    if (!Number.isFinite(travelers) || travelers < 1) {
      tripErrors.push('Enter at least 1 traveler in Step 2.');
    }
    if (selectedSpots.length === 0) {
      tripErrors.push(
        `Select at least one destination in ${selectedState} (Step 4).`,
      );
    } else if (
      Number.isFinite(activeDuration.maxDestinations) &&
      selectedSpots.length > activeDuration.maxDestinations
    ) {
      tripErrors.push(
        `Your ${activeDuration.label} trip allows up to ${activeDuration.maxDestinations} destination(s). Adjust your selection in Step 4.`,
      );
    }

    // Validate enquiry form fields + Step 1 details
    const cleanName = fullName.trim();
    const cleanOrg = organizationName.trim();
    const cleanPickupRaw = pickupLocation.trim();
    const cleanPickupFormatted = formatFullPickupLocation(cleanPickupRaw);
    const digits = phone.replace(/\D/g, '');

    if (orgMeta.required && cleanOrg.length < 2) {
      nextFieldErrors.organizationName = `Please enter your ${orgMeta.label.toLowerCase()} in Step 1.`;
      tripErrors.push(`Enter your ${orgMeta.label} in Step 1.`);
    }
    if (cleanPickupRaw.length < 2) {
      nextFieldErrors.pickupLocation = 'Please enter your pickup location in Step 1.';
      tripErrors.push('Enter your Pickup Location in Step 1.');
    }
    if (cleanName.length < 2) {
      nextFieldErrors.fullName = 'Please enter your full name.';
    }
    const isValidIndianPhone =
      digits.length === 10 ||
      (digits.length === 11 && digits.startsWith('0')) ||
      (digits.length === 12 && digits.startsWith('91'));
    if (!isValidIndianPhone) {
      nextFieldErrors.phone =
        'Please enter a valid 10-digit phone or WhatsApp number.';
    }

    setFieldErrors(nextFieldErrors);

    if (tripErrors.length > 0 || Object.keys(nextFieldErrors).length > 0) {
      if (nextFieldErrors.organizationName || nextFieldErrors.pickupLocation) {
        setShowStep1Details(true);
      }
      setFormError(
        tripErrors.length > 0
          ? tripErrors[0]
          : 'Please complete the highlighted required fields below.',
      );
      return;
    }

    setFormError('');
    const record: SavedCustomTripQuote = {
      refId: `TH-${Math.floor(100000 + Math.random() * 900000)}`,
      tripCategory: activeCategory.label,
      state: selectedState,
      departureDate,
      departureTimeLabel:
        departureTime === 'night'
          ? 'Night Departure (Overnight Bus)'
          : 'Morning Departure',
      durationLabel: activeDuration.label,
      travelers: Math.max(1, Math.round(travelers)),
      destinations: selectedSpots,
      itineraryPreview: itineraryLine,
      itinerarySteps,
      fullName: cleanName,
      organizationLabel: orgMeta.label,
      organizationName: cleanOrg,
      pickupLocation: cleanPickupFormatted,
      phone: phone.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem('tripster_custom_quotes') || '[]',
      );
      localStorage.setItem(
        'tripster_custom_quotes',
        JSON.stringify([record, ...existing].slice(0, 10)),
      );
    } catch {
      // Ignore storage quota errors cleanly
    }

    const formattedMessage = formatQuoteWhatsAppMessage(record);
    const whatsappUrl = buildWhatsAppUrl(formattedMessage);

    // Open WhatsApp in a new tab directly from the submit gesture without window.open
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();

    setConfirmation(record);
    window.setTimeout(() => {
      document
        .getElementById('custom-trip')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleReset = () => {
    setConfirmation(null);
    setFullName('');
    setOrganizationName('');
    setPickupLocation('');
    setPhone('');
    setFieldErrors({});
    setFormError('');
  };

  const availableSpots = STATE_DESTINATIONS[selectedState];
  const comboLine =
    selectedSpots.length > 0 ? selectedSpots.join(' + ') : 'None selected yet';

  const formatQuoteWhatsAppMessage = (quote: SavedCustomTripQuote): string => {
    const orderedStops = quote.destinations
      .map((spot, idx) => `${idx + 1}. ${spot}`)
      .join('\n');
    const orgLine = quote.organizationName
      ? `\n*${quote.organizationLabel}:* ${quote.organizationName}`
      : '';

    return [
      `*Tripster Holidays — Custom Trip Quote* (${quote.refId})`,
      ``,
      `*Trip Type:* ${quote.tripCategory}${orgLine}`,
      `*Pickup Location:* ${quote.pickupLocation}`,
      `*Departure:* ${formatFullDate(quote.departureDate)} — ${quote.departureTimeLabel}`,
      `*Tour Duration:* ${quote.durationLabel}`,
      `*Number of Travelers:* ${quote.travelers}`,
      `*State:* ${quote.state}`,
      ``,
      `*Ordered Combo Destinations:*`,
      orderedStops,
      ``,
      `*Smart Day-by-Day Preview:*`,
      quote.itineraryPreview,
      ``,
      `*Contact Details:*`,
      `Full Name: ${quote.fullName}`,
      `Phone / WhatsApp: ${quote.phone}`,
    ].join('\n');
  };

  const whatsappMessage = confirmation
    ? formatQuoteWhatsAppMessage(confirmation)
    : '';

  return (
    <section
      id="custom-trip"
      className="relative border-y border-[#FACC15]/15 bg-[#141413] py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-[680px] text-center sm:mb-12">
          <span className="mb-2.5 inline-block font-heading text-xs font-semibold uppercase tracking-[0.22em] text-[#FACC15]">
            Plan Your Way
          </span>
          <h2 className="mb-3 font-heading text-[clamp(1.85rem,3.8vw,2.6rem)] font-bold text-white">
            Build Your Custom Trip
          </h2>
          <p className="text-sm leading-relaxed text-[#aaa398] sm:text-base">
            Built for overnight bus departures and multi-destination South India combos. Pick your trip style, departure timing, duration, and ordered stops for an instant day-by-day plan.
          </p>
        </div>

        {confirmation ? (
          /* Confirmation Screen */
          <div className="animate-modal-rise mx-auto max-w-[700px] rounded-[6px] border border-[#FACC15]/45 bg-[#1e1d1b] p-6 text-center shadow-[0_24px_64px_rgba(0,0,0,0.45)] sm:p-10">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FACC15]/15 text-[#FACC15]">
              <CheckCircle2 className="h-9 w-9" />
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FACC15] tabular-nums">
              Custom Quote Ref: {confirmation.refId}
            </p>
            <h3 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
              WhatsApp Quote Ready to Send!
            </h3>
            <p className="mx-auto mt-2.5 max-w-[520px] text-sm leading-relaxed text-[#b9b2a7]">
              Thank you, <strong className="text-white">{confirmation.fullName}</strong>. We opened WhatsApp in a new tab with your complete {confirmation.durationLabel} {confirmation.state} trip summary addressed to our desk. If it didn&apos;t open automatically, click <strong className="text-[#25D366]">Send Quote via WhatsApp</strong> below, or we&apos;ll reach you on <strong className="text-white">{confirmation.phone}</strong>.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3.5 rounded-[4px] border border-white/10 bg-[#141413] p-5 text-left text-sm sm:grid-cols-2">
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-[#8e8679]">
                  Trip Type
                </span>
                <span className="mt-0.5 block font-semibold text-[#FACC15]">
                  {confirmation.tripCategory}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-[#8e8679]">
                  Departure
                </span>
                <span className="mt-0.5 block font-semibold text-white">
                  {formatFullDate(confirmation.departureDate)} ·{' '}
                  {confirmation.departureTimeLabel}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-[#8e8679]">
                  Duration & Travelers
                </span>
                <span className="mt-0.5 block font-semibold text-white tabular-nums">
                  {confirmation.durationLabel} · {confirmation.travelers}{' '}
                  {confirmation.travelers === 1 ? 'Traveler' : 'Travelers'}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-[#8e8679]">
                  Combo Route ({confirmation.state})
                </span>
                <span className="mt-0.5 block font-semibold text-white">
                  {confirmation.destinations.join(' + ')}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-[#8e8679]">
                  Pickup Location
                </span>
                <span className="mt-0.5 block font-semibold text-white">
                  {confirmation.pickupLocation}
                </span>
              </div>
              {confirmation.organizationName && (
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#8e8679]">
                    {confirmation.organizationLabel}
                  </span>
                  <span className="mt-0.5 block font-semibold text-white">
                    {confirmation.organizationName}
                  </span>
                </div>
              )}

              <div className="border-t border-white/10 pt-3.5 sm:col-span-2">
                <span className="mb-2 block text-[11px] uppercase tracking-wider text-[#8e8679]">
                  Day-by-Day Plan
                </span>
                <p className="rounded-[3px] border border-[#FACC15]/25 bg-[#1e1d1b] px-3.5 py-2.5 text-xs leading-relaxed text-white/95">
                  {confirmation.itineraryPreview}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[3px] bg-[#25D366] px-6 py-3 font-heading text-xs font-bold uppercase tracking-[0.07em] text-[#0c1a11] transition-colors hover:bg-[#32e174]"
              >
                <MessageCircle className="h-4 w-4" />
                Send Quote via WhatsApp
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[3px] border border-[#FACC15]/45 px-6 py-3 font-heading text-xs font-bold uppercase tracking-[0.07em] text-[#FACC15] transition-colors hover:bg-[#FACC15]/10"
              >
                <RotateCcw className="h-4 w-4" />
                Build Another Trip
              </button>
            </div>
          </div>
        ) : (
          /* Single-column full-width layout: Steps 1–4 followed by Live Summary */
          <div className="mx-auto flex max-w-[980px] flex-col gap-7">
            {/* Steps 1–4 */}
            <div className="w-full min-w-0 space-y-6 rounded-[6px] border border-[#FACC15]/20 bg-[#1e1d1b] p-5 shadow-[0_18px_48px_rgba(0,0,0,0.38)] sm:p-8">
              {/* Step 1: Trip Category Visual Image Cards */}
              <div>
                <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-white">
                    <span className="mr-2 text-[#FACC15]">Step 1</span>
                    Trip Category
                  </h3>
                  <span className="text-xs text-[#aaa398]">
                    Selected:{' '}
                    <strong className="text-[#FACC15]">{activeCategory.label}</strong>
                  </span>
                </div>
                <div
                  className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                  role="radiogroup"
                  aria-label="Trip Category"
                >
                  {TRIP_CATEGORIES.map((category) => {
                    const isSelected = category.id === selectedCategoryId;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleCategorySelect(category.id)}
                        className={`group relative flex h-full flex-col overflow-hidden rounded-[5px] border text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:border-[#FACC15] hover:shadow-[0_14px_34px_rgba(0,0,0,0.48),0_0_24px_rgba(250,204,21,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                          isSelected
                            ? 'border-[#FACC15] bg-[#2a2417] ring-1 ring-[#FACC15]/70 shadow-[0_0_26px_rgba(250,204,21,0.24)]'
                            : 'border-white/15 bg-[#262522]'
                        }`}
                      >
                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#141413]">
                          <img
                            src={category.image}
                            alt={category.label}
                            loading="lazy"
                            style={
                              category.objectPosition
                                ? { objectPosition: category.objectPosition }
                                : undefined
                            }
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181612]/90 via-black/25 to-transparent"
                            aria-hidden="true"
                          />
                          {isSelected && (
                            <span
                              className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#FACC15] text-[#14120d] shadow-md"
                              aria-hidden="true"
                            >
                              <Check className="h-4 w-4 stroke-[3]" />
                            </span>
                          )}
                          <div className="absolute inset-x-3 bottom-2.5">
                            <span className="block font-heading text-sm font-extrabold text-white sm:text-[0.95rem]">
                              {category.label}
                            </span>
                            <span className="mt-0.5 block text-[11px] leading-snug text-white/80">
                              {category.subtitle}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Inline Step 1 Institution & Pickup Location Panel */}
                {showStep1Details && (
                  <div
                    ref={step1DetailsRef}
                    className="animate-modal-rise mt-4 scroll-mt-24 rounded-[5px] border border-[#FACC15]/35 bg-[#161513] p-4 shadow-[0_14px_34px_rgba(0,0,0,0.38)] sm:p-5"
                  >
                    <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-[#FACC15]" />
                        <span className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-white">
                          {activeCategory.label} Details
                        </span>
                      </div>
                      <span className="text-[11px] text-[#aaa398]">
                        Smart Tamil Nadu pickup detection
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {/* Institution / Group Autocomplete */}
                      <div ref={orgBoxRef} className="relative">
                        <label
                          htmlFor="step1-organization"
                          className="mb-1.5 block text-xs font-medium text-white/85"
                        >
                          {orgMeta.label}{' '}
                          {orgMeta.required ? (
                            <span className="text-[#FACC15]">*</span>
                          ) : (
                            <span className="text-[11px] font-normal text-[#9e9689]">
                              (Optional)
                            </span>
                          )}
                        </label>
                        <input
                          ref={step1OrgInputRef}
                          id="step1-organization"
                          type="text"
                          autoComplete="off"
                          value={organizationName}
                          onFocus={() => {
                            if (orgMeta.suggestions.length > 0) {
                              setShowOrgDropdown(true);
                            }
                          }}
                          onChange={(e) => {
                            setOrganizationName(e.target.value);
                            if (orgMeta.suggestions.length > 0) {
                              setShowOrgDropdown(true);
                            }
                            if (fieldErrors.organizationName) {
                              setFieldErrors((prev) => ({
                                ...prev,
                                organizationName: undefined,
                              }));
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Escape') setShowOrgDropdown(false);
                          }}
                          placeholder={orgMeta.placeholder}
                          aria-invalid={Boolean(fieldErrors.organizationName)}
                          aria-expanded={showOrgDropdown && filteredOrgSuggestions.length > 0}
                          className={`min-h-[44px] w-full rounded-[3px] border bg-[#262522] px-3 text-sm text-white placeholder-[#8a8376] outline-none transition-colors focus:border-[#FACC15] ${
                            fieldErrors.organizationName
                              ? 'border-red-400/80'
                              : 'border-white/15'
                          }`}
                        />
                        {fieldErrors.organizationName && (
                          <p className="mt-1 text-[11px] text-red-300">
                            {fieldErrors.organizationName}
                          </p>
                        )}

                        {showOrgDropdown && filteredOrgSuggestions.length > 0 && (
                          <ul
                            role="listbox"
                            aria-label={`${orgMeta.label} suggestions`}
                            className="absolute left-0 right-0 top-[calc(100%+4px)] z-30 max-h-56 overflow-y-auto rounded-[4px] border border-[#FACC15]/40 bg-[#1e1d1b] py-1 shadow-[0_18px_40px_rgba(0,0,0,0.65)]"
                          >
                            {filteredOrgSuggestions.map((item) => (
                              <li key={item}>
                                <button
                                  type="button"
                                  role="option"
                                  aria-selected={organizationName === item}
                                  onMouseDown={(e) => {
                                    e.preventDefault();
                                    setOrganizationName(item);
                                    setShowOrgDropdown(false);
                                    setFieldErrors((prev) => ({
                                      ...prev,
                                      organizationName: undefined,
                                    }));
                                  }}
                                  className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs text-white/90 transition-colors hover:bg-[#FACC15]/15 hover:text-[#FACC15]"
                                >
                                  <Building2 className="h-3.5 w-3.5 shrink-0 text-[#FACC15]/75" />
                                  <span className="truncate">{item}</span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      {/* Pickup Location with Smart Tamil Nadu Auto-Detection */}
                      <div ref={pickupBoxRef} className="relative">
                        <label
                          htmlFor="step1-pickup"
                          className="mb-1.5 block text-xs font-medium text-white/85"
                        >
                          Pickup Location <span className="text-[#FACC15]">*</span>
                        </label>
                        <input
                          id="step1-pickup"
                          type="text"
                          autoComplete="off"
                          value={pickupLocation}
                          onFocus={() => setShowPickupDropdown(true)}
                          onChange={(e) => {
                            setPickupLocation(e.target.value);
                            setShowPickupDropdown(true);
                            if (fieldErrors.pickupLocation) {
                              setFieldErrors((prev) => ({
                                ...prev,
                                pickupLocation: undefined,
                              }));
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Escape') setShowPickupDropdown(false);
                          }}
                          placeholder="e.g. Saravanampatti, Peelamedu, T. Nagar"
                          aria-invalid={Boolean(fieldErrors.pickupLocation)}
                          aria-expanded={showPickupDropdown && pickupSuggestions.length > 0}
                          className={`min-h-[44px] w-full rounded-[3px] border bg-[#262522] px-3 text-sm text-white placeholder-[#8a8376] outline-none transition-colors focus:border-[#FACC15] ${
                            fieldErrors.pickupLocation
                              ? 'border-red-400/80'
                              : 'border-white/15'
                          }`}
                        />

                        {detectedLocality && (
                          <div className="mt-2 inline-flex items-center gap-1.5 rounded-[3px] border border-[#FACC15]/45 bg-[#FACC15]/12 px-2.5 py-1 text-[11px] font-semibold text-[#FACC15]">
                            <span aria-hidden="true">📍</span>
                            <span>{detectedLocality.badgeText}</span>
                          </div>
                        )}

                        {fieldErrors.pickupLocation && (
                          <p className="mt-1 text-[11px] text-red-300">
                            {fieldErrors.pickupLocation}
                          </p>
                        )}

                        {showPickupDropdown && pickupSuggestions.length > 0 && (
                          <ul
                            role="listbox"
                            aria-label="Pickup location suggestions"
                            className="absolute left-0 right-0 top-[calc(100%+4px)] z-30 max-h-56 overflow-y-auto rounded-[4px] border border-[#FACC15]/40 bg-[#1e1d1b] py-1 shadow-[0_18px_40px_rgba(0,0,0,0.65)]"
                          >
                            {pickupSuggestions.map((loc) => (
                              <li key={`${loc.area}-${loc.district}`}>
                                <button
                                  type="button"
                                  role="option"
                                  aria-selected={
                                    pickupLocation.trim().toLowerCase() ===
                                    loc.area.toLowerCase()
                                  }
                                  onMouseDown={(e) => {
                                    e.preventDefault();
                                    setPickupLocation(loc.area);
                                    setShowPickupDropdown(false);
                                    setFieldErrors((prev) => ({
                                      ...prev,
                                      pickupLocation: undefined,
                                    }));
                                  }}
                                  className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs text-white/90 transition-colors hover:bg-[#FACC15]/15 hover:text-[#FACC15]"
                                >
                                  <span className="flex items-center gap-1.5 truncate font-medium">
                                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FACC15]/75" />
                                    {loc.area}
                                  </span>
                                  <span className="shrink-0 text-[10px] text-[#aaa398]">
                                    {loc.district}, {loc.state}
                                  </span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextToDates}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[3px] bg-[#FACC15] px-5 py-2.5 font-heading text-xs font-extrabold uppercase tracking-[0.06em] text-[#14120d] shadow-md shadow-[#FACC15]/20 transition-all hover:bg-[#fde047]"
                      >
                        Next: Choose Dates
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-white/10" />

              {/* Step 2: Departure Date, Departure Time Toggle, Duration & Travelers */}
              <div ref={step2Ref} className="scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-white">
                    <span className="mr-2 text-[#FACC15]">Step 2</span>
                    Departure & Duration
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#FACC15]/15 px-2.5 py-1 text-xs font-bold text-[#FACC15]">
                    <Bus className="h-3.5 w-3.5" />
                    {departureTime === 'night'
                      ? `Overnight · Returns ${returnDateLabel}`
                      : `Day Start · Returns ${returnDateLabel}`}
                  </span>
                </div>

                {/* Departure Time Toggle */}
                <div
                  className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                  role="radiogroup"
                  aria-label="Departure Time"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={departureTime === 'night'}
                    onClick={() => setDepartureTime('night')}
                    className={`flex min-h-[52px] items-center gap-3 rounded-[4px] border px-4 py-2.5 text-left transition-all ${
                      departureTime === 'night'
                        ? 'border-[#FACC15] bg-[#FACC15] text-[#14120d] shadow-md shadow-[#FACC15]/20'
                        : 'border-white/15 bg-[#262522] text-white/90 hover:border-[#FACC15]/55'
                    }`}
                  >
                    <Moon className="h-4 w-4 shrink-0" />
                    <span className="flex flex-col leading-tight">
                      <span className="font-heading text-xs font-extrabold tracking-wide">
                        Night Departure
                      </span>
                      <span
                        className={`mt-0.5 text-[11px] font-medium ${
                          departureTime === 'night'
                            ? 'text-[#14120d]/80'
                            : 'text-[#FACC15]'
                        }`}
                      >
                        Recommended for IVs
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    role="radio"
                    aria-checked={departureTime === 'morning'}
                    onClick={() => setDepartureTime('morning')}
                    className={`flex min-h-[52px] items-center gap-3 rounded-[4px] border px-4 py-2.5 text-left transition-all ${
                      departureTime === 'morning'
                        ? 'border-[#FACC15] bg-[#FACC15] text-[#14120d] shadow-md shadow-[#FACC15]/20'
                        : 'border-white/15 bg-[#262522] text-white/90 hover:border-[#FACC15]/55'
                    }`}
                  >
                    <Sun className="h-4 w-4 shrink-0" />
                    <span className="flex flex-col leading-tight">
                      <span className="font-heading text-xs font-extrabold tracking-wide">
                        Morning Departure
                      </span>
                      <span
                        className={`mt-0.5 text-[11px] font-medium ${
                          departureTime === 'morning'
                            ? 'text-[#14120d]/80'
                            : 'text-[#aaa398]'
                        }`}
                      >
                        Day 1 starts same morning
                      </span>
                    </span>
                  </button>
                </div>

                {/* Departure Date & Travelers */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="builder-departure-date"
                      className="mb-1.5 block text-xs font-medium text-white/80"
                    >
                      Departure Date
                    </label>
                    <input
                      id="builder-departure-date"
                      type="date"
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                      className="min-h-[44px] w-full rounded-[3px] border border-white/15 bg-[#262522] px-3 text-sm text-white outline-none transition-colors focus:border-[#FACC15] [color-scheme:dark]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="builder-travelers"
                      className="mb-1.5 block text-xs font-medium text-white/80"
                    >
                      Number of Travelers
                    </label>
                    <div className="relative">
                      <input
                        id="builder-travelers"
                        type="number"
                        min={1}
                        max={250}
                        value={travelers}
                        onChange={(e) =>
                          setTravelers(Math.max(1, Number(e.target.value) || 1))
                        }
                        className="min-h-[44px] w-full rounded-[3px] border border-white/15 bg-[#262522] px-3 pr-9 text-sm text-white outline-none transition-colors focus:border-[#FACC15] tabular-nums"
                      />
                      <Users className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#aaa398]" />
                    </div>
                  </div>
                </div>

                {/* Tour Duration Selector */}
                <div>
                  <span className="mb-2 block text-xs font-medium text-white/80">
                    Tour Duration
                  </span>
                  <div
                    className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                    role="radiogroup"
                    aria-label="Tour Duration"
                  >
                    {TOUR_DURATIONS.map((opt) => {
                      const active = opt.id === durationId;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => handleDurationSelect(opt)}
                          className={`min-h-[44px] rounded-[3px] border px-2.5 py-2 font-heading text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 ${
                            active
                              ? 'border-[#FACC15] bg-[#FACC15] text-[#14120d] shadow-sm shadow-[#FACC15]/25'
                              : 'border-white/15 bg-[#262522] text-white/85 hover:border-[#FACC15]/70 hover:text-[#FACC15]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10" />

              {/* Step 3: Choose State Visual Image Cards */}
              <div ref={step3Ref} className="scroll-mt-24">
                <h3 className="mb-3.5 font-heading text-sm font-bold uppercase tracking-[0.14em] text-white">
                  <span className="mr-2 text-[#FACC15]">Step 3</span>
                  Choose State
                </h3>
                <div
                  className="grid grid-cols-2 gap-3 sm:grid-cols-4"
                  role="radiogroup"
                  aria-label="Choose State"
                >
                  {STATE_CARDS.map((card) => {
                    const active = card.state === selectedState;
                    return (
                      <button
                        key={card.state}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => handleStateChange(card.state)}
                        className={`group relative overflow-hidden rounded-[5px] border text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.03] hover:border-[#FACC15] hover:shadow-[0_14px_30px_rgba(0,0,0,0.48),0_0_22px_rgba(250,204,21,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                          active
                            ? 'border-[#FACC15] bg-[#2a2417] ring-1 ring-[#FACC15]/70 shadow-[0_0_24px_rgba(250,204,21,0.24)]'
                            : 'border-white/15 bg-[#262522]'
                        }`}
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141413]">
                          <img
                            src={card.image}
                            alt={card.state}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                            aria-hidden="true"
                          />
                          {active && (
                            <span
                              className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#FACC15] text-[#14120d] shadow-md"
                              aria-hidden="true"
                            >
                              <Check className="h-3.5 w-3.5 stroke-[3]" />
                            </span>
                          )}
                          <div className="absolute inset-x-2.5 bottom-2">
                            <span className="block font-heading text-xs font-extrabold uppercase tracking-wide text-white sm:text-[0.82rem]">
                              {card.state}
                            </span>
                            <span className="block truncate text-[10px] text-[#FACC15]">
                              {card.spotCount} spots
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-white/10" />

              {/* Step 4: Multi-Destination Combo Picker */}
              <div ref={step4Ref} className="scroll-mt-24">
                <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-white">
                      <span className="mr-2 text-[#FACC15]">Step 4</span>
                      Pick {selectedState} Combo Destinations
                    </h3>
                    <p className="mt-1 text-xs text-[#aaa398]">
                      {Number.isFinite(activeDuration.maxDestinations)
                        ? `Select up to ${activeDuration.maxDestinations} ${
                            activeDuration.maxDestinations === 1
                              ? 'destination'
                              : 'destinations'
                          } for your ${activeDuration.label} trip.`
                        : 'Select as many places as you like in order for your 4+ Days trip.'}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="rounded-[2px] border border-[#FACC15]/30 bg-[#FACC15]/10 px-2.5 py-1 text-[11px] font-bold text-[#FACC15] tabular-nums">
                      {Number.isFinite(activeDuration.maxDestinations)
                        ? `${selectedSpots.length} / ${activeDuration.maxDestinations} Selected`
                        : `${selectedSpots.length} Selected`}
                    </span>
                    {selectedSpots.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSpots([]);
                          setLimitWarning(null);
                        }}
                        className="whitespace-nowrap text-xs font-semibold text-[#FACC15] underline underline-offset-4 transition-opacity hover:opacity-80"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                {limitWarning && (
                  <div
                    role="alert"
                    className="animate-modal-rise mb-4 flex flex-col items-start justify-between gap-3 rounded-[4px] border border-amber-400/60 bg-amber-950/50 px-4 py-3 text-xs text-amber-100 sm:flex-row sm:items-center sm:text-sm"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" />
                      <span className="leading-snug font-medium">
                        {limitWarning}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => scrollToRef(step2Ref)}
                      className="shrink-0 whitespace-nowrap rounded-[3px] bg-[#FACC15] px-3 py-1.5 font-heading text-[11px] font-extrabold uppercase tracking-wide text-[#14120d] transition-colors hover:bg-[#fde047]"
                    >
                      Change Duration
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {availableSpots.map((spot) => {
                    const orderIndex = selectedSpots.indexOf(spot.name);
                    const isSelected = orderIndex !== -1;
                    return (
                      <button
                        key={spot.name}
                        type="button"
                        onClick={() => toggleSpot(spot.name)}
                        aria-pressed={isSelected}
                        className={`group relative overflow-hidden rounded-[4px] border text-left transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.02] hover:border-[#FACC15] hover:shadow-[0_12px_26px_rgba(0,0,0,0.45),0_0_18px_rgba(250,204,21,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                          isSelected
                            ? 'border-[#FACC15] bg-[#2a2417] ring-1 ring-[#FACC15]/65 shadow-[0_0_20px_rgba(250,204,21,0.2)]'
                            : 'border-white/10 bg-[#262522]'
                        }`}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141413]">
                          <img
                            src={spot.image}
                            alt={spot.name}
                            loading="lazy"
                            style={
                              spot.objectPosition
                                ? { objectPosition: spot.objectPosition }
                                : undefined
                            }
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <div
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                            aria-hidden="true"
                          />
                          {isSelected ? (
                            <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-[2px] bg-[#FACC15] px-2 py-0.5 font-heading text-[10px] font-extrabold uppercase tracking-wide text-[#14120d] shadow-md">
                              <Check className="h-3 w-3" />
                              Stop {orderIndex + 1}
                            </span>
                          ) : (
                            <span className="absolute left-2 top-2 rounded-[2px] bg-black/65 px-2 py-0.5 text-[10px] font-medium text-white/85 backdrop-blur-sm">
                              {spot.tag}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                          <span className="truncate font-heading text-xs font-bold text-white sm:text-sm">
                            {spot.name}
                          </span>
                          <MapPin
                            className={`h-3.5 w-3.5 shrink-0 ${
                              isSelected ? 'text-[#FACC15]' : 'text-[#8e8679]'
                            }`}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Trip Summary & Smart Day-by-Day Preview (below Step 4) */}
            <aside
              ref={summaryRef}
              className="scroll-mt-24 w-full min-w-0 rounded-[6px] border border-[#FACC15]/35 bg-gradient-to-b from-[#252119] to-[#1a1a19] p-5 shadow-[0_20px_54px_rgba(0,0,0,0.45)] sm:p-8"
            >
              <div className="mb-5 flex items-center gap-2 border-b border-[#FACC15]/20 pb-4">
                <Sparkles className="h-5 w-5 shrink-0 text-[#FACC15]" />
                <div>
                  <h3 className="font-heading text-base font-bold text-white">
                    Live Trip Summary
                  </h3>
                  <p className="text-xs text-[#aaa398]">
                    Auto-scheduled {selectedState} combo plan
                  </p>
                </div>
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#aaa398]">Trip Type</dt>
                  <dd className="rounded-[2px] bg-[#FACC15] px-2.5 py-0.5 text-xs font-bold text-[#14120d]">
                    {activeCategory.label}
                  </dd>
                </div>

                {organizationName.trim() && (
                  <div className="flex items-start justify-between gap-3">
                    <dt className="shrink-0 text-[#aaa398]">{orgMeta.label}</dt>
                    <dd className="max-w-[65%] text-right text-xs font-semibold text-white">
                      {organizationName.trim()}
                    </dd>
                  </div>
                )}

                {fullPickupDisplay && (
                  <div className="flex items-start justify-between gap-3">
                    <dt className="shrink-0 text-[#aaa398]">Pickup Location</dt>
                    <dd className="max-w-[65%] text-right text-xs font-semibold text-[#FACC15]">
                      {fullPickupDisplay}
                    </dd>
                  </div>
                )}

                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#aaa398]">Departure</dt>
                  <dd className="text-right text-xs font-semibold text-white">
                    {formatShortDate(parseLocalDate(departureDate))} ·{' '}
                    {departureTime === 'night' ? 'Night Bus' : 'Morning'}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#aaa398]">Duration</dt>
                  <dd className="font-semibold text-white">
                    {activeDuration.label}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#aaa398]">Travelers</dt>
                  <dd className="font-semibold text-white tabular-nums">
                    {travelers} {travelers === 1 ? 'Person' : 'People'}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#aaa398]">Combo Route</dt>
                  <dd className="max-w-[62%] truncate text-right text-xs font-semibold text-[#FACC15]">
                    {comboLine}
                  </dd>
                </div>
              </dl>

              {/* Smart Day-by-Day Preview */}
              <div className="mt-5 rounded-[4px] border border-[#FACC15]/30 bg-[#141413] p-4">
                <span className="mb-2.5 block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#FACC15]">
                  Smart Day-by-Day Preview
                </span>

                <p className="mb-3 border-b border-white/10 pb-2.5 text-xs leading-relaxed text-white/90">
                  {itineraryLine}
                </p>

                <ol className="space-y-2">
                  {itinerarySteps.map((step) => (
                    <li
                      key={step.badge}
                      className="flex items-start gap-2.5 text-xs"
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          step.isDepartureNight
                            ? 'bg-[#FACC15]/20 text-[#FACC15]'
                            : 'bg-white/10 text-white/85'
                        }`}
                      >
                        {step.isDepartureNight ? (
                          <Moon className="h-3 w-3" />
                        ) : (
                          <MapPin className="h-3 w-3" />
                        )}
                      </span>
                      <span className="leading-snug text-white/90">
                        <strong className="text-[#FACC15]">{step.badge}:</strong>{' '}
                        {step.activity}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Clean Final Quote Request Form */}
              <form
                onSubmit={handleSubmitQuote}
                className="mt-5 space-y-4 border-t border-white/10 pt-5"
                noValidate
              >
                {formError && (
                  <div
                    role="alert"
                    className="flex flex-col items-start justify-between gap-2 rounded-[3px] border border-red-400/50 bg-red-950/55 px-3.5 py-2.5 text-xs text-red-100 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-300" />
                      <span>{formError}</span>
                    </div>
                    {(fieldErrors.organizationName || fieldErrors.pickupLocation) && (
                      <button
                        type="button"
                        onClick={() => scrollToRef(step1DetailsRef)}
                        className="shrink-0 rounded-[2px] bg-[#FACC15] px-2.5 py-1 font-heading text-[10px] font-extrabold uppercase tracking-wide text-[#14120d] hover:bg-[#fde047]"
                      >
                        Go to Step 1
                      </button>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="summary-name"
                      className="mb-1 block text-xs font-medium text-white/85"
                    >
                      Full Name <span className="text-[#FACC15]">*</span>
                    </label>
                    <input
                      id="summary-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (fieldErrors.fullName) {
                          setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                        }
                      }}
                      placeholder="e.g. Karthik Raja"
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      className={`min-h-[44px] w-full rounded-[3px] border bg-[#141413] px-3 text-sm text-white placeholder-[#7f786c] outline-none transition-colors focus:border-[#FACC15] ${
                        fieldErrors.fullName
                          ? 'border-red-400/80'
                          : 'border-white/15'
                      }`}
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1 text-[11px] text-red-300">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="summary-phone"
                      className="mb-1 block text-xs font-medium text-white/85"
                    >
                      Phone / WhatsApp Number{' '}
                      <span className="text-[#FACC15]">*</span>
                    </label>
                    <input
                      id="summary-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (fieldErrors.phone) {
                          setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(fieldErrors.phone)}
                      className={`min-h-[44px] w-full rounded-[3px] border bg-[#141413] px-3 text-sm text-white placeholder-[#7f786c] outline-none transition-colors focus:border-[#FACC15] ${
                        fieldErrors.phone
                          ? 'border-red-400/80'
                          : 'border-white/15'
                      }`}
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1 text-[11px] text-red-300">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-1 inline-flex min-h-[48px] w-full items-center justify-center rounded-[3px] bg-[#FACC15] px-5 py-3 font-heading text-xs font-extrabold uppercase tracking-[0.08em] text-[#14120d] shadow-lg shadow-[#FACC15]/20 transition-colors hover:bg-[#fde047]"
                >
                  Get Custom Quote
                </button>
              </form>
            </aside>
          </div>
        )}
      </div>

      {limitWarning && (
        <div
          role="alert"
          aria-live="assertive"
          className="animate-modal-rise fixed bottom-20 left-4 right-4 z-[140] flex items-start gap-3 rounded-[5px] border border-[#FACC15]/70 bg-[#1c1810]/95 p-4 text-amber-100 shadow-[0_18px_48px_rgba(0,0,0,0.65),0_0_24px_rgba(250,204,21,0.22)] backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-[440px]"
        >
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FACC15]/15 text-[#FACC15]">
            <AlertTriangle className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#FACC15]">
              Destination Limit Reached
            </p>
            <p className="mt-1 text-xs leading-relaxed text-amber-50/95 sm:text-[13px]">
              {limitWarning}
            </p>
            <button
              type="button"
              onClick={() => {
                setLimitWarning(null);
                scrollToRef(step2Ref);
              }}
              className="mt-2.5 inline-flex items-center rounded-[3px] bg-[#FACC15] px-3 py-1.5 font-heading text-[11px] font-extrabold uppercase tracking-wide text-[#14120d] transition-colors hover:bg-[#fde047]"
            >
              Change Duration
            </button>
          </div>
          <button
            type="button"
            onClick={() => setLimitWarning(null)}
            aria-label="Dismiss warning"
            className="shrink-0 rounded-[3px] p-1 text-[#b9b2a7] transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}
