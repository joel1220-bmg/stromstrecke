import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { COUNTED_PAGES, OFFERS } from "./offers";

describe("the unpaid offer links", () => {
  it("counts exactly the pages zaehler.php accepts", () => {
    const php = readFileSync("public/zaehler.php", "utf8");
    const list = php.match(/\$pages = \[([^\]]*)\]/)?.[1] ?? "";
    expect([...list.matchAll(/'([^']+)'/g)].map((m) => m[1])).toEqual(COUNTED_PAGES);
  });

  it("links over https and without parameters, as plain links", () => {
    for (const { href } of OFFERS.flatMap((o) => o.links)) {
      const url = new URL(href);
      expect(url.protocol).toBe("https:");
      expect(url.search + url.hash, href).toBe("");
    }
  });
});
