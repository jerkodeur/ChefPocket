---
aliases:
  - Vision & Périmètre Produit
  - Cahier des Charges
tags:
  - projet/app-recettes
  - mobile/android
  - stack/react-native
  - specs
type: cahier-des-charges
status: actif
---

# 🍳 Vision & Périmètre Produit

> [!abstract] Objectif du projet
> Concevoir une application mobile Android personnelle, rapide et utilisable **100 % hors ligne**, permettant de centraliser, structurer, rechercher et importer automatiquement des recettes de cuisine depuis n'importe quelle source (lien web ou photo).

---

## 🎯 Problèmes résolus
* Éviter l'éparpillement des recettes (favoris navigateur, captures d'écran, livres physiques, notes volantes).
* Trouver instantanément quoi cuisiner selon **le contenu du frigo**, le temps disponible ou le matériel à disposition.
* Automatiser la saisie fastidieuse des recettes grâce à l'extraction intelligente par IA.

---

## ✨ Fonctionnalités Principales (MVP)

### 1. Création & Gestion de Recettes (CRUD)
* **Informations générales :** Titre, photo illustrative (galerie ou appareil photo), nombre de portions.
* **Temporalité & Effort :** Temps de préparation, temps de cuisson, temps de repos et niveau de difficulté (`EASY`, `MEDIUM`, `HARD`).
* **Ingrédients normalisés :** Sélection via autocomplétion (pour éviter les doublons), quantité, unité de mesure (parmi une liste fermée incluant `g`, `kg`, `ml`, `cl`, `l`, `c. à c.`, `c. à s.`, `pièce`, `pincée`, `sachet`, `tranche`, `gousse`) et indicateur "basique du placard".
* **Matériel requis :** Liste des ustensiles et équipements nécessaires (ex. *Robot pâtissier, Poêle, Four*).
* **Étapes de préparation :** Instructions ordonnées étape par étape avec durée de minuteur optionnelle.

### 2. Taxonomie & Catégorisation Fine
Chaque recette est structurée selon 4 axes distincts :
* **Type de plat (unique) :** Apéritif, Entrée, Plat principal, Dessert, Boisson.
* **Origine géographique (unique) :** Français, Italien, Asiatique, Mexicain, etc.
* **Type de repas / Style (multiple) :** Viande, Poisson, Soupe, Pâtes, Salade, Tartes, etc.
* **Régime alimentaire (multiple) :** Végétarien, Vegan, Sans gluten, Sans lactose, etc.

### 3. Moteur de Recherche & Filtrage Multicritère
* **Recherche "Vide-Frigo" :** Sélection d'une liste d'ingrédients disponibles pour afficher les recettes réalisables (classées par score de proximité).
* **Filtres combinables :** Filtrer simultanément par type de plat, type de repas, régime, origine, difficulté et temps total maximum.
* **Recherche textuelle :** Recherche instantanée par titre ou mot-clé (insensible aux accents et à la casse).

### 4. Partage & Export
* **Partage texte :** Export formaté prêt à être envoyé par messagerie (WhatsApp, SMS, Mail).
* **Partage structuré :** Export/import au format fichier (`.json`) d'une recette unique ou sauvegarde globale de la base.

---

## 🚀 Évolution V2 : Import Intelligent
* **Parsing Web & Image :** Extraction automatique depuis une URL (JSON-LD / Schema.org) ou une photo / capture d'écran (vision multimodale Gemini) vers le formulaire de validation.

---

## 🛠️ Stack Technique Validée
* **Framework :** React Native avec Expo (SDK 52+), TypeScript strict, Expo Router.
* **Base de données :** SQLite (`expo-sqlite`) + Drizzle ORM.
* **UI :** NativeWind (Tailwind CSS).
* **APIs :** `expo-image-picker`, `expo-file-system`, `expo-notifications`, `expo-sharing`, `expo-keep-awake`.

---

## 🔗 Notes Techniques Liées
* [[02 - Technique/Architecture/Modele_Donnees|Modèle de Données]]
* [[03 - Suivi & Développement/Backlog|Backlog Fonctionnel]]
