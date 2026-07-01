import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, CalendarDays, Users, Phone, Loader2 } from 'lucide-react';
import type { Experience, Booking } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { createBooking } from '@/lib/queries';
import { apiErrorMessage } from '@/lib/api';
import { formatINR } from '@/lib/format';

export function BookingModal({ exp, onClose }: { exp: Experience; onClose: () => void }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const today = new Date().toISOString().split('T')[0];

  const [travelDate, setTravelDate] = useState('');
  const [guests, setGuests] = useState(1);
  const [contactPhone, setContactPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [booking, setBooking] = useState<Booking | null>(null);

  const total = exp.price * guests;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const result = await createBooking({ experienceId: exp._id, travelDate, guests, contactPhone, notes });
      setBooking(result);
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] grid place-items-center bg-ink-950/80 p-4 backdrop-blur"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-ink-900 shadow-card"
        >
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-ink-950/60 text-ink-200 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Success */}
          {booking ? (
            <div className="p-8 text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-forest-400" />
              <h3 className="mt-4 font-display text-2xl font-bold text-white">Booking requested!</h3>
              <p className="mt-2 text-sm text-ink-300">
                Reference <span className="font-semibold text-ember-300">{booking.reference}</span>. We will confirm
                your spot shortly.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <button onClick={() => navigate('/dashboard')} className="btn-primary">
                  View my trips
                </button>
                <button onClick={onClose} className="btn-ghost">
                  Keep browsing
                </button>
              </div>
            </div>
          ) : !user ? (
            <div className="p-8 text-center">
              <h3 className="font-display text-2xl font-bold text-white">Sign in to book</h3>
              <p className="mt-2 text-sm text-ink-300">
                Create a free account or sign in to confirm your spot on {exp.title}.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Link to="/login" state={{ from: `/experiences/${exp.slug}` }} className="btn-primary">
                  Sign in
                </Link>
                <Link to="/register" className="btn-ghost">
                  Create account
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="p-7">
              <div className="mb-5">
                <p className="eyebrow">Book your spot</p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">{exp.title}</h3>
                <p className="text-sm text-ink-400">{exp.location}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="label">
                    <CalendarDays className="mr-1 inline h-4 w-4 text-ember-400" /> Travel date
                  </label>
                  <input
                    type="date"
                    required
                    min={today}
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="input"
                  />
                </div>

                <div>
                  <label className="label">
                    <Users className="mr-1 inline h-4 w-4 text-ember-400" /> Travellers
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={40}
                    value={guests}
                    onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))}
                    className="input"
                  />
                </div>

                <div>
                  <label className="label">
                    <Phone className="mr-1 inline h-4 w-4 text-ember-400" /> Contact number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 …"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="input"
                  />
                </div>

                <div>
                  <label className="label">Notes (optional)</label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Dietary needs, fitness level, questions…"
                    className="input resize-none"
                  />
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                <span className="text-sm text-ink-300">
                  {formatINR(exp.price)} × {guests}
                </span>
                <span className="font-display text-lg font-bold text-white">{formatINR(total)}</span>
              </div>

              {error && <p className="mt-3 text-sm text-ember-300">{error}</p>}

              <button type="submit" disabled={submitting} className="btn-primary mt-5 w-full">
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Confirm booking'}
              </button>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
