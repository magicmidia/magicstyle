<script setup lang="ts">
import DefaultTheme from "vitepress/theme-without-fonts";
import { useData } from "vitepress";
import { useLayout } from "vitepress/theme";
import { MsProvider } from "@magic-style/vue";
import ThemeSwitcher from "./components/ThemeSwitcher.vue";
import SiteFooter from "./components/SiteFooter.vue";
import NotFound from "./components/NotFound.vue";
import { useSitePrefs } from "./composables/useSitePrefs.ts";

const { isDark, lang } = useData();
const prefs = useSitePrefs();
// Pages with a sidebar end with prev/next links; the full footer is for the others.
const { hasSidebar } = useLayout();
</script>

<template>
  <!-- target="root": attributes go on <html> after mount, so stored preferences never
       cause hydration mismatches; the head script applies them before first paint. -->
  <MsProvider
    target="root"
    :theme="prefs.theme"
    :color-mode="isDark ? 'dark' : 'light'"
    :density="prefs.density"
    :radius="prefs.radius"
    :contrast="prefs.contrast"
    :locale="lang"
  >
    <DefaultTheme.Layout>
      <template #nav-bar-content-after>
        <ThemeSwitcher />
      </template>
      <template #nav-screen-content-after>
        <div class="docs-nav-screen-switcher"><ThemeSwitcher /></div>
      </template>
      <template #not-found>
        <NotFound />
      </template>
      <template #layout-bottom>
        <SiteFooter v-if="!hasSidebar" />
      </template>
    </DefaultTheme.Layout>
  </MsProvider>
</template>
