<script setup lang="ts">
import { MsSkeleton } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <ul
    aria-busy="true"
    :aria-label="t.loadingContacts"
    class="ms-u-grid ms-u-gap-4 ms-u-w-full ms-u-max-w-sm ms-u-m-0"
    style="padding: 0; list-style: none"
  >
    <li v-for="row in 4" :key="row" class="ms-u-flex ms-u-items-center ms-u-gap-3">
      <MsSkeleton variant="avatar" />
      <div class="ms-u-flex-1">
        <MsSkeleton width="45%" height="14px" />
        <MsSkeleton width="75%" height="12px" tone="subtle" />
      </div>
      <MsSkeleton variant="button" width="72px" height="32px" />
    </li>
  </ul>
</template>
