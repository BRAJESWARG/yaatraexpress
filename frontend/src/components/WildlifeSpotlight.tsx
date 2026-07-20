import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { fetchExperiences } from '@/lib/queries';
import { Reveal } from './Reveal';
import { wildlifeFeature } from '@/data/content';
import { formatINR } from '@/lib/format';

/** "Into the Wild" — the Sundarban Express wildlife sub-brand feature. */
export function WildlifeSpotlight() {
  const { data } = useQuery({
    queryKey: ['experiences', { category: 'wildlife' }],
    queryFn: () => fetchExperiences({ category: 'wildlife' }),
  });

  const sundarban = data?.[0];
  const w = wildlifeFeature;

  return (
    <section className="container-px py-20 sm:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        {/* Left — image + stats */}
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
            <img src={w.image} alt="Sundarbans mangroves" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {w.stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-white/15 bg-ink-950/50 p-3 text-center backdrop-blur">
                  <p className="font-display text-lg font-bold text-ember-300">{s.value}</p>
                  <p className="text-[11px] leading-tight text-ink-200">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Right — copy */}
        <Reveal delay={0.1}>
          <span className="eyebrow">Into the Wild · {w.eyebrow}</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">{w.title}</h2>
          <p className="mt-3 text-ink-300">{w.subtitle}</p>
          <p className="mt-4 leading-relaxed text-ink-400">{w.body}</p>

          <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {w.highlights.map((h) => (
              <span key={h} className="inline-flex items-center gap-2 text-sm text-ink-100">
                <Check className="h-4 w-4 shrink-0 text-forest-400" /> {h}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            {sundarban && (
              <div>
                <p className="text-xs text-ink-300">Starting from</p>
                <p className="font-display text-2xl font-extrabold text-white">
                  {formatINR(sundarban.price)} <span className="text-sm font-medium text-ink-300">/ person</span>
                </p>
              </div>
            )}
            <motion.div whileHover={{ x: 3 }}>
              <Link to={sundarban ? `/experiences/${sundarban.slug}` : '/experiences?category=wildlife'} className="btn-primary text-base">
                Visit Sundarban Express <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
