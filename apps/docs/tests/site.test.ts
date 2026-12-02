import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BLOCKS } from "../catalog/blocks.ts";
import { setupCode } from "../.vitepress/theme/landing/snippets.ts";
import {
  DEFAULT_PREFS,
  NO_FLASH_SCRIPT,
  sanitizePrefs,
} from "../.vitepress/theme/composables/useSitePrefs.ts";
import { apiSection, escapeHtml } from "../.vitepress/content/api-section.ts";
import { blocksMarkdown } from "../.vitepress/content/blocks-page.ts";
import { searchHtml, searchSource } from "../.vitepress/content/search.ts";
import { COMPONENTS } from "../catalog/components.ts";
import { keywordsOf } from "../catalog/keywords.ts";

describe("landing snippets", () => {
  it.each(["en-US", "pt-BR", "es-ES"])("register the page locale (%s)", (locale) => {
    const code = setupCode(locale);
    expect(code.vite).toContain(`createMsI18n({ locale: "${locale}" })`);
    expect(code.css).toContain(`lang="${locale}"`);
    expect(code.css).toContain('data-ms-theme="magic"');
  });
});

describe("site preferences", () => {
  it("keeps only known keys with accepted values", () => {
    expect(
      sanitizePrefs({ theme: "nord", density: "huge", radius: "rounded", extra: "x" }),
    ).toEqual({ theme: "nord", radius: "rounded" });
    expect(sanitizePrefs("nope")).toEqual({});
    expect(sanitizePrefs(null)).toEqual({});
  });

  it("validates stored values in the head script too", () => {
    expect(NO_FLASH_SCRIPT).toContain('"theme":["magic"');
    expect(NO_FLASH_SCRIPT).toContain(`||"${DEFAULT_PREFS.theme}"`);
    expect(() => new Function(NO_FLASH_SCRIPT)).not.toThrow();
  });
});

describe("API section", () => {
  it("escapes HTML and Vue interpolation", () => {
    expect(escapeHtml('<a b="{{ x }}">')).toBe(
      "&lt;a b=&quot;&#123;&#123; x &#125;&#125;&quot;&gt;",
    );
  });

  it("renders searchable headings and tables in the page language", () => {
    const pt = apiSection("MsButton", "pt-BR");
    expect(pt).toContain("### `MsButton` {#api-msbutton}");
    expect(pt).toContain("#### Props {#api-msbutton-props}");
    expect(pt).toContain('<th scope="col">Padrão</th>');
    expect(pt).toContain("v-pre");
  });

  it("marks deprecated props", () => {
    expect(apiSection("MsIconButton", "en-US")).toContain(
      '<del><code class="docs-api__name">ariaLabel</code></del>',
    );
  });
});

describe("blocks page", () => {
  it("lists every block folder", () => {
    const dirs = readdirSync(join(import.meta.dirname, "../demos/blocks")).sort();
    expect(BLOCKS.map((block) => block.slug).sort()).toEqual(dirs);
  });

  it("takes titles and descriptions from meta.json in each language", () => {
    expect(blocksMarkdown("es-ES")).toContain("## Inicio de sesión {#login}");
    expect(blocksMarkdown("en-US")).toContain('<Demo src="blocks/login/Block" wide />');
  });
});

describe("search", () => {
  it("indexes generated component pages", () => {
    expect(searchSource("pt/components/dialog.md", "")).toContain("# Diálogo");
    expect(searchSource("guide/theming.md", "# Theming")).toBe("# Theming");
  });

  it("drops demo code and adds the aliases to the first section", () => {
    const html = searchHtml(
      "components/dialog.md",
      '<h1>Dialog</h1><Demo><template #code><pre>MsDialog</pre></template></Demo><h2 id="api">API</h2>',
    );
    expect(html).not.toContain("<pre>");
    expect(html.indexOf("modal")).toBeLessThan(html.indexOf("<h2"));
  });

  it("has aliases for every component", () => {
    for (const entry of COMPONENTS)
      expect(keywordsOf(entry.slug).length, entry.slug).toBeGreaterThanOrEqual(3);
  });
});
