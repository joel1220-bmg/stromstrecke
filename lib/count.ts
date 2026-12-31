import { OFFERS } from "./offers";

/*
 * The names zaehler.php may count, and nothing else. A view is a GET by the
 * pixel in ViewCount, everything else a POST by sendCount after a click. No
 * cookie, no storage, no identifier: see /datenschutz/.
 */
export const VIEWS = ["start", "tempo", "winter", "diesel", "auto", "geld", ...OFFERS.map((o) => o.id)];

export const CLICKS = [
  "klick_box_thg",
  "klick_box_foerderung",
  ...OFFERS.map((o) => `klick_geld_${o.id}`),
  ...OFFERS.flatMap((o) => o.links.map((l) => `klick_anbieter_${l.id}`)),
];

export const QUESTIONS = {
  eauto: { text: "Haben Sie schon ein E-Auto?", answers: { ja: "Ja", nein: "Nein" } },
  thg: {
    text: "Haben Sie die THG-Prämie schon einmal beantragt?",
    answers: { ja: "Ja", nein: "Nein", unbekannt: "Kenne ich nicht" },
  },
} as const;

export type QuestionId = keyof typeof QUESTIONS;

export const ANSWERS = Object.entries(QUESTIONS).flatMap(([id, q]) =>
  Object.keys(q.answers).map((a) => `antwort_${id}_${a}`),
);

export type Variant = "A" | "B";

/** Where on the site it happened. Only car pages have a car and a variant. */
export type CountContext = { car?: string; variant?: Variant };

/**
 * Which wording of the box a car page shows. Fixed per car, so nobody has to
 * be remembered to see the same one again, and adding a car moves no other.
 */
export function teaserVariant(carId: string): Variant {
  const sum = [...carId].reduce((n, c) => n + c.charCodeAt(0), 0);
  return sum % 2 === 0 ? "A" : "B";
}

export function countUrl(event: string, { car, variant }: CountContext = {}): string {
  return `/zaehler.php?e=${event}${car ? `&a=${car}` : ""}${variant ? `&v=${variant}` : ""}`;
}

/** Fire and forget: a link has to work whether or not the counter does. */
export function sendCount(event: string, context?: CountContext): void {
  navigator.sendBeacon?.(countUrl(event, context));
}
