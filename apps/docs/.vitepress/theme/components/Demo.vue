<script lang="ts">
import { ref as moduleRef } from "vue";

const LANG_KEY = "ms-docs-code-lang";
const codeLang = moduleRef<"ts" | "js">("ts");
</script>

<script setup lang="ts">
import { computed, defineAsyncComponent, onMounted, ref, watch, type Component } from "vue";
import { useData } from "vitepress";
import {
  MsButton,
  MsField,
  MsNativeSelect,
  MsPopover,
  MsProvider,
  MsSegmentedControl,
  MsTab,
  MsTabList,
  MsTabPanel,
  MsTabPanels,
  MsTabs,
} from "@magic-style/vue";
import { useUi } from "../composables/useUi.ts";
import { useSitePrefs } from "../composables/useSitePrefs.ts";
import { THEMES } from "../composables/themes.ts";
import { openInStackBlitz } from "../playground.ts";

const props = defineProps<{ src: string; code: string; codeJs?: string; wide?: boolean }>();
const ui = useUi();
const { lang, page } = useData();
const prefs = useSitePrefs();

const modules = import.meta.glob<{ default: Component }>("../../../demos/**/*.vue");
const loader = modules[`../../../demos/${props.src}.vue`];
const Live = loader ? defineAsyncComponent(loader) : undefined;

const view = ref<"preview" | "code">("preview");
const copied = ref(false);
const decode = (b64: string) => {
  const binary = atob(b64);
  return new TextDecoder().decode(Uint8Array.from(binary, (c) => c.charCodeAt(0)));
};

// TS / JS: one choice for every demo on the site (module state), remembered across visits.
onMounted(() => {
  try {
    if (localStorage.getItem(LANG_KEY) === "js") codeLang.value = "js";
  } catch {
    /* storage unavailable */
  }
});
watch(codeLang, (value) => {
  try {
    localStorage.setItem(LANG_KEY, value);
  } catch {
    /* ignore */
  }
});
const showJs = computed(() => Boolean(props.codeJs) && codeLang.value === "js");
const source = computed(() => decode(showJs.value ? props.codeJs! : props.code));
const langOptions = [
  { label: "TS", value: "ts" as const },
  { label: "JS", value: "js" as const },
];

// Long code starts collapsed.
const LONG = 24;
const isLong = computed(() => decode(props.code).split("\n").length > LONG);
const expanded = ref(false);

// Per-demo preview: theme, color mode and direction, independent from the site.
const demoTheme = ref("");
const demoMode = ref<"site" | "light" | "dark">("site");
const demoDir = ref<"ltr" | "rtl">("ltr");
const themeOptions = computed(() => [
  { label: ui.value.demo.site, value: "" },
  ...THEMES.map((theme) => ({ label: theme.label, value: theme.name })),
]);
const modeOptions = computed(() => [
  { label: ui.value.demo.site, value: "site" as const },
  { label: ui.value.demo.light, value: "light" as const },
  { label: ui.value.demo.dark, value: "dark" as const },
]);
const dirOptions = computed(() => [
  { label: ui.value.demo.ltr, value: "ltr" as const },
  { label: ui.value.demo.rtl, value: "rtl" as const },
]);
const customized = computed(
  () => demoTheme.value !== "" || demoMode.value !== "site" || demoDir.value !== "ltr",
);

// Wide demos (blocks) can be previewed at common breakpoints; the frame is a size
// container, so blocks adapt with @container queries.
type Viewport = "desktop" | "tablet" | "mobile";
const viewport = ref<Viewport>("desktop");
const VIEWPORT_WIDTH: Record<Viewport, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "375px",
};
const viewportOptions = computed(() =>
  (["desktop", "tablet", "mobile"] as const).map((value) => ({
    label: ui.value.viewports[value],
    value,
  })),
);

// Enabled with MS_DOCS_PLAYGROUND=1 once @magic-style/* is published on npm.
const playground = __MS_PLAYGROUND__;

async function copy() {
  try {
    await navigator.clipboard.writeText(source.value);
    copied.value = true;
    setTimeout(() => (copied.value = false), 1600);
  } catch {
    /* clipboard unavailable */
  }
}

