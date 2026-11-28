import { useEffect, useState } from 'react';

const headlines = [
  { before: 'Empowering Your Business with ', highlight: 'Next-Generation Technology.' },
  { before: 'Your Trusted Partner for ', highlight: 'Enterprise IT Infrastructure.' },
  { before: 'Technology That Drives ', highlight: 'Your Business Forward.' },
  { before: 'Complete IT Solutions to ', highlight: 'Connect, Secure, and Scale.' },
  { before: 'Elevate Your Operations with ', highlight: 'Premium Tech Solutions.' },
  { before: 'Powering Ethiopia’s Leading Organizations with ', highlight: 'Reliable IT.' },
];

const DISPLAY_MS = 5600;
const TRANSITION_MS = 550;

export function HeroHeadlineRotator() {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (leaving) {
        setIndex((current) => (current + 1) % headlines.length);
        setLeaving(false);
      } else {
        setLeaving(true);
      }
    }, leaving ? TRANSITION_MS : DISPLAY_MS);

    return () => window.clearTimeout(timer);
  }, [index, leaving]);

  const headline = headlines[index];

  return (
    <div className="hero-headline-stage hero-enter hero-enter-2" aria-live="polite" aria-atomic="true">
      <h1
        key={index}
        className={`hero-headline-line max-w-[1000px] text-[40px] font-extrabold leading-[1.05] tracking-[-0.04em] text-white sm:text-[56px] md:text-[68px] lg:text-[76px]${leaving ? ' out' : ''}`}
      >
        {headline.before}
        <span className="bg-gradient-to-r from-[#ff4500] to-[#ff8c00] bg-clip-text text-transparent">{headline.highlight}</span>
      </h1>
    </div>
  );
}
