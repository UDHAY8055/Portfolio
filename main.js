import * as THREE from "three";
import { mountAvatar } from "./avatar.js";
import { createBuilder } from "./builder.js";
import { SITE, AVATAR, STATS, MARQUEE, ABOUT, SKILLS, PROJECTS, PROCESS, EXPERIENCE } from "./content.js";

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad2 = (n) => String(n).padStart(2, "0");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ───────────── Content ───────────── */
document.title = `${SITE.fullName || SITE.name} · ${SITE.role} ${SITE.roleLine2 || ""}`.trim();
$$("[data-bind]").forEach((el) => (el.textContent = SITE[el.dataset.bind] ?? ""));
$("#year").textContent = new Date().getFullYear();
if (SITE.resume) $("#resume-link").href = SITE.resume; else $("#resume-link").remove();
$("#email-btn").href = `mailto:${SITE.email}`;
const pointer = { x: 0, y: 0 };
addEventListener("pointermove", (e) => { pointer.x = e.clientX / innerWidth - 0.5; pointer.y = e.clientY / innerHeight - 0.5; });
let portrait3d = null;
let lastScrollY = scrollY, scrollVel = 0;
if (SITE.heroImage) {
  $("#hero-img").src = SITE.heroImage;
  $("#hero-img").alt = `3D avatar of ${SITE.fullName || SITE.name}`;
  $(".hero-portrait").classList.add("is-image");
  $("#sheen").style.setProperty("--img", `url("${SITE.heroImage}")`);
  portrait3d = $("#portrait-3d");
  if (SITE.heroEyes) startEyes(SITE.heroEyes); else $("#eyes").remove();
} else {
  $("#portrait-3d").remove();
  $(".hero-portrait").classList.add("is-3d");
  try { mountAvatar($(".hero-portrait"), AVATAR, pointer); } catch (err) { console.error(err); }
}

$("#stats").innerHTML = STATS.map((s) => `<li><b>${esc(s.value)}<small>${esc(s.suffix)}</small></b><span>${esc(s.label)}</span></li>`).join("");
const marquee = MARQUEE.map((m) => `<span>${esc(m)}</span>`).join("");
$("#marquee").innerHTML = marquee + marquee; // doubled for a seamless loop

$("#about-headline").innerHTML = ABOUT.headline.map((l, i) => (i === ABOUT.headline.length - 1 ? `${esc(l.replace(/\.$/, ""))}<i>.</i>` : esc(l))).join("<br>");
$("#about-text").innerHTML = ABOUT.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
$("#skills").innerHTML = Object.entries(SKILLS)
  .map(([g, items]) => `<div class="skill-col reveal"><h3>${esc(g)}</h3><ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`)
  .join("");

$("#process-list").innerHTML = PROCESS.map((p) => `<li class="reveal"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></li>`).join("");
$("#timeline").innerHTML = EXPERIENCE.map(
  (e, i) => `<li class="${i === 0 ? "open" : ""}"><button type="button" class="tl-row" aria-expanded="${i === 0}"><span class="when">${esc(e.when)}</span><span class="tl-main"><span class="tl-title">${esc(e.title)}</span><span class="org">${esc(e.org)}</span></span><span class="tl-icon"></span></button><p>${esc(e.text)}</p></li>`
).join("");
$("#timeline").addEventListener("click", (ev) => {
  const row = ev.target.closest(".tl-row");
  if (!row) return;
  const li = row.parentElement, open = !li.classList.contains("open");
  $$("#timeline li").forEach((x) => { x.classList.toggle("open", false); x.firstElementChild.setAttribute("aria-expanded", "false"); });
  if (open) { li.classList.add("open"); row.setAttribute("aria-expanded", "true"); }
});

