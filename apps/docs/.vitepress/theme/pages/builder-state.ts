/**
 * Theme generator state: what the controls edit, how it becomes a Magic-Style theme
 * definition, how it travels in a share link, and the contrast auto-fix.
 * Pure functions (no DOM): unit-tested in tests/tools.test.ts.
 */
import type { MsThemeContrastIssue, MsThemeDefinition, MsThemeValues } from "@magic-style/vue";
import { contentFor, parseColor, shiftLightness, toHex } from "./color-tools.ts";

export const ROLES = [
  "primary",
  "secondary",
  "accent",
  "neutral",
  "info",
  "success",
  "warning",
  "danger",
] as const;
export type Role = (typeof ROLES)[number];
export type Mode = "light" | "dark";

export const TINTS = {
  base: null,
  slate: { hue: 255, chroma: 0.012 },
  zinc: { hue: 285, chroma: 0.005 },
  stone: { hue: 60, chroma: 0.007 },
  sage: { hue: 150, chroma: 0.01 },
} as const;
export type Tint = keyof typeof TINTS;

export const RADII = {
  none: { selector: "0px", field: "0px", box: "0px" },
  sm: { selector: "2px", field: "4px", box: "6px" },
  md: { selector: "4px", field: "6px", box: "8px" },
  lg: { selector: "6px", field: "10px", box: "14px" },
  xl: { selector: "8px", field: "12px", box: "18px" },
} as const;
export type Radius = keyof typeof RADII;

/** Font stacks offered by the generator ("base" keeps the base theme's). */
export const FONTS = {
  sans: {
    base: null,
    system: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    inter: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif",
    geist: "Geist, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif",
    plex: "IBM Plex Sans, Segoe UI, system-ui, sans-serif",
    roboto: "Roboto, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
  },
  mono: {
    base: null,
    plex: "IBM Plex Mono, Cascadia Mono, ui-monospace, monospace",
    system: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  },
  display: {
    base: null,
    "space-grotesk": "Space Grotesk, Segoe UI, system-ui, sans-serif",
    inter: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif",
    geist: "Geist, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif",
  },
} as const;

export interface BuilderState {
  name: string;
  base: string;
  tint: Tint;
  /** Hex fills per mode; a missing role keeps the base theme's color. */
  colors: Record<Mode, Partial<Record<Role, string>>>;
  radius: Radius;
  /** Buttons and controls: same radius as fields, or pill-shaped. */
  control: "field" | "pill";
  borderWidth: "1px" | "2px";
  depth: "0" | "0.6" | "1" | "1.5";
  fonts: {
    sans: keyof typeof FONTS.sans;
    mono: keyof typeof FONTS.mono;
    display: keyof typeof FONTS.display;
  };
}

export interface BaseTheme {
  name: string;
  shared: Record<string, string>;
  light: Record<string, string>;
  dark: Record<string, string>;
}

export const DEFAULT_STATE: BuilderState = {
  name: "acme",
  base: "magic",
  tint: "base",
  colors: { light: { primary: "#2563eb" }, dark: { primary: "#60a5fa" } },
  radius: "md",
  control: "field",
  borderWidth: "1px",
  depth: "1",
  fonts: { sans: "base", mono: "base", display: "base" },
};

export const cloneState = (state: BuilderState): BuilderState =>
  JSON.parse(JSON.stringify(state)) as BuilderState;

export const themeName = (name: string) =>
  name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-") || "custom";

/** Re-tints the base theme's neutral surfaces, keeping their lightness. */
function tinted(values: Record<string, string>, tint: Tint): Record<string, string> {
  const spec = TINTS[tint];
  if (!spec) return {};
  const out: Record<string, string> = {};
  for (const key of [
    "color-base-100",
    "color-base-200",
    "color-base-300",
    "color-base-content",
    "color-base-raised",
  ]) {
    const color = values[key] ? parseColor(values[key]) : null;
    if (color) out[key] = `oklch(${color.l.toFixed(4)} ${spec.chroma} ${spec.hue})`;
  }
  return out;
}

