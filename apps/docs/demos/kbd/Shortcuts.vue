<script setup lang="ts">
import { computed } from "vue";
import { MsKbd } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);

const shortcuts = computed(() => [
  { action: t.search, keys: ["Ctrl", "K"] },
  { action: t.newDoc, keys: ["Ctrl", "Alt", "N"] },
  { action: t.save, keys: ["Ctrl", "S"] },
  { action: t.toggleSidebar, keys: ["Ctrl", "B"] },
  { action: t.help, keys: ["Shift", "?"] },
]);
</script>

<template>
  <dl class="ms-u-grid ms-u-w-full ms-u-max-w-md ms-u-m-0" style="gap: 10px">
    <div
      v-for="shortcut in shortcuts"
      :key="shortcut.action"
      class="ms-u-flex ms-u-items-center ms-u-justify-between ms-u-gap-4"
    >
      <dt>{{ shortcut.action }}</dt>
      <dd class="ms-u-flex ms-u-items-center ms-u-gap-1 ms-u-m-0">
        <template v-for="(key, index) in shortcut.keys" :key="key">
          <span v-if="index > 0" style="opacity: 0.6">+</span>
          <MsKbd variant="outline">{{ key }}</MsKbd>
        </template>
      </dd>
    </div>
  </dl>
</template>
