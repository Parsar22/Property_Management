import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const apiClient = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface ApiLandlord {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
}

export interface ApiProperty {
  id: string;
  landlord_id: string;
  name: string | null;
  address_line1: string;
  address_line2: string | null;
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

export interface LandlordWithPropertiesResponse {
  landlord: ApiLandlord;
  properties: ApiProperty[];
}

export async function fetchPropertiesByLandlordName(
  name: string,
): Promise<LandlordWithPropertiesResponse> {
  const response = await apiClient.get<LandlordWithPropertiesResponse>(
    `/landlords/by-name/${encodeURIComponent(name)}/properties`,
  );
  return response.data;
}

// Add request interceptor for auth tokens if needed
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token from localStorage or context if available
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle common errors
    if (error.response?.status === 401) {
      // Handle unauthorized
      console.error('Unauthorized access');
    }
    return Promise.reject(error);
  }
);

export default apiClient;

