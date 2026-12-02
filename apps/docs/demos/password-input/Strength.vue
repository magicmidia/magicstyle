<script setup lang="ts">
import { ref } from "vue";
import { MsField, MsPasswordInput } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
const password = ref("");
</script>

<template>
  <div class="ms-u-w-full ms-u-max-w-sm">
    <MsField :label="t.newPassword">
      <MsPasswordInput
        v-model="password"
        autocomplete="new-password"
        show-strength-meter
        show-criteria
      />
    </MsField>
  </div>
</template>
