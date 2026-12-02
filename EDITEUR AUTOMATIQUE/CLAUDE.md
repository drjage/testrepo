# Éditeur automatique : règles maison

Ces règles s'appliquent à chaque vidéo créée dans ce dossier.

## À compléter avant la première vidéo

- Couleur principale : **[CODE COULEUR, par ex. #1F5FAE]**
- Numéro WhatsApp de l'hôpital : **[NUMÉRO WHATSAPP]**

Si l'une de ces lignes contient encore des crochets, demande-moi la valeur avant de créer une vidéo. N'invente jamais un numéro.

## Format

- Vidéo verticale 1080×1920.
- Export final : MP4 H.264, optimisé pour Facebook, enregistré dans `exports/`.

## Identité visuelle

- Couleurs : bleu, avec la couleur principale ci-dessus.
- Logo : le fichier présent dans `logos/`, en intro et en fin de vidéo.

## Texte et sous-titres

- Sous-titres en français, générés avec Whisper.
- Avant l'export, signale-moi les noms propres à vérifier (par ex. « Moudjo »).

## Fin de chaque vidéo

- Afficher le numéro WhatsApp de l'hôpital (voir plus haut).

## Dossiers

| Dossier | Contenu |
|---|---|
| `sources/` | Clips et photos bruts. Ne jamais les modifier ni les supprimer. |
| `logos/` | Logo de l'hôpital et graphismes |
| `musique/` | Musique de fond, libre de droits uniquement |
| `voix/` | Échantillon de voix (`ma_voix.wav`) |
| `exports/` | Vidéos terminées |

## Modèle vidéo (`studio/`)

Un modèle Remotion prêt à l'emploi et testé se trouve dans `studio/`. Utilise-le pour chaque vidéo au lieu de créer un nouveau projet. Ne modifie `studio/src/` que si je demande un changement de mise en page.

- Première fois : dans `studio/`, lance `npm install`.
- Structure fixe : intro 3 s (logo, titre), puis les scènes, puis la fin 4 s (numéro WhatsApp). Durée totale = 7 s + durée des scènes.
- Pour chaque vidéo :
  1. Copie les fichiers utilisés (clips, photos, logo, musique) depuis `sources/`, `logos/` et `musique/` vers `studio/public/`. Ne déplace jamais les originaux.
  2. Crée `studio/videos/<nom>.json` sur le modèle de `studio/videos/demo.json`. Tous les champs sont décrits dans `studio/src/types.ts`. Mets-y la couleur et le numéro WhatsApp indiqués plus haut.
  3. Pour couper le début d'un clip, utilise `debutClip` (en secondes). Pour garder le son d'un clip, mets `"son": true`.
  4. Sous-titres : transcris avec Whisper (langue `fr`, modèle `small` si c'est trop lent), puis convertis les segments en `sousTitres`. Les temps comptent depuis le début de la vidéo finale : ajoute 3 s pour l'intro, plus le début de la scène, moins `debutClip`.
  5. Aperçu : `npx remotion studio --props=videos/<nom>.json`, composition « Promo ».
  6. Export : `npx remotion render Promo ../exports/<nom>.mp4 --props=videos/<nom>.json`.
- La composition « Demo » ne sert qu'à montrer le modèle. Ne l'exporte pas comme vraie vidéo.

## Méthode de travail

- Toujours me montrer un aperçu avant l'export.
- Si un clip montre un patient, un nouveau-né ou un écran avec des informations médicales, signale-le-moi avant de l'utiliser.
- Demande-moi avant d'installer un nouvel outil.
