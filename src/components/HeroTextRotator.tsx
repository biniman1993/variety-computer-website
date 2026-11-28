import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';

const texts = [
  'Professional IT equipment, office technology, networking, and business solutions built to keep your organization connected and productive.',
  'All Your Technology Needs, Quality Products and Reliable Solutions in One Place.',
  'Discover the Latest Computers and Laptops Designed for Productivity and Performance.',
  'Power Your Business with Reliable Networking Equipment and Advanced Connectivity Solutions.',
  'Explore Professional Printers, High-Performance Servers and Essential Office Equipment.',
  'Complete IT Solutions to Connect, Empower and Drive Your Business Forward.',
];

const VISIBLE_MS = 4200;
const TRANSITION_MS = 650;

export function HeroTextRotator() {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (leaving) {
        setIndex((prev) => (prev + 1) % texts.length);
        setLeaving(false);
      } else {
        setLeaving(true);
      }
    }, leaving ? TRANSITION_MS : VISIBLE_MS);

    return () => window.clearTimeout(timer);
  }, [index, leaving]);

  const words = texts[index].split(' ');

  return (
    <div className="hero-text-rotator mx-auto mt-5 w-full max-w-[760px] text-center">
      <p
        key={index}
        className={`hero-subtitle-line ${leaving ? 'out' : ''} text-[17px] font-normal leading-8 text-white/95 sm:text-[20px] sm:leading-9`}
      >
        <span className="sr-only">{texts[index]}</span>
        <span aria-hidden="true">
          {words.map((word, wordIndex) => (
            <span key={`${index}-${wordIndex}`}>
              <span
                className="hero-subtitle-word"
                style={{
                  '--word-in-delay': `${wordIndex * 24}ms`,
                  '--word-out-delay': `${(words.length - wordIndex) * 12}ms`,
                } as CSSProperties}
              >
                {word}
              </span>
              {wordIndex < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </span>
      </p>
    </div>
  );
}
