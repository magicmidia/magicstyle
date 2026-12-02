<script setup lang="ts">
import type { CategoryId } from "../../../catalog/types.ts";

defineProps<{ category: CategoryId }>();

/** 24×24 stroke icons, one per catalog category. */
const PATHS: Record<CategoryId, string[]> = {
  actions: ["M4 7h16v10H4z", "M8 12h8"],
  forms: ["M4 5h16v5H4z", "M4 14h16v5H4z", "M7 7.5h4", "M7 16.5h7"],
  pickers: ["M4 6h16v4H4z", "M16 7.5l1 1 1-1", "M4 13h16v7H4z", "M7 16.5h6"],
  overlays: ["M3 8h12v12H3z", "M9 4h12v12H9z"],
  feedback: ["M12 3l9 16H3z", "M12 9v4", "M12 16h.01"],
  navigation: ["M4 6h16", "M4 12h10", "M4 18h6", "M17 15l3 3-3 3"],
  layout: ["M3 4h18v16H3z", "M9 4v16", "M9 10h12"],
  data: ["M4 5h16v14H4z", "M4 10h16", "M4 15h16", "M10 5v14"],
};
</script>

<template>
  <svg
    class="docs-category-icon"
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path v-for="d in PATHS[category]" :key="d" :d="d" />
  </svg>
</template>
