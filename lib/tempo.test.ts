import { describe, expect, it } from "vitest";
import { SEO_PAGE } from "./copy";
import { getCars } from "./engine/evaluate";
import { tempoCars, tempoVerdict } from "./tempo";

const span = (low: number, mid: number, high: number) => ({ low, mid, high });

describe("110 or 130 km/h", () => {
  it("lists every car but the one that cannot reach 130", () => {
    const ids = tempoCars().map((c) => c.id);
    expect(ids).toHaveLength(getCars().length - 1);
    expect(ids).not.toContain("dacia-spring");
  });

  it("names a winner only with a clear lead and spans that agree", () => {
    expect(tempoVerdict(span(500, 550, 600), span(530, 590, 650))).toBe("slow");
    expect(tempoVerdict(span(530, 590, 650), span(500, 550, 600))).toBe("fast");
    expect(tempoVerdict(span(500, 550, 600), span(505, 564, 620))).toBe("even");
    expect(tempoVerdict(span(500, 550, 600), span(490, 575, 640))).toBe("even");
  });

  it("charges slowly: 110 wins, charges fast: 130 wins", () => {
    const cars = tempoCars();
    expect(cars.find((c) => c.id === "leapmotor-t03")?.verdict).toBe("slow");
    expect(cars.find((c) => c.id === "hyundai-ioniq6")?.verdict).toBe("fast");
  });
});

describe("the home page description", () => {
  it("names the real number of cars", () => {
    expect(SEO_PAGE.homeDescription).toContain(`${getCars().length} Modelle`);
  });
});
