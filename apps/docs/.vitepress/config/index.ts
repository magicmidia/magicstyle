import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type HeadConfig } from "vitepress";
import { COMPONENTS } from "../../catalog/components.ts";
import { THEMES } from "../theme/composables/themes.ts";
import {
  LOCALES,
  REPO_URL,
  SITE_URL,
  VERSION,
  head,
  localeFreePath,
  localizedUrl,
} from "./shared.ts";
import { SEARCH_TRANSLATIONS, localeConfig } from "./locale.ts";
import { demoPlugin } from "../plugins/demo.ts";
import { blocksPlugin } from "../content/blocks-page.ts";
import { searchHtml, searchSource } from "../content/search.ts";

const alias = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const REPO_ROOT = fileURLToPath(new URL("../../../../", import.meta.url));

/** Latest commit time (ms) touching any of the paths, or undefined outside git. */
const gitTimes = new Map<string, number | undefined>();
function lastCommit(paths: string[]): number | undefined {
  const key = paths.join("|");
  if (!gitTimes.has(key)) {
    try {
      const out = execFileSync("git", ["log", "-1", "--format=%at", "--", ...paths], {
        cwd: REPO_ROOT,
        encoding: "utf8",
      }).trim();
      gitTimes.set(key, out ? Number(out) * 1000 : undefined);
    } catch {
      gitTimes.set(key, undefined);
    }
  }
  return gitTimes.get(key);
}

/** `{components}` / `{themes}` in frontmatter text, filled from the sources. */
const COUNTS: Record<string, number> = { components: COMPONENTS.length, themes: THEMES.length };
const fillCounts = (text: string) =>
  text.replace(/\{(components|themes)\}/g, (match, key: string) => String(COUNTS[key] ?? match));

export default defineConfig({
  title: "Magic-Style",
  titleTemplate: ":title — Magic-Style",
  srcDir: "src",
  cleanUrls: true,
  lastUpdated: true,
  head: head as unknown as HeadConfig[],
  locales: {
    root: localeConfig("en-US", ""),
    pt: { ...localeConfig("pt-BR", "pt/"), link: "/pt/" },
    es: { ...localeConfig("es-ES", "es/"), link: "/es/" },
  },
  themeConfig: {
    logo: { src: "/logo.svg", alt: "" },
    siteTitle: "Magic-Style",
    socialLinks: [{ icon: "github", link: REPO_URL }],
    search: {
      provider: "local",
      options: {
        async _render(src, env, md) {
          const relativePath = String(env.relativePath ?? "");
          const html = await md.renderAsync(searchSource(relativePath, src), env);
          if (env.frontmatter?.search === false) return "";
          return searchHtml(relativePath, html);
        },
        miniSearch: { searchOptions: { boost: { title: 4, text: 2, titles: 1 } } },
        locales: {
          root: { translations: SEARCH_TRANSLATIONS["en-US"] },
          pt: { translations: SEARCH_TRANSLATIONS["pt-BR"] },
          es: { translations: SEARCH_TRANSLATIONS["es-ES"] },
        },
      },
    },
  },
  sitemap: { hostname: SITE_URL },
  markdown: {
    config(md) {
      md.use(blocksPlugin);
      // `{components}` / `{themes}` in page text, like in the frontmatter.
      md.core.ruler.before("normalize", "ms-counts", (state) => {
        state.src = fillCounts(state.src);
      });
      md.use(demoPlugin);
    },
  },
  buildEnd({ outDir }) {
    writeFileSync(
      join(outDir, "robots.txt"),
      `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
    );
  },
  transformPageData(pageData) {
    if (pageData.description) pageData.description = fillCounts(pageData.description);
    if (typeof pageData.frontmatter.description === "string") {
      pageData.frontmatter.description = fillCounts(pageData.frontmatter.description);
    }
    // Generated component pages: date the real sources, not the one-line route template.
    const slug = pageData.params?.slug as string | undefined;
    const entry =
      slug && pageData.relativePath.includes("components/")
        ? COMPONENTS.find((c) => c.slug === slug)
        : undefined;
    if (entry) {
      const updated = lastCommit([
        `apps/docs/demos/${entry.slug}`,
        `packages/vue/src/components/${entry.dir}`,
        `packages/css/src/components`,
      ]);
      if (updated) pageData.lastUpdated = updated;
    }
  },
  transformHead({ pageData }): HeadConfig[] {
    if (pageData.isNotFound) return [];
    const path = localeFreePath(pageData.relativePath);
    const tags: HeadConfig[] = LOCALES.map((locale) => [
      "link",
      { rel: "alternate", hreflang: locale.lang, href: localizedUrl(locale.prefix, path) },
    ]);
    tags.push(["link", { rel: "alternate", hreflang: "x-default", href: localizedUrl("", path) }]);
    const prefix =
      LOCALES.find((l) => l.prefix && pageData.relativePath.startsWith(l.prefix))?.prefix ?? "";
    const url = localizedUrl(prefix, path);
    const lang = LOCALES.find((l) => l.prefix === prefix)?.lang ?? "en-US";
    tags.push(["link", { rel: "canonical", href: url }]);
    tags.push(["meta", { property: "og:url", content: url }]);
    tags.push(["meta", { property: "og:locale", content: lang.replace("-", "_") }]);
    tags.push(["meta", { property: "og:title", content: pageData.title || "Magic-Style" }]);
    if (pageData.description) {
      tags.push(["meta", { property: "og:description", content: pageData.description }]);
    }
    return tags;
  },
  vite: {
    // MS_DOCS_HYDRATION_DEBUG=1 vitepress build: production build with detailed mismatch logs.
    define: {
      __MS_VERSION__: JSON.stringify(VERSION),
      // "Open in StackBlitz" installs @magic-style/* from npm: enable once published.
      __MS_PLAYGROUND__: JSON.stringify(process.env.MS_DOCS_PLAYGROUND === "1"),
      ...(process.env.MS_DOCS_HYDRATION_DEBUG
        ? { __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: "true" }
        : {}),
    },
    resolve: {
      dedupe: ["vue"],
      alias: {
        "@demos": alias("../../demos"),
        "@catalog": alias("../../catalog"),
        // fonts.css url()s: Vite resolves aliases, not bare package names, in CSS urls.
        "@fontsource-variable": alias("../../node_modules/@fontsource-variable"),
        "@fontsource": alias("../../node_modules/@fontsource"),
      },
    },
  },
});
