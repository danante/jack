import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Map, Route as RouteIcon, Star, Image as ImageIcon, Settings as SettingsIcon } from 'lucide-react';
import AdminPageHeader from '@/admin/components/AdminPageHeader';
import { useAuth } from '@/admin/AuthContext';

const cards = [
  { to: '/admin/destinations', label: 'Destinations', icon: Map, hint: 'Régions & lieux phares' },
  { to: '/admin/tours', label: 'Circuits', icon: RouteIcon, hint: 'Itinéraires signature' },
  { to: '/admin/reviews', label: 'Avis', icon: Star, hint: 'Témoignages voyageurs' },
  { to: '/admin/media', label: 'Médias', icon: ImageIcon, hint: 'Photos & vidéos (Cloudinary)' },
  { to: '/admin/settings', label: 'Paramètres', icon: SettingsIcon, hint: 'Coordonnées & options' },
];

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <>
      <Helmet>
        <title>Tableau de bord — Admin Mada Jack's Safari</title>
      </Helmet>
      <AdminPageHeader
        title="Tableau de bord"
        description={`Bienvenue${user?.email ? `, ${user.email}` : ''}. Gérez le contenu du site depuis cet espace.`}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.to}
              to={card.to}
              className="group rounded-lg border border-sand-300 bg-cream-50 p-6 transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-amber-500/10 text-amber-500">
                <Icon size={22} aria-hidden="true" />
              </span>
              <p className="mt-4 font-serif text-h3 text-ink-900">{card.label}</p>
              <p className="mt-1 text-body-sm text-ink-600">{card.hint}</p>
            </Link>
          );
        })}
      </div>
    </>
  );
}
