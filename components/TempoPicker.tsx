"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { TempoTimes } from "@/components/TempoTimes";
import { TEMPO_PAGE } from "@/lib/copy";
import type { TempoCar } from "@/lib/tempo";

const LINK = "inline-flex min-h-11 items-center text-accent hover:underline";

export function TempoPicker({ cars }: { cars: TempoCar[] }) {
  const [id, setId] = useState("");
  const sorted = useMemo(() => [...cars].sort((a, b) => a.name.localeCompare(b.name, "de")), [cars]);
  const car = cars.find((c) => c.id === id);
  return (
    <div className="mt-5">
      <label className="block max-w-md">
        <span className="block text-sm text-muted">{TEMPO_PAGE.pick}</span>
        <select
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="mt-1 min-h-12 w-full rounded-xl border border-line bg-surface px-3 text-base text-ink"
        >
          <option value="">{TEMPO_PAGE.pickEmpty}</option>
          {sorted.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <div aria-live="polite">
        {car && (
          <div className="mt-5">
            <TempoTimes car={car} />
            <p className="mt-3 flex flex-wrap gap-x-6">
              <Link href={`/auto/${car.id}/`} className={LINK}>
                {TEMPO_PAGE.more}
              </Link>
              <Link href={`/auto/${car.id}/rechner/`} className={LINK}>
                {TEMPO_PAGE.calc}
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