/** The fill a role has in a mode: the override, or the base theme's as hex. */
export function roleColor(state: BuilderState, base: BaseTheme, mode: Mode, role: Role): string {
  return state.colors[mode][role] ?? toHex(base[mode][`color-${role}`] ?? "") ?? "#808080";
}

export function toDefinition(state: BuilderState, base: BaseTheme): MsThemeDefinition {
  const radius = RADII[state.radius];
  const shared: Record<string, string> = {
    "radius-selector": radius.selector,
    "radius-field": radius.field,
    "radius-box": radius.box,
    "border-width": state.borderWidth,
    depth: state.depth,
  };
  if (state.control === "pill") shared["radius-control"] = "9999px";
  for (const slot of ["sans", "mono", "display"] as const) {
    const stack = (FONTS[slot] as Record<string, string | null>)[state.fonts[slot]];
    if (stack) shared[`font-${slot}`] = stack;
  }
  const mode = (m: Mode): Record<string, string> => {
    const out: Record<string, string> = { ...tinted(base[m], state.tint) };
    for (const role of ROLES) {
      const fill = state.colors[m][role];
      if (!fill) continue;
      out[`color-${role}`] = fill;
      out[`color-${role}-content`] = contentFor(fill);
    }
    return out;
  };
  return {
    name: themeName(state.name),
    extends: state.base,
    shared: shared as MsThemeValues,
    light: mode("light") as MsThemeValues,
    dark: mode("dark") as MsThemeValues,
  } as MsThemeDefinition;
}

// --- share links ---------------------------------------------------------------------

const b64url = {
  encode: (text: string) =>
    btoa(String.fromCharCode(...new TextEncoder().encode(text)))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, ""),
  decode: (text: string) =>
    new TextDecoder().decode(
      Uint8Array.from(atob(text.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)),
    ),
};

export const encodeState = (state: BuilderState) => b64url.encode(JSON.stringify(state));

const HEX = /^#[0-9a-f]{6}$/i;
const oneOf = <T extends string>(value: unknown, allowed: readonly T[], fallback: T): T =>
  allowed.includes(value as T) ? (value as T) : fallback;

/** Parses and validates a share-link payload (unknown fields and bad values are dropped). */
export function decodeState(text: string, themes: readonly string[]): BuilderState | null {
  let raw: Partial<BuilderState>;
  try {
    raw = JSON.parse(b64url.decode(text)) as Partial<BuilderState>;
  } catch {
    return null;
  }
  if (!raw || typeof raw !== "object") return null;
  const d = DEFAULT_STATE;
  const colors = (mode: Mode) =>
    Object.fromEntries(
      ROLES.flatMap((role) => {
        const value = raw.colors?.[mode]?.[role];
        return typeof value === "string" && HEX.test(value) ? [[role, value.toLowerCase()]] : [];
      }),
    );
  return {
    name: typeof raw.name === "string" ? raw.name.slice(0, 40) : d.name,
    base: oneOf(raw.base, themes, d.base),
    tint: oneOf(raw.tint, Object.keys(TINTS) as Tint[], d.tint),
    colors: { light: colors("light"), dark: colors("dark") },
    radius: oneOf(raw.radius, Object.keys(RADII) as Radius[], d.radius),
    control: oneOf(raw.control, ["field", "pill"] as const, d.control),
    borderWidth: oneOf(raw.borderWidth, ["1px", "2px"] as const, d.borderWidth),
    depth: oneOf(raw.depth, ["0", "0.6", "1", "1.5"] as const, d.depth),
    fonts: {
      sans: oneOf(raw.fonts?.sans, Object.keys(FONTS.sans) as (keyof typeof FONTS.sans)[], "base"),
      mono: oneOf(raw.fonts?.mono, Object.keys(FONTS.mono) as (keyof typeof FONTS.mono)[], "base"),
      display: oneOf(
        raw.fonts?.display,
        Object.keys(FONTS.display) as (keyof typeof FONTS.display)[],
        "base",
      ),
    },
  };
}

// --- import ----------------------------------------------------------------------------

/**
 * Builder state from a pasted theme: a definition as JSON (the TS export without
 * `defineMsTheme`, or `msThemeToCss` input) or the generated CSS. Colors outside sRGB hex
 * are converted; values the builder cannot represent are ignored.
 */