/* Projects */
const projectUrl = (p) => p.url || `https://${p.subdomain}.${SITE.domain}`;
const mock = (p, i) => {
  if (p.image) return `<img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}" loading="lazy">`;
  const bars = Array.from({ length: 12 }, (_, k) => 25 + ((Math.sin((i + 1) * 3.1 + k * 1.7) + 1) / 2) * 75);
  return `<div class="mock-win">
    <div class="mock-bar"><b></b><b></b><b></b><span>${esc(projectUrl(p).replace(/^https?:\/\//, ""))}</span></div>
    <div class="mock-body">
      <div class="mock-side"><i></i><i></i><i style="width:80%"></i><i style="width:60%"></i><i></i></div>
      <div class="mock-main">
        <i style="width:45%;height:12px;background:#3a3a3e"></i>
        <div class="mock-kpis"><div></div><div></div><div></div></div>
        <div class="mock-chart">${bars.map((h) => `<u style="height:${h.toFixed(0)}%"></u>`).join("")}</div>
      </div>
    </div>
  </div>`;
};
$("#projects-grid").innerHTML = PROJECTS.map((p, i) => {
  const url = projectUrl(p);
  return `<article class="project reveal" data-cat="${esc(p.category || "")}" data-href="${esc(url)}">
    <div class="mock">${mock(p, i)}</div>
    <div class="project-body">
      <div class="project-top"><span class="project-num">${pad2(i + 1)}</span><h3 class="project-title">${esc(p.title)}</h3><span class="project-meta">${esc(p.category)} · ${esc(p.year)}</span></div>
      <span class="project-url">${esc(url.replace(/^https?:\/\//, ""))}</span>
      <p>${esc(p.description)}</p>
      <div class="tags">${(p.tags || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      <div class="project-actions">
        <a class="live" href="${esc(url)}" target="_blank" rel="noopener">Open live ↗</a>
        ${p.source ? `<a href="${esc(p.source)}" target="_blank" rel="noopener">Source code</a>` : ""}
      </div>
    </div>
  </article>`;
}).join("");

