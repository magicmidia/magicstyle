<script setup lang="ts">
import { MsProgressRadial } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <div class="ms-u-flex ms-u-items-center ms-u-gap-4">
    <MsProgressRadial size="xl" tone="success" :value="18" :max="24" :aria-label="t.tasksDone">
      <div class="ms-u-grid ms-u-justify-items-center" style="line-height: 1.2">
        <strong style="font-size: 20px">18/24</strong>
        <span style="font-size: 11px">{{ t.tasks }}</span>
      </div>
    </MsProgressRadial>
    <div class="ms-u-grid ms-u-gap-1" style="font-size: 14px">
      <strong>{{ t.sprintTitle }}</strong>
      <span>{{ t.sprintDetail }}</span>
    </div>
  </div>
</template>
