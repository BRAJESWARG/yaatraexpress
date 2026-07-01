import axios, { AxiosInstance } from 'axios';
import { env } from '../config/env';
import { ApiError } from '../utils/ApiError';

/**
 * Thin client over the Java (Spring Boot) booking microservice.
 * The Node API owns auth + experiences; the Java service owns the booking ledger.
 */
const client: AxiosInstance = axios.create({
  baseURL: `${env.bookingServiceUrl}/api/v1`,
  timeout: 8000,
});

export interface CreateBookingPayload {
  userId: string;
  userEmail: string;
  userName: string;
  experienceId: string;
  experienceTitle: string;
  experienceSlug: string;
  travelDate: string; // ISO date
  guests: number;
  pricePerPerson: number;
  totalAmount: number;
  contactPhone: string;
  notes?: string;
}

export interface Booking extends CreateBookingPayload {
  id: string;
  reference: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
  paymentStatus: 'UNPAID' | 'PAID' | 'REFUNDED';
  createdAt: string;
  updatedAt: string;
}

function rethrow(action: string, err: unknown): never {
  if (axios.isAxiosError(err)) {
    if (err.response) {
      throw new ApiError(err.response.status, `Booking service: ${action} failed`, err.response.data);
    }
    throw new ApiError(503, `Booking service unavailable (${action})`);
  }
  throw err;
}

export const bookingService = {
  async create(payload: CreateBookingPayload): Promise<Booking> {
    try {
      const { data } = await client.post<Booking>('/bookings', payload);
      return data;
    } catch (err) {
      rethrow('create', err);
    }
  },

  async listByUser(userId: string): Promise<Booking[]> {
    try {
      const { data } = await client.get<Booking[]>(`/bookings/user/${userId}`);
      return data;
    } catch (err) {
      rethrow('listByUser', err);
    }
  },

  async listAll(): Promise<Booking[]> {
    try {
      const { data } = await client.get<Booking[]>('/bookings');
      return data;
    } catch (err) {
      rethrow('listAll', err);
    }
  },

  async getById(id: string): Promise<Booking> {
    try {
      const { data } = await client.get<Booking>(`/bookings/${id}`);
      return data;
    } catch (err) {
      rethrow('getById', err);
    }
  },

  async updateStatus(id: string, status: string): Promise<Booking> {
    try {
      const { data } = await client.put<Booking>(`/bookings/${id}/status`, { status });
      return data;
    } catch (err) {
      rethrow('updateStatus', err);
    }
  },
};
