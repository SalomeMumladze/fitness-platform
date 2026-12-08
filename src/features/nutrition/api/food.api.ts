import { api } from "@/services/api";

import type {
  Language,
  FoodCategory,
  FoodsResponse,
  GetFoodsParams,
  FoodDetails,
  GetFoodDetailsParams,
} from "../types/food.types";

export const foodApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getFoods: builder.query<FoodsResponse, GetFoodsParams>({
      query: (params) => ({
        url: "/foods",
        params,
      }),
    }),

    getFoodCategories: builder.query<FoodCategory[], Language>({
      query: (language) => ({
        url: "/foods/categories",
        params: { language },
      }),
    }),

    getFoodById: builder.query<FoodDetails, GetFoodDetailsParams>({
      query: ({ id, language }) => ({
        url: `/foods/details/${id}`,
        params: { language },
      }),
    }),
  }),
});

export const {
  useGetFoodsQuery,
  useGetFoodCategoriesQuery,
  useGetFoodByIdQuery,
} = foodApi;
