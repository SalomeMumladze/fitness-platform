import { api } from "@/services/api";

import type {
  Language,
  FoodCategory,
  FoodsResponse,
  GetFoodsParams,
  FoodDetails,
  GetFoodDetailsParams,
  FavoriteFoodResponse,
} from "../types/food.types";

const foodBaseApi = api.enhanceEndpoints({
  addTagTypes: ["FavoriteFoods", "Foods"],
});

export const foodApi = foodBaseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFoods: builder.query<FoodsResponse, GetFoodsParams>({
      query: (params) => ({
        url: "/foods",
        params,
      }),

      providesTags: (_result, _error, params) =>
        params.favoritesOnly ? ["Foods", "FavoriteFoods"] : ["Foods"],
    }),

    getFoodCategories: builder.query<FoodCategory[], Language>({
      query: (language) => ({
        url: "/foods/categories",
        params: { language },
      }),
      providesTags: ["Foods"],
    }),

    getFoodById: builder.query<FoodDetails, GetFoodDetailsParams>({
      query: ({ id, language }) => ({
        url: `/foods/details/${id}`,
        params: { language },
      }),
      providesTags: ["Foods"],
    }),

    getFavoriteFoods: builder.query<string[], void>({
      query: () => "/foods/favorites",
      providesTags: ["FavoriteFoods"],
    }),

    addFavoriteFood: builder.mutation<FavoriteFoodResponse, string>({
      query: (foodId) => ({
        url: `/foods/favorites/${foodId}`,
        method: "PUT",
      }),
      invalidatesTags: ["FavoriteFoods"],
    }),

    removeFavoriteFood: builder.mutation<FavoriteFoodResponse, string>({
      query: (foodId) => ({
        url: `/foods/favorites/${foodId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["FavoriteFoods"],
    }),
  }),
});

export const {
  useGetFoodsQuery,
  useGetFoodCategoriesQuery,
  useGetFoodByIdQuery,
  useGetFavoriteFoodsQuery,
  useAddFavoriteFoodMutation,
  useRemoveFavoriteFoodMutation,
} = foodApi;
