<script setup lang="ts">
import { MsCodeBlock } from "@magic-style/vue";

const script = `# Install dependencies and start the app
pnpm install --frozen-lockfile
pnpm build
PORT=4173 pnpm preview --host 0.0.0.0 --strictPort --open "http://localhost:4173/dashboard?tab=overview"
`;
</script>

<template>
  <div class="ms-u-w-full ms-u-max-w-2xl">
    <MsCodeBlock :code="script" language="bash" filename="deploy.sh" wrap-lines />
  </div>
</template>
