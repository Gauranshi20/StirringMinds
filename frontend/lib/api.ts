import { AuthResponse, ApiResponse, Deal, Claim } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_URL}${endpoint}`;
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  const token = localStorage.getItem('token');
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    };
  }

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new ApiError(
        data.error || data.message || 'Request failed',
        response.status,
        data
      );
    }

    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Network error occurred', 0);
  }
}

export const authApi = {
  register: async (userData: {
    email: string;
    password: string;
    name: string;
  }): Promise<AuthResponse> => {
    return apiRequest<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  login: async (credentials: {
    email: string;
    password: string;
  }): Promise<AuthResponse> => {
    return apiRequest<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },
};

export const dealsApi = {
  getAll: async (filters?: {
    category?: string;
    isLocked?: boolean;
    search?: string;
  }): Promise<Deal[]> => {
    const params = new URLSearchParams();
    if (filters?.category) params.append('category', filters.category);
    if (filters?.isLocked !== undefined) params.append('isLocked', filters.isLocked.toString());
    if (filters?.search) params.append('search', filters.search);

    const query = params.toString();
    const endpoint = query ? `/deals?${query}` : '/deals';
    
    return apiRequest<Deal[]>(endpoint);
  },

  getById: async (id: string): Promise<Deal> => {
    return apiRequest<Deal>(`/deals/${id}`);
  },
};

export const claimsApi = {
  create: async (dealId: string): Promise<Claim> => {
    return apiRequest<Claim>('/claims', {
      method: 'POST',
      body: JSON.stringify({ dealId }),
    });
  },

  getMyClaims: async (): Promise<Claim[]> => {
    return apiRequest<Claim[]>('/claims/me');
  },
};

export { ApiError };
