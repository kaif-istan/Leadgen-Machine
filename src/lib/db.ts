import { browserClient } from './supabase/client';
import type { Lead } from '@/types/lead';

export async function getLeads() {
  const { data, error } = await browserClient()
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Lead[];
}

export async function insertLead(lead: Partial<Lead>) {
  const { data, error } = await browserClient()
    .from('leads')
    .insert(lead)
    .select()
    .single();

  if (error) throw error;
  return data as Lead;
}

export async function updateLead(id: string, updates: Partial<Lead>) {
  const { data, error } = await browserClient()
    .from('leads')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as Lead;
}