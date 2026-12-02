<script setup lang="ts">
import { MsSkeleton } from "@magic-style/vue";
</script>

<template>
  <div class="ms-u-w-full ms-u-max-w-sm">
    <MsSkeleton width="60%" height="20px" />
    <MsSkeleton :count="3" />
  </div>
</template>
