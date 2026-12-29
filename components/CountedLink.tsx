"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { sendCount, type CountContext } from "@/lib/count";

type Props = { href: string; event: string; className?: string; children: ReactNode } & CountContext;

/** A normal link that also counts the click. External ones pass on no referrer. */
export function CountedLink({ href, event, car, variant, className, children }: Props) {
  const onClick = () => sendCount(event, { car, variant });
  return href.startsWith("/") ? (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} onClick={onClick} rel="nofollow noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
