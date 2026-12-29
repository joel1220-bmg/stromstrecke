/*
 * Three topics, each with a page of its own between this site and the
 * provider. Plain links only: OFFER_PAGE.unpaid says so to the reader.
 */
export const OFFER_AS_OF = "2026-12-29";

export type Offer = {
  id: string;
  kicker: string;
  title: string;
  text: string;
  facts: readonly string[];
  button: string;
  detailTitle: string;
  detailLead: string;
  checks: readonly { term: string; text: string }[];
  /** `id` is the name the click is counted under. */
  links: readonly { id: string; href: string; label: string }[];
  note?: string;
};

export const OFFERS: readonly Offer[] = [
  {
    id: "thg",
    kicker: "Sie fahren schon elektrisch",
    title: "THG-Prämie: jedes Jahr Geld fürs E-Auto",
    text: "Ihr E-Auto spart CO₂ ein. Diese Einsparung können Sie jedes Jahr verkaufen. Ein Anbieter erledigt das für Sie.",
    facts: [
      "Für 2027 gibt es derzeit feste Prämien bis etwa 230\u00a0€.",
      "Nur für reine E-Autos, keine Hybride.",
      "Sie müssen als Halter im Fahrzeugschein stehen. Dann geht es auch mit Leasing.",
    ],
    button: "THG-Prämie ansehen",
    detailTitle: "THG-Prämie: darauf sollten Sie achten",
    detailLead: "Halten Sie den Fahrzeugschein bereit und prüfen Sie vor dem Abschluss drei Dinge.",
    checks: [
      { term: "Fester Betrag oder „bis zu“?", text: "Nur ein fester Betrag ist zugesagt." },
      { term: "Ein Jahr oder zwei?", text: "Die höchsten Prämien gelten oft nur mit zwei Jahren Laufzeit." },
      {
        term: "Wann kommt das Geld?",
        text: "Feste Prämien dauern oft mehrere Monate. Sofortzahlung gibt es, aber mit weniger Geld.",
      },
    ],
    links: [
      { id: "geldfuereauto", href: "https://geld-fuer-eauto.de/", label: "Weiter zu Geld für eAuto (180\u00a0€ fest)" },
      {
        id: "verivox_thg",
        href: "https://www.verivox.de/elektromobilitaet/thg-quote/",
        label: "Weiter zum Vergleich bei Verivox",
      },
    ],
    note: "Geld für eAuto zahlt nicht die höchste Prämie, meldet Ihr Auto dafür nur für 2027 an.",
  },
  {
    id: "foerderung",
    kicker: "Sie überlegen noch",
    title: "Bis zu 6.000\u00a0€ Zuschuss vom Staat",
    text: "Für einen neuen Wagen gibt es Geld vom Bund, gekauft oder geleast.",
    facts: [
      "Reine E-Autos: 3.000 bis 6.000\u00a0€, je nach Einkommen und Kindern.",
      "Das zu versteuernde Haushaltseinkommen darf höchstens 80.000\u00a0€ betragen, mit Kindern bis 90.000\u00a0€.",
      "Gebrauchte E-Autos werden nicht gefördert.",
    ],
    button: "Zuschuss ansehen",
    detailTitle: "Zuschuss beim Kauf: so läuft es",
    detailLead: "Den Antrag stellen Sie online beim Bund.",
    checks: [
      { term: "BundID anlegen.", text: "Sie brauchen dafür den Online-Ausweis oder ein ELSTER-Zertifikat." },
      { term: "Steuerbescheide bereitlegen.", text: "Es zählt der Durchschnitt der zwei neuesten." },
      { term: "36 Monate behalten.", text: "So lange müssen Sie das Auto mindestens halten." },
    ],
    links: [
      {
        id: "bund",
        href: "https://foerderzentrale.gov.de/foerderung-finden/a7218433-83c6-49d3-93e0-5ed0f1862891",
        label: "Weiter zur Förderzentrale des Bundes",
      },
    ],
  },
  {
    id: "autostrom",
    kicker: "Sie laden zu Hause",
    title: "Eigener Stromtarif fürs Auto",
    text: "Manche Stromanbieter haben günstigere Tarife nur für das Laden zu Hause.",
    facts: [
      "Lohnt sich vor allem, wenn Sie viel zu Hause laden.",
      "Oft brauchen Sie dafür einen eigenen Zähler oder ein Smart Meter. Fragen Sie nach den Kosten.",
    ],
    button: "Autostrom ansehen",
    detailTitle: "Autostrom: vorher kurz rechnen",
    detailLead: "Vergleichen Sie den Autostrom mit Ihrem jetzigen Haushaltsstrom.",
    checks: [
      { term: "Zähler:", text: "Was kosten Einbau und Grundgebühr?" },
      { term: "Laufzeit:", text: "Wie lange sind Sie gebunden, und wie lange gilt der Preis?" },
      { term: "Bonus:", text: "Rechnen Sie einmal ohne Neukundenbonus. Das ist der Preis ab dem zweiten Jahr." },
    ],
    links: [
      {
        id: "verivox_strom",
        href: "https://www.verivox.de/strom/autostrom/",
        label: "Weiter zum Vergleich bei Verivox",
      },
    ],
  },
];