export function importTheme(
  text: string,
  themes: readonly string[],
): { state: BuilderState; imported: number } | null {
  const state = cloneState(DEFAULT_STATE);
  state.colors = { light: {}, dark: {} };
  let imported = 0;
  const take = (mode: Mode, values: Record<string, unknown>) => {
    for (const role of ROLES) {
      const value = values[`color-${role}`];
      const hex = typeof value === "string" ? toHex(value) : null;
      if (hex) {
        state.colors[mode][role] = hex;
        imported++;
      }
    }
  };
  const trimmed = text.trim();
  if (trimmed.startsWith("{")) {
    let json: Partial<
      { name: string; extends: string } & Record<Mode | "shared", Record<string, unknown>>
    >;
    try {
      // Accept the TS export's object literal too: quote bare keys first.
      json = JSON.parse(
        trimmed.replace(/([{,]\s*)([a-z][\w-]*)\s*:/gi, '$1"$2":').replace(/,\s*([}\]])/g, "$1"),
      );
    } catch {
      return null;
    }
    if (typeof json.name === "string") state.name = json.name;
    if (typeof json.extends === "string" && themes.includes(json.extends))
      state.base = json.extends;
    take("light", json.light ?? {});
    take("dark", json.dark ?? {});
    const depth = json.shared?.depth;
    if (typeof depth === "string" && ["0", "0.6", "1", "1.5"].includes(depth)) {
      state.depth = depth as BuilderState["depth"];
    }
    return { state, imported };
  }
  // CSS: rules under [data-ms-color-mode="dark"] (or a dark media query) are dark values.
  const name = /\[data-ms-theme="([\w-]+)"\]/.exec(trimmed)?.[1];
  if (!name) return null;
  state.name = name;
  for (const [, selector, body] of trimmed.matchAll(/([^{}]*)\{([^{}]*)\}/g)) {
    const values = Object.fromEntries(
      [...body!.matchAll(/--ms-([\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1]!, m[2]!.trim()]),
    );
    const mode: Mode = /dark/.test(selector!) ? "dark" : "light";
    if (Object.keys(values).length) take(mode, values);
  }
  return { state, imported };
}

// --- contrast auto-fix -----------------------------------------------------------------

/** Contract role a contrast pair depends on (e.g. color-interactive-primary-text → primary). */
export function roleOf(issue: Pick<MsThemeContrastIssue, "fg" | "bg">): Role | null {
  for (const token of [issue.fg, issue.bg]) {
    const match = /^(?:color-(?:interactive-|feedback-)?)([a-z]+)/.exec(token);
    if (match && (ROLES as readonly string[]).includes(match[1]!)) return match[1] as Role;
  }
  if (issue.fg.startsWith("focus-ring")) return "primary";
  return null;
}

/**
 * Moves the lightness of each failing role's fill (darker in light mode, lighter in dark
 * mode) until its pairs pass, in small steps. Surfaces and text are left alone.
 */
export function autoFix(
  state: BuilderState,
  base: BaseTheme,
  check: (definition: MsThemeDefinition) => readonly MsThemeContrastIssue[],
): { state: BuilderState; fixed: string[]; remaining: number } {
  const next = cloneState(state);
  const fixed = new Set<string>();
  for (let step = 0; step < 40; step++) {
    const issues = check(toDefinition(next, base));
    const targets = new Map<string, { mode: Mode; role: Role }>();
    for (const issue of issues) {
      const role = roleOf(issue);
      if (role) targets.set(`${issue.mode}:${role}`, { mode: issue.mode as Mode, role });
    }
    if (targets.size === 0) break;
    for (const { mode, role } of targets.values()) {
      const current = roleColor(next, base, mode, role);
      const shifted = shiftLightness(current, mode === "light" ? -0.03 : 0.03);
      if (!shifted || shifted === current) continue;
      next.colors[mode][role] = shifted;
      fixed.add(`${mode}:${role}`);
    }
  }
  return { state: next, fixed: [...fixed], remaining: check(toDefinition(next, base)).length };
}
