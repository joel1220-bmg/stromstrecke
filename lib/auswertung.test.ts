import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ANSWERS, CLICKS, VIEWS } from "./count";

/* The evaluation is one file to open by double click, so its arithmetic sits in
   a script block there and is read out here. */
const html = readFileSync("auswertung/auswertung.html", "utf8");
const code = html.match(/<script id="rechnen">([\s\S]*?)<\/script>/)?.[1] ?? "";
type Row = { period: string; event: string; group: string; value: string; n: number };
type Side = { views: number; clicks: number };
const { parseCsv, sum, rate, compare } = new Function(`${code}; return { parseCsv, sum, rate, compare };`)() as {
  parseCsv: (texts: string[]) => Row[];
  sum: (rows: Row[], events: string[], group?: string, value?: string) => number;
  rate: (clicks: number, views: number) => number | null;
  compare: (a: Side, b: Side) => string;
};

const HEAD = "Zeitraum;Ereignis;Gruppe;Wert;Anzahl\n";

describe("the evaluation page", () => {
  it("adds up days and months without mixing totals and groups", () => {
    const rows = parseCsv([
      `${HEAD}2026-12-30;auto;gesamt;;7\n2026-12;auto;geraet;handy;4\n2026-12;auto;geraet;computer;3\n`,
      `${HEAD}2027-01-01;auto;gesamt;;5\r\nkaputt;x\n`,
    ]);
    expect(sum(rows, ["auto"])).toBe(12);
    expect(sum(rows, ["auto"], "geraet", "handy")).toBe(4);
    expect(rows).toHaveLength(4);
  });

  it("gives no rate for small numbers", () => {
    expect(rate(4, 1000)).toBeNull();
    expect(rate(9, 99)).toBeNull();
    expect(rate(10, 200)).toBe(5);
  });

  it("names a winner only when chance is unlikely", () => {
    expect(compare({ views: 90, clicks: 1 }, { views: 200, clicks: 40 })).toBe("zu wenig");
    expect(compare({ views: 500, clicks: 20 }, { views: 500, clicks: 25 })).toBe("kein klarer Unterschied");
    expect(compare({ views: 1000, clicks: 20 }, { views: 1000, clicks: 60 })).toBe("B");
    expect(compare({ views: 1000, clicks: 60 }, { views: 1000, clicks: 20 })).toBe("A");
  });

  it("only asks for events the counter knows", () => {
    const used = [...html.matchAll(/["`]((?:klick|antwort)_[a-z_]+)["`]/g)].map((m) => m[1]);
    expect(used.length).toBeGreaterThan(5);
    for (const name of used) expect([...VIEWS, ...CLICKS, ...ANSWERS]).toContain(name);
  });
});
