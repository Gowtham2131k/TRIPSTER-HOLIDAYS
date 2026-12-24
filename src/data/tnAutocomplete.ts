export interface DetectedLocality {
  area: string;
  district: string;
  state: string;
  badgeText: string;
}

export const COLLEGE_SUGGESTIONS: string[] = [
  'SNS College of Technology',
  'SNS College of Engineering',
  'Dr. SNS Rajalakshmi College of Arts and Science',
  'PSG College of Technology',
  'PSG College of Arts & Science',
  'Kumaraguru College of Technology (KCT)',
  'Sri Krishna College of Engineering and Technology',
  'Sri Krishna College of Technology',
  'Dr. N.G.P. Arts & Science College',
  'Dr. N.G.P. Institute of Technology',
  'Hindusthan College of Engineering and Technology',
  'Hindusthan College of Arts & Science',
  'Bannari Amman Institute of Technology',
  'VIT Vellore',
  'VIT Chennai',
  'SRM Institute of Science and Technology',
  'Coimbatore Institute of Technology (CIT)',
  'Government College of Technology (GCT), Coimbatore',
  'Sri Ramakrishna Engineering College',
  'Amrita Vishwa Vidyapeetham, Coimbatore',
  'Karpagam Academy of Higher Education',
  'Karpagam College of Engineering',
  'Rathinam Technical Campus',
  'KPR Institute of Engineering and Technology',
  'Kongu Engineering College',
  'Thiagarajar College of Engineering',
  'Anna University (CEG Campus), Chennai',
  'Loyola College, Chennai',
  'Madras Christian College (MCC)',
  'St. Joseph’s College of Engineering',
  'Sathyabama Institute of Science and Technology',
  'Sona College of Technology, Salem',
  'NIT Tiruchirappalli',
  'Bishop Heber College, Trichy',
];

export const SCHOOL_SUGGESTIONS: string[] = [
  'Delhi Public School, Coimbatore',
  'PSG Public Schools, Coimbatore',
  'Vidya Niketan Public School',
  'Bharatiya Vidya Bhavan Matriculation',
  'SBOA Matriculation Higher Secondary School',
  'Avila Convent Matriculation School',
  'Stanes Anglo Indian Higher Secondary School',
  'Lisieux Matriculation Higher Secondary School',
  'Kendriya Vidyalaya',
  'Chinmaya Vidyalaya',
  'Sishya School, Chennai',
  'PSBB Senior Secondary School, Chennai',
  'TVS Matriculation Higher Secondary School, Madurai',
  'Mahatma Montessori School, Madurai',
  'Holy Cross Girls Higher Secondary School, Trichy',
];

export const COMPANY_SUGGESTIONS: string[] = [
  'Zoho Corporation',
  'Tata Consultancy Services (TCS)',
  'Cognizant Technology Solutions',
  'Infosys',
  'Wipro',
  'HCLTech',
  'Bosch Global Software Technologies',
  'Freshworks',
  'LTIMindtree',
  'Capgemini',
  'Accenture',
  'Pricol Limited',
  'Lakshmi Machine Works (LMW)',
  'KGiSL',
  'Thoughtworks',
  'PayPal Chennai',
];

interface LocalityEntry {
  area: string;
  aliases?: string[];
  district: string;
  state: string;
}

