import { api } from "@/services/api";

import type {
  RegisterRequest,
  RegisterResponse,
} from "@/features/auth/types/auth.types.ts";

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation<RegisterResponse, RegisterRequest>({
      query: (body) => ({
        url: "/auth/register",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useRegisterMutation } = authApi;
