<script setup lang="ts">
import { MsBadge, MsParallax } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <div class="ms-u-w-full" style="border-radius: 12px; overflow: hidden">
    <MsParallax :height="180">
      <template #background>
        <svg
          viewBox="0 0 400 300"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          class="ms-u-w-full"
          style="position: absolute; inset: -30% 0; height: 160%"
        >
          <rect width="400" height="300" fill="#064e3b" />
          <circle cx="60" cy="80" r="70" fill="#10b981" opacity="0.5" />
          <circle cx="330" cy="60" r="50" fill="#34d399" opacity="0.4" />
          <circle cx="250" cy="240" r="90" fill="#059669" opacity="0.5" />
        </svg>
      </template>
      <div
        class="ms-u-flex ms-u-flex-wrap ms-u-items-center ms-u-justify-between ms-u-gap-3"
        style="height: 180px; padding: 24px 32px; color: #fff"
      >
        <div class="ms-u-grid ms-u-gap-1">
          <strong style="font-size: 1.25rem">{{ t.bannerTitle }}</strong>
          <span style="opacity: 0.85">{{ t.bannerText }}</span>
        </div>
        <MsBadge tone="success" pill>{{ t.bannerBadge }}</MsBadge>
      </div>
    </MsParallax>
  </div>
</template>
