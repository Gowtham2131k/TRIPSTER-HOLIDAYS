export interface SelectedSpot {
  name: string;
  state: string;
  tag: string;
  image?: string;
  objectPosition?: string;
  description: string;
  highlights: string[];
}

export interface SpotDetailMeta {
  suggestedDays: string;
  bestTime: string;
  sightseeingSpots: string[];
}

export const SPOT_DETAILS: Record<string, SpotDetailMeta> = {
  // ===== Tamil Nadu =====
  Ooty: {
    suggestedDays: '2 Nights / 3 Days',
    bestTime: 'October – June',
    sightseeingSpots: [
      'Government Botanical Garden',
      'Doddabetta Peak Viewpoint',
      'Ooty Lake & Boating',
      'Nilgiri Mountain Toy Train',
      'Pykara Waterfalls & Pine Forest',
    ],
  },
  Kanyakumari: {
    suggestedDays: '1 Night / 2 Days',
    bestTime: 'October – March',
    sightseeingSpots: [
      'Vivekananda Rock Memorial',
      'Thiruvalluvar Statue',
      'Triveni Sangam Sunrise Point',
      'Bhagavathy Amman Temple',
      'Padmanabhapuram Palace',
    ],
  },
  Coimbatore: {
    suggestedDays: '1 Night / 2 Days',
    bestTime: 'September – March',
    sightseeingSpots: [
      'Adiyogi Shiva Statue (Isha)',
      'Marudamalai Murugan Temple',
      'Siruvani Waterfalls & Dam',
      'Kovai Kutralam Falls',
      'Gedee Car Museum',
    ],
  },
  Kodaikanal: {
    suggestedDays: '2 Nights / 3 Days',
    bestTime: 'September – May',
    sightseeingSpots: [
      'Kodaikanal Star Lake',
      "Coaker's Walk Cliff Trail",
      'Pillar Rocks Viewpoint',
      'Pine Forest & Guna Caves',
      'Silver Cascade Waterfalls',
    ],
  },
  Rameswaram: {
    suggestedDays: '1 Night / 2 Days',
    bestTime: 'October – April',
    sightseeingSpots: [
      'Ramanathaswamy Temple',
      'Pamban Sea Bridge',
      'Dhanushkodi Beach & Ruins',
      'APJ Abdul Kalam Memorial',
      'Agni Theertham Shore',
    ],
  },
  Madurai: {
    suggestedDays: '1 Night / 2 Days',
    bestTime: 'October – March',
    sightseeingSpots: [
      'Meenakshi Amman Temple',
      'Thirumalai Nayakkar Mahal',
      'Gandhi Memorial Museum',
      'Alagar Kovil Hill Temple',
      'Puthu Mandapam Night Market',
    ],
  },
  Yercaud: {
    suggestedDays: '1 Night / 2 Days',
    bestTime: 'October – June',
    sightseeingSpots: [
      'Emerald Yercaud Lake',
      "Lady's Seat Viewpoint",
      'Kiliyur Waterfalls',
      'Shevaroy Temple Peak',
      'Botanical & Rose Garden',
    ],
  },

  // ===== Karnataka =====
  Coorg: {
    suggestedDays: '2 Nights / 3 Days',
    bestTime: 'October – March',
    sightseeingSpots: [
      'Namdroling Golden Temple',
      'Abbey Falls',
      "Raja's Seat Sunset Point",
      'Mandalpatti Jeep Viewpoint',
      'Dubare Elephant Camp',
    ],
  },
  Chikmagalur: {
    suggestedDays: '2 Nights / 3 Days',
    bestTime: 'September – March',
    sightseeingSpots: [
      'Mullayanagiri Highest Peak',
      'Baba Budangiri Hills',
      'Jhari & Hebbe Waterfalls',
      'Hirekolale Lake',
      'Coffee Museum & Estate Walk',
    ],
  },
  Bellur: {
    suggestedDays: '1 Night / 2 Days',
    bestTime: 'October – March',
    sightseeingSpots: [
      'Chennakeshava Temple (Belur)',
      'Hoysaleswara Temple (Halebidu)',
      'Yagachi Dam Water Sports',
      'Kedareshwara Temple',
      'Countryside River Rafting',
    ],
  },

  // ===== Kerala =====
  Munnar: {
    suggestedDays: '2 Nights / 3 Days',
    bestTime: 'September – May',
    sightseeingSpots: [
      'Eravikulam National Park',
      'Mattupetty Dam & Echo Point',
      'Top Station Cloud Viewpoint',
      'Tea Museum & Estate Tour',
      'Attukad Waterfalls',
    ],
  },
  Alleppey: {
    suggestedDays: '1 Night / 2 Days',
    bestTime: 'November – February',
    sightseeingSpots: [
      'Vembanad Lake Houseboat Cruise',
      'Alleppey Beach & Pier',
      'Punnamada Backwater Lagoon',
      'Marari Beach',
      'Kuttanad Paddy Canal Ride',
    ],
  },
  Wayanad: {
    suggestedDays: '2 Nights / 3 Days',
    bestTime: 'October – May',
    sightseeingSpots: [
      'Edakkal Caves',
      'Banasura Sagar Dam',
      'Soochipara Waterfalls',
      'Chembra Peak Heart Lake',
      'Pookode Lake & Wildlife Drive',
    ],
  },
  Kovalam: {
    suggestedDays: '2 Nights / 3 Days',
    bestTime: 'September – March',
    sightseeingSpots: [
      'Lighthouse Beach & Tower',
      'Hawah (Eve) Beach',
      'Samudra Beach',
      'Vizhinjam Rock-Cut Cave Temple',
      'Poovar Island Backwater Cruise',
    ],
  },
  Vagamon: {
    suggestedDays: '1 Night / 2 Days',
    bestTime: 'September – March',
    sightseeingSpots: [
      'Vagamon Pine Forest',
      'Rolling Green Meadows',
      'Thangal Para Cliffside',
      'Kurisumala Hill Trail',
      'Marmala Waterfall',
    ],
  },
  Varkala: {
    suggestedDays: '2 Nights / 3 Days',
    bestTime: 'October – March',
    sightseeingSpots: [
      'Varkala North Cliff Promenade',
      'Papanasam Beach',
      'Janardhana Swamy Temple',
      'Kappil Beach & Backwater',
      'Jatayu Earth Center',
    ],
  },
  Kochi: {
    suggestedDays: '1 Night / 2 Days',
    bestTime: 'October – March',
    sightseeingSpots: [
      'Fort Kochi & Heritage Streets',
      'Chinese Fishing Nets',
      'Mattancherry Dutch Palace',
      'Jew Town & Spice Market',
      'Marine Drive Sunset Walkway',
    ],
  },
  Wonderla: {
    suggestedDays: '1 Day Trip',
    bestTime: 'All Year Round',
    sightseeingSpots: [
      'Flash Tower & Recoil Coaster',
      'Wave Pool & Lazy River',
      'High-Speed Water Slides',
      'XD Max 4D Theatre',
      'Family & Kids Splash Zones',
    ],
  },
  Kanthaloor: {
    suggestedDays: '1 Night / 2 Days',
    bestTime: 'October – March',
    sightseeingSpots: [
      'Apple & Strawberry Orchards',
      'Keezhanthoor Waterfalls',
      'Chinnar Wildlife Sanctuary',
      'Ancient Muniyaras Dolmens',
      'Misty Valley Viewpoints',
    ],
  },

  // ===== Goa =====
  'North Goa': {
    suggestedDays: '2 Nights / 3 Days',
    bestTime: 'November – February',
    sightseeingSpots: [
      'Fort Aguada & Lighthouse',
      'Baga & Calangute Beach',
      'Anjuna Flea Market & Cliffs',
      'Chapora Fort (Sunset Point)',
      'Basilica of Bom Jesus (Old Goa)',
    ],
  },
  'South Goa': {
    suggestedDays: '2 Nights / 3 Days',
    bestTime: 'November – February',
    sightseeingSpots: [
      'Palolem Crescent Beach',
      'Agonda Quiet Shoreline',
      'Butterfly Beach Boat Trip',
      'Colva & Benaulim Beach',
      'Cabo de Rama Cliff Fort',
    ],
  },
};

export function getSpotDetail(spot: SelectedSpot): SpotDetailMeta {
  return (
    SPOT_DETAILS[spot.name] ?? {
      suggestedDays: '2 Nights / 3 Days',
      bestTime: 'October – March',
      sightseeingSpots: spot.highlights,
    }
  );
}
