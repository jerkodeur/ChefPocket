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

### Duplication des photos lors de la duplication de recette
- **Contexte :** `recipeWriteRepository.duplicate()` duplique les enregistrements en base (`recipes`, `steps`, `recipe_images`, `recipe_ingredients`, liaisons).
- **Dette technique identifiée :** Les fichiers photos physiques (`recipe_images.fileName`) ne sont pas encore dupliqués sur le système de fichiers (`expo-file-system`). Les deux recettes partagent temporairement les mêmes noms de fichiers.
- **Action requise (Lot Médias / V1) :** Implémenter la copie physique du fichier image lors de la duplication pour que la suppression d'une recette n'impacte pas l'autre.

### Audit de sécurité npm
- **Constat :** npm signale 7 vulnérabilités modérées (héritées des dépendances de dev ou transitive de tooling).
- **Consigne :** Ne pas exécuter `npm audit fix --force` sans analyse préalable pour éviter toute régression ou casse de compatibilité avec Expo SDK 58.

---

## 2. Évolutions prévues (Lot 1 & suite)
- **Migrations SQLite :** Mettre en place la routine de migration / initialisation automatique des tables SQLite au démarrage de l'application via `drizzle-orm/expo-sqlite`.
- **Seed initial :** Prévoir un jeu de données par défaut (types de plats, unités normalisées, origines principales).
