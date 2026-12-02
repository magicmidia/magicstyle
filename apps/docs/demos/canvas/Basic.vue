<script setup lang="ts">
import { MsButton, MsCanvas } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <MsCanvas class="ms-u-max-w-2xl">
    <div class="ms-u-grid ms-u-gap-3 ms-u-justify-items-center ms-u-text-center">
      <h3 class="ms-u-m-0">{{ t.emptyTitle }}</h3>
      <p class="ms-u-text-muted ms-u-m-0 ms-u-max-w-sm">{{ t.emptyBody }}</p>
      <MsButton>{{ t.addNode }}</MsButton>
    </div>
  </MsCanvas>
</template>
