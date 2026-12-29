import { countUrl, type CountContext } from "@/lib/count";

/**
 * Asks the own webspace to add one to today's count for this page. An image,
 * not a script: works without JavaScript, passes the CSP as 'self', and if PHP
 * is missing (as in `next dev`) the page does not notice. Low priority also
 * keeps React from preloading it for a page that is only prefetched.
 */
export function ViewCount({ event, ...context }: { event: string } & CountContext) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a counter, nothing to optimise
    <img
      src={countUrl(event, context)}
      alt=""
      width={1}
      height={1}
      fetchPriority="low"
      className="absolute opacity-0"
    />
  );
}
