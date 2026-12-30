/**
 * One small moving picture per feature card. Each is complete when it stands still: the movement (assets/style.css)
 * plays once when the card comes into view, and again under the pointer.
 */
const tick = (x, y, cls) => `<path class="tick ${cls}" d="M${x} ${y}l5 5 9-10"/>`;
const VISUALS = {
  rights: () => {
    const cells = [0, 1, 2]
      .flatMap((r) => [0, 1, 2].map((c) => [r, c]))
      .map(([r, c], i) => {
        const on = [1, 1, 0, 1, 0, 0, 1, 1, 0][i];
        return `<g class="toggle ${on ? "on" : ""}" style="--i:${i}" transform="translate(${112 + c * 58} ${20 + r * 32})"><rect width="38" height="20" rx="10"/><circle cx="${on ? 28 : 10}" cy="10" r="7"/></g>`;
      })
      .join("");
    return `<path class="soft" d="M20 26h66v8H20zM20 58h50v8H20zM20 90h72v8H20z"/>${cells}`;
  },
  confirm: () =>
    `<rect class="paper" x="62" y="12" width="176" height="96" rx="12"/><path class="soft" d="M80 30h104v9H80zM80 48h70v7H80z"/><rect class="yes" x="80" y="70" width="66" height="24" rx="8"/><rect class="soft" x="154" y="70" width="66" height="24" rx="8"/>${tick(106, 82, "light")}<path class="finger" d="M128 112V88a6 6 0 0 1 12 0v13l13 3c6 2 8 6 7 12l-2 14h-24z"/>`,
  log: () =>
    [0, 1, 2]
      .map(
        (i) =>
          `<g class="entry" style="--i:${i}"><rect class="paper" x="${22 + i * 90}" y="34" width="72" height="52" rx="9"/><path class="soft" d="M${32 + i * 90} 48h40v6h-40zM${32 + i * 90} 62h28v6h-28z"/>${i ? `<path class="link" d="M${i * 90 - 2} 60h30"/>` : ""}</g>`,
      )
      .join(""),
  home: () =>
    `<path class="paper" d="M150 8 250 56v56H50V56z"/><rect class="yes" x="132" y="62" width="36" height="30" rx="6"/><path class="line" d="M140 62v-8a10 10 0 0 1 20 0v8"/>${[0, 1, 2, 3].map((i) => `<circle class="datum" style="--i:${i}" cx="${[82, 106, 196, 220][i]}" cy="${[88, 66, 68, 90][i]}" r="6"/>`).join("")}`,
  signed: () =>
    `<path class="paper" d="M100 36 150 16l50 20v54l-50 20-50-20z"/><path class="line" d="M100 36l50 20 50-20M150 56v54"/><g class="seal"><circle cx="196" cy="84" r="22"/>${tick(189, 85, "light")}</g>`,
  key: () =>
    `${[0, 1, 2, 3].map((i) => `<path class="small-key" style="--i:${i}" d="M${24 + (i % 2) * 40} ${28 + i * 21}a6 6 0 1 1 0 .1h30m-8 0v7"/>`).join("")}<path class="big-key" d="M170 60a20 20 0 1 1 0 .1h96m-14 0v18m-20-18v13"/>`,
};

export function visual(name) {
  return `<svg class="visual v-${name}" viewBox="0 0 300 120" aria-hidden="true" focusable="false">${VISUALS[name]()}</svg>`;
}

/** A locked phone on which the notification of CustosHome arrives. */
export function phone({ time, messageTitle, message }) {
  return `<div class="handset" aria-hidden="true"><div class="screen"><span class="clock">${time}</span><div class="push"><svg viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#1f4e79"/><path d="M32 12 47 19V31C47 40 41 47 32 51 23 47 17 40 17 31V19z" fill="#fff"/><path d="M24 32 32 25 40 32V40H24z" fill="none" stroke="#1f4e79" stroke-width="3.5" stroke-linejoin="round"/></svg><p><strong>${messageTitle}</strong>${message}</p></div></div></div>`;
}

/** A plan with its steps; between two of them something turns up that is not in it. */
export function planCard(p, e) {
  const step = (text, i) =>
    `<li class="done" style="--i:${i < p.after ? i : i + 4}">${e(text)}</li>`;
  return `<div class="plan-card">
        <p class="plan-head"><strong>${e(p.cardTitle)}</strong>${e(p.cardText)}<em>${e(p.allowed)}</em></p>
        <ol>${p.steps.slice(0, p.after).map(step).join("")}<li class="intruder"><span>${e(p.intruderTitle)}</span><strong>${e(p.intruder)}</strong>${e(p.intruderText)}</li>${p.steps
          .slice(p.after)
          .map((x) => `<li>${e(x)}</li>`)
          .join("")}</ol>
        <p class="quiet small">${e(p.madeUp)}</p>
      </div>`;
}

/** How a right looks, the same way the table in CustosHome writes it: C, C! and −C. */
const sign = (letter, state) => ({ free: `${letter}!`, no: `−${letter}` })[state] ?? letter;

/** The five rights in words. */
export const crudx = (f, e) =>
  `<ul class="crudx">${f.actions.map(([letter, name, word, example]) => `<li><b>${letter}</b><strong>${e(name)}</strong>${name.toLowerCase() === word ? "" : `<span lang="en">${word}</span>`}<small>${e(example)}</small></li>`).join("")}</ul>`;

/** One table per assistant: systems across, actions down; every field can be tapped (assets/home.js). */
export function rightsDemo(f, e) {
  const table = ([who, text, rows]) => `<div class="who">
          <h3>${e(who)}</h3><p>${e(text)}</p>
          <table><thead><tr><td></td>${f.systems.map((x) => `<th scope="col">${e(x)}</th>`).join("")}</tr></thead>
          <tbody>${rows
            .map(
              (row, r) =>
                `<tr><th scope="row"><b>${f.actions[r][0]}</b> ${e(f.actions[r][1])}</th>${row
                  .split(" ")
                  .map((state, c) => {
                    const label = `${who}, ${f.systems[c]}, ${f.actions[r][1]}`;
                    return `<td><button type="button" class="${state}" data-state="${state}" data-letter="${f.actions[r][0]}" data-label="${e(label)}" aria-label="${e(`${label}: ${f.states[state]}`)}">${sign(f.actions[r][0], state)}</button></td>`;
                  })
                  .join("")}</tr>`,
            )
            .join("")}</tbody></table>
        </div>`;
  return `<div class="fine-demo" data-fine data-states="${e(JSON.stringify(f.states))}">
        <p class="key">${["ask", "free", "no"].map((k) => `<span><i class="${k}">${sign("C", k)}</i>${e(f.states[k])}</span>`).join("")}</p>
        <div class="whos">${f.sources.map(table).join("")}</div>
        <p class="said" role="status"></p>
      </div>`;
}
