# Marketing assets

HTML templates rendered to PNG by Playwright (uses your installed Google Chrome).

```bash
pnpm gen:marketing            # render everything into marketing/out/
pnpm gen:marketing posters    # only targets whose path contains "posters"
```

| Output | Size | Use |
|--------|------|-----|
| `app-store/header-banner-5244x2950.png` | 16:9, no alpha | App Store universal creative (product page header + search) |
| `app-store/header-banner-safe-preview.png` | same | Banner with the crop zones drawn on, for checking only |
| `posters/feed-4x5-2160x2700.png` | 4:5 | Instagram / Facebook feed |
| `posters/story-9x16-2160x3840.png` | 9:16 | Stories / Reels / TikTok cover |
| `posters/print-a4-2480x3508.png` | A4 @ 300dpi | Print |
| `mockups/*-transparent.png` | transparent | Phone renders to drop into Canva / Figma |

## Changing things

- **Screens**: replace files in `public/screenshots/` (portrait iPhone screenshots, 750x1630 or larger at the same ratio). Larger screenshots sharpen print output.
- **Copy**: edit the `<h1>` / `.sub` text in `templates/poster.html` or `templates/header-banner.html`.
- **New size**: add an entry to `TARGETS` in `generate.mjs`.

## App Store header crop

On iPhone the product page shows only the middle of the 16:9 image (about x 1135–4094, y 0–1910). Apple's universal safe area is the rect at (1921, 660), 1402x962. All text must stay inside it, and phones / pills outside it are decoration that can be cut. Check `header-banner-safe-preview.png` and the App Store Connect product page preview before uploading.
