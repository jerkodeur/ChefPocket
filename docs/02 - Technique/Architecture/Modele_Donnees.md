---
aliases:
  - Modèle de Données
  - Schéma Drizzle ORM
tags:
  - projet/app-recettes
  - technique/bdd
  - specs
type: architecture
status: actif
---

# 🗄️ Modèle de Données & Schéma Drizzle ORM

> [!info] Conception Relationnelle SQLite
> Ce modèle gère l'intégralité du périmètre V1 en mode 100 % hors ligne, incluant la taxonomie multi-axes, les ingrédients normalisés, les photos multiples et les étapes avec minuteurs.

---

## 📊 Schéma Conceptuel & Entités

### 1. Entités Principales & Taxinomies (1-N)
* **`recipes`** : Table centrale (titre, portions, temps, difficulty, notes, source, etc.).
* **`dish_types`** : Type de plat unique (Entrée, Plat, Dessert...).
* **`origins`** : Origine géographique unique (Français, Italien...).
* **`recipe_images`** : Galerie photos multiples par recette avec indicateur de couverture (`is_cover`).
* **`steps`** : Étapes numérotées avec durée optionnelle en secondes (`timer_seconds`).

### 2. Entités de Liaison & N-N
* **`ingredients`** : Répertoire unique des ingrédients normalisés (avec nom normalisé insensible aux accents).
* **`recipe_ingredients`** : Table de liaison associant une recette à un ingrédient avec quantité, unité normalisée et indicateur optionnel.
* **`equipment`** : Répertoire unique du matériel et ustensiles.
* **`recipe_equipment`** : Liaison N-N entre recettes et matériel.
* **`meal_types`** & **`recipe_meal_types`** : Styles de repas multiples (Soupe, Salade...).
* **`diets`** & **`recipe_diets`** : Régimes alimentaires multiples (Végétarien, Sans gluten...).

---

## 📏 Liste Fermée des Unités (TypeScript)
```typescript
export const UNITS = [
  'g', 'kg', 'ml', 'cl', 'l', 
  'c. à c.', 'c. à s.', 
  'pièce', 'pincée', 
  'sachet', 'tranche', 'gousse'
] as const;

export type Unit = typeof UNITS[number];
```
