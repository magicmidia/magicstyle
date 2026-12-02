<script setup lang="ts">
import { MsButton } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <div class="ms-u-grid ms-u-gap-3 ms-u-w-full ms-u-max-w-sm">
    <div class="ms-u-flex ms-u-flex-wrap ms-u-gap-2">
      <MsButton pill>{{ t.subscribe }}</MsButton>
      <MsButton shape="square" variant="outline" tone="neutral">{{ t.filters }}</MsButton>
      <MsButton wide>{{ t.getStarted }}</MsButton>
    </div>
    <MsButton block>{{ t.signIn }}</MsButton>
  </div>
</template>
