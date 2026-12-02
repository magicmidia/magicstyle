import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { NO_FLASH_SCRIPT } from "../theme/composables/useSitePrefs.ts";

/** Public site origin (sitemap, canonical, Open Graph). Set MS_DOCS_URL when deploying. */
export const SITE_URL = (process.env.MS_DOCS_URL ?? "https://magic-style.dev").replace(/\/+$/, "");
export const OG_IMAGE = `${SITE_URL}/og.png`;
export { REPO_URL } from "../theme/site.ts";

const vuePkg = JSON.parse(
  readFileSync(
    fileURLToPath(new URL("../../../../packages/vue/package.json", import.meta.url)),
    "utf8",
  ),
) as { version: string };
export const VERSION = vuePkg.version;

export const LOCALES = [
  { key: "root", prefix: "", lang: "en-US", label: "English" },
  { key: "pt", prefix: "pt/", lang: "pt-BR", label: "Português" },
  { key: "es", prefix: "es/", lang: "es-ES", label: "Español" },
] as const;

export type LocaleKey = (typeof LOCALES)[number]["key"];

export const head = [
  ["link", { rel: "icon", type: "image/svg+xml", href: "/logo.svg" }],
  ["link", { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" }],
  ["link", { rel: "apple-touch-icon", href: "/apple-touch-icon.png" }],
  ["link", { rel: "manifest", href: "/site.webmanifest" }],
  ["meta", { name: "theme-color", media: "(prefers-color-scheme: light)", content: "#ffffff" }],
  ["meta", { name: "theme-color", media: "(prefers-color-scheme: dark)", content: "#09090b" }],
  ["meta", { property: "og:type", content: "website" }],
  ["meta", { property: "og:site_name", content: "Magic-Style" }],
  ["meta", { property: "og:image", content: OG_IMAGE }],
  ["meta", { property: "og:image:width", content: "1200" }],
  ["meta", { property: "og:image:height", content: "630" }],
  ["meta", { name: "twitter:card", content: "summary_large_image" }],
  ["meta", { name: "twitter:image", content: OG_IMAGE }],
  ["script", {}, NO_FLASH_SCRIPT],
] as const;

/** Page path without its locale prefix, e.g. "pt/guide/theming.md" -> "guide/theming". */
export function localeFreePath(relativePath: string): string {
  const withoutPrefix = relativePath.replace(/^(pt|es)\//, "");
  return withoutPrefix.replace(/(^|\/)index\.md$/, "$1").replace(/\.md$/, "");
}

export function localizedUrl(prefix: string, path: string): string {
  return `${SITE_URL}/${prefix}${path}`.replace(/\/+$/, "/");
}
