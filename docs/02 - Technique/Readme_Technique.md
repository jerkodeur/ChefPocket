---
aliases:
  - Stack & Architecture Technique
  - Readme Technique
tags:
  - projet/app-recettes
  - technique/architecture
  - specs
type: readme-technique
status: actif
---

# 🛠️ Stack & Architecture Technique

> [!info] Philosophie d'architecture
> L'application repose sur une approche **Offline-First** (100 % fonctionnelle sans connexion internet pour la consultation, l'édition et le filtrage). Le réseau n'est sollicité qu'à la demande lors de l'import automatique d'une recette via l'IA en V2.

---

## 🧱 Outils & Technologies
Chaque brique technologique est documentée dans sa propre note :

* **Framework Mobile :** [[02 - Technique/Outils & stack/Expo_React_Native|Expo & React Native]] — Développement cross-platform en TypeScript ciblant Android, avec gestion de la navigation et accès aux APIs natives.
* **Base de données locale :** [[02 - Technique/Outils & stack/Sqlite_Drizzle_Orm|SQLite & Drizzle ORM]] — Stockage relationnel embarqué sur le téléphone permettant des recherches multicritères instantanées et typées.
* **Interface & Design :** [[02 - Technique/Outils & stack/Nativewind_Ui|NativeWind & UI]] — Système de style utilitaire et composants adaptés à l'ergonomie mobile Android.
* **Intelligence Artificielle :** [[02 - Technique/Outils & stack/Gemini_Ai_Parser|Gemini AI Parser]] — Service d'extraction automatique structurant une recette à partir d'une URL ou d'une image (prévu en V2).

---

## 📐 Conception & Architecture
Les décisions structurelles sont réparties dans les notes suivantes :

* **Organisation du projet :** [[02 - Technique/Architecture/Structure_Projet|Structure du Projet]] — Découpage des dossiers, séparation des responsabilités et conventions de nommage.
* **Modélisation des données :** [[02 - Technique/Architecture/Modele_Donnees|Modèle de Données]] — Entités relationnelles et schéma Drizzle ORM.
* **Gestion des médias :** [[02 - Technique/Architecture/Stockage_Medias|Stockage & Médias]] — Cycle de vie des photos locales et nettoyage des fichiers orphelins.
* **Flux d'importation :** [[02 - Technique/Architecture/Pipeline_Parsing|Pipeline de Parsing]] — Étapes de récupération des données web ou visuelles.
