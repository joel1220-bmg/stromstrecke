/** Locked Stromstrecke v1 intake copy. Do not paraphrase in the UI. */

/** One source for the chip that every uncertain question must offer. */
const UNKNOWN = "Weiß ich nicht";

/**
 * Closed 18.09.2026, and not the way this note used to prescribe.
 *
 * The gap was real: the Nutzung question was the one place in the intake with
 * no affirmative "Weiß ich nicht", while the landing page promised that it is
 * always allowed. `copy-v1.md`'s original qUse table had
 * `unknown | Weiß ich nicht` and it had been lost, not dropped on purpose.
 *
 * This note proposed growing `UseCase` an "unknown" member and changing every
 * consumer in one commit. That route was not taken, because it was the
 * dangerous one and it was unnecessary. `Draft.use` is already
 * `UseCase | null`, and null already means "assumed" to the engine, the zod
 * schema, the stored draft and the italics in the control bar — `qUseEmpty`
 * right below has been describing that state all along. The chip therefore
 * sets null, `USE_CHIP` stays exactly as wide as `UseCase`, and nothing
 * untyped can reach the engine.
 *
 * The warning at the end of the old note still stands and is worth keeping:
 * do not add `unknown: UNKNOWN` to `USE_CHIP` on its own. An "unknown"
 * UseCase arriving at the engine is a crash, not a feature.
 */

