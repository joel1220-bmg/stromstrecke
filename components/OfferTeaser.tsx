import Link from "next/link";
import { OFFER_PAGE } from "@/lib/copy";

export function OfferTeaser() {
  return (
    <aside
      aria-label={OFFER_PAGE.link}
      className="no-print mt-10 rounded-2xl border border-line bg-surface p-5 sm:p-7"
    >
      <h2 className="serif text-2xl text-paper">{OFFER_PAGE.teaserHeading}</h2>
      <p className="mt-2 text-ink">{OFFER_PAGE.teaserText}</p>
      <Link
        href="/geld/thg/"
        className="mt-5 inline-flex min-h-12 items-center rounded-full bg-gold px-7 text-base font-semibold text-graphite hover:bg-gold-dim"
      >
        {OFFER_PAGE.teaserButton}
      </Link>
      <p className="mt-4 text-ink">
        {OFFER_PAGE.teaserElse}{" "}
        <Link href="/geld/#foerderung" className="text-accent underline underline-offset-4 hover:text-accent-strong">
          {OFFER_PAGE.teaserElseLink}
        </Link>
      </p>
    </aside>
  );
}
