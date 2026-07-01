import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2, CalendarDays, Users, Briefcase, Mountain, Inbox } from 'lucide-react';
import {
  fetchExperiences,
  fetchAllBookings,
  fetchLeads,
  updateBookingStatus,
  createExperience,
  updateExperience,
  deleteExperience,
} from '@/lib/queries';
import type { Experience, BookingStatus } from '@/types';
import { Loader, EmptyState } from '@/components/Loader';
import { Reveal } from '@/components/Reveal';
import { PaymentBadge } from '@/components/StatusBadge';
import { AdminExperienceForm } from '@/components/AdminExperienceForm';
import { formatINR, formatDate, categoryShort } from '@/lib/format';

type Tab = 'bookings' | 'experiences' | 'leads';

const statuses: BookingStatus[] = ['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED'];

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('bookings');

  return (
    <div className="pt-28">
      <section className="container-px py-10">
        <Reveal>
          <span className="eyebrow">Control room</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-white">Admin dashboard</h1>
          <p className="mt-2 text-ink-300">Manage bookings, experiences and enquiries.</p>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-2">
          {([
            { key: 'bookings', label: 'Bookings', icon: Briefcase },
            { key: 'experiences', label: 'Experiences', icon: Mountain },
            { key: 'leads', label: 'Enquiries', icon: Inbox },
          ] as const).map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                tab === t.key ? 'bg-ember-500 text-white shadow-glow' : 'border border-white/10 bg-white/5 text-ink-200 hover:bg-white/10'
              }`}
            >
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {tab === 'bookings' && <BookingsTab />}
          {tab === 'experiences' && <ExperiencesTab />}
          {tab === 'leads' && <LeadsTab />}
        </div>
      </section>
    </div>
  );
}

function BookingsTab() {
  const qc = useQueryClient();
  const { data, isLoading, isError } = useQuery({ queryKey: ['admin-bookings'], queryFn: fetchAllBookings });
  const mutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: BookingStatus }) => updateBookingStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-bookings'] }),
  });

  if (isLoading) return <Loader />;
  if (isError) return <EmptyState title="Couldn't reach the booking service" subtitle="Make sure the Java service is running." />;
  if (!data || data.length === 0) return <EmptyState title="No bookings yet" />;

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] border-separate border-spacing-y-2 text-sm">
        <thead>
          <tr className="text-left text-xs uppercase tracking-wide text-ink-400">
            <th className="px-4 py-2">Ref</th>
            <th className="px-4 py-2">Experience</th>
            <th className="px-4 py-2">Traveller</th>
            <th className="px-4 py-2">Date</th>
            <th className="px-4 py-2">Guests</th>
            <th className="px-4 py-2">Total</th>
            <th className="px-4 py-2">Payment</th>
            <th className="px-4 py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((b) => (
            <tr key={b.id} className="bg-ink-900/60">
              <td className="rounded-l-xl px-4 py-3 font-semibold text-ember-300">{b.reference}</td>
              <td className="px-4 py-3 text-white">{b.experienceTitle}</td>
              <td className="px-4 py-3 text-ink-200">
                <div>{b.userName}</div>
                <div className="text-xs text-ink-400">{b.userEmail}</div>
              </td>
              <td className="px-4 py-3 text-ink-200">{formatDate(b.travelDate)}</td>
              <td className="px-4 py-3 text-ink-200">{b.guests}</td>
              <td className="px-4 py-3 font-semibold text-white">{formatINR(b.totalAmount)}</td>
              <td className="px-4 py-3"><PaymentBadge status={b.paymentStatus} /></td>
              <td className="rounded-r-xl px-4 py-3">
                <select
                  value={b.status}
                  onChange={(e) => mutation.mutate({ id: b.id, status: e.target.value as BookingStatus })}
                  className="rounded-lg border border-white/10 bg-ink-950 px-3 py-1.5 text-xs text-white outline-none focus:border-ember-400/60"
                >
                  {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ExperiencesTab() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['admin-experiences'], queryFn: () => fetchExperiences() });
  const [editing, setEditing] = useState<Experience | undefined>();
  const [creating, setCreating] = useState(false);

  const createM = useMutation({
    mutationFn: (payload: Partial<Experience>) => createExperience(payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-experiences'] }),
  });
  const updateM = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<Experience> }) => updateExperience(id, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-experiences'] }),
  });
  const deleteM = useMutation({
    mutationFn: (id: string) => deleteExperience(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-experiences'] }),
  });

  if (isLoading) return <Loader />;

  return (
    <div>
      <div className="mb-5 flex justify-end">
        <button onClick={() => setCreating(true)} className="btn-primary">
          <Plus className="h-4 w-4" /> New experience
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data?.map((exp) => (
          <div key={exp._id} className="card overflow-hidden">
            <div className="relative h-36">
              <img src={exp.heroImage} alt={exp.title} className="h-full w-full object-cover" />
              <span className="absolute left-3 top-3 chip bg-ink-950/70 capitalize">{categoryShort[exp.category]}</span>
              {exp.featured && <span className="absolute right-3 top-3 rounded-full bg-ember-500 px-2.5 py-1 text-[10px] font-bold text-white">FEATURED</span>}
            </div>
            <div className="p-4">
              <h3 className="font-display font-bold text-white">{exp.title}</h3>
              <p className="text-sm text-ink-400">{exp.location} · {formatINR(exp.price)}</p>
              <div className="mt-3 flex gap-2">
                <button onClick={() => setEditing(exp)} className="btn-ghost flex-1 !py-2 text-xs">
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Delete "${exp.title}"?`)) deleteM.mutate(exp._id);
                  }}
                  className="btn !bg-red-500/15 !py-2 text-xs text-red-300 hover:!bg-red-500/25"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {creating && (
        <AdminExperienceForm
          onClose={() => setCreating(false)}
          onSubmit={async (payload) => { await createM.mutateAsync(payload); }}
        />
      )}
      {editing && (
        <AdminExperienceForm
          initial={editing}
          onClose={() => setEditing(undefined)}
          onSubmit={async (payload) => { await updateM.mutateAsync({ id: editing._id, payload }); }}
        />
      )}
    </div>
  );
}

function LeadsTab() {
  const { data, isLoading } = useQuery({ queryKey: ['admin-leads'], queryFn: fetchLeads });
  if (isLoading) return <Loader />;
  if (!data || data.length === 0) return <EmptyState title="No enquiries yet" />;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {data.map((lead) => (
        <div key={lead._id} className="card p-5">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-display font-bold text-white">{lead.name}</h3>
              <p className="text-sm text-ink-400">{lead.email} · {lead.phone}</p>
            </div>
            <span className="chip capitalize">{lead.status}</span>
          </div>
          {lead.experienceSlug && (
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-ember-300">
              <Mountain className="h-3.5 w-3.5" /> {lead.experienceSlug}
            </p>
          )}
          {lead.message && <p className="mt-3 text-sm leading-relaxed text-ink-300">{lead.message}</p>}
          <div className="mt-3 flex items-center gap-4 text-xs text-ink-500">
            <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /> {formatDate(lead.createdAt)}</span>
            <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> Lead</span>
          </div>
        </div>
      ))}
    </div>
  );
}
