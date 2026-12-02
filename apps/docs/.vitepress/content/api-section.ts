import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Locale } from "../../catalog/types.ts";
import { UI } from "../theme/i18n/ui.ts";
import { loadOverrides, type ApiOverrides } from "../../scripts/api-i18n.ts";

const GENERATED = join(import.meta.dirname, "../generated/api");

type Kind = "props" | "events" | "slots" | "exposed";

export interface ApiDoc {
  name: string;
  props: {
    name: string;
    type: string;
    required: boolean;
    default?: string;
    description: string;
    deprecated?: string;
    since?: string;
  }[];
  events: { name: string; signature: string; description: string }[];
  slots: { name: string; type: string; description: string }[];
  exposed: { name: string; type: string; description: string }[];
}

export function apiDoc(component: string): ApiDoc | undefined {
  const file = join(GENERATED, `${component}.json`);
  return existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as ApiDoc) : undefined;
}

const overridesCache = new Map<Locale, ApiOverrides>();
function overrides(locale: Locale): ApiOverrides {
  if (locale === "en-US") return {};
  if (!overridesCache.has(locale)) overridesCache.set(locale, loadOverrides(locale));
  return overridesCache.get(locale)!;
}

/** Text-safe HTML: also neutralizes Vue interpolation (the block is v-pre anyway). */
export const escapeHtml = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("{", "&#123;")
    .replaceAll("}", "&#125;");

/** Escaped text with `code` spans, the only markdown used in JSDoc descriptions. */
const inline = (text: string) =>
  escapeHtml(text).replace(/`([^`]+)`/g, (_, code: string) => `<code>${code}</code>`);

const badge = (text: string, tone = "neutral", title?: string) =>
  `<span class="ms-badge" data-variant="outline" data-tone="${tone}" data-size="sm"${
    title ? ` title="${escapeHtml(title)}"` : ""
  }>${escapeHtml(text)}</span>`;

const eventPayload = (signature: string) =>
  signature.replace(/^\(event: "[^"]+",?\s*/, "(").replace(/\): void$/, ")");

/**
 * The API reference of one component as markdown headings + static HTML tables, in the
 * page locale: indexed by the local search and shipped without any API JSON in the client.
 */
export function apiSection(component: string, locale: Locale): string {
  const doc = apiDoc(component);
  if (!doc) return "";
  const ui = UI[locale];
  const id = component.toLowerCase();

  function describe(kind: Kind, name: string, english: string): string {
    if (!english) return "";
    const entry = overrides(locale)[component]?.[kind as "props"]?.[name];
    if (locale === "en-US" || (entry && entry.source === english)) {
      return `<p class="docs-api__desc">${inline(entry?.text ?? english)}</p>`;
    }
    return `<p class="docs-api__desc" lang="en">${inline(english)} <abbr class="docs-api__en" title="${escapeHtml(ui.englishOnly)}">EN</abbr></p>`;
  }

  const table = (headers: string[], rows: string[]) =>
    `<div class="docs-api__scroll" v-pre><table class="docs-api__table"><thead><tr>${headers
      .map((header) => `<th scope="col">${escapeHtml(header)}</th>`)
      .join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`;

  const code = (text: string, cls = "docs-api__type") =>
    `<code class="${cls}">${escapeHtml(text)}</code>`;
  const none = '<span aria-hidden="true">—</span>';

  const out: string[] = [`### \`${component}\` {#api-${id}}`, ""];

  if (doc.props.length) {
    out.push(`#### ${ui.props} {#api-${id}-props}`, "");
    out.push(
      table(
        [ui.name, ui.type, ui.default],
        doc.props.map((prop) => {
          const flags = [
            prop.required ? badge(ui.required) : "",
            prop.deprecated !== undefined ? badge(ui.deprecated, "warning") : "",
            prop.since ? badge(prop.since, "info", ui.since.replace("{version}", prop.since)) : "",
          ].join("");
          const note =
            prop.deprecated !== undefined && prop.deprecated
              ? `<p class="docs-api__desc docs-api__deprecated"${locale === "en-US" ? "" : ' lang="en"'}>${inline(prop.deprecated)}</p>`
              : "";
          const name =
            prop.deprecated !== undefined
              ? `<del>${code(prop.name, "docs-api__name")}</del>`
              : code(prop.name, "docs-api__name");
          return `<tr><td>${name}${flags}${describe("props", prop.name, prop.description)}${note}</td><td>${code(prop.type)}</td><td>${prop.default ? code(prop.default) : none}</td></tr>`;
        }),
      ),
      "",
    );
  }

  if (doc.events.length) {
    out.push(`#### ${ui.events} {#api-${id}-events}`, "");
    out.push(
      table(
        [ui.name, ui.payload],
        doc.events.map(
          (event) =>
            `<tr><td>${code(event.name, "docs-api__name")}${describe("events", event.name, event.description)}</td><td>${code(eventPayload(event.signature))}</td></tr>`,
        ),
      ),
      "",
    );
  }

  if (doc.slots.length) {
    out.push(`#### ${ui.slots} {#api-${id}-slots}`, "");
    out.push(
      table(
        [ui.name, ui.slotProps],
        doc.slots.map(
          (slot) =>
            `<tr><td>${code(`#${slot.name}`, "docs-api__name")}${describe("slots", slot.name, slot.description)}</td><td>${slot.type === "any" ? none : code(slot.type)}</td></tr>`,
        ),
      ),
      "",
    );
  }

  if (doc.exposed.length) {
    out.push(`#### ${ui.exposed} {#api-${id}-exposed}`, "");
    out.push(
      table(
        [ui.name, ui.type],
        doc.exposed.map(
          (item) =>
            `<tr><td>${code(item.name, "docs-api__name")}${describe("exposed", item.name, item.description)}</td><td>${code(item.type)}</td></tr>`,
        ),
      ),
      "",
    );
  }

  return out.join("\n");
}
