/* =====================================================
   hadiah.js - isi surat, bingkai foto, hati melayang,
   efek scroll, telepon 3D, dan hitung hari. Data di config.js.
   ===================================================== */

const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const heartSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.500-4.600-9.600-9.500C.9 7.800 3.200 4.500 6.600 4.500c2 0 3.700 1.100 5.400 3 1.700-1.900 3.400-3 5.400-3 3.400 0 5.700 3.300 4.200 7C19.500 16.400 12 21 12 21z"/></svg>';

/* ---- isi dari konfigurasi ---- */
$$("loveTitle").textContent = "Untuk " + LOVE.her;
LOVE.letter.forEach((t, i) => {
  const p = document.createElement("p");
  p.className = "line reveal"; p.textContent = t; p.style.setProperty("--d", (i * 0.12) + "s");
  $$("letterLines").appendChild(p);
});
$$("closing").textContent = LOVE.closing;

/* ---- stiker kawaii (SVG) ---- */
const FACE = '<circle cx="25" cy="33" r="2.600" fill="#5a2a42"/><circle cx="39" cy="33" r="2.600" fill="#5a2a42"/><path d="M28.500 39q3.500 3.500 7 0" stroke="#5a2a42" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="19.500" cy="38" rx="3.500" ry="2.100" fill="#ff5f95" opacity=".5"/><ellipse cx="44.500" cy="38" rx="3.500" ry="2.100" fill="#ff5f95" opacity=".5"/>';
const STK = {
  heart: '<path fill="#ff7fa6" d="M32 57C12 43 6 31 6 22 6 14 12 9 19 9c5 0 10 3 13 8 3-5 8-8 13-8 7 0 13 5 13 13 0 9-6 21-26 35z"/><path fill="#fff" opacity=".45" d="M15 20c0-4 3-7 7-7-4 1-6 4-6 8z"/>' + FACE,
  star: '<path fill="#ffd45e" stroke="#ffd45e" stroke-width="4" stroke-linejoin="round" d="M32 7l7 17 18 1-14 12 5 18-16-10-16 10 5-18L7 25l18-1z"/>' + FACE.replace(/cy="33"/g, 'cy="35"').replace(/M28.500 39/, 'M28.500 41').replace(/cy="38"/g, 'cy="40"'),
  bow: '<path fill="#ff9ec0" d="M32 32L8 17Q1 32 8 47z"/><path fill="#ff9ec0" d="M32 32l24-15q7 15 0 30z"/><path fill="#ff6f9f" d="M28 40l-9 18 12-6zM36 40l9 18-12-6z"/><ellipse cx="32" cy="32" rx="7" ry="9" fill="#ff5f95"/><path fill="#fff" opacity=".4" d="M12 24l12 7-12 2z"/>',
  strawberry: '<path fill="#ff5a6e" d="M32 59C14 49 7 33 12 24c5-8 14-6 20-4 6-2 15-4 20 4 5 9-2 25-20 35z"/><path fill="#5ec27a" d="M18 17l14 6 14-6-6-9-8 4-8-4z"/><g fill="#ffe3a0"><ellipse cx="20" cy="32" rx="1.500" ry="2.200"/><ellipse cx="44" cy="32" rx="1.500" ry="2.200"/><ellipse cx="32" cy="52" rx="1.500" ry="2.200"/><ellipse cx="24" cy="46" rx="1.500" ry="2.200"/><ellipse cx="40" cy="46" rx="1.500" ry="2.200"/></g>' + FACE.replace(/cy="33"/g, 'cy="36"').replace(/M28.500 39/, 'M28.500 42').replace(/cy="38"/g, 'cy="41"'),
  flower: '<g fill="#ffb3d1"><circle cx="32" cy="15" r="11"/><circle cx="48" cy="27" r="11"/><circle cx="42" cy="46" r="11"/><circle cx="22" cy="46" r="11"/><circle cx="16" cy="27" r="11"/></g><circle cx="32" cy="33" r="13" fill="#ffd45e"/>' + FACE.replace(/ rx="3.500" ry="2.100"/g, ' rx="2.800" ry="1.800"'),
  sparkle: '<path fill="#ffe27a" d="M32 3Q34 30 61 32Q34 34 32 61Q30 34 3 32Q30 30 32 3z"/>',
  cloud: '<path fill="#cfe6ff" d="M16 50a12 12 0 0 1-1-24 16 16 0 0 1 30-3 13 13 0 0 1 3 27z"/><path fill="#fff" opacity=".55" d="M20 30a10 10 0 0 1 10-8c-6 1-9 4-10 8z"/>' + FACE.replace(/cy="33"/g, 'cy="36"').replace(/M28.500 39/, 'M28.500 42').replace(/cy="38"/g, 'cy="41"')
};

