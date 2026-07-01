import type { BookingStatus, PaymentStatus } from '@/types';

const bookingStyles: Record<BookingStatus, string> = {
  PENDING: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  CONFIRMED: 'bg-forest-500/15 text-forest-300 border-forest-500/30',
  CANCELLED: 'bg-red-500/15 text-red-300 border-red-500/30',
  COMPLETED: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
};

const paymentStyles: Record<PaymentStatus, string> = {
  UNPAID: 'bg-ink-700/40 text-ink-200 border-white/10',
  PAID: 'bg-forest-500/15 text-forest-300 border-forest-500/30',
  REFUNDED: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${bookingStyles[status]}`}>
      {status}
    </span>
  );
}

export function PaymentBadge({ status }: { status: PaymentStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${paymentStyles[status]}`}>
      {status}
    </span>
  );
}
