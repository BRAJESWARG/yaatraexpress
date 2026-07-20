import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, MapPin, Mountain } from 'lucide-react';
import type { Experience } from '@/types';
import { formatINR, categoryShort, discountPercent } from '@/lib/format';
import { Stars } from './Stars';

export function ExperienceCard({ exp }: { exp: Experience }) {
  const off = discountPercent(exp.price, exp.originalPrice);
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="card group overflow-hidden shadow-card"
    >
      <Link to={`/experiences/${exp.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={exp.heroImage}
            alt={exp.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />

          {/* Marketing badge (falls back to category) */}
          <span className="absolute left-4 top-4 chip bg-ink-950/70 backdrop-blur">
            {exp.badge ? (
              <span className="font-semibold text-white">{exp.badge}</span>
            ) : (
              <>
                <Mountain className="h-3 w-3 text-ember-400" />
                <span className="capitalize">{categoryShort[exp.category]}</span>
              </>
            )}
          </span>

          {/* Discount pill or difficulty */}
          {off > 0 ? (
            <span className="absolute right-4 top-4 rounded-full bg-forest-500 px-3 py-1 text-xs font-bold text-white shadow-glow">
              {off}% OFF
            </span>
          ) : (
            <span className="absolute right-4 top-4 rounded-full bg-ember-500 px-3 py-1 text-xs font-bold text-white shadow-glow">
              {exp.difficulty}
            </span>
          )}

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <Stars rating={exp.rating} count={exp.reviewCount} className="text-sm" />
          </div>
        </div>

        <div className="p-5">
          <h3 className="font-display text-lg font-bold leading-snug text-white transition group-hover:text-ember-300">
            {exp.title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-300">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-ember-400" /> {exp.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-ember-400" /> {exp.durationDays}{' '}
              {exp.durationDays === 1 ? 'day' : 'days'}
            </span>
          </div>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-400">{exp.shortDescription}</p>

          <div className="mt-4 flex items-end justify-between border-t border-white/5 pt-4">
            <div>
              <span className="text-xs text-ink-400">from</span>
              <p className="flex items-center gap-2">
                {off > 0 && (
                  <span className="text-sm font-medium text-ink-500 line-through">{formatINR(exp.originalPrice)}</span>
                )}
                <span className="font-display text-xl font-bold text-white">{formatINR(exp.price)}</span>
              </p>
              <span className="text-xs text-ink-400">per person</span>
            </div>
            <span className="btn-primary !px-5 !py-2.5 text-xs">View trip</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
