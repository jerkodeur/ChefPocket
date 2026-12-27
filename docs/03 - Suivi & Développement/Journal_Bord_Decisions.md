---
tags:
  - architecture
  - bdd
  - dev
date: 2026-12-27
status: actif
---

# 📖 Journal de Bord & Décisions d'Architecture

> [!info] Registre des choix techniques structurants
> Ce journal consigne les décisions d'architecture prises au fil du développement de ChefPocket.

---

## [2026-12-27] - Choix structurants du socle V1

### DEC-01 : Persistance locale via Expo SQLite & Drizzle ORM
- **Choix :** Utilisation de `expo-sqlite` (SDK 58) combiné à `drizzle-orm`.
- **Raison :** Respect de la contrainte 100 % Offline-First, typage TypeScript de bout en bout sans ORM lourd, requêtes SQL performantes sur terminal Android physique.
- **Règle :** Seule la couche `src/repositories/` interroge la base.

### DEC-02 : Modularisation des entités relationnelles
- **Choix :** Séparation claire entre les taxonomies 1-N (difficulté, type de plat, origine) et les relations N-N (ingrédients normalisés avec quantités/unités, équipement, types de repas, régimes alimentaires).
- **Raison :** Permettre un filtrage multicritère puissant et préparer le mode "Vide-Frigo" sans duplication d'ingrédients.

### DEC-03 : Ajout d'expo-crypto pour la génération d'identifiants
- **Choix :** Installation et usage de `expo-crypto` pour les identifiants UUID et condensats.
- **Raison :** Solution standard recommandée par l'écosystème Expo, pleinement supportée sur Expo Go et builds natifs.

### DEC-04 : Initialisation bloquante de la DB au démarrage (Splash Screen)
- **Choix :** Exécuter `initializeDatabase()` dans `app/_layout.tsx` et conditionner `SplashScreen.hideAsync()` à la fois sur le chargement des polices et la disponibilité de la base.
- **Raison :** Éviter tout flash ou tentative de lecture/écriture asynchrone par les écrans enfants avant que les tables et référentiels ne soient créés.

### DEC-05 : Monade Result<T, AppError> & Unités fermées
- **Choix :** Standardiser la gestion d'erreur applicative sur le type `Result<T, AppError>` conforme au standard Repository Pattern, et verrouiller la liste des unités (`UNITS`) en const tuple TypeScript.
- **Raison :** Zéro runtime exception non gérée, absence stricte de `any` et intégrité des données culinaires.

### DEC-06 : Schéma et persistance de la table active_timers
- **Choix :** Alignement du schéma `active_timers` (`id`, `recipeId`, `stepId`, `label`, `durationSeconds`, `endsAt`, `isPaused`, `remainingSeconds`).
- **Raison :** Stocker le timestamp précalculé de fin (`endsAt`) permet de recalculer instantanément le temps restant après un redémarrage de l'application ou mise en arrière-plan sans dépendre d'un timer JavaScript continu. En pause, `endsAt` est conservé à `null`.
