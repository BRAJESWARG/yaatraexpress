import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Loader2 } from 'lucide-react';
import type { Experience } from '@/types';
import { apiErrorMessage } from '@/lib/api';

export interface ExperienceFormValues {
  title: string;
  slug: string;
  category: Experience['category'];
  subtitle: string;
  location: string;
  region: string;
  durationDays: number;
  price: number;
  originalPrice: number;
  badge: string;
  difficulty: Experience['difficulty'];
  heroImage: string;
  shortDescription: string;
  description: string;
  bestSeason: string;
  groupSize: string;
  maxAltitude: string;
  featured: boolean;
  trending: boolean;
  highlights: string;
  inclusions: string;
  exclusions: string;
  gallery: string;
}

function toFormValues(exp?: Experience): ExperienceFormValues {
  return {
    title: exp?.title ?? '',
    slug: exp?.slug ?? '',
    category: exp?.category ?? 'trekking',
    subtitle: exp?.subtitle ?? '',
    location: exp?.location ?? '',
    region: exp?.region ?? '',
    durationDays: exp?.durationDays ?? 1,
    price: exp?.price ?? 0,
    originalPrice: exp?.originalPrice ?? 0,
    badge: exp?.badge ?? '',
    difficulty: exp?.difficulty ?? 'Moderate',
    heroImage: exp?.heroImage ?? '',
    shortDescription: exp?.shortDescription ?? '',
    description: exp?.description ?? '',
    bestSeason: exp?.bestSeason ?? '',
    groupSize: exp?.groupSize ?? '',
    maxAltitude: exp?.maxAltitude ?? '',
    featured: exp?.featured ?? false,
    trending: exp?.trending ?? false,
    highlights: (exp?.highlights ?? []).join('\n'),
    inclusions: (exp?.inclusions ?? []).join('\n'),
    exclusions: (exp?.exclusions ?? []).join('\n'),
    gallery: (exp?.gallery ?? []).join('\n'),
  };
}

const lines = (s: string) => s.split('\n').map((x) => x.trim()).filter(Boolean);

export function buildPayload(v: ExperienceFormValues): Partial<Experience> {
  return {
    title: v.title,
    slug: v.slug,
    category: v.category,
    subtitle: v.subtitle,
    location: v.location,
    region: v.region,
    durationDays: Number(v.durationDays),
    price: Number(v.price),
    originalPrice: Number(v.originalPrice),
    badge: v.badge,
    difficulty: v.difficulty,
    heroImage: v.heroImage,
    shortDescription: v.shortDescription,
    description: v.description,
    bestSeason: v.bestSeason,
    groupSize: v.groupSize,
    maxAltitude: v.maxAltitude,
    featured: v.featured,
    trending: v.trending,
    highlights: lines(v.highlights),
    inclusions: lines(v.inclusions),
    exclusions: lines(v.exclusions),
    gallery: lines(v.gallery),
  };
}

interface Props {
  initial?: Experience;
  onClose: () => void;
  onSubmit: (payload: Partial<Experience>) => Promise<void>;
}

