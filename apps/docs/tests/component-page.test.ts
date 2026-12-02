import { describe, expect, it } from "vitest";
import { COMPONENTS } from "../catalog/components.ts";
import { PLAYGROUNDS } from "../catalog/playground.ts";
import { componentPage, demoMeta, blocksUsing } from "../.vitepress/content/component-page.ts";
import { parseStyles, styleInfo } from "../.vitepress/content/style-section.ts";
import { playgroundSpec } from "../.vitepress/content/playground-spec.ts";
import { toJs } from "../scripts/gen-demo-js.ts";

describe("styling section", () => {
  it("reads classes, data attributes, component variables and tokens", () => {
    const info = parseStyles(
      `/* note */
.ms-chip { --ms-chip-gap: 4px; color: var(--ms-color-text-primary); gap: var(--ms-chip-gap); }
.ms-chip[data-size="sm"], .ms-chip[data-tone] .ms-chip__dot { --_ms-x: 1px; }
:where([data-ms-theme]) .ms-chip[data-pill] {}`,
      "chip.css",
    );
    expect(info.classes).toEqual(["ms-chip", "ms-chip__dot"]);
    expect(info.attributes["data-size"]).toEqual(["sm"]);
    expect(info.attributes["data-pill"]).toEqual([]);
    expect(info.attributes["data-tone"]).toContain("danger");
    expect(info.attributes["data-ms-theme"]).toBeUndefined();
    expect(info.variables).toEqual([{ name: "--ms-chip-gap", value: "4px" }]);
    expect(info.tokens).toEqual(["--ms-color-text-primary"]);
  });

  it("exists for every component with a stylesheet", () => {
    const withCss = COMPONENTS.filter((entry) => styleInfo(entry));
    expect(withCss.length).toBeGreaterThan(85);
    for (const entry of withCss) {
      expect(componentPage(entry, "en-US"), entry.slug).toContain("## Styling {#styling}");
    }
  });
});

describe("accessibility content", () => {
  // APG patterns with keyboard interaction (alert and breadcrumb have none).
  const interactive = COMPONENTS.filter(
    (entry) => entry.apg && !["alert", "breadcrumb"].includes(entry.apg),
  );
  it.each(interactive.map((entry) => entry.slug))(
    "%s (WAI-ARIA pattern) has a keyboard table",
    (slug) => {
      expect(demoMeta(slug)?.keyboard?.length, slug).toBeGreaterThan(0);
    },
  );

  it("every component has accessibility notes and highlights", () => {
    for (const entry of COMPONENTS) {
      const meta = demoMeta(entry.slug);
      expect(meta?.a11y, `${entry.slug} a11y`).toBeTruthy();
      expect(meta?.features?.length, `${entry.slug} features`).toBeGreaterThanOrEqual(3);
    }
  });

  it("renders keys as <kbd> in a table", () => {
    const tabs = COMPONENTS.find((entry) => entry.slug === "tabs")!;
    const page = componentPage(tabs, "es-ES");
    expect(page).toContain("### Teclado {#keyboard}");
    expect(page).toMatch(/<kbd>→<\/kbd>|<kbd>←<\/kbd>/);
  });
});

describe("see also", () => {
  it("finds the blocks that use a component", () => {
    expect(blocksUsing(["MsTabs"])).toContain("settings");
  });
});

describe("props playground", () => {
  it.each(Object.keys(PLAYGROUNDS))("%s controls exist in the API", (slug) => {
    const spec = playgroundSpec(slug, "pt-BR")!;
    expect(spec.controls.length).toBeGreaterThan(0);
    for (const control of spec.controls) {
      if (control.kind === "select") expect(control.options!.length).toBeGreaterThan(1);
    }
  });
});

describe("JS demos", () => {
  it("strips script types and keeps the template", async () => {
    const js = await toJs(
      '<script setup lang="ts">\nimport { ref } from "vue";\nconst open = ref<boolean>(false);\n</script>\n\n<template>\n  <button @click="open = !open">Toggle</button>\n</template>\n',
    );
    expect(js).toContain("<script setup>");
    expect(js).toContain("const open = ref(false);");
    expect(js).toContain('@click="open = !open"');
  });

  it("skips demos that need types at runtime or in the template", async () => {
    expect(
      await toJs(
        '<script setup lang="ts">\ndefineProps<{ a: string }>();\n</script>\n<template><i /></template>',
      ),
    ).toBeUndefined();
    expect(
      await toJs(
        '<script setup lang="ts">\nconst a = 1;\n</script>\n<template><i :x="a as number" /></template>',
      ),
    ).toBeUndefined();
  });
});
