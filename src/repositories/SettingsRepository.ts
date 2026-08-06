// Repository: Settings — reads/writes site_settings table
import { supabase } from '@/db/supabase';

export interface SiteSetting {
  id: string;
  key: string;
  value: string | null;
  label: string | null;
  group: string | null;
}

const SettingsRepository = {
  async getAll(): Promise<SiteSetting[]> {
    const { data, error } = await supabase
      .from('site_settings')
      .select('id, key, value, label, group')
      .order('group', { ascending: true });
    if (error || !data) return [];
    return data as SiteSetting[];
  },

  async get(key: string): Promise<string | null> {
    const { data } = await supabase
      .from('site_settings')
      .select('value')
      .eq('key', key)
      .maybeSingle();
    return (data as { value: string | null } | null)?.value ?? null;
  },

  async set(key: string, value: string): Promise<boolean> {
    const { error } = await supabase
      .from('site_settings')
      .update({ value })
      .eq('key', key);
    return !error;
  },
};

export default SettingsRepository;
