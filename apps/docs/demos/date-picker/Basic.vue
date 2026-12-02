<script setup lang="ts">
import { ref } from "vue";
import { MsDatePicker, type MsDatePickerModelValue } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);

const birthday = ref<MsDatePickerModelValue>("");
</script>

<template>
  <div class="ms-u-grid ms-u-gap-2 ms-u-w-full ms-u-max-w-xs">
    <MsDatePicker v-model="birthday" :placeholder="t.birthday" />
    <p class="ms-u-m-0">
      {{ t.value }} <code>{{ birthday || "—" }}</code>
    </p>
  </div>
</template>
