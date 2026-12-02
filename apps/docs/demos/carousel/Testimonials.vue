<script setup lang="ts">
import { computed } from "vue";
import { MsAvatar, MsCarousel, MsCarouselSlide } from "@magic-style/vue";
import strings from "./strings.json";
import { useDemoStrings } from "../../.vitepress/theme/composables/useDemoStrings.ts";
const t = useDemoStrings(strings);

const reviews = computed(() => [
  { name: "Patrícia Gomes", role: t.review1Role, quote: t.review1Quote },
  { name: "Henrique Barros", role: t.review2Role, quote: t.review2Quote },
  { name: "Lívia Santos", role: t.review3Role, quote: t.review3Quote },
]);
</script>

<template>
  <div class="ms-u-w-full ms-u-max-w-xl">
    <MsCarousel :total-slides="reviews.length" :show-arrows="false">
      <MsCarouselSlide v-for="review in reviews" :key="review.name">
        <figure
          class="ms-u-grid ms-u-justify-items-center ms-u-gap-4 ms-u-m-0 ms-u-text-center"
          style="padding: 32px 32px 48px"
        >
          <blockquote class="ms-u-m-0" style="font-size: 1.0625rem">{{ review.quote }}</blockquote>
          <figcaption class="ms-u-flex ms-u-items-center ms-u-gap-3" style="text-align: start">
            <MsAvatar :name="review.name" tone="primary" size="sm" />
            <span class="ms-u-grid">
              <strong>{{ review.name }}</strong>
              <small style="opacity: 0.7">{{ review.role }}</small>
            </span>
          </figcaption>
        </figure>
      </MsCarouselSlide>
    </MsCarousel>
  </div>
</template>
