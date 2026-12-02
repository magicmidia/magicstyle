<script setup lang="ts">
import { MsSkeleton } from "@magic-style/vue";
</script>

<template>
  <div class="ms-u-grid ms-u-gap-4 ms-u-w-full ms-u-max-w-sm">
    <div class="ms-u-flex ms-u-items-center ms-u-gap-3">
      <MsSkeleton variant="circle" />
      <MsSkeleton variant="avatar" />
      <MsSkeleton variant="button" />
    </div>
    <MsSkeleton variant="rect" />
    <MsSkeleton variant="card" radius="16px" />
  </div>
</template>
