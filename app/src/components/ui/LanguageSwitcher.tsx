import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES, type Language } from '@/i18n';
import { cn } from '@/lib/utils';

interface LanguageSwitcherProps {
  className?: string;
  /** Adapte les couleurs pour un fond sombre (footer). */
  onDark?: boolean;
}

/** Sélecteur de langue FR | EN (MG prévu en post-v1). */
export default function LanguageSwitcher({ className, onDark = false }: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation();
  const current = i18n.resolvedLanguage;

  return (
    <div
      className={cn('flex items-center gap-1', className)}
      role="group"
      aria-label={t('language.switch')}
    >
      {SUPPORTED_LANGUAGES.map((lng: Language, index) => {
        const active = current === lng;
        return (
          <span key={lng} className="flex items-center">
            {index > 0 && (
              <span className={cn('px-1 text-body-sm', onDark ? 'text-paper/40' : 'text-ink-400')}>
                ·
              </span>
            )}
            <button
              type="button"
              onClick={() => i18n.changeLanguage(lng)}
              aria-pressed={active}
              className={cn(
                'rounded-sm px-1 text-body-sm font-medium uppercase transition-colors',
                active
                  ? 'text-amber-500'
                  : onDark
                    ? 'text-paper/70 hover:text-paper'
                    : 'text-ink-600 hover:text-ink-900',
              )}
            >
              {lng}
            </button>
          </span>
        );
      })}
    </div>
  );
}
