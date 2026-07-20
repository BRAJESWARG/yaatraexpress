import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { bookingSteps } from '@/data/content';

/** "Booking Your Adventure is Simple" — the 3-step process. */
export function BookingStepsSection() {
  return (
    <section className="border-y border-white/5 bg-ink-900/30 py-20 sm:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="How it works"
          title="Booking your adventure is simple"
          subtitle="From browsing to departure, we make every step effortless."
          align="center"
        />
        <div className="relative mt-14 grid gap-8 md:grid-cols-3">
          {bookingSteps.map((s, i) => (
            <Reveal key={s.number} delay={i * 0.1}>
              <div className="relative text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-ember-400/30 bg-ember-500/10 font-display text-2xl font-extrabold text-ember-300">
                  {s.number}
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-white">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-ink-400">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