const TN_LOCALITIES: LocalityEntry[] = [
  // Coimbatore
  { area: 'Saravanampatti', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Peelamedu', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Gandhipuram', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Singanallur', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Thudiyalur', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'RS Puram', aliases: ['r.s. puram', 'r s puram'], district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Pollachi', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Mettupalayam', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Avinashi Road', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Ukkadam', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Kuniyamuthur', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Kalapatti', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Saibaba Colony', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Vadavalli', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Kovaipudur', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Hope College', aliases: ['hopes college', 'hopes'], district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Ganapathy', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Sulur', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Ramanathapuram', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Neelambur', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Podanur', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Vilankurichi', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Race Course', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Town Hall', district: 'Coimbatore', state: 'Tamil Nadu' },
  { area: 'Coimbatore', aliases: ['cbe', 'kovai'], district: 'Coimbatore', state: 'Tamil Nadu' },

  // Chennai
  { area: 'T. Nagar', aliases: ['t nagar', 'tnagar', 'thyagaraya nagar'], district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Anna Nagar', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Adyar', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Velachery', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Tambaram', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Guindy', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Sholinganallur', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'OMR', aliases: ['old mahabalipuram road'], district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Porur', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Mylapore', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Nungambakkam', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Kodambakkam', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Vadapalani', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Chromepet', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Pallavaram', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Avadi', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Ambattur', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Thiruvanmiyur', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Egmore', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Koyambettu', aliases: ['cmbt'], district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Perungudi', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Medavakkam', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Siruseri', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Navalur', district: 'Chennai', state: 'Tamil Nadu' },
  { area: 'Chennai', aliases: ['madras'], district: 'Chennai', state: 'Tamil Nadu' },

  // Madurai
  { area: 'Mattuthavani', district: 'Madurai', state: 'Tamil Nadu' },
  { area: 'Goripalayam', district: 'Madurai', state: 'Tamil Nadu' },
  { area: 'KK Nagar', aliases: ['k.k. nagar'], district: 'Madurai', state: 'Tamil Nadu' },
  { area: 'Periyar', district: 'Madurai', state: 'Tamil Nadu' },
  { area: 'Simmakkal', district: 'Madurai', state: 'Tamil Nadu' },
  { area: 'Thiruparankundram', district: 'Madurai', state: 'Tamil Nadu' },
  { area: 'Teppakulam', district: 'Madurai', state: 'Tamil Nadu' },
  { area: 'Palanganatham', district: 'Madurai', state: 'Tamil Nadu' },
  { area: 'Kalavasal', district: 'Madurai', state: 'Tamil Nadu' },
  { area: 'Arapalayam', district: 'Madurai', state: 'Tamil Nadu' },
  { area: 'Othakadai', district: 'Madurai', state: 'Tamil Nadu' },
  { area: 'Tallakulam', district: 'Madurai', state: 'Tamil Nadu' },
  { area: 'Melur', district: 'Madurai', state: 'Tamil Nadu' },
  { area: 'Madurai', district: 'Madurai', state: 'Tamil Nadu' },

  // Salem
  { area: 'Five Roads', aliases: ['5 roads'], district: 'Salem', state: 'Tamil Nadu' },
  { area: 'Hasthampatti', district: 'Salem', state: 'Tamil Nadu' },
  { area: 'Fairlands', district: 'Salem', state: 'Tamil Nadu' },
  { area: 'Suramangalam', district: 'Salem', state: 'Tamil Nadu' },
  { area: 'Shevapet', district: 'Salem', state: 'Tamil Nadu' },
  { area: 'Gugai', district: 'Salem', state: 'Tamil Nadu' },
  { area: 'Alagapuram', district: 'Salem', state: 'Tamil Nadu' },
  { area: 'Ammapet', district: 'Salem', state: 'Tamil Nadu' },
  { area: 'Kondalampatti', district: 'Salem', state: 'Tamil Nadu' },
  { area: 'Mettur', district: 'Salem', state: 'Tamil Nadu' },
  { area: 'Omalur', district: 'Salem', state: 'Tamil Nadu' },
  { area: 'Attur', district: 'Salem', state: 'Tamil Nadu' },
  { area: 'Salem', district: 'Salem', state: 'Tamil Nadu' },

  // Erode
  { area: 'Perundurai', district: 'Erode', state: 'Tamil Nadu' },
  { area: 'Brough Road', district: 'Erode', state: 'Tamil Nadu' },
  { area: 'Bhavani', district: 'Erode', state: 'Tamil Nadu' },
  { area: 'Gobichettipalayam', aliases: ['gobi'], district: 'Erode', state: 'Tamil Nadu' },
  { area: 'Sathyamangalam', aliases: ['sathy'], district: 'Erode', state: 'Tamil Nadu' },
  { area: 'Chithode', district: 'Erode', state: 'Tamil Nadu' },
  { area: 'Thindal', district: 'Erode', state: 'Tamil Nadu' },
  { area: 'Surampatti', district: 'Erode', state: 'Tamil Nadu' },
  { area: 'Veerappanchatram', district: 'Erode', state: 'Tamil Nadu' },
  { area: 'Erode', district: 'Erode', state: 'Tamil Nadu' },

  // Tiruppur
  { area: 'Avinashi', district: 'Tiruppur', state: 'Tamil Nadu' },
  { area: 'Palladam', district: 'Tiruppur', state: 'Tamil Nadu' },
  { area: 'Kangeyam', district: 'Tiruppur', state: 'Tamil Nadu' },
  { area: 'Dharapuram', district: 'Tiruppur', state: 'Tamil Nadu' },
  { area: 'Udumalpet', district: 'Tiruppur', state: 'Tamil Nadu' },
  { area: 'Mangalam', district: 'Tiruppur', state: 'Tamil Nadu' },
  { area: 'Veerapandi', district: 'Tiruppur', state: 'Tamil Nadu' },
  { area: 'Kumaran Road', district: 'Tiruppur', state: 'Tamil Nadu' },
  { area: 'PN Road', aliases: ['p.n. road'], district: 'Tiruppur', state: 'Tamil Nadu' },
  { area: 'Anupparpalayam', district: 'Tiruppur', state: 'Tamil Nadu' },
  { area: 'Velampalayam', district: 'Tiruppur', state: 'Tamil Nadu' },
  { area: 'Tiruppur', aliases: ['tirupur'], district: 'Tiruppur', state: 'Tamil Nadu' },

  // Trichy
  { area: 'Thillai Nagar', district: 'Trichy', state: 'Tamil Nadu' },
  { area: 'Srirangam', district: 'Trichy', state: 'Tamil Nadu' },
  { area: 'Woraiyur', district: 'Trichy', state: 'Tamil Nadu' },
  { area: 'Cantonment', district: 'Trichy', state: 'Tamil Nadu' },
  { area: 'Chathiram Bus Stand', aliases: ['chathiram'], district: 'Trichy', state: 'Tamil Nadu' },
  { area: 'Ponmalai', aliases: ['golden rock'], district: 'Trichy', state: 'Tamil Nadu' },
  { area: 'Thuvakudi', aliases: ['bhel trichy'], district: 'Trichy', state: 'Tamil Nadu' },
  { area: 'Karumandapam', district: 'Trichy', state: 'Tamil Nadu' },
  { area: 'Ariyamangalam', district: 'Trichy', state: 'Tamil Nadu' },
  { area: 'Manapparai', district: 'Trichy', state: 'Tamil Nadu' },
  { area: 'Lalgudi', district: 'Trichy', state: 'Tamil Nadu' },
  { area: 'Trichy', aliases: ['tiruchirappalli', 'tiruchirapalli'], district: 'Trichy', state: 'Tamil Nadu' },
];

