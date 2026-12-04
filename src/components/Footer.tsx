import { useState, type FormEvent } from 'react';
import { CalendarDays, Clock3, Facebook, Instagram, Mail, MapPin, Music2, Phone, Send } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { WhatsAppIcon } from './SocialRail';
import { ABOUT_HASH, CONTACT_HASH } from '@/lib/routes';
import { COMPANY } from '@/lib/company';
import thinClientImage from '@/assets/about images/Comment choisir le protocole approprié pour un client léger _.jpeg';

const quickLinks = [
  ['Home', '#home'],
  ['Products', '#products-range'],
  ['About Us', ABOUT_HASH],
  ['Blog', '#blog'],
  ['Contact', CONTACT_HASH],
];

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer id="contact" className="site-footer relative overflow-hidden">
      <img
        src={thinClientImage}
        alt=""
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(3,3,3,0.9)_0%,rgba(3,3,3,0.76)_50%,rgba(3,3,3,0.9)_100%)]" />
      <div className="relative z-10 mx-auto grid max-w-[1320px] gap-12 px-6 py-14 sm:px-10 lg:grid-cols-[1.1fr_0.8fr_0.9fr_1fr] lg:gap-10 lg:px-12 lg:py-16">
        <div>
          <BrandMark />
          <p className="mt-5 max-w-[330px] text-[13px] leading-6 text-[#c0cbd7]">Your Trusted IT Partner for Computers, Office Technology, Networking and Business Solutions.</p>
          <form className="footer-subscribe mt-5" onSubmit={handleSubmit}>
            <div className="footer-email-field">
              <Mail size={17} className="shrink-0 text-[#ff4500]" />
              <input type="email" placeholder="Your Email Address" aria-label="Your Email Address" required />
            </div>
            <button type="submit" className="footer-subscribe-button">{subscribed ? 'Subscribed' : 'Subscribe'} <Send size={16} /></button>
          </form>
          {subscribed && <p className="mt-3 text-[12px] text-[#ffffff]">Thank you. You are on the list.</p>}
        </div>

        <div>
          <h2 className="footer-heading">Quick Links</h2>
          <nav className="mt-5 grid gap-3" aria-label="Footer navigation">
            {quickLinks.map(([label, href]) => (
              <a key={label} href={href} className="footer-link"><span className="footer-link-icon">{label === 'Blog' ? <Mail size={15} /> : <Send size={15} />}</span>{label}</a>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="footer-heading">Opening Hours</h2>
          <div className="mt-5 grid gap-4 text-[13px] text-[#c0cbd7]">
            <p className="footer-detail"><Clock3 size={19} /><span><strong>Monday – Friday</strong><br />08:00 AM – 05:30 PM</span></p>
            <p className="footer-detail"><Clock3 size={19} /><span><strong>Saturday</strong><br />09:00 AM – 01:00 PM</span></p>
            <p className="footer-detail"><CalendarDays size={19} /><span><strong>Sunday</strong><br />Closed</span></p>
          </div>
        </div>

        <div>
          <h2 className="footer-heading">Contact Info</h2>
          <div className="mt-5 grid gap-4 text-[13px] leading-5 text-[#c0cbd7]">
            <p className="footer-detail"><MapPin size={19} /><a className="footer-contact-link" href={COMPANY.mapsUrl} target="_blank" rel="noreferrer">{COMPANY.shopAddress}</a></p>
            <p className="footer-detail"><Phone size={18} /><span><a className="footer-contact-link gradient-contact-detail" href="tel:+251911145127">+251 911 145 127</a>&nbsp; | &nbsp;<a className="footer-contact-link gradient-contact-detail" href="tel:+251966269151">+251966269151</a></span></p>
            <p className="footer-detail"><Mail size={18} /><a className="footer-contact-link gradient-contact-detail" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
          </div>
          <div className="mt-5 flex gap-3">
            {[
              { label: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/varietycomputerplc' },
              { label: 'WhatsApp', icon: WhatsAppIcon, href: 'https://wa.me/251911145127' },
              { label: 'TikTok', icon: Music2, href: 'https://www.tiktok.com/@varietycomputerplc' },
              { label: 'Telegram', icon: Send, href: 'https://t.me/varietycomputerplc' },
              { label: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/varietycomputerplc' },
            ].map(({ label, icon: Icon, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="footer-social" aria-label={label} title={label}><Icon size={17} /></a>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom relative z-10">
        <p>© 2025 Variety Computer PLC. All Rights Reserved.</p>
        <span>Technology for a Better Tomorrow</span>
      </div>
    </footer>
  );
}
