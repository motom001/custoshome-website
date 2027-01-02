/**
 * Brings the start page to life: questions travel from the assistant through the watchman to the systems and back.
 * The first one plays by itself, the second one stops at the watchman and waits for the visitor's yes, like the real
 * thing. No library, no other server. With "reduce motion" nothing plays by itself and answers appear at once.
 */
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const seen = new IntersectionObserver(
  (entries) => {
    for (const x of entries)
      if (x.isIntersecting) {
        x.target.classList.add("play");
        seen.unobserve(x.target);
      }
  },
  { threshold: 0.6 },
);
for (const x of document.querySelectorAll(".card, .terminal, .handset, .plan-card")) {
  seen.observe(x);
  x.addEventListener("pointerenter", () => {
    x.classList.remove("play");
    void x.offsetWidth;
    x.classList.add("play");
  });
}

// The rights to try out: a field goes from "asks first" (C) to "without asking" (C!) to "not allowed" (−C) and round again.
const fine = document.querySelector("[data-fine]");
if (fine) {
  const states = JSON.parse(fine.dataset.states);
  fine.addEventListener("click", ({ target }) => {
    const field = target.closest("button");
    if (!field) return;
    // The example keeps reading simple: allowed or not.
    const { letter } = field.dataset;
    const order = letter === "R" ? ["read", "no"] : ["ask", "free", "no"];
    const state = order[(order.indexOf(field.dataset.state) + 1) % order.length];
    field.dataset.state = field.className = state;
    field.textContent = { free: `${letter}!`, no: `−${letter}` }[state] ?? letter;
    const text = `${field.dataset.label}: ${states[state]}`;
    field.setAttribute("aria-label", text);
    fine.querySelector(".said").textContent = text;
  });
}

// The explanation under a row of the comparison; the whole row opens it, the button says so to screen readers.
for (const row of document.querySelectorAll(".compare .row"))
  row.addEventListener("click", () => {
    if (getSelection()?.toString()) return;
    const button = row.querySelector("button");
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    row.classList.toggle("open", open);
    row.nextElementSibling.classList.toggle("open", open);
  });

