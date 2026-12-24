import { useRef } from 'react'

export default function TiltCard({ children, className, onClick }) {
  const tiltRef = useRef(null)

  const handleMove = (e) => {
    const card = tiltRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const cx = e.clientX - rect.left
    const cy = e.clientY - rect.top
    const rotateY = ((cx / rect.width) - 0.5) * 18
    const rotateX = -((cy / rect.height) - 0.5) * 18
    card.style.setProperty('--tilt-x', `${rotateX}deg`)
    card.style.setProperty('--tilt-y', `${rotateY}deg`)
    card.style.setProperty('--glow-x', `${(cx / rect.width) * 100}%`)
    card.style.setProperty('--glow-y', `${(cy / rect.height) * 100}%`)
  }

  const handleEnter = () => {
    const card = tiltRef.current
    if (card) card.classList.add('tilt-active')
  }

  const handleLeave = () => {
    const card = tiltRef.current
    if (card) {
      card.classList.remove('tilt-active')
      card.style.setProperty('--tilt-x', '0deg')
      card.style.setProperty('--tilt-y', '0deg')
    }
  }

  return (
    <article
      ref={tiltRef}
      className={`tilt-card ${onClick ? 'clickable' : ''} ${className || ''}`}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={onClick}
    >
      {children}
    </article>
  )
}
