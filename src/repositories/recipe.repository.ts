import { eq, desc } from 'drizzle-orm';
import { db } from '../db/client';
import {
  recipes,
  dishTypes,
  origins,
  recipeImages,
  steps,
  recipeIngredients,
  ingredients,
  recipeEquipment,
  equipment,
  recipeMealTypes,
  mealTypes,
  recipeDiets,
  diets,
} from '../db/schema';
import {
  AppError,
  Result,
  Recipe,
  RecipeDetail,
  ok,
  fail,
  Unit,
  Difficulty,
} from '../types/recipe.types';

export class RecipeRepository {
  /**
   * Récupère une recette complète avec toutes ses relations.
   */
  async getById(id: number): Promise<Result<RecipeDetail, AppError>> {
    try {
      const recipeRows = await db
        .select({
          recipe: recipes,
          dishType: dishTypes,
          origin: origins,
        })
        .from(recipes)
        .innerJoin(dishTypes, eq(recipes.dishTypeId, dishTypes.id))
        .leftJoin(origins, eq(recipes.originId, origins.id))
        .where(eq(recipes.id, id));

      if (recipeRows.length === 0) {
        return fail({
          code: 'NOT_FOUND',
          message: `Recette introuvable pour l'id ${id}`,
        });
      }

      const row = recipeRows[0];

      const [imagesList, stepsList, ingredientsList, equipmentList, mealTypesList, dietsList] =
        await Promise.all([
          db.select().from(recipeImages).where(eq(recipeImages.recipeId, id)).orderBy(recipeImages.position),
          db.select().from(steps).where(eq(steps.recipeId, id)).orderBy(steps.position),
          db
            .select({
              id: recipeIngredients.id,
              recipeId: recipeIngredients.recipeId,
              ingredientId: recipeIngredients.ingredientId,
              ingredientName: ingredients.name,
              quantity: recipeIngredients.quantity,
              unit: recipeIngredients.unit,
              note: recipeIngredients.note,
              isOptional: recipeIngredients.isOptional,
              position: recipeIngredients.position,
            })
            .from(recipeIngredients)
            .innerJoin(ingredients, eq(recipeIngredients.ingredientId, ingredients.id))
            .where(eq(recipeIngredients.recipeId, id))
            .orderBy(recipeIngredients.position),
          db
            .select({ id: equipment.id, name: equipment.name, nameNormalized: equipment.nameNormalized })
            .from(recipeEquipment)
            .innerJoin(equipment, eq(recipeEquipment.equipmentId, equipment.id))
            .where(eq(recipeEquipment.recipeId, id)),
          db
            .select({ id: mealTypes.id, name: mealTypes.name, nameNormalized: mealTypes.nameNormalized })
            .from(recipeMealTypes)
            .innerJoin(mealTypes, eq(recipeMealTypes.mealTypeId, mealTypes.id))
            .where(eq(recipeMealTypes.recipeId, id)),
          db
            .select({ id: diets.id, name: diets.name, nameNormalized: diets.nameNormalized })
            .from(recipeDiets)
            .innerJoin(diets, eq(recipeDiets.dietId, diets.id))
            .where(eq(recipeDiets.recipeId, id)),
        ]);

      const detail: RecipeDetail = {
        id: row.recipe.id,
        uuid: row.recipe.uuid,
        title: row.recipe.title,
        titleNormalized: row.recipe.titleNormalized,
        servings: row.recipe.servings,
        prepMinutes: row.recipe.prepMinutes,
        cookMinutes: row.recipe.cookMinutes,
        restMinutes: row.recipe.restMinutes,
        difficulty: row.recipe.difficulty as Difficulty,
        dishTypeId: row.recipe.dishTypeId,
        originId: row.recipe.originId,
        notes: row.recipe.notes,
        sourceUrl: row.recipe.sourceUrl,
        createdAt: row.recipe.createdAt,
        updatedAt: row.recipe.updatedAt,
        dishType: row.dishType,
        origin: row.origin ?? null,
        images: imagesList.map((img) => ({
          id: img.id,
          recipeId: img.recipeId,
          fileName: img.fileName,
          isCover: Boolean(img.isCover),
          position: img.position,
        })),
        steps: stepsList.map((st) => ({
          id: st.id,
          recipeId: st.recipeId,
          position: st.position,
          instruction: st.instruction,
          timerSeconds: st.timerSeconds,
        })),
        ingredients: ingredientsList.map((ri) => ({
          id: ri.id,
          recipeId: ri.recipeId,
          ingredientId: ri.ingredientId,
          ingredientName: ri.ingredientName,
          quantity: ri.quantity,
          unit: ri.unit as Unit | null,
          note: ri.note,
          isOptional: Boolean(ri.isOptional),
          position: ri.position,
        })),
        equipment: equipmentList,
        mealTypes: mealTypesList,
        diets: dietsList,
      };

      return ok(detail);
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: `Erreur lors de la lecture de la recette ${id}`,
        cause: error,
      });
    }
  }

  /**
   * Liste simple des recettes triées par date de mise à jour décroissante.
   */
  async list(): Promise<Result<Recipe[], AppError>> {
    try {
      const rows = await db
        .select()
        .from(recipes)
        .orderBy(desc(recipes.updatedAt));

      const list: Recipe[] = rows.map((r) => ({
        id: r.id,
        uuid: r.uuid,
        title: r.title,
        titleNormalized: r.titleNormalized,
        servings: r.servings,
        prepMinutes: r.prepMinutes,
        cookMinutes: r.cookMinutes,
        restMinutes: r.restMinutes,
        difficulty: r.difficulty as Difficulty,
        dishTypeId: r.dishTypeId,
        originId: r.originId,
        notes: r.notes,
        sourceUrl: r.sourceUrl,
        createdAt: r.createdAt,
        updatedAt: r.updatedAt,
      }));

      return ok(list);
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: 'Erreur lors de la liste des recettes',
        cause: error,
      });
    }
  }

  /**
   * Supprime une recette par son identifiant.
   */
  async delete(id: number): Promise<Result<boolean, AppError>> {
    try {
      const res = await db.delete(recipes).where(eq(recipes.id, id));
      if (res.changes === 0) {
        return fail({
          code: 'NOT_FOUND',
          message: `Impossible de supprimer : recette introuvable pour l'id ${id}`,
        });
      }
      return ok(true);
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: `Erreur lors de la suppression de la recette ${id}`,
        cause: error,
      });
    }
  }
}

export const recipeRepository = new RecipeRepository();
