<script setup lang="ts">
import { computed } from "vue";
import { useData, withBase } from "vitepress";
import { MsButton } from "@magic-style/vue";
import { useUi } from "../composables/useUi.ts";
import { siteLang } from "../i18n/ui.ts";
import { COMPONENTS } from "../../../catalog/components.ts";

const ui = useUi();
const { lang } = useData();
const locale = computed(() => siteLang(lang.value));
const prefix = computed(() => ({ "en-US": "", "pt-BR": "/pt", "es-ES": "/es" })[locale.value]);
const link = (path: string) => withBase(`${prefix.value}${path}`);

const POPULAR = ["button", "dialog", "select", "table", "date-picker", "toast"];
const popular = computed(() =>
  POPULAR.map((slug) => COMPONENTS.find((entry) => entry.slug === slug)!).map((entry) => ({
    text: entry.title[locale.value],
    href: link(`/components/${entry.slug}`),
  })),
);
</script>

<template>
  <div class="docs-not-found">
    <p class="docs-not-found__code">404</p>
    <h1 class="docs-not-found__title">{{ ui.notFound.title }}</h1>
    <p class="docs-not-found__text">{{ ui.notFound.text }}</p>
    <nav :aria-label="ui.notFound.popular">
      <ul class="docs-not-found__links">
        <li><a :href="link('/guide/introduction')">Docs</a></li>
        <li>
          <a :href="link('/components/')">{{ ui.footer.components }}</a>
        </li>
        <li v-for="item in popular" :key="item.href">
          <a :href="item.href">{{ item.text }}</a>
        </li>
      </ul>
    </nav>
    <MsButton :href="link('/')">{{ ui.notFound.home }}</MsButton>
  </div>
</template>
