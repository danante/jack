import { useEffect, lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import Layout from '@/components/layout/Layout';

// Pages publiques chargées à la demande (code-splitting par route).
const Home = lazy(() => import('@/pages/Home'));
const About = lazy(() => import('@/pages/About'));
const Destinations = lazy(() => import('@/pages/Destinations'));
const Tours = lazy(() => import('@/pages/Tours'));
const Reviews = lazy(() => import('@/pages/Reviews'));
const Contact = lazy(() => import('@/pages/Contact'));
const NotFound = lazy(() => import('@/pages/NotFound'));

// Espace admin isolé (Supabase chargé uniquement ici).
const AdminArea = lazy(() => import('@/admin/AdminArea'));

const adminFallback = (
  <div className="grid min-h-dvh place-items-center bg-cream-100 text-body-sm text-ink-600">
    Chargement…
  </div>
);

export default function App() {
  const { i18n } = useTranslation();

  // Garde l'attribut lang du document synchronisé avec la langue active.
  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="destinations" element={<Destinations />} />
        <Route path="tours" element={<Tours />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="/admin/*" element={<Suspense fallback={adminFallback}>{<AdminArea />}</Suspense>} />
    </Routes>
  );
}
