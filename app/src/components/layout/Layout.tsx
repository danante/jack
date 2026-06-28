import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp';
import SkipLink from '@/components/layout/SkipLink';
import StructuredData from '@/components/StructuredData';
import { HeaderModeProvider, useHeaderMode } from '@/context/HeaderModeContext';
import { ContentProvider } from '@/context/ContentContext';
import { cn } from '@/lib/utils';

/** Contenu interne (a accès au mode du header pour gérer l'offset du <main>). */
function LayoutShell() {
  const { mode } = useHeaderMode();
  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <StructuredData />
      <Header />
      {/* En mode `solid`, on compense la hauteur du header fixe (h-20).
          En mode `overlay`, le hero passe sous le header transparent. */}
      <main id="main" className={cn('flex-1', mode === 'solid' && 'pt-20')}>
        <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

/** Ossature commune : header + contenu + footer + WhatsApp flottant. */
export default function Layout() {
  return (
    <HeaderModeProvider>
      <ContentProvider>
        <LayoutShell />
      </ContentProvider>
    </HeaderModeProvider>
  );
}
