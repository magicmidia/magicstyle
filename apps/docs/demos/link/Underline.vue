<script setup lang="ts">
import { MsLink } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <div class="ms-u-flex ms-u-flex-wrap ms-u-gap-6">
    <MsLink href="#" underline="none">{{ t.underlineNone }}</MsLink>
    <MsLink href="#" underline="hover">{{ t.underlineHover }}</MsLink>
    <MsLink href="#" underline="always">{{ t.underlineAlways }}</MsLink>
  </div>
</template>
