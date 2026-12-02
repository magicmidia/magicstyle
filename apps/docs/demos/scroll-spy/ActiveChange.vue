<script setup lang="ts">
import { computed, ref } from "vue";
import { MsScrollSpy, MsTag, type MsScrollSpyItem } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);

const scrollBox = ref<HTMLElement | null>(null);

const items = computed<MsScrollSpyItem[]>(() => [
  { id: "spy-profile", label: t.profile },
  { id: "spy-security", label: t.security },
  { id: "spy-notifications", label: t.notifications },
]);
const current = ref("spy-profile");
const currentLabel = computed(() => items.value.find((i) => i.id === current.value)?.label);
</script>

<template>
  <div
    class="ms-u-grid ms-u-gap-8 ms-u-w-full"
    style="grid-template-columns: 180px 1fr; max-width: 720px"
  >
    <aside class="ms-u-grid ms-u-gap-3" style="align-content: start">
      <MsScrollSpy
        :items="items"
        :container="scrollBox"
        :offset="16"
        @active-change="current = $event"
      />
      <MsTag tone="primary" size="sm" dot>{{ currentLabel }}</MsTag>
    </aside>
    <div
      ref="scrollBox"
      class="ms-u-border ms-u-rounded-lg ms-u-grid ms-u-gap-6"
      style="height: 280px; overflow-y: auto; padding: 16px 16px 200px"
    >
      <section id="spy-profile">
        <h4 class="ms-u-m-0 ms-u-mb-2">{{ t.profile }}</h4>
        <p class="ms-u-m-0" style="line-height: 1.7">{{ t.profileBody }}</p>
      </section>
      <section id="spy-security">
        <h4 class="ms-u-m-0 ms-u-mb-2">{{ t.security }}</h4>
        <p class="ms-u-m-0" style="line-height: 1.7">{{ t.securityBody }}</p>
      </section>
      <section id="spy-notifications">
        <h4 class="ms-u-m-0 ms-u-mb-2">{{ t.notifications }}</h4>
        <p class="ms-u-m-0" style="line-height: 1.7">{{ t.notificationsBody }}</p>
      </section>
    </div>
  </div>
</template>
