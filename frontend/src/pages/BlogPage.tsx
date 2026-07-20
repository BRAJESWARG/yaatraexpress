import { Link } from 'react-router-dom';
import { CalendarDays, Clock, ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { blogPosts } from '@/data/blog';
import { formatDate } from '@/lib/format';

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <div className="pt-28">
      <section className="container-px py-10">
        <Reveal>
          <span className="eyebrow">The journal</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-white sm:text-5xl">Stories from the trail</h1>
          <p className="mt-3 max-w-2xl text-ink-300">
            Trek guides, packing tips and dispatches from the mountains and mangroves — written by the people who lead them.
          </p>
        </Reveal>

        {/* Featured post */}
        <Reveal delay={0.1}>
          <Link
            to={`/blog/${featured.slug}`}
            className="group mt-10 grid overflow-hidden rounded-3xl border border-white/10 lg:grid-cols-2"
          >
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
              <img src={featured.cover} alt={featured.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center gap-3 p-8 sm:p-10">
              <span className="chip w-fit">{featured.category}</span>
              <h2 className="font-display text-2xl font-bold text-white transition group-hover:text-ember-300 sm:text-3xl">
                {featured.title}
              </h2>
              <p className="text-ink-300">{featured.excerpt}</p>
              <div className="mt-2 flex items-center gap-4 text-xs text-ink-400">
                <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /> {formatDate(featured.date)}</span>
                <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {featured.readMins} min read</span>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ember-300">
                Read story <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </Reveal>

        {/* Rest */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <Link to={`/blog/${post.slug}`} className="card group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={post.cover} alt={post.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <span className="absolute left-3 top-3 chip bg-ink-950/70 backdrop-blur">{post.category}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold text-white transition group-hover:text-ember-300">{post.title}</h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm text-ink-400">{post.excerpt}</p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-ink-400">
                    <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /> {formatDate(post.date)}</span>
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {post.readMins} min</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