const pick = $$("pick"); let target = null;
const setPhoto = (el, url) => { el.querySelector(".ph").style.backgroundImage = "url(" + url + ")"; el.classList.add("has"); };
LOVE.memories.forEach((m, i) => {
  const f = document.createElement("figure");
  f.className = "pola reveal"; f.tabIndex = 0; f.setAttribute("role", "button");
  f.setAttribute("aria-label", "Pilih foto: " + m.cap);
  f.style.setProperty("--r", [-3.5, 2.8, -2][i % 3] + "deg");
  f.innerHTML = '<div class="ph"><div>' + heartSVG + 'Ketuk untuk pilih foto</div></div><figcaption></figcaption>';
  f.querySelector(".ph").style.setProperty("--g", m.g);
  f.querySelector("figcaption").textContent = m.cap;
  const tape = document.createElement("i"); tape.className = "tape"; tape.style.setProperty("--tr", [-5, 4, -3][i % 3] + "deg");
  f.appendChild(tape);
  (m.st || []).forEach(([kind, pos, w, rot], k) => {
    const e = document.createElement("span");
    e.className = "stk " + kind; e.setAttribute("aria-hidden", "true");
    e.style.cssText = pos + ";--w:" + w + "px;--rot:" + rot + "deg;--dl:" + (0.55 + k * 0.2 + i * 0.05) + "s";
    e.innerHTML = '<svg viewBox="0 0 64 64">' + STK[kind] + '</svg>';
    f.appendChild(e);
  });
  if (m.photo) { const im = new Image(); im.onload = () => setPhoto(f, m.photo); im.src = m.photo; }
  const open = () => { target = f; pick.click(); };
  f.addEventListener("click", open);
  f.addEventListener("pointermove", (e) => {
    if (RM) return;
    const r = f.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    f.style.setProperty("--rx", ((.5 - py) * 16) + "deg"); f.style.setProperty("--ry", ((px - .5) * 18) + "deg");
    f.style.setProperty("--gx", (px * 100) + "%"); f.style.setProperty("--gy", (py * 100) + "%"); f.style.setProperty("--go", 1);
  });
  const rst = () => { f.style.setProperty("--rx", "0deg"); f.style.setProperty("--ry", "0deg"); f.style.setProperty("--go", 0); };
  f.addEventListener("pointerleave", rst);
  f.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") rst(); });
  f.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  $$("polas").appendChild(f);
});
pick.addEventListener("change", () => {
  if (pick.files[0] && target) setPhoto(target, URL.createObjectURL(pick.files[0]));
  pick.value = "";
});

