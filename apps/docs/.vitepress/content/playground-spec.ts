import { PLAYGROUNDS } from "../../catalog/playground.ts";
import type { Locale } from "../../catalog/types.ts";
import { apiDoc } from "./api-section.ts";

export interface PlaygroundControl {
  name: string;
  kind: "select" | "boolean";
  options?: string[] | undefined;
  default?: string | boolean | undefined;
}

export interface PlaygroundSpec {
  component: string;
  controls: PlaygroundControl[];
  props: Record<string, string | number | boolean>;
  slot?: string | undefined;
}

const UNION = /^"[^"]*"(?:\s*\|\s*"[^"]*")*$/;

/** Playground for a component page in one locale, derived from catalog/playground.ts + API. */
export function playgroundSpec(slug: string, locale: Locale): PlaygroundSpec | undefined {
  const config = PLAYGROUNDS[slug];
  if (!config) return undefined;
  const doc = apiDoc(config.component);
  if (!doc) throw new Error(`[playground] no API for ${config.component}`);
  const controls = config.controls.map((name): PlaygroundControl => {
    const prop = doc.props.find((p) => p.name === name);
    if (!prop) throw new Error(`[playground] ${config.component} has no prop "${name}"`);
    if (prop.type === "boolean") {
      return { name, kind: "boolean", default: prop.default === "true" };
    }
    if (UNION.test(prop.type)) {
      const options = [...prop.type.matchAll(/"([^"]*)"/g)].map((m) => m[1]!);
      const fallback = prop.default?.match(/^"([^"]*)"$/)?.[1];
      return { name, kind: "select", options, default: fallback };
    }
    throw new Error(`[playground] ${config.component}.${name} is neither boolean nor a union`);
  });
  const props = Object.fromEntries(
    Object.entries(config.props ?? {}).map(([key, value]) => [
      key,
      typeof value === "object" ? value[locale] : value,
    ]),
  );
  return { component: config.component, controls, props, slot: config.slot?.[locale] };
}
