export interface NutritionTargets {
  bmr: number;
  tdee: number;
  dailyCalories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatsGrams: number;
}

export type NutritionPreview =
  | {
      status: "AVAILABLE";
      targets: NutritionTargets;
    }
  | {
      status: "REVIEW_REQUIRED";
      reason: string;
    }
  | {
      status: "NOT_REQUESTED";
    };
