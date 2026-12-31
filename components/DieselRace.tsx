"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AssumedMarker } from "@/components/ui/AssumedMarker";
import { ChipGroup } from "@/components/ui/ChipGroup";
import { COPY, DIESEL_PAGE, fillCopy } from "@/lib/copy";
import {
  DIESEL_BREAKS,
  DIESEL_BREAK_DEFAULT,
  clock,
  dieselGap,
  dieselVerdict,
  type DieselBreak,
  type DieselCar,
} from "@/lib/dieselgap";

/** The diesel's breaks are the one assumption that decides this page, so they are the control. */
export function DieselRace({ cars, driveMin }: { cars: DieselCar[]; driveMin: number }) {
  const [chosen, setChosen] = useState<DieselBreak | null>(null);
  const [id, setId] = useState("");
  const byName = useMemo(() => [...cars].sort((a, b) => a.name.localeCompare(b.name, "de")), [cars]);
  const diesel = driveMin + (chosen ?? DIESEL_BREAK_DEFAULT);
  const later = cars.filter((c) => dieselVerdict(c, diesel) === "later").length;
  const car = cars.find((c) => c.id === id);

  const result = (c: DieselCar) => {
    const verdict = dieselVerdict(c, diesel);
    const gap = dieselGap(c, diesel);
    return (
      <>
        <p className={`mt-1 text-sm ${verdict === "later" ? "text-ink" : "text-accent"}`}>
          {verdict === "later" ? gap : `${DIESEL_PAGE[verdict]}: ${gap}`}
        </p>
        <p className="tnum mt-1 text-sm text-muted">
          {fillCopy(DIESEL_PAGE.row, { time: `${clock(c.low)}–${clock(c.high)}`, stops: String(c.stops) })}
        </p>
      </>
    );
  };

  return (
    <>
      <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
        <ChipGroup
          legend={DIESEL_PAGE.breakLegend}
          value={String(chosen ?? DIESEL_BREAK_DEFAULT)}
          onChange={(v) => setChosen(Number(v) as DieselBreak)}
          options={DIESEL_BREAKS.map((b) => ({
            value: String(b),
            label: b ? fillCopy(DIESEL_PAGE.breakMin, { min: String(b) }) : DIESEL_PAGE.breakNone,
          }))}
        />
        <div className="mt-3">
          <AssumedMarker assumed={chosen === null} assumedLabel={COPY.assumedTag} enteredLabel={COPY.enteredTag} />
        </div>
        <div aria-live="polite">
          <p className="mt-4 text-lg leading-relaxed text-ink">{fillCopy(DIESEL_PAGE.dieselTime, { time: clock(diesel) })}</p>
          <p className="mt-2 leading-relaxed text-ink">
            {fillCopy(later < cars.length ? DIESEL_PAGE.summary : DIESEL_PAGE.summaryNone, {
              n: String(cars.length),
              can: String(cars.length - later),
              later: String(later),
            })}
          </p>
        </div>
        <label className="mt-5 block max-w-md">
          <span className="block text-sm text-muted">{DIESEL_PAGE.pick}</span>
          <select
            value={id}
            onChange={(e) => setId(e.target.value)}
            className="mt-1 min-h-12 w-full rounded-xl border border-line bg-surface px-3 text-base text-ink"
          >
            <option value="">{DIESEL_PAGE.pickEmpty}</option>
            {byName.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <div aria-live="polite">
          {car && (
            <div className="mt-4">
              <p className="text-ink">{car.name}</p>
              {result(car)}
              <Link href={`/auto/${car.id}/`} className="mt-2 inline-flex min-h-11 items-center text-accent hover:underline">
                {DIESEL_PAGE.more}
              </Link>
            </div>
          )}
        </div>
      </div>

      <h2 className="serif mt-10 text-2xl text-paper">{DIESEL_PAGE.listHeading}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{DIESEL_PAGE.listNote}</p>
      <ol className="mt-4 divide-y divide-line rounded-2xl border border-line bg-surface">
        {cars.map((c) => (
          <li key={c.id} className="px-4 py-3">
            <Link href={`/auto/${c.id}/`} className="text-ink hover:text-accent">
              {c.name}
            </Link>
            {result(c)}
          </li>
        ))}
      </ol>
    </>
  );
}
