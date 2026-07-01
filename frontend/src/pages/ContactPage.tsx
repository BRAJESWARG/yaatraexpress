import { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Loader2, CheckCircle2 } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { createLead } from '@/lib/queries';
import { apiErrorMessage } from '@/lib/api';
import { CONTACT_EMAIL, CONTACT_PHONE, whatsappLink } from '@/lib/constants';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');
  const [error, setError] = useState('');

  function update(key: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [key]: e.target.value });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setStatus('loading');
    try {
      await createLead(form);
      setStatus('done');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setError(apiErrorMessage(err));
      setStatus('idle');
    }
  }

  const contactItems = [
    { icon: Mail, label: 'Email', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    { icon: Phone, label: 'Phone', value: CONTACT_PHONE, href: `tel:${CONTACT_PHONE}` },
    { icon: MapPin, label: 'Base camp', value: 'Dehradun, Uttarakhand, India' },
  ];

  return (
    <div className="pt-28">
      <section className="container-px py-12">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left: info */}
          <Reveal>
            <span className="eyebrow">Get in touch</span>
            <h1 className="mt-3 font-display text-4xl font-extrabold text-white sm:text-5xl">Let's plan your next yaatra</h1>
            <p className="mt-4 max-w-md text-lg text-ink-300">
              Questions about a trip, custom dates or a group booking? Drop us a line — a real adventure expert will get
              back to you.
            </p>

            <div className="mt-8 space-y-4">
              {contactItems.map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-ember-500/10 text-ember-400">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-ink-400">{c.label}</p>
                    {c.href ? (
                      <a href={c.href} className="font-semibold text-white hover:text-ember-300">{c.value}</a>
                    ) : (
                      <p className="font-semibold text-white">{c.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <a
              href={whatsappLink('Hi YaatraExpress! I would like to plan a trip.')}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost mt-8"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" /> Chat on WhatsApp
            </a>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={0.1}>
            <div className="card p-7 sm:p-8">
              {status === 'done' ? (
                <div className="flex flex-col items-center gap-4 py-12 text-center">
                  <CheckCircle2 className="h-14 w-14 text-forest-400" />
                  <h2 className="font-display text-2xl font-bold text-white">Message sent!</h2>
                  <p className="max-w-xs text-sm text-ink-300">
                    Thanks for reaching out. We'll be in touch within one business day.
                  </p>
                  <button onClick={() => setStatus('idle')} className="btn-ghost">Send another</button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <h2 className="font-display text-xl font-bold text-white">Send an enquiry</h2>
                  <div>
                    <label className="label">Name</label>
                    <input required value={form.name} onChange={update('name')} className="input" placeholder="Your name" />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="label">Email</label>
                      <input type="email" required value={form.email} onChange={update('email')} className="input" placeholder="you@example.com" />
                    </div>
                    <div>
                      <label className="label">Phone</label>
                      <input type="tel" required value={form.phone} onChange={update('phone')} className="input" placeholder="+91 …" />
                    </div>
                  </div>
                  <div>
                    <label className="label">Message</label>
                    <textarea rows={4} value={form.message} onChange={update('message')} className="input resize-none" placeholder="Tell us what you're dreaming of…" />
                  </div>
                  {error && <p className="text-sm text-ember-300">{error}</p>}
                  <button type="submit" disabled={status === 'loading'} className="btn-primary w-full">
                    {status === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Send enquiry'}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
