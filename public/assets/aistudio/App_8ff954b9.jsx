import { useState, useEffect } from 'react'
import './App.css'
import TamilNaduPage from './TamilNaduPage'
import KeralaPage from './KeralaPage'
import KarnatakaPage from './KarnatakaPage'
import GoaPage from './GoaPage'
import TiltCard from './TiltCard'

const socials = [
  { name: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  { name: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
  { name: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
  { name: 'YouTube', href: 'https://youtube.com', icon: 'youtube' },
]

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Transport', href: '#transport' },
  { label: 'Contact', href: '#contact' },
]

function SocialIcon({ name }) {
  const paths = {
    instagram: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
    facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
    twitter: <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />,
    youtube: (
      <>
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </>
    ),
  }

  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); handleNav('#home') }}>
          <img className="brand-logo" src="/tripster-logo.svg" alt="Tripster Holidays" />
        </a>

        <nav className={`nav-desktop ${menuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => { e.preventDefault(); handleNav(link.href) }}>
              {link.label}
            </a>
          ))}
        </nav>

        <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></> : <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>}
          </svg>
        </button>
      </div>
      {menuOpen && (
        <nav className="nav-mobile">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => { e.preventDefault(); handleNav(link.href) }}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg" style={{ backgroundImage: "url(https://images.pexels.com/photos/17000396/pexels-photo-17000396.jpeg?auto=compress&cs=tinysrgb&w=1920)" }} />
      <div className="hero-overlay" />
      <div className="container hero-content">
        <span className="hero-badge">Your South India Travel Partner</span>
        <h1>TRIPSTER<br /><span className="hero-highlight">HOLIDAYS</span></h1>
        <p>From ancient temples in Tamil Nadu to serene backwaters in Kerala, majestic ruins in Karnataka, and sun-kissed beaches in Goa — Tripster Holidays curates unforgettable journeys across four vibrant states.</p>
        <div className="hero-actions">
          <a href="#destinations" className="btn btn-primary" onClick={(e) => { e.preventDefault(); document.querySelector('#destinations').scrollIntoView({ behavior: 'smooth' }) }}>
            Explore Destinations
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
          </a>
          <a href="#transport" className="btn btn-ghost" onClick={(e) => { e.preventDefault(); document.querySelector('#transport').scrollIntoView({ behavior: 'smooth' }) }}>
            View Transport Options
          </a>
        </div>
        <div className="hero-stats">
          <div className="hero-stat"><span className="stat-num">4</span><span className="stat-label">States Covered</span></div>
          <div className="hero-stat"><span className="stat-num">12+</span><span className="stat-label">Destinations</span></div>
          <div className="hero-stat"><span className="stat-num">10K+</span><span className="stat-label">Happy Travellers</span></div>
        </div>
      </div>
    </section>
  )
}

const destinations = [
  {
    state: 'Tamil Nadu',
    tag: 'Temples & Heritage',
    image: 'https://images.pexels.com/photos/37678479/pexels-photo-37678479.jpeg?auto=compress&cs=tinysrgb&w=940',
    description: 'Home to towering gopurams and Dravidian architecture. Visit the Meenakshi Temple in Madurai, the shore temples of Mahabalipuram, and the bustling streets of Chennai.',
    highlights: ['Madurai', 'Mahabalipuram', 'Chennai', 'Ooty'],
  },
  {
    state: 'Kerala',
    tag: 'Backwaters & Nature',
    image: 'https://images.pexels.com/photos/34588372/pexels-photo-34588372.jpeg?auto=compress&cs=tinysrgb&w=940',
    description: 'Cruise the tranquil backwaters on a traditional houseboat, walk through emerald tea gardens in Munnar, and unwind on the golden beaches of Kovalam.',
    highlights: ['Alleppey', 'Munnar', 'Kovalam', 'Thekkady'],
  },
  {
    state: 'Karnataka',
    tag: 'Ruins & Wilderness',
    image: 'https://images.pexels.com/photos/38605003/pexels-photo-38605003.jpeg?auto=compress&cs=tinysrgb&w=940',
    description: 'Explore the UNESCO ruins of Hampi, the palaces of Mysore, and the misty hills of Coorg. Karnataka blends history, nature, and modern energy in Bangalore.',
    highlights: ['Hampi', 'Mysore', 'Coorg', 'Bangalore'],
  },
  {
    state: 'Goa',
    tag: 'Beaches & Sunsets',
    image: 'https://images.pexels.com/photos/28520254/pexels-photo-28520254.jpeg?auto=compress&cs=tinysrgb&w=940',
    description: "Portuguese charm meets tropical paradise. Relax on palm-fringed beaches, explore Old Goa's basilicas, and dance the night away at beach shacks.",
    highlights: ['Baga Beach', 'Old Goa', 'Anjuna', 'Dudhsagar Falls'],
  },
  {
    state: 'Dandeli',
    tag: 'Wildlife & Rapids',
    image: 'https://images.pexels.com/photos/18759469/pexels-photo-18759469.jpeg?auto=compress&cs=tinysrgb&w=940',
    description: 'Tucked deep in the Western Ghats, Dandeli is a haven for thrill-seekers. Raft the Kali River rapids, spot wildlife in the reserve forest, and camp under a canopy of stars.',
    highlights: ['Kali River Rafting', 'Dandeli Wildlife Sanctuary', 'Syntheri Rocks', 'Jungle Camping'],
  },
  {
    state: 'Gokarna',
    tag: 'Beaches & Sunsets',
    image: 'https://images.pexels.com/photos/17344039/pexels-photo-17344039.jpeg?auto=compress&cs=tinysrgb&w=940',
    description: 'A laid-back coastal town where the Western Ghats meet the Arabian Sea. Trek between hidden coves, watch the sun dip below the horizon at Kudle Beach, and visit the ancient Mahabaleshwara Temple.',
    highlights: ['Kudle Beach', 'Om Beach', 'Mahabaleshwara Temple', 'Half Moon Beach'],
  },
  {
    state: 'Udupi',
    tag: 'Temples & Coastline',
    image: 'https://images.pexels.com/photos/7874163/pexels-photo-7874163.jpeg?auto=compress&cs=tinysrgb&w=940',
    description: 'Famous for its Krishna Temple and legendary vegetarian cuisine, Udupi also offers serene beaches and island getaways. Paddle in the turquoise waters of Malpe and ride a boat to St. Mary\'s Islands.',
    highlights: ['Sri Krishna Temple', 'Malpe Beach', 'St. Mary\'s Islands', 'Kaup Beach'],
  },
]

function Destinations({ onSelectState }) {
  return (
    <section id="destinations" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Where to Go</span>
          <h2>Popular Destinations</h2>
          <p className="section-sub">Four states plus hidden coastal and wilderness gems, endless adventures. Choose your next escape from our handpicked South Indian favourites.</p>
        </div>
        <div className="dest-grid">
          {destinations.map((d) => (
            <TiltCard
              key={d.state}
              className="dest-card"
              onClick={onSelectState ? () => onSelectState(d.state) : undefined}
            >
              <div className="dest-image">
                <img src={d.image} alt={d.state} loading="lazy" />
                <span className="dest-tag">{d.tag}</span>
              </div>
              <div className="dest-body">
                <h3>{d.state}</h3>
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
        <p className="dest-hint">Tip: tap a state card to explore more destinations.</p>
      </div>
    </section>
  )
}

const transportModes = [
  {
    mode: 'Tourist Bus',
    icon: 'bus',
    image: '/A59B5460-51F2-4D8B-8123-CD8605CF7888.PNG',
    desc: 'Air-conditioned Volvo and Mercedes coaches with reclining seats, onboard entertainment, and refreshment service on long-haul intercity routes.',
    features: ['AC recliner seats', 'Onboard Wi-Fi', 'Charging ports', 'Refreshment service'],
  },
  {
    mode: 'Railway',
    icon: 'train',
    image: 'https://images.pexels.com/photos/37414659/pexels-photo-37414659.jpeg?auto=compress&cs=tinysrgb&w=940',
    desc: 'Scenic train journeys through the Western Ghats and coastal routes. Choose from sleeper, 3AC, and 2AC classes with pantry car meals.',
    features: ['Panoramic views', 'Pantry car meals', 'Multiple classes', 'Eco-friendly travel'],
  },
  {
    mode: 'Air Travel',
    icon: 'plane',
    image: 'https://images.pexels.com/photos/5410501/pexels-photo-5410501.jpeg?auto=compress&cs=tinysrgb&w=940',
    desc: 'Quick domestic flights connecting Chennai, Bangalore, Kochi, and Goa. Perfect for travellers who want to maximise time at each destination.',
    features: ['1-hour city hops', 'Major airports', 'Time-saving', 'Baggage included'],
  },
]

function TransportIcon({ name }) {
  const icons = {
    bus: <><rect x="2" y="3" width="20" height="16" rx="2" /><path d="M2 11h20M6 19v2M18 19v2" /><circle cx="7" cy="16" r="1" /><circle cx="17" cy="16" r="1" /></>,
    train: <><rect x="4" y="3" width="16" height="16" rx="2" /><path d="M4 11h16M8 19l-2 3M16 19l2 3" /><circle cx="8.5" cy="15" r="1" /><circle cx="15.5" cy="15" r="1" /></>,
    plane: <path d="M17.8 19.2 16 11l3.5-3.5a2.12 2.12 0 0 0-3-3L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />,
  }
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  )
}

function Transport() {
  return (
    <section id="transport" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">How You Travel</span>
          <h2>Transport Modes</h2>
          <p className="section-sub">Comfortable, reliable journeys across South India. Pick the mode that suits your pace and budget.</p>
        </div>
        <div className="transport-grid">
          {transportModes.map((t) => (
            <article key={t.mode} className="transport-card">
              <div className="transport-image">
                <img src={t.image} alt={t.mode} loading="lazy" />
              </div>
              <div className="transport-body">
                <div className="transport-head">
                  <span className="transport-icon"><TransportIcon name={t.icon} /></span>
                  <h3>{t.mode}</h3>
                </div>
                <p>{t.desc}</p>
                <ul className="transport-features">
                  {t.features.map((f) => (
                    <li key={f}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-box">
          <div className="cta-text">
            <h2>Ready for Your South India Adventure?</h2>
            <p>Let Tripster Holidays craft your perfect itinerary across Tamil Nadu, Kerala, Karnataka, and Goa. Contact us today and start packing.</p>
          </div>
          <a href="#contact" className="btn btn-light" onClick={(e) => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }) }}>
            Get in Touch
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
          </a>
        </div>
      </div>
    </section>
  )
}

function TravelAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    { from: 'assistant', text: 'Welcome to Tripster Holidays. I can help you choose a destination, transport, or travel plan across South India.' },
  ])

  const getReply = (question) => {
    const prompt = question.toLowerCase()
    if (prompt.includes('kerala') || prompt.includes('backwater')) {
      return 'Kerala is perfect for a relaxed escape. Consider Alleppey houseboats, Munnar tea gardens, and Kovalam beaches.'
    }
    if (prompt.includes('dandeli') || prompt.includes('rafting') || prompt.includes('wildlife')) {
      return 'Dandeli is an adventure lover\'s paradise. Go white-water rafting on the Kali River, explore the wildlife sanctuary, and camp in the Western Ghats forest.'
    }
    if (prompt.includes('gokarna')) {
      return 'Gokarna is a peaceful beach town with stunning sunsets. Trek between Om Beach, Kudle Beach, and Half Moon Beach, and visit the Mahabaleshwara Temple.'
    }
    if (prompt.includes('udupi')) {
      return 'Udupi is known for its Krishna Temple and delicious vegetarian food. Relax at Malpe Beach, take a boat to St. Mary\'s Islands, and enjoy the coastal vibe.'
    }
    if (prompt.includes('goa') || prompt.includes('beach')) {
      return 'For beaches and sunsets, Goa is a great choice. Explore Baga, Anjuna, Old Goa, and Dudhsagar Falls.'
    }
    if (prompt.includes('tamil') || prompt.includes('temple') || prompt.includes('madurai')) {
      return 'Tamil Nadu is ideal for temples and heritage. Start with Madurai, Mahabalipuram, Chennai, and Ooty.'
    }
    if (prompt.includes('karnataka') || prompt.includes('hampi') || prompt.includes('coorg')) {
      return 'Karnataka blends history and nature, with Hampi ruins, Mysore palaces, Coorg hills, and Bangalore.'
    }
    if (prompt.includes('bus') || prompt.includes('transport')) {
      return 'Our tourist buses are a comfortable choice for scenic routes, while trains and flights help you cover longer distances quickly.'
    }
    return 'I can help with South India destinations, tourist buses, rail travel, flights, and itinerary ideas. What would you like to explore?'
  }

  const sendMessage = (message = input) => {
    const trimmedMessage = message.trim()
    if (!trimmedMessage) return
    setMessages((current) => [
      ...current,
      { from: 'user', text: trimmedMessage },
      { from: 'assistant', text: getReply(trimmedMessage) },
    ])
    setInput('')
  }

  return (
    <div className={`assistant-widget ${isOpen ? 'is-open' : ''}`}>
      {isOpen && (
        <div className="assistant-panel" role="dialog" aria-label="Tripster travel assistant">
          <div className="assistant-header">
            <div>
              <span className="assistant-kicker">Tripster Concierge</span>
              <h2>Plan your journey</h2>
            </div>
            <button className="assistant-close" onClick={() => setIsOpen(false)} aria-label="Close travel assistant">×</button>
          </div>
          <div className="assistant-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div key={`${message.from}-${index}`} className={`assistant-message ${message.from}`}>
                {message.text}
              </div>
            ))}
          </div>
          <div className="assistant-prompts">
            {['Best place for beaches?', 'Tell me about Kerala', 'Which bus should I choose?'].map((prompt) => (
              <button key={prompt} onClick={() => sendMessage(prompt)}>{prompt}</button>
            ))}
          </div>
          <form className="assistant-form" onSubmit={(event) => { event.preventDefault(); sendMessage() }}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about your trip" aria-label="Ask about your trip" />
            <button type="submit" aria-label="Send message">Send</button>
          </form>
        </div>
      )}
      <button className="assistant-launcher" onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? 'Close travel assistant' : 'Open travel assistant'}>
        <span className="assistant-orb">T</span>
        <span className="assistant-launcher-copy"><strong>Ask Tripster</strong><small>Travel assistant</small></span>
      </button>
    </div>
  )
}

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#home" className="logo logo-light">
            <img className="brand-logo" src="/tripster-logo.svg" alt="Tripster Holidays" />
          </a>
          <p className="footer-tagline">Your trusted partner for exploring the beauty, culture, and flavours of South India.</p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}><a href={l.href} onClick={(e) => { e.preventDefault(); document.querySelector(l.href).scrollIntoView({ behavior: 'smooth' }) }}>{l.label}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Destinations</h4>
          <ul>
            <li><a href="#destinations" onClick={(e) => { e.preventDefault(); document.querySelector('#destinations').scrollIntoView({ behavior: 'smooth' }) }}>Tamil Nadu</a></li>
            <li><a href="#destinations" onClick={(e) => { e.preventDefault(); document.querySelector('#destinations').scrollIntoView({ behavior: 'smooth' }) }}>Kerala</a></li>
            <li><a href="#destinations" onClick={(e) => { e.preventDefault(); document.querySelector('#destinations').scrollIntoView({ behavior: 'smooth' }) }}>Karnataka</a></li>
            <li><a href="#destinations" onClick={(e) => { e.preventDefault(); document.querySelector('#destinations').scrollIntoView({ behavior: 'smooth' }) }}>Goa</a></li>
            <li><a href="#destinations" onClick={(e) => { e.preventDefault(); document.querySelector('#destinations').scrollIntoView({ behavior: 'smooth' }) }}>Dandeli</a></li>
            <li><a href="#destinations" onClick={(e) => { e.preventDefault(); document.querySelector('#destinations').scrollIntoView({ behavior: 'smooth' }) }}>Gokarna</a></li>
            <li><a href="#destinations" onClick={(e) => { e.preventDefault(); document.querySelector('#destinations').scrollIntoView({ behavior: 'smooth' }) }}>Udupi</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Follow Us</h4>
          <div className="footer-socials">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="social-link" aria-label={s.name}>
                <SocialIcon name={s.icon} />
              </a>
            ))}
          </div>
          <p className="footer-contact">tripsterholidays@gmail.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>© 2026 Tripster Holidays. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [selectedState, setSelectedState] = useState(null)

  const handleSelectState = (state) => {
    if (state === 'Tamil Nadu' || state === 'Kerala' || state === 'Karnataka' || state === 'Goa') {
      setSelectedState(state)
      window.scrollTo(0, 0)
    }
  }

  const handleBackToHome = () => {
    setSelectedState(null)
    window.scrollTo(0, 0)
  }

  if (selectedState === 'Tamil Nadu' || selectedState === 'Kerala' || selectedState === 'Karnataka' || selectedState === 'Goa') {
    return (
      <>
        <Header />
        <main>
          {selectedState === 'Tamil Nadu' ? (
            <TamilNaduPage onBack={handleBackToHome} />
          ) : selectedState === 'Kerala' ? (
            <KeralaPage onBack={handleBackToHome} />
          ) : selectedState === 'Karnataka' ? (
            <KarnatakaPage onBack={handleBackToHome} />
          ) : (
            <GoaPage onBack={handleBackToHome} />
          )}
        </main>
        <Footer />
        <TravelAssistant />
      </>
    )
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Destinations onSelectState={handleSelectState} />
        <Transport />
        <CTA />
      </main>
      <Footer />
      <TravelAssistant />
    </>
  )
}
