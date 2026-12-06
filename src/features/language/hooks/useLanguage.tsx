import { useDispatch, useSelector } from "react-redux";

import type { RootState, AppDispatch } from "@/app/store";

import { setLanguage } from "../store/languageSlice";
import { saveLanguage } from "../utils/languageStorage";

import type { Language } from "../types/language.types";

export const useLanguage = () => {
  const dispatch = useDispatch<AppDispatch>();

  const language = useSelector((state: RootState) => state.language.language);

  // Update and persist the application language.
  const changeLanguage = (nextLanguage: Language) => {
    if (language === nextLanguage) return;

    dispatch(setLanguage(nextLanguage));
    saveLanguage(nextLanguage);

    document.documentElement.lang = nextLanguage.toLowerCase();
  };

  return {
    language,
    changeLanguage,
    isEnglish: language === "EN",
    isGeorgian: language === "KA",
  };
};
