import { useOverlayHeader } from '@/context/HeaderModeContext';
import Seo from '@/components/Seo';
import { seo } from '@/data/seo';
import PageHero from '@/components/sections/PageHero';
import AboutStory from '@/components/sections/AboutStory';
import MadagascarMap from '@/components/sections/MadagascarMap';
import ProcessSteps from '@/components/sections/ProcessSteps';
import TrustSignals from '@/components/sections/TrustSignals';
import CtaBanner from '@/components/sections/CtaBanner';
import { useLocale } from '@/hooks/useLocale';
import { pages } from '@/data/pages';
import { home } from '@/data/home';

export default function About() {
  useOverlayHeader();
  const { tx } = useLocale();
  const h = pages.about.hero;

  return (
    <>
      <Seo title={seo.about.title} description={seo.about.description} path="/about" />
      <PageHero overline={tx(h.overline)} title={tx(h.title)} subtitle={tx(h.subtitle)} />
      <AboutStory />
      <MadagascarMap />
      <ProcessSteps />
      <TrustSignals />
      <CtaBanner copy={home.finalCta} />
    </>
  );
}
