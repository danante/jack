import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  LayoutDashboard,
  Map,
  Route as RouteIcon,
  Star,
  Image as ImageIcon,
  Settings as SettingsIcon,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '@/admin/AuthContext';
import { cn } from '@/lib/utils';

const navLinks = [
  { to: '/admin', label: 'Tableau de bord', icon: LayoutDashboard, end: true },
  { to: '/admin/destinations', label: 'Destinations', icon: Map, end: false },
  { to: '/admin/tours', label: 'Circuits', icon: RouteIcon, end: false },
  { to: '/admin/reviews', label: 'Avis', icon: Star, end: false },
  { to: '/admin/media', label: 'Médias', icon: ImageIcon, end: false },
  { to: '/admin/settings', label: 'Paramètres', icon: SettingsIcon, end: false },
];

/** Ossature de l'espace admin : sidebar de navigation + zone de contenu. */
export default function AdminLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="min-h-dvh bg-cream-100 lg:flex">
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {/* Sidebar */}
      <aside className="flex flex-col bg-forest-900 text-paper lg:fixed lg:inset-y-0 lg:w-64">
        <div className="flex items-center gap-3 border-b border-paper/10 px-6 py-5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-paper font-serif text-base font-semibold text-forest-900">
            M
          </span>
          <div className="leading-tight">
            <p className="font-serif text-base">Mada Jack's Safari</p>
            <p className="text-overline uppercase text-paper/50">Admin</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.end}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 rounded-md px-3 py-2.5 text-body-sm transition-colors',
                        isActive
                          ? 'bg-paper/10 text-paper'
                          : 'text-paper/70 hover:bg-paper/5 hover:text-paper',
                      )
                    }
                  >
                    <Icon size={18} aria-hidden="true" />
                    {link.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-paper/10 px-3 py-4">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-md px-3 py-2.5 text-body-sm text-paper/70 transition-colors hover:bg-paper/5 hover:text-paper"
          >
            <ExternalLink size={18} aria-hidden="true" />
            Voir le site
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-body-sm text-paper/70 transition-colors hover:bg-paper/5 hover:text-paper"
          >
            <LogOut size={18} aria-hidden="true" />
            Se déconnecter
          </button>
          {user?.email && (
            <p className="truncate px-3 pt-3 text-body-sm text-paper/40">{user.email}</p>
          )}
        </div>
      </aside>

      {/* Contenu */}
      <div className="flex-1 lg:pl-64">
        <main className="mx-auto max-w-5xl px-6 py-8 lg:px-10 lg:py-12">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
