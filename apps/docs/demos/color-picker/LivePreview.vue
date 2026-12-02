<script setup lang="ts">
import { ref } from "vue";
import { MsCard, MsColorPicker } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);

const label = ref("#10b981");
</script>

<template>
  <div class="ms-u-grid ms-u-gap-4 ms-u-w-full ms-u-max-w-sm">
    <MsCard variant="outline" padding="md">
      <div class="ms-u-flex ms-u-items-center ms-u-gap-3">
        <span
          :style="{ width: '12px', height: '12px', borderRadius: '999px', background: label }"
        />
        <strong>{{ t.labelName }}</strong>
        <span style="margin-inline-start: auto">{{ t.issues }}</span>
      </div>
    </MsCard>
    <MsColorPicker v-model="label" />
  </div>
</template>
