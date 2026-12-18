/* =====================================================
   kado3d.js - kado 3D (three.js), menggantikan kado CSS bila tersedia
   ===================================================== */

(function () {
  if (!window.THREE) return;               // tanpa internet, kado CSS tetap tampil
  const g = $$("gift"); let ren;
  try { ren = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch (e) { return; }
  const W = 380, H = 340;
  ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); ren.setSize(W, H);
  const cv = ren.domElement; cv.style.cssText += ";position:absolute;left:50%;top:0;margin-left:-190px;pointer-events:none;z-index:1";
  g.appendChild(cv); $$("gScene").style.display = "none"; g.classList.add("is3d");

  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, W / H, .1, 50);
  cam.position.set(0, 3.4, 8.6); cam.lookAt(0, .1, 0);
  sc.add(new THREE.HemisphereLight(0xffffff, 0xd9889f, .85));
  const key = new THREE.DirectionalLight(0xfff1e0, 1.25); key.position.set(3, 6, 4); sc.add(key);
  const rim = new THREE.PointLight(0xff9ec0, 1.2, 25); rim.position.set(-4, 2, -3); sc.add(rim);

  const red = new THREE.MeshPhysicalMaterial({ color: 0xe53b63, roughness: .4, clearcoat: .7, clearcoatRoughness: .25, side: THREE.DoubleSide });
  const gold = new THREE.MeshStandardMaterial({ color: 0xe9a850, roughness: .3, metalness: .3, emissive: 0x3a2000, side: THREE.DoubleSide });
  const root = new THREE.Group(); sc.add(root);
  const body = new THREE.Group(), lidPivot = new THREE.Group(), lid = new THREE.Group();
  root.add(body, lidPivot); lidPivot.add(lid);

  /* badan kotak: limas terpotong (atas lebih lebar), sisi datar */
  const BH = 1.5;
  let bg = new THREE.CylinderGeometry(1.096, .99, BH, 4, 1, true); bg.rotateY(Math.PI / 4); bg = bg.toNonIndexed(); bg.computeVertexNormals();
  body.add(new THREE.Mesh(bg, red));
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), new THREE.MeshStandardMaterial({ color: 0x4a0f24, roughness: 1 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -BH / 2 + .05; body.add(floor);
  const tilt = Math.atan(.075 / BH), mid = (.775 + .7) / 2;
  for (let i = 0; i < 4; i++) {
    const p = new THREE.Group(); p.rotation.y = i * Math.PI / 2;
    const b = new THREE.Mesh(new THREE.BoxGeometry(.3, BH + .02, .03), gold); b.position.z = mid + .012; b.rotation.x = tilt;
    p.add(b); body.add(p);
  }

  /* tutup: pelat tebal bersudut membulat, lebih lebar dari badan */
  const rr = (n, r) => { const h = n / 2, q = new THREE.Shape();
    q.moveTo(-h + r, -h); q.lineTo(h - r, -h); q.quadraticCurveTo(h, -h, h, -h + r); q.lineTo(h, h - r); q.quadraticCurveTo(h, h, h - r, h);
    q.lineTo(-h + r, h); q.quadraticCurveTo(-h, h, -h, h - r); q.lineTo(-h, -h + r); q.quadraticCurveTo(-h, -h, -h + r, -h); return q; };
  const lg = new THREE.ExtrudeGeometry(rr(1.76, .07), { depth: .32, bevelEnabled: true, bevelThickness: .04, bevelSize: .03, bevelSegments: 4 });
  lg.rotateX(-Math.PI / 2);
  const lm = new THREE.Mesh(lg, red); lm.position.y = .66; lid.add(lm);
  for (let i = 0; i < 4; i++) {
    const p = new THREE.Group(); p.rotation.y = i * Math.PI / 2;
    const b = new THREE.Mesh(new THREE.BoxGeometry(.3, .38, .03), gold); b.position.set(0, .84, .9); p.add(b); lid.add(p);
  }
  const c1 = new THREE.Mesh(new THREE.BoxGeometry(1.8, .03, .3), gold), c2 = new THREE.Mesh(new THREE.BoxGeometry(.3, .03, 1.8), gold);
  c1.position.y = c2.position.y = 1.035; lid.add(c1, c2);

  /* pita: lengkung satin pipih mengembang */
  const prof = new THREE.Shape(); prof.moveTo(-.014, -.1); prof.lineTo(.014, -.1); prof.lineTo(.014, .1); prof.lineTo(-.014, .1);
  const bow = new THREE.Group(); bow.position.y = 1.05; lid.add(bow);
  const L = [[0, .03], [.3, .42], [.75, .62], [1.05, .38], [.9, .02], [.5, -.02]];
  const loop = (rot, k, tz) => {
    const c = new THREE.CatmullRomCurve3(L.map((q) => new THREE.Vector3(q[0], q[1], 0)), true);
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(prof, { steps: 80, bevelEnabled: false, extrudePath: c }), gold);
    const h = new THREE.Group(); h.rotation.y = rot; m.scale.setScalar(k); m.rotation.z = tz; h.add(m); bow.add(h);
  };
  loop(0, .62, .15); loop(Math.PI, .62, .15); loop(Math.PI / 2, .46, .2); loop(-Math.PI / 2, .46, .2);
  loop(Math.PI / 4, .34, .5); loop(-Math.PI / 4, .34, .5); loop(3 * Math.PI / 4, .34, .5); loop(-3 * Math.PI / 4, .34, .5);
  const knot = new THREE.Mesh(new THREE.SphereGeometry(.17, 20, 16), gold); knot.scale.set(1.1, .8, 1.1); knot.position.y = .04; bow.add(knot);

  /* kartu pesan (muncul dari dalam kotak saat dibuka) */
  const card = document.createElement("div"); card.className = "gcard2"; card.innerHTML = "<span></span>";
  card.firstChild.textContent = LOVE.gift; g.appendChild(card);

  let lt = 0;
  window.giftDraw = (ry, open) => {
    lt += ((open ? 1 : 0) - lt) * .07;
    const e = lt * lt * (3 - 2 * lt), a = ry * Math.PI / 180;
    body.rotation.y = a; lid.rotation.y = a;
    lidPivot.position.set(1.7 * e, 2 * e + Math.sin(e * Math.PI) * .5, .3 * e); lidPivot.rotation.set(.35 * e, 0, -.5 * e);
    root.position.y = -.35 + Math.sin(Date.now() / 900) * .03;
    ren.render(sc, cam);
  };
})();
