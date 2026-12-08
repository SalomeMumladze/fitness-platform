import type { FoodPreparation } from "./food.types";

export interface CustomFoodValues {
  name: string;
  brand: string;
  description: string;
  categoryId: string;
  preparation: FoodPreparation;
  calories: number | null;
  protein: number | null;
  carbohydrates: number | null;
  fat: number | null;
  fiber: number | null;
  sugar: number | null;
  barcode: string;
}

export interface CreateCustomFoodPayload {
  name: string;
  brand?: string;
  description?: string;
  categoryId: string;
  preparation: FoodPreparation;
  calories: number;
  protein: number;
  carbohydrates: number;
  fat: number;
  fiber?: number;
  sugar?: number;
  barcode?: string;
}

export interface UpdateCustomFoodParams {
  id: string;
  data: Partial<CreateCustomFoodPayload>;
}

export interface CustomFoodResponse {
  id: string;
}

export interface UploadCustomFoodImageParams {
  foodId: string;
  file: File;
}

export interface CustomFoodImageResponse {
  id: string;
  imageUrl: string | null;
}
