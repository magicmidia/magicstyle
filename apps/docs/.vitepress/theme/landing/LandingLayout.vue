<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useData, withBase } from "vitepress";
import {
  MS_THEME_CONTRACT,
  MsBadge,
  MsButton,
  MsCodeBlock,
  MsProvider,
  MsSegmentedControl,
  MsSnippet,
  MsTab,
  MsTabList,
  MsTabPanel,
  MsTabPanels,
  MsTabs,
} from "@magic-style/vue";
import AppPreview from "./AppPreview.vue";
import FeatureIcon from "./FeatureIcon.vue";
import StatNumber from "./StatNumber.vue";
import { LANDING } from "./copy.ts";
import { INERTIA_SHOWCASE, INSTALL_SNIPPETS, setupCode } from "./snippets.ts";
import LandingShowcase from "./LandingShowcase.vue";
import { data as stats } from "./stats.data.ts";
import { THEMES, type ThemeName } from "../composables/themes.ts";
import type { SitePrefs } from "../composables/useSitePrefs.ts";
import { siteLang } from "../i18n/ui.ts";
import { useUi } from "../composables/useUi.ts";
import { REPO_URL } from "../site.ts";

const { lang, isDark } = useData();
const ui = useUi();
const locale = computed(() => siteLang(lang.value));
const copy = computed(() => LANDING[locale.value]);
const prefix = computed(() => ({ "en-US": "", "pt-BR": "/pt", "es-ES": "/es" })[locale.value]);
const link = (path: string) => withBase(`${prefix.value}${path}`);
const setup = computed(() => setupCode(locale.value));
const explore = computed(() => [
  {
    path: "/blocks",
    art: "blocks",
    title: copy.value.explore.blocks,
    text: copy.value.explore.blocksText,
  },
  {
    path: "/themes",
    art: "themes",
    title: copy.value.explore.themes,
    text: copy.value.explore.themesText,
  },
  {
    path: "/tokens",
    art: "tokens",
    title: copy.value.explore.tokens,
    text: copy.value.explore.tokensText,
  },
]);

/** Copy placeholders filled from the sources, so the numbers never drift. */
const COUNTS: Record<string, number> = {
  components: stats.components,
  themes: stats.themes,
  contract: MS_THEME_CONTRACT.length,
};
const fill = (text: string) =>
  text.replace(/\{(\w+)\}/g, (match, key: string) => String(COUNTS[key] ?? match));

// Theme lab: local to the stage (MsProvider target="wrapper"), independent from the site prefs.
const labTheme = ref<ThemeName>("magic");
const labMode = ref<"light" | "dark">("light");
const labRadius = ref<SitePrefs["radius"]>("medium");
const labDensity = ref<SitePrefs["density"]>("comfortable");
onMounted(() => {
  labMode.value = isDark.value ? "dark" : "light";
});

const modeOptions = computed(() => [
  { label: copy.value.lab.light, value: "light" as const },
  { label: copy.value.lab.dark, value: "dark" as const },
]);
const radiusOptions = computed(() =>
  (["sharp", "subtle", "medium", "rounded"] as const).map((value) => ({
    label: ui.value.radii[value],
    value,
  })),
);
const densityOptions = computed(() =>
  (["compact", "comfortable", "spacious"] as const).map((value) => ({
    label: ui.value.densities[value],
    value,
  })),
);

const statItems = computed(() => [
  { value: stats.components, label: copy.value.stats.components },
  { value: stats.themes, label: copy.value.stats.themes },
  { value: stats.tokens, label: copy.value.stats.tokens },
  { value: stats.tests, label: copy.value.stats.tests, suffix: "+" },
  { value: stats.languages, label: copy.value.stats.languages },
]);

/** Comparison by approach: [Magic-Style, headless primitives, CSS-only frameworks]. */
type Support = "yes" | "no" | "partial";
const COMPARE: [Support, Support, Support][] = [
  ["yes", "no", "yes"],
  ["yes", "yes", "no"],
  ["yes", "no", "yes"],
  ["yes", "no", "partial"],
  ["yes", "no", "no"],
  ["yes", "partial", "partial"],
  ["yes", "partial", "partial"],
];

