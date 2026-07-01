import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import { fetchExperiences } from '@/lib/queries';
import { ExperienceCard } from '@/components/ExperienceCard';
import { Reveal } from '@/components/Reveal';
import { Loader, EmptyState } from '@/components/Loader';
import { categoryLabels } from '@/lib/format';

const filters = [
  { key: '', label: 'All' },
  { key: 'trekking', label: 'Trekking' },
  { key: 'wildlife', label: 'Wildlife' },
  { key: 'rafting', label: 'Rafting' },
  { key: 'paragliding', label: 'Paragliding' },
];

export default function ExperiencesPage() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? '';
  const q = params.get('q') ?? '';

  const { data, isLoading } = useQuery({
    queryKey: ['experiences', { category, q }],
    queryFn: () => fetchExperiences({ category: category || undefined, q: q || undefined }),
  });

  function setCategory(key: string) {
    const next = new URLSearchParams(params);
    if (key) next.set('category', key);
    else next.delete('category');
    setParams(next, { replace: true });
  }

  function setQuery(value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set('q', value);
    else next.delete('q');
    setParams(next, { replace: true });
  }

  return (
    <div className="pt-28">
      {/* Page header */}
      <section className="container-px pb-10">
        <Reveal>
          <span className="eyebrow">Explore</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-white sm:text-5xl">
            {category ? categoryLabels[category] : 'All adventures'}
          </h1>
          <p className="mt-3 max-w-2xl text-ink-300">
            Hand-picked, fully vetted experiences across the Indian Himalaya and beyond. Pick a category or search by
            destination.
          </p>
        </Reveal>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setCategory(f.key)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  category === f.key
                    ? 'bg-ember-500 text-white shadow-glow'
                    : 'border border-white/10 bg-white/5 text-ink-200 hover:bg-white/10'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input
              value={q}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destinations…"
              className="input !pl-11"
            />
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="container-px pb-28">
        {isLoading ? (
          <Loader />
        ) : !data || data.length === 0 ? (
          <EmptyState title="No adventures found" subtitle="Try a different category or clear your search." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((exp, i) => (
              <Reveal key={exp._id} delay={(i % 3) * 0.06}>
                <ExperienceCard exp={exp} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
