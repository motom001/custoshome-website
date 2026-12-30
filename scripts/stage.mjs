/**
 * The picture at the top of the start page: the systems of the home on the left, the watchman of CustosHome in his
 * gate in the middle, AI assistants on the right. Drawn twice, wide and tall (phones); assets/style.css shows one.
 * Complete without JavaScript; assets/home.js lets questions travel through it.
 */
const SYSTEMS = [
  ["docker", "container", "Docker", { de: "Docker-API (Socket)", en: "Docker API (socket)" }],
  ["home_assistant", "house", "Home Assistant", "REST + WebSocket"],
  ["hue", "lightbulb", "Hue", "CLIP API v2"],
  ["omada", "network", "Omada", "Open API (REST)"],
  ["ugreen", "hard-drive", "NAS", { de: "HTTP-API (UGOS)", en: "HTTP API (UGOS)" }],
  ["adguard_home", "shield", "AdGuard", "HTTP API"],
  ["tvheadend", "tv", "TVHeadend", "HTTP API"],
  ["fritzbox", "router", "FRITZ!Box", "TR-064 (SOAP)"],
  ["zigbee2mqtt", "radio", "Zigbee2MQTT", "MQTT / WebSocket"],
  ["domusvox", "box", "DomusVox", { de: "MCP, durchgereicht", en: "MCP, passed through" }],
];
const ASSISTANTS = [
  ["claude", "sparkles", "Claude", "MCP"],
  ["code", "code", "Claude Code", "MCP"],
  ["others", "message-square", { de: "andere", en: "others" }, "MCP"],
  ["scripts", "terminal", { de: "Skripte", en: "Scripts" }, "REST API"],
];
const PILL = { w: 190, h: 46 };

/** The watchman, feet at 0/0. His lantern shows the state, his staff bars the gate while he waits for a yes. */
const WATCHMAN = `<g class="watchman">
  <ellipse class="w-shadow" cy="2" rx="112" ry="10"/>
  <circle class="glow" cx="-112" cy="-112" r="120" fill="url(#ID-glow)"/>
  <path class="w-boot" d="M-42 0v-24h34V0zM8 0v-24h34V0z"/>
  <path class="w-cloak" d="M-32-216C-74-190-92-96-98-16H98C92-96 74-190 32-216z"/>
  <path class="w-fold" d="M32-216C74-190 92-96 98-16H52C54-96 44-170 16-216z"/>
  <path class="w-coat" d="M-13-206-34-16h68L13-206z"/>
  <path class="w-belt" d="M-27-78h54l2 13h-58z"/>
  <g class="keys"><circle cx="-22" cy="-52" r="9"/><path d="M-26-44l-7 22m0 0 6 2m-4-8 6 2M-19-43l2 24m0 0h6m-7-7h6"/></g>
  <path class="w-collar" d="M-44-206Q0-172 44-206L30-232h-60z"/>
  <path class="w-face" d="M-25-262h50v18c0 18-11 30-25 30s-25-12-25-30z"/>
  <path class="w-beard" d="M-26-246c6 6 14 6 26 1 12 5 20 5 26-1 1 24-11 40-26 40s-27-16-26-40z"/>
  <g class="eyes"><circle cx="-10" cy="-250" r="3"/><circle cx="10" cy="-250" r="3"/></g>
  <g transform="translate(0 -9)"><path class="w-hat" d="M-34-266C-36-306-20-322 0-308 20-322 36-306 34-266z"/>
  <path class="w-band" d="M-34.500-277h69l.5 11h-70z"/>
  <path class="w-hat" d="M-76-272C-50-262 50-262 76-272 66-250 34-252 0-252S-66-250-76-272z"/></g>
  <path class="w-sleeve" d="M-46-196C-76-190-104-172-120-150l16 16c18-12 36-18 50-22z"/>
  <circle class="w-hand" cx="-112" cy="-142" r="11"/>
  <g class="lantern"><path class="l-frame" d="M-112-142v10m-14 12a14 13 0 0 1 28 0z"/><rect class="l-light" x="-126" y="-119" width="28" height="38" rx="3"/><path class="l-bars" d="M-112-119v38"/><path class="l-frame" d="M-130-82h36v7h-36z"/></g>
  <g class="staff"><path class="s-pole" d="M112 4V-318"/><path class="s-blade" d="M112-352l9 34h-18zM115-312c26-10 34 4 36 20-14-6-24-4-36 4zM109-306l-20 8 20 8z"/></g>
  <g class="w-badge" transform="translate(-39 -196) scale(1.22)"><path d="M32 4 56 15V32C56 45 46 54 32 60 18 54 8 45 8 32V15z"/><path class="w-house" d="M20 33 32 22 44 33V45H20zM32 45V37"/></g>
  <path class="w-sleeve" d="M46-196C76-190 100-172 116-150l-14 16c-18-10-34-16-48-22z"/>
  <circle class="w-hand" cx="112" cy="-142" r="11"/>
</g>`;

