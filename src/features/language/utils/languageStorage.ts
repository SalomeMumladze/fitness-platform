import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
} from "../constants/language.constants";

import type { Language } from "../types/language.types";

// Restore the previously selected language.
export const getStoredLanguage = (): Language => {
  try {
    const language = localStorage.getItem(LANGUAGE_STORAGE_KEY);

    return language === "KA" || language === "EN" ? language : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
};

// Persist the selected language.
export const saveLanguage = (language: Language): void => {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Language switching remains available without storage.
  }
};