export const COPY = {
  // --- Landing -----------------------------------------------------------
  // app/page.tsx reads eyebrow, landingLead, longDistancePromise and
  // LANDING_TILES from here. Until mid-September it hardcoded its own copies,
  // which had drifted from these (copy-guard audit, 12.09.2026).
  eyebrow: "Stromstrecke",
  landingLead:
    "Ein neues E-Auto, das zu Ihrem Alltag passt. Mit ehrlicher Reichweite, nicht mit Prüfstandszahlen.",
  /**
   * Added 13.09.2026 (copy-guard audit). Every string on the landing page and
   * in the intake was checked against "does this name the reader's actual
   * fear" — none did. `landingLead` promises honesty about range in general;
   * nothing anywhere said, in plain words, "the thing you're afraid of is
   * the long trip, and that's the first thing we answer." CLAUDE.md calls
   * this out by name as the product's main claim and the reader's main
   * worry; a product that never says so out loud is easy to mistake for a
   * spec-sheet comparison tool. Sits directly under landingLead on the
   * landing page, before the CTA.
   */
  longDistancePromise:
    "Die größte Sorge beim Umstieg ist meist die Langstrecke. Daher beantworten wir genau das für Ihre Auswahl an Autos. Sie sehen, wie weit Sie je nach Jahreszeit wirklich kommen und wie viel Pause Sie unterwegs mehr einplanen müssen.",

  privacy: "Ihre Angaben bleiben in diesem Browser.",
  cta: "Passende Autos ansehen",
  underCta:
    "Kein Verkauf, kein Leasing-Vergleich. Orientierung zum Kauf eines Neuwagens. Wir nennen Spannen und geben keine Zusage.",
  unknownHelp:
    "Kein Problem. Wir rechnen mit einer vorsichtigen Annahme und markieren sie.",
  remember: "Angaben merken. Nur in diesem Browser, kein Konto.",
  rememberOff: "Ohne Haken bleibt nichts gespeichert.",
  notCertified: "Keine zertifizierte Beratung. Kein Angebot.",
  // Deliberate change, 15.09.2026, restored 25.09.2026: data/cars.de.json
  // calls itself an unverified seed catalog. Saying so next to the numbers is
  // the product's own claim applied to its data. See docs/copy-v1.md.
  carDataNote:
    "Fahrzeugdaten aus Herstellerangaben und anderen Quellen, Stand {asOf}, nicht einzeln geprüft. Maßgeblich sind die Angaben der Hersteller.",
  carDataReport: "Einen Fehler gefunden? Kontakt steht im Impressum.",
  assumedBanner: "Kursiv bedeutet von uns angenommen, nicht von Ihnen eingegeben.",

  wltpAlways:
    "Prüfstand (WLTP) ist ein Laborwert, nicht Ihre Autobahn- oder Alltagsreichweite.",

  qUse: "Wofür brauchen Sie das Auto vor allem?",
  qUseEmpty: "Ohne Angabe rechnen wir mit Stadtverkehr und markieren das.",

  qDay: "Wie weit fahren Sie an einem normalen Tag, hin und zurück?",
  qDayHint: "Kilometer, grob reicht. „Weiß ich nicht“ ist erlaubt.",
  qDayEmpty: "Ohne Angabe nehmen wir 50 km an und markieren das.",
  qDayPlaceholder: "z. B. 50",
  /**
   * The single "Weiß ich nicht" chip label, reused wherever a question
   * offers it — despite the name, not day-specific: QuestionForm.tsx and
   * ControlBar.tsx also use it for the Form (Body) multi-chip group's
   * unknown toggle. Keep this the one constant; do not add a second
   * `unknownChip`-style duplicate (one existed here and sat unused — removed
   * in the 12.09.2026 copy-guard pass).
   */
  qDayUnknownChip: UNKNOWN,

  qBody: "Welche Form soll das Auto haben?",
  qBodyHint: "Mehrere Formen sind möglich. Ohne Angabe zeigen wir alle.",
  qBodyEmpty: "Ohne Angabe zeigen wir alle Formen und markieren das.",

  /** @deprecated Langstrecke is not an intake question (`intake-lock.md`). */
  qLong: "Welche Langstrecke sollen wir grob durchspielen?",
  qLongHint:
    "Größtenteils Autobahn. Ein Ladestopp nur, wenn er nötig wäre. Keine Zusage.",
  qLongEmpty: "Ohne Angabe spielen wir keine Langstrecke durch.",

  qTrip: "Wie weit soll die Autobahnfahrt ungefähr sein?",
  qTripHint: "Der Regler zählt in Kilometern. Monat und Tempo ändern die Fahrzeit.",
  qTripEmpty: "Ohne Strecke bleibt die Karte leer.",

  tripDrive: "Fahrt",
  tripCharge: "Laden extra",
  tripTotal: "Gesamt",
  /* Hieß bis zum 22.09.2026 "Passt nicht". Rot unter jeder Karte las sich das
     wie ein Urteil über das Auto, nicht wie ein Knopf: mit den Standardantworten
     stand unter allen vier Autos ein rotes "Passt nicht". Ein Verb sagt, dass
     hier etwas passiert. */
  dismissCar: "Aussortieren",

  autobahnTitle: "Autobahn-Check",
  /* Sagte bis zum 18.09.2026 "sortiert nach Ladestopps". Diese Sortierung
     wurde am 13.09. entfernt, weil Ladestopps und Gesamtzeit ohnehin je eine
     eigene Zeile haben und die Spalten sonst bei jedem Reglerzug unter dem
     Finger des Lesers wegsprangen. Der Satz behauptete seitdem etwas, das die
     Tabelle nicht tut. */
  autobahnHint:
    "Ihre Autos nebeneinander, in der Reihenfolge der Karten oben. Orientierung, kein Navi.",
  compareStops: "Ladestopps",
  compareTotal: "Gesamt",
  /* Umgeschrieben 22.09.2026. Stand unter der Tabelle und sagte "darunter",
     obwohl die Spannen darüber in der Tabelle stehen; "von vorsichtig
     gerechnet" war schief, und die Reihenfolge lief andersherum als die Zahlen
     (links steht der gute Fall, die kleinere Zahl). */
  spanNote:
    "Die kleine Spanne unter jedem Wert reicht von guten Bedingungen bis zu einer vorsichtigen Rechnung.",
  /*
   * Changed 13.09.2026: the Autobahn check no longer waits for a selection, so
   * the old wording ("Wählen Sie ein Auto, dann erscheint der Autobahn-Check
   * daneben.") promised something that is already on screen. It now explains
   * whose route is being drawn, since with nothing chosen the first car stands
   * in and the reader has to know that.
   */
  pickCarFirst:
    "Gezeigt wird die Route des ersten Autos. Tippen Sie ein anderes an, um dessen Fahrt zu sehen.",
  qSpeed: "Welches Tempo auf der Autobahn?",
  /*
   * Rewritten 13.09.2026, because the engine disagreed with it.
   *
   * It used to say that most cars are best off between 110 and 130, and that
   * going much faster means arriving later. The first half is true about
   * energy and false about time; the second half is false for more than half
   * the catalogue. Measured over the 790 km route at -0.5 °C, full at the
   * start: 110 km/h is slower in total than 130 for all but the two weakest
   * cars in the list, and at 150 km/h 33 of the 61 cars still arrive no later
   * than they would at 130 - the Audi A6 e-tron 34 minutes earlier, the
   * Ioniq 6 25, the EQS 26.
   *
   * What actually splits the catalogue is charging speed, and it splits it
   * cleanly. Sorted by 10->80 %, every car under about 35 minutes gains time
   * at 150; every car over about 40 minutes loses it, and the slowest lose
   * enormously - the Leapmotor T03 is 99 minutes worse, the Dacia Spring 184.
   * So the honest sentence is not a speed limit, it is "it depends on the car,
   * and here is the thing it depends on", which is also the one question this
   * whole site exists to answer.
   *
   * If the charging model changes, re-measure before touching this text.
   */
  qSpeedHint:
    "Bei 100 km/h verbraucht das Auto am wenigsten Strom. Ob Sie schneller auch früher ankommen, hängt davon ab, wie schnell es nachlädt. Autos, die schnell laden, sind auch bei 150 km/h meist früher da. Autos, die langsam laden, verlieren die gewonnene Zeit an der Säule wieder.",
  qStart: "Wie voll ist das Auto am Start?",
  qStartHint: "Voll ist der übliche Start. Mit weniger Ladung kommt der erste Stopp früher.",
  tableWhen: "Gilt für diesen Monat und diesen Start, nicht für jedes Wetter.",
  /* Umgeschrieben 22.09.2026. Vorher ein Satz ohne Verb ("Unterwegs von etwa
     10 auf 80 Prozent, nicht die Werbe-Ladegeschwindigkeit"), geschrieben als
     Unterzeile einer 10-auf-80-Spalte, die es nicht mehr gibt. Und seit dem
     13.09. lädt die Engine nicht mehr pauschal bis 80 Prozent, sondern nur, was
     die Reststrecke braucht (range.ts, "Charge for the road ahead"). Die
     Werbe-Zahl steht jetzt in peakHint. Zwischen Zahl und "Prozent" steht wie
     vorher ein geschütztes Leerzeichen. */
  chargeWindow:
    "Wir rechnen damit, dass Sie mit etwa 10 Prozent an der Säule ankommen und höchstens bis 80 Prozent laden, beim letzten Stopp nur so viel, wie Sie bis zum Ziel brauchen.",
  precondAssumed: "Wir rechnen damit, dass das Auto an der Säule schon warm ist. Sonst dauert der Stopp im Winter oft länger.",

  qMonth: "Für welchen Monat rechnen wir Reichweite und Ladestopps?",
  qMonthHint:
    "Im Winter ist die Reichweite je nach Modell kürzer und die Ladestopps dauern länger.",
  qMonthEmpty: "Ohne Angabe nehmen wir den aktuellen Monat und markieren das.",

  qCharge: "Wo können Sie das Auto laden?",
  qChargeEmpty: "Ohne Angabe rechnen wir vorsichtig mit öffentlichem Laden und markieren das.",
  qChargeHomeHint:
    "Zu Hause laden macht den Alltag ruhiger. Wenn das nicht geht, rechnen wir grob mit öffentlichen Säulen.",

  qPrice: "Was darf der Neuwagen ungefähr kosten? Kaufpreis, nicht Leasingrate.",
  qPriceHint:
    "Listenpreis grob. Leasingraten blenden wir absichtlich aus, denn sie verstecken oft den Preis.",
  qPriceEmpty: "Ohne Angabe zeigen wir eine grobe Preisspanne und markieren teure Ausreißer.",
  /**
   * Added 13.09.2026 (copy-guard audit). `components/advisor/QuestionForm.tsx`
   * hardcodes "Budget offen lassen" (intake, one-sided ceiling slider) and
   * `components/advisor/ControlBar.tsx` hardcodes the shorter "offen lassen"
   * for the same action on its own two-sided min/max sliders (new this
   * morning, un-reviewed). Same action, two different labels a reader could
   * read as two different things on the way from intake to result. One
   * string for both; components are outside this file's ownership, so this
   * is a proposal for whoever wires it in, not yet referenced anywhere.
   */
  priceOpenLink: "Budget offen lassen",
  /**
   * Added 13.09.2026 (copy-guard audit), for ControlBar.tsx's two-sided
   * budget control (new this morning). "Mindestens" / "Höchstens" are
   * correct German but a more formal register than the rest of the product
   * needs, and they don't match the words the control already shows once
   * both sliders are set (`priceWindowLabel` in lib/engine/evaluate.ts prints
   * "ab 30.000 €" / "bis 45.000 €"). "Ab" / "Bis" say the same thing in the
   * same words the reader sees a moment later in the summary line — one
   * vocabulary instead of two for one control. Not wired in; ControlBar.tsx
   * is outside this file's ownership.
   */
  priceFromLabel: "Ab",
  priceToLabel: "Bis",

  morningStep:
    "Notieren Sie morgen auf Ihrem üblichen Weg, wo Sie laden könnten. Steckdose oder Wallbox zu Hause, sonst eine Säule. Das bleibt bei Ihnen, kein Upload.",

  skipCheck: "Sie dürfen das auch weglassen.",
  skipTrip: "Autobahnfahrt weglassen",
  compareTitle: "Ihre Wahl neben den Alternativen",

  submit: "Passende Autos ansehen",
  editQuestions: "Angaben ändern",
  reset: "Entwurf löschen",
  loading: "Einen Moment …",

  // --- Ergebnis-Kopf -----------------------------------------------------
  // NB: resultEyebrow and resultOrientation are not wired into ResultView.tsx
  // yet — it currently hardcodes "Erste Auswahl" and its own results-count
  // sentence inline (see copy-guard audit, 12.09.2026). Kept here as the
  // source of truth for whoever wires it up; do not let the hardcoded copy
  // in the component drift from these.
  resultEyebrow: "Erste Auswahl",
  resultOrientation: "Orientierung, keine Zusage.",
  // assumedTag / enteredTag: not currently rendered anywhere. ControlBar.tsx
  // marks an assumed value with italics + colour only (COPY.assumedBanner
  // explains the convention once, in prose) — no per-value text tag. Kept in
  // case a screen-reader-visible tag turns out to be needed; flag to the
  // quality agent's accessibility audit (backlog #2) rather than reviving
  // silently.
  assumedTag: "Angenommen",
  enteredTag: "Eingegeben",

  // --- Preis -------------------------------------------------------------
  priceFoot: "Listenpreis, oft ohne Rabatt. Kein Leasing.",
  // Not wired: ResultView.tsx:163 hardcodes "Teurer Ausreißer (Budget offen)"
  // on the car card instead of reading this. Same claim, different wording —
  // pick one and reference it (copy-guard audit, 12.09.2026).
  priceOutlier: "Teurer Ausreißer. Sie haben kein Budget gesetzt.",
  /**
   * Added 13.09.2026 (copy-guard audit). Result cards now show
   * `{kWh-Zahl} Batterie` (ResultView.tsx, landed this morning, un-reviewed)
   * — a bare spec-sheet figure. This is the exact failure CLAUDE.md names by
   * example: "77 kWh means nothing to a beginner." The card's own comment
   * claims the number is placed right under the Autobahn range so the range
   * gives it meaning — in the actual markup a "X Sitze" line sits between
   * them, and proximity alone was never going to do the explaining anyway:
   * nothing in words ties battery size to what it buys. This string is
   * meant to be appended after the figure, turning "48,0 kWh Batterie" into
   * "48,0 kWh Batterie. Daraus ergibt sich die Reichweite oben.", naming the
   * relationship instead of relying on layout to imply it. Not wired in;
   * ResultView.tsx is outside this file's ownership. Independently, moving
   * the battery line to sit directly after the range (before "Sitze") would
   * make "oben" literally true rather than approximately true — flagged to
   * whoever owns that component.
   */
  /*
   * Added 13.09.2026. The Autobahn figure alone answers the long-distance
   * worry but says nothing about the drive this reader does every day, where
   * the same car goes noticeably further. Both spans together are the honest
   * picture; either alone is a half-truth.
   */
  /*
   * Added 13.09.2026. The table used to show dcPeakKw under the heading
   * "DC-Ladeleistung", which ladekurve-lock.md explicitly forbids as a time
   * basis: a flat curve with a lower peak can finish sooner than a peaky one
   * with a higher peak. The reader compares by whatever number is put in front
   * of them, so the number in front of them is now the time.
   */
  /*
   * Added 13.09.2026. Four paragraphs of small print sat open under the
   * comparison table and read as a wall. They are not droppable - each one
   * names an uncertainty the product is built on - so they moved behind one
   * line instead. The claim stays, the noise goes.
   */
  methodSummary: "Wie wir rechnen",
  charge1080Label: "Laden von 10 auf 80 Prozent",
  peakLabel: "Spitzenleistung",
  /* Umgeschrieben 22.09.2026. Begann mit "Die Spitzenleistung steht nur zum
     Vergleich da", aber seit dem 13.09. steht sie nirgends mehr auf der Seite.
     Dazu ein Doppelpunkt, den die Hausregel für UI-Texte ausschließt. Die
     Aussage selbst ist die aus ladekurve-lock.md und bleibt. */
  peakHint:
    "Die Ladezeiten rechnen wir nicht mit der Spitzenleistung aus dem Datenblatt. Sie sagt wenig darüber, wie lange Sie wirklich an der Säule stehen. Manche Autos halten eine niedrigere Leistung lange durch und sind schneller fertig als Autos mit hoher Spitze.",
  cityRangeLabel: "In der Stadt",
  highwayRangeLabel: "Autobahn-Reichweite",
  /* Nachgebessert 22.09.2026: "Langsam fahren kostet wenig Luft" meinte den
     Luftwiderstand, und "der Prüfstand Autobahn mitmisst" fehlte ein Wort. */
  cityRangeHint:
    "In der Stadt reicht dieselbe Batterie weiter als auf der Autobahn, oft sogar weiter als der Prüfstandswert. Das liegt nicht an schöngerechneten Zahlen. Der Prüfstand misst auch ein Stück Autobahn mit, und dort verbraucht ein E-Auto am meisten. In der Stadt ist der Luftwiderstand gering, und beim Bremsen fließt Strom zurück in die Batterie.",
  /*
   * "nutzbar" is not pedantry. Manufacturers advertise the gross pack while
   * only part of it is available to drive on, and four cars in this catalogue
   * carried the gross figure in their own model name while the card showed the
   * net one. Saying which of the two this is, every time, is what stops the
   * reader thinking two different numbers describe two different cars.
   *
   * The second sentence, "Daraus ergeben sich die beiden Reichweiten oben",
   * was dropped 13.09.2026. It explained the arithmetic of the card to a
   * reader who had not asked, cost three lines on each of four cards, and said
   * the same thing four times on one screen.
   */
  batteryHint: "nutzbare Batterie",
  batteryLabel: "Nutzbare Batterie",
  /* 22.09.2026: nennt jetzt, wo das Wort steht. Unter der Vergleichstabelle,
     in der keine Batterie vorkommt, kam "Nutzbar heißt" ohne Bezug. */
  batteryTableHint:
    "Mit „nutzbarer Batterie“ auf den Karten ist der Teil gemeint, mit dem Sie wirklich fahren. Hersteller nennen oft die größere Bruttozahl.",

  // --- Leerzustände -------------------------------------------------------
  // Simplified 13.09.2026 (copy-guard audit): "in der engeren Auswahl" is
  // report-register filler a beginner has to parse before reaching the
  // actual news (no car found). "Kein passendes ... Auto" says the same
  // true thing in fewer, plainer words. Wired into ResultView.tsx on
  // 22.09.2026, replacing its hardcoded "Mit diesen Angaben finden wir
  // gerade kein Auto." that carried no help text at all.
  emptyCatalog: "Mit diesen Angaben finden wir gerade kein passendes E-Auto.",
  // "Weiß ich nicht" only names an actual option on the Form question
  // (MultiChipGroup's unknown toggle). Kaufpreis has no chip of that name —
  // its unknown affordance is the "offen lassen" link — so this text must
  // not promise a "Weiß ich nicht" that a reader loosening the price won't
  // find. Reworded 12.09.2026 (copy-guard audit) to cover both truthfully.
  emptyCatalogHelp:
    "Lockern Sie Kaufpreis oder Form, oder lassen Sie eine Antwort offen. Dann zeigen wir eine vorsichtige, weitere Auswahl und markieren sie.",
  /**
   * Added 13.09.2026 (copy-guard audit), replacing a hardcoded string found
   * in ResultView.tsx (landed this morning, un-reviewed):
   *
   *   "In dieser Preisspanne finden wir gerade kein Auto. Wir zeigen Ihnen
   *   die nächstgelegenen — sie liegen außerhalb Ihrer Spanne."
   *
   * Two problems. First, "nächstgelegen" means nearest *in location* to a
   * German reader — used here for "closest in price" it borrows a spatial
   * word for a different axis, which a beginner has no reason to resolve
   * correctly on first read. Second, the same idea is named three ways in
   * three strings on this screen: "Preisspanne" here, "Spanne" one sentence
   * later, "Budget" in priceOutlier above and in the intake's "Budget offen
   * lassen". One word for the reader's own price limit, used everywhere:
   * "Budget" — it already won two of the three spots. Not wired in;
   * ResultView.tsx is outside this file's ownership.
   */
  budgetEmptyNotice:
    "In Ihrem Budget finden wir gerade kein Auto. Die folgenden liegen preislich am nächsten, aber außerhalb Ihres Budgets.",
  /* Added 22.09.2026. Until then a reader who set aside every car read
     "Mit diesen Angaben finden wir gerade kein Auto", which blamed the answers
     for something the reader had just done, with no way back on screen. */
  allDismissed: "Sie haben alle Autos aussortiert.",
} as const;