function openPlayground() {
  openInStackBlitz({
    code: decode(props.code),
    locale: lang.value,
    version: __MS_VERSION__,
    title: `${page.value.title} — ${props.src}`,
  });
}
</script>

<template>
  <MsTabs v-model="view" size="sm" class="docs-demo" :class="{ 'docs-demo--wide': props.wide }">
    <div class="docs-demo__bar">
      <MsTabList :aria-label="ui.preview">
        <MsTab value="preview">{{ ui.preview }}</MsTab>
        <MsTab value="code">{{ ui.code }}</MsTab>
      </MsTabList>
      <div class="docs-demo__actions">
        <MsSegmentedControl
          v-if="props.wide && view === 'preview'"
          v-model="viewport"
          class="docs-demo__viewports"
          :options="viewportOptions"
          :aria-label="ui.viewport"
          size="sm"
        />
        <MsPopover v-if="view === 'preview'" placement="bottom-end" width="sm">
          <template #trigger>
            <MsButton
              variant="ghost"
              tone="neutral"
              size="sm"
              :aria-label="ui.demo.options"
              :title="ui.demo.options"
              class="docs-demo__options"
              :class="{ 'docs-demo__options--active': customized }"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              >
                <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
                <circle cx="16" cy="6" r="2" />
                <circle cx="10" cy="12" r="2" />
                <circle cx="18" cy="18" r="2" />
              </svg>
            </MsButton>
          </template>
          <div class="docs-demo__options-panel">
            <MsField :label="ui.theme">
              <MsNativeSelect v-model="demoTheme" :options="themeOptions" size="sm" />
            </MsField>
            <div class="docs-demo__option">
              <span aria-hidden="true">{{ ui.demo.mode }}</span>
              <MsSegmentedControl
                v-model="demoMode"
                :options="modeOptions"
                :aria-label="ui.demo.mode"
                size="sm"
                full-width
              />
            </div>
            <div class="docs-demo__option">
              <span aria-hidden="true">{{ ui.demo.direction }}</span>
              <MsSegmentedControl
                v-model="demoDir"
                :options="dirOptions"
                :aria-label="ui.demo.direction"
                size="sm"
                full-width
              />
            </div>
          </div>
        </MsPopover>
        <MsSegmentedControl
          v-if="view === 'code' && props.codeJs"
          v-model="codeLang"
          :options="langOptions"
          :aria-label="ui.demo.language"
          size="sm"
        />
        <MsButton
          v-if="playground"
          variant="ghost"
          tone="neutral"
          size="sm"
          @click="openPlayground"
        >
          {{ ui.openStackBlitz }}
        </MsButton>
        <MsButton variant="ghost" tone="neutral" size="sm" @click="copy">
          {{ copied ? ui.copied : ui.copy }}
        </MsButton>
      </div>
    </div>
    <MsTabPanels>
      <MsTabPanel value="preview" class="docs-demo__preview vp-raw">
        <MsProvider
          class="docs-demo__stage"
          target="wrapper"
          :theme="demoTheme || prefs.theme"
          :color-mode="demoMode === 'site' ? 'inherit' : demoMode"
          :density="prefs.density"
          :radius="prefs.radius"
          :contrast="prefs.contrast"
          :dir="demoDir"
          :locale="lang"
        >
          <div
            v-if="props.wide"
            class="docs-demo__frame"
            :style="{ inlineSize: VIEWPORT_WIDTH[viewport] }"
          >
            <component :is="Live" v-if="Live" />
          </div>
          <component :is="Live" v-else-if="Live" />
        </MsProvider>
      </MsTabPanel>
      <MsTabPanel
        value="code"
        class="docs-demo__code"
        :class="{ 'docs-demo__code--collapsed': isLong && !expanded }"
      >
        <div v-show="!showJs"><slot name="code" /></div>
        <div v-if="props.codeJs" v-show="showJs"><slot name="code-js" /></div>
        <div v-if="isLong" class="docs-demo__expand">
          <MsButton variant="outline" tone="neutral" size="sm" @click="expanded = !expanded">
            {{ expanded ? ui.demo.collapse : ui.demo.expand }}
          </MsButton>
        </div>
      </MsTabPanel>
    </MsTabPanels>
  </MsTabs>
</template>
