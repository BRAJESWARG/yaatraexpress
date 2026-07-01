import { api } from './api';
import type { Booking, Experience, Lead, User } from '@/types';

export interface ExperienceFilters {
  category?: string;
  featured?: boolean;
  trending?: boolean;
  q?: string;
}

export async function fetchExperiences(filters: ExperienceFilters = {}): Promise<Experience[]> {
  const params: Record<string, string> = {};
  if (filters.category) params.category = filters.category;
  if (filters.featured) params.featured = 'true';
  if (filters.trending) params.trending = 'true';
  if (filters.q) params.q = filters.q;
  const { data } = await api.get<Experience[]>('/experiences', { params });
  return data;
}

export async function fetchExperience(slug: string): Promise<Experience> {
  const { data } = await api.get<Experience>(`/experiences/${slug}`);
  return data;
}

export interface CreateBookingInput {
  experienceId: string;
  travelDate: string;
  guests: number;
  contactPhone: string;
  notes?: string;
}

export async function createBooking(input: CreateBookingInput): Promise<Booking> {
  const { data } = await api.post<Booking>('/bookings', input);
  return data;
}

export async function fetchMyBookings(): Promise<Booking[]> {
  const { data } = await api.get<Booking[]>('/bookings/mine');
  return data;
}

export async function fetchAllBookings(): Promise<Booking[]> {
  const { data } = await api.get<Booking[]>('/bookings');
  return data;
}

export async function updateBookingStatus(id: string, status: string): Promise<Booking> {
  const { data } = await api.put<Booking>(`/bookings/${id}/status`, { status });
  return data;
}

export interface LeadInput {
  name: string;
  email: string;
  phone: string;
  experienceSlug?: string;
  message?: string;
}

export async function createLead(input: LeadInput): Promise<void> {
  await api.post('/leads', input);
}

export async function fetchLeads(): Promise<Lead[]> {
  const { data } = await api.get<Lead[]>('/leads');
  return data;
}

// ---- Admin experience mutations ----
export async function createExperience(payload: Partial<Experience>): Promise<Experience> {
  const { data } = await api.post<Experience>('/experiences', payload);
  return data;
}

export async function updateExperience(id: string, payload: Partial<Experience>): Promise<Experience> {
  const { data } = await api.put<Experience>(`/experiences/${id}`, payload);
  return data;
}

export async function deleteExperience(id: string): Promise<void> {
  await api.delete(`/experiences/${id}`);
}

// ---- Auth ----
export interface AuthResponse {
  token: string;
  user: User;
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/login', { email, password });
  return data;
}

export async function register(input: {
  name: string;
  email: string;
  password: string;
  phone?: string;
}): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/register', input);
  return data;
}
