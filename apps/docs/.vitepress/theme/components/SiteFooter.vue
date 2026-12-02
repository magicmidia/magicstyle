<script setup lang="ts">
import { computed } from "vue";
import { useData, withBase } from "vitepress";
import { useUi } from "../composables/useUi.ts";
import { siteLang } from "../i18n/ui.ts";
import { GUIDES } from "../../config/guides.ts";
import { REPO_URL } from "../site.ts";

const ui = useUi();
const { lang, page } = useData();
const locale = computed(() => siteLang(lang.value));
const prefix = computed(() => ({ "en-US": "", "pt-BR": "/pt", "es-ES": "/es" })[locale.value]);
const link = (path: string) => withBase(`${prefix.value}${path}`);
const guide = (slug: string) => GUIDES.find((g) => g.slug === slug)?.title[locale.value] ?? slug;

/** Same page in another language (pages share their path under each prefix). */
const localeFree = computed(() =>
  page.value.relativePath
    .replace(/^(pt|es)\//, "")
    .replace(/(^|\/)index\.md$/, "$1")
    .replace(/\.md$/, ""),
);
const languages = computed(() => [
  { lang: "en-US", label: "English", href: withBase(`/${localeFree.value}`) },
  { lang: "pt-BR", label: "Português", href: withBase(`/pt/${localeFree.value}`) },
  { lang: "es-ES", label: "Español", href: withBase(`/es/${localeFree.value}`) },
]);

const columns = computed(() => [
  {
    title: ui.value.footer.docs,
    links: ["introduction", "installation", "laravel-inertia", "theming"].map((slug) => ({
      text: guide(slug),
      href: link(`/guide/${slug}`),
    })),
  },
  {
    title: ui.value.footer.components,
    links: [
      { text: ui.value.footer.components, href: link("/components/") },
      { text: "Blocks", href: link("/blocks") },
      { text: ui.value.footer.themes, href: link("/themes") },
      { text: "Tokens", href: link("/tokens") },
    ],
  },
  {
    title: ui.value.footer.community,
    links: [
      { text: "GitHub", href: REPO_URL, external: true },
      { text: ui.value.footer.issues, href: `${REPO_URL}/issues`, external: true },
      { text: ui.value.footer.releases, href: `${REPO_URL}/releases`, external: true },
      { text: ui.value.footer.changelog, href: link("/guide/changelog") },
      {
        text: ui.value.footer.contributing,
        href: `${REPO_URL}/blob/main/CONTRIBUTING.md`,
        external: true,
      },
    ],
  },
]);
</script>

<template>
  <footer class="docs-footer">
    <div class="docs-footer__inner">
      <nav v-for="column in columns" :key="column.title" :aria-label="column.title">
        <h2 class="docs-footer__title">{{ column.title }}</h2>
        <ul>
          <li v-for="item in column.links" :key="item.href">
            <a
              :href="item.href"
              :target="'external' in item ? '_blank' : undefined"
              :rel="'external' in item ? 'noopener noreferrer' : undefined"
              >{{ item.text }}</a
            >
          </li>
        </ul>
      </nav>
      <nav :aria-label="ui.footer.language">
        <h2 class="docs-footer__title">{{ ui.footer.language }}</h2>
        <ul>
          <li v-for="item in languages" :key="item.lang">
            <a
              :href="item.href"
              :hreflang="item.lang"
              :lang="item.lang"
              :aria-current="item.lang === locale ? 'true' : undefined"
              >{{ item.label }}</a
            >
          </li>
        </ul>
      </nav>
    </div>
    <p class="docs-footer__legal">{{ ui.footer.license }} © Magic Mídia</p>
  </footer>
</template>
