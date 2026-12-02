/**
 * Validates demos/<slug>/: meta.json shape, referenced SFCs, strings.json key parity
 * and that every demo's displayed source renders in all 3 locales.
 * Usage: node scripts/check-demos.ts [slug ...]
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { demoSource } from "../.vitepress/plugins/demo-source.ts";
import { COMPONENTS } from "../catalog/components.ts";
import type { DemoMeta } from "../catalog/demo-meta.ts";

const LOCALES = ["pt-BR", "en-US", "es-ES"] as const;
const root = join(import.meta.dirname, "../demos");
const only = process.argv.slice(2);
const problems: string[] = [];
const slugs = new Set(COMPONENTS.map((c) => c.slug));

/** Blocks live in demos/blocks/<slug>/ and are not catalog components. */
export function blockSlugs(): string[] {
  const dir = join(root, "blocks");
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((d) => existsSync(join(dir, d, "meta.json")));
}

export function checkSlug(slug: string, options: { catalog?: boolean } = {}): string[] {
  const out: string[] = [];
  const dir = join(root, slug);
  if (options.catalog !== false && !slugs.has(slug)) out.push(`${slug}: not in catalog`);
  const metaFile = join(dir, "meta.json");
  if (!existsSync(metaFile)) return [...out, `${slug}: missing meta.json`];
  const meta = JSON.parse(readFileSync(metaFile, "utf8")) as DemoMeta;
  const localized = (value: unknown, where: string) => {
    for (const l of LOCALES) {
      const text = (value as Record<string, unknown> | undefined)?.[l];
      if (typeof text !== "string" || !text.trim()) out.push(`${slug}: ${where} missing ${l}`);
    }
  };
  if (meta.intro) localized(meta.intro, "intro");
  if (meta.a11y) localized(meta.a11y, "a11y");
  if (meta.features) {
    if (meta.features.length < 3 || meta.features.length > 6)
      out.push(`${slug}: features should have 3 to 6 items`);
    meta.features.forEach((feature, i) => localized(feature, `features[${i}]`));
  }
  for (const [i, row] of (meta.keyboard ?? []).entries()) {
    if (!Array.isArray(row.keys) || row.keys.length === 0 || row.keys.some((k) => !k.trim()))
      out.push(`${slug}: keyboard[${i}] has no keys`);
    localized(row.action, `keyboard[${i}].action`);
  }
  for (const related of meta.related ?? []) {
    if (!slugs.has(related) || related === slug) out.push(`${slug}: unknown related "${related}"`);
  }
  if (meta.anatomy !== undefined && !meta.anatomy.trim().startsWith("<"))
    out.push(`${slug}: anatomy should be a template snippet`);
  if (!Array.isArray(meta.demos) || meta.demos.length === 0) out.push(`${slug}: no demos`);
  const stringsFile = join(dir, "strings.json");
  if (existsSync(stringsFile)) {
    const strings = JSON.parse(readFileSync(stringsFile, "utf8")) as Record<
      string,
      Record<string, string>
    >;
    const keys = (l: string) =>
      Object.keys(strings[l] ?? {})
        .sort()
        .join(",");
    for (const l of LOCALES)
      if (keys(l) !== keys("pt-BR")) out.push(`${slug}: strings.json keys differ in ${l}`);
  }
  for (const demo of meta.demos ?? []) {
    localized(demo.title, `demo ${demo.file} title`);
    if (demo.description) localized(demo.description, `demo ${demo.file} description`);
    const file = join(dir, `${demo.file}.vue`);
    if (!existsSync(file)) {
      out.push(`${slug}: ${demo.file}.vue not found`);
      continue;
    }
    for (const l of LOCALES) {
      try {
        const code = demoSource(file, l);
        if (/\bt\.\w+/.test(code) || /useDemoStrings|strings\.json/.test(code)) {
          out.push(`${slug}/${demo.file}: displayed ${l} source still references strings`);
        }
      } catch (error) {
        out.push(`${slug}/${demo.file}: ${(error as Error).message}`);
      }
    }
  }
  // Layout scaffolding uses ms-u-* utilities: readers copy the code, so no inline layout.
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".vue"))) {
    const source = readFileSync(join(dir, f), "utf8");
    for (const [, style] of source.matchAll(/\sstyle="([^"]*)"/g)) {
      if (/(^|;)\s*(display|flex-wrap|align-items|justify-content|justify-items)\s*:/.test(style!))
        out.push(`${slug}/${f}: inline layout style "${style}" (use ms-u-* utilities)`);
    }
  }
  const listed = new Set((meta.demos ?? []).map((d) => `${d.file}.vue`));
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".vue"))) {
    if (!listed.has(f)) out.push(`${slug}: ${f} is not listed in meta.json`);
  }
  return out;
}

if (import.meta.main) {
  const targets =
    only.length > 0
      ? only
      : readdirSync(root).filter((d) => existsSync(join(root, d, "meta.json")));
  for (const slug of targets) problems.push(...checkSlug(slug));
  if (only.length === 0) {
    for (const block of blockSlugs())
      problems.push(...checkSlug(`blocks/${block}`, { catalog: false }));
  }
  if (problems.length > 0) {
    console.error(problems.join("\n"));
    process.exit(1);
  }
  console.log(`[check-demos] ${targets.length} component(s) OK`);
}
