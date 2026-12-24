import { useEffect } from 'react'
import TiltCard from './TiltCard'

const districts = [
  {
    name: 'Ooty',
    tag: 'Hill Station',
    image: '/image.png',
    description: 'The Queen of Hill Stations in the Nilgiris. Ride the UNESCO toy train through tea estates, stroll the botanical gardens, and take in views from Doddabetta Peak.',
    highlights: ['Nilgiri Toy Train', 'Botanical Gardens', 'Doddabetta Peak', 'Ooty Lake'],
  },
  {
    name: 'Kanyakumari',
    tag: 'Coastal Gem',
    image: '/image copy 2.png',
    description: 'India\'s southernmost tip, where three seas meet. Watch sunrise and sunset over the same horizon and visit the Vivekananda Rock Memorial.',
    highlights: ['Vivekananda Rock', 'Thiruvalluvar Statue', 'Sunrise Point', 'Tsunami Park'],
  },
  {
    name: 'Coimbatore',
    tag: 'City & Gateway',
    image: '/image copy 3.png',
    description: 'The Manchester of South India, gateway to the Nilgiris. Explore Marudamalai Temple, the Adiyogi Shiva statue, and lively textile markets.',
    highlights: ['Marudamalai Temple', 'Adiyogi Shiva Statue', 'Siruvani Waterfalls', 'Textile Markets'],
  },
  {
    name: 'Kodaikanal',
    tag: 'Hill Station',
    image: '/image copy.png',
    description: 'The Princess of Palani Hills. Wander pine forests, cycle around the star-shaped lake, and watch mist roll over Pillar Rocks and Coaker\'s Walk.',
    highlights: ['Kodai Lake', 'Coaker\'s Walk', 'Pillar Rocks', 'Pine Forest'],
  },
  {
    name: 'Rameswaram',
    tag: 'Pilgrimage & Coast',
    image: '/image copy 5.png',
    description: 'One of India\'s holiest towns, framed by the sea. Walk the long carved corridors of Ramanathaswamy Temple and cross the iconic Pamban Bridge to reach it.',
    highlights: ['Ramanathaswamy Temple', 'Pamban Bridge', 'Dhanushkodi', 'Ariyaman Beach'],
  },
  {
    name: 'Madurai',
    tag: 'Temples & Heritage',
    image: '/image copy 4.png',
    description: 'A living city built around the magnificent Meenakshi Amman Temple, with a history of over 2,500 years of Tamil culture and trade.',
    highlights: ['Meenakshi Temple', 'Thirumalai Nayak Palace', 'Gandhi Museum', 'Bullock Cart Markets'],
  },
  {
    name: 'Yercaud',
    tag: 'Hill Station',
    image: '/image copy 6.png',
    description: 'A quiet hill retreat in the Shevaroys with orange groves, coffee plantations, and the emerald Yercaud Lake ringed by gardens.',
    highlights: ['Yercaud Lake', 'Lady\'s Seat', 'Kiliyur Falls', 'Coffee Estates'],
  },
]

function DistrictPlaceholder({ name }) {
  return (
    <div className="dest-image-placeholder" role="img" aria-label={`${name} photo coming soon`}>
      <span className="placeholder-initial">{name.charAt(0)}</span>
      <span className="placeholder-label">{name} · Photo coming soon</span>
    </div>
  )
}

export default function TamilNaduPage({ onBack }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <section className="section section-alt tn-districts-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Explore the Districts</span>
            <h2>Tamil Nadu — Where to Go</h2>
            <p className="section-sub">Handpicked districts across the state — hill escapes, temple towns, and coastal gems. Pick your next stop.</p>
          </div>
          <div className="tn-page-top">
            <button className="btn btn-ghost page-back" onClick={onBack}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
              Back to Destinations
            </button>
          </div>
          <div className="dest-grid">
            {districts.map((d) => (
              <TiltCard key={d.name} className="dest-card">
                <div className="dest-image">
                  {d.image ? (
                    <img src={d.image} alt={d.name} loading="lazy" />
                  ) : (
                    <DistrictPlaceholder name={d.name} />
                  )}
                  <span className="dest-tag">{d.tag}</span>
                </div>
                <div className="dest-body">
                  <h3>{d.name}</h3>
                  <p>{d.description}</p>
                  <div className="dest-highlights">
                    {d.highlights.map((h) => (
                      <span key={h} className="chip">{h}</span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