const cats = ["All", ...new Set(PROJECTS.map((p) => p.category).filter(Boolean))];
if (cats.length < 3) $("#filters").classList.add("solo"); // one category: no need for tabs
$("#filters").innerHTML = cats.map((c, i) => `<button role="tab" class="${i ? "" : "active"}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
$("#filters").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  $$("#filters button").forEach((x) => x.classList.toggle("active", x === b));
  $$(".project").forEach((card) => card.classList.toggle("dim", b.dataset.cat !== "All" && card.dataset.cat !== b.dataset.cat));
});

$$(".project").forEach((card) => {
  card.addEventListener("click", (e) => { if (!e.target.closest("a")) window.open(card.dataset.href, "_blank", "noopener"); });
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  card.addEventListener("pointerleave", () => (card.style.transform = ""));
});

$("#live-list").innerHTML = PROJECTS.map((p, i) => `<li><a href="${esc(projectUrl(p))}" target="_blank" rel="noopener"><span class="ln">${pad2(i + 1)}</span><span><b>${esc(p.title)}</b><small>${esc(p.category)} · ${esc(p.year)}</small></span><span class="arrow">↗</span></a></li>`).join("");

/* Wireframe → live comparison */
const dash = () => `<div class="d-side"><b class="d-logo">${esc(SITE.name)}</b><i></i><i></i><i></i><i></i></div>
  <div class="d-chat">
    <div class="d-head"><b>Assistant</b><span>● online</span></div>
    <div class="d-msg in">Can you send me today's numbers?</div>
    <div class="d-msg out">Sure! Sales are up 18% today.<br>Top item: Pro plan</div>
    <div class="d-msg in">Great, schedule the report daily.</div>
    <div class="d-input">Type a message…</div>
  </div>
  <div class="d-panel">
    <small>Sales today</small><b class="d-kpi">₹ 4,780</b>
    <div class="d-chart">${Array.from({ length: 14 }, (_, k) => `<u style="height:${30 + ((Math.sin(k * 1.3) + 1) / 2) * 65}%"></u>`).join("")}</div>
    <small>Orders</small>
    <div class="d-row"><span>#1042 · Pro plan</span><em>Paid</em></div>
    <div class="d-row"><span>#1041 · Starter</span><em>Paid</em></div>
    <div class="d-row"><span>#1040 · Team</span><em class="w">Pending</em></div>
  </div>`;
$("#cmp-live").innerHTML = dash();
$("#cmp-wire").innerHTML = dash();
{
  const cmp = $("#compare");
  let dragging = false, touched = false;
  const set = (v) => cmp.style.setProperty("--p", Math.max(3, Math.min(97, v)) + "%");
  const fromEvent = (e) => { const r = cmp.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };
  cmp.addEventListener("pointerdown", (e) => { dragging = touched = true; cmp.setPointerCapture(e.pointerId); fromEvent(e); });
  cmp.addEventListener("pointermove", (e) => dragging && fromEvent(e));
  addEventListener("pointerup", () => (dragging = false));
  set(55);
  const t0 = performance.now();
  (function sweep(now) { if (!touched && !reduceMotion) set(50 + Math.sin((now - t0) / 1400) * 32); requestAnimationFrame(sweep); })(t0);
}

/* Contact list */
const ICON = {
  mail: '<svg viewBox="0 0 24 24"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3h15A2.5 2.5 0 0 1 22 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 18.5v-13Zm2.3-.5 7.7 6.2L19.7 5H4.3ZM20 6.8l-7.4 6a1 1 0 0 1-1.2 0L4 6.8v11.7c0 .3.2.5.5.5h15c.3 0 .5-.2.5-.5V6.8Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5Z"/></svg>',
  github: '<svg viewBox="0 0 24 24"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5Z"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2c1.1.4 2.3.6 3.6.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6a1 1 0 0 1-.3 1l-2.2 2.2Z"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"/></svg>',
};
const short = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
$("#contact-list").innerHTML = [
  ["mail", "Email", SITE.email, `mailto:${SITE.email}`],
  ["linkedin", "LinkedIn", SITE.linkedin && short(SITE.linkedin), SITE.linkedin],
  ["github", "GitHub", SITE.github && short(SITE.github), SITE.github],
  ["phone", "Phone", SITE.phone, SITE.phone && `tel:${SITE.phone.replace(/\s/g, "")}`],
  ["pin", "Based in", SITE.location, null],
]
  .filter(([, , v]) => v)
  .map(([ic, label, v, href]) => `<li><a ${href ? `href="${esc(href)}" target="_blank" rel="noopener"` : ""}><span class="ic">${ICON[ic]}</span><span><small>${label}</small><b>${esc(v)}</b></span><span class="arrow">${href ? "↗" : ""}</span></a></li>`)
  .join("");

/* Nav background after scrolling */
const nav = $(".nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 40), { passive: true });

/* Reveal on scroll */
$$(".reveal").forEach((el) => el.classList.add("in"));

/* ───────────── Eyes that follow the cursor ───────────── */
function startEyes(cfg) {
  const cv = $("#eyes"), ctx = cv.getContext("2d");
  cv.width = cfg.w; cv.height = cfg.h;
  const img = $("#hero-img");
  const eyes = cfg.eyes.map((e) => { const im = new Image(); im.src = e.src; return { ...e, im, ox: 0, oy: 0 }; });
  let cx = innerWidth / 2, cy = innerHeight / 2, lastY = scrollY, vel = 0, idleT = 0;
  addEventListener("pointermove", (e) => { cx = e.clientX; cy = e.clientY; idleT = performance.now(); });
  (function draw(now) {
    requestAnimationFrame(draw);
    const r = img.getBoundingClientRect();
    if (r.bottom < 0 || r.width === 0) return;
    const k = r.width / cfg.w;
    vel += ((scrollY - lastY) - vel) * 0.15; lastY = scrollY;
    ctx.clearRect(0, 0, cfg.w, cfg.h);
    for (const e of eyes) {
      if (!e.im.complete) continue;
      const ex = r.left + e.cx * k, ey = r.top + e.cy * k;
      let tx = Math.max(-1, Math.min(1, (cx - ex) / (innerWidth * 0.3)));
      let ty = Math.max(-1, Math.min(1, (cy - ey) / (innerHeight * 0.4)));
      ty = Math.max(-1, Math.min(1, ty + Math.max(-1, Math.min(1, vel / 18)))); // glance down while scrolling down
      const maxX = (e.rx - e.w / 2) * 0.8, maxY = e.ry * 0.35;
      e.ox += (tx * maxX - e.ox) * 0.18; e.oy += (ty * maxY - e.oy) * 0.18;
      ctx.save();
      ctx.beginPath(); ctx.ellipse(e.cx, e.cy, e.rx, e.ry, 0, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(e.im, e.x + e.ox, e.y + e.oy);
      // upper-lid shadow over the iris
      const g = ctx.createLinearGradient(0, e.cy - e.ry, 0, e.cy);
      g.addColorStop(0, "rgba(40,20,14,0.45)"); g.addColorStop(1, "rgba(40,20,14,0)");
      ctx.fillStyle = g; ctx.fillRect(e.cx - e.rx, e.cy - e.ry, e.rx * 2, e.ry);
      ctx.restore();
    }
  })(performance.now());
}

/* ───────────── Built live by agents ───────────── */
createBuilder();

/* ───────────── Hero parallax (layered 3D depth) ───────────── */
const layers = $$(".hero [data-depth]");
const side = [$(".hero-left"), $(".hero-stats")];
let mx = 0, my = 0, cmx = 0, cmy = 0;
addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });

/* ───────────── Three.js: embers + floating shards ───────────── */
const hero = $("#hero");
const canvas = $("#bg");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.z = 12;

scene.add(new THREE.AmbientLight(0xffffff, 0.15));
const key = new THREE.PointLight(0xff3d1f, 120, 40); key.position.set(0, -2, 6); scene.add(key);
const rim = new THREE.PointLight(0xff9a3c, 60, 40); rim.position.set(-6, 5, 4); scene.add(rim);
const cool = new THREE.DirectionalLight(0x8aa4ff, 0.6); cool.position.set(5, 5, 5); scene.add(cool);

// Floating low-poly shards
const shardMat = new THREE.MeshStandardMaterial({ color: 0x2c2c31, metalness: 0.8, roughness: 0.28, flatShading: true });
const edgeMat = new THREE.LineBasicMaterial({ color: 0xff3d1f, transparent: true, opacity: 0.55 });
const shards = [];
const geos = [new THREE.OctahedronGeometry(0.6), new THREE.TetrahedronGeometry(0.6), new THREE.IcosahedronGeometry(0.5), new THREE.BoxGeometry(0.7, 0.7, 0.7)];
[[-7.5, 3.2, -2], [7.2, 3.6, -3], [-6, -2.8, -1], [6.4, -1.5, 0], [-3.2, 4.6, -5], [3.6, 5, -6], [0, -4.5, -6], [-9, 0.5, -6], [9.5, 0.5, -7]].forEach(([x, y, z], i) => {
  const g = geos[i % geos.length];
  const m = new THREE.Mesh(g, shardMat);
  m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), edgeMat));
  m.position.set(x, y, z);
  m.userData = { base: new THREE.Vector3(x, y, z), speed: 0.3 + Math.random() * 0.5, phase: Math.random() * 6 };
  m.scale.setScalar(0.6 + Math.random() * 0.8);
  scene.add(m); shards.push(m);
});

// Embers rising
function dotTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const g = c.getContext("2d"); const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)"); grd.addColorStop(0.3, "rgba(255,140,60,0.8)"); grd.addColorStop(1, "rgba(255,60,20,0)");
  g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
const N = 420;
const ep = new Float32Array(N * 3), ev = new Float32Array(N);
for (let i = 0; i < N; i++) { ep[i * 3] = (Math.random() - 0.5) * 26; ep[i * 3 + 1] = (Math.random() - 0.5) * 16; ep[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2; ev[i] = 0.2 + Math.random() * 0.8; }
const emberGeo = new THREE.BufferGeometry();
emberGeo.setAttribute("position", new THREE.BufferAttribute(ep, 3));
const embers = new THREE.Points(emberGeo, new THREE.PointsMaterial({ size: 0.12, map: dotTexture(), color: 0xff6a2a, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }));
scene.add(embers);

function resize() {
  const w = hero.clientWidth, h = hero.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener("resize", resize); resize();

let heroVisible = true;
new IntersectionObserver(([en]) => (heroVisible = en.isIntersecting)).observe(hero);

const clock = new THREE.Clock();
function frame() {
  requestAnimationFrame(frame);
  if (!heroVisible) return;
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
  cmx += (mx - cmx) * 0.06; cmy += (my - cmy) * 0.06;

  // CSS layers: different depths move by different amounts
  if (!reduceMotion) {
    layers.forEach((el) => { const d = +el.dataset.depth; el.style.transform = `translate3d(${-cmx * d * 50}px, ${-cmy * d * 24}px, 0)`; });
    side.forEach((el) => (el.style.transform = `translate3d(${cmx * 14}px, ${cmy * 8}px, 0)`));
    if (portrait3d) {
      // look toward the cursor, and dip the head in the direction the page is scrolling
      const dy = scrollY - lastScrollY; lastScrollY = scrollY;
      scrollVel += (Math.max(-40, Math.min(40, dy)) - scrollVel) * 0.12;
      const look = Math.max(-16, Math.min(16, scrollVel * 0.9));
      const fl = Math.sin(t * 1.1) * 6;
      portrait3d.style.transform = `translate3d(${cmx * 18}px, ${fl + look * 0.8}px, 0) rotateY(${cmx * 26}deg) rotateX(${-cmy * 12 + look}deg) rotateZ(${-cmx * 2.5}deg)`;
      portrait3d.style.setProperty("--lx", `${50 + cmx * 90}%`);
      portrait3d.style.setProperty("--ly", `${35 + cmy * 70}%`);
    }
  }

  if (!reduceMotion) {
    for (let i = 0; i < N; i++) {
      ep[i * 3 + 1] += ev[i] * dt * 0.9;
      ep[i * 3] += Math.sin(t * 0.6 + i) * dt * 0.15;
      if (ep[i * 3 + 1] > 8) ep[i * 3 + 1] = -8;
    }
    emberGeo.attributes.position.needsUpdate = true;
    shards.forEach((m) => {
      const { base, speed, phase } = m.userData;
      m.rotation.x += dt * speed * 0.6; m.rotation.y += dt * speed;
      m.position.y = base.y + Math.sin(t * speed + phase) * 0.35;
    });
  }
  camera.position.x = cmx * 1.6; camera.position.y = -cmy * 1;
  camera.lookAt(0, 0, 0);
  renderer.render(scene, camera);
}
frame();
