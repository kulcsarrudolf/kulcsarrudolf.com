import type { Language } from "@/i18n";

interface NrContent {
  names: string;
  subtitle: string;
  date: string;
  /** The control that ends the loving atmosphere the terminal puts over the page. */
  stopAtmosphere: string;
}

const nrTranslations: Record<Language, NrContent> = {
  hu: {
    names: "Rudolf és Nóra",
    subtitle: "házasok",
    date: "2026. november 28. óta",
    stopAtmosphere: "esc a leállításhoz",
  },
  en: {
    names: "Rudolf and Nóra",
    subtitle: "married",
    date: "since November 28, 2026",
    stopAtmosphere: "esc to stop",
  },
};

export function getNrContent(lang: Language): NrContent {
  return nrTranslations[lang];
}
