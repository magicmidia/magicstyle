<script setup lang="ts">
import { MsRating } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <div class="ms-u-grid ms-u-gap-2 ms-u-w-full ms-u-max-w-sm">
    <div class="ms-u-flex ms-u-items-center ms-u-gap-2">
      <MsRating :model-value="4" readonly size="sm" :aria-label="t.averageRating" />
      <strong>{{ t.average }}</strong>
      <span>{{ t.reviewCount }}</span>
    </div>
    <p class="ms-u-m-0">{{ t.review }}</p>
    <small>{{ t.reviewAuthor }}</small>
  </div>
</template>
