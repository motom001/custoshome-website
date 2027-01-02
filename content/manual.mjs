/**
 * The pages of the manual, in the order of its navigation. Each page is a Markdown file per language:
 * content/manual/<lang>/<slug>.md. The slug is the address (`/<lang>/manual/<slug>/`) and, for the pages of the
 * Workbench, the `help` of the area in CustosHome (gateway/src/areas.ts): the "?" beside a title opens it.
 * Keep the slugs stable; CustosHome links them.
 */
export const MANUAL = [
  { slug: "", de: "Überblick", en: "Overview" },
  { slug: "install", de: "Installieren", en: "Install" },
  { slug: "ai-assistants", de: "KI-Assistenten anbinden", en: "Connect AI assistants" },
  { slug: "packages", de: "Pakete", en: "Packages" },
  { slug: "connections", de: "Verbindungen", en: "Connections" },
  { slug: "rights", de: "Berechtigungen", en: "Rights" },
  { slug: "my-area", de: "Mein Bereich", en: "My area" },
  { slug: "approvals", de: "Rückfragen und Mitteilungen", en: "Approvals and notifications" },
  { slug: "overview", de: "Übersicht und Gefunden", en: "Overview and Found" },
  { slug: "sign-in-protection", de: "Anmeldeschutz", en: "Sign-in protection" },
  { slug: "backup", de: "Sicherung", en: "Backup" },
  { slug: "log", de: "Protokoll", en: "Log" },
  { slug: "versions", de: "Versionen und Updates", en: "Versions and updates" },
  { slug: "account", de: "Mein Konto", en: "My account" },
  { slug: "privacy", de: "Deine Daten und Sicherheit", en: "Your data and security" },
];
