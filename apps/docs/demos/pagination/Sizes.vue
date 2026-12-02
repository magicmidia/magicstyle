<script setup lang="ts">
import { ref } from "vue";
import { MsPagination } from "@magic-style/vue";
const page = ref(3);
const sizes = ["sm", "md", "lg"] as const;
</script>

<template>
  <div class="ms-u-grid ms-u-gap-4 ms-u-justify-items-center">
    <MsPagination
      v-for="size in sizes"
      :key="size"
      v-model:current-page="page"
      :size="size"
      :total="90"
      :show-total="false"
    />
  </div>
</template>
