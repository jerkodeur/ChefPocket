---
tags:
  - specs
  - workflow
  - dev
date: 2026-12-27
status: actif
---

# ✅ Tâches Réalisées

> [!info] Historique des réalisations
> Ce journal consigne les livrables techniques accomplis, les fichiers créés/modifiés et leur état de validation technique.

---

## [2026-12-27] - Lot 1 : Initialisation technique, Drizzle ORM & Dépendances

### 1. Configuration Base de Données & ORM
- Configuration complète d'Expo SQLite 58 et Drizzle ORM 0.45.
- Modélisation relationnelle complète du schéma V1 dans `src/db/schema.ts` :
  - Tables principales : `recipes`, `steps`, `recipe_images`, `dish_types`, `origins`.
  - Entités taxonomiques & relations N-N : `ingredients`, `recipe_ingredients`, `equipment`, `recipe_equipment`, `meal_types`, `recipe_meal_types`, `diets`, `recipe_diets`.
  - Définition stricte des unités (`UNITS`) et énumérations typées sans `any`.
- Initialisation du client SQLite local et configuration Drizzle dans `src/db/client.ts`.

### 2. Branding & Visuels ChefPocket
- Intégration des assets graphiques (`icon.png`, `splash.png`, `adaptive-icon.png`).
- Configuration d'`app.json` (nom, slug, schéma de couleurs, orientation).
- Mise à jour du `README.md` du projet.

### 3. Dépendances & Stabilisation TypeScript
- Installation d'`expo-crypto` via `npx @expo/agent-cli install expo-crypto`.
- Déplacement de `sharp` de `dependencies` vers `devDependencies`.
- Restauration de l'en-tête officiel dans `components/Themed.tsx` avec maintien de la correction de typage strict (`React.ComponentProps<typeof DefaultText>` / `DefaultView`).
- Validation : `npx tsc --noEmit` exécuté avec succès (code 0).

### 4. Clés primaires composites, initialisation DB & Types stricts
- Ajout des clés primaires composites dans `src/db/schema.ts` sur les 3 tables de liaison N-N :
  - `recipeEquipment` : `primaryKey({ columns: [table.recipeId, table.equipmentId] })`
  - `recipeMealTypes` : `primaryKey({ columns: [table.recipeId, table.mealTypeId] })`
  - `recipeDiets` : `primaryKey({ columns: [table.recipeId, table.dietId] })`
- Initialisation de la base SQLite et préremplissage des référentiels (`origins` et `meal_types` ajoutés à `dish_types`, `diets` et `pantry`) dans `src/db/client.ts`.
- Appel bloquant de `initializeDatabase()` au démarrage dans `app/_layout.tsx` avec blocage du splash screen jusqu'à la disponibilité effective de la base de données.
- Création de `src/types/recipe.types.ts` :
  - Monade `Result<T, AppError>` avec fonctions de convenance `ok()` et `fail()`.
  - Type fermé `Unit` incluant `sachet`, `tranche` et `gousse`.
  - Types et DTO complets pour les recettes, ingrédients, taxonomies et minuteurs.
- Création de `src/utils/normalize.ts` avec fonction `normalizeText()` (NFD, suppression diacritiques, insensible casse).
- Validation : `npx tsc --noEmit` exécuté avec succès (code 0).

### 5. Implémentation de la couche Repositories (Drizzle ORM & Monade Result)
- **`src/repositories/recipe.repository.ts` :**
  - `getById(id)` : récupération d'une recette avec jointures et relations parallèles complètes (`images`, `steps`, `ingredients`, `equipment`, `mealTypes`, `diets`).
  - `list()` : liste simple ordonnée par date de mise à jour décroissante.
  - `delete(id)` : suppression avec cascade SQLite.
- **`src/repositories/recipeWrite.repository.ts` :**
  - `create(input)` : insertion atomique en transaction Drizzle synchrone (`db.transaction((tx) => ...)`) de la recette et de toutes ses entités enfants / tables de liaison.
  - `update(input)` : mise à jour sélective des champs de base et synchronisation transactionnelle des relations N-N.
  - `duplicate(id)` : duplication intégrale d'une recette avec toutes ses métadonnées et relations.
- **`src/repositories/taxonomy.repository.ts` :**
  - Réécriture complète sans aucun SQL brut ni `any`.
  - Utilisation exclusive de Drizzle (`db.select()`, `db.insert()`), normalisation systématique des libellés (`normalizeText`), et retour systématique de `Result<T, AppError>`.
- **`src/repositories/timer.repository.ts` :**
  - Implémentation du repository de minuteurs actifs (`active_timers`) en pur Drizzle ORM avec schéma aligné (`id`, `recipeId`, `stepId`, `label`, `durationSeconds`, `endsAt`, `isPaused`, `remainingSeconds`).
  - Méthodes CRUD typées retournant `Result<T, AppError>` : `listActive()`, `create(input)`, `updateStatus(input)` (pause/reprise/temps restant), `delete(id)`, `clearCompleted()`.
- Validation : `npx tsc --noEmit` et `npx @expo/agent-cli typecheck` sans aucune erreur (0 erreur).

### 6. Correctifs pré-merge (Instructions 1, 2 & 3)
- **`src/utils/normalize.ts` :** Préservation des ligatures `œ` -> `oe` et `æ` -> `ae` dans `normalizeText`.
- **`src/db/client.ts` :** Alignement du seed `defaultMealTypes` avec la valeur normalisée `'petit dejeuner'`.
- **`src/repositories/taxonomy.repository.ts` :** Validation stricte sur `getOrCreateIngredient`, `getOrCreateEquipment` et `getOrCreateOrigin` renvoyant `VALIDATION_ERROR` si le nom normalisé est vide.
- **`src/repositories/recipeWrite.repository.ts` :**
  - Typage strict de `updateData` en `Partial<typeof recipes.$inferInsert>` (suppression de `Record<string, unknown>`).
  - Mise à jour systématique de la colonne `updatedAt` via `sql\`CURRENT_TIMESTAMP\``.
  - Détection de l'existence de la recette : interruption immédiate et retour d'erreur `NOT_FOUND` si `updateRes.changes === 0` sans altération des relations orphelines.
- **`src/repositories/timer.repository.ts` :**
  - Forçage strict de `endsAt = null` lors de la création ou de la mise à jour d'un minuteur avec `isPaused: true`.
  - Correction de `clearCompleted` : supprime les minuteurs expirés (`remainingSeconds <= 0`) ou ceux en cours non en pause dont la date de fin est dépassée (`isPaused = false AND endsAt <= now`), empêchant la suppression accidentelle d'un minuteur mis en pause.
- Validation : `npx tsc --noEmit` validé avec succès (code 0).
