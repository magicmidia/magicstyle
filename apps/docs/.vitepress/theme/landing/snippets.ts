import type { MsSnippetItem } from "@magic-style/vue";

const PACKAGES = "@magic-style/vue @magic-style/css";

export const INSTALL_SNIPPETS: MsSnippetItem[] = [
  { label: "pnpm", code: `pnpm add ${PACKAGES}`, language: "bash" },
  { label: "npm", code: `npm install ${PACKAGES}`, language: "bash" },
  { label: "yarn", code: `yarn add ${PACKAGES}`, language: "bash" },
  { label: "bun", code: `bun add ${PACKAGES}`, language: "bash" },
];

/** Setup snippets; the Vite one registers the reader's locale (the page language). */
export const setupCode = (locale: string) => ({
  vite: `import { createApp } from "vue";
import { createMsI18n } from "@magic-style/vue";
import "@magic-style/css";
import App from "./App.vue";

createApp(App)
  .use(createMsI18n({ locale: "${locale}" }))
  .mount("#app");`,
  inertia: `import "@magic-style/css";
import { createInertiaApp } from "@inertiajs/vue3";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import { createSSRApp, h, type DefineComponent } from "vue";
import { createMsI18n } from "@magic-style/vue";

createInertiaApp({
  resolve: (name) =>
    resolvePageComponent(
      \`./Pages/\${name}.vue\`,
      import.meta.glob<DefineComponent>("./Pages/**/*.vue"),
    ),
  setup({ el, App, props, plugin }) {
    const locale = props.initialPage.props.locale as string;
    createSSRApp({ render: () => h(App, props) })
      .use(plugin)
      .use(createMsI18n({ locale }))
      .mount(el);
  },
});`,
  css: `<!doctype html>
<html lang="${locale}" data-ms-theme="magic" data-ms-color-mode="system">
  <head>
    <!-- node_modules/@magic-style/css/dist/index.css, copied or served by your build -->
    <link rel="stylesheet" href="/css/magic-style.css" />
  </head>
  <body>
    <button class="ms-button" data-variant="solid" data-tone="primary" data-size="md">
      <span class="ms-button-label">Magic-Style</span>
    </button>
  </body>
</html>`,
});

/** "Built for Laravel" section: the same screen from the controller and from the page. */
export const INERTIA_SHOWCASE = {
  controller: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Invoice;
use Inertia\\Inertia;
use Inertia\\Response;

final class InvoiceController
{
    public function index(): Response
    {
        return Inertia::render('Invoices/Index', [
            'invoices' => Invoice::query()->latest()->paginate(10),
            'locale' => app()->getLocale(),
        ]);
    }
}`,
  page: `<script setup lang="ts">
import { Link, router } from "@inertiajs/vue3";
import { MsBadge, MsButton, MsCard, MsPagination } from "@magic-style/vue";

defineProps<{ invoices: Paginated<Invoice> }>();
</script>

<template>
  <MsCard title="Invoices">
    <template #actions>
      <MsButton :as="Link" href="/invoices/create">New invoice</MsButton>
    </template>
    <InvoiceTable :rows="invoices.data" />
    <MsPagination
      :total="invoices.total"
      :page-size="invoices.per_page"
      :current-page="invoices.current_page"
      @change="(page) => router.get('/invoices', { page })"
    />
  </MsCard>
</template>`,
} as const;
