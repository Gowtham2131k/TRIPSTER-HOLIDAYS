import { useRef, type ReactNode, type MouseEvent, type KeyboardEvent } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export default function TiltCard({
  children,
  className = '',
  onClick,
  ariaLabel,
}: TiltCardProps) {
  const tiltRef = useRef<HTMLElement | null>(null);

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const card = tiltRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    const rotateY = (cx / rect.width - 0.5) * 14;
    const rotateX = -(cy / rect.height - 0.5) * 14;
    card.style.setProperty('--tilt-x', `${rotateX}deg`);
    card.style.setProperty('--tilt-y', `${rotateY}deg`);
    card.style.setProperty('--glow-x', `${(cx / rect.width) * 100}%`);
    card.style.setProperty('--glow-y', `${(cy / rect.height) * 100}%`);
  };

  const handleEnter = () => {
    tiltRef.current?.classList.add('tilt-active');
  };

  const handleLeave = () => {
    const card = tiltRef.current;
    if (!card) return;
    card.classList.remove('tilt-active');
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (!onClick) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <article
      ref={tiltRef}
      className={`tilt-card ${onClick ? 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161616]' : ''} ${className}`}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel}
    >
      {children}
    </article>
  );
}
