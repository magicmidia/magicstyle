<script setup lang="ts">
import { MsBentoGrid, MsBentoItem } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <div class="ms-u-w-full" style="max-width: 760px">
    <MsBentoGrid :cols="3" gap="md">
      <MsBentoItem :col-span="2" variant="accent">
        <strong>{{ t.bentoMainTitle }}</strong>
        <p class="ms-u-m-0 ms-u-mt-2">{{ t.bentoMainBody }}</p>
      </MsBentoItem>
      <MsBentoItem :row-span="2" variant="elevated">
        <strong>{{ t.bentoSideTitle }}</strong>
        <p class="ms-u-text-muted ms-u-m-0 ms-u-mt-2">{{ t.bentoSideBody }}</p>
      </MsBentoItem>
      <MsBentoItem>
        <strong>{{ t.bentoA }}</strong>
        <p class="ms-u-text-muted ms-u-m-0 ms-u-mt-2">{{ t.bentoABody }}</p>
      </MsBentoItem>
      <MsBentoItem variant="ghost">
        <strong>{{ t.bentoB }}</strong>
        <p class="ms-u-text-muted ms-u-m-0 ms-u-mt-2">{{ t.bentoBBody }}</p>
      </MsBentoItem>
    </MsBentoGrid>
  </div>
</template>
