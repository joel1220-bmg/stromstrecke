import { describe, expect, it } from "vitest";
import { OFFERS } from "./offers";

describe("the unpaid offer links", () => {
  it("links over https and without parameters, as plain links", () => {
    for (const { href } of OFFERS.flatMap((o) => o.links)) {
      const url = new URL(href);
      expect(url.protocol).toBe("https:");
      expect(url.search + url.hash, href).toBe("");
    }
  });
});
