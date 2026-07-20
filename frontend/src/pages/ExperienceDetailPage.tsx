import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  MapPin,
  Clock,
  Users,
  CalendarRange,
  Mountain,
  Check,
  X as XIcon,
  ArrowLeft,
  MessageCircle,
} from 'lucide-react';
import { fetchExperience } from '@/lib/queries';
import { Loader, EmptyState } from '@/components/Loader';
import { Stars } from '@/components/Stars';
import { Reveal } from '@/components/Reveal';
import { BookingModal } from '@/components/BookingModal';
import { formatINR, categoryLabels, discountPercent } from '@/lib/format';
import { whatsappLink } from '@/lib/constants';

export default function ExperienceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [showBooking, setShowBooking] = useState(false);

  const { data: exp, isLoading, isError } = useQuery({
    queryKey: ['experience', slug],
    queryFn: () => fetchExperience(slug!),
    enabled: !!slug,
  });

  if (isLoading) return <div className="pt-28"><Loader label="Loading expedition…" /></div>;
  if (isError || !exp)
    return (
      <div className="container-px pt-36 pb-24">
        <EmptyState title="Experience not found" subtitle="It may have been removed or the link is incorrect." />
        <div className="mt-6 text-center">
          <Link to="/experiences" className="btn-ghost">Back to all adventures</Link>
        </div>
      </div>
    );

  const facts = [
    { icon: Clock, label: 'Duration', value: `${exp.durationDays} ${exp.durationDays === 1 ? 'day' : 'days'}` },
    { icon: Mountain, label: 'Difficulty', value: exp.difficulty },
    { icon: CalendarRange, label: 'Best season', value: exp.bestSeason || '—' },
    { icon: Users, label: 'Group size', value: exp.groupSize || '—' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[460px] overflow-hidden">
        <img src={exp.heroImage} alt={exp.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="container-px relative flex h-full flex-col justify-end pb-12">
          <Reveal>
            <Link to="/experiences" className="chip mb-5 w-fit hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" /> All adventures
            </Link>
            <span className="chip mb-3 w-fit bg-ember-500/20 capitalize text-ember-200">
              {categoryLabels[exp.category]}
            </span>
            <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              {exp.title}
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-ink-200">{exp.subtitle}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-200">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-ember-400" /> {exp.location}
              </span>
              <Stars rating={exp.rating} count={exp.reviewCount} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-px py-14">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          {/* Main column */}
          <div>
            {/* Quick facts */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label} className="card p-4">
                  <f.icon className="h-5 w-5 text-ember-400" />
                  <p className="mt-3 text-xs uppercase tracking-wide text-ink-400">{f.label}</p>
                  <p className="font-semibold text-white">{f.value}</p>
                </div>
              ))}
            </div>

            {/* Overview */}
            <div className="mt-10">
              <h2 className="font-display text-2xl font-bold text-white">The experience</h2>
              <p className="mt-4 leading-relaxed text-ink-300">{exp.description}</p>
            </div>

            {/* Highlights */}
            {exp.highlights.length > 0 && (
              <div className="mt-10">
                <h2 className="font-display text-2xl font-bold text-white">Highlights</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {exp.highlights.map((h) => (
                    <div key={h} className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/5 p-4">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-forest-400" />
                      <span className="text-sm text-ink-200">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Itinerary */}
            {exp.itinerary.length > 0 && (
              <div className="mt-10">
                <h2 className="font-display text-2xl font-bold text-white">Day-by-day itinerary</h2>
                <ol className="mt-6 space-y-4 border-l border-white/10 pl-6">
                  {exp.itinerary.map((d) => (
                    <li key={d.day} className="relative">
                      <span className="absolute -left-[31px] grid h-6 w-6 place-items-center rounded-full bg-ember-500 text-xs font-bold text-white">
                        {d.day}
                      </span>
                      <h3 className="font-semibold text-white">{d.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-400">{d.description}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Inclusions / exclusions */}
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {exp.inclusions.length > 0 && (
                <div className="card p-6">
                  <h3 className="font-display text-lg font-bold text-white">What's included</h3>
                  <ul className="mt-4 space-y-2.5">
                    {exp.inclusions.map((i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-ink-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-400" /> {i}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {exp.exclusions.length > 0 && (
                <div className="card p-6">
                  <h3 className="font-display text-lg font-bold text-white">Not included</h3>
                  <ul className="mt-4 space-y-2.5">
                    {exp.exclusions.map((i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-ink-400">
                        <XIcon className="mt-0.5 h-4 w-4 shrink-0 text-ink-500" /> {i}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Gallery */}
            {exp.gallery.length > 0 && (
              <div className="mt-10">
                <h2 className="font-display text-2xl font-bold text-white">Gallery</h2>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {exp.gallery.map((src) => (
                    <div key={src} className="overflow-hidden rounded-2xl">
                      <img src={src} alt={exp.title} className="h-40 w-full object-cover transition hover:scale-105" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Booking sidebar */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6 shadow-card">
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-sm text-ink-400">from</span>
                  <div className="flex flex-wrap items-center gap-2">
                    {discountPercent(exp.price, exp.originalPrice) > 0 && (
                      <span className="text-base font-medium text-ink-500 line-through">{formatINR(exp.originalPrice)}</span>
                    )}
                    <p className="font-display text-3xl font-extrabold text-white">{formatINR(exp.price)}</p>
                    {discountPercent(exp.price, exp.originalPrice) > 0 && (
                      <span className="rounded-full bg-forest-500/20 px-2 py-0.5 text-xs font-bold text-forest-300">
                        {discountPercent(exp.price, exp.originalPrice)}% OFF
                      </span>
                    )}
                  </div>
                  <span className="text-sm text-ink-400">per person</span>
                </div>
                <Stars rating={exp.rating} />
              </div>

              <button onClick={() => setShowBooking(true)} className="btn-primary mt-6 w-full text-base">
                Book this adventure
              </button>
              <a
                href={whatsappLink(`Hi! I'm interested in the ${exp.title} (${exp.location}).`)}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost mt-3 w-full"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" /> Enquire on WhatsApp
              </a>

              <ul className="mt-6 space-y-2.5 border-t border-white/5 pt-5 text-sm text-ink-300">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-forest-400" /> Free cancellation options</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-forest-400" /> Certified, vetted leaders</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-forest-400" /> Transparent, all-in pricing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {showBooking && <BookingModal exp={exp} onClose={() => setShowBooking(false)} />}
    </div>
  );
}
