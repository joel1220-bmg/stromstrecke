import { CountedLink } from "@/components/CountedLink";
import { ViewCount } from "@/components/ViewCount";
import { OFFER_PAGE, fillCopy } from "@/lib/copy";
import { OFFERS, OFFER_AS_OF } from "@/lib/offers";
import { isoToDe, pageMeta, withSuffix } from "@/lib/seo";

export const metadata = pageMeta({
  title: withSuffix(OFFER_PAGE.metaTitle),
  description: OFFER_PAGE.metaDescription,
  path: "/geld/",
});

const JUMP =
  "inline-flex min-h-12 items-center rounded-full border-2 border-accent bg-surface px-6 font-semibold text-accent hover:bg-accent-tint";

export default function GeldPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 pb-20 pt-8 sm:pt-12">
      <h1 className="serif mt-2 text-3xl text-paper sm:text-4xl">{OFFER_PAGE.h1}</h1>
      <p className="mt-4 text-lg leading-relaxed text-ink">{OFFER_PAGE.lead}</p>
      <p className="mt-2 text-muted">{OFFER_PAGE.unpaid}</p>
      <nav aria-label={OFFER_PAGE.jumpLabel} className="mt-6 flex flex-wrap gap-3">
        <a href="#thg" className={JUMP}>
          {OFFER_PAGE.jumpDriving}
        </a>
        <a href="#foerderung" className={JUMP}>
          {OFFER_PAGE.jumpThinking}
        </a>
      </nav>

      {OFFERS.map((offer) => (
        <section
          key={offer.id}
          id={offer.id}
          className="mt-10 scroll-mt-4 rounded-2xl border border-line bg-surface p-5 sm:p-7"
        >
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-gold">{offer.kicker}</p>
          <h2 className="serif mt-2 text-2xl text-paper">{offer.title}</h2>
          <p className="mt-2 text-ink">{offer.text}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-ink">
            {offer.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <CountedLink
            href={`/geld/${offer.id}/`}
            event={`klick_geld_${offer.id}`}
            className="mt-5 inline-flex min-h-12 items-center rounded-full bg-gold px-7 text-base font-semibold text-graphite hover:bg-gold-dim"
          >
            {offer.button}
          </CountedLink>
        </section>
      ))}

      <p className="mt-8 text-sm text-muted">{fillCopy(OFFER_PAGE.asOf, { date: isoToDe(OFFER_AS_OF) })}</p>
      <ViewCount event="geld" />
    </article>
  );
}
