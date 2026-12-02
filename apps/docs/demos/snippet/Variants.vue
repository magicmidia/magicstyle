<script setup lang="ts">
import { MsSnippet } from "@magic-style/vue";
</script>

<template>
  <div class="ms-u-grid ms-u-gap-3 ms-u-w-full ms-u-max-w-lg">
    <MsSnippet code="git checkout -b feat/invoices" variant="default" />
    <MsSnippet code="git checkout -b feat/invoices" variant="bordered" />
    <MsSnippet code="git checkout -b feat/invoices" variant="flat" />
    <MsSnippet code="pnpm test --run" tone="success" size="sm" />
    <MsSnippet code="rm -rf node_modules" tone="danger" size="lg" />
  </div>
</template>
