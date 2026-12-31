import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { TempoPicker } from "@/components/TempoPicker";
import { ViewCount } from "@/components/ViewCount";
import { formatDeUnit } from "@/components/ui/Num";
import { DIESEL_PAGE, TEMPO_PAGE, WINTER_PAGE, fillCopy } from "@/lib/copy";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { EVEN_MIN, TEMPO_PERSONS, tempoCars, tempoRoute } from "@/lib/tempo";

const cars = tempoCars();
const count = (verdict: string) => String(cars.filter((car) => car.verdict === verdict).length);

export const metadata = pageMeta({
  title: TEMPO_PAGE.metaTitle,
  description: fillCopy(TEMPO_PAGE.metaDescription, { n: String(cars.length) }),
  path: "/tempo/",
});

export default function TempoPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-8 sm:pt-12">
      <JsonLd
        data={breadcrumbs([
          { name: "Stromstrecke", path: "/" },
          { name: TEMPO_PAGE.nav, path: "/tempo/" },
        ])}
      />
      <h1 className="serif text-3xl text-paper sm:text-4xl">{TEMPO_PAGE.h1}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink">{TEMPO_PAGE.lead}</p>
      <p className="mt-3 max-w-2xl leading-relaxed text-ink">
        {fillCopy(TEMPO_PAGE.summary, { n: String(cars.length), fast: count("fast"), slow: count("slow"), even: count("even") })}
      </p>
      <TempoPicker cars={cars} />
      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
        {fillCopy(TEMPO_PAGE.note, {
          km: formatDeUnit(tempoRoute().km, "km"),
          persons: String(TEMPO_PERSONS),
          even: String(EVEN_MIN),
        })}
      </p>
      <h2 className="serif mt-10 text-xl text-paper">{TEMPO_PAGE.tableHeading}</h2>
      <ul className="mt-3 divide-y divide-line rounded-2xl border border-line bg-surface">
        {cars.map((car) => (
          <li key={car.id} className="px-4 py-3">
            <div className="flex flex-wrap justify-between gap-x-4">
              <Link href={`/auto/${car.id}/`} className="text-ink hover:text-accent">
                {car.name}
              </Link>
              <span className="text-sm text-accent">
                {fillCopy(TEMPO_PAGE[car.verdict], { min: String(car.minutes) })}
              </span>
            </div>
            <p className="tnum mt-1 text-sm text-muted">
              110: {car.slow.time} · 130: {car.fast.time}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">{TEMPO_PAGE.missing}</p>
      <p className="mt-3 flex flex-wrap gap-x-6">
        <Link href="/winter/" className="inline-flex min-h-11 items-center text-accent hover:underline">
          {WINTER_PAGE.link}
        </Link>
        <Link href="/diesel/" className="inline-flex min-h-11 items-center text-accent hover:underline">
          {DIESEL_PAGE.link}
        </Link>
      </p>
      <ViewCount event="tempo" />
    </div>
  );
}
