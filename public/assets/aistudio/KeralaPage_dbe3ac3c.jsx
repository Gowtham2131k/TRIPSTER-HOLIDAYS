import { useEffect } from 'react'
import TiltCard from './TiltCard'

const destinations = [
  {
    name: 'Vagamon',
    tag: 'Hill Station',
    image: '/image copy 7.png',
    description: 'A peaceful hill retreat of rolling meadows, pine forests, and misty valleys. Explore the tea gardens and take in wide-open views across the Western Ghats.',
    highlights: ['Vagamon Meadows', 'Pine Forest', 'Tea Gardens', 'Thangal Para'],
  },
  {
    name: 'Varkala',
    tag: 'Coastal Gem',
    image: '/image copy 8.png',
    description: 'A dramatic clifftop beach town known for golden sunsets, mineral springs, and the relaxed atmosphere along the North Cliff.',
    highlights: ['Varkala Cliff', 'Papanasam Beach', 'Janardana Temple', 'Sunset Views'],
  },
  {
    name: 'Kochin',
    tag: 'Culture & Coast',
    image: '/image copy 9.png',
    description: 'A lively harbour city where colonial history, spice markets, art cafés, and the famous Chinese fishing nets meet the Arabian Sea.',
    highlights: ['Fort Kochi', 'Chinese Fishing Nets', 'Mattancherry Palace', 'Spice Market'],
  },
  {
    name: 'Wonderla',
    tag: 'Family Adventure',
    image: '/image copy 10.png',
    description: 'A high-energy day out with thrilling rides, refreshing water attractions, and memorable entertainment for the whole family.',
    highlights: ['Water Rides', 'Thrill Rides', 'Family Attractions', 'Live Entertainment'],
  },
  {
    name: 'Munnar',
    tag: 'Tea Country',
    image: '/image copy 11.png',
    description: 'A mountain escape wrapped in emerald tea plantations, cool air, and winding roads through the high ranges of the Western Ghats.',
    highlights: ['Tea Estates', 'Eravikulam National Park', 'Mattupetty Dam', 'Top Station'],
  },
  {
    name: 'Allephey',
    tag: 'Backwaters',
    image: '/image copy 12.png',
    description: 'Glide through palm-lined waterways aboard a traditional houseboat and slow down among Kerala’s peaceful villages and lagoons.',
    highlights: ['Houseboat Cruise', 'Alleppey Beach', 'Vembanad Lake', 'Village Life'],
  },
  {
    name: 'Kanthaloor',
    tag: 'Mountain Escape',
    image: '/image copy 13.png',
    description: 'A quiet mountain village surrounded by misty valleys, forests, and cool highland air. Discover a slower side of Kerala among scenic viewpoints and peaceful countryside.',
    highlights: ['Mountain Views', 'Fruit Orchards', 'Misty Valleys', 'Forest Trails'],
  },
]

function DestinationPlaceholder({ name }) {
  return (
    <div className="dest-image-placeholder" role="img" aria-label={`${name} photo coming soon`}>
      <span className="placeholder-initial">{name.charAt(0)}</span>
      <span className="placeholder-label">{name} · Photo coming soon</span>
    </div>
  )
}

export default function KeralaPage({ onBack }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <section className="section section-alt tn-districts-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Explore Kerala</span>
          <h2>Kerala — Where to Go</h2>
          <p className="section-sub">Handpicked places across God’s Own Country — misty hills, beautiful beaches, lively cities, and peaceful backwaters.</p>
        </div>
        <div className="tn-page-top">
          <button className="btn btn-ghost page-back" onClick={onBack}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
            Back to Destinations
          </button>
        </div>
        <div className="dest-grid">
          {destinations.map((destination) => (
            <TiltCard key={destination.name} className="dest-card">
              <div className="dest-image">
                {destination.image ? (
                  <img src={destination.image} alt={destination.name} loading="lazy" />
                ) : (
                  <DestinationPlaceholder name={destination.name} />
                )}
                <span className="dest-tag">{destination.tag}</span>
              </div>
              <div className="dest-body">
                <h3>{destination.name}</h3>
                <p>{destination.description}</p>
                <div className="dest-highlights">
                  {destination.highlights.map((highlight) => (
                    <span key={highlight} className="chip">{highlight}</span>
                  ))}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
