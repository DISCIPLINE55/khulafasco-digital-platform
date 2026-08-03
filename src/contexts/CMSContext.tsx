import React, { createContext, useContext, useState, useEffect } from 'react';
import type { NewsArticle, Event, GalleryAlbum } from '@/data/mockData';
import { NEWS_ARTICLES, EVENTS, GALLERY_ALBUMS } from '@/data/mockData';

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
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;

  // News
  news: NewsArticle[];
  createNews: (article: Omit<NewsArticle, 'id'>) => void;
  updateNews: (id: string, article: Partial<NewsArticle>) => void;
  deleteNews: (id: string) => void;

  // Events
  events: Event[];
  createEvent: (event: Omit<Event, 'id'>) => void;
  updateEvent: (id: string, event: Partial<Event>) => void;
  deleteEvent: (id: string) => void;

  // Gallery
  albums: GalleryAlbum[];
  createAlbum: (album: Omit<GalleryAlbum, 'id'>) => void;
  updateAlbum: (id: string, album: Partial<GalleryAlbum>) => void;
  deleteAlbum: (id: string) => void;

  // Newsletter subscriptions
  newsletterEmails: string[];
  subscribeNewsletter: (email: string) => boolean;

  // Contact submissions
  contactSubmissions: ContactSubmission[];
  submitContact: (data: Omit<ContactSubmission, 'id' | 'submittedAt'>) => void;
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

const CMSContext = createContext<CMSContextType | null>(null);

const DEMO_ADMINS: AdminUser[] = [
  { id: '1', email: 'admin@akais.edu.gh', name: 'Super Administrator', role: 'super_admin' },
  { id: '2', email: 'content@akais.edu.gh', name: 'Content Administrator', role: 'content_admin' },
];

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);
  const [news, setNews] = useState<NewsArticle[]>(NEWS_ARTICLES);
  const [events, setEvents] = useState<Event[]>(EVENTS);
  const [albums, setAlbums] = useState<GalleryAlbum[]>(GALLERY_ALBUMS);
  const [newsletterEmails, setNewsletterEmails] = useState<string[]>([]);
  const [contactSubmissions, setContactSubmissions] = useState<ContactSubmission[]>([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('akais_admin_user');
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('akais_admin_user');
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Demo auth — in production, use Firebase Auth
    const user = DEMO_ADMINS.find(u => u.email === email);
    if (user && password === 'admin123') {
      setCurrentUser(user);
      localStorage.setItem('akais_admin_user', JSON.stringify(user));
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('akais_admin_user');
  };

  const createNews = (article: Omit<NewsArticle, 'id'>) => {
    const newArticle: NewsArticle = { ...article, id: Date.now().toString() };
    setNews(prev => [newArticle, ...prev]);
  };

  const updateNews = (id: string, article: Partial<NewsArticle>) => {
    setNews(prev => prev.map(a => a.id === id ? { ...a, ...article } : a));
  };

  const deleteNews = (id: string) => {
    setNews(prev => prev.filter(a => a.id !== id));
  };

  const createEvent = (event: Omit<Event, 'id'>) => {
    const newEvent: Event = { ...event, id: Date.now().toString() };
    setEvents(prev => [newEvent, ...prev]);
  };

  const updateEvent = (id: string, event: Partial<Event>) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, ...event } : e));
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  const createAlbum = (album: Omit<GalleryAlbum, 'id'>) => {
    const newAlbum: GalleryAlbum = { ...album, id: Date.now().toString() };
    setAlbums(prev => [newAlbum, ...prev]);
  };

  const updateAlbum = (id: string, album: Partial<GalleryAlbum>) => {
    setAlbums(prev => prev.map(a => a.id === id ? { ...a, ...album } : a));
  };

  const deleteAlbum = (id: string) => {
    setAlbums(prev => prev.filter(a => a.id !== id));
  };

  const subscribeNewsletter = (email: string): boolean => {
    if (newsletterEmails.includes(email)) return false;
    setNewsletterEmails(prev => [...prev, email]);
    return true;
  };

  const submitContact = (data: Omit<ContactSubmission, 'id' | 'submittedAt'>) => {
    const submission: ContactSubmission = {
      ...data,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString(),
    };
    setContactSubmissions(prev => [submission, ...prev]);
  };

  return (
    <CMSContext.Provider value={{
      currentUser,
      isAuthenticated: !!currentUser,
      login,
      logout,
      news,
      createNews,
      updateNews,
      deleteNews,
      events,
      createEvent,
      updateEvent,
      deleteEvent,
      albums,
      createAlbum,
      updateAlbum,
      deleteAlbum,
      newsletterEmails,
      subscribeNewsletter,
      contactSubmissions,
      submitContact,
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
