---
aliases:
  - Structure du Projet
  - Arborescence Dossiers
tags:
  - projet/app-recettes
  - technique/architecture
  - specs
type: architecture
status: actif
---

# 🏗️ Structure du Projet & Architecture

> [!info] Respect du Repository Pattern
> L'application applique strictement les standards de développement globaux (`[[Architecture_Repository_Pattern]]`), séparant la couche base de données (`src/db`), l'accès aux données (`src/repositories`), la logique métier (`src/services`), les hooks (`src/hooks`) et la présentation UI (`src/components` et `app/`).

---

## 📁 Arborescence Cible du Code Source (`src/`)

```text
src/
├── db/
│   ├── schema.ts            # Définition des tables Drizzle ORM
│   ├── client.ts            # Initialisation de la connexion SQLite expo-sqlite
│   └── migrations.ts        # Gestion des migrations de base de données
├── repositories/
│   ├── recipe.repository.ts # Requêtes SQL et accès aux recettes et relations
│   ├── taxonomy.repository.ts # Gestion des ingrédients, ustensiles et tags
│   └── timer.repository.ts  # Gestion des minuteurs persistants
├── services/
│   ├── recipe.service.ts    # Logique métier (calcul portions, score vide-frigo)
│   ├── parser.service.ts    # Export/Import JSON et partage texte
│   └── timer.service.ts     # Orchestration des comptes à rebours et notifications
├── hooks/
│   ├── useRecipes.ts        # Hooks React pour l'accès aux recettes et listes
│   ├── useRecipeForm.ts     # Gestion du formulaire de création / édition
│   └── useTimer.ts          # Hook de gestion des minuteurs d'étape
├── components/
│   ├── common/              # Composants UI génériques (boutons, modales, badges)
│   ├── recipe/              # Cartes de recettes, listes d'ingrédients, étapes
│   └── kitchen/             # Mode cuisine, minuteurs, mode WakeLock
└── types/
    ├── recipe.ts            # Interfaces TypeScript strictes (pas de any)
    └── navigation.ts        # Types des routes Expo Router
```

---

## 🚦 Conventions de Code & Règles
1. **TypeScript Strict :** Utilisation exclusive de types explicités, interdiction totale de recourir à `any`.
2. **Isolation Base de Données :** Seule la couche `src/repositories/` communique avec Drizzle ORM. Les composants et les hooks ne font jamais de requêtes directes.
3. **Styles :** Utilisation de classes NativeWind (Tailwind CSS) pour le design mobile Android.
