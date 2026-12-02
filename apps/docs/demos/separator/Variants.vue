<script setup lang="ts">
import { MsSeparator } from "@magic-style/vue";

const variants = ["default", "subtle", "strong", "dashed", "dotted", "gradient"] as const;
</script>

<template>
  <div class="ms-u-grid ms-u-gap-5 ms-u-w-full ms-u-max-w-md">
    <MsSeparator
      v-for="variant in variants"
      :key="variant"
      :variant="variant"
      :label="variant"
      align="start"
    />
  </div>
</template>
