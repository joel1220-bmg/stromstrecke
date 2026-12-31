/*
 * The comparison itself, without the catalogue: the client component imports
 * this file, and lib/diesel.ts would pull all the car data into the browser.
 */
export const DIESEL_BREAKS = [0, 30, 60, 90] as const;
export type DieselBreak = (typeof DIESEL_BREAKS)[number];

/** Assumed until the reader picks another one, and marked as such on the page. */
export const DIESEL_BREAK_DEFAULT: DieselBreak = 60;

/** Within this many minutes of the diesel counts as arriving together. */
export const TOGETHER_MIN = 15;

export interface DieselCar {
  id: string;
  name: string;
  stops: number;
  low: number;
  high: number;
}

type Span = Pick<DieselCar, "low" | "high">;

export function clock(min: number): string {
  const m = Math.round(min);
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
}

/**
 * "together": even the slow end of the span keeps up. "maybe": only the quick
 * end does. "later": not even that.
 */
export function dieselVerdict({ low, high }: Span, dieselMin: number): "together" | "maybe" | "later" {
  if (high <= dieselMin + TOGETHER_MIN) return "together";
  return low <= dieselMin + TOGETHER_MIN ? "maybe" : "later";
}

/** The whole span as distance to the diesel, never a single figure. */
export function dieselGap({ low, high }: Span, dieselMin: number): string {
  const a = low - dieselMin;
  const b = high - dieselMin;
  if (a >= 0) return `${clock(a)} bis ${clock(b)} h später`;
  if (b <= 0) return `${clock(-b)} bis ${clock(-a)} h früher`;
  return `${clock(-a)} h früher bis ${clock(b)} h später`;
}
