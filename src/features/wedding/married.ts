/**
 * When the wedding was and how long ago that is. Pure, so the terminal's
 * hidden `nr` command can be tested without a clock.
 */

// 13:00 in Romania, which is UTC+2 in November, fixed to the instant so a
// visitor in another time zone counts from the same moment.
export const WEDDING_DATE = new Date(Date.UTC(2026, 10, 28, 11, 0, 0));

export interface TimeSince {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export type TimeUnit = keyof TimeSince;

const UNITS: TimeUnit[] = ["days", "hours", "minutes", "seconds"];

/** A unit's name in the two shapes a count needs: `1 hour`, `2 hours`. */
export interface UnitLabel {
  one: string;
  other: string;
}

/** The name to print beside a count. */
export function unitLabel(label: UnitLabel, value: number): string {
  return value === 1 ? label.one : label.other;
}

/**
 * The units worth printing on one line: the ones that are not zero, so the
 * line reads `77 days · 45 min · 5 sec` rather than carrying an empty
 * `0 hours`. When every unit is zero there is nothing left to drop, so
 * seconds stay.
 */
export function getElapsedUnits(time: TimeSince): { unit: TimeUnit; value: number }[] {
  const counted = UNITS.filter((unit) => time[unit] !== 0);
  const units = counted.length > 0 ? counted : ["seconds" as TimeUnit];

  return units.map((unit) => ({ unit, value: time[unit] }));
}

/**
 * How long ago the wedding was. A clock set before the wedding reads as zero
 * rather than as a negative marriage.
 */
export function getTimeSince(now: number = Date.now()): TimeSince {
  const diff = Math.max(0, now - WEDDING_DATE.getTime());

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor(diff / (1000 * 60 * 60)) % 24,
    minutes: Math.floor(diff / (1000 * 60)) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}
