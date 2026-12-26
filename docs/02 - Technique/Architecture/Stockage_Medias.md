---
aliases:
  - Stockage & Médias
  - Gestion des Photos
tags:
  - projet/app-recettes
  - technique/medias
  - specs
type: architecture
status: actif
---

# 📷 Stockage & Gestion des Médias

> [!info] Cycle de vie des images locales
> Les photos capturées via la caméra ou sélectionnées depuis la galerie sont copiées dans le dossier de stockage persistant de l'application via `expo-file-system`. Seul le chemin relatif est stocké en base de données.

---

## 🔄 Règles de Gestion
1. **Persistance locale :** Enregistrement dans le répertoire de documents de l'application (`FileSystem.documentDirectory`).
2. **Nettoyage automatique :** Lors de la suppression d'une recette (`REC-06`), toutes les images associées dans `recipe_images` sont supprimées du système de fichiers pour éviter les fichiers orphelins.
3. **Image de couverture :** Chaque recette possède un drapeau `is_cover` sur l'une de ses photos pour l'affichage rapide dans les listes.