export function detectTamilNaduLocality(rawInput: string): DetectedLocality | null {
  const query = rawInput.trim().toLowerCase();
  if (query.length < 2) return null;

  let bestMatch: { entry: LocalityEntry; score: number } | null = null;

  for (const entry of TN_LOCALITIES) {
    const terms = [entry.area.toLowerCase(), ...(entry.aliases ?? [])];
    for (const term of terms) {
      if (query === term) {
        return {
          area: entry.area,
          district: entry.district,
          state: entry.state,
          badgeText: `${entry.district}, ${entry.state}`,
        };
      }
      if (query.includes(term) && term.length >= 3) {
        const isSpecificArea = entry.area.toLowerCase() !== entry.district.toLowerCase();
        const score = term.length + (isSpecificArea ? 20 : 0);
        if (!bestMatch || score > bestMatch.score) {
          bestMatch = { entry, score };
        }
      }
    }
  }

  if (bestMatch) {
    return {
      area: bestMatch.entry.area,
      district: bestMatch.entry.district,
      state: bestMatch.entry.state,
      badgeText: `${bestMatch.entry.district}, ${bestMatch.entry.state}`,
    };
  }

  return null;
}

export function getLocalitySuggestions(rawInput: string): DetectedLocality[] {
  const query = rawInput.trim().toLowerCase();
  if (query.length === 0) {
    return TN_LOCALITIES.slice(0, 6).map((entry) => ({
      area: entry.area,
      district: entry.district,
      state: entry.state,
      badgeText: `${entry.district}, ${entry.state}`,
    }));
  }

  const results: DetectedLocality[] = [];
  for (const entry of TN_LOCALITIES) {
    const matchesArea = entry.area.toLowerCase().includes(query);
    const matchesAlias = (entry.aliases ?? []).some((a) => a.includes(query));
    const matchesDistrict = entry.district.toLowerCase().includes(query);
    if (matchesArea || matchesAlias || matchesDistrict) {
      results.push({
        area: entry.area,
        district: entry.district,
        state: entry.state,
        badgeText: `${entry.district}, ${entry.state}`,
      });
    }
    if (results.length >= 7) break;
  }

  return results;
}

export function formatFullPickupLocation(rawInput: string): string {
  const clean = rawInput.trim();
  if (!clean) return '';

  const detected = detectTamilNaduLocality(clean);
  if (!detected) return clean;

  const lower = clean.toLowerCase();
  const hasDistrict = lower.includes(detected.district.toLowerCase());
  const hasState = lower.includes(detected.state.toLowerCase());

  if (hasDistrict && hasState) return clean;
  if (hasDistrict) return `${clean}, ${detected.state}`;
  return `${clean}, ${detected.district}, ${detected.state}`;
}
