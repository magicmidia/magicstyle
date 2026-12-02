import type { MarkdownRenderer } from "vitepress";
import { BLOCKS } from "../../catalog/blocks.ts";
import { localeOf } from "../plugins/demo.ts";
import { demoMeta } from "./component-page.ts";
import type { Locale } from "../../catalog/types.ts";

const MARKER = "<!-- @blocks -->";

/** One section per block, with its title and description from demos/blocks/<slug>/meta.json. */
export function blocksMarkdown(locale: Locale): string {
  return BLOCKS.map(({ slug }) => {
    const demo = demoMeta(`blocks/${slug}`)?.demos[0];
    if (!demo) throw new Error(`[blocks] demos/blocks/${slug}/meta.json has no demo`);
    return [
      `## ${demo.title[locale]} {#${slug}}`,
      "",
      demo.description?.[locale] ?? "",
      "",
      `<Demo src="blocks/${slug}/${demo.file}" wide />`,
      "",
    ].join("\n");
  }).join("\n");
}

/** Expands `<!-- @blocks -->` in a page source before parsing (pages and search index). */
export function blocksPlugin(md: MarkdownRenderer): void {
  md.core.ruler.before("normalize", "ms-blocks", (state) => {
    if (!state.src.includes(MARKER)) return;
    const locale = localeOf(String(state.env.relativePath ?? "")) as Locale;
    state.src = state.src.replace(MARKER, blocksMarkdown(locale));
  });
}
