<script setup lang="ts">
import { MsCodeBlock } from "@magic-style/vue";

const code = `import { createApp } from "vue";
import { createMsI18n, createMsToast } from "@magic-style/vue";
import "@magic-style/css";
import App from "./App.vue";

const app = createApp(App);
app.use(createMsI18n({ locale: "en-US" }));
app.use(createMsToast());
app.mount("#app");
`;
</script>

<template>
  <div class="ms-u-w-full ms-u-max-w-2xl">
    <MsCodeBlock :code="code" language="ts" filename="src/main.ts" />
  </div>
</template>
