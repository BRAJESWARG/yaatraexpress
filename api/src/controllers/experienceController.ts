import { Response } from 'express';
import { z } from 'zod';
import { Experience } from '../models/Experience';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/ApiError';

const itinerarySchema = z.object({
  day: z.number().int().positive(),
  title: z.string(),
  description: z.string(),
});

export const experienceSchema = z.object({
  title: z.string().min(2),
  slug: z
    .string()
    .min(2)
    .regex(/^[a-z0-9-]+$/, 'slug must be kebab-case'),
  category: z.enum(['trekking', 'wildlife', 'rafting', 'paragliding']),
  subtitle: z.string().optional().default(''),
  location: z.string().min(2),
  region: z.string().optional().default(''),
  durationDays: z.number().int().positive(),
  price: z.number().nonnegative(),
  originalPrice: z.number().nonnegative().optional().default(0),
  badge: z.string().optional().default(''),
  difficulty: z.enum(['Easy', 'Moderate', 'Challenging', 'Extreme']).default('Moderate'),
  rating: z.number().min(0).max(5).optional(),
  reviewCount: z.number().int().nonnegative().optional(),
  heroImage: z.string().url(),
  gallery: z.array(z.string().url()).optional().default([]),
  shortDescription: z.string().optional().default(''),
  description: z.string().optional().default(''),
  highlights: z.array(z.string()).optional().default([]),
  inclusions: z.array(z.string()).optional().default([]),
  exclusions: z.array(z.string()).optional().default([]),
  itinerary: z.array(itinerarySchema).optional().default([]),
  bestSeason: z.string().optional().default(''),
  groupSize: z.string().optional().default(''),
  maxAltitude: z.string().optional().default(''),
  featured: z.boolean().optional().default(false),
  trending: z.boolean().optional().default(false),
  active: z.boolean().optional().default(true),
});

export const listExperiences = asyncHandler(async (req, res: Response) => {
  const { category, featured, trending, q } = req.query;
  const filter: Record<string, unknown> = { active: true };
  if (category) filter.category = category;
  if (featured === 'true') filter.featured = true;
  if (trending === 'true') filter.trending = true;
  if (q) filter.$or = [
    { title: { $regex: String(q), $options: 'i' } },
    { location: { $regex: String(q), $options: 'i' } },
  ];
  const items = await Experience.find(filter).sort({ featured: -1, rating: -1 });
  res.json(items);
});

export const getExperience = asyncHandler(async (req, res: Response) => {
  const item = await Experience.findOne({ slug: req.params.slug, active: true });
  if (!item) throw ApiError.notFound('Experience not found');
  res.json(item);
});

export const createExperience = asyncHandler(async (req, res: Response) => {
  const data = req.body as z.infer<typeof experienceSchema>;
  const created = await Experience.create(data);
  res.status(201).json(created);
});

export const updateExperience = asyncHandler(async (req, res: Response) => {
  const updated = await Experience.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!updated) throw ApiError.notFound('Experience not found');
  res.json(updated);
});

export const deleteExperience = asyncHandler(async (req, res: Response) => {
  const deleted = await Experience.findByIdAndDelete(req.params.id);
  if (!deleted) throw ApiError.notFound('Experience not found');
  res.json({ ok: true });
});
