<script setup lang="ts">
import { ref } from "vue";
import { MsDropzone } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
const files = ref<File[]>([]);
</script>

<template>
  <div class="ms-u-grid ms-u-gap-2 ms-u-w-full ms-u-max-w-md">
    <MsDropzone @files-dropped="files = [...files, ...$event]" />
    <small v-if="files.length">{{ t.selectedCount }} {{ files.length }}</small>
  </div>
</template>
