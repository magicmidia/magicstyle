/** Docs-site chrome strings (the components translate themselves via MsProvider `locale`). */
export type SiteLang = "pt-BR" | "en-US" | "es-ES";

export interface UiStrings {
  playground: { controls: string; reset: string; none: string; code: string };
  demo: {
    mode: string;
    options: string;
    site: string;
    light: string;
    dark: string;
    direction: string;
    ltr: string;
    rtl: string;
    expand: string;
    collapse: string;
    language: string;
  };
  since: string;
  notFound: { title: string; text: string; home: string; popular: string };
  footer: {
    themes: string;
    docs: string;
    components: string;
    community: string;
    language: string;
    issues: string;
    releases: string;
    changelog: string;
    contributing: string;
    license: string;
  };
  exposed: string;
  slotProps: string;
  payload: string;
  deprecated: string;
  soon: string;
  apgTitle: string;
  customize: string;
  theme: string;
  density: string;
  radius: string;
  contrast: string;
  reset: string;
  densities: { compact: string; comfortable: string; spacious: string };
  radii: { sharp: string; subtle: string; medium: string; rounded: string };
  contrasts: { normal: string; high: string };
  preview: string;
  code: string;
  copy: string;
  copied: string;
  props: string;
  events: string;
  slots: string;
  name: string;
  type: string;
  default: string;
  description: string;
  required: string;
  noApi: string;
  englishOnly: string;
  viewSource: string;
  reportIssue: string;
  import: string;
  openStackBlitz: string;
  viewport: string;
  viewports: { desktop: string; tablet: string; mobile: string };
}

