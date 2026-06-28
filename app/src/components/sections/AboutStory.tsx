import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import { useLocale } from '@/hooks/useLocale';
import { pages } from '@/data/pages';
import { meetJack } from '@/data/meetJack';

/** Section « Meet Jack » détaillée (page About) : portrait + bio + grille méta. */
export default function AboutStory() {
  const { tx } = useLocale();
  const a = pages.about;

  return (
    <Section tone="cream">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
          {/* Portrait */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg sm:max-w-md lg:sticky lg:top-28 lg:max-w-none">
            {meetJack.image ? (
              <img
                src={meetJack.image}
                alt={meetJack.imageAlt ? tx(meetJack.imageAlt) : 'Jack'}
                loading="lazy"
                decoding="async"
                width={800}
                height={1000}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div
                className="absolute inset-0 bg-linear-to-br from-amber-700/40 via-forest-800 to-forest-900"
                aria-hidden="true"
              />
            )}
            <div className="absolute bottom-3 left-3">
              <Badge tone="onImage">{a.locationTag}</Badge>
            </div>
          </div>

          {/* Récit + méta */}
          <div>
            <p className="text-overline uppercase text-amber-500">{tx(a.storyOverline)}</p>
            <h2 className="mt-3 font-serif text-h1 text-ink-900">{tx(a.storyTitle)}</h2>
            {meetJack.paragraphs.map((p, i) => (
              <p key={i} className="mt-4 text-body text-ink-600">
                {tx(p)}
              </p>
            ))}

            <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {a.meta.map((m) => (
                <div key={tx(m.label)} className="border-t border-sand-300 pt-3">
                  <dt className="text-overline uppercase text-amber-500">{tx(m.label)}</dt>
                  <dd className="mt-1 font-serif text-h3 text-ink-900">{tx(m.value)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </Section>
  );
}
