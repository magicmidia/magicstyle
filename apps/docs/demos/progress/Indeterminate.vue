<script setup lang="ts">
import { MsProgress } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <div class="ms-u-grid ms-u-gap-4 ms-u-w-full ms-u-max-w-md">
    <MsProgress indeterminate :label="t.preparingExport" />
    <MsProgress :model-value="64" striped animated tone="success" :label="t.deploying" show-value />
  </div>
</template>
