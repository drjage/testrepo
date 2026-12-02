# EDITEUR AUTOMATIQUE

This folder is ready to use. Steps 2 (folders) and 5 (house rules) of the guide are done, and the video template is built and tested.

## What's inside

- `sources/`, `logos/`, `musique/`, `voix/`, `exports/`: the five working folders
- `CLAUDE.md`: your house rules, plus instructions that tell Claude how to use the template. Open it in Notepad and fill in the two values in brackets: brand colour and WhatsApp number.
- `studio/`: the video template (Remotion). It's vertical 1080×1920 with a logo intro, your scenes, French subtitles and a WhatsApp end screen. It exports MP4 H.264 for Facebook.
- `exports/demo.mp4`: a 19-second demo of the template, with example text
- `GUIDE - Full walkthrough.pdf`: the full step-by-step guide

## What's left

1. Unzip this folder to your Desktop, or to `C:\` if your Desktop syncs to OneDrive.
2. Fill in the two values in `CLAUDE.md`.
3. Install the Claude app (claude.ai/download) and Git for Windows (git-scm.com), if you haven't already.
4. In Claude, go to **Code**, then **Nouvelle session**, then **Choisir un dossier**, and pick this folder.
5. Paste:

   > Vérifie Node.js, Python, FFmpeg, Whisper et yt-dlp, et installe seulement ceux qui manquent. Ensuite, lance npm install dans studio/ et exporte la démo avec npm run demo pour vérifier que tout marche. Donne-moi les versions de chaque outil.

6. Close and reopen the Claude app, then open this folder again.
7. Put your clips in `sources/` and your logo in `logos/`, and give Claude your brief (step 6 of the guide). Claude uses the template in `studio/` automatically.

HyperFrames from the original plan isn't needed for this template. Ask Claude to install it only if you want to use it.

If you downloaded this folder from GitHub instead of the ZIP, it contains empty `.gitkeep` files that only keep the empty folders in the repository. You can delete them. Your clips, logo, music and exports are never uploaded to GitHub: the `.gitignore` file excludes them.
