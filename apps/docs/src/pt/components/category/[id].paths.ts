import { defineRoutes } from "vitepress";
import { categoryRoutes } from "../../../../.vitepress/content/category-page.ts";

export default defineRoutes({
  watch: ["../../../../catalog/*.ts"],
  paths: () => categoryRoutes("pt-BR"),
});
