import { ReactNode } from 'react';
import { Reveal } from './Reveal';

export interface LegalSection {
  heading: string;
  body: ReactNode;
}

export function LegalPage({ title, updated, intro, sections }: { title: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <div className="pt-28">
      <section className="container-px py-12">
        <Reveal>
          <span className="eyebrow">Legal</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-white sm:text-5xl">{title}</h1>
          <p className="mt-2 text-sm text-ink-400">Last updated: {updated}</p>
          <p className="mt-5 max-w-2xl leading-relaxed text-ink-300">{intro}</p>
        </Reveal>

        <div className="mx-auto mt-10 max-w-3xl space-y-8">
          {sections.map((s, i) => (
            <Reveal key={s.heading} delay={i * 0.04}>
              <div>
                <h2 className="font-display text-xl font-bold text-white">{s.heading}</h2>
                <div className="mt-3 leading-relaxed text-ink-300">{s.body}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
