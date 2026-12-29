import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CountedLink } from "@/components/CountedLink";
import { QuickQuestion } from "@/components/QuickQuestion";
import { ViewCount } from "@/components/ViewCount";
import { OFFER_PAGE, fillCopy } from "@/lib/copy";
import { OFFERS, OFFER_AS_OF } from "@/lib/offers";
import { isoToDe, pageMeta, withSuffix } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return OFFERS.map((offer) => ({ id: offer.id }));
}

type Props = { params: Promise<{ id: string }> };

/* Not for search engines: a visitor landing here straight from Google would be
   counted as someone who chose the offer on this site. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const offer = OFFERS.find((o) => o.id === id);
  if (!offer) return {};
  return {
    ...pageMeta({ title: withSuffix(offer.detailTitle), description: offer.detailLead, path: `/geld/${id}/` }),
    robots: { index: false },
  };
}

const FIRST = "border-accent bg-accent text-graphite hover:bg-accent-strong";
const OTHER = "border-accent bg-surface text-accent hover:bg-accent-tint";

export default async function OfferPage({ params }: Props) {
  const { id } = await params;
  const offer = OFFERS.find((o) => o.id === id);
  if (!offer) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 pb-20 pt-8 sm:pt-12">
      <p className="text-sm font-medium uppercase tracking-[0.14em] text-gold">
        <Link href="/geld/" className="hover:text-accent">
          {OFFER_PAGE.back}
        </Link>
      </p>
      <h1 className="serif mt-2 text-3xl text-paper sm:text-4xl">{offer.detailTitle}</h1>
      <p className="mt-4 text-lg leading-relaxed text-ink">{offer.detailLead}</p>
      <ul className="mt-6 list-disc space-y-4 pl-5 text-lg text-ink">
        {offer.checks.map((check) => (
          <li key={check.term}>
            <strong>{check.term}</strong> {check.text}
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        {offer.links.map((link, i) => (
          <CountedLink
            key={link.id}
            href={link.href}
            event={`klick_anbieter_${link.id}`}
            className={`inline-flex min-h-12 items-center rounded-full border-2 px-6 py-2 font-semibold ${i === 0 ? FIRST : OTHER}`}
          >
            {link.label}
          </CountedLink>
        ))}
      </div>
      {offer.note ? <p className="mt-4 text-ink">{offer.note}</p> : null}
      {offer.id === "thg" ? <QuickQuestion id="thg" /> : null}
      <p className="mt-8 text-sm text-muted">
        {OFFER_PAGE.leaving} {OFFER_PAGE.unpaid}
      </p>
      <p className="mt-2 text-sm text-muted">{fillCopy(OFFER_PAGE.asOf, { date: isoToDe(OFFER_AS_OF) })}</p>
      <ViewCount event={offer.id} />
    </article>
  );
}