/* Counted strings. Kept here with the rest of the copy rather than assembled
   in the component, which is how "1 Autos in der Auswahl" came about. */
export function resultCount(n: number): string {
  return `${n} ${n === 1 ? "Auto" : "Autos"} in der Auswahl`;
}

export function restoreDismissed(n: number): string {
  return n === 1
    ? "Aussortiertes Auto wieder zeigen"
    : `${n} aussortierte Autos wieder zeigen`;
}

/* The dismiss button's accessible name. Four buttons all called
   "Aussortieren" tell a screen-reader user nothing about which car goes. */
export function dismissCarLabel(carName: string): string {
  return `${carName} aussortieren`;
}

/** Landing tiles. Title and body, in the order they stand on the page. */
export const LANDING_TILES = [
  {
    title: "Alltag zuerst.",
    body: "Wenige Fragen zu Weg, Laden und Platz. „Weiß ich nicht“ ist immer erlaubt.",
  },
  {
    title: "Reichweite als Spanne.",
    body: "Wir rechnen mit Autobahn, Tempo und Kälte, nicht mit dem Prüfstand. Deshalb eine Spanne, kein Punktwert.",
  },
  {
    title: "Kaufpreis grob.",
    body: "Listenpreis als Orientierung. Keine Leasingrate, die den Preis versteckt.",
  },
] as const;

