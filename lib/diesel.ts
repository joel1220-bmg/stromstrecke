import type { DieselCar } from "@/lib/dieselgap";
import { formatCarName } from "@/lib/engine/labels";
import { fastCars, tempoRoute, trip } from "@/lib/tempo";

/*
 * The long route in January at 130 km/h: every car against a diesel. The
 * electric side is the engine's own plan. The diesel side is the same pure
 * driving time plus the breaks the reader picks; one tank is ASSUMED to last,
 * so the diesel never has to stop. Added 31.12.2026.
 */

/** Pure driving time in minutes, the same for both sides. */
export function driveMin(): number {
  return Math.round((tempoRoute().km / 130) * 60);
}

/** The quickest first, by the middle of the span. */
export function dieselCars(): DieselCar[] {
  return fastCars()
    .map((car) => ({ car, plan: trip(car, 130) }))
    .sort((a, b) => a.plan.totalSpan.mid - b.plan.totalSpan.mid)
    .map(({ car, plan }) => ({
      id: car.id,
      name: formatCarName(car),
      stops: plan.stops.length,
      low: Math.round(plan.totalSpan.low),
      high: Math.round(plan.totalSpan.high),
    }));
}
