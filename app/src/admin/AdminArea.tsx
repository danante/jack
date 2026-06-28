import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/admin/AuthContext';
import { ToastProvider } from '@/admin/components/Toast';
import { ConfirmProvider } from '@/admin/components/ConfirmDialog';
import ProtectedRoute from '@/admin/ProtectedRoute';
import AdminLayout from '@/admin/AdminLayout';
import Login from '@/admin/pages/Login';
import Dashboard from '@/admin/pages/Dashboard';
import Destinations from '@/admin/pages/Destinations';
import Tours from '@/admin/pages/Tours';
import Reviews from '@/admin/pages/Reviews';
import Media from '@/admin/pages/Media';
import Settings from '@/admin/pages/Settings';

/**
 * Espace admin isolé (chargé en chunk lazy) : Supabase n'est importé que sur /admin,
 * jamais sur le site public. Routes relatives à /admin/*.
 */
export default function AdminArea() {
  return (
    <AuthProvider>
      <ToastProvider>
        <ConfirmProvider>
          <Routes>
            <Route path="login" element={<Login />} />
            <Route
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="destinations" element={<Destinations />} />
              <Route path="tours" element={<Tours />} />
              <Route path="reviews" element={<Reviews />} />
              <Route path="media" element={<Media />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>
        </ConfirmProvider>
      </ToastProvider>
    </AuthProvider>
  );
}
