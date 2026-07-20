import { Schema, model, Document } from 'mongoose';
import { Category } from '../types';

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface ExperienceDoc extends Document {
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
  createdAt: Date;
  updatedAt: Date;
}

const itinerarySchema = new Schema<ItineraryDay>(
  {
    day: { type: Number, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
  },
  { _id: false }
);

const experienceSchema = new Schema<ExperienceDoc>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    category: {
      type: String,
      enum: ['trekking', 'wildlife', 'rafting', 'paragliding'],
      required: true,
      index: true,
    },
    subtitle: { type: String, default: '' },
    location: { type: String, required: true },
    region: { type: String, default: '' },
    durationDays: { type: Number, required: true },
    price: { type: Number, required: true },
    originalPrice: { type: Number, default: 0 },
    badge: { type: String, default: '' },
    difficulty: {
      type: String,
      enum: ['Easy', 'Moderate', 'Challenging', 'Extreme'],
      default: 'Moderate',
    },
    rating: { type: Number, default: 4.8 },
    reviewCount: { type: Number, default: 0 },
    heroImage: { type: String, required: true },
    gallery: { type: [String], default: [] },
    shortDescription: { type: String, default: '' },
    description: { type: String, default: '' },
    highlights: { type: [String], default: [] },
    inclusions: { type: [String], default: [] },
    exclusions: { type: [String], default: [] },
    itinerary: { type: [itinerarySchema], default: [] },
    bestSeason: { type: String, default: '' },
    groupSize: { type: String, default: '' },
    maxAltitude: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    trending: { type: Boolean, default: false, index: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Experience = model<ExperienceDoc>('Experience', experienceSchema);
