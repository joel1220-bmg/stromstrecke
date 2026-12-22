import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { catalogAsOf, getCars } from "./engine/evaluate";

/**
 * The catalogue grew from 61 to 106 cars in November 2026 while the README kept
 * saying 61 and the site kept printing the September date. Both are copies of
 * something the data already knows, so they are checked against it here.
 */
describe("figures about the catalogue follow the catalogue", () => {
  it("dates the catalogue by its newest entry", () => {
    const newest = getCars().map((c) => c.asOf).sort().at(-1);
    expect(catalogAsOf()).toBe(newest);
  });

  it("states the right number of cars in the README", () => {
    const readme = readFileSync("README.md", "utf8");
    const unverified = getCars().filter((c) => c.notes?.includes("UNVERIFIED")).length;
    expect(readme).toContain(`${getCars().length} aktuelle Modelle`);
    expect(readme).toContain(`${unverified} Einträge`);
  });
});
