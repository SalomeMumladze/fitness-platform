import { Navigate, type RouteObject } from "react-router-dom";

import { PATHS } from "@/router/path";

import { FoodLibraryPage } from "../pages/FoodLibraryPage";
import { FoodDetailsPage } from "../pages/FoodDetailsPage";

export const nutritionRoutes: RouteObject = {
  id: "nutrition-module",
  children: [
    {
      path: PATHS.APP.NUTRITION,
      element: <Navigate to={PATHS.APP.FOOD_LIBRARY} replace />,
    },
    {
      path: PATHS.APP.FOOD_LIBRARY,
      element: <FoodLibraryPage />,
    },
    {
      path: PATHS.APP.FOOD_DETAILS,
      element: <FoodDetailsPage />,
    },
  ],
};