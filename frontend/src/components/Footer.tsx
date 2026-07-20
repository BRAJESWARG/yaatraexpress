import { Link } from 'react-router-dom';
import { Instagram, Facebook, MessageCircle, Mail, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { CONTACT_EMAIL, CONTACT_PHONE, whatsappLink } from '@/lib/constants';

const groups = [
  {
    title: 'Experiences',
    links: [
      { label: 'Wildlife & Safari', to: '/experiences?category=wildlife' },
      { label: 'Trekking & Hiking', to: '/experiences?category=trekking' },
      { label: 'River Rafting', to: '/experiences?category=rafting' },
      { label: 'Paragliding', to: '/experiences?category=paragliding' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About YaatraExpress', to: '/about' },
      { label: 'Blog', to: '/blog' },
      { label: 'Contact us', to: '/contact' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Service', to: '/terms' },
    ],
  },
];

const socials = [
  { Icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { Icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { Icon: MessageCircle, href: whatsappLink('Hi YaatraExpress!'), label: 'WhatsApp' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-950">
      <div className="container-px grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-400">
            Wildlife safaris. Mountain treks. Hidden destinations. All vetted. All transparent. All unforgettable.
          </p>
          <div className="mt-6 flex flex-col gap-2 text-sm text-ink-300">
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 hover:text-white">
              <Mail className="h-4 w-4 text-ember-400" /> {CONTACT_EMAIL}
            </a>
            <a href={`tel:${CONTACT_PHONE}`} className="inline-flex items-center gap-2 hover:text-white">
              <Phone className="h-4 w-4 text-ember-400" /> {CONTACT_PHONE}
            </a>
          </div>
          <div className="mt-6 flex gap-3">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-ink-300 transition hover:border-ember-400/50 hover:text-ember-300"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {groups.map((g) => (
          <div key={g.title}>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">{g.title}</h4>
            <ul className="mt-4 space-y-3">
              {g.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-ink-400 transition hover:text-ember-300">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Founder bio */}
      <div className="border-t border-white/10">
        <div className="container-px py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember-400">Our founder</p>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-ink-400">
            YaatraExpress was founded by <span className="font-semibold text-ink-200">Shrish Paul</span>, a passionate
            travel enthusiast with a deep love for India's diverse landscapes and adventure experiences. Driven by a
            belief that the best adventures should be accessible to everyone, Shrish built YaatraExpress to connect
            travellers with carefully vetted trekking, wildlife, rafting and paragliding experiences across India. From
            the snow-covered trails of Uttarakhand to the mangrove waterways of the Sundarbans, his mission is to make
            every journey safe, memorable and genuinely transformative.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-px flex flex-col items-center justify-between gap-3 py-6 text-xs text-ink-500 sm:flex-row">
          <p>© {new Date().getFullYear()} YaatraExpress. All rights reserved.</p>
          <p>Made with adventures in mind.</p>
        </div>
      </div>
    </footer>
  );
}