/* Changed 13.09.2026: one axis, how far the car has to go. "Familie" is gone;
   it asked about space, which the body-shape question already asks outright. */
export const USE_CHIP = {
  city: "Fast nur Stadt",
  cityTrips: "Stadt und Urlaubsfahrten",
  longDistance: "Regelmäßig weite Strecken",
} as const;

export const BODY_CHIP = {
  hatch: "Kleinwagen",
  compact: "Kompakt",
  kombi: "Kombi",
  sedan: "Limousine",
  crossover: "SUV",
} as const;

/**
 * @deprecated City-pair presets. `intake-lock.md`: Langstrecke belongs in the
 * Autobahn-Check next to a chosen car, never in the intake. Unused — do not
 * wire this back into a question.
 */
export const LONG_CHIP = {
  none: "Selten oder nie",
  hamMuc: "Hamburg – München",
  berCgn: "Berlin – Köln",
  strBer: "Stuttgart – Berlin",
  unknown: UNKNOWN,
} as const;

export const CHARGE_CHIP = {
  home: "Zu Hause",
  work: "Bei der Arbeit",
  public: "Nur öffentlich",
  unknown: "Noch unklar",
} as const;

/** @deprecated Budget as chips; the intake uses a slider. Unused. */
export const PRICE_CHIP = {
  to35: "Bis 35.000 €",
  to45: "35–45.000 €",
  to60: "45–60.000 €",
  over: "Darüber",
  unknown: UNKNOWN,
} as const;