const FEATURE_ICONS = [
  "a11y",
  "themes",
  "ssr",
  "languages",
  "rtl",
  "tokens",
  "css",
  "typescript",
] as const;
</script>

<template>
  <div class="landing">
    <!-- Hero -->
    <section class="landing-hero">
      <div class="landing-hero__backdrop" aria-hidden="true" />
      <div class="landing-container landing-hero__inner">
        <a class="landing-hero__badge" :href="link('/guide/changelog')">
          <MsBadge variant="outline" tone="neutral">v{{ stats.version }}</MsBadge>
          <span>{{ fill(copy.hero.badge) }}</span>
          <span aria-hidden="true">→</span>
        </a>
        <h1 class="landing-hero__title">
          {{ copy.hero.title }}
          <span class="landing-hero__accent">{{ copy.hero.accent }}</span>
        </h1>
        <p class="landing-hero__subtitle">{{ copy.hero.subtitle }}</p>
        <div class="landing-actions">
          <MsButton :href="link('/guide/introduction')" size="lg">
            {{ copy.hero.start }}
            <span aria-hidden="true">→</span>
          </MsButton>
          <MsButton :href="link('/components/')" variant="outline" tone="neutral" size="lg">
            {{ copy.hero.browse }}
          </MsButton>
        </div>
        <MsSnippet class="landing-hero__snippet" :tabs="INSTALL_SNIPPETS" prompt="$" />
      </div>
    </section>

    <!-- Theme lab + app preview -->
    <section class="landing-section landing-lab" aria-labelledby="landing-lab-title">
      <div class="landing-container">
        <header class="landing-heading">
          <p class="landing-eyebrow">{{ copy.lab.eyebrow }}</p>
          <h2 id="landing-lab-title" class="landing-heading__title">{{ fill(copy.lab.title) }}</h2>
          <p class="landing-heading__subtitle">{{ copy.lab.subtitle }}</p>
        </header>

        <div class="landing-lab__controls">
          <div class="landing-lab__themes" role="group" :aria-label="copy.lab.theme">
            <button
              v-for="theme in THEMES"
              :key="theme.name"
              type="button"
              class="landing-chip"
              :aria-pressed="labTheme === theme.name"
              @click="labTheme = theme.name"
            >
              <span
                class="landing-chip__swatch"
                :data-ms-theme="theme.name"
                :data-ms-color-mode="labMode"
                aria-hidden="true"
              />
              {{ theme.label }}
            </button>
          </div>
          <div class="landing-lab__dials">
            <div class="landing-dial">
              <span aria-hidden="true">{{ copy.lab.mode }}</span>
              <MsSegmentedControl
                v-model="labMode"
                :options="modeOptions"
                :aria-label="copy.lab.mode"
                size="sm"
              />
            </div>
            <div class="landing-dial">
              <span aria-hidden="true">{{ copy.lab.radius }}</span>
              <MsSegmentedControl
                v-model="labRadius"
                :options="radiusOptions"
                :aria-label="copy.lab.radius"
                size="sm"
              />
            </div>
            <div class="landing-dial">
              <span aria-hidden="true">{{ copy.lab.density }}</span>
              <MsSegmentedControl
                v-model="labDensity"
                :options="densityOptions"
                :aria-label="copy.lab.density"
                size="sm"
              />
            </div>
          </div>
        </div>

        <MsProvider
          class="landing-lab__stage"
          target="wrapper"
          :theme="labTheme"
          :color-mode="labMode"
          :radius="labRadius"
          :density="labDensity"
          :locale="lang"
        >
          <AppPreview :copy="copy.preview" :lang="lang" />
        </MsProvider>
      </div>
    </section>

    <!-- Live component showcase -->
    <section class="landing-section" aria-labelledby="landing-showcase-title">
      <div class="landing-container">
        <header class="landing-heading">
          <p class="landing-eyebrow">{{ copy.showcase.eyebrow }}</p>
          <h2 id="landing-showcase-title" class="landing-heading__title">
            {{ copy.showcase.title }}
          </h2>
          <p class="landing-heading__subtitle">{{ copy.showcase.subtitle }}</p>
        </header>
        <LandingShowcase :copy="copy.showcase" :link="link" />
        <div class="landing-actions">
          <MsButton :href="link('/components/')" variant="outline" tone="neutral">
            {{ fill(copy.showcase.more) }} →
          </MsButton>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="landing-section" aria-labelledby="landing-features-title">
      <div class="landing-container">
        <header class="landing-heading">
          <p class="landing-eyebrow">{{ copy.features.eyebrow }}</p>
          <h2 id="landing-features-title" class="landing-heading__title">
            {{ copy.features.title }}
          </h2>
        </header>
        <ul class="landing-features">
          <li
            v-for="(item, index) in copy.features.items"
            :key="item.title"
            class="landing-feature"
          >
            <span class="landing-feature__icon"><FeatureIcon :name="FEATURE_ICONS[index]!" /></span>
            <h3 class="landing-feature__title">{{ item.title }}</h3>
            <p class="landing-feature__text">{{ fill(item.text) }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Laravel + Inertia -->
    <section class="landing-section landing-inertia" aria-labelledby="landing-inertia-title">
      <div class="landing-container landing-inertia__inner">
        <header class="landing-heading landing-heading--start">
          <p class="landing-eyebrow">{{ copy.inertia.eyebrow }}</p>
          <h2 id="landing-inertia-title" class="landing-heading__title">
            {{ copy.inertia.title }}
          </h2>
          <p class="landing-heading__subtitle">{{ copy.inertia.subtitle }}</p>
          <ul class="landing-inertia__points">
            <li v-for="point in copy.inertia.points" :key="point">{{ point }}</li>
          </ul>
          <div class="landing-actions landing-actions--start">
            <MsButton :href="link('/guide/laravel-inertia')" variant="outline" tone="neutral">
              {{ copy.inertia.guide }} →
            </MsButton>
          </div>
        </header>
        <div class="landing-inertia__code">
          <MsCodeBlock
            :code="INERTIA_SHOWCASE.controller"
            language="php"
            filename="app/Http/Controllers/InvoiceController.php"
            max-height="420px"
          />
          <MsCodeBlock
            :code="INERTIA_SHOWCASE.page"
            language="vue"
            filename="resources/js/Pages/Invoices/Index.vue"
            max-height="420px"
          />
        </div>
      </div>
    </section>

    <!-- Explore: blocks, themes, tokens -->
    <section class="landing-section" aria-labelledby="landing-explore-title">
      <div class="landing-container">
        <header class="landing-heading">
          <p class="landing-eyebrow">{{ copy.explore.eyebrow }}</p>
          <h2 id="landing-explore-title" class="landing-heading__title">
            {{ copy.explore.title }}
          </h2>
        </header>
        <ul class="landing-explore">
          <li v-for="item in explore" :key="item.path">
            <a class="landing-explore__card" :href="link(item.path)">
              <span class="landing-explore__art" :data-art="item.art" aria-hidden="true">
                <span v-for="n in 6" :key="n" />
              </span>
              <span class="landing-explore__title">{{ item.title }}</span>
              <span class="landing-explore__text">{{ fill(item.text) }}</span>
              <span class="landing-explore__open" aria-hidden="true"
                >{{ copy.explore.open }} →</span
              >
            </a>
          </li>
        </ul>
      </div>
    </section>

    <!-- Stats -->
    <section class="landing-stats" :aria-label="copy.stats.label">
      <div class="landing-container">
        <dl class="landing-stats__list">
          <div v-for="item in statItems" :key="item.label" class="landing-stat">
            <dt class="landing-stat__label">{{ item.label }}</dt>
            <dd class="landing-stat__value">
              <StatNumber :value="item.value" :suffix="item.suffix" />
            </dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Comparison by approach -->
    <section class="landing-section" aria-labelledby="landing-compare-title">
      <div class="landing-container">
        <header class="landing-heading">
          <p class="landing-eyebrow">{{ copy.compare.eyebrow }}</p>
          <h2 id="landing-compare-title" class="landing-heading__title">
            {{ copy.compare.title }}
          </h2>
          <p class="landing-heading__subtitle">{{ copy.compare.subtitle }}</p>
        </header>
        <div class="landing-compare" tabindex="0" role="region" :aria-label="copy.compare.title">
          <table>
            <thead>
              <tr>
                <th scope="col">{{ copy.compare.feature }}</th>
                <th scope="col" class="landing-compare__ours">{{ copy.compare.ours }}</th>
                <th scope="col">{{ copy.compare.headless }}</th>
                <th scope="col">{{ copy.compare.cssOnly }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, index) in copy.compare.rows" :key="row">
                <th scope="row">{{ row }}</th>
                <td
                  v-for="(support, column) in COMPARE[index]"
                  :key="column"
                  :class="{ 'landing-compare__ours': column === 0 }"
                >
                  <span class="landing-compare__mark" :data-support="support">
                    <span aria-hidden="true">{{
                      support === "yes" ? "✓" : support === "no" ? "—" : "~"
                    }}</span>
                    {{ copy.compare[support] }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="landing-compare__note">{{ copy.compare.note }}</p>
      </div>
    </section>

    <!-- Install -->
    <section class="landing-section" aria-labelledby="landing-install-title">
      <div class="landing-container landing-install">
        <header class="landing-heading landing-heading--start">
          <p class="landing-eyebrow">{{ copy.install.eyebrow }}</p>
          <h2 id="landing-install-title" class="landing-heading__title">
            {{ copy.install.title }}
          </h2>
          <p class="landing-heading__subtitle">{{ copy.install.subtitle }}</p>
          <div class="landing-actions landing-actions--start">
            <MsButton :href="link('/guide/installation')" variant="outline" tone="neutral">
              {{ copy.hero.start }}
            </MsButton>
            <MsButton :href="link('/guide/laravel-inertia')" variant="ghost" tone="neutral">
              {{ copy.install.inertia }} →
            </MsButton>
          </div>
        </header>
        <MsTabs default-value="vite" class="landing-install__tabs">
          <MsTabList :aria-label="copy.install.eyebrow">
            <MsTab value="vite">{{ copy.install.vite }}</MsTab>
            <MsTab value="inertia">{{ copy.install.inertia }}</MsTab>
            <MsTab value="css">{{ copy.install.css }}</MsTab>
          </MsTabList>
          <MsTabPanels>
            <MsTabPanel value="vite">
              <MsCodeBlock :code="setup.vite" language="ts" filename="src/main.ts" />
            </MsTabPanel>
            <MsTabPanel value="inertia">
              <MsCodeBlock :code="setup.inertia" language="ts" filename="resources/js/app.ts" />
            </MsTabPanel>
            <MsTabPanel value="css">
              <MsCodeBlock :code="setup.css" language="html" filename="index.html" />
            </MsTabPanel>
          </MsTabPanels>
        </MsTabs>
      </div>
    </section>

    <!-- CTA -->
    <section class="landing-section landing-section--last">
      <div class="landing-container">
        <div class="landing-cta">
          <h2 class="landing-cta__title">{{ copy.cta.title }}</h2>
          <p class="landing-cta__subtitle">{{ copy.cta.subtitle }}</p>
          <div class="landing-actions">
            <MsButton :href="link('/guide/introduction')" size="lg">{{ copy.cta.start }}</MsButton>
            <MsButton
              :href="REPO_URL"
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              tone="neutral"
              size="lg"
            >
              {{ copy.cta.github }}
            </MsButton>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
