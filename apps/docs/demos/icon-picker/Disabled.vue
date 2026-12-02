<script setup lang="ts">
import { MsIconPicker } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <div class="ms-u-flex ms-u-items-center ms-u-gap-3">
    <MsIconPicker model-value="lock" disabled />
    <span>{{ t.locked }}</span>
  </div>
</template>
