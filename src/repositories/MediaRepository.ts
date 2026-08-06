// Repository: Media — reads/writes media table + Supabase Storage
import { supabase } from '@/db/supabase';

export interface MediaRow {
  id: string;
  filename: string;
  original_name: string | null;
  file_url: string;
  file_type: string | null;
  file_size: number | null;
  bucket: string | null;
  storage_path: string | null;
  created_at: string;
}

const MediaRepository = {
  async list(limit = 200): Promise<MediaRow[]> {
    const { data, error } = await supabase
      .from('media')
      .select('id, filename, original_name, file_url, file_type, file_size, bucket, storage_path, created_at')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error || !data) return [];
    return data as MediaRow[];
  },

  async uploadFile(bucket: string, path: string, file: File): Promise<string | null> {
    const { error } = await supabase.storage.from(bucket).upload(path, file, { upsert: true });
    if (error) return null;
    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    return data.publicUrl;
  },

  async softDelete(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('media')
      .update({ is_active: false })
      .eq('id', id);
    return !error;
  },
};

export default MediaRepository;
