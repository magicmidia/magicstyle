<script setup lang="ts">
import { MsAlert } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <div class="ms-u-grid ms-u-gap-3 ms-u-w-full ms-u-max-w-xl">
    <MsAlert size="lg" tone="success" icon-style="featured" align="start" :title="t.paymentTitle">
      <p class="ms-u-m-0 ms-u-mb-1">{{ t.paymentLine1 }}</p>
      <p class="ms-u-m-0">{{ t.paymentLine2 }}</p>
    </MsAlert>
    <MsAlert size="sm" tone="info" :description="t.smallDescription" />
  </div>
</template>
