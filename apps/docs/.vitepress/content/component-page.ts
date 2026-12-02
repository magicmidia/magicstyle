import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { COMPONENTS } from "../../catalog/components.ts";
import type { DemoMeta } from "../../catalog/demo-meta.ts";
import type { CatalogEntry, Locale } from "../../catalog/types.ts";
import { REPO_URL } from "../theme/site.ts";
import { apiSection, escapeHtml } from "./api-section.ts";
import { styleSection } from "./style-section.ts";
import { playgroundSpec } from "./playground-spec.ts";

const DEMOS = join(import.meta.dirname, "../../demos");

const HEADINGS: Record<
  Locale,
  {
    features: string;
    playground: string;
    anatomy: string;
    examples: string;
    api: string;
    a11y: string;
    apg: string;
    keyboard: string;
    keys: string;
    action: string;
    seeAlso: string;
    related: string;
    usedIn: string;
    feedback: string;
    feedbackLink: string;
  }
> = {
  "pt-BR": {
    features: "Recursos",
    playground: "Playground",
    anatomy: "Anatomia",
    examples: "Exemplos",
    api: "API",
    a11y: "Acessibilidade",
    apg: "Segue o padrão WAI-ARIA",
    keyboard: "Teclado",
    keys: "Teclas",
    action: "Ação",
    seeAlso: "Veja também",
    related: "Componentes relacionados",
    usedIn: "Usado nos blocks",
    feedback: "Algo faltando ou errado nesta página?",
    feedbackLink: "Sugira uma melhoria no GitHub",
  },
  "en-US": {
    features: "Features",
    playground: "Playground",
    anatomy: "Anatomy",
    examples: "Examples",
    api: "API",
    a11y: "Accessibility",
    apg: "Follows the WAI-ARIA pattern",
    keyboard: "Keyboard",
    keys: "Keys",
    action: "Action",
    seeAlso: "See also",
    related: "Related components",
    usedIn: "Used in blocks",
    feedback: "Something missing or wrong on this page?",
    feedbackLink: "Suggest an improvement on GitHub",
  },
  "es-ES": {
    features: "Características",
    playground: "Playground",
    anatomy: "Anatomía",
    examples: "Ejemplos",
    api: "API",
    a11y: "Accesibilidad",
    apg: "Sigue el patrón WAI-ARIA",
    keyboard: "Teclado",
    keys: "Teclas",
    action: "Acción",
    seeAlso: "Ver también",
    related: "Componentes relacionados",
    usedIn: "Usado en los bloques",
    feedback: "¿Falta algo o hay un error en esta página?",
    feedbackLink: "Sugiere una mejora en GitHub",
  },
};

const PREFIX: Record<Locale, string> = { "en-US": "/", "pt-BR": "/pt/", "es-ES": "/es/" };

export function demoMeta(slug: string): DemoMeta | undefined {
  const file = join(DEMOS, slug, "meta.json");
  return existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as DemoMeta) : undefined;
}

/** Block slug -> Ms* components its source uses. */
let blockUsage: Map<string, Set<string>> | undefined;
export function blocksUsing(components: string[]): string[] {
  if (!blockUsage) {
    blockUsage = new Map();
    const dir = join(DEMOS, "blocks");
    for (const slug of existsSync(dir) ? readdirSync(dir) : []) {
      const file = join(dir, slug, "Block.vue");
      if (!existsSync(file)) continue;
      const source = readFileSync(file, "utf8");
      blockUsage.set(slug, new Set([...source.matchAll(/\b(Ms[A-Z]\w+)\b/g)].map((m) => m[1]!)));
    }
  }
  return [...blockUsage]
    .filter(([, used]) => components.some((name) => used.has(name)))
    .map(([slug]) => slug)
    .sort();
}

const yaml = (text: string) => JSON.stringify(text);

/** Catalog APG ids -> https://www.w3.org/WAI/ARIA/apg/patterns/<path>/ */
const APG_PATH: Record<string, string> = { menu: "menubar" };

const kbd = (key: string) =>
  key
    .split("+")
    .map((part) => `<kbd>${escapeHtml(part)}</kbd>`)
    .join("+");

