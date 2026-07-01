import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flame, CalendarDays, MountainSnow, Gauge, Sun, Check, ArrowRight } from 'lucide-react';
import type { Experience } from '@/types';
import { Reveal } from './Reveal';
import { formatINR } from '@/lib/format';

export function TrendingSpotlight({ exp }: { exp: Experience }) {
  const nights = Math.max(exp.durationDays - 1, 0);
  const facts = [
    { icon: CalendarDays, value: `${exp.durationDays}D / ${nights}N`, label: 'Trek Duration' },
    { icon: MountainSnow, value: exp.maxAltitude || exp.region || '—', label: 'Max Altitude' },
    { icon: Gauge, value: exp.difficulty, label: 'Difficulty' },
    { icon: Sun, value: exp.bestSeason || '—', label: 'Best Season' },
  ];
  const highlights = exp.highlights.slice(0, 4);

  return (
    <section className="container-px py-20 sm:py-28">
      {/* Heading */}
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="eyebrow justify-center">
            <Flame className="h-3.5 w-3.5 text-ember-400" /> Most trending right now
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            The Trek Everyone's Talking About This Summer
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-300 sm:text-lg">{exp.shortDescription}</p>
        </Reveal>
      </div>

      {/* Spotlight card */}
      <Reveal delay={0.1}>
        <div className="relative mt-12 overflow-hidden rounded-[2rem] border border-white/10 shadow-card">
          <img src={exp.heroImage} alt={exp.title} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950/95 via-ink-950/75 to-ink-950/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />

          <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10">
            {/* Left — copy */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-ember-400/40 bg-ember-500/15 px-4 py-1.5 text-xs font-semibold text-ember-200">
                <Flame className="h-3.5 w-3.5" /> Trending This Season
              </span>

              <h3 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl">
                {exp.title}
                {exp.subtitle && (
                  <span className="mt-1 block bg-gradient-to-r from-ember-400 to-ember-600 bg-clip-text text-transparent">
                    {exp.subtitle}
                  </span>
                )}
              </h3>

              <p className="mt-4 max-w-xl leading-relaxed text-ink-200">{exp.description}</p>

              {highlights.length > 0 && (
                <div className="mt-6 grid max-w-xl gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {highlights.map((h) => (
                    <span key={h} className="inline-flex items-start gap-2 text-sm text-ink-100">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-ember-400" /> {h}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <div>
                  <p className="text-xs text-ink-300">Starting from</p>
                  <p className="font-display text-2xl font-extrabold text-white">
                    {formatINR(exp.price)} <span className="text-sm font-medium text-ink-300">/ person</span>
                  </p>
                </div>
                <Link to={`/experiences/${exp.slug}`} className="btn-primary text-base">
                  View Trek Details <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right — fact tiles */}
            <div className="grid grid-cols-2 gap-4">
              {facts.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.5 }}
                  className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md"
                >
                  <f.icon className="h-6 w-6 text-ember-300" />
                  <p className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">{f.value}</p>
                  <p className="mt-1 text-xs text-ink-200">{f.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
