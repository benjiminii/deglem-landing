import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, "out");
const SCREENS = ["dashboard", "macro", "progress", "profile"];

// noAlpha: App Store rejects PNGs with an alpha channel
const TARGETS = [
  { file: "app-store/header-banner-5244x2950.png", tpl: "header-banner", w: 5244, h: 2950, noAlpha: true },
  { file: "app-store/header-banner-safe-preview.png", tpl: "header-banner", w: 5244, h: 2950, query: "safe=1" },
  { file: "posters/feed-4x5-2160x2700.png", tpl: "poster", w: 2160, h: 2700, query: "layout=feed" },
  { file: "posters/story-9x16-2160x3840.png", tpl: "poster", w: 2160, h: 3840, query: "layout=story" },
  { file: "posters/print-a4-2480x3508.png", tpl: "poster", w: 2480, h: 3508, query: "layout=a4" },
  { file: "mockups/duo-transparent.png", tpl: "mockup", w: 2400, h: 2600, query: "duo=dashboard,macro", transparent: true },
  ...SCREENS.map((s) => ({
    file: `mockups/phone-${s}-transparent.png`, tpl: "mockup", w: 1300, h: 2600, query: `screen=${s}`, transparent: true,
  })),
];

const only = process.argv[2];
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ deviceScaleFactor: 1 });

for (const t of TARGETS.filter((t) => !only || t.file.includes(only))) {
  const out = path.join(OUT, t.file);
  await mkdir(path.dirname(out), { recursive: true });
  await page.setViewportSize({ width: t.w, height: t.h });
  const url = "file://" + path.join(DIR, "templates", `${t.tpl}.html`) + (t.query ? `?${t.query}` : "");
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out, omitBackground: !!t.transparent });
  if (t.noAlpha) {
    const jpg = out.replace(/\.png$/, ".tmp.jpg");
    execFileSync("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "100", out, "--out", jpg], { stdio: "ignore" });
    execFileSync("sips", ["-s", "format", "png", jpg, "--out", out], { stdio: "ignore" });
    execFileSync("rm", [jpg]);
  }
  console.log("wrote", path.relative(DIR, out));
}

await browser.close();
