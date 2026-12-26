/**
 * The texts of the start page, in German and English, complete. Values may hold HTML (our own texts only);
 * `{manual}`, `{catalogue}` and `{source}` become the addresses of the manual, the package catalogue and the code.
 */
export const HOME = {
  de: {
    title: "CustosHome – ein sicheres Tor zwischen KI-Assistent und Zuhause",
    description:
      "CustosHome bündelt die Systeme deines Zuhauses zu einem MCP-Server für deinen KI-Assistenten: mit Berechtigungen, Bestätigung und Protokoll, und deine Daten bleiben zu Hause.",
    nav: { features: "Was es kann", manual: "Handbuch", packages: "Pakete", source: "Quellcode" },
    hero: {
      kicker: "Open Source · läuft bei dir zu Hause",
      title: "Ein sicheres Tor zwischen deinem KI-Assistenten und deinem Zuhause.",
      lead: "CustosHome bündelt Docker, Netzwerk, NAS, Smart Home und alles Weitere zu einem einzigen MCP-Server. Dein Assistent meldet sich einmal an – du entscheidest, was er sehen und tun darf, und siehst, was er gefragt hat.",
      start: "Loslegen",
      packages: "Pakete ansehen",
    },
    star: {
      title: "Sternförmig bündeln, einmal veröffentlichen",
      text: "Jedes System bleibt, wo es ist, in deinem Heimnetz. CustosHome holt sie in der Mitte zusammen und gibt deinem KI-Assistenten genau einen Eingang – mit einer Anmeldung, einer Liste von Werkzeugen und einem Regelwerk.",
      home: "Dein Heimnetz",
      assistants: "KI-Assistenten und Skripte",
      hub: "CustosHome",
      hubSub: "Rechte · Bestätigung · Protokoll",
    },
    more: {
      title: "Mehr als ein MCP-Proxy",
      text: "Ein Proxy reicht eins zu eins durch. CustosHome sammelt aus vielen Quellen und baut daraus ein Ganzes:",
      points: [
        "<strong>Ein Werkzeugkasten statt vieler Server.</strong> Jedes Paket bringt seine Werkzeuge mit, benannt nach System, Gruppe und Werkzeug (<code>docker.containers.list</code>). Der Assistent sieht alle zusammen – und nur die, die er darf.",
        "<strong>Gleiche Fragen, gleiche Werkzeuge.</strong> Räume, Geräte und Szenen heißen in den Smart-Home-Paketen gleich, etwa <code>homey.rooms.list</code> und <code>zigbee2mqtt.rooms.list</code>. <em>Kommt bald:</em> einmal fragen und die Antwort aus jedem System bekommen.",
        "<strong>Vorhandene MCP-Server einbinden.</strong> Hat ein System schon einen eigenen MCP-Server, wie DomusVox, reicht CustosHome dessen Werkzeuge durch – mit den Rechten und Bestätigungen von CustosHome obendrauf. Home Assistant, Ablago und die anderen spricht CustosHome direkt über ihre eigenen Schnittstellen an.",
        "<strong>Findet, was du hast.</strong> CustosHome sucht im Heimnetz und in Docker nach bekannten Systemen und schlägt das passende Paket gleich mit Adresse vor.",
      ],
    },
    features: {
      title: "Was CustosHome kann",
      items: [
        [
          "shield-check",
          "Berechtigungen je Werkzeug",
          "Eine Tabelle zeigt jeden angebundenen KI-Assistenten und jedes Werkzeug. Ein neuer Assistent darf nur lesen; mehr erlaubst du ausdrücklich.",
        ],
        [
          "hand",
          "Erst fragen, dann ändern",
          "Werkzeuge, die etwas ändern, bleiben verborgen, bis du sie freigibst – und dann bestätigst du jeden einzelnen Aufruf.",
        ],
        [
          "scroll-text",
          "Ein Protokoll für alles",
          "Jeder Aufruf wird aufgeschrieben: welcher Assistent, wann, welches Werkzeug, mit welchen Angaben. Die Einträge sind verkettet und lassen sich nur ergänzen – so bleibt nachvollziehbar, was gefragt wurde.",
        ],
        [
          "house",
          "Deine Daten bleiben zu Hause",
          "CustosHome läuft auf deinem Server. Zugangsdaten werden versiegelt gespeichert und erreichen nie den Assistenten. Nur die Antworten auf seine Fragen verlassen das Haus.",
        ],
        [
          "package",
          "Signierte Pakete",
          "Ein Paket je System, aus einem signierten Katalog. Sein Code läuft abgeschottet und erreicht nur die Adressen, die du einträgst.",
        ],
        [
          "key-round",
          "Eine Anmeldung",
          "Der Assistent verbindet sich nur mit der Adresse von CustosHome, per OAuth. Keine Tokens in Konfigurationsdateien, kein Zugang je System.",
        ],
      ],
    },
    shots: {
      title: "So sieht es aus",
      items: [
        ["overview", "Die Übersicht mit allem, was CustosHome im Zuhause gefunden hat"],
        ["rights", "Die Berechtigungen: KI-Assistenten in den Spalten, Werkzeuge in den Zeilen"],
        ["ai-assistants", "KI-Assistenten anbinden: eine Adresse, Schritte für Claude"],
      ],
    },
    systems: {
      title: "Systeme, die CustosHome schon kennt",
      text: "Jedes System ist ein Paket aus dem Katalog. Weitere kommen dazu – oder du schreibst selbst eins.",
      all: "Alle Pakete im Katalog",
    },
    install: {
      title: "In drei Schritten zu Hause",
      steps: [
        "<strong>Starten:</strong> die <code>docker-compose.yml</code> auf deinen Server kopieren und <code>docker compose up -d</code>. Einzustellen ist nichts.",
        "<strong>Einrichten:</strong> CustosHome im Browser öffnen, den Einrichtungscode aus dem Log eingeben, Passwort setzen.",
        "<strong>Anbinden:</strong> in claude.ai einen Konnektor mit der Adresse von CustosHome anlegen – fertig. Danach Pakete für deine Systeme installieren.",
      ],
      more: "Schritt für Schritt im Handbuch",
    },
    footer: {
      licence: "Apache-2.0, Open Source",
      madeWith: "Ein Projekt der basis-app-Familie, wie Ablago und DomusVox.",
    },
  },
  en: {
    title: "CustosHome – a secured gateway between your AI assistant and your home",
    description:
      "CustosHome bundles the systems of your home into one MCP server for your AI assistant: with rights, confirmation and a log, and your data stays at home.",
    nav: {
      features: "What it does",
      manual: "Manual",
      packages: "Packages",
      source: "Source code",
    },
    hero: {
      kicker: "Open source · runs in your home",
      title: "A secured gateway between your AI assistant and your home.",
      lead: "CustosHome bundles Docker, the network, your NAS, the smart home and more into one single MCP server. Your assistant signs in once – you decide what it may see and do, and you see what it asked.",
      start: "Get started",
      packages: "See the packages",
    },
    star: {
      title: "Gather in a star, publish once",
      text: "Each system stays where it is, in your home network. CustosHome brings them together in the middle and gives your AI assistant exactly one entrance – with one sign-in, one list of tools and one set of rules.",
      home: "Your home network",
      assistants: "AI assistants and scripts",
      hub: "CustosHome",
      hubSub: "rights · confirmation · log",
    },
    more: {
      title: "More than an MCP proxy",
      text: "A proxy passes things through one to one. CustosHome gathers from many sources and makes one whole of them:",
      points: [
        "<strong>One toolbox instead of many servers.</strong> Each package brings its tools, named by system, group and tool (<code>docker.containers.list</code>). The assistant sees them all together – and only those it may use.",
        "<strong>Same questions, same tools.</strong> Rooms, devices and scenes have the same names in the smart home packages, such as <code>homey.rooms.list</code> and <code>zigbee2mqtt.rooms.list</code>. <em>Coming soon:</em> ask once and get the answer from every system.",
        "<strong>Existing MCP servers included.</strong> When a system has its own MCP server already, like DomusVox, CustosHome passes its tools through – with the rights and confirmations of CustosHome on top. Home Assistant, Ablago and the others CustosHome talks to directly, over their own interfaces.",
        "<strong>Finds what you have.</strong> CustosHome looks for known systems in the home network and in Docker and suggests the matching package with its address.",
      ],
    },
    features: {
      title: "What CustosHome does",
      items: [
        [
          "shield-check",
          "Rights per tool",
          "One table shows every connected AI assistant and every tool. A new assistant may only read; you allow more on purpose.",
        ],
        [
          "hand",
          "Ask first, then change",
          "Tools that change something stay hidden until you allow them – and then you confirm every single call.",
        ],
        [
          "scroll-text",
          "A log of everything",
          "Every call is written down: which assistant, when, which tool, with what input. The entries are chained and can only be added to – so what was asked stays traceable.",
        ],
        [
          "house",
          "Your data stays at home",
          "CustosHome runs on your server. Credentials are stored sealed and never reach the assistant. Only the answers to its questions leave the house.",
        ],
        [
          "package",
          "Signed packages",
          "One package per system, from a signed catalogue. Its code runs sealed off and reaches only the addresses you enter.",
        ],
        [
          "key-round",
          "One sign-in",
          "The assistant connects to the address of CustosHome alone, by OAuth. No tokens in config files, no access per system.",
        ],
      ],
    },
    shots: {
      title: "What it looks like",
      items: [
        ["overview", "The overview with everything CustosHome found in the home"],
        ["rights", "The rights: AI assistants in the columns, tools in the rows"],
        ["ai-assistants", "Connect AI assistants: one address, steps for Claude"],
      ],
    },
    systems: {
      title: "Systems CustosHome knows already",
      text: "Each system is a package from the catalogue. More are coming – or write one yourself.",
      all: "All packages in the catalogue",
    },
    install: {
      title: "Home in three steps",
      steps: [
        "<strong>Start:</strong> copy the <code>docker-compose.yml</code> to your server and run <code>docker compose up -d</code>. Nothing needs to be set.",
        "<strong>Set up:</strong> open CustosHome in the browser, type the setup code from the log, set your password.",
        "<strong>Connect:</strong> add a connector with the address of CustosHome in claude.ai – done. Then install the packages for your systems.",
      ],
      more: "Step by step in the manual",
    },
    footer: {
      licence: "Apache-2.0, open source",
      madeWith: "A project of the basis-app family, like Ablago and DomusVox.",
    },
  },
};

/** Systems on the start page: package id in the catalogue, name and Lucide icon. */
export const SYSTEMS = [
  ["docker", "Docker", "container"],
  ["home_assistant", "Home Assistant", "house"],
  ["homey", "Homey", "workflow"],
  ["hue", "Philips Hue", "lightbulb"],
  ["zigbee2mqtt", "Zigbee2MQTT", "radio"],
  ["omada", "TP-Link Omada", "network"],
  ["adguard_home", "AdGuard Home", "shield"],
  ["npm", "Nginx Proxy Manager", "globe"],
  ["ugreen", "UGREEN NAS", "hard-drive"],
  ["influxdb", "InfluxDB", "database"],
  ["jellyfin", "Jellyfin", "film"],
  ["tvheadend", "TVHeadend", "tv"],
  ["xoro_satip", "SAT>IP", "satellite-dish"],
  ["google_cast", "Google Cast", "cast"],
  ["reolink", "Reolink", "cctv"],
  ["printer", { de: "Drucker", en: "Printers" }, "printer"],
  ["netcup_ccp", "netcup CCP", "server"],
  ["ablago", "Ablago", "archive"],
  ["domusvox", "DomusVox", "box"],
];
