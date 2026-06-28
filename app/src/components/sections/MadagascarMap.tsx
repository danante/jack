import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import { useLocale } from '@/hooks/useLocale';
import { trust, mapMarkers } from '@/data/trust';
import { regions } from '@/data/regions';

const ISLAND_PATH =
  'M165,28 C201,40 216,86 208,136 C202,181 224,216 214,266 C205,316 182,356 168,416 ' +
  'C158,459 138,487 112,479 C92,472 90,437 98,403 C108,361 86,333 96,289 ' +
  'C104,251 82,223 100,179 C114,141 116,93 138,53 C146,39 150,28 165,28 Z';

/** Carte schématique de Madagascar avec les régions clés (expertise locale). */
export default function MadagascarMap() {
  const { tx } = useLocale();

  const markers = mapMarkers
    .map((m) => {
      const region = regions.find((r) => r.slug === m.slug);
      return region ? { ...m, region } : null;
    })
    .filter((m): m is NonNullable<typeof m> => m !== null);

  return (
    <Section tone="cream">
      <Container>
        <SectionHeader
          overline={tx(trust.map.overline)}
          title={tx(trust.map.title)}
          description={tx(trust.map.intro)}
        />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
          {/* Carte SVG */}
          <div className="mx-auto w-full max-w-sm">
            <svg
              viewBox="0 0 300 520"
              className="h-auto w-full"
              role="img"
              aria-label={tx(trust.map.title)}
            >
              <path d={ISLAND_PATH} className="fill-forest-900/10 stroke-forest-900/25" strokeWidth={2} />
              {markers.map((m) => (
                <g key={m.slug}>
                  <circle cx={m.x} cy={m.y} r={14} className="fill-amber-500/15" />
                  <circle cx={m.x} cy={m.y} r={6} className="fill-amber-500" />
                  <text
                    x={m.x + 16}
                    y={m.y + 4}
                    className="fill-ink-900 font-sans text-[13px] font-semibold"
                  >
                    {tx(m.region.name)}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          {/* Légende */}
          <ul className="flex flex-col gap-5">
            {markers.map((m) => (
              <li key={m.slug} className="flex items-start gap-3">
                <span
                  className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-amber-500"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-serif text-h3 text-ink-900">{tx(m.region.name)}</p>
                  <p className="text-body-sm text-ink-600">
                    <span className="text-amber-600">{tx(m.region.tagline)}</span> ·{' '}
                    {tx(m.region.places[0])}, {tx(m.region.places[1])}…
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
