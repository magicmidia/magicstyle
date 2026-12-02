<script setup lang="ts">
import { MsSeparator } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <article class="ms-u-w-full ms-u-max-w-md" style="line-height: 1.7">
    <p class="ms-u-m-0">{{ t.chapterEnd }}</p>
    <MsSeparator :decorative="false" variant="dotted" spacing="lg" />
    <p class="ms-u-m-0">{{ t.chapterStart }}</p>
  </article>
</template>