const stage = document.querySelector("[data-stage]");
if (stage) {
  const { scenes, words } = JSON.parse(stage.querySelector("[data-scenes]").textContent);
  const $ = (q) => stage.querySelector(q);
  const all = (q) => [...stage.querySelectorAll(q)];
  const request = $(".request");
  const now = $("[data-now]");
  const log = $("[data-log]");
  const hold = $("[data-hold]");
  const holdText = hold.textContent;
  let held = false;
  let run = 0;
  let moving = new Set();
  let decide = null;

  $(".console").hidden = false;
  hold.hidden = calm.matches;

  /** Plays an animation of the story; "Pause" and a new question reach it through `moving`. */
  async function play(el, frames, ms) {
    const a = el.animate(frames, { duration: calm.matches ? 1 : ms, easing: "ease-in-out" });
    moving.add(a);
    if (held) a.pause();
    try {
      await a.finished;
    } finally {
      moving.delete(a);
    }
  }
  const wait = (ms) => play(stage, [], ms);
  const travel = (id, towardsHome, ms = 900) =>
    Promise.all(
      all(`[data-edge="${id}"]`).map((p) =>
        play(
          p,
          towardsHome
            ? [
                { strokeDashoffset: -100, opacity: 1 },
                { strokeDashoffset: 14, opacity: 1 },
              ]
            : [
                { strokeDashoffset: 14, opacity: 1 },
                { strokeDashoffset: -100, opacity: 1 },
              ],
          ms,
        ),
      ),
    );
  const mark = (q, cls, on = true) => all(q).forEach((x) => x.classList.toggle(cls, on));
  const check = (id, state) =>
    all(`[data-check="${id}"]`).forEach((x) => {
      x.classList.remove("at", "ok", "no");
      if (state) x.classList.add(state);
    });
  const say = (text) => (now.textContent = text);

  function write(scene, result) {
    log.querySelector(".none")?.remove();
    for (const tool of [...scene.tools].reverse()) {
      const li = document.createElement("li");
      const code = document.createElement("code");
      code.textContent = tool;
      li.append(code, ` ${result}`);
      log.prepend(li);
    }
    while (log.children.length > 4) log.lastElementChild.remove();
  }

  function reset() {
    for (const a of moving) a.cancel();
    moving = new Set();
    decide = null;
    request.hidden = true;
    stage.classList.remove("barred", "refused");
    mark(".node", "lit", false);
    for (const c of ["rights", "confirm", "log"]) check(c);
    mark("[data-scene]", "current", false);
  }

  async function tell(index) {
    const scene = scenes[index];
    reset();
    const mine = ++run;
    // A newer question cancels this one; after each step only the newest goes on.
    const step = async (p) => {
      const value = await p;
      if (mine !== run) throw new DOMException("replaced", "AbortError");
      return value;
    };
    mark(`[data-scene="${index}"]`, "current");
    mark('[data-node="claude"]', "lit");
    say(
      `„${scene.ask}“`.replace(/„|“/g, (q) =>
        document.documentElement.lang === "de" ? q : q === "„" ? "“" : "”",
      ),
    );
    await step(wait(700));

    if (scene.hidden) {
      check("rights", "no");
      stage.classList.add("barred", "refused");
      say(scene.answer);
      return;
    }
    await step(travel("claude", true));
    check("rights", "at");
    say(words.rights);
    await step(wait(700));
    check("rights", "ok");

    let result = words.read;
    if (scene.confirm) {
      check("confirm", "at");
      stage.classList.add("barred");
      $("[data-request]").textContent = scene.confirm;
      request.hidden = false;
      say(words.waiting);
      const yes = await step(new Promise((done) => (decide = done)));
      request.hidden = true;
      check("confirm", yes ? "ok" : "no");
      if (!yes) {
        stage.classList.add("refused");
        write(scene, words.denied);
        check("log", "ok");
        say(scene.refused);
        await step(travel("claude", false));
        return;
      }
      stage.classList.remove("barred");
      result = words.changed;
      await step(wait(400));
    }
    say(words.fetching);
    await step(Promise.all(scene.systems.map((id) => travel(id, true))));
    scene.systems.forEach((id) => mark(`[data-node="${id}"]`, "lit"));
    await step(wait(500));
    await step(Promise.all(scene.systems.map((id) => travel(id, false))));
    check("log", "at");
    write(scene, result);
    say(words.logging);
    await step(wait(800));
    check("log", "ok");
    await step(travel("claude", false));
    say(scene.answer);
  }
  const start = (index) =>
    tell(index).then(
      () => true,
      (err) => {
        if (err.name !== "AbortError") throw err;
        return false;
      },
    );

  function release() {
    held = false;
    hold.textContent = holdText;
    document.documentElement.classList.remove("held");
    for (const a of moving) a.play();
  }
  hold.addEventListener("click", () => {
    if (held) return release();
    held = true;
    hold.textContent = hold.dataset.go;
    document.documentElement.classList.add("held");
    for (const a of moving) a.pause();
  });
  for (const b of all("[data-scene]"))
    b.addEventListener("click", () => {
      now.setAttribute("role", "status");
      if (held) release();
      start(Number(b.dataset.scene));
    });
  for (const b of all("[data-answer]"))
    b.addEventListener("click", () => {
      now.setAttribute("role", "status");
      if (held) release();
      decide?.(b.dataset.answer === "yes");
      $(".current")?.focus({ preventScroll: true });
    });

  if (!calm.matches) {
    const first = new IntersectionObserver(
      async ([x]) => {
        if (!x.isIntersecting) return;
        first.disconnect();
        // Anything the visitor starts meanwhile replaces the opening.
        if (run === 0 && (await start(0))) {
          const mine = run;
          await wait(2200).catch(() => {});
          if (mine === run) start(1);
        }
      },
      { threshold: 0.3 },
    );
    first.observe($(".picture"));
  }
}
