import { api } from "@/services/api";

import type {
  CreateCustomFoodPayload,
  UpdateCustomFoodParams,
  CustomFoodResponse,
} from "../types/custom-food.types";

const customFoodBaseApi = api.enhanceEndpoints({
  addTagTypes: ["Foods", "FoodCategories", "FoodDetails", "FavoriteFoods"],
});

export const customFoodApi = customFoodBaseApi.injectEndpoints({
  endpoints: (builder) => ({
    createCustomFood: builder.mutation<
      CustomFoodResponse,
      CreateCustomFoodPayload
    >({
      query: (data) => ({
        url: "/foods/custom",
        method: "POST",
        body: data,
      }),

      invalidatesTags: ["Foods", "FoodCategories"],
    }),

    updateCustomFood: builder.mutation<
      CustomFoodResponse,
      UpdateCustomFoodParams
    >({
      query: ({ id, data }) => ({
        url: `/foods/custom/${id}`,
        method: "PATCH",
        body: data,
      }),

      invalidatesTags: (_result, _error, { id }) => [
        "Foods",
        "FoodCategories",
        { type: "FoodDetails", id },
      ],
    }),

    deleteCustomFood: builder.mutation<CustomFoodResponse, string>({
      query: (id) => ({
        url: `/foods/custom/${id}`,
        method: "DELETE",
      }),

      invalidatesTags: (_result, _error, id) => [
        "Foods",
        "FoodCategories",
        "FavoriteFoods",
        { type: "FoodDetails", id },
      ],
    }),
  }),
});

export const {
  useCreateCustomFoodMutation,
  useUpdateCustomFoodMutation,
  useDeleteCustomFoodMutation,
} = customFoodApi;
