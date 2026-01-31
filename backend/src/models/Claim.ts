import mongoose, { Document, Schema } from 'mongoose';

export interface IClaim extends Document {
  userId: mongoose.Types.ObjectId;
  dealId: mongoose.Types.ObjectId;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
  approvedAt?: Date;
}

const claimSchema = new Schema<IClaim>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  dealId: {
    type: Schema.Types.ObjectId,
    ref: 'Deal',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  rejectionReason: {
    type: String,
    trim: true
  },
  approvedAt: {
    type: Date
  }
}, {
  timestamps: true
});

claimSchema.index({ userId: 1, dealId: 1 }, { unique: true });
claimSchema.index({ userId: 1 });
claimSchema.index({ dealId: 1 });
claimSchema.index({ status: 1 });

export const Claim = mongoose.model<IClaim>('Claim', claimSchema);
