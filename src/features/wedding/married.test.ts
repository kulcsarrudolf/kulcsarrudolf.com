import { describe, expect, it } from "vitest";

import { WEDDING_DATE, getElapsedUnits, getTimeSince, unitLabel } from "./married";
import { getNrContent } from "./translations";

const AT = (offset: number) => WEDDING_DATE.getTime() + offset;

describe("WEDDING_DATE", () => {
  it("is 13:00 in Romania on 28 November 2026", () => {
    const romanian = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Bucharest",
      dateStyle: "short",
      timeStyle: "short",
    }).format(WEDDING_DATE);

    expect(romanian).toBe("28/11/2026, 13:00");
  });
});

describe("getTimeSince", () => {
  it("splits the time since the wedding into days, hours, minutes and seconds", () => {
    const offset = ((2 * 24 + 3) * 60 + 4) * 60_000 + 5_000;

    expect(getTimeSince(AT(offset))).toEqual({ days: 2, hours: 3, minutes: 4, seconds: 5 });
  });

  it("keeps counting days past a year", () => {
    expect(getTimeSince(AT(400 * 24 * 60 * 60_000)).days).toBe(400);
  });

  it("is zero at the wedding and before it", () => {
    const zero = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    expect(getTimeSince(AT(0))).toEqual(zero);
    expect(getTimeSince(AT(-60_000))).toEqual(zero);
  });
});

describe("getElapsedUnits", () => {
  it("leaves out the units that are zero", () => {
    const units = getElapsedUnits({ days: 77, hours: 0, minutes: 45, seconds: 5 });

    expect(units).toEqual([
      { unit: "days", value: 77 },
      { unit: "minutes", value: 45 },
      { unit: "seconds", value: 5 },
    ]);
  });

  it("keeps the seconds when there is nothing left to drop", () => {
    expect(getElapsedUnits({ days: 0, hours: 0, minutes: 0, seconds: 0 })).toEqual([
      { unit: "seconds", value: 0 },
    ]);
  });
});

describe("unitLabel", () => {
  const hours = { one: "hour", other: "hours" };

  it("is singular for exactly one", () => {
    expect(unitLabel(hours, 1)).toBe("hour");
  });

  it("is plural for anything else", () => {
    expect(unitLabel(hours, 0)).toBe("hours");
    expect(unitLabel(hours, 2)).toBe("hours");
  });
});

describe("getNrContent", () => {
  it("wraps the elapsed time in a sentence in each language", () => {
    expect(getNrContent("en").marriedFor("23 days")).toBe("Married for 23 days");
    expect(getNrContent("hu").marriedFor("23 napja")).toBe("Már 23 napja házasok");
  });
});
