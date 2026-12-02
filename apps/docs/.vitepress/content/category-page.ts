import { CATEGORIES } from "../../catalog/categories.ts";
import { COMPONENTS } from "../../catalog/components.ts";
import type { Category, Locale } from "../../catalog/types.ts";

const yaml = (text: string) => JSON.stringify(text);

/**
 * /components/category/<id>: one category's cards. With `forSearch`, the components are
 * also listed as plain markdown (the search index does not run Vue components).
 */
export function categoryPage(category: Category, locale: Locale, forSearch = false): string {
  const collator = new Intl.Collator(locale);
  const entries = COMPONENTS.filter((entry) => entry.category === category.id).sort((a, b) =>
    collator.compare(a.title[locale], b.title[locale]),
  );
  return [
    "---",
    `title: ${yaml(category.title[locale])}`,
    `description: ${yaml(category.description[locale])}`,
    "aside: false",
    "---",
    "",
    `# ${category.title[locale]}`,
    "",
    category.description[locale],
    "",
    `<ComponentIndex category="${category.id}" />`,
    "",
    ...(forSearch
      ? entries.map((entry) => `- ${entry.title[locale]}: ${entry.description[locale]}`)
      : []),
  ].join("\n");
}

export function categoryRoutes(locale: Locale) {
  return CATEGORIES.map((category) => ({
    params: { id: category.id },
    content: categoryPage(category, locale),
  }));
}
