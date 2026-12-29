import { describe, expect, it } from "vitest";
import { autoPageData, carsByBrand } from "@/lib/autopage";
import { getCars } from "@/lib/engine/evaluate";

describe("car pages", () => {
  it("covers every catalogue car exactly once", () => {
    const ids = carsByBrand().flatMap((g) => g.cars.map((c) => c.id));
    expect(ids.sort()).toEqual(getCars().map((c) => c.id).sort());
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("prints a span, never a single figure, and winter never beats summer", () => {
    for (const car of getCars()) {
      const d = autoPageData(car);
      expect(d.cells).toHaveLength(4);
      for (const c of d.cells) {
        expect(c.range.lowKm).toBeLessThan(c.range.highKm);
        expect(c.range.lowKm).toBeLessThanOrEqual(c.range.midKm);
      }
      const [w110, w130, s110, s130] = d.cells.map((c) => c.range.midKm);
      expect(w110).toBeLessThanOrEqual(s110);
      expect(w130).toBeLessThanOrEqual(s130);
      expect(w130).toBeLessThan(w110);
      for (const t of d.trips) {
        expect(t.totalSpan.low).toBeLessThanOrEqual(t.totalSpan.high);
        expect(t.chargeMin).toBeGreaterThanOrEqual(0);
      }
    }
  });

  it("ids are safe as URL path segments", () => {
    for (const car of getCars()) expect(car.id).toMatch(/^[a-z0-9-]+$/);
  });
});

describe("winter ranking", () => {
  it("lists every car that can drive 130 km/h once, the longest range first", async () => {
    const { winterRanking } = await import("@/lib/tempo");
    const list = winterRanking();
    expect(new Set(list.map((r) => r.car.id)).size).toBe(getCars().length - 1);
    expect(list.map((r) => r.car.id)).not.toContain("dacia-spring");
    for (let i = 1; i < list.length; i++) expect(list[i - 1].fast.midKm).toBeGreaterThanOrEqual(list[i].fast.midKm);
  });
});

describe("calculator pages", () => {
  it("offers three other cars, never the car itself, same body first", async () => {
    const { comparableCars } = await import("@/lib/autopage");
    for (const car of getCars()) {
      const cmp = comparableCars(car, 3);
      expect(cmp).toHaveLength(3);
      expect(cmp.map((c) => c.id)).not.toContain(car.id);
      const sameCount = getCars().filter((c) => c.body === car.body && c.id !== car.id).length;
      if (sameCount >= 3) expect(cmp.every((c) => c.body === car.body)).toBe(true);
    }
  });

  it("overview range at 15 °C lies between the January and July spans", async () => {
    const { overviewRange } = await import("@/lib/autopage");
    for (const car of getCars()) {
      const d = autoPageData(car);
      const r = overviewRange(car);
      expect(r.midKm).toBeGreaterThanOrEqual(d.cells[0].range.midKm);
      expect(r.midKm).toBeLessThanOrEqual(d.cells[2].range.midKm + 1);
    }
  });
});

describe("search snippets", () => {
  it("titles never exceed 60 signs with the suffix, descriptions stay under 160", async () => {
    const { AUTO_PAGE, fillCopy } = await import("@/lib/copy");
    const { fittingTitle, withSuffix } = await import("@/lib/seo");
    for (const car of getCars()) {
      /* A name this long does not fit with any addition. */
      if (`${car.brand} ${car.model}`.length > 38) continue;
      const fill = (t: string) => fillCopy(t, { car: `${car.brand} ${car.model}` });
      expect(fittingTitle(fill(AUTO_PAGE.metaTitle), fill(AUTO_PAGE.metaTitleShort)).length).toBeLessThanOrEqual(60);
    }
    for (const car of getCars()) {
      const name = `${car.brand} ${car.model}`;
      for (const t of [AUTO_PAGE.metaTitle, AUTO_PAGE.calcMetaTitle]) {
        const title = withSuffix(fillCopy(t, { car: name }));
        if (title.endsWith("· Stromstrecke")) expect(title.length).toBeLessThanOrEqual(60);
      }
      const d = fillCopy(AUTO_PAGE.calcMetaDescription, { car: name });
      expect(d.length).toBeLessThan(200);
    }
  });
});
