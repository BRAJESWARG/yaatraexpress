import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { CalendarDays, Users, MapPin, ArrowRight } from 'lucide-react';
import { fetchMyBookings } from '@/lib/queries';
import { useAuth } from '@/context/AuthContext';
import { Loader, EmptyState } from '@/components/Loader';
import { StatusBadge, PaymentBadge } from '@/components/StatusBadge';
import { Reveal } from '@/components/Reveal';
import { formatINR, formatDate } from '@/lib/format';

export default function DashboardPage() {
  const { user } = useAuth();
  const { data, isLoading, isError } = useQuery({
    queryKey: ['my-bookings'],
    queryFn: fetchMyBookings,
  });

  return (
    <div className="pt-28">
      <section className="container-px py-10">
        <Reveal>
          <span className="eyebrow">Your account</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-white">
            Hello, {user?.name.split(' ')[0]} 👋
          </h1>
          <p className="mt-2 text-ink-300">Here are your booked adventures.</p>
        </Reveal>

        <div className="mt-10">
          {isLoading ? (
            <Loader label="Loading your trips…" />
          ) : isError ? (
            <EmptyState
              title="Couldn't load your bookings"
              subtitle="The booking service may be starting up. Please try again in a moment."
            />
          ) : !data || data.length === 0 ? (
            <div className="card flex flex-col items-center gap-4 px-6 py-16 text-center">
              <p className="font-display text-xl font-bold text-white">No adventures yet</p>
              <p className="max-w-sm text-sm text-ink-400">Your booked trips will appear here. Time to find your first one.</p>
              <Link to="/experiences" className="btn-primary">
                Explore adventures <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="grid gap-4">
              {data.map((b, i) => (
                <Reveal key={b.id} delay={i * 0.05}>
                  <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-display text-lg font-bold text-white">{b.experienceTitle}</h3>
                        <StatusBadge status={b.status} />
                        <PaymentBadge status={b.paymentStatus} />
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-ink-300">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays className="h-4 w-4 text-ember-400" /> {formatDate(b.travelDate)}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-4 w-4 text-ember-400" /> {b.guests} {b.guests === 1 ? 'guest' : 'guests'}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 text-ember-400" /> Ref {b.reference}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-xl font-bold text-white">{formatINR(b.totalAmount)}</p>
                      <Link to={`/experiences/${b.experienceSlug}`} className="text-sm font-semibold text-ember-300 hover:text-ember-200">
                        View trip →
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
