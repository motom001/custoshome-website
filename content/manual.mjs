/**
 * The pages of the manual, in the order people read them. Each page is two Markdown files, content/manual/<slug>.md
 * and <slug>.de.md. The slug is the address (`/<lang>/manual/<slug>/`) and, for the pages of the Workbench, the
 * `help` of the area in CustosHome (gateway/src/areas.ts): the "?" beside a title opens it. Keep the slugs stable.
 * `area` is one of the areas every manual of the family has (@basis-app/tooling/website).
 */
export const MANUAL = [
  { slug: "basics", area: "learn", de: "So ist es aufgebaut", en: "How it is built" },
  { slug: "install", area: "install", de: "Installieren", en: "Install" },
  {
    slug: "ai-assistants",
    area: "install",
    de: "KI-Assistenten anbinden",
    en: "Connect AI assistants",
  },
  { slug: "my-area", area: "use", de: "Mein Bereich", en: "My area" },
  {
    slug: "approvals",
    area: "use",
    de: "Rückfragen und Mitteilungen",
    en: "Approvals and notifications",
  },
  { slug: "account", area: "use", de: "Mein Konto", en: "My account" },
  { slug: "overview", area: "manage", de: "Übersicht und Gefunden", en: "Overview and Found" },
  { slug: "packages", area: "manage", de: "Pakete", en: "Packages" },
  { slug: "connections", area: "manage", de: "Verbindungen", en: "Connections" },
  { slug: "rights", area: "manage", de: "Berechtigungen", en: "Rights" },
  { slug: "sign-in-protection", area: "manage", de: "Anmeldeschutz", en: "Sign-in protection" },
  { slug: "backup", area: "manage", de: "Sicherung", en: "Backup" },
  {
    slug: "look",
    area: "manage",
    de: "Aussehen, Sprache und Region",
    en: "Look, language and region",
  },
  { slug: "versions", area: "manage", de: "Versionen und Updates", en: "Versions and updates" },
  {
    slug: "privacy",
    area: "manage",
    de: "Deine Daten und Sicherheit",
    en: "Your data and security",
  },
  { slug: "log", area: "help", de: "Protokoll", en: "Log" },
  { slug: "health", area: "help", de: "Systemzustand", en: "System health" },
];

/** The start page of the manual. */
export const START = {
  title: { de: "Handbuch", en: "Manual" },
  lead: {
    de: "CustosHome ist ein Tor zwischen deinem KI-Assistenten und den Systemen deines Zuhauses. Hier steht, wie du es einrichtest und benutzt.",
    en: "CustosHome is a gate between your AI assistant and the systems of your home. Here you read how to set it up and use it.",
  },
  example: { de: "Sicherung, Rückfrage", en: "backup, approval" },
};
