<script setup lang="ts">
import { MsKbd } from "@magic-style/vue";
</script>

<template>
  <div class="ms-u-grid ms-u-gap-4">
    <div class="ms-u-flex ms-u-flex-wrap ms-u-items-center ms-u-gap-3">
      <MsKbd variant="raised">Shift</MsKbd>
      <MsKbd variant="outline">Shift</MsKbd>
      <MsKbd variant="flat">Shift</MsKbd>
    </div>
    <div class="ms-u-flex ms-u-flex-wrap ms-u-items-center ms-u-gap-3">
      <MsKbd size="xs">Tab</MsKbd>
      <MsKbd size="sm">Tab</MsKbd>
      <MsKbd size="md">Tab</MsKbd>
      <MsKbd size="lg">Tab</MsKbd>
    </div>
    <div class="ms-u-flex ms-u-flex-wrap ms-u-items-center ms-u-gap-3">
      <MsKbd tone="primary">Enter</MsKbd>
      <MsKbd tone="success">Y</MsKbd>
      <MsKbd tone="danger">Delete</MsKbd>
      <MsKbd tone="info">?</MsKbd>
      <MsKbd tone="warning">F5</MsKbd>
    </div>
  </div>
</template>
