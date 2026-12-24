import { useEffect } from 'react';
import TiltCard from './TiltCard';

const destinations = [
  {
    name: 'Munnar',
    tag: 'Tea Country',
    image: '/assets/aistudio/image_copy_11_-_Copy_e6f2c57d.png',
    objectPosition: 'center center',
    description:
      'A mountain escape wrapped in emerald tea plantations, cool air, and winding roads through the high ranges of the Western Ghats.',
    highlights: ['Tea Estates', 'Eravikulam National Park', 'Mattupetty Dam', 'Top Station'],
  },
  {
    name: 'Alleppey',
    tag: 'Backwaters',
    image: '/assets/aistudio/image_copy_12_e3562128.png',
    objectPosition: 'center center',
    description:
      "Glide through palm-lined waterways aboard a traditional houseboat and slow down among Kerala's peaceful villages and lagoons.",
    highlights: ['Houseboat Cruise', 'Alleppey Beach', 'Vembanad Lake', 'Village Life'],
  },
  {
    name: 'Wayanad',
    tag: 'Misty Highlands',
    image: '/assets/aistudio/image_e675a499.png',
    objectPosition: 'center 68%',
    description:
      'Lush rainforests, spice plantations, and cascading waterfalls tucked in northern Kerala. Ideal for wildlife drives, cave treks, and serene hilltop stays.',
    highlights: ['Edakkal Caves', 'Banasura Sagar Dam', 'Soochipara Falls', 'Chembra Peak'],
  },
  {
    name: 'Kovalam',
    tag: 'Coastal Retreat',
    image: '/assets/aistudio/image_d7dc3310.png',
    objectPosition: 'center center',
    description:
      'Crescent-shaped golden beaches framed by swaying coconut palms and a red-and-white lighthouse. Perfect for swimming, Ayurvedic wellness, and calm sunsets.',
    highlights: ['Lighthouse Beach', 'Hawah Beach', 'Samudra Beach', 'Ayurvedic Resorts'],
  },
  {
    name: 'Vagamon',
    tag: 'Hill Station',
    image: '/assets/aistudio/image_copy_7_-_Copy_546595e6.png',
    objectPosition: 'center 30%',
    description:
      'A peaceful hill retreat of rolling meadows, pine forests, and misty valleys. Explore the tea gardens and take in wide-open views across the Western Ghats.',
    highlights: ['Vagamon Meadows', 'Pine Forest', 'Tea Gardens', 'Thangal Para'],
  },
  {
    name: 'Varkala',
    tag: 'Coastal Gem',
    image: '/assets/aistudio/image_copy_8_-_Copy_b0ab500f.png',
    objectPosition: 'center center',
    description:
      'A dramatic clifftop beach town known for golden sunsets, mineral springs, and the relaxed atmosphere along the North Cliff.',
    highlights: ['Varkala Cliff', 'Papanasam Beach', 'Janardana Temple', 'Sunset Views'],
  },
  {
    name: 'Kochi',
    tag: 'Culture & Coast',
    image: '/assets/aistudio/image_copy_9_5ed914e0.png',
    objectPosition: 'center 58%',
    description:
      'A lively harbour city where colonial history, spice markets, art cafés, and the famous Chinese fishing nets meet the Arabian Sea.',
    highlights: ['Fort Kochi', 'Chinese Fishing Nets', 'Mattancherry Palace', 'Spice Market'],
  },
  {
    name: 'Wonderla',
    tag: 'Family Adventure',
    image: '/assets/aistudio/image_copy_10_-_Copy_3e96e856.png',
    objectPosition: 'center 42%',
    description:
      'A high-energy day out with thrilling rides, refreshing water attractions, and memorable entertainment for the whole family.',
    highlights: ['Water Rides', 'Thrill Rides', 'Family Attractions', 'Live Entertainment'],
  },
  {
    name: 'Kanthaloor',
    tag: 'Mountain Escape',
    image: '/assets/aistudio/image_copy_13_d4cd886b.png',
    objectPosition: 'center center',
    description:
      'A quiet mountain village surrounded by misty valleys, forests, and cool highland air. Discover a slower side of Kerala among scenic viewpoints and peaceful countryside.',
    highlights: ['Mountain Views', 'Fruit Orchards', 'Misty Valleys', 'Forest Trails'],
  },
];

export default function KeralaPage({ onBack, onSelectSpot }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="section section-alt tn-districts-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Explore Kerala</span>
          <h2>Kerala — Where to Go</h2>
          <p className="section-sub">
            Handpicked places across God’s Own Country — misty hills, beautiful beaches, lively cities, and peaceful backwaters.
          </p>
        </div>
        <div className="tn-page-top">
          <button className="btn btn-ghost page-back" onClick={onBack}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to Destinations
          </button>
        </div>
        <div className="dest-grid">
          {destinations.map((destination) => (
            <TiltCard
              key={destination.name}
              className="dest-card"
              onClick={onSelectSpot ? () => onSelectSpot({ ...destination, state: 'Kerala' }) : undefined}
              ariaLabel={`View details for ${destination.name}, Kerala`}
            >
              <div className="dest-image">
                <img
                  src={destination.image}
                  alt={destination.name}
                  loading="lazy"
                  style={
                    destination.objectPosition
                      ? { objectPosition: destination.objectPosition }
                      : undefined
                  }
                />
                <span className="dest-tag">{destination.tag}</span>
              </div>
              <div className="dest-body">
                <h3>{destination.name}</h3>
                <p>{destination.description}</p>
                <div className="dest-highlights">
                  {destination.highlights.map((highlight) => (
                    <span key={highlight} className="chip">
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
