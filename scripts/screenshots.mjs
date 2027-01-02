/**
 * Takes the screenshots of the manual from a running CustosHome, in German and English, with made-up data only.
 *
 *   node scripts/screenshots.mjs [out]          default out: assets/screenshots
 *
 * CustosHome must be fresh (not set up yet). The script walks it like a new owner: setup assistant, sign-in,
 * installs the packages, then photographs every area of the Workbench. Settings:
 *
 *   CUSTOSHOME_URL            where CustosHome answers, default http://localhost:3000
 *   CUSTOSHOME_PACKAGES       package archives (.zip) to upload, separated by commas; default: the newest
 *                             "docker" from the published catalogue (CUSTOSHOME_CATALOGUE)
 *   CUSTOSHOME_SHOTS_CHROMIUM another Chromium binary
 *
 * The workflow "Pages" runs it once a week against ghcr.io/motom001/custoshome:next.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const BASE = (process.env.CUSTOSHOME_URL ?? "http://localhost:3000").replace(/\/+$/, "");
const OUT = process.argv[2] ?? join(ROOT, "assets/screenshots");
const CATALOGUE =
  process.env.CUSTOSHOME_CATALOGUE ??
  "https://motom001.github.io/custoshome-registry/catalogue.json";
// Made-up admin; the password lives only as long as this run's CustosHome.
const EMAIL = "admin@example.org";
const PASSWORD = `Nur-fuer-Bilder-${Math.random().toString(36).slice(2)}-2026`;
const LANGS = { de: "de-DE", en: "en-GB" };
const taken = [];

/** The setup assistant answers as soon as CustosHome has started. */
async function readyForSetup() {
  for (let i = 0; i < 300; i++) {
    const state = await fetch(`${BASE}/api/setup`).then(
      (r) => r.json(),
      () => null,
    );
    if (state?.open) return;
    if (state) break;
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`${BASE} does not wait for its setup: it must be fresh.`);
}

/** The archives to install: given files, or the newest docker package from the published catalogue. */
async function packages() {
  if (process.env.CUSTOSHOME_PACKAGES)
    return process.env.CUSTOSHOME_PACKAGES.split(",").map((f) => f.trim());
  const catalogue = await (await fetch(CATALOGUE)).json();
  const files = [];
  for (const id of ["docker"]) {
    const p = catalogue.packages.find((x) => x.id === id);
    const v = p.versions.find((x) => x.version === p.current) ?? p.versions[0];
    const url = new URL(v.archive, CATALOGUE).href;
    const file = join(tmpdir(), `${id}-${v.version}.zip`);
    writeFileSync(file, new Uint8Array(await (await fetch(url)).arrayBuffer()));
    files.push(file);
  }
  return files;
}

async function settle(page) {
  await page.waitForLoadState("networkidle").catch(() => {});
  // Times and dates change with every run; the pictures do not need them to be exact.
  await page.waitForTimeout(500);
}

async function snap(page, lang, name, options = {}) {
  await settle(page);
  mkdirSync(join(OUT, lang), { recursive: true });
  const path = join(OUT, lang, `${name}.png`);
  await page.screenshot({ path, fullPage: options.fullPage ?? false });
  taken.push(`${lang}/${name}`);
}

/** A question as an assistant asks it. No assistant is connected here, so the answer of the server is made up. */
const question = (lang) => ({
  id: "q1",
  app: "Claude",
  tool: "home_assistant.setup.change",
  title: { en: "Set up many entries at once", de: "Viele Einträge auf einmal einrichten" },
  scope: "home_assistant",
  scopeTitle: { en: "Home Assistant", de: "Home Assistant" },
  preview: lang === "de" ? "Löscht den Bereich „Abstellraum“." : "Deletes the area “Box room”.",
  input: JSON.stringify({ action: "delete", what: "area", items: [{ id: "box_room" }] }, null, 2),
  deletes: true,
  askedAt: Date.now(),
  until: Date.now() + 9 * 60_000,
  table: [
    {
      system: { en: "Home Assistant", de: "Home Assistant" },
      rows: [
        {
          title: { en: "Set up many entries at once", de: "Viele Einträge auf einmal einrichten" },
          choices: ["area"],
          rights: ["D"],
        },
      ],
    },
  ],
  origin: {
    chat: lang === "de" ? "Wohnung umräumen" : "Rearrange the flat",
    why:
      lang === "de"
        ? "Du möchtest leere Bereiche in Home Assistant loswerden."
        : "You want to get rid of empty areas in Home Assistant.",
    program: "Claude-User",
  },
});

async function signIn(page) {
  await page.goto(`${BASE}/signin`);
  await page.fill("input[name=email]", EMAIL);
  await page.fill("input[name=password]", PASSWORD);
  await Promise.all([
    page.waitForURL((u) => !u.pathname.startsWith("/signin")),
    page.press("input[name=password]", "Enter"),
  ]);
}

async function workbench(page, path, wait = "main") {
  await page.goto(`${BASE}/workbench${path}`);
  await page.waitForSelector(wait, { timeout: 20_000 });
  await settle(page);
}

