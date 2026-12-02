import { onMounted, reactive, watch } from "vue";
import { THEMES } from "./themes.ts";

export interface SitePrefs {
  theme: string;
  density: "compact" | "comfortable" | "spacious";
  radius: "sharp" | "subtle" | "medium" | "rounded";
  contrast: "normal" | "high";
}

export const PREFS_KEY = "ms-docs-prefs";

/** Accepted values: anything else in storage (old versions, hand edits) is ignored. */
export const PREF_VALUES = {
  theme: THEMES.map((theme) => theme.name) as string[],
  density: ["compact", "comfortable", "spacious"],
  radius: ["sharp", "subtle", "medium", "rounded"],
  contrast: ["normal", "high"],
} satisfies Record<keyof SitePrefs, string[]>;

/** Keeps only known keys with accepted values. */
export function sanitizePrefs(value: unknown): Partial<SitePrefs> {
  if (value === null || typeof value !== "object") return {};
  const out: Record<string, string> = {};
  for (const [key, allowed] of Object.entries(PREF_VALUES)) {
    const candidate = (value as Record<string, unknown>)[key];
    if (typeof candidate === "string" && allowed.includes(candidate)) out[key] = candidate;
  }
  return out as Partial<SitePrefs>;
}
export const DEFAULT_PREFS: SitePrefs = {
  theme: "magic",
  density: "comfortable",
  radius: "medium",
  contrast: "normal",
};

// One shared store: SSR and the first client render use the defaults (no hydration
// mismatch); stored preferences are applied after mount (the head script avoids a flash).
const prefs = reactive<SitePrefs>({ ...DEFAULT_PREFS });
let loaded = false;

export function useSitePrefs(): SitePrefs {
  onMounted(() => {
    if (loaded) return;
    loaded = true;
    try {
      Object.assign(prefs, sanitizePrefs(JSON.parse(localStorage.getItem(PREFS_KEY) ?? "null")));
    } catch {
      /* storage unavailable: keep defaults */
    }
    watch(prefs, (value) => {
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(value));
      } catch {
        /* ignore */
      }
    });
  });
  return prefs;
}

export function resetSitePrefs(): void {
  Object.assign(prefs, DEFAULT_PREFS);
}

/** Inline <head> script: applies stored preferences before the first paint. */
export const NO_FLASH_SCRIPT = `(function(){try{var d=document.documentElement,p=JSON.parse(localStorage.getItem("${PREFS_KEY}")||"{}")||{},ok=${JSON.stringify(PREF_VALUES)},v=function(k){return ok[k].indexOf(p[k])>-1?p[k]:null};var a=localStorage.getItem("vitepress-theme-appearance");var dark=a==="dark"||((!a||a==="auto")&&matchMedia("(prefers-color-scheme: dark)").matches);d.setAttribute("data-ms-theme",v("theme")||"${DEFAULT_PREFS.theme}");d.setAttribute("data-ms-color-mode",dark?"dark":"light");d.setAttribute("data-ms-density",v("density")||"${DEFAULT_PREFS.density}");d.setAttribute("data-ms-radius",v("radius")||"${DEFAULT_PREFS.radius}");d.setAttribute("data-ms-contrast",v("contrast")||"${DEFAULT_PREFS.contrast}")}catch(e){}})();`;
