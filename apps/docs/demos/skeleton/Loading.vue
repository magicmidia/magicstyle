<script setup lang="ts">
import { ref } from "vue";
import { MsAvatar, MsSkeleton, MsSwitch } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);

const loading = ref(true);
</script>

<template>
  <div class="ms-u-grid ms-u-gap-5 ms-u-w-full ms-u-max-w-sm">
    <MsSwitch v-model="loading" :label="t.simulateLoading" />
    <div :aria-busy="loading" class="ms-u-flex ms-u-gap-3" style="min-height: 64px">
      <template v-if="loading">
        <MsSkeleton variant="avatar" />
        <div class="ms-u-flex-1">
          <MsSkeleton width="50%" height="16px" />
          <MsSkeleton :count="2" />
        </div>
      </template>
      <template v-else>
        <MsAvatar name="Beatriz Nogueira" size="lg" />
        <div style="font-size: 14px">
          <strong>Beatriz Nogueira</strong>
          <p class="ms-u-m-0 ms-u-mt-1">{{ t.bio }}</p>
        </div>
      </template>
    </div>
  </div>
</template>
