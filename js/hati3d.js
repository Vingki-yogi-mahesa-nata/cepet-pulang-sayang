/* =====================================================
   hati3d.js - hati besar 3D (three.js) di bagian akhir
   ===================================================== */

(function () {
  if (!window.THREE) return;               // tanpa internet, hati SVG tetap tampil
  const btn = $$("bigHeart"); let ren;
  try { ren = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch (e) { return; }
  ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); ren.setSize(280, 280);
  const cvs = ren.domElement; cvs.setAttribute("aria-hidden", "true");
  btn.querySelector("svg").style.display = "none"; btn.appendChild(cvs); btn.classList.add("is3d");

  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, .1, 50); cam.position.z = 6.8;
  scene.add(new THREE.HemisphereLight(0xfff0f5, 0xb86a98, .95));
  const key = new THREE.DirectionalLight(0xfff1d6, 1.3); key.position.set(3, 4, 5); scene.add(key);
  const rim = new THREE.PointLight(0xff9ec0, 1.5, 20); rim.position.set(-4, -2, 3); scene.add(rim);

  const sh = new THREE.Shape();
  for (let i = 0; i <= 72; i++) {
    const t = i / 72 * Math.PI * 2, x = Math.pow(Math.sin(t), 3),
      y = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16;
    i ? sh.lineTo(x, y) : sh.moveTo(x, y);
  }
  const geo = new THREE.ExtrudeGeometry(sh, { depth: .5, bevelEnabled: true, bevelThickness: .28, bevelSize: .24, bevelSegments: 12, curveSegments: 48 });
  geo.center();
  const heart = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: 0xff6f9f, roughness: .22, metalness: .15, clearcoat: 1, clearcoatRoughness: .12 }));
  const grp = new THREE.Group(); grp.add(heart); scene.add(grp);

  const orb = new THREE.Group(); scene.add(orb);
  const cols = [0xffd88a, 0xffb3c6, 0xffffff, 0xe26d96], minis = [];
  for (let i = 0; i < 16; i++) {
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: cols[i % 4], roughness: .35, metalness: .3, emissive: cols[i % 4], emissiveIntensity: .2 }));
    const s = .07 + Math.random() * .06; m.scale.set(s, s, s); orb.add(m);
    minis.push({ m, r: 1.6 + Math.random() * .4, a: Math.random() * 6.28, h: (Math.random() - .5) * 2.2, v: .3 + Math.random() * .5 });
  }

  let rx = .12, ry = -.4, vx = 0, vy = 0, drag = false, lx = 0, ly = 0, moved = 0;
  cvs.style.touchAction = "pan-y";
  cvs.addEventListener("pointerdown", (e) => { drag = true; moved = 0; lx = e.clientX; ly = e.clientY; cvs.setPointerCapture(e.pointerId); cvs.style.cursor = "grabbing"; });
  cvs.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
    moved += Math.abs(dx) + Math.abs(dy); vy = dx * .01; vx = dy * .01; ry += vy; rx += vx;
  });
  const up = () => { if (!drag) return; drag = false; cvs.style.cursor = "grab"; window.heartDragged = moved > 6; setTimeout(() => { window.heartDragged = false; }, 80); };
  cvs.addEventListener("pointerup", up); cvs.addEventListener("pointercancel", up);

  let vis = false, run = false; const t0 = performance.now();
  new IntersectionObserver((es) => { vis = es[0].isIntersecting; if (vis && !run) { run = true; requestAnimationFrame(loop); } }).observe(btn);
  function loop(now) {
    if (!vis) { run = false; return; }
    const t = (now - t0) / 1000;
    if (!drag) { ry += vy; rx += vx; vy *= .94; vx *= .94; if (!RM) ry += .007; rx += (.12 - rx) * .03; }
    rx = Math.max(-1, Math.min(1, rx));
    const b = Math.pow(Math.max(0, Math.sin(t * 3.2)), 10);
    grp.rotation.set(rx, ry, 0); grp.scale.setScalar(.92 + .1 * b); grp.position.y = Math.sin(t * 1.3) * .08;
    minis.forEach((o) => {
      o.a += o.v * .01;
      o.m.position.set(Math.cos(o.a) * o.r, o.h + Math.sin(t + o.a * 2) * .1, Math.sin(o.a) * o.r * .6);
      o.m.rotation.set(t * .6 + o.a, t * .8, 0);
    });
    ren.render(scene, cam); requestAnimationFrame(loop);
  }
})();
