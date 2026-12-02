<script setup lang="ts">
import { ref } from "vue";
import {
  MsAlert,
  MsAvatarGroup,
  MsButton,
  MsField,
  MsPagination,
  MsProgressRadial,
  MsRange,
  MsRating,
  MsSegmentedControl,
  MsSwitch,
  MsTab,
  MsTabList,
  MsTabs,
  MsTag,
} from "@magic-style/vue";
import type { LandingCopy } from "./copy.ts";

const props = defineProps<{ copy: LandingCopy["showcase"]; link: (path: string) => string }>();

const notify = ref(true);
const volume = ref(60);
const rating = ref(4);
const page = ref(3);
const plan = ref("pro");
const tab = ref("account");

const team = [
  { name: "Ana Ribeiro" },
  { name: "Lucas Martins" },
  { name: "Sofia Almeida" },
  { name: "Diego Torres" },
];
</script>

<template>
  <ul class="landing-showcase">
    <li class="landing-showcase__item">
      <a class="landing-showcase__name" :href="props.link('/components/button')">Button</a>
      <div class="landing-showcase__stage">
        <MsButton size="sm">{{ props.copy.save }}</MsButton>
        <MsButton size="sm" variant="outline" tone="neutral">{{ props.copy.cancel }}</MsButton>
      </div>
    </li>
    <li class="landing-showcase__item">
      <a class="landing-showcase__name" :href="props.link('/components/switch')">Switch</a>
      <div class="landing-showcase__stage">
        <MsSwitch v-model="notify" :label="props.copy.notifications" />
      </div>
    </li>
    <li class="landing-showcase__item">
      <a class="landing-showcase__name" :href="props.link('/components/range')">Range</a>
      <div class="landing-showcase__stage landing-showcase__stage--fill">
        <MsField :label="props.copy.volume">
          <MsRange v-model="volume" show-value />
        </MsField>
      </div>
    </li>
    <li class="landing-showcase__item">
      <a class="landing-showcase__name" :href="props.link('/components/rating')">Rating</a>
      <div class="landing-showcase__stage">
        <MsField :label="props.copy.rating">
          <MsRating v-model="rating" />
        </MsField>
      </div>
    </li>
    <li class="landing-showcase__item">
      <a class="landing-showcase__name" :href="props.link('/components/tabs')">Tabs</a>
      <div class="landing-showcase__stage">
        <MsTabs v-model="tab" size="sm">
          <MsTabList :aria-label="props.copy.tabs.account">
            <MsTab value="account">{{ props.copy.tabs.account }}</MsTab>
            <MsTab value="team">{{ props.copy.tabs.team }}</MsTab>
            <MsTab value="billing">{{ props.copy.tabs.billing }}</MsTab>
          </MsTabList>
        </MsTabs>
      </div>
    </li>
    <li class="landing-showcase__item">
      <a class="landing-showcase__name" :href="props.link('/components/segmented-control')"
        >Segmented Control</a
      >
      <div class="landing-showcase__stage">
        <MsSegmentedControl
          v-model="plan"
          size="sm"
          :aria-label="props.copy.plan"
          :options="[
            { label: props.copy.plans[0]!, value: 'free' },
            { label: props.copy.plans[1]!, value: 'pro' },
            { label: props.copy.plans[2]!, value: 'team' },
          ]"
        />
      </div>
    </li>
    <li class="landing-showcase__item">
      <a class="landing-showcase__name" :href="props.link('/components/progress-radial')"
        >Progress Radial</a
      >
      <div class="landing-showcase__stage">
        <MsProgressRadial :value="72" show-value :aria-label="props.copy.progress" />
        <MsAvatarGroup :items="team" :max="3" size="md" bordered />
      </div>
    </li>
    <li class="landing-showcase__item">
      <a class="landing-showcase__name" :href="props.link('/components/tag')">Tag</a>
      <div class="landing-showcase__stage">
        <MsTag v-for="tag in props.copy.tags" :key="tag" size="sm" variant="soft">{{ tag }}</MsTag>
      </div>
    </li>
    <li class="landing-showcase__item landing-showcase__item--wide">
      <a class="landing-showcase__name" :href="props.link('/components/alert')">Alert</a>
      <div class="landing-showcase__stage landing-showcase__stage--fill">
        <MsAlert tone="success" variant="soft" size="sm">{{ props.copy.alert }}</MsAlert>
      </div>
    </li>
    <li class="landing-showcase__item landing-showcase__item--wide">
      <a class="landing-showcase__name" :href="props.link('/components/pagination')">Pagination</a>
      <div class="landing-showcase__stage">
        <MsPagination v-model:current-page="page" :total="120" :page-size="10" size="sm" />
      </div>
    </li>
  </ul>
</template>
