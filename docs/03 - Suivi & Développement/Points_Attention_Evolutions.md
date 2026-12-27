---
tags:
  - specs
  - workflow
  - dev
date: 2026-12-27
status: actif
---

# ⚠️ Points d'Attention & Évolutions

> [!info] Dette technique, blocages et opportunités d'évolution
> Fiche de suivi des points de vigilance identifiés au fil de l'implémentation.

---

## 1. Points d'attention immédiats

### Cycle de vie et persistance des photos locales (Stockage & Médias)
- **Duplication :** `recipeWriteRepository.duplicate()` duplique les enregistrements en base mais ne copie pas les fichiers physiques sur `expo-file-system`.
- **Suppression :** `recipeRepository.delete()` supprime la recette et ses lignes en base (cascade), mais ne nettoie pas encore les fichiers physiques sur le disque de l'appareil.
- **Action requise (Lot Services / Médias) :** Orchestrer la copie et la suppression physique des images au niveau de la couche Service (`recipe.service.ts`) sans coupler la couche Repository au système de fichiers.

### Cascade des étapes sur les minuteurs en cours
- **Constat :** `update()` dans `recipeWriteRepository` recrée les étapes de préparation. La cascade foreign key SQLite (`ON DELETE CASCADE`) supprime automatiquement les minuteurs actifs associés dans `active_timers`.
- **Action future :** Lors de l'édition d'une recette ayant des minuteurs en cours, avertir l'utilisateur ou réassigner les minuteurs aux étapes correspondantes.

### Gestion des migrations de base de données
- **Constat :** L'initialisation repose sur `CREATE TABLE IF NOT EXISTS` dans `src/db/client.ts`. Cette commande ne modifie pas les tables déjà créées lors de sessions antérieures.
- **Précaution :** Si la base locale a été instanciée avec l'ancien schéma de `active_timers`, effacer les données de l'application ou supprimer `app_recettes.db` pour reconstruire le schéma aligné.
- **Évolution :** Mettre en place `drizzle-kit generate` et une routine de migration automatisée pour les évolutions futures.

### Schéma DDL dupliqué (Drizzle schema.ts vs client.ts)
- **Constat :** Les tables sont définies à la fois en TypeScript Drizzle (`src/db/schema.ts`) et en requêtes SQL d'initialisation (`src/db/client.ts`).
- **Vigilance :** Toute modification de colonne dans `schema.ts` doit obligatoirement être répercutée dans le DDL de `client.ts` pour garantir la cohérence en environnement local.

### Audit de sécurité npm
- **Constat :** npm signale 7 vulnérabilités modérées (héritées des dépendances d'outillage).
- **Consigne :** Ne pas exécuter `npm audit fix --force` sans analyse préalable pour éviter toute régression de compatibilité avec Expo SDK 58.

---

## 2. Évolutions prévues (Lot 2 & suite)
- **Recherche & Filtrage :** Implémentation du moteur de recherche multicritère et de l'algorithme "Vide-Frigo" basé sur les ingrédients du placard (`is_pantry_staple`).
- **Notifications locales :** Intégration de `expo-notifications` avec `timer.service.ts` pour alerter en arrière-plan à l'échéance des minuteurs.
