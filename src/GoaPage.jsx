import { useEffect } from 'react'
import TiltCard from './TiltCard'

const destinations = [
  {
    name: 'North Goa',
    tag: 'Heritage & Coast',
    image: '/assets/aistudio/image_copy_17_8d7bf742.png',
    description: 'Explore lively beaches, historic forts, and colourful coastal villages. North Goa blends seaside energy with Portuguese heritage and unforgettable sunsets.',
    highlights: ['Fort Aguada', 'Baga Beach', 'Anjuna Market', 'Basilica of Bom Jesus'],
  },
  {
    name: 'South Goa',
    tag: 'Peaceful Beaches',
    image: '/assets/aistudio/image_copy_18_62f7080b.png',
    description: 'Slow down along wide sandy shores framed by palms and clear blue water. South Goa is perfect for quiet beach days, scenic walks, and relaxed escapes.',
    highlights: ['Palolem Beach', 'Colva Beach', 'Agonda Beach', 'Butterfly Beach'],
  },
]

export default function GoaPage({ onBack, onSelectSpot }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <section className="section section-alt tn-districts-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Explore Goa</span>
          <h2>Goa — Where to Go</h2>
          <p className="section-sub">Discover Goa’s contrasting coastlines — lively northern shores, peaceful southern beaches, and a rich blend of tropical beauty and heritage.</p>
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
              onClick={onSelectSpot ? () => onSelectSpot({ ...destination, state: 'Goa' }) : undefined}
              ariaLabel={`View details for ${destination.name}, Goa`}
            >
              <div className="dest-image">
                <img src={destination.image} alt={destination.name} loading="lazy" />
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
