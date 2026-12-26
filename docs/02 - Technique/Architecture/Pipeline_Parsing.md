---
aliases:
  - Pipeline de Parsing
  - Import V2
tags:
  - projet/app-recettes
  - technique/ia
  - specs
type: architecture
status: actif
---

# 🤖 Pipeline de Parsing (Fonctionnalité V2)

> [!info] Périmètre V2
> L'import automatique de recettes depuis une URL ou une photo via l'API Gemini est planifié pour la version V2. Ce document pose les bases de l'architecture future.

---

## 🔄 Fonctionnement Cible
1. **Entrée :** Lien web (URL) ou image (photo/capture d'écran).
2. **Traitement :** Appel structuré (JSON) vers l'API Gemini pour extraire le titre, les ingrédients, les quantités, les unités et les étapes.
3. **Réconciliation :** Association automatique avec les ingrédients et tags déjà existants dans la base SQLite locale pour éviter les doublons.
4. **Validation :** Affichage dans le formulaire de création (`REC-01`) pour relecture et validation humaine avant enregistrement.
