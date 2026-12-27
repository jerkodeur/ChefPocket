import { eq, sql } from 'drizzle-orm';
import * as Crypto from 'expo-crypto';
import { db } from '../db/client';
import {
  recipes,
  recipeImages,
  steps,
  recipeIngredients,
  recipeEquipment,
  recipeMealTypes,
  recipeDiets,
} from '../db/schema';
import {
  AppError,
  Result,
  CreateRecipeInput,
  UpdateRecipeInput,
  ok,
  fail,
} from '../types/recipe.types';
import { normalizeText } from '../utils/normalize';
import { recipeRepository } from './recipe.repository';

export class RecipeWriteRepository {
  /**
   * Crée une recette complète et l'ensemble de ses relations dans une transaction.
   */
  async create(input: CreateRecipeInput): Promise<Result<number, AppError>> {
    try {
      const uuid = Crypto.randomUUID();
      const titleNormalized = normalizeText(input.title);

      const createdId = db.transaction((tx) => {
        const recipeInsert = tx
          .insert(recipes)
          .values({
            uuid,
            title: input.title.trim(),
            titleNormalized,
            servings: input.servings ?? 4,
            prepMinutes: input.prepMinutes ?? 15,
            cookMinutes: input.cookMinutes ?? 0,
            restMinutes: input.restMinutes ?? 0,
            difficulty: input.difficulty ?? 'EASY',
            dishTypeId: input.dishTypeId,
            originId: input.originId ?? null,
            notes: input.notes ?? null,
            sourceUrl: input.sourceUrl ?? null,
          })
          .run();

        const recipeId = Number(recipeInsert.lastInsertRowId);

        if (input.images && input.images.length > 0) {
          for (const img of input.images) {
            tx.insert(recipeImages)
              .values({
                recipeId,
                fileName: img.fileName,
                isCover: img.isCover,
                position: img.position,
              })
              .run();
          }
        }

        if (input.steps && input.steps.length > 0) {
          for (const st of input.steps) {
            tx.insert(steps)
              .values({
                recipeId,
                position: st.position,
                instruction: st.instruction.trim(),
                timerSeconds: st.timerSeconds ?? null,
              })
              .run();
          }
        }

        if (input.ingredients && input.ingredients.length > 0) {
          for (const ing of input.ingredients) {
            tx.insert(recipeIngredients)
              .values({
                recipeId,
                ingredientId: ing.ingredientId,
                quantity: ing.quantity ?? null,
                unit: ing.unit ?? null,
                note: ing.note ?? null,
                isOptional: ing.isOptional ?? false,
                position: ing.position ?? 0,
              })
              .run();
          }
        }

        if (input.equipmentIds && input.equipmentIds.length > 0) {
          for (const eqId of input.equipmentIds) {
            tx.insert(recipeEquipment)
              .values({ recipeId, equipmentId: eqId })
              .run();
          }
        }

        if (input.mealTypeIds && input.mealTypeIds.length > 0) {
          for (const mtId of input.mealTypeIds) {
            tx.insert(recipeMealTypes)
              .values({ recipeId, mealTypeId: mtId })
              .run();
          }
        }

        if (input.dietIds && input.dietIds.length > 0) {
          for (const dtId of input.dietIds) {
            tx.insert(recipeDiets)
              .values({ recipeId, dietId: dtId })
              .run();
          }
        }

        return recipeId;
      });

      return ok(createdId);
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: 'Erreur lors de la création de la recette',
        cause: error,
      });
    }
  }

  /**
   * Met à jour une recette et synchronise ses relations en transaction.
   */
  async update(input: UpdateRecipeInput): Promise<Result<boolean, AppError>> {
    try {
      const { id } = input;

      const updateResult = db.transaction((tx) => {
        const updateData: Partial<typeof recipes.$inferInsert> = {};
        if (input.title !== undefined) {
          updateData.title = input.title.trim();
          updateData.titleNormalized = normalizeText(input.title);
        }
        if (input.servings !== undefined) updateData.servings = input.servings;
        if (input.prepMinutes !== undefined) updateData.prepMinutes = input.prepMinutes;
        if (input.cookMinutes !== undefined) updateData.cookMinutes = input.cookMinutes;
        if (input.restMinutes !== undefined) updateData.restMinutes = input.restMinutes;
        if (input.difficulty !== undefined) updateData.difficulty = input.difficulty;
        if (input.dishTypeId !== undefined) updateData.dishTypeId = input.dishTypeId;
        if (input.originId !== undefined) updateData.originId = input.originId;
        if (input.notes !== undefined) updateData.notes = input.notes;
        if (input.sourceUrl !== undefined) updateData.sourceUrl = input.sourceUrl;

        // Mise à jour de la recette avec horodatage automatique de updatedAt
        const updateRes = tx
          .update(recipes)
          .set({ ...updateData, updatedAt: sql`CURRENT_TIMESTAMP` })
          .where(eq(recipes.id, id))
          .run();

        if (updateRes.changes === 0) {
          return false;
        }

        if (input.images !== undefined) {
          tx.delete(recipeImages).where(eq(recipeImages.recipeId, id)).run();
          for (const img of input.images) {
            tx.insert(recipeImages)
              .values({
                recipeId: id,
                fileName: img.fileName,
                isCover: img.isCover,
                position: img.position,
              })
              .run();
          }
        }

        if (input.steps !== undefined) {
          tx.delete(steps).where(eq(steps.recipeId, id)).run();
          for (const st of input.steps) {
            tx.insert(steps)
              .values({
                recipeId: id,
                position: st.position,
                instruction: st.instruction.trim(),
                timerSeconds: st.timerSeconds ?? null,
              })
              .run();
          }
        }

        if (input.ingredients !== undefined) {
          tx.delete(recipeIngredients).where(eq(recipeIngredients.recipeId, id)).run();
          for (const ing of input.ingredients) {
            tx.insert(recipeIngredients)
              .values({
                recipeId: id,
                ingredientId: ing.ingredientId,
                quantity: ing.quantity ?? null,
                unit: ing.unit ?? null,
                note: ing.note ?? null,
                isOptional: ing.isOptional ?? false,
                position: ing.position ?? 0,
              })
              .run();
          }
        }

        if (input.equipmentIds !== undefined) {
          tx.delete(recipeEquipment).where(eq(recipeEquipment.recipeId, id)).run();
          for (const eqId of input.equipmentIds) {
            tx.insert(recipeEquipment).values({ recipeId: id, equipmentId: eqId }).run();
          }
        }

        if (input.mealTypeIds !== undefined) {
          tx.delete(recipeMealTypes).where(eq(recipeMealTypes.recipeId, id)).run();
          for (const mtId of input.mealTypeIds) {
            tx.insert(recipeMealTypes).values({ recipeId: id, mealTypeId: mtId }).run();
          }
        }

        if (input.dietIds !== undefined) {
          tx.delete(recipeDiets).where(eq(recipeDiets.recipeId, id)).run();
          for (const dtId of input.dietIds) {
            tx.insert(recipeDiets).values({ recipeId: id, dietId: dtId }).run();
          }
        }

        return true;
      });

      if (!updateResult) {
        return fail({
          code: 'NOT_FOUND',
          message: `Recette introuvable pour l'id ${id}`,
        });
      }

      return ok(true);
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: `Erreur lors de la mise à jour de la recette ${input.id}`,
        cause: error,
      });
    }
  }

  /**
   * Duplique une recette existante avec toutes ses données et relations.
   */
  async duplicate(id: number): Promise<Result<number, AppError>> {
    const existingResult = await recipeRepository.getById(id);
    if (!existingResult.success) {
      return existingResult;
    }

    const existing = existingResult.data;

    const createInput: CreateRecipeInput = {
      title: `${existing.title} (Copie)`,
      servings: existing.servings,
      prepMinutes: existing.prepMinutes,
      cookMinutes: existing.cookMinutes,
      restMinutes: existing.restMinutes,
      difficulty: existing.difficulty,
      dishTypeId: existing.dishTypeId,
      originId: existing.originId,
      notes: existing.notes,
      sourceUrl: existing.sourceUrl,
      images: existing.images.map((img) => ({
        fileName: img.fileName,
        isCover: img.isCover,
        position: img.position,
      })),
      steps: existing.steps.map((st) => ({
        position: st.position,
        instruction: st.instruction,
        timerSeconds: st.timerSeconds,
      })),
      ingredients: existing.ingredients.map((ing) => ({
        ingredientId: ing.ingredientId,
        quantity: ing.quantity,
        unit: ing.unit,
        note: ing.note,
        isOptional: ing.isOptional,
        position: ing.position,
      })),
      equipmentIds: existing.equipment.map((eqItem) => eqItem.id),
      mealTypeIds: existing.mealTypes.map((mt) => mt.id),
      dietIds: existing.diets.map((d) => d.id),
    };

    return this.create(createInput);
  }
}

export const recipeWriteRepository = new RecipeWriteRepository();
