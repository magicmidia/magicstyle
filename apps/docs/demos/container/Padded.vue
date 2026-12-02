<script setup lang="ts">
import { MsContainer } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <div class="ms-u-grid ms-u-gap-3 ms-u-w-full">
    <MsContainer as="section" max-width="sm" class="ms-u-border ms-u-rounded-md">
      <p class="ms-u-m-0 ms-u-mt-3 ms-u-mb-3">{{ t.padded }}</p>
    </MsContainer>
    <MsContainer as="section" max-width="sm" :padded="false" class="ms-u-border ms-u-rounded-md">
      <p class="ms-u-m-0 ms-u-mt-3 ms-u-mb-3">{{ t.flush }}</p>
    </MsContainer>
  </div>
</template>
