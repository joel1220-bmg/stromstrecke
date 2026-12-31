import Link from "next/link";
import { DieselRace } from "@/components/DieselRace";
import { JsonLd } from "@/components/JsonLd";
import { ViewCount } from "@/components/ViewCount";
import { formatDeUnit } from "@/components/ui/Num";
import { DIESEL_PAGE, TEMPO_PAGE, WINTER_PAGE, fillCopy } from "@/lib/copy";
import { dieselCars, driveMin } from "@/lib/diesel";
import { TOGETHER_MIN, clock } from "@/lib/dieselgap";
import { breadcrumbs, pageMeta, withSuffix } from "@/lib/seo";
import { TEMPO_PERSONS, tempoRoute } from "@/lib/tempo";

const cars = dieselCars();
const LINK = "inline-flex min-h-11 items-center text-accent hover:underline";

export const metadata = pageMeta({
  title: withSuffix(DIESEL_PAGE.metaTitle),
  description: fillCopy(DIESEL_PAGE.metaDescription, { n: String(cars.length) }),
  path: "/diesel/",
});

export default function DieselPage() {
  const km = formatDeUnit(tempoRoute().km, "km");
  const best = cars[0];
  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-8 sm:pt-12">
      <JsonLd
        data={breadcrumbs([
          { name: "Stromstrecke", path: "/" },
          { name: DIESEL_PAGE.nav, path: "/diesel/" },
        ])}
      />
      <h1 className="serif text-3xl text-paper sm:text-4xl">{DIESEL_PAGE.h1}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink">
        {fillCopy(DIESEL_PAGE.lead, {
          km,
          drive: clock(driveMin()),
          best: best.name,
          bestTime: `${clock(best.low)}–${clock(best.high)}`,
        })}
      </p>
      <DieselRace cars={cars} driveMin={driveMin()} />
      <h2 className="serif mt-10 text-2xl text-paper">{DIESEL_PAGE.whyHeading}</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-ink">{DIESEL_PAGE.why}</p>
      <h2 className="serif mt-10 text-2xl text-paper">{DIESEL_PAGE.fitHeading}</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-ink">{DIESEL_PAGE.fit}</p>
      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
        {fillCopy(DIESEL_PAGE.note, { km, persons: String(TEMPO_PERSONS), even: String(TOGETHER_MIN) })} {TEMPO_PAGE.missing}
      </p>
      <p className="mt-3 flex flex-wrap gap-x-6">
        <Link href="/winter/" className={LINK}>
          {WINTER_PAGE.link}
        </Link>
        <Link href="/tempo/" className={LINK}>
          {TEMPO_PAGE.overviewLink}
        </Link>
      </p>
      <ViewCount event="diesel" />
    </div>
  );
}
