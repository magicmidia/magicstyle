import type { Localized } from "./types.ts";

/**
 * Components with a props playground at the top of their page. Controls are derived from
 * the generated API (enum unions, booleans): `controls` picks and orders them. `props` are
 * fixed props (strings localized), `slot` the default slot text.
 */
export interface PlaygroundConfig {
  component: string;
  controls: string[];
  props?: Record<string, Localized | number | boolean | string>;
  slot?: Localized;
}

const text = (en: string, pt: string, es: string): Localized => ({
  "en-US": en,
  "pt-BR": pt,
  "es-ES": es,
});

export const PLAYGROUNDS: Record<string, PlaygroundConfig> = {
  button: {
    component: "MsButton",
    controls: ["variant", "tone", "size", "shape", "loading", "disabled", "caret"],
    slot: text("Save changes", "Salvar alterações", "Guardar cambios"),
  },
  badge: {
    component: "MsBadge",
    controls: ["variant", "tone", "size", "pill", "dot"],
    slot: text("New", "Novo", "Nuevo"),
  },
  tag: {
    component: "MsTag",
    controls: ["variant", "tone", "size", "shape", "closable", "dot", "disabled"],
    slot: text("Design", "Design", "Diseño"),
  },
  alert: {
    component: "MsAlert",
    controls: ["variant", "tone", "size", "iconStyle", "align", "dismissible"],
    props: {
      title: text("Update available", "Atualização disponível", "Actualización disponible"),
      description: text(
        "Version 2.4 is ready to install.",
        "A versão 2.4 está pronta para instalar.",
        "La versión 2.4 está lista para instalar.",
      ),
    },
  },
  banner: {
    component: "MsBanner",
    controls: ["variant", "tone", "dismissible"],
    props: { position: "inline" },
    slot: text(
      "Scheduled maintenance on Sunday.",
      "Manutenção programada no domingo.",
      "Mantenimiento programado el domingo.",
    ),
  },
  input: {
    component: "MsInput",
    controls: ["variant", "size", "tone", "clearable", "pill", "invalid", "disabled"],
    props: {
      placeholder: text("you@company.com", "voce@empresa.com", "tu@empresa.com"),
      "aria-label": text("Email", "E-mail", "Correo electrónico"),
    },
  },
  textarea: {
    component: "MsTextarea",
    controls: ["size", "tone", "resize", "autoGrow", "showCount", "invalid", "disabled"],
    props: { "aria-label": text("Message", "Mensagem", "Mensaje") },
  },
  checkbox: {
    component: "MsCheckbox",
    controls: ["size", "tone", "indeterminate", "card", "disabled"],
    props: { label: text("Accept the terms", "Aceito os termos", "Acepto los términos") },
  },
  switch: {
    component: "MsSwitch",
    controls: ["size", "tone", "labelPlacement", "disabled"],
    props: {
      label: text("Email notifications", "Notificações por e-mail", "Notificaciones por correo"),
    },
  },
  range: {
    component: "MsRange",
    controls: ["size", "tone", "showValue", "disabled"],
    props: { modelValue: 40, "aria-label": text("Volume", "Volume", "Volumen") },
  },
  rating: {
    component: "MsRating",
    controls: ["size", "tone", "readonly", "disabled"],
    props: { modelValue: 3, "aria-label": text("Rating", "Avaliação", "Valoración") },
  },
  progress: {
    component: "MsProgress",
    controls: ["size", "tone", "shape", "striped", "animated", "indeterminate", "showValue"],
    props: { modelValue: 64, label: text("Upload", "Envio", "Subida") },
  },
  "progress-radial": {
    component: "MsProgressRadial",
    controls: ["size", "tone", "showValue", "indeterminate"],
    props: { value: 64, "aria-label": text("Upload", "Envio", "Subida") },
  },
  spinner: {
    component: "MsSpinner",
    controls: ["size", "tone", "speed", "thickness"],
  },
  skeleton: {
    component: "MsSkeleton",
    controls: ["variant", "animation", "speed", "tone"],
  },
  status: {
    component: "MsStatus",
    controls: ["size", "tone", "pulse"],
    slot: text("Online", "Online", "En línea"),
  },
  avatar: {
    component: "MsAvatar",
    controls: ["size", "shape", "tone", "status", "bordered"],
    props: { name: "Ana Ribeiro" },
  },
  kbd: {
    component: "MsKbd",
    controls: ["variant", "size", "tone"],
    slot: text("Ctrl", "Ctrl", "Ctrl"),
  },
  code: {
    component: "MsCode",
    controls: ["variant", "size", "tone", "copyable"],
    slot: text("pnpm build", "pnpm build", "pnpm build"),
  },
  link: {
    component: "MsLink",
    controls: ["variant", "underline", "external", "disabled"],
    props: { href: "#" },
    slot: text("Read the guide", "Ler o guia", "Leer la guía"),
  },
  separator: {
    component: "MsSeparator",
    controls: ["variant", "tone", "align", "spacing"],
    props: { label: text("or", "ou", "o") },
  },
  blockquote: {
    component: "MsBlockquote",
    controls: ["variant", "size", "tone"],
    slot: text(
      "Simplicity is a prerequisite for reliability.",
      "Simplicidade é pré-requisito para confiabilidade.",
      "La simplicidad es un requisito previo para la fiabilidad.",
    ),
  },
  "chat-bubble": {
    component: "MsChatBubble",
    controls: ["variant", "tone", "placement", "status", "typing"],
    props: { name: "Ana" },
    slot: text("Can we ship it today?", "Dá para publicar hoje?", "¿Podemos publicarlo hoy?"),
  },
  "empty-state": {
    component: "MsEmptyState",
    controls: ["variant", "size", "iconTone", "ring"],
    props: {
      title: text("No projects yet", "Nenhum projeto ainda", "Aún no hay proyectos"),
      description: text(
        "Create your first project to get started.",
        "Crie o seu primeiro projeto para começar.",
        "Crea tu primer proyecto para empezar.",
      ),
    },
  },
  card: {
    component: "MsCard",
    controls: ["variant", "tone", "padding", "hoverable", "headerDivider"],
    props: {
      title: text("Team plan", "Plano Equipe", "Plan Equipo"),
      description: text(
        "For growing teams.",
        "Para equipes em crescimento.",
        "Para equipos en crecimiento.",
      ),
    },
    slot: text(
      "Unlimited projects and priority support.",
      "Projetos ilimitados e suporte prioritário.",
      "Proyectos ilimitados y soporte prioritario.",
    ),
  },
};
