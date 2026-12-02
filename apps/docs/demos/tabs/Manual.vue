<script setup lang="ts">
import { MsTab, MsTabList, MsTabPanel, MsTabPanels, MsTabs } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);
</script>

<template>
  <div class="ms-u-w-full ms-u-max-w-lg">
    <MsTabs default-value="open" activation-mode="manual" variant="enclosed">
      <MsTabList :aria-label="t.issues">
        <MsTab value="open">{{ t.openIssues }}</MsTab>
        <MsTab value="closed">{{ t.closedIssues }}</MsTab>
        <MsTab value="archived" disabled>{{ t.archivedIssues }}</MsTab>
      </MsTabList>
      <MsTabPanels>
        <MsTabPanel value="open" lazy>
          <p class="ms-u-m-0 ms-u-mt-4">{{ t.openBody }}</p>
        </MsTabPanel>
        <MsTabPanel value="closed" lazy>
          <p class="ms-u-m-0 ms-u-mt-4">{{ t.closedBody }}</p>
        </MsTabPanel>
      </MsTabPanels>
    </MsTabs>
  </div>
</template>
