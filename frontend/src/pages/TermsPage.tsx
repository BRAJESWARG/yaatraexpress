import { LegalPage } from '@/components/LegalPage';
import { CONTACT_EMAIL } from '@/lib/constants';

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="1 July 2026"
      intro="These terms govern your use of YaatraExpress and the booking of any adventure experience through our platform. By booking with us, you agree to these terms."
      sections={[
        {
          heading: 'Bookings & payments',
          body: 'A booking is confirmed once the advance amount is received. The balance is due as stated on your confirmation. Prices are per person and all-inclusive of the items listed on each experience page.',
        },
        {
          heading: 'Cancellations & refunds',
          body: 'Cancellation charges depend on how close the cancellation is to the departure date and are communicated before you confirm. Some third-party costs (permits, transport) may be non-refundable.',
        },
        {
          heading: 'Health & fitness',
          body: 'Adventure activities carry inherent risks. You confirm that you are medically fit for your chosen activity and will disclose any relevant conditions. Our leaders may adjust or stop an activity for safety reasons.',
        },
        {
          heading: 'Your responsibilities',
          body: 'You agree to follow the instructions of our guides, carry appropriate gear, and respect local communities, wildlife and the environment. We follow a strict leave-no-trace policy.',
        },
        {
          heading: 'Changes & force majeure',
          body: 'Weather, natural events or government restrictions may require us to modify or cancel an itinerary. In such cases we offer a reschedule or refund per our cancellation terms, but are not liable for consequential costs (e.g. flights).',
        },
        {
          heading: 'Contact',
          body: (
            <>
              Questions about these terms? Email{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-ember-300 hover:text-ember-200">{CONTACT_EMAIL}</a>.
            </>
          ),
        },
      ]}
    />
  );
}
