export type Category = 'trekking' | 'wildlife' | 'rafting' | 'paragliding';

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface Experience {
  _id: string;
  title: string;
  slug: string;
  category: Category;
  subtitle: string;
  location: string;
  region: string;
  durationDays: number;
  price: number;
  originalPrice: number;
  badge: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging' | 'Extreme';
  rating: number;
  reviewCount: number;
  heroImage: string;
  gallery: string[];
  shortDescription: string;
  description: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
  bestSeason: string;
  groupSize: string;
  maxAltitude: string;
  featured: boolean;
  trending: boolean;
  active: boolean;
}

export type Role = 'user' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
export type PaymentStatus = 'UNPAID' | 'PAID' | 'REFUNDED';

export interface Booking {
  id: string;
  reference: string;
  userId: string;
  userEmail: string;
  userName: string;
  experienceId: string;
  experienceTitle: string;
  experienceSlug: string;
  travelDate: string;
  guests: number;
  pricePerPerson: number;
  totalAmount: number;
  contactPhone: string;
  notes?: string;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Lead {
  _id: string;
  name: string;
  email: string;
  phone: string;
  experienceSlug?: string;
  message: string;
  status: string;
  createdAt: string;
}
