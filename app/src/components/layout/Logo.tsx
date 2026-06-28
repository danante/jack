import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

interface LogoProps {
  /** Variante pour fond sombre (header overlay, footer). */
  onDark?: boolean;
  className?: string;
}

/**
 * Logo PLACEHOLDER typographique : monogramme « M » + wordmark + sous-titre.
 * Le vrai logo le remplacera plus tard sans changer cette API.
 */
export default function Logo({ onDark = false, className }: LogoProps) {
  const { t } = useTranslation();

  return (
    <Link to="/" className={cn('flex items-center gap-3', className)} aria-label={t('brand.name')}>
      <span
        className={cn(
          'grid h-10 w-10 shrink-0 place-items-center rounded-full font-serif text-lg font-semibold',
          onDark ? 'bg-paper text-forest-900' : 'bg-forest-900 text-paper',
        )}
        aria-hidden="true"
      >
        M
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn('font-serif text-lg font-medium', onDark ? 'text-paper' : 'text-ink-900')}
        >
          {t('brand.name')}
        </span>
        <span className={cn('mt-1 text-overline uppercase', onDark ? 'text-paper/60' : 'text-ink-400')}>
          {t('brand.subtitle')}
        </span>
      </span>
    </Link>
  );
}
