// Database types matching your PostgreSQL schema (using UUID for IDs)

export interface Landlord {
  id: string; // UUID
  auth_provider_id: string | null;
  name: string;
  email: string;
  phone: string | null;
  created_at: string;
}

export interface Property {
  id: string; // UUID
  landlord_id: string; // UUID
  name: string | null;
  address_line1: string;
  address_line2: string | null;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  created_at: string;
}

export interface Tenant {
  id: string; // UUID
  property_id: string; // UUID
  name: string;
  email: string | null;
  phone: string | null;
  lease_start: string | null; // DATE in ISO format
  lease_end: string | null; // DATE in ISO format
  created_at: string;
}

// Types for creating new records (without id, created_at)
export interface CreateLandlord {
  auth_provider_id?: string;
  name: string;
  email: string;
  phone?: string;
}

export interface CreateProperty {
  landlord_id: string; // UUID
  name?: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state: string;
  postal_code: string;
  country?: string;
}

export interface CreateTenant {
  property_id: string; // UUID
  name: string;
  email?: string;
  phone?: string;
  lease_start?: string;
  lease_end?: string;
}

