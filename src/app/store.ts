import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";

import { api } from "@/services/api";
import authReducer from "@/features/auth/store/authSlice";
import languageReducer from "@/features/language/store/languageSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    language: languageReducer,
    
    [api.reducerPath]: api.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
