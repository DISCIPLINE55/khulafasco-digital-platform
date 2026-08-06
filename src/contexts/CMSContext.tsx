import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { NewsArticle, Event, GalleryAlbum } from '@/data/mockData';
import { supabase } from '@/db/supabase';

interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'super_admin' | 'content_admin';
}

interface CMSContextType {
  // Auth
  currentUser: AdminUser | null;
  isAuthenticated: boolean;
  authLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;

  // News
  news: NewsArticle[];
  newsLoading: boolean;
  refreshNews: () => Promise<void>;
  createNews: (article: Omit<NewsArticle, 'id'>) => Promise<void>;
  updateNews: (id: string, article: Partial<NewsArticle>) => Promise<void>;
  deleteNews: (id: string) => Promise<void>;

  // Events
  events: Event[];
  eventsLoading: boolean;
  refreshEvents: () => Promise<void>;
  createEvent: (event: Omit<Event, 'id'>) => Promise<void>;
  updateEvent: (id: string, event: Partial<Event>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;

  // Gallery
  albums: GalleryAlbum[];
  albumsLoading: boolean;
  refreshAlbums: () => Promise<void>;
  createAlbum: (album: Omit<GalleryAlbum, 'id'>) => Promise<void>;
  updateAlbum: (id: string, album: Partial<GalleryAlbum>) => Promise<void>;
  deleteAlbum: (id: string) => Promise<void>;

  // Newsletter subscriptions
  newsletterEmails: string[];
  subscribeNewsletter: (email: string) => Promise<boolean>;

  // Contact submissions
  contactSubmissions: ContactSubmission[];
  contactLoading: boolean;
  refreshContacts: () => Promise<void>;
  submitContact: (data: Omit<ContactSubmission, 'id' | 'submittedAt'>) => Promise<void>;

  // Dashboard stats
  dashboardStats: DashboardStats | null;
  refreshStats: () => Promise<void>;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  submittedAt: string;
  status: 'new' | 'read' | 'replied';
}

export interface DashboardStats {
  total_students: number;
  total_staff: number;
  published_news: number;
  upcoming_events: number;
  gallery_albums: number;
  contact_messages: number;
  newsletter_subs: number;
  pending_applications: number;
}

const CMSContext = createContext<CMSContextType | null>(null);

// Map Supabase news row → local NewsArticle shape
// Note: PostgREST join returns category as {name: string} | null
function mapNewsRow(row: Record<string, unknown>): NewsArticle {
  // category may be the raw joined object {name: "..."}, a pre-extracted string, or null
  const categoryRaw = row.category;
  const categoryName =
    typeof categoryRaw === 'string'
      ? categoryRaw
      : categoryRaw && typeof categoryRaw === 'object' && 'name' in categoryRaw
        ? (categoryRaw as { name: string }).name
        : 'General';

  return {
    id: row.id as string,
    title: row.title as string,
    slug: row.slug as string,
    excerpt: (row.excerpt as string) ?? '',
    content: (row.content as string) ?? '',
    category: categoryName,
    imageUrl: (row.featured_image as string) ?? '',
    author: 'Communications Office',
    publishedAt: row.published_at
      ? (row.published_at as string).slice(0, 10)
      : (row.created_at as string).slice(0, 10),
    status: (row.status as NewsArticle['status']) ?? 'draft',
    featured: (row.is_featured as boolean) ?? false,
  };
}

// Derive frontend event status from event_date vs today
function deriveEventStatus(eventDateStr: string): Event['status'] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const eventDate = new Date(eventDateStr);
  eventDate.setHours(0, 0, 0, 0);
  if (eventDate > today) return 'upcoming';
  if (eventDate.getTime() === today.getTime()) return 'ongoing';
  return 'completed';
}

// Map Supabase event row → local Event shape
function mapEventRow(row: Record<string, unknown>): Event {
  return {
    id: row.id as string,
    title: row.title as string,
    description: (row.description as string) ?? '',
    date: row.event_date as string,
    time: (row.event_time as string) ?? undefined,
    location: (row.location as string) ?? '',
    category: (row.category as string) ?? 'General',
    imageUrl: (row.featured_image as string) ?? undefined,
    status: deriveEventStatus(row.event_date as string),
  };
}

