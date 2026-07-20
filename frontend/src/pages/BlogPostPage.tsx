import { Link, useParams } from 'react-router-dom';
import { CalendarDays, Clock, ArrowLeft, User } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { EmptyState } from '@/components/Loader';
import { getPost } from '@/data/blog';
import { formatDate } from '@/lib/format';

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPost(slug) : undefined;

  if (!post) {
    return (
      <div className="container-px pt-36 pb-24">
        <EmptyState title="Story not found" subtitle="This article may have moved or the link is incorrect." />
        <div className="mt-6 text-center">
          <Link to="/blog" className="btn-ghost">Back to the journal</Link>
        </div>
      </div>
    );
  }

  return (
    <article>
      {/* Hero */}
      <section className="relative h-[52vh] min-h-[360px] overflow-hidden">
        <img src={post.cover} alt={post.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="container-px relative flex h-full flex-col justify-end pb-10">
          <Reveal>
            <Link to="/blog" className="chip mb-4 w-fit hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" /> The journal
            </Link>
            <span className="chip mb-3 w-fit bg-ember-500/20 text-ember-200">{post.category}</span>
            <h1 className="max-w-3xl font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">{post.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-200">
              <span className="inline-flex items-center gap-1.5"><User className="h-4 w-4 text-ember-400" /> {post.author}</span>
              <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-ember-400" /> {formatDate(post.date)}</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-ember-400" /> {post.readMins} min read</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Body */}
      <section className="container-px py-14">
        <div className="mx-auto max-w-2xl">
          <p className="text-lg font-medium leading-relaxed text-ink-100">{post.excerpt}</p>
          <div className="mt-6 space-y-5">
            {post.body.map((para, i) => (
              <p key={i} className="leading-relaxed text-ink-300">{para}</p>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-white/10 bg-gradient-to-br from-ember-500/15 to-forest-500/10 p-8 text-center">
            <h3 className="font-display text-xl font-bold text-white">Ready to experience it yourself?</h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-300">Browse our vetted, transparent adventures and find your next story.</p>
            <Link to="/experiences" className="btn-primary mx-auto mt-5">Explore adventures</Link>
          </div>
        </div>
      </section>
    </article>
  );
}
