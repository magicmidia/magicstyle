<script setup lang="ts">
import { MsBadge } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <div class="ms-u-flex ms-u-flex-wrap ms-u-items-center ms-u-gap-3">
    <MsBadge>{{ t.new }}</MsBadge>
    <MsBadge variant="outline">{{ t.beta }}</MsBadge>
    <MsBadge variant="soft">{{ t.draft }}</MsBadge>
  </div>
</template>
