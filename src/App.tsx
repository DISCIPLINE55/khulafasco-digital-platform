import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import IntersectObserver from '@/components/common/IntersectObserver';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import { Toaster } from '@/components/ui/sonner';
import { CMSProvider, useCMS } from '@/contexts/CMSContext';
import { routes } from './routes';
import NotFound from './pages/NotFound';

// Route guard: redirects unauthenticated users away from admin pages
const AdminGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, authLoading } = useCMS();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-6 w-6 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

// Redirect already-authenticated users away from /admin/login
const LoginGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, authLoading } = useCMS();

  if (authLoading) return null;
  if (isAuthenticated) return <Navigate to="/admin" replace />;
  return <>{children}</>;
};

const AppRoutes: React.FC = () => (
  <>
    <IntersectObserver />
    <Routes>
      {routes.map((route, index) => {
        if (route.path === '/admin/login') {
          return (
            <Route key={index} path={route.path} element={
              <LoginGuard>{route.element}</LoginGuard>
            } />
          );
        }
        if (route.admin && !route.public) {
          return (
            <Route key={index} path={route.path} element={
              <AdminGuard>{route.element}</AdminGuard>
            } />
          );
        }
        return <Route key={index} path={route.path} element={route.element} />;
      })}
      {/* 404 catch-all */}
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Toaster richColors position="top-right" />
  </>
);

const App: React.FC = () => (
  <ErrorBoundary>
    <CMSProvider>
      <Router>
        <AppRoutes />
      </Router>
    </CMSProvider>
  </ErrorBoundary>
);

export default App;
