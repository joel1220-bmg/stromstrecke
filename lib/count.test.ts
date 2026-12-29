import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ANSWERS, CLICKS, VIEWS, countUrl, teaserVariant } from "./count";
import { getCars } from "./engine/evaluate";

const php = readFileSync("public/zaehler.php", "utf8");

function phpList(name: string): string[] {
  const list = php.match(new RegExp(`\\$${name} = \\[([^\\]]*)\\]`))?.[1] ?? "";
  return [...list.matchAll(/'([^']+)'/g)].map((m) => m[1]);
}

describe("the anonymous counter", () => {
  it("sends exactly the names zaehler.php accepts", () => {
    expect(phpList("views")).toEqual(VIEWS);
    expect(phpList("clicks")).toEqual(CLICKS);
    expect(phpList("answers")).toEqual(ANSWERS);
  });

  it("splits the cars about evenly between both wordings", () => {
    const cars = getCars();
    const a = cars.filter((car) => teaserVariant(car.id) === "A").length;
    expect(a / cars.length).toBeGreaterThan(0.4);
    expect(a / cars.length).toBeLessThan(0.6);
  });

  it("has only car ids the counter can store", () => {
    for (const { id } of getCars()) expect(id).toMatch(/^[a-z0-9-]{1,60}$/);
  });

  it("puts nothing but event, car and wording into the address", () => {
    expect(countUrl("geld")).toBe("/zaehler.php?e=geld");
    expect(countUrl("auto", { car: "x", variant: "B" })).toBe("/zaehler.php?e=auto&a=x&v=B");
  });
});
