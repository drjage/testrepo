# Crochet brand reels

A 26-second vertical reel (1080×1920) for Instagram, TikTok, Facebook and WhatsApp Status:
brand title → camera move over the clutch → turn-lock close-up → camera move over the frame bag →
kiss-lock close-up → both bags side by side → "Order on WhatsApp" end card.

## Change the brand details

Edit the `BRAND` block at the top of `studio/src/Reel.tsx` (name, WhatsApp number, Instagram handle).

## Images

The reel uses `studio/public/studio-clutch.jpg` and `studio/public/studio-frame-bag.jpg`: one image per bag,
each showing three views on a cream background. They are not stored on GitHub; copy them into `studio/public/`.
The view positions are listed in `VIEW` in `studio/src/Reel.tsx`.

## Render

```
cd studio
npm install
npm run studio   # preview in the browser
npm run reel     # export to out/reel.mp4
```

Font: Playfair Display (SIL Open Font License, see `studio/public/fonts/OFL-LICENSE.txt`).
