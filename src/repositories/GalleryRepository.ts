// Repository: Gallery — all Supabase gallery_albums + gallery queries live here
import { supabase } from '@/db/supabase';
import type { GalleryAlbum } from '@/data/mockData';

function toAlbum(row: Record<string, unknown>): GalleryAlbum {
  return {
    id: row.id as string,
    title: row.title as string,
    description: (row.description as string) ?? '',
    coverImage: (row.cover_image as string) ?? '',
    category: (row.category as string) ?? 'General',
    itemCount: (row.item_count as number) ?? 0,
    images: [],
  };
}

const GalleryRepository = {
  async listAlbums(): Promise<GalleryAlbum[]> {
    const { data, error } = await supabase
      .from('gallery_albums')
      .select('id, title, description, cover_image, category')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(200);
    if (error || !data) return [];
    return data.map(row => toAlbum(row as Record<string, unknown>));
  },

  async createAlbum(album: Omit<GalleryAlbum, 'id'>): Promise<GalleryAlbum | null> {
    const slug = album.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '-' + Date.now();
    const { data, error } = await supabase
      .from('gallery_albums')
      .insert({
        title: album.title,
        slug,
        description: album.description || null,
        cover_image: album.coverImage || null,
        category: album.category || 'general',
        is_active: true,
      })
      .select('id, title, description, cover_image, category')
      .maybeSingle();
    if (error || !data) return null;
    return toAlbum(data as Record<string, unknown>);
  },

  async updateAlbum(id: string, patch: Partial<GalleryAlbum>): Promise<boolean> {
    const { error } = await supabase
      .from('gallery_albums')
      .update({
        ...(patch.title !== undefined && { title: patch.title }),
        ...(patch.description !== undefined && { description: patch.description }),
        ...(patch.coverImage !== undefined && { cover_image: patch.coverImage }),
        ...(patch.category !== undefined && { category: patch.category }),
      })
      .eq('id', id);
    return !error;
  },

  async softDeleteAlbum(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('gallery_albums')
      .update({ is_active: false, deleted_at: new Date().toISOString() })
      .eq('id', id);
    return !error;
  },
};

export default GalleryRepository;