export const UI: Record<SiteLang, UiStrings> = {
  "pt-BR": {
    playground: { controls: "Props", reset: "Restaurar", none: "(nenhum)", code: "Código gerado" },
    demo: {
      mode: "Modo",
      options: "Opções da prévia",
      site: "Do site",
      light: "Claro",
      dark: "Escuro",
      direction: "Direção",
      ltr: "LTR",
      rtl: "RTL",
      expand: "Mostrar código completo",
      collapse: "Recolher código",
      language: "Linguagem do código",
    },
    since: "Adicionado na versão {version}",
    notFound: {
      title: "Página não encontrada",
      text: "O endereço pode ter mudado. Tente a busca ou um destes atalhos:",
      home: "Voltar ao início",
      popular: "Mais visitados",
    },
    footer: {
      themes: "Temas",
      docs: "Documentação",
      components: "Componentes",
      community: "Comunidade",
      language: "Idioma",
      issues: "Reportar problema",
      releases: "Versões",
      changelog: "Changelog",
      contributing: "Contribuir",
      license: "Distribuído sob a licença MIT.",
    },
    exposed: "Expostos (ref)",
    slotProps: "Props do slot",
    payload: "Argumentos",
    deprecated: "obsoleto",
    soon: "em breve",
    apgTitle: "Implementa um padrão do WAI-ARIA Authoring Practices Guide",
    customize: "Personalizar",
    theme: "Tema",
    density: "Densidade",
    radius: "Raio",
    contrast: "Contraste",
    reset: "Restaurar padrão",
    densities: { compact: "Compacta", comfortable: "Confortável", spacious: "Espaçosa" },
    radii: { sharp: "Reto", subtle: "Sutil", medium: "Médio", rounded: "Arredondado" },
    contrasts: { normal: "Normal", high: "Alto" },
    preview: "Visualização",
    code: "Código",
    copy: "Copiar código",
    copied: "Copiado!",
    props: "Props",
    events: "Eventos",
    slots: "Slots",
    name: "Nome",
    type: "Tipo",
    default: "Padrão",
    description: "Descrição",
    required: "obrigatório",
    noApi: "Sem itens.",
    englishOnly: "Descrição disponível em inglês.",
    viewSource: "Código-fonte",
    reportIssue: "Reportar problema",
    import: "Importação",
    openStackBlitz: "Abrir no StackBlitz",
    viewport: "Largura da prévia",
    viewports: { desktop: "Desktop", tablet: "Tablet", mobile: "Celular" },
  },
  "en-US": {
    playground: { controls: "Props", reset: "Reset", none: "(none)", code: "Generated code" },
    demo: {
      mode: "Mode",
      options: "Preview options",
      site: "Site",
      light: "Light",
      dark: "Dark",
      direction: "Direction",
      ltr: "LTR",
      rtl: "RTL",
      expand: "Show full code",
      collapse: "Collapse code",
      language: "Code language",
    },
    since: "Added in version {version}",
    notFound: {
      title: "Page not found",
      text: "The address may have changed. Try the search or one of these shortcuts:",
      home: "Take me home",
      popular: "Popular pages",
    },
    footer: {
      themes: "Themes",
      docs: "Docs",
      components: "Components",
      community: "Community",
      language: "Language",
      issues: "Report an issue",
      releases: "Releases",
      changelog: "Changelog",
      contributing: "Contributing",
      license: "Released under the MIT License.",
    },
    exposed: "Exposed (ref)",
    slotProps: "Slot props",
    payload: "Payload",
    deprecated: "deprecated",
    soon: "coming soon",
    apgTitle: "Implements a WAI-ARIA Authoring Practices Guide pattern",
    customize: "Customize",
    theme: "Theme",
    density: "Density",
    radius: "Radius",
    contrast: "Contrast",
    reset: "Reset to default",
    densities: { compact: "Compact", comfortable: "Comfortable", spacious: "Spacious" },
    radii: { sharp: "Sharp", subtle: "Subtle", medium: "Medium", rounded: "Rounded" },
    contrasts: { normal: "Normal", high: "High" },
    preview: "Preview",
    code: "Code",
    copy: "Copy code",
    copied: "Copied!",
    props: "Props",
    events: "Events",
    slots: "Slots",
    name: "Name",
    type: "Type",
    default: "Default",
    description: "Description",
    required: "required",
    noApi: "None.",
    englishOnly: "Description available in English.",
    viewSource: "Source",
    reportIssue: "Report an issue",
    import: "Import",
    openStackBlitz: "Open in StackBlitz",
    viewport: "Preview width",
    viewports: { desktop: "Desktop", tablet: "Tablet", mobile: "Mobile" },
  },
  "es-ES": {
    playground: {
      controls: "Props",
      reset: "Restablecer",
      none: "(ninguno)",
      code: "Código generado",
    },
    demo: {
      mode: "Modo",
      options: "Opciones de la vista previa",
      site: "Del sitio",
      light: "Claro",
      dark: "Oscuro",
      direction: "Dirección",
      ltr: "LTR",
      rtl: "RTL",
      expand: "Mostrar el código completo",
      collapse: "Contraer el código",
      language: "Lenguaje del código",
    },
    since: "Añadido en la versión {version}",
    notFound: {
      title: "Página no encontrada",
      text: "La dirección puede haber cambiado. Prueba la búsqueda o uno de estos atajos:",
      home: "Volver al inicio",
      popular: "Más visitadas",
    },
    footer: {
      themes: "Temas",
      docs: "Documentación",
      components: "Componentes",
      community: "Comunidad",
      language: "Idioma",
      issues: "Reportar un problema",
      releases: "Versiones",
      changelog: "Changelog",
      contributing: "Contribuir",
      license: "Publicado bajo la licencia MIT.",
    },
    exposed: "Expuestos (ref)",
    slotProps: "Props del slot",
    payload: "Argumentos",
    deprecated: "obsoleto",
    soon: "próximamente",
    apgTitle: "Implementa un patrón de WAI-ARIA Authoring Practices Guide",
    customize: "Personalizar",
    theme: "Tema",
    density: "Densidad",
    radius: "Radio",
    contrast: "Contraste",
    reset: "Restablecer",
    densities: { compact: "Compacta", comfortable: "Cómoda", spacious: "Amplia" },
    radii: { sharp: "Recto", subtle: "Sutil", medium: "Medio", rounded: "Redondeado" },
    contrasts: { normal: "Normal", high: "Alto" },
    preview: "Vista previa",
    code: "Código",
    copy: "Copiar código",
    copied: "¡Copiado!",
    props: "Props",
    events: "Eventos",
    slots: "Slots",
    name: "Nombre",
    type: "Tipo",
    default: "Predeterminado",
    description: "Descripción",
    required: "obligatorio",
    noApi: "Ninguno.",
    englishOnly: "Descripción disponible en inglés.",
    viewSource: "Código fuente",
    reportIssue: "Reportar un problema",
    import: "Importación",
    openStackBlitz: "Abrir en StackBlitz",
    viewport: "Ancho de la vista previa",
    viewports: { desktop: "Escritorio", tablet: "Tableta", mobile: "Móvil" },
  },
};

export function siteLang(lang: string): SiteLang {
  if (lang.startsWith("pt")) return "pt-BR";
  if (lang.startsWith("es")) return "es-ES";
  return "en-US";
}