/** The gate, in the coordinates of the wide picture: x 455 to 745, y 90 to 572. */
function gate(s, icon, key) {
  const inner = (n) => icon(n).replace(/<svg[^>]*>|<\/svg>/g, "");
  const merlons = [455, 519, 583, 647, 711]
    .map((x) => `<rect x="${x - (x > 455 ? 4 : 0)}" y="84" width="38" height="34" rx="2"/>`)
    .join("");
  const stones = [
    [470, 236],
    [474, 300],
    [462, 430],
    [466, 500],
    [706, 250],
    [704, 318],
    [708, 446],
    [702, 516],
  ]
    .map(([x, y]) => `<rect x="${x}" y="${y}" width="28" height="12" rx="3"/>`)
    .join("");
  const checks = [
    ["rights", "key-round"],
    ["confirm", "hand"],
    ["log", "scroll-text"],
  ]
    .map(
      ([id, ic], i) =>
        `<g class="check" data-check="${id}" transform="translate(${508 + i * 92} 172)"><rect x="-43" y="-36" width="86" height="72" rx="12"/><g class="ic" transform="translate(-13 -28) scale(1.08)">${inner(ic)}</g><text y="25">${s.checks[i]}</text></g>`,
    )
    .join("");
  return `<g class="gate"><g class="wall">${merlons}<rect x="455" y="112" width="290" height="460"/></g><path class="wall-shade" d="M716 112h29v460h-29z"/><g class="stones">${stones}</g>
  <path class="door-rim" d="M491 572V342a109 109 0 0 1 218 0v230z"/><path class="door" d="M503 572V342a97 97 0 0 1 194 0v230z"/>
  ${checks}
  <g transform="translate(600 572)">${WATCHMAN.replaceAll("ID", key)}</g></g>`;
}

