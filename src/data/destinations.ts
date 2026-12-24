export type DestinationId =
  | 'Tamil Nadu'
  | 'Kerala'
  | 'Karnataka'
  | 'Goa'
  | 'Dandeli'
  | 'Gokarna'
  | 'Udupi';

export interface InnerDestination {
  name: string;
  tag: string;
  image?: string;
  imagePosition?: string;
  description: string;
  highlights: string[];
  accentTone?: 'gold' | 'emerald' | 'ocean' | 'amber' | 'terracotta';
}

export interface DestinationState {
  state: DestinationId;
  tag: string;
  eyebrow: string;
  pageTitle: string;
  pageSubtitle: string;
  image: string;
  description: string;
  highlights: string[];
  startingPrice: string;
  duration: string;
  innerDestinations: InnerDestination[];
}

export interface TransportMode {
  mode: 'Tourist Bus' | 'Railway' | 'Air Travel';
  icon: 'bus' | 'train' | 'plane';
  image: string;
  desc: string;
  features: string[];
}

// Configurable business WhatsApp number (digits only, with country code)
export const WHATSAPP_NUMBER = '919597010925';
export const CONTACT_EMAIL = 'tripsterholidays@gmail.com';

export const HERO_IMAGE =
  'https://images.pexels.com/photos/17000396/pexels-photo-17000396.jpeg?auto=compress&cs=tinysrgb&w=1920';

// Generated high-resolution assets saved locally
export const IMAGES = {
  volvoBus: '/src/assets/images/volvo_luxury_tourist_bus_1798047166729.jpg',
  dandeliRafting: '/src/assets/images/dandeli_kali_rafting_1798047166753.jpg',
  gokarnaOmBeach: '/src/assets/images/gokarna_om_beach_1798047166806.jpg',
  udupiStMarys: '/src/assets/images/udupi_st_marys_island_1798047166908.jpg',
  keralaAlleppey: '/src/assets/images/kerala_alleppey_backwaters_1798047168281.jpg',
  keralaMunnar: '/src/assets/images/kerala_munnar_tea_hills_1798047169158.jpg',
  // Verified Pexels imagery from the original project
  tamilNaduMain:
    'https://images.pexels.com/photos/37678479/pexels-photo-37678479.jpeg?auto=compress&cs=tinysrgb&w=940',
  keralaMain:
    'https://images.pexels.com/photos/34588372/pexels-photo-34588372.jpeg?auto=compress&cs=tinysrgb&w=940',
  karnatakaMain:
    'https://images.pexels.com/photos/38605003/pexels-photo-38605003.jpeg?auto=compress&cs=tinysrgb&w=940',
  goaMain:
    'https://images.pexels.com/photos/28520254/pexels-photo-28520254.jpeg?auto=compress&cs=tinysrgb&w=940',
  dandeliForest:
    'https://images.pexels.com/photos/18759469/pexels-photo-18759469.jpeg?auto=compress&cs=tinysrgb&w=940',
  gokarnaCoast:
    'https://images.pexels.com/photos/17344039/pexels-photo-17344039.jpeg?auto=compress&cs=tinysrgb&w=940',
  udupiCoast:
    'https://images.pexels.com/photos/7874163/pexels-photo-7874163.jpeg?auto=compress&cs=tinysrgb&w=940',
  railway:
    'https://images.pexels.com/photos/37414659/pexels-photo-37414659.jpeg?auto=compress&cs=tinysrgb&w=940',
  airTravel:
    'https://images.pexels.com/photos/5410501/pexels-photo-5410501.jpeg?auto=compress&cs=tinysrgb&w=940',
};

