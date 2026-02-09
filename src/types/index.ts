export type Gender = "male" | "female";
export type ActivityLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type Goal = "maintain" | "lose" | "gain";
export type MealType = "breakfast" | "lunch" | "snack" | "dinner";
export type FoodCategory =
  | "proteins"
  | "carbs"
  | "vegetables"
  | "fruits"
  | "dairy"
  | "fats"
  | "beverages"
  | "other";

export interface UserData {
  name: string;
  weight: number; // kg
  height: number; // cm
  age: number;
  gender: Gender;
  activityLevel: ActivityLevel;
  goal: Goal;
}

export interface NutritionalInfo {
  calories: number;
  protein: number; // g
  fat: number; // g
  carbs: number; // g
  fiber: number; // g
}

export interface Food {
  id: string;
  name: string;
  category: FoodCategory;
  image?: string;
  unit: "g" | "unit"; // 100g or per unit
  nutritionalInfo: NutritionalInfo;
}

export interface MealItem {
  foodId: string;
  quantity: number; // units or grams depending on food unit
}

export interface Meal {
  type: MealType;
  items: MealItem[];
}

export interface DailyDiet {
  id: string;
  name: string;
  createdAt: string;
  meals: Meal[];
}

export interface DailyGoals extends NutritionalInfo {}

export interface Profile {
  id: string;
  userData: UserData;
  dailyGoals: DailyGoals;
  diets: DailyDiet[];
  createdAt: string;
}

export interface AppState {
  profiles: Profile[];
  currentProfileId: string | null;
  foods: Food[];
}
