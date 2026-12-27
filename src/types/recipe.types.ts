/**
 * Unités de mesure normalisées pour les ingrédients.
 */
export const UNITS = [
  'g',
  'kg',
  'ml',
  'cl',
  'l',
  'c. à c.',
  'c. à s.',
  'pièce',
  'pincée',
  'sachet',
  'tranche',
  'gousse',
] as const;

export type Unit = (typeof UNITS)[number];

/**
 * Niveaux de difficulté d'une recette.
 */
export const DIFFICULTIES = ['EASY', 'MEDIUM', 'HARD'] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

/**
 * Statuts d'un minuteur actif.
 */
export const TIMER_STATUSES = ['RUNNING', 'PAUSED', 'FINISHED'] as const;
export type TimerStatus = (typeof TIMER_STATUSES)[number];

// ==========================================
// ERREURS & TYPE RESULT
// ==========================================

export type AppErrorCode =
  | 'NOT_FOUND'
  | 'VALIDATION_ERROR'
  | 'DB_ERROR'
  | 'CONFLICT'
  | 'UNKNOWN_ERROR';

export interface AppError {
  code: AppErrorCode;
  message: string;
  cause?: unknown;
}

export type Result<T, E = AppError> =
  | { success: true; data: T }
  | { success: false; error: E };

export function ok<T>(data: T): Result<T, never> {
  return { success: true, data };
}

export function fail<E = AppError>(error: E): Result<never, E> {
  return { success: false, error };
}

// ==========================================
// ENTITÉS TAXONOMIES
// ==========================================

export interface DishType {
  id: number;
  name: string;
  nameNormalized: string;
}

export interface Origin {
  id: number;
  name: string;
  nameNormalized: string;
}

export interface MealType {
  id: number;
  name: string;
  nameNormalized: string;
}

export interface Diet {
  id: number;
  name: string;
  nameNormalized: string;
}

export interface Ingredient {
  id: number;
  name: string;
  nameNormalized: string;
  isPantryStaple: boolean;
}

export interface Equipment {
  id: number;
  name: string;
  nameNormalized: string;
}

// ==========================================
// ENTITÉS RECETTES & RELATIONS
// ==========================================

export interface RecipeImage {
  id: number;
  recipeId: number;
  fileName: string;
  isCover: boolean;
  position: number;
}

export interface Step {
  id: number;
  recipeId: number;
  position: number;
  instruction: string;
  timerSeconds: number | null;
}

export interface RecipeIngredient {
  id: number;
  recipeId: number;
  ingredientId: number;
  ingredientName?: string;
  quantity: number | null;
  unit: Unit | null;
  note: string | null;
  isOptional: boolean;
  position: number;
}

export interface Recipe {
  id: number;
  uuid: string;
  title: string;
  titleNormalized: string;
  servings: number;
  prepMinutes: number;
  cookMinutes: number;
  restMinutes: number;
  difficulty: Difficulty;
  dishTypeId: number;
  originId: number | null;
  notes: string | null;
  sourceUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface RecipeDetail extends Recipe {
  dishType: DishType;
  origin: Origin | null;
  images: RecipeImage[];
  steps: Step[];
  ingredients: RecipeIngredient[];
  equipment: Equipment[];
  mealTypes: MealType[];
  diets: Diet[];
}

// ==========================================
// PAYLOADS DTO (CREATE / UPDATE)
// ==========================================

export interface CreateRecipeIngredientInput {
  ingredientId: number;
  quantity: number | null;
  unit: Unit | null;
  note?: string | null;
  isOptional?: boolean;
  position?: number;
}

export interface CreateStepInput {
  position: number;
  instruction: string;
  timerSeconds?: number | null;
}

export interface CreateRecipeInput {
  title: string;
  servings?: number;
  prepMinutes?: number;
  cookMinutes?: number;
  restMinutes?: number;
  difficulty?: Difficulty;
  dishTypeId: number;
  originId?: number | null;
  notes?: string | null;
  sourceUrl?: string | null;
  images?: Array<{ fileName: string; isCover: boolean; position: number }>;
  steps?: CreateStepInput[];
  ingredients?: CreateRecipeIngredientInput[];
  equipmentIds?: number[];
  mealTypeIds?: number[];
  dietIds?: number[];
}

export interface UpdateRecipeInput extends Partial<CreateRecipeInput> {
  id: number;
}

// ==========================================
// ENTITÉS & INPUTS MINUTEURS (COK-01)
// ==========================================

export interface ActiveTimer {
  id: number;
  recipeId: number | null;
  stepId: number | null;
  label: string;
  durationSeconds: number;
  endsAt: number | null;
  isPaused: boolean;
  remainingSeconds: number;
}

export interface CreateTimerInput {
  recipeId?: number | null;
  stepId?: number | null;
  label: string;
  durationSeconds: number;
  endsAt?: number | null;
  isPaused?: boolean;
  remainingSeconds?: number;
}

export interface UpdateTimerStatusInput {
  id: number;
  isPaused: boolean;
  remainingSeconds: number;
  endsAt: number | null;
}
