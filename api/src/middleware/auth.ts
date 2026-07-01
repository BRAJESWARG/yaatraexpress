import { Response, NextFunction } from 'express';
import { AuthedRequest } from '../types';
import { verifyToken } from '../utils/token';
import { ApiError } from '../utils/ApiError';

/** Requires a valid Bearer token; attaches req.user. */
export function requireAuth(req: AuthedRequest, _res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    throw ApiError.unauthorized('Missing or malformed Authorization header');
  }
  try {
    req.user = verifyToken(header.slice(7));
    next();
  } catch {
    throw ApiError.unauthorized('Invalid or expired token');
  }
}

/** Requires req.user.role === 'admin'. Use after requireAuth. */
export function requireAdmin(req: AuthedRequest, _res: Response, next: NextFunction): void {
  if (req.user?.role !== 'admin') {
    throw ApiError.forbidden('Admin access required');
  }
  next();
}
