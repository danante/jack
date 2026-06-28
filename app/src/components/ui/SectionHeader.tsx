import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useLocale } from '@/hooks/useLocale';
import type { AccentTitle } from '@/types';

/** Mot-accent serif italique (couleur ambre) à insérer dans un titre. */
export function Accent({ children, className }: { children: ReactNode; className?: string }) {
  return <em className={cn('italic text-amber-500', className)}>{children}</em>;
}

/** Rend un titre `AccentTitle` localisé : lead + mot-accent + trail. */
export function AccentTitleText({ value }: { value: AccentTitle }) {
  const { tx } = useLocale();
  return (
    <>
      {tx(value.lead)} <Accent>{tx(value.accent)}</Accent> {tx(value.trail)}
    </>
  );
}

interface SectionHeaderProps {
  overline?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  /** Élément optionnel à droite (ex. lien « Toutes les destinations »). */
  action?: ReactNode;
  titleClassName?: string;
  className?: string;
}

/** En-tête de section : overline + titre (avec mot-accent) + description + action. */
export default function SectionHeader({
  overline,
  title,
  description,
  align = 'left',
  tone = 'light',
  action,
  titleClassName,
  className,
}: SectionHeaderProps) {
  const isDark = tone === 'dark';
  const centered = align === 'center';

  return (
    <div className={cn(centered && 'text-center', className)}>
      <div
        className={cn(
          'flex gap-6',
          action ? 'flex-col md:flex-row md:items-end md:justify-between' : 'flex-col',
        )}
      >
        <div className={cn('max-w-2xl', centered && 'mx-auto')}>
          {overline && <p className="text-overline text-amber-500">{overline}</p>}
          <h2 className={cn('mt-3 text-h1', isDark ? 'text-paper' : 'text-ink-900', titleClassName)}>
            {title}
          </h2>
          {description && (
            <p className={cn('mt-4 text-body-lg', isDark ? 'text-paper/70' : 'text-ink-600')}>
              {description}
            </p>
          )}
        </div>
        {action && <div className={cn('shrink-0', centered && 'mx-auto')}>{action}</div>}
      </div>
    </div>
  );
}
