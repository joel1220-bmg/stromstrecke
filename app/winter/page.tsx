import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ViewCount } from "@/components/ViewCount";
import { formatDeSpan } from "@/components/ui/Num";
import { DIESEL_PAGE, TEMPO_PAGE, WINTER_PAGE, fillCopy } from "@/lib/copy";
import { formatCarName } from "@/lib/engine/labels";
import { BASE_URL, breadcrumbs, pageMeta, withSuffix } from "@/lib/seo";
import { winterRanking } from "@/lib/tempo";

const ranking = winterRanking();
const n = String(ranking.length);

export const metadata = pageMeta({
  title: withSuffix(WINTER_PAGE.metaTitle),
  description: fillCopy(WINTER_PAGE.metaDescription, { n }),
  path: "/winter/",
});

export default function WinterPage() {
  const best = ranking[0];
  const last = ranking[ranking.length - 1];
  const km = (r: { lowKm: number; highKm: number }) => formatDeSpan(r.lowKm, r.highKm, { unit: "km" });
  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-8 sm:pt-12">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Stromstrecke", path: "/" },
            { name: WINTER_PAGE.nav, path: "/winter/" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: WINTER_PAGE.h1,
            itemListElement: ranking.map(({ car }, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: formatCarName(car),
              url: `${BASE_URL}/auto/${car.id}/`,
            })),
          },
        ]}
      />
      <h1 className="serif text-3xl text-paper sm:text-4xl">{WINTER_PAGE.h1}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink">
        {fillCopy(WINTER_PAGE.lead, {
          n,
          best: formatCarName(best.car),
          bestKm: km(best.fast),
          last: formatCarName(last.car),
          lastKm: km(last.fast),
        })}
      </p>
      <h2 className="serif mt-10 text-2xl text-paper">{WINTER_PAGE.whyHeading}</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-ink">{WINTER_PAGE.why}</p>
      <p className="mt-3 max-w-2xl leading-relaxed text-ink">
        {WINTER_PAGE.tempoHint}{" "}
        <Link href="/tempo/" className="text-accent underline underline-offset-4 hover:text-accent-strong">
          {WINTER_PAGE.tempoLink}
        </Link>
      </p>
      <h2 className="serif mt-10 text-2xl text-paper">{WINTER_PAGE.listHeading}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{WINTER_PAGE.note} {TEMPO_PAGE.missing}</p>
      <ol className="mt-4 divide-y divide-line rounded-2xl border border-line bg-surface">
        {ranking.map(({ car, slow, fast }) => (
          <li key={car.id} className="px-4 py-3">
            <Link href={`/auto/${car.id}/`} className="text-ink hover:text-accent">
              {formatCarName(car)}
            </Link>
            <p className="tnum mt-1 text-sm text-muted">
              130 km/h: <span className="text-ink">{km(fast)}</span> · 110 km/h: {km(slow)}
            </p>
          </li>
        ))}
      </ol>
      <Link href="/diesel/" className="mt-4 inline-flex min-h-11 items-center text-accent hover:underline">
        {DIESEL_PAGE.link}
      </Link>
      <ViewCount event="winter" />
    </div>
  );
}
