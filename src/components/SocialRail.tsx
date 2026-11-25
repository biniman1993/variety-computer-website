import { Facebook, Instagram, Music2, Send } from 'lucide-react';

const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/varietycomputerplc', icon: Facebook, fill: true },
  { label: 'WhatsApp', href: 'https://wa.me/251911145127', icon: WhatsAppIcon },
  { label: 'TikTok', href: 'https://www.tiktok.com/@varietycomputerplc', icon: Music2 },
  { label: 'Telegram', href: 'https://t.me/varietycomputerplc', icon: Send },
  { label: 'Instagram', href: 'https://www.instagram.com/varietycomputerplc', icon: Instagram },
];

export function SocialRail() {
  return (
    <aside className="absolute bottom-7 left-6 z-10 hidden flex-col gap-5 text-white sm:flex lg:left-10" aria-label="Social media links">
      {socials.map(({ label, icon: Icon, href, fill }) => (
        <a key={label} href={href} aria-label={label} title={label} target="_blank" rel="noreferrer" className="transition-all hover:-translate-y-1 hover:text-[#f20d13]">
          <Icon size={23} strokeWidth={2.2} fill={fill ? 'currentColor' : 'none'} />
        </a>
      ))}
    </aside>
  );
}

export function WhatsAppIcon({ size = 24, strokeWidth = 2 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.3-4.7A8.5 8.5 0 1 1 20.5 11.8Z" />
      <path d="M8.5 8.1c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.8 1.9c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .7.6 1 1.4 1.8 2.4 2.4.3.2.5.2.7 0l.8-.9c.2-.2.4-.3.7-.2l1.8.9c.3.1.4.3.4.5 0 .4-.2 1.1-.7 1.5-.5.5-1.2.7-2 .5-1.1-.3-2.4-.9-3.8-2.2-1.2-1.1-2.1-2.4-2.4-3.4-.3-.9-.1-1.7.3-2.3Z" />
    </svg>
  );
}