export const MONTH_LABEL: Record<number, string> = {
  1: "Januar",
  2: "Februar",
  3: "März",
  4: "April",
  5: "Mai",
  6: "Juni",
  7: "Juli",
  8: "August",
  9: "September",
  10: "Oktober",
  11: "November",
  12: "Dezember",
};

/*
 * Car pages under /auto/<id>/ and the overview /auto/. Added 11.11.2026 as a
 * deliberate extension, not a change to any locked question: the advisor
 * renders in the browser, so search engines and anyone arriving from a video
 * found no readable answer. These strings explain the same spans the advisor
 * shows, one car at a time. Placeholders in {braces} are filled by the page.
 */
export const AUTO_PAGE = {
  overviewTitle: "E-Auto-Reichweite auf der Autobahn",
  overviewMetaTitle: "E-Auto-Reichweite auf der Autobahn: {n} Modelle im Vergleich",
  overviewLead:
    "Wie weit kommt ein E-Auto auf der Autobahn wirklich? Für jedes Auto im Katalog steht hier die Spanne an einem milden Tag und im Winter bei 130 km/h. Der Prüfstandswert (WLTP) liegt fast immer darüber, im Winter bei hohem Tempo oft deutlich.",
  overviewMetaDescription:
    "Autobahn-Reichweite von {n} E-Autos als Spanne: bei 15 °C und 110 km/h und im Januar bei 130 km/h. Ehrlich gerechnet, nicht vom Prüfstand.",
  overviewColMild: "{temp} (etwa {month}), {speed}",
  overviewColWinter: "{month}, {speed}",
  overviewCalc: "Rechner",
  metaTitle: "{car}: Autobahn-Reichweite im Winter und Sommer",
  /* For long names: search results cut titles at about 60 signs. */
  metaTitleShort: "{car}: Autobahn-Reichweite",
  metaDescription: "{car} auf der Autobahn bei 110 km/h: {winter} im Januar, {summer} im Juli. Dazu Ladestopps und Fahrzeit auf langer Strecke.",
  metaDescriptionTempo:
    "{car} auf der Autobahn bei 130 km/h: {winter} im Januar, {summer} im Juli. Und sind Sie mit 110 oder 130 früher da?",
  answer: "Mit vollem Akku kommen Sie im Januar bei 130 km/h etwa {winter} weit, im Juli etwa {summer}.",
  brandHeading: "Weitere Autos von {brand}",
  h1: "{car}: Wie weit kommen Sie wirklich?",
  lead:
    "Der Prüfstand nennt {wltp}. Auf der Autobahn hängt die Reichweite vor allem an Tempo und Jahreszeit: bei 130 km/h und im Winter bleibt deutlich weniger. Hier steht, womit Sie rechnen sollten.",
  rangeHeading: "Reichweite auf der Autobahn",
  rangeExplain:
    "Mit vollem Akku bis fast leer, {persons} Personen an Bord. Jede Zahl ist eine Spanne, weil Wind, Steigung und Fahrweise dazukommen.",
  rangeRow: "{month}, {speed}",
  tripHeading: "Eine lange Fahrt: {route}",
  tripExplain:
    "{km} Autobahn, mit vollem Akku los. So viele Pausen zum Laden kommen dazu, und so lange dauert die Fahrt insgesamt.",
  tripRow: "{month} bei {speed}",
  tripStops: "{n} Ladestopps, zusammen etwa {min} laden",
  tripNoStop: "ohne Ladestopp",
  tripTotal: "Fahrzeit mit Laden: {span}",
  assumptions:
    "Angenommen, nicht gemessen: deutsche Monatsmittel für die Temperatur (Januar {winterC}, Juli {summerC}), Schnelllader mit vorgewärmtem Akku. Im Berater können Sie jede Annahme ändern.",
  cta: "Reichweitenrechner {car}",
  ctaHint: "Monat, Tempo, Strecke und Ladestand selbst wählen.",
  unverified:
    "Für dieses Auto sind einzelne Herstellerangaben noch nicht abschließend geprüft. Die Spanne kann deshalb breiter sein als hier gezeigt.",
  listPrice: "Listenpreis ab etwa {price}",
  allCars: "Alle Autos im Überblick",
  navAutos: "Autos",
  overviewNote: "Voller Akku am Start, {persons} Personen an Bord. Jede Zahl ist eine Spanne der Autobahn-Reichweite.",
  calcMetaTitle: "{car} Reichweitenrechner",
  calcMetaDescription:
    "Reichweitenrechner für den {car}: Monat, Tempo und Strecke wählen und die Autobahn-Reichweite mit ähnlichen E-Autos vergleichen.",
  calcExplain:
    "Angenommen, solange Sie nichts ändern: deutsche Monatsmittel für die Temperatur, Schnelllader mit vorgewärmtem Akku, 2 Personen, voller Akku am Start. Kursiv Gesetztes ist von uns angenommen.",
  calcCompareHeading: "Die Autos daneben",
  similarHeading: "Ähnliche Autos",
  similarExplain: "Gleiche Form, ähnlicher Listenpreis. Spanne im {month} bei {speed}.",
  factsHeading: "Das Auto in Zahlen, erklärt",
  factBattery: "{kwh} nutzbarer Akku: der Teil der Batterie, mit dem Sie wirklich fahren.",
  factCharge:
    "Schnellladen bis {kw}: so viel nimmt er im besten Moment auf. Über einen ganzen Ladestopp gerechnet ist es deutlich weniger.",
  factBody: "{body} mit {seats} Sitzen.",
  factHeatPumpYes: "Mit Wärmepumpe: Heizen kostet im Winter weniger Reichweite.",
  factHeatPumpNo: "Ohne Wärmepumpe laut Katalog: Heizen kostet im Winter spürbar Reichweite.",
  factWltpShare: "Im {month} bei {speed} bleiben {span} des Prüfstandwerts.",
  rankLine:
    "Unter diesen {n} Autos kommt im {month} bei {speed} der {best} am weitesten, der {worst} am wenigsten weit (Mitte der Spanne).",
  calcH1: "Reichweitenrechner {car}",
  calcLead:
    "Wählen Sie Monat, Tempo und Strecke. Daneben stehen vergleichbare Autos, damit Sie die Spanne einordnen können.",
  calcBack: "Zurück zur Übersicht für den {car}",
} as const;

