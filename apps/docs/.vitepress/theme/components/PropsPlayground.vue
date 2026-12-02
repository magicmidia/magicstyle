<script setup lang="ts">
import { computed, h, reactive, type Component } from "vue";
import * as lib from "@magic-style/vue";
import { MsButton, MsCodeBlock, MsField, MsNativeSelect, MsSwitch } from "@magic-style/vue";
import type { PlaygroundSpec } from "../../content/playground-spec.ts";
import { useUi } from "../composables/useUi.ts";

/** Base64 JSON from content/playground-spec.ts (built per page and locale). */
const props = defineProps<{ spec: string }>();
const ui = useUi();

const spec = computed<PlaygroundSpec>(() => {
  const binary = atob(props.spec);
  return JSON.parse(
    new TextDecoder().decode(Uint8Array.from(binary, (c) => c.charCodeAt(0))),
  ) as PlaygroundSpec;
});

const initial = () =>
  Object.fromEntries(
    spec.value.controls.map((control) => [
      control.name,
      control.kind === "boolean" ? Boolean(control.default) : (control.default ?? ""),
    ]),
  ) as Record<string, string | boolean>;
const state = reactive(initial());
const reset = () => Object.assign(state, initial());

const target = computed(() => (lib as unknown as Record<string, Component>)[spec.value.component]);

/** Props passed to the live component: fixed ones plus every control with a value. */
const liveProps = computed(() => {
  const out: Record<string, unknown> = { ...spec.value.props };
  for (const control of spec.value.controls) {
    const value = state[control.name];
    if (value !== "" && value !== undefined) out[control.name] = value;
  }
  return out;
});

const Live = () =>
  target.value
    ? h(target.value, liveProps.value, spec.value.slot ? () => spec.value.slot : undefined)
    : null;

const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const attr = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/** Usage snippet with the non-default values only. */
const code = computed(() => {
  const parts: string[] = [];
  for (const [name, value] of Object.entries(spec.value.props)) {
    if (typeof value === "string") parts.push(`${name}="${attr(value)}"`);
    else parts.push(`:${kebab(name)}="${value}"`);
  }
  for (const control of spec.value.controls) {
    const value = state[control.name];
    if (control.kind === "boolean") {
      if (value) parts.push(kebab(control.name));
    } else if (value !== "" && value !== control.default) {
      parts.push(`${kebab(control.name)}="${value}"`);
    }
  }
  const name = spec.value.component;
  const open =
    parts.length > 2
      ? `<${name}\n  ${parts.join("\n  ")}\n>`
      : `<${name}${parts.map((p) => ` ${p}`).join("")}>`;
  if (!spec.value.slot) return `${open.replace(/>$/, " />").replace(/\n \/>$/, "\n/>")}\n`;
  return `${open}${parts.length > 2 ? "\n  " : ""}${spec.value.slot}${parts.length > 2 ? "\n" : ""}</${name}>\n`;
});
</script>

<template>
  <div class="docs-playground vp-raw">
    <div class="docs-playground__stage">
      <Live />
    </div>
    <form class="docs-playground__controls" :aria-label="ui.playground.controls" @submit.prevent>
      <template v-for="control in spec.controls" :key="control.name">
        <MsField v-if="control.kind === 'select'" :label="control.name">
          <MsNativeSelect
            :model-value="String(state[control.name])"
            size="sm"
            :options="[
              ...(control.default === undefined ? [{ label: ui.playground.none, value: '' }] : []),
              ...control.options!.map((option) => ({ label: option, value: option })),
            ]"
            @update:model-value="state[control.name] = String($event ?? '')"
          />
        </MsField>
        <MsSwitch
          v-else
          :model-value="Boolean(state[control.name])"
          :label="control.name"
          size="sm"
          @update:model-value="state[control.name] = $event"
        />
      </template>
      <MsButton size="sm" variant="ghost" tone="neutral" @click="reset">
        {{ ui.playground.reset }}
      </MsButton>
    </form>
    <MsCodeBlock
      class="docs-playground__code"
      :code="code"
      language="vue"
      :filename="ui.playground.code"
    />
  </div>
</template>
