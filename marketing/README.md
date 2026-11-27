# Marketing assets

HTML templates rendered to PNG by Playwright (uses your installed Google Chrome). Each app version has its own folder of source screenshots and copy, so old campaigns stay reproducible.

```
marketing/
  templates/            layouts shared by every version (banner, poster, mockup)
  versions/<x.y.z>/
    screens/            dashboard.png, meal.png, progress.png, profile.png   (committed)
    copy.json           headline, subhead, CTA, pill numbers                 (committed)
    out/                rendered images                                      (gitignored)
```

```bash
pnpm gen:marketing                  # newest version that has all four screens
pnpm gen:marketing 1.1.0            # a specific version
pnpm gen:marketing 1.1.0 posters    # only targets whose path contains "posters"
```

## New version

1. `mkdir -p marketing/versions/<x.y.z>/screens` and copy the previous `copy.json` in.
2. Take the screenshots below and drop them into `screens/` with those exact names.
3. Update the pill numbers in `copy.json` so they match what the screenshots show.
4. `pnpm gen:marketing <x.y.z>`, check `out/`, commit `screens/` + `copy.json`.

## Shot list

Take them on a real iPhone (portrait, Mongolian UI, full battery + Wi-Fi so the status bar looks clean), from a demo account with good-looking data:

| File | Screen | Make it look good |
|------|--------|-------------------|
| `dashboard.png` | Home tab | 3–4 meals logged, ring ~80% full, green days in the week strip |
| `meal.png` | A meal page (`log/[id]`) | Appetizing photo (tsuivan, buuz, khuushuur), Жин / Тос / Уураг rows visible |
| `progress.png` | Progress tab | Weight journey trending toward the goal |
| `profile.png` | Profile tab | Realistic name and goal |

Demo data: use a separate demo account on the **dev** backend and fill the charts with the app repo's seed (`ALLOW_DEV_SEED=true` in dev Convex env):

```bash
npx convex run devSeed:seedChartData '{"clerkId":"<demo clerk id>","confirm":"seed-dev-chart-data","days":90}'
```

Then log the photo meals for today with the real camera flow.

## Outputs

| Output | Size | Use |
|--------|------|-----|
| `app-store/header-banner-5244x2950.png` | 16:9, no alpha | App Store universal creative (product page header + search) |
| `app-store/header-banner-safe-preview.png` | same | Banner with the crop zones drawn on, for checking only |
| `posters/feed-4x5-2160x2700.png` | 4:5 | Instagram / Facebook feed |
| `posters/story-9x16-2160x3840.png` | 9:16 | Stories / Reels / TikTok cover |
| `posters/print-a4-2480x3508.png` | A4 @ 300dpi | Print |
| `mockups/*-transparent.png` | transparent | Phone renders to drop into Canva / Figma |

Add a size or layout by adding an entry to `TARGETS` in `generate.mjs` or a new file in `templates/`.

## App Store header crop

On iPhone the product page shows only the middle of the 16:9 image (about x 1135–4094, y 0–1910). Apple's universal safe area is the rect at (1921, 660), 1402x962. All text must stay inside it, and phones / pills outside it are decoration that can be cut. Check `header-banner-safe-preview.png` and the App Store Connect product page preview before uploading.
