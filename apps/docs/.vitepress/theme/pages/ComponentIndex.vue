<script setup lang="ts">
import { computed, ref } from "vue";
import { useData, withBase } from "vitepress";
import { MsBadge, MsInput } from "@magic-style/vue";
import { COMPONENTS } from "../../../catalog/components.ts";
import { CATEGORIES } from "../../../catalog/categories.ts";
import { keywordsOf } from "../../../catalog/keywords.ts";
import type { CategoryId } from "../../../catalog/types.ts";
import CategoryIcon from "./CategoryIcon.vue";
import { PAGES } from "./strings.ts";
import { siteLang } from "../i18n/ui.ts";

/** Without `category`: every category, with a filter. With it: that category only. */
const props = defineProps<{ category?: CategoryId }>();

const { lang } = useData();
const locale = computed(() => siteLang(lang.value));
const s = computed(() => PAGES[locale.value].index);
const prefix = computed(() => ({ "en-US": "", "pt-BR": "/pt", "es-ES": "/es" })[locale.value]);
const href = (path: string) => withBase(`${prefix.value}${path}`);

const query = ref("");
const fold = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** Everything a reader may type: titles in every language, names, aliases. */
const haystacks = new Map(
  COMPONENTS.map((entry) => [
    entry.slug,
    fold(
      [
        entry.slug,
        ...Object.values(entry.title),
        ...Object.values(entry.description),
        ...entry.components,
        ...keywordsOf(entry.slug),
      ].join(" "),
    ),
  ]),
);

const groups = computed(() => {
  const terms = fold(query.value).split(/\s+/).filter(Boolean);
  const collator = new Intl.Collator(locale.value);
  return CATEGORIES.filter((category) => !props.category || category.id === props.category)
    .map((category) => ({
      category,
      items: COMPONENTS.filter(
        (entry) =>
          entry.category === category.id &&
          terms.every((term) => haystacks.get(entry.slug)!.includes(term)),
      ).sort((a, b) => collator.compare(a.title[locale.value], b.title[locale.value])),
    }))
    .filter((group) => group.items.length > 0);
});
const total = computed(() => groups.value.reduce((sum, group) => sum + group.items.length, 0));
</script>

<template>
  <div class="docs-index">
    <div class="docs-index__toolbar">
      <MsInput
        v-model="query"
        type="search"
        size="sm"
        clearable
        :placeholder="s.search"
        :aria-label="s.search"
        class="docs-index__search"
      />
      <span class="docs-index__count" role="status">
        {{ s.results.replace("{n}", String(total)) }}
      </span>
      <a v-if="props.category" class="docs-index__back" :href="href('/components/')">
        ← {{ s.back }}
      </a>
    </div>

    <p v-if="total === 0" class="docs-index__empty">{{ s.empty }}</p>

    <section
      v-for="group in groups"
      :key="group.category.id"
      class="docs-index__group"
      :aria-labelledby="`index-${group.category.id}`"
    >
      <header v-if="!props.category" class="docs-index__group-head">
        <h2 :id="`index-${group.category.id}`" class="docs-index__group-title">
          <a :href="href(`/components/category/${group.category.id}`)">
            {{ group.category.title[locale] }}
          </a>
        </h2>
        <p>{{ group.category.description[locale] }}</p>
      </header>
      <h2 v-else :id="`index-${group.category.id}`" class="ms-visually-hidden">
        {{ group.category.title[locale] }}
      </h2>
      <ul class="docs-index__grid">
        <li v-for="entry in group.items" :key="entry.slug">
          <a class="docs-index__card" :href="href(`/components/${entry.slug}`)">
            <span class="docs-index__icon"><CategoryIcon :category="entry.category" /></span>
            <span class="docs-index__title">
              {{ entry.title[locale] }}
              <MsBadge v-if="entry.status" size="sm" variant="soft" tone="primary">
                {{ s.status[entry.status] }}
              </MsBadge>
            </span>
            <span class="docs-index__desc">{{ entry.description[locale] }}</span>
            <code class="docs-index__names">{{ entry.components.join(", ") }}</code>
          </a>
        </li>
      </ul>
    </section>
  </div>
</template>
