import type { ReactNode } from 'react';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AcademicsPage from './pages/AcademicsPage';
import AdmissionsPage from './pages/AdmissionsPage';
import StudentLifePage from './pages/StudentLifePage';
import IslamicLifePage from './pages/IslamicLifePage';
import GalleryPage from './pages/GalleryPage';
import NewsPage from './pages/NewsPage';
import NewsDetailPage from './pages/NewsDetailPage';
import EventsPage from './pages/EventsPage';
import ContactPage from './pages/ContactPage';
import NotFound from './pages/NotFound';

// Admin pages
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminResetPasswordPage from './pages/admin/AdminResetPasswordPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminNewsPage from './pages/admin/AdminNewsPage';
import AdminNewsEditor from './pages/admin/AdminNewsEditor';
import AdminEventsPage from './pages/admin/AdminEventsPage';
import AdminGalleryPage from './pages/admin/AdminGalleryPage';
import AdminPagesPage from './pages/admin/AdminPagesPage';
import AdminMediaPage from './pages/admin/AdminMediaPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';

export interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
  /** Accessible without login. Routes without this flag require authentication. Has no effect when RouteGuard is not in use. */
  public?: boolean;
  admin?: boolean;
}

export const routes: RouteConfig[] = [
  // Public routes
  { name: 'Home', path: '/', element: <HomePage />, public: true },
  { name: 'About', path: '/about', element: <AboutPage />, public: true },
  { name: 'Academics', path: '/academics', element: <AcademicsPage />, public: true },
  { name: 'Admissions', path: '/admissions', element: <AdmissionsPage />, public: true },
  { name: 'Student Life', path: '/student-life', element: <StudentLifePage />, public: true },
  { name: 'Islamic Life', path: '/islamic-life', element: <IslamicLifePage />, public: true },
  { name: 'Gallery', path: '/gallery', element: <GalleryPage />, public: true },
  { name: 'News', path: '/news', element: <NewsPage />, public: true },
  { name: 'News Detail', path: '/news/:slug', element: <NewsDetailPage />, public: true },
  { name: 'Events', path: '/events', element: <EventsPage />, public: true },
  { name: 'Contact', path: '/contact', element: <ContactPage />, public: true },
  { name: 'Not Found', path: '/404', element: <NotFound />, public: true },

  // Admin routes
  { name: 'Admin Login', path: '/admin/login', element: <AdminLoginPage />, public: true, admin: true },
  { name: 'Admin Reset Password', path: '/admin/reset-password', element: <AdminResetPasswordPage />, public: true, admin: true },
  { name: 'Admin Dashboard', path: '/admin', element: <AdminDashboard />, admin: true },
  { name: 'Admin News', path: '/admin/news', element: <AdminNewsPage />, admin: true },
  { name: 'Admin News New', path: '/admin/news/new', element: <AdminNewsEditor />, admin: true },
  { name: 'Admin News Edit', path: '/admin/news/:id/edit', element: <AdminNewsEditor />, admin: true },
  { name: 'Admin Events', path: '/admin/events', element: <AdminEventsPage />, admin: true },
  { name: 'Admin Gallery', path: '/admin/gallery', element: <AdminGalleryPage />, admin: true },
  { name: 'Admin Pages', path: '/admin/pages', element: <AdminPagesPage />, admin: true },
  { name: 'Admin Media', path: '/admin/media', element: <AdminMediaPage />, admin: true },
  { name: 'Admin Users', path: '/admin/users', element: <AdminUsersPage />, admin: true },
  { name: 'Admin Settings', path: '/admin/settings', element: <AdminSettingsPage />, admin: true },
];
