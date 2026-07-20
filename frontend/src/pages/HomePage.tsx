import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, ShieldCheck, Compass, HeartHandshake, Quote, Plus, MessageCircle } from 'lucide-react';
import { whatsappLink } from '@/lib/constants';
import { fetchExperiences } from '@/lib/queries';
import { ExperienceCard } from '@/components/ExperienceCard';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { Loader } from '@/components/Loader';
import { categories, stats, valueProps, testimonials, faqs, galleryImages, heroMetrics } from '@/data/content';
import { TrendingSpotlight } from '@/components/TrendingSpotlight';
import { ActivitiesSection } from '@/components/ActivitiesSection';
import { WildlifeSpotlight } from '@/components/WildlifeSpotlight';
import { BookingStepsSection } from '@/components/BookingStepsSection';
import { useState } from 'react';

export default function HomePage() {
  const { data: featured, isLoading } = useQuery({
    queryKey: ['experiences', { featured: true }],
    queryFn: () => fetchExperiences({ featured: true }),
  });

  const { data: trending } = useQuery({
    queryKey: ['experiences', { trending: true }],
    queryFn: () => fetchExperiences({ trending: true }),
  });

  const spotlight =
    trending?.[0] ?? featured?.find((e) => e.category === 'trekking') ?? featured?.[0];

  return (
    <>
      <Hero />
      {spotlight && <TrendingSpotlight exp={spotlight} />}
      <CategoriesSection />
      <FeaturedSection loading={isLoading} experiences={featured ?? []} />
      <ActivitiesSection />
      <WildlifeSpotlight />
      <ValueSection />
      <BookingStepsSection />
      <StatsSection />
      <TestimonialsSection />
      <GallerySection />
      <FaqSection />
      <CtaSection />
    </>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2400&q=80"
          alt="Himalayan range at sunrise"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/80 via-ink-950/30 to-transparent" />
      </div>

      <div className="container-px relative flex min-h-screen flex-col justify-center pt-24">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="chip w-fit"
        >
          <Compass className="h-3.5 w-3.5 text-ember-400" /> Vetted adventures across India
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 max-w-4xl font-display text-5xl font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
        >
          Wildlife safaris.<br />
          Mountain treks.<br />
          <span className="bg-gradient-to-r from-ember-400 to-ember-600 bg-clip-text text-transparent">
            Hidden destinations.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-ink-200"
        >
          All vetted. All transparent. All unforgettable. Curated Himalayan treks, tiger safaris, whitewater
          rafting and paragliding — led by certified experts.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Link to="/experiences" className="btn-primary text-base">
            Explore adventures <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/about" className="btn-ghost text-base">
            How we vet trips
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-14 flex flex-wrap gap-x-10 gap-y-4 text-sm text-ink-300"
        >
          {[
            { icon: ShieldCheck, label: 'Certified leaders' },
            { icon: HeartHandshake, label: 'Transparent pricing' },
            { icon: Compass, label: '40+ curated trips' },
          ].map(({ icon: Icon, label }) => (
            <span key={label} className="inline-flex items-center gap-2">
              <Icon className="h-4 w-4 text-forest-400" /> {label}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-8 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-4"
        >
          {heroMetrics.map((m) => (
            <div key={m.label} className="bg-ink-950/50 p-4 text-center backdrop-blur">
              <p className="font-display text-2xl font-extrabold text-white">{m.value}</p>
              <p className="mt-0.5 text-xs text-ink-300">{m.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-8 flex justify-center">
        <ChevronDown className="h-6 w-6 animate-bounce-slow text-white/60" />
      </div>
    </section>
  );
}

function CategoriesSection() {
  return (
    <section className="container-px py-20 sm:py-28">
      <SectionHeading
        eyebrow="Choose your thrill"
        title="Four ways to go off-grid"
        subtitle="From snow-bound summits to mangrove tiger country, pick the adventure that calls you."
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c, i) => (
          <Reveal key={c.key} delay={i * 0.08}>
            <Link
              to={`/experiences?category=${c.key}`}
              className="group relative block h-72 overflow-hidden rounded-3xl border border-white/10"
            >
              <img
                src={c.image}
                alt={c.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <c.icon className="mb-3 h-7 w-7 text-ember-400" />
                <h3 className="font-display text-lg font-bold text-white">{c.title}</h3>
                <p className="mt-1 text-sm text-ink-300">{c.blurb}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ember-300 opacity-0 transition group-hover:opacity-100">
                  Explore <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FeaturedSection({ loading, experiences }: { loading: boolean; experiences: import('@/types').Experience[] }) {
  return (
    <section className="border-y border-white/5 bg-ink-900/30 py-20 sm:py-28">
      <div className="container-px">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Most loved" title="Featured expeditions" />
          <Link to="/experiences" className="btn-ghost text-sm">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {loading ? (
          <Loader />
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {experiences.map((exp, i) => (
              <Reveal key={exp._id} delay={i * 0.06}>
                <ExperienceCard exp={exp} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ValueSection() {
  return (
    <section className="container-px py-20 sm:py-28">
      <SectionHeading
        eyebrow="Why YaatraExpress"
        title="Adventure you can actually trust"
        subtitle="We strip out the guesswork so you can focus on the experience."
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {valueProps.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.08}>
            <div className="card h-full p-6">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-ember-500/10 text-ember-400">
                <span className="font-display text-lg font-bold">{i + 1}</span>
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-white">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-400">{v.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="container-px pb-8">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/5 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-ink-950/60 p-8 text-center">
            <p className="font-display text-4xl font-extrabold text-ember-400">{s.value}</p>
            <p className="mt-2 text-sm text-ink-300">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [i, setI] = useState(0);
  const go = (dir: number) => setI((prev) => (prev + dir + testimonials.length) % testimonials.length);
  const t = testimonials[i];

  return (
    <section className="container-px py-20 sm:py-28">
      <SectionHeading
        eyebrow="Trail tales"
        title="What our travellers say"
        subtitle="Real stories from real adventures. No fluff, just honest feedback."
        align="center"
      />
      <div className="mx-auto mt-12 max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
            className="card p-8 text-center sm:p-10"
          >
            <Quote className="mx-auto h-10 w-10 text-ember-500/40" />
            <blockquote className="mt-6 text-lg leading-relaxed text-ink-100">"{t.quote}"</blockquote>
            <figcaption className="mt-8 flex flex-col items-center gap-2">
              <img src={t.avatar} alt={t.name} className="h-14 w-14 rounded-full object-cover ring-2 ring-ember-400/30" />
              <p className="font-display font-bold text-white">{t.name}</p>
              <p className="text-xs text-ink-400">{t.role}</p>
              <span className="chip mt-1">{t.trek}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white transition hover:bg-white/5"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Go to testimonial ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${idx === i ? 'w-6 bg-ember-500' : 'w-2 bg-white/20 hover:bg-white/40'}`}
              />
            ))}
          </div>
          <button
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white transition hover:bg-white/5"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section className="container-px py-12">
      <SectionHeading eyebrow="From the field" title="Moments from the mountains" />
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {galleryImages.map((src, i) => (
          <Reveal key={src} delay={i * 0.05}>
            <div className={`overflow-hidden rounded-2xl ${i % 5 === 0 ? 'col-span-2 row-span-2' : ''}`}>
              <img
                src={src}
                alt="Adventure moment"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      {/* soft ambient glow */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-ember-500/10 blur-[120px]" />

      <div className="container-px relative grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        {/* Left — sticky heading + support card */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <span className="eyebrow">Good to know</span>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl">
              Questions,
              <br />
              <span className="bg-gradient-to-r from-ember-400 to-ember-600 bg-clip-text text-transparent">answered.</span>
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-ink-300">
              Everything you need to know before booking your adventure. Still unsure? Talk to a real expert — not a bot.
            </p>

            <div className="mt-8 max-w-sm rounded-3xl border border-white/10 bg-gradient-to-br from-ember-500/10 to-forest-500/[0.06] p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#25D366] text-white shadow-glow">
                  <MessageCircle className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-display font-bold text-white">Still have questions?</p>
                  <p className="text-xs text-ink-400">Real humans · avg. reply under 2 hours</p>
                </div>
              </div>
              <a
                href={whatsappLink('Hi YaatraExpress! I have a question before booking.')}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-5 w-full"
              >
                Chat on WhatsApp <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right — accordion */}
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={Math.min(i, 5) * 0.05}>
                <div
                  className={`overflow-hidden rounded-2xl border backdrop-blur transition-colors duration-300 ${
                    isOpen
                      ? 'border-ember-400/40 bg-ember-500/[0.05]'
                      : 'border-white/10 bg-ink-900/40 hover:border-white/20'
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className={`font-semibold transition-colors ${isOpen ? 'text-ember-200' : 'text-white'}`}>
                      {f.q}
                    </span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? 'rotate-[135deg] border-ember-400/50 bg-ember-500/20 text-ember-300'
                          : 'border-white/15 text-ink-300'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-ink-300 sm:px-6">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="container-px pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
          <img
            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2000&q=80"
            alt="Valley at golden hour"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink-950/70" />
          <div className="relative px-6 py-16 text-center sm:px-12 sm:py-24">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold text-white sm:text-5xl">
              Your next story starts at base camp.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-ink-200">
              Join thousands of explorers who trust YaatraExpress for safe, transparent, unforgettable journeys.
            </p>
            <Link to="/experiences" className="btn-primary mx-auto mt-8 text-base">
              Find your adventure <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
