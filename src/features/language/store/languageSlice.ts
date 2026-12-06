import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { getStoredLanguage } from "../utils/languageStorage";

import type { Language, LanguageState } from "../types/language.types";

const initialState: LanguageState = {
  language: getStoredLanguage(),
};

const languageSlice = createSlice({
  name: "language",
  initialState,

  reducers: {
    setLanguage: (state, action: PayloadAction<Language>) => {
      state.language = action.payload;
    },
  },
});

export const { setLanguage } = languageSlice.actions;

export default languageSlice.reducer;
