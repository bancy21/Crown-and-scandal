(function () {
  'use strict';

  /**
   * Crown & Scandal — 39m Enterable, Walkable & Pilottable Royal Superyacht
   * Matches exterior hull/helipad/aft-pool & 4-room cutaway interior suites.
   */
  function buildSuperyacht(scene, THREE, opts) {
    const o = opts || {};
    const registerSpot = typeof o.registerSpot === 'function' ? o.registerSpot : function () {};
    const tagInteractable = typeof o.tagInteractable === 'function' ? o.tagInteractable : function () {};

    const yachtId = o.id || 'riviera_royal_yacht';
    const yachtTitle = o.title || 'Riviera Royal Superyacht';

    const yachtGrp = new THREE.Group();
    yachtGrp.userData.isYacht = true;
    yachtGrp.userData.noMerge = true;
    yachtGrp.userData.noFreeze = true;

    const geos = [];
    const mats = [];
    const textures = [];
    function keepGeo(g) { geos.push(g); return g; }
    function keepMat(m) { mats.push(m); return m; }
    function makeTex(size, drawFn, repX, repY) {
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const ctx = c.getContext('2d');
      drawFn(ctx, size);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      if (repX || repY) tex.repeat.set(repX || 1, repY || 1);
      textures.push(tex);
      return tex;
    }

    // ---- PROCEDURAL LUXURY YACHT TEXTURES ----
    const teakTex = makeTex(256, function (ctx, s) {
      ctx.fillStyle = '#9b744d';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 16; i++) {
        const y = (i / 16) * s;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(128, 92, 58, 0.32)' : 'rgba(176, 136, 94, 0.24)';
        ctx.fillRect(0, y, s, s / 16 - 2);
        ctx.fillStyle = '#2d1c11';
        ctx.fillRect(0, y + s / 16 - 2, s, 2);
      }
    }, 3, 6);

    const walnutTex = makeTex(256, function (ctx, s) {
      ctx.fillStyle = '#402216';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 48; i++) {
        ctx.fillStyle = i % 3 === 0 ? 'rgba(84, 46, 28, 0.35)' : 'rgba(24, 10, 6, 0.25)';
        ctx.fillRect(0, (i / 48) * s, s, 3);
      }
    }, 2, 2);

    const portoroMarbleTex = makeTex(256, function (ctx, s) {
      ctx.fillStyle = '#faf8f4';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = 'rgba(42, 42, 46, 0.45)';
      ctx.lineWidth = 3.5;
      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.moveTo((i * 37) % s, 0);
        ctx.quadraticCurveTo((i * 71 + 40) % s, s * 0.5, (i * 53 + 90) % s, s);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(205, 165, 82, 0.28)';
      ctx.lineWidth = 1.6;
      for (let j = 0; j < 5; j++) {
        ctx.beginPath();
        ctx.moveTo(0, (j * 59 + 18) % s);
        ctx.lineTo(s, (j * 43 + 80) % s);
        ctx.stroke();
      }
    });

    const sunburstMarbleTex = makeTex(512, function (ctx, s) {
      ctx.fillStyle = '#f8f2e6';
      ctx.fillRect(0, 0, s, s);
      const cx = s * 0.5;
      const cy = s * 0.5;
      ctx.strokeStyle = '#d4a948';
      ctx.lineWidth = 5;
      [s * 0.16, s * 0.32, s * 0.45].forEach(function (r) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      });
      for (let a = 0; a < 16; a++) {
        const ang = (a / 16) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * s * 0.08, cy + Math.sin(ang) * s * 0.08);
        ctx.lineTo(cx + Math.cos(ang) * s * 0.45, cy + Math.sin(ang) * s * 0.45);
        ctx.stroke();
      }
      ctx.fillStyle = '#e7c56b';
      ctx.beginPath();
      ctx.arc(cx, cy, s * 0.075, 0, Math.PI * 2);
      ctx.fill();
    });

    const floralRugTex = makeTex(512, function (ctx, s) {
      ctx.fillStyle = '#f7efe2';
      ctx.fillRect(0, 0, s, s);
      const cx = s * 0.5;
      const cy = s * 0.5;
      ctx.strokeStyle = '#c89b3e';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(cx, cy, s * 0.46, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#b48a4e';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, s * 0.34, 0, Math.PI * 2);
      ctx.stroke();
      for (let f = 0; f < 10; f++) {
        const ang = (f / 10) * Math.PI * 2;
        const fx = cx + Math.cos(ang) * s * 0.39;
        const fy = cy + Math.sin(ang) * s * 0.39;
        ctx.fillStyle = 'rgba(202, 162, 108, 0.52)';
        ctx.beginPath();
        ctx.arc(fx, fy, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff9f0';
        ctx.beginPath();
        ctx.arc(fx, fy, 8, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    const quiltedGoldTex = makeTex(256, function (ctx, s) {
      ctx.fillStyle = '#f8f4ec';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#d4a644';
      ctx.lineWidth = 3;
      const step = 32;
      for (let i = -s; i < s * 2; i += step) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + s, s); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(i + s, 0); ctx.lineTo(i, s); ctx.stroke();
      }
    }, 4, 2);

    const helipadTex = makeTex(256, function (ctx, s) {
      ctx.fillStyle = '#404854';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#f4d36a';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(s * 0.5, s * 0.5, s * 0.42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#f8f4ea';
      ctx.fillRect(s * 0.31, s * 0.25, s * 0.09, s * 0.50);
      ctx.fillRect(s * 0.60, s * 0.25, s * 0.09, s * 0.50);
      ctx.fillRect(s * 0.31, s * 0.455, s * 0.38, s * 0.09);
    });

    const crestTex = makeTex(256, function (ctx, s) {
      ctx.clearRect(0, 0, s, s);
      ctx.strokeStyle = '#e4be58';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(s * 0.5, s * 0.5, s * 0.36, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#f0ca62';
      ctx.font = 'bold 66px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('C&S', s * 0.5, s * 0.52);
    });

    // ---- LUXURY MATERIALS ----
    const hullWhiteMat = keepMat(new THREE.MeshPhysicalMaterial({ color: 0xfbf9f5, roughness: 0.16, metalness: 0.08, clearcoat: 0.9 }));
    const hullBootMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x0d2642, roughness: 0.32, metalness: 0.25 }));
    const goldMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xdfb24c, roughness: 0.22, metalness: 0.86 }));
    const goldRoseMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xe6be5c, roughness: 0.26, metalness: 0.82 }));
    const chromeMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xdce2e8, roughness: 0.18, metalness: 0.9 }));
    const teakMat = keepMat(new THREE.MeshStandardMaterial({ map: teakTex, roughness: 0.72 }));
    const walnutMat = keepMat(new THREE.MeshStandardMaterial({ map: walnutTex, roughness: 0.32, metalness: 0.08 }));
    const creamCarpetMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xf2ece2, roughness: 0.92 }));
    const creamLeatherMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xf7f2e8, roughness: 0.42 }));
    const darkLeatherMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x262120, roughness: 0.44 }));
    const charcoalPillowMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x2c2e33, roughness: 0.78 }));
    const portoroMat = keepMat(new THREE.MeshPhysicalMaterial({ map: portoroMarbleTex, roughness: 0.14, clearcoat: 0.7 }));
    const sunburstFloorMat = keepMat(new THREE.MeshStandardMaterial({ map: sunburstMarbleTex, roughness: 0.22 }));
    const floralRugMat = keepMat(new THREE.MeshStandardMaterial({ map: floralRugTex, roughness: 0.85 }));
    const quiltedBarMat = keepMat(new THREE.MeshStandardMaterial({ map: quiltedGoldTex, roughness: 0.35 }));
    const helipadMat = keepMat(new THREE.MeshStandardMaterial({ map: helipadTex, roughness: 0.58 }));
    const crestMat = keepMat(new THREE.MeshStandardMaterial({ map: crestTex, transparent: true, roughness: 0.25, metalness: 0.75 }));
    const tintedGlassMat = keepMat(new THREE.MeshPhysicalMaterial({
      color: 0x102235,
      roughness: 0.06,
      metalness: 0.35,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    }));
    const frostedGlassMat = keepMat(new THREE.MeshPhysicalMaterial({
      color: 0xe4eff6,
      roughness: 0.25,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    }));
    const sheerCurtainMat = keepMat(new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.85,
      transparent: true,
      opacity: 0.68,
      side: THREE.DoubleSide,
      depthWrite: false,
    }));
    const ledWarmMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xffe09c }));
    const ledPoolMat = keepMat(new THREE.MeshBasicMaterial({ color: 0x62f2ff }));
    const yachtPoolWaterMat = keepMat(new THREE.MeshPhysicalMaterial({
      color: 0x28c8e8,
      emissive: 0x0b4c63,
      emissiveIntensity: 0.38,
      roughness: 0.08,
      metalness: 0.1,
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
    }));
    const crystalMat = keepMat(new THREE.MeshPhysicalMaterial({
      color: 0xfff6d8,
      emissive: 0xd4a440,
      emissiveIntensity: 0.28,
      roughness: 0.08,
      metalness: 0.35,
      transparent: true,
      opacity: 0.88,
    }));
    const heliGlassMat = keepMat(new THREE.MeshPhysicalMaterial({
      color: 0x1c2c3c,
      roughness: 0.06,
      metalness: 0.55,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.72,
    }));
    const foliageMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x456e3f, roughness: 0.78 }));
    const flowerWhiteMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xfffdf8, roughness: 0.68 }));
    const umbrellaMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xfbf8f0, roughness: 0.78, side: THREE.DoubleSide }));

    const hullBodyGrp = new THREE.Group();
    const interiorGrp = new THREE.Group();
    const upperSuperstructureGrp = new THREE.Group(); // cutaway toggled cleanly when Princess walks inside!
    const dynamicGrp = new THREE.Group(); // rotating helicopter rotor, helm wheel, glowing pool water
    yachtGrp.add(hullBodyGrp, interiorGrp, upperSuperstructureGrp, dynamicGrp);

    function addBox(parent, mat, w, h, d, x, y, z, rx, ry, rz) {
      const m = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(w, h, d)), mat);
      m.position.set(x || 0, y || 0, z || 0);
      if (rx || ry || rz) m.rotation.set(rx || 0, ry || 0, rz || 0);
      m.castShadow = true;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    }

    function addCyl(parent, mat, rt, rb, h, seg, x, y, z, rx, ry, rz) {
      const m = new THREE.Mesh(keepGeo(new THREE.CylinderGeometry(rt, rb, h, seg || 12)), mat);
      m.position.set(x || 0, y || 0, z || 0);
      if (rx || ry || rz) m.rotation.set(rx || 0, ry || 0, rz || 0);
      m.castShadow = true;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    }

    // -----------------------------------------------------------
    // 1. 39m SCULPTED LOWER HULL, BOW TERRACE & SWIM PLATFORM
    // -----------------------------------------------------------
    // Dark blue underwater boot + sculpted pearl-white lower hull (carved around Aft Infinity Pool!)
    addBox(hullBodyGrp, hullBootMat, 9.8, 0.78, 29.0, 0, 0.22, -3.5);
    addCyl(hullBodyGrp, hullBootMat, 3.6, 2.2, 0.78, 14, 0, 0.22, 13.0);
    // Midship & Forward flare white hull (lz = -9.6 .. +9.2, top yLocal = 1.84)
    addBox(hullBodyGrp, hullWhiteMat, 11.2, 1.38, 18.8, 0, 1.15, -0.2);
    // Aft Pool Basin Sub-floor (lz = -15.4 .. -9.6, top yLocal = 0.72 cleanly below pool floor 0.75)
    addBox(hullBodyGrp, hullWhiteMat, 11.2, 0.38, 5.8, 0, 0.53, -12.5);
    // Aft Pool Port & Starboard Hull Sponsons flanking pool (top yLocal = 1.46 under teak walkways)
    [-3.90, 3.90].forEach(function (sx) {
      addBox(hullBodyGrp, hullWhiteMat, 3.4, 0.96, 5.8, sx, 0.98, -12.5);
    });
    // Stern Swim Platform white hull skirt (lz = -19.5 .. -15.4, top yLocal = 1.32 cleanly below teak deck)
    addBox(hullBodyGrp, hullWhiteMat, 10.8, 0.84, 4.2, 0, 0.90, -17.45);
    // Tapered forward white bow hull + pointed prow
    const bowShape = new THREE.Shape();
    bowShape.moveTo(-5.55, 9.2);
    bowShape.lineTo(-4.1, 15.2);
    bowShape.lineTo(0, 19.6);
    bowShape.lineTo(4.1, 15.2);
    bowShape.lineTo(5.55, 9.2);
    bowShape.closePath();
    const bowGeo = keepGeo(new THREE.ExtrudeGeometry(bowShape, { depth: 1.55, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.14, bevelSegments: 2 }));
    bowGeo.rotateX(Math.PI * 0.5);
    const bowMesh = new THREE.Mesh(bowGeo, hullWhiteMat);
    bowMesh.position.set(0, 1.92, 0);
    bowMesh.castShadow = true;
    bowMesh.receiveShadow = true;
    hullBodyGrp.add(bowMesh);

    // Metallic Gold Sheer Ribbons & Bow C&S Crest Plaques
    [-5.62, 5.62].forEach(function (sx) {
      addBox(hullBodyGrp, goldMat, 0.14, 0.22, 19.0, sx, 1.84, 0.0);
      addBox(hullBodyGrp, goldMat, 0.14, 0.20, 9.8, sx, 1.48, -14.5);
      // Oval hull portholes along midship & aft hull
      for (let pz = -12.5; pz <= 8.5; pz += 2.6) {
        addBox(hullBodyGrp, tintedGlassMat, 0.12, 0.34, 0.82, sx * 0.995, 1.12, pz);
      }
    });
    // Angled gold bow sheer & C&S emblems
    [-1, 1].forEach(function (side) {
      addBox(hullBodyGrp, goldMat, 0.16, 0.24, 9.8, side * 3.15, 1.88, 13.8, 0, side * -0.52, 0);
      const crest = new THREE.Mesh(keepGeo(new THREE.PlaneGeometry(1.55, 1.55)), crestMat);
      crest.position.set(side * 2.55, 1.38, 15.2);
      crest.rotation.y = side * (Math.PI * 0.5 - 0.50);
      hullBodyGrp.add(crest);
    });

    // Bow Sunbed Terrace (lz: +12.6 .. +18.2, yLocal: 1.94)
    addBox(hullBodyGrp, teakMat, 6.2, 0.12, 5.2, 0, 1.96, 15.1);
    addBox(hullBodyGrp, creamLeatherMat, 2.3, 0.24, 3.1, -1.5, 2.12, 15.3);
    addBox(hullBodyGrp, creamLeatherMat, 2.3, 0.24, 3.1, 1.5, 2.12, 15.3);
    addBox(hullBodyGrp, charcoalPillowMat, 0.9, 0.14, 0.45, -1.5, 2.30, 14.0);
    addBox(hullBodyGrp, charcoalPillowMat, 0.9, 0.14, 0.45, 1.5, 2.30, 14.0);
    // Bow glass & gold safety rail
    addBox(hullBodyGrp, goldMat, 6.4, 0.08, 0.08, 0, 2.68, 17.6);
    [-1, 1].forEach(function (s) {
      addBox(hullBodyGrp, goldMat, 0.08, 0.08, 5.8, s * 3.9, 2.68, 14.8, 0, s * -0.34, 0);
    });

    // -----------------------------------------------------------
    // 2. STERN SWIM PLATFORM & AFT INFINITY SWIMMING POOL (24d8d944...jpg)
    // -----------------------------------------------------------
    // Stern Swim Deck (lz: -19.5 .. -15.4, top yLocal: 1.42 — easy low boarding!)
    addBox(hullBodyGrp, teakMat, 10.6, 0.14, 4.3, 0, 1.36, -17.4);
    // Flanking Teak Pool Walkways Port & Starboard (lz: -15.4 .. -9.2, lx: ±2.3 .. ±5.3, top yLocal: 1.50)
    [-3.85, 3.85].forEach(function (wx) {
      addBox(hullBodyGrp, teakMat, 3.1, 0.14, 6.4, wx, 1.44, -12.3);
    });
    // Gentle 2-step teak transition from Pool Side Decks (1.48) up to Al-Fresco Dining (1.84)
    [-3.4, 3.4].forEach(function (wx) {
      addBox(hullBodyGrp, teakMat, 2.2, 0.14, 0.65, wx, 1.62, -9.5);
    });
    // Stern Sunloungers flanking the pool
    [-3.7, 3.7].forEach(function (sx) {
      addBox(hullBodyGrp, creamLeatherMat, 1.35, 0.22, 2.5, sx, 1.54, -16.8);
      addBox(hullBodyGrp, charcoalPillowMat, 1.0, 0.14, 0.48, sx, 1.70, -15.8);
    });

    // Infinity Pool Basin (lx: -2.2 .. +2.2, lz: -15.2 .. -9.8, floor yLocal = 0.76)
    addBox(hullBodyGrp, ledPoolMat, 4.6, 0.08, 5.6, 0, 0.72, -12.5);
    addBox(hullBodyGrp, teakMat, 4.6, 0.05, 5.6, 0, 0.77, -12.5); // Pool floor
    // Pool surround walls & translucent glass aft infinity weir
    addBox(hullBodyGrp, frostedGlassMat, 4.4, 0.72, 0.14, 0, 1.12, -15.25);
    addBox(hullBodyGrp, hullWhiteMat, 0.24, 0.74, 5.6, -2.28, 1.12, -12.5);
    addBox(hullBodyGrp, hullWhiteMat, 0.24, 0.74, 5.6, 2.28, 1.12, -12.5);
    // Glowing Underwater Pool Perimeter Strip
    addBox(hullBodyGrp, ledPoolMat, 4.2, 0.06, 0.06, 0, 1.24, -15.1);
    addBox(hullBodyGrp, ledPoolMat, 4.2, 0.06, 0.06, 0, 1.24, -9.9);
    // Live Pool Water Surface (renders inside dynamicGrp so clear blue shimmer matches bay)
    const yachtPoolWater = addBox(dynamicGrp, yachtPoolWaterMat, 4.3, 0.06, 5.3, 0, 1.36, -12.5);
    yachtPoolWater.castShadow = false;

    // WIDE STEPPED PIER BOARDING STAIRCASE (connects Central Pier lz=-23.1, yLocal=0.68 smoothly UP to Stern Deck lz=-19.3, yLocal=1.42)
    for (let gs = 0; gs < 8; gs++) {
      const gt = gs / 7;
      const gy = 0.68 + gt * 0.74;
      const gz = -22.9 + gt * 3.5;
      addBox(hullBodyGrp, teakMat, 2.7, 0.14, 0.62, 0, gy - 0.06, gz);
      addBox(hullBodyGrp, ledWarmMat, 2.6, 0.03, 0.06, 0, gy - 0.11, gz - 0.28);
    }
    // Sloped Gold Gangway Handrails (negative X rotation lifts the +Z stern end!)
    [-1.32, 1.32].forEach(function (gx) {
      addBox(hullBodyGrp, goldMat, 0.08, 0.08, 3.9, gx, 1.78, -21.1, -0.21, 0, 0);
      addCyl(hullBodyGrp, goldMat, 0.045, 0.045, 0.76, 8, gx, 1.04, -22.85);
      addCyl(hullBodyGrp, goldMat, 0.045, 0.045, 0.76, 8, gx, 1.78, -19.35);
    });

    // PORT & STARBOARD WATER-LEVEL BOARDING SWIM STEPS (so swimmers can walk right out of ocean onto stern deck!)
    [-3.65, 3.65].forEach(function (wx) {
      for (let ws = 0; ws < 4; ws++) {
        const wt = ws / 3;
        addBox(hullBodyGrp, teakMat, 1.85, 0.12, 0.56, wx, 0.34 + wt * 1.02, -20.8 + wt * 1.4);
      }
      [-0.88, 0.88].forEach(function (ox) {
        addBox(hullBodyGrp, goldMat, 0.06, 0.06, 1.8, wx + ox, 1.56, -20.1, -0.58, 0, 0);
      });
    });

    // Twin Symmetrical Curved Aft Staircases (lz: -9.5 .. -3.8, lx: ±4.35, climbing 1.54 -> 4.72 with solid risers)
    [-1, 1].forEach(function (side) {
      for (let st = 0; st < 12; st++) {
        const t = st / 11;
        const sy = 1.56 + t * 3.12;
        const sz = -9.4 + t * 5.4;
        addBox(hullBodyGrp, teakMat, 1.50, 0.16, 0.58, side * 4.35, sy, sz);
        addBox(hullBodyGrp, hullWhiteMat, 1.42, 0.24, 0.14, side * 4.35, sy - 0.14, sz + 0.18);
        addBox(hullBodyGrp, ledWarmMat, 1.38, 0.04, 0.06, side * 4.35, sy - 0.09, sz - 0.25);
      }
      addBox(hullBodyGrp, goldMat, 0.10, 0.09, 6.4, side * 3.62, 3.92, -6.7, -0.52, 0, 0);
      addBox(hullBodyGrp, chromeMat, 0.10, 0.09, 6.4, side * 5.08, 3.92, -6.7, -0.52, 0, 0);
    });

    // -----------------------------------------------------------
    // 3. AFT AL-FRESCO BACKLIT LOUNGE DECK (02e87fcc...jpg, lz: -9.2 .. -4.6)
    // -----------------------------------------------------------
    addBox(hullBodyGrp, teakMat, 7.4, 0.22, 5.2, 0, 1.74, -6.9);
    // Warm LED backlit plinth step glow around dining deck
    addBox(hullBodyGrp, ledWarmMat, 7.2, 0.05, 4.9, 0, 1.87, -6.9);
    addBox(hullBodyGrp, teakMat, 6.9, 0.08, 4.6, 0, 1.90, -6.9);

    // Facing Cream U-Sofas & Pillows
    [-2.75, 2.75].forEach(function (sx) {
      addBox(hullBodyGrp, creamLeatherMat, 1.05, 0.42, 3.6, sx, 2.15, -6.9);
      addBox(hullBodyGrp, creamLeatherMat, 0.24, 0.62, 3.6, sx + (sx > 0 ? 0.42 : -0.42), 2.52, -6.9);
      [-1.1, 0, 1.1].forEach(function (pz) {
        addBox(hullBodyGrp, charcoalPillowMat, 0.22, 0.34, 0.42, sx + (sx > 0 ? 0.22 : -0.22), 2.48, -6.9 + pz);
      });
    });

    // Warm Amber Backlit Walnut & Glass Dining Table
    addBox(hullBodyGrp, walnutMat, 1.75, 0.56, 3.2, 0, 2.22, -6.9);
    addBox(hullBodyGrp, ledWarmMat, 1.88, 0.08, 3.35, 0, 2.02, -6.9);
    addBox(hullBodyGrp, frostedGlassMat, 1.82, 0.08, 3.28, 0, 2.54, -6.9);
    // Table centerpiece fruit bowl & ruby crystal decanters
    addCyl(hullBodyGrp, chromeMat, 0.28, 0.16, 0.14, 12, 0, 2.64, -7.2);
    addCyl(hullBodyGrp, crystalMat, 0.10, 0.12, 0.32, 10, -0.24, 2.74, -6.2);
    addCyl(hullBodyGrp, crystalMat, 0.10, 0.12, 0.32, 10, 0.24, 2.74, -6.2);

    // Tinted Glass Wing Partition into Salon (open 3.2m center passage lx: -1.6 .. +1.6!)
    [-3.15, 3.15].forEach(function (wx) {
      addBox(hullBodyGrp, tintedGlassMat, 2.9, 2.55, 0.14, wx, 3.22, -4.6);
      addBox(hullBodyGrp, chromeMat, 2.95, 0.10, 0.18, wx, 1.98, -4.6);
    });

    // -----------------------------------------------------------
    // 4. WALKABLE LUXURY INTERIOR (lz: -4.6 .. +12.8, yLocal: 1.92)
    // -----------------------------------------------------------
    // Side Panoramic Slanted Glass Ribbons (left/right exterior walls at lx = ±4.95)
    [-1, 1].forEach(function (side) {
      addBox(hullBodyGrp, walnutMat, 0.24, 0.62, 17.4, side * 4.95, 2.22, 4.1);
      addBox(hullBodyGrp, tintedGlassMat, 0.12, 2.05, 17.0, side * 4.90, 3.55, 4.1, 0, 0, side * -0.14);
      // Chrome window mullions every 3.4m
      for (let mz = -4.0; mz <= 12.0; mz += 3.4) {
        addBox(hullBodyGrp, chromeMat, 0.18, 2.15, 0.16, side * 4.88, 3.55, mz, 0, 0, side * -0.14);
      }
    });

    // === ROOM A: WALNUT & CREAM MASTER SALON (2aba97ca...jpg, lz: -4.6 .. +0.4) ===
    addBox(interiorGrp, creamCarpetMat, 9.6, 0.08, 5.1, 0, 1.92, -2.1);
    // Walnut Bar Credenza Port Wall
    addBox(interiorGrp, walnutMat, 1.05, 0.92, 3.6, -4.15, 2.40, -2.0);
    // Cream L-Shaped Sectional Sofa (Starboard, facing Portoro marble coffee table)
    addBox(interiorGrp, creamLeatherMat, 1.25, 0.44, 3.6, 2.85, 2.18, -2.1);
    addBox(interiorGrp, creamLeatherMat, 0.26, 0.64, 3.6, 3.42, 2.52, -2.1);
    addBox(interiorGrp, creamLeatherMat, 2.6, 0.44, 1.25, 1.85, 2.18, -0.8);
    // Pillows along sectional
    [-2.9, -2.1, -1.3].forEach(function (pz, pi) {
      addBox(interiorGrp, pi % 2 === 0 ? charcoalPillowMat : creamLeatherMat, 0.24, 0.36, 0.44, 3.12, 2.56, pz);
    });
    // Black & White Portoro Marble Coffee Table + White Hydrangeas + Art Books
    addBox(interiorGrp, walnutMat, 1.25, 0.34, 2.25, 1.05, 2.12, -2.2);
    addBox(interiorGrp, portoroMat, 1.32, 0.09, 2.34, 1.05, 2.33, -2.2);
    addCyl(interiorGrp, darkLeatherMat, 0.24, 0.18, 0.22, 10, 1.05, 2.48, -2.2);
    const vaseFloral = new THREE.Mesh(keepGeo(new THREE.SphereGeometry(0.32, 10, 8)), flowerWhiteMat);
    vaseFloral.position.set(1.05, 2.70, -2.2);
    interiorGrp.add(vaseFloral);
    addBox(interiorGrp, darkLeatherMat, 0.36, 0.06, 0.44, 1.05, 2.41, -1.55);

    // Interior Walnut & Glass Floating Staircase up to Upper Deck (lx: -3.9..-2.4, lz: -3.6..+0.4)
    for (let is = 0; is < 10; is++) {
      const it = is / 9;
      addBox(interiorGrp, walnutMat, 1.35, 0.12, 0.46, -3.15, 2.08 + it * 2.55, -3.4 + it * 3.5);
    }

    // === ROOM B: GOLD & CRYSTAL CHAMPAGNE BAR (c1fd34c6...jpg bottom, lz: +0.4 .. +4.0) ===
    addBox(interiorGrp, sunburstFloorMat, 9.6, 0.09, 3.6, 0, 1.93, 2.2);
    // Twin Curved Diamond-Quilted White & Gold Bar Counters + 6 Gold-Pedestal Barstools
    [-2.55, 2.55].forEach(function (bx) {
      const sign = bx < 0 ? 1 : -1;
      addBox(interiorGrp, quiltedBarMat, 0.72, 1.06, 2.8, bx, 2.48, 2.2);
      addBox(interiorGrp, goldMat, 0.86, 0.10, 2.95, bx, 3.04, 2.2);
      // 3 Cream & Gold Trumpet Barstools facing center aisle
      [1.2, 2.2, 3.2].forEach(function (sz) {
        const sx = bx + sign * 0.78;
        addCyl(interiorGrp, goldMat, 0.08, 0.26, 0.68, 10, sx, 2.30, sz);
        addCyl(interiorGrp, creamLeatherMat, 0.28, 0.26, 0.14, 10, sx, 2.68, sz);
        addBox(interiorGrp, creamLeatherMat, 0.12, 0.34, 0.42, sx + sign * 0.22, 2.88, sz);
      });
    });

    // === ROOM C: 16-SEAT PANORAMIC BANQUET HALL (f4d51c77...jpg, lz: +4.0 .. +7.8) ===
    addBox(interiorGrp, creamCarpetMat, 9.6, 0.08, 3.8, 0, 1.92, 5.9);
    // Walnut & Frosted Glass Long Banquet Table (along lx across panoramic windows OR down Z!)
    addBox(interiorGrp, walnutMat, 5.8, 0.68, 1.28, 0, 2.28, 5.9);
    addBox(interiorGrp, frostedGlassMat, 5.9, 0.08, 1.38, 0, 2.66, 5.9);
    addBox(interiorGrp, ledWarmMat, 5.4, 0.05, 0.9, 0, 2.58, 5.9);
    // 16 Curved Espresso Leather Chairs (8 North side + 8 South side!) + Glass Carafes
    for (let ci = 0; ci < 8; ci++) {
      const cx = -2.45 + ci * 0.70;
      [-0.95, 0.95].forEach(function (czOff) {
        const cz = 5.9 + czOff;
        addBox(interiorGrp, darkLeatherMat, 0.44, 0.44, 0.44, cx, 2.18, cz);
        addBox(interiorGrp, darkLeatherMat, 0.44, 0.44, 0.10, cx, 2.58, cz + (czOff > 0 ? 0.20 : -0.20));
        addCyl(interiorGrp, crystalMat, 0.05, 0.07, 0.22, 8, cx, 2.80, 5.9 + (czOff > 0 ? 0.42 : -0.42));
      });
    }

    // === ROOM D: MASTER ROYAL GOLD-COLUMN CANOPY SUITE (c1fd34c6...jpg top, lz: +7.8 .. +12.6) ===
    // Circular Floral Rug + Stepped White & Gold Dais
    addCyl(interiorGrp, floralRugMat, 4.35, 4.35, 0.05, 28, 0, 1.95, 10.2);
    addCyl(interiorGrp, hullWhiteMat, 2.65, 2.75, 0.14, 24, 0, 2.02, 10.2);
    addCyl(interiorGrp, goldMat, 2.48, 2.55, 0.08, 24, 0, 2.11, 10.2);
    // Circular Royal King Bed + Silk Pillows + Gold Trim
    addCyl(interiorGrp, creamLeatherMat, 1.95, 1.95, 0.42, 24, 0, 2.34, 10.2);
    addBox(interiorGrp, creamLeatherMat, 1.35, 0.22, 0.48, 0, 2.62, 11.25);
    addBox(interiorGrp, goldMat, 0.42, 0.20, 0.36, -0.45, 2.66, 11.15);
    addBox(interiorGrp, goldMat, 0.42, 0.20, 0.36, 0.45, 2.66, 11.15);
    // 4 Fluted Metallic Gold Canopy Columns + Sheer White Draped Curtains
    [[-1.85, 8.6], [1.85, 8.6], [-1.85, 11.7], [1.85, 11.7]].forEach(function (cp) {
      addCyl(interiorGrp, goldMat, 0.14, 0.16, 2.45, 12, cp[0], 3.30, cp[1]);
      addCyl(interiorGrp, goldMat, 0.22, 0.24, 0.16, 12, cp[0], 2.18, cp[1]);
      // Flowing sheer canopy drape beside each gold column
      addBox(interiorGrp, sheerCurtainMat, 0.56, 2.30, 0.18, cp[0] * 0.88, 3.32, cp[1]);
    });
    // 3D Golden Rose Relief Feature Headboard Wall (lz = +12.35)
    addBox(interiorGrp, goldMat, 4.4, 2.35, 0.16, 0, 3.15, 12.38);
    for (let r = 0; r < 9; r++) {
      const rx = -1.5 + (r % 3) * 1.5;
      const ry = 2.55 + Math.floor(r / 3) * 0.62;
      addCyl(interiorGrp, goldRoseMat, 0.26, 0.18, 0.14, 10, rx, ry, 12.26, Math.PI * 0.5, 0, 0);
    }
    // Curved Cream Nightstands & Warm Bedside Lamps
    [-2.55, 2.55].forEach(function (nx) {
      addCyl(interiorGrp, creamLeatherMat, 0.42, 0.42, 0.54, 12, nx, 2.24, 11.35);
      addCyl(interiorGrp, goldMat, 0.10, 0.14, 0.30, 8, nx, 2.64, 11.35);
      addCyl(interiorGrp, ledWarmMat, 0.22, 0.26, 0.24, 10, nx, 2.86, 11.35);
    });
    // Panoramic Bow Floor-to-Ceiling Draped Curtains
    [-4.1, -2.7, 2.7, 4.1].forEach(function (cx) {
      addBox(interiorGrp, sheerCurtainMat, 0.52, 2.45, 0.24, cx, 3.22, 12.05);
    });

    // -----------------------------------------------------------
    // 5. CUTAWAY UPPER SUPERSTRUCTURE, SUN DECK, HELIPAD & GOLD HELICOPTER
    //    (Toggle upperSuperstructureGrp.visible = false when walking inside!)
    // -----------------------------------------------------------
    // Upper Deck Slab (yLocal = 4.65, covers aft deck & interior roof)
    addBox(upperSuperstructureGrp, hullWhiteMat, 10.0, 0.28, 22.8, 0, 4.58, 1.0);
    addBox(upperSuperstructureGrp, teakMat, 9.2, 0.06, 21.8, 0, 4.74, 1.0);
    // Warm Cove Ceiling Glow + Hanging Gold & Crystal Bar Chandeliers (cut away cleanly!)
    addBox(upperSuperstructureGrp, ledWarmMat, 7.6, 0.04, 14.5, 0, 4.42, 3.2);
    addCyl(upperSuperstructureGrp, goldMat, 2.15, 2.15, 0.12, 20, 0, 4.38, 10.2); // Master Canopy Ring
    addCyl(upperSuperstructureGrp, crystalMat, 1.35, 1.15, 0.36, 16, 0, 4.12, 2.2); // Bar Chandelier

    // Signature Sweeping Curved White & Gold Exterior Buttress Arches (c1fd34c6...jpg)
    [-5.32, 5.32].forEach(function (ax) {
      addBox(upperSuperstructureGrp, hullWhiteMat, 0.38, 0.72, 17.5, ax, 4.75, 0.6);
      addBox(upperSuperstructureGrp, goldMat, 0.42, 0.16, 17.6, ax, 5.14, 0.6);
      addBox(upperSuperstructureGrp, hullWhiteMat, 0.44, 3.4, 0.85, ax, 3.32, -8.2, 0.56, 0, 0);
      addBox(upperSuperstructureGrp, hullWhiteMat, 0.42, 2.8, 0.82, ax, 3.55, 8.8, -0.48, 0, 0);
    });

    // Aft Flybridge Sun Umbrellas & Teak Loungers (lz: -9.5 .. -4.2)
    [-2.5, 0, 2.5].forEach(function (ux, ui) {
      addCyl(upperSuperstructureGrp, goldMat, 0.05, 0.06, 2.45, 8, ux, 5.95, -7.2);
      const umb = new THREE.Mesh(keepGeo(new THREE.ConeGeometry(1.55, 0.55, 10)), umbrellaMat);
      umb.position.set(ux, 7.22, -7.2);
      upperSuperstructureGrp.add(umb);
      if (ui !== 1) {
        addBox(upperSuperstructureGrp, creamLeatherMat, 1.05, 0.24, 2.25, ux, 4.90, -7.0);
      }
    });

    // Flybridge Helm Station & Radar Arch Mast (lz: -2.5 .. +2.8)
    addBox(upperSuperstructureGrp, hullWhiteMat, 7.2, 0.92, 3.4, 0, 5.20, 0.2);
    addBox(upperSuperstructureGrp, tintedGlassMat, 6.8, 0.82, 0.14, 0, 5.92, 1.85, -0.28, 0, 0);
    addBox(upperSuperstructureGrp, walnutMat, 1.85, 0.95, 0.65, 0, 5.22, 1.15);
    addBox(upperSuperstructureGrp, creamLeatherMat, 0.85, 0.65, 0.72, 0, 5.10, 0.18);
    // Animated Flybridge Helm Wheel (keeps living inside dynamicGrp)
    const helmWheel = new THREE.Mesh(keepGeo(new THREE.TorusGeometry(0.28, 0.045, 8, 16)), goldMat);
    helmWheel.position.set(0, 5.64, 0.78);
    helmWheel.rotation.x = -0.45;
    helmWheel.userData.noMerge = true;
    dynamicGrp.add(helmWheel);

    // Radar Arch & Satcom Domes (24d8d944...jpg)
    [-2.9, 2.9].forEach(function (rx) {
      addBox(upperSuperstructureGrp, hullWhiteMat, 0.34, 2.35, 0.72, rx, 6.45, -1.2, 0.18, 0, 0);
      addCyl(upperSuperstructureGrp, hullWhiteMat, 0.55, 0.55, 0.75, 12, rx * 0.75, 7.65, -1.0);
    });
    addBox(upperSuperstructureGrp, hullWhiteMat, 6.4, 0.28, 1.05, 0, 7.45, -1.1);
    addCyl(upperSuperstructureGrp, chromeMat, 0.08, 0.14, 2.4, 8, 0, 8.75, -1.1);

    // Top Helipad Deck (lz: +3.8 .. +10.2, yLocal: 4.78)
    addCyl(upperSuperstructureGrp, helipadMat, 3.65, 3.85, 0.14, 24, 0, 4.82, 7.0);

    // 3D METALLIC GOLD HELICOPTER ON HELIPAD (c1fd34c6...jpg middle!)
    const heliX = 0;
    const heliY = 4.92;
    const heliZ = 7.0;
    // Landing skids
    [-0.78, 0.78].forEach(function (skx) {
      addCyl(upperSuperstructureGrp, chromeMat, 0.05, 0.05, 2.95, 8, skx, heliY + 0.06, heliZ, Math.PI * 0.5, 0, 0);
      addBox(upperSuperstructureGrp, goldMat, 0.06, 0.42, 0.08, skx * 0.88, heliY + 0.26, heliZ - 0.6);
      addBox(upperSuperstructureGrp, goldMat, 0.06, 0.42, 0.08, skx * 0.88, heliY + 0.26, heliZ + 0.6);
    });
    // Sculpted Gold Fuselage Egg + Cockpit Bubble + Tail Boom & Fin
    const heliBody = new THREE.Mesh(keepGeo(new THREE.SphereGeometry(0.95, 14, 12)), goldMat);
    heliBody.scale.set(0.88, 0.82, 1.65);
    heliBody.position.set(heliX, heliY + 1.02, heliZ + 0.25);
    heliBody.castShadow = true;
    upperSuperstructureGrp.add(heliBody);
    const heliBubble = new THREE.Mesh(keepGeo(new THREE.SphereGeometry(0.76, 12, 10)), heliGlassMat);
    heliBubble.scale.set(0.88, 0.72, 1.05);
    heliBubble.position.set(heliX, heliY + 1.06, heliZ + 0.92);
    upperSuperstructureGrp.add(heliBubble);
    addCyl(upperSuperstructureGrp, goldMat, 0.12, 0.28, 3.0, 10, heliX, heliY + 1.12, heliZ - 2.15, Math.PI * 0.5, 0, 0);
    addBox(upperSuperstructureGrp, goldMat, 0.10, 0.88, 0.42, heliX, heliY + 1.48, heliZ - 3.45, -0.25, 0, 0);
    // Animated Spinning Helicopter Main Rotor (keeps spinning gracefully!)
    const heliRotor = new THREE.Group();
    heliRotor.position.set(heliX, heliY + 1.92, heliZ + 0.15);
    heliRotor.userData.noMerge = true;
    heliRotor.userData.noFreeze = true;
    addCyl(heliRotor, chromeMat, 0.12, 0.14, 0.28, 8, 0, -0.06, 0);
    addBox(heliRotor, goldMat, 4.6, 0.04, 0.18, 0, 0.06, 0);
    addBox(heliRotor, goldMat, 0.18, 0.04, 4.6, 0, 0.06, 0);
    dynamicGrp.add(heliRotor);

    // -----------------------------------------------------------
    // 6. NAMED SEATS (Captain + Pilot + 16 GUESTS across all decks!)
    // -----------------------------------------------------------
    const seatsMap = {
      helm: { x: 0.0, y: 5.02, z: 0.18, yawOffset: 0 },
      captain: { x: 0.0, y: 5.02, z: 0.18, yawOffset: 0 },
      sunbedL: { x: -1.5, y: 2.34, z: 15.2, yawOffset: 0 },
      sunbedR: { x: 1.5, y: 2.34, z: 15.2, yawOffset: 0 },
      alfrescoL1: { x: -2.65, y: 2.48, z: -7.9, yawOffset: Math.PI * 0.5 },
      alfrescoR1: { x: 2.65, y: 2.48, z: -7.9, yawOffset: -Math.PI * 0.5 },
      alfrescoL2: { x: -2.65, y: 2.48, z: -5.9, yawOffset: Math.PI * 0.5 },
      alfrescoR2: { x: 2.65, y: 2.48, z: -5.9, yawOffset: -Math.PI * 0.5 },
      salon1: { x: 2.75, y: 2.48, z: -3.1, yawOffset: -Math.PI * 0.5 },
      salon2: { x: 2.75, y: 2.48, z: -1.9, yawOffset: -Math.PI * 0.5 },
      salon3: { x: 1.75, y: 2.48, z: -0.8, yawOffset: Math.PI },
      bar1: { x: -1.78, y: 2.72, z: 1.2, yawOffset: -Math.PI * 0.5 },
      bar2: { x: -1.78, y: 2.72, z: 2.2, yawOffset: -Math.PI * 0.5 },
      bar3: { x: 1.78, y: 2.72, z: 2.2, yawOffset: Math.PI * 0.5 },
      banquet1: { x: -1.75, y: 2.48, z: 4.95, yawOffset: 0 },
      banquet2: { x: 1.75, y: 2.48, z: 4.95, yawOffset: 0 },
      banquet3: { x: -0.35, y: 2.48, z: 6.85, yawOffset: Math.PI },
      banquet4: { x: 0.35, y: 2.48, z: 6.85, yawOffset: Math.PI },
      masterBed: { x: 0.0, y: 2.55, z: 9.48, yawOffset: Math.PI },
      upperSun1: { x: -2.5, y: 5.06, z: -7.0, yawOffset: Math.PI },
      upperSun2: { x: 2.5, y: 5.06, z: -7.0, yawOffset: Math.PI },
    };

    yachtGrp.userData.seats = seatsMap;
    yachtGrp.userData.seatPos = seatsMap.helm;
    yachtGrp.userData.helmWheel = helmWheel;
    yachtGrp.userData.heliRotor = heliRotor;
    yachtGrp.userData.upperSuperstructureGrp = upperSuperstructureGrp;

    // -----------------------------------------------------------
    // 7. WORLD <-> YACHT LOCAL COORDINATE WALKABILITY & COLLISION
    // -----------------------------------------------------------
    function worldToLocal(wx, wz) {
      const gx = yachtGrp.position.x;
      const gz = yachtGrp.position.z;
      const dx = wx - gx;
      const dz = wz - gz;
      const yaw = yachtGrp.rotation.y || 0;
      const cs = Math.cos(yaw);
      const sn = Math.sin(yaw);
      // Match actor transform: world = center + (lx*cos + lz*sin, -lx*sin + lz*cos)
      return {
        lx: dx * cs - dz * sn,
        lz: dx * sn + dz * cs,
      };
    }

    function localToWorld(lx, ly, lz) {
      const gx = yachtGrp.position.x;
      const gz = yachtGrp.position.z;
      const gy = yachtGrp.position.y;
      const yaw = yachtGrp.rotation.y || 0;
      const cs = Math.cos(yaw);
      const sn = Math.sin(yaw);
      return {
        x: gx + lx * cs + lz * sn,
        y: gy + ly,
        z: gz - lx * sn + lz * cs,
      };
    }

    function isOnYachtFootprint(wx, wz) {
      const pt = worldToLocal(wx, wz);
      return Math.abs(pt.lx) <= 5.8 && pt.lz >= -23.3 && pt.lz <= 19.6;
    }

    function isOnDryYacht(pos) {
      if (!pos) return false;
      const pt = worldToLocal(pos.x, pos.z);
      const baseY = yachtGrp.position.y;
      // Wide stepped Pier Boarding Gangway (always dry even down to pier height y = 0.22!)
      if (Math.abs(pt.lx) <= 1.48 && pt.lz >= -23.3 && pt.lz <= -19.0 && pos.y >= 0.12) {
        return true;
      }
      // Stern water boarding swim steps (once player climbs onto step >= 0.18, exit ocean swim)
      if (Math.abs(Math.abs(pt.lx) - 3.65) <= 1.05 && pt.lz >= -21.2 && pt.lz <= -19.0 && pos.y >= 0.12) {
        return true;
      }
      // Pool basin itself triggers yacht pool swim when down inside water
      if (Math.abs(pt.lx) <= 2.22 && pt.lz >= -15.2 && pt.lz <= -9.8 && pos.y < baseY + 2.65) {
        return false;
      }
      // Dry hull/stern/salon/upper decks
      return Math.abs(pt.lx) <= 5.75 && pt.lz >= -19.5 && pt.lz <= 19.0 && pos.y >= baseY + 0.65;
    }

    function groundHeightAtYacht(wx, wz, yNow) {
      const pt = worldToLocal(wx, wz);
      const lx = pt.lx;
      const lz = pt.lz;
      if (Math.abs(lx) > 5.8 || lz < -23.3 || lz > 19.2) return null;
      const baseY = yachtGrp.position.y;
      const yCur = typeof yNow === 'number' ? yNow : 0;

      // Stepped Pier Boarding Staircase (connects pier yWorld=0.26 at lz=-23.2 smoothly up to Stern Deck at lz=-19.2)
      if (Math.abs(lx) <= 1.48 && lz >= -23.3 && lz <= -19.1 && yCur < baseY + 2.8) {
        const gt = Math.max(0, Math.min(1, (lz - -23.1) / 3.9));
        return Math.max(0.26, (0.26 * (1 - gt)) + ((baseY + 1.42) * gt));
      }

      // Water-Level Stern Boarding Swim Steps (port & starboard lx = ±3.65, lz = -21.1..-19.1)
      if (Math.abs(Math.abs(lx) - 3.65) <= 1.02 && lz >= -21.1 && lz <= -19.1 && yCur < baseY + 2.6) {
        const wt = Math.max(0, Math.min(1, (lz - -21.0) / 1.8));
        return baseY + 0.36 + wt * 1.06;
      }

      // Upper Sun Deck / Flybridge / Helipad (yLocal = 4.77) + Climbing Stairs!
      // Exterior Aft Twin Curved Staircases (lx in ±[3.6..5.1], lz: -9.6..-3.7)
      if (Math.abs(Math.abs(lx) - 4.35) <= 0.86 && lz >= -9.6 && lz <= -3.7 && yCur >= baseY + 1.0 && yCur < baseY + 6.5) {
        const st = Math.max(0, Math.min(1, (lz - -9.4) / 5.4));
        const stairY = baseY + 1.56 + st * 3.16;
        if (Math.abs(yCur - stairY) < 2.2) return stairY;
      }
      // Interior Walnut Staircase (lx: -3.9..-2.4, lz: -3.6..+0.4)
      if (lx >= -3.95 && lx <= -2.35 && lz >= -3.65 && lz <= 0.45 && yCur >= baseY + 1.2 && yCur < baseY + 6.5) {
        const it = Math.max(0, Math.min(1, (lz - -3.4) / 3.5));
        const intStairY = baseY + 2.08 + it * 2.68;
        if (Math.abs(yCur - intStairY) < 2.2) return intStairY;
      }

      // Upper Deck walkable platform (when already near upper deck height)
      if (yCur >= baseY + 3.8 && Math.abs(lx) <= 5.0 && lz >= -10.4 && lz <= 11.4) {
        if (Math.hypot(lx, lz - 7.0) <= 3.7) return baseY + 4.89;
        return baseY + 4.77;
      }

      // Aft Infinity Swimming Pool Basin (lx in [-2.18, 2.18], lz in [-15.15, -9.85])
      if (Math.abs(lx) <= 2.18 && lz >= -15.15 && lz <= -9.85 && yCur < baseY + 3.2) {
        return baseY + 0.80;
      }
      // Stern Swim Platform & Pool Side Decks
      if (Math.abs(lx) <= 5.2 && lz >= -19.5 && lz <= -9.2 && yCur < baseY + 3.2) {
        if (lz > -10.0 && Math.abs(lx) > 2.2) return baseY + 1.66;
        return baseY + 1.44;
      }
      // Aft Al-Fresco Lounge Deck
      if (Math.abs(lx) <= 4.8 && lz > -9.2 && lz <= -4.6 && yCur < baseY + 3.2) {
        return baseY + 1.94;
      }
      // Interior Suites (Salon, Bar, Banquet, Master Canopy Suite)
      if (Math.abs(lx) <= 4.75 && lz > -4.6 && lz <= 12.6 && yCur < baseY + 3.6) {
        // Master Canopy Raised Dais
        if (Math.hypot(lx, lz - 10.2) <= 2.65) return baseY + 2.16;
        return baseY + 1.98;
      }
      // Bow Sunbed Terrace
      const bowMaxW = Math.max(0.8, 4.4 - Math.max(0, lz - 12.6) * 0.56);
      if (Math.abs(lx) <= bowMaxW && lz > 12.6 && lz <= 18.2 && yCur < baseY + 3.6) {
        return baseY + 2.02;
      }
      return null;
    }

    function resolveYachtCollision(wx, wz, radius, yNow) {
      const pt = worldToLocal(wx, wz);
      let lx = pt.lx;
      let lz = pt.lz;
      const baseY = yachtGrp.position.y;
      const yCur = typeof yNow === 'number' ? yNow : 0;
      if (Math.abs(lx) > 6.4 || lz < -23.5 || lz > 20.0) return null;

      // When swimming in the ocean outside/below deck, keep swimmer OUTSIDE the solid white hull wall!
      if (yCur < baseY + 0.52) {
        // Allow entering the low stern swim steps & pier gangway cleanly
        if (lz <= -19.1) return null;
        if (Math.abs(lx) <= 5.85 && lz > -19.1 && lz <= 19.6) {
          const dPort = Math.abs(lx - -5.85);
          const dStbd = Math.abs(lx - 5.85);
          const dStern = Math.abs(lz - -19.2);
          const dBow = Math.abs(lz - 19.7);
          const minD = Math.min(dPort, dStbd, dStern, dBow);
          if (minD === dStern) lz = -19.3;
          else if (minD === dBow) lz = 19.8;
          else if (minD === dPort) lx = -5.95;
          else lx = 5.95;
          const outPt = localToWorld(lx, 0, lz);
          return { x: outPt.x, z: outPt.z };
        }
        return null;
      }

      if (yCur >= baseY + 3.8) {
        lx = Math.max(-4.75, Math.min(4.75, lx));
        lz = Math.max(-10.1, Math.min(11.1, lz));
      } else if (lz < -19.1) {
        // Allow gangway center or side water swim steps without pinching
        if (Math.abs(Math.abs(lx) - 3.65) <= 1.05 && lz >= -21.2) {
          lx = lx < 0 ? Math.max(-4.65, Math.min(-2.65, lx)) : Math.max(2.65, Math.min(4.65, lx));
        } else {
          lx = Math.max(-1.28, Math.min(1.28, lx));
        }
      } else if (lz <= -4.6) {
        lx = Math.max(-4.85, Math.min(4.85, lx));
      } else if (lz <= 12.6) {
        lx = Math.max(-4.45, Math.min(4.45, lx));
        // Sliding wing glass doorway at lz = -4.6 keeps open central corridor [-1.55, +1.55]
        if (Math.abs(lz - -4.6) < 0.35 && Math.abs(lx) > 1.48) {
          lz = lz < -4.6 ? -4.96 : -4.24;
        }
      } else {
        const maxB = Math.max(0.6, 4.1 - Math.max(0, lz - 12.6) * 0.55);
        lx = Math.max(-maxB, Math.min(maxB, lx));
        lz = Math.min(17.9, lz);
      }
      const wPt = localToWorld(lx, 0, lz);
      return { x: wPt.x, z: wPt.z };
    }

    function isInYachtPool(pos) {
      if (!pos) return false;
      const pt = worldToLocal(pos.x, pos.z);
      const baseY = yachtGrp.position.y;
      return (
        Math.abs(pt.lx) <= 2.18 &&
        pt.lz >= -15.15 &&
        pt.lz <= -9.85 &&
        pos.y >= baseY + 0.55 &&
        pos.y <= baseY + 2.55
      );
    }

    function isNearYachtWater(pos) {
      if (!pos) return false;
      const pt = worldToLocal(pos.x, pos.z);
      const baseY = yachtGrp.position.y;
      return Math.abs(pt.lx) <= 5.6 && pt.lz >= -19.6 && pt.lz <= 18.8 && pos.y >= baseY + 0.6;
    }

    function updateYachtCutaway(playerPos) {
      if (!playerPos) {
        upperSuperstructureGrp.visible = true;
        return;
      }
      const pt = worldToLocal(playerPos.x, playerPos.z);
      const baseY = yachtGrp.position.y;
      const inMainDeckInterior =
        Math.abs(pt.lx) <= 5.1 &&
        pt.lz >= -8.8 &&
        pt.lz <= 13.0 &&
        playerPos.y >= baseY + 1.3 &&
        playerPos.y < baseY + 3.9;
      upperSuperstructureGrp.visible = !inMainDeckInterior;
    }

    // -----------------------------------------------------------
    // 8. REGISTER INTERACTIVE ONBOARD SPOTS (Live Position Tracking!)
    // -----------------------------------------------------------
    const dynamicSpots = [];

    function addYachtSpot(def) {
      const spot = {
        id: def.id,
        title: def.title,
        floor: 0,
        category: def.category || 'living',
        shortcut: Boolean(def.shortcut),
        isBoatSpot: true,
        localX: def.lx,
        localY: def.ly,
        localZ: def.lz,
        x: 0,
        y: 0,
        z: 0,
        radius: def.radius || 3.4,
        actions: def.actions,
        seats: def.seats || null,
        localSeats: def.localSeats || null,
      };
      registerSpot(spot);
      dynamicSpots.push(spot);
      return spot;
    }

    // Build 16-chair dining anchor template in local coordinates for banquet call_to_meal
    const banquetLocalSeats = [];
    for (let bi = 0; bi < 8; bi++) {
      const bx = -2.45 + bi * 0.70;
      banquetLocalSeats.push({ lx: bx, ly: 2.02, lz: 4.95, lyaw: 0, alx: bx, alz: 4.35, rigOffsetY: -0.45 });
      banquetLocalSeats.push({ lx: bx, ly: 2.02, lz: 6.85, lyaw: Math.PI, alx: bx, alz: 7.45, rigOffsetY: -0.45 });
    }

    const bedSpot = addYachtSpot({
      id: 'yacht_master_bed',
      title: 'Superyacht Master Royal Canopy Bed',
      lx: 0, ly: 2.16, lz: 10.2,
      radius: 4.2,
      shortcut: true,
      actions: [
        {
          id: 'yacht_bed_sleep',
          label: 'Sleep Inside Royal Canopy Suite',
          hint: '+20 Energy/s & +4 Poise/s with ocean breeze',
          pose: 'sleep',
          anchor: { x: 0, y: 2.55, z: 9.48, yaw: Math.PI, rigOffsetY: 0.09, floorY: 2.16, exitX: 0, exitZ: 8.0, exitYaw: Math.PI },
          localAnchor: { lx: 0, ly: 2.55, lz: 9.48, lyaw: Math.PI, elx: 0, elz: 8.0, rigOffsetY: 0.09, floorLy: 2.16 },
          rates: { energy: 20, composure: 4 },
          statusText: 'Sleeping inside the gold-column Royal Canopy Suite...',
        },
        {
          id: 'yacht_bed_nap',
          label: 'Rest & Power Nap on Canopy Bed',
          hint: '+15 Energy/s & +6 Fun/s',
          pose: 'nap',
          anchor: { x: 0, y: 2.55, z: 9.48, yaw: Math.PI, rigOffsetY: 0.09, floorY: 2.16, exitX: 0, exitZ: 8.0, exitYaw: Math.PI },
          localAnchor: { lx: 0, ly: 2.55, lz: 9.48, lyaw: Math.PI, elx: 0, elz: 8.0, rigOffsetY: 0.09, floorLy: 2.16 },
          rates: { energy: 15, fun: 6 },
          statusText: 'Napping under the sheer white yacht canopy...',
        },
        {
          id: 'yacht_bed_breakfast',
          label: 'Order Breakfast & Champagne in Bed',
          hint: '+18 Food/s, +10 Energy/s & +14 Fun/s',
          pose: 'eat_in_bed',
          anchor: { x: 0, y: 2.55, z: 9.48, yaw: Math.PI, rigOffsetY: 0.08, floorY: 2.16, exitX: 0, exitZ: 8.0, exitYaw: Math.PI },
          localAnchor: { lx: 0, ly: 2.55, lz: 9.48, lyaw: Math.PI, elx: 0, elz: 8.0, rigOffsetY: 0.08, floorLy: 2.16 },
          rates: { hunger: 18, energy: 10, fun: 14, composure: 8 },
          statusText: 'Enjoying royal breakfast & champagne in the canopy bed...',
        },
      ],
    });

    addYachtSpot({
      id: 'yacht_banquet_table',
      title: '16-Seat Panoramic Ocean Banquet Hall',
      lx: 0, ly: 2.02, lz: 5.9,
      radius: 4.5,
      localSeats: banquetLocalSeats,
      seats: [],
      actions: [
        {
          id: 'yacht_banquet_dine',
          label: 'Dine at 16-Seat Panoramic Table',
          hint: '+24 Food/s, +14 Fun/s & +10 Poise/s overlooking ocean waves',
          pose: 'eat',
          anchor: { x: 0, y: 2.02, z: 4.95, yaw: 0, rigOffsetY: -0.45, floorY: 1.98, exitX: 0, exitZ: 4.1, exitYaw: 0 },
          localAnchor: { lx: -0.35, ly: 2.02, lz: 4.95, lyaw: 0, elx: -0.35, elz: 4.1, rigOffsetY: -0.45, floorLy: 1.98 },
          rates: { hunger: 24, fun: 14, composure: 10 },
          statusText: 'Dining beside slanted panoramic sea windows aboard yacht...',
        },
        {
          id: 'yacht_banquet_call',
          label: 'Call Guests to 16-Seat Banquet Meal!',
          hint: 'Invite up to 15 guests to take seats all around the yacht banquet table!',
          type: 'call_to_meal',
          spotId: 'yacht_banquet_table',
        },
      ],
    });

    addYachtSpot({
      id: 'yacht_crystal_bar',
      title: 'Gold & Crystal Champagne Bar',
      lx: 0, ly: 2.0, lz: 2.2,
      radius: 3.6,
      actions: [
        {
          id: 'yacht_bar_sip',
          label: 'Sip Champagne at Crystal Barstool',
          hint: '+24 Fun/s, +14 Food/s & +14 Poise/s',
          pose: 'eat',
          anchor: { x: 0, y: 2.0, z: 2.2, yaw: 0, rigOffsetY: -0.25, floorY: 1.98, exitX: 0, exitZ: 1.2, exitYaw: 0 },
          localAnchor: { lx: -1.78, ly: 2.05, lz: 2.2, lyaw: -Math.PI * 0.5, elx: 0, elz: 2.2, rigOffsetY: -0.22, floorLy: 1.98 },
          rates: { fun: 24, hunger: 14, composure: 14 },
          statusText: 'Sipping vintage champagne under crystal chandeliers...',
        },
        {
          id: 'yacht_bar_pour_drink',
          label: 'Pour Vintage Crystal Champagne Flute to Carry',
          hint: 'Carry champagne glass across deck, pool lounge, or banquet table',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood) {
              actCtx.orderFood({
                id: 'yacht_champagne_flute',
                name: 'Vintage Crystal Champagne Flute',
                cost: 0,
                nutrition: 20,
                fun: 26,
                drinkHex: 0xfef08a,
                mode: 'drink',
              }, actCtx);
            }
          },
        },
      ],
    });

    addYachtSpot({
      id: 'yacht_salon_sofa',
      title: 'Walnut Salon & Portoro Marble Lounge',
      lx: 1.8, ly: 1.98, lz: -2.0,
      radius: 3.8,
      actions: [
        {
          id: 'yacht_salon_lounge',
          label: 'Lounge on Cream Master Salon Sofa',
          hint: '+16 Energy/s, +14 Fun/s & +10 Poise/s',
          pose: 'sofa',
          anchor: { x: 0, y: 1.98, z: -2.0, yaw: 0, rigOffsetY: -0.42, floorY: 1.98, exitX: 0, exitZ: -2.0, exitYaw: 0 },
          localAnchor: { lx: 2.65, ly: 2.04, lz: -2.0, lyaw: -Math.PI * 0.5, elx: 0, elz: -2.0, rigOffsetY: -0.42, floorLy: 1.98 },
          rates: { energy: 16, fun: 14, composure: 10 },
          statusText: 'Relaxing on the plush cream salon sectional...',
        },
        {
          id: 'yacht_alfresco_dine',
          label: 'Dine at Aft Backlit Al-Fresco Table',
          hint: '+22 Food/s & +18 Fun/s on the aft terrace',
          pose: 'eat',
          anchor: { x: 0, y: 1.94, z: -6.9, yaw: 0, rigOffsetY: -0.42, floorY: 1.94, exitX: 0, exitZ: -5.5, exitYaw: 0 },
          localAnchor: { lx: -2.55, ly: 2.00, lz: -6.9, lyaw: Math.PI * 0.5, elx: 0, elz: -5.5, rigOffsetY: -0.42, floorLy: 1.94 },
          rates: { hunger: 22, fun: 18, composure: 12 },
          statusText: 'Dining beside amber backlit deck lighting overlooking the sea...',
        },
      ],
    });

    addYachtSpot({
      id: 'yacht_aft_pool',
      title: 'Superyacht Aft Infinity Pool',
      lx: 0, ly: 1.44, lz: -12.5,
      radius: 4.0,
      actions: [
        {
          id: 'yacht_pool_swim',
          label: 'Swim in Yacht Aft Infinity Pool',
          hint: 'Switches into swimwear · +22 Fun/s & +16 Hygiene/s!',
          instant: true,
          onInstant: function (ctx) {
            if (!ctx || !ctx.playerCtrl) return;
            const wp = localToWorld(0, 0.80, -12.5);
            ctx.playerCtrl.teleport(wp.x, wp.z, yachtGrp.rotation.y || 0, wp.y);
            ctx.toast('Swimming in your glowing superyacht infinity pool!');
          },
        },
        {
          id: 'yacht_pool_float',
          label: 'Float Under Yacht Sky Canopy',
          hint: '+16 Energy/s & +20 Fun/s',
          pose: 'swim_float',
          anchor: { x: 0, y: 1.28, z: -12.5, yaw: 0, rigOffsetY: 0.16, floorY: 0.80, exitX: -3.4, exitZ: -12.5, exitYaw: 0 },
          localAnchor: { lx: 0, ly: 1.32, lz: -12.5, lyaw: 0, elx: -3.4, elz: -12.5, rigOffsetY: 0.16, floorLy: 1.44 },
          rates: { energy: 16, fun: 20, hygiene: 12 },
          statusText: 'Floating inside the superyacht aft infinity pool...',
        },
      ],
    });

    addYachtSpot({
      id: 'yacht_bow_sunbeds',
      title: 'Superyacht Bow Sunbed Terrace',
      lx: 0, ly: 2.02, lz: 15.2,
      radius: 3.6,
      actions: [
        {
          id: 'yacht_bow_sunbed_lounge',
          label: 'Relax & Sunbathe on Bow Sunbeds (No Driving)',
          hint: '+16 Energy/s & +14 Fun/s overlooking the Riviera sea',
          pose: 'sofa',
          anchor: { x: 1.5, y: 2.18, z: 15.2, yaw: 0, rigOffsetY: -0.52, floorY: 2.02, exitX: 0, exitZ: 13.6, exitYaw: 0 },
          localAnchor: { lx: 1.5, ly: 2.18, lz: 15.2, lyaw: 0, elx: 0, elz: 13.6, rigOffsetY: -0.52, floorLy: 2.02 },
          rates: { energy: 16, fun: 14, composure: 10 },
          statusText: 'Sunbathing on the Superyacht bow sunbeds...',
        },
        {
          id: 'yacht_bow_sunbed_champagne',
          label: 'Sip Champagne on Bow Sunbeds',
          hint: '+22 Fun/s & +12 Food/s on the bow deck',
          pose: 'drink_sip',
          anchor: { x: -1.5, y: 2.18, z: 15.2, yaw: 0, rigOffsetY: -0.52, floorY: 2.02, exitX: 0, exitZ: 13.6, exitYaw: 0 },
          localAnchor: { lx: -1.5, ly: 2.18, lz: 15.2, lyaw: 0, elx: 0, elz: 13.6, rigOffsetY: -0.52, floorLy: 2.02 },
          rates: { fun: 22, hunger: 12, composure: 12 },
          statusText: 'Sipping chilled champagne on the Superyacht bow sunbeds...',
        },
        {
          id: 'yacht_bow_choose_seat',
          label: 'Switch Yacht Deck Seat & Activity (No Helm)',
          hint: 'Pick Bow Sunbeds, Salon, Champagne Bar, Banquet, or Canopy Bed',
          type: 'boat_passenger_activity',
          boatId: yachtId,
        },
      ],
    });

    addYachtSpot({
      id: 'yacht_helipad_deck',
      title: 'Upper Flybridge Helm & Gold Helipad',
      lx: 0, ly: 4.89, lz: 4.2,
      radius: 5.5,
      actions: [
        {
          id: 'yacht_heli_passenger',
          label: 'Lounge, Dine or Sunbathe Aboard Yacht (No Driving)',
          hint: 'Pick any sunbed, salon sofa, barstool, banquet seat or canopy bed without taking the helm!',
          type: 'boat_passenger_activity',
          boatId: yachtId,
        },
        {
          id: 'yacht_heli_pilot',
          label: 'Take Yacht Helm & Drive Ship',
          hint: 'Steer Forward, Reverse & Sail anywhere across the blue Riviera Ocean!',
          type: 'board_boat',
          boatId: yachtId,
        },
        {
          id: 'yacht_heli_captain',
          label: 'Have Captain Henri Sail Yacht (Autopilot)',
          hint: 'Captain Henri sails to Île d’Or, Lighthouse Isle, Coral Cove or Sunset Cruise!',
          type: 'boat_captain_cruise',
          boatId: yachtId,
        },
        {
          id: 'yacht_heli_guests',
          label: 'Invite Friends Aboard Yacht (Up to 16 Guests)',
          hint: 'Board guests onto sunbeds, salon, champagne bar & banquet hall!',
          type: 'boat_passengers',
          boatId: yachtId,
        },
        {
          id: 'yacht_heli_stargaze',
          label: 'Admire Riviera Horizon Beside Gold Helicopter',
          hint: '+18 Poise/s & +16 Fun/s from the top deck!',
          pose: 'stargaze',
          anchor: { x: 0, y: 4.89, z: 3.4, yaw: 0, floorY: 4.89, exitX: 0, exitZ: 3.2, exitYaw: 0 },
          localAnchor: { lx: 0, ly: 4.89, lz: 3.4, lyaw: 0, elx: 0, elz: 3.2, floorLy: 4.89 },
          rates: { composure: 18, fun: 16 },
          statusText: 'Taking in the 360° sea panorama beside the gold helicopter...',
        },
      ],
    });

    function syncSpotTransforms() {
      const yaw = yachtGrp.rotation.y || 0;
      for (let i = 0; i < dynamicSpots.length; i++) {
        const sp = dynamicSpots[i];
        const wp = localToWorld(sp.localX, sp.localY, sp.localZ);
        sp.x = wp.x;
        sp.y = wp.y;
        sp.z = wp.z;
        if (Array.isArray(sp.actions)) {
          for (let j = 0; j < sp.actions.length; j++) {
            const act = sp.actions[j];
            if (act.localAnchor && act.anchor) {
              const la = act.localAnchor;
              const awp = localToWorld(la.lx, la.ly, la.lz);
              const ewp = localToWorld(la.elx, la.floorLy || la.ly, la.elz);
              act.anchor.x = awp.x;
              act.anchor.y = awp.y;
              act.anchor.z = awp.z;
              act.anchor.yaw = yaw + (la.lyaw || 0);
              act.anchor.floorY = localToWorld(0, la.floorLy || la.ly, 0).y;
              act.anchor.exitX = ewp.x;
              act.anchor.exitZ = ewp.z;
              act.anchor.exitYaw = yaw + (la.lyaw || 0);
            }
          }
        }
        if (Array.isArray(sp.localSeats)) {
          if (!sp.seats) sp.seats = [];
          sp.seats.length = 0;
          for (let k = 0; k < sp.localSeats.length; k++) {
            const ls = sp.localSeats[k];
            const swp = localToWorld(ls.lx, ls.ly, ls.lz);
            const apw = localToWorld(ls.alx, ls.ly, ls.alz);
            sp.seats.push({
              x: swp.x,
              y: swp.y,
              z: swp.z,
              yaw: yaw + (ls.lyaw || 0),
              approachX: apw.x,
              approachZ: apw.z,
              rigOffsetY: ls.rigOffsetY,
            });
          }
        }
      }
      void bedSpot;
    }

    function update(elapsedSec, isPiloted) {
      if (heliRotor) {
        heliRotor.rotation.y = elapsedSec * (isPiloted ? 2.4 : 0.75);
      }
      syncSpotTransforms();
    }

    function dispose() {
      geos.forEach(function (g) { g.dispose(); });
      mats.forEach(function (m) { m.dispose(); });
      textures.forEach(function (t) { t.dispose(); });
    }

    tagInteractable(hullBodyGrp, yachtId);
    tagInteractable(interiorGrp, 'yacht_salon_sofa');
    tagInteractable(upperSuperstructureGrp, 'yacht_helipad_deck');

    return {
      id: yachtId,
      title: yachtTitle,
      group: yachtGrp,
      seats: seatsMap,
      groundHeightAtYacht: groundHeightAtYacht,
      resolveYachtCollision: resolveYachtCollision,
      isOnYachtFootprint: isOnYachtFootprint,
      isOnDryYacht: isOnDryYacht,
      isInYachtPool: isInYachtPool,
      isNearYachtWater: isNearYachtWater,
      updateYachtCutaway: updateYachtCutaway,
      localToWorld: localToWorld,
      worldToLocal: worldToLocal,
      syncSpotTransforms: syncSpotTransforms,
      update: update,
      dispose: dispose,
    };
  }

  window.CrownSuperyacht = {
    buildSuperyacht: buildSuperyacht,
  };
})();
