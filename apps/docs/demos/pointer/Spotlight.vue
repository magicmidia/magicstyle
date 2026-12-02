<script setup lang="ts">
import { ref } from "vue";
import { MsButton, MsPointer, MsSwitch } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
const enabled = ref(false);
</script>

<template>
  <div class="ms-u-grid ms-u-gap-4 ms-u-justify-items-start">
    <MsSwitch v-model="enabled" :label="t.spotlightToggle" />
    <div class="ms-u-flex ms-u-flex-wrap ms-u-gap-2">
      <MsButton variant="outline" tone="neutral">{{ t.hoverMe }}</MsButton>
      <MsButton variant="soft">{{ t.orMe }}</MsButton>
    </div>
    <MsPointer v-if="enabled" variant="spotlight" />
  </div>
</template>
