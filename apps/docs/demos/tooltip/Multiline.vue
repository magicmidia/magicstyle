<script setup lang="ts">
import { MsButton, MsTooltip } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <div class="ms-u-flex ms-u-items-center ms-u-gap-1 ms-u-m-0" style="font-size: 14px">
    {{ t.feeLabel }}
    <MsTooltip :max-width="240" tone="dark" placement="bottom" :content="t.feeExplanation">
      <MsButton variant="text" size="xs" :aria-label="t.feeHelp">ⓘ</MsButton>
    </MsTooltip>
  </div>
</template>
