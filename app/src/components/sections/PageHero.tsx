import type { ReactNode } from 'react';
import Container from '@/components/ui/Container';

interface PageHeroProps {
  overline: string;
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
}

/** Hero sombre des pages internes (header en mode overlay par-dessus). */
export default function PageHero({ overline, title, subtitle, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-900">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(120% 110% at 72% 0%, #3a2a14 0%, #16271a 50%, #0e1a10 100%)',
        }}
      />
      <Container className="pb-20 pt-36 lg:pb-24 lg:pt-44">
        <p className="text-overline uppercase text-amber-500">{overline}</p>
        <h1 className="mt-4 max-w-4xl text-display-lg text-paper">{title}</h1>
        {subtitle && <p className="mt-5 max-w-2xl text-body-lg text-paper/75">{subtitle}</p>}
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </section>
  );
}
