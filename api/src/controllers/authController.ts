import { Response } from 'express';
import { z } from 'zod';
import { User, UserDoc, hashPassword } from '../models/User';
import { signToken } from '../utils/token';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/ApiError';
import { AuthedRequest, AuthUser } from '../types';

export const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(6).max(100),
  phone: z.string().min(6).max(20).optional(),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

function toAuthUser(doc: UserDoc): AuthUser {
  return { id: String(doc._id), email: doc.email, name: doc.name, role: doc.role };
}

export const register = asyncHandler(async (req, res: Response) => {
  const { name, email, password, phone } = req.body as z.infer<typeof registerSchema>;
  const exists = await User.findOne({ email });
  if (exists) throw ApiError.conflict('An account with this email already exists');

  const user = await User.create({
    name,
    email,
    phone,
    passwordHash: await hashPassword(password),
  });

  const authUser = toAuthUser(user);
  res.status(201).json({ token: signToken(authUser), user: authUser });
});

export const login = asyncHandler(async (req, res: Response) => {
  const { email, password } = req.body as z.infer<typeof loginSchema>;
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    throw ApiError.unauthorized('Invalid email or password');
  }
  const authUser = toAuthUser(user);
  res.json({ token: signToken(authUser), user: authUser });
});

export const me = asyncHandler(async (req: AuthedRequest, res: Response) => {
  res.json({ user: req.user });
});
