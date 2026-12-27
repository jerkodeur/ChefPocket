import { asc, eq, like } from 'drizzle-orm';
import { db } from '../db/client';
import {
  ingredients,
  equipment,
  dishTypes,
  origins,
  mealTypes,
  diets,
} from '../db/schema';
import {
  AppError,
  Result,
  Ingredient,
  Equipment,
  DishType,
  Origin,
  MealType,
  Diet,
  ok,
  fail,
} from '../types/recipe.types';
import { normalizeText } from '../utils/normalize';

export class TaxonomyRepository {
  // --- INGREDIENTS ---

  async searchIngredients(query: string): Promise<Result<Ingredient[], AppError>> {
    try {
      const normalizedQuery = normalizeText(query);
      const searchPattern = `%${normalizedQuery}%`;

      const rows = await db
        .select()
        .from(ingredients)
        .where(like(ingredients.nameNormalized, searchPattern))
        .orderBy(asc(ingredients.name))
        .limit(20);

      const result: Ingredient[] = rows.map((r) => ({
        id: r.id,
        name: r.name,
        nameNormalized: r.nameNormalized,
        isPantryStaple: Boolean(r.isPantryStaple),
      }));

      return ok(result);
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: `Erreur lors de la recherche d'ingrédients (${query})`,
        cause: error,
      });
    }
  }

  async getOrCreateIngredient(
    name: string,
    isPantryStaple: boolean = false
  ): Promise<Result<Ingredient, AppError>> {
    try {
      const trimmed = name.trim();
      const normalized = normalizeText(trimmed);

      if (!normalized) {
        return fail({
          code: 'VALIDATION_ERROR',
          message: "Le nom de l'ingrédient ne peut pas être vide ou composé uniquement de caractères non supportés.",
        });
      }

      const existing = await db
        .select()
        .from(ingredients)
        .where(eq(ingredients.nameNormalized, normalized))
        .limit(1);

      if (existing.length > 0) {
        const item = existing[0];
        return ok({
          id: item.id,
          name: item.name,
          nameNormalized: item.nameNormalized,
          isPantryStaple: Boolean(item.isPantryStaple),
        });
      }

      const insertRes = await db
        .insert(ingredients)
        .values({
          name: trimmed,
          nameNormalized: normalized,
          isPantryStaple,
        })
        .run();

      return ok({
        id: Number(insertRes.lastInsertRowId),
        name: trimmed,
        nameNormalized: normalized,
        isPantryStaple,
      });
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: `Erreur lors de la création/récupération de l'ingrédient '${name}'`,
        cause: error,
      });
    }
  }

  // --- EQUIPMENT ---

  async listEquipment(): Promise<Result<Equipment[], AppError>> {
    try {
      const rows = await db.select().from(equipment).orderBy(asc(equipment.name));
      return ok(rows);
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: 'Erreur lors de la liste du matériel',
        cause: error,
      });
    }
  }

  async getOrCreateEquipment(name: string): Promise<Result<Equipment, AppError>> {
    try {
      const trimmed = name.trim();
      const normalized = normalizeText(trimmed);

      if (!normalized) {
        return fail({
          code: 'VALIDATION_ERROR',
          message: "Le nom du matériel ne peut pas être vide ou composé uniquement de caractères non supportés.",
        });
      }

      const existing = await db
        .select()
        .from(equipment)
        .where(eq(equipment.nameNormalized, normalized))
        .limit(1);

      if (existing.length > 0) {
        return ok(existing[0]);
      }

      const insertRes = await db
        .insert(equipment)
        .values({ name: trimmed, nameNormalized: normalized })
        .run();

      return ok({
        id: Number(insertRes.lastInsertRowId),
        name: trimmed,
        nameNormalized: normalized,
      });
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: `Erreur lors de la création/récupération du matériel '${name}'`,
        cause: error,
      });
    }
  }
  // --- TAXONOMIES (DishTypes, Origins, MealTypes, Diets) ---

  async listDishTypes(): Promise<Result<DishType[], AppError>> {
    try {
      const rows = await db.select().from(dishTypes).orderBy(asc(dishTypes.name));
      return ok(rows);
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: 'Erreur lors de la liste des types de plats',
        cause: error,
      });
    }
  }

  async listOrigins(): Promise<Result<Origin[], AppError>> {
    try {
      const rows = await db.select().from(origins).orderBy(asc(origins.name));
      return ok(rows);
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: 'Erreur lors de la liste des origines',
        cause: error,
      });
    }
  }

  async getOrCreateOrigin(name: string): Promise<Result<Origin, AppError>> {
    try {
      const trimmed = name.trim();
      const normalized = normalizeText(trimmed);

      if (!normalized) {
        return fail({
          code: 'VALIDATION_ERROR',
          message: "Le nom de l'origine ne peut pas être vide ou composé uniquement de caractères non supportés.",
        });
      }

      const existing = await db
        .select()
        .from(origins)
        .where(eq(origins.nameNormalized, normalized))
        .limit(1);

      if (existing.length > 0) {
        return ok(existing[0]);
      }

      const insertRes = await db
        .insert(origins)
        .values({ name: trimmed, nameNormalized: normalized })
        .run();

      return ok({
        id: Number(insertRes.lastInsertRowId),
        name: trimmed,
        nameNormalized: normalized,
      });
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: `Erreur lors de la création/récupération de l'origine '${name}'`,
        cause: error,
      });
    }
  }

  async listMealTypes(): Promise<Result<MealType[], AppError>> {
    try {
      const rows = await db.select().from(mealTypes).orderBy(asc(mealTypes.name));
      return ok(rows);
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: 'Erreur lors de la liste des types de repas',
        cause: error,
      });
    }
  }

  async listDiets(): Promise<Result<Diet[], AppError>> {
    try {
      const rows = await db.select().from(diets).orderBy(asc(diets.name));
      return ok(rows);
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: 'Erreur lors de la liste des régimes alimentaires',
        cause: error,
      });
    }
  }
}

export const taxonomyRepository = new TaxonomyRepository();

