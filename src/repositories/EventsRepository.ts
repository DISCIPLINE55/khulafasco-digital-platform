// Repository: Events — all Supabase events queries live here
import { supabase } from '@/db/supabase';
import type { Event } from '@/data/mockData';

function toEvent(row: Record<string, unknown>): Event {
  return {
    id: row.id as string,
    title: row.title as string,
    description: (row.description as string) ?? '',
    date: row.event_date as string,
    time: (row.event_time as string) ?? undefined,
    location: (row.location as string) ?? '',
    category: (row.category as string) ?? 'General',
    imageUrl: (row.featured_image as string) ?? undefined,
    status: new Date(row.event_date as string) >= new Date() ? 'upcoming' : 'completed',
  };
}

const EventsRepository = {
  async list(): Promise<Event[]> {
    const { data, error } = await supabase
      .from('events')
      .select('id, title, description, event_date, event_time, location, category, featured_image, status')
      .eq('is_active', true)
      .order('event_date', { ascending: true })
      .limit(200);
    if (error || !data) return [];
    return data.map(row => toEvent(row as Record<string, unknown>));
  },

  async create(event: Omit<Event, 'id'>): Promise<Event | null> {
    const slug = event.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '-' + Date.now();
    const { data, error } = await supabase
      .from('events')
      .insert({
        title: event.title,
        slug,
        description: event.description || null,
        event_date: event.date,
        event_time: event.time || null,
        location: event.location || null,
        category: event.category || 'general',
        featured_image: event.imageUrl || null,
        status: 'published',
        is_active: true,
      })
      .select('id, title, description, event_date, event_time, location, category, featured_image, status')
      .maybeSingle();
    if (error || !data) return null;
    return toEvent(data as Record<string, unknown>);
  },

  async update(id: string, patch: Partial<Event>): Promise<boolean> {
    const { error } = await supabase
      .from('events')
      .update({
        ...(patch.title !== undefined && { title: patch.title }),
        ...(patch.description !== undefined && { description: patch.description }),
        ...(patch.date !== undefined && { event_date: patch.date }),
        ...(patch.time !== undefined && { event_time: patch.time }),
        ...(patch.location !== undefined && { location: patch.location }),
        ...(patch.category !== undefined && { category: patch.category }),
        ...(patch.imageUrl !== undefined && { featured_image: patch.imageUrl }),
      })
      .eq('id', id);
    return !error;
  },

  async softDelete(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('events')
      .update({ is_active: false, deleted_at: new Date().toISOString() })
      .eq('id', id);
    return !error;
  },
};

export default EventsRepository;
