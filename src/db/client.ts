import { drizzle } from 'drizzle-orm/expo-sqlite';
import * as SQLite from 'expo-sqlite';
import * as schema from './schema';

const DATABASE_NAME = 'app_recettes.db';

export const expoDb = SQLite.openDatabaseSync(DATABASE_NAME);
export const db = drizzle(expoDb, { schema });

export async function initializeDatabase(): Promise<void> {
  // Activation des contraintes de clés étrangères sous SQLite
  expoDb.execSync('PRAGMA foreign_keys = ON;');
  
  // Création initiale des tables si elles n'existent pas
  expoDb.execSync(`
    CREATE TABLE IF NOT EXISTS dish_types (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      name_normalized TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS origins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      name_normalized TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS meal_types (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      name_normalized TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS diets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      name_normalized TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS ingredients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      name_normalized TEXT NOT NULL UNIQUE,
      is_pantry_staple INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS equipment (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      name_normalized TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS recipes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      uuid TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      title_normalized TEXT NOT NULL,
      servings INTEGER NOT NULL DEFAULT 4,
      prep_minutes INTEGER NOT NULL DEFAULT 15,
      cook_minutes INTEGER NOT NULL DEFAULT 0,
      rest_minutes INTEGER NOT NULL DEFAULT 0,
      difficulty TEXT NOT NULL DEFAULT 'EASY',
      dish_type_id INTEGER NOT NULL REFERENCES dish_types(id),
      origin_id INTEGER REFERENCES origins(id),
      notes TEXT,
      source_url TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS recipe_images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      recipe_id INTEGER NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
      file_name TEXT NOT NULL,
      is_cover INTEGER NOT NULL DEFAULT 0,
      position INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS steps (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      recipe_id INTEGER NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
      position INTEGER NOT NULL,
      instruction TEXT NOT NULL,
      timer_seconds INTEGER
    );

    CREATE TABLE IF NOT EXISTS recipe_ingredients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      recipe_id INTEGER NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
      ingredient_id INTEGER NOT NULL REFERENCES ingredients(id),
      quantity REAL,
      unit TEXT,
      note TEXT,
      is_optional INTEGER NOT NULL DEFAULT 0,
      position INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS recipe_equipment (
      recipe_id INTEGER NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
      equipment_id INTEGER NOT NULL REFERENCES equipment(id),
      PRIMARY KEY (recipe_id, equipment_id)
    );

    CREATE TABLE IF NOT EXISTS recipe_meal_types (
      recipe_id INTEGER NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
      meal_type_id INTEGER NOT NULL REFERENCES meal_types(id),
      PRIMARY KEY (recipe_id, meal_type_id)
    );

    CREATE TABLE IF NOT EXISTS recipe_diets (
      recipe_id INTEGER NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
      diet_id INTEGER NOT NULL REFERENCES diets(id),
      PRIMARY KEY (recipe_id, diet_id)
    );

    CREATE TABLE IF NOT EXISTS active_timers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      step_id INTEGER NOT NULL REFERENCES steps(id) ON DELETE CASCADE,
      recipe_title TEXT NOT NULL,
      instruction_summary TEXT NOT NULL,
      duration_seconds INTEGER NOT NULL,
      remaining_seconds INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'RUNNING',
      target_timestamp INTEGER NOT NULL
    );
  `);

  // Insertion de données de référence par défaut si les tables sont vides
  const dishCount = expoDb.getFirstSync<{ count: number }>(`SELECT COUNT(*) as count FROM dish_types;`)?.count ?? 0;
  if (dishCount === 0) {
    const defaultDishTypes = [
      ['Apéritif', 'aperitif'],
      ['Entrée', 'entree'],
      ['Plat principal', 'plat principal'],
      ['Dessert', 'dessert'],
      ['Boisson', 'boisson'],
    ];
    for (const [name, norm] of defaultDishTypes) {
      expoDb.runSync(`INSERT OR IGNORE INTO dish_types (name, name_normalized) VALUES (?, ?);`, [name, norm]);
    }

    const defaultOrigins = [
      ['Française', 'francaise'],
      ['Italienne', 'italienne'],
      ['Espagnole', 'espagnole'],
      ['Asiatique', 'asiatique'],
      ['Mexicaine', 'mexicaine'],
      ['Orientale', 'orientale'],
      ['Américaine', 'americaine'],
      ['Autre', 'autre'],
    ];
    for (const [name, norm] of defaultOrigins) {
      expoDb.runSync(`INSERT OR IGNORE INTO origins (name, name_normalized) VALUES (?, ?);`, [name, norm]);
    }

    const defaultMealTypes = [
      ['Petit-déjeuner', 'petit-dejeuner'],
      ['Déjeuner', 'dejeuner'],
      ['Dîner', 'diner'],
      ['Encas / Goûter', 'encas / gouter'],
      ['Brunch', 'brunch'],
    ];
    for (const [name, norm] of defaultMealTypes) {
      expoDb.runSync(`INSERT OR IGNORE INTO meal_types (name, name_normalized) VALUES (?, ?);`, [name, norm]);
    }

    const defaultDiets = [
      ['Végétarien', 'vegetarien'],
      ['Vegan', 'vegan'],
      ['Sans gluten', 'sans gluten'],
      ['Sans lactose', 'sans lactose'],
    ];
    for (const [name, norm] of defaultDiets) {
      expoDb.runSync(`INSERT OR IGNORE INTO diets (name, name_normalized) VALUES (?, ?);`, [name, norm]);
    }

    const defaultPantry = [
      ['Sel', 'sel', 1],
      ['Poivre', 'poivre', 1],
      ['Huile d\'olive', 'huile d olive', 1],
      ['Beurre', 'beurre', 1],
      ['Sucre', 'sucre', 1],
      ['Farine', 'farine', 1],
    ];
    for (const [name, norm, staple] of defaultPantry) {
      expoDb.runSync(`INSERT OR IGNORE INTO ingredients (name, name_normalized, is_pantry_staple) VALUES (?, ?, ?);`, [name, norm, staple]);
    }
  }
}
