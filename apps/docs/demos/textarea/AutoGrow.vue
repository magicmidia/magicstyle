<script setup lang="ts">
import { ref } from "vue";
import { MsButton, MsTextarea } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
const message = ref("");
</script>

<template>
  <div class="ms-u-grid ms-u-gap-2 ms-u-w-full ms-u-max-w-md">
    <MsTextarea
      v-model="message"
      auto-grow
      :rows="1"
      resize="none"
      :placeholder="t.messagePlaceholder"
      :aria-label="t.message"
    />
    <div class="ms-u-flex ms-u-justify-end">
      <MsButton size="sm" :disabled="!message.trim()">{{ t.send }}</MsButton>
    </div>
  </div>
</template>
