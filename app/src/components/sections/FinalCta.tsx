import CtaBanner from '@/components/sections/CtaBanner';
import { home } from '@/data/home';

/** Bandeau d'appel à l'action final de la Home. */
export default function FinalCta() {
  return <CtaBanner copy={home.finalCta} source="home_final_cta" />;
}