/* The /tempo/ page and its box on the home page: 110 or 130 km/h. */
export const TEMPO_PAGE = {
  metaTitle: "110 oder 130 km/h: Wann kommt das E-Auto früher an?",
  metaDescription:
    "Hamburg–München im Januar: Für {n} E-Autos steht hier, ob 110 oder 130 km/h schneller ans Ziel führt, mit Ladestopps und Fahrzeit als Spanne.",
  h1: "110 oder 130: Womit kommen Sie früher an?",
  lead: "Schneller fahren leert den Akku früher. Autos, die langsam laden, verlieren die gewonnene Zeit an der Säule wieder. Wählen Sie Ihr Auto.",
  note: "Gerechnet für {km} von Hamburg nach München im Januar, voller Akku am Start, {persons} Personen. Jede Zeit ist eine Spanne mit Laden. Das Urteil vergleicht die Mitte der Spannen. Bei weniger als {even} Minuten Abstand oder wenn sich die Spannen widersprechen, steht „kaum ein Unterschied“.",
  missing:
    "Der Dacia Spring Electric 65 fehlt hier, weil er laut Hersteller höchstens 125 km/h fährt. Fahrzeugdaten einzelner Autos sind noch nicht abschließend geprüft.",
  pick: "Welches E-Auto?",
  pickEmpty: "Auto auswählen",
  slow: "110 km/h ist früher da, etwa {min} Minuten",
  fast: "130 km/h ist früher da, etwa {min} Minuten",
  even: "Kaum ein Unterschied",
  stops: "Ladestopps",
  more: "Alles zu diesem Auto",
  calc: "Selbst rechnen",
  tableHeading: "Alle Autos, nach Vorteil für 110 km/h",
  homeHeading: "110 oder 130: Womit kommt Ihr Auto früher an?",
  homeBody: "Auto auswählen und die Fahrt von Hamburg nach München im Januar vergleichen.",
  homeLink: "Alle Autos vergleichen",
  nav: "110 oder 130",
  /* On each car page, below the long trip. */
  carHeading: "110 oder 130 km/h mit dem {car}?",
  carBasis: "{route} im Januar, voller Akku am Start. Jede Zeit ist eine Spanne mit Laden.",
  carWhy: {
    slow: "Bei 130 km/h kostet das Laden mehr Zeit, als das schnellere Fahren bringt.",
    fast: "Das schnellere Fahren spart mehr Zeit, als das längere Laden kostet.",
    even: "Was Sie bei 130 km/h schneller fahren, geht beim Laden zum großen Teil wieder verloren.",
  },
  overviewHint: "Lohnt sich schneller fahren?",
  overviewLink: "110 oder 130: alle Autos vergleichen",
  summary:
    "Auf der Fahrt von Hamburg nach München im Januar sind von {n} E-Autos {fast} mit 130 km/h früher da und {slow} mit 110 km/h. Bei {even} macht es kaum einen Unterschied.",
} as const;

