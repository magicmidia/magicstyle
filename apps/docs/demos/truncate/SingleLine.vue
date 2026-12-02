<script setup lang="ts">
import { MsTruncate } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <div class="ms-u-grid ms-u-gap-2 ms-u-w-full ms-u-max-w-xs">
    <strong>{{ t.productName }}</strong>
    <MsTruncate :text="t.productSubtitle" />
  </div>
</template>
