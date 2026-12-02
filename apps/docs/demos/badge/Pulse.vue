<script setup lang="ts">
import { MsBadge } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <div class="ms-u-flex ms-u-flex-wrap ms-u-items-center ms-u-gap-3">
    <MsBadge tone="danger" dot pulse pill>{{ t.live }}</MsBadge>
    <MsBadge tone="success" variant="soft" dot pulse pill>{{ t.systemsOk }}</MsBadge>
    <MsBadge tone="warning" variant="outline" dot pill>{{ t.maintenance }}</MsBadge>
  </div>
</template>
