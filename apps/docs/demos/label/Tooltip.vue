<script setup lang="ts">
import { ref } from "vue";
import { MsInput, MsLabel } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
const webhook = ref("");
</script>

<template>
  <div class="ms-u-grid ms-u-w-full ms-u-max-w-sm" style="gap: 6px">
    <MsLabel for="label-demo-webhook" :tooltip="t.webhookHelp">{{ t.webhook }}</MsLabel>
    <MsInput id="label-demo-webhook" v-model="webhook" type="url" placeholder="https://" />
  </div>
</template>
