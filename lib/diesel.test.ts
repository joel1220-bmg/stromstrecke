import { describe, expect, it } from "vitest";
import { dieselCars, driveMin } from "./diesel";
import { dieselGap, dieselVerdict } from "./dieselgap";
import { tempoCars } from "./tempo";

describe("diesel or electric", () => {
  it("prints the same times as the 110 or 130 page", () => {
    const fast = new Map(tempoCars().map((c) => [c.id, c.fast]));
    for (const c of dieselCars()) {
      expect(fast.get(c.id)?.stops, c.id).toBe(c.stops);
      expect(c.low, c.id).toBeGreaterThan(driveMin());
    }
    expect(dieselCars()).toHaveLength(fast.size);
  });

  it("judges by both ends of the span", () => {
    expect(dieselVerdict({ low: 390, high: 430 }, 420)).toBe("together");
    expect(dieselVerdict({ low: 390, high: 470 }, 420)).toBe("maybe");
    expect(dieselVerdict({ low: 440, high: 470 }, 420)).toBe("later");
  });

  it("writes the distance as a span", () => {
    expect(dieselGap({ low: 480, high: 545 }, 420)).toBe("1:00 bis 2:05 h später");
    expect(dieselGap({ low: 400, high: 450 }, 420)).toBe("0:20 h früher bis 0:30 h später");
    expect(dieselGap({ low: 380, high: 410 }, 420)).toBe("0:10 bis 0:40 h früher");
  });
});
