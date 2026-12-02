import type { Localized } from "./types.ts";

/** One row of a component's keyboard table. */
export interface KeyboardRow {
  /** Keys as printed on keycaps: "Tab", "Shift+Tab", "Enter", "Space", "Esc", "↑", "Home"… */
  keys: string[];
  action: Localized;
}

/** demos/<slug>/meta.json — ordered examples shown on a component page. */
export interface DemoMeta {
  /** Optional intro paragraph (markdown) under the page description. */
  intro?: Localized;
  /** 3–5 short highlights shown at the top of the page (plain text). */
  features?: Localized[];
  /** Structure of compound components, as a short Vue template. */
  anatomy?: string;
  demos: {
    /** SFC file name in demos/<slug>/ without .vue. */
    file: string;
    title: Localized;
    description?: Localized;
  }[];
  /** Keyboard interactions, rendered as a table in the Accessibility section. */
  keyboard?: KeyboardRow[];
  /** Accessibility notes (markdown): roles, ARIA, screen readers, caveats. */
  a11y?: Localized;
  /** Related component slugs ("See also"). */
  related?: string[];
}
