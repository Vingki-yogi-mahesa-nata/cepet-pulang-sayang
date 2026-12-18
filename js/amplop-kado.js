/* =====================================================
   amplop-kado.js - amplop dan kado interaktif (CSS 3D)
   ===================================================== */

(function () {
  const BCOL = ["255,179,198", "232,109,150", "255,226,170", "255,255,255"];
  function burst(x, y, n) {
    if (RM) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.28, sp = 1.5 + Math.random() * 4;
      bursts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2.5, s: 5 + Math.random() * 9, life: 1, c: BCOL[i % 4] });
    }
  }
  const activate = (el, fn) => {
    el.addEventListener("click", fn);
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };

  /* ---------- amplop ---------- */
  const env = $$("envelope"); $$("envName").textContent = LOVE.her;
  env.addEventListener("pointermove", (e) => {
    if (RM || env.classList.contains("open")) return;
    const r = env.getBoundingClientRect();
    env.style.setProperty("--ex", ((.5 - (e.clientY - r.top) / r.height) * 18 + 8) + "deg");
    env.style.setProperty("--ey", (((e.clientX - r.left) / r.width - .5) * 24) + "deg");
  });
  env.addEventListener("pointerleave", () => { env.style.setProperty("--ex", "12deg"); env.style.setProperty("--ey", "-8deg"); });
  activate(env, () => {
    if (env.classList.contains("open")) return;
    env.classList.add("open"); env.setAttribute("aria-expanded", "true");
    env.style.setProperty("--ex", "22deg"); env.style.setProperty("--ey", "0deg");
    $$("envTip").textContent = "Surat sudah terbuka, geser ke bawah";
    const r = env.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 50, 30);
    setTimeout(() => {
      $$("letter").classList.remove("locked");
      $$("letter").scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "center" });
    }, 2200);
  });

  /* ---------- kado ---------- */
  const g = $$("gift"), sc = $$("gScene"); $$("giftMsg").textContent = LOVE.gift;
  const faces = (el, names) => names.forEach((n) => { const f = document.createElement("i"); f.className = "f " + n; el.appendChild(f); });
  faces($$("gBox"), ["fr", "bk", "lf", "rt", "fl"]);
  faces($$("gLid"), ["fr", "bk", "lf", "rt", "tp", "bt"]);
  const BOW = '<svg viewBox="0 0 88 52"><path d="M44 42C30 6 4 6 6 28 8 46 32 46 44 42z" fill="#f2cf7c" stroke="#c99a3e" stroke-width="2"/><path d="M44 42C58 6 84 6 82 28 80 46 56 46 44 42z" fill="#f2cf7c" stroke="#c99a3e" stroke-width="2"/><circle cx="44" cy="40" r="7" fill="#e3b455" stroke="#c99a3e" stroke-width="2"/></svg>';
  ["a", "b"].forEach((c) => { const b = document.createElement("div"); b.className = "bow " + c; b.innerHTML = BOW; $$("gLid").appendChild(b); });

  let ry = -30, v = RM ? 0 : .25, drag = false, lx = 0, moved = 0, vis = false, run = false;
  g.addEventListener("pointerdown", (e) => { drag = true; moved = 0; lx = e.clientX; g.setPointerCapture(e.pointerId); g.style.cursor = "grabbing"; });
  g.addEventListener("pointermove", (e) => { if (!drag) return; const dx = e.clientX - lx; lx = e.clientX; moved += Math.abs(dx); ry += dx * .6; v = dx * .25; });
  const up = () => { drag = false; g.style.cursor = "grab"; };
  g.addEventListener("pointerup", up); g.addEventListener("pointercancel", up);
  new IntersectionObserver((es) => { vis = es[0].isIntersecting; if (vis && !run) { run = true; requestAnimationFrame(loop); } }).observe(g);
  function loop() {
    if (!vis) { run = false; return; }
    if (!drag) { ry += v; v += ((RM ? 0 : .25) - v) * .02; }
    sc.style.transform = "rotateX(-24deg) rotateY(" + ry + "deg)"; sc.style.setProperty("--cy", ry);
    if (window.giftDraw) window.giftDraw(ry, g.classList.contains("open"));
    requestAnimationFrame(loop);
  }
  activate(g, () => {
    if (moved > 6) { moved = 0; return; }
    const open = g.classList.toggle("open"); g.setAttribute("aria-pressed", open);
    $$("giftTip").textContent = open ? "Ketuk lagi untuk menutup" : "Ketuk kadonya, geser untuk memutar";
    if (open) { const r = g.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height * .4, 36); }
  });
})();
