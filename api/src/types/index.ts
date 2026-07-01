import { Request } from 'express';

export type Role = 'user' | 'admin';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: Role;
}

export interface AuthedRequest extends Request {
  user?: AuthUser;
}

export type Category = 'trekking' | 'wildlife' | 'rafting' | 'paragliding';
