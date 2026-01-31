import mongoose, { Document, Schema } from 'mongoose';

export interface IDeal extends Document {
  title: string;
  description: string;
  partnerName: string;
  category: string;
  isLocked: boolean;
  eligibilityRules: string[];
  expiryDate: Date;
  discountPercentage?: number;
  originalPrice?: number;
  discountedPrice?: number;
  dealUrl?: string;
  featuredImage?: string;
}

const dealSchema = new Schema<IDeal>({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  partnerName: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  isLocked: {
    type: Boolean,
    default: false
  },
  eligibilityRules: [{
    type: String,
    trim: true
  }],
  expiryDate: {
    type: Date,
    required: true
  },
  discountPercentage: {
    type: Number,
    min: 0,
    max: 100
  },
  originalPrice: {
    type: Number,
    min: 0
  },
  discountedPrice: {
    type: Number,
    min: 0
  },
  dealUrl: {
    type: String,
    trim: true
  },
  featuredImage: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

dealSchema.index({ category: 1 });
dealSchema.index({ isLocked: 1 });
dealSchema.index({ expiryDate: 1 });
dealSchema.index({ title: 'text', description: 'text', partnerName: 'text' });

export const Deal = mongoose.model<IDeal>('Deal', dealSchema);
