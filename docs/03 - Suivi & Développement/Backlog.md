---
aliases:
  - Backlog Fonctionnel
  - Backlog App Recettes
tags:
  - projet/app-recettes
  - gestion/backlog
  - specs
type: backlog
status: actif
---

# 📋 Backlog Fonctionnel

> [!info] Règle de gestion & Priorisation MVP V1 vs V2
> Les fonctionnalités sont réparties entre le périmètre **V1** (cœur de l'application offline, gestion complète, recherche, minuteurs, partage) et le périmètre **V2** (import automatique par IA).

---

## 1. Gestion des Recettes (Core)

| ID | Fonctionnalité | Description | Priorité | Version |
| :--- | :--- | :--- | :---: | :---: |
| **REC-01** | Création & Édition manuelle | Formulaire complet (titre, portions, temps, difficulté, repos, notes). | Haute | **V1** |
| **REC-02** | Gestion des ingrédients | Autocomplétion (base normalisée), quantité, unité fermée et indicateur placard. | Haute | **V1** |
| **REC-03** | Gestion du matériel | Sélection des ustensiles et équipements nécessaires. | Haute | **V1** |
| **REC-04** | Étapes de préparation | Instructions ordonnées avec durée de minuteur optionnelle. | Haute | **V1** |
| **REC-05** | Galerie multi-photos | Ajout (caméra/galerie), stockage local et choix de la couverture. | Haute | **V1** |
| **REC-06** | Suppression & Duplication | Suppression (avec nettoyage des photos) et duplication de recette. | Haute | **V1** |

---

## 2. Catégorisation & Recherche

| ID | Fonctionnalité | Description | Priorité | Version |
| :--- | :--- | :--- | :---: | :---: |
| **SRC-01** | Taxonomie multi-axes | Type de plat, origine, types de repas et régimes alimentaires. | Haute | **V1** |
| **SRC-02** | Recherche textuelle | Filtrage instantané par titre ou mot-clé (insensible aux accents). | Haute | **V1** |
| **SRC-03** | Filtres combinables | Croisement de critères (taxonomie, difficulté, temps max). | Haute | **V1** |
| **SRC-04** | Recherche "Vide-Frigo" | Sélection d'ingrédients disponibles pour classer les recettes par score. | Haute | **V1** |

---

## 3. Assistance en Cuisine & Partage

| ID | Fonctionnalité | Description | Priorité | Version |
| :--- | :--- | :--- | :---: | :---: |
| **COK-01** | Minuteurs intégrés | Décompte multi-étapes avec notification et fond persistants. | Haute | **V1** |
| **COK-02** | Calculateur de portions | Recalcul dynamique des quantités d'ingrédients selon les convives. | Haute | **V1** |
| **COK-03** | Mode Cuisine (WakeLock) | Maintien de l'écran allumé pendant la consultation. | Haute | **V1** |
| **IMP-01** | Partage texte | Export formaté pour messagerie (WhatsApp, SMS, Mail). | Haute | **V1** |
| **IMP-02** | Export / Import fichier | Partage `.json` d'une recette ou sauvegarde complète de la base. | Haute | **V1** |

---

## 4. Import Intelligent (V2)

| ID | Fonctionnalité | Description | Priorité | Version |
| :--- | :--- | :--- | :---: | :---: |
| **IMP-03** | Parsing IA depuis URL | Extraction automatique d'une recette depuis un lien web. | Basse | **V2** |
| **IMP-04** | Parsing IA depuis Image | Extraction automatique depuis une photo de livre ou capture d'écran. | Basse | **V2** |
