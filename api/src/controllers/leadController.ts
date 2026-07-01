import { Response } from 'express';
import { z } from 'zod';
import { Lead } from '../models/Lead';
import { asyncHandler } from '../utils/asyncHandler';

export const leadSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  phone: z.string().min(6).max(20),
  experienceSlug: z.string().optional(),
  message: z.string().max(1000).optional().default(''),
});

export const createLead = asyncHandler(async (req, res: Response) => {
  const lead = await Lead.create(req.body as z.infer<typeof leadSchema>);
  res.status(201).json({ ok: true, id: lead.id });
});

export const listLeads = asyncHandler(async (_req, res: Response) => {
  const leads = await Lead.find().sort({ createdAt: -1 });
  res.json(leads);
});
