import climateJson from "@/data/climate-months.de.json";
import { AUTO_MONTHS, AUTO_ROUTE_ID } from "@/lib/autopage";
import { getCars, getRoute } from "@/lib/engine/evaluate";
import { formatCarName } from "@/lib/engine/labels";
import { computeRange, computeTripPlan, outdoorForMonth } from "@/lib/engine/range";
import { emptyDraft } from "@/lib/engine/types";
import type { Car, MinSpan, SpeedKph } from "@/lib/engine/types";

/*
 * 110 or 130 km/h on the long route in January, for every car: data for /tempo/
 * and the picker on the home page. Uses the engine's own functions and the same
 * defaults as the car pages, so both print the same times.
 */

const climate = climateJson as { months: Record<string, number> };
export const { startSoc: TEMPO_START_SOC, persons: TEMPO_PERSONS } = emptyDraft();

/** Closer than this, the comparison names no winner. */
export const EVEN_MIN = 15;

/** Cannot reach 130 km/h, according to the manufacturer. */
const TOO_SLOW = ["dacia-spring"];

export interface TempoCar {
  id: string;
  name: string;
  verdict: "slow" | "fast" | "even";
  minutes: number;
  slow: { stops: number; time: string };
  fast: { stops: number; time: string };
}

function clock(min: number): string {
  const m = Math.round(min);
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
}

export function tempoRoute() {
  return getRoute(AUTO_ROUTE_ID)!;
}

function trip(car: Car, speedKph: SpeedKph) {
  const outdoorC = outdoorForMonth(climate.months, AUTO_MONTHS.winter);
  const range = computeRange(car, outdoorC, speedKph, TEMPO_START_SOC, TEMPO_PERSONS);
  return computeTripPlan(
    car,
    range.midKm,
    tempoRoute().km,
    speedKph,
    TEMPO_START_SOC,
    range.lowKm,
    range.highKm,
    outdoorC,
  );
}

/** A winner needs a clear lead in the middle and neither end of its span behind. */
export function tempoVerdict(slow: MinSpan, fast: MinSpan): TempoCar["verdict"] {
  const lead = fast.mid - slow.mid;
  if (Math.abs(lead) < EVEN_MIN) return "even";
  const [first, second] = lead > 0 ? [slow, fast] : [fast, slow];
  if (first.low > second.low || first.high > second.high) return "even";
  return lead > 0 ? "slow" : "fast";
}

/** Every car that can drive 130 km/h, the largest advantage for 110 first. */
export function tempoCars(): TempoCar[] {
  return getCars()
    .filter((car) => !TOO_SLOW.includes(car.id))
    .map((car) => {
      const slow = trip(car, 110);
      const fast = trip(car, 130);
      const lead = fast.totalSpan.mid - slow.totalSpan.mid;
      const side = (plan: typeof slow) => ({
        stops: plan.stops.length,
        time: `${clock(plan.totalSpan.low)}–${clock(plan.totalSpan.high)} h`,
      });
      return {
        lead,
        entry: {
          id: car.id,
          name: formatCarName(car),
          verdict: tempoVerdict(slow.totalSpan, fast.totalSpan),
          minutes: Math.round(Math.abs(lead) / 5) * 5,
          slow: side(slow),
          fast: side(fast),
        },
      };
    })
    .sort((a, b) => b.lead - a.lead)
    .map(({ entry }) => entry);
}
