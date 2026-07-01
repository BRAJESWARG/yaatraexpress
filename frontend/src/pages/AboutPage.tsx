import { Link } from 'react-router-dom';
import { ShieldCheck, Eye, Heart, Leaf, ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { stats } from '@/data/content';

const values = [
  { icon: ShieldCheck, title: 'Safety first', body: 'Certified leaders, tested gear and conservative call-offs. We would rather turn back than take a risk.' },
  { icon: Eye, title: 'Radical transparency', body: 'Every cost, inclusion and difficulty rating is stated upfront. No fine print, ever.' },
  { icon: Heart, title: 'Adventure for all', body: 'From first-timers to seasoned mountaineers — we design trips that meet you where you are.' },
  { icon: Leaf, title: 'Leave no trace', body: 'We travel responsibly, support local economies and keep the wild, wild.' },
];

export default function AboutPage() {
  return (
    <div className="pt-28">
      {/* Intro */}
      <section className="container-px py-12">
        <Reveal>
          <span className="eyebrow">Our story</span>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            We started YaatraExpress to make adventure honest again.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-300">
            India's wild places are extraordinary — but booking them was a gamble of hidden costs, mystery operators
            and patchy safety. We set out to fix that: personally vetting every route, partner and price so explorers
            can simply say yes.
          </p>
        </Reveal>
      </section>

      {/* Founder */}
      <section className="container-px py-12">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=80"
                alt="Founder on a trek"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Founder's note</span>
            <blockquote className="mt-4 font-display text-2xl font-bold leading-snug text-white">
              "I have spent over a decade in the Himalaya. YaatraExpress is my promise that the magic I found out there
              should be safe, fair and open to everyone."
            </blockquote>
            <p className="mt-5 text-ink-300">
              Our mission is to democratise adventure travel — to take the world's most beautiful, demanding places and
              make them genuinely accessible without ever cutting a corner on safety or honesty.
            </p>
            <p className="mt-6 font-semibold text-white">Shrish Paul</p>
            <p className="text-sm text-ink-400">Founder, YaatraExpress</p>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="container-px py-12">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/5 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-ink-950/60 p-8 text-center">
              <p className="font-display text-4xl font-extrabold text-ember-400">{s.value}</p>
              <p className="mt-2 text-sm text-ink-300">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="container-px py-16">
        <SectionHeading eyebrow="What we stand for" title="The principles behind every trip" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="card h-full p-6">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-forest-500/10 text-forest-400">
                  <v.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-400">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-px pb-24">
        <Reveal>
          <div className="flex flex-col items-center gap-5 rounded-3xl border border-white/10 bg-gradient-to-br from-ember-500/15 to-forest-500/10 px-6 py-14 text-center">
            <h2 className="max-w-xl font-display text-3xl font-extrabold text-white">Ready when you are.</h2>
            <p className="max-w-md text-ink-300">Browse our vetted expeditions and find the one that calls to you.</p>
            <Link to="/experiences" className="btn-primary text-base">
              Explore adventures <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
