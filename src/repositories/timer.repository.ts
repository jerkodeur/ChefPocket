import { and, eq, lte, or } from 'drizzle-orm';
import { db } from '../db/client';
import { activeTimers } from '../db/schema';
import {
  ActiveTimer,
  AppError,
  CreateTimerInput,
  Result,
  UpdateTimerStatusInput,
  fail,
  ok,
} from '../types/recipe.types';

export class TimerRepository {
  /**
   * Liste tous les minuteurs actifs enregistrés.
   */
  async listActive(): Promise<Result<ActiveTimer[], AppError>> {
    try {
      const rows = await db.select().from(activeTimers);

      const list: ActiveTimer[] = rows.map((r) => ({
        id: r.id,
        recipeId: r.recipeId,
        stepId: r.stepId,
        label: r.label,
        durationSeconds: r.durationSeconds,
        endsAt: r.endsAt,
        isPaused: Boolean(r.isPaused),
        remainingSeconds: r.remainingSeconds,
      }));

      return ok(list);
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: 'Erreur lors de la récupération des minuteurs actifs',
        cause: error,
      });
    }
  }

  /**
   * Crée un nouveau minuteur persistant.
   */
  async create(input: CreateTimerInput): Promise<Result<ActiveTimer, AppError>> {
    try {
      const remaining = input.remainingSeconds ?? input.durationSeconds;
      const isPaused = input.isPaused ?? false;
      const endsAt = isPaused ? null : (input.endsAt ?? Date.now() + remaining * 1000);

      const insertRes = await db
        .insert(activeTimers)
        .values({
          recipeId: input.recipeId ?? null,
          stepId: input.stepId ?? null,
          label: input.label.trim(),
          durationSeconds: input.durationSeconds,
          endsAt,
          isPaused,
          remainingSeconds: remaining,
        })
        .run();

      const created: ActiveTimer = {
        id: Number(insertRes.lastInsertRowId),
        recipeId: input.recipeId ?? null,
        stepId: input.stepId ?? null,
        label: input.label.trim(),
        durationSeconds: input.durationSeconds,
        endsAt,
        isPaused,
        remainingSeconds: remaining,
      };

      return ok(created);
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: `Erreur lors de la création du minuteur '${input.label}'`,
        cause: error,
      });
    }
  }

  /**
   * Met à jour le statut d'un minuteur (pause, reprise, ajustement du temps restant).
   */
  async updateStatus(input: UpdateTimerStatusInput): Promise<Result<boolean, AppError>> {
    try {
      const endsAt = input.isPaused ? null : input.endsAt;

      const updateRes = await db
        .update(activeTimers)
        .set({
          isPaused: input.isPaused,
          remainingSeconds: input.remainingSeconds,
          endsAt,
        })
        .where(eq(activeTimers.id, input.id))
        .run();

      if (updateRes.changes === 0) {
        return fail({
          code: 'NOT_FOUND',
          message: `Minuteur introuvable pour l'id ${input.id}`,
        });
      }

      return ok(true);
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: `Erreur lors de la mise à jour du minuteur ${input.id}`,
        cause: error,
      });
    }
  }

  /**
   * Supprime un minuteur par son identifiant.
   */
  async delete(id: number): Promise<Result<boolean, AppError>> {
    try {
      const deleteRes = await db
        .delete(activeTimers)
        .where(eq(activeTimers.id, id))
        .run();

      if (deleteRes.changes === 0) {
        return fail({
          code: 'NOT_FOUND',
          message: `Minuteur introuvable pour l'id ${id}`,
        });
      }

      return ok(true);
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: `Erreur lors de la suppression du minuteur ${id}`,
        cause: error,
      });
    }
  }

  /**
   * Supprime tous les minuteurs terminés :
   * - restant <= 0
   * - ou minuteur actif non en pause dont l'échéance endsAt est passée
   */
  async clearCompleted(): Promise<Result<number, AppError>> {
    try {
      const now = Date.now();
      const res = await db
        .delete(activeTimers)
        .where(
          or(
            lte(activeTimers.remainingSeconds, 0),
            and(
              eq(activeTimers.isPaused, false),
              lte(activeTimers.endsAt, now)
            )
          )
        )
        .run();

      return ok(res.changes);
    } catch (error) {
      return fail({
        code: 'DB_ERROR',
        message: 'Erreur lors du nettoyage des minuteurs terminés',
        cause: error,
      });
    }
  }
}

export const timerRepository = new TimerRepository();
