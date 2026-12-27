import { sqliteTable, text, integer, real, primaryKey } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

// ==========================================
// 1. TAXONOMIES & RÉFÉRENTIELS (1-N)
// ==========================================

export const dishTypes = sqliteTable('dish_types', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull().unique(),
  nameNormalized: text('name_normalized').notNull().unique(),
});

export const origins = sqliteTable('origins', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull().unique(),
  nameNormalized: text('name_normalized').notNull().unique(),
});

export const mealTypes = sqliteTable('meal_types', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull().unique(),
  nameNormalized: text('name_normalized').notNull().unique(),
});

export const diets = sqliteTable('diets', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull().unique(),
  nameNormalized: text('name_normalized').notNull().unique(),
});

export const ingredients = sqliteTable('ingredients', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull().unique(),
  nameNormalized: text('name_normalized').notNull().unique(),
  isPantryStaple: integer('is_pantry_staple', { mode: 'boolean' }).notNull().default(false),
});

export const equipment = sqliteTable('equipment', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull().unique(),
  nameNormalized: text('name_normalized').notNull().unique(),
});

// ==========================================
// 2. TABLES PRINCIPALES (RECETTES)
// ==========================================

export const recipes = sqliteTable('recipes', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  uuid: text('uuid').notNull().unique(),
  title: text('title').notNull(),
  titleNormalized: text('title_normalized').notNull(),
  servings: integer('servings').notNull().default(4),
  prepMinutes: integer('prep_minutes').notNull().default(15),
  cookMinutes: integer('cook_minutes').notNull().default(0),
  restMinutes: integer('rest_minutes').notNull().default(0),
  difficulty: text('difficulty', { enum: ['EASY', 'MEDIUM', 'HARD'] }).notNull().default('EASY'),
  dishTypeId: integer('dish_type_id').notNull().references(() => dishTypes.id),
  originId: integer('origin_id').references(() => origins.id),
  notes: text('notes'),
  sourceUrl: text('source_url'),
  createdAt: text('created_at').notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text('updated_at').notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const recipeImages = sqliteTable('recipe_images', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  recipeId: integer('recipe_id').notNull().references(() => recipes.id, { onDelete: 'cascade' }),
  fileName: text('file_name').notNull(),
  isCover: integer('is_cover', { mode: 'boolean' }).notNull().default(false),
  position: integer('position').notNull().default(0),
});

export const steps = sqliteTable('steps', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  recipeId: integer('recipe_id').notNull().references(() => recipes.id, { onDelete: 'cascade' }),
  position: integer('position').notNull(),
  instruction: text('instruction').notNull(),
  timerSeconds: integer('timer_seconds'),
});

// ==========================================
// 3. TABLES DE LIAISON (N-N)
// ==========================================

export const recipeIngredients = sqliteTable('recipe_ingredients', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  recipeId: integer('recipe_id').notNull().references(() => recipes.id, { onDelete: 'cascade' }),
  ingredientId: integer('ingredient_id').notNull().references(() => ingredients.id),
  quantity: real('quantity'),
  unit: text('unit', {
    enum: ['g', 'kg', 'ml', 'cl', 'l', 'c. à c.', 'c. à s.', 'pièce', 'pincée', 'sachet', 'tranche', 'gousse'],
  }),
  note: text('note'),
  isOptional: integer('is_optional', { mode: 'boolean' }).notNull().default(false),
  position: integer('position').notNull().default(0),
});

export const recipeEquipment = sqliteTable(
  'recipe_equipment',
  {
    recipeId: integer('recipe_id').notNull().references(() => recipes.id, { onDelete: 'cascade' }),
    equipmentId: integer('equipment_id').notNull().references(() => equipment.id),
  },
  (table) => [
    primaryKey({ columns: [table.recipeId, table.equipmentId] }),
  ]
);

export const recipeMealTypes = sqliteTable(
  'recipe_meal_types',
  {
    recipeId: integer('recipe_id').notNull().references(() => recipes.id, { onDelete: 'cascade' }),
    mealTypeId: integer('meal_type_id').notNull().references(() => mealTypes.id),
  },
  (table) => [
    primaryKey({ columns: [table.recipeId, table.mealTypeId] }),
  ]
);

export const recipeDiets = sqliteTable(
  'recipe_diets',
  {
    recipeId: integer('recipe_id').notNull().references(() => recipes.id, { onDelete: 'cascade' }),
    dietId: integer('diet_id').notNull().references(() => diets.id),
  },
  (table) => [
    primaryKey({ columns: [table.recipeId, table.dietId] }),
  ]
);

// ==========================================
// 4. TABLE MINUTEURS PERSISTANTS (COK-01)
// ==========================================

export const activeTimers = sqliteTable('active_timers', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  stepId: integer('step_id').notNull().references(() => steps.id, { onDelete: 'cascade' }),
  recipeTitle: text('recipe_title').notNull(),
  instructionSummary: text('instruction_summary').notNull(),
  durationSeconds: integer('duration_seconds').notNull(),
  remainingSeconds: integer('remaining_seconds').notNull(),
  status: text('status', { enum: ['RUNNING', 'PAUSED', 'FINISHED'] }).notNull().default('RUNNING'),
  targetTimestamp: integer('target_timestamp').notNull(),
});