export const DESTINATIONS: DestinationState[] = [
  {
    state: 'Tamil Nadu',
    tag: 'Temples & Heritage',
    eyebrow: 'Explore the Districts',
    pageTitle: 'Tamil Nadu — Where to Go',
    pageSubtitle:
      'Handpicked districts across the state — hill escapes, temple towns, and coastal gems. Pick your next stop.',
    image: IMAGES.tamilNaduMain,
    description:
      'Home to towering gopurams and Dravidian architecture. Visit the Meenakshi Temple in Madurai, the shore temples of Mahabalipuram, and the bustling streets of Chennai.',
    highlights: ['Madurai', 'Mahabalipuram', 'Chennai', 'Ooty'],
    startingPrice: '₹8,999',
    duration: '3N / 4D',
    innerDestinations: [
      {
        name: 'Ooty',
        tag: 'Hill Station',
        image: IMAGES.keralaMunnar,
        imagePosition: 'center 35%',
        description:
          'The Queen of Hill Stations in the Nilgiris. Ride the UNESCO toy train through tea estates, stroll the botanical gardens, and take in views from Doddabetta Peak.',
        highlights: ['Nilgiri Toy Train', 'Botanical Gardens', 'Doddabetta Peak', 'Ooty Lake'],
        accentTone: 'emerald',
      },
      {
        name: 'Kanyakumari',
        tag: 'Coastal Gem',
        image: '/assets/aistudio/image_copy_2_-_Copy_91451cd8.png',
        imagePosition: 'center center',
        description:
          "India's southernmost tip, where three seas meet. Watch sunrise and sunset over the same horizon and visit the Vivekananda Rock Memorial.",
        highlights: ['Vivekananda Rock', 'Thiruvalluvar Statue', 'Sunrise Point', 'Tsunami Park'],
        accentTone: 'ocean',
      },
      {
        name: 'Coimbatore',
        tag: 'City & Gateway',
        image: '/assets/aistudio/image_copy_3_-_Copy_04d75e2d.png',
        imagePosition: 'center center',
        description:
          'The Manchester of South India, gateway to the Nilgiris. Explore Marudamalai Temple, the Adiyogi Shiva statue, and lively textile markets.',
        highlights: ['Marudamalai Temple', 'Adiyogi Shiva Statue', 'Siruvani Waterfalls', 'Textile Markets'],
        accentTone: 'amber',
      },
      {
        name: 'Kodaikanal',
        tag: 'Hill Station',
        image: IMAGES.keralaMunnar,
        imagePosition: 'left 65%',
        description:
          "The Princess of Palani Hills. Wander pine forests, cycle around the star-shaped lake, and watch mist roll over Pillar Rocks and Coaker's Walk.",
        highlights: ['Kodai Lake', "Coaker's Walk", 'Pillar Rocks', 'Pine Forest'],
        accentTone: 'emerald',
      },
      {
        name: 'Rameswaram',
        tag: 'Pilgrimage & Coast',
        image: '/assets/aistudio/image_copy_5_-_Copy_030edd72.png',
        imagePosition: 'center center',
        description:
          "One of India's holiest towns, framed by the sea. Walk the long carved corridors of Ramanathaswamy Temple and cross the iconic Pamban Bridge to reach it.",
        highlights: ['Ramanathaswamy Temple', 'Pamban Bridge', 'Dhanushkodi', 'Ariyaman Beach'],
        accentTone: 'ocean',
      },
      {
        name: 'Madurai',
        tag: 'Temples & Heritage',
        image: '/assets/aistudio/image_copy_4_-_Copy_4ce3707d.png',
        imagePosition: 'center 62%',
        description:
          'A living city built around the magnificent Meenakshi Amman Temple, with a history of over 2,500 years of Tamil culture and trade.',
        highlights: ['Meenakshi Temple', 'Thirumalai Nayak Palace', 'Gandhi Museum', 'Night Markets'],
        accentTone: 'gold',
      },
      {
        name: 'Yercaud',
        tag: 'Hill Station',
        image: '/assets/aistudio/image_copy_6_-_Copy_5d9b11af.png',
        imagePosition: 'center center',
        description:
          'A quiet hill retreat in the Shevaroys with orange groves, coffee plantations, and the emerald Yercaud Lake ringed by gardens.',
        highlights: ['Yercaud Lake', "Lady's Seat", 'Kiliyur Falls', 'Coffee Estates'],
        accentTone: 'emerald',
      },
    ],
  },
  {
    state: 'Kerala',
    tag: 'Backwaters & Nature',
    eyebrow: 'Explore Kerala',
    pageTitle: 'Kerala — Where to Go',
    pageSubtitle:
      "Handpicked places across God's Own Country — misty tea hills, peaceful backwaters, tropical forests, and golden beaches.",
    image: IMAGES.keralaAlleppey,
    description:
      'Cruise the tranquil backwaters on a traditional houseboat, walk through emerald tea gardens in Munnar, and unwind on the golden beaches of Kovalam.',
    highlights: ['Alleppey', 'Munnar', 'Wayanad', 'Kovalam'],
    startingPrice: '₹11,499',
    duration: '4N / 5D',
    innerDestinations: [
      {
        name: 'Munnar',
        tag: 'Tea Country',
        image: '/assets/aistudio/image_copy_11_-_Copy_e6f2c57d.png',
        description:
          'A mountain escape wrapped in emerald tea plantations, cool air, and winding roads through the high ranges of the Western Ghats.',
        highlights: ['Tea Estates', 'Eravikulam National Park', 'Mattupetty Dam', 'Top Station'],
        accentTone: 'emerald',
      },
      {
        name: 'Alleppey',
        tag: 'Backwaters',
        image: '/assets/aistudio/image_copy_12_e3562128.png',
        description:
          "Glide through palm-lined waterways aboard a traditional houseboat and slow down among Kerala's peaceful villages and lagoons.",
        highlights: ['Houseboat Cruise', 'Alleppey Beach', 'Vembanad Lake', 'Village Life'],
        accentTone: 'gold',
      },
      {
        name: 'Wayanad',
        tag: 'Misty Highlands',
        image: '/assets/aistudio/image_e675a499.png',
        imagePosition: 'center 68%',
        description:
          'Lush rainforests, spice plantations, and cascading waterfalls tucked in northern Kerala. Ideal for wildlife drives, cave treks, and serene hilltop stays.',
        highlights: ['Edakkal Caves', 'Banasura Sagar Dam', 'Soochipara Falls', 'Chembra Peak'],
        accentTone: 'emerald',
      },
      {
        name: 'Kovalam',
        tag: 'Coastal Retreat',
        image: '/assets/aistudio/image_d7dc3310.png',
        imagePosition: 'center center',
        description:
          'Crescent-shaped golden beaches framed by swaying coconut palms and a red-and-white lighthouse. Perfect for swimming, Ayurvedic wellness, and calm sunsets.',
        highlights: ['Lighthouse Beach', 'Hawah Beach', 'Samudra Beach', 'Ayurvedic Resorts'],
        accentTone: 'ocean',
      },
      {
        name: 'Varkala',
        tag: 'Coastal Gem',
        image: '/assets/aistudio/image_copy_8_-_Copy_b0ab500f.png',
        description:
          'A dramatic clifftop beach town known for golden sunsets, mineral springs, and the relaxed café atmosphere along the North Cliff.',
        highlights: ['Varkala Cliff', 'Papanasam Beach', 'Janardana Temple', 'Sunset Views'],
        accentTone: 'ocean',
      },
      {
        name: 'Vagamon',
        tag: 'Hill Station',
        image: '/assets/aistudio/image_copy_7_-_Copy_546595e6.png',
        imagePosition: 'center 30%',
        description:
          'A peaceful hill retreat of rolling meadows, pine forests, and misty valleys with wide-open views across the Western Ghats.',
        highlights: ['Vagamon Meadows', 'Pine Forest', 'Tea Gardens', 'Thangal Para'],
        accentTone: 'emerald',
      },
      {
        name: 'Kochi',
        tag: 'Culture & Coast',
        image: '/assets/aistudio/image_copy_9_5ed914e0.png',
        imagePosition: 'center 58%',
        description:
          'A lively harbour city where colonial history, spice markets, art cafés, and the famous Chinese fishing nets meet the Arabian Sea.',
        highlights: ['Fort Kochi', 'Chinese Fishing Nets', 'Mattancherry Palace', 'Spice Market'],
        accentTone: 'amber',
      },
      {
        name: 'Wonderla',
        tag: 'Family Adventure',
        image: '/assets/aistudio/image_copy_10_-_Copy_3e96e856.png',
        imagePosition: 'center 42%',
        description:
          'A high-energy day out with thrilling rides, refreshing water attractions, and memorable entertainment for the whole family.',
        highlights: ['Water Rides', 'Thrill Rides', 'Family Attractions', 'Live Entertainment'],
        accentTone: 'gold',
      },
      {
        name: 'Kanthaloor',
        tag: 'Mountain Escape',
        image: '/assets/aistudio/image_copy_13_d4cd886b.png',
        description:
          'A quiet mountain village surrounded by misty valleys, forests, and cool highland air. Discover a slower side of Kerala among scenic viewpoints and peaceful countryside.',
        highlights: ['Mountain Views', 'Fruit Orchards', 'Misty Valleys', 'Forest Trails'],
        accentTone: 'emerald',
      },
    ],
  },
  {
    state: 'Karnataka',
    tag: 'Ruins & Wilderness',
    eyebrow: 'Explore Karnataka',
    pageTitle: 'Karnataka — Where to Go',
    pageSubtitle:
      'Handpicked escapes across Karnataka — coffee hills, mountain roads, heritage sites, and refreshing outdoor adventures.',
    image: IMAGES.karnatakaMain,
    description:
      'Explore the UNESCO ruins of Hampi, the palaces of Mysore, and the misty hills of Coorg. Karnataka blends history, nature, and modern energy in Bangalore.',
    highlights: ['Hampi', 'Mysore', 'Coorg', 'Chikmagalur'],
    startingPrice: '₹9,499',
    duration: '3N / 4D',
    innerDestinations: [
      {
        name: 'Coorg',
        tag: 'Coffee Country',
        image: IMAGES.keralaMunnar,
        imagePosition: 'center 50%',
        description:
          "A lush hill retreat surrounded by coffee plantations, misty forests, and peaceful valleys. Enjoy the cool air and relaxed rhythm of Karnataka's Western Ghats.",
        highlights: ['Coffee Estates', 'Abbey Falls', "Raja's Seat", 'Mandalpatti'],
        accentTone: 'emerald',
      },
      {
        name: 'Chikmagalur',
        tag: 'Mountain Escape',
        image: IMAGES.dandeliForest,
        imagePosition: 'center 30%',
        description:
          'A scenic highland destination with green hills, winding roads, and fragrant coffee estates. An ideal base for quiet walks and mountain viewpoints.',
        highlights: ['Mullayanagiri', 'Coffee Plantations', 'Baba Budangiri', 'Jhari Falls'],
        accentTone: 'emerald',
      },
      {
        name: 'Belur',
        tag: 'Heritage & Adventure',
        image: IMAGES.karnatakaMain,
        description:
          "Discover Karnataka's rich Hoysala heritage and adventurous landscapes, with remarkable carved temples and scenic countryside trails.",
        highlights: ['Hoysala Heritage', 'Chennakeshava Temple', 'Scenic Trails', 'Halebidu'],
        accentTone: 'gold',
      },
    ],
  },
  {
    state: 'Goa',
    tag: 'Beaches & Sunsets',
    eyebrow: 'Explore Goa',
    pageTitle: 'Goa — Where to Go',
    pageSubtitle:
      "Discover Goa's contrasting coastlines — lively northern shores, peaceful southern beaches, and a rich blend of tropical beauty and heritage.",
    image: IMAGES.goaMain,
    description:
      "Portuguese charm meets tropical paradise. Relax on palm-fringed beaches, explore Old Goa's basilicas, and enjoy golden evenings by the Arabian Sea.",
    highlights: ['Baga Beach', 'Old Goa', 'Anjuna', 'Palolem'],
    startingPrice: '₹12,999',
    duration: '3N / 4D',
    innerDestinations: [
      {
        name: 'North Goa',
        tag: 'Heritage & Coast',
        image: '/assets/aistudio/image_copy_17_8d7bf742.png',
        description:
          'Explore lively beaches, historic forts, and colourful coastal villages. North Goa blends seaside energy with Portuguese heritage and unforgettable sunsets.',
        highlights: ['Fort Aguada', 'Baga Beach', 'Anjuna Market', 'Basilica of Bom Jesus'],
        accentTone: 'terracotta',
      },
      {
        name: 'South Goa',
        tag: 'Peaceful Beaches',
        image: '/assets/aistudio/image_copy_18_62f7080b.png',
        imagePosition: 'center center',
        description:
          'Slow down along wide sandy shores framed by palms and clear blue water. South Goa is perfect for quiet beach days, scenic walks, and relaxed escapes.',
        highlights: ['Palolem Beach', 'Colva Beach', 'Agonda Beach', 'Butterfly Beach'],
        accentTone: 'ocean',
      },
    ],
  },
  {
    state: 'Dandeli',
    tag: 'Wildlife & Rapids',
    eyebrow: 'Explore Dandeli',
    pageTitle: 'Dandeli — Wild Adventures',
    pageSubtitle:
      'Tucked deep inside the Western Ghats — chase white-water rapids, dramatic limestone canyons, and starry nights under the forest canopy.',
    image: IMAGES.dandeliRafting,
    description:
      'Tucked deep in the Western Ghats, Dandeli is a haven for thrill-seekers. Raft the Kali River rapids, spot wildlife in the reserve forest, and camp under a canopy of stars.',
    highlights: ['Kali River Rafting', 'Syntheri Rocks', 'Jungle Camping', 'Wildlife Safari'],
    startingPrice: '₹6,499',
    duration: '2N / 3D',
    innerDestinations: [
      {
        name: 'Kali River Rafting',
        tag: 'White-Water Thrill',
        image: IMAGES.dandeliRafting,
        description:
          'Take on exhilarating Grade II and III rapids slicing through dense evergreen forest. Guided safety rafts, kayaking, and natural river jacuzzi rides make it an unforgettable rush.',
        highlights: ['Grade II-III Rapids', 'Kayaking', 'Coracle Ride', 'Natural Jacuzzi'],
        accentTone: 'gold',
      },
      {
        name: 'Syntheri Rocks',
        tag: 'Natural Wonder',
        image: IMAGES.dandeliForest,
        description:
          'A towering 300-foot monolithic granite canyon carved over centuries by the Kaneri River. Climb down forest steps for dramatic gorge views, echoing caves, and misty waterfalls.',
        highlights: ['300ft Monolith', 'Kaneri River Gorge', 'Limestone Caves', 'Forest Trek'],
        accentTone: 'emerald',
      },
      {
        name: 'Jungle Camping',
        tag: 'Night in the Wild',
        image: IMAGES.keralaAlleppey,
        imagePosition: 'center 65%',
        description:
          'Unplug at riverside eco-camps tucked beneath giant teak and bamboo groves. Wake to hornbill calls, enjoy evening bonfires, and explore Dandeli Wildlife Sanctuary trails.',
        highlights: ['Riverside Tents', 'Campfire Nights', 'Bird Watching', 'Night Nature Walk'],
        accentTone: 'amber',
      },
    ],
  },
  {
    state: 'Gokarna',
    tag: 'Beaches & Sunsets',
    eyebrow: 'Explore Gokarna',
    pageTitle: 'Gokarna — Coastal Serenity',
    pageSubtitle:
      'A laid-back seaside escape where forested headlands meet golden crescents, cliff trails, and blazing Arabian Sea sunsets.',
    image: IMAGES.gokarnaOmBeach,
    description:
      'A laid-back coastal town where the Western Ghats meet the Arabian Sea. Trek between hidden coves, watch the sun dip below the horizon at Kudle Beach, and visit the ancient Mahabaleshwara Temple.',
    highlights: ['Om Beach', 'Kudle Beach', 'Half Moon Beach', 'Mahabaleshwara Temple'],
    startingPrice: '₹7,499',
    duration: '2N / 3D',
    innerDestinations: [
      {
        name: 'Om Beach',
        tag: 'Iconic Coastline',
        image: IMAGES.gokarnaOmBeach,
        description:
          'Famous for its natural dual-crescent shoreline shaped like the sacred Om symbol. Enjoy gentle waves, boat rides past rocky cliffs, banana boats, and clifftop sunset cafés.',
        highlights: ['Om-Shaped Bay', 'Sunset Cafés', 'Jet Ski & Boating', 'Dolphin Spotting'],
        accentTone: 'gold',
      },
      {
        name: 'Kudle Beach',
        tag: 'Laid-Back Vibes',
        image: IMAGES.gokarnaCoast,
        description:
          'A sweeping golden cove framed by coconut groves and breezy wooden shacks. Ideal for morning yoga, lazy hammock afternoons, and fiery orange horizons over calm tides.',
        highlights: ['Beach Shacks', 'Morning Yoga', 'Cliff Viewpoint', 'Sunset Swims'],
        accentTone: 'terracotta',
      },
      {
        name: 'Half Moon Beach',
        tag: 'Hidden Cove',
        image: IMAGES.udupiStMarys,
        imagePosition: 'center 55%',
        description:
          'Accessible only by a scenic coastal hill trek or local boat from Om Beach. Quiet turquoise waters, dramatic granite boulders, and zero crowds make it pure coastal bliss.',
        highlights: ['Scenic Hill Trek', 'Secluded Bay', 'Snorkeling Spots', 'Coastal Photography'],
        accentTone: 'ocean',
      },
    ],
  },
  {
    state: 'Udupi',
    tag: 'Temples & Coastline',
    eyebrow: 'Explore Udupi',
    pageTitle: 'Udupi — Sacred Shores',
    pageSubtitle:
      'Where ancient temple bells meet emerald islands and golden sands — discover coastal Karnataka at its most welcoming.',
    image: IMAGES.udupiStMarys,
    description:
      "Famous for its Krishna Temple and legendary vegetarian cuisine, Udupi also offers serene beaches and island getaways. Paddle in the turquoise waters of Malpe and ride a boat to St. Mary's Islands.",
    highlights: ['Malpe Beach', "St. Mary's Island", 'Krishna Temple', 'Kaup Beach'],
    startingPrice: '₹7,999',
    duration: '2N / 3D',
    innerDestinations: [
      {
        name: 'Malpe Beach',
        tag: 'Golden Shoreline',
        image: IMAGES.udupiCoast,
        description:
          'A lively coastal stretch and major fishing harbour along the Arabian Sea. Try parasailing and jet skiing by day, walk the sea-facing promenade, and watch boats return at dusk.',
        highlights: ['Sea Walk Promenade', 'Water Sports', 'Ferry Terminal', 'Harbour Sunsets'],
        accentTone: 'ocean',
      },
      {
        name: "St. Mary's Island",
        tag: 'Island Wonder',
        image: IMAGES.udupiStMarys,
        description:
          'A quick scenic ferry from Malpe leads to uninhabited shores famed for rare hexagonal volcanic basalt rock columns, crystal-clear waters, and pristine shell-strewn sands.',
        highlights: ['Basalt Rock Columns', 'Ferry Ride', 'Turquoise Waters', 'Shell Beaches'],
        accentTone: 'gold',
      },
      {
        name: 'Krishna Temple',
        tag: 'Sacred Heritage',
        image: IMAGES.tamilNaduMain,
        imagePosition: 'center 45%',
        description:
          'The 13th-century Sri Krishna Matha where devotees glimpse the deity through the iconic nine-holed Kanakana Kindi window. Complete the visit with authentic Udupi temple prasadam.',
        highlights: ['Kanakana Kindi', '13th-Century Matha', 'Car Street', 'Traditional Cuisine'],
        accentTone: 'amber',
      },
    ],
  },
];

export const TRANSPORT_MODES: TransportMode[] = [
  {
    mode: 'Tourist Bus',
    icon: 'bus',
    image: IMAGES.volvoBus,
    desc: 'Air-conditioned multi-axle Volvo and Mercedes luxury coaches with plush recliner seats, panoramic windows, onboard entertainment, and refreshment stops on scenic intercity routes.',
    features: ['AC Volvo recliners', 'Onboard Wi-Fi', 'USB charging ports', 'Refreshment service'],
  },
  {
    mode: 'Railway',
    icon: 'train',
    image: IMAGES.railway,
    desc: 'Scenic train journeys through the Western Ghats and coastal Konkan routes. Choose from sleeper, 3AC, and 2AC classes with pantry car meals and panoramic hill vistas.',
    features: ['Panoramic views', 'Pantry car meals', 'Multiple classes', 'Eco-friendly travel'],
  },
  {
    mode: 'Air Travel',
    icon: 'plane',
    image: IMAGES.airTravel,
    desc: 'Quick domestic flights connecting Chennai, Bangalore, Kochi, Mangalore, and Goa. Ideal for travellers who want to maximise time exploring each destination.',
    features: ['1-hour city hops', 'Major airports', 'Time-saving', 'Baggage included'],
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
