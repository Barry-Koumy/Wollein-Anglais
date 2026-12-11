# Publier Wollein Anglais sur le Google Play Store

Tout ce qu'il faut est dans ce dossier `play-store/` :

| Fichier | Rôle |
|---|---|
| `upload/wollein-anglais-1.0.0.aab` | Le fichier de l'app à envoyer (format AAB exigé par Google) |
| `FICHE.md` | Textes de la fiche à copier-coller (FR + EN facultatif) |
| `REPONSES-CONSOLE.md` | Réponses aux questionnaires (sécurité des données, classification…) |
| `CONFIDENTIALITE.html` | Politique de confidentialité à mettre en ligne |
| `icon-512.png`, `feature-graphic.png`, `screenshots/` | Images du store |

Identifiant de l'app : **`com.wollein.anglais`** (définitif après le premier envoi).

---

## Étape 1 — Créer l'application
1. Va sur <https://play.google.com/console> → **Créer une application**.
2. Nom : `Wollein Anglais : grammaire` · Langue par défaut : **Français (France) – fr-FR** · **Application** · **Gratuite**.
3. Coche les déclarations (règles du programme, lois export US) → **Créer l'application**.

## Étape 2 — Mettre la politique de confidentialité en ligne
1. Ouvre `CONFIDENTIALITE.html` dans un éditeur de texte et remplace les 4 `CONTACT_EMAIL` par ton e-mail de contact.
2. Mets la page en ligne, au choix :
   - **Google Sites (le plus simple)** : <https://sites.google.com> → nouveau site → colle le texte de la page → **Publier** → copie l'URL.
   - **GitHub Pages** : crée un dépôt public, ajoute le fichier sous le nom `index.html`, *Settings → Pages → Deploy from branch* → l'URL est `https://<ton-pseudo>.github.io/<dépôt>/`.
3. Garde cette URL : elle sert dans la fiche et dans « Contenu de l'application ».

## Étape 3 — Contenu de l'application
Tableau de bord → *Configurer votre application* → remplis chaque section avec `REPONSES-CONSOLE.md`
(confidentialité, accès, annonces, classification, public cible, actualités, sécurité des données, identifiant publicitaire, apps gouvernementales, fonctionnalités financières, santé).

## Étape 4 — Fiche du Play Store
*Présence sur le Play Store → Fiche principale* :
- copie le nom, la description courte et la description complète depuis `FICHE.md` ;
- envoie `icon-512.png`, `feature-graphic.png` et les 6 captures de `screenshots/` ;
- *Paramètres du Play Store* : catégorie **Éducation**, tags, e-mail de contact.

## Étape 5 — Test fermé (obligatoire pour ton compte personnel)
Google exige pour les comptes personnels récents **au moins 12 testeurs inscrits pendant 14 jours d'affilée** avant d'autoriser la publication publique.

1. *Tester → Test fermé* → **Créer un canal** (ou utilise « Alpha »).
2. **Testeurs** : crée une liste d'e-mails (adresses Gmail de 12+ personnes : famille, amis, camarades) — ou un Google Group dont tu donnes l'adresse.
3. **Créer une release** → envoie `upload/wollein-anglais-1.0.0.aab`.
   - Au premier envoi, accepte **Signature d'application Play** (Google garde la clé de distribution ; ta clé `englishpath-release.jks` devient la *clé d'importation*).
   - Notes de version : `Première version de Wollein Anglais.`
4. **Pays** : ajoute au moins ton pays → *Examiner la release* → **Lancer le déploiement**.
5. Une fois la release approuvée (quelques heures à quelques jours), copie le **lien d'inscription** (« Rejoindre sur le Web ») et envoie-le aux testeurs : chacun doit cliquer **Devenir testeur** puis installer l'app depuis le Play Store.
6. Les testeurs doivent **rester inscrits 14 jours**. Demande-leur d'ouvrir l'app de temps en temps et, si possible, de laisser un avis privé : Google regarde que le test est réel.

## Étape 6 — Passer en production
1. Après les 14 jours, le tableau de bord affiche **Demander l'accès à la production**.
2. Réponds au court questionnaire (comment tu as recruté les testeurs, ce que tu as appris, pourquoi l'app est prête).
3. Une fois l'accès accordé : *Production → Créer une release* → **Ajouter depuis la bibliothèque** (le même AAB) → pays → **Lancer le déploiement en production**.
4. Premier examen : généralement de quelques heures à 7 jours.

---

## Mettre à jour l'app plus tard
1. Dans `android/app/build.gradle`, augmente **`versionCode`** (1 → 2 → 3…) et ajuste `versionName` (`1.0.1`, `1.1.0`…).
2. Dans le dossier `english-app`, lance :
   ```
   npm run android:bundle
   ```
3. Envoie `android/app/build/outputs/bundle/release/app-release.aab` dans une nouvelle release (test fermé ou production).

## Régénérer le logo et les images
- Icônes (Android, favicon, icône 512) : `python scripts/make-icons.py`, puis `npx tauri icon branding/logo-1024.png` pour Windows.
- Image de présentation : `branding/feature-graphic.html` (ouvre-la dans un navigateur à 1024×500 et fais une capture).

## ⚠️ À sauvegarder absolument (hors de l'ordinateur)
- `android/englishpath-release.jks` et `android/keystore.properties` (mots de passe).
  Grâce à la signature d'application Play, une clé d'importation perdue peut être réinitialisée via le support Google, mais la procédure prend plusieurs jours : mieux vaut ne pas la perdre.
