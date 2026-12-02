<script setup lang="ts">
import { MsDatePicker } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <div class="ms-u-grid ms-u-gap-3 ms-u-w-full ms-u-max-w-xs">
    <p class="ms-u-m-0">{{ t.lockedDate }}</p>
    <MsDatePicker model-value="2026-03-15" disabled />
    <p class="ms-u-m-0">{{ t.requiredDate }}</p>
    <MsDatePicker model-value="2026-03-15" :clearable="false" />
  </div>
</template>
