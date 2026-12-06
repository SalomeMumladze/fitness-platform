import type { Language } from "../types/language.types";

export const DEFAULT_LANGUAGE: Language = "EN";

export const LANGUAGE_STORAGE_KEY = "app-language";

export const LANGUAGES = [
  {
    value: "EN",
    label: "English",
    shortLabel: "EN",
    flag: "🇬🇧",
  },
  {
    value: "KA",
    label: "ქართული",
    shortLabel: "KA",
    flag: "🇬🇪",
  },
] as const;
