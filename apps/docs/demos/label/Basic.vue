<script setup lang="ts">
import { ref } from "vue";
import { MsInput, MsLabel } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
const email = ref("");
</script>

<template>
  <div class="ms-u-grid ms-u-w-full ms-u-max-w-sm" style="gap: 6px">
    <MsLabel for="label-demo-email">{{ t.email }}</MsLabel>
    <MsInput id="label-demo-email" v-model="email" type="email" :placeholder="t.emailPlaceholder" />
  </div>
</template>
