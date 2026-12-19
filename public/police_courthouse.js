/* Crown & Scandal 3D — Royal Police Station (Precinct 1), Royal High Courthouse & Justice Motor Pool */
(function () {
  'use strict';

  function buildPoliceAndCourthouse(ctx) {
    const THREE = ctx.THREE;
    const kit = ctx.kit;
    const townGroup = ctx.townGroup;
    if (!THREE || !kit || !townGroup) return null;

    const sharedColliders = ctx.sharedColliders;
    const walkableFloors = ctx.walkableFloors;
    const cutaways = ctx.cutaways;
    const townZones = ctx.townZones;
    const townDirectory = ctx.townDirectory;
    const townDoors = ctx.townDoors;
    const dynamicNodes = ctx.dynamicNodes;
    const tvScreens = ctx.tvScreens || [];
    const estatesMod = ctx.estatesMod || null;

    const ivoryMat = ctx.ivoryMat;
    const marbleMat = ctx.marbleMat;
    const whiteMarbleMat = ctx.whiteMarbleMat || marbleMat;
    const parquetMat = ctx.parquetMat;
    const goldMat = ctx.goldMat;
    const glassMat = ctx.clearWindowMat || ctx.glassMat;
    const slateRoofMat = ctx.slateRoofMat;
    const sidewalkMat = ctx.sidewalkMat || whiteMarbleMat;
    const asphaltMat = ctx.asphaltMat;
    const tileFloorMat = ctx.tileFloorMat || whiteMarbleMat;

    const addBox = ctx.addBox;
    const addWallX = ctx.addWallX;
    const addWallZ = ctx.addWallZ;
    const buildPiercedWallX = ctx.buildPiercedWallX;
    const buildPiercedWallZ = ctx.buildPiercedWallZ;
    const placeToilet = ctx.placeToilet;
    const placeVanitySink = ctx.placeVanitySink;
    const placeShower = ctx.placeShower;
    const placeSofa = ctx.placeSofa;
    const placeArmchair = ctx.placeArmchair;
    const tagInteractable = ctx.tagInteractable;
    const registerSpot = ctx.registerSpot;
    const addStreetStrip = ctx.addStreetStrip;
    const registerDrivableCar = ctx.registerDrivableCar;
    const recordDispatchGossip = ctx.recordDispatchGossip;

    const localMats = [];
    const localGeos = [];
    const localTex = [];
    function keepMat(m) { localMats.push(m); return m; }
    function keepGeo(g) { localGeos.push(g); return g; }
    function keepTex(t) { localTex.push(t); return t; }

    function addPart(parent, geo, mat, sx, sy, sz, px, py, pz, rx, ry, rz) {
      const m = new THREE.Mesh(geo, mat);
      m.scale.set(sx, sy, sz);
      m.position.set(px, py, pz);
      if (rx || ry || rz) m.rotation.set(rx || 0, ry || 0, rz || 0);
      m.castShadow = sy > 2.2 && sx * sz > 0.65;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    }

    function makeSignTex(w, h, drawFn) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const g2 = c.getContext('2d');
      drawFn(g2, w, h);
      const tex = keepTex(new THREE.CanvasTexture(c));
      if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    function makeBannerMat(text, subText, bgHex, fgHex, accentHex) {
      const tex = makeSignTex(512, 144, function (g2, w, h) {
        g2.fillStyle = bgHex || '#0f2342';
        g2.fillRect(0, 0, w, h);
        g2.strokeStyle = accentHex || '#d4af55';
        g2.lineWidth = 7;
        g2.strokeRect(5, 5, w - 10, h - 10);
        g2.fillStyle = fgHex || '#ffffff';
        g2.textAlign = 'center';
        g2.font = 'bold 31px Georgia, serif';
        g2.fillText(text, w * 0.5, subText ? 62 : 84);
        if (subText) {
          g2.fillStyle = accentHex || '#fde68a';
          g2.font = 'bold 19px system-ui, sans-serif';
          g2.fillText(subText, w * 0.5, 108);
        }
      });
      return keepMat(new THREE.MeshStandardMaterial({
        map: tex,
        emissive: new THREE.Color(bgHex || '#0f2342'),
        emissiveMap: tex,
        emissiveIntensity: 0.22,
        roughness: 0.42,
      }));
    }

    // Shared Police & Courthouse Materials
    const policeNavyMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x162a47, roughness: 0.46, metalness: 0.22 }));
    const policeSlateMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xdbe2ea, roughness: 0.68 }));
    const precinctFloorMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.52 }));
    const limestoneCourtMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xece4d4, roughness: 0.68 }));
    const mahoganyCourtMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x5c2d1c, roughness: 0.44, metalness: 0.08 }));
    const crimsonVelvetMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x7c1d2b, roughness: 0.72 }));
    const steelBarMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.34, metalness: 0.72 }));
    const stainlessMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xcfd6de, roughness: 0.26, metalness: 0.76 }));
    const labCounterMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.36, metalness: 0.18 }));
    const mirrorGlassMat = keepMat(new THREE.MeshPhysicalMaterial({
      color: 0x0f172a, roughness: 0.06, metalness: 0.85, clearcoat: 1.0, transparent: true, opacity: 0.82,
    }));
    const roadPaintWhiteMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
    const roadPaintYellowMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    const accessibleBlueMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.76 }));
    const evBodyMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.45 }));
    const evGreenMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.45, roughness: 0.35 }));
    const beaconBlueMat = keepMat(new THREE.MeshBasicMaterial({ color: 0x2563eb }));
    const beaconRedMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xdc2626 }));

    const mugshotHeightTex = makeSignTex(256, 512, function (g2, w, h) {
      g2.fillStyle = '#f8fafc';
      g2.fillRect(0, 0, w, h);
      g2.strokeStyle = '#334155';
      g2.fillStyle = '#0f172a';
      g2.font = 'bold 20px monospace';
      g2.textAlign = 'left';
      for (let i = 0; i <= 8; i++) {
        const yPx = 420 - i * 44;
        g2.lineWidth = i % 2 === 0 ? 4 : 2;
        g2.beginPath();
        g2.moveTo(0, yPx);
        g2.lineTo(w, yPx);
        g2.stroke();
        if (i % 2 === 0) g2.fillText((5 + i * 0.25).toFixed(1) + 'ft', 10, yPx - 6);
      }
      g2.textAlign = 'center';
      g2.font = 'bold 22px system-ui, sans-serif';
      g2.fillText('ROYAL POLICE DEPT', w * 0.5, 42);
    });
    const mugshotWallMat = keepMat(new THREE.MeshStandardMaterial({ map: mugshotHeightTex, roughness: 0.55 }));

    const cctvWallTex = makeSignTex(512, 256, function (g2, w, h) {
      g2.fillStyle = '#091426';
      g2.fillRect(0, 0, w, h);
      const feeds = ['CAM 01 · PALACE', 'CAM 02 · BLVD', 'CAM 03 · HOSPITAL', 'CAM 04 · CELLS', 'CAM 05 · COURT', 'RADAR · 999'];
      for (let idx = 0; idx < feeds.length; idx++) {
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        const rx = 12 + col * 164;
        const ry = 12 + row * 120;
        g2.fillStyle = '#0f2847';
        g2.fillRect(rx, ry, 152, 106);
        g2.strokeStyle = idx === 5 ? '#f59e0b' : '#38bdf8';
        g2.lineWidth = 3;
        g2.strokeRect(rx, ry, 152, 106);
        g2.fillStyle = '#7dd3fc';
        g2.font = 'bold 14px monospace';
        g2.fillText(feeds[idx], rx + 10, ry + 24);
        g2.fillStyle = '#22c55e';
        g2.beginPath();
        g2.arc(rx + 136, ry + 18, 5, 0, Math.PI * 2);
        g2.fill();
        // Schematic scan grid
        g2.strokeStyle = 'rgba(56,189,248,0.28)';
        g2.lineWidth = 1;
        g2.strokeRect(rx + 16, ry + 36, 120, 54);
      }
    });
    const cctvWallMat = keepMat(new THREE.MeshBasicMaterial({ map: cctvWallTex }));

    const isaStencMat = keepMat(new THREE.MeshBasicMaterial({
      map: makeSignTex(128, 128, function (g2) {
        g2.fillStyle = '#1d4ed8';
        g2.fillRect(0, 0, 128, 128);
        g2.strokeStyle = '#ffffff';
        g2.lineWidth = 7;
        g2.strokeRect(8, 8, 112, 112);
        g2.fillStyle = '#ffffff';
        g2.beginPath();
        g2.arc(62, 34, 10, 0, Math.PI * 2);
        g2.fill();
        g2.lineWidth = 9;
        g2.lineCap = 'round';
        g2.beginPath();
        g2.moveTo(60, 46);
        g2.lineTo(60, 74);
        g2.lineTo(88, 74);
        g2.lineTo(98, 98);
        g2.stroke();
        g2.beginPath();
        g2.arc(54, 82, 22, 0.35, Math.PI * 1.45);
        g2.stroke();
      }),
    }));

    const xrayScreenMat = keepMat(new THREE.MeshBasicMaterial({
      map: makeSignTex(256, 160, function (g2, w, h) {
        g2.fillStyle = '#071524';
        g2.fillRect(0, 0, w, h);
        g2.strokeStyle = '#38bdf8';
        g2.lineWidth = 3;
        g2.strokeRect(6, 6, w - 12, h - 12);
        g2.fillStyle = '#0ea5e9';
        g2.fillRect(36, 42, 126, 74);
        g2.fillStyle = '#fb923c';
        g2.fillRect(58, 56, 44, 46);
        g2.fillStyle = '#22c55e';
        g2.fillRect(114, 62, 34, 34);
        g2.fillStyle = '#e0f2fe';
        g2.font = 'bold 14px monospace';
        g2.fillText('BAGGAGE X-RAY · CLEAR', 18, 26);
        g2.fillStyle = '#4ade80';
        g2.fillText('NO THREAT DETECTED', 18, 142);
      }),
    }));

    const courtSealMat = keepMat(new THREE.MeshStandardMaterial({
      map: makeSignTex(256, 256, function (g2, w, h) {
        g2.fillStyle = '#2c1e16';
        g2.fillRect(0, 0, w, h);
        g2.strokeStyle = '#eab308';
        g2.lineWidth = 10;
        g2.beginPath();
        g2.arc(w * 0.5, h * 0.5, 108, 0, Math.PI * 2);
        g2.stroke();
        g2.strokeStyle = '#fde68a';
        g2.lineWidth = 3;
        g2.beginPath();
        g2.arc(w * 0.5, h * 0.5, 92, 0, Math.PI * 2);
        g2.stroke();
        g2.fillStyle = '#eab308';
        g2.fillRect(124, 64, 8, 108);
        g2.fillRect(74, 86, 108, 7);
        g2.fillRect(72, 166, 112, 10);
        g2.beginPath(); g2.arc(84, 128, 16, 0, Math.PI); g2.fill();
        g2.beginPath(); g2.arc(172, 128, 16, 0, Math.PI); g2.fill();
        g2.fillStyle = '#fef3c7';
        g2.textAlign = 'center';
        g2.font = 'bold 18px Georgia, serif';
        g2.fillText('ROYAL HIGH COURT', w * 0.5, 42);
        g2.font = 'bold 15px Georgia, serif';
        g2.fillText('LEX ET CORONA', w * 0.5, 224);
      }),
      roughness: 0.36,
      metalness: 0.28,
    }));

    const evidenceScreenMat = keepMat(new THREE.MeshBasicMaterial({
      map: makeSignTex(320, 192, function (g2, w, h) {
        g2.fillStyle = '#0c1b33';
        g2.fillRect(0, 0, w, h);
        g2.strokeStyle = '#eab308';
        g2.lineWidth = 4;
        g2.strokeRect(6, 6, w - 12, h - 12);
        g2.fillStyle = '#fde68a';
        g2.font = 'bold 18px Georgia, serif';
        g2.fillText('EXHIBIT A · DOCKET #104', 18, 32);
        g2.strokeStyle = '#38bdf8';
        g2.lineWidth = 2;
        g2.strokeRect(18, 48, 164, 120);
        g2.fillStyle = '#1e3a5f';
        g2.fillRect(22, 52, 156, 112);
        g2.fillStyle = '#93c5fd';
        g2.font = 'bold 13px monospace';
        g2.fillText('TIMELINE VERIFIED', 194, 72);
        g2.fillText('21:14 CHATEAU GATE', 194, 98);
        g2.fillText('21:28 ROYAL BLVD', 194, 124);
        g2.fillStyle = '#4ade80';
        g2.fillText('SEAL: ADMITTED', 194, 156);
      }),
    }));

    const delibBoardMat = keepMat(new THREE.MeshStandardMaterial({
      map: makeSignTex(320, 192, function (g2, w, h) {
        g2.fillStyle = '#f8fafc';
        g2.fillRect(0, 0, w, h);
        g2.strokeStyle = '#475569';
        g2.lineWidth = 6;
        g2.strokeRect(4, 4, w - 8, h - 8);
        g2.fillStyle = '#0f172a';
        g2.font = 'bold 18px system-ui, sans-serif';
        g2.fillText('JURY DELIBERATION BOARD', 18, 32);
        g2.strokeStyle = '#1d4ed8';
        g2.lineWidth = 2;
        g2.beginPath(); g2.moveTo(18, 44); g2.lineTo(w - 18, 44); g2.stroke();
        g2.fillStyle = '#1e293b';
        g2.font = 'bold 14px monospace';
        g2.fillText('COUNT I  : 12-0 VERDICT', 20, 74);
        g2.fillText('COUNT II : EXHIBIT B MATCH', 20, 102);
        g2.fillStyle = '#b91c1c';
        g2.fillText('PAPARAZZI INJUNCTION: YES', 20, 134);
        g2.fillStyle = '#15803d';
        g2.fillText('STATUS: READY TO SEAL', 20, 166);
      }),
      roughness: 0.52,
    }));

    const crimeMapMat = keepMat(new THREE.MeshBasicMaterial({
      map: makeSignTex(512, 256, function (g2, w, h) {
        g2.fillStyle = '#081b2e';
        g2.fillRect(0, 0, w, h);
        g2.strokeStyle = 'rgba(56,189,248,0.28)';
        g2.lineWidth = 1;
        for (let gx = 32; gx < w; gx += 32) {
          g2.beginPath(); g2.moveTo(gx, 0); g2.lineTo(gx, h); g2.stroke();
        }
        for (let gy = 32; gy < h; gy += 32) {
          g2.beginPath(); g2.moveTo(0, gy); g2.lineTo(w, gy); g2.stroke();
        }
        g2.strokeStyle = '#38bdf8';
        g2.lineWidth = 4;
        g2.beginPath();
        g2.moveTo(28, 132); g2.lineTo(484, 132);
        g2.moveTo(220, 24); g2.lineTo(220, 236);
        g2.moveTo(390, 44); g2.lineTo(390, 224);
        g2.stroke();
        const pins = [
          [110, 132, '#eab308', 'CHATEAU'],
          [220, 56, '#38bdf8', 'PRECINCT 1'],
          [220, 184, '#22c55e', 'PORT QUAY'],
          [390, 108, '#ef4444', 'PAPARAZZI PING'],
          [332, 162, '#f97316', 'MALL UNIT 04'],
        ];
        pins.forEach(function (pn) {
          g2.fillStyle = pn[2];
          g2.beginPath(); g2.arc(pn[0], pn[1], 8, 0, Math.PI * 2); g2.fill();
          g2.fillStyle = '#e2e8f0';
          g2.font = 'bold 12px monospace';
          g2.fillText(pn[3], pn[0] + 12, pn[1] + 4);
        });
        g2.fillStyle = '#fde68a';
        g2.font = 'bold 16px monospace';
        g2.fillText('RIVIERA TACTICAL PATROL GRID · LIVE', 16, 24);
      }),
    }));

    const detentionPanelMat = keepMat(new THREE.MeshBasicMaterial({
      map: makeSignTex(256, 160, function (g2, w, h) {
        g2.fillStyle = '#0f172a';
        g2.fillRect(0, 0, w, h);
        g2.strokeStyle = '#64748b';
        g2.lineWidth = 4;
        g2.strokeRect(4, 4, w - 8, h - 8);
        g2.fillStyle = '#38bdf8';
        g2.font = 'bold 15px monospace';
        g2.fillText('CELL BLOCK CONTROL', 16, 26);
        ['CELL #1 · DOOR BAY A', 'CELL #2 · DOOR BAY B', 'CELL #3 · DOOR BAY C'].forEach(function (lbl, idx) {
          const yy = 48 + idx * 34;
          g2.fillStyle = '#1e293b';
          g2.fillRect(16, yy, 224, 26);
          g2.fillStyle = '#22c55e';
          g2.fillRect(24, yy + 7, 12, 12);
          g2.fillStyle = '#f8fafc';
          g2.font = 'bold 12px monospace';
          g2.fillText(lbl, 44, yy + 17);
        });
      }),
    }));

    const wantedBoardMat = keepMat(new THREE.MeshStandardMaterial({
      map: makeSignTex(256, 192, function (g2, w, h) {
        g2.fillStyle = '#1e3a5f';
        g2.fillRect(0, 0, w, h);
        g2.strokeStyle = '#eab308';
        g2.lineWidth = 5;
        g2.strokeRect(4, 4, w - 8, h - 8);
        g2.fillStyle = '#fef3c7';
        g2.font = 'bold 16px system-ui, sans-serif';
        g2.fillText('ROYAL PUBLIC SAFETY', 26, 28);
        [0, 1, 2].forEach(function (i) {
          const rx = 16 + i * 78;
          g2.fillStyle = '#f8fafc';
          g2.fillRect(rx, 44, 68, 96);
          g2.fillStyle = '#94a3b8';
          g2.fillRect(rx + 12, 54, 44, 48);
          g2.fillStyle = '#dc2626';
          g2.font = 'bold 10px monospace';
          g2.fillText(i === 0 ? 'TRESPASS' : i === 1 ? 'STOLEN GEM' : 'CURFEW', rx + 6, 122);
        });
        g2.fillStyle = '#7dd3fc';
        g2.font = 'bold 12px monospace';
        g2.fillText('CALL 999 · PRECINCT DESK', 28, 170);
      }),
      roughness: 0.55,
    }));

    const caseCorkMat = keepMat(new THREE.MeshStandardMaterial({
      map: makeSignTex(320, 192, function (g2, w, h) {
        g2.fillStyle = '#b48252';
        g2.fillRect(0, 0, w, h);
        g2.strokeStyle = '#5c3a21';
        g2.lineWidth = 8;
        g2.strokeRect(4, 4, w - 8, h - 8);
        const cards = [[24, 24, 72, 60], [126, 30, 82, 58], [228, 22, 68, 64], [54, 108, 92, 56], [190, 104, 96, 60]];
        cards.forEach(function (c) {
          g2.fillStyle = '#f8fafc';
          g2.fillRect(c[0], c[1], c[2], c[3]);
          g2.fillStyle = '#334155';
          g2.fillRect(c[0] + 8, c[1] + 8, c[2] - 16, c[3] - 24);
        });
        g2.strokeStyle = '#dc2626';
        g2.lineWidth = 2.5;
        g2.beginPath();
        g2.moveTo(60, 54); g2.lineTo(166, 58); g2.lineTo(260, 50);
        g2.moveTo(166, 58); g2.lineTo(100, 132); g2.lineTo(234, 130);
        g2.stroke();
      }),
      roughness: 0.78,
    }));

    const upperFloorSlabs = [];
    const stairRamps = [];
    const upperColliderFloors = [];
    const drivableRects = [];
    const parkingBays = [];
    const animatedGates = [];
    const animatedCellDoors = [];
    const zoneBoxes = [];
    const policeBeaconNodes = [];

    function registerJusticeDrivable(minX, maxX, minZ, maxZ) {
      drivableRects.push([Math.min(minX, maxX), Math.max(minX, maxX), Math.min(minZ, maxZ), Math.max(minZ, maxZ)]);
      if (estatesMod && typeof estatesMod.registerDrivableRect === 'function') {
        estatesMod.registerDrivableRect(minX, maxX, minZ, maxZ);
      }
    }

    function registerJusticeBay(bay) {
      parkingBays.push(bay);
      if (estatesMod && typeof estatesMod.registerParkingBay === 'function') {
        estatesMod.registerParkingBay(bay);
      }
    }

    // -----------------------------------------------------------
    // 1. ROYAL JUSTICE ROADWAY, PLAZA WALKWAYS & MOTOR POOL LOT
    // -----------------------------------------------------------
    // Palace West & East Northbound Connectors (x = -44.0 & x = +44.0 from z = -26 north to z = -56.5)
    addStreetStrip(-44.0, -41.25, 4.6, 30.5, false);
    registerJusticeDrivable(-47.0, -41.0, -56.8, -26.0);
    addStreetStrip(44.0, -41.25, 4.6, 30.5, false);
    registerJusticeDrivable(41.0, 47.0, -56.8, -26.0);

    // East-West Royal Justice & Hospital Boulevard (z = -54.0, spanning x = -67.0 .. +44.0)
    addStreetStrip(-11.5, -54.0, 111.0, 5.2, true);
    registerJusticeDrivable(-67.5, 45.0, -57.0, -51.0);

    // Illuminated Overhead Wayfinding Portal Archway at Justice Pkwy & Royal Blvd (x = -12.0, z = -54.0)
    (function buildJusticeGatewayArch() {
      const gwMat = makeBannerMat('ROYAL POLICE HQ & HIGH COURT ↑', 'JUSTICE PARKWAY · TURN NORTH · PRECINCT 1 & COURT', '#0f2342', '#ffffff', '#38bdf8');
      [-15.6, -8.4].forEach(function (px) {
        addPart(townGroup, kit.g.box1, limestoneCourtMat, 0.72, 6.2, 0.72, px, 3.1, -54.0);
        addPart(townGroup, kit.g.sphere1, beaconBlueMat, 0.36, 0.36, 0.36, px, 6.45, -54.0);
        addBox(sharedColliders, px, -54.0, 0.85, 0.85);
      });
      addPart(townGroup, kit.g.box1, policeNavyMat, 8.2, 1.35, 0.56, -12.0, 5.95, -54.0);
      addPart(townGroup, kit.g.box1, gwMat, 7.6, 1.05, 0.62, -12.0, 5.95, -54.0);
    })();

    // North-South Royal Justice Parkway at x = -12.0 joining Royal Blvd (z = -54) North to z = -96
    addStreetStrip(-12.0, -75.0, 4.6, 44.0, false);
    registerJusticeDrivable(-14.8, -9.2, -97.5, -52.5);

    // East-West Royal Justice Plaza Avenue at z = -96.0 (x = -27.5 .. +32.0)
    addStreetStrip(2.25, -96.0, 59.5, 5.2, true);
    registerJusticeDrivable(-28.0, 32.5, -99.2, -93.0);

    // Central Justice Sally-Port & Patrol Drive at x = +0.25 between Courthouse & Police Station (z = -168 .. -96)
    addStreetStrip(0.25, -132.0, 4.6, 72.0, false);
    registerJusticeDrivable(-2.4, 3.0, -168.5, -95.5);

    // Front Civic Plazas & Curb Patrol Pull-Off Aprons (z = -113 .. -98.6)
    addPart(townGroup, kit.g.box1, sidewalkMat, 52.0, 0.08, 14.4, -2.25, 0.04, -105.8);
    // West Courthouse Patrol Pull-Off Apron (x = -25..-18, z = -104..-98.5)
    addPart(townGroup, kit.g.box1, asphaltMat, 7.2, 0.06, 5.2, -21.5, 0.052, -101.2);
    registerJusticeDrivable(-25.4, -17.6, -104.0, -98.0);
    registerJusticeBay({
      id: 'justice_plaza_bay_w',
      label: 'Courthouse Quick-Dispatch Curb Bay',
      lotName: 'Royal Justice Civic Plaza',
      x: -21.5, z: -101.2, yaw: -Math.PI * 0.5,
      accessible: false, reserved: true,
    });
    // East Police HQ Ready-Response Apron (extended North right up to Precinct 1 steps at z = -111.5)
    addPart(townGroup, kit.g.box1, asphaltMat, 11.4, 0.06, 13.4, 15.6, 0.052, -104.7);
    registerJusticeDrivable(9.8, 21.6, -111.6, -98.0);
    registerJusticeBay({
      id: 'police_plaza_bay_e',
      label: 'Police HQ Ready-Response Cruiser Bay',
      lotName: 'Royal Justice Civic Plaza',
      x: 17.5, z: -101.2, yaw: -Math.PI * 0.5,
      accessible: false, reserved: true,
    });

    // North Reserved Royal Police & Judicial Motor Pool Parking Lot (x: -26.5..+23.0, z: -168.0..-143.0)
    (function buildPoliceMotorPoolLot() {
      const lotCx = -1.75;
      const lotCz = -155.5;
      const lotW = 49.5;
      const lotD = 25.0;
      const lotGrp = new THREE.Group();

      addPart(lotGrp, kit.g.box1, sidewalkMat, lotW + 1.4, 0.08, lotD + 1.4, lotCx, 0.04, lotCz);
      addPart(lotGrp, kit.g.box1, asphaltMat, lotW, 0.06, lotD, lotCx, 0.048, lotCz);

      // Perimeter Curbs leaving Center Entry Open around x = +0.25, z = -143.0
      addPart(lotGrp, kit.g.box1, sidewalkMat, lotW + 1.0, 0.24, 0.45, lotCx, 0.12, -168.2);
      addBox(sharedColliders, lotCx, -168.2, lotW + 1.0, 0.55);
      addPart(lotGrp, kit.g.box1, sidewalkMat, 0.45, 0.24, lotD, -26.7, 0.12, lotCz);
      addBox(sharedColliders, -26.7, lotCz, 0.55, lotD);
      addPart(lotGrp, kit.g.box1, sidewalkMat, 0.45, 0.24, lotD, 23.2, 0.12, lotCz);
      addBox(sharedColliders, 23.2, lotCz, 0.55, lotD);
      addPart(lotGrp, kit.g.box1, sidewalkMat, 22.8, 0.24, 0.45, -15.1, 0.12, -142.8);
      addBox(sharedColliders, -15.1, -142.8, 22.8, 0.55);
      addPart(lotGrp, kit.g.box1, sidewalkMat, 19.2, 0.24, 0.45, 13.6, 0.12, -142.8);
      addBox(sharedColliders, 13.6, -142.8, 19.2, 0.55);

      // Overhead Reserved Motor Pool Gantry + Automated Rising Security Barrier Arm
      [-3.1, 3.6].forEach(function (gxOff) {
        addPart(lotGrp, kit.g.cyl1, evBodyMat, 0.18, 4.0, 0.18, 0.25 + gxOff, 2.0, -143.0);
        addBox(sharedColliders, 0.25 + gxOff, -143.0, 0.4, 0.4);
      });
      const gateBanner = makeBannerMat('ROYAL POLICE & JUDICIAL MOTOR POOL', 'PATROL CRUISERS & MAGISTRATES ONLY · BADGE GATE', '#0f2342', '#ffffff', '#facc15');
      addPart(lotGrp, kit.g.box1, gateBanner, 6.9, 1.05, 0.24, 0.25, 4.15, -143.0);

      const kioskX = -2.7;
      const kioskZ = -143.0;
      addPart(lotGrp, kit.g.box1, evBodyMat, 0.48, 1.28, 0.42, kioskX, 0.64, kioskZ);
      const gateLedMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xef4444 }));
      const gateLed = addPart(lotGrp, kit.g.box1, gateLedMat, 0.22, 0.18, 0.44, kioskX, 1.08, kioskZ);
      gateLed.userData.noMerge = true;

      const armPivot = new THREE.Group();
      armPivot.position.set(kioskX + 0.18, 0.96, kioskZ);
      armPivot.userData.noMerge = true;
      const armBar = addPart(armPivot, kit.g.box1, roadPaintYellowMat, 5.5, 0.10, 0.10, 2.75, 0, 0);
      armBar.userData.noMerge = true;
      for (let st = 0.6; st <= 4.8; st += 1.0) {
        const stripe = addPart(armPivot, kit.g.box1, policeNavyMat, 0.42, 0.11, 0.11, st, 0, 0);
        stripe.userData.noMerge = true;
      }
      lotGrp.add(armPivot);
      dynamicNodes.push(armPivot, gateLed);
      animatedGates.push({ arm: armPivot, ledMat: gateLedMat, x: 0.25, z: -143.0, openRatio: 0 });

      registerSpot({
        id: 'justice_motorpool_gate',
        title: 'Police & Court Motor Pool Security Gate',
        floor: 0,
        category: 'town',
        x: kioskX, y: 0.05, z: kioskZ + 1.0, radius: 3.4,
        actions: [{
          id: 'swipe_police_badge_gate',
          label: 'Swipe Royal Police / Judicial Badge',
          hint: 'Raises sally-port motor pool gate (+4 Clout)',
          instant: true,
          onInstant: function (actCtx) {
            const g = actCtx.game || window.CrownGame;
            if (g && g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 4);
            actCtx.toast('Badge verified — Police & Judicial Motor Pool barrier gate raised!');
          },
        }],
      });

      // East Row (Police Patrol Reserved Stalls: x = 18.0, 5 bays) + EV Fast Chargers
      const stallZs = [-148.0, -152.0, -156.0, -160.0, -164.0];
      stallZs.forEach(function (sz, idx) {
        addPart(lotGrp, kit.g.box1, roadPaintYellowMat, 5.2, 0.014, 0.12, 17.8, 0.082, sz - 1.85);
        addPart(lotGrp, kit.g.box1, roadPaintYellowMat, 5.2, 0.014, 0.12, 17.8, 0.082, sz + 1.85);
        addPart(lotGrp, kit.g.box1, sidewalkMat, 0.24, 0.14, 1.8, 20.5, 0.14, sz);
        registerJusticeBay({
          id: 'police_pool_bay_e' + (idx + 1),
          label: 'Police Interceptor Stall P-' + (idx + 1),
          lotName: 'Royal Police & Court Motor Pool',
          x: 17.6, z: sz, yaw: -Math.PI * 0.5,
          accessible: false, reserved: true,
        });

        // West Row (Judicial & Accessible Stalls: x = -21.0, 2 Blue Accessible + 3 Magistrate Reserved)
        const isAcc = idx < 2;
        if (isAcc) {
          addPart(lotGrp, kit.g.box1, accessibleBlueMat, 5.0, 0.015, 2.7, -21.0, 0.082, sz);
          addPart(lotGrp, kit.g.box1, isaStencMat, 1.2, 0.018, 1.2, -21.0, 0.085, sz);
        }
        addPart(lotGrp, kit.g.box1, isAcc ? roadPaintWhiteMat : roadPaintYellowMat, 5.2, 0.014, 0.12, -21.0, 0.082, sz - 1.85);
        addPart(lotGrp, kit.g.box1, isAcc ? roadPaintWhiteMat : roadPaintYellowMat, 5.2, 0.014, 0.12, -21.0, 0.082, sz + 1.85);
        addPart(lotGrp, kit.g.box1, sidewalkMat, 0.24, 0.14, 1.8, -23.7, 0.14, sz);
        registerJusticeBay({
          id: 'court_pool_bay_w' + (idx + 1),
          label: isAcc ? ('Court Accessible Van Bay A-' + (idx + 1)) : ('Magistrate Reserved Bay J-' + (idx - 1)),
          lotName: 'Royal Police & Court Motor Pool',
          x: -20.8, z: sz, yaw: Math.PI * 0.5,
          accessible: isAcc, reserved: !isAcc,
        });
      });

      // Police Interceptor EV Fast Chargers along North Curb
      [14.5, 20.0].forEach(function (ex, ei) {
        addPart(lotGrp, kit.g.box1, evBodyMat, 0.5, 1.45, 0.32, ex, 0.72, -167.2);
        addPart(lotGrp, kit.g.box1, evGreenMat, 0.32, 0.22, 0.34, ex, 1.12, -167.2);
        registerSpot({
          id: 'police_ev_charger_' + (ei + 1),
          title: 'Police Cruiser EV Rapid Charger #' + (ei + 1),
          floor: 0, category: 'town', x: ex, y: 0.06, z: -166.0, radius: 2.8,
          actions: [{
            id: 'charge_police_ev_' + ei,
            label: 'Fast-Charge Police Interceptor Fleet EV',
            hint: '+4 Clout · Fleet ready for rapid dispatch',
            instant: true,
            onInstant: function (actCtx) {
              const g = actCtx.game || window.CrownGame;
              if (g && g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 4);
              actCtx.toast('Connected Police Cruiser to High-Output Precinct Charger!');
            },
          }],
        });
      });

      townGroup.add(lotGrp);
      registerJusticeDrivable(-25.8, 22.4, -167.5, -143.0);
      zoneBoxes.push({ minX: -27, maxX: 23.5, minZ: -169, maxZ: -142.5, label: 'Royal Police & Judicial Motor Pool' });
    })();

    // -----------------------------------------------------------
    // 2. ROYAL HIGH COURTHOUSE (x = -28..-4, z = -139..-113; cx = -16, cz = -126)
    //    Neo-Classical Marble Portico, Security Arch, Grand Courtroom, Jury Box, Judge's Bench,
    //    Witness Stand, 2F Gallery Mezzanine, Chief Justice Chambers & Law Library
    // -----------------------------------------------------------
    (function buildRoyalCourthouse() {
      const cx = -16.0;
      const cz = -126.0;
      const w = 24.0;
      const d = 26.0;
      const xL = cx - w * 0.5; // -28.0
      const xR = cx + w * 0.5; // -4.0
      const zN = cz - d * 0.5; // -139.0
      const zS = cz + d * 0.5; // -113.0
      const y1 = 0.24;
      const y2 = 4.64;
      const wallH1 = 4.4;
      const wallH2 = 3.9;
      const roofBaseY = y2 + wallH2;

      // Travertine Plinth & Smooth Entry Ramp Steps (South Portico)
      addPart(townGroup, kit.g.box1, limestoneCourtMat, w + 1.2, 0.24, d + 1.2, cx, 0.12, cz);
      addPart(townGroup, kit.g.box1, whiteMarbleMat, w, 0.06, d, cx, 0.21, cz);
      addPart(townGroup, kit.g.box1, limestoneCourtMat, 11.4, 0.16, 4.4, cx, 0.08, zS + 2.2);
      addPart(townGroup, kit.g.box1, whiteMarbleMat, 10.6, 0.20, 2.2, cx, 0.10, zS + 1.1);
      walkableFloors.push({ minX: xL, maxX: xR, minZ: zN, maxZ: zS, y: y1 });
      walkableFloors.push({ minX: cx - 5.7, maxX: cx + 5.7, minZ: zS, maxZ: zS + 4.4, y: 0.18 });

      // 6 Fluted Neo-Classical Portico Columns + Pediment Sign along South Front (z = -109.4)
      [-21.2, -19.0, -17.6, -14.4, -13.0, -10.8].forEach(function (colX) {
        addPart(townGroup, kit.g.cyl1, whiteMarbleMat, 0.62, 4.8, 0.62, colX, 2.6, zS + 3.4);
        addPart(townGroup, kit.g.box1, limestoneCourtMat, 0.88, 0.34, 0.88, colX, 5.15, zS + 3.4);
        addBox(sharedColliders, colX, zS + 3.4, 0.72, 0.72);
      });
      const courtBanner = makeBannerMat('ROYAL HIGH COURTHOUSE', 'SUPREME HALL OF JUSTICE · LEX ET CORONA', '#2c1e16', '#fdf8ee', '#eab308');
      addPart(townGroup, kit.g.box1, limestoneCourtMat, 12.6, 0.9, 1.4, cx, 5.75, zS + 3.2);
      addPart(townGroup, kit.g.box1, courtBanner, 10.2, 1.1, 0.24, cx, 5.95, zS + 4.02);

      // Exterior Pierced Walls + Cutaway Hierarchy
      const w1N = new THREE.Group();
      const w1S = new THREE.Group();
      const w1E = new THREE.Group();
      const w1W = new THREE.Group();
      const upperGrp = new THREE.Group();
      const u2N = new THREE.Group();
      const u2S = new THREE.Group();
      const u2E = new THREE.Group();
      const u2W = new THREE.Group();
      upperGrp.add(u2N, u2S, u2E, u2W);
      const roofGrp = new THREE.Group();
      townGroup.add(w1N, w1S, w1E, w1W, upperGrp, roofGrp);

      buildPiercedWallX({
        sillGrp: townGroup, wallGrp: w1N, colList: sharedColliders, yBase: 0, wallH: wallH1, sillH: 0.55,
        coord: zN, minSpan: xL, maxSpan: xR, thick: 0.32, wallMat: limestoneCourtMat,
        gaps: [{ type: 'window', center: cx - 6.0, w: 4.4, bottom: 0.65, top: 3.3 }, { type: 'window', center: cx + 5.0, w: 4.4, bottom: 0.65, top: 3.3 }],
      });
      buildPiercedWallX({
        sillGrp: townGroup, wallGrp: w1S, colList: sharedColliders, yBase: 0, wallH: wallH1, sillH: 0.55,
        coord: zS, minSpan: xL, maxSpan: xR, thick: 0.32, wallMat: limestoneCourtMat,
        gaps: [{ type: 'window', center: cx - 7.5, w: 4.2, bottom: 0.65, top: 3.3 }, { type: 'door', center: cx, w: 3.4, top: 3.45 }, { type: 'window', center: cx + 7.5, w: 4.2, bottom: 0.65, top: 3.3 }],
      });
      buildPiercedWallZ({
        sillGrp: townGroup, wallGrp: w1W, colList: sharedColliders, yBase: 0, wallH: wallH1, sillH: 0.55,
        coord: xL, minSpan: zN, maxSpan: zS, thick: 0.32, wallMat: limestoneCourtMat,
        gaps: [{ type: 'window', center: cz - 6.0, w: 5.0, bottom: 0.65, top: 3.3 }, { type: 'window', center: cz + 5.5, w: 5.0, bottom: 0.65, top: 3.3 }],
      });
      buildPiercedWallZ({
        sillGrp: townGroup, wallGrp: w1E, colList: sharedColliders, yBase: 0, wallH: wallH1, sillH: 0.55,
        coord: xR, minSpan: zN, maxSpan: zS, thick: 0.32, wallMat: limestoneCourtMat,
        gaps: [{ type: 'window', center: cz - 6.5, w: 4.0, bottom: 0.65, top: 3.3 }, { type: 'door', center: cz, w: 2.6, top: 3.2 }, { type: 'window', center: cz + 6.5, w: 4.0, bottom: 0.65, top: 3.3 }],
      });

      // Swinging Gilded Courthouse Doors (South Public Entry + East Detainee Transfer Entry)
      if (typeof kit.buildHingedDoors === 'function') {
        [
          { id: 'door_courthouse_south', x: cx, z: zS, rot: 0, title: 'Courthouse Grand Doors', w: 3.3 },
          { id: 'door_courthouse_east', x: xR, z: cz, rot: Math.PI * 0.5, title: 'Courthouse Sally-Port Transfer Door', w: 2.5 },
        ].forEach(function (dc) {
          const dObj = kit.buildHingedDoors({
            width: dc.w, height: 3.15, count: 2, frameMat: goldMat, leafColor: 0x4b2416,
            handleMat: goldMat, glassMat: glassMat, filigree: true,
          });
          dObj.group.position.set(dc.x, y1, dc.z);
          dObj.group.rotation.y = dc.rot;
          townGroup.add(dObj.group);
          dObj.group.userData.noMerge = true;
          dObj.group.userData.noFreeze = true;
          dynamicNodes.push(dObj.group);
          tagInteractable(dObj.leftPivot, dc.id);
          if (dObj.rightPivot) tagInteractable(dObj.rightPivot, dc.id);
          townDoors.push({ id: dc.id, title: dc.title, x: dc.x, y: y1, z: dc.z, radius: 4.5, doors: dObj, openRatio: 0, manualOpen: false });
        });
      }

      // 2F Slab (open stairwell at x = -7.6 .. -4.2, z = -125.0 .. -114.2) + Gallery Floor
      const col2 = [];
      upperColliderFloors.push({ minY: 2.8, maxY: 8.8, minX: xL - 0.6, maxX: xR + 0.6, minZ: zN - 0.6, maxZ: zS + 0.6, colliders: col2 });
      addPart(upperGrp, kit.g.box1, parquetMat, 20.4, 0.24, d, cx - 1.8, y2 - 0.12, cz); // West 20.4m (-28..-7.6)
      addPart(upperGrp, kit.g.box1, parquetMat, 3.6, 0.24, 14.0, xR - 1.8, y2 - 0.12, -132.0); // North-East of stairwell (-139..-125)
      upperFloorSlabs.push({ minX: xL, maxX: xR - 3.6, minZ: zN, maxZ: zS, y: y2, minY: 2.8 });
      upperFloorSlabs.push({ minX: xR - 3.6, maxX: xR, minZ: zN, maxZ: -125.0, y: y2, minY: 2.8 });

      // Interior Courthouse Grand Staircase (x = -5.9, climbing South z = -114.8 -> North z = -124.2)
      for (let st = 0; st < 14; st++) {
        const sy = y1 + ((st + 0.5) / 14) * (y2 - y1);
        const sz = -114.8 - ((st + 0.5) / 14) * 9.4;
        addPart(townGroup, kit.g.box1, whiteMarbleMat, 2.8, 0.24, 0.72, -5.9, sy, sz);
      }
      addPart(townGroup, kit.g.box1, goldMat, 0.08, 0.9, 9.6, -7.45, y1 + 2.5, -119.5, -0.43, 0, 0);
      stairRamps.push({ minX: -7.5, maxX: -4.2, minZ: -124.4, maxZ: -114.6, axis: 'z', fromCoord: -114.8, toCoord: -124.2, y0: y1, y1: y2 });

      // 2F Pierced Exterior Walls & Neo-Classical Dome Roof
      buildPiercedWallX({ sillGrp: upperGrp, wallGrp: u2N, colList: col2, yBase: y2, wallH: wallH2, sillH: 0.55, coord: zN, minSpan: xL, maxSpan: xR, thick: 0.28, wallMat: limestoneCourtMat, gaps: [{ type: 'window', center: cx - 6.0, w: 4.5, bottom: 0.5, top: 3.1 }, { type: 'window', center: cx + 5.0, w: 4.5, bottom: 0.5, top: 3.1 }] });
      buildPiercedWallX({ sillGrp: upperGrp, wallGrp: u2S, colList: col2, yBase: y2, wallH: wallH2, sillH: 0.55, coord: zS, minSpan: xL, maxSpan: xR, thick: 0.28, wallMat: limestoneCourtMat, gaps: [{ type: 'window', center: cx - 6.5, w: 4.5, bottom: 0.5, top: 3.1 }, { type: 'window', center: cx + 5.5, w: 4.5, bottom: 0.5, top: 3.1 }] });
      buildPiercedWallZ({ sillGrp: upperGrp, wallGrp: u2W, colList: col2, yBase: y2, wallH: wallH2, sillH: 0.55, coord: xL, minSpan: zN, maxSpan: zS, thick: 0.28, wallMat: limestoneCourtMat, gaps: [{ type: 'window', center: cz - 5.5, w: 5.0, bottom: 0.5, top: 3.1 }, { type: 'window', center: cz + 5.5, w: 5.0, bottom: 0.5, top: 3.1 }] });
      buildPiercedWallZ({ sillGrp: upperGrp, wallGrp: u2E, colList: col2, yBase: y2, wallH: wallH2, sillH: 0.55, coord: xR, minSpan: zN, maxSpan: zS, thick: 0.28, wallMat: limestoneCourtMat, gaps: [{ type: 'window', center: cz - 5.5, w: 5.0, bottom: 0.5, top: 3.1 }, { type: 'window', center: cz + 5.5, w: 5.0, bottom: 0.5, top: 3.1 }] });

      // Neo-Classical Pediment & Golden Dome Cupola on roofGrp (Auto-lifts on enter!)
      addPart(roofGrp, kit.g.box1, slateRoofMat, w + 1.0, 0.36, d + 1.0, cx, roofBaseY + 0.18, cz);
      addPart(roofGrp, kit.g.box1, limestoneCourtMat, w + 1.4, 0.22, d + 1.4, cx, roofBaseY + 0.44, cz);
      const courtRoofGable = kit.buildGableRoof(w + 0.2, d * 0.72, 2.5, slateRoofMat, limestoneCourtMat, { chimney: false, dormer: true, cupola: false });
      courtRoofGable.position.set(cx, roofBaseY + 0.36, cz);
      roofGrp.add(courtRoofGable);
      const domeBase = new THREE.Mesh(keepGeo(new THREE.CylinderGeometry(3.4, 3.8, 1.8, 20)), limestoneCourtMat);
      domeBase.position.set(cx, roofBaseY + 1.8, cz);
      const domeCap = new THREE.Mesh(keepGeo(new THREE.SphereGeometry(3.35, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.52)), goldMat);
      domeCap.position.set(cx, roofBaseY + 2.65, cz);
      const finial = addPart(roofGrp, kit.g.cyl1, goldMat, 0.18, 2.0, 0.18, cx, roofBaseY + 6.4, cz);
      finial.castShadow = false;
      roofGrp.add(domeBase, domeCap);

      cutaways.push({
        minX: xL - 0.7, maxX: xR + 0.7, minZ: zN - 0.7, maxZ: zS + 0.7,
        cx: cx, cz: cz,
        roofGrp: roofGrp, upperGrp: upperGrp,
        wallN: w1N, wallS: w1S, wallE: w1E, wallW: w1W,
        upperWalls: { wallN: u2N, wallS: u2S, wallE: u2E, wallW: u2W },
        y2Thresh: 2.8,
      });

      // --- COURTHOUSE 1F ROOM PARTITIONS & FURNISHINGS ---
      // South Lobby Partition (z = -119.5, wide 3.6m courtroom entry at x = -17.5)
      addWallX(townGroup, sharedColliders, 0, 4.1, -119.5, xL + 0.2, xR - 3.6, -17.5, 3.6, 0.22, mahoganyCourtMat);
      // East Stair Corridor Wall (x = -7.6, gaps at z = -126 transfer & z = -116.2 lobby)
      addWallZ(townGroup, sharedColliders, 0, 4.1, -7.6, zN + 0.2, -119.5, -126.0, 2.2, 0.22, limestoneCourtMat);
      // North Restrooms Wall (z = -133.0, entrances at -23.0 and -12.0) + center divider
      addWallX(townGroup, sharedColliders, 0, 3.9, -133.0, xL + 0.2, -17.5, -23.0, 1.5, 0.20, limestoneCourtMat);
      addWallX(townGroup, sharedColliders, 0, 3.9, -133.0, -17.5, -7.6, -12.0, 1.5, 0.20, limestoneCourtMat);
      addWallZ(townGroup, sharedColliders, 0, 3.9, -17.5, zN + 0.2, -133.0, null, 0, 0.20, limestoneCourtMat);

      // 2 Equipped Courthouse Washrooms (NW & NE back corners)
      placeToilet(townGroup, sharedColliders, { id: 'court_wc_w', title: 'Courthouse West Washroom', floor: 0, rustic: false, x: -26.2, y: y1, z: -137.2, yaw: Math.PI * 0.5 });
      placeVanitySink(townGroup, sharedColliders, { id: 'court_sink_w', title: 'Courthouse West Vanity', floor: 0, rustic: false, x: -19.5, y: y1, z: -137.4, yaw: 0 });
      placeToilet(townGroup, sharedColliders, { id: 'court_wc_e', title: 'Courthouse East Washroom', floor: 0, rustic: false, x: -9.2, y: y1, z: -137.2, yaw: -Math.PI * 0.5 });
      placeVanitySink(townGroup, sharedColliders, { id: 'court_sink_e', title: 'Courthouse East Vanity', floor: 0, rustic: false, x: -15.6, y: y1, z: -137.4, yaw: 0 });

      // Grand Foyer Security Metal Detector Arch + Velvet Stanchions + X-Ray Baggage Conveyor + Clerk Counter
      [-17.7, -14.3].forEach(function (sx) {
        addPart(townGroup, kit.g.cyl1, goldMat, 0.14, 0.96, 0.14, sx, y1 + 0.48, -114.2);
        addPart(townGroup, kit.g.cyl1, goldMat, 0.14, 0.96, 0.14, sx, y1 + 0.48, -117.0);
        addPart(townGroup, kit.g.box1, crimsonVelvetMat, 0.06, 0.06, 2.75, sx, y1 + 0.86, -115.6);
      });
      addPart(townGroup, kit.g.box1, steelBarMat, 0.24, 2.38, 0.56, -17.15, y1 + 1.19, -115.6);
      addPart(townGroup, kit.g.box1, steelBarMat, 0.24, 2.38, 0.56, -14.85, y1 + 1.19, -115.6);
      addPart(townGroup, kit.g.box1, steelBarMat, 2.58, 0.26, 0.56, -16.0, y1 + 2.44, -115.6);
      addPart(townGroup, kit.g.box1, evGreenMat, 0.42, 0.14, 0.59, -16.0, y1 + 2.44, -115.6);
      addBox(sharedColliders, -17.15, -115.6, 0.34, 0.65);
      addBox(sharedColliders, -14.85, -115.6, 0.34, 0.65);

      // Motorized X-Ray Baggage Conveyor Tunnel (x = -13.1, z = -115.6) + Dual X-Ray Monitors
      addPart(townGroup, kit.g.box1, stainlessMat, 1.05, 0.72, 2.85, -13.1, y1 + 0.36, -115.6); // Roller Conveyor Base
      addPart(townGroup, kit.g.box1, labCounterMat, 1.08, 0.78, 1.32, -13.1, y1 + 1.10, -115.6); // Shielded Tunnel Hood
      addPart(townGroup, kit.g.box1, evBodyMat, 0.92, 0.62, 0.06, -13.1, y1 + 1.05, -114.92); // Lead Flap South
      addPart(townGroup, kit.g.box1, evBodyMat, 0.92, 0.62, 0.06, -13.1, y1 + 1.05, -116.28); // Lead Flap North
      addPart(townGroup, kit.g.box1, xrayScreenMat, 0.08, 0.42, 0.62, -12.55, y1 + 1.35, -116.1); // Contraband Monitor
      addPart(townGroup, kit.g.box1, xrayScreenMat, 0.08, 0.42, 0.62, -12.55, y1 + 1.35, -115.1);
      addPart(townGroup, kit.g.box1, wantedBoardMat, 0.12, 1.15, 1.6, -27.4, y1 + 1.85, -116.2); // Royal Court Docket Board
      addBox(sharedColliders, -13.1, -115.6, 1.15, 2.9);

      registerSpot({
        id: 'court_security_scanner',
        title: 'Courthouse Metal Detector & X-Ray Conveyor',
        floor: 0, category: 'town', x: -16.0, y: y1, z: -115.6, radius: 3.2,
        actions: [{
          id: 'pass_court_security',
          label: 'Scan Bags Through X-Ray & Walk Screening Arch',
          hint: 'Cleared for High Court gallery (+4 Poise)',
          instant: true,
          onInstant: function (actCtx) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 4 });
            actCtx.toast('Green Light & Clear X-Ray! Royal Court Security screening cleared.');
          },
        }],
      });

      // Docket Clerk Counter (West Foyer)
      const clerkDesk = kit.buildCashierCounter('court_clerk_desk');
      clerkDesk.position.set(-24.2, y1, -116.2);
      clerkDesk.rotation.y = Math.PI * 0.5;
      townGroup.add(clerkDesk);
      addBox(sharedColliders, -24.2, -116.2, 1.0, 2.4);
      registerSpot({
        id: 'court_clerk_counter',
        title: 'High Court Clerk & Docket Filing Desk',
        floor: 0, category: 'town', x: -22.6, y: y1, z: -116.2, radius: 3.0,
        actions: [
          {
            id: 'court_file_motion',
            label: 'File Motion to Expunge Royal Scandal (₡220)',
            hint: 'Reduces Scandal by -22% & adds +6 Clout',
            instant: true,
            onInstant: function (actCtx) {
              const g = actCtx.game || window.CrownGame;
              if (!g || (g.money || 0) < 220) {
                actCtx.toast('Need ₡220 filing fee to clear a scandal record at High Court.');
                return;
              }
              g.money -= 220;
              if (g.reputation) {
                g.reputation.scandal = Math.max(0, (g.reputation.scandal || 0) - 22);
                g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 6);
              }
              if (recordDispatchGossip) recordDispatchGossip(actCtx, 'High Court sealed a scandalous royal rumor after an urgent docket filing!', 4, 0);
              actCtx.toast('Motion granted! Court Clerk sealed your record (-22% Scandal, +6 Clout).');
            },
          },
          {
            id: 'court_check_docket',
            label: 'Inspect Today’s High Court Trial Docket',
            hint: '+4 Poise & Career XP',
            careerTask: 'docket_clerk',
            instant: true,
            onInstant: function (actCtx) {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 6 });
              actCtx.toast('Docket checked: Case #104 — Crown Treasury vs. Riviera Paparazzi Guild.');
            },
          },
        ],
      });

      // --- MAIN CEREMONIAL COURTROOM (x: -27.5..-7.8, z: -132.8..-119.8) ---
      // Crimson center aisle carpet runner, chandelier & dual evidence projection screens
      addPart(townGroup, kit.g.box1, crimsonVelvetMat, 2.2, 0.02, 10.6, -17.5, y1 + 0.015, -125.2);
      addPart(townGroup, kit.g.cyl1, goldMat, 1.8, 0.14, 1.8, -17.5, y1 + 3.85, -125.5); // Courtroom Chandelier Ring
      addPart(townGroup, kit.g.cyl1, goldMat, 0.10, 0.55, 0.10, -17.5, y1 + 4.15, -125.5);
      [-23.6, -10.8].forEach(function (evx) {
        addPart(townGroup, kit.g.box1, evBodyMat, 2.9, 1.75, 0.12, evx, y1 + 2.35, -132.68);
        addPart(townGroup, kit.g.box1, evidenceScreenMat, 2.7, 1.55, 0.15, evx, y1 + 2.35, -132.64);
      });

      // Elevated Judge's Bench Platform (x = -17.5, z = -131.0, height 0.5)
      addPart(townGroup, kit.g.box1, mahoganyCourtMat, 6.4, 0.50, 2.6, -17.5, y1 + 0.25, -131.0);
      addPart(townGroup, kit.g.box1, mahoganyCourtMat, 4.6, 1.05, 0.72, -17.5, y1 + 1.02, -130.0); // Bench Desk front
      addPart(townGroup, kit.g.cyl1, courtSealMat, 1.55, 0.14, 1.55, -17.5, y1 + 2.55, -132.55, Math.PI * 0.5, 0, 0); // Royal High Court Seal
      addPart(townGroup, kit.g.box1, crimsonVelvetMat, 0.85, 1.35, 0.75, -17.5, y1 + 1.18, -131.3); // Chief Justice Throne
      // Flanking Royal Standard & Guard Flags behind Bench
      [-20.4, -14.6].forEach(function (fx, fi) {
        addPart(townGroup, kit.g.cyl1, goldMat, 0.08, 2.6, 0.08, fx, y1 + 1.8, -132.0);
        addPart(townGroup, kit.g.box1, fi === 0 ? crimsonVelvetMat : policeNavyMat, 0.65, 1.35, 0.12, fx, y1 + 2.2, -131.95);
      });
      // Scales of Justice, Judicial Monitors, Banker's Lamp, Law Tome & Gavel
      addPart(townGroup, kit.g.cyl1, goldMat, 0.14, 0.42, 0.14, -18.5, y1 + 1.72, -130.0);
      addPart(townGroup, kit.g.box1, goldMat, 0.52, 0.04, 0.04, -18.5, y1 + 1.92, -130.0);
      addPart(townGroup, kit.g.box1, labCounterMat, 0.52, 0.36, 0.06, -16.4, y1 + 1.72, -130.0);
      addPart(townGroup, kit.g.cyl1, evGreenMat, 0.24, 0.16, 0.24, -19.2, y1 + 1.78, -130.0);
      addPart(townGroup, kit.g.cyl1, goldMat, 0.32, 0.06, 0.32, -17.1, y1 + 1.56, -129.9);
      addPart(townGroup, kit.g.cyl1, mahoganyCourtMat, 0.10, 0.28, 0.10, -17.1, y1 + 1.66, -129.9, 0, 0, Math.PI * 0.45);
      addBox(sharedColliders, -17.5, -131.0, 6.4, 2.6);

      // Court Clerk Desk (East of Judge Bench: x = -13.6, z = -130.8) & Court Reporter Stenographer Desk (x = -14.5, z = -128.5)
      addPart(townGroup, kit.g.box1, mahoganyCourtMat, 1.35, 0.92, 0.85, -13.6, y1 + 0.46, -130.8);
      addPart(townGroup, kit.g.box1, labCounterMat, 0.52, 0.34, 0.06, -13.6, y1 + 1.09, -130.7);
      addPart(townGroup, kit.g.box1, crimsonVelvetMat, 0.48, 0.44, 0.48, -13.6, y1 + 0.22, -131.5);
      addBox(sharedColliders, -13.6, -130.8, 1.4, 1.0);

      addPart(townGroup, kit.g.cyl1, steelBarMat, 0.12, 0.72, 0.12, -14.6, y1 + 0.36, -128.6);
      addPart(townGroup, kit.g.box1, evBodyMat, 0.36, 0.08, 0.26, -14.6, y1 + 0.74, -128.6); // Stenotype machine
      addPart(townGroup, kit.g.box1, stainlessMat, 0.44, 0.44, 0.44, -14.6, y1 + 0.22, -129.2);

      registerSpot({
        id: 'court_judge_bench',
        title: 'Chief Magistrate Judge’s Bench & Gavel',
        floor: 0, category: 'town', shortcut: true, x: -17.5, y: y1, z: -129.0, radius: 3.4,
        actions: [
          {
            id: 'preside_deliver_verdict',
            label: 'Preside Over High Court & Strike Royal Gavel (+₡320 / +10 Clout)',
            hint: 'Deliver landmark ruling & restore order (+10 Clout, +₡320)',
            careerTask: 'preside_verdict',
            instant: true,
            onInstant: function (actCtx) {
              const g = actCtx.game || window.CrownGame;
              if (g) {
                g.money = (g.money || 0) + 320;
                if (g.reputation) {
                  g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 10);
                  g.reputation.scandal = Math.max(0, (g.reputation.scandal || 0) - 8);
                }
              }
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 18, fun: 12 });
              if (recordDispatchGossip) recordDispatchGossip(actCtx, 'Order in the High Court! Gavel struck on a landmark verdict (+₡320 & +10 Clout)!', 8, -5);
              if (window.CrownDynasty && typeof window.CrownDynasty.recordMilestone === 'function') {
                window.CrownDynasty.recordMilestone('presidedJustice', g);
              }
              actCtx.toast('ORDER IN THE COURT! Gavel struck — verdict entered (+₡320, +10 Clout)!');
            },
          },
          {
            id: 'sit_judge_bench',
            label: 'Take Seat Behind High Court Bench',
            hint: '+10 Poise/s reviewing appellate briefs',
            pose: 'sit',
            anchor: { x: -17.5, y: y1 + 0.50, z: -131.1, yaw: 0, rigOffsetY: -0.44, floorY: y1 + 0.50, exitX: -17.5, exitZ: -129.0, exitYaw: 0 },
            rates: { composure: 10, fun: 5 },
            statusText: 'Presiding with judicial poise at the Royal High Court bench...',
          },
        ],
      });

      // Sworn Witness Stand w/ Brass Rail, Oath Law Tome & Evidence Monitor (x = -22.2, z = -130.0)
      addPart(townGroup, kit.g.box1, mahoganyCourtMat, 1.6, 0.25, 1.6, -22.2, y1 + 0.13, -130.0);
      addPart(townGroup, kit.g.box1, mahoganyCourtMat, 1.6, 0.92, 0.16, -22.2, y1 + 0.70, -129.25);
      addPart(townGroup, kit.g.box1, goldMat, 1.64, 0.06, 0.08, -22.2, y1 + 1.18, -129.25);
      addPart(townGroup, kit.g.box1, crimsonVelvetMat, 0.58, 0.65, 0.56, -22.2, y1 + 0.56, -130.1);
      addPart(townGroup, kit.g.box1, crimsonVelvetMat, 0.34, 0.08, 0.26, -21.7, y1 + 1.20, -129.3); // Royal Oath Tome
      addPart(townGroup, kit.g.box1, labCounterMat, 0.42, 0.28, 0.05, -22.6, y1 + 1.32, -129.3); // Witness Monitor
      addBox(sharedColliders, -22.2, -130.0, 1.65, 1.65);
      registerSpot({
        id: 'court_witness_stand',
        title: 'Sworn Witness Stand',
        floor: 0, category: 'town', x: -22.2, y: y1, z: -128.4, radius: 2.8,
        actions: [{
          id: 'give_sworn_testimony',
          label: 'Give Sworn Testimony on the Witness Stand',
          hint: '+10 Poise/s & clears rumors (-6 Scandal)',
          pose: 'sit',
          anchor: { x: -22.2, y: y1 + 0.25, z: -130.0, yaw: 0, rigOffsetY: -0.42, floorY: y1 + 0.25, exitX: -22.2, exitZ: -128.4, exitYaw: 0 },
          rates: { composure: 10, fun: 4 },
          statusText: 'Delivering calm sworn testimony before the High Court...',
        }],
      });

      // Central Attorney Evidence Lectern / Podium (x = -17.5, z = -127.6)
      addPart(townGroup, kit.g.box1, mahoganyCourtMat, 0.68, 1.18, 0.54, -17.5, y1 + 0.59, -127.6);
      addPart(townGroup, kit.g.box1, goldMat, 0.72, 0.06, 0.58, -17.5, y1 + 1.20, -127.6);
      addPart(townGroup, kit.g.cyl1, steelBarMat, 0.04, 0.28, 0.04, -17.3, y1 + 1.34, -127.7); // Gooseneck Mic
      addBox(sharedColliders, -17.5, -127.6, 0.74, 0.60);
      registerSpot({
        id: 'court_attorney_podium',
        title: 'Courtroom Well Evidence Lectern',
        floor: 0, category: 'town', x: -17.5, y: y1, z: -126.4, radius: 2.5,
        actions: [{
          id: 'present_court_exhibit',
          label: 'Present Sealed Exhibit at Attorney Lectern (+₡190)',
          hint: 'Projects Evidence onto Court Screens (+6 Clout)',
          careerTask: 'argue_case',
          instant: true,
          onInstant: function (actCtx) {
            const g = actCtx.game || window.CrownGame;
            if (g) {
              g.money = (g.money || 0) + 190;
              if (g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 6);
            }
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 10, fun: 6 });
            actCtx.toast('Exhibit A projected across High Court screens — compelling case (+₡190)!');
          },
        }],
      });

      // Dressed Prosecution & Defense Counsel Tables w/ Twin Monitors, Mics, Law Books & Armchairs (z = -126.0)
      [
        { id: 'court_prosecution_tbl', title: 'Crown Prosecution Table', x: -20.8, task: 'argue_case', roleLabel: 'Argue Prosecution Case for the Crown (+₡180 / +Clout)' },
        { id: 'court_defense_tbl', title: 'Defense Counsel Table', x: -14.2, task: 'argue_case', roleLabel: 'Deliver Passionate Defense Summation (+₡180 / -Scandal)' },
      ].forEach(function (tbl) {
        addPart(townGroup, kit.g.box1, mahoganyCourtMat, 2.6, 0.76, 1.05, tbl.x, y1 + 0.38, -126.0);
        [-0.65, 0.65].forEach(function (cxOff) {
          addPart(townGroup, kit.g.box1, crimsonVelvetMat, 0.54, 0.44, 0.52, tbl.x + cxOff, y1 + 0.22, -125.0);
          addPart(townGroup, kit.g.box1, crimsonVelvetMat, 0.54, 0.52, 0.14, tbl.x + cxOff, y1 + 0.66, -124.78);
          addPart(townGroup, kit.g.box1, labCounterMat, 0.46, 0.28, 0.05, tbl.x + cxOff, y1 + 0.90, -126.1); // Dual Counsel Monitors
        });
        addPart(townGroup, kit.g.box1, crimsonVelvetMat, 0.34, 0.14, 0.26, tbl.x, y1 + 0.83, -126.0); // Law Brief Stack
        addPart(townGroup, kit.g.cyl1, evGreenMat, 0.20, 0.14, 0.20, tbl.x + 1.02, y1 + 0.96, -126.1); // Brass Banker Lamp
        addBox(sharedColliders, tbl.x, -126.0, 2.7, 1.5);
        registerSpot({
          id: tbl.id, title: tbl.title, floor: 0, category: 'town', x: tbl.x, y: y1, z: -124.6, radius: 2.8,
          actions: [{
            id: tbl.id + '_act', label: tbl.roleLabel, hint: '+180 Crowns · +6 Clout · -8 Scandal',
            careerTask: tbl.task, instant: true,
            onInstant: function (actCtx) {
              const g = actCtx.game || window.CrownGame;
              if (g) {
                g.money = (g.money || 0) + 180;
                if (g.reputation) {
                  g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 6);
                  g.reputation.scandal = Math.max(0, (g.reputation.scandal || 0) - 8);
                }
              }
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 12, fun: 8 });
              actCtx.toast('Closing arguments swayed the courtroom! (+₡180, +6 Clout)');
            },
          }],
        });
      });

      // 12-Seat Individual Armchair Tiered Jury Box (West Wall: x = -26.0, z = -126.4)
      addPart(townGroup, kit.g.box1, mahoganyCourtMat, 2.4, 0.44, 5.2, -26.5, y1 + 0.22, -126.4); // Back elevated tier
      addPart(townGroup, kit.g.box1, mahoganyCourtMat, 1.2, 0.24, 5.2, -25.4, y1 + 0.12, -126.4); // Front tier
      addPart(townGroup, kit.g.box1, mahoganyCourtMat, 0.14, 0.96, 5.2, -24.75, y1 + 0.48, -126.4); // Jury modesty bar
      for (let jIdx = 0; jIdx < 6; jIdx++) {
        const jz = -128.45 + jIdx * 0.82;
        addPart(townGroup, kit.g.box1, crimsonVelvetMat, 0.56, 0.42, 0.56, -26.5, y1 + 0.65, jz); // Back row seat
        addPart(townGroup, kit.g.box1, crimsonVelvetMat, 0.14, 0.48, 0.56, -26.74, y1 + 0.98, jz);
        addPart(townGroup, kit.g.box1, crimsonVelvetMat, 0.56, 0.42, 0.56, -25.4, y1 + 0.45, jz); // Front row seat
        addPart(townGroup, kit.g.box1, crimsonVelvetMat, 0.14, 0.48, 0.56, -25.64, y1 + 0.78, jz);
      }
      addBox(sharedColliders, -26.0, -126.4, 2.55, 5.25);
      registerSpot({
        id: 'court_jury_box', title: '12-Seat Royal Jury Box', floor: 0, category: 'town', x: -24.1, y: y1, z: -126.4, radius: 2.8,
        actions: [{
          id: 'serve_jury_duty', label: 'Serve Civic Jury Duty (+₡240 Per Diem)', hint: 'Earn ₡240 & +6 Poise sitting in the Jury Box',
          pose: 'sit',
          anchor: { x: -25.4, y: y1 + 0.24, z: -126.4, yaw: Math.PI * 0.5, rigOffsetY: -0.44, floorY: y1 + 0.24, exitX: -24.0, exitZ: -126.4, exitYaw: Math.PI * 0.5 },
          rates: { composure: 9, fun: 4 },
          statusText: 'Listening attentively to trial evidence from the Royal Jury Box...',
        }],
      });

      // Bailiff / Marshal Security Post & Detainee Court Holding Bench by East Sally-Port Door (x = -8.7, z = -126.0)
      addPart(townGroup, kit.g.box1, policeNavyMat, 0.95, 0.94, 1.35, -8.7, y1 + 0.47, -124.7);
      addPart(townGroup, kit.g.box1, labCounterMat, 0.36, 0.28, 0.48, -8.7, y1 + 1.08, -124.7);
      addPart(townGroup, kit.g.box1, steelBarMat, 0.78, 0.44, 1.85, -8.6, y1 + 0.22, -128.0);
      addBox(sharedColliders, -8.7, -124.7, 1.0, 1.4);
      addBox(sharedColliders, -8.6, -128.0, 0.82, 1.9);
      registerSpot({
        id: 'court_marshal_post', title: 'Court Bailiff & Detainee Holding Post', floor: 0, category: 'town', x: -9.8, y: y1, z: -125.8, radius: 2.6,
        actions: [{
          id: 'bailiff_call_court', label: 'Sound "All Rise!" & Escort Court Transfer (+₡130)', hint: 'Maintains Courtroom order (+5 Clout)',
          instant: true,
          onInstant: function (actCtx) {
            const g = actCtx.game || window.CrownGame;
            if (g) {
              g.money = (g.money || 0) + 130;
              if (g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 5);
            }
            actCtx.toast('ALL RISE! High Court Bailiff secured the transfer corridor (+₡130)!');
          },
        }],
      });

      // Courtroom Bar Rail & Spectator Gallery Pews (z = -123.6 .. -120.8)
      addPart(townGroup, kit.g.box1, mahoganyCourtMat, 7.6, 0.92, 0.14, -22.6, y1 + 0.46, -123.6);
      addPart(townGroup, kit.g.box1, mahoganyCourtMat, 7.6, 0.92, 0.14, -12.4, y1 + 0.46, -123.6);
      addBox(sharedColliders, -22.6, -123.6, 7.6, 0.22);
      addBox(sharedColliders, -12.4, -123.6, 7.6, 0.22);
      [-21.8, -13.2].forEach(function (px, pIdx) {
        addPart(townGroup, kit.g.box1, mahoganyCourtMat, 5.2, 0.46, 0.62, px, y1 + 0.23, -121.6);
        addPart(townGroup, kit.g.box1, crimsonVelvetMat, 5.0, 0.08, 0.56, px, y1 + 0.48, -121.6);
        addPart(townGroup, kit.g.box1, mahoganyCourtMat, 5.2, 0.56, 0.14, px, y1 + 0.68, -121.3);
        addPart(townGroup, kit.g.box1, mahoganyCourtMat, 0.14, 0.78, 0.66, px - 2.55, y1 + 0.39, -121.6);
        addPart(townGroup, kit.g.box1, mahoganyCourtMat, 0.14, 0.78, 0.66, px + 2.55, y1 + 0.39, -121.6);
        addBox(sharedColliders, px, -121.6, 5.2, 0.72);
        registerSpot({
          id: 'court_gallery_pew_' + pIdx, title: 'Courtroom Public Gallery Pew', floor: 0, category: 'town', x: px, y: y1, z: -122.4, radius: 2.6,
          actions: [{
            id: 'sit_gallery_' + pIdx, label: 'Watch Trial From Public Spectator Bench', hint: '+8 Fun/s & +4 Poise/s',
            pose: 'sit',
            anchor: { x: px, y: y1, z: -121.6, yaw: Math.PI, rigOffsetY: -0.44, floorY: y1, exitX: px, exitZ: -122.4, exitYaw: Math.PI },
            rates: { fun: 8, composure: 4 },
            statusText: 'Observing Royal High Court proceedings from the spectator gallery...',
          }],
        });
      });

      // --- COURTHOUSE 2F: CHIEF JUSTICE CHAMBERS, LAW LIBRARY & JURY DELIBERATION ROOM ---
      addWallZ(upperGrp, col2, y2, 3.6, -16.5, zN + 0.2, -121.5, null, 0, 0.22, mahoganyCourtMat);
      addWallX(upperGrp, col2, y2, 3.6, -121.5, xL + 0.2, -7.8, -12.0, 2.2, 0.22, limestoneCourtMat);
      addWallX(upperGrp, col2, y2, 3.6, -121.5, xL + 0.2, -16.5, -21.5, 2.2, 0.22, limestoneCourtMat);

      // NW: Chief Justice's Chambers & Double-Wing Law Library
      const judgeDesk = kit.buildWritingDesk('court_judge_desk', 'crimson');
      judgeDesk.position.set(-22.2, y2, -133.5);
      upperGrp.add(judgeDesk);
      addPart(upperGrp, kit.g.cyl1, evGreenMat, 0.22, 0.16, 0.22, -21.6, y2 + 0.94, -133.5);
      addBox(col2, -22.2, -133.5, 1.7, 0.9);
      const lawBooks1 = kit.buildBookshelf('court_law_books', false);
      lawBooks1.position.set(-27.2, y2, -128.0);
      lawBooks1.rotation.y = Math.PI * 0.5;
      upperGrp.add(lawBooks1);
      addBox(col2, -27.2, -128.0, 0.6, 2.0);
      const lawBooks2 = kit.buildBookshelf('court_law_books_n', false);
      lawBooks2.position.set(-22.2, y2, -138.2);
      upperGrp.add(lawBooks2);
      addPart(upperGrp, kit.g.cyl1, goldMat, 0.24, 0.92, 0.24, -18.2, y2 + 0.46, -136.8); // Brass Globe Stand
      addPart(upperGrp, kit.g.sphere1, policeNavyMat, 0.56, 0.56, 0.56, -18.2, y2 + 1.12, -136.8);
      addBox(col2, -22.2, -138.2, 2.0, 0.6);
      addBox(col2, -18.2, -136.8, 0.65, 0.65);
      placeSofa(upperGrp, col2, { id: 'chambers_sofa', title: 'Chief Justice Chambers Sofa', floor: 1, x: -22.0, y: y2, z: -126.5, yaw: 0, tone: 'crimson', w: 2.3 });
      registerSpot({
        id: 'court_judge_chambers', title: 'Chief Justice Private Chambers & Law Library', floor: 1, category: 'town', x: -22.2, y: y2, z: -132.2, radius: 3.4,
        actions: [{
          id: 'draft_royal_precedent', label: 'Draft Constitutional Brief in Justice Chambers (+₡260)', hint: 'Research Royal Codes & Laws (+₡260, +8 Clout)',
          careerTask: 'chambers_brief',
          pose: 'desk',
          anchor: { x: -22.2, y: y2, z: -134.4, yaw: 0, rigOffsetY: -0.42, floorY: y2, exitX: -22.2, exitZ: -132.2, exitYaw: 0 },
          rates: { composure: 14, fun: 4 },
          statusText: 'Authoring Royal High Court jurisprudence in the Justice Chambers...',
        }],
      });

      // NE: Jury Deliberation Room w/ Evidence Whiteboard, 4 Conference Chairs & Coffee Station
      const delibTbl = kit.buildTableSet('court_delib_table', false);
      delibTbl.position.set(-12.0, y2, -130.5);
      upperGrp.add(delibTbl);
      addBox(col2, -12.0, -130.5, 2.4, 1.4);
      addPart(upperGrp, kit.g.box1, delibBoardMat, 2.8, 1.55, 0.14, -12.0, y2 + 1.85, -138.35); // Deliberation Whiteboard
      addPart(upperGrp, kit.g.box1, mahoganyCourtMat, 1.8, 0.92, 0.65, -8.8, y2 + 0.46, -136.8); // Coffee/Water Station
      addPart(upperGrp, kit.g.cyl1, stainlessMat, 0.34, 0.44, 0.34, -8.8, y2 + 1.14, -136.8);
      addBox(col2, -8.8, -136.8, 1.85, 0.72);
      registerSpot({
        id: 'court_jury_deliberation', title: 'Jury Deliberation & Verdict Conference Room', floor: 1, category: 'town', x: -12.0, y: y2, z: -128.5, radius: 3.2,
        actions: [{
          id: 'lead_jury_deliberation', label: 'Lead Jury Deliberation & Seal Verdict (+₡210)', hint: '+210 Crowns · +10 Poise · +6 Clout',
          instant: true,
          onInstant: function (actCtx) {
            const g = actCtx.game || window.CrownGame;
            if (g) {
              g.money = (g.money || 0) + 210;
              if (g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 6);
            }
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 12, fun: 6 });
            actCtx.toast('Unanimous Verdict sealed in the Jury Deliberation Room! (+₡210, +6 Clout)');
          },
        }],
      });

      // Courthouse Zone & Directory
      townZones.push({ minX: xL - 1.5, maxX: xR + 1.5, minZ: zN - 1.5, maxZ: zS + 5.5, label: 'Royal High Courthouse' });
      zoneBoxes.push({ minX: xL - 1.5, maxX: xR + 1.5, minZ: zN - 1.5, maxZ: zS + 5.5, label: 'Royal High Courthouse' });
      const courtDir = {
        id: 'royal_high_courthouse',
        title: 'Royal High Courthouse',
        floor: 0, category: 'town', shortcut: true,
        x: cx, y: y1, z: zS - 3.5, radius: 4.5,
        actions: [{
          id: 'visit_royal_courthouse',
          label: 'Enter Royal High Courthouse Grand Lobby',
          hint: 'Judge Bench & Gavel · Jury Box · Chambers · Security Arch',
          instant: true,
          onInstant: function (actCtx) {
            actCtx.playerCtrl.teleport(cx, zS - 1.8, Math.PI, y1);
            actCtx.toast('Welcome to the Royal High Courthouse! Roof & upper floor lift automatically.');
          },
        }],
      };
      registerSpot(courtDir);
      townDirectory.push(courtDir);
    })();

    // -----------------------------------------------------------
    // 3. ROYAL POLICE STATION — PRECINCT 1 (x = +4.5..+23.5, z = -138..-112; cx = +14.0, cz = -125.0)
    //    1F: Duty Sergeant Desk, Booking & Mugshot Alcove, Roll-Call & Armory, 3 Barred Holding Cells
    //    2F: Emergency 999 CCTV Dispatch Center, Forensics Lab, Interrogation w/ Two-Way Mirror, Chief's Office
    // -----------------------------------------------------------
    (function buildRoyalPoliceStation() {
      const cx = 14.0;
      const cz = -125.0;
      const w = 19.0;
      const d = 26.0;
      const xL = cx - w * 0.5; // +4.5
      const xR = cx + w * 0.5; // +23.5
      const zN = cz - d * 0.5; // -138.0
      const zS = cz + d * 0.5; // -112.0
      const y1 = 0.14;
      const y2 = 4.14;
      const wallH1 = 3.9;
      const wallH2 = 3.7;
      const roofBaseY = y2 + wallH2;

      // Slate Granite Plinth & Front Precinct Steps
      addPart(townGroup, kit.g.box1, policeSlateMat, w + 1.0, 0.14, d + 1.0, cx, 0.07, cz);
      addPart(townGroup, kit.g.box1, precinctFloorMat, w, 0.06, d, cx, 0.11, cz);
      addPart(townGroup, kit.g.box1, policeNavyMat, 8.6, 0.12, 3.6, cx, 0.06, zS + 1.8);
      walkableFloors.push({ minX: xL, maxX: xR, minZ: zN, maxZ: zS, y: y1 });
      walkableFloors.push({ minX: cx - 4.3, maxX: cx + 4.3, minZ: zS, maxZ: zS + 3.6, y: 0.12 });

      // Illuminated "ROYAL POLICE HQ · PRECINCT 1" Front Banner + Portico Pillars + Twin Beacon Globes
      const pdBanner = makeBannerMat('ROYAL POLICE HQ · PRECINCT 1', 'PUBLIC SAFETY · DISPATCH 999 · HOLDING & FORENSICS', '#0f2342', '#ffffff', '#38bdf8');
      addPart(townGroup, kit.g.box1, policeNavyMat, 11.4, 0.45, 3.2, cx, 3.85, zS + 1.55);
      addPart(townGroup, kit.g.box1, pdBanner, 10.6, 1.35, 0.34, cx, 4.75, zS + 2.9);
      [cx - 4.4, cx + 4.4].forEach(function (bx, bIdx) {
        addPart(townGroup, kit.g.cyl1, steelBarMat, 0.24, 3.8, 0.24, bx, 1.9, zS + 2.8);
        const globe = addPart(townGroup, kit.g.sphere1, bIdx === 0 ? beaconRedMat : beaconBlueMat, 0.46, 0.46, 0.46, bx, 4.1, zS + 2.8);
        globe.castShadow = false;
        globe.userData.noMerge = true;
        policeBeaconNodes.push({ mesh: globe, mat: bIdx === 0 ? beaconRedMat : beaconBlueMat, isRed: bIdx === 0 });
        dynamicNodes.push(globe);
        addBox(sharedColliders, bx, zS + 2.8, 0.52, 0.52);
      });

      // Exterior Pierced Walls + Cutaways
      const w1N = new THREE.Group();
      const w1S = new THREE.Group();
      const w1E = new THREE.Group();
      const w1W = new THREE.Group();
      const upperGrp = new THREE.Group();
      const u2N = new THREE.Group();
      const u2S = new THREE.Group();
      const u2E = new THREE.Group();
      const u2W = new THREE.Group();
      upperGrp.add(u2N, u2S, u2E, u2W);
      const roofGrp = new THREE.Group();
      townGroup.add(w1N, w1S, w1E, w1W, upperGrp, roofGrp);

      buildPiercedWallX({ sillGrp: townGroup, wallGrp: w1N, colList: sharedColliders, yBase: 0, wallH: wallH1, sillH: 0.55, coord: zN, minSpan: xL, maxSpan: xR, thick: 0.30, wallMat: policeSlateMat, gaps: [{ type: 'window', center: cx - 4.2, w: 3.6, bottom: 0.7, top: 3.1 }, { type: 'window', center: cx + 4.8, w: 3.6, bottom: 0.7, top: 3.1 }] });
      buildPiercedWallX({ sillGrp: townGroup, wallGrp: w1S, colList: sharedColliders, yBase: 0, wallH: wallH1, sillH: 0.55, coord: zS, minSpan: xL, maxSpan: xR, thick: 0.30, wallMat: policeSlateMat, gaps: [{ type: 'window', center: cx - 5.6, w: 3.4, bottom: 0.7, top: 3.1 }, { type: 'door', center: cx, w: 3.2, top: 3.2 }, { type: 'window', center: cx + 5.6, w: 3.4, bottom: 0.7, top: 3.1 }] });
      buildPiercedWallZ({ sillGrp: townGroup, wallGrp: w1W, colList: sharedColliders, yBase: 0, wallH: wallH1, sillH: 0.55, coord: xL, minSpan: zN, maxSpan: zS, thick: 0.30, wallMat: policeSlateMat, gaps: [{ type: 'window', center: cz - 6.0, w: 4.0, bottom: 0.7, top: 3.1 }, { type: 'door', center: cz, w: 2.5, top: 3.1 }, { type: 'window', center: cz + 6.0, w: 4.0, bottom: 0.7, top: 3.1 }] });
      buildPiercedWallZ({ sillGrp: townGroup, wallGrp: w1E, colList: sharedColliders, yBase: 0, wallH: wallH1, sillH: 0.55, coord: xR, minSpan: zN, maxSpan: zS, thick: 0.30, wallMat: policeSlateMat, gaps: [{ type: 'window', center: cz - 6.0, w: 4.2, bottom: 0.7, top: 3.1 }, { type: 'window', center: cz + 6.0, w: 4.2, bottom: 0.7, top: 3.1 }] });

      // Swinging Precinct Doors (South Public + West Sally-Port Prisoner Entry)
      if (typeof kit.buildHingedDoors === 'function') {
        [
          { id: 'door_police_south', x: cx, z: zS, rot: 0, title: 'Police Precinct Public Entrance', w: 3.1 },
          { id: 'door_police_west', x: xL, z: cz, rot: -Math.PI * 0.5, title: 'Police Sally-Port Booking Door', w: 2.4 },
        ].forEach(function (dp) {
          const dObj = kit.buildHingedDoors({
            width: dp.w, height: 3.05, count: 2, frameMat: steelBarMat, leafColor: 0x162a47,
            handleMat: goldMat, glassMat: glassMat, filigree: false,
          });
          dObj.group.position.set(dp.x, y1, dp.z);
          dObj.group.rotation.y = dp.rot;
          townGroup.add(dObj.group);
          dObj.group.userData.noMerge = true;
          dObj.group.userData.noFreeze = true;
          dynamicNodes.push(dObj.group);
          tagInteractable(dObj.leftPivot, dp.id);
          if (dObj.rightPivot) tagInteractable(dObj.rightPivot, dp.id);
          townDoors.push({ id: dp.id, title: dp.title, x: dp.x, y: y1, z: dp.z, radius: 4.4, doors: dObj, openRatio: 0, manualOpen: false });
        });
      }

      // 2F Floor Slab (leaving open stairwell at x = +12.2 .. +14.8, z = -127.6 .. -120.0)
      const col2 = [];
      upperColliderFloors.push({ minY: 2.4, maxY: 8.2, minX: xL - 0.6, maxX: xR + 0.6, minZ: zN - 0.6, maxZ: zS + 0.6, colliders: col2 });
      addPart(upperGrp, kit.g.box1, precinctFloorMat, 7.7, 0.22, d, xL + 3.85, y2 - 0.11, cz); // West x: +4.5..+12.2
      addPart(upperGrp, kit.g.box1, precinctFloorMat, 8.7, 0.22, d, xR - 4.35, y2 - 0.11, cz); // East x: +14.8..+23.5
      addPart(upperGrp, kit.g.box1, precinctFloorMat, 2.7, 0.22, 8.0, 13.5, y2 - 0.11, -116.0); // South of stairs (-120..-112)
      addPart(upperGrp, kit.g.box1, precinctFloorMat, 2.7, 0.22, 10.4, 13.5, y2 - 0.11, -132.8); // North of stairs (-138..-127.6)
      upperFloorSlabs.push({ minX: xL, maxX: 12.2, minZ: zN, maxZ: zS, y: y2, minY: 2.4 });
      upperFloorSlabs.push({ minX: 14.8, maxX: xR, minZ: zN, maxZ: zS, y: y2, minY: 2.4 });
      upperFloorSlabs.push({ minX: 12.2, maxX: 14.8, minZ: -120.0, maxZ: zS, y: y2, minY: 2.4 });
      upperFloorSlabs.push({ minX: 12.2, maxX: 14.8, minZ: zN, maxZ: -127.6, y: y2, minY: 2.4 });

      // Interior Precinct Staircase (x = 13.5, climbing z = -120.2 -> z = -127.4)
      for (let st = 0; st < 13; st++) {
        const sy = y1 + ((st + 0.5) / 13) * (y2 - y1);
        const sz = -120.2 - ((st + 0.5) / 13) * 7.2;
        addPart(townGroup, kit.g.box1, steelBarMat, 2.4, 0.22, 0.62, 13.5, sy, sz);
      }
      stairRamps.push({ minX: 12.2, maxX: 14.8, minZ: -127.6, maxZ: -120.0, axis: 'z', fromCoord: -120.2, toCoord: -127.4, y0: y1, y1: y2 });

      // 2F Pierced Exterior Walls + Precinct Flat Roof w/ Communications Mast & Emergency Beacon + Helipad Marking
      buildPiercedWallX({ sillGrp: upperGrp, wallGrp: u2N, colList: col2, yBase: y2, wallH: wallH2, sillH: 0.55, coord: zN, minSpan: xL, maxSpan: xR, thick: 0.28, wallMat: policeSlateMat, gaps: [{ type: 'window', center: cx - 4.2, w: 3.6, bottom: 0.6, top: 3.0 }, { type: 'window', center: cx + 4.8, w: 3.6, bottom: 0.6, top: 3.0 }] });
      buildPiercedWallX({ sillGrp: upperGrp, wallGrp: u2S, colList: col2, yBase: y2, wallH: wallH2, sillH: 0.55, coord: zS, minSpan: xL, maxSpan: xR, thick: 0.28, wallMat: policeSlateMat, gaps: [{ type: 'window', center: cx - 4.8, w: 3.8, bottom: 0.6, top: 3.0 }, { type: 'window', center: cx + 4.8, w: 3.8, bottom: 0.6, top: 3.0 }] });
      buildPiercedWallZ({ sillGrp: upperGrp, wallGrp: u2W, colList: col2, yBase: y2, wallH: wallH2, sillH: 0.55, coord: xL, minSpan: zN, maxSpan: zS, thick: 0.28, wallMat: policeSlateMat, gaps: [{ type: 'window', center: cz - 5.5, w: 4.0, bottom: 0.6, top: 3.0 }, { type: 'window', center: cz + 5.5, w: 4.0, bottom: 0.6, top: 3.0 }] });
      buildPiercedWallZ({ sillGrp: upperGrp, wallGrp: u2E, colList: col2, yBase: y2, wallH: wallH2, sillH: 0.55, coord: xR, minSpan: zN, maxSpan: zS, thick: 0.28, wallMat: policeSlateMat, gaps: [{ type: 'window', center: cz - 5.5, w: 4.2, bottom: 0.6, top: 3.0 }, { type: 'window', center: cz + 5.5, w: 4.2, bottom: 0.6, top: 3.0 }] });

      addPart(roofGrp, kit.g.box1, slateRoofMat, w + 0.8, 0.38, d + 0.8, cx, roofBaseY + 0.19, cz);
      addPart(roofGrp, kit.g.box1, policeNavyMat, w + 1.1, 0.22, d + 1.1, cx, roofBaseY + 0.45, cz);
      // Rooftop Helipad + Tall Illuminated Police Skyline Tower & Dual Sky Beacons (visible across town)
      addPart(roofGrp, kit.g.box1, roadPaintYellowMat, 7.2, 0.03, 0.38, cx, roofBaseY + 0.58, cz);
      addPart(roofGrp, kit.g.box1, roadPaintYellowMat, 0.38, 0.03, 7.2, cx, roofBaseY + 0.58, cz);
      const skySignMat = makeBannerMat('ROYAL POLICE HQ', 'PRECINCT 1 · DISPATCH 999', '#0d2244', '#ffffff', '#38bdf8');
      addPart(roofGrp, kit.g.box1, policeNavyMat, 7.8, 4.2, 5.4, cx, roofBaseY + 2.65, cz);
      addPart(roofGrp, kit.g.box1, skySignMat, 11.2, 2.4, 0.45, cx, roofBaseY + 5.65, cz + 2.85);
      addPart(roofGrp, kit.g.box1, skySignMat, 11.2, 2.4, 0.45, cx, roofBaseY + 5.65, cz - 2.85);
      addPart(roofGrp, kit.g.box1, skySignMat, 0.45, 2.4, 6.2, cx - 5.4, roofBaseY + 5.65, cz);
      addPart(roofGrp, kit.g.box1, skySignMat, 0.45, 2.4, 6.2, cx + 5.4, roofBaseY + 5.65, cz);
      // Central Antenna Mast + Twin Red/Blue Sky Beacons reaching y ~ 19.6m
      addPart(roofGrp, kit.g.cyl1, steelBarMat, 0.24, 5.6, 0.24, cx, roofBaseY + 9.4, cz);
      const skyRedBeacon = addPart(roofGrp, kit.g.sphere1, beaconRedMat, 0.72, 0.72, 0.72, cx - 3.6, roofBaseY + 7.4, cz + 2.85);
      const skyBlueBeacon = addPart(roofGrp, kit.g.sphere1, beaconBlueMat, 0.72, 0.72, 0.72, cx + 3.6, roofBaseY + 7.4, cz + 2.85);
      const topSkyBeacon = addPart(roofGrp, kit.g.sphere1, beaconBlueMat, 0.82, 0.82, 0.82, cx, roofBaseY + 12.2, cz);
      [skyRedBeacon, skyBlueBeacon, topSkyBeacon].forEach(function (bk, idx) {
        bk.castShadow = false;
        bk.userData.noMerge = true;
        policeBeaconNodes.push({ mesh: bk, mat: idx === 0 ? beaconRedMat : beaconBlueMat, isRed: idx === 0 });
        dynamicNodes.push(bk);
      });

      cutaways.push({
        minX: xL - 0.7, maxX: xR + 0.7, minZ: zN - 0.7, maxZ: zS + 0.7,
        cx: cx, cz: cz,
        roofGrp: roofGrp, upperGrp: upperGrp,
        wallN: w1N, wallS: w1S, wallE: w1E, wallW: w1W,
        upperWalls: { wallN: u2N, wallS: u2S, wallE: u2E, wallW: u2W },
        y2Thresh: 2.4,
      });

      // --- POLICE 1F: LOBBY, BOOKING & MUGSHOT, ROLL-CALL & ARMORY, 3 HOLDING CELLS ---
      // Lobby Separation Wall (z = -119.4, central gap at x = +13.5, width 3.4)
      addWallX(townGroup, sharedColliders, 0, 3.7, -119.4, xL + 0.2, xR - 0.2, 13.5, 3.4, 0.20, policeSlateMat);
      // Booking / Briefing Divider (x = +11.8 from zN to -119.4, doorway gaps at -122.4 & -131.5)
      addWallZ(townGroup, sharedColliders, 0, 3.7, 11.8, zN + 0.2, -126.5, -131.5, 1.8, 0.20, policeSlateMat);
      addWallZ(townGroup, sharedColliders, 0, 3.7, 11.8, -126.5, -119.4, -122.6, 1.8, 0.20, policeSlateMat);
      addWallX(townGroup, sharedColliders, 0, 3.7, -126.5, xL + 0.2, 11.8, 8.2, 1.8, 0.20, policeSlateMat);

      // Lobby Duty Sergeant Reception Counter w/ Framed Bulletproof Glass, Speaker Grilles, Stainless Pass Tray & Wanted Board
      const dutyDesk = kit.buildCashierCounter('police_duty_desk');
      dutyDesk.position.set(19.2, y1, -116.2);
      dutyDesk.rotation.y = -Math.PI * 0.5;
      townGroup.add(dutyDesk);
      addPart(townGroup, kit.g.box1, glassMat, 0.08, 1.1, 2.3, 18.6, y1 + 1.50, -116.2);
      [-117.35, -116.2, -115.05].forEach(function (mz) {
        addPart(townGroup, kit.g.box1, steelBarMat, 0.12, 1.15, 0.08, 18.6, y1 + 1.50, mz);
      });
      addPart(townGroup, kit.g.cyl1, stainlessMat, 0.18, 0.06, 0.18, 18.56, y1 + 1.48, -115.6, 0, 0, Math.PI * 0.5); // Voice Speaker Grille
      addPart(townGroup, kit.g.box1, stainlessMat, 0.44, 0.05, 0.62, 18.6, y1 + 0.96, -116.2); // Pass-through tray
      addPart(townGroup, kit.g.box1, labCounterMat, 0.42, 0.30, 0.06, 19.3, y1 + 1.10, -116.2); // Desk Sergeant CAD
      addBox(sharedColliders, 19.2, -116.2, 1.0, 2.5);
      registerSpot({
        id: 'police_duty_desk',
        title: 'Precinct 1 Duty Sergeant Reception Desk',
        floor: 0, category: 'town', shortcut: true, x: 17.5, y: y1, z: -116.2, radius: 3.2,
        actions: [
          {
            id: 'report_paparazzi_trespass',
            label: 'Report Paparazzi Trespass & Clear Scandal (+₡150 / -10 Scandal)',
            hint: 'File official royal security complaint & restrain tabloids',
            instant: true,
            onInstant: function (actCtx) {
              const g = actCtx.game || window.CrownGame;
              if (g) {
                g.money = (g.money || 0) + 150;
                if (g.reputation) g.reputation.scandal = Math.max(0, (g.reputation.scandal || 0) - 10);
              }
              if (recordDispatchGossip) recordDispatchGossip(actCtx, 'Royal Police detained snooping paparazzi outside the Château (-10% Scandal)!', 4, -5);
              actCtx.toast('Police Report filed! Patrol dispatched (+₡150 restitution, -10% Scandal).');
            },
          },
          {
            id: 'pay_royal_citation',
            label: 'Settle Traffic / Royal Curfew Citation (₡90)',
            hint: '+5 Clout · Good standing with Precinct 1',
            instant: true,
            onInstant: function (actCtx) {
              const g = actCtx.game || window.CrownGame;
              if (g && (g.money || 0) >= 90) {
                g.money -= 90;
                if (g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 5);
                actCtx.toast('Citation paid in full (+5 Clout with Royal Police)!');
              } else {
                actCtx.toast('Need ₡90 to settle precinct citation.');
              }
            },
          },
        ],
      });

      // Lobby Waiting Bench + Public Safety Wanted Board + Lobby Planter
      placeSofa(townGroup, sharedColliders, { id: 'police_lobby_sofa', title: 'Precinct Lobby Bench', floor: 0, x: 8.5, y: y1, z: -115.6, yaw: 0, tone: 'navy', w: 2.5 });
      addPart(townGroup, kit.g.box1, wantedBoardMat, 2.0, 1.35, 0.12, 6.2, y1 + 1.85, -119.25);
      addPart(townGroup, kit.g.box1, stainlessMat, 0.42, 0.72, 0.42, 22.4, y1 + 0.36, -118.4); // Lobby Steel Trash Bin
      addBox(sharedColliders, 22.4, -118.4, 0.5, 0.5);

      // Booking, Live-Scan Fingerprinting & Mugshot Studio Alcove (x: +4.8..+11.6, z: -126.2..-119.6)
      addPart(townGroup, kit.g.box1, mugshotWallMat, 0.14, 2.5, 2.6, 5.2, y1 + 1.35, -122.8);
      addPart(townGroup, kit.g.cyl1, steelBarMat, 0.12, 1.35, 0.12, 8.2, y1 + 0.68, -122.8); // Mugshot Camera Tripod
      addPart(townGroup, kit.g.box1, evBodyMat, 0.36, 0.28, 0.42, 8.2, y1 + 1.42, -122.8);
      // Twin Photo Studio Umbrella Lights flanking Mugshot Camera
      [-121.3, -124.3].forEach(function (lz) {
        addPart(townGroup, kit.g.cyl1, steelBarMat, 0.06, 1.85, 0.06, 7.6, y1 + 0.92, lz);
        addPart(townGroup, kit.g.sphere1, roadPaintWhiteMat, 0.56, 0.28, 0.56, 7.45, y1 + 1.85, lz, 0, 0, Math.PI * 0.35);
      });
      // Live-Scan Digital Fingerprint Console + Bolted Booking Bench
      addPart(townGroup, kit.g.box1, labCounterMat, 1.8, 0.92, 0.8, 9.6, y1 + 0.46, -120.4);
      addPart(townGroup, kit.g.box1, xrayScreenMat, 0.48, 0.06, 0.36, 9.2, y1 + 0.95, -120.4); // Glowing Biometric Fingerprint Pad
      addPart(townGroup, kit.g.box1, cctvWallMat, 0.52, 0.34, 0.06, 9.9, y1 + 1.10, -120.2);
      addPart(townGroup, kit.g.box1, stainlessMat, 1.8, 0.44, 0.58, 6.4, y1 + 0.22, -125.5); // Bolted Steel Booking Bench
      addBox(sharedColliders, 8.2, -122.8, 0.6, 0.6);
      addBox(sharedColliders, 9.6, -120.4, 1.9, 0.9);
      addBox(sharedColliders, 6.4, -125.5, 1.9, 0.65);
      registerSpot({
        id: 'police_booking_station',
        title: 'Mugshot Camera & Live-Scan Biometrics',
        floor: 0, category: 'town', x: 7.4, y: y1, z: -121.6, radius: 3.2,
        actions: [{
          id: 'process_mugshot_booking',
          label: 'Process Detainee Mugshot & Live-Scan Prints (+₡170)',
          hint: 'Log booking biometrics into Royal Precinct registry',
          careerTask: 'police_booking',
          instant: true,
          onInstant: function (actCtx) {
            const g = actCtx.game || window.CrownGame;
            if (g) g.money = (g.money || 0) + 170;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 8, fun: 6 });
            actCtx.toast('FLASH! Mugshot & Live-Scan fingerprints logged in Precinct 1 (+₡170).');
          },
        }],
      });

      // Roll-Call Briefing Room, Tactical Map, Armory Vault Cage & Refrigerated Evidence Lockers (x: +4.8..+11.6, z: -137.8..-126.7)
      addPart(townGroup, kit.g.box1, crimeMapMat, 0.12, 1.65, 3.6, 4.95, y1 + 1.85, -132.4); // Riviera Tactical Patrol Map
      addPart(townGroup, kit.g.box1, mahoganyCourtMat, 0.95, 1.05, 0.8, 6.1, y1 + 0.52, -132.4); // Briefing Podium
      addBox(sharedColliders, 6.1, -132.4, 1.05, 0.9);
      // Briefing Squad Desks facing West Podium (leaves x = 7.0..8.6 north-south corridor clear!)
      [-131.2, -134.0].forEach(function (bz) {
        addPart(townGroup, kit.g.box1, labCounterMat, 0.65, 0.74, 1.8, 9.7, y1 + 0.37, bz);
        addPart(townGroup, kit.g.box1, policeNavyMat, 0.48, 0.44, 0.48, 10.4, y1 + 0.22, bz);
        addBox(sharedColliders, 9.7, bz, 0.9, 1.85);
      });
      // Tactical Armory Cage + Riot Shields + Bio-Evidence Locker Freezer along zN (z = -137.2)
      addPart(townGroup, kit.g.box1, steelBarMat, 4.6, 0.14, 0.14, 7.6, y1 + 2.38, -136.3); // Armory Cage Top Rail
      [5.5, 6.8, 9.1, 10.2].forEach(function (bx) {
        addPart(townGroup, kit.g.cyl1, steelBarMat, 0.08, 2.38, 0.08, bx, y1 + 1.19, -136.3);
      });
      [6.1, 7.3, 8.5].forEach(function (lx) {
        addPart(townGroup, kit.g.box1, steelBarMat, 0.95, 2.2, 0.65, lx, y1 + 1.1, -137.1);
        addPart(townGroup, kit.g.box1, policeNavyMat, 0.46, 0.88, 0.08, lx, y1 + 1.2, -136.74); // Tactical Riot Shield
        addBox(sharedColliders, lx, -137.1, 1.0, 0.72);
      });
      addPart(townGroup, kit.g.box1, stainlessMat, 1.1, 2.15, 0.75, 10.6, y1 + 1.08, -137.1); // Refrigerated Evidence Freezer
      addPart(townGroup, kit.g.box1, evGreenMat, 0.26, 0.14, 0.06, 10.6, y1 + 1.88, -136.71);
      addBox(sharedColliders, 10.6, -137.1, 1.15, 0.8);
      registerSpot({
        id: 'police_briefing_armory',
        title: 'Roll-Call Briefing, Crime Map & Armory Vault',
        floor: 0, category: 'town', x: 7.8, y: y1, z: -131.5, radius: 3.4,
        actions: [{
          id: 'attend_roll_call',
          label: 'Lead Patrol Roll-Call & Armory Gear Check (+₡140 / +Poise)',
          hint: 'Inspect tactical riot shields, radios & Riviera patrol map',
          careerTask: 'police_patrol_brief',
          instant: true,
          onInstant: function (actCtx) {
            const g = actCtx.game || window.CrownGame;
            if (g) g.money = (g.money || 0) + 140;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 10, energy: 4 });
            actCtx.toast('Squad briefed and armory vests checked — units cleared for patrol (+₡140)!');
          },
        }],
      });

      // Master Detention Guard Control Console (x = 15.3, z = -131.6) facing the 3 Holding Cells
      addPart(townGroup, kit.g.box1, policeNavyMat, 0.68, 0.96, 1.6, 15.3, y1 + 0.48, -131.6);
      addPart(townGroup, kit.g.box1, detentionPanelMat, 0.08, 0.44, 0.85, 15.55, y1 + 1.18, -131.6);
      addBox(sharedColliders, 15.3, -131.6, 0.74, 1.65);
      registerSpot({
        id: 'police_cell_control',
        title: 'Cell Block Master Detention Control Desk',
        floor: 0, category: 'town', x: 16.2, y: y1, z: -131.6, radius: 2.6,
        actions: [{
          id: 'toggle_all_cells',
          label: 'Cycle Master Lock on Holding Cells 1–3',
          hint: 'Opens or secures all three cell doors simultaneously',
          instant: true,
          onInstant: function (actCtx) {
            const anyClosed = animatedCellDoors.some(function (cd) { return !cd.open; });
            for (let k = 0; k < animatedCellDoors.length; k++) animatedCellDoors[k].open = anyClosed;
            actCtx.toast(anyClosed ? 'Master Detention Switch: All 3 Holding Cells UNLOCKED!' : 'Master Detention Switch: All 3 Holding Cells SECURED!');
          },
        }],
      });

      // 3 Barred Steel Holding Cells (East Wing: x = +17.4 .. +23.2, z = -137.6 .. -120.2; 3 cells of 5.8m)
      [-126.0, -131.8, -137.6].forEach(function (wallZ) {
        addWallX(townGroup, sharedColliders, 0, 3.6, wallZ, 17.4, xR - 0.2, null, 0, 0.18, policeSlateMat);
      });
      const cellCenters = [-123.1, -128.9, -134.7];
      cellCenters.forEach(function (cellZ, cIdx) {
        // Steel Front Grille Wall at x = +17.4 leaving open doorway center z = cellZ (1.3m door)
        [-2.2, -1.5, 1.5, 2.2].forEach(function (barOff) {
          addPart(townGroup, kit.g.cyl1, steelBarMat, 0.08, 3.5, 0.08, 17.4, y1 + 1.75, cellZ + barOff);
        });
        addPart(townGroup, kit.g.box1, steelBarMat, 0.16, 0.18, 5.7, 17.4, y1 + 3.45, cellZ);
        addBox(sharedColliders, 17.4, cellZ - 1.85, 0.3, 1.9);
        addBox(sharedColliders, 17.4, cellZ + 1.85, 0.3, 1.9);

        // Articulated Sliding Barred Cell Door
        const cellDoorGrp = new THREE.Group();
        cellDoorGrp.position.set(17.4, y1, cellZ);
        cellDoorGrp.userData.noMerge = true;
        cellDoorGrp.userData.noFreeze = true;
        [-0.45, 0, 0.45].forEach(function (doff) {
          addPart(cellDoorGrp, kit.g.cyl1, steelBarMat, 0.07, 3.1, 0.07, 0, 1.55, doff);
        });
        addPart(cellDoorGrp, kit.g.box1, policeNavyMat, 0.12, 0.16, 1.35, 0, 2.6, 0);
        townGroup.add(cellDoorGrp);
        dynamicNodes.push(cellDoorGrp);
        const doorObj = { id: 'cell_door_' + (cIdx + 1), group: cellDoorGrp, baseZ: cellZ, open: true, ratio: 1 };
        animatedCellDoors.push(doorObj);

        // Interior Steel Bunk + Navy Bedding, Anti-Ligature Combo Toilet/Sink, Stool & CCTV Dome
        addPart(townGroup, kit.g.box1, steelBarMat, 2.1, 0.42, 1.0, 22.0, y1 + 0.21, cellZ - 1.7);
        addPart(townGroup, kit.g.box1, policeNavyMat, 1.85, 0.16, 0.88, 22.0, y1 + 0.50, cellZ - 1.7);
        addPart(townGroup, kit.g.box1, roadPaintWhiteMat, 0.42, 0.12, 0.65, 22.7, y1 + 0.60, cellZ - 1.7); // Pillow
        addBox(sharedColliders, 22.0, cellZ - 1.7, 2.2, 1.1);
        // Anti-Ligature Stainless Combo Toilet + Integrated Sink & Chrome Mirror
        addPart(townGroup, kit.g.box1, stainlessMat, 0.62, 0.84, 0.58, 22.3, y1 + 0.42, cellZ + 1.7);
        addPart(townGroup, kit.g.cyl1, stainlessMat, 0.42, 0.42, 0.46, 21.8, y1 + 0.21, cellZ + 1.7);
        addPart(townGroup, kit.g.box1, mirrorGlassMat, 0.06, 0.48, 0.36, 22.65, y1 + 1.35, cellZ + 1.7);
        addBox(sharedColliders, 22.1, cellZ + 1.7, 1.0, 0.72);
        // Ceiling Vandal-Proof Light & Corner CCTV Dome
        addPart(townGroup, kit.g.box1, roadPaintWhiteMat, 0.28, 0.08, 1.1, 20.4, y1 + 3.68, cellZ);
        addPart(townGroup, kit.g.sphere1, evBodyMat, 0.22, 0.18, 0.22, 17.9, y1 + 3.55, cellZ + 2.4);

        registerSpot({
          id: 'police_holding_cell_' + (cIdx + 1),
          title: 'Holding Cell #' + (cIdx + 1),
          floor: 0, category: 'town', x: 16.3, y: y1, z: cellZ, radius: 2.8,
          actions: [
            {
              id: 'toggle_cell_door_' + (cIdx + 1),
              label: 'Lock / Unlock Steel Holding Cell #' + (cIdx + 1) + ' Bars',
              hint: 'Slides barred cell door open or locked',
              instant: true,
              onInstant: function (actCtx) {
                doorObj.open = !doorObj.open;
                actCtx.toast('Holding Cell #' + (cIdx + 1) + (doorObj.open ? ' unlocked & slid open!' : ' locked securely!'));
              },
            },
            {
              id: 'post_bail_cell_' + (cIdx + 1),
              label: 'Process Bail Release (₡200 Court Fee)',
              hint: 'Releases detainee on bail (+5 Clout)',
              instant: true,
              onInstant: function (actCtx) {
                const g = actCtx.game || window.CrownGame;
                if (g && (g.money || 0) >= 200) {
                  g.money -= 200;
                  doorObj.open = true;
                  if (g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 5);
                  actCtx.toast('Bail posted for Holding Cell #' + (cIdx + 1) + ' (+5 Clout)!');
                } else {
                  actCtx.toast('Need ₡200 for precinct bail bond.');
                }
              },
            },
          ],
        });
      });

      // --- POLICE 2F: DISPATCH COMMAND CENTER, FORENSICS LAB, INTERROGATION, CHIEF OFFICE & WELLNESS ---
      addWallX(upperGrp, col2, y2, 3.4, -120.2, xL + 0.2, xR - 0.2, 13.5, 3.2, 0.20, policeSlateMat);
      addWallZ(upperGrp, col2, y2, 3.4, 15.2, zN + 0.2, -120.2, -123.5, 1.8, 0.20, policeSlateMat);
      addWallX(upperGrp, col2, y2, 3.4, -129.6, xL + 0.2, 11.8, 8.2, 1.8, 0.20, policeSlateMat);
      // Interrogation East Wall (x = 11.8, with Two-Way Mirror Window at z = -125.0)
      addPart(upperGrp, kit.g.box1, policeSlateMat, 0.20, 3.4, 3.2, 11.8, y2 + 1.7, -121.8);
      addPart(upperGrp, kit.g.box1, policeSlateMat, 0.20, 1.0, 2.8, 11.8, y2 + 0.5, -124.8);
      addPart(upperGrp, kit.g.box1, policeSlateMat, 0.20, 1.1, 2.8, 11.8, y2 + 2.85, -124.8);
      addPart(upperGrp, kit.g.box1, mirrorGlassMat, 0.10, 1.3, 2.8, 11.8, y2 + 1.65, -124.8);
      addPart(upperGrp, kit.g.box1, policeSlateMat, 0.20, 3.4, 2.2, 11.8, y2 + 1.7, -127.3);
      addBox(col2, 11.8, -124.8, 0.3, 9.2);

      // 2F South: Surveillance & 999 CAD Dispatch Command Center w/ 4 Curved Multi-Monitor Consoles & Server Towers
      addPart(upperGrp, kit.g.box1, cctvWallMat, 8.4, 2.2, 0.18, 14.0, y2 + 2.0, -112.45);
      addPart(upperGrp, kit.g.box1, labCounterMat, 7.6, 0.88, 1.1, 14.0, y2 + 0.44, -114.6);
      addPart(upperGrp, kit.g.box1, beaconRedMat, 0.36, 0.16, 0.36, 14.0, y2 + 0.96, -114.6);
      [10.8, 12.9, 15.1, 17.2].forEach(function (dx) {
        addPart(upperGrp, kit.g.box1, cctvWallMat, 0.72, 0.42, 0.06, dx - 0.34, y2 + 1.14, -114.2, 0, 0.22, 0);
        addPart(upperGrp, kit.g.box1, cctvWallMat, 0.72, 0.42, 0.06, dx + 0.34, y2 + 1.14, -114.2, 0, -0.22, 0);
        addPart(upperGrp, kit.g.box1, policeNavyMat, 0.52, 0.46, 0.52, dx, y2 + 0.23, -115.6); // Operator Chair
      });
      // Flanking 999 Radio & Server Rack Towers (x = 5.6 & x = 22.4, z = -114.6)
      [5.6, 22.4].forEach(function (rx) {
        addPart(upperGrp, kit.g.box1, evBodyMat, 0.9, 2.35, 0.8, rx, y2 + 1.18, -114.6);
        addPart(upperGrp, kit.g.box1, evGreenMat, 0.55, 0.10, 0.82, rx, y2 + 1.85, -114.6);
        addPart(upperGrp, kit.g.box1, xrayScreenMat, 0.55, 0.10, 0.82, rx, y2 + 1.55, -114.6);
        addBox(col2, rx, -114.6, 0.95, 0.85);
      });
      addBox(col2, 14.0, -114.6, 7.8, 1.3);
      registerSpot({
        id: 'police_dispatch_command',
        title: '999 Surveillance & CAD Dispatch Center',
        floor: 1, category: 'town', shortcut: true, x: 14.0, y: y2, z: -116.4, radius: 3.6,
        actions: [{
          id: 'trigger_police_dispatch',
          label: 'Activate Citywide Police Dispatch & Cruiser Sirens (+₡220)',
          hint: 'Activates flashing cruiser beacons & street patrol alert (+8 Clout)',
          careerTask: 'police_dispatch',
          instant: true,
          onInstant: function (actCtx) {
            window.CrownPoliceEmergencyUntil = performance.now() + 30000;
            const g = actCtx.game || window.CrownGame;
            if (g) {
              g.money = (g.money || 0) + 220;
              if (g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 8);
            }
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 10, composure: 8 });
            if (recordDispatchGossip) recordDispatchGossip(actCtx, 'PRECINCT ALERT: Royal Police dispatched interceptors across Riviera Boulevard!', 7, 0);
            actCtx.toast('999 DISPATCH ACTIVE! Police cruiser lights & rooftop beacons flashing (+₡220)!');
          },
        }],
      });

      // 2F West: Interrogation Room w/ Hanging Lamp, Recorder Box & Detective Case Corkboard outside
      addPart(upperGrp, kit.g.box1, stainlessMat, 1.5, 0.78, 1.0, 8.2, y2 + 0.39, -124.8);
      addPart(upperGrp, kit.g.box1, steelBarMat, 0.52, 0.44, 0.52, 8.2, y2 + 0.22, -123.7);
      addPart(upperGrp, kit.g.box1, steelBarMat, 0.52, 0.44, 0.52, 8.2, y2 + 0.22, -125.9);
      addPart(upperGrp, kit.g.box1, evBodyMat, 0.32, 0.14, 0.24, 7.8, y2 + 0.85, -124.8); // Table Tape Recorder
      addPart(upperGrp, kit.g.cyl1, steelBarMat, 0.04, 1.15, 0.04, 8.2, y2 + 2.85, -124.8); // Hanging Lamp Stem
      addPart(upperGrp, kit.g.cyl1, stainlessMat, 0.52, 0.24, 0.52, 8.2, y2 + 2.25, -124.8); // Interrogation Shade
      addPart(upperGrp, kit.g.box1, caseCorkMat, 0.12, 1.4, 2.4, 14.95, y2 + 1.75, -125.4); // Observation Detective Corkboard
      addBox(col2, 8.2, -124.8, 1.6, 1.8);
      registerSpot({
        id: 'police_interrogation_room',
        title: 'Two-Way Mirror Interrogation Room',
        floor: 1, category: 'town', x: 9.6, y: y2, z: -124.8, radius: 3.0,
        actions: [{
          id: 'interrogate_suspect',
          label: 'Conduct Recorded Suspect Interrogation (+₡210 / -8 Scandal)',
          hint: 'Extracts confession behind two-way observation glass',
          pose: 'sit',
          anchor: { x: 8.2, y: y2, z: -123.7, yaw: 0, rigOffsetY: -0.44, floorY: y2, exitX: 9.6, exitZ: -124.8, exitYaw: 0 },
          rates: { composure: 10, fun: 8 },
          statusText: 'Conducting sharp detective interrogation under the recording lamp...',
        }],
      });

      // 2F NW: Chief of Police Executive Office + File Cabinets + Royal Flag + 2F Center Washroom
      const chiefDesk = kit.buildWritingDesk('police_chief_desk', 'navy');
      chiefDesk.position.set(8.0, y2, -134.0);
      upperGrp.add(chiefDesk);
      addPart(upperGrp, kit.g.box1, policeNavyMat, 0.72, 1.95, 0.65, 5.4, y2 + 0.98, -137.0); // Tall File Cabinet
      addPart(upperGrp, kit.g.cyl1, goldMat, 0.08, 2.4, 0.08, 10.8, y2 + 1.2, -136.8); // Precinct Flagpole
      addPart(upperGrp, kit.g.box1, policeNavyMat, 0.56, 1.15, 0.12, 10.8, y2 + 1.75, -136.7);
      addBox(col2, 8.0, -134.0, 1.6, 0.9);
      addBox(col2, 5.4, -137.0, 0.8, 0.72);
      registerSpot({
        id: 'police_chief_office',
        title: 'Chief of Police Executive Office',
        floor: 1, category: 'town', x: 8.0, y: y2, z: -132.4, radius: 3.0,
        actions: [{
          id: 'sign_precinct_warrants',
          label: 'Review & Sign Royal Search Warrants (+₡190)',
          hint: 'Directs precinct operations (+6 Clout)',
          pose: 'desk',
          anchor: { x: 8.0, y: y2, z: -134.9, yaw: 0, rigOffsetY: -0.42, floorY: y2, exitX: 8.0, exitZ: -132.4, exitYaw: 0 },
          rates: { composure: 10, fun: 4 },
          statusText: 'Signing Royal Police warrants & patrol orders in Chief Office...',
        }],
      });

      placeToilet(upperGrp, col2, { id: 'police_2f_wc', title: 'Precinct 2F Staff Washroom', floor: 1, rustic: false, x: 13.6, y: y2, z: -136.5, yaw: 0 });
      placeVanitySink(upperGrp, col2, { id: 'police_2f_sink', title: 'Precinct 2F Staff Sink', floor: 1, rustic: false, x: 13.6, y: y2, z: -133.5, yaw: Math.PI });

      // 2F East: Forensics & DNA Crime Evidence Lab (Fume Hood, Bio-Evidence Fridge, Centrifuge, UV Box & Microscopes)
      addPart(upperGrp, kit.g.box1, labCounterMat, 1.2, 0.92, 7.2, 22.3, y2 + 0.46, -128.8);
      addPart(upperGrp, kit.g.box1, labCounterMat, 1.4, 0.92, 4.2, 18.4, y2 + 0.46, -128.8);
      addPart(upperGrp, kit.g.cyl1, goldMat, 0.24, 0.56, 0.24, 18.4, y2 + 1.20, -127.8); // Optical Microscopes
      addPart(upperGrp, kit.g.cyl1, goldMat, 0.24, 0.56, 0.24, 18.4, y2 + 1.20, -129.8);
      // Chemical Fume Hood w/ Glass Sash + Overhead Duct (x = 22.3, z = -127.2)
      addPart(upperGrp, kit.g.box1, stainlessMat, 1.15, 1.45, 2.2, 22.3, y2 + 1.64, -127.2);
      addPart(upperGrp, kit.g.box1, glassMat, 0.08, 0.92, 1.95, 21.74, y2 + 1.42, -127.2);
      // Bio-Evidence Ultra-Low Fridge (z = -131.6) + Tabletop Centrifuge & UV Box
      addPart(upperGrp, kit.g.box1, stainlessMat, 1.1, 2.1, 1.15, 22.3, y2 + 1.05, -131.6);
      addPart(upperGrp, kit.g.cyl1, roadPaintWhiteMat, 0.36, 0.24, 0.36, 22.2, y2 + 1.04, -129.6); // Centrifuge
      addPart(upperGrp, kit.g.box1, keepMat(new THREE.MeshBasicMaterial({ color: 0x8b5cf6 })), 0.46, 0.22, 0.56, 18.4, y2 + 1.03, -126.9); // UV Light Box
      addBox(col2, 22.3, -128.8, 1.3, 7.3);
      addBox(col2, 18.4, -128.8, 1.5, 4.3);
      registerSpot({
        id: 'police_forensics_lab',
        title: 'Forensics & DNA Crime Evidence Lab',
        floor: 1, category: 'town', x: 16.8, y: y2, z: -128.8, radius: 3.4,
        actions: [{
          id: 'analyze_dna_evidence',
          label: 'Analyze Trace DNA, Centrifuge & UV Prints (+₡240)',
          hint: 'Solves high-profile forensic case (+8 Clout)',
          careerTask: 'police_forensics',
          instant: true,
          onInstant: function (actCtx) {
            const g = actCtx.game || window.CrownGame;
            if (g) {
              g.money = (g.money || 0) + 240;
              if (g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 8);
            }
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 10, fun: 8 });
            actCtx.toast('Forensic DNA & UV trace match confirmed! Evidence sealed for High Court (+₡240).');
          },
        }],
      });

      // 2F North-East: Officer Decompression Coffee Bar & Fitness Corner (x = 19.8..22.4, z = -136.6)
      addPart(upperGrp, kit.g.box1, mahoganyCourtMat, 1.8, 0.92, 0.72, 18.6, y2 + 0.46, -137.0);
      addPart(upperGrp, kit.g.box1, stainlessMat, 0.46, 0.44, 0.36, 18.6, y2 + 1.14, -137.0); // Espresso Station
      addPart(upperGrp, kit.g.box1, evBodyMat, 0.92, 0.16, 1.75, 21.4, y2 + 0.08, -135.8); // Precinct Treadmill Deck
      addPart(upperGrp, kit.g.box1, steelBarMat, 0.88, 1.15, 0.16, 21.4, y2 + 0.68, -136.6);
      addBox(col2, 18.6, -137.0, 1.85, 0.76);
      addBox(col2, 21.4, -135.8, 0.96, 1.8);
      registerSpot({
        id: 'police_wellness_corner',
        title: 'Precinct Wellness Espresso & Cardio Corner',
        floor: 1, category: 'town', x: 19.8, y: y2, z: -135.4, radius: 2.8,
        actions: [{
          id: 'police_coffee_recharge',
          label: 'Grab Precinct Espresso & Stretch (+25 Energy)',
          hint: 'Restores officer focus & stamina on shift',
          instant: true,
          onInstant: function (actCtx) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 25, fun: 8, composure: 8 });
            actCtx.toast('Hot precinct espresso & quick stretch — refreshed for duty (+25 Energy)!');
          },
        }],
      });

      // Shared Drive-Through Overhead Police Sally Port Airlock (x: -3.9..+4.4, z: -132.5..-119.5; Clear Height 4.25m!)
      addPart(townGroup, kit.g.box1, steelBarMat, 8.3, 0.42, 13.0, 0.25, 4.48, -126.0); // Overhead Steel Canopy
      addPart(townGroup, kit.g.box1, slateRoofMat, 8.5, 0.22, 13.2, 0.25, 4.80, -126.0);
      [-3.75, 4.25].forEach(function (sx) {
        addPart(townGroup, kit.g.box1, steelBarMat, 0.28, 4.25, 0.36, sx, 2.12, -119.7);
        addPart(townGroup, kit.g.box1, steelBarMat, 0.28, 4.25, 0.36, sx, 2.12, -132.3);
      });
      const sallyBanner = makeBannerMat('ROYAL SALLY PORT · SECURE TRANSFER', 'PATROL CRUISERS ONLY · CLEARANCE 4.2M', '#0f2342', '#ffffff', '#22c55e');
      [-119.52, -132.48].forEach(function (sz) {
        addPart(townGroup, kit.g.box1, stainlessMat, 5.4, 0.32, 0.26, 0.25, 4.10, sz); // Raised Roll-Up Shutter Coil
        addPart(townGroup, kit.g.box1, sallyBanner, 6.2, 0.85, 0.14, 0.25, 5.15, sz);
        addPart(townGroup, kit.g.box1, evGreenMat, 0.32, 0.18, 0.32, -2.9, 4.25, sz); // Clearance Light
      });
      addPart(townGroup, kit.g.box1, steelBarMat, 0.52, 0.02, 11.4, 0.25, 0.06, -126.0); // Recessed Floor Wash Drain Grate
      addPart(townGroup, kit.g.sphere1, evBodyMat, 0.26, 0.20, 0.26, -3.2, 4.15, -120.4); // Sally Port CCTV Dome
      addPart(townGroup, kit.g.sphere1, evBodyMat, 0.26, 0.20, 0.26, 3.6, 4.15, -131.6);
      registerSpot({
        id: 'police_sally_port',
        title: 'Drive-Through Police Sally Port Airlock',
        floor: 0, category: 'town', x: 3.3, y: 0.08, z: -122.4, radius: 3.2,
        actions: [{
          id: 'escort_sally_port',
          label: 'Operate Secure Sally-Port Transfer (+₡160 / +Clout)',
          hint: 'Escorts high-profile detainees directly between Precinct & Court',
          instant: true,
          onInstant: function (actCtx) {
            const g = actCtx.game || window.CrownGame;
            if (g) {
              g.money = (g.money || 0) + 160;
              if (g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 5);
            }
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 8 });
            actCtx.toast('Sally Port airlock secured — prisoner transferred safely to High Court (+₡160)!');
          },
        }],
      });

      // Police Station Zone & Directory
      townZones.push({ minX: xL - 1.5, maxX: xR + 1.5, minZ: zN - 1.5, maxZ: zS + 4.5, label: 'Royal Police Station (Precinct 1)' });
      zoneBoxes.push({ minX: xL - 1.5, maxX: xR + 1.5, minZ: zN - 1.5, maxZ: zS + 4.5, label: 'Royal Police Station (Precinct 1)' });
      const pdDir = {
        id: 'royal_police_station',
        title: 'Royal Police Station (Precinct 1)',
        floor: 0, category: 'town', shortcut: true,
        x: cx, y: y1, z: zS - 2.5, radius: 4.5,
        actions: [{
          id: 'visit_royal_police',
          label: 'Enter Royal Police Station Lobby',
          hint: '3 Holding Cells · Mugshots · 999 Dispatch · Forensics Lab · Sally Port',
          instant: true,
          onInstant: function (actCtx) {
            actCtx.playerCtrl.teleport(cx, zS - 1.6, Math.PI, y1);
            actCtx.toast('Welcome to Precinct 1 — Royal Police HQ! Roof & 2F lift automatically.');
          },
        }],
      };
      registerSpot(pdDir);
      townDirectory.push(pdDir);
    })();

    // -----------------------------------------------------------
    // 4. DRIVABLE ROYAL POLICE CRUISERS & JUDICIAL SEDAN
    // -----------------------------------------------------------
    if (typeof registerDrivableCar === 'function') {
      registerDrivableCar({
        id: 'police_cruiser_alpha',
        title: 'Royal Police Interceptor Cruiser #01',
        paintHex: 'police',
        isSuv: false,
        x: 17.5,
        z: -101.2,
        yaw: -Math.PI * 0.5,
        inDirectory: true,
        gossipText: 'Royal Police Interceptor #01 switches on flashing beacons along Justice Avenue!',
      });
      registerDrivableCar({
        id: 'police_k9_suv',
        title: 'Royal Police Tactical K-9 SUV #04',
        paintHex: 'police',
        isSuv: true,
        x: 17.6,
        z: -152.0,
        yaw: -Math.PI * 0.5,
        inDirectory: true,
        gossipText: 'Tactical K-9 Interceptor SUV rolls out from Precinct 1 Motor Pool!',
      });
      registerDrivableCar({
        id: 'police_cruiser_bravo',
        title: 'Highway Patrol Cruiser #07',
        paintHex: 'police',
        isSuv: false,
        x: 17.6,
        z: -160.0,
        yaw: -Math.PI * 0.5,
        inDirectory: false,
        gossipText: 'Highway Patrol Cruiser #07 deploys from the Police Motor Pool!',
      });
      registerDrivableCar({
        id: 'courthouse_magistrate_sedan',
        title: 'Chief Justice’s Ceremonial Crown Sedan',
        paintHex: '#0f172a',
        isSuv: false,
        x: -20.8,
        z: -156.0,
        yaw: Math.PI * 0.5,
        inDirectory: true,
        gossipText: 'Chief Justice’s obsidian Crown Sedan departs the High Courthouse!',
      });
    }

    // -----------------------------------------------------------
    // 5. FLOOR QUERIES, COLLISION & ANIMATED GATE / BEACON LOOP
    // -----------------------------------------------------------
    function groundHeightAtJustice(x, z, yNow) {
      for (let i = 0; i < stairRamps.length; i++) {
        const sr = stairRamps[i];
        if (x >= sr.minX && x <= sr.maxX && z >= sr.minZ && z <= sr.maxZ) {
          if (yNow <= sr.y1 + 1.4 && yNow >= sr.y0 - 0.8) {
            const coord = sr.axis === 'x' ? x : z;
            const span = sr.toCoord - sr.fromCoord;
            const t = Math.max(0, Math.min(1, Math.abs(span) > 0.001 ? (coord - sr.fromCoord) / span : 0));
            return sr.y0 + t * (sr.y1 - sr.y0);
          }
        }
      }
      for (let s = upperFloorSlabs.length - 1; s >= 0; s--) {
        const sl = upperFloorSlabs[s];
        if (yNow >= sl.minY && x >= sl.minX && x <= sl.maxX && z >= sl.minZ && z <= sl.maxZ) {
          return sl.y;
        }
      }
      return null;
    }

    function isOnUpperFloor(x, z, yNow) {
      for (let s = 0; s < upperFloorSlabs.length; s++) {
        const sl = upperFloorSlabs[s];
        if (yNow >= sl.minY && x >= sl.minX && x <= sl.maxX && z >= sl.minZ && z <= sl.maxZ) {
          return true;
        }
      }
      return false;
    }

    function resolveListLocal(colList, x, z, radius) {
      for (let i = 0; i < colList.length; i++) {
        const c = colList[i];
        const cxB = Math.max(c.minX, Math.min(c.maxX, x));
        const czB = Math.max(c.minZ, Math.min(c.maxZ, z));
        const dx = x - cxB;
        const dz = z - czB;
        const dSq = dx * dx + dz * dz;
        if (dSq < radius * radius) {
          if (dSq > 0.00001) {
            const d = Math.sqrt(dSq);
            x = cxB + (dx / d) * radius;
            z = czB + (dz / d) * radius;
          } else {
            const penLeft = x - c.minX;
            const penRight = c.maxX - x;
            const penTop = z - c.minZ;
            const penBot = c.maxZ - z;
            const minPen = Math.min(penLeft, penRight, penTop, penBot);
            if (minPen === penLeft) x = c.minX - radius;
            else if (minPen === penRight) x = c.maxX + radius;
            else if (minPen === penTop) z = c.minZ - radius;
            else z = c.maxZ + radius;
          }
        }
      }
      return { x: x, z: z };
    }

    function resolveUpperCollision(nx, nz, radius, yNow) {
      for (let i = upperColliderFloors.length - 1; i >= 0; i--) {
        const uf = upperColliderFloors[i];
        if (yNow >= uf.minY && yNow <= uf.maxY && nx >= uf.minX && nx <= uf.maxX && nz >= uf.minZ && nz <= uf.maxZ) {
          return resolveListLocal(uf.colliders, nx, nz, radius);
        }
      }
      return null;
    }

    function isExtraDrivable(x, z, r) {
      const m = typeof r === 'number' ? r : 0.35;
      for (let i = 0; i < drivableRects.length; i++) {
        const rc = drivableRects[i];
        if (x >= rc[0] + m * 0.15 && x <= rc[1] - m * 0.15 && z >= rc[2] + m * 0.15 && z <= rc[3] - m * 0.15) {
          return true;
        }
      }
      return false;
    }

    function detectZone(pos) {
      for (let i = 0; i < zoneBoxes.length; i++) {
        const zb = zoneBoxes[i];
        if (pos.x >= zb.minX && pos.x <= zb.maxX && pos.z >= zb.minZ && pos.z <= zb.maxZ) {
          return zb.label;
        }
      }
      return null;
    }

    let lastAnimTime = 0;
    function update(elapsedSec, activeTransport, playerPos) {
      const dt = Math.min(0.08, Math.max(0.008, elapsedSec - lastAnimTime || 0.016));
      lastAnimTime = elapsedSec;
      const carPos = activeTransport && activeTransport.kind === 'car' && activeTransport.entity && activeTransport.entity.group
        ? activeTransport.entity.group.position
        : null;

      for (let i = 0; i < animatedGates.length; i++) {
        const gt = animatedGates[i];
        let wantOpen = false;
        if (playerPos) {
          const dx = playerPos.x - gt.x;
          const dz = playerPos.z - gt.z;
          if (dx * dx + dz * dz < 64.0) wantOpen = true;
        }
        if (!wantOpen && carPos) {
          const dx2 = carPos.x - gt.x;
          const dz2 = carPos.z - gt.z;
          if (dx2 * dx2 + dz2 * dz2 < 72.0) wantOpen = true;
        }
        const target = wantOpen ? 1 : 0;
        gt.openRatio += (target - gt.openRatio) * Math.min(1, dt * 6.5);
        if (gt.arm) gt.arm.rotation.z = gt.openRatio * 1.38;
        if (gt.ledMat) gt.ledMat.color.setHex(gt.openRatio > 0.45 ? 0x22c55e : 0xef4444);
      }

      for (let c = 0; c < animatedCellDoors.length; c++) {
        const cd = animatedCellDoors[c];
        const targetRatio = cd.open ? 1 : 0;
        if (Math.abs(cd.ratio - targetRatio) > 0.005) {
          cd.ratio += (targetRatio - cd.ratio) * Math.min(1, dt * 7.0);
          cd.group.position.z = cd.baseZ - cd.ratio * 1.25;
        }
      }

      const policeEmergency = Boolean(window.CrownPoliceEmergencyUntil && performance.now() < window.CrownPoliceEmergencyUntil);
      const pulse = Math.sin(elapsedSec * (policeEmergency ? 12.0 : 3.2)) >= 0;
      for (let b = 0; b < policeBeaconNodes.length; b++) {
        const bn = policeBeaconNodes[b];
        if (!bn || !bn.mat) continue;
        if (bn.isRed) {
          bn.mat.color.setHex(policeEmergency ? (pulse ? 0xff2238 : 0x551218) : (pulse ? 0xdc2626 : 0x7f1d1d));
        } else {
          bn.mat.color.setHex(policeEmergency ? (pulse ? 0x163866 : 0x3ba8ff) : (pulse ? 0x3b82f6 : 0x1d4ed8));
        }
      }
    }

    return {
      groundHeightAtJustice: groundHeightAtJustice,
      isOnUpperFloor: isOnUpperFloor,
      resolveUpperCollision: resolveUpperCollision,
      isExtraDrivable: isExtraDrivable,
      detectZone: detectZone,
      parkingBays: parkingBays,
      update: update,
      dispose: function () {
        for (let i = 0; i < localMats.length; i++) if (localMats[i] && localMats[i].dispose) localMats[i].dispose();
        for (let j = 0; j < localGeos.length; j++) if (localGeos[j] && localGeos[j].dispose) localGeos[j].dispose();
        for (let k = 0; k < localTex.length; k++) if (localTex[k] && localTex[k].dispose) localTex[k].dispose();
      },
    };
  }

  window.CrownPoliceCourthouse = {
    build: buildPoliceAndCourthouse,
  };
})();
