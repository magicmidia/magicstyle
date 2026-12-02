import { COMPONENTS } from "../../catalog/components.ts";
import { keywordsOf } from "../../catalog/keywords.ts";
import type { Locale } from "../../catalog/types.ts";
import { localeOf } from "../plugins/demo.ts";
import { escapeHtml } from "./api-section.ts";
import { componentPage } from "./component-page.ts";
import { categoryPage } from "./category-page.ts";
import { CATEGORIES } from "../../catalog/categories.ts";

const COMPONENT_ROUTE = /^(?:(?:pt|es)\/)?components\/([\w-]+)\.md$/;
const CATEGORY_ROUTE = /^(?:(?:pt|es)\/)?components\/category\/([\w-]+)\.md$/;

/**
 * Markdown to index for a page. The local search reads page files from disk, so the
 * generated component routes (no file of their own) are rebuilt here.
 */
export function searchSource(relativePath: string, raw: string): string {
  const locale = localeOf(relativePath) as Locale;
  const slug = COMPONENT_ROUTE.exec(relativePath)?.[1];
  const entry = slug ? COMPONENTS.find((c) => c.slug === slug) : undefined;
  if (entry) return componentPage(entry, locale);
  const id = CATEGORY_ROUTE.exec(relativePath)?.[1];
  const category = id ? CATEGORIES.find((c) => c.id === id) : undefined;
  return category ? categoryPage(category, locale, true) : raw;
}

/**
 * Indexed HTML: without demo source code (it would bloat every index and match on
 * markup), plus the aliases ("modal", "combobox"…) in the first section.
 */
export function searchHtml(relativePath: string, rendered: string): string {
  const html = rendered.replace(/<template #code>[\s\S]*?<\/template>/g, "");
  const slug = COMPONENT_ROUTE.exec(relativePath)?.[1];
  const keywords = slug ? keywordsOf(slug) : [];
  if (keywords.length === 0) return html;
  const extra = `<p>${escapeHtml(keywords.join(" · "))}</p>`;
  const firstSection = html.indexOf("<h2");
  return firstSection === -1
    ? html + extra
    : html.slice(0, firstSection) + extra + html.slice(firstSection);
}
