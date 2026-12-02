/**
 * Renders the static brand images in src/public (Open Graph card, PNG favicons) from
 * HTML/SVG with Chromium. Run after changing the logo or the tagline:
 *
 *   node scripts/brand-assets.ts
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright-core";

const PUBLIC = join(import.meta.dirname, "../src/public");
const logo = readFileSync(join(PUBLIC, "logo.svg"), "utf8");

const OG_HTML = `<!doctype html><html><body style="margin:0">
<div style="width:1200px;height:630px;box-sizing:border-box;padding:88px 96px;display:flex;flex-direction:column;justify-content:space-between;
  background:radial-gradient(1000px 500px at 85% 0%,#1e3a8a 0%,transparent 60%),#09090b;color:#fafafa;
  font-family:Inter,'Segoe UI',system-ui,sans-serif">
  <div style="display:flex;align-items:center;gap:24px">
    <div style="width:88px;height:88px">${logo.replace('width="32" height="32"', 'width="88" height="88"')}</div>
    <span style="font-size:52px;font-weight:700;letter-spacing:-0.02em">Magic-Style</span>
  </div>
  <div>
    <div style="font-size:68px;font-weight:700;line-height:1.08;letter-spacing:-0.03em;max-width:980px">
      Accessible Vue 3 components, ready for production.
    </div>
    <div style="margin-top:28px;font-size:30px;color:#a1a1aa">
      Live themes · DTCG tokens · SSR for Laravel + Inertia · pt-BR, en, es
    </div>
  </div>
</div></body></html>`;

const icon = (size: number) =>
  `<!doctype html><html><body style="margin:0;background:transparent">${logo.replace(
    'width="32" height="32"',
    `width="${size}" height="${size}"`,
  )}</body></html>`;

const browser = await chromium.launch(
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE }
    : {},
);
async function shot(
  html: string,
  width: number,
  height: number,
  file: string,
  transparent = false,
) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(html);
  writeFileSync(join(PUBLIC, file), await page.screenshot({ omitBackground: transparent }));
  await page.close();
  console.log(`[brand] ${file} ${width}x${height}`);
}
await shot(OG_HTML, 1200, 630, "og.png");
await shot(icon(32), 32, 32, "favicon-32.png", true);
await shot(icon(180), 180, 180, "apple-touch-icon.png");
await shot(icon(512), 512, 512, "icon-512.png", true);
await browser.close();
