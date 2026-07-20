import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight } from 'lucide-react';
import { fetchExperiences } from '@/lib/queries';
import { ExperienceCard } from './ExperienceCard';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

/** "Adventure Sports & Activities" — rafting + paragliding experiences. */
export function ActivitiesSection() {
  const { data } = useQuery({
    queryKey: ['experiences', { activities: true }],
    queryFn: () => fetchExperiences(),
  });

  const activities = (data ?? []).filter((e) => e.category === 'rafting' || e.category === 'paragliding');
  if (activities.length === 0) return null;

  return (
    <section className="container-px py-20 sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Adrenaline"
          title="Adventure Sports & Activities"
          subtitle="Get your adrenaline pumping with thrilling activities. Professional instructors, top-notch safety gear, and unforgettable experiences."
        />
        <Link to="/experiences?category=rafting" className="btn-ghost text-sm">
          View all activities <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {activities.map((exp, i) => (
          <Reveal key={exp._id} delay={i * 0.06}>
            <ExperienceCard exp={exp} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
