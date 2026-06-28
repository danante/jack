import { useOverlayHeader } from '@/context/HeaderModeContext';
import Seo from '@/components/Seo';
import { seo } from '@/data/seo';
import Hero from '@/components/sections/Hero';
import TrustBar from '@/components/sections/TrustBar';
import WhyJack from '@/components/sections/WhyJack';
import FeaturedDestinations from '@/components/sections/FeaturedDestinations';
import MadagascarMap from '@/components/sections/MadagascarMap';
import SignatureJourneys from '@/components/sections/SignatureJourneys';
import Testimonials from '@/components/sections/Testimonials';
import TrustedByTravelers from '@/components/sections/TrustedByTravelers';
import MeetJack from '@/components/sections/MeetJack';
import TrustSignals from '@/components/sections/TrustSignals';
import FinalCta from '@/components/sections/FinalCta';

export default function Home() {
  // Header transparent par-dessus le hero plein écran.
  useOverlayHeader();

  return (
    <>
      <Seo title={seo.home.title} description={seo.home.description} path="/" />
      <Hero />
      <TrustBar />
      <WhyJack />
      <FeaturedDestinations />
      <MadagascarMap />
      <SignatureJourneys />
      <Testimonials />
      <TrustedByTravelers />
      <MeetJack />
      <TrustSignals />
      <FinalCta />
    </>
  );
}
