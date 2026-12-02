<script setup lang="ts">
import { MsBadge, MsHoverCard, MsLink } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <div style="font-size: 14px">
    {{ t.builtWith }}
    <MsHoverCard :open-delay="400" :close-delay="300" :width="320">
      <MsLink href="#">magic-style/vue</MsLink>
      <template #content>
        <div class="ms-u-grid ms-u-gap-2" style="font-size: 14px">
          <div class="ms-u-flex ms-u-items-center ms-u-gap-2">
            <strong>magic-style/vue</strong>
            <MsBadge size="sm" tone="neutral" variant="outline">{{ t.public }}</MsBadge>
          </div>
          <span>{{ t.repoDescription }}</span>
          <span style="color: var(--ms-color-text-muted); font-size: 12px">{{ t.repoStats }}</span>
        </div>
      </template>
    </MsHoverCard>
  </div>
</template>
