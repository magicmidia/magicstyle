import type { Category } from "./types.ts";

export const CATEGORIES: Category[] = [
  {
    id: "actions",
    title: { "pt-BR": "Ações", "en-US": "Actions", "es-ES": "Acciones" },
    description: {
      "pt-BR": "Botões e controles que disparam ações ou alternam estados.",
      "en-US": "Buttons and controls that trigger actions or toggle states.",
      "es-ES": "Botones y controles que ejecutan acciones o alternan estados.",
    },
  },
  {
    id: "forms",
    title: { "pt-BR": "Formulários", "en-US": "Forms", "es-ES": "Formularios" },
    description: {
      "pt-BR": "Campos, rótulos e controles para coletar e validar dados.",
      "en-US": "Fields, labels and controls to collect and validate data.",
      "es-ES": "Campos, etiquetas y controles para recoger y validar datos.",
    },
  },
  {
    id: "pickers",
    title: { "pt-BR": "Seletores", "en-US": "Pickers", "es-ES": "Selectores" },
    description: {
      "pt-BR": "Seletores de valores ricos: opções, datas, cores, ícones e comandos.",
      "en-US": "Rich value pickers: options, dates, colors, icons and commands.",
      "es-ES": "Selectores de valores enriquecidos: opciones, fechas, colores, iconos y comandos.",
    },
  },
  {
    id: "overlays",
    title: { "pt-BR": "Sobreposições", "en-US": "Overlays", "es-ES": "Superposiciones" },
    description: {
      "pt-BR": "Camadas sobre a página: diálogos, gavetas, menus, popovers e dicas.",
      "en-US": "Layers over the page: dialogs, drawers, menus, popovers and tooltips.",
      "es-ES": "Capas sobre la página: diálogos, cajones, menús, popovers y tooltips.",
    },
  },
  {
    id: "feedback",
    title: { "pt-BR": "Feedback", "en-US": "Feedback", "es-ES": "Retroalimentación" },
    description: {
      "pt-BR": "Mensagens, estados de carregamento e notificações para o usuário.",
      "en-US": "Messages, loading states and notifications for the user.",
      "es-ES": "Mensajes, estados de carga y notificaciones para el usuario.",
    },
  },
  {
    id: "navigation",
    title: { "pt-BR": "Navegação", "en-US": "Navigation", "es-ES": "Navegación" },
    description: {
      "pt-BR": "Estruturas para se mover entre páginas, seções e etapas.",
      "en-US": "Structures to move between pages, sections and steps.",
      "es-ES": "Estructuras para moverse entre páginas, secciones y pasos.",
    },
  },
  {
    id: "layout",
    title: {
      "pt-BR": "Layout e superfícies",
      "en-US": "Layout & surfaces",
      "es-ES": "Diseño y superficies",
    },
    description: {
      "pt-BR": "Superfícies, grades e estruturas de página e de aplicação.",
      "en-US": "Surfaces, grids and page and application structures.",
      "es-ES": "Superficies, cuadrículas y estructuras de página y de aplicación.",
    },
  },
  {
    id: "data",
    title: { "pt-BR": "Dados e conteúdo", "en-US": "Data & content", "es-ES": "Datos y contenido" },
    description: {
      "pt-BR": "Exibição de conteúdo e dados: tabelas, listas, código, mídia e mais.",
      "en-US": "Content and data display: tables, lists, code, media and more.",
      "es-ES": "Visualización de contenido y datos: tablas, listas, código, multimedia y más.",
    },
  },
];
