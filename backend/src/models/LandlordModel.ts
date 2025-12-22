import { supabase } from '../config/database';
import { Landlord, CreateLandlord } from '../types/database';

export class LandlordModel {
  static async findAll(): Promise<Landlord[]> {
    const { data, error } = await supabase
      .from('landlords')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  static async findById(id: string): Promise<Landlord | null> {
    const { data, error } = await supabase
      .from('landlords')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null; // Not found
      throw error;
    }
    return data;
  }

  static async findByName(name: string): Promise<Landlord | null> {
    const { data, error } = await supabase
      .from('landlords')
      .select('*')
      .eq('name', name)
      .single();

    if (error) {
      if ((error as any).code === 'PGRST116') return null;
      throw error;
    }
    return data;
  }

  static async findByEmail(email: string): Promise<Landlord | null> {
    const { data, error } = await supabase
      .from('landlords')
      .select('*')
      .eq('email', email)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data;
  }

  static async create(landlord: CreateLandlord): Promise<Landlord> {
    const { data, error } = await supabase
      .from('landlords')
      .insert(landlord)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async update(id: string, updates: Partial<CreateLandlord>): Promise<Landlord> {
    const { data, error } = await supabase
      .from('landlords')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('landlords')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
}

