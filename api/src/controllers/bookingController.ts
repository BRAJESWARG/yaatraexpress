import { Response } from 'express';
import { z } from 'zod';
import { Experience } from '../models/Experience';
import { bookingService } from '../services/bookingService';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/ApiError';
import { AuthedRequest } from '../types';

export const createBookingSchema = z.object({
  experienceId: z.string().min(1),
  travelDate: z.string().min(1),
  guests: z.number().int().positive().max(40),
  contactPhone: z.string().min(6).max(20),
  notes: z.string().max(1000).optional(),
});

export const updateStatusSchema = z.object({
  status: z.enum(['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED']),
});

export const createBooking = asyncHandler(async (req: AuthedRequest, res: Response) => {
  const body = req.body as z.infer<typeof createBookingSchema>;
  const user = req.user!;

  const experience = await Experience.findById(body.experienceId);
  if (!experience) throw ApiError.notFound('Experience not found');

  const totalAmount = experience.price * body.guests;

  const booking = await bookingService.create({
    userId: user.id,
    userEmail: user.email,
    userName: user.name,
    experienceId: experience.id,
    experienceTitle: experience.title,
    experienceSlug: experience.slug,
    travelDate: body.travelDate,
    guests: body.guests,
    pricePerPerson: experience.price,
    totalAmount,
    contactPhone: body.contactPhone,
    notes: body.notes,
  });

  res.status(201).json(booking);
});

export const myBookings = asyncHandler(async (req: AuthedRequest, res: Response) => {
  const bookings = await bookingService.listByUser(req.user!.id);
  res.json(bookings);
});

export const allBookings = asyncHandler(async (_req: AuthedRequest, res: Response) => {
  const bookings = await bookingService.listAll();
  res.json(bookings);
});

export const updateBookingStatus = asyncHandler(async (req: AuthedRequest, res: Response) => {
  const { status } = req.body as z.infer<typeof updateStatusSchema>;
  const booking = await bookingService.updateStatus(req.params.id, status);
  res.json(booking);
});
