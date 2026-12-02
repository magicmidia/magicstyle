import "./styles/layers.css";
import DefaultTheme from "vitepress/theme-without-fonts";
import type { Theme } from "vitepress";
import { defineAsyncComponent } from "vue";
import "@magic-style/css";
import "./styles/fonts.css";
import "./styles/vars.css";
import "./styles/docs.css";
import "./landing/landing.css";
import "./pages/pages.css";
import Layout from "./Layout.vue";
import ComponentHeader from "./components/ComponentHeader.vue";
import Demo from "./components/Demo.vue";

// Page tools load with the pages that use them, not with every guide or component page.
const LandingLayout = defineAsyncComponent(() => import("./landing/LandingLayout.vue"));
const ThemeBuilder = defineAsyncComponent(() => import("./pages/ThemeBuilder.vue"));
const ThemeGallery = defineAsyncComponent(() => import("./pages/ThemeGallery.vue"));
const TokenExplorer = defineAsyncComponent(() => import("./pages/TokenExplorer.vue"));
const ComponentIndex = defineAsyncComponent(() => import("./pages/ComponentIndex.vue"));
const PropsPlayground = defineAsyncComponent(() => import("./components/PropsPlayground.vue"));

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component("Demo", Demo);
    app.component("ComponentHeader", ComponentHeader);
    app.component("LandingLayout", LandingLayout);
    app.component("ThemeGallery", ThemeGallery);
    app.component("ThemeBuilder", ThemeBuilder);
    app.component("TokenExplorer", TokenExplorer);
    app.component("ComponentIndex", ComponentIndex);
    app.component("PropsPlayground", PropsPlayground);
  },
} satisfies Theme;
