<script setup lang="ts">
import { ref } from "vue";
import { MsBadge, MsCollapse } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
const open = ref(false);
</script>

<template>
  <div class="ms-u-w-full ms-u-max-w-lg">
    <MsCollapse v-model="open" variant="card">
      <template #title>
        <span class="ms-u-grid" style="gap: 2px; text-align: start">
          <strong>{{ t.orderTitle }}</strong>
          <small style="opacity: 0.7">{{ t.orderMeta }}</small>
        </span>
      </template>
      <template #extra>
        <MsBadge variant="soft" tone="success" pill>{{ t.orderStatus }}</MsBadge>
      </template>
      <dl class="ms-u-grid ms-u-m-0" style="grid-template-columns: 1fr auto; gap: 8px 16px">
        <dt>{{ t.item1 }}</dt>
        <dd class="ms-u-m-0">{{ t.item1Price }}</dd>
        <dt>{{ t.item2 }}</dt>
        <dd class="ms-u-m-0">{{ t.item2Price }}</dd>
        <dt>{{ t.shipping }}</dt>
        <dd class="ms-u-m-0">{{ t.shippingPrice }}</dd>
        <dt>
          <strong>{{ t.total }}</strong>
        </dt>
        <dd class="ms-u-m-0">
          <strong>{{ t.totalPrice }}</strong>
        </dd>
      </dl>
    </MsCollapse>
  </div>
</template>