// Map Supabase album row → local GalleryAlbum shape
function mapAlbumRow(row: Record<string, unknown>): GalleryAlbum {
  return {
    id: row.id as string,
    title: row.title as string,
    description: (row.description as string) ?? '',
    coverImage: (row.cover_image as string) ?? '',
    category: (row.category as string) ?? 'General',
    itemCount: 0,
    images: [],
  };
}

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // CMS data — starts empty; loaded from Supabase on mount
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [albums, setAlbums] = useState<GalleryAlbum[]>([]);
  const [newsLoading, setNewsLoading] = useState(false);
  const [eventsLoading, setEventsLoading] = useState(false);
  const [albumsLoading, setAlbumsLoading] = useState(false);

  const [newsletterEmails, setNewsletterEmails] = useState<string[]>([]);
  const [contactSubmissions, setContactSubmissions] = useState<ContactSubmission[]>([]);
  const [contactLoading, setContactLoading] = useState(false);
  const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(null);

  // ---- Auth: restore session from Supabase ----
  const resolveProfile = useCallback(async (userId: string, email: string) => {
    const { data } = await supabase
      .from('profiles')
      .select('id, full_name, role')
      .eq('id', userId)
      .maybeSingle();

    setCurrentUser({
      id: userId,
      email,
      name: data?.full_name ?? email,
      role: (data?.role === 'super_admin' ? 'super_admin' : 'content_admin'),
    });
    setAuthLoading(false);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        resolveProfile(data.session.user.id, data.session.user.email ?? '');
      } else {
        setAuthLoading(false);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        resolveProfile(session.user.id, session.user.email ?? '');
      } else {
        setCurrentUser(null);
        setAuthLoading(false);
      }
    });
    return () => listener.subscription.unsubscribe();
  }, [resolveProfile]);

  const login = async (email: string, password: string): Promise<boolean> => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return !error;
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setCurrentUser(null);
  };

  // ---- News ----
  const refreshNews = useCallback(async () => {
    setNewsLoading(true);
    const { data } = await supabase
      .from('news')
      .select('id, title, slug, excerpt, content, featured_image, status, published_at, created_at, is_featured, category_id, news_categories(name)')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(100);
    if (data && data.length > 0) {
      setNews(data.map(row => mapNewsRow({
        ...row,
        // flatten nested join: news_categories: {name} → category field
        category: (row.news_categories as { name?: string } | null)?.name ?? 'General',
      })));
    }
    setNewsLoading(false);
  }, []);

  const createNews = async (article: Omit<NewsArticle, 'id'>) => {
    const { data } = await supabase.from('news').insert({
      title: article.title,
      slug: article.slug || article.title.toLowerCase().replace(/\s+/g, '-'),
      excerpt: article.excerpt || null,
      content: article.content || null,
      featured_image: article.imageUrl || null,
      status: article.status,
      is_featured: article.featured,
      published_at: article.status === 'published' ? new Date().toISOString() : null,
    }).select('id').maybeSingle();
    if (data) await refreshNews();
    else setNews(prev => [{ ...article, id: Date.now().toString() }, ...prev]);
  };

  const updateNews = async (id: string, article: Partial<NewsArticle>) => {
    await supabase.from('news').update({
      ...(article.title && { title: article.title }),
      ...(article.slug && { slug: article.slug }),
      ...(article.excerpt !== undefined && { excerpt: article.excerpt }),
      ...(article.content !== undefined && { content: article.content }),
      ...(article.imageUrl !== undefined && { featured_image: article.imageUrl }),
      ...(article.status && { status: article.status }),
      ...(article.featured !== undefined && { is_featured: article.featured }),
    }).eq('id', id);
    await refreshNews();
  };

  const deleteNews = async (id: string) => {
    await supabase.from('news').update({ is_active: false, deleted_at: new Date().toISOString() }).eq('id', id);
    setNews(prev => prev.filter(a => a.id !== id));
  };

  // ---- Events ----
  const refreshEvents = useCallback(async () => {
    setEventsLoading(true);
    const { data } = await supabase
      .from('events')
      .select('id, title, description, event_date, event_time, location, category, featured_image, status')
      .eq('is_active', true)
      .order('event_date', { ascending: true })
      .limit(100);
    if (data && data.length > 0) {
      setEvents(data.map(row => mapEventRow(row as Record<string, unknown>)));
    }
    setEventsLoading(false);
  }, []);

  const createEvent = async (event: Omit<Event, 'id'>) => {
    await supabase.from('events').insert({
      title: event.title,
      slug: event.title.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now(),
      description: event.description || null,
      event_date: event.date,
      event_time: event.time || null,
      location: event.location || null,
      category: event.category || 'general',
      featured_image: event.imageUrl || null,
      status: 'published',
    });
    await refreshEvents();
  };

  const updateEvent = async (id: string, event: Partial<Event>) => {
    await supabase.from('events').update({
      ...(event.title && { title: event.title }),
      ...(event.description !== undefined && { description: event.description }),
      ...(event.date && { event_date: event.date }),
      ...(event.time !== undefined && { event_time: event.time }),
      ...(event.location !== undefined && { location: event.location }),
    }).eq('id', id);
    await refreshEvents();
  };

  const deleteEvent = async (id: string) => {
    await supabase.from('events').update({ is_active: false, deleted_at: new Date().toISOString() }).eq('id', id);
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  // ---- Gallery ----
  const refreshAlbums = useCallback(async () => {
    setAlbumsLoading(true);
    const { data } = await supabase
      .from('gallery_albums')
      .select('id, title, description, cover_image, category')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(100);
    if (data && data.length > 0) {
      setAlbums(data.map(row => mapAlbumRow(row as Record<string, unknown>)));
    }
    setAlbumsLoading(false);
  }, []);

  const createAlbum = async (album: Omit<GalleryAlbum, 'id'>) => {
    await supabase.from('gallery_albums').insert({
      title: album.title,
      slug: album.title.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now(),
      description: album.description || null,
      cover_image: album.coverImage || null,
      category: album.category || 'general',
    });
    await refreshAlbums();
  };

  const updateAlbum = async (id: string, album: Partial<GalleryAlbum>) => {
    await supabase.from('gallery_albums').update({
      ...(album.title && { title: album.title }),
      ...(album.description !== undefined && { description: album.description }),
      ...(album.coverImage !== undefined && { cover_image: album.coverImage }),
      ...(album.category !== undefined && { category: album.category }),
    }).eq('id', id);
    await refreshAlbums();
  };

  const deleteAlbum = async (id: string) => {
    await supabase.from('gallery_albums').update({ is_active: false, deleted_at: new Date().toISOString() }).eq('id', id);
    setAlbums(prev => prev.filter(a => a.id !== id));
  };

  // ---- Contact ----
  const refreshContacts = useCallback(async () => {
    if (!currentUser) return;
    setContactLoading(true);
    const { data } = await supabase
      .from('contact_messages')
      .select('id, name, email, phone, subject, message, status, created_at')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(100);
    if (data) {
      setContactSubmissions(data.map(row => ({
        id: row.id,
        name: row.name,
        email: row.email,
        phone: row.phone ?? undefined,
        subject: row.subject,
        message: row.message,
        status: row.status as ContactSubmission['status'],
        submittedAt: row.created_at,
      })));
    }
    setContactLoading(false);
  }, [currentUser]);

  const submitContact = async (data: Omit<ContactSubmission, 'id' | 'submittedAt'>): Promise<void> => {
    const { error } = await supabase.from('contact_messages').insert({
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      subject: data.subject,
      message: data.message,
    });
    if (error) throw new Error(error.message);
    setContactSubmissions(prev => [{
      ...data,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString(),
    }, ...prev]);
  };

  const subscribeNewsletter = async (email: string): Promise<boolean> => {
    if (newsletterEmails.includes(email)) return false;
    const { error } = await supabase
      .from('newsletter_subscriptions')
      .insert({ email });
    // code 23505 = unique_violation (already subscribed)
    if (!error || (error as { code?: string }).code === '23505') {
      if (!error) setNewsletterEmails(prev => [...prev, email]);
      return !error;
    }
    throw new Error(error.message);
  };
  // ---- Dashboard Stats ----
  const refreshStats = useCallback(async () => {
    const { data } = await supabase.rpc('get_dashboard_statistics');
    if (data) setDashboardStats(data as DashboardStats);
  }, []);

  // Load data on mount / after auth resolves
  useEffect(() => {
    if (!authLoading) {
      refreshNews();
      refreshEvents();
      refreshAlbums();
      if (currentUser) {
        refreshContacts();
        refreshStats();
      }
    }
  }, [authLoading, currentUser, refreshNews, refreshEvents, refreshAlbums, refreshContacts, refreshStats]);

  return (
    <CMSContext.Provider value={{
      currentUser,
      isAuthenticated: !!currentUser,
      authLoading,
      login,
      logout,
      news,
      newsLoading,
      refreshNews,
      createNews,
      updateNews,
      deleteNews,
      events,
      eventsLoading,
      refreshEvents,
      createEvent,
      updateEvent,
      deleteEvent,
      albums,
      albumsLoading,
      refreshAlbums,
      createAlbum,
      updateAlbum,
      deleteAlbum,
      newsletterEmails,
      subscribeNewsletter,
      contactSubmissions,
      contactLoading,
      refreshContacts,
      submitContact,
      dashboardStats,
      refreshStats,
    }}>
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = (): CMSContextType => {
  const context = useContext(CMSContext);
  if (!context) throw new Error('useCMS must be used within CMSProvider');
  return context;
};
