<script setup lang="ts">
import { ref } from "vue";
import { MsField, MsMaskedInput } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
const phone = ref("");
const digits = ref("");
const complete = ref(false);
</script>

<template>
  <div class="ms-u-grid ms-u-gap-3 ms-u-w-full ms-u-max-w-sm">
    <MsField :label="t.phone">
      <MsMaskedInput
        v-model="phone"
        v-model:unmasked="digits"
        mask="phone"
        clearable
        @update:model-value="complete = false"
        @complete="complete = true"
      />
    </MsField>
    <dl class="ms-u-grid ms-u-m-0" style="grid-template-columns: auto 1fr; gap: 4px 12px">
      <dt>{{ t.masked }}</dt>
      <dd class="ms-u-m-0">
        <code>{{ phone || "—" }}</code>
      </dd>
      <dt>{{ t.unmasked }}</dt>
      <dd class="ms-u-m-0">
        <code>{{ digits || "—" }}</code>
      </dd>
      <dt>{{ t.completeLabel }}</dt>
      <dd class="ms-u-m-0">{{ complete ? t.yes : t.no }}</dd>
    </dl>
  </div>
</template>
