export interface User {
  id: string;
  email: string;
  name: string;
  verificationStatus: 'unverified' | 'verified';
  role: 'user' | 'admin';
}

export interface Deal {
  _id: string;
  title: string;
  description: string;
  partnerName: string;
  category: string;
  isLocked: boolean;
  eligibilityRules: string[];
  expiryDate: string;
  discountPercentage?: number;
  originalPrice?: number;
  discountedPrice?: number;
  dealUrl?: string;
  featuredImage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Claim {
  _id: string;
  userId: string;
  dealId: string;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
  approvedAt?: string;
  createdAt: string;
  updatedAt: string;
  deal?: Deal;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  errors?: any[];
  message?: string;
}

export interface DealFilters {
  category?: string;
  isLocked?: boolean;
  search?: string;
}

export type ClaimStatus = 'pending' | 'approved' | 'rejected';
