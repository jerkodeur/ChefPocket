---
aliases:
  - Contexte IA Projet
  - System Prompt App Recettes
tags:
  - projet/app-recettes
  - ia/contexte
  - specs
type: ai-context
status: actif
---

# 🤖 Contexte Projet pour l'Assistant IA

> [!important] Instruction pour l'IA
> Lis attentivement ce document avant de répondre. Il définit l'architecture, les règles de documentation Obsidian, les conventions de développement et l'état d'avancement de mon application mobile. Base toutes tes réponses sur ces spécifications.

---

## 👤 Profil & Environnement
* **Développeur :** Connaît TypeScript et React (retour sur React Native).
* **Plateforme cible :** Android physique (application personnelle, **100 % Offline-First** hors import IA V2).
* **Documentation :** Gérée dans Obsidian via le dossier `./docs/` relié par lien symbolique.

---

## 🛠️ Stack Technique Validée
* **Framework :** React Native avec **Expo (SDK 52+)**, **TypeScript** et **Expo Router**.
* **Base de données locale :** **SQLite (`expo-sqlite`)** + **Drizzle ORM**.
* **UI / Styling :** **NativeWind** (Tailwind CSS).
* **Médias & Natif :** `expo-image-picker`, `expo-file-system` (stockage local persistant), `expo-notifications` (minuteurs), `expo-sharing`, `expo-keep-awake`.

---

## 🗄️ Décisions d'Architecture Clés
* **Multi-photos :** Une recette peut avoir plusieurs photos (`recipe_images`) avec une image définie comme couverture (`is_cover`).
* **Étapes & Minuteurs :** Chaque étape (`steps`) peut posséder une durée optionnelle (`timer_seconds`) déclenchant un compte à rebours persistant.
* **Taxonomie de filtrage :**
  * Relations **1-N** : Difficulté (`EASY`, `MEDIUM`, `HARD`), Type de plat (`dish_types`), Origine (`origins`).
  * Relations **N-N** : Types de repas (`meal_types`), Régimes alimentaires (`diets`), Ingrédients normalisés (`ingredients` avec quantité, unité et indicateur placard), Matériel (`equipment`).
* **Recherche :** Filtrage multicritère combinable + mode "Vide-Frigo" basé sur un score de proximité.

---

## 🔗 Notes Techniques Liées
* [[01 - Produit & UX/Vision_Perimetre_Produit|Vision & Périmètre Produit]]
* [[02 - Technique/Readme_Technique|Stack & Architecture Technique]]
* [[03 - Suivi & Développement/Backlog|Backlog Fonctionnel]]