const browser = await chromium.launch(
  process.env.CUSTOSHOME_SHOTS_CHROMIUM
    ? { executablePath: process.env.CUSTOSHOME_SHOTS_CHROMIUM }
    : {},
);
try {
  await readyForSetup();
  const archives = await packages();
  const pages = {};
  for (const [lang, locale] of Object.entries(LANGS)) {
    const context = await browser.newContext({
      locale,
      colorScheme: "light",
      viewport: { width: 1280, height: 800 },
    });
    // Both are signed in with the same account, whose language is German: each page speaks its own all the same.
    await context.route("**/api/me", async (route) => {
      const answer = await route.fetch();
      const me = await answer.json();
      await route.fulfill({ response: answer, json: answer.ok() ? { ...me, locale: lang } : me });
    });
    pages[lang] = await context.newPage();
  }
  const { de, en } = pages;

  // The setup assistant in both languages; only the German one goes through with it.
  for (const [lang, page] of Object.entries(pages)) {
    await page.goto(BASE);
    const next = () => page.click(".ba-setup button[type=submit]");
    await next();
    await page.fill("input[autocomplete=name]", "Admin");
    await page.fill("input[type=email]", EMAIL);
    for (const field of await page.locator("input[autocomplete=new-password]").all())
      await field.fill(PASSWORD);
    await snap(page, lang, "setup");
    await next();
    await page.waitForSelector("input[name=address]");
    await next();
    await page.waitForSelector(".ba-setup__part");
    await snap(page, lang, "setup-summary");
  }
  await de.click(".ba-setup button[type=submit]");
  await de.waitForFunction(() => !document.querySelector(".ba-setup__part, .ba-setup__run"));
  for (const page of [de, en]) {
    await page.context().clearCookies();
    await signIn(page);
  }

  // The overview before anything is installed: what CustosHome found on its own.
  for (const [lang, page] of Object.entries(pages)) {
    await workbench(page, "");
    await snap(page, lang, "overview-first");
  }

  // Install the packages from file: the English preview is photographed and cancelled, the German one installs.
  for (const [i, file] of archives.entries()) {
    for (const [lang, page] of [
      ["en", en],
      ["de", de],
    ]) {
      await workbench(page, "/packages/-upload", "input[type=file]");
      await page.setInputFiles("input[type=file]", file);
      await page.getByRole("button", { name: /Vorschau|preview/i }).click();
      await page.waitForSelector(".ba-wb-right input[type=checkbox], .ba-wb-right button", {
        timeout: 20_000,
      });
      await settle(page);
      if (i === 0) await snap(page, lang, "package-preview");
      const trust = page.locator(".ba-wb-right input[type=checkbox]");
      if (lang === "en") {
        await page.getByRole("button", { name: /^Cancel$/ }).click();
        continue;
      }
      if (await trust.count()) await trust.first().check();
      await page.getByRole("button", { name: /^Installieren$/ }).click();
      await page.waitForSelector("text=/fertig/i", { timeout: 60_000 });
    }
  }

  for (const [lang, page] of Object.entries(pages)) {
    await workbench(page, "/packages");
    await snap(page, lang, "packages");
    // The first installed package, opened.
    const first = page
      .locator(".ba-wb-middle a[href*='/workbench/packages/']:not([href*='/-'])")
      .first();
    if (await first.count()) {
      await first.click();
      await snap(page, lang, "package");
    }
    await workbench(page, "/connections");
    await snap(page, lang, "connections");
    const connection = page.locator(".ba-wb-middle section[aria-label] a").first();
    if (await connection.count()) {
      await connection.click();
      await snap(page, lang, "connection");
    }
    await workbench(page, "/rights");
    await snap(page, lang, "rights");
    await workbench(page, "/ai-assistants", ".ba-ai__copy");
    await snap(page, lang, "ai-assistants");
    await workbench(page, "/sign-in-protection", "main form");
    await snap(page, lang, "sign-in-protection");
    await workbench(page, "/log", ".ba-log-list a");
    await snap(page, lang, "log");
    await workbench(page, "/logging", "main form");
    await snap(page, lang, "logging");
    await workbench(page, "/errors", "main");
    await snap(page, lang, "errors");
    await workbench(page, "/health", "main");
    await snap(page, lang, "health");
    await workbench(page, "/region", "main form, main fieldset");
    await snap(page, lang, "region");
    await workbench(page, "/backup", "main");
    await snap(page, lang, "backup");
    await workbench(page, "/versions");
    await snap(page, lang, "versions");
    await workbench(page, "", "main");
    // Found: with the docker package CustosHome also sees the containers (the workflow starts a made-up one).
    await page
      .getByRole("button", { name: /Erneut suchen|Look again/ })
      .click()
      .catch(() => {});
    await page.waitForTimeout(3000);
    await snap(page, lang, "overview");
    // My calls, with one call open: the state of the gateway, called as the person signed in.
    await page.evaluate(() => fetch("/rest/v1/custoshome/gateway/status"));
    await page.goto(`${BASE}/my-calls`);
    await page.waitForSelector(".ba-calls-list a[href^='/my-calls/']", { timeout: 20_000 });
    await page.locator(".ba-calls-list a[href^='/my-calls/']").first().click();
    await page.waitForSelector(".ch-ap__card", { timeout: 20_000 });
    await snap(page, lang, "my-calls");
    await page.route("**/api/approvals", async (route) => {
      const answer = await route.fetch();
      await route.fulfill({
        response: answer,
        json: { ...(await answer.json()), waiting: [question(lang)] },
      });
    });
    await page.goto(`${BASE}/approvals`);
    await page.waitForSelector(".ch-ap__card", { timeout: 20_000 });
    await snap(page, lang, "approvals");
    await page.unroute("**/api/approvals");
    await page.goto(`${BASE}/account`);
    await page.waitForSelector(".ba-acc", { timeout: 20_000 });
    await snap(page, lang, "account");
  }
  console.log(`screenshots: ${taken.length} in ${OUT}\n  ${taken.join("\n  ")}`);
} finally {
  await browser.close();
}
