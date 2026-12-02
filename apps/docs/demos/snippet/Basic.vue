<script setup lang="ts">
import { MsSnippet } from "@magic-style/vue";
</script>

<template>
  <div class="ms-u-grid ms-u-gap-3 ms-u-w-full ms-u-max-w-lg">
    <MsSnippet code="npx degit magicmidia/starter my-app" />
    <MsSnippet code="cd my-app && pnpm dev" />
  </div>
</template>
