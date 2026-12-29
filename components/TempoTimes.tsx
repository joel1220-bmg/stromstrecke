import { TEMPO_PAGE, fillCopy } from "@/lib/copy";
import type { TempoCar } from "@/lib/tempo";

/** The verdict for one car and both trips side by side. */
export function TempoTimes({ car }: { car: TempoCar }) {
  return (
    <>
      <p className="serif text-xl text-accent">{fillCopy(TEMPO_PAGE[car.verdict], { min: String(car.minutes) })}</p>
      <dl className="mt-3 grid max-w-md grid-cols-2 gap-3">
        {(
          [
            ["110 km/h", car.slow],
            ["130 km/h", car.fast],
          ] as const
        ).map(([speed, trip]) => (
          <div key={speed} className="rounded-xl bg-sunken p-4">
            <dt className="text-sm text-muted">{speed}</dt>
            <dd className="tnum mt-1 text-lg text-ink">{trip.time}</dd>
            <dd className="tnum text-sm text-muted">
              {trip.stops} {TEMPO_PAGE.stops}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
