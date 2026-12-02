import { defineRoutes } from "vitepress";
import { componentRoutes } from "../../../.vitepress/content/component-page.ts";

export default defineRoutes({
  watch: [
    "../../../demos/**/meta.json",
    "../../../catalog/*.ts",
    "../../../.vitepress/generated/api/*.json",
    "../../../i18n/api/*.json",
  ],
  paths: () => componentRoutes("es-ES"),
});
