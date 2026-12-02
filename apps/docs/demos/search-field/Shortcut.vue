<script setup lang="ts">
import { ref } from "vue";
import { MsSearchField } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
const query = ref("");
</script>

<template>
  <div class="ms-u-w-full ms-u-max-w-sm">
    <MsSearchField v-model="query" shortcut="⌘K" :placeholder="t.docsPlaceholder" />
  </div>
</template>
