import { CountedLink } from "@/components/CountedLink";
import { teaserVariant } from "@/lib/count";
import { OFFER_PAGE } from "@/lib/copy";

export function OfferTeaser({ car }: { car: string }) {
  const variant = teaserVariant(car);
  const { heading, text } = OFFER_PAGE.teaser[variant];
  return (
    <aside
      aria-label={OFFER_PAGE.link}
      className="no-print mt-10 rounded-2xl border border-line bg-surface p-5 sm:p-7"
    >
      <h2 className="serif text-2xl text-paper">{heading}</h2>
      <p className="mt-2 text-ink">{text}</p>
      <CountedLink
        href="/geld/thg/"
        event="klick_box_thg"
        car={car}
        variant={variant}
        className="mt-5 inline-flex min-h-12 items-center rounded-full bg-gold px-7 text-base font-semibold text-graphite hover:bg-gold-dim"
      >
        {OFFER_PAGE.teaserButton}
      </CountedLink>
      <p className="mt-4 text-ink">
        {OFFER_PAGE.teaserElse}{" "}
        <CountedLink
          href="/geld/#foerderung"
          event="klick_box_foerderung"
          car={car}
          variant={variant}
          className="text-accent underline underline-offset-4 hover:text-accent-strong"
        >
          {OFFER_PAGE.teaserElseLink}
        </CountedLink>
      </p>
    </aside>
  );
}
