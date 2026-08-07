import { lazy, Suspense, type ReactNode } from 'react';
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

// Admin pages — lazy-loaded so they are code-split out of the main bundle
const AdminLoginPage        = lazy(() => import('./pages/admin/AdminLoginPage'));
const AdminResetPasswordPage = lazy(() => import('./pages/admin/AdminResetPasswordPage'));
const AdminDashboard        = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminNewsPage         = lazy(() => import('./pages/admin/AdminNewsPage'));
const AdminNewsEditor       = lazy(() => import('./pages/admin/AdminNewsEditor'));
const AdminEventsPage       = lazy(() => import('./pages/admin/AdminEventsPage'));
const AdminGalleryPage      = lazy(() => import('./pages/admin/AdminGalleryPage'));
const AdminPagesPage        = lazy(() => import('./pages/admin/AdminPagesPage'));
const AdminMediaPage        = lazy(() => import('./pages/admin/AdminMediaPage'));
const AdminUsersPage        = lazy(() => import('./pages/admin/AdminUsersPage'));
const AdminSettingsPage     = lazy(() => import('./pages/admin/AdminSettingsPage'));

// Thin suspense wrapper used by all lazy admin routes
const AdminSuspense = ({ children }: { children: ReactNode }) => (
  <Suspense fallback={
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
    </div>
  }>
    {children}
  </Suspense>
);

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
  // Public routes (eagerly loaded — needed for first-paint SEO + UX)
  { name: 'Home',         path: '/',             element: <HomePage />,       public: true },
  { name: 'About',        path: '/about',        element: <AboutPage />,      public: true },
  { name: 'Academics',    path: '/academics',    element: <AcademicsPage />,  public: true },
  { name: 'Admissions',   path: '/admissions',   element: <AdmissionsPage />, public: true },
  { name: 'Student Life', path: '/student-life', element: <StudentLifePage />,public: true },
  { name: 'Islamic Life', path: '/islamic-life', element: <IslamicLifePage />,public: true },
  { name: 'Gallery',      path: '/gallery',      element: <GalleryPage />,    public: true },
  { name: 'News',         path: '/news',         element: <NewsPage />,       public: true },
  { name: 'News Detail',  path: '/news/:slug',   element: <NewsDetailPage />, public: true },
  { name: 'Events',       path: '/events',       element: <EventsPage />,     public: true },
  { name: 'Contact',      path: '/contact',      element: <ContactPage />,    public: true },
  { name: 'Not Found',    path: '/404',          element: <NotFound />,       public: true },

  // Admin routes (lazy — split into a separate chunk, only downloaded when needed)
  { name: 'Admin Login',          path: '/admin/login',         element: <AdminSuspense><AdminLoginPage /></AdminSuspense>,         public: true, admin: true },
  { name: 'Admin Reset Password', path: '/admin/reset-password',element: <AdminSuspense><AdminResetPasswordPage /></AdminSuspense>, public: true, admin: true },
  { name: 'Admin Dashboard',      path: '/admin',               element: <AdminSuspense><AdminDashboard /></AdminSuspense>,         admin: true },
  { name: 'Admin News',           path: '/admin/news',          element: <AdminSuspense><AdminNewsPage /></AdminSuspense>,          admin: true },
  { name: 'Admin News New',       path: '/admin/news/new',      element: <AdminSuspense><AdminNewsEditor /></AdminSuspense>,        admin: true },
  { name: 'Admin News Edit',      path: '/admin/news/:id/edit', element: <AdminSuspense><AdminNewsEditor /></AdminSuspense>,        admin: true },
  { name: 'Admin Events',         path: '/admin/events',        element: <AdminSuspense><AdminEventsPage /></AdminSuspense>,        admin: true },
  { name: 'Admin Gallery',        path: '/admin/gallery',       element: <AdminSuspense><AdminGalleryPage /></AdminSuspense>,       admin: true },
  { name: 'Admin Pages',          path: '/admin/pages',         element: <AdminSuspense><AdminPagesPage /></AdminSuspense>,         admin: true },
  { name: 'Admin Media',          path: '/admin/media',         element: <AdminSuspense><AdminMediaPage /></AdminSuspense>,         admin: true },
  { name: 'Admin Users',          path: '/admin/users',         element: <AdminSuspense><AdminUsersPage /></AdminSuspense>,         admin: true },
  { name: 'Admin Settings',       path: '/admin/settings',      element: <AdminSuspense><AdminSettingsPage /></AdminSuspense>,      admin: true },
];