/* ---- muncul perlahan saat di-scroll ---- */
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); if (e.target.id === "together") countUp(); if (e.target.classList.contains("pola")) setTimeout(() => e.target.classList.add("live"), 2000); }
}), { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

function countUp() {
  const total = Math.max(0, Math.floor((Date.now() - new Date(LOVE.since)) / 36e5));
  if (RM) { $$("hours").textContent = total.toLocaleString("id-ID"); return; }
  const t0 = performance.now();
  (function step(now) {
    const k = Math.min((now - t0) / 2200, 1), e = 1 - Math.pow(1 - k, 4);
    $$("hours").textContent = Math.round(total * e).toLocaleString("id-ID");
    if (k < 1) requestAnimationFrame(step);
  })(t0);
}

/* ---- langit berubah + pemutar memudar ---- */
const root = document.documentElement, playerEl = $$("player"), hintEl = $$("hint");
const phoneEl = $$("phone"), phoneBody = $$("phoneBody"), sw = RM ? 0 : 1;
for (let i = 1; i <= 14; i++) { const e = document.createElement("i"); e.className = "edge"; e.style.setProperty("--i", i); phoneBody.prepend(e); }
const tickClock = () => { const d = new Date(); $$("clock").textContent = d.getHours() + ":" + String(d.getMinutes()).padStart(2, "0"); };
tickClock(); setInterval(tickClock, 20000);
let K = 1; const fit = () => { K = Math.min(1, (innerWidth - 20) / 372); root.style.setProperty("--k", K); };
fit(); addEventListener("resize", fit);
let prog = 0, lastY = scrollY, vel = 0, tX = 0, tY = 0, cX = 0, cY = 0;
addEventListener("pointermove", (e) => {
  if (RM) return;
  tY = (e.clientX / innerWidth - .5) * 22; tX = -(e.clientY / innerHeight - .5) * 16;
  const r = playerEl.getBoundingClientRect();
  playerEl.style.setProperty("--gx", ((e.clientX - r.left) / r.width * 100) + "%");
  playerEl.style.setProperty("--gy", ((e.clientY - r.top) / r.height * 100) + "%");
  playerEl.style.setProperty("--go", (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) ? 1 : .25);
});
addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") { tX = 0; tY = 0; } });

/* ---- hati & kilau melayang ---- */
const cv = $$("fx"), cx = cv.getContext("2d");
let W, H, parts = [], bursts = [];
function size() {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
}
size(); addEventListener("resize", size);
const mk = (anywhere) => ({
  x: Math.random() * W, y: anywhere ? Math.random() * H : H + 30, s: 5 + Math.random() * 9,
  v: 0.18 + Math.random() * 0.35, ph: Math.random() * 6.28, kind: Math.random() < 0.62 ? 0 : 1, a: 0.28 + Math.random() * 0.4
});
for (let i = 0; i < 26; i++) parts.push(mk(true));

function heart(x, y, s) {
  cx.beginPath(); cx.moveTo(x, y + s * .3);
  cx.bezierCurveTo(x, y - s * .2, x - s, y - s * .2, x - s, y + s * .35);
  cx.bezierCurveTo(x - s, y + s * .8, x, y + s * .95, x, y + s * 1.2);
  cx.bezierCurveTo(x, y + s * .95, x + s, y + s * .8, x + s, y + s * .35);
  cx.bezierCurveTo(x + s, y - s * .2, x, y - s * .2, x, y + s * .3); cx.fill();
}
function star(x, y, s) {
  cx.beginPath(); cx.moveTo(x, y - s);
  cx.quadraticCurveTo(x, y, x + s, y); cx.quadraticCurveTo(x, y, x, y + s);
  cx.quadraticCurveTo(x, y, x - s, y); cx.quadraticCurveTo(x, y, x, y - s); cx.fill();
}
const mix = (a, b, t) => Math.round(a + (b - a) * t);

function frame(now) {
  const y = scrollY;
  vel += ((y - lastY) - vel) * 0.1; lastY = y;
  const goal = Math.min(Math.max(y / (innerHeight * 0.9), 0), 1);
  prog += (goal - prog) * (RM ? 1 : 0.07);
  root.style.setProperty("--p", prog.toFixed(3));

  const t = Math.min(y / innerHeight, 1);
  cX += (tX * (1 - t) - cX) * .08; cY += (tY * (1 - t) - cY) * .08;
  phoneEl.style.transform = "perspective(1100px) translateY(" + (-t * 30 - 395 * (1 - K)) + "px) scale(" + (K * (1 - t * 0.06)) + ") rotateX(" + (cX + sw * Math.cos(now / 2100) * 1.5) + "deg) rotateY(" + (cY + sw * Math.sin(now / 1700) * 3 - t * 14) + "deg)";
  phoneEl.style.setProperty("--sx", (cY * 4 + sw * Math.sin(now / 1700) * 8).toFixed(1));

  hintEl.style.opacity = 1 - Math.min(y / 160, 1);

  if (!RM) {
    cx.clearRect(0, 0, W, H);
    const r = mix(255, 232, prog), g = mix(226, 120, prog), b = mix(208, 160, prog);
    parts.forEach((p, i) => {
      p.y -= p.v * (1 + Math.abs(vel) * 0.35) - vel * 0.15;
      p.x += Math.sin(now / 1400 + p.ph) * 0.35;
      if (p.y < -30 || p.y > H + 60) Object.assign(p, mk(false), { y: p.y < 0 ? H + 30 : -20 });
      if (p.kind === 0) { cx.fillStyle = "rgba(" + r + "," + g + "," + b + "," + p.a + ")"; heart(p.x, p.y, p.s); }
      else { cx.fillStyle = "rgba(255," + mix(236, 214, prog) + "," + mix(190, 150, prog) + "," + (p.a + 0.25) + ")"; star(p.x, p.y, p.s * (0.7 + 0.3 * Math.sin(now / 500 + i))); }
    });
    bursts = bursts.filter((h) => h.life > 0);
    bursts.forEach((h) => {
      h.x += h.vx; h.y += h.vy; h.vy += 0.05; h.life -= 0.012;
      cx.fillStyle = "rgba(" + h.c + "," + Math.max(h.life, 0) + ")"; heart(h.x, h.y, h.s);
    });
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ---- hati besar: hujan hati ---- */
$$("bigHeart").addEventListener("click", (e) => {
  if (RM || window.heartDragged) return;
  const r = e.currentTarget.getBoundingClientRect(), cxp = r.left + r.width / 2, cyp = r.top + r.height / 2;
  const cols = ["255,179,198", "232,109,150", "255,226,170", "255,255,255"];
  for (let i = 0; i < 34; i++) {
    const a = Math.random() * 6.28, sp = 1.5 + Math.random() * 4;
    bursts.push({ x: cxp, y: cyp, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2.5, s: 5 + Math.random() * 9, life: 1, c: cols[i % 4] });
  }
});
$$("again").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
