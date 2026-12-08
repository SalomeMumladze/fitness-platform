import { api } from "@/services/api";

import type {
  CreateCustomFoodPayload,
  UpdateCustomFoodParams,
  CustomFoodResponse,
  CustomFoodImageResponse,
  UploadCustomFoodImageParams,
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
    uploadCustomFoodImage: builder.mutation<
      CustomFoodImageResponse,
      UploadCustomFoodImageParams
    >({
      query: ({ foodId, file }) => {
        const body = new FormData();

        body.append("image", file);

        return {
          url: `/foods/custom/${foodId}/image`,
          method: "POST",
          body,
        };
      },

      invalidatesTags: (result, _error, { foodId }) =>
        result ? ["Foods", { type: "FoodDetails", id: foodId }] : [],
    }),

    deleteCustomFoodImage: builder.mutation<CustomFoodImageResponse, string>({
      query: (foodId) => ({
        url: `/foods/custom/${foodId}/image`,
        method: "DELETE",
      }),

      invalidatesTags: (result, _error, foodId) =>
        result ? ["Foods", { type: "FoodDetails", id: foodId }] : [],
    }),
  }),
});

export const {
  useCreateCustomFoodMutation,
  useUpdateCustomFoodMutation,
  useDeleteCustomFoodMutation,
  useUploadCustomFoodImageMutation,
  useDeleteCustomFoodImageMutation,
} = customFoodApi;
