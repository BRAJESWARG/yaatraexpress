import { LegalPage } from '@/components/LegalPage';
import { CONTACT_EMAIL } from '@/lib/constants';

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="1 July 2026"
      intro="YaatraExpress respects your privacy. This policy explains what information we collect when you browse, enquire or book an adventure with us, and how we use and protect it."
      sections={[
        {
          heading: 'Information we collect',
          body: 'When you create an account, make a booking or send an enquiry, we collect your name, email, phone number and trip details. We also collect basic, non-identifying usage data to improve the site.',
        },
        {
          heading: 'How we use your information',
          body: 'We use your details to process bookings, respond to enquiries, coordinate your trip with our operators and guides, and send you important information about your booking. We do not sell your data.',
        },
        {
          heading: 'Sharing with operators',
          body: 'To run your trip safely, we share the minimum necessary details (e.g. name, contact number, group size) with the certified local operators and guides delivering your experience.',
        },
        {
          heading: 'Data security',
          body: 'Passwords are stored hashed, never in plain text. We use industry-standard measures to protect your data, though no method of transmission over the internet is ever 100% secure.',
        },
        {
          heading: 'Your rights',
          body: (
            <>
              You may request access to, correction of, or deletion of your personal data at any time by emailing{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-ember-300 hover:text-ember-200">{CONTACT_EMAIL}</a>.
            </>
          ),
        },
        {
          heading: 'Contact',
          body: (
            <>
              Questions about this policy? Reach us at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-ember-300 hover:text-ember-200">{CONTACT_EMAIL}</a>.
            </>
          ),
        },
      ]}
    />
  );
}
