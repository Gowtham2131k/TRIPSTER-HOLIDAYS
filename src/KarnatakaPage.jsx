import { useEffect } from 'react'
import TiltCard from './TiltCard'

const destinations = [
  {
    name: 'Coorg',
    tag: 'Coffee Country',
    image: '/assets/aistudio/image_copy_15_9258fbe4.png',
    objectPosition: 'center 32%',
    description: 'A lush hill retreat surrounded by coffee plantations, misty forests, and peaceful valleys. Enjoy the cool air and relaxed rhythm of Karnataka’s Western Ghats.',
    highlights: ['Coffee Estates', 'Abbey Falls', 'Raja’s Seat', 'Mandalpatti'],
  },
  {
    name: 'Chikmagalur',
    tag: 'Mountain Escape',
    image: '/assets/aistudio/image_copy_14_a686f8e1.png',
    description: 'A scenic highland destination with green hills, winding roads, and fragrant coffee estates. It is an ideal base for quiet walks and mountain viewpoints.',
    highlights: ['Mullayanagiri', 'Coffee Plantations', 'Baba Budangiri', 'Jhari Falls'],
  },
  {
    name: 'Bellur',
    tag: 'Heritage & Adventure',
    image: '/assets/aistudio/image_copy_16_797ce3e2.png',
    objectPosition: 'center 25%',
    description: 'Discover Karnataka’s rich heritage and adventurous landscapes, with remarkable historic sites and opportunities to explore the surrounding countryside.',
    highlights: ['Hoysala Heritage', 'Temple Architecture', 'Scenic Trails', 'River Adventures'],
  },
]

export default function KarnatakaPage({ onBack, onSelectSpot }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <section className="section section-alt tn-districts-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Explore Karnataka</span>
          <h2>Karnataka — Where to Go</h2>
          <p className="section-sub">Handpicked escapes across Karnataka — coffee hills, mountain roads, heritage sites, and refreshing outdoor adventures.</p>
        </div>
        <div className="tn-page-top">
          <button className="btn btn-ghost page-back" onClick={onBack}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
            Back to Destinations
          </button>
        </div>
        <div className="dest-grid">
          {destinations.map((destination) => (
            <TiltCard
              key={destination.name}
              className="dest-card"
              onClick={onSelectSpot ? () => onSelectSpot({ ...destination, state: 'Karnataka' }) : undefined}
              ariaLabel={`View details for ${destination.name}, Karnataka`}
            >
              <div className="dest-image">
                <img
                  src={destination.image}
                  alt={destination.name}
                  loading="lazy"
                  style={destination.objectPosition ? { objectPosition: destination.objectPosition } : undefined}
                />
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
