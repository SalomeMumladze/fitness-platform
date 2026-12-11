import type { Language } from "@/features/language/types/language.types";
import type { ListView } from "@/shared/types/view.types";

export type { Language };

export type FoodView = ListView;

export type FoodPreparation =
  | "RAW"
  | "BOILED"
  | "STEAMED"
  | "GRILLED"
  | "BAKED"
  | "FRIED"
  | "DRIED"
  | "PROCESSED"
  | "OTHER"
  | "UNKNOWN";

export type FoodSource =
  | "USDA"
  | "OPEN_FOOD_FACTS"
  | "CUSTOM"
  | "VERIFIED_RECIPE"
  | "GEORGIAN"
  | "LOCAL_REFERENCE";

export type FoodDataType =
  | "FOUNDATION"
  | "SR_LEGACY"
  | "SURVEY"
  | "BRANDED"
  | "CUSTOM"
  | "OTHER";

export type FoodSortOrder = "asc" | "desc";

export interface FoodNutritionFilters {
  minCalories?: number;
  maxCalories?: number;
  minProtein?: number;
  maxProtein?: number;
  minCarbohydrates?: number;
  maxCarbohydrates?: number;
  minFat?: number;
  maxFat?: number;
  minFiber?: number;
  maxFiber?: number;
  minSugar?: number;
  maxSugar?: number;
}

export type FoodSort =
  | "calories"
  | "protein"
  | "carbohydrates"
  | "fat"
  | "fiber"
  | "sugar"
  | "createdAt";

export type NutrientGroup =
  | "ENERGY"
  | "MACRONUTRIENT"
  | "VITAMIN"
  | "MINERAL"
  | "OTHER";

export type NutrientUnit = "KCAL" | "KJ" | "G" | "MG" | "MCG";

export type AllergenPresence =
  | "CONTAINS"
  | "MAY_CONTAIN"
  | "FREE_FROM"
  | "UNKNOWN";

export interface FoodCategory {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
  foodCount?: number;
}

export interface FoodNutrition {
  calories: number | null;
  protein: number | null;
  carbohydrates: number | null;
  fat: number | null;
  fiber: number | null;
  sugar: number | null;
}

export interface Food extends FoodNutrition {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
  brand: string | null;
  preparation: FoodPreparation;
  servingGrams: number;
  isVerified: boolean;
  category: FoodCategory;
  isCustom: boolean;
}

export interface FoodNutrient {
  code: string;
  name: string;
  description: string | null;
  group: NutrientGroup;
  unit: NutrientUnit;
  amount: number;
}

export interface FoodServing {
  id: string;
  code: string;
  name: string;
  grams: number;
  isDefault: boolean;
}

export interface FoodAllergen {
  code: string;
  name: string;
  presence: AllergenPresence;
}

export interface FoodDetails extends Food {
  barcode: string | null;
  source: FoodSource;
  sourceUrl: string | null;
  externalId: string | null;
  nutrients: FoodNutrient[];
  servings: FoodServing[];
  allergens: FoodAllergen[];
}

export interface FoodFilters extends FoodNutritionFilters {
  search: string;
  category: string;
  source: FoodSource | "ALL";
  dataType: FoodDataType | "ALL";
  preparation: FoodPreparation | "ALL";

  favoritesOnly?: boolean;
  customOnly?: boolean;
  verifiedOnly?: boolean;

  sortBy: FoodSort;
  sortOrder: FoodSortOrder;
}

export interface GetFoodsParams extends FoodNutritionFilters {
  language: Language;

  search?: string;
  category?: string;
  source?: FoodSource;
  dataType?: FoodDataType;
  preparation?: FoodPreparation;

  favoritesOnly?: boolean;
  customOnly?: boolean;
  verifiedOnly?: boolean;

  sortBy?: FoodSort;
  sortOrder?: FoodSortOrder;

  page?: number;
  limit?: number;
}

export interface FoodSearchParams extends FoodFilters {
  page: number;
  view: FoodView;
}

export interface FoodPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface FoodsResponse {
  items: Food[];
  pagination: FoodPagination;
}

export interface GetFoodsParams {
  language: Language;

  search?: string;
  category?: string;
  preparation?: FoodPreparation;

  maxCalories?: number;
  minProtein?: number;
  maxCarbohydrates?: number;
  maxFat?: number;
  favoritesOnly?: boolean;
  customOnly?: boolean;

  sortBy?: FoodSort;
  sortOrder?: FoodSortOrder;

  page?: number;
  limit?: number;
}

export interface GetFoodDetailsParams {
  id: string;
  language: Language;
}

export interface FavoriteFoodResponse {
  foodId: string;
  isFavorite: boolean;
}
