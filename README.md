# Wollein Anglais

Application d’apprentissage de la grammaire anglaise (niveaux A, B, C) pour **Android** et **Windows**.
Programme inspiré des niveaux CECRL. Toutes les leçons, tous les exercices et tous les textes sont originaux.

## Développement
```
npm install
npm run dev        # aperçu rapide pendant le développement
npm test           # tests : correcteur de réponses + validation de tout le contenu
```

## App légère
- Chaque unité et chaque paquet de textes est un petit fichier chargé **à la demande** : au démarrage, seul le cœur de l'app (~110 ko compressés) est chargé.
- La liste des lectures vient de `src/content/reading/manifest.ts`, généré par `npm run manifest` (lancé automatiquement par `build` et vérifié par `test`).
- zod ne sert qu'aux tests (`src/content/schema.zod.ts`, `src/content/all.ts`) et n'est pas dans l'app.

## Windows (Tauri)
Prérequis (une seule fois) : [Rust](https://rustup.rs) (`winget install Rustlang.Rustup`) et
Visual Studio Build Tools 2022 avec « Développement Desktop en C++ ». WebView2 est inclus dans Windows 11.
```
npm run tauri:dev     # lance l'app dans une fenêtre
npm run tauri:build   # installateur : src-tauri/target/release/bundle/nsis/
```

## Android (Capacitor)
```
npm run android:release  # APK release optimisé : android/app/build/outputs/apk/release/app-release.apk
npm run android:bundle   # AAB pour le Play Store : android/app/build/outputs/bundle/release/app-release.aab
npm run android:apk      # APK de debug
npm run android:open     # ouvrir dans Android Studio
```
La release est signée avec `android/englishpath-release.jks` (mots de passe dans `android/keystore.properties`).
**Sauvegarde ces deux fichiers** : sans eux, impossible de publier une mise à jour de l'app. Ne les partage pas.

## Ajouter du contenu
- Unité : `src/content/<Niveau>/<section>/uNNN.ts` avec `defineUnit({...})` (voir `src/content/A/01-present/u001.ts`).
  Elle apparaît automatiquement si son numéro est dans `src/content/syllabus.ts`.
  Niveau A : champs `fr` + `en`. Niveaux B et C : `en` seulement, pas d'exercice `translate`.
- Texte de lecture : ajouter un objet dans `src/content/reading/<Niveau>/rNN.ts` (environ 10 textes par fichier), puis `npm run manifest`.

`npm test` vérifie chaque unité et chaque texte (schéma, réponses cohérentes, phrases à corriger réellement fausses…).

## Publication sur le Play Store

Voir `play-store/GUIDE.md` (fiche, images, politique de confidentialité, test fermé). Logo et icônes : `python scripts/make-icons.py`.