export function AdminExperienceForm({ initial, onClose, onSubmit }: Props) {
  const [values, setValues] = useState<ExperienceFormValues>(toFormValues(initial));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  function set<K extends keyof ExperienceFormValues>(key: K, value: ExperienceFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await onSubmit(buildPayload(values));
      onClose();
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-ink-950/80 p-4 backdrop-blur" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative my-8 w-full max-w-2xl rounded-3xl border border-white/10 bg-ink-900 p-7 shadow-card"
      >
        <button onClick={onClose} className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-ink-950/60 text-ink-200 hover:text-white">
          <X className="h-5 w-5" />
        </button>
        <h2 className="font-display text-xl font-bold text-white">{initial ? 'Edit experience' : 'New experience'}</h2>

        <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field label="Title"><input className="input" required value={values.title} onChange={(e) => set('title', e.target.value)} /></Field>
          <Field label="Slug (kebab-case)"><input className="input" required pattern="[a-z0-9-]+" value={values.slug} onChange={(e) => set('slug', e.target.value)} /></Field>
          <Field label="Category">
            <select className="input" value={values.category} onChange={(e) => set('category', e.target.value as Experience['category'])}>
              <option value="trekking">Trekking</option>
              <option value="wildlife">Wildlife</option>
              <option value="rafting">Rafting</option>
              <option value="paragliding">Paragliding</option>
            </select>
          </Field>
          <Field label="Difficulty">
            <select className="input" value={values.difficulty} onChange={(e) => set('difficulty', e.target.value as Experience['difficulty'])}>
              {['Easy', 'Moderate', 'Challenging', 'Extreme'].map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </Field>
          <Field label="Subtitle" full><input className="input" value={values.subtitle} onChange={(e) => set('subtitle', e.target.value)} /></Field>
          <Field label="Location"><input className="input" required value={values.location} onChange={(e) => set('location', e.target.value)} /></Field>
          <Field label="Region"><input className="input" value={values.region} onChange={(e) => set('region', e.target.value)} /></Field>
          <Field label="Duration (days)"><input type="number" min={1} className="input" required value={values.durationDays} onChange={(e) => set('durationDays', Number(e.target.value))} /></Field>
          <Field label="Price (₹)"><input type="number" min={0} className="input" required value={values.price} onChange={(e) => set('price', Number(e.target.value))} /></Field>
          <Field label="Original price (₹, 0 = no discount)"><input type="number" min={0} className="input" value={values.originalPrice} onChange={(e) => set('originalPrice', Number(e.target.value))} /></Field>
          <Field label="Badge (e.g. ⭐ Best Seller)"><input className="input" value={values.badge} onChange={(e) => set('badge', e.target.value)} /></Field>
          <Field label="Best season"><input className="input" value={values.bestSeason} onChange={(e) => set('bestSeason', e.target.value)} /></Field>
          <Field label="Group size"><input className="input" value={values.groupSize} onChange={(e) => set('groupSize', e.target.value)} /></Field>
          <Field label="Max altitude"><input className="input" placeholder="e.g. 14,010 ft" value={values.maxAltitude} onChange={(e) => set('maxAltitude', e.target.value)} /></Field>
          <Field label="Hero image URL" full><input type="url" className="input" required value={values.heroImage} onChange={(e) => set('heroImage', e.target.value)} /></Field>
          <Field label="Short description" full><input className="input" value={values.shortDescription} onChange={(e) => set('shortDescription', e.target.value)} /></Field>
          <Field label="Description" full><textarea rows={3} className="input resize-none" value={values.description} onChange={(e) => set('description', e.target.value)} /></Field>
          <Field label="Highlights (one per line)" full><textarea rows={3} className="input resize-none" value={values.highlights} onChange={(e) => set('highlights', e.target.value)} /></Field>
          <Field label="Inclusions (one per line)"><textarea rows={3} className="input resize-none" value={values.inclusions} onChange={(e) => set('inclusions', e.target.value)} /></Field>
          <Field label="Exclusions (one per line)"><textarea rows={3} className="input resize-none" value={values.exclusions} onChange={(e) => set('exclusions', e.target.value)} /></Field>
          <Field label="Gallery image URLs (one per line)" full><textarea rows={2} className="input resize-none" value={values.gallery} onChange={(e) => set('gallery', e.target.value)} /></Field>

          <div className="col-span-full flex flex-wrap gap-6">
            <label className="flex items-center gap-2 text-sm text-ink-200">
              <input type="checkbox" checked={values.featured} onChange={(e) => set('featured', e.target.checked)} className="h-4 w-4 accent-ember-500" />
              Feature on homepage
            </label>
            <label className="flex items-center gap-2 text-sm text-ink-200">
              <input type="checkbox" checked={values.trending} onChange={(e) => set('trending', e.target.checked)} className="h-4 w-4 accent-ember-500" />
              Mark as trending (spotlight)
            </label>
          </div>

          {error && <p className="col-span-full text-sm text-ember-300">{error}</p>}

          <div className="col-span-full mt-2 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="btn-ghost">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : initial ? 'Save changes' : 'Create experience'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

function Field({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <label className="label">{label}</label>
      {children}
    </div>
  );
}
