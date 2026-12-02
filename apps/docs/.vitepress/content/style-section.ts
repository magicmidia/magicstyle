import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { CatalogEntry, Locale } from "../../catalog/types.ts";
import { escapeHtml } from "./api-section.ts";

const CSS_COMPONENTS = join(import.meta.dirname, "../../../../packages/css/src/components");

/** What @magic-style/css exposes for one component, read from its stylesheet. */
export interface StyleInfo {
  file: string;
  classes: string[];
  /** data-* attribute -> values seen in selectors (empty: presence only). */
  attributes: Record<string, string[]>;
  /** Component custom properties (`--ms-<component>-*`) and their default values. */
  variables: { name: string; value: string }[];
  /** Theme tokens read with var(--ms-…) that the stylesheet does not define. */
  tokens: string[];
}

const kebab = (name: string) => name.replace(/(?<!^)([A-Z])/g, "-$1").toLowerCase();

/** Stylesheet of a catalog entry: packages/css/src/components/<kebab(dir)>.css. */
export function styleFile(entry: Pick<CatalogEntry, "dir">): string | undefined {
  const file = join(CSS_COMPONENTS, `${kebab(entry.dir.replace(/^Ms/, ""))}.css`);
  return existsSync(file) ? file : undefined;
}

export function parseStyles(css: string, file: string): StyleInfo {
  const source = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const selectors = [...source.matchAll(/([^{}]+)\{/g)].map((match) => match[1]!);
  const classes = new Set<string>();
  const attributes = new Map<string, Set<string>>();
  for (const selector of selectors) {
    if (selector.trim().startsWith("@")) continue;
    for (const [, name] of selector.matchAll(/\.(ms-[\w-]+)/g)) classes.add(name!);
    for (const [, attr, value] of selector.matchAll(/\[(data-[\w-]+)(?:[~|^$*]?="([^"]*)")?\]/g)) {
      if (attr!.startsWith("data-ms-")) continue; // theme/provider attributes, not per component
      const values = attributes.get(attr!) ?? new Set<string>();
      if (value !== undefined) values.add(value);
      attributes.set(attr!, values);
    }
  }
  const defined = new Map<string, string>();
  for (const [, name, value] of source.matchAll(/(--ms-[\w-]+)\s*:\s*([^;{}]+);/g)) {
    if (!defined.has(name!)) defined.set(name!, value!.trim().replace(/\s+/g, " "));
  }
  const used = new Set([...source.matchAll(/var\((--ms-[\w-]+)/g)].map((match) => match[1]!));
  // Private (`--_ms-*`) variables never appear: the regexes only match `--ms-`.
  const generic =
    /^--ms-(tone|color|space|radius|typography|font|motion|elevation|focus|control|border|z|depth|density|shadow|transition|duration|opacity)\b/;
  // [data-tone] selectors match any tone (tone engine): list the accepted ones.
  if (attributes.has("data-tone")) {
    attributes.set(
      "data-tone",
      new Set([
        "primary",
        "secondary",
        "accent",
        "neutral",
        "info",
        "success",
        "warning",
        "danger",
      ]),
    );
  }
  return {
    file,
    classes: [...classes].sort(),
    attributes: Object.fromEntries(
      [...attributes].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => [k, [...v].sort()]),
    ),
    variables: [...defined]
      .filter(([name]) => !generic.test(name))
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => a.name.localeCompare(b.name)),
    tokens: [...used].filter((name) => !defined.has(name)).sort(),
  };
}

export function styleInfo(entry: Pick<CatalogEntry, "dir">): StyleInfo | undefined {
  const file = styleFile(entry);
  return file ? parseStyles(readFileSync(file, "utf8"), file) : undefined;
}

const COPY: Record<
  Locale,
  {
    title: string;
    intro: string;
    classes: string;
    attributes: string;
    attribute: string;
    values: string;
    presence: string;
    variables: string;
    variable: string;
    value: string;
    tokens: string;
    source: string;
  }
> = {
  "en-US": {
    title: "Styling",
    intro:
      "Without Vue, `@magic-style/css` styles the same markup: use these classes and data attributes (in HTML, Blade or any framework). Override the component variables, or the theme tokens it reads, to restyle it.",
    classes: "Classes",
    attributes: "Data attributes",
    attribute: "Attribute",
    values: "Values",
    presence: "present / absent",
    variables: "Component variables",
    variable: "Variable",
    value: "Default",
    tokens: "Theme tokens used",
    source: "Stylesheet",
  },
  "pt-BR": {
    title: "Estilo",
    intro:
      "Sem Vue, o `@magic-style/css` estiliza a mesma marcação: use estas classes e atributos data (em HTML, Blade ou qualquer framework). Para mudar o visual, sobrescreva as variáveis do componente ou os tokens do tema que ele lê.",
    classes: "Classes",
    attributes: "Atributos data",
    attribute: "Atributo",
    values: "Valores",
    presence: "presente / ausente",
    variables: "Variáveis do componente",
    variable: "Variável",
    value: "Padrão",
    tokens: "Tokens do tema usados",
    source: "Folha de estilo",
  },
  "es-ES": {
    title: "Estilos",
    intro:
      "Sin Vue, `@magic-style/css` estiliza el mismo marcado: usa estas clases y atributos data (en HTML, Blade o cualquier framework). Para cambiar el aspecto, sobrescribe las variables del componente o los tokens del tema que lee.",
    classes: "Clases",
    attributes: "Atributos data",
    attribute: "Atributo",
    values: "Valores",
    presence: "presente / ausente",
    variables: "Variables del componente",
    variable: "Variable",
    value: "Valor por defecto",
    tokens: "Tokens del tema usados",
    source: "Hoja de estilos",
  },
};

const chips = (items: string[]) =>
  `<p class="docs-style__chips" v-pre>${items.map((item) => `<code>${escapeHtml(item)}</code>`).join(" ")}</p>`;

/** "Styling" section of a component page (markdown + static HTML, indexed by search). */
export function styleSection(
  entry: Pick<CatalogEntry, "dir" | "slug">,
  locale: Locale,
  tokensHref: string,
  repoFile: (path: string) => string,
): string {
  const info = styleInfo(entry);
  if (!info) return "";
  const c = COPY[locale];
  const out = [`## ${c.title} {#styling}`, "", c.intro, ""];
  if (info.classes.length)
    out.push(`### ${c.classes} {#styling-classes}`, "", chips(info.classes), "");
  const attributes = Object.entries(info.attributes);
  if (attributes.length) {
    out.push(
      `### ${c.attributes} {#styling-attributes}`,
      "",
      `<div class="docs-api__scroll" v-pre><table class="docs-api__table"><thead><tr><th scope="col">${c.attribute}</th><th scope="col">${c.values}</th></tr></thead><tbody>${attributes
        .map(
          ([attr, values]) =>
            `<tr><td><code class="docs-api__name">${escapeHtml(attr)}</code></td><td>${
              values.length
                ? values
                    .map((v) => `<code class="docs-api__type">${escapeHtml(v)}</code>`)
                    .join(" ")
                : escapeHtml(c.presence)
            }</td></tr>`,
        )
        .join("")}</tbody></table></div>`,
      "",
    );
  }
  if (info.variables.length) {
    out.push(
      `### ${c.variables} {#styling-variables}`,
      "",
      `<div class="docs-api__scroll" v-pre><table class="docs-api__table"><thead><tr><th scope="col">${c.variable}</th><th scope="col">${c.value}</th></tr></thead><tbody>${info.variables
        .map(
          (v) =>
            `<tr><td><code class="docs-api__name">${escapeHtml(v.name)}</code></td><td><code class="docs-api__type">${escapeHtml(v.value)}</code></td></tr>`,
        )
        .join("")}</tbody></table></div>`,
      "",
    );
  }
  if (info.tokens.length) {
    out.push(`### ${c.tokens} {#styling-tokens}`, "", chips(info.tokens), "");
    out.push(`[${c.tokens} →](${tokensHref})`, "");
  }
  const relative = info.file.slice(info.file.indexOf("packages/"));
  out.push(`${c.source}: [\`${relative}\`](${repoFile(relative)})`, "");
  return out.join("\n");
}
