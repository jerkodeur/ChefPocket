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

### Statut du fichier `src/repositories/taxonomy.repository.ts`
- **Contexte :** Un début d'implémentation du repository de taxonomie existe sur l'espace de travail local (non stagé / non commité).
- **Vigilance :** S'assurer de finaliser l'ensemble des méthodes requises (CRUD taxonomie, ingrédients, ustensiles) avec gestion des erreurs et validation stricte des types avant de commiter ce module.

### Audit de sécurité npm
- **Constat :** npm signale 7 vulnérabilités modérées (héritées des dépendances de dev ou transitive de tooling).
- **Consigne :** Ne pas exécuter `npm audit fix --force` sans analyse préalable pour éviter toute régression ou casse de compatibilité avec Expo SDK 58.

---

## 2. Évolutions prévues (Lot 1 & suite)
- **Migrations SQLite :** Mettre en place la routine de migration / initialisation automatique des tables SQLite au démarrage de l'application via `drizzle-orm/expo-sqlite`.
- **Seed initial :** Prévoir un jeu de données par défaut (types de plats, unités normalisées, origines principales).
