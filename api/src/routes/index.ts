import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/auth';
import { validateBody } from '../middleware/validate';
import * as auth from '../controllers/authController';
import * as exp from '../controllers/experienceController';
import * as booking from '../controllers/bookingController';
import * as lead from '../controllers/leadController';

const router = Router();

router.get('/health', (_req, res) => res.json({ status: 'ok', service: 'yaatraexpress-api' }));

// ---- Auth ----
router.post('/auth/register', validateBody(auth.registerSchema), auth.register);
router.post('/auth/login', validateBody(auth.loginSchema), auth.login);
router.get('/auth/me', requireAuth, auth.me);

// ---- Experiences (public reads, admin writes) ----
router.get('/experiences', exp.listExperiences);
router.get('/experiences/:slug', exp.getExperience);
router.post('/experiences', requireAuth, requireAdmin, validateBody(exp.experienceSchema), exp.createExperience);
router.put('/experiences/:id', requireAuth, requireAdmin, exp.updateExperience);
router.delete('/experiences/:id', requireAuth, requireAdmin, exp.deleteExperience);

// ---- Bookings (proxied to Java service) ----
router.post('/bookings', requireAuth, validateBody(booking.createBookingSchema), booking.createBooking);
router.get('/bookings/mine', requireAuth, booking.myBookings);
router.get('/bookings', requireAuth, requireAdmin, booking.allBookings);
router.put('/bookings/:id/status', requireAuth, requireAdmin, validateBody(booking.updateStatusSchema), booking.updateBookingStatus);

// ---- Leads / enquiries ----
router.post('/leads', validateBody(lead.leadSchema), lead.createLead);
router.get('/leads', requireAuth, requireAdmin, lead.listLeads);

export default router;
