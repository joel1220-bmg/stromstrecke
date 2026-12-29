import Link from "next/link";
import { AUTO_PAGE, TEMPO_PAGE } from "@/lib/copy";

/**
 * Two rules, no shadow, no blur: the header should sit on the page the way a
 * masthead sits on a report, not float over it. The accent hairline under the
 * bar is the only colour up here.
 */
export function SiteHeader() {
  return (
    <header className="no-print border-b border-line bg-surface">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 px-4 py-3">
        <Link
          href="/"
          className="serif inline-flex min-h-11 items-center text-lg tracking-wide text-ink"
        >
          Stromstrecke
        </Link>
        <nav aria-label="Hauptnavigation" className="flex gap-5 whitespace-nowrap text-sm text-muted">
          <Link href="/auto/" className="inline-flex min-h-11 items-center hover:text-accent">
            {AUTO_PAGE.navAutos}
          </Link>
          <Link href="/tempo/" className="inline-flex min-h-11 items-center hover:text-accent">
            {TEMPO_PAGE.nav}
          </Link>
          <Link href="/berater" className="inline-flex min-h-11 items-center hover:text-accent">
            Berater
          </Link>
        </nav>
      </div>
      <div aria-hidden className="h-0.5 bg-accent" />
    </header>
  );
}
