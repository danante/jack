import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  /** Largeur réduite pour les blocs de texte long (lisibilité ~720px). */
  narrow?: boolean;
}

/** Conteneur centré avec largeur max et marges latérales responsives. */
export default function Container({ children, className, narrow = false }: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-4 sm:px-6 lg:px-8',
        narrow ? 'max-w-3xl' : 'max-w-[1200px]',
        className,
      )}
    >
      {children}
    </div>
  );
}
