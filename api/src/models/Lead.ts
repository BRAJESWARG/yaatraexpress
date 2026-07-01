import { Schema, model, Document } from 'mongoose';

export interface LeadDoc extends Document {
  name: string;
  email: string;
  phone: string;
  experienceSlug?: string;
  message: string;
  status: 'new' | 'contacted' | 'converted' | 'closed';
  createdAt: Date;
  updatedAt: Date;
}

const leadSchema = new Schema<LeadDoc>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    experienceSlug: { type: String },
    message: { type: String, default: '' },
    status: {
      type: String,
      enum: ['new', 'contacted', 'converted', 'closed'],
      default: 'new',
    },
  },
  { timestamps: true }
);

export const Lead = model<LeadDoc>('Lead', leadSchema);
