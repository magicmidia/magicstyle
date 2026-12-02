/**
 * JavaScript versions of the demos ("TS / JS" switch on demo code tabs): the localized
 * TypeScript source with types stripped and Prettier formatting, written to
 * .vitepress/generated/demo-js/<slug>/<File>.<locale>.vue.
 *
 * Demos whose script needs types at runtime (generic defineProps/defineEmits/defineModel,
 * withDefaults, generic components) are skipped: their JS would not be equivalent.
 *
 *   node scripts/gen-demo-js.ts
 */
import { mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { dirname, join, relative } from "node:path";
import { format } from "prettier";
import { demoSource } from "../.vitepress/plugins/demo-source.ts";

const ROOT = join(import.meta.dirname, "..");
const DEMOS = join(ROOT, "demos");
const OUT = join(ROOT, ".vitepress/generated/demo-js");
const LOCALES = ["en-US", "pt-BR", "es-ES"] as const;
const SCRIPT = /<script setup lang="ts">([\s\S]*?)<\/script>/;
/** Generic macros declare runtime props/emits from types: no JS equivalent by stripping. */
const NEEDS_TYPES = /\bdefine(Props|Emits|Model)\s*</;
/** TypeScript inside template expressions (`as` casts, `!` assertions) is not stripped. */
const TEMPLATE_TS = /\bas\s+[A-Za-z_{([]|[\w\])]!(?=[.)\],\s])/;

/** JS version of one localized SFC, or undefined when it has no TS script or needs types. */
export async function toJs(sfc: string): Promise<string | undefined> {
  const match = SCRIPT.exec(sfc);
  if (!match || NEEDS_TYPES.test(match[1]!) || /\bwithDefaults\b|\sgeneric="/.test(sfc)) {
    return undefined;
  }
  const template = sfc.slice(sfc.indexOf("<template>"));
  const expressions = [...template.matchAll(/\{\{([\s\S]*?)\}\}|[:@#][\w.:-]*="([^"]*)"/g)]
    .map((m) => m[1] ?? m[2] ?? "")
    .join("\n");
  if (TEMPLATE_TS.test(expressions)) return undefined;
  let js: string;
  try {
    // "strip" blanks the types out; Prettier then normalizes the spacing.
    js = stripTypeScriptTypes(match[1]!, { mode: "strip" });
  } catch {
    return undefined; // non-erasable TypeScript (enums, namespaces…)
  }
  const code = sfc.replace(match[0], `<script setup>\n${js}\n</script>`);
  return format(code, { parser: "vue", printWidth: 100 });
}

function vueFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return vueFiles(path);
    return name.endsWith(".vue") ? [path] : [];
  });
}

if (import.meta.main) {
  process.removeAllListeners("warning"); // stripTypeScriptTypes is flagged experimental
  rmSync(OUT, { recursive: true, force: true });
  let written = 0;
  let skipped = 0;
  for (const file of vueFiles(DEMOS)) {
    const id = relative(DEMOS, file).replace(/\.vue$/, "");
    for (const locale of LOCALES) {
      const js = await toJs(demoSource(file, locale));
      if (!js) {
        skipped++;
        continue;
      }
      const target = join(OUT, `${id}.${locale}.vue`);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, js);
      written++;
    }
  }
  console.log(`[gen-demo-js] ${written} JS demos, ${skipped} without a JS version`);
}