/** One picture; `tall` stacks it for narrow screens. */
function picture(lang, s, { icon, e, tall }) {
  const say = (v) => e(typeof v === "string" ? v : v[lang]);
  const W = tall ? 420 : 1200;
  const H = tall ? 940 : 600;
  const systems = SYSTEMS.map((x, i) => {
    if (tall) {
      const right = i % 2;
      const y = 658 + Math.floor(i / 2) * 58;
      const px = right ? 230 : 190;
      return [x, right ? 325 : 95, y, `M${px} ${y}Q210 ${y} 210 ${y - 22}V600`];
    }
    const y = 38 + (i * 524) / 9;
    const cx = 100 + 44 * ((i - 4.5) / 4.5) ** 2;
    return [x, cx, y, `M${cx + 95} ${y}C340 ${y} 340 380 455 380`];
  });
  const assistants = ASSISTANTS.map((x, i) => {
    if (tall) {
      const cx = i % 2 ? 325 : 95;
      const y = 28 + Math.floor(i / 2) * 58;
      const px = i % 2 ? 230 : 190;
      return [x, cx, y, `M210 150V${y + 20}Q210 ${y} ${px} ${y}`];
    }
    const y = 45 + i * 95;
    const cx = 1098 - 30 * ((i - 1.5) / 1.5) ** 2;
    return [x, cx, y, `M745 380C860 380 860 ${y} ${cx - 95} ${y}`];
  });
  const edges = (list, cls) =>
    list
      .map(
        ([[id], , , d]) =>
          `<path class="edge ${cls}" d="${d}"/><path class="pulse" data-edge="${id}" pathLength="100" d="${d}"/>`,
      )
      .join("");
  const node = ([[id, ic, name, protocol], x, y]) =>
    `<g class="node" data-node="${id}" transform="translate(${x} ${y})"><rect x="${-PILL.w / 2}" y="${-PILL.h / 2}" width="${PILL.w}" height="${PILL.h}" rx="14"/><g class="ic" transform="translate(-84 -12)">${icon(ic).replace(/<svg[^>]*>|<\/svg>/g, "")}</g><text x="-50" y="-2">${say(name)}</text><text class="protocol" x="-50" y="14">${say(protocol)}</text></g>`;
  const stars = tall
    ? ""
    : [
        [330, 60],
        [395, 150],
        [300, 250],
        [820, 50],
        [905, 90],
        [850, 215],
        [790, 520],
        [940, 560],
        [380, 545],
      ]
        .map(([x, y], i) => `<circle class="star" cx="${x}" cy="${y}" r="${1.3 + (i % 3) * 0.6}"/>`)
        .join("");
  const key = tall ? "tall" : "wide";
  return `<svg class="stage-${key}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${e(s.alt)}">
        <defs><radialGradient id="${key}-glow"><stop offset="0" stop-color="var(--lamp)" stop-opacity=".62"/><stop offset="1" stop-color="var(--lamp)" stop-opacity="0"/></radialGradient></defs>
        ${stars}
        ${edges(systems, "in")}${edges(assistants, "out")}
        <g${tall ? ' transform="translate(-390 38)"' : ""}>${gate(s, icon, key)}</g>
        ${tall ? "" : '<circle class="port" cx="455" cy="380" r="7"/><circle class="port" cx="745" cy="380" r="7"/>'}
        ${systems.map(node).join("")}${assistants.map(node).join("")}
      </svg>`;
}

/** The whole stage with its questions, the watchman's request and the log. */
export function stage(lang, s, { icon, e }) {
  return `<div class="stage" data-stage>
      <div class="sides"><span>${e(s.home)}</span><span>${e(s.assistants)}</span></div>
      <div class="picture">
      ${picture(lang, s, { icon, e, tall: false })}
      ${picture(lang, s, { icon, e, tall: true })}
        <div class="request" hidden>
          <p><strong>${e(s.requestTitle)}</strong><span data-request></span></p>
          <p><button type="button" data-answer="yes">${e(s.allow)}</button><button type="button" data-answer="no">${e(s.deny)}</button></p>
        </div>
      </div>
      <div class="console" hidden>
        <div class="asks"><h2>${e(s.askTitle)}</h2>${s.scenes.map((x, i) => `<button type="button" data-scene="${i}">${e(x.ask)}</button>`).join("")}</div>
        <div class="now"><h2>${e(s.nowTitle)}</h2><p data-now>${e(s.idle)}</p><button type="button" class="hold" data-hold data-go="${e(s.go)}">${e(s.hold)}</button></div>
        <div class="log"><h2>${e(s.logTitle)}</h2><ol data-log><li class="none">${e(s.logEmpty)}</li></ol><p class="made-up">${e(s.madeUp)}</p></div>
      </div>
      <script type="application/json" data-scenes>${JSON.stringify({ scenes: s.scenes, words: s.words }).replace(/</g, "\\u003c")}</script>
    </div>`;
}

/** The watchman from the chest up, beside the story of the name. */
export const portrait = `<svg class="portrait" viewBox="-150 -350 300 250" aria-hidden="true" focusable="false">${WATCHMAN.replace(/<circle class="glow"[^>]*>/, "")}</svg>`;
