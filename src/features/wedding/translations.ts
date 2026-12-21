import type { Language } from "@/i18n";

import { type TimeUnit, type UnitLabel } from "./married";

interface NrContent {
  names: string;
  subtitle: string;
  date: string;
  /** The sentence around the elapsed time, which each language orders its own way. */
  marriedFor: (elapsed: string) => string;
  labels: Record<TimeUnit, UnitLabel>;
  /** The control that ends the loving atmosphere the terminal puts over the page. */
  stopAtmosphere: string;
}

const nrTranslations: Record<Language, NrContent> = {
  hu: {
    names: "Rudolf és Nóra",
    subtitle: "férj és feleség",
    date: "2026. november 28. · 13:00",
    marriedFor: (elapsed) => `Már ${elapsed} házasok`,
    // Hungarian counts elapsed time with the possessive: "23 napja házasok".
    labels: {
      days: { one: "napja", other: "napja" },
      hours: { one: "órája", other: "órája" },
      minutes: { one: "perce", other: "perce" },
      seconds: { one: "másodperce", other: "másodperce" },
    },
    stopAtmosphere: "esc a leállításhoz",
  },
  en: {
    names: "Rudolf and Nóra",
    subtitle: "husband and wife",
    date: "November 28, 2026 · 1:00 PM",
    marriedFor: (elapsed) => `Married for ${elapsed}`,
    labels: {
      days: { one: "day", other: "days" },
      hours: { one: "hour", other: "hours" },
      minutes: { one: "min", other: "min" },
      seconds: { one: "sec", other: "sec" },
    },
    stopAtmosphere: "esc to stop",
  },
};

export function getNrContent(lang: Language): NrContent {
  return nrTranslations[lang];
}
