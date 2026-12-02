<script setup lang="ts">
import { MsSeparator } from "@magic-style/vue";

const tones = ["primary", "accent", "success", "warning", "danger"] as const;
const thicknesses = [1, 2, 4] as const;
</script>

<template>
  <div class="ms-u-grid ms-u-gap-6 ms-u-w-full ms-u-max-w-md">
    <div class="ms-u-grid ms-u-gap-4">
      <MsSeparator v-for="tone in tones" :key="tone" :tone="tone" :thickness="2" />
    </div>
    <div class="ms-u-grid ms-u-gap-4">
      <MsSeparator
        v-for="thickness in thicknesses"
        :key="thickness"
        :thickness="thickness"
        tone="strong"
      />
    </div>
  </div>
</template>
