/**
 * Asks the own webspace to add one to today's count for this page. An image,
 * not a script: works without JavaScript, passes the CSP as 'self', and if PHP
 * is missing (as in `next dev`) the page does not notice.
 */
export function ViewCount({ page }: { page: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a counter, nothing to optimise
    <img src={`/zaehler.php?seite=${page}`} alt="" width={1} height={1} className="absolute opacity-0" />
  );
}