/*
 * Added 29.12.2026. Every amount here was read on the linked page on
 * OFFER_AS_OF (lib/offers.ts) and has to be read again before a later deploy.
 * `unpaid` is a statement of fact and has to stay true.
 */
export const OFFER_PAGE = {
  link: "Geld fürs E-Auto",
  metaTitle: "Geld fürs E-Auto: THG-Prämie, Zuschuss, Autostrom",
  metaDescription:
    "Was E-Auto-Fahrer zurückbekommen können: jährliche THG-Prämie, Zuschuss beim Neukauf und eigener Stromtarif für zu Hause.",
  h1: "Was Ihnen Ihr E-Auto zurückbringt",
  lead: "Eine jährliche Prämie, ein Zuschuss beim Kauf und günstigerer Strom zu Hause. Suchen Sie sich heraus, was zu Ihnen passt.",
  unpaid: "Wir bekommen kein Geld für diese Links.",
  jumpLabel: "Schnellauswahl",
  jumpDriving: "Ich fahre schon elektrisch",
  jumpThinking: "Ich überlege noch",
  asOf: "Beträge und Bedingungen Stand {date}. Sie ändern sich oft. Es gilt, was der Anbieter Ihnen im Antrag nennt.",
  back: "Zurück zur Übersicht",
  leaving: "Sie verlassen damit Stromstrecke.",
  /** Two wordings of the same box, compared by clicks. See teaserVariant. */
  teaser: {
    A: {
      heading: "Fahren Sie schon elektrisch?",
      text: "Dann können Sie sich jedes Jahr die THG-Prämie holen. Für 2027 gibt es derzeit fest bis etwa 230\u00a0€.",
    },
    B: {
      heading: "Bis etwa 230\u00a0€ im Jahr für Ihr E-Auto",
      text: "So viel zahlen Anbieter derzeit fest für die THG-Prämie 2027. Sie steht jedem Halter eines reinen E-Autos zu.",
    },
  },
  teaserButton: "THG-Prämie ansehen",
  teaserElse: "Noch nicht?",
  teaserElseLink: "Bis zu 6.000\u00a0€ Zuschuss beim Neukauf",
  questionHint: "Freiwillig und anonym. Ein Klick genügt.",
  questionThanks: "Danke für Ihre Antwort.",
} as const;

