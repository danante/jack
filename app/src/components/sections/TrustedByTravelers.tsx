import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import { useLocale } from '@/hooks/useLocale';
import { trust } from '@/data/trust';
import { countries } from '@/data/countries';

/** Section « Trusted by travellers from around the world » — pays + drapeaux. */
export default function TrustedByTravelers() {
  const { tx } = useLocale();

  return (
    <Section tone="surface">
      <Container>
        <SectionHeader
          align="center"
          overline={tx(trust.travelers.overline)}
          title={tx(trust.travelers.title)}
          description={tx(trust.travelers.note)}
        />
        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {countries.map((country) => (
            <li
              key={country.code}
              className="inline-flex items-center gap-2 rounded-full border border-sand-300 bg-cream-50 px-4 py-2 text-body-sm text-ink-900"
            >
              <span className="text-lg leading-none" aria-hidden="true">
                {country.flag}
              </span>
              {tx(country.name)}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
