import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface ImageCardProps {
  title: ReactNode;
  overline?: string;
  /** Chemin d'image (local/public). Cloudinary non connecté à ce stade. */
  image?: string;
  alt?: string;
  /** Badge optionnel en haut à droite (ex. nombre de photos). */
  badge?: ReactNode;
  to?: string;
  href?: string;
  /** `feature` = carte mise en avant (plus grande dans une mosaïque). */
  size?: 'sm' | 'feature';
  className?: string;
}

/**
 * Carte visuelle (destinations, temps forts) : image plein cadre + dégradé +
 * contenu en bas. Image manquante → fond vert forêt (fallback propre).
 */
export default function ImageCard({
  title,
  overline,
  image,
  alt,
  badge,
  to,
  href,
  size = 'sm',
  className,
}: ImageCardProps) {
  const classes = cn(
    'group relative block overflow-hidden rounded-lg shadow-sm transition-shadow duration-200 hover:shadow-md',
    size === 'feature' ? 'aspect-[4/5] lg:aspect-auto lg:h-full' : 'aspect-[4/3]',
    className,
  );

  const inner = (
    <>
      {image ? (
        <img
          src={image}
          alt={alt ?? ''}
          loading="lazy"
          decoding="async"
          width={1200}
          height={800}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 bg-forest-800" aria-hidden="true" />
      )}
      <div className="absolute inset-0 bg-linear-to-t from-forest-900/85 via-forest-900/20 to-transparent" />
      {badge && <div className="absolute right-3 top-3">{badge}</div>}
      <div className="absolute inset-x-0 bottom-0 p-5">
        {overline && <p className="text-overline text-paper/80">{overline}</p>}
        <h3 className="mt-1 font-serif text-h3 text-paper">{title}</h3>
      </div>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes}>
        {inner}
      </a>
    );
  }
  return <div className={classes}>{inner}</div>;
}