/** Fill {placeholders} in an AUTO_PAGE string. Unknown keys stay visible. */
/* Descriptions for pages that had only the landing text. Added 11.11.2026. */
export const WINTER_PAGE = {
  nav: "Reichweite im Winter",
  metaTitle: "E-Auto-Reichweite im Winter: Autobahn bei 130 km/h",
  metaDescription:
    "Wie weit kommen E-Autos im Winter auf der Autobahn? {n} Modelle bei 110 und 130 km/h im Januar, sortiert nach Reichweite, jede Zahl als Spanne.",
  h1: "E-Auto-Reichweite im Winter auf der Autobahn",
  lead: "Von {n} E-Autos kommt im Januar bei 130 km/h der {best} am weitesten: {bestKm}. Am wenigsten weit kommt der {last}: {lastKm}. Gerechnet mit vollem Akku bis fast leer.",
  whyHeading: "Warum es im Winter weniger wird",
  why: "Die Heizung braucht Strom aus demselben Akku, der auch das Auto antreibt. Kalte Luft bremst stärker als warme. Und je schneller Sie fahren, desto mehr kostet der Luftwiderstand.",
  tempoHint: "Langsamer fahren bringt mehr Reichweite. Ob Sie damit auch früher ankommen, hängt vom Auto ab.",
  tempoLink: "110 oder 130 vergleichen",
  listHeading: "Alle Autos, die größte Reichweite zuerst",
  note: "Berechnet, nicht gemessen: deutsches Monatsmittel für Januar, voller Akku am Start, 2 Personen an Bord. Sortiert nach der Mitte der Spanne bei 130 km/h. Autos mit fast gleicher Spanne liegen praktisch gleichauf.",
  link: "Welche E-Autos im Winter am weitesten kommen",
} as const;
/* Added 31.12.2026: the question readers of the videos asked most. "Hält mit" is
   only said when the slow end of the span does. */
export const DIESEL_PAGE = {
  nav: "Diesel oder E-Auto",
  metaTitle: "Diesel oder E-Auto auf Langstrecke: wer ist früher da?",
  metaDescription:
    "Hamburg–München im Winter bei 130 km/h: So viel länger brauchen {n} E-Autos als ein Diesel, mit Ladestopps und jeder Zeit als Spanne.",
  h1: "Diesel oder E-Auto: Wer ist früher in München?",
  lead: "Von Hamburg nach München sind es {km}. Bei 130 km/h fährt jedes Auto dafür etwa {drive} h. Danach zählen nur noch die Pausen. Das schnellste E-Auto in unserer Liste, der {best}, braucht im Januar mit Laden {bestTime} h.",
  breakLegend: "Wie lange machen Sie mit dem Diesel Pause?",
  breakNone: "Gar nicht",
  breakMin: "{min} Minuten",
  dieselTime: "Der Diesel braucht damit etwa {time} h, wenn die Straße frei ist.",
  summary: "Von {n} E-Autos können {can} damit mithalten, wenn es gut läuft. {later} kommen nach unserer Rechnung später an.",
  summaryNone: "Ohne Pause ist der Diesel nach unserer Rechnung früher da als alle {n} E-Autos.",
  pick: "Wie schneidet Ihr Auto ab?",
  pickEmpty: "Auto auswählen",
  more: "Alles zu diesem Auto",
  together: "Hält mit",
  maybe: "Kann mithalten",
  row: "Fahrt mit Laden: {time} h · Ladestopps: {stops}",
  listHeading: "Alle E-Autos gegen den Diesel",
  listNote: "Das schnellste zuerst, sortiert nach der Mitte der Spanne. Der Vergleich richtet sich nach der Pause, die Sie oben gewählt haben.",
  whyHeading: "Warum der Diesel auf dieser Strecke oft vorn liegt",
  why: "Ein voller Tank reicht meist für die ganze Fahrt. Ein E-Auto muss unterwegs laden, im Winter bei 130 km/h öfter als im Sommer. Wie viel Zeit das kostet, hängt davon ab, wie groß der Akku ist und wie schnell er lädt.",
  fitHeading: "Wann das E-Auto kaum Zeit kostet",
  fit: "Wenn Sie ohnehin Pause machen. Während Sie essen oder zur Toilette gehen, lädt das Auto. Wer die Strecke dagegen am Stück durchfährt, ist mit dem Diesel früher da.",
  note: "Berechnet, nicht gemessen: {km} im Januar, durchgehend 130 km/h, voller Akku am Start, {persons} Personen. Angenommen: Der Diesel muss nicht tanken. Stau, Baustellen und Tempolimits fehlen für beide. „Mithalten“ heißt höchstens {even} Minuten später.",
  link: "Diesel oder E-Auto: wer ist früher da?",
} as const;
export const SEO_PAGE = {
  homeDescription:
    "Wie weit kommt ein E-Auto auf der Autobahn wirklich, und sind Sie mit 110 oder 130 km/h früher da? Ehrlich gerechnet für 106 Modelle, im Sommer und im Winter.",
  homeTitle: "E-Auto auf der Autobahn: ehrliche Reichweite · Stromstrecke",
  beraterTitle: "E-Auto-Berater: passende Neuwagen mit ehrlicher Reichweite",
  beraterDescription:
    "Wenige Fragen zu Alltag, Laden und Platz, dann passende E-Autos mit Autobahn-Reichweite als Spanne. Kein Verkauf, keine Zusage.",
  beraterIntro:
    "Der Berater fragt nach Ihrem Alltag und zeigt dann passende Neuwagen mit ihrer Autobahn-Reichweite im gewählten Monat. „Weiß ich nicht“ ist immer erlaubt.",
  impressumDescription: "Impressum von Stromstrecke.",
  datenschutzDescription:
    "Datenschutz bei Stromstrecke: Die Rechnung läuft in Ihrem Browser, kein Konto, kein Tracker.",
} as const;

export function fillCopy(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => values[k] ?? m);
}