/** Full markdown for one component page in one locale (VitePress dynamic route content). */
export function componentPage(entry: CatalogEntry, locale: Locale): string {
  const h = HEADINGS[locale];
  const base = PREFIX[locale];
  const meta = demoMeta(entry.slug);
  const lines: string[] = [
    "---",
    `title: ${yaml(entry.title[locale])}`,
    `description: ${yaml(entry.description[locale])}`,
    `slug: ${entry.slug}`,
    "---",
    "",
    `# ${entry.title[locale]}`,
    "",
    entry.description[locale],
    "",
    `<ComponentHeader slug="${entry.slug}" />`,
    "",
  ];
  if (meta?.features?.length) {
    lines.push(
      `<ul class="docs-features" aria-label="${escapeHtml(h.features)}">`,
      ...meta.features.map((feature) => `<li>${escapeHtml(feature[locale])}</li>`),
      "</ul>",
      "",
    );
  }
  if (meta?.intro) lines.push(meta.intro[locale], "");
  const playground = playgroundSpec(entry.slug, locale);
  if (playground) {
    const spec = Buffer.from(JSON.stringify(playground), "utf8").toString("base64");
    lines.push(`## ${h.playground} {#playground}`, "", `<PropsPlayground spec="${spec}" />`, "");
  }
  if (meta?.anatomy) {
    lines.push(`### ${h.anatomy} {#anatomy}`, "", "```vue", meta.anatomy, "```", "");
  }
  if (meta && meta.demos.length > 0) {
    lines.push(`## ${h.examples}`, "");
    for (const demo of meta.demos) {
      lines.push(`### ${demo.title[locale]}`, "");
      if (demo.description) lines.push(demo.description[locale], "");
      lines.push(`<Demo src="${entry.slug}/${demo.file}" />`, "");
    }
  }
  lines.push(`## ${h.api}`, "");
  for (const name of entry.components) lines.push(apiSection(name, locale), "");
  lines.push(
    styleSection(entry, locale, `${base}tokens`, (path) => `${REPO_URL}/blob/main/${path}`),
  );
  if (entry.apg || meta?.a11y || meta?.keyboard?.length) {
    lines.push(`## ${h.a11y}`, "");
    if (entry.apg) {
      lines.push(
        `${h.apg}: [${entry.apg}](https://www.w3.org/WAI/ARIA/apg/patterns/${APG_PATH[entry.apg] ?? entry.apg}/).`,
        "",
      );
    }
    if (meta?.keyboard?.length) {
      lines.push(
        `### ${h.keyboard} {#keyboard}`,
        "",
        `<div class="docs-api__scroll" v-pre><table class="docs-api__table docs-keyboard"><thead><tr><th scope="col">${h.keys}</th><th scope="col">${h.action}</th></tr></thead><tbody>${meta.keyboard
          .map(
            (row) =>
              `<tr><td>${row.keys.map(kbd).join(" ")}</td><td>${escapeHtml(row.action[locale])}</td></tr>`,
          )
          .join("")}</tbody></table></div>`,
        "",
      );
    }
    if (meta?.a11y) lines.push(meta.a11y[locale], "");
  }
  const related = (meta?.related ?? [])
    .map((slug) => COMPONENTS.find((c) => c.slug === slug))
    .filter((c): c is CatalogEntry => c !== undefined);
  const blocks = blocksUsing(entry.components);
  if (related.length || blocks.length) {
    lines.push(`## ${h.seeAlso} {#see-also}`, "");
    if (related.length) {
      lines.push(
        `**${h.related}:** ${related.map((c) => `[${c.title[locale]}](${base}components/${c.slug})`).join(" · ")}`,
        "",
      );
    }
    if (blocks.length) {
      const title = (slug: string) => demoMeta(`blocks/${slug}`)?.demos[0]?.title[locale] ?? slug;
      lines.push(
        `**${h.usedIn}:** ${blocks.map((slug) => `[${title(slug)}](${base}blocks#${slug})`).join(" · ")}`,
        "",
      );
    }
  }
  const issue = `${REPO_URL}/issues/new?labels=docs&title=${encodeURIComponent(`[docs] ${entry.title["en-US"]}: `)}`;
  lines.push(
    `<p class="docs-feedback">${escapeHtml(h.feedback)} <a href="${issue}" target="_blank" rel="noopener noreferrer">${escapeHtml(h.feedbackLink)}</a></p>`,
    "",
  );
  return lines.join("\n");
}

export function componentRoutes(locale: Locale) {
  return COMPONENTS.map((entry) => ({
    params: { slug: entry.slug },
    content: componentPage(entry, locale),
  }));
}
