// "Built live by agents": cursors draw a blue wireframe box (with a size label) around
// every element, type the text in, show grey placeholders, then resolve the real content.
// Each section is built the first time it scrolls into view.

const CURSOR = '<svg viewBox="0 0 24 24"><path d="M4 2.5 20 11l-7 1.6L9.6 20 4 2.5Z" fill="#fff" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/></svg>';

// What counts as one "layer", per area. Order = build order.
const LAYERS = [
  ".nav .logo", ".nav nav a", ".nav .status",
  ".hero-word", ".hero-portrait", ".hello", ".hero-name", ".hero-role", ".hero-tagline", ".cta .btn", ".hero-stats li", ".marquee",
  ".kicker", ".headline", ".section-note", ".filters", ".project",
  ".about-text p", ".skill-col", ".compare", ".process li",
  ".timeline li", ".live-title", ".live-now li",
  "#email-btn", ".contact-list li", ".contact-card",
].join(",");
const TYPED = ".hello, .hero-name, .hero-role, .hero-tagline, .kicker, .headline, .section-note, .about-text p, .live-title";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export function createBuilder() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let speed = 1;
  let runId = 0; // bumps on replay so old runs stop
  const T = (ms) => ms / speed;

  /* ── overlay layers (document coordinates) ── */
  const boxLayer = document.createElement("div"); boxLayer.id = "ly-boxes";
  const agentLayer = document.createElement("div"); agentLayer.id = "ly-agents-layer";
  document.body.append(boxLayer, agentLayer);
  const sizeLayers = () => {
    const h = document.documentElement.scrollHeight;
    boxLayer.style.height = agentLayer.style.height = h + "px";
  };
  addEventListener("resize", sizeLayers);

  /* ── areas and layers ── */
  const areas = [document.querySelector(".nav"), ...document.querySelectorAll("main > section")];
  const areaOf = new Map();
  const layers = [...document.querySelectorAll(LAYERS)].filter((el) => !el.parentElement.closest(LAYERS));
  layers.forEach((el) => areaOf.set(el, el.closest(".nav") || el.closest("main > section")));
  const total = layers.length;
  let done = 0;

  /* ── agents ── */
  const agents = [];
  function addAgent() {
    const el = document.createElement("div");
    el.className = "ly-agent";
    el.innerHTML = CURSOR;
    agentLayer.appendChild(el);
    const a = { el, x: innerWidth / 2, y: scrollY + innerHeight / 2, busy: false };
    put(a, a.x, a.y, 0);
    agents.push(a);
    return a;
  }
  function put(a, x, y, ms = 500) {
    a.x = x; a.y = y;
    a.el.style.transitionDuration = `${ms}ms`;
    a.el.style.transform = `translate(${x}px, ${y}px)`;
  }
  const free = () => agents.find((a) => !a.busy) || addAgent();
  async function grab() { const a = free(); a.busy = true; return a; }

  // idle agents keep drifting around the part of the page in view
  setInterval(() => {
    agents.forEach((a) => {
      if (a.busy) return;
      put(a, 20 + Math.random() * (innerWidth - 60), scrollY + 70 + Math.random() * (innerHeight - 160), 2400);
    });
  }, 2600);

  /* ── pill ── */
  const pill = document.getElementById("ly-pill");
  const elAgents = document.getElementById("ly-agents"), elCount = document.getElementById("ly-count"), elBar = document.getElementById("ly-bar");
  const updatePill = () => {
    elAgents.textContent = `${agents.length} agents`;
    elCount.textContent = `${done} / ${total} layers`;
    elBar.style.width = `${(done / total) * 100}%`;
  };

  /* ── one layer ── */
  const docRect = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; };

  function makeBox(r) {
    const b = document.createElement("div");
    b.className = "ly-box";
    b.style.left = r.x + "px"; b.style.top = r.y + "px";
    b.innerHTML = '<i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>' + `<span class="ly-size">${Math.round(r.w)} × ${Math.round(r.h)}</span>`;
    boxLayer.appendChild(b);
    return b;
  }
  function guides(r, my) {
    const g1 = document.createElement("div"); g1.className = "ly-guide h"; g1.style.top = r.y + "px";
    const g2 = document.createElement("div"); g2.className = "ly-guide v"; g2.style.left = r.x + "px"; g2.style.top = r.y - 300 + "px"; g2.style.height = r.h + 600 + "px";
    boxLayer.append(g1, g2);
    setTimeout(() => { g1.remove(); g2.remove(); }, T(900));
  }

  async function typeInto(el, my) {
    const html = el.innerHTML;
    const text = el.textContent;
    el.classList.add("ly-typing");
    el.textContent = "";
    const step = Math.max(1, Math.round(text.length / 28));
    for (let i = 0; i <= text.length; i += step) {
      if (my !== runId) return;
      el.textContent = text.slice(0, i);
      await wait(T(22));
    }
    el.innerHTML = html;
    el.classList.remove("ly-typing");
  }

  async function buildLayer(el, my, { drawn = true } = {}) {
    if (my !== runId) return;
    const r = docRect(el);
    const a = await grab();
    put(a, r.x, r.y, T(340));
    await wait(T(340));
    if (my !== runId) { a.busy = false; return; }
    const box = makeBox(r);
    guides(r, my);
    requestAnimationFrame(() => {
      box.style.transitionDuration = `${T(340)}ms`;
      box.style.width = r.w + "px"; box.style.height = r.h + "px";
    });
    put(a, r.x + r.w, r.y + r.h, T(340));
    await wait(T(360));
    a.busy = false;
    if (el.matches(TYPED)) {
      el.classList.remove("ly-pending");
      await typeInto(el, my);
    } else {
      box.classList.add("fill");
      await wait(T(260));
      el.classList.remove("ly-pending");
    }
    await wait(T(150));
    box.classList.add("out");
    setTimeout(() => box.remove(), 400);
    done++; updatePill();
  }

  // Project cards after the first are "copied" from the first card and dragged into place.
  async function copyCard(card, first, my) {
    if (my !== runId) return;
    const from = docRect(first), to = docRect(card);
    const a = await grab();
    put(a, from.x + from.w * 0.5, from.y + from.h * 0.4, T(380));
    await wait(T(380));
    const ghost = card.cloneNode(true);
    ghost.classList.remove("ly-pending");
    ghost.classList.add("ly-ghost");
    Object.assign(ghost.style, { left: from.x + "px", top: from.y + "px", width: from.w + "px", height: from.h + "px" });
    boxLayer.appendChild(ghost);
    const frame = makeBox(from); frame.style.width = from.w + "px"; frame.style.height = from.h + "px"; frame.classList.add("follow");
    await wait(30);
    const dur = T(650);
    [ghost, frame].forEach((n) => { n.style.transition = `transform ${dur}ms cubic-bezier(.6,0,.2,1), opacity .3s`; n.style.transform = `translate(${to.x - from.x}px, ${to.y - from.y}px)`; });
    put(a, to.x + to.w * 0.5, to.y + to.h * 0.4, dur);
    await wait(dur + 60);
    card.classList.remove("ly-pending");
    ghost.style.opacity = "0"; frame.classList.add("out");
    setTimeout(() => { ghost.remove(); frame.remove(); }, 400);
    a.busy = false;
    done++; updatePill();
  }

  // run tasks with limited parallelism and a stagger
  async function pool(tasks, n, stagger) {
    let i = 0;
    const worker = async (k) => {
      await wait(k * stagger);
      while (i < tasks.length) { const t = tasks[i++]; await t(); }
    };
    await Promise.all(Array.from({ length: n }, (_, k) => worker(k)));
  }

  /* ── areas ── */
  const built = new Set();
  let queue = Promise.resolve();
  function buildArea(area) {
    if (built.has(area)) return queue;
    built.add(area);
    const my = runId;
    queue = queue.then(async () => {
      if (my !== runId) return;
      const ls = layers.filter((l) => areaOf.get(l) === area && l.classList.contains("ly-pending"));
      const cards = ls.filter((l) => l.matches(".project"));
      const rest = ls.filter((l) => !l.matches(".project"));
      // grow the crew a little for each area, like the reference (18 → 26 agents)
      for (let k = 0; k < 2; k++) addAgent();
      updatePill();
      await pool(rest.map((l) => () => buildLayer(l, my)), area.matches(".hero, .nav") ? 8 : 8, T(90));
      if (cards.length) {
        await buildLayer(cards[0], my);
        for (const c of cards.slice(1)) await copyCard(c, cards[0], my);
      }
      area.classList.add("ly-built");
      sizeLayers();
    });
    return queue;
  }

  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting && !document.body.classList.contains("ly-booting")) buildArea(e.target);
  }), { threshold: 0.18 });

  /* ── intro: logo + swarm ── */
  async function intro(my) {
    const logo = document.getElementById("intro");
    logo.classList.remove("done");
    while (agents.length < 16) addAgent();
    updatePill();
    agents.forEach((a) => { a.busy = true; });
    const t0 = performance.now();
    await new Promise((res) => {
      const spin = (now) => {
        if (my !== runId) return res();
        const t = (now - t0) / 1000;
        const cx = innerWidth / 2, cy = scrollY + innerHeight / 2;
        agents.forEach((a, i) => {
          const ang = (i / agents.length) * Math.PI * 2 + t * 1.8;
          const r = 140 - Math.min(t, 0.8) * 90 + Math.sin(t * 4 + i) * 10;
          put(a, cx + Math.cos(ang) * r - 6, cy + Math.sin(ang) * r - 6, 0);
        });
        t < T(1500) / 1000 ? requestAnimationFrame(spin) : res();
      };
      requestAnimationFrame(spin);
    });
    // scatter
    agents.forEach((a) => put(a, 20 + Math.random() * (innerWidth - 60), scrollY + 60 + Math.random() * (innerHeight - 120), T(700)));
    await wait(T(500));
    logo.classList.add("done");
    agents.forEach((a) => (a.busy = false));
  }

  function showAll() {
    layers.forEach((l) => l.classList.remove("ly-pending"));
    done = total; updatePill();
    document.getElementById("intro").classList.add("done");
    document.body.classList.remove("ly-booting");
  }

  async function start() {
    const my = ++runId;
    built.clear(); done = 0;
    boxLayer.innerHTML = "";
    layers.forEach((l) => l.classList.add("ly-pending"));
    document.body.classList.add("ly-booting");
    queue = Promise.resolve();
    sizeLayers(); updatePill();
    await intro(my);
    if (my !== runId) return;
    document.body.classList.remove("ly-booting");
    buildArea(areas[0]);
    // build whatever is on screen now; the observer handles the rest
    areas.forEach((a) => { const r = a.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) buildArea(a); });
  }

  /* ── controls ── */
  const speeds = [1, 2, 4];
  document.getElementById("ly-speed").addEventListener("click", (e) => {
    speed = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
    e.currentTarget.textContent = `${speed}×`;
  });
  const replay = () => { scrollTo({ top: 0, behavior: "instant" }); start(); };
  document.getElementById("ly-replay").addEventListener("click", replay);
  document.querySelectorAll("[data-replay]").forEach((b) => b.addEventListener("click", replay));

  let touring = false;
  const tourBtn = document.getElementById("ly-tour");
  tourBtn.addEventListener("click", async () => {
    touring = !touring;
    tourBtn.classList.toggle("on", touring);
    tourBtn.textContent = touring ? "On tour" : "Tour";
    for (const area of areas.slice(1)) {
      if (!touring) break;
      area.scrollIntoView({ behavior: "smooth", block: "start" });
      await wait(900);
      await buildArea(area);
      await wait(1600);
    }
    touring = false; tourBtn.classList.remove("on"); tourBtn.textContent = "Tour";
  });
  addEventListener("wheel", () => { if (touring) { touring = false; } }, { passive: true });

  if (reduce) { showAll(); pill.remove(); return; }
  areas.forEach((a) => io.observe(a));
  start();
}
