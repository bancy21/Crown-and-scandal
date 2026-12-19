/* Crown & Scandal 3D — Seoul Royal University Medical Centre (서울로얄대학교병원)
 * Complete 19-Level Walled Architectural Interior Builders
 * (B3 Engineering .. GF Atrium/ER/Intl/Retail .. 2F–14F Enclosed Departments .. 15F Wellness, Healing Garden & Helipad)
 * Engineered with camera-facing cutaway perimeter walls, InstancedMesh arrays, and kit.mergeStaticGroup
 * for zero-lag 60 FPS rendering with full departmental rooms.
 */
(function () {
  'use strict';

  const FLOOR_HEIGHT = 3.8;
  const B1_CX = 84.0;
  const B1_CZ = -76.0;
  const B1_W = 44.0; // x: 62.0 .. 106.0
  const B1_D = 30.0; // z: -91.0 .. -61.0
  const B1_X0 = B1_CX - B1_W * 0.5;
  const B1_X1 = B1_CX + B1_W * 0.5;
  const B1_Z0 = B1_CZ - B1_D * 0.5;
  const B1_Z1 = B1_CZ + B1_D * 0.5;

  // Walkable Switchback Stairwell Core (east of Elevator Lobby inside E-W corridor with South 1.25m+ bypass aisle)
  const STAIR_X0 = 97.6;
  const STAIR_X1 = 102.4;
  const STAIR_LAND_X0 = 101.0;
  const STAIR_Z0 = -77.68;
  const STAIR_Z1 = -74.84;
  const STAIR_Z_MID = -76.26;

  const FLOOR_DEFS = [
    { key: '15F', idx: 14, y: 0.12 + 14 * FLOOR_HEIGHT, kr: '15층', title: '15F · VIP Recovery, Wellness, Rooftop Healing Garden & Helipad', zone: 'VIP Wellness, Sky Healing Garden & Helipad' },
    { key: '14F', idx: 13, y: 0.12 + 13 * FLOOR_HEIGHT, kr: '14층', title: '14F · Royal & Presidential VIP Suites', zone: 'VIP Patient Accommodation Floor' },
    { key: '13F', idx: 12, y: 0.12 + 12 * FLOOR_HEIGHT, kr: '13층', title: '13F · Medical Research Labs & Academic Medicine', zone: 'Biomedical Research & Academic Medicine' },
    { key: '12F', idx: 11, y: 0.12 + 11 * FLOOR_HEIGHT, kr: '12층', title: '12F · Executive Administration & Hospital Board', zone: 'Hospital Administration & Management' },
    { key: '11F', idx: 10, y: 0.12 + 10 * FLOOR_HEIGHT, kr: '11층', title: '11F · Oncology, Radiation LINAC & Dialysis Centre', zone: 'Oncology, Chemo, LINAC & Dialysis' },
    { key: '10F', idx: 9, y: 0.12 + 9 * FLOOR_HEIGHT, kr: '10층', title: '10F · Children’s Inpatient, Clinics & Play Centre', zone: 'Paediatric Hospital Floor' },
    { key: '9F', idx: 8, y: 0.12 + 8 * FLOOR_HEIGHT, kr: '9층', title: '9F · Women’s Health, Maternity, Fertility & IVF', zone: 'Maternity, Fertility, IVF & NICU' },
    { key: '8F', idx: 7, y: 0.12 + 7 * FLOOR_HEIGHT, kr: '8층', title: '8F · Oncology, Rehab, Geriatric & Complex Wards', zone: 'Specialist & Long-Stay Care Wards' },
    { key: '7F', idx: 6, y: 0.12 + 6 * FLOOR_HEIGHT, kr: '7층', title: '7F · Specialist Medical & Surgical Wards', zone: 'Specialist Inpatient Wards' },
    { key: '6F', idx: 5, y: 0.12 + 5 * FLOOR_HEIGHT, kr: '6층', title: '6F · General Inpatient Wards (Private / 2-Bed / 4-Bed)', zone: 'General Inpatient Wards' },
    { key: '5F', idx: 4, y: 0.12 + 4 * FLOOR_HEIGHT, kr: '5층', title: '5F · Intensive Care (ICU) & High-Dependency (HDU)', zone: 'ICU & Critical Care Floor' },
    { key: '4F', idx: 3, y: 0.12 + 3 * FLOOR_HEIGHT, kr: '4층', title: '4F · Surgical Department, Operating Theatres & PACU', zone: 'Operating Theatres & Surgical Centre' },
    { key: '3F', idx: 2, y: 0.12 + 2 * FLOOR_HEIGHT, kr: '3층', title: '3F · Diagnostic Imaging (MRI/CT/PET), Labs & Endoscopy', zone: 'Diagnostic Imaging, Labs & Endoscopy' },
    { key: '2F', idx: 1, y: 0.12 + 1 * FLOOR_HEIGHT, kr: '2층', title: '2F · Outpatient Specialist Consultation Centre', zone: 'Outpatient Specialist Clinics' },
    { key: 'GF', idx: 0, y: 0.12, kr: '1층', title: 'GF · Grand Atrium, ER Wing, Intl Centre & Retail', zone: 'Grand Atrium, Emergency Wing & Public Concourse' },
    { key: 'B1', idx: -1, y: -3.8, kr: 'B1', title: 'B1 · Central Pharmacy, CSSD Sterilisation, Laundry & Logistics', zone: 'B1 Hospital Support & Clinical Logistics' },
    { key: 'B2', idx: -2, y: -7.6, kr: 'B2', title: 'B2 · Underground Parking, EV Chargers & Technical Storage', zone: 'B2 Parking & Technical Support' },
    { key: 'B3', idx: -3, y: -11.4, kr: 'B3', title: 'B3 · Central Engineering, Generators, HVAC & Medical Gas', zone: 'B3 Central Engineering Plant' },
  ];

  function createFloorManager(hCtx) {
    const THREE = hCtx.THREE;
    const kit = hCtx.kit;
    const M = hCtx.materials;
    const keepGeo = hCtx.keepGeo;
    const keepMat = hCtx.keepMat;
    const makeCanvasTex = hCtx.makeCanvasTex;
    const registerSpot = hCtx.registerSpot;
    const tagInteractable = hCtx.tagInteractable;
    const recordDispatchGossip = hCtx.recordDispatchGossip;

    const unitBox = kit.g.box1;
    const unitCyl = kit.g.cyl1;
    const stockSphGeo = keepGeo(new THREE.SphereGeometry(0.5, 10, 8));
    const stockConeGeo = keepGeo(new THREE.CylinderGeometry(0.18, 0.5, 1.0, 10));
    stockSphGeo.computeBoundingBox();
    stockSphGeo.computeBoundingSphere();
    stockConeGeo.computeBoundingBox();
    stockConeGeo.computeBoundingSphere();
    const _instDummy = new THREE.Object3D();

    const SM = {
      coral: keepMat(new THREE.MeshStandardMaterial({ color: 0xe85d44, roughness: 0.48 })),
      amber: keepMat(new THREE.MeshStandardMaterial({ color: 0xf0a830, roughness: 0.45 })),
      banana: keepMat(new THREE.MeshStandardMaterial({ color: 0xfce570, roughness: 0.42 })),
      teaGreen: keepMat(new THREE.MeshStandardMaterial({ color: 0x4ca66d, roughness: 0.46 })),
      berry: keepMat(new THREE.MeshStandardMaterial({ color: 0xc9384e, roughness: 0.46 })),
      lavender: keepMat(new THREE.MeshStandardMaterial({ color: 0xa584d6, roughness: 0.48 })),
      amberGlass: keepMat(new THREE.MeshStandardMaterial({ color: 0x9c4d18, roughness: 0.28, metalness: 0.1 })),
      cardboard: keepMat(new THREE.MeshStandardMaterial({ color: 0xc89d6c, roughness: 0.78 })),
      croissant: keepMat(new THREE.MeshStandardMaterial({ color: 0xd48b45, roughness: 0.62 })),
      chocolate: keepMat(new THREE.MeshStandardMaterial({ color: 0x593422, roughness: 0.52 })),
      cream: keepMat(new THREE.MeshStandardMaterial({ color: 0xfaf0dc, roughness: 0.55 })),
      foil: keepMat(new THREE.MeshStandardMaterial({ color: 0xcfd8e3, roughness: 0.28, metalness: 0.65 })),
    };

    function addM(parent, geo, mat, sx, sy, sz, x, y, z, rx, ry, rz) {
      const m = new THREE.Mesh(geo || unitBox, mat || M.ivoryWallMat);
      if (sx !== 1 || sy !== 1 || sz !== 1) m.scale.set(sx, sy, sz);
      m.position.set(x || 0, y || 0, z || 0);
      if (rx || ry || rz) m.rotation.set(rx || 0, ry || 0, rz || 0);
      parent.add(m);
      return m;
    }

    function addInstBoxes(parent, mat, boxes) {
      if (!boxes || !boxes.length) return null;
      const im = new THREE.InstancedMesh(unitBox, mat || M.warmGlowMat, boxes.length);
      for (let i = 0; i < boxes.length; i++) {
        const b = boxes[i];
        _instDummy.position.set(b.x || 0, b.y || 0, b.z || 0);
        _instDummy.rotation.set(b.rx || 0, b.ry || 0, b.rz || 0);
        _instDummy.scale.set(b.sx || 1, b.sy || 1, b.sz || 1);
        _instDummy.updateMatrix();
        im.setMatrixAt(i, _instDummy.matrix);
      }
      if (im.computeBoundingBox) im.computeBoundingBox();
      if (im.computeBoundingSphere) im.computeBoundingSphere();
      parent.add(im);
      return im;
    }

    function createStockBatcher(parent) {
      const buckets = new Map();
      function push(geo, mat, x, y, z, sx, sy, sz, rx, ry, rz) {
        const m = mat || M.ivoryMat;
        const g = geo || unitBox;
        let byGeo = buckets.get(m);
        if (!byGeo) {
          byGeo = new Map();
          buckets.set(m, byGeo);
        }
        let arr = byGeo.get(g);
        if (!arr) {
          arr = [];
          byGeo.set(g, arr);
        }
        arr.push({ x: x, y: y, z: z, sx: sx || 1, sy: sy || 1, sz: sz || 1, rx: rx || 0, ry: ry || 0, rz: rz || 0 });
      }
      return {
        box: function (mat, x, y, z, sx, sy, sz, rx, ry, rz) { push(unitBox, mat, x, y, z, sx, sy, sz, rx, ry, rz); },
        cyl: function (mat, x, y, z, sx, sy, sz, rx, ry, rz) { push(unitCyl, mat, x, y, z, sx, sy, sz, rx, ry, rz); },
        sph: function (mat, x, y, z, sx, sy, sz) { push(stockSphGeo, mat, x, y, z, sx, sy, sz, 0, 0, 0); },
        cone: function (mat, x, y, z, sx, sy, sz, rx, ry, rz) { push(stockConeGeo, mat, x, y, z, sx, sy, sz, rx, ry, rz); },
        flush: function () {
          buckets.forEach(function (byGeo, mat) {
            byGeo.forEach(function (items, geo) {
              if (!items.length) return;
              const im = new THREE.InstancedMesh(geo, mat, items.length);
              for (let i = 0; i < items.length; i++) {
                const it = items[i];
                _instDummy.position.set(it.x, it.y, it.z);
                _instDummy.rotation.set(it.rx, it.ry, it.rz);
                _instDummy.scale.set(it.sx, it.sy, it.sz);
                _instDummy.updateMatrix();
                im.setMatrixAt(i, _instDummy.matrix);
              }
              if (im.computeBoundingBox) im.computeBoundingBox();
              if (im.computeBoundingSphere) im.computeBoundingSphere();
              parent.add(im);
            });
          });
          buckets.clear();
        },
      };
    }

    function addColBox(list, x, z, w, d, isWall) {
      list.push({ type: 'box', minX: x - w * 0.5, maxX: x + w * 0.5, minZ: z - d * 0.5, maxZ: z + d * 0.5, isWall: Boolean(isWall) });
    }

    // Wall builders supporting multi-door arrays (doorList = [{ c, w }, ...]) or single doorCenter/doorW
    function addColWallX(parent, list, floorY, wallH, z, x0, x1, doorSpec, doorW, mat, trimMat) {
      const t = 0.22;
      const wMat = mat || M.ivoryWallMat;
      const tMat = trimMat || M.champagneMat;
      let doors = [];
      if (Array.isArray(doorSpec)) {
        doors = doorSpec.slice().sort(function (a, b) { return a.c - b.c; });
      } else if (typeof doorSpec === 'number' && doorW > 0) {
        doors = [{ c: doorSpec, w: doorW }];
      }

      let curX = Math.min(x0, x1);
      const endX = Math.max(x0, x1);
      for (let i = 0; i < doors.length; i++) {
        const dr = doors[i];
        const g0 = Math.max(curX, dr.c - dr.w * 0.5);
        const g1 = Math.min(endX, dr.c + dr.w * 0.5);
        if (g0 - curX > 0.14) {
          const wSeg = g0 - curX;
          addM(parent, unitBox, wMat, wSeg, wallH, t, curX + wSeg * 0.5, floorY + wallH * 0.5, z);
          addColBox(list, curX + wSeg * 0.5, z, wSeg, t + 0.08, true);
        }
        if (g1 - g0 > 0.4) {
          const lintelH = Math.max(0.35, wallH - 2.35);
          addM(parent, unitBox, tMat, g1 - g0, lintelH, t + 0.03, (g0 + g1) * 0.5, floorY + wallH - lintelH * 0.5, z);
          // Side door jambs
          addM(parent, unitBox, M.oakMat, 0.08, 2.35, t + 0.04, g0 + 0.04, floorY + 1.175, z);
          addM(parent, unitBox, M.oakMat, 0.08, 2.35, t + 0.04, g1 - 0.04, floorY + 1.175, z);
        }
        curX = Math.max(curX, g1);
      }
      if (endX - curX > 0.14) {
        const wRem = endX - curX;
        addM(parent, unitBox, wMat, wRem, wallH, t, curX + wRem * 0.5, floorY + wallH * 0.5, z);
        addColBox(list, curX + wRem * 0.5, z, wRem, t + 0.08, true);
      }
    }

    function addColWallZ(parent, list, floorY, wallH, x, z0, z1, doorSpec, doorW, mat, trimMat) {
      const t = 0.22;
      const wMat = mat || M.ivoryWallMat;
      const tMat = trimMat || M.champagneMat;
      let doors = [];
      if (Array.isArray(doorSpec)) {
        doors = doorSpec.slice().sort(function (a, b) { return a.c - b.c; });
      } else if (typeof doorSpec === 'number' && doorW > 0) {
        doors = [{ c: doorSpec, w: doorW }];
      }

      let curZ = Math.min(z0, z1);
      const endZ = Math.max(z0, z1);
      for (let i = 0; i < doors.length; i++) {
        const dr = doors[i];
        const g0 = Math.max(curZ, dr.c - dr.w * 0.5);
        const g1 = Math.min(endZ, dr.c + dr.w * 0.5);
        if (g0 - curZ > 0.14) {
          const dSeg = g0 - curZ;
          addM(parent, unitBox, wMat, t, wallH, dSeg, x, floorY + wallH * 0.5, curZ + dSeg * 0.5);
          addColBox(list, x, curZ + dSeg * 0.5, t + 0.08, dSeg, true);
        }
        if (g1 - g0 > 0.4) {
          const lintelH = Math.max(0.35, wallH - 2.35);
          addM(parent, unitBox, tMat, t + 0.03, lintelH, g1 - g0, x, floorY + wallH - lintelH * 0.5, (g0 + g1) * 0.5);
          addM(parent, unitBox, M.oakMat, t + 0.04, 2.35, 0.08, x, floorY + 1.175, g0 + 0.04);
          addM(parent, unitBox, M.oakMat, t + 0.04, 2.35, 0.08, x, floorY + 1.175, g1 - 0.04);
        }
        curZ = Math.max(curZ, g1);
      }
      if (endZ - curZ > 0.14) {
        const dRem = endZ - curZ;
        addM(parent, unitBox, wMat, t, wallH, dRem, x, floorY + wallH * 0.5, curZ + dRem * 0.5);
        addColBox(list, x, curZ + dRem * 0.5, t + 0.08, dRem, true);
      }
    }

    function makeBilingualSign(enText, krText, bgHex, accentHex, w, h) {
      const tex = makeCanvasTex(384, 96, function (c, cw, ch) {
        c.fillStyle = bgHex || '#24302c';
        c.fillRect(0, 0, cw, ch);
        c.strokeStyle = accentHex || '#d4af64';
        c.lineWidth = 4;
        c.strokeRect(4, 4, cw - 8, ch - 8);
        c.fillStyle = '#f8f5ef';
        c.font = 'bold 22px sans-serif';
        c.textAlign = 'center';
        c.fillText(enText, cw * 0.5, 40);
        c.fillStyle = accentHex || '#e7cf96';
        c.font = '600 19px sans-serif';
        c.fillText(krText, cw * 0.5, 72);
      });
      const mat = keepMat(new THREE.MeshBasicMaterial({ map: tex }));
      const geo = keepGeo(new THREE.PlaneGeometry(w || 2.1, h || 0.52));
      geo.computeBoundingBox();
      geo.computeBoundingSphere();
      return new THREE.Mesh(geo, mat);
    }

    function placeSign(parent, en, kr, x, y, z, rotY, bg, accent, w, h) {
      const s = makeBilingualSign(en, kr, bg, accent, w, h);
      s.position.set(x, y, z);
      s.rotation.y = rotY || 0;
      parent.add(s);
      return s;
    }

    // -----------------------------------------------------------
    // PROCEDURAL KOREAN LUXURY HOSPITAL FURNITURE & MEDICAL KITS
    // -----------------------------------------------------------
    function buildKoreanBed(opts) {
      const g = new THREE.Group();
      const o = opts || {};
      const isVip = Boolean(o.vip);
      const isPaed = Boolean(o.paed);
      addM(g, unitBox, isVip ? M.walnutMat : M.chromeMat, 1.04, 0.14, 1.98, 0, 0.24, 0);
      addM(g, unitBox, M.ivoryMat, 1.12, 0.16, 2.12, 0, 0.40, 0);
      // Contoured lower-torso-to-foot duvet resting naturally atop mattress (chest & pillow remain clear so lying actors never float or clip)
      const duvetMat = isPaed ? M.pastelSkyMat : (isVip ? M.vipSilkMat : M.wardLinenMat);
      addM(g, unitBox, duvetMat, 1.08, 0.08, 1.24, 0, 0.50, 0.36);
      const duvetRoll = new THREE.Mesh(keepGeo(new THREE.CapsuleGeometry(0.052, 0.96, 4, 8)), duvetMat);
      duvetRoll.rotation.z = Math.PI * 0.5;
      duvetRoll.position.set(0, 0.515, -0.24);
      g.add(duvetRoll);
      const pillowGeo = keepGeo(new THREE.CapsuleGeometry(0.055, 0.56, 4, 8));
      const pillowMesh = new THREE.Mesh(pillowGeo, M.porcelainMat);
      pillowMesh.rotation.z = Math.PI * 0.5;
      pillowMesh.scale.set(0.76, 1.0, 1.85);
      pillowMesh.position.set(0, 0.51, -0.78);
      g.add(pillowMesh);
      addM(g, unitBox, isVip ? M.walnutMat : M.oakMat, 1.16, 0.78, 0.10, 0, 0.68, -1.04);
      addM(g, unitBox, isVip ? M.walnutMat : M.oakMat, 1.16, 0.54, 0.10, 0, 0.48, 1.04);
      [-0.56, 0.56].forEach(function (rx) {
        addM(g, unitBox, M.ivoryMat, 0.05, 0.18, 0.96, rx, 0.62, -0.18);
      });
      addM(g, unitBox, M.oakMat, 0.44, 0.62, 0.44, -0.86, 0.31, -0.78);
      addM(g, unitCyl, M.chromeMat, 0.04, 1.75, 0.04, -0.82, 0.88, -1.02);
      addM(g, unitBox, M.chromeMat, 0.26, 0.04, 0.04, -0.72, 1.74, -1.02);
      addM(g, unitCyl, M.chromeMat, 0.04, 1.45, 0.04, 0.82, 0.72, -0.84);
      addM(g, unitBox, M.darkMetalMat, 0.42, 0.30, 0.06, 0.82, 1.42, -0.84);
      addM(g, keepGeo(new THREE.PlaneGeometry(0.36, 0.24)), M.ecgScreenMat, 1, 1, 1, 0.82, 1.42, -0.805);
      if (!o.noGuardian) {
        addM(g, unitBox, M.oakMat, 0.68, 0.16, 1.65, 1.18, 0.20, 0.1);
        addM(g, unitBox, M.creamFabricMat, 0.64, 0.14, 1.60, 1.18, 0.35, 0.1);
      }
      return g;
    }

    function buildIcuBay() {
      const g = new THREE.Group();
      addM(g, unitBox, M.sageWallMat, 2.8, 2.85, 0.16, 0, 1.425, -1.25);
      addM(g, unitBox, M.warmGlowMat, 2.2, 0.07, 0.08, 0, 2.25, -1.14);
      addM(g, unitBox, M.ivoryMat, 2.4, 0.22, 0.08, 0, 1.32, -1.14);
      const bed = buildKoreanBed({ vip: false, noGuardian: true });
      bed.position.set(0, 0, 0.05);
      g.add(bed);
      addM(g, unitBox, M.ivoryMat, 0.48, 1.25, 0.48, -0.92, 0.625, -0.65);
      addM(g, unitBox, M.darkMetalMat, 0.40, 0.32, 0.06, -0.92, 1.38, -0.60);
      addM(g, keepGeo(new THREE.PlaneGeometry(0.34, 0.24)), M.icuScreenMat, 1, 1, 1, -0.92, 1.38, -0.565);
      return g;
    }

    function buildMriScanner() {
      const g = new THREE.Group();
      addM(g, unitBox, M.ivoryMat, 2.6, 2.25, 1.45, 0, 1.125, -0.45);
      const bore = new THREE.Mesh(keepGeo(new THREE.TorusGeometry(0.58, 0.16, 12, 24)), M.champagneMat);
      bore.position.set(0, 1.12, 0.26);
      g.add(bore);
      addM(g, unitCyl, M.darkMetalMat, 0.92, 1.42, 0.92, 0, 1.12, -0.45, Math.PI * 0.5, 0, 0);
      addM(g, unitBox, M.ivoryMat, 0.72, 0.78, 1.85, 0, 0.39, 1.15);
      addM(g, unitBox, M.medicalBlueMat, 0.64, 0.08, 1.80, 0, 0.82, 1.15);
      return g;
    }

    function buildCtScanner() {
      const g = new THREE.Group();
      addM(g, unitBox, M.ivoryMat, 2.3, 1.95, 0.92, 0, 0.98, -0.35);
      const ring = new THREE.Mesh(keepGeo(new THREE.TorusGeometry(0.52, 0.14, 10, 24)), M.sageWallMat);
      ring.position.set(0, 1.05, 0.10);
      g.add(ring);
      addM(g, unitCyl, M.darkMetalMat, 0.84, 0.90, 0.84, 0, 1.05, -0.35, Math.PI * 0.5, 0, 0);
      addM(g, unitBox, M.ivoryMat, 0.68, 0.74, 1.75, 0, 0.37, 0.98);
      addM(g, unitBox, M.wardLinenMat, 0.60, 0.08, 1.65, 0, 0.78, 0.98);
      return g;
    }

    function buildLinacMachine() {
      const g = new THREE.Group();
      addM(g, unitBox, M.darkSlateMat, 1.6, 2.45, 1.4, 0, 1.225, -1.05);
      addM(g, unitBox, M.ivoryMat, 0.95, 1.15, 2.25, 0, 2.15, -0.25);
      addM(g, unitCyl, M.champagneMat, 0.35, 0.55, 0.35, 0, 1.45, 0.45);
      addM(g, unitBox, M.ivoryMat, 0.64, 0.72, 1.85, 0, 0.36, 0.65);
      addM(g, unitBox, M.surgicalBlueMat, 0.56, 0.08, 1.75, 0, 0.76, 0.65);
      return g;
    }

    function buildBacklitSupplyCabinet(w, h, d) {
      const cw = w || 2.35;
      const ch = h || 2.24;
      const cd = d || 0.56;
      const g = new THREE.Group();
      const sideT = 0.055;
      const backT = 0.04;
      // Matte white outer cabinet body + chrome toe kick
      addM(g, unitBox, M.chromeMat, cw - 0.04, 0.10, cd - 0.05, 0, 0.05, -0.01);
      addM(g, unitBox, M.ivoryMat, cw, 0.06, cd, 0, 0.13, 0);
      addM(g, unitBox, M.ivoryMat, cw, 0.08, cd, 0, ch - 0.04, 0);
      addM(g, unitBox, M.ivoryMat, sideT, ch - 0.16, cd, -cw * 0.5 + sideT * 0.5, ch * 0.5, 0);
      addM(g, unitBox, M.ivoryMat, sideT, ch - 0.16, cd, cw * 0.5 - sideT * 0.5, ch * 0.5, 0);
      addM(g, unitBox, M.ivoryMat, sideT * 0.8, ch - 0.20, cd - 0.08, 0, ch * 0.5, -0.02);
      addM(g, unitBox, M.ivoryMat, cw, ch - 0.10, backT, 0, ch * 0.5, -cd * 0.5 + backT * 0.5);
      // Warm backlit shelf interior glow panel
      addM(g, keepGeo(new THREE.PlaneGeometry(cw - 0.14, ch - 0.24)), M.cabinetGlowMat, 1, 1, 1, 0, ch * 0.5 + 0.02, -cd * 0.5 + backT + 0.008);

      // Four interior shelves + dense instanced pharmacy vials, glass bottles, saline & supply packs
      const sbCab = createStockBatcher(g);
      const shelfYs = [0.46, 0.92, 1.38, 1.82];
      const innerW = cw - 0.22;
      shelfYs.forEach(function (sy, rowIdx) {
        addM(g, unitBox, M.porcelainMat, innerW, 0.028, cd - 0.12, 0, sy, -0.01);
        const stepX = 0.21;
        for (let sx = -innerW * 0.44; sx <= innerW * 0.44; sx += stepX) {
          if (Math.abs(sx) < 0.08) continue; // clear center divider mullion
          const colMod = Math.abs(Math.round(sx * 10)) % 4;
          if (rowIdx === 0) {
            sbCab.box(colMod % 2 === 0 ? M.pastelSkyMat : M.surgicalMintMat, sx, sy + 0.11, -0.02, 0.15, 0.18, 0.22);
            sbCab.box(M.porcelainMat, sx, sy + 0.21, -0.02, 0.13, 0.025, 0.19);
          } else if (rowIdx === 1) {
            sbCab.cyl(M.ivFluidMat, sx, sy + 0.12, -0.02, 0.11, 0.20, 0.11);
            sbCab.cyl(M.surgicalBlueMat, sx, sy + 0.23, -0.02, 0.055, 0.035, 0.055);
          } else if (rowIdx === 2) {
            sbCab.cyl(colMod === 0 ? SM.amberGlass : M.porcelainMat, sx, sy + 0.11, -0.02, 0.10, 0.19, 0.10);
            sbCab.cyl(M.darkMetalMat, sx, sy + 0.21, -0.02, 0.05, 0.03, 0.05);
          } else {
            sbCab.cyl(SM.amberGlass, sx - 0.04, sy + 0.09, 0.02, 0.07, 0.15, 0.07);
            sbCab.cyl(SM.amberGlass, sx + 0.04, sy + 0.09, -0.05, 0.07, 0.15, 0.07);
            sbCab.box(M.ivoryMat, sx, sy + 0.17, 0.02, 0.04, 0.025, 0.04);
          }
        }
      });
      sbCab.flush();

      // Framed crystal-clear glass double doors + vertical chrome bar handles
      const doorW = (cw - sideT * 2 - 0.02) * 0.5;
      const doorH = ch - 0.22;
      const doorY = ch * 0.5 + 0.02;
      const frontZ = cd * 0.5 - 0.015;
      [-1, 1].forEach(function (sd) {
        const dx = sd * (doorW * 0.5 + 0.006);
        addM(g, unitBox, M.clearObsGlassMat, doorW - 0.08, doorH - 0.08, 0.016, dx, doorY, frontZ);
        addM(g, unitBox, M.ivoryMat, doorW, 0.04, 0.03, dx, doorY + doorH * 0.5 - 0.02, frontZ);
        addM(g, unitBox, M.ivoryMat, doorW, 0.04, 0.03, dx, doorY - doorH * 0.5 + 0.02, frontZ);
        addM(g, unitBox, M.ivoryMat, 0.04, doorH, 0.03, dx - doorW * 0.5 + 0.02, doorY, frontZ);
        addM(g, unitBox, M.ivoryMat, 0.04, doorH, 0.03, dx + doorW * 0.5 - 0.02, doorY, frontZ);
        // Chrome vertical door handle near center
        addM(g, unitCyl, M.chromeMat, 0.022, 0.24, 0.022, sd * 0.065, doorY - 0.04, frontZ + 0.028);
      });
      return g;
    }

    function emitClinicalScrubStation(parent, cols, x, y, z, ry) {
      const g = new THREE.Group();
      // Stainless steel double scrub sink cabinet (0.94m height leaves observation window above crystal clear!)
      addM(g, unitBox, M.stainlessMat, 1.82, 0.58, 0.62, 0, 0.29, 0);
      addM(g, unitBox, M.stainlessMat, 1.86, 0.34, 0.66, 0, 0.75, 0);
      // Recessed deep stainless sink well inset on top
      addM(g, unitBox, M.darkSlateMat, 1.56, 0.03, 0.44, 0, 0.925, 0.03);
      addM(g, unitBox, M.stainlessMat, 1.84, 0.16, 0.06, 0, 1.00, -0.29);
      // Twin gooseneck curved automatic chrome surgical faucets + soap/antiseptic pumps
      [-0.46, 0.46].forEach(function (ox) {
        addM(g, unitCyl, M.chromeMat, 0.045, 0.26, 0.045, ox, 1.05, -0.20);
        const spoutCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(ox, 1.16, -0.20),
          new THREE.Vector3(ox, 1.25, -0.14),
          new THREE.Vector3(ox, 1.22, -0.03),
          new THREE.Vector3(ox, 1.13, 0.02),
        ]);
        const spoutGeo = keepGeo(new THREE.TubeGeometry(spoutCurve, 10, 0.014, 7, false));
        const spout = new THREE.Mesh(spoutGeo, M.chromeMat);
        g.add(spout);
        // Chlorhexidine soap dispenser & sensor box
        addM(g, unitBox, M.pastelSkyMat, 0.11, 0.16, 0.08, ox + 0.18, 1.04, -0.22);
        addM(g, unitCyl, M.chromeMat, 0.028, 0.06, 0.028, ox + 0.18, 1.14, -0.19);
      });
      // Nitrile glove dispenser & sterile hand brush pack on right end
      addM(g, unitBox, M.surgicalBlueMat, 0.22, 0.10, 0.14, 0.72, 0.98, -0.20);
      g.position.set(x, y, z);
      g.rotation.y = ry || 0;
      parent.add(g);
      if (cols) {
        const isRot90 = Math.abs(Math.sin(ry || 0)) > 0.7;
        addColBox(cols, x, z, isRot90 ? 0.72 : 1.92, isRot90 ? 1.92 : 0.72);
      }
      return g;
    }

    function buildGlazedPartitionX(parent, cols, floorY, wallH, z, x0, x1, doorSpec, glassRange) {
      const t = 0.18;
      const sillH = 1.00;
      const glassTop = 2.68;
      const doors = Array.isArray(doorSpec) ? doorSpec.slice().sort(function (a, b) { return a.c - b.c; }) : (doorSpec ? [doorSpec] : []);
      const curMin = Math.min(x0, x1);
      const curMax = Math.max(x0, x1);

      function emitSpan(sa, sb) {
        if (sb - sa <= 0.12) return;
        const gA = glassRange ? Math.max(sa, glassRange[0]) : sb;
        const gB = glassRange ? Math.min(sb, glassRange[1]) : sb;
        if (gB - gA > 0.45) {
          if (gA - sa > 0.12) {
            addM(parent, unitBox, M.ivoryWallMat, gA - sa, wallH, t, (sa + gA) * 0.5, floorY + wallH * 0.5, z);
            addColBox(cols, (sa + gA) * 0.5, z, gA - sa, t + 0.08, true);
          }
          const gw = gB - gA;
          const gcx = (gA + gB) * 0.5;
          // Knee wall (isWall: false so camera sees right through observation glass!)
          addM(parent, unitBox, M.ivoryWallMat, gw, sillH, t, gcx, floorY + sillH * 0.5, z);
          addM(parent, unitBox, M.stainlessMat, gw, 0.05, t + 0.04, gcx, floorY + sillH + 0.025, z);
          addColBox(cols, gcx, z, gw, t + 0.08, false);
          // Crystal-clear observation glass + aluminum mullions + header beam
          addM(parent, unitBox, M.clearObsGlassMat, gw - 0.10, glassTop - sillH - 0.06, 0.035, gcx, floorY + (sillH + glassTop) * 0.5, z);
          addM(parent, unitBox, M.darkSlateMat, 0.06, glassTop - sillH, t * 0.9, gA + 0.03, floorY + (sillH + glassTop) * 0.5, z);
          addM(parent, unitBox, M.darkSlateMat, 0.06, glassTop - sillH, t * 0.9, gB - 0.03, floorY + (sillH + glassTop) * 0.5, z);
          if (gw > 2.6) {
            addM(parent, unitBox, M.darkSlateMat, 0.05, glassTop - sillH, t * 0.78, gcx, floorY + (sillH + glassTop) * 0.5, z);
          }
          addM(parent, unitBox, M.ivoryWallMat, gw, Math.max(0.22, wallH - glassTop), t, gcx, floorY + (wallH + glassTop) * 0.5, z);
          if (sb - gB > 0.12) {
            addM(parent, unitBox, M.ivoryWallMat, sb - gB, wallH, t, (gB + sb) * 0.5, floorY + wallH * 0.5, z);
            addColBox(cols, (gB + sb) * 0.5, z, sb - gB, t + 0.08, true);
          }
        } else {
          addM(parent, unitBox, M.ivoryWallMat, sb - sa, wallH, t, (sa + sb) * 0.5, floorY + wallH * 0.5, z);
          addColBox(cols, (sa + sb) * 0.5, z, sb - sa, t + 0.08, true);
        }
      }

      let curX = curMin;
      for (let i = 0; i < doors.length; i++) {
        const dr = doors[i];
        const d0 = Math.max(curX, dr.c - (dr.w || 2.2) * 0.5);
        const d1 = Math.min(curMax, dr.c + (dr.w || 2.2) * 0.5);
        emitSpan(curX, d0);
        if (d1 - d0 > 0.4) {
          const lintelH = Math.max(0.32, wallH - 2.38);
          addM(parent, unitBox, M.champagneMat, d1 - d0, lintelH, t + 0.03, (d0 + d1) * 0.5, floorY + wallH - lintelH * 0.5, z);
          addM(parent, unitBox, M.stainlessMat, 0.07, 2.38, t + 0.04, d0 + 0.035, floorY + 1.19, z);
          addM(parent, unitBox, M.stainlessMat, 0.07, 2.38, t + 0.04, d1 - 0.035, floorY + 1.19, z);
        }
        curX = Math.max(curX, d1);
      }
      emitSpan(curX, curMax);
    }

    function buildGlazedPartitionZ(parent, cols, floorY, wallH, x, z0, z1, glassRange) {
      const t = 0.18;
      const sillH = 1.00;
      const glassTop = 2.68;
      const minZ = Math.min(z0, z1);
      const maxZ = Math.max(z0, z1);
      const gA = glassRange ? Math.max(minZ, glassRange[0]) : maxZ;
      const gB = glassRange ? Math.min(maxZ, glassRange[1]) : maxZ;

      if (gA - minZ > 0.12) {
        addM(parent, unitBox, M.tileWallMat, t, wallH, gA - minZ, x, floorY + wallH * 0.5, (minZ + gA) * 0.5);
        addColBox(cols, x, (minZ + gA) * 0.5, t + 0.08, gA - minZ, true);
      }
      if (gB - gA > 0.45) {
        const gd = gB - gA;
        const gcz = (gA + gB) * 0.5;
        addM(parent, unitBox, M.tileWallMat, t, sillH, gd, x, floorY + sillH * 0.5, gcz);
        addM(parent, unitBox, M.stainlessMat, t + 0.04, 0.05, gd, x, floorY + sillH + 0.025, gcz);
        addColBox(cols, x, gcz, t + 0.08, gd, false);
        addM(parent, unitBox, M.clearObsGlassMat, 0.035, glassTop - sillH - 0.06, gd - 0.10, x, floorY + (sillH + glassTop) * 0.5, gcz);
        addM(parent, unitBox, M.darkSlateMat, t * 0.9, glassTop - sillH, 0.06, x, floorY + (sillH + glassTop) * 0.5, gA + 0.03);
        addM(parent, unitBox, M.darkSlateMat, t * 0.9, glassTop - sillH, 0.06, x, floorY + (sillH + glassTop) * 0.5, gB - 0.03);
        if (gd > 2.8) {
          addM(parent, unitBox, M.darkSlateMat, t * 0.78, glassTop - sillH, 0.05, x, floorY + (sillH + glassTop) * 0.5, gcz);
        }
        addM(parent, unitBox, M.tileWallMat, t, Math.max(0.22, wallH - glassTop), gd, x, floorY + (wallH + glassTop) * 0.5, gcz);
      }
      if (maxZ - gB > 0.12) {
        addM(parent, unitBox, M.tileWallMat, t, wallH, maxZ - gB, x, floorY + wallH * 0.5, (gB + maxZ) * 0.5);
        addColBox(cols, x, (gB + maxZ) * 0.5, t + 0.08, maxZ - gB, true);
      }
    }

    function buildOperatingTheatre(title, krTitle) {
      const g = new THREE.Group();
      // 1) Sculpted Hydraulic OR Pedestal Table + Rounded Cushioned Segmented Deck + Curved Drape Arch + Padded IV Armboard
      addM(g, unitCyl, M.stainlessMat, 0.62, 0.06, 0.94, 0, 0.03, 0);
      addM(g, unitCyl, M.stainlessMat, 0.48, 0.04, 0.78, 0, 0.08, 0);
      addM(g, unitCyl, M.chromeMat, 0.26, 0.62, 0.26, 0, 0.39, 0);
      addM(g, unitCyl, M.darkSlateMat, 0.30, 0.24, 0.30, 0, 0.36, 0);
      const orFrameGeo = keepGeo((function () {
        const sh = new THREE.Shape();
        const hw = 0.36, hd = 0.96, r = 0.10;
        sh.moveTo(-hw + r, -hd); sh.lineTo(hw - r, -hd); sh.quadraticCurveTo(hw, -hd, hw, -hd + r);
        sh.lineTo(hw, hd - r); sh.quadraticCurveTo(hw, hd, hw - r, hd);
        sh.lineTo(-hw + r, hd); sh.quadraticCurveTo(-hw, hd, -hw, hd - r);
        sh.lineTo(-hw, -hd + r); sh.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
        const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2, curveSegments: 8 });
        eg.rotateX(-Math.PI * 0.5);
        return eg;
      })());
      const orPadGeo = keepGeo((function () {
        const sh = new THREE.Shape();
        const hw = 0.38, hd = 0.96, r = 0.12;
        sh.moveTo(-hw + r, -hd); sh.lineTo(hw - r, -hd); sh.quadraticCurveTo(hw, -hd, hw, -hd + r);
        sh.lineTo(hw, hd - r); sh.quadraticCurveTo(hw, hd, hw - r, hd);
        sh.lineTo(-hw + r, hd); sh.quadraticCurveTo(-hw, hd, -hw, hd - r);
        sh.lineTo(-hw, -hd + r); sh.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
        const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.075, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.018, bevelSegments: 2, curveSegments: 10 });
        eg.rotateX(-Math.PI * 0.5);
        return eg;
      })());
      const orFrame = new THREE.Mesh(orFrameGeo, M.darkSlateMat);
      orFrame.position.y = 0.68;
      const orPad = new THREE.Mesh(orPadGeo, M.ivoryMat);
      orPad.position.y = 0.745;
      g.add(orFrame, orPad);
      // Ergonomic contoured headrest cushion + Padded IV Armboard (+X) for abducted surgical arm
      const headPad = new THREE.Mesh(keepGeo(new THREE.CapsuleGeometry(0.055, 0.22, 4, 8)), M.ivoryMat);
      headPad.rotation.z = Math.PI * 0.5;
      headPad.position.set(0, 0.84, -0.82);
      const armBoard = new THREE.Mesh(keepGeo(new THREE.CapsuleGeometry(0.085, 0.42, 4, 8)), M.ivoryMat);
      armBoard.rotation.z = Math.PI * 0.5;
      armBoard.scale.set(0.55, 1.0, 1.0);
      armBoard.position.set(0.50, 0.79, -0.26);
      g.add(headPad, armBoard);
      [-0.41, 0.41].forEach(function (rx) {
        addM(g, unitCyl, M.chromeMat, 0.018, 1.56, 0.018, rx, 0.72, 0.04, Math.PI * 0.5, 0, 0);
      });
      // Arched curved cylindrical sterile blue drape covering hips-to-feet (leaving chest, head & IV arm cleanly exposed!)
      const drapeArchGeo = keepGeo(new THREE.CylinderGeometry(0.42, 0.42, 1.18, 18, 1, false, -Math.PI * 0.5, Math.PI));
      const drapeArch = new THREE.Mesh(drapeArchGeo, M.surgicalDrapeMat);
      drapeArch.rotation.x = Math.PI * 0.5;
      drapeArch.scale.set(1.06, 1.0, 0.54);
      drapeArch.position.set(0, 0.81, 0.30);
      g.add(drapeArch);
      // Curved stainless anesthesia drape screen bar above patient shoulders
      const screenCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.42, 0.74, -0.34),
        new THREE.Vector3(-0.42, 1.18, -0.34),
        new THREE.Vector3(0.42, 1.18, -0.34),
        new THREE.Vector3(0.42, 0.74, -0.34),
      ]);
      const screenPole = new THREE.Mesh(keepGeo(new THREE.TubeGeometry(screenCurve, 14, 0.013, 6, false)), M.chromeMat);
      g.add(screenPole);

      // 2) Twin Articulated Ceiling Surgical Light Booms + Circular Multi-Pod LED Dishes
      addM(g, unitCyl, M.ivoryMat, 0.24, 0.10, 0.24, 0, 3.22, -0.12);
      addM(g, unitCyl, M.chromeMat, 0.15, 0.44, 0.15, 0, 2.98, -0.12);
      [-1, 1].forEach(function (sd) {
        const armCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, 2.86, -0.12),
          new THREE.Vector3(sd * 0.46, 2.82, -0.08),
          new THREE.Vector3(sd * 0.68, 2.66, 0.14),
          new THREE.Vector3(sd * 0.64, 2.50, 0.18),
        ]);
        const boomArm = new THREE.Mesh(keepGeo(new THREE.TubeGeometry(armCurve, 14, 0.032, 8, false)), M.ivoryMat);
        g.add(boomArm);
        // Sculpted domed dish + ring of 6 warm LED emitter pods + green sterile focus handle
        const dishGrp = new THREE.Group();
        dishGrp.position.set(sd * 0.64, 2.44, 0.18);
        dishGrp.rotation.set(0.24, 0, sd * -0.26);
        const dishDome = new THREE.Mesh(keepGeo(new THREE.SphereGeometry(0.42, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.38)), M.ivoryMat);
        dishDome.scale.set(1.0, 0.36, 1.0);
        dishGrp.add(dishDome);
        addM(dishGrp, unitCyl, M.stainlessMat, 0.84, 0.03, 0.84, 0, -0.015, 0);
        for (let p = 0; p < 6; p++) {
          const pa = (p / 6) * Math.PI * 2;
          addM(dishGrp, unitCyl, M.warmGlowMat, 0.16, 0.025, 0.16, Math.cos(pa) * 0.24, -0.032, Math.sin(pa) * 0.24);
        }
        addM(dishGrp, unitCyl, M.surgicalMintMat, 0.045, 0.16, 0.045, 0, -0.10, 0);
        g.add(dishGrp);
      });

      // 3) Detailed Anesthesia & Vital-Signs Workstation (-0.98, 0, -1.06) angled toward center
      const anes = new THREE.Group();
      anes.position.set(-0.98, 0, -1.06);
      anes.rotation.y = 0.36;
      addM(anes, unitBox, M.stainlessMat, 0.72, 0.08, 0.56, 0, 0.07, 0);
      addM(anes, unitBox, M.ivoryMat, 0.68, 0.96, 0.50, 0, 0.58, 0);
      [0.28, 0.52, 0.76].forEach(function (dy) {
        addM(anes, unitBox, M.stainlessMat, 0.58, 0.18, 0.025, 0, dy, 0.255);
        addM(anes, unitBox, M.chromeMat, 0.24, 0.02, 0.03, 0, dy + 0.04, 0.275);
      });
      // Top recessed ventilator bellows + gas flow gauges & oxygen cylinders
      addM(anes, unitCyl, M.clearObsGlassMat, 0.18, 0.26, 0.18, -0.16, 1.18, 0.06);
      addM(anes, unitCyl, M.surgicalBlueMat, 0.13, 0.18, 0.13, -0.16, 1.16, 0.06);
      addM(anes, unitBox, M.darkSlateMat, 0.62, 0.26, 0.18, 0, 1.18, -0.10);
      addM(anes, unitCyl, M.emeraldMat, 0.11, 0.55, 0.11, -0.40, 0.52, -0.10);
      addM(anes, unitCyl, M.medicalBlueMat, 0.11, 0.55, 0.11, -0.40, 0.52, 0.06);
      // Large vibrant telemetry ECG/CO2 monitor angled toward theatre
      addM(anes, unitCyl, M.chromeMat, 0.045, 0.28, 0.045, 0.04, 1.38, -0.05);
      addM(anes, unitBox, M.darkMetalMat, 0.64, 0.42, 0.06, 0.04, 1.56, 0.02);
      addM(anes, keepGeo(new THREE.PlaneGeometry(0.58, 0.36)), M.ecgScreenMat, 1, 1, 1, 0.04, 1.56, 0.055);
      // Corrugated ventilator breathing circuit loop
      const hoseCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.32, 0.98, 0.20),
        new THREE.Vector3(0.54, 0.88, 0.42),
        new THREE.Vector3(0.68, 0.86, 0.64),
      ]);
      anes.add(new THREE.Mesh(keepGeo(new THREE.TubeGeometry(hoseCurve, 12, 0.018, 7, false)), M.surgicalBlueMat));
      g.add(anes);

      // 4) Rolling Stainless IV Drip Stand + Clear Liquid IV Bag + Tubing to IV Armboard (+0.74, 0, -0.58)
      const iv = new THREE.Group();
      iv.position.set(0.74, 0, -0.58);
      for (let leg = 0; leg < 5; leg++) {
        const ang = (leg / 5) * Math.PI * 2;
        addM(iv, unitBox, M.chromeMat, 0.032, 0.032, 0.24, Math.sin(ang) * 0.12, 0.05, Math.cos(ang) * 0.12, 0, ang, 0);
        addM(iv, unitCyl, M.darkMetalMat, 0.035, 0.035, 0.035, Math.sin(ang) * 0.23, 0.02, Math.cos(ang) * 0.23);
      }
      addM(iv, unitCyl, M.chromeMat, 0.04, 1.88, 0.04, 0, 0.98, 0);
      addM(iv, unitBox, M.chromeMat, 0.26, 0.025, 0.025, 0, 1.91, 0);
      const ivBagMesh = new THREE.Mesh(keepGeo(new THREE.CapsuleGeometry(0.045, 0.12, 4, 8)), M.ivFluidMat);
      ivBagMesh.scale.set(1.0, 1.0, 0.48);
      ivBagMesh.position.set(-0.09, 1.72, 0);
      iv.add(ivBagMesh);
      addM(iv, unitCyl, M.clearObsGlassMat, 0.026, 0.075, 0.026, -0.09, 1.56, 0);
      const ivLineCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.09, 1.52, 0),
        new THREE.Vector3(-0.14, 1.24, 0.10),
        new THREE.Vector3(-0.20, 0.98, 0.24),
        new THREE.Vector3(-0.24, 0.85, 0.34),
      ]);
      iv.add(new THREE.Mesh(keepGeo(new THREE.TubeGeometry(ivLineCurve, 12, 0.005, 5, false)), M.clearObsGlassMat));
      g.add(iv);

      // 5) Rolling Curved Stainless Mayo Instrument Tray Stand (-0.88, 0, +0.82)
      const mayo = new THREE.Group();
      mayo.position.set(-0.88, 0, 0.82);
      mayo.rotation.y = 0.25;
      addM(mayo, unitBox, M.stainlessMat, 0.54, 0.035, 0.045, 0, 0.03, -0.20);
      [-0.24, 0.24].forEach(function (ox) {
        addM(mayo, unitBox, M.stainlessMat, 0.045, 0.035, 0.44, ox, 0.03, 0);
      });
      addM(mayo, unitCyl, M.chromeMat, 0.036, 0.84, 0.036, 0, 0.45, -0.18);
      const mayoTopGeo = keepGeo((function () {
        const sh = new THREE.Shape();
        const hw = 0.34, hd = 0.22, r = 0.06;
        sh.moveTo(-hw + r, -hd); sh.lineTo(hw - r, -hd); sh.quadraticCurveTo(hw, -hd, hw, -hd + r);
        sh.lineTo(hw, hd - r); sh.quadraticCurveTo(hw, hd, hw - r, hd);
        sh.lineTo(-hw + r, hd); sh.quadraticCurveTo(-hw, hd, -hw, hd - r);
        sh.lineTo(-hw, -hd + r); sh.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
        const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.025, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2, curveSegments: 8 });
        eg.rotateX(-Math.PI * 0.5);
        return eg;
      })());
      const mayoDeck = new THREE.Mesh(mayoTopGeo, M.stainlessMat);
      mayoDeck.position.set(0, 0.87, 0.02);
      const mayoCloth = new THREE.Mesh(mayoTopGeo, M.surgicalDrapeMat);
      mayoCloth.scale.set(0.88, 0.65, 0.84);
      mayoCloth.position.set(0, 0.895, 0.02);
      mayo.add(mayoDeck, mayoCloth);
      // Curved kidney basin, scalpels, forceps & folded surgical gauze
      addM(mayo, unitCyl, M.stainlessMat, 0.16, 0.04, 0.09, 0.16, 0.925, 0.02);
      [-0.14, -0.08, -0.02].forEach(function (tx, ti) {
        const sc = new THREE.Mesh(keepGeo(new THREE.CapsuleGeometry(0.006, 0.17, 3, 6)), M.chromeMat);
        sc.rotation.set(Math.PI * 0.5, 0, (ti - 1) * 0.12);
        sc.position.set(tx, 0.916, 0.02);
        mayo.add(sc);
      });
      addM(mayo, unitCyl, M.porcelainMat, 0.14, 0.032, 0.12, -0.16, 0.922, -0.09);
      g.add(mayo);

      if (title) placeSign(g, title, krTitle || '수술실', 0, 2.48, -1.85, 0, '#165b73', '#9ae4f7', 1.85, 0.42);
      return g;
    }

    function buildDialysisBay() {
      const g = new THREE.Group();
      addM(g, unitBox, M.creamFabricMat, 0.78, 0.42, 1.25, 0, 0.24, 0.15);
      addM(g, unitBox, M.creamFabricMat, 0.76, 0.68, 0.24, 0, 0.68, -0.42, -0.25, 0, 0);
      addM(g, unitBox, M.ivoryMat, 0.44, 1.28, 0.44, 0.74, 0.64, -0.32);
      addM(g, unitBox, M.darkMetalMat, 0.38, 0.28, 0.05, 0.74, 1.38, -0.10);
      addM(g, keepGeo(new THREE.PlaneGeometry(0.32, 0.22)), M.icuScreenMat, 1, 1, 1, 0.74, 1.38, -0.07);
      return g;
    }

    function buildConsultDesk() {
      const g = new THREE.Group();
      addM(g, unitBox, M.oakMat, 1.55, 0.74, 0.74, 0, 0.37, 0);
      addM(g, unitBox, M.ivoryMat, 1.60, 0.06, 0.78, 0, 0.76, 0);
      addM(g, unitBox, M.darkMetalMat, 0.48, 0.32, 0.05, -0.22, 1.02, 0);
      addM(g, unitBox, M.sageWallMat, 0.46, 0.44, 0.46, 0, 0.24, -0.68);
      addM(g, unitBox, M.sageWallMat, 0.46, 0.44, 0.46, 0.15, 0.24, 0.68);
      return g;
    }

    function buildLabBench() {
      const g = new THREE.Group();
      addM(g, unitBox, M.ivoryMat, 2.2, 0.88, 0.78, 0, 0.44, 0);
      addM(g, unitBox, M.darkSlateMat, 2.26, 0.06, 0.82, 0, 0.90, 0);
      addM(g, unitBox, M.chromeMat, 0.32, 0.36, 0.28, -0.58, 1.10, 0);
      addM(g, unitCyl, M.darkMetalMat, 0.16, 0.32, 0.16, 0.05, 1.08, 0);
      addM(g, unitBox, M.medicalBlueMat, 0.38, 0.24, 0.28, 0.62, 1.05, 0);
      return g;
    }

    function addLoungeSofaGroup(grp, cols, x, y, z, mat) {
      addM(grp, unitBox, mat || M.creamFabricMat, 2.2, 0.42, 0.85, x, y + 0.21, z);
      addM(grp, unitBox, mat || M.creamFabricMat, 2.2, 0.48, 0.18, x, y + 0.55, z - 0.34);
      addM(grp, unitBox, M.oakMat, 1.1, 0.36, 0.62, x, y + 0.18, z + 1.05);
      addColBox(cols, x, z + 0.2, 2.3, 1.6);
    }

    function addPlantPot(grp, cols, x, y, z) {
      addM(grp, unitCyl, M.oakMat, 0.44, 0.52, 0.44, x, y + 0.26, z);
      addM(grp, unitCyl, M.trunkMat, 0.12, 1.05, 0.12, x, y + 0.85, z);
      addM(grp, keepGeo(new THREE.DodecahedronGeometry(0.55, 1)), M.foliageMat, 1, 1.2, 1, x, y + 1.55, z);
      addColBox(cols, x, z, 0.55, 0.55);
    }

    // Add Nurse Counter + Cabinet + Overhead Lighting Strip for a floor wing
    function addNursingHub(grp, staticGrp, cols, x, y, z, enTitle, krTitle, wallMat) {
      addM(staticGrp, unitBox, wallMat || M.sageWallMat, 4.4, 0.96, 1.05, x, y + 0.48, z);
      addM(staticGrp, unitBox, M.warmGlowMat, 4.46, 0.05, 1.10, x, y + 0.98, z);
      addM(staticGrp, unitBox, M.porcelainMat, 4.54, 0.07, 1.16, x, y + 1.04, z);
      addM(staticGrp, unitBox, M.darkMetalMat, 0.54, 0.36, 0.06, x - 0.9, y + 1.28, z);
      addM(staticGrp, unitBox, M.darkMetalMat, 0.54, 0.36, 0.06, x + 0.9, y + 1.28, z);
      addM(staticGrp, keepGeo(new THREE.PlaneGeometry(0.46, 0.28)), M.icuScreenMat, 1, 1, 1, x - 0.9, y + 1.28, z + 0.036);
      addM(staticGrp, keepGeo(new THREE.PlaneGeometry(0.46, 0.28)), M.ecgScreenMat, 1, 1, 1, x + 0.9, y + 1.28, z + 0.036);
      addColBox(cols, x, z, 4.6, 1.25);
      if (enTitle) placeSign(staticGrp, enTitle, krTitle || '간호스테이션', x, y + 2.55, z, 0, '#224236', '#d8f5cb', 3.0, 0.48);
    }

    // Corridor ceiling lighting strip array (InstancedMesh -> 1 draw call per floor!)
    function addCorridorLights(grp, y, customBoxes) {
      const boxes = customBoxes || [
        { x: 70.0, y: y + 3.25, z: -75.5, sx: 6.0, sy: 0.06, sz: 0.42 },
        { x: 80.0, y: y + 3.25, z: -75.5, sx: 6.0, sy: 0.06, sz: 0.42 },
        { x: 90.0, y: y + 3.25, z: -75.5, sx: 6.0, sy: 0.06, sz: 0.42 },
        { x: 100.0, y: y + 3.25, z: -75.5, sx: 5.5, sy: 0.06, sz: 0.42 },
        { x: 67.0, y: y + 3.25, z: -66.5, sx: 4.5, sy: 0.06, sz: 0.42 },
        { x: 67.0, y: y + 3.25, z: -84.5, sx: 4.5, sy: 0.06, sz: 0.42 },
        { x: 100.0, y: y + 3.25, z: -66.5, sx: 4.5, sy: 0.06, sz: 0.42 },
        { x: 100.0, y: y + 3.25, z: -84.5, sx: 4.5, sy: 0.06, sz: 0.42 },
      ];
      const cGrp = new THREE.Group();
      cGrp.userData.noMerge = true;
      addInstBoxes(cGrp, M.warmGlowMat, boxes);
      grp.add(cGrp);
      return cGrp;
    }

    // Reusable research-backed hospital furniture & clinical equipment builders (batched cleanly!)
    function emitBedHeadUnit(sb, x, y, z, w, rotY) {
      const span = w || 2.1;
      const dx = Math.cos(rotY || 0);
      const dz = -Math.sin(rotY || 0);
      sb.box(M.ivoryMat, x, y + 1.38, z, span, 0.24, 0.08, 0, rotY || 0, 0);
      sb.box(M.warmGlowMat, x, y + 1.54, z, span * 0.92, 0.05, 0.06, 0, rotY || 0, 0);
      sb.cyl(M.emeraldMat, x - dx * 0.42, y + 1.38, z - dz * 0.42, 0.06, 0.08, 0.06, Math.PI * 0.5, rotY || 0, 0);
      sb.cyl(M.champagneMat, x - dx * 0.16, y + 1.38, z - dz * 0.16, 0.06, 0.08, 0.06, Math.PI * 0.5, rotY || 0, 0);
      sb.cyl(SM.amber, x + dx * 0.12, y + 1.38, z + dz * 0.12, 0.06, 0.08, 0.06, Math.PI * 0.5, rotY || 0, 0);
      sb.box(M.erRedMat, x + dx * 0.44, y + 1.38, z + dz * 0.44, 0.10, 0.10, 0.09, 0, rotY || 0, 0);
    }

    function emitCrashCart(sb, cols, x, y, z) {
      sb.box(M.erRedMat, x, y + 0.52, z, 0.78, 0.88, 0.52);
      sb.box(M.chromeMat, x, y + 0.99, z, 0.82, 0.05, 0.56);
      sb.box(M.chromeMat, x + 0.44, y + 0.92, z, 0.06, 0.06, 0.46);
      sb.box(M.darkMetalMat, x - 0.14, y + 1.16, z, 0.34, 0.28, 0.26);
      sb.box(M.ecgScreenMat, x - 0.14, y + 1.18, z + 0.136, 0.28, 0.20, 0.02);
      sb.cyl(M.emeraldMat, x + 0.24, y + 0.62, z - 0.32, 0.12, 0.72, 0.12);
      if (cols) addColBox(cols, x, z, 0.88, 0.64);
    }

    function emitOverbedTable(sb, x, y, z) {
      sb.box(M.chromeMat, x, y + 0.04, z, 0.58, 0.04, 0.38);
      sb.cyl(M.chromeMat, x - 0.24, y + 0.42, z, 0.045, 0.74, 0.045);
      sb.box(M.lightWoodMat, x + 0.04, y + 0.80, z, 0.68, 0.04, 0.38);
      sb.cyl(M.porcelainMat, x + 0.14, y + 0.86, z, 0.10, 0.08, 0.10);
    }

    function emitComputerOnWheels(sb, cols, x, y, z, ry) {
      const r = ry || 0;
      sb.box(M.chromeMat, x, y + 0.06, z, 0.46, 0.08, 0.46, 0, r, 0);
      sb.cyl(M.chromeMat, x, y + 0.56, z, 0.06, 0.96, 0.06);
      sb.box(M.ivoryMat, x, y + 1.02, z, 0.48, 0.06, 0.36, 0, r, 0);
      sb.box(M.darkMetalMat, x, y + 1.24, z, 0.42, 0.28, 0.05, 0, r, 0);
      sb.box(M.icuScreenMat, x - Math.sin(r) * 0.03, y + 1.24, z + Math.cos(r) * 0.03, 0.38, 0.22, 0.02, 0, r, 0);
      if (cols) addColBox(cols, x, z, 0.55, 0.52);
    }

    function emitWaitingBeam(sb, cols, x, y, z, count, rotY, seatMat) {
      const n = count || 3;
      const ry = rotY || 0;
      const span = n * 0.58;
      const sMat = seatMat || M.medicalBlueMat;
      sb.box(M.chromeMat, x, y + 0.24, z, span, 0.06, 0.12, 0, ry, 0);
      for (let i = 0; i < n; i++) {
        const off = (i - (n - 1) * 0.5) * 0.58;
        const sx = x + Math.cos(ry) * off;
        const sz = z - Math.sin(ry) * off;
        sb.box(sMat, sx, y + 0.44, sz, 0.48, 0.07, 0.46, 0, ry, 0);
        sb.box(sMat, sx - Math.sin(ry) * -0.20, y + 0.70, sz - Math.cos(ry) * 0.20, 0.48, 0.46, 0.07, 0, ry, 0);
      }
      if (cols) addColBox(cols, x, z, ry ? 0.65 : span + 0.1, ry ? span + 0.1 : 0.65);
    }

    function emitScrubSink(sb, cols, x, y, z) {
      sb.box(M.chromeMat, x, y + 0.52, z, 1.55, 0.88, 0.62);
      sb.box(M.chromeMat, x, y + 1.22, z - 0.27, 1.55, 0.55, 0.08);
      [-0.42, 0.42].forEach(function (ox) {
        sb.cyl(M.chromeMat, x + ox, y + 1.16, z - 0.14, 0.05, 0.26, 0.05);
        sb.box(M.pastelSkyMat, x + ox, y + 1.28, z - 0.21, 0.14, 0.20, 0.08);
      });
      if (cols) addColBox(cols, x, z, 1.65, 0.72);
    }

    function emitUltrasoundCart(sb, cols, x, y, z) {
      sb.box(M.ivoryMat, x, y + 0.48, z, 0.56, 0.86, 0.62);
      sb.box(M.darkMetalMat, x, y + 0.94, z, 0.52, 0.08, 0.42);
      sb.box(M.darkMetalMat, x, y + 1.28, z - 0.12, 0.46, 0.34, 0.05);
      sb.box(M.icuScreenMat, x, y + 1.28, z - 0.09, 0.40, 0.28, 0.02);
      sb.cyl(M.pastelSkyMat, x + 0.24, y + 0.98, z + 0.14, 0.06, 0.18, 0.06);
      if (cols) addColBox(cols, x, z, 0.66, 0.72);
    }

    function emitVentilatorCart(sb, x, y, z) {
      sb.box(M.ivoryMat, x, y + 0.52, z, 0.42, 0.96, 0.42);
      sb.box(M.darkMetalMat, x, y + 1.22, z, 0.38, 0.30, 0.06);
      sb.box(M.icuScreenMat, x, y + 1.22, z + 0.036, 0.34, 0.24, 0.02);
      sb.cyl(M.waterMat, x - 0.12, y + 0.82, z + 0.22, 0.12, 0.20, 0.12);
    }

    function emitBabyWarmer(sb, cols, x, y, z) {
      sb.box(M.ivoryMat, x, y + 0.46, z, 0.78, 0.84, 0.96);
      sb.box(M.glassMat, x, y + 0.96, z, 0.74, 0.20, 0.92);
      sb.box(M.pastelPinkMat, x, y + 0.90, z, 0.62, 0.08, 0.80);
      sb.box(M.chromeMat, x, y + 1.38, z - 0.42, 0.14, 0.92, 0.10);
      sb.box(M.ivoryMat, x, y + 1.84, z - 0.08, 0.52, 0.12, 0.72);
      sb.box(M.warmGlowMat, x, y + 1.77, z - 0.08, 0.40, 0.03, 0.54);
      if (cols) addColBox(cols, x, z, 0.88, 1.06);
    }

    function emitBiosafetyCabinet(sb, cols, x, y, z, isCryoFreezer) {
      if (isCryoFreezer) {
        sb.box(M.ivoryMat, x, y + 1.04, z, 0.92, 2.04, 0.82);
        sb.box(M.medicalBlueMat, x, y + 1.72, z + 0.42, 0.84, 0.22, 0.03);
        sb.box(M.icuScreenMat, x + 0.24, y + 1.72, z + 0.44, 0.24, 0.12, 0.02);
        if (cols) addColBox(cols, x, z, 1.02, 0.92);
      } else {
        sb.box(M.ivoryMat, x, y + 0.44, z, 1.48, 0.82, 0.78);
        sb.box(M.ivoryMat, x, y + 1.44, z, 1.48, 1.24, 0.78);
        sb.box(M.coolGlowMat, x, y + 1.22, z + 0.02, 1.34, 0.62, 0.62);
        sb.box(M.medicalBlueMat, x, y + 2.00, z + 0.40, 1.40, 0.16, 0.03);
        if (cols) addColBox(cols, x, z, 1.58, 0.88);
      }
    }

    function emitChairAndStool(sb, x, y, z, ry, mat, isStool) {
      const m = mat || M.sageWallMat;
      if (isStool) {
        sb.cyl(M.chromeMat, x, y + 0.24, z, 0.06, 0.44, 0.06);
        sb.cyl(M.chromeMat, x, y + 0.04, z, 0.40, 0.04, 0.40);
        sb.cyl(m, x, y + 0.48, z, 0.36, 0.08, 0.36);
      } else {
        const r = ry || 0;
        sb.cyl(M.chromeMat, x, y + 0.22, z, 0.06, 0.40, 0.06);
        sb.box(m, x, y + 0.44, z, 0.48, 0.08, 0.48, 0, r, 0);
        sb.box(m, x - Math.sin(r) * 0.20, y + 0.72, z - Math.cos(r) * 0.20, 0.46, 0.50, 0.08, 0, r, 0);
      }
    }

    function emitWheelchairProp(sb, cols, x, y, z, ry) {
      const r = ry || 0;
      sb.box(M.darkSlateMat, x, y + 0.46, z, 0.52, 0.08, 0.48, 0, r, 0);
      sb.box(M.darkSlateMat, x - Math.sin(r) * 0.22, y + 0.76, z - Math.cos(r) * 0.22, 0.50, 0.52, 0.06, 0, r, 0);
      [-0.28, 0.28].forEach(function (ox) {
        sb.cyl(M.darkMetalMat, x + Math.cos(r) * ox, y + 0.30, z - Math.sin(r) * ox, 0.54, 0.05, 0.54, 0, r, Math.PI * 0.5);
      });
      if (cols) addColBox(cols, x, z, 0.68, 0.68);
    }

    function emitExamEyePanel(sb, x, y, z, rotY) {
      const r = rotY || 0;
      sb.box(M.porcelainMat, x, y + 1.56, z, 0.54, 0.74, 0.04, 0, r, 0);
      sb.box(M.darkSlateMat, x, y + 1.76, z + (r === 0 ? 0.024 : -0.024), 0.28, 0.06, 0.02, 0, r, 0);
      sb.box(M.darkSlateMat, x, y + 1.62, z + (r === 0 ? 0.024 : -0.024), 0.36, 0.04, 0.02, 0, r, 0);
      sb.box(M.erRedMat, x, y + 1.48, z + (r === 0 ? 0.024 : -0.024), 0.38, 0.03, 0.02, 0, r, 0);
    }

    function buildElevatorLobbyBank(floorKey, floorY, openNavFn) {
      const grp = new THREE.Group();
      const bx = 94.6;
      const bz = -77.5;
      addM(grp, unitBox, M.champagneMat, 4.4, 3.1, 0.28, bx, floorY + 1.55, bz - 1.2);
      [-1.3, 0.0, 1.3].forEach(function (ox) {
        addM(grp, unitBox, M.glassMat, 0.98, 2.45, 0.12, bx + ox, floorY + 1.225, bz - 1.04);
        addM(grp, unitBox, M.champagneMat, 1.06, 2.52, 0.06, bx + ox, floorY + 1.26, bz - 1.08);
      });
      placeSign(grp, 'ELEVATORS · ' + floorKey, '엘리베이터 · 층별 안내', bx, floorY + 2.82, bz - 0.98, 0, '#1f2825', '#e4c279', 2.4, 0.48);

      const kiosk = new THREE.Group();
      addM(kiosk, unitBox, M.oakMat, 0.65, 1.25, 0.42, 0, 0.625, 0);
      addM(kiosk, unitBox, M.champagneMat, 0.70, 0.08, 0.46, 0, 1.28, 0);
      addM(kiosk, unitBox, M.darkMetalMat, 0.58, 0.56, 0.08, 0, 1.62, 0);
      addM(kiosk, keepGeo(new THREE.PlaneGeometry(0.50, 0.46)), M.dirTexMat, 1, 1, 1, 0, 1.62, 0.045);
      kiosk.position.set(bx - 2.85, floorY, bz - 0.45);
      grp.add(kiosk);

      const spotId = 'sr_lift_' + floorKey;
      tagInteractable(kiosk, spotId);
      tagInteractable(grp, spotId);
      registerSpot({
        id: spotId,
        title: 'Seoul Royal Lift & Floor Directory (' + floorKey + ')',
        floor: 0,
        category: 'town',
        x: bx - 1.6,
        y: floorY,
        z: bz + 0.3,
        radius: 3.6,
        actions: [
          {
            id: spotId + '_open',
            label: 'Open Elevator & Campus Navigator (B3–15F & 8 Buildings)',
            hint: 'Travel smoothly to any floor B3–15F, Rooftop Helipad or Sister Hospital',
            instant: true,
            onInstant: function (actCtx) {
              if (typeof openNavFn === 'function') openNavFn(actCtx, floorKey);
            },
          },
          {
            id: spotId + '_up',
            label: 'Go Up One Floor',
            hint: 'Take lift directly to next level',
            instant: true,
            onInstant: function (actCtx) {
              if (hCtx.stepFloor) hCtx.stepFloor(1, actCtx);
            },
          },
          {
            id: spotId + '_down',
            label: 'Go Down One Floor',
            hint: 'Take lift directly to lower level',
            instant: true,
            onInstant: function (actCtx) {
              if (hCtx.stepFloor) hCtx.stepFloor(-1, actCtx);
            },
          },
        ],
      });
      return grp;
    }

    // Floor slab builder with optional rectangular cutout for the switchback stairwell
    function addFloorSlabWithStairCutout(staticGrp, floorY, slabMat, cutHole, addUnderside) {
      if (!cutHole) {
        addM(staticGrp, unitBox, slabMat, B1_W, 0.16, B1_D, B1_CX, floorY - 0.08, B1_CZ);
        if (addUnderside) {
          addM(staticGrp, unitBox, M.darkSlateMat, B1_W + 0.08, 0.10, B1_D + 0.08, B1_CX, floorY - 0.19, B1_CZ);
        }
        return;
      }
      const nD = STAIR_Z0 - B1_Z0;
      const sD = B1_Z1 - STAIR_Z1;
      const mD = STAIR_Z1 - STAIR_Z0;
      const mZ = (STAIR_Z0 + STAIR_Z1) * 0.5;
      const wW = STAIR_X0 - B1_X0;
      const eW = B1_X1 - STAIR_X1;
      addM(staticGrp, unitBox, slabMat, B1_W, 0.16, nD, B1_CX, floorY - 0.08, B1_Z0 + nD * 0.5);
      addM(staticGrp, unitBox, slabMat, B1_W, 0.16, sD, B1_CX, floorY - 0.08, STAIR_Z1 + sD * 0.5);
      addM(staticGrp, unitBox, slabMat, wW, 0.16, mD, B1_X0 + wW * 0.5, floorY - 0.08, mZ);
      addM(staticGrp, unitBox, slabMat, eW, 0.16, mD, STAIR_X1 + eW * 0.5, floorY - 0.08, mZ);
      if (addUnderside) {
        addM(staticGrp, unitBox, M.darkSlateMat, B1_W + 0.08, 0.10, nD + 0.04, B1_CX, floorY - 0.19, B1_Z0 + nD * 0.5 - 0.02);
        addM(staticGrp, unitBox, M.darkSlateMat, B1_W + 0.08, 0.10, sD + 0.04, B1_CX, floorY - 0.19, STAIR_Z1 + sD * 0.5 + 0.02);
        addM(staticGrp, unitBox, M.darkSlateMat, wW + 0.04, 0.10, mD, B1_X0 + wW * 0.5 - 0.02, floorY - 0.19, mZ);
        addM(staticGrp, unitBox, M.darkSlateMat, eW + 0.04, 0.10, mD, STAIR_X1 + eW * 0.5 + 0.02, floorY - 0.19, mZ);
      }
    }

    // Physical walkable switchback stairs + half-landings + champagne balustrades + stairwell sign
    function buildStairwellBay(floorDef, staticGrp, cols, grp, openNavFn) {
      const y = floorDef.y;
      const idx = floorDef.idx;
      const defs = FLOOR_DEFS;
      const curListIdx = defs.findIndex(function (d) { return d.key === floorDef.key; });
      const upperDef = curListIdx > 0 ? defs[curListIdx - 1] : null;
      const lowerDef = curListIdx >= 0 && curListIdx < defs.length - 1 ? defs[curListIdx + 1] : null;

      const sb = createStockBatcher(grp);
      const stepsPerFlight = 12;
      const runLen = STAIR_LAND_X0 - STAIR_X0;
      const southZ = (STAIR_Z_MID + STAIR_Z1) * 0.5;
      const northZ = (STAIR_Z0 + STAIR_Z_MID) * 0.5;
      const flightW = 1.22;
      const landW = STAIR_X1 - STAIR_LAND_X0;
      const landX = (STAIR_LAND_X0 + STAIR_X1) * 0.5;
      const landD = STAIR_Z1 - STAIR_Z0;
      const landZ = (STAIR_Z0 + STAIR_Z1) * 0.5;

      function emitFlightPair(yLow, yHigh, emitRail) {
        const yMid = (yLow + yHigh) * 0.5;
        const stepDx = runLen / stepsPerFlight;
        const halfRise = (yHigh - yLow) * 0.5;
        const stepDy = halfRise / stepsPerFlight;
        // South flight: climbs East from (STAIR_X0, yLow) -> (STAIR_LAND_X0, yMid)
        for (let s = 0; s < stepsPerFlight; s++) {
          const t = (s + 0.5) / stepsPerFlight;
          const sx = STAIR_X0 + t * runLen;
          const sy = yLow + t * halfRise;
          sb.box(M.terrazzoMat, sx, sy - 0.12, southZ, stepDx + 0.04, 0.24, flightW);
          sb.box(M.champagneMat, sx - stepDx * 0.42, sy + 0.015, southZ, 0.06, 0.03, flightW);
        }
        // East Half-Landing at yMid
        sb.box(M.terrazzoMat, landX, yMid - 0.12, landZ, landW, 0.24, landD);
        sb.box(M.champagneMat, STAIR_LAND_X0 + 0.03, yMid + 0.015, landZ, 0.06, 0.03, landD);
        // North flight: climbs West from (STAIR_LAND_X0, yMid) -> (STAIR_X0, yHigh)
        for (let s = 0; s < stepsPerFlight; s++) {
          const t = (s + 0.5) / stepsPerFlight;
          const sx = STAIR_LAND_X0 - t * runLen;
          const sy = yMid + t * halfRise;
          sb.box(M.terrazzoMat, sx, sy - 0.12, northZ, stepDx + 0.04, 0.24, flightW);
          sb.box(M.champagneMat, sx + stepDx * 0.42, sy + 0.015, northZ, 0.06, 0.03, flightW);
        }
        if (emitRail) {
          const slopeAng = Math.atan2(halfRise, runLen);
          const slopeLen = Math.hypot(runLen, halfRise);
          // Sloped handrails along South, Center & North walls of ascending stairs
          [STAIR_Z1 - 0.06, STAIR_Z_MID].forEach(function (rz) {
            sb.box(M.champagneMat, (STAIR_X0 + STAIR_LAND_X0) * 0.5, (yLow + yMid) * 0.5 + 0.92, rz, slopeLen, 0.07, 0.08, 0, 0, slopeAng);
          });
          [STAIR_Z0 + 0.06, STAIR_Z_MID].forEach(function (rz) {
            sb.box(M.champagneMat, (STAIR_X0 + STAIR_LAND_X0) * 0.5, (yMid + yHigh) * 0.5 + 0.92, rz, slopeLen, 0.07, 0.08, 0, 0, -slopeAng);
          });
        }
      }

      // 1) Descending flight arriving from floor below + enclosed shaft walls so zero sky peeks beneath
      if (lowerDef) {
        emitFlightPair(lowerDef.y, y, false);
        const shaftH = y - lowerDef.y;
        const shaftY = (lowerDef.y + y) * 0.5;
        const shaftW = STAIR_X1 - STAIR_X0;
        const shaftX = (STAIR_X0 + STAIR_X1) * 0.5;
        sb.box(M.ivoryWallMat, shaftX, shaftY, STAIR_Z0 - 0.04, shaftW, shaftH, 0.08);
        sb.box(M.ivoryWallMat, shaftX, shaftY, STAIR_Z1 + 0.04, shaftW, shaftH, 0.08);
        sb.box(M.ivoryWallMat, STAIR_X1 + 0.04, shaftY, landZ, 0.08, shaftH, landD + 0.16);
        sb.box(M.terrazzoMat, shaftX, lowerDef.y - 0.04, landZ, shaftW, 0.08, landD);
      }
      // 2) Ascending flight climbing to floor above
      if (upperDef) {
        emitFlightPair(y, upperDef.y, true);
      }

      // Perimeter safety balustrades around stairwell cutout at active floor y
      const railSpan = STAIR_X1 - STAIR_X0;
      const railCx = (STAIR_X0 + STAIR_X1) * 0.5;
      sb.box(M.champagneMat, railCx, y + 0.96, STAIR_Z0, railSpan, 0.08, 0.10);
      sb.box(M.champagneMat, railCx, y + 0.96, STAIR_Z1, railSpan, 0.08, 0.10);
      sb.box(M.champagneMat, STAIR_X1, y + 0.96, landZ, 0.10, 0.08, landD);
      sb.box(M.champagneMat, (STAIR_X0 + STAIR_LAND_X0) * 0.5, y + 0.96, STAIR_Z_MID, runLen, 0.08, 0.10);
      // Baluster posts along edges
      for (let bx = STAIR_X0; bx <= STAIR_X1 + 0.01; bx += 1.04) {
        sb.cyl(M.chromeMat, bx, y + 0.48, STAIR_Z0, 0.05, 0.94, 0.05);
        sb.cyl(M.chromeMat, bx, y + 0.48, STAIR_Z1, 0.05, 0.94, 0.05);
        if (bx <= STAIR_LAND_X0 + 0.02) sb.cyl(M.chromeMat, bx, y + 0.48, STAIR_Z_MID, 0.05, 0.94, 0.05);
      }
      sb.cyl(M.chromeMat, STAIR_X1, y + 0.48, STAIR_Z_MID, 0.05, 0.94, 0.05);
      // Glass safety skirt along stairwell opening (rendered as separate transparent box meshes on staticGrp)
      addM(staticGrp, unitBox, M.glassMat, railSpan, 0.88, 0.06, railCx, y + 0.48, STAIR_Z0);
      addM(staticGrp, unitBox, M.glassMat, railSpan, 0.88, 0.06, railCx, y + 0.48, STAIR_Z1);
      addM(staticGrp, unitBox, M.glassMat, 0.06, 0.88, landD, STAIR_X1, y + 0.48, landZ);
      addM(staticGrp, unitBox, M.glassMat, runLen, 0.88, 0.06, (STAIR_X0 + STAIR_LAND_X0) * 0.5, y + 0.48, STAIR_Z_MID);

      // Colliders framing the stairwell (0.08m crisp rails) leaving West entry & South 1.28m+ corridor bypass open!
      addColBox(cols, railCx, STAIR_Z0, railSpan, 0.08, true);
      addColBox(cols, railCx, STAIR_Z1, railSpan, 0.08, true);
      addColBox(cols, STAIR_X1, landZ, 0.08, landD, true);
      addColBox(cols, (STAIR_X0 + STAIR_LAND_X0) * 0.5, STAIR_Z_MID, runLen, 0.08, true);

      // End-of-shaft terminal safety gates:
      if (!upperDef) {
        // On 15F, no upward flight -> seal South opening at x = STAIR_X0
        sb.box(M.champagneMat, STAIR_X0, y + 0.96, southZ, 0.10, 0.08, STAIR_Z1 - STAIR_Z_MID);
        addM(staticGrp, unitBox, M.glassMat, 0.06, 0.88, STAIR_Z1 - STAIR_Z_MID, STAIR_X0, y + 0.48, southZ);
        addColBox(cols, STAIR_X0, southZ, 0.16, STAIR_Z1 - STAIR_Z_MID, true);
      }
      if (!lowerDef) {
        // On B3, no downward flight -> seal North opening at x = STAIR_X0
        sb.box(M.champagneMat, STAIR_X0, y + 0.96, northZ, 0.10, 0.08, STAIR_Z_MID - STAIR_Z0);
        addM(staticGrp, unitBox, M.glassMat, 0.06, 0.88, STAIR_Z_MID - STAIR_Z0, STAIR_X0, y + 0.48, northZ);
        addColBox(cols, STAIR_X0, northZ, 0.16, STAIR_Z_MID - STAIR_Z0, true);
      }

      sb.flush();

      // Wall Sign & Interactive Stairwell Directory
      placeSign(staticGrp, 'STAIRS · ' + floorDef.key, '비상계단 · UP/DOWN', STAIR_X0 + 0.08, y + 2.48, STAIR_Z_MID, -Math.PI * 0.5, '#1f362d', '#f5d98f', 2.4, 0.46);
      const stairSpotId = 'sr_stairs_' + floorDef.key;
      const stairKiosk = new THREE.Group();
      addM(stairKiosk, unitBox, M.ivoryMat, 0.36, 1.08, 0.36, 0, 0.54, 0);
      addM(stairKiosk, unitBox, M.champagneMat, 0.42, 0.06, 0.42, 0, 1.10, 0);
      stairKiosk.position.set(STAIR_X0 - 0.45, y, STAIR_Z_MID);
      grp.add(stairKiosk);
      tagInteractable(stairKiosk, stairSpotId);
      addColBox(cols, STAIR_X0 - 0.45, STAIR_Z_MID, 0.46, 0.46);
      const stairActions = [];
      if (upperDef) {
        stairActions.push({
          id: stairSpotId + '_up',
          label: 'Walk Stairs Up to ' + upperDef.key + ' (' + upperDef.kr + ')',
          hint: 'Walk up the switchback staircase or step onto South lane',
          instant: true,
          onInstant: function (actCtx) { if (hCtx.stepFloor) hCtx.stepFloor(1, actCtx); },
        });
      }
      if (lowerDef) {
        stairActions.push({
          id: stairSpotId + '_down',
          label: 'Walk Stairs Down to ' + lowerDef.key + ' (' + lowerDef.kr + ')',
          hint: 'Walk down the switchback staircase or step onto North lane',
          instant: true,
          onInstant: function (actCtx) { if (hCtx.stepFloor) hCtx.stepFloor(-1, actCtx); },
        });
      }
      stairActions.push({
        id: stairSpotId + '_nav',
        label: 'Open 19-Floor & Campus Directory',
        hint: 'View all floors B3–15F & Medical Campus',
        instant: true,
        onInstant: function (actCtx) { if (typeof openNavFn === 'function') openNavFn(actCtx, floorDef.key); },
      });
      registerSpot({
        id: stairSpotId,
        title: 'Hospital Stairwell (' + floorDef.key + ')',
        floor: 0,
        category: 'town',
        x: STAIR_X0 - 0.75,
        y: y,
        z: STAIR_Z_MID,
        radius: 3.0,
        actions: stairActions,
      });
      void idx;
    }

    // Builds floor slab + SEPARATE N/S/E/W perimeter walls for camera-facing Sims-4 cutaway!
    function addBaseShell(grp, staticGrp, cols, floorDef, openNavFn, opts) {
      const o = opts || {};
      const y = floorDef.y;
      const wallH = FLOOR_HEIGHT - 0.18;
      const fMat = o.floorMat || M.marbleFloorMat;

      addFloorSlabWithStairCutout(staticGrp, y, fMat, floorDef.key !== 'B3', floorDef.idx >= 1);

      const wallN = new THREE.Group();
      const wallS = new THREE.Group();
      const wallE = new THREE.Group();
      const wallW = new THREE.Group();

      if (o.isBasement) {
        addColWallX(wallN, cols, y, wallH, B1_Z0, B1_X0, B1_X1, null, 0, M.concreteMat);
        addColWallX(wallS, cols, y, wallH, B1_Z1, B1_X0, B1_X1, null, 0, M.concreteMat);
        addColWallZ(wallW, cols, y, wallH, B1_X0, B1_Z0, B1_Z1, floorDef.key === 'B2' ? -72.0 : null, 4.2, M.concreteMat);
        addColWallZ(wallE, cols, y, wallH, B1_X1, B1_Z0, B1_Z1, null, 0, M.concreteMat);
      } else if (!o.noPerimeter) {
        if (floorDef.key === 'GF') {
          addColWallX(wallS, cols, y, wallH, B1_Z1, B1_X0, 76.0, 67.5, 2.8, M.ivoryWallMat);
          addColWallX(wallS, cols, y, wallH, B1_Z1, 76.0, B1_X1, 84.0, 4.4, M.glassMat);
          addColWallX(wallN, cols, y, wallH, B1_Z0, B1_X0, B1_X1, 84.0, 3.6, M.ivoryWallMat);
          addColWallZ(wallW, cols, y, wallH, B1_X0, B1_Z0, -70.0, -76.0, 3.2, M.ivoryWallMat);
          addColWallZ(wallW, cols, y, wallH, B1_X0, -70.0, B1_Z1, -65.5, 3.4, M.ivoryWallMat);
          addColWallZ(wallE, cols, y, wallH, B1_X1, B1_Z0, B1_Z1, -76.0, 3.2, M.ivoryWallMat);
        } else {
          // Permanent 0.78m waist-high perimeter spandrel ledge stays visible so cutaway floors stay grounded,
          // while upper curtain glass & top beam cut away seamlessly on camera side!
          addColWallX(staticGrp, cols, y, 0.78, B1_Z0, B1_X0, B1_X1, null, 0, M.ivoryWallMat);
          addM(wallN, unitBox, M.ivoryWallMat, B1_W, 0.27, 0.22, B1_CX, y + 0.915, B1_Z0);
          addM(wallN, unitBox, M.glassMat, B1_W - 0.6, wallH - 1.35, 0.14, B1_CX, y + 1.05 + (wallH - 1.35) * 0.5, B1_Z0);
          addM(wallN, unitBox, M.champagneMat, B1_W, 0.25, 0.22, B1_CX, y + wallH - 0.125, B1_Z0);

          addColWallX(staticGrp, cols, y, 0.78, B1_Z1, B1_X0, B1_X1, null, 0, M.ivoryWallMat);
          addM(wallS, unitBox, M.ivoryWallMat, B1_W, 0.27, 0.22, B1_CX, y + 0.915, B1_Z1);
          addM(wallS, unitBox, M.glassMat, B1_W - 0.6, wallH - 1.35, 0.14, B1_CX, y + 1.05 + (wallH - 1.35) * 0.5, B1_Z1);
          addM(wallS, unitBox, M.champagneMat, B1_W, 0.25, 0.22, B1_CX, y + wallH - 0.125, B1_Z1);

          addColWallZ(staticGrp, cols, y, 0.78, B1_X0, B1_Z0, B1_Z1, null, 0, M.ivoryWallMat);
          addM(wallW, unitBox, M.ivoryWallMat, 0.22, 0.27, B1_D, B1_X0, y + 0.915, B1_CZ);
          addM(wallW, unitBox, M.glassMat, 0.14, wallH - 1.35, B1_D - 0.6, B1_X0, y + 1.05 + (wallH - 1.35) * 0.5, B1_CZ);
          addM(wallW, unitBox, M.champagneMat, 0.22, 0.25, B1_D, B1_X0, y + wallH - 0.125, B1_CZ);

          addColWallZ(staticGrp, cols, y, 0.78, B1_X1, B1_Z0, B1_Z1, null, 0, M.ivoryWallMat);
          addM(wallE, unitBox, M.ivoryWallMat, 0.22, 0.27, B1_D, B1_X1, y + 0.915, B1_CZ);
          addM(wallE, unitBox, M.glassMat, 0.14, wallH - 1.35, B1_D - 0.6, B1_X1, y + 1.05 + (wallH - 1.35) * 0.5, B1_CZ);
          addM(wallE, unitBox, M.champagneMat, 0.22, 0.25, B1_D, B1_X1, y + wallH - 0.125, B1_CZ);
        }
      }

      [wallN, wallS, wallE, wallW].forEach(function (wg) {
        kit.mergeStaticGroup(wg);
        grp.add(wg);
      });

      const elev = buildElevatorLobbyBank(floorDef.key, y, openNavFn);
      grp.add(elev);
      addColBox(cols, 94.6, -78.7, 4.4, 0.45, true);
      addColBox(cols, 91.75, -77.95, 0.72, 0.52);

      // Walkable Stairwell Core across all 19 floors
      buildStairwellBay(floorDef, staticGrp, cols, grp, openNavFn);

      // Corridor oak wainscotting strips + lighting strip (split around stairwell opening)
      let ceilingGrp;
      if (!o.noCorridor) {
        const wRun = STAIR_X0 - 0.1 - (B1_X0 + 0.6);
        const eRun = (B1_X1 - 0.6) - (STAIR_X1 + 0.1);
        addM(staticGrp, unitBox, M.terrazzoMat, wRun, 0.004, 4.0, (B1_X0 + 0.6) + wRun * 0.5, y + 0.002, -75.5);
        addM(staticGrp, unitBox, M.terrazzoMat, eRun, 0.004, 4.0, (STAIR_X1 + 0.1) + eRun * 0.5, y + 0.002, -75.5);
        ceilingGrp = addCorridorLights(grp, y);
      } else {
        ceilingGrp = new THREE.Group();
        ceilingGrp.userData.noMerge = true;
        grp.add(ceilingGrp);
      }

      placeSign(staticGrp, floorDef.title, '서울로얄대학교병원 · ' + floorDef.kr, B1_CX, y + 2.95, B1_Z0 + 0.25, 0, '#1f2c28', '#d4af64', 5.2, 0.62);

      return { wallN: wallN, wallS: wallS, wallE: wallE, wallW: wallW, ceilingGrp: ceilingGrp };
    }

    // Standard luxury hospital room wing layout helper: builds enclosed North & South suite bays
    // around the E-W corridor (z: -77.5..-73.5) with wide 2.4m doorways + door-safe batched corridor furniture!
    function buildCorridorRooms(staticGrp, cols, y, wallMat, northRooms, southRooms, wallH) {
      const h = wallH || 2.85;
      const nDoors = (northRooms || []).map(function (r) { return { c: r.doorX || r.cx, w: r.doorW || 2.5 }; });
      const sDoors = (southRooms || []).map(function (r) { return { c: r.doorX || r.cx, w: r.doorW || 2.5 }; });

      if (northRooms && northRooms.length) {
        addColWallX(staticGrp, cols, y, h, -77.8, B1_X0 + 0.2, B1_X1 - 0.2, nDoors, 0, wallMat);
        for (let i = 0; i < northRooms.length - 1; i++) {
          if (northRooms[i].noDiv) continue;
          const divX = (northRooms[i].x1 !== undefined ? northRooms[i].x1 : (northRooms[i].cx + northRooms[i + 1].cx) * 0.5);
          addColWallZ(staticGrp, cols, y, h, divX, B1_Z0 + 0.2, -77.8, null, 0, wallMat);
        }
        northRooms.forEach(function (r) {
          if (r.en) placeSign(staticGrp, r.en, r.kr || '진료실', r.doorX || r.cx, y + 2.42, -77.66, 0, r.bg || '#243a35', r.acc || '#f2d996', 2.4, 0.44);
          addM(staticGrp, unitBox, r.headMat || M.oakMat, Math.min(4.8, (r.w || 6.5) - 1.4), 2.2, 0.08, r.cx, y + 1.1, B1_Z0 + 0.26);
        });
      }
      if (southRooms && southRooms.length) {
        addColWallX(staticGrp, cols, y, h, -73.4, B1_X0 + 0.2, B1_X1 - 0.2, sDoors, 0, wallMat);
        for (let i = 0; i < southRooms.length - 1; i++) {
          const divX = (southRooms[i].x1 !== undefined ? southRooms[i].x1 : (southRooms[i].cx + southRooms[i + 1].cx) * 0.5);
          addColWallZ(staticGrp, cols, y, h, divX, -73.4, B1_Z1 - 0.2, null, 0, wallMat);
        }
        southRooms.forEach(function (r) {
          if (r.en) placeSign(staticGrp, r.en, r.kr || '진료실', r.doorX || r.cx, y + 2.42, -73.54, Math.PI, r.bg || '#243a35', r.acc || '#f2d996', 2.4, 0.44);
          addM(staticGrp, unitBox, r.headMat || M.oakMat, Math.min(4.8, (r.w || 6.5) - 1.4), 1.4, 0.08, r.cx, y + 0.7, B1_Z1 - 0.26);
        });
      }

      // Batched corridor handrails, framed botanical artwork, sanitizer dispensers & door-safe waiting/cart alcoves!
      // Keeps center lane (z=-76.6..-74.6), doorways, elevator bank & stairwell entrance 100% clear.
      function isClearOfDoors(doorsList, xMin, xMax) {
        if (xMax > 91.2) return false; // leave elevator directory & stairwell landing unobstructed
        for (let i = 0; i < doorsList.length; i++) {
          const dc = doorsList[i].c;
          const hw = (doorsList[i].w || 2.5) * 0.5 + 0.75;
          if (xMax >= dc - hw && xMin <= dc + hw) return false;
        }
        return true;
      }
      const sbC = createStockBatcher(staticGrp);
      let placedWait = 0;
      for (let xSlot = 64.5; xSlot <= 89.5; xSlot += 3.2) {
        const nClear = isClearOfDoors(nDoors, xSlot - 0.95, xSlot + 0.95);
        const sClear = isClearOfDoors(sDoors, xSlot - 0.95, xSlot + 0.95);
        if (nClear) {
          sbC.box(M.oakMat, xSlot, y + 0.94, -77.70, 2.2, 0.06, 0.08);
          sbC.box(M.champagneMat, xSlot, y + 1.62, -77.71, 0.88, 0.58, 0.04);
          sbC.box(SM.teaGreen, xSlot, y + 1.62, -77.69, 0.76, 0.46, 0.03);
          if (placedWait % 3 === 0) {
            emitWaitingBeam(sbC, null, xSlot, y, -77.38, 2, 0, M.sageWallMat);
          } else if (placedWait % 3 === 1) {
            sbC.box(M.chromeMat, xSlot - 0.55, y + 0.58, -77.45, 0.24, 1.16, 0.24);
            sbC.cyl(M.pastelSkyMat, xSlot - 0.55, y + 1.24, -77.45, 0.10, 0.16, 0.10);
            sbC.cyl(M.oakMat, xSlot + 0.45, y + 0.26, -77.42, 0.42, 0.52, 0.42);
            sbC.sph(M.foliageMat, xSlot + 0.45, y + 0.72, -77.42, 0.44, 0.56, 0.44);
          } else {
            sbC.box(M.ivoryMat, xSlot, y + 0.46, -77.40, 0.82, 0.84, 0.42);
            sbC.box(M.medicalBlueMat, xSlot, y + 0.90, -77.40, 0.84, 0.05, 0.44);
            sbC.cyl(M.pastelSkyMat, xSlot - 0.22, y + 0.99, -77.40, 0.09, 0.14, 0.09);
            sbC.box(M.wardLinenMat, xSlot + 0.18, y + 0.97, -77.40, 0.30, 0.10, 0.24);
          }
          placedWait++;
        }
        if (sClear) {
          sbC.box(M.oakMat, xSlot, y + 0.94, -73.50, 2.2, 0.06, 0.08);
          sbC.box(M.champagneMat, xSlot, y + 1.62, -73.49, 0.88, 0.58, 0.04);
          sbC.box(M.pastelSkyMat, xSlot, y + 1.62, -73.51, 0.76, 0.46, 0.03);
          if (placedWait % 2 === 0) {
            emitWaitingBeam(sbC, null, xSlot, y, -73.82, 2, Math.PI, M.medicalBlueMat);
          } else {
            sbC.cyl(M.oakMat, xSlot - 0.4, y + 0.26, -73.78, 0.42, 0.52, 0.42);
            sbC.sph(M.foliageMat, xSlot - 0.4, y + 0.72, -73.78, 0.44, 0.56, 0.44);
            sbC.box(M.ivoryMat, xSlot + 0.45, y + 0.52, -73.78, 0.36, 1.04, 0.36);
            sbC.cyl(M.waterMat, xSlot + 0.45, y + 1.22, -73.78, 0.28, 0.36, 0.28);
          }
          placedWait++;
        }
      }
      sbC.flush();
    }

    // -----------------------------------------------------------
    // GROUND FLOOR (GF): GRAND ATRIUM, WALLED ER SUITE, INTL CENTRE, RETAIL CONCOURSE
    // -----------------------------------------------------------
    function buildGF(floorDef, openNavFn) {
      const grp = new THREE.Group();
      const staticGrp = new THREE.Group();
      grp.add(staticGrp);
      const cols = [];
      const y = floorDef.y;

      const walls = addBaseShell(grp, staticGrp, cols, floorDef, openNavFn, { floorMat: M.marbleFloorMat, noCorridor: true });

      // 1. GRAND 5-STOREY ATRIUM LOBBY (x: 75.5..93.2, z: -82..-61)
      addM(staticGrp, keepGeo(new THREE.CylinderGeometry(5.2, 5.2, 0.005, 32)), M.atriumMedallionMat, 1, 1, 1, 84.0, y + 0.0025, -73.0);
      addM(staticGrp, unitCyl, M.ivoryMat, 2.6, 0.46, 2.6, 84.0, y + 0.23, -76.2);
      addM(staticGrp, unitCyl, M.waterMat, 2.2, 0.38, 2.2, 84.0, y + 0.28, -76.2);
      addM(staticGrp, unitCyl, M.champagneMat, 0.45, 0.92, 0.45, 84.0, y + 0.52, -76.2);
      addColBox(cols, 84.0, -76.2, 2.65, 2.65);

      [[-4.2, -76.2], [4.2, -76.2], [-4.2, -68.0], [4.2, -68.0]].forEach(function (pt) {
        addM(staticGrp, unitCyl, M.oakMat, 0.72, 0.62, 0.72, 84.0 + pt[0], y + 0.31, pt[1]);
        addM(staticGrp, unitCyl, M.trunkMat, 0.22, 2.4, 0.22, 84.0 + pt[0], y + 1.5, pt[1]);
        addM(staticGrp, keepGeo(new THREE.DodecahedronGeometry(1.15, 1)), M.foliageMat, 1, 1.2, 1, 84.0 + pt[0], y + 3.0, pt[1]);
        addColBox(cols, 84.0 + pt[0], pt[1], 0.85, 0.85);
      });

      addLoungeSofaGroup(staticGrp, cols, 79.4, y, -71.5, M.creamFabricMat);
      addLoungeSofaGroup(staticGrp, cols, 88.6, y, -71.5, M.creamFabricMat);

      // Express Main-Entrance Digital Directory Kiosk right at the front doors (81.2, -62.5)
      const frontKiosk = new THREE.Group();
      addM(frontKiosk, unitBox, M.oakMat, 0.75, 1.25, 0.45, 0, 0.625, 0);
      addM(frontKiosk, unitBox, M.champagneMat, 0.82, 0.08, 0.50, 0, 1.28, 0);
      addM(frontKiosk, unitBox, M.darkMetalMat, 0.68, 0.62, 0.08, 0, 1.66, 0);
      addM(frontKiosk, keepGeo(new THREE.PlaneGeometry(0.60, 0.52)), M.dirTexMat, 1, 1, 1, 0, 1.66, 0.045);
      frontKiosk.position.set(81.2, y, -62.4);
      grp.add(frontKiosk);
      tagInteractable(frontKiosk, 'sr_gf_entrance_kiosk');
      addColBox(cols, 81.2, -62.4, 0.85, 0.55);
      registerSpot({
        id: 'sr_gf_entrance_kiosk',
        title: 'Main Entrance Express Hospital Directory (B3–15F & 8 Buildings)',
        floor: 0, category: 'town', x: 81.2, y: y, z: -62.4, radius: 3.4,
        actions: [{
          id: 'gf_open_nav_front',
          label: 'Open 19-Floor & 8-Building Campus Navigator',
          hint: 'Take express lift to any floor B3–15F or jump to Buildings 2–8',
          instant: true,
          onInstant: function (actCtx) {
            if (typeof openNavFn === 'function') openNavFn(actCtx, 'GF');
          },
        }],
      });

      // Curved Main Reception Desk
      const recGrp = new THREE.Group();
      for (let i = 0; i < 9; i++) {
        const ang = -0.85 + (i / 8) * 1.7;
        const rx = 84.0 + Math.sin(ang) * 2.8;
        const rz = -69.0 + Math.cos(ang) * 2.2;
        addM(recGrp, unitBox, M.oakMat, 0.65, 0.94, 0.58, rx, y + 0.47, rz, 0, ang, 0);
        addM(recGrp, unitBox, M.warmGlowMat, 0.66, 0.05, 0.60, rx, y + 0.96, rz, 0, ang, 0);
        addM(recGrp, unitBox, M.porcelainMat, 0.72, 0.07, 0.66, rx, y + 1.02, rz, 0, ang, 0);
      }
      placeSign(recGrp, 'MAIN RECEPTION · CHECK-IN', '원무과 · 종합안내', 84.0, y + 2.35, -67.8, 0, '#2a352f', '#d9b56b', 2.8, 0.52);
      grp.add(recGrp);
      tagInteractable(recGrp, 'hospital_citizen_checkup');
      addColBox(cols, 84.0, -67.4, 5.2, 1.6);

      registerSpot({
        id: 'hospital_citizen_checkup',
        title: 'Seoul Royal Main Reception & Citizen Check-Up',
        floor: 0, category: 'town', shortcut: true, x: 84.0, y: y, z: -65.2, radius: 4.2,
        actions: [
          {
            id: 'citizen_general_checkup',
            label: 'Free Citizen Medical Check-Up & Vitals',
            hint: 'Korean & English health screening · +40 Energy, +30 Hygiene, +18 Poise',
            instant: true,
            onInstant: function (actCtx) {
              if (window.CrownHospitalCheckup && typeof window.CrownHospitalCheckup.startCheckup === 'function') {
                window.CrownHospitalCheckup.startCheckup('desk', actCtx);
                return;
              }
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 40, hygiene: 30, composure: 18, hunger: 10 });
              actCtx.toast('Medical Check-Up complete! Vitals 112/72 · +40 Energy, +30 Hygiene.');
            },
          },
          {
            id: 'screen_citizen_patient',
            label: 'Perform Check-Up for Citizens (+₡110 Grant)',
            hint: 'Examine waiting citizens & earn +₡110 Civic Grant & +4 Clout',
            instant: true,
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 110;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 16, fun: 8, energy: -4 });
              recordDispatchGossip(actCtx, 'Crown Health: Princess hosts citizen health screenings at Seoul Royal University Medical Centre!', 4, 0);
              actCtx.toast('Examined citizens at Seoul Royal Medical Centre! Earned +₡110 Crowns.');
            },
          },
          {
            id: 'open_campus_nav_gf',
            label: 'Open 19-Floor & 8-Building Campus Directory',
            hint: 'Jump straight to B3–15F, Rooftop Helipad, or Cancer/Children/Women/Rehab Buildings',
            instant: true,
            onInstant: function (actCtx) {
              if (typeof openNavFn === 'function') openNavFn(actCtx, 'GF');
            },
          },
        ],
      });

      const vacDesk = buildConsultDesk();
      vacDesk.position.set(78.5, y, -64.5);
      grp.add(vacDesk);
      tagInteractable(vacDesk, 'hospital_citizen_clinic');
      addColBox(cols, 78.5, -64.5, 1.6, 0.9);
      registerSpot({
        id: 'hospital_citizen_clinic',
        title: 'Express Health & Immunization Screening Desk',
        floor: 0, category: 'town', x: 78.5, y: y, z: -64.5, radius: 3.6,
        actions: [{
          id: 'citizen_vaccine_shot',
          label: 'Royal Immunity Booster & Screening (₡15)',
          hint: '+65 Energy, +40 Hygiene & Nurse-assisted screening',
          instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 15) return actCtx.toast('Need ₡15 Crowns.');
            if (window.CrownHospitalCheckup && typeof window.CrownHospitalCheckup.startCheckup === 'function') {
              window.CrownHospitalCheckup.startCheckup('vaccine', actCtx);
              return;
            }
            actCtx.game.money -= 15;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 65, hygiene: 40, composure: 12 });
            actCtx.toast('Immunity Booster administered! (+65 Energy, +40 Hygiene)');
          },
        }],
      });

      // 2. SEPARATED WALLED EMERGENCY DEPARTMENT (West Wing: x = 62.2..75.4, z = -90.8..-61.2)
      // Atrium <-> ER separation wall with Triage doorway at z=-67.5 and Nurse Corridor at z=-76.5
      addColWallZ(staticGrp, cols, y, 2.95, 75.4, -74.5, B1_Z1 - 0.1, -67.5, 2.8, M.ivoryWallMat);
      // Resuscitation <-> Acute Observation partition with wide 3.0m passage at x=65.5 for ER Mateo & nurses
      addColWallX(staticGrp, cols, y, 2.85, -69.5, B1_X0 + 0.1, 71.2, 65.5, 3.0, M.ivoryWallMat);
      // Triage desk partition vs Observation Bay 3
      addColWallZ(staticGrp, cols, y, 2.85, 71.6, -69.5, B1_Z1 - 0.1, -66.5, 2.4, M.frostedGlassMat);
      // Resuscitation North partition (door centered at x=69.0 clearing Trauma OR wall at x=71.2)
      addColWallX(staticGrp, cols, y, 2.95, -74.5, B1_X0 + 0.1, 75.4, 68.8, 2.4, M.ivoryWallMat);
      placeSign(staticGrp, 'EMERGENCY CENTRE · ER', '응급의료센터 · 24시', 75.25, y + 2.55, -67.5, Math.PI * 0.5, '#9d1e2e', '#ffd9de', 2.4, 0.48);

      // ER Red Headwall + Resuscitation Bays 4-5
      addM(staticGrp, unitBox, M.erRedMat, 8.8, 0.16, 0.08, 67.2, y + 1.35, -74.32);
      [
        { id: 'hospital_bed_4', x: 64.5, z: -72.8, lbl: 'Resuscitation & Trauma Bay ER-01' },
        { id: 'hospital_bed_5', x: 68.0, z: -72.8, lbl: 'Acute Trauma Stabilization Bay ER-02' },
      ].forEach(function (erB) {
        const b = buildKoreanBed({ noGuardian: true });
        b.position.set(erB.x, y, erB.z);
        grp.add(b);
        tagInteractable(b, erB.id);
        addColBox(cols, erB.x, erB.z, 1.3, 2.2);
        registerSpot({
          id: erB.id, title: erB.lbl, floor: 0, category: 'town', x: erB.x, y: y, z: erB.z, radius: 3.2,
          actions: [
            {
              id: erB.id + '_rest', label: 'Rest & Stabilize in ' + erB.lbl, hint: '+20 Energy/s & +12 Poise/s', pose: 'sleep',
              anchor: { x: erB.x, y: y + 0.60, z: erB.z + 0.80, yaw: 0, rigOffsetY: -0.015, floorY: y, exitX: erB.x + 1.2, exitZ: erB.z + 0.4, exitYaw: 0 },
              rates: { energy: 20, composure: 12 }, statusText: 'Recovering inside ' + erB.lbl + '...',
            },
            {
              id: erB.id + '_give_shot', label: 'Administer Pain-Relief Injection / Shot (Animated)', hint: 'Give syringe injection & check vitals (+Career XP)',
              pose: 'give_shot', careerTask: 'triage_er',
              anchor: { x: erB.x + 0.95, y: y, z: erB.z + 0.35, yaw: -Math.PI * 0.5, floorY: y, exitX: erB.x + 1.35, exitZ: erB.z + 0.6, exitYaw: 0 },
              rates: { composure: 10, fun: 5 }, statusText: 'Administering pain-relief shot in ' + erB.lbl + '...',
            },
            {
              id: erB.id + '_give_meds', label: 'Give Oral Medicine & Water Cup (Animated)', hint: 'Deliver bedside medication dose (+Career XP)',
              pose: 'give_meds', careerTask: 'ward_care',
              anchor: { x: erB.x + 0.95, y: y, z: erB.z + 0.35, yaw: -Math.PI * 0.5, floorY: y, exitX: erB.x + 1.35, exitZ: erB.z + 0.6, exitYaw: 0 },
              rates: { composure: 10, fun: 5 }, statusText: 'Delivering bedside oral medication in ' + erB.lbl + '...',
            },
          ],
        });
      });

      const erTriage = new THREE.Group();
      addM(erTriage, unitBox, M.ivoryMat, 1.8, 0.96, 0.68, 0, 0.48, 0);
      addM(erTriage, unitBox, M.erRedMat, 1.86, 0.08, 0.72, 0, 0.98, 0);
      addM(erTriage, unitBox, M.darkMetalMat, 0.48, 0.34, 0.06, -0.4, 1.32, 0);
      addM(erTriage, keepGeo(new THREE.PlaneGeometry(0.42, 0.28)), M.ecgScreenMat, 1, 1, 1, -0.4, 1.32, 0.035);
      erTriage.position.set(73.2, y, -63.8);
      grp.add(erTriage);
      tagInteractable(erTriage, 'hospital_er_triage');
      addColBox(cols, 73.2, -63.8, 1.9, 0.8);
      registerSpot({
        id: 'hospital_er_triage',
        title: 'Emergency Department (ER) Triage & Trauma Desk',
        floor: 0, category: 'town', shortcut: true, x: 73.2, y: y, z: -63.8, radius: 3.8,
        actions: [
          {
            id: 'er_rapid_triage', label: 'Get ER Doctor & Nurse Emergency Check-Up (₡30)', hint: '+85 Energy, +50 Hygiene', instant: true,
            onInstant: function (actCtx) {
              if ((actCtx.game.money || 0) < 30) return actCtx.toast('Need ₡30 Crowns.');
              if (window.CrownHospitalCheckup && typeof window.CrownHospitalCheckup.startCheckup === 'function') {
                window.CrownHospitalCheckup.startCheckup('er', actCtx);
                return;
              }
              actCtx.game.money -= 30;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 85, hygiene: 50, composure: 20 });
              actCtx.toast('ER Triage stabilization complete!');
            },
          },
          {
            id: 'er_trigger_live', label: 'Call Incoming Ambulance Emergency to ER', hint: 'Watch ER team treat live arrival', instant: true,
            onInstant: function () {
              if (window.CrownCommands && typeof window.CrownCommands.triggerEmergency === 'function') window.CrownCommands.triggerEmergency(true);
            },
          },
          {
            id: 'er_assist_shift', label: 'Lead Emergency Trauma Shift (+₡150)', hint: '+₡150 Crowns & +3 Clout', instant: true,
            careerTask: 'triage_er',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 150;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 14, energy: -5 });
              recordDispatchGossip(actCtx, 'Royal Heroine spotted assisting emergency physicians at Seoul Royal Medical Centre!', 3, 0);
              actCtx.toast('ER shift complete! +₡150 Crowns & +3 Clout.');
            },
          },
          {
            id: 'er_triage_duty_anim',
            label: 'Work ER Triage Desk & Chart Cases (Animated)',
            hint: 'Log live triage vitals (+₡45 Career XP & +Composure)',
            pose: 'work_station',
            careerTask: 'triage_er',
            anchor: { x: 73.2, y: y, z: -64.7, yaw: 0, floorY: y, exitX: 73.2, exitZ: -65.4, exitYaw: Math.PI },
            rates: { composure: 6, fun: 4 },
            statusText: 'Reviewing Emergency Department triage charts & vitals...',
          },
          {
            id: 'er_code_blue_trigger',
            label: 'Call Live Code Blue Resuscitation Drill',
            hint: 'Summon Trauma Team & crash cart CPR beside ER Bay 01',
            instant: true,
            careerTask: 'triage_er',
            onInstant: function () {
              if (window.CrownCommands && typeof window.CrownCommands.triggerCodeBlue === 'function') {
                window.CrownCommands.triggerCodeBlue(true);
              }
            },
          },
          {
            id: 'er_code_blue_cpr',
            label: 'Perform Code Blue CPR Compressions (Animated)',
            hint: 'Execute rapid bedside chest compressions (+Career XP)',
            pose: 'cpr_resus',
            careerTask: 'triage_er',
            anchor: { x: 65.5, y: y, z: -72.0, yaw: -Math.PI * 0.5, floorY: y, exitX: 66.8, exitZ: -70.6, exitYaw: 0 },
            rates: { composure: 14, energy: -4 },
            statusText: 'Performing rapid Code Blue chest compressions in ER Bay 01...',
          },
        ],
      });

      // ER West Ambulance Reception Bay Spot
      registerSpot({
        id: 'sr_gf_ambulance_bay',
        title: 'GF West ER Ambulance Arrival Bay',
        floor: 0, category: 'town', x: 63.6, y: y, z: -65.5, radius: 3.4,
        actions: [
          {
            id: 'gf_ems_handoff',
            label: 'Receive Ambulance Arrival & Examine Patient (Animated)',
            hint: 'Paramedic handoff check (+₡110 Crowns & EMS Career XP)',
            pose: 'work_examine',
            careerTask: 'ems_ambulance',
            anchor: { x: 63.6, y: y, z: -65.5, yaw: Math.PI * 0.5, floorY: y, exitX: 64.4, exitZ: -65.5, exitYaw: Math.PI * 0.5 },
            rates: { composure: 8, fun: 5 },
            statusText: 'Receiving EMS ambulance trauma handoff at ER West Bay...',
          },
          {
            id: 'gf_ems_dispatch_pay',
            label: 'Complete Paramedic Ambulance Log (+₡120)',
            hint: '+₡120 Crowns & Paramedic Career progress',
            instant: true,
            careerTask: 'ems_ambulance',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 120;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 12, energy: -4 });
              actCtx.toast('Ambulance handoff logged cleanly! Earned +₡120.');
            },
          },
        ],
      });

      // GF Trauma OR Room (x: 62.2..71.2, z: -81.8..-74.5)
      addColWallZ(staticGrp, cols, y, 2.95, 71.2, -81.8, -74.5, -78.2, 2.4, M.tileWallMat);
      addColWallX(staticGrp, cols, y, 2.95, -81.8, B1_X0 + 0.1, 71.2, 66.5, 2.4, M.tileWallMat);
      const gfOr = buildOperatingTheatre('TRAUMA OR · GF', '응급수술실');
      gfOr.position.set(66.5, y, -78.2);
      grp.add(gfOr);
      tagInteractable(gfOr, 'hospital_exam');
      addColBox(cols, 66.5, -78.2, 2.2, 1.8);
      const gfCab = buildBacklitSupplyCabinet(2.1, 2.18, 0.52);
      gfCab.position.set(62.55, y, -78.2);
      gfCab.rotation.y = Math.PI * 0.5;
      grp.add(gfCab);
      addColBox(cols, 62.55, -78.2, 0.58, 2.2);
      registerSpot({
        id: 'hospital_exam',
        title: 'Trauma Operating Room (GF) · Skytron Theatre',
        floor: 0, category: 'town', shortcut: true, x: 66.5, y: y, z: -78.2, radius: 4.0,
        actions: [
          {
            id: 'full_checkup', label: 'Get Full Medical Checkup by Doctor & Nurse (₡40)', hint: '+100 Energy & Bath', instant: true,
            onInstant: function (actCtx) {
              if ((actCtx.game.money || 0) < 40) return actCtx.toast('Need ₡40 Crowns.');
              if (window.CrownHospitalCheckup && typeof window.CrownHospitalCheckup.startCheckup === 'function') {
                window.CrownHospitalCheckup.startCheckup('or', actCtx);
                return;
              }
              actCtx.game.money -= 40;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 100, hygiene: 100, composure: 25, hunger: 25 });
              actCtx.toast('Telemetry Vitals 62 BPM · SpO2 99% · Full health restored!');
            },
          },
          {
            id: 'hospital_shift', label: 'Assist Chief Surgeon Under Skytron Lights (+₡180)', hint: '+₡180 Crowns & +4 Clout', instant: true,
            careerTask: 'scrub_or',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 180;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 15, energy: -6 });
              recordDispatchGossip(actCtx, 'Patron of Healing: Princess leads surgical rounds at Seoul Royal Medical Centre!', 4, 0);
              actCtx.toast('Surgical rounds complete! +₡180 Crowns & +4 Clout.');
            },
          },
          {
            id: 'gf_trauma_operate_anim',
            label: 'Perform Emergency Trauma Surgery (Animated)',
            hint: 'Use surgical instruments under Skytron lights (+Career XP)',
            pose: 'operate_surgery',
            careerTask: 'scrub_or',
            anchor: { x: 65.5, y: y, z: -78.2, yaw: Math.PI * 0.5, floorY: y, exitX: 65.0, exitZ: -79.5, exitYaw: 0 },
            rates: { composure: 10, fun: 5 },
            statusText: 'Performing live trauma surgery under Skytron lights...',
          },
          {
            id: 'gf_trauma_intern_observe',
            label: 'Shadow Trauma Surgery as Medical Intern (Observe & Chart)',
            hint: 'Observe Dr. Valmont & Nurse Sophie with tablet notes (+Career XP)',
            pose: 'intern_observe',
            careerTask: 'scrub_or',
            anchor: { x: 66.5, y: y, z: -76.2, yaw: Math.PI, floorY: y, exitX: 69.2, exitZ: -78.2, exitYaw: Math.PI * 0.5 },
            rates: { composure: 9, fun: 6 },
            statusText: 'Shadowing live Trauma OR surgery as a Medical Intern...',
          },
        ],
      });

      // Plaster & Minor Procedure Room (NW Corner of GF x: 62.2..71.2, z: -90.8..-81.8)
      addColWallZ(staticGrp, cols, y, 2.95, 71.2, B1_Z0 + 0.1, -81.8, -86.2, 2.4, M.ivoryWallMat);
      placeSign(staticGrp, 'PLASTER & MINOR TREATMENT', '석고처치실 · 응급처치', 66.5, y + 2.45, -81.95, Math.PI, '#1d4d5e', '#b5ecff', 2.4, 0.44);
      const plasterDesk = buildConsultDesk();
      plasterDesk.position.set(66.2, y, -88.2);
      grp.add(plasterDesk);
      addColBox(cols, 66.2, -88.2, 1.6, 0.9);
      addM(staticGrp, unitBox, M.ivoryMat, 0.85, 0.56, 1.85, 64.0, y + 0.28, -85.5);
      addColBox(cols, 64.0, -85.5, 0.95, 1.95);
      registerSpot({
        id: 'sr_gf_plaster', title: 'GF Plaster Cast & Minor Orthopaedic Room', floor: 0, category: 'town', x: 65.4, y: y, z: -85.5, radius: 3.4,
        actions: [
          {
            id: 'gf_apply_plaster', label: 'Apply Orthopaedic Plaster Cast & Splint (Animated)',
            hint: 'Treat minor fracture with fiberglass cast (+45 Career XP)',
            pose: 'work_operate', careerTask: 'triage_er',
            anchor: { x: 65.1, y: y, z: -85.5, yaw: -Math.PI * 0.5, floorY: y, exitX: 66.4, exitZ: -84.0, exitYaw: 0 },
            rates: { composure: 10, fun: 6 },
            statusText: 'Applying orthopaedic plaster cast & bandage wrap on GF...',
          },
          {
            id: 'gf_plaster_discharge', label: 'Sign Orthopaedic Splint Clearance (+₡115)',
            hint: '+₡115 Crowns & +14 Poise', instant: true, careerTask: 'triage_er',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 115;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 14 });
              actCtx.toast('Plaster cast set cleanly and patient discharged! (+₡115)');
            },
          },
        ],
      });

      // Nurses Station
      const nurseSt = new THREE.Group();
      addM(nurseSt, unitBox, M.sageWallMat, 3.2, 0.94, 0.85, 0, 0.47, 0);
      addM(nurseSt, unitBox, M.warmGlowMat, 3.24, 0.05, 0.88, 0, 0.96, 0);
      addM(nurseSt, unitBox, M.porcelainMat, 3.32, 0.07, 0.95, 0, 1.02, 0);
      addM(nurseSt, unitBox, M.darkMetalMat, 0.48, 0.32, 0.06, -0.6, 1.24, 0);
      addM(nurseSt, keepGeo(new THREE.PlaneGeometry(0.42, 0.26)), M.icuScreenMat, 1, 1, 1, -0.6, 1.24, 0.035);
      nurseSt.position.set(74.8, y, -79.0);
      grp.add(nurseSt);
      tagInteractable(nurseSt, 'hospital_nurses_station');
      addColBox(cols, 74.8, -79.0, 3.3, 0.95);
      registerSpot({
        id: 'hospital_nurses_station', title: 'Illuminated Sage-Green Nurses’ Station', floor: 0, category: 'town', x: 74.8, y: y, z: -79.0, radius: 3.6,
        actions: [
          {
            id: 'nurse_chart_rounds', label: 'Review Patient Telemetry & Charts (+₡110)', hint: '+₡110 Crowns & +14 Poise', instant: true,
            careerTask: 'nursing_chart',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 110;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 14, fun: 8 });
              actCtx.toast('Hospital telemetry verified! Earned +₡110 Crowns.');
            },
          },
          {
            id: 'nurse_chart_anim',
            label: 'Chart Nurse Rounds on Telemetry Console (Animated)',
            hint: 'Update patient charts (+Career XP & +Composure)',
            pose: 'work_station',
            careerTask: 'nursing_chart',
            anchor: { x: 74.8, y: y, z: -80.0, yaw: 0, floorY: y, exitX: 74.8, exitZ: -80.8, exitYaw: 0 },
            rates: { composure: 6, fun: 4 },
            statusText: 'Updating telemetry charts at the Nurses’ Station...',
          },
          {
            id: 'nurse_station_send_gloves',
            label: 'Send Nurse to Collect Sterile Gloves Box',
            hint: 'Watch a nurse walk to Medical Supply, grab gloves box & carry it back (+₡85)',
            instant: true,
            onInstant: function (actCtx) {
              if (window.CrownCommands && typeof window.CrownCommands.sendNurseForGloves === 'function') {
                window.CrownCommands.sendNurseForGloves();
              } else {
                actCtx.toast('Hospital nursing dispatch ready.');
              }
            },
          },
          {
            id: 'nurse_station_send_rx',
            label: 'Send Nurse for Outpatient Drugs (Pharmacy Bag)',
            hint: 'Nurse walks to Main Pharmacy & carries back outpatient meds in a bag (+₡95)',
            instant: true,
            onInstant: function (actCtx) {
              if (window.CrownCommands && typeof window.CrownCommands.sendNurseForOutpatientBag === 'function') {
                window.CrownCommands.sendNurseForOutpatientBag();
              } else {
                actCtx.toast('Pharmacy dispatch ready.');
              }
            },
          },
          {
            id: 'nurse_station_medicine_cup',
            label: 'Carry Oral Medicine Cup & Water (Hold / Take)',
            hint: 'Hold 3D medicine cup in hand — take it anytime or give to a patient',
            instant: true,
            careerTask: 'ward_care',
            onInstant: function (actCtx) {
              if (window.CrownCommands && typeof window.CrownCommands.carryMedicalItem === 'function') {
                window.CrownCommands.carryMedicalItem('medicineCup', 'Oral Medicine Cup & Water');
              } else if (actCtx.playerCtrl && typeof actCtx.playerCtrl.setCarriedItem === 'function') {
                actCtx.playerCtrl.setCarriedItem({ prop: 'medicineCup', label: 'Oral Medicine Cup & Water' });
              }
              actCtx.toast('Holding Oral Medicine Cup & Water — tap Take Medicine in the banner or check on a patient!');
            },
          },
        ],
      });

      registerSpot({
        id: 'sr_gf_housekeeping', title: 'GF Infection Control & Sanitization Hub', floor: 0, category: 'town', x: 80.5, y: y, z: -79.2, radius: 3.2,
        actions: [
          {
            id: 'gf_mop_sanitize', label: 'Sanitize & Mop Clinical Corridor (Animated)',
            hint: 'Disinfect floors with microfiber mop (+16 Hygiene & Career XP)',
            pose: 'mop_sanitize', careerTask: 'nursing_chart',
            anchor: { x: 80.5, y: y, z: -78.4, yaw: Math.PI, floorY: y, exitX: 80.5, exitZ: -77.2, exitYaw: 0 },
            rates: { hygiene: 16, composure: 8 },
            statusText: 'Sanitizing & mopping clinical corridors on GF...',
          },
          {
            id: 'gf_send_meal_courier', label: 'Dispatch Patient Dietary Meal Tray Courier',
            hint: 'Send staff to B1 Kitchen to carry warm recovery meal up (+₡90)',
            instant: true,
            onInstant: function () {
              if (window.CrownCommands && typeof window.CrownCommands.dispatchHospitalCourier === 'function') {
                window.CrownCommands.dispatchHospitalCourier('meal');
              }
            },
          },
        ],
      });

      // Beds 1-3 (Observation) + Beds 6-7 (Enclosed VIP Arrival Suites 06-07)
      [
        { id: 'hospital_bed_1', x: 64.2, z: -66.2, vip: false, lbl: 'Short-Stay Observation Bay 01' },
        { id: 'hospital_bed_2', x: 67.2, z: -66.2, vip: false, lbl: 'Paediatric & Minor Injury Bay 02' },
        { id: 'hospital_bed_3', x: 70.2, z: -66.2, vip: false, lbl: 'Isolation Observation Bay 03' },
        { id: 'hospital_bed_6', x: 102.0, z: -64.8, vip: true, lbl: 'VIP Arrival Suite 06' },
        { id: 'hospital_bed_7', x: 102.0, z: -69.2, vip: true, lbl: 'Royal Concierge Arrival Suite 07' },
      ].forEach(function (bd) {
        const mesh = buildKoreanBed({ vip: bd.vip });
        mesh.position.set(bd.x, y, bd.z);
        if (bd.vip) mesh.rotation.y = -Math.PI * 0.5;
        grp.add(mesh);
        tagInteractable(mesh, bd.id);
        addColBox(cols, bd.x, bd.z, bd.vip ? 2.2 : 1.4, bd.vip ? 1.5 : 2.2);
        registerSpot({
          id: bd.id, title: bd.lbl, floor: 0, category: 'town', x: bd.x, y: y, z: bd.z, radius: 3.2,
          actions: [
            {
              id: bd.id + '_rest', label: 'Rest in ' + bd.lbl, hint: '+18 Energy/s & +10 Poise/s', pose: 'sleep',
              anchor: {
                x: bd.x - (bd.vip ? 0.80 : 0),
                y: y + 0.60,
                z: bd.z + (bd.vip ? 0 : 0.80),
                yaw: bd.vip ? -Math.PI * 0.5 : 0,
                rigOffsetY: -0.015,
                floorY: y,
                exitX: bd.x + (bd.vip ? -1.45 : 0),
                exitZ: bd.z + (bd.vip ? 0 : 1.55),
                exitYaw: bd.vip ? Math.PI * 0.5 : 0,
              },
              rates: { energy: 18, composure: 10 }, statusText: 'Resting in ' + bd.lbl + '...',
            },
            {
              id: bd.id + '_shot', label: 'Administer Bedside Shot / Injection (Animated)', hint: 'Give syringe dose to ward patient (+Career XP)',
              pose: 'give_shot', careerTask: 'ward_care',
              anchor: {
                x: bd.x + (bd.vip ? -1.25 : 0.95), y: y, z: bd.z + (bd.vip ? 0.65 : 0.35),
                yaw: bd.vip ? Math.PI * 0.5 : -Math.PI * 0.5, floorY: y,
                exitX: bd.x + (bd.vip ? -1.55 : 1.35), exitZ: bd.z + 0.8, exitYaw: 0,
              },
              rates: { composure: 10, fun: 5 }, statusText: 'Administering bedside injection in ' + bd.lbl + '...',
            },
            {
              id: bd.id + '_meds', label: 'Deliver Oral Medication & Water Cup (Animated)', hint: 'Bring pills & chart to bedside (+Career XP)',
              pose: 'give_meds', careerTask: 'ward_care',
              anchor: {
                x: bd.x + (bd.vip ? -1.25 : 0.95), y: y, z: bd.z + (bd.vip ? 0.65 : 0.35),
                yaw: bd.vip ? Math.PI * 0.5 : -Math.PI * 0.5, floorY: y,
                exitX: bd.x + (bd.vip ? -1.55 : 1.35), exitZ: bd.z + 0.8, exitYaw: 0,
              },
              rates: { composure: 10, fun: 5 }, statusText: 'Giving bedside oral medications in ' + bd.lbl + '...',
            },
          ],
        });
      });

      // 3. EAST WING WALLED SUITES: INTL PATIENT CENTRE, VIP ARRIVAL SUITES, SECURITY, ACCESSIBLE TOILETS
      addColWallZ(staticGrp, cols, y, 2.95, 93.2, -73.0, B1_Z1 - 0.1, -66.5, 2.6, M.ivoryWallMat);
      addColWallZ(staticGrp, cols, y, 2.95, 99.2, -73.0, B1_Z1 - 0.1, [{ c: -64.8, w: 2.0 }, { c: -69.2, w: 2.0 }], 0, M.oakMat);
      addColWallX(staticGrp, cols, y, 2.95, -67.2, 99.2, B1_X1 - 0.1, null, 0, M.oakMat);
      addColWallX(staticGrp, cols, y, 2.95, -73.0, 93.2, B1_X1 - 0.1, 96.2, 2.4, M.ivoryWallMat);
      placeSign(staticGrp, 'INTERNATIONAL PATIENT CENTRE', '국제진료센터 · 통역', 96.2, y + 2.45, -62.0, Math.PI, '#1d4054', '#a2e2ff', 3.0, 0.48);
      const intlDesk = buildConsultDesk();
      intlDesk.position.set(96.5, y, -64.2);
      grp.add(intlDesk);
      tagInteractable(intlDesk, 'sr_intl_centre');
      addColBox(cols, 96.5, -64.2, 1.6, 0.9);
      registerSpot({
        id: 'sr_intl_centre', title: 'International Patient Centre & Admissions', floor: 0, category: 'town', x: 96.5, y: y, z: -64.2, radius: 3.5,
        actions: [{
          id: 'intl_concierge', label: 'VIP Multilingual Concierge & Insurance Desk', hint: '+15 Poise & Global Diplomatic Guest Pass', instant: true,
          onInstant: function (actCtx) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 15, fun: 8 });
            actCtx.toast('International Patient Concierge registered! Translators & VIP escort ready.');
          },
        }],
      });

      // Security & CCTV Control Desk + Wheelchair Alcove (x: 99..105.5, z: -79..-73)
      addColWallX(staticGrp, cols, y, 2.95, -79.2, 99.2, B1_X1 - 0.1, null, 0, M.ivoryWallMat);
      addColWallZ(staticGrp, cols, y, 2.95, 99.2, -83.2, -77.5, -80.8, 2.2, M.ivoryWallMat);
      placeSign(staticGrp, 'ACCESSIBLE TOILETS & WHEELCHAIR', '장애인화장실 · 휠체어', 102.5, y + 2.35, -79.05, 0, '#2c3d46', '#cde8f6', 2.4, 0.44);
      if (hCtx.placeToilet) hCtx.placeToilet(grp, cols, { id: 'sr_gf_toilet', title: 'Ground Floor Accessible Washroom', floor: 0, rustic: true, x: 104.2, y: y, z: -81.0, yaw: 0 });
      if (hCtx.placeVanitySink) hCtx.placeVanitySink(grp, cols, { id: 'sr_gf_sink', title: 'Ground Floor Wash Basin', floor: 0, rustic: true, x: 102.2, y: y, z: -81.0, yaw: 0 });

      // 4. NORTH CONCOURSE WALLED STOREFRONTS (z: -90.8..-82.5)
      // Central Atrium North Exit Corridor (x: 81.5..86.5) remains completely clear!
      // Storefront 1: Royal Café & Bakery (x: 71.2..81.5)
      addColWallX(staticGrp, cols, y, 2.95, -82.6, 71.2, 81.5, 76.5, 3.6, M.oakMat);
      addColWallZ(staticGrp, cols, y, 2.95, 81.5, B1_Z0 + 0.1, -82.6, null, 0, M.oakMat);
      const cafeCounter = new THREE.Group();
      addM(cafeCounter, unitBox, M.oakMat, 4.4, 0.98, 0.85, 0, 0.49, 0);
      addM(cafeCounter, unitBox, M.porcelainMat, 4.5, 0.08, 0.92, 0, 1.02, 0);
      addM(cafeCounter, unitBox, M.glassMat, 1.6, 0.56, 0.55, -1.2, 1.32, 0);
      addM(cafeCounter, unitBox, M.chromeMat, 0.65, 0.52, 0.45, 0.8, 1.30, 0);
      addM(cafeCounter, unitBox, M.darkSlateMat, 1.4, 1.05, 0.72, 0, 0.525, -1.5);
      cafeCounter.position.set(76.5, y, -87.5);
      grp.add(cafeCounter);
      placeSign(staticGrp, 'ROYAL CAFÉ & BAKERY', '로얄 카페 & 베이커리', 76.5, y + 2.55, -82.45, 0, '#4f3524', '#f3d19c', 2.8, 0.48);
      tagInteractable(cafeCounter, 'sr_gf_cafe');
      addColBox(cols, 76.5, -87.5, 4.5, 1.0);
      registerSpot({
        id: 'sr_gf_cafe', title: 'Seoul Royal Atrium Café & Hospital Bakery', floor: 0, category: 'town', x: 76.5, y: y, z: -86.4, radius: 3.6,
        actions: [
          {
            id: 'gf_cafe_snack',
            label: 'Buy Warm Brioche & Yuja Tea Tray (₡18)',
            hint: 'Receive 3D meal tray · Walk with it or sit at Bistro Table to eat!',
            instant: true,
            onInstant: function (actCtx) {
              if (actCtx.orderFood) {
                actCtx.orderFood({
                  id: 'gf_brioche_tea',
                  name: 'Warm Brioche & Yuja Tea',
                  cost: 18,
                  nutrition: 48,
                  fun: 16,
                  plateHex: 0xf59e0b,
                  soupHex: 0xfef3c7,
                  drinkHex: 0xd97706,
                }, actCtx);
              }
            },
          },
          {
            id: 'gf_cafe_sit_combo',
            label: 'Buy Iced Latte & Cheesecake Tray & Sit Now (₡20)',
            hint: 'Order meal tray and immediately sit at Café Bistro Table',
            instant: true,
            onInstant: function (actCtx) {
              if (actCtx.orderFood) {
                actCtx.orderFood({
                  id: 'gf_latte_cake',
                  name: 'Cheesecake & Iced Latte Tray',
                  cost: 20,
                  nutrition: 45,
                  fun: 18,
                  plateHex: 0xfde68a,
                  soupHex: 0xfef3c7,
                  drinkHex: 0x78350f,
                  mode: 'pastry',
                  autoSit: true,
                }, actCtx);
              }
            },
          },
          {
            id: 'gf_cafe_drink_only',
            label: 'Buy Iced Americano or Honey Yuja Tea Drink (₡6)',
            hint: 'Carry drink in hand & sip anywhere (+18 Food, +14 Fun)',
            instant: true,
            onInstant: function (actCtx) {
              if (actCtx.orderFood) {
                actCtx.orderFood({
                  id: 'gf_yuja_drink',
                  name: 'Iced Yuja Honey Tea',
                  cost: 6,
                  nutrition: 18,
                  fun: 14,
                  drinkHex: 0xf59e0b,
                  mode: 'drink',
                }, actCtx);
              }
            },
          },
        ],
      });
      registerSpot({
        id: 'sr_gf_cafe_tables',
        title: 'Royal Café Bistro Tables',
        floor: 0, category: 'town', x: 73.2, y: y, z: -84.8, radius: 3.2,
        actions: [{
          id: 'gf_cafe_table_sit',
          label: 'Sit & Enjoy Tea at Royal Café Table',
          hint: '+14 Food/s & +8 Fun/s (or eat your carried meal!)',
          pose: 'eat',
          anchor: {
            x: 72.52, y: y, z: -84.8, yaw: Math.PI * 0.5, rigOffsetY: -0.45,
            floorY: y, exitX: 73.2, exitZ: -83.4, exitYaw: 0,
            seats: [
              { x: 72.52, y: y, z: -84.8, yaw: Math.PI * 0.5, rigOffsetY: -0.45 },
              { x: 73.88, y: y, z: -84.8, yaw: -Math.PI * 0.5, rigOffsetY: -0.45 },
              { x: 78.92, y: y, z: -84.8, yaw: Math.PI * 0.5, rigOffsetY: -0.45 },
              { x: 80.28, y: y, z: -84.8, yaw: -Math.PI * 0.5, rigOffsetY: -0.45 },
            ],
          },
          rates: { hunger: 14, fun: 8 },
          statusText: 'Relaxing at Seoul Royal Atrium Café...',
        }],
      });

      // Storefront 2: 24H Convenience (x: 86.5..93.2, doorway at x=89.8 w=2.8)
      addColWallZ(staticGrp, cols, y, 2.95, 86.5, B1_Z0 + 0.1, -82.6, null, 0, M.ivoryWallMat);
      addColWallX(staticGrp, cols, y, 2.95, -82.6, 86.5, 93.2, 89.8, 2.8, M.ivoryWallMat);
      placeSign(staticGrp, '24H CONVENIENCE STORE', '24시 편의점 · 생필품', 89.8, y + 2.45, -82.45, 0, '#2a3748', '#b8e0ff', 2.5, 0.46);
      // Glass Beverage Coolers along back wall
      [87.6, 89.0].forEach(function (cx) {
        if (kit.buildBeverageCooler) {
          const cooler = kit.buildBeverageCooler();
          cooler.position.set(cx, y, -89.8);
          grp.add(cooler);
        } else {
          addM(staticGrp, unitBox, M.medicalBlueMat, 1.05, 2.15, 0.74, cx, y + 1.075, -89.8);
        }
        addColBox(cols, cx, -89.8, 1.15, 0.82);
      });
      // East Checkout Counter & Hot Steamed Bun / Coffee Machine
      addM(staticGrp, unitBox, M.oakMat, 0.92, 0.96, 2.65, 92.1, y + 0.48, -86.4);
      addM(staticGrp, unitBox, M.porcelainMat, 0.96, 0.06, 2.72, 92.1, y + 0.99, -86.4);
      addM(staticGrp, unitBox, M.darkMetalMat, 0.44, 0.32, 0.36, 92.1, y + 1.18, -85.6);
      addM(staticGrp, unitBox, M.glassMat, 0.48, 0.44, 0.48, 92.1, y + 1.24, -86.6);
      addM(staticGrp, unitBox, M.chromeMat, 0.44, 0.42, 0.42, 92.1, y + 1.23, -87.3);
      addColBox(cols, 92.1, -86.4, 1.02, 2.75);
      // West Snack & Meal Display Rack
      addM(staticGrp, unitBox, M.oakMat, 0.76, 1.68, 2.35, 87.35, y + 0.84, -86.5);
      addM(staticGrp, unitBox, M.sageWallMat, 0.80, 0.08, 2.40, 87.35, y + 1.72, -86.5);
      for (let sy = 0.55; sy <= 1.35; sy += 0.4) {
        addM(staticGrp, unitBox, sy > 1.0 ? M.erRedMat : M.champagneMat, 0.84, 0.16, 1.95, 87.35, y + sy, -86.5);
      }
      addColBox(cols, 87.35, -86.5, 0.86, 2.45);
      // Back-East Quick-Grab Magazine & Ramen Counter
      addM(staticGrp, unitBox, M.ivoryMat, 1.45, 1.45, 0.65, 91.2, y + 0.725, -89.8);
      addColBox(cols, 91.2, -89.8, 1.55, 0.75);
      tagInteractable(grp, 'sr_gf_convenience');
      registerSpot({
        id: 'sr_gf_convenience', title: 'Seoul Royal 24H Convenience Store (GS / CU)', floor: 0, category: 'town', x: 89.8, y: y, z: -86.2, radius: 3.4,
        actions: [
          {
            id: 'gf_conv_snack', label: 'Buy Fresh Kimbap, Cup Ramen & Banana Milk Tray (₡12)', hint: 'Receive 3D meal tray · Sit at Atrium Café or B1 Cafeteria to eat!', instant: true,
            onInstant: function (actCtx) {
              if (actCtx.orderFood) {
                actCtx.orderFood({
                  id: 'gf_kimbap_ramen',
                  name: 'Kimbap, Hot Ramen & Banana Milk',
                  cost: 12,
                  nutrition: 44,
                  fun: 14,
                  plateHex: 0x34d399,
                  soupHex: 0xd97706,
                  drinkHex: 0xfacc15,
                }, actCtx);
              }
            },
          },
          {
            id: 'gf_conv_banana_milk', label: 'Buy Chilled Korean Banana Milk Bottle (₡5)', hint: 'Carry drink in hand · Sip at any bench or table (+18 Food)', instant: true,
            onInstant: function (actCtx) {
              if (actCtx.orderFood) {
                actCtx.orderFood({
                  id: 'gf_banana_milk_drink',
                  name: 'Chilled Korean Banana Milk',
                  cost: 5,
                  nutrition: 18,
                  fun: 12,
                  drinkHex: 0xfde047,
                  mode: 'drink',
                }, actCtx);
              }
            },
          },
        ],
      });

      // Storefront 3: Main Pharmacy (x: 93.2..100.0) & Gift Shop (x: 100.0..105.8)
      addColWallZ(staticGrp, cols, y, 2.95, 93.2, B1_Z0 + 0.1, -82.6, null, 0, M.ivoryWallMat);
      addColWallZ(staticGrp, cols, y, 2.95, 100.0, B1_Z0 + 0.1, -82.6, null, 0, M.ivoryWallMat);
      addColWallX(staticGrp, cols, y, 2.95, -82.6, 93.2, B1_X1 - 0.1, [{ c: 96.5, w: 2.8 }, { c: 102.8, w: 2.4 }], 0, M.ivoryWallMat);
      [95.0, 98.0].forEach(function (px) {
        const pharm = kit.buildPharmacyShelves ? kit.buildPharmacyShelves('hospital_pharmacy') : buildLabBench();
        pharm.position.set(px, y, -89.9);
        grp.add(pharm);
        tagInteractable(pharm, 'hospital_pharmacy');
        addColBox(cols, px, -89.9, 2.45, 0.65);
      });
      // Front Glass Prescription Pickup Counter + Waiting Bench inside Main Pharmacy
      addM(staticGrp, unitBox, M.ivoryMat, 2.8, 0.98, 0.72, 96.5, y + 0.49, -86.6);
      addM(staticGrp, unitBox, M.emeraldMat, 2.86, 0.06, 0.78, 96.5, y + 1.00, -86.6);
      addM(staticGrp, unitBox, M.glassMat, 2.4, 0.48, 0.06, 96.5, y + 1.26, -86.3);
      addM(staticGrp, unitBox, M.darkMetalMat, 0.48, 0.34, 0.06, 96.5, y + 1.20, -86.65);
      addM(staticGrp, keepGeo(new THREE.PlaneGeometry(0.42, 0.28)), M.icuScreenMat, 1, 1, 1, 96.5, y + 1.20, -86.61);
      addColBox(cols, 96.5, -86.6, 2.9, 0.85);
      addM(staticGrp, unitBox, M.oakMat, 0.62, 0.44, 1.9, 99.15, y + 0.22, -85.0);
      addColBox(cols, 99.15, -85.0, 0.72, 2.0);
      placeSign(staticGrp, 'MAIN PHARMACY · 약국', '원내약국 · 처방조제', 96.5, y + 2.55, -82.45, 0, '#244f41', '#9be7ca', 2.5, 0.46);
      registerSpot({
        id: 'hospital_pharmacy', title: 'Seoul Royal Main Pharmacy & Dispensary', floor: 0, category: 'town', x: 96.5, y: y, z: -85.2, radius: 3.5,
        actions: [
          {
            id: 'buy_vitamins', label: 'Collect Korean Ginseng & Rosewater Tonics (₡20)', hint: '+45 Energy & +35 Hygiene', instant: true,
            careerTask: 'pharmacy_dispense',
            onInstant: function (actCtx) {
              if ((actCtx.game.money || 0) < 20) return actCtx.toast('Need ₡20 Crowns.');
              actCtx.game.money -= 20;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 45, hygiene: 35 });
              actCtx.toast('Pharmacy prescription tonics taken! (+45 Energy, +35 Hygiene)');
            },
          },
          {
            id: 'dispense_rx_shift',
            label: 'Dispense Inpatient Prescriptions at Counter (Animated)',
            hint: '+₡95 Crowns & Pharmacist Career XP',
            pose: 'work_station',
            careerTask: 'pharmacy_dispense',
            anchor: { x: 96.5, y: y, z: -87.4, yaw: 0, floorY: y, exitX: 96.5, exitZ: -84.8, exitYaw: 0 },
            rates: { composure: 7, fun: 4 },
            statusText: 'Verifying & dispensing hospital prescriptions at Main Pharmacy...',
          },
          {
            id: 'pick_up_outpatient_bag',
            label: 'Receive & Carry Outpatient Prescription Pharmacy Bag',
            hint: 'Carry a 3D paper pharmacy bag with prescription bottle in hand',
            instant: true,
            careerTask: 'pharmacy_dispense',
            onInstant: function (actCtx) {
              if (actCtx.playerCtrl && typeof actCtx.playerCtrl.setCarriedItem === 'function') {
                actCtx.playerCtrl.setCarriedItem({ prop: 'pharmacyBag', label: 'Outpatient Prescription Bag' });
                if (window.CrownCommands && typeof window.CrownCommands.carryMedicalItem === 'function') {
                  window.CrownCommands.carryMedicalItem('pharmacyBag', 'Outpatient Prescription Bag');
                }
                actCtx.toast('Picked up your Outpatient Prescription Pharmacy Bag!');
              }
            },
          },
          {
            id: 'collect_medicine_cup',
            label: 'Receive Oral Medicine Cup & Water (Hold / Take)',
            hint: 'Carry a 3D medicine cup in hand — tap Take Medicine anytime or bring to bedside',
            instant: true,
            careerTask: 'pharmacy_dispense',
            onInstant: function (actCtx) {
              if (window.CrownCommands && typeof window.CrownCommands.carryMedicalItem === 'function') {
                window.CrownCommands.carryMedicalItem('medicineCup', 'Oral Medicine Cup & Water');
              } else if (actCtx.playerCtrl && typeof actCtx.playerCtrl.setCarriedItem === 'function') {
                actCtx.playerCtrl.setCarriedItem({ prop: 'medicineCup', label: 'Oral Medicine Cup & Water' });
              }
              actCtx.toast('Holding Oral Medicine Cup & Water — tap Take Medicine anytime!');
            },
          },
          {
            id: 'pharmacy_send_nurse_rx',
            label: 'Send Nurse to Deliver Outpatient Drug Bag',
            hint: 'Nurse receives bagged outpatient meds & carries them over (+₡95)',
            instant: true,
            onInstant: function () {
              if (window.CrownCommands && typeof window.CrownCommands.sendNurseForOutpatientBag === 'function') {
                window.CrownCommands.sendNurseForOutpatientBag();
              }
            },
          },
        ],
      });

      // Medical Supply & Flower Gift Shop (x: 100.0..105.8, doorway at 102.8)
      addM(staticGrp, unitBox, M.sageWallMat, 4.4, 1.85, 0.65, 102.9, y + 0.925, -89.9);
      addColBox(cols, 102.9, -89.9, 4.5, 0.75);
      // Flower Bouquet Tiers along East wall (x=104.8)
      addM(staticGrp, unitBox, M.oakMat, 0.85, 0.85, 3.2, 104.9, y + 0.425, -86.2);
      [[-87.2, M.pastelPinkMat], [-86.2, M.roadYellowMat], [-85.2, M.erRedMat]].forEach(function (fl) {
        addM(staticGrp, unitCyl, M.porcelainMat, 0.34, 0.42, 0.34, 104.9, y + 1.06, fl[0]);
        addM(staticGrp, keepGeo(new THREE.DodecahedronGeometry(0.32, 1)), M.foliageMat, 1.0, 0.75, 1.0, 104.9, y + 1.38, fl[0]);
        addM(staticGrp, keepGeo(new THREE.DodecahedronGeometry(0.24, 1)), fl[1], 1.1, 0.85, 1.1, 104.9, y + 1.50, fl[0]);
      });
      addColBox(cols, 104.9, -86.2, 0.95, 3.3);
      // West Medical Mobility Aid Stand + Front Florist Counter
      addM(staticGrp, unitBox, M.chromeMat, 0.75, 1.15, 0.85, 100.8, y + 0.575, -86.6);
      addColBox(cols, 100.8, -86.6, 0.85, 0.95);
      addM(staticGrp, unitBox, M.ivoryMat, 1.65, 0.94, 0.64, 102.4, y + 0.47, -84.6);
      addM(staticGrp, unitBox, M.oakMat, 1.72, 0.06, 0.70, 102.4, y + 0.97, -84.6);
      addColBox(cols, 102.4, -84.6, 1.75, 0.74);
      placeSign(staticGrp, 'MEDICAL SUPPLY & FLOWERS', '의료기기 · 꽃 · 기프트', 102.8, y + 2.45, -82.45, 0, '#3a4f3f', '#d8f5d0', 2.4, 0.44);
      registerSpot({
        id: 'sr_gf_giftshop', title: 'Medical Supply & Royal Flower Gift Shop', floor: 0, category: 'town', x: 102.8, y: y, z: -85.8, radius: 3.4,
        actions: [
          {
            id: 'gf_pick_gloves_box',
            label: 'Collect & Carry Sterile Nitrile Gloves Box',
            hint: 'Carry a sterile blue medical glove box in your hands',
            instant: true,
            careerTask: 'ward_care',
            onInstant: function (actCtx) {
              if (actCtx.playerCtrl && typeof actCtx.playerCtrl.setCarriedItem === 'function') {
                actCtx.playerCtrl.setCarriedItem({ prop: 'gloveBox', label: 'Sterile Nitrile Gloves Box' });
                if (window.CrownCommands && typeof window.CrownCommands.carryMedicalItem === 'function') {
                  window.CrownCommands.carryMedicalItem('gloveBox', 'Sterile Nitrile Gloves Box');
                }
                actCtx.toast('Picked up Sterile Nitrile Gloves Box from Medical Supply!');
              }
            },
          },
          {
            id: 'gf_send_nurse_gloves',
            label: 'Dispatch Nurse to Carry Sterile Gloves to ER (+₡85)',
            hint: 'Watch a nurse collect & visibly carry the gloves box in hand',
            instant: true,
            onInstant: function () {
              if (window.CrownCommands && typeof window.CrownCommands.sendNurseForGloves === 'function') {
                window.CrownCommands.sendNurseForGloves();
              }
            },
          },
          {
            id: 'gf_buy_flowers', label: 'Send Royal Orchid Bouquet & Get-Well Basket (₡25)', hint: '+24 Fun & +22 Poise', instant: true,
            onInstant: function (actCtx) {
              if ((actCtx.game.money || 0) < 25) return actCtx.toast('Need ₡25 Crowns.');
              actCtx.game.money -= 25;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 24, composure: 22 });
              actCtx.toast('Fresh Royal Orchid Bouquet & wellness hamper arranged! (+24 Fun, +22 Poise)');
            },
          },
        ],
      });

      // GF Retail Concourse & Plaster Room Finishing Touches + Overhead Warm Lights
      addM(staticGrp, unitBox, M.chromeMat, 1.5, 1.8, 0.65, 65.5, y + 0.9, -90.0);
      addColBox(cols, 65.5, -90.0, 1.6, 0.75);
      addInstBoxes(walls.ceilingGrp || grp, M.warmGlowMat, [
        { x: 76.5, y: y + 3.25, z: -86.2, sx: 4.5, sy: 0.06, sz: 0.42 },
        { x: 89.8, y: y + 3.25, z: -86.2, sx: 4.2, sy: 0.06, sz: 0.42 },
        { x: 96.5, y: y + 3.25, z: -86.2, sx: 4.2, sy: 0.06, sz: 0.42 },
        { x: 102.8, y: y + 3.25, z: -86.2, sx: 3.6, sy: 0.06, sz: 0.42 },
        { x: 84.0, y: y + 3.25, z: -72.0, sx: 8.5, sy: 0.06, sz: 0.55 },
      ]);

      // Stock GF Retail Storefronts (Royal Cafe, 24H Convenience, Main Pharmacy, Flower & Medical Supply) + Clinical Desks
      const sbGF = createStockBatcher(grp);
      // 1) Royal Cafe & Bakery (x: 71.4..81.2, z: -90.6..-82.8)
      // Back wall display rack along z = -90.35 (stocked with coffee bags, tea tins, yuja jars & glowing menu rail)
      addM(staticGrp, unitBox, M.walnutMat, 4.8, 2.05, 0.42, 76.5, y + 1.025, -90.45);
      placeSign(staticGrp, 'BAKERY & CAFE MENU · COFFEE · YUJA TEA · BRIOCHE', '아메리카노 · 유자차 · 크루아상 · 생크림케이크', 76.5, y + 2.38, -90.22, 0, '#3a2518', '#f5d292', 3.4, 0.44);
      [0.65, 1.15, 1.65].forEach(function (sy, ti) {
        for (let bx = 74.5; bx <= 78.5; bx += 0.48) {
          if (ti === 0) sbGF.box(SM.cardboard, bx, y + sy + 0.14, -90.36, 0.24, 0.28, 0.20);
          else if (ti === 1) sbGF.cyl([SM.banana, SM.teaGreen, M.champagneMat][Math.round(bx * 2) % 3], bx, y + sy + 0.12, -90.36, 0.14, 0.22, 0.14);
          else sbGF.box([SM.chocolate, SM.croissant, M.creamFabricMat][Math.round(bx * 2) % 3], bx, y + sy + 0.13, -90.36, 0.20, 0.26, 0.16);
        }
      });
      // Illuminated pastry case interior shelves + croissants, brioche, strawberry & chocolate cakes
      sbGF.box(SM.foil, 75.3, y + 1.14, -87.5, 1.45, 0.03, 0.44);
      sbGF.box(SM.foil, 75.3, y + 1.36, -87.5, 1.45, 0.03, 0.44);
      for (let px = 74.75; px <= 75.85; px += 0.22) {
        sbGF.cyl(SM.croissant, px, y + 1.20, -87.45, 0.13, 0.08, 0.16, 0, 0.3, Math.PI * 0.5);
        sbGF.cyl(SM.cream, px, y + 1.44, -87.45, 0.15, 0.12, 0.15);
        sbGF.sph(SM.berry, px, y + 1.52, -87.45, 0.05, 0.05, 0.05);
      }
      sbGF.cyl(SM.chocolate, 75.75, y + 1.44, -87.55, 0.22, 0.14, 0.22);
      // Espresso counter cups, syrup bottles, pastry tongs & menu board
      [77.8, 78.05, 78.3].forEach(function (cx, ci) {
        sbGF.cyl(M.porcelainMat, cx, y + 1.12, -87.45, 0.08, 0.10, 0.08);
        sbGF.cyl(M.porcelainMat, cx, y + 1.22, -87.45, 0.08, 0.10, 0.08);
        sbGF.cyl([SM.amberGlass, SM.teaGreen, SM.lavender][ci], cx - 1.15, y + 1.19, -87.62, 0.08, 0.26, 0.08);
      });
      sbGF.box(M.chocolateMat || SM.chocolate, 76.5, y + 1.16, -88.95, 0.38, 0.22, 0.26);
      sbGF.cyl(SM.banana, 77.0, y + 1.17, -88.95, 0.14, 0.22, 0.14);

      // 2) 24H Convenience Store (x: 86.6..93.1, z: -90.6..-82.8)
      // Refrigerated coolers (cx=87.6, 89.0, z=-89.8): 4 stocked rows of banana milk, green tea, ion drinks, bento & samgak-gimbap!
      [87.6, 89.0].forEach(function (cx, ci) {
        [0.54, 0.90, 1.26, 1.62].forEach(function (sy, ti) {
          for (let ox = -0.34; ox <= 0.34; ox += 0.17) {
            if (ti === 0) {
              sbGF.box((ci + Math.round(ox * 10)) % 2 === 0 ? SM.cream : SM.amber, cx + ox, y + sy + 0.08, -89.58, 0.13, 0.12, 0.14);
              sbGF.cone(SM.teaGreen, cx + ox, y + sy + 0.10, -89.76, 0.11, 0.14, 0.11);
            } else if (ti === 1) {
              sbGF.cyl(SM.banana, cx + ox, y + sy + 0.09, -89.62, 0.08, 0.16, 0.08);
              sbGF.cyl(SM.cream, cx + ox, y + sy + 0.09, -89.80, 0.08, 0.16, 0.08);
            } else if (ti === 2) {
              sbGF.cyl(ox < 0 ? SM.teaGreen : M.medicalBlueMat, cx + ox, y + sy + 0.10, -89.64, 0.08, 0.20, 0.08);
            } else {
              sbGF.cyl(ox < 0 ? SM.coral : SM.berry, cx + ox, y + sy + 0.08, -89.64, 0.08, 0.15, 0.08);
            }
          }
        });
      });
      // West snack & ramyeon gondola (x=87.35, z=-86.5) stocked across all 4 tiers facing East shopper aisle
      [0.45, 0.85, 1.25, 1.78].forEach(function (sy, ti) {
        for (let sz = -87.48; sz <= -85.52; sz += 0.28) {
          if (ti === 0) {
            sbGF.cyl(SM.coral, 87.52, y + sy + 0.09, sz, 0.15, 0.16, 0.15);
            sbGF.cyl(SM.banana, 87.22, y + sy + 0.09, sz, 0.15, 0.16, 0.15);
          } else if (ti === 1) {
            sbGF.box(sz < -86.5 ? SM.amber : SM.teaGreen, 87.52, y + sy + 0.12, sz, 0.14, 0.22, 0.20);
            sbGF.box(SM.coral, 87.22, y + sy + 0.12, sz, 0.14, 0.22, 0.20);
          } else if (ti === 2) {
            sbGF.box(sz < -86.5 ? SM.lavender : SM.berry, 87.52, y + sy + 0.12, sz, 0.14, 0.22, 0.20);
            sbGF.box(SM.croissant, 87.22, y + sy + 0.10, sz, 0.14, 0.18, 0.18);
          } else {
            sbGF.box(SM.cardboard, 87.35, y + sy + 0.10, sz, 0.36, 0.20, 0.22);
          }
        }
      });
      // Back-East Quick-Grab Ramen, Tissue & Magazine Counter (x=91.2, z=-89.8)
      [0.65, 1.05, 1.52].forEach(function (sy, ti) {
        for (let ox = 90.65; ox <= 91.75; ox += 0.26) {
          if (ti === 0) sbGF.box(SM.pastelSkyMat || M.pastelSkyMat, ox, y + sy + 0.10, -89.56, 0.22, 0.16, 0.18, 0.35, 0, 0);
          else if (ti === 1) sbGF.box(M.porcelainMat, ox, y + sy + 0.09, -89.62, 0.20, 0.15, 0.18);
          else sbGF.cyl(ox < 91.2 ? SM.coral : M.erRedMat, ox, y + sy + 0.09, -89.78, 0.16, 0.16, 0.16);
        }
      });
      // East Checkout Counter (x=92.1, z=-86.4): steamed hoppang buns in glass steamer, coffee cups, candy jars & POS
      for (let bz = -86.72; bz <= -86.48; bz += 0.12) {
        sbGF.sph(SM.cream, 92.04, y + 1.12, bz, 0.10, 0.08, 0.10);
        sbGF.sph(SM.cream, 92.16, y + 1.24, bz, 0.10, 0.08, 0.10);
      }
      sbGF.cyl(M.porcelainMat, 92.1, y + 1.08, -87.62, 0.09, 0.12, 0.09);
      sbGF.cyl(SM.cardboard, 92.1, y + 1.08, -87.76, 0.09, 0.12, 0.09);
      sbGF.cyl(SM.banana, 91.85, y + 1.10, -85.22, 0.10, 0.16, 0.10);
      sbGF.cyl(SM.berry, 92.02, y + 1.10, -85.22, 0.10, 0.16, 0.10);

      // 3) Main Pharmacy (x: 93.3..99.9, z: -90.6..-82.8)
      // Back Apothecary Shelves (x=95.0 & 98.0, z=-89.9): stacked colour-coded Rx boxes, amber syrup bottles & ginseng packs
      [95.0, 98.0].forEach(function (px) {
        [0.48, 0.88, 1.28, 1.68].forEach(function (sy, ti) {
          for (let bx = px - 0.92; bx <= px + 0.92; bx += 0.22) {
            if (ti === 0) sbGF.box(bx < px ? M.porcelainMat : SM.berry, bx, y + sy + 0.12, -89.70, 0.18, 0.22, 0.18);
            else if (ti === 1) sbGF.cyl(SM.amberGlass, bx, y + sy + 0.11, -89.70, 0.09, 0.20, 0.09);
            else if (ti === 2) sbGF.box(bx < px ? M.medicalBlueMat : SM.teaGreen, bx, y + sy + 0.11, -89.70, 0.16, 0.20, 0.14);
            else sbGF.box(bx < px ? SM.foil : SM.banana, bx, y + sy + 0.10, -89.70, 0.16, 0.18, 0.14);
          }
        });
      });
      // Pharmacy Rx Pickup Counter (x=96.5, z=-86.6): dispensing trays, amber Rx bottles, paper pickup bags, sanitizer
      [95.5, 97.4].forEach(function (rx) {
        sbGF.box(M.porcelainMat, rx, y + 1.05, -86.6, 0.34, 0.04, 0.24);
        sbGF.cyl(SM.amberGlass, rx - 0.08, y + 1.13, -86.6, 0.07, 0.14, 0.07);
        sbGF.cyl(M.porcelainMat, rx + 0.08, y + 1.12, -86.6, 0.07, 0.12, 0.07);
      });
      sbGF.box(SM.cardboard, 95.85, y + 1.15, -86.58, 0.18, 0.24, 0.12);
      sbGF.box(SM.cardboard, 96.08, y + 1.15, -86.58, 0.18, 0.24, 0.12);
      sbGF.cyl(M.pastelSkyMat, 97.78, y + 1.12, -86.55, 0.09, 0.18, 0.09);

      // 4) Medical Supply & Flower Gift Shop (x: 100.1..105.7, z: -90.6..-82.8)
      // Back Display Shelf (x=102.9, z=-89.9): First-aid kits, brace boxes, folded recovery blankets & wrapped get-well hampers!
      [0.45, 0.90, 1.35, 1.98].forEach(function (sy, ti) {
        for (let gx = 101.0; gx <= 104.8; gx += 0.42) {
          if (ti === 0) {
            sbGF.box(gx < 102.9 ? SM.cardboard : M.pastelPinkMat, gx, y + sy + 0.14, -89.66, 0.32, 0.26, 0.26);
            sbGF.box(M.champagneMat, gx, y + sy + 0.28, -89.66, 0.34, 0.04, 0.10);
          } else if (ti === 1) {
            sbGF.box(M.porcelainMat, gx, y + sy + 0.12, -89.66, 0.30, 0.22, 0.22);
            sbGF.box(M.erRedMat, gx, y + sy + 0.13, -89.54, 0.10, 0.10, 0.02);
          } else if (ti === 2) {
            sbGF.box(gx < 102.9 ? M.creamFabricMat : M.pastelMintMat, gx, y + sy + 0.09, -89.66, 0.34, 0.14, 0.26);
            sbGF.box(M.pastelPinkMat, gx, y + sy + 0.22, -89.66, 0.32, 0.12, 0.24);
          } else {
            sbGF.box(gx < 102.9 ? M.medicalBlueMat : SM.teaGreen, gx, y + sy + 0.13, -89.78, 0.28, 0.24, 0.22);
          }
        }
      });
      // East Flower Counter (x=104.9, z=-86.2): potted orchids, mini vases & ribbon hampers between bouquets
      [-87.6, -86.7, -85.7, -84.7].forEach(function (fz, fi) {
        sbGF.cyl(fi % 2 === 0 ? M.porcelainMat : M.pastelMintMat, 104.88, y + 0.96, fz, 0.18, 0.22, 0.18);
        sbGF.sph(fi % 2 === 0 ? SM.lavender : SM.berry, 104.88, y + 1.15, fz, 0.22, 0.18, 0.22);
      });
      // West Mobility Aid Stand (x=100.8, z=-86.6): upright canes/crutches + orthopaedic box kits
      [-86.85, -86.65, -86.45].forEach(function (mz) {
        sbGF.cyl(M.chromeMat, 100.82, y + 1.28, mz, 0.04, 0.45, 0.04);
        sbGF.box(M.darkSlateMat, 100.82, y + 1.50, mz, 0.12, 0.04, 0.06);
      });
      // Front Florist Counter (x=102.4, z=-84.6): wrapped bouquet, cash terminal & ribbon spools
      sbGF.box(M.darkMetalMat, 102.05, y + 1.12, -84.60, 0.30, 0.24, 0.24);
      sbGF.cone(SM.cardboard, 102.68, y + 1.14, -84.58, 0.24, 0.28, 0.24);
      sbGF.sph(SM.berry, 102.68, y + 1.32, -84.58, 0.24, 0.20, 0.24);
      sbGF.cyl(SM.lavender, 103.05, y + 1.07, -84.60, 0.10, 0.14, 0.10);

      // 5) GF Reception, Nurses, Triage, Intl & Plaster Desk Supplies
      sbGF.box(M.medicalBlueMat, 74.2, y + 1.08, -79.0, 0.28, 0.06, 0.22);
      sbGF.cyl(M.pastelSkyMat, 75.5, y + 1.12, -79.0, 0.09, 0.16, 0.09);
      sbGF.box(M.erRedMat, 73.6, y + 1.04, -63.8, 0.28, 0.06, 0.22);
      sbGF.cyl(M.porcelainMat, 65.5, y + 1.88, -90.0, 0.20, 0.24, 0.20);
      sbGF.box(M.medicalBlueMat, 96.8, y + 0.82, -64.2, 0.30, 0.08, 0.22);
      sbGF.cyl(M.porcelainMat, 84.0, y + 1.14, -66.85, 0.14, 0.18, 0.14);
      sbGF.sph(SM.berry, 84.0, y + 1.28, -66.85, 0.18, 0.14, 0.18);

      // Enriched GF clinical & atrium amenities: Waiting beams, Wheelchairs, ER Crash Cart, Bed Headwalls, Cafe seating & Plaster sink
      emitWaitingBeam(sbGF, cols, 77.8, y, -69.2, 3, 0, M.medicalBlueMat);
      emitWaitingBeam(sbGF, cols, 90.2, y, -69.2, 3, 0, M.medicalBlueMat);
      emitWheelchairProp(sbGF, cols, 101.2, y, -82.4, Math.PI);
      emitWheelchairProp(sbGF, cols, 103.6, y, -82.4, Math.PI);
      // ER Bed Head Units, Crash Cart, Portable Ultrasound, COW & Overbed Tables
      [64.5, 68.0].forEach(function (ex) {
        emitBedHeadUnit(sbGF, ex, y, -74.22, 1.9, 0);
        emitOverbedTable(sbGF, ex + 0.72, y, -72.2);
      });
      [64.2, 67.2, 70.2].forEach(function (bx) {
        emitOverbedTable(sbGF, bx + 0.72, y, -65.6);
      });
      emitOverbedTable(sbGF, 101.2, y, -65.7);
      emitOverbedTable(sbGF, 101.2, y, -70.1);
      emitCrashCart(sbGF, cols, 70.3, y, -73.0);
      emitUltrasoundCart(sbGF, cols, 62.9, y, -73.0);
      emitComputerOnWheels(sbGF, cols, 72.7, y, -71.2, -Math.PI * 0.5);
      // Staff Ergonomic Chairs behind Reception, ER Triage, Express Clinic, Nurses Hub & Intl Desk
      emitChairAndStool(sbGF, 84.0, y, -68.4, 0, M.darkSlateMat, false);
      emitChairAndStool(sbGF, 73.2, y, -64.6, 0, M.erRedMat, false);
      emitChairAndStool(sbGF, 78.5, y, -65.4, 0, M.sageWallMat, false);
      emitChairAndStool(sbGF, 74.8, y, -80.0, Math.PI, M.sageWallMat, false);
      emitChairAndStool(sbGF, 96.5, y, -63.3, 0, M.medicalBlueMat, false);
      // Plaster Room clinical sink, supply stool & sanitizer stand
      emitScrubSink(sbGF, cols, 63.4, y, -89.6);
      emitChairAndStool(sbGF, 65.4, y, -87.4, 0, M.medicalBlueMat, true);
      // Royal Cafe & Bakery Bistro Tables + Chairs (clear of center doorway & counter)
      [73.2, 79.6].forEach(function (cx) {
        sbGF.cyl(M.oakMat, cx, y + 0.37, -84.8, 0.85, 0.74, 0.85);
        sbGF.cyl(M.porcelainMat, cx, y + 0.80, -84.8, 0.14, 0.12, 0.14);
        addColBox(cols, cx, -84.8, 1.15, 1.15);
        emitChairAndStool(sbGF, cx - 0.68, y, -84.8, Math.PI * 0.5, M.creamFabricMat, false);
        emitChairAndStool(sbGF, cx + 0.68, y, -84.8, -Math.PI * 0.5, M.creamFabricMat, false);
      });
      // Main Entrance Hand Sanitizer Dispenser Pillar
      sbGF.box(M.chromeMat, 86.6, y + 0.62, -62.4, 0.28, 1.24, 0.28);
      sbGF.cyl(M.pastelSkyMat, 86.6, y + 1.32, -62.4, 0.12, 0.20, 0.12);
      addColBox(cols, 86.6, -62.4, 0.42, 0.42);
      sbGF.flush();

      kit.mergeStaticGroup(staticGrp);
      return { group: grp, colliders: cols, walls: walls };
    }

    // -----------------------------------------------------------
    // BASEMENTS (B1 LOGISTICS, B2 PARKING/STORAGE, B3 ENGINEERING)
    // -----------------------------------------------------------
    function buildBasement(floorDef, openNavFn) {
      const grp = new THREE.Group();
      const staticGrp = new THREE.Group();
      grp.add(staticGrp);
      const cols = [];
      const y = floorDef.y;

      const walls = addBaseShell(grp, staticGrp, cols, floorDef, openNavFn, { floorMat: M.concreteMat, isBasement: true });

      if (floorDef.key === 'B1') {
        buildCorridorRooms(staticGrp, cols, y, M.concreteMat, [
          { cx: 67.5, x1: 74.0, en: 'CSSD DECONTAMINATION ROOM', kr: '중앙공급실 오염구역', bg: '#204556', acc: '#9fe6ff', headMat: M.chromeMat },
          { cx: 80.5, x1: 87.5, en: 'CENTRAL PHARMACY COLD VAULT', kr: '백신냉장 · 약제물류', bg: '#1e4a3b', acc: '#a3f0cf', headMat: M.medicalBlueMat },
          { cx: 94.0, x1: 99.5, doorX: 95.0, en: 'STAFF CAFETERIA & PANTRY', kr: '직원식당 · 휴게실', bg: '#463829', acc: '#f4d9a6', headMat: M.oakMat },
          { cx: 102.8, doorX: 104.2, doorW: 2.2, en: 'STAFF LOCKER & CHANGING ROOM', kr: '탈의실 · 샤워실', bg: '#373e48', acc: '#d4e2f0', headMat: M.oakMat },
        ], [
          { cx: 67.5, x1: 75.0, en: 'AUTOCLAVE & STERILE CORE', kr: '고압멸균 · 무균공급', bg: '#1b4754', acc: '#9fe6ff', headMat: M.chromeMat },
          { cx: 81.5, x1: 89.5, en: 'MEDICAL SUPPLY & LOADING BAY', kr: '중앙자재 · 하역장', bg: '#3c4045', acc: '#f5d27a', headMat: M.darkSlateMat },
          { cx: 95.0, x1: 105.6, doorX: 95.0, en: 'AUTOMATED HOSPITAL LAUNDRY', kr: '자동세탁실 · 린넨보관', bg: '#2f4552', acc: '#bfe9ff', headMat: M.ivoryMat },
        ], 2.95);

        [65.5, 69.5].forEach(function (cx) {
          addM(staticGrp, unitBox, M.chromeMat, 2.2, 1.85, 1.15, cx, y + 0.925, -65.5);
          addM(staticGrp, unitBox, M.medicalBlueMat, 2.0, 0.85, 0.85, cx, y + 0.425, -85.5);
          addColBox(cols, cx, -65.5, 2.3, 1.25);
          addColBox(cols, cx, -85.5, 2.1, 0.95);
        });
        [78.5, 83.5].forEach(function (px) {
          addM(staticGrp, unitBox, M.ivoryMat, 2.4, 2.15, 1.0, px, y + 1.075, -86.5);
          addM(staticGrp, unitBox, M.medicalBlueMat, 2.46, 0.14, 1.04, px, y + 2.1, -86.5);
          addColBox(cols, px, -86.5, 2.5, 1.1);
        });
        // Authentic South Korean Hospital Sikdang Dining Hall (Rounded Oak Tables, Sculpted Steam Line, Digital Kiosks, Water Purifier & Tray Return!)
        const korTableTopGeo = keepGeo((function () {
          const sh = new THREE.Shape();
          const hw = 0.96, hd = 0.48, r = 0.14;
          sh.moveTo(-hw + r, -hd); sh.lineTo(hw - r, -hd); sh.quadraticCurveTo(hw, -hd, hw, -hd + r);
          sh.lineTo(hw, hd - r); sh.quadraticCurveTo(hw, hd, hw - r, hd);
          sh.lineTo(-hw + r, hd); sh.quadraticCurveTo(-hw, hd, -hw, hd - r);
          sh.lineTo(-hw, -hd + r); sh.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
          const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.045, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2, curveSegments: 8 });
          eg.rotateX(-Math.PI * 0.5);
          return eg;
        })());
        [89.8, 93.4, 97.0].forEach(function (tx) {
          [-82.8, -85.8].forEach(function (tz) {
            const tblTop = new THREE.Mesh(korTableTopGeo, M.oakMat);
            tblTop.position.set(tx, y + 0.71, tz);
            staticGrp.add(tblTop);
            [-0.58, 0.58].forEach(function (lx) {
              addM(staticGrp, unitCyl, M.chromeMat, 0.055, 0.71, 0.055, tx + lx, y + 0.355, tz);
              addM(staticGrp, unitCyl, M.chromeMat, 0.36, 0.025, 0.36, tx + lx, y + 0.012, tz);
            });
            addColBox(cols, tx, tz, 2.0, 1.05);
          });
        });

        // Curved Glass-Hooded Stainless Korean Cafeteria Serving Counter (배식대) + Soup Cauldrons (국솥) + Tray Slide
        const steamBase = new THREE.Group();
        steamBase.position.set(93.5, y, -89.4);
        addM(steamBase, unitBox, M.stainlessMat, 5.2, 0.88, 0.78, 0, 0.44, 0);
        addM(steamBase, unitCyl, M.chromeMat, 0.028, 5.2, 0.028, 0, 0.78, 0.46, 0, 0, Math.PI * 0.5);
        const sneezeArch = new THREE.Mesh(
          keepGeo(new THREE.CylinderGeometry(0.38, 0.38, 5.0, 14, 1, true, -Math.PI * 0.5, Math.PI)),
          M.clearObsGlassMat
        );
        sneezeArch.rotation.z = Math.PI * 0.5;
        sneezeArch.position.set(0, 0.92, 0.06);
        steamBase.add(sneezeArch);
        [-2.2, 0, 2.2].forEach(function (px) {
          addM(steamBase, unitCyl, M.chromeMat, 0.024, 0.42, 0.024, px, 1.08, -0.32);
        });
        staticGrp.add(steamBase);
        tagInteractable(steamBase, 'sr_b1_cafeteria_counter');
        addColBox(cols, 93.5, -89.4, 5.3, 0.88);
        placeSign(staticGrp, 'SEOUL ROYAL SIKDANG · 배식대', '한식 식단 · 영양식 · 키오스크 주문', 93.5, y + 2.45, -90.45, 0, '#2a3d33', '#f3d19c', 3.4, 0.48);

        // Twin Touchscreen Digital Ordering Kiosks (키오스크) beside Entrance
        const kioskMenuTex = makeCanvasTex(256, 384, function (c, cw, ch) {
          c.fillStyle = '#0f172a'; c.fillRect(0, 0, cw, ch);
          c.fillStyle = '#16a34a'; c.fillRect(14, 14, cw - 28, 46);
          c.fillStyle = '#fff'; c.font = 'bold 20px sans-serif'; c.textAlign = 'center';
          c.fillText('식권 키오스크 MENU', cw * 0.5, 44);
          ['불고기 정식 ₡14', '삼계탕 보양식 ₡18', '연어 영양식판 ₡16', '유자 · 보리차 ₡5'].forEach(function (lbl, idx) {
            c.fillStyle = idx % 2 === 0 ? '#1e293b' : '#263549';
            c.fillRect(16, 76 + idx * 66, cw - 32, 54);
            c.fillStyle = '#fef3c7'; c.font = '600 17px sans-serif';
            c.fillText(lbl, cw * 0.5, 109 + idx * 66);
          });
        });
        const kioskUiMat = keepMat(new THREE.MeshBasicMaterial({ map: kioskMenuTex }));
        [-87.6, -86.2].forEach(function (kz) {
          const ko = new THREE.Group();
          ko.position.set(87.1, y, kz);
          ko.rotation.y = Math.PI * 0.5;
          addM(ko, unitCyl, M.darkSlateMat, 0.44, 0.06, 0.36, 0, 0.03, 0);
          addM(ko, unitBox, M.ivoryMat, 0.46, 1.48, 0.14, 0, 0.77, 0);
          addM(ko, unitBox, M.darkMetalMat, 0.42, 0.62, 0.06, 0, 1.24, 0.09, -0.14, 0, 0);
          addM(ko, keepGeo(new THREE.PlaneGeometry(0.36, 0.54)), kioskUiMat, 1, 1, 1, 0, 1.24, 0.125, -0.14, 0, 0);
          staticGrp.add(ko);
          tagInteractable(ko, 'sr_b1_cafeteria_counter');
          addColBox(cols, 87.1, kz, 0.45, 0.52);
        });

        // Korean Self-Serve Water Purifier (정수기 + Cup Dispenser) & Tray Return Station (퇴식구)
        const waterPur = new THREE.Group();
        waterPur.position.set(88.8, y, -89.4);
        addM(waterPur, unitBox, M.ivoryMat, 1.32, 0.90, 0.72, 0, 0.45, 0);
        addM(waterPur, unitBox, M.stainlessMat, 0.42, 0.58, 0.44, -0.24, 1.19, 0);
        addM(waterPur, unitCyl, M.clearObsGlassMat, 0.18, 0.46, 0.18, -0.24, 1.66, 0);
        addM(waterPur, unitCyl, M.waterMat, 0.15, 0.38, 0.15, -0.24, 1.63, 0);
        addM(waterPur, unitCyl, M.porcelainMat, 0.08, 0.36, 0.08, 0.24, 1.08, 0);
        staticGrp.add(waterPur);
        addColBox(cols, 88.8, -89.4, 1.45, 0.82);

        const trayRet = new THREE.Group();
        trayRet.position.set(98.4, y, -89.2);
        addM(trayRet, unitBox, M.stainlessMat, 0.98, 1.32, 0.66, 0, 0.66, 0);
        addM(trayRet, unitBox, M.darkSlateMat, 0.68, 0.24, 0.04, 0, 1.02, 0.33);
        addM(trayRet, unitCyl, M.stainlessMat, 0.32, 0.08, 0.32, 0, 1.36, 0);
        staticGrp.add(trayRet);
        placeSign(staticGrp, 'TRAY RETURN · 퇴식구', '식판 반납구', 98.4, y + 1.65, -88.85, 0, '#1e293b', '#93c5fd', 0.96, 0.28);
        addColBox(cols, 98.4, -89.2, 1.05, 0.75);

        // Staff Locker Bank & Changing Bench (x=100..105.5, z=-90..-78)
        [100.8, 104.6].forEach(function (lx) {
          addM(staticGrp, unitBox, M.darkSlateMat, 0.75, 2.05, 3.4, lx, y + 1.025, -86.5);
          addColBox(cols, lx, -86.5, 0.85, 3.5);
        });
        addM(staticGrp, unitBox, M.oakMat, 0.65, 0.45, 2.2, 102.7, y + 0.225, -85.8);
        addColBox(cols, 102.7, -85.8, 0.75, 2.3);
        // Supply Loading Crates & Automated Laundry Machines + Sorting Trolleys
        [78.5, 84.5].forEach(function (mx) {
          addM(staticGrp, unitBox, M.oakMat, 2.2, 1.15, 1.2, mx, y + 0.575, -66.0);
          addColBox(cols, mx, -66.0, 2.3, 1.3);
        });
        [98.5, 102.5].forEach(function (lx) {
          addM(staticGrp, unitBox, M.ivoryMat, 1.6, 1.45, 1.2, lx, y + 0.725, -66.0);
          addM(staticGrp, unitCyl, M.darkMetalMat, 0.85, 0.25, 0.85, lx, y + 0.75, -65.38, Math.PI * 0.5, 0, 0);
          addColBox(cols, lx, -66.0, 1.7, 1.3);
        });

        // Stock B1 Central Logistics (Pharmacy vaccine trays, Korean Sikpan Dining Trays + Banchan & Guk Pots, Supply crates, Laundry)
        const sbB1 = createStockBatcher(grp);
        [78.5, 83.5].forEach(function (px) {
          for (let ox = -0.8; ox <= 0.8; ox += 0.4) {
            sbB1.box(ox < 0 ? M.pastelSkyMat : SM.amberGlass, px + ox, y + 2.24, -86.5, 0.28, 0.14, 0.38);
          }
        });
        [89.8, 93.4, 97.0].forEach(function (tx) {
          [-82.8, -85.8].forEach(function (tz) {
            [-0.48, 0.48].forEach(function (ox) {
              emitChairAndStool(sbB1, tx + ox, y, tz - 0.66, 0, M.sageWallMat, false);
              emitChairAndStool(sbB1, tx + ox, y, tz + 0.66, Math.PI, M.sageWallMat, false);
              // Brushed stainless Korean Sikpan tray with round bap bowl, soup bowl & banchan spots
              sbB1.box(SM.foil, tx + ox, y + 0.745, tz, 0.38, 0.018, 0.27);
              sbB1.cyl(M.porcelainMat, tx + ox - 0.08, y + 0.78, tz + 0.04, 0.065, 0.04, 0.065);
              sbB1.cyl(SM.amber, tx + ox + 0.05, y + 0.78, tz + 0.04, 0.060, 0.04, 0.060);
              sbB1.cyl(SM.coral, tx + ox - 0.10, y + 0.77, tz - 0.06, 0.042, 0.025, 0.042);
              sbB1.cyl(SM.teaGreen, tx + ox, y + 0.77, tz - 0.06, 0.042, 0.025, 0.042);
              sbB1.cyl(M.waterMat, tx + ox + 0.12, y + 0.80, tz - 0.05, 0.032, 0.075, 0.032);
            });
          });
        });
        // Korean Soup Cauldrons (국솥), Rice Warmer & Colorful Banchan Pans under arched sneeze guard
        sbB1.cyl(SM.foil, 91.4, y + 0.96, -89.4, 0.24, 0.16, 0.24);
        sbB1.cyl(SM.foil, 92.2, y + 0.96, -89.4, 0.22, 0.16, 0.22);
        sbB1.cyl(SM.amber, 92.2, y + 1.03, -89.4, 0.19, 0.03, 0.19);
        [
          { x: 93.1, m: SM.coral },
          { x: 93.8, m: SM.teaGreen },
          { x: 94.5, m: SM.amber },
          { x: 95.2, m: M.porcelainMat },
        ].forEach(function (bp) {
          sbB1.cyl(SM.foil, bp.x, y + 0.93, -89.4, 0.20, 0.09, 0.20);
          sbB1.cyl(bp.m, bp.x, y + 0.97, -89.4, 0.16, 0.04, 0.16);
        });
        [78.5, 84.5].forEach(function (mx) {
          sbB1.box(SM.cardboard, mx - 0.45, y + 1.30, -66.0, 0.65, 0.32, 0.55);
          sbB1.box(M.medicalBlueMat, mx + 0.45, y + 1.28, -66.0, 0.58, 0.28, 0.50);
        });
        [98.5, 102.5].forEach(function (lx) {
          sbB1.box(M.wardLinenMat, lx - 0.3, y + 1.54, -66.0, 0.55, 0.18, 0.45);
          sbB1.box(M.pastelSkyMat, lx + 0.32, y + 1.52, -66.0, 0.50, 0.14, 0.42);
        });
        sbB1.box(M.erRedMat, 63.6, y + 0.48, -88.8, 0.68, 0.92, 0.52);
        sbB1.box(M.chromeMat, 71.2, y + 0.52, -65.5, 0.95, 0.92, 0.58);
        addColBox(cols, 63.6, -88.8, 0.78, 0.62);
        addColBox(cols, 71.2, -65.5, 1.05, 0.68);
        [95.8, 104.5].forEach(function (hx) {
          sbB1.box(M.creamFabricMat, hx, y + 0.44, -65.8, 0.78, 0.84, 0.58);
          sbB1.box(M.chromeMat, hx, y + 0.88, -65.8, 0.82, 0.05, 0.62);
          addColBox(cols, hx, -65.8, 0.88, 0.68);
        });
        sbB1.box(M.oakMat, 102.7, y + 0.225, -81.8, 0.65, 0.45, 2.0);
        addColBox(cols, 102.7, -81.8, 0.75, 2.1);
        sbB1.box(M.chromeMat, 102.7, y + 1.45, -90.4, 2.4, 1.25, 0.06);
        sbB1.box(M.pastelSkyMat, 102.7, y + 1.45, -90.36, 2.24, 1.10, 0.03);
        sbB1.flush();

        // Real B1 Korean Sikdang Cafeteria Counter (Order at Kiosk / Carry Stainless Sikpan Tray!)
        registerSpot({
          id: 'sr_b1_cafeteria_counter',
          title: 'B1 Seoul Royal Korean Cafeteria (Sikdang) & Kiosks',
          floor: 0, category: 'town', shortcut: true,
          x: 93.5, y: y, z: -87.8, radius: 4.4,
          actions: [
            {
              id: 'b1_meal_bulgogi',
              label: 'Order Korean Bulgogi Sikpan Tray & Doenjang Soup (₡14)',
              hint: 'Receive 3D stainless sikpan tray · Walk to dining tables or carry to patient',
              instant: true,
              careerTask: 'nutrition_cafe',
              onInstant: function (actCtx) {
                if (actCtx.orderFood) {
                  actCtx.orderFood({
                    id: 'b1_bulgogi_tray',
                    name: 'Bulgogi Sikpan Tray · Doenjang Guk & Banchan',
                    cost: 14,
                    nutrition: 55,
                    fun: 16,
                    plateHex: 0xf8fafc,
                    soupHex: 0xb45309,
                    drinkHex: 0x15803d,
                    careerTask: 'nutrition_cafe',
                  }, actCtx);
                }
              },
            },
            {
              id: 'b1_meal_samgyetang',
              label: 'Order Samgyetang Ginseng Chicken Sikpan Tray (₡18)',
              hint: 'Receive nourishing Korean hospital sikpan tray (+62 Food, +20 Energy)',
              instant: true,
              careerTask: 'nutrition_cafe',
              onInstant: function (actCtx) {
                if (actCtx.orderFood) {
                  actCtx.orderFood({
                    id: 'b1_samgyetang_tray',
                    name: 'Ginseng Chicken Samgyetang Sikpan Tray',
                    cost: 18,
                    nutrition: 62,
                    fun: 18,
                    plateHex: 0xfef3c7,
                    soupHex: 0xfde68a,
                    drinkHex: 0xf59e0b,
                    careerTask: 'nutrition_cafe',
                  }, actCtx);
                }
              },
            },
            {
              id: 'b1_meal_salmon_sit',
              label: 'Order Bibimbap & Banchan Tray & Sit to Eat Now (₡16)',
              hint: 'Pick up sikpan meal tray and sit down at cafeteria table',
              instant: true,
              careerTask: 'nutrition_cafe',
              onInstant: function (actCtx) {
                if (actCtx.orderFood) {
                  actCtx.orderFood({
                    id: 'b1_salmon_tray',
                    name: 'Korean Bibimbap, Banchan & Seaweed Soup',
                    cost: 16,
                    nutrition: 58,
                    fun: 18,
                    plateHex: 0xf97316,
                    soupHex: 0x166534,
                    drinkHex: 0x78350f,
                    autoSit: true,
                    careerTask: 'nutrition_cafe',
                  }, actCtx);
                }
              },
            },
            {
              id: 'b1_drink_coffee',
              label: 'Pour Iced Barley Tea / Hospital Brewed Coffee (₡5)',
              hint: 'Carry drink in hand & sip at any cafeteria table (+18 Food)',
              instant: true,
              careerTask: 'nutrition_cafe',
              onInstant: function (actCtx) {
                if (actCtx.orderFood) {
                  actCtx.orderFood({
                    id: 'b1_barley_coffee',
                    name: 'Iced Staff Coffee & Barley Tea',
                    cost: 5,
                    nutrition: 18,
                    fun: 12,
                    drinkHex: 0x78350f,
                    mode: 'drink',
                    careerTask: 'nutrition_cafe',
                  }, actCtx);
                }
              },
            },
            {
              id: 'b1_deliver_patient_meal',
              label: 'Send Dietary Nurse to Deliver Patient Sikpan Meal to Ward',
              hint: 'Nurse/dietary staff picks up meal tray and walks it up to inpatient bedside!',
              instant: true,
              careerTask: 'nutrition_cafe',
              onInstant: function () {
                if (window.CrownHospitalGameplay && typeof window.CrownHospitalGameplay.dispatchNurseDelivery === 'function') {
                  window.CrownHospitalGameplay.dispatchNurseDelivery('meal');
                }
              },
            },
            {
              id: 'b1_dietitian_audit',
              label: 'Inspect Clinical Nutrition Tray Standards (+₡110)',
              hint: 'Earn +₡110 Crowns & Dietitian Career XP',
              instant: true,
              careerTask: 'nutrition_cafe',
              onInstant: function (actCtx) {
                actCtx.game.money = (actCtx.game.money || 0) + 110;
                if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 14 });
                actCtx.toast('B1 Cafeteria nutrition & hygiene standards certified! (+₡110)');
              },
            },
          ],
        });

        // B1 Staff Cafeteria Dining Tables (sit & eat carried food like a human!)
        registerSpot({
          id: 'sr_b1_cafeteria_tables',
          title: 'B1 Staff Cafeteria Dining Tables',
          floor: 0, category: 'town',
          x: 93.4, y: y, z: -84.2,
          bounds: { minX: 88.2, maxX: 98.4, minZ: -86.9, maxZ: -81.7 },
          radius: 2.2,
          actions: [
            {
              id: 'b1_table_sit',
              label: 'Sit at Cafeteria Dining Table',
              hint: 'Sit cleanly at table (or eat your carried meal bite-by-bite!)',
              pose: 'eat',
              anchor: {
                x: 92.92, y: y, z: -82.14, yaw: Math.PI, rigOffsetY: -0.45,
                floorY: y, exitX: 92.92, exitZ: -81.2, exitYaw: 0,
                seats: [
                  { x: 92.92, y: y, z: -82.14, yaw: Math.PI, rigOffsetY: -0.45 },
                  { x: 93.88, y: y, z: -82.14, yaw: Math.PI, rigOffsetY: -0.45 },
                  { x: 92.92, y: y, z: -83.46, yaw: 0, rigOffsetY: -0.45 },
                  { x: 93.88, y: y, z: -83.46, yaw: 0, rigOffsetY: -0.45 },
                  { x: 89.32, y: y, z: -82.14, yaw: Math.PI, rigOffsetY: -0.45 },
                  { x: 96.52, y: y, z: -82.14, yaw: Math.PI, rigOffsetY: -0.45 },
                ],
              },
              rates: { hunger: 12, energy: 4, fun: 8 },
              statusText: 'Sitting in the B1 Hospital Staff Cafeteria...',
            },
          ],
        });

        // B1 Department Action Spots: CSSD Autoclave, Cold Vault, Staff Lockers & Laundry
        registerSpot({
          id: 'sr_b1_cssd',
          title: 'B1 CSSD Autoclave & Sterile Supply',
          floor: 0, category: 'town', x: 67.5, y: y, z: -83.2, radius: 3.4,
          actions: [{
            id: 'b1_sterilize_trays', label: 'Sterilize Surgical Cassettes (Animated)', hint: 'Autoclave instrument packs (+₡95)',
            pose: 'work_operate',
            anchor: { x: 67.5, y: y, z: -84.2, yaw: Math.PI, floorY: y, exitX: 67.5, exitZ: -82.2, exitYaw: 0 },
            rates: { hygiene: 8, composure: 6 },
            statusText: 'Running CSSD surgical instrument sterilization...',
          }],
        });
        registerSpot({
          id: 'sr_b1_locker',
          title: 'B1 Staff Locker & Scrubs Room',
          floor: 0, category: 'town', x: 102.7, y: y, z: -83.8, radius: 3.2,
          actions: [{
            id: 'b1_freshen_scrubs', label: 'Freshen Up & Change Into Clean Scrubs', hint: '+16 Hygiene/s & +8 Poise/s',
            pose: 'wash',
            anchor: { x: 102.7, y: y, z: -89.4, yaw: Math.PI, floorY: y, exitX: 102.7, exitZ: -87.4, exitYaw: 0 },
            rates: { hygiene: 16, composure: 8 },
            statusText: 'Freshening up in the B1 Staff Changing Room...',
          }],
        });

        registerSpot({
          id: 'sr_b1_logistics', title: 'B1 Central Logistics & Pharmacy Vault', floor: 0, category: 'town', x: 80.5, y: y, z: -83.5, radius: 3.6,
          actions: [{
            id: 'b1_staff_meal', label: 'Audit Vaccine Cold Vault & Logistics (+₡130)', hint: '+₡130 Crowns & +10 Poise', instant: true,
            careerTask: 'pharmacy_dispense',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 130;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 10 });
              actCtx.toast('B1 Logistics & Vaccine Cold Vault verified! (+₡130)');
            },
          }],
        });
        registerSpot({
          id: 'sr_b1_laundry', title: 'B1 Automated Laundry & Housekeeping Depot', floor: 0, category: 'town', x: 100.5, y: y, z: -67.5, radius: 3.6,
          actions: [
            {
              id: 'b1_laundry_mop', label: 'Sanitize Floor & Sort Clean Linens (Animated)',
              hint: 'Disinfect B1 logistics bay with hospital mop (+18 Hygiene)',
              pose: 'mop_sanitize',
              anchor: { x: 100.5, y: y, z: -68.2, yaw: Math.PI, floorY: y, exitX: 100.5, exitZ: -69.5, exitYaw: 0 },
              rates: { hygiene: 18, composure: 8 },
              statusText: 'Sanitizing B1 Automated Laundry & folding warm linens...',
            },
            {
              id: 'b1_send_meal_delivery', label: 'Dispatch Hot Patient Dietary Tray Delivery',
              hint: 'Staff carries real patient food tray cleanly from B1 Kitchen (+₡90)',
              instant: true,
              onInstant: function () {
                if (window.CrownCommands && typeof window.CrownCommands.dispatchHospitalCourier === 'function') {
                  window.CrownCommands.dispatchHospitalCourier('meal');
                }
              },
            },
          ],
        });
      } else if (floorDef.key === 'B2') {
        placeSign(staticGrp, 'B2 · UNDERGROUND PARKING & EV CHARGING', '지하주차장 · 전기차충전 · 보안실', 84.0, y + 2.75, -62.5, Math.PI, '#1d2b3a', '#7fe6ff', 4.6, 0.54);
        for (let px = 66.0; px <= 90.0; px += 4.2) {
          addM(staticGrp, unitBox, M.roadYellowMat, 0.14, 0.02, 4.8, px, y + 0.02, -66.5);
          addM(staticGrp, unitBox, M.roadYellowMat, 0.14, 0.02, 4.8, px, y + 0.02, -85.5);
          if (px < 82) {
            addM(staticGrp, unitBox, M.emeraldMat, 0.42, 1.45, 0.32, px + 2.0, y + 0.725, -88.6);
            addM(staticGrp, unitBox, M.coolGlowMat, 0.28, 0.22, 0.06, px + 2.0, y + 1.15, -88.43);
            addColBox(cols, px + 2.0, -88.6, 0.55, 0.45);
          }
        }
        // Walled B2 Data/Server Vault & Technical Storage (East Side x: 96..105.6)
        addColWallZ(staticGrp, cols, y, 2.95, 96.0, B1_Z0 + 0.2, -79.5, -84.0, 2.4, M.concreteMat);
        addColWallX(staticGrp, cols, y, 2.95, -79.5, 96.0, B1_X1 - 0.2, null, 0, M.concreteMat);
        placeSign(staticGrp, 'DATA SERVER & TELECOM VAULT', '전산서버실 · 보안제어', 95.85, y + 2.35, -84.0, -Math.PI * 0.5, '#192a38', '#91e3ff', 2.4, 0.46);
        addColWallZ(staticGrp, cols, y, 2.95, 96.0, -72.5, B1_Z1 - 0.2, -67.5, 2.4, M.concreteMat);
        addColWallX(staticGrp, cols, y, 2.95, -72.5, 96.0, B1_X1 - 0.2, null, 0, M.concreteMat);
        placeSign(staticGrp, 'PARKING SECURITY & STORAGE', '주차관제실 · 물품창고', 95.85, y + 2.35, -67.5, -Math.PI * 0.5, '#2b323b', '#f2cf7e', 2.4, 0.46);
        addM(staticGrp, unitBox, M.oakMat, 2.4, 0.92, 0.78, 101.2, y + 0.46, -65.5);
        addM(staticGrp, unitBox, M.darkMetalMat, 1.8, 0.55, 0.08, 101.2, y + 1.25, -65.5);
        addM(staticGrp, keepGeo(new THREE.PlaneGeometry(1.6, 0.44)), M.icuScreenMat, 1, 1, 1, 101.2, y + 1.25, -65.45);
        addColBox(cols, 101.2, -65.5, 2.5, 0.88);

        [98.2, 101.4, 103.8].forEach(function (rx) {
          addM(staticGrp, unitBox, M.darkMetalMat, 1.1, 2.25, 1.1, rx, y + 1.125, -86.5);
          addM(staticGrp, unitBox, M.icuScreenMat, 0.8, 0.12, 0.05, rx, y + 1.65, -85.92);
          addColBox(cols, rx, -86.5, 1.2, 1.2);
        });
        registerSpot({
          id: 'sr_b2_ev_garage', title: 'B2 EV Fast Charging & Parking Control', floor: 0, category: 'town', x: 70.0, y: y, z: -84.0, radius: 4.5,
          actions: [{
            id: 'b2_inspect_ev', label: 'Check EV Chargers & Underground Garage Security (+₡85)', hint: '+₡85 Crowns & +10 Poise', instant: true,
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 85;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 10 });
              actCtx.toast('Underground Parking & EV Chargers at 100% capacity! (+₡85)');
            },
          }],
        });
      } else {
        buildCorridorRooms(staticGrp, cols, y, M.concreteMat, [
          { cx: 70.0, x1: 77.0, en: 'HVAC CHILLERS & BOILER HALL', kr: '중앙공조 · 냉동기실', bg: '#1e394a', acc: '#a2e4ff', headMat: M.medicalBlueMat },
          { cx: 84.5, x1: 91.5, en: 'WATER & FIRE PUMP VAULT', kr: '저수조 · 소화펌프실', bg: '#4a2024', acc: '#ffbfbf', headMat: M.erRedMat },
          { cx: 99.0, en: 'ELECTRICAL SWITCHGEAR ROOM', kr: '특고압 수변전실', bg: '#38301e', acc: '#ffdf78', headMat: M.darkSlateMat },
        ], [
          { cx: 69.5, x1: 77.0, en: 'EMERGENCY DIESEL GENERATORS', kr: '비상발전기실', bg: '#3a2d1b', acc: '#ffd26e', headMat: M.champagneMat },
          { cx: 84.0, x1: 92.0, en: 'ENGINEERING WORKSHOP', kr: '시설관리 · 정비실', bg: '#2f353b', acc: '#d4dce6', headMat: M.oakMat },
          { cx: 99.5, en: 'MEDICAL GAS & OXYGEN PLANT', kr: '의료가스 · 산소공급실', bg: '#1e4234', acc: '#9cf2cb', headMat: M.emeraldMat },
        ], 2.95);

        [66.5, 71.5].forEach(function (gx) {
          addM(staticGrp, unitBox, M.champagneMat, 2.6, 1.95, 1.65, gx, y + 0.975, -66.5);
          addM(staticGrp, unitBox, M.darkSlateMat, 2.7, 0.25, 1.75, gx, y + 2.05, -66.5);
          addColBox(cols, gx, -66.5, 2.8, 1.8);
        });
        [68.0, 73.0].forEach(function (hx) {
          addM(staticGrp, unitCyl, M.medicalBlueMat, 1.35, 3.2, 1.35, hx, y + 0.85, -85.5, 0, 0, Math.PI * 0.5);
          addColBox(cols, hx, -85.5, 3.3, 1.5);
        });
        [98.0, 99.2, 100.4, 101.6, 102.8].forEach(function (mx, mi) {
          addM(staticGrp, unitCyl, mi % 2 === 0 ? M.emeraldMat : M.medicalBlueMat, 0.48, 2.1, 0.48, mx, y + 1.05, -67.5);
          addColBox(cols, mx, -67.5, 0.6, 0.6);
        });
        // Switchgear Panels & Engineering Workbench
        [95.8, 99.0, 102.2].forEach(function (sx) {
          addM(staticGrp, unitBox, M.darkSlateMat, 2.1, 2.15, 0.85, sx, y + 1.075, -87.5);
          addM(staticGrp, unitBox, M.ecgScreenMat, 0.65, 0.36, 0.04, sx, y + 1.45, -87.05);
          addColBox(cols, sx, -87.5, 2.2, 0.95);
        });
        addM(staticGrp, unitBox, M.oakMat, 3.6, 0.90, 0.95, 84.5, y + 0.45, -65.8);
        addM(staticGrp, unitBox, M.chromeMat, 1.2, 1.15, 0.55, 84.5, y + 0.575, -62.5);
        addColBox(cols, 84.5, -65.8, 3.7, 1.05);
        addM(staticGrp, unitBox, M.erRedMat, 2.6, 1.65, 1.5, 84.5, y + 0.825, -85.5);
        addColBox(cols, 84.5, -85.5, 2.7, 1.6);

        registerSpot({
          id: 'sr_b3_engineering', title: 'B3 Central Engineering, Power & Medical Gas Plant', floor: 0, category: 'town', x: 76.0, y: y, z: -75.5, radius: 4.5,
          actions: [{
            id: 'b3_plant_check', label: 'Inspect Generators, HVAC Chillers & Oxygen Manifolds (+₡140)', hint: '+₡140 Crowns & +15 Poise', instant: true,
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 140;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 15 });
              actCtx.toast('B3 Power, Oxygen, Water & Fire Systems verified nominal! (+₡140)');
            },
          }],
        });
      }

      // Batched stock items across B1 (Cafeteria/CSSD/Vault/Laundry), B2 (EV/Servers/Security), B3 (Workshop/Manifolds/Switchgear)
      const sbB = createStockBatcher(grp);
      if (floorDef.key === 'B1') {
        [65.5, 69.5].forEach(function (cx) {
          for (let sx = -0.7; sx <= 0.7; sx += 0.35) {
            sbB.box(M.surgicalBlueMat, cx + sx, y + 0.96, -85.5, 0.26, 0.20, 0.34);
            sbB.box(SM.foil, cx + sx, y + 1.94, -65.5, 0.28, 0.16, 0.36);
          }
        });
        [78.5, 83.5].forEach(function (px) {
          for (let vx = -0.8; vx <= 0.8; vx += 0.26) {
            sbB.cyl(vx < 0 ? M.medicalBlueMat : SM.amberGlass, px + vx, y + 1.24, -86.02, 0.10, 0.22, 0.10);
            sbB.box(SM.teaGreen, px + vx, y + 1.62, -86.02, 0.18, 0.20, 0.18);
          }
        });
        [90.8, 96.2].forEach(function (tx) {
          [-0.55, 0.55].forEach(function (ox) {
            sbB.box(M.sageWallMat, tx + ox, y + 0.76, -84.2, 0.44, 0.03, 0.32);
            sbB.cyl(M.porcelainMat, tx + ox - 0.10, y + 0.82, -84.18, 0.14, 0.08, 0.14);
            sbB.cyl(SM.teaGreen, tx + ox + 0.12, y + 0.83, -84.24, 0.08, 0.10, 0.08);
          });
        });
        for (let sx = 91.6; sx <= 95.4; sx += 0.55) {
          sbB.box(SM.foil, sx, y + 0.99, -89.4, 0.36, 0.06, 0.36);
          sbB.cyl(sx < 93.5 ? SM.coral : SM.banana, sx, y + 1.07, -89.4, 0.20, 0.10, 0.20);
        }
        [78.5, 84.5].forEach(function (mx) {
          sbB.box(SM.cardboard, mx - 0.45, y + 1.32, -66.0, 0.62, 0.34, 0.48);
          sbB.box(M.medicalBlueMat, mx + 0.42, y + 1.32, -66.0, 0.58, 0.34, 0.48);
          sbB.box(SM.cardboard, mx, y + 1.64, -66.0, 0.48, 0.28, 0.42);
        });
        [98.5, 102.5].forEach(function (lx) {
          sbB.box(M.wardLinenMat, lx - 0.32, y + 1.54, -66.0, 0.46, 0.16, 0.46);
          sbB.box(M.pastelSkyMat, lx + 0.32, y + 1.54, -66.0, 0.46, 0.16, 0.46);
        });
      } else if (floorDef.key === 'B2') {
        for (let px = 66.0; px <= 80.0; px += 4.2) {
          sbB.cone(SM.banana, px + 2.0, y + 0.24, -87.9, 0.26, 0.48, 0.26);
          sbB.cyl(M.darkMetalMat, px + 2.0, y + 0.95, -88.42, 0.10, 0.32, 0.10);
        }
        sbB.box(M.medicalBlueMat, 100.7, y + 0.96, -65.5, 0.28, 0.06, 0.22);
        sbB.cyl(M.porcelainMat, 101.8, y + 1.00, -65.5, 0.10, 0.12, 0.10);
        [98.2, 101.4, 103.8].forEach(function (rx) {
          for (let ry = 0.65; ry <= 1.95; ry += 0.32) {
            sbB.box(ry > 1.4 ? M.coolGlowMat : SM.teaGreen, rx, y + ry, -85.94, 0.72, 0.04, 0.03);
          }
        });
        // B2 Security Chairs & Technical Pallet Storage Racks
        emitChairAndStool(sbB, 100.4, y, -66.5, 0, M.darkSlateMat, false);
        emitChairAndStool(sbB, 102.0, y, -66.5, 0, M.darkSlateMat, false);
        sbB.box(M.champagneMat, 104.0, y + 1.1, -69.5, 1.8, 2.15, 0.75);
        sbB.box(SM.cardboard, 104.0, y + 1.4, -69.5, 0.65, 0.42, 0.55);
        addColBox(cols, 104.0, -69.5, 1.9, 0.85);
      } else {
        for (let bx = 83.2; bx <= 85.8; bx += 0.65) {
          sbB.box(M.erRedMat, bx, y + 1.04, -65.8, 0.42, 0.26, 0.28);
          sbB.sph(SM.banana, bx, y + 1.02, -65.45, 0.26, 0.18, 0.28);
        }
        [98.0, 99.2, 100.4, 101.6, 102.8].forEach(function (mx) {
          sbB.cyl(M.champagneMat, mx, y + 2.18, -67.5, 0.16, 0.16, 0.16);
        });
        // B3 Engineer Desk Chair, Rolling Tool Cabinet, Caution Rubber Mats & Pressure Gauge Stands
        emitChairAndStool(sbB, 84.5, y, -66.8, 0, M.darkSlateMat, false);
        sbB.box(M.erRedMat, 87.2, y + 0.52, -65.8, 0.92, 1.04, 0.58);
        addColBox(cols, 87.2, -65.8, 1.0, 0.68);
        sbB.box(SM.banana, 99.0, y + 0.03, -86.2, 6.2, 0.03, 0.9);
        sbB.cyl(M.champagneMat, 71.5, y + 1.05, -88.2, 0.18, 2.1, 0.18);
        sbB.cyl(M.medicalBlueMat, 73.5, y + 1.05, -88.2, 0.18, 2.1, 0.18);
      }
      sbB.flush();

      kit.mergeStaticGroup(staticGrp);
      return { group: grp, colliders: cols, walls: walls };
    }

    // -----------------------------------------------------------
    // 2F OUTPATIENT SPECIALIST CENTRE (WALLED CLINIC SUITES & LOUNGE)
    // -----------------------------------------------------------
    function build2F(floorDef, openNavFn) {
      const grp = new THREE.Group();
      const staticGrp = new THREE.Group();
      grp.add(staticGrp);
      const cols = [];
      const y = floorDef.y;

      const walls = addBaseShell(grp, staticGrp, cols, floorDef, openNavFn, { floorMat: M.terrazzoMat });

      buildCorridorRooms(staticGrp, cols, y, M.ivoryWallMat, [
        { cx: 66.5, x1: 71.0, en: 'INTERNAL MED · CARDIOLOGY · RESP', kr: '내과 · 심장내과 · 호흡기내과', bg: '#1f4f46' },
        { cx: 75.5, x1: 80.5, en: 'GASTRO · ENDO · NEPHRO · RHEUM', kr: '소화기 · 내분비 · 신장 · 류마티스', bg: '#2f4b3e' },
        { cx: 85.0, x1: 90.0, en: 'ORTHOPAEDICS · SURGERY · UROLOGY', kr: '정형외과 · 외과 · 비뇨기과', bg: '#3a4a5e' },
        { cx: 101.2, doorX: 104.2, doorW: 2.2, en: 'DERM · OPHTHALMOLOGY · ENT · DENTAL', kr: '피부 · 안과 · 이비인후과 · 치과', bg: '#5a4332' },
      ], [
        { cx: 66.5, x1: 71.0, en: 'NEUROLOGY & NEUROSURGERY SUITE', kr: '신경과 · 신경외과 · 수면클리닉', bg: '#22415c' },
        { cx: 75.5, x1: 80.5, en: 'PHLEBOTOMY & VITALS SCREENING', kr: '채혈실 · 기초검사 · 간호스테이션', bg: '#1f5446' },
        { cx: 85.5, x1: 91.5, en: 'OUTPATIENT RECEPTION & QUEUE', kr: '외래접수 · 수납 · 대기라운지', bg: '#2c3d35' },
        { cx: 96.2, x1: 100.5, doorX: 96.0, doorW: 2.2, en: 'PSYCHIATRY · REHAB · FAMILY MED', kr: '정신건강 · 재활 · 가정의학', bg: '#483b5c' },
        { cx: 103.2, doorX: 104.2, doorW: 2.2, en: 'PLASTIC SURGERY · NUTRITION', kr: '성형외과 · 영양 · 유전클리닉', bg: '#5a3a48' },
      ], 2.85);

      // Furnish Clinic Suites with desks, exam beds, medical cabinets & doctor stools
      [
        { x: 66.0, z: -85.5, cabZ: -89.8 }, { x: 75.2, z: -85.5, cabZ: -89.8 }, { x: 84.8, z: -85.5, cabZ: -89.8 }, { x: 100.8, z: -85.5, cabZ: -89.8 },
        { x: 66.0, z: -66.0, cabZ: -62.2 }, { x: 75.2, z: -66.0, cabZ: -62.2 }, { x: 96.0, z: -66.0, cabZ: -62.2 }, { x: 102.6, z: -66.0, cabZ: -62.2 },
      ].forEach(function (cl) {
        const d = buildConsultDesk();
        d.position.set(cl.x, y, cl.z);
        grp.add(d);
        addColBox(cols, cl.x, cl.z, 1.7, 0.9);
        addM(staticGrp, unitBox, M.ivoryMat, 0.78, 0.54, 1.80, cl.x + 1.55, y + 0.27, cl.z);
        addM(staticGrp, unitBox, M.sageWallMat, 0.74, 0.08, 1.75, cl.x + 1.55, y + 0.58, cl.z);
        addColBox(cols, cl.x + 1.55, cl.z, 0.85, 1.9);
        // Backwall glass-front supply cabinet
        addM(staticGrp, unitBox, M.ivoryMat, 1.8, 1.95, 0.52, cl.x + 0.5, y + 0.975, cl.cabZ);
        addM(staticGrp, unitBox, M.glassMat, 1.6, 1.15, 0.05, cl.x + 0.5, y + 1.32, cl.cabZ + (cl.cabZ < -75 ? 0.27 : -0.27));
        addColBox(cols, cl.x + 0.5, cl.cabZ, 1.9, 0.62);
      });

      // Central Outpatient Reception + Queue Screen + Waiting Lounge + Water Cooler
      addM(staticGrp, unitBox, M.oakMat, 3.8, 0.96, 0.82, 85.5, y + 0.48, -64.5);
      addM(staticGrp, unitBox, M.darkMetalMat, 2.2, 0.72, 0.08, 85.5, y + 2.15, -62.5);
      addM(staticGrp, keepGeo(new THREE.PlaneGeometry(2.05, 0.62)), M.icuScreenMat, 1, 1, 1, 85.5, y + 2.15, -62.42);
      addColBox(cols, 85.5, -64.5, 3.9, 0.95);
      addM(staticGrp, unitBox, M.ivoryMat, 0.42, 1.15, 0.42, 90.2, y + 0.575, -62.6);
      addM(staticGrp, unitCyl, M.waterMat, 0.34, 0.42, 0.34, 90.2, y + 1.36, -62.6);
      addColBox(cols, 90.2, -62.6, 0.52, 0.52);
      addLoungeSofaGroup(staticGrp, cols, 85.5, y, -69.0, M.creamFabricMat);
      addPlantPot(staticGrp, cols, 81.5, y, -74.2);
      addPlantPot(staticGrp, cols, 89.2, y, -74.2);

      registerSpot({
        id: 'sr_2f_outpatient', title: '2F Outpatient Specialist Consultation Centre', floor: 0, category: 'town', x: 85.5, y: y, z: -67.2, radius: 4.8,
        actions: [
          {
            id: '2f_specialist_consult', label: 'Attend Specialist Consultation & Heart/Eye Exam (+₡120)', hint: '+45 Energy, +25 Poise & +₡120 Royal Grant', instant: true,
            careerTask: 'consult_2f',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 120;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 45, composure: 25 });
              actCtx.toast('Outpatient Specialist consultation complete across Cardiology, ENT & Dental! (+₡120)');
            },
          },
          {
            id: '2f_reception_check', label: 'Manage Outpatient Queue & Check-In Desk (Animated)', hint: 'Nurse/Physician reception triage (+45 Career XP)',
            pose: 'work_station',
            careerTask: 'consult_2f',
            anchor: { x: 85.5, y: y, z: -63.6, yaw: 0, floorY: y, exitX: 85.5, exitZ: -66.2, exitYaw: Math.PI },
            rates: { composure: 10, fun: 8 },
            statusText: 'Checking in patients at the 2F Outpatient Specialist Desk...',
          },
        ],
      });

      registerSpot({
        id: 'sr_2f_cardio_clinic', title: '2F Internal Medicine & Cardiology Suite', floor: 0, category: 'town', x: 66.0, y: y, z: -83.8, radius: 3.8,
        actions: [
          {
            id: '2f_cardio_examine', label: 'Perform Heart & Lung Auscultation Consult (Animated)', hint: 'Examine patient ECG & chart (+45 Career XP)',
            pose: 'work_examine',
            careerTask: 'consult_2f',
            anchor: { x: 66.0, y: y, z: -84.6, yaw: Math.PI, floorY: y, exitX: 66.0, exitZ: -82.6, exitYaw: 0 },
            rates: { composure: 10, fun: 8 },
            statusText: 'Conducting Cardiology & Internal Medicine consult on 2F...',
          },
          {
            id: '2f_cardio_ecg', label: 'Review Specialist ECG & Echo Report (+₡115)', hint: '+₡115 Crowns & +16 Poise', instant: true,
            careerTask: 'consult_2f',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 115;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 16 });
              actCtx.toast('2F Cardiology Echo & ECG report signed! (+₡115)');
            },
          },
        ],
      });

      registerSpot({
        id: 'sr_2f_phlebotomy', title: '2F Phlebotomy & Vitals Screening', floor: 0, category: 'town', x: 75.2, y: y, z: -66.0, radius: 3.6,
        actions: [
          {
            id: '2f_vitals_draw', label: 'Check Blood Pressure & Phlebotomy Screening (Animated)', hint: 'Nurse/Clinician vitals station (+Career XP)',
            pose: 'work_operate',
            careerTask: 'nursing_chart',
            anchor: { x: 75.2, y: y, z: -66.8, yaw: 0, floorY: y, exitX: 75.2, exitZ: -68.0, exitYaw: Math.PI },
            rates: { composure: 9, hygiene: 6 },
            statusText: 'Taking patient vitals & phlebotomy samples on 2F...',
          },
        ],
      });

      registerSpot({
        id: 'sr_2f_ent_dental', title: '2F Ophthalmology, ENT & Dental Clinic', floor: 0, category: 'town', x: 100.8, y: y, z: -83.8, radius: 3.8,
        actions: [
          {
            id: '2f_ent_slitlamp', label: 'Perform Slit-Lamp Eye, ENT & Dental Exam (Animated)',
            hint: 'Examine optic fundi & cranial nerves (+45 Career XP)',
            pose: 'work_examine', careerTask: 'consult_2f',
            anchor: { x: 100.8, y: y, z: -84.6, yaw: Math.PI, floorY: y, exitX: 100.8, exitZ: -82.6, exitYaw: 0 },
            rates: { composure: 10, fun: 8 },
            statusText: 'Examining vision, ENT & dental alignment in 2F Clinic...',
          },
          {
            id: '2f_vision_dental_clear', label: 'Issue 20/20 Vision & Dental Clearance (+₡120)',
            hint: '+₡120 Crowns & +15 Poise', instant: true, careerTask: 'consult_2f',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 120;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 15 });
              actCtx.toast('2F Eye, ENT & Dental Specialist exam signed clear! (+₡120)');
            },
          },
        ],
      });

      // Stock 2F Specialist Consult Suites (chart binders, Rx pads, supply cabinet cartons, rugs, ECG carts & guest chairs)
      const sb2 = createStockBatcher(grp);
      // Waiting lounge area rug & coffee magazine spread
      sb2.box(M.pastelSkyMat, 85.5, y + 0.003, -69.0, 6.2, 0.016, 4.4);
      [
        { x: 66.0, z: -85.5, cabZ: -89.8 }, { x: 75.2, z: -85.5, cabZ: -89.8 }, { x: 84.8, z: -85.5, cabZ: -89.8 }, { x: 100.8, z: -85.5, cabZ: -89.8 },
        { x: 66.0, z: -66.0, cabZ: -62.2 }, { x: 75.2, z: -66.0, cabZ: -62.2 }, { x: 96.0, z: -66.0, cabZ: -62.2 }, { x: 102.6, z: -66.0, cabZ: -62.2 },
      ].forEach(function (cl) {
        sb2.box(M.creamFabricMat, cl.x + 0.4, y + 0.003, cl.z, 3.6, 0.016, 3.4);
        sb2.box(M.medicalBlueMat, cl.x + 0.35, y + 0.83, cl.z + 0.1, 0.28, 0.06, 0.22);
        sb2.cyl(M.pastelSkyMat, cl.x + 0.56, y + 0.88, cl.z - 0.15, 0.08, 0.16, 0.08);
        const czFront = cl.cabZ + (cl.cabZ < -75 ? 0.12 : -0.12);
        [-0.45, 0.0, 0.45].forEach(function (ox, oi) {
          sb2.box(oi === 0 ? M.porcelainMat : M.pastelSkyMat, cl.x + 0.5 + ox, y + 1.05, czFront, 0.28, 0.22, 0.20);
          sb2.cyl(SM.amberGlass, cl.x + 0.5 + ox, y + 1.52, czFront, 0.10, 0.22, 0.10);
        });
        emitChairAndStool(sb2, cl.x, y, cl.z - 0.72, 0, M.sageWallMat, false);
        emitChairAndStool(sb2, cl.x + 0.15, y, cl.z + 0.72, Math.PI, M.creamFabricMat, false);
        emitChairAndStool(sb2, cl.x + 1.55, y, cl.z + 1.15, 0, M.medicalBlueMat, true);
        emitExamEyePanel(sb2, cl.x - 1.1, y, cl.cabZ + (cl.cabZ < -75 ? 0.15 : -0.15), cl.cabZ < -75 ? 0 : Math.PI);
        // Bedside step stool & rolling diagnostic trolley
        sb2.box(M.chromeMat, cl.x + 1.02, y + 0.12, cl.z + 0.2, 0.44, 0.22, 0.32);
      });
      sb2.box(M.medicalBlueMat, 84.5, y + 1.00, -64.5, 0.30, 0.06, 0.24);
      sb2.box(SM.teaGreen, 86.5, y + 1.00, -64.5, 0.30, 0.06, 0.24);
      sb2.cyl(M.porcelainMat, 90.2, y + 1.24, -62.35, 0.09, 0.18, 0.09);
      sb2.box(SM.coral, 85.2, y + 0.39, -67.95, 0.24, 0.04, 0.30);
      sb2.box(M.medicalBlueMat, 85.7, y + 0.39, -67.95, 0.24, 0.04, 0.30);
      emitWaitingBeam(sb2, cols, 82.4, y, -69.5, 3, Math.PI * 0.5, M.sageWallMat);
      emitWaitingBeam(sb2, cols, 88.6, y, -69.5, 3, -Math.PI * 0.5, M.sageWallMat);
      emitComputerOnWheels(sb2, cols, 83.2, y, -64.5, 0);
      emitWheelchairProp(sb2, cols, 92.2, y, -64.5, 0);
      sb2.flush();

      kit.mergeStaticGroup(staticGrp);
      return { group: grp, colliders: cols, walls: walls };
    }

    // -----------------------------------------------------------
    // 3F DIAGNOSTIC IMAGING, CLINICAL LABS & ENDOSCOPY
    // -----------------------------------------------------------
    function build3F(floorDef, openNavFn) {
      const grp = new THREE.Group();
      const staticGrp = new THREE.Group();
      grp.add(staticGrp);
      const cols = [];
      const y = floorDef.y;

      const walls = addBaseShell(grp, staticGrp, cols, floorDef, openNavFn, { floorMat: M.clinicalFloorMat });

      buildCorridorRooms(staticGrp, cols, y, M.mriShieldMat, [
        { cx: 67.0, x1: 73.5, en: 'CT · PET-CT & FLUOROSCOPY', kr: 'CT · PET-CT · 투시촬영실', bg: '#1e4259', headMat: M.medicalBlueMat },
        { cx: 81.5, x1: 89.5, en: 'CLINICAL LABS · PCR · HAEMATOLOGY', kr: '진단검사의학과 · 분자진단실', bg: '#224a3e', headMat: M.sageWallMat },
        { cx: 101.0, doorX: 104.2, doorW: 2.2, en: 'BLOOD BANK & PATHOLOGY VAULT', kr: '혈액은행 · 병리검사과', bg: '#4e242c', headMat: M.erRedMat },
      ], [
        { cx: 67.5, x1: 74.5, en: '3.0T MRI SUITE & CONTROL BOOTH', kr: '자기공명영상실 (3.0T MRI)', bg: '#183f52', headMat: M.medicalBlueMat },
        { cx: 79.5, x1: 86.0, en: 'X-RAY · MAMMOGRAPHY · ULTRASOUND', kr: 'X-Ray · 유방촬영 · 초음파', bg: '#234a54', headMat: M.ivoryMat },
        { cx: 99.5, doorX: 95.5, doorW: 2.4, en: 'ENDOSCOPY SUITE & RECOVERY', kr: '소화기내시경센터 · 회복실', bg: '#1f4d43', headMat: M.sageWallMat },
      ], 2.95);

      const mri = buildMriScanner();
      mri.position.set(66.5, y, -66.5);
      grp.add(mri);
      addColBox(cols, 66.5, -66.5, 2.7, 3.2);
      // MRI shielded control window console inside same room
      addM(staticGrp, unitBox, M.darkMetalMat, 2.0, 1.0, 0.7, 71.5, y + 0.5, -66.0);
      addColBox(cols, 71.5, -66.0, 2.1, 0.8);

      const ct = buildCtScanner();
      ct.position.set(66.5, y, -84.5);
      grp.add(ct);
      addColBox(cols, 66.5, -84.5, 2.4, 2.5);

      // Ultrasound & X-Ray Bay
      const usDesk = buildConsultDesk();
      usDesk.position.set(80.0, y, -66.5);
      grp.add(usDesk);
      addColBox(cols, 80.0, -66.5, 1.7, 0.9);

      // Clinical Labs & Blood Bank Refrigerators
      [77.5, 84.5].forEach(function (lx) {
        const lb = buildLabBench();
        lb.position.set(lx, y, -85.0);
        grp.add(lb);
        addColBox(cols, lx, -85.0, 2.3, 0.9);
      });
      [99.5, 102.5].forEach(function (bx) {
        addM(staticGrp, unitBox, M.ivoryMat, 1.2, 2.2, 0.95, bx, y + 1.1, -86.5);
        addM(staticGrp, unitBox, M.erRedMat, 1.22, 0.16, 0.97, bx, y + 2.05, -86.5);
        addColBox(cols, bx, -86.5, 1.3, 1.05);
      });

      const endo = buildOperatingTheatre('ENDOSCOPY SUITE', '내시경시술실');
      endo.position.set(99.5, y, -67.0);
      grp.add(endo);
      addColBox(cols, 99.5, -67.0, 2.2, 1.8);

      registerSpot({
        id: 'sr_3f_imaging', title: '3F Diagnostic Imaging (MRI/CT) Console', floor: 0, category: 'town', x: 71.5, y: y, z: -66.8, radius: 4.6,
        actions: [
          {
            id: '3f_operate_mri', label: 'Operate 3.0T MRI Control Console (Animated)', hint: 'Acquire diagnostic brain & cardiac MRI scan (+45 Career XP)',
            pose: 'work_station',
            careerTask: 'imaging_lab',
            anchor: { x: 71.5, y: y, z: -66.9, yaw: 0, floorY: y, exitX: 71.5, exitZ: -68.2, exitYaw: Math.PI },
            rates: { composure: 10, fun: 8 },
            statusText: 'Running 3.0T MRI diagnostic scan sequences on 3F...',
          },
          {
            id: '3f_full_scan', label: 'Run Full MRI, CT & Clinical Blood Panel (+₡140)', hint: '+50 Energy, +25 Poise & +₡140 Grant', instant: true,
            careerTask: 'imaging_lab',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 140;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 50, composure: 25 });
              actCtx.toast('3.0T MRI, CT & PCR Lab screening passed 100% clear! (+₡140)');
            },
          },
        ],
      });

      registerSpot({
        id: 'sr_3f_labs', title: '3F Clinical PCR & Haematology Labs', floor: 0, category: 'town', x: 81.0, y: y, z: -83.4, radius: 4.5,
        actions: [
          {
            id: '3f_run_pcr_lab', label: 'Analyze Blood & PCR Specimens at Bench (Animated)', hint: 'Centrifuge, pipette & verify lab panels (+45 Career XP)',
            pose: 'work_operate',
            careerTask: 'imaging_lab',
            anchor: { x: 77.5, y: y, z: -84.0, yaw: Math.PI, floorY: y, exitX: 77.5, exitZ: -82.4, exitYaw: 0 },
            rates: { composure: 10, fun: 8 },
            statusText: 'Processing Clinical PCR & Haematology samples on 3F...',
          },
          {
            id: '3f_blood_bank_audit', label: 'Verify Blood Bank & Cryo Inventory (+₡125)', hint: '+₡125 Crowns & +15 Poise', instant: true,
            careerTask: 'imaging_lab',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 125;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 15 });
              actCtx.toast('3F Blood Bank cold storage & crossmatch verified! (+₡125)');
            },
          },
        ],
      });

      registerSpot({
        id: 'sr_3f_endoscopy', title: '3F Endoscopy & Procedure Suite', floor: 0, category: 'town', x: 99.5, y: y, z: -67.0, radius: 3.8,
        actions: [
          {
            id: '3f_assist_endo', label: 'Assist Diagnostic Endoscopy Procedure (Animated)', hint: 'Monitor scope & recovery vitals (+Career XP)',
            pose: 'work_operate',
            careerTask: 'scrub_or',
            anchor: { x: 98.4, y: y, z: -67.0, yaw: Math.PI * 0.5, floorY: y, exitX: 97.2, exitZ: -67.0, exitYaw: -Math.PI * 0.5 },
            rates: { composure: 10, energy: -2 },
            statusText: 'Monitoring 3F Endoscopy diagnostics & sterile scopes...',
          },
        ],
      });

      registerSpot({
        id: 'sr_3f_blood_bank', title: '3F Blood Bank & Crossmatch Fridge Vault', floor: 0, category: 'town', x: 101.0, y: y, z: -83.8, radius: 3.8,
        actions: [
          {
            id: '3f_pickup_blood_pack', label: 'Carry Crossmatched IV Blood Pack (Visible Bag)',
            hint: 'Hold live Blood Bank IV pack pouch cleanly in hand',
            instant: true, careerTask: 'imaging_lab',
            onInstant: function () {
              if (window.CrownCommands && typeof window.CrownCommands.carryMedicalItem === 'function') {
                window.CrownCommands.carryMedicalItem('bloodPack', 'Type O-Neg Crossmatched Blood Pack');
              }
            },
          },
          {
            id: '3f_dispatch_blood_courier', label: 'Dispatch Blood Pack Courier to Trauma / OR',
            hint: 'Watch lab tech walk to Blood Fridge & rush crimson blood pack (+₡105)',
            instant: true,
            onInstant: function () {
              if (window.CrownCommands && typeof window.CrownCommands.dispatchHospitalCourier === 'function') {
                window.CrownCommands.dispatchHospitalCourier('blood');
              }
            },
          },
          {
            id: '3f_crossmatch_blood', label: 'Crossmatch Blood Units at Cold Bench (Animated)',
            hint: 'Type & screen plasma & red cells (+45 Career XP)',
            pose: 'work_operate', careerTask: 'imaging_lab',
            anchor: { x: 101.0, y: y, z: -83.8, yaw: Math.PI, floorY: y, exitX: 101.0, exitZ: -81.8, exitYaw: 0 },
            rates: { composure: 10, fun: 8 },
            statusText: 'Crossmatching blood units inside the 3F Blood Bank Vault...',
          },
        ],
      });

      // Stock 3F Labs, Blood Bank & Control Consoles (vacutainer tube racks, reagents, lead apron rack, centrifuge & CT workstation)
      const sb3 = createStockBatcher(grp);
      sb3.box(M.pastelSkyMat, 67.5, y + 0.003, -66.5, 6.4, 0.016, 6.2);
      sb3.box(M.pastelMintMat, 81.0, y + 0.003, -85.0, 9.2, 0.016, 5.8);
      [77.5, 84.5].forEach(function (lx) {
        [-0.3, 0.0, 0.3].forEach(function (ox, oi) {
          sb3.cyl([SM.berry, SM.lavender, SM.teaGreen][oi], lx + ox, y + 1.02, -84.72, 0.05, 0.16, 0.05);
          sb3.cyl(SM.amberGlass, lx + ox, y + 1.04, -85.25, 0.08, 0.22, 0.08);
        });
        sb3.box(M.porcelainMat, lx + 0.72, y + 1.08, -85.0, 0.34, 0.24, 0.32);
      });
      [99.5, 102.5].forEach(function (bx) {
        for (let ox = -0.35; ox <= 0.35; ox += 0.22) {
          sb3.box(SM.berry, bx + ox, y + 1.24, -85.98, 0.14, 0.22, 0.08);
          sb3.box(SM.amber, bx + ox, y + 1.62, -85.98, 0.14, 0.20, 0.08);
        }
      });
      // Blood bank prep table + CT lead-glass workstation
      sb3.box(M.chromeMat, 101.0, y + 0.46, -82.8, 2.2, 0.92, 0.78);
      addColBox(cols, 101.0, -82.8, 2.3, 0.88);
      sb3.box(M.darkSlateMat, 70.6, y + 0.45, -84.5, 1.4, 0.90, 0.72);
      sb3.box(M.icuScreenMat, 70.6, y + 1.12, -84.6, 0.85, 0.36, 0.04);
      addColBox(cols, 70.6, -84.5, 1.5, 0.82);
      emitChairAndStool(sb3, 70.6, y, -83.4, Math.PI, M.darkSlateMat, false);
      sb3.cyl(M.pastelSkyMat, 79.6, y + 0.88, -66.5, 0.08, 0.20, 0.08);
      sb3.box(M.medicalBlueMat, 71.5, y + 1.04, -66.0, 0.32, 0.06, 0.24);
      sb3.box(M.ivoryMat, 68.5, y + 0.58, -66.5, 0.42, 1.15, 0.42);
      sb3.cyl(M.pastelSkyMat, 68.5, y + 1.24, -66.5, 0.12, 0.24, 0.12);
      addColBox(cols, 68.5, -66.5, 0.54, 0.54);
      sb3.box(M.oakMat, 72.8, y + 0.22, -62.5, 1.6, 0.44, 0.52);
      addColBox(cols, 72.8, -62.5, 1.7, 0.62);
      emitChairAndStool(sb3, 71.0, y, -66.9, 0, M.darkSlateMat, false);
      emitChairAndStool(sb3, 72.0, y, -66.9, 0, M.darkSlateMat, false);
      emitUltrasoundCart(sb3, cols, 78.0, y, -66.5);
      sb3.box(M.ivoryMat, 79.8, y + 0.27, -63.4, 1.80, 0.54, 0.78);
      sb3.box(M.medicalBlueMat, 79.8, y + 0.58, -63.4, 1.75, 0.08, 0.74);
      addColBox(cols, 79.8, -63.4, 1.90, 0.88);
      emitBiosafetyCabinet(sb3, cols, 86.2, y, -89.4, false);
      emitBiosafetyCabinet(sb3, cols, 88.2, y, -89.4, true);
      [76.8, 78.2, 83.8, 85.2].forEach(function (sx) {
        emitChairAndStool(sb3, sx, y, -85.9, 0, M.medicalBlueMat, true);
      });
      emitCrashCart(sb3, cols, 102.6, y, -67.0);
      emitOverbedTable(sb3, 98.2, y, -65.2);
      sb3.flush();

      kit.mergeStaticGroup(staticGrp);
      return { group: grp, colliders: cols, walls: walls };
    }

    // -----------------------------------------------------------
    // 4F SURGICAL DEPARTMENT & ENCLOSED OPERATING THEATRES
    // -----------------------------------------------------------
    function build4F(floorDef, openNavFn) {
      const grp = new THREE.Group();
      const staticGrp = new THREE.Group();
      grp.add(staticGrp);
      const cols = [];
      const y = floorDef.y;

      const walls = addBaseShell(grp, staticGrp, cols, floorDef, openNavFn, { floorMat: M.clinicalFloorMat });

      buildCorridorRooms(staticGrp, cols, y, M.tileWallMat, [
        { cx: 66.5, x1: 72.5, noDiv: true, en: 'OR-2 · ORTHO & SCRUB SUITE', kr: '정형외과수술실 · 손세척실', bg: '#165b73', headMat: M.surgicalBlueMat },
        { cx: 77.5, x1: 82.5, en: 'OR-3 · CARDIO HYBRID & GALLERY', kr: '심장혈관수술실 · 참관실', bg: '#165b73', headMat: M.surgicalBlueMat },
        { cx: 86.8, x1: 91.5, en: 'OR-4 · NEUROSURGERY SUITE', kr: '신경외과 뇌수술실', bg: '#165b73', headMat: M.surgicalBlueMat },
        { cx: 101.2, doorX: 104.2, doorW: 2.2, en: 'STERILE CORE & CSSD LIFT', kr: '무균물품보관 · 수술준비실', bg: '#214d43', headMat: M.sageWallMat },
      ], [
        { cx: 66.5, x1: 72.5, en: 'OR-1 · GENERAL & EMERGENCY', kr: '일반외과 · 응급수술실', bg: '#165b73', headMat: M.surgicalBlueMat },
        { cx: 79.5, x1: 88.5, en: 'PACU RECOVERY & PRE-OP BAYS', kr: '마취회복실 · 수술전준비', bg: '#1f4f5c', headMat: M.ivoryMat },
        { cx: 100.5, doorX: 95.5, doorW: 2.4, en: 'OR-5 · ROBOTIC & ENT / EYE', kr: '로봇수술 · 이비인후 · 안과', bg: '#165b73', headMat: M.surgicalBlueMat },
      ], 2.95);

      // OR-3 South Glazed Observation & Teaching Gallery Partition along z = -81.0 (doorway East at x = 80.7, crystal glass West)
      buildGlazedPartitionX(grp, cols, y, 2.95, -81.0, 72.6, 82.4, { c: 80.7, w: 2.4 }, [72.7, 79.2]);
      placeSign(staticGrp, 'OR-3 OBSERVATION GALLERY · 참관실', '수술 참관 · 의학 교육 갤러리', 75.8, y + 2.82, -80.86, 0, '#133b4a', '#9ce6f7', 2.8, 0.36);

      // OR-2 / OR-3 Scrub-View Glazed Partition along x = 72.5 + Stainless Double Scrub Sink looking straight through glass into OR-3
      buildGlazedPartitionZ(grp, cols, y, 2.95, 72.5, -90.8, -77.8, [-88.2, -81.6]);
      emitClinicalScrubStation(grp, cols, 71.92, y, -84.6, -Math.PI * 0.5);

      // 4F Operating Theatres (OR-1..OR-5) — every OR table clickable!
      [
        { id: 'sr_4f_or_1', x: 66.5, z: -66.8, en: 'OR-1 GENERAL SURGERY', kr: '일반외과 수술실' },
        { id: 'sr_4f_or_2', x: 66.6, z: -84.5, en: 'OR-2 ORTHO & SPINE', kr: '정형외과 수술실' },
        { id: 'sr_4f_surgery', x: 77.5, z: -84.5, en: 'OR-3 CARDIO HYBRID', kr: '심장혈관 수술실' },
        { id: 'sr_4f_or_4', x: 86.8, z: -84.5, en: 'OR-4 NEUROSURGERY', kr: '신경외과 수술실' },
        { id: 'sr_4f_or_5', x: 100.5, z: -66.8, en: 'OR-5 ROBOTIC SURGERY', kr: '로봇수술실' },
      ].forEach(function (o) {
        const th = buildOperatingTheatre(o.en, o.kr);
        th.position.set(o.x, y, o.z);
        grp.add(th);
        tagInteractable(th, o.id);
        addColBox(cols, o.x, o.z, 2.1, 1.85);
        if (o.id !== 'sr_4f_surgery') {
          registerSpot({
            id: o.id, title: '4F · ' + o.en, floor: 0, category: 'town', x: o.x, y: y, z: o.z, radius: 4.2,
            actions: [
              {
                id: o.id + '_operate', label: 'Operate in ' + o.en + ' (Animated)', hint: 'Perform surgical procedure (+Career XP)',
                pose: 'operate_surgery', careerTask: 'scrub_or',
                anchor: { x: o.x - 0.85, y: y, z: o.z, yaw: Math.PI * 0.5, floorY: y, exitX: o.x - 1.35, exitZ: o.z + 1.2, exitYaw: 0 },
                rates: { composure: 14, energy: -3 }, statusText: 'Performing live surgery inside ' + o.en + '...',
              },
              {
                id: o.id + '_lie', label: 'Lie on ' + o.en + ' Surgical Table', hint: 'Position patient on OR table',
                pose: 'surgery_supine',
                anchor: { x: o.x, y: y + 0.95, z: o.z + 0.25, yaw: 0, rigOffsetY: -0.01, floorY: y, exitX: o.x + 1.25, exitZ: o.z + 0.8, exitYaw: 0 },
                rates: { energy: 10 }, statusText: 'Positioned on ' + o.en + ' operating table...',
              },
            ],
          });
        }
      });

      // OR-3 Clinical North Wall: Glowing 16:14 Digital OR Wall Clock + Twin Backlit Glass Supply Cabinets + Overhead Telemetry Displays
      addM(staticGrp, unitBox, M.darkSlateMat, 1.24, 0.50, 0.06, 74.2, y + 2.48, -90.66);
      addM(staticGrp, keepGeo(new THREE.PlaneGeometry(1.14, 0.40)), M.orClockMat, 1, 1, 1, 74.2, y + 2.48, -90.625);
      addM(staticGrp, unitBox, M.darkSlateMat, 1.18, 0.62, 0.06, 77.6, y + 2.48, -90.66);
      addM(staticGrp, keepGeo(new THREE.PlaneGeometry(1.08, 0.52)), M.orFeedScreenMat, 1, 1, 1, 77.6, y + 2.48, -90.625);
      addM(staticGrp, unitBox, M.darkSlateMat, 1.18, 0.62, 0.06, 80.4, y + 2.48, -90.66);
      addM(staticGrp, keepGeo(new THREE.PlaneGeometry(1.08, 0.52)), M.ecgScreenMat, 1, 1, 1, 80.4, y + 2.48, -90.625);

      // Twin Backlit Glass-Front Sterile Supply Cabinets along OR-3 North Wall + OR-1 / OR-2 / OR-4 / OR-5 / Prep Bays
      [
        { x: 75.7, z: -90.30, ry: 0 },
        { x: 79.3, z: -90.30, ry: 0 },
        { x: 66.5, z: -90.30, ry: 0 },
        { x: 86.8, z: -90.30, ry: 0 },
        { x: 66.5, z: -61.60, ry: Math.PI },
        { x: 100.5, z: -61.60, ry: Math.PI },
      ].forEach(function (cb) {
        const cab = buildBacklitSupplyCabinet(2.40, 2.18, 0.54);
        cab.position.set(cb.x, y, cb.z);
        cab.rotation.y = cb.ry;
        grp.add(cab);
        addColBox(cols, cb.x, cb.z, 2.46, 0.60);
      });

      // Framed Muscular & Vascular Anatomy Charts (Gallery + OR-3 East Teaching Wall)
      [
        { x: 82.34, y: y + 1.65, z: -87.4, ry: -Math.PI * 0.5, mat: M.anatomyMuscleMat },
        { x: 82.34, y: y + 1.65, z: -84.2, ry: -Math.PI * 0.5, mat: M.anatomyVascularMat },
        { x: 72.70, y: y + 1.62, z: -79.4, ry: Math.PI * 0.5, mat: M.anatomyMuscleMat },
        { x: 82.32, y: y + 1.62, z: -79.4, ry: -Math.PI * 0.5, mat: M.anatomyVascularMat },
      ].forEach(function (ch) {
        addM(staticGrp, unitBox, M.darkSlateMat, 0.96, 1.32, 0.04, ch.x, ch.y, ch.z, 0, ch.ry, 0);
        const poster = addM(staticGrp, keepGeo(new THREE.PlaneGeometry(0.86, 1.22)), ch.mat, 1, 1, 1,
          ch.x + Math.sin(ch.ry) * 0.025, ch.y, ch.z + Math.cos(ch.ry) * 0.025, 0, ch.ry, 0);
        void poster;
      });

      // Observation Gallery Overhead Twin Live OR Feed Monitors + Ceiling Broadcast Camera + Clinical Cart Table
      [-1, 1].forEach(function (sd) {
        const mx = 75.8 + sd * 1.18;
        addM(staticGrp, unitCyl, M.chromeMat, 0.04, 0.42, 0.04, mx, y + 2.94, -80.42);
        addM(staticGrp, unitBox, M.darkMetalMat, 2.08, 1.06, 0.06, mx, y + 2.38, -80.42, 0.14, 0, 0);
        addM(staticGrp, keepGeo(new THREE.PlaneGeometry(1.94, 0.94)), M.orFeedScreenMat, 1, 1, 1, mx, y + 2.38, -80.38, 0.14, 0, 0);
      });
      // Ceiling broadcast dome/box camera centered between the twin monitors
      addM(staticGrp, unitCyl, M.ivoryMat, 0.035, 0.18, 0.035, 75.8, y + 3.04, -80.38);
      addM(staticGrp, unitBox, M.ivoryMat, 0.14, 0.11, 0.22, 75.8, y + 2.94, -80.36, 0.22, 0, 0);
      addM(staticGrp, unitCyl, M.darkMetalMat, 0.075, 0.06, 0.075, 75.8, y + 2.92, -80.24, Math.PI * 0.5 + 0.22, 0, 0);

      // PACU Post-Op Recovery Beds (South Wing z = -66.2) — all 3 clickable & grounded!
      [76.0, 79.8, 83.6].forEach(function (px, pIdx) {
        const b = buildKoreanBed({ noGuardian: true });
        b.position.set(px, y, -66.2);
        grp.add(b);
        const pacuId = 'sr_4f_pacu_' + (pIdx + 1);
        tagInteractable(b, pacuId);
        addColBox(cols, px, -66.2, 1.3, 2.2);
        registerSpot({
          id: pacuId, title: '4F PACU Post-Op Recovery Bed 0' + (pIdx + 1), floor: 0, category: 'town', x: px, y: y, z: -66.2, radius: 3.2,
          actions: [
            {
              id: pacuId + '_rest', label: 'Rest & Recover in PACU Bed 0' + (pIdx + 1), hint: '+22 Energy/s & +14 Poise/s', pose: 'sleep',
              anchor: { x: px, y: y + 0.60, z: -65.4, yaw: 0, rigOffsetY: -0.015, floorY: y, exitX: px + 1.1, exitZ: -64.6, exitYaw: 0 },
              rates: { energy: 22, composure: 14 }, statusText: 'Resting in 4F PACU Recovery Bay 0' + (pIdx + 1) + '...',
            },
            {
              id: pacuId + '_vitals', label: 'Check Post-Op Vitals & Give Meds (Animated)', hint: 'Nurse bedside checkup (+Career XP)', pose: 'give_meds', careerTask: 'nursing_chart',
              anchor: { x: px + 0.92, y: y, z: -65.85, yaw: -Math.PI * 0.5, floorY: y, exitX: px + 1.25, exitZ: -64.6, exitYaw: 0 },
              rates: { composure: 10, fun: 6 }, statusText: 'Checking post-op PACU patient recovery...',
            },
          ],
        });
      });

      // Sterile Core supply shelves & pre-op PACU nursing station
      addM(staticGrp, unitBox, M.chromeMat, 3.2, 2.1, 0.85, 101.2, y + 1.05, -86.2);
      addM(staticGrp, unitBox, M.chromeMat, 2.6, 0.95, 0.65, 96.5, y + 0.475, -89.6);
      addColBox(cols, 101.2, -86.2, 3.3, 0.95);
      addColBox(cols, 96.5, -89.6, 2.7, 0.75);
      addM(staticGrp, unitBox, M.ivoryMat, 2.4, 0.92, 0.72, 87.0, y + 0.46, -65.2);
      addColBox(cols, 87.0, -65.2, 2.5, 0.82);

      registerSpot({
        id: 'sr_4f_surgery', title: '4F OR-3 Cardiovascular Hybrid Operating Theatre', floor: 0, category: 'town', x: 77.5, y: y, z: -83.0, radius: 4.8,
        actions: [
          {
            id: '4f_perform_surgery', label: 'Perform Live Micro-Surgery in OR-3 (Animated)', hint: 'Operate beside Dr. Seo & Scrub Nurse Yuna (+45 Career XP)',
            pose: 'operate_surgery',
            careerTask: 'scrub_or',
            anchor: { x: 77.5, y: y, z: -83.2, yaw: Math.PI, floorY: y, exitX: 77.5, exitZ: -81.8, exitYaw: 0 },
            rates: { composure: 14, energy: -3 },
            statusText: 'Performing live precision micro-surgery inside OR-3 Hybrid Theatre...',
          },
          {
            id: '4f_intern_shadow', label: 'Shadow OR-3 Live Surgery as Medical Intern (Animated)', hint: 'Observe surgery & jot operative notes on tablet (+Career XP)',
            pose: 'intern_observe',
            careerTask: 'scrub_or',
            anchor: { x: 76.2, y: y, z: -82.4, yaw: Math.PI * 0.85, floorY: y, exitX: 76.2, exitZ: -81.5, exitYaw: 0 },
            rates: { composure: 10, fun: 8 },
            statusText: 'Shadowing live OR-3 surgery & charting operative observations...',
          },
          {
            id: '4f_toggle_ppe', label: 'Put On / Remove Full Surgical PPE (Cap, Mask, Goggles & Gloves)',
            hint: 'Wear sterile surgical cap, pleated mask, clear goggles, nitrile gloves & white scrub coat',
            instant: true,
            onInstant: function (actCtx) {
              if (window.CrownCommands && typeof window.CrownCommands.toggleSurgicalPpe === 'function') {
                window.CrownCommands.toggleSurgicalPpe();
              } else if (actCtx.playerCtrl && typeof actCtx.playerCtrl.setWorkUniform === 'function') {
                actCtx.playerCtrl.setWorkUniform('surgeon');
              }
            },
          },
          {
            id: '4f_lead_surgery', label: 'Lead Robotic & Cardiovascular Surgical Rounds (+₡220)', hint: '+₡220 Crowns, +20 Poise & +4 Clout', instant: true,
            careerTask: 'scrub_or',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 220;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 20, energy: -6 });
              recordDispatchGossip(actCtx, 'Medical Excellence: Crown Heiress observes 4F Robotic Surgical Theatre at Seoul Royal Medical Centre!', 4, 0);
              actCtx.toast('4F Surgical rounds completed! Earned +₡220 Crowns & +4 Clout.');
            },
          },
        ],
      });

      registerSpot({
        id: 'sr_4f_obs_gallery', title: '4F OR-3 Glazed Observation & Teaching Gallery', floor: 0, category: 'town', x: 76.0, y: y, z: -79.4, radius: 3.4,
        actions: [
          {
            id: '4f_obs_sit', label: 'Sit & Observe OR-3 Live Surgery Through Observation Glass',
            hint: 'Watch Dr. Seo & Nurse Yuna operate through crystal glass (+12 Poise/s)',
            pose: 'sit',
            careerTask: 'scrub_or',
            anchor: { x: 76.0, y: y + 0.44, z: -79.4, yaw: Math.PI, floorY: y, exitX: 76.0, exitZ: -78.6, exitYaw: 0 },
            rates: { composure: 12, fun: 8 },
            statusText: 'Observing OR-3 surgery from the 4F Glazed Teaching Gallery...',
          },
          {
            id: '4f_obs_briefing', label: 'Lead Surgical Anatomy Briefing Beside Wall Charts',
            hint: 'Discuss muscular & vascular anatomy with residents (+Career XP)',
            pose: 'converse',
            careerTask: 'scrub_or',
            anchor: { x: 79.4, y: y, z: -79.4, yaw: -Math.PI * 0.45, floorY: y, exitX: 79.0, exitZ: -78.5, exitYaw: 0 },
            rates: { composure: 14, fun: 10 },
            statusText: 'Delivering surgical anatomy lecture in the 4F Observation Gallery...',
          },
        ],
      });

      registerSpot({
        id: 'sr_4f_scrub', title: '4F OR-3 Scrub-In Window & Antiseptic Sink', floor: 0, category: 'town', x: 71.1, y: y, z: -84.6, radius: 3.2,
        actions: [
          {
            id: '4f_scrub_hands', label: 'Surgical Hand Scrub Looking Through OR-3 Glass (Animated)', hint: '+18 Hygiene/s & +12 Poise/s (+Career XP)',
            pose: 'wash',
            careerTask: 'scrub_or',
            anchor: { x: 71.05, y: y, z: -84.6, yaw: Math.PI * 0.5, floorY: y, exitX: 70.2, exitZ: -84.6, exitYaw: 0 },
            rates: { hygiene: 18, composure: 12 },
            statusText: 'Scrubbing in beside the OR-3 observation glass window...',
          },
          {
            id: '4f_scrub_ppe', label: 'Scrub In & Put On Full Surgical PPE (Cap, Mask, Goggles, Gloves)',
            hint: 'Equip sterile mint surgical cap, mask, clear goggles, blue nitrile gloves & white scrub coat',
            instant: true,
            careerTask: 'scrub_or',
            onInstant: function (actCtx) {
              if (window.CrownCommands && typeof window.CrownCommands.toggleSurgicalPpe === 'function') {
                window.CrownCommands.toggleSurgicalPpe();
              } else if (actCtx.playerCtrl && typeof actCtx.playerCtrl.setWorkUniform === 'function') {
                actCtx.playerCtrl.setWorkUniform('surgeon');
              }
            },
          },
        ],
      });

      registerSpot({
        id: 'sr_4f_pacu', title: '4F PACU Post-Op Recovery Bays', floor: 0, category: 'town', x: 79.8, y: y, z: -66.2, radius: 3.8,
        actions: [
          {
            id: '4f_pacu_vitals', label: 'Monitor Post-Op PACU Patient Recovery (Animated)', hint: 'Check airway, pain score & telemetry (+Career XP)',
            pose: 'work_examine',
            careerTask: 'nursing_chart',
            anchor: { x: 80.7, y: y, z: -65.2, yaw: Math.PI, floorY: y, exitX: 80.7, exitZ: -63.8, exitYaw: 0 },
            rates: { composure: 10, fun: 6 },
            statusText: 'Monitoring post-anaesthesia recovery in 4F PACU...',
          },
        ],
      });

      registerSpot({
        id: 'sr_4f_sterile_core', title: '4F Sterile Core & CSSD Instrument Lift', floor: 0, category: 'town', x: 101.2, y: y, z: -84.2, radius: 3.8,
        actions: [
          {
            id: '4f_carry_sterile_tray', label: 'Carry Sterile Surgical Cassette Tray (2-Handed)',
            hint: 'Pick up autoclaved stainless instrument tray for OR-3',
            instant: true, careerTask: 'scrub_or',
            onInstant: function () {
              if (window.CrownCommands && typeof window.CrownCommands.carryMedicalItem === 'function') {
                window.CrownCommands.carryMedicalItem('sterileTray', 'Autoclaved OR-3 Surgical Cassette Tray');
              }
            },
          },
          {
            id: '4f_dispatch_sterile_courier', label: 'Send Scrub Courier With Sterile Cassettes',
            hint: 'Dispatch scrub nurse to carry autoclaved tray from Sterile Core (+₡110)',
            instant: true,
            onInstant: function () {
              if (window.CrownCommands && typeof window.CrownCommands.dispatchHospitalCourier === 'function') {
                window.CrownCommands.dispatchHospitalCourier('sterile');
              }
            },
          },
          {
            id: '4f_verify_cassettes', label: 'Check 134°C Sterile Indicator Seals (Animated)',
            hint: 'Inspect autoclaved OR trays (+45 Career XP)',
            pose: 'work_operate', careerTask: 'scrub_or',
            anchor: { x: 101.2, y: y, z: -84.8, yaw: Math.PI, floorY: y, exitX: 101.2, exitZ: -82.6, exitYaw: 0 },
            rates: { composure: 12, fun: 6 },
            statusText: 'Verifying 134°C CSSD sterilization seals inside 4F Sterile Core...',
          },
        ],
      });

      // Stock 4F Sterile Core Surgical Packs, Observation Gallery Seating, Auxiliary Scrub Sinks & Clinical Supplies
      const sb4 = createStockBatcher(grp);
      // Observation Gallery: 4 cushioned medical observer chairs facing OR-3 glass + small lecture console
      [73.6, 74.8, 76.0, 77.2].forEach(function (ox) {
        emitChairAndStool(sb4, ox, y, -79.4, Math.PI, M.surgicalBlueMat, false);
        addColBox(cols, ox, -79.4, 0.52, 0.52);
      });
      sb4.box(M.ivoryMat, 79.4, y + 0.48, -79.6, 0.58, 0.96, 0.42);
      sb4.box(M.darkMetalMat, 79.4, y + 1.00, -79.58, 0.34, 0.04, 0.24);
      addColBox(cols, 79.4, -79.6, 0.64, 0.48);

      for (let ox = -1.1; ox <= 1.1; ox += 0.44) {
        sb4.box(M.surgicalBlueMat, 101.2 + ox, y + 2.22, -86.2, 0.34, 0.22, 0.52);
        sb4.box(SM.foil, 101.2 + ox, y + 2.38, -86.2, 0.30, 0.08, 0.42);
      }
      sb4.cyl(SM.amberGlass, 96.15, y + 1.12, -89.6, 0.09, 0.22, 0.09);
      sb4.box(M.pastelSkyMat, 96.75, y + 1.07, -89.6, 0.26, 0.14, 0.16);
      sb4.box(M.surgicalBlueMat, 97.22, y + 1.07, -89.6, 0.28, 0.14, 0.18);
      sb4.box(M.medicalBlueMat, 86.5, y + 0.96, -65.2, 0.30, 0.06, 0.22);
      // Auxiliary scrub sinks in OR-1 & PACU corridor
      emitScrubSink(sb4, cols, 63.6, y, -71.5);
      [76.0, 79.8, 83.6].forEach(function (px) {
        emitBedHeadUnit(sb4, px, y, -67.45, 1.9, 0);
        emitOverbedTable(sb4, px + 0.70, y, -65.6);
      });
      emitCrashCart(sb4, cols, 85.4, y, -65.2);
      emitComputerOnWheels(sb4, cols, 87.2, y, -66.6, Math.PI);
      emitChairAndStool(sb4, 87.0, y, -64.1, 0, M.surgicalBlueMat, true);
      sb4.flush();

      kit.mergeStaticGroup(staticGrp);
      return { group: grp, colliders: cols, walls: walls };
    }

    // -----------------------------------------------------------
    // 5F INTENSIVE CARE (ICU) & HIGH-DEPENDENCY (HDU)
    // -----------------------------------------------------------
    function build5F(floorDef, openNavFn) {
      const grp = new THREE.Group();
      const staticGrp = new THREE.Group();
      grp.add(staticGrp);
      const cols = [];
      const y = floorDef.y;

      const walls = addBaseShell(grp, staticGrp, cols, floorDef, openNavFn, { floorMat: M.clinicalFloorMat });

      buildCorridorRooms(staticGrp, cols, y, M.ivoryWallMat, [
        { cx: 66.8, x1: 72.5, en: 'NEURO ICU SUITE', kr: '신경계 중환자실', bg: '#1c424c', headMat: M.sageWallMat },
        { cx: 77.5, x1: 83.0, en: 'NEGATIVE-PRESSURE ISOLATION', kr: '음압격리 중환자실', bg: '#4e272f', headMat: M.erRedMat },
        { cx: 87.2, x1: 91.5, en: 'HDU STEP-DOWN UNIT', kr: '준중환자실 (HDU)', bg: '#214c48', headMat: M.sageWallMat },
        { cx: 101.2, doorX: 104.2, doorW: 2.2, en: 'ICU FAMILY WAITING & CONSULT', kr: '보호자 대기실 · 상담실', bg: '#3e352a', headMat: M.oakMat },
      ], [
        { cx: 66.8, x1: 72.5, en: 'MEDICAL & GENERAL ICU', kr: '내과 · 일반 중환자실', bg: '#1c424c', headMat: M.sageWallMat },
        { cx: 77.5, x1: 83.0, en: 'SURGICAL & CARDIAC CCU', kr: '외과 · 심장계 중환자실', bg: '#1c424c', headMat: M.sageWallMat },
        { cx: 87.2, x1: 94.0, en: 'ICU TELEMETRY NURSE HUB', kr: '중앙모니터링 간호스테이션', bg: '#254a3f', headMat: M.sageWallMat },
        { cx: 100.5, doorX: 96.0, doorW: 2.2, en: 'RESPIRATORY & CRITICAL CARE', kr: '호흡치료 · 중환자집중치료', bg: '#1e4652', headMat: M.sageWallMat },
      ], 2.85);

      [
        { x: 66.8, z: -66.2 }, { x: 77.5, z: -66.2 }, { x: 66.8, z: -85.0 },
        { x: 77.5, z: -85.0 }, { x: 87.2, z: -85.0 }, { x: 100.5, z: -66.2 },
      ].forEach(function (ic, icIdx) {
        const bay = buildIcuBay();
        bay.position.set(ic.x, y, ic.z);
        grp.add(bay);
        const icuBedId = 'sr_5f_icu_bed_' + (icIdx + 1);
        tagInteractable(bay, icuBedId);
        addColBox(cols, ic.x, ic.z, 2.8, 2.4);
        registerSpot({
          id: icuBedId, title: '5F Intensive Care Bay 0' + (icIdx + 1), floor: 0, category: 'town', x: ic.x, y: y, z: ic.z, radius: 3.4,
          actions: [
            {
              id: icuBedId + '_rest', label: 'Stabilize in 5F ICU Bed 0' + (icIdx + 1), hint: '+22 Energy/s & +14 Poise/s', pose: 'sleep',
              anchor: { x: ic.x, y: y + 0.60, z: ic.z + 0.85, yaw: 0, rigOffsetY: -0.015, floorY: y, exitX: ic.x + 1.25, exitZ: ic.z + 1.2, exitYaw: 0 },
              rates: { energy: 22, composure: 14 }, statusText: 'Monitored inside 5F ICU Bed 0' + (icIdx + 1) + '...',
            },
            {
              id: icuBedId + '_care', label: 'Adjust IV & ICU Ventilator Bedside (Animated)', hint: 'Check critical care telemetry (+Career XP)', pose: 'work_examine', careerTask: 'icu_rounds',
              anchor: { x: ic.x + 0.95, y: y, z: ic.z + 0.35, yaw: -Math.PI * 0.5, floorY: y, exitX: ic.x + 1.35, exitZ: ic.z + 0.9, exitYaw: 0 },
              rates: { composure: 12, fun: 6 }, statusText: 'Managing 5F ICU Bed 0' + (icIdx + 1) + ' critical lines...',
            },
          ],
        });
      });

      addNursingHub(grp, staticGrp, cols, 88.0, y, -66.5, 'CENTRAL ICU TELEMETRY', '중환자 중앙관제', M.sageWallMat);
      addLoungeSofaGroup(staticGrp, cols, 101.2, y, -85.2, M.creamFabricMat);
      addPlantPot(staticGrp, cols, 96.5, y, -88.2);
      // Crash cart + family consult desk
      addM(staticGrp, unitBox, M.erRedMat, 0.85, 1.05, 0.55, 84.5, y + 0.525, -62.8);
      addColBox(cols, 84.5, -62.8, 0.95, 0.65);

      registerSpot({
        id: 'sr_5f_icu', title: '5F Intensive Care & Central Telemetry Hub', floor: 0, category: 'town', x: 88.0, y: y, z: -68.2, radius: 5.0,
        actions: [
          {
            id: '5f_telemetry_duty', label: 'Monitor Central ICU Telemetry Console (Animated)', hint: 'Track heart rhythms & infusion pumps (+45 Career XP)',
            pose: 'work_station',
            careerTask: 'icu_rounds',
            anchor: { x: 88.0, y: y, z: -67.6, yaw: 0, floorY: y, exitX: 88.0, exitZ: -69.5, exitYaw: Math.PI },
            rates: { composure: 10, fun: 6 },
            statusText: 'Monitoring 5F Central ICU & HDU telemetry waveforms...',
          },
          {
            id: '5f_icu_rounds', label: 'Inspect ICU Telemetry & Critical Care Rounds (+₡180)', hint: '+₡180 Crowns & +18 Poise', instant: true,
            careerTask: 'icu_rounds',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 180;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 18 });
              actCtx.toast('All 5F ICU & HDU monitors verified stable! (+₡180)');
            },
          },
          {
            id: '5f_cpr_resus', label: 'Perform Emergency ICU CPR Compressions (Animated)',
            hint: 'Rapid critical-care cardiac resuscitation (+Career XP)',
            pose: 'cpr_resus', careerTask: 'icu_rounds',
            anchor: { x: 65.8, y: y, z: -65.2, yaw: Math.PI, floorY: y, exitX: 66.8, exitZ: -63.8, exitYaw: 0 },
            rates: { composure: 14, energy: -4 },
            statusText: 'Performing emergency ICU chest compressions on 5F...',
          },
        ],
      });

      registerSpot({
        id: 'sr_5f_icu_bay', title: '5F Critical Care Bedside Bay', floor: 0, category: 'town', x: 66.8, y: y, z: -66.2, radius: 3.6,
        actions: [
          {
            id: '5f_ventilator_check', label: 'Adjust Ventilator & Critical Care Lines (Animated)', hint: 'Inspect ICU bed patient & infusion pumps (+Career XP)',
            pose: 'work_examine',
            careerTask: 'icu_rounds',
            anchor: { x: 65.8, y: y, z: -65.2, yaw: Math.PI, floorY: y, exitX: 66.8, exitZ: -63.8, exitYaw: 0 },
            rates: { composure: 10, fun: 6 },
            statusText: 'Calibrating ventilator & ICU infusion pump on 5F...',
          },
        ],
      });

      // Stock 5F Crash Cart Defibrillator, ICU Telemetry Binders, Ventilators & Family Waiting Furnishings
      const sb5 = createStockBatcher(grp);
      sb5.box(M.creamFabricMat, 101.2, y + 0.003, -85.2, 5.4, 0.016, 5.0);
      sb5.box(M.erRedMat, 84.3, y + 1.18, -62.8, 0.34, 0.24, 0.28);
      sb5.box(M.porcelainMat, 84.72, y + 1.12, -62.8, 0.22, 0.12, 0.28);
      sb5.box(M.medicalBlueMat, 87.2, y + 1.12, -66.5, 0.30, 0.06, 0.22);
      sb5.cyl(M.pastelSkyMat, 88.8, y + 1.16, -66.5, 0.09, 0.16, 0.09);
      sb5.box(M.porcelainMat, 101.2, y + 0.42, -84.15, 0.26, 0.10, 0.16);
      sb5.cyl(M.champagneMat, 100.8, y + 0.48, -84.15, 0.14, 0.22, 0.14);
      [
        { x: 65.5, z: -66.2 }, { x: 76.2, z: -66.2 }, { x: 65.5, z: -85.0 },
        { x: 76.2, z: -85.0 }, { x: 85.9, z: -85.0 }, { x: 99.2, z: -66.2 },
      ].forEach(function (vc) {
        emitVentilatorCart(sb5, vc.x, y, vc.z - 0.15);
        emitOverbedTable(sb5, vc.x + 2.2, y, vc.z + 0.4);
      });
      // Negative-pressure isolation PPE ante-room supply rack + Family waiting beams
      sb5.box(M.ivoryMat, 74.8, y + 0.92, -89.4, 1.4, 1.84, 0.52);
      sb5.box(SM.banana, 74.8, y + 1.24, -89.2, 0.56, 0.28, 0.32);
      addColBox(cols, 74.8, -89.4, 1.5, 0.62);
      emitComputerOnWheels(sb5, cols, 86.8, y, -68.2, 0);
      emitChairAndStool(sb5, 87.1, y, -65.3, 0, M.sageWallMat, false);
      emitChairAndStool(sb5, 88.9, y, -65.3, 0, M.sageWallMat, false);
      emitChairAndStool(sb5, 101.2, y, -82.8, Math.PI, M.creamFabricMat, false);
      emitWaitingBeam(sb5, cols, 98.2, y, -88.2, 3, 0, M.sageWallMat);
      sb5.flush();

      kit.mergeStaticGroup(staticGrp);
      return { group: grp, colliders: cols, walls: walls };
    }

    // -----------------------------------------------------------
    // 6F, 7F, 8F INPATIENT WARDS (WALLED SINGLE / 2-BED / 4-BED ROOMS)
    // -----------------------------------------------------------
    function buildWardFloor(floorDef, openNavFn, spec) {
      const grp = new THREE.Group();
      const staticGrp = new THREE.Group();
      grp.add(staticGrp);
      const cols = [];
      const y = floorDef.y;

      const walls = addBaseShell(grp, staticGrp, cols, floorDef, openNavFn, { floorMat: M.oakFloorMat });

      buildCorridorRooms(staticGrp, cols, y, M.ivoryWallMat, [
        { cx: 66.8, x1: 72.5, en: spec.rooms[1].en, kr: spec.rooms[1].kr, bg: '#2c3d35' },
        { cx: 77.5, x1: 83.5, en: spec.rooms[2].en, kr: spec.rooms[2].kr, bg: '#2c3d35' },
        { cx: 87.8, x1: 91.5, en: 'MED PREP & TREATMENT ROOM', kr: '투약준비실 · 처치실', bg: '#234a3f' },
        { cx: 101.2, doorX: 104.2, doorW: 2.2, en: 'FAMILY PANTRY & LOUNGE', kr: '가족휴게실 · 탕비실', bg: '#4a3d2f' },
      ], [
        { cx: 66.8, x1: 72.5, en: spec.rooms[0].en, kr: spec.rooms[0].kr, bg: '#2c3d35' },
        { cx: 78.5, x1: 86.0, en: spec.stationEn, kr: spec.stationKr, bg: '#254438' },
        { cx: 89.5, x1: 94.5, en: 'DOCTORS & NURSES WORKROOM', kr: '의국 · 간호사실', bg: '#2e3d4a' },
        { cx: 100.5, doorX: 96.0, doorW: 2.2, en: spec.rooms[3].en, kr: spec.rooms[3].kr, bg: '#2c3d35' },
      ], 2.85);

      addNursingHub(grp, staticGrp, cols, 78.5, y, -66.2, null, null, M.sageWallMat);

      function addWardBedSpot(bedCoords, roomInfo, spotSuffix) {
        bedCoords.forEach(function (bc, bIdx) {
          const b = buildKoreanBed({ vip: roomInfo.vip, noGuardian: Boolean(bc.noG) });
          b.position.set(bc.x, y, bc.z);
          if (bc.ry) b.rotation.y = bc.ry;
          grp.add(b);
          const cw = bc.ry ? 2.2 : 1.5;
          const cd = bc.ry ? 1.5 : 2.2;
          addColBox(cols, bc.x, bc.z, cw, cd);
          const spotId = 'sr_' + floorDef.key + '_bed' + spotSuffix + (bIdx === 0 ? '' : '_b' + (bIdx + 1));
          tagInteractable(b, spotId);
          const ry = bc.ry || 0;
          const exOffX = ry ? (ry > 0 ? 1.4 : -1.4) : 1.35;
          const exOffZ = ry ? 0 : 0.85;
          const anchX = bc.x + Math.sin(ry) * 0.80;
          const anchZ = bc.z + Math.cos(ry) * 0.80;
          registerSpot({
            id: spotId, title: floorDef.key + ' · ' + roomInfo.en + (bIdx > 0 ? ' (Bed ' + (bIdx + 1) + ')' : ''), floor: 0, category: 'town', x: bc.x, y: y, z: bc.z, radius: 3.4,
            actions: [
              {
                id: spotId + '_rest', label: 'Rest in ' + roomInfo.en, hint: '+20 Energy/s & +14 Poise/s', pose: 'sleep',
                anchor: { x: anchX, y: y + 0.60, z: anchZ, yaw: ry, rigOffsetY: -0.015, floorY: y, exitX: bc.x + exOffX, exitZ: bc.z + exOffZ, exitYaw: 0 },
                rates: { energy: 20, composure: 14 }, statusText: 'Resting on ' + floorDef.key + ' (' + roomInfo.en + ')...',
              },
              {
                id: spotId + '_shot', label: 'Administer Bedside Pain Shot (Animated)', hint: 'Give syringe analgesia in ' + roomInfo.en + ' (+Career XP)',
                pose: 'give_shot', careerTask: 'ward_care',
                anchor: { x: bc.x + exOffX * 0.72, y: y, z: bc.z + 0.35, yaw: ry ? -ry : -Math.PI * 0.5, floorY: y, exitX: bc.x + exOffX, exitZ: bc.z + exOffZ, exitYaw: 0 },
                rates: { composure: 10, fun: 6 }, statusText: 'Administering ward shot on ' + floorDef.key + '...',
              },
              {
                id: spotId + '_meds', label: 'Deliver Ward Oral Meds & Chart (Animated)', hint: 'Give medicine cup & chart bedside (+Career XP)',
                pose: 'give_meds', careerTask: 'ward_care',
                anchor: { x: bc.x + exOffX * 0.72, y: y, z: bc.z + 0.35, yaw: ry ? -ry : -Math.PI * 0.5, floorY: y, exitX: bc.x + exOffX, exitZ: bc.z + exOffZ, exitYaw: 0 },
                rates: { composure: 10, fun: 6 }, statusText: 'Giving ward oral medication on ' + floorDef.key + '...',
              },
            ],
          });
        });
      }

      spec.rooms.forEach(function (rm, ri) {
        if (ri === 1) {
          // 2-Bed Ward (x: 62.2..72.5, z: -90.8..-77.8)
          addWardBedSpot([
            { x: 64.6, z: -86.2, noG: true },
            { x: 69.2, z: -86.2, noG: true },
          ], rm, '_r2');
          addM(staticGrp, unitBox, M.oakMat, 0.72, 2.05, 0.55, 63.0, y + 1.025, -89.8);
          addM(staticGrp, unitBox, M.oakMat, 0.72, 2.05, 0.55, 71.2, y + 1.025, -89.8);
          addColBox(cols, 63.0, -89.8, 0.82, 0.65);
          addColBox(cols, 71.2, -89.8, 0.82, 0.65);
        } else if (ri === 2) {
          // 4-Bed Ward (x: 72.5..83.5, z: -90.8..-77.8, wide central aisle!)
          addWardBedSpot([
            { x: 75.1, z: -87.8, noG: true },
            { x: 80.7, z: -87.8, noG: true },
            { x: 74.7, z: -82.8, ry: Math.PI * 0.5, noG: true },
            { x: 81.3, z: -82.8, ry: -Math.PI * 0.5, noG: true },
          ], rm, '_r4');
        } else {
          addWardBedSpot([{ x: rm.x, z: rm.z }], rm, ri === 0 ? '' : '_r' + (ri + 1));
          addM(staticGrp, unitBox, M.oakMat, 0.85, 2.05, 0.55, rm.x - 1.85, y + 1.025, rm.z);
          addColBox(cols, rm.x - 1.85, rm.z, 0.95, 0.65);
        }
      });

      // Med Prep & Treatment Room (x: 83.5..91.5, z: -90.8..-77.8)
      addM(staticGrp, unitBox, M.ivoryMat, 2.6, 0.92, 0.68, 86.2, y + 0.46, -89.8);
      addM(staticGrp, unitBox, M.sageWallMat, 2.6, 1.15, 0.45, 86.2, y + 1.88, -90.0);
      addM(staticGrp, unitBox, M.chromeMat, 0.85, 0.88, 0.55, 89.2, y + 0.44, -85.0);
      addColBox(cols, 86.2, -89.8, 2.7, 0.78);
      addColBox(cols, 89.2, -85.0, 0.95, 0.65);

      // Doctors & Nurses Workroom (x: 86.0..94.5, z: -73.4..-61.2)
      [88.2, 92.2].forEach(function (dx) {
        const wd = buildConsultDesk();
        wd.position.set(dx, y, -65.2);
        grp.add(wd);
        addColBox(cols, dx, -65.2, 1.65, 0.9);
      });
      addM(staticGrp, unitBox, M.oakMat, 2.6, 2.0, 0.55, 90.2, y + 1.0, -62.0);
      addColBox(cols, 90.2, -62.0, 2.7, 0.65);

      // Family Pantry & Lounge (x: 91.5..105.8, z: -90.8..-77.8)
      addLoungeSofaGroup(staticGrp, cols, 101.2, y, -85.2, M.creamFabricMat);
      addM(staticGrp, unitBox, M.oakMat, 2.4, 0.92, 0.68, 95.0, y + 0.46, -89.8);
      addM(staticGrp, unitBox, M.porcelainMat, 2.45, 0.06, 0.72, 95.0, y + 0.95, -89.8);
      addM(staticGrp, unitBox, M.oakMat, 1.4, 0.74, 0.95, 95.2, y + 0.37, -85.2);
      addColBox(cols, 95.0, -89.8, 2.5, 0.78);
      addColBox(cols, 95.2, -85.2, 1.5, 1.05);

      if (hCtx.placeToilet) hCtx.placeToilet(grp, cols, { id: 'sr_' + floorDef.key + '_wc', title: floorDef.key + ' Accessible Washroom', floor: 0, rustic: true, x: 103.5, y: y, z: -64.2, yaw: 0 });

      // Ward Nurses Hub (sr_6F_nurse_hub / sr_7F_nurse_hub / sr_8F_nurse_hub), Med Prep & Family Pantry Table!
      registerSpot({
        id: 'sr_' + floorDef.key + '_nurse_hub',
        title: floorDef.key + ' Inpatient Nursing Station & Med Prep',
        floor: 0, category: 'town', x: 78.5, y: y, z: -68.2, radius: 4.4,
        actions: [
          {
            id: floorDef.key + '_nurse_chart', label: 'Chart Patient Care & Telemetry Rounds (Animated)', hint: 'Log vitals, IV checks & ward notes (+45 Career XP)',
            pose: 'work_station',
            careerTask: 'ward_care',
            anchor: { x: 78.5, y: y, z: -67.3, yaw: 0, floorY: y, exitX: 78.5, exitZ: -69.2, exitYaw: Math.PI },
            rates: { composure: 10, fun: 8 },
            statusText: 'Updating ' + floorDef.key + ' inpatient nursing charts...',
          },
          {
            id: floorDef.key + '_med_prep', label: 'Prepare Ward Medication Trays in Med Room (Animated)', hint: 'Verify inpatient Rx cassettes (+Career XP)',
            pose: 'work_operate',
            careerTask: 'ward_care',
            anchor: { x: 86.2, y: y, z: -88.7, yaw: Math.PI, floorY: y, exitX: 86.2, exitZ: -86.8, exitYaw: 0 },
            rates: { composure: 10, hygiene: 6 },
            statusText: 'Preparing inpatient medication trays on ' + floorDef.key + '...',
          },
          {
            id: floorDef.key + '_ward_shift', label: 'Complete Ward Nurse Rounding Grant (+₡145)', hint: '+₡145 Crowns & +15 Poise', instant: true,
            careerTask: 'ward_care',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 145;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 15 });
              actCtx.toast(floorDef.key + ' inpatient rounds & med carts 100% verified! (+₡145)');
            },
          },
        ],
      });

      registerSpot({
        id: 'sr_' + floorDef.key + '_pantry',
        title: floorDef.key + ' Family Pantry & Dining Table',
        floor: 0, category: 'town', x: 95.2, y: y, z: -85.2,
        bounds: { minX: 93.8, maxX: 96.6, minZ: -86.6, maxZ: -83.8 }, radius: 2.2,
        actions: [{
          id: floorDef.key + '_pantry_sit', label: 'Sit at Family Lounge Dining Table', hint: 'Sit cleanly or enjoy your carried hospital cafeteria meal',
          pose: 'eat',
          anchor: {
            x: 94.4, y: y, z: -84.2, yaw: Math.PI, rigOffsetY: -0.45,
            floorY: y, exitX: 94.4, exitZ: -82.8, exitYaw: 0,
            seats: [
              { x: 94.4, y: y, z: -84.2, yaw: Math.PI, rigOffsetY: -0.45 },
              { x: 96.0, y: y, z: -84.2, yaw: Math.PI, rigOffsetY: -0.45 },
              { x: 94.4, y: y, z: -86.2, yaw: 0, rigOffsetY: -0.45 },
              { x: 96.0, y: y, z: -86.2, yaw: 0, rigOffsetY: -0.45 },
            ],
          },
          rates: { hunger: 10, energy: 4, fun: 8 },
          statusText: 'Relaxing at the ' + floorDef.key + ' Family Pantry dining table...',
        }],
      });

      // Stock 6F-8F Ward Med Prep, Doctors Workroom Reference Books, Family Pantry, Lounge Rugs & Smart TVs
      const sbW = createStockBatcher(grp);
      sbW.box(M.creamFabricMat, 101.2, y + 0.003, -85.2, 5.2, 0.016, 4.8);
      sbW.box(M.pastelMintMat, 66.5, y + 0.003, -66.5, 4.4, 0.016, 4.2);
      for (let mx = 85.2; mx <= 87.2; mx += 0.40) {
        sbW.box(mx < 86.2 ? M.porcelainMat : M.medicalBlueMat, mx, y + 1.00, -89.8, 0.26, 0.14, 0.24);
        sbW.cyl(SM.amberGlass, mx, y + 1.16, -89.9, 0.07, 0.16, 0.07);
      }
      sbW.box(M.pastelSkyMat, 89.2, y + 0.96, -85.0, 0.32, 0.14, 0.24);
      [88.2, 92.2].forEach(function (dx) {
        sbW.box(M.medicalBlueMat, dx + 0.34, y + 0.83, -65.2, 0.28, 0.06, 0.22);
        sbW.cyl(M.porcelainMat, dx - 0.56, y + 0.85, -65.1, 0.09, 0.11, 0.09);
      });
      for (let bx = 89.2; bx <= 91.2; bx += 0.22) {
        sbW.box([M.erRedMat, M.medicalBlueMat, M.emeraldMat][Math.round(bx * 5) % 3], bx, y + 2.15, -62.0, 0.14, 0.28, 0.28);
      }
      sbW.cyl(M.chromeMat, 94.3, y + 1.12, -89.8, 0.20, 0.26, 0.20);
      sbW.cyl(M.porcelainMat, 94.8, y + 1.05, -89.8, 0.10, 0.12, 0.10);
      sbW.box(SM.teaGreen, 95.4, y + 1.06, -89.8, 0.26, 0.16, 0.18);
      sbW.cyl(SM.cardboard, 95.2, y + 0.80, -85.2, 0.34, 0.12, 0.34);
      sbW.sph(SM.berry, 95.12, y + 0.90, -85.2, 0.10, 0.10, 0.10);
      sbW.sph(SM.banana, 95.28, y + 0.90, -85.2, 0.10, 0.10, 0.10);
      sbW.box(M.wardLinenMat, 63.0, y + 2.13, -89.8, 0.44, 0.14, 0.36);
      sbW.box(M.pastelSkyMat, 71.2, y + 2.13, -89.8, 0.44, 0.14, 0.36);
      // Wall smart TVs in Private Room 1 & Isolation Room 4
      [66.5, 100.5].forEach(function (tx) {
        sbW.box(M.darkMetalMat, tx, y + 1.56, -61.2, 1.35, 0.78, 0.06);
        sbW.box(M.icuScreenMat, tx, y + 1.56, -61.24, 1.25, 0.68, 0.02);
      });
      emitBedHeadUnit(sbW, 64.6, y, -87.45, 1.9, 0);
      emitBedHeadUnit(sbW, 69.2, y, -87.45, 1.9, 0);
      emitBedHeadUnit(sbW, 75.1, y, -89.05, 1.9, 0);
      emitBedHeadUnit(sbW, 80.7, y, -89.05, 1.9, 0);
      emitBedHeadUnit(sbW, 66.5, y, -67.75, 2.0, 0);
      emitBedHeadUnit(sbW, 100.5, y, -67.75, 2.0, 0);
      emitOverbedTable(sbW, 65.4, y, -85.6);
      emitOverbedTable(sbW, 70.0, y, -85.6);
      emitOverbedTable(sbW, 75.9, y, -87.2);
      emitOverbedTable(sbW, 81.5, y, -87.2);
      emitOverbedTable(sbW, 67.3, y, -65.9);
      emitOverbedTable(sbW, 101.3, y, -65.9);
      emitCrashCart(sbW, cols, 81.6, y, -66.2);
      emitComputerOnWheels(sbW, cols, 75.6, y, -66.2, 0);
      emitChairAndStool(sbW, 77.6, y, -65.0, 0, M.sageWallMat, false);
      emitChairAndStool(sbW, 79.4, y, -65.0, 0, M.sageWallMat, false);
      emitChairAndStool(sbW, 88.2, y, -66.1, 0, M.darkSlateMat, false);
      emitChairAndStool(sbW, 92.2, y, -66.1, 0, M.darkSlateMat, false);
      [94.4, 96.0].forEach(function (px) {
        emitChairAndStool(sbW, px, y, -84.2, Math.PI, M.oakMat, false);
        emitChairAndStool(sbW, px, y, -86.2, 0, M.oakMat, false);
      });
      sbW.flush();

      kit.mergeStaticGroup(staticGrp);
      return { group: grp, colliders: cols, walls: walls };
    }

    // -----------------------------------------------------------
    // 9F WOMEN'S HEALTH, MATERNITY & FERTILITY / IVF
    // -----------------------------------------------------------
    function build9F(floorDef, openNavFn) {
      const grp = new THREE.Group();
      const staticGrp = new THREE.Group();
      grp.add(staticGrp);
      const cols = [];
      const y = floorDef.y;

      const walls = addBaseShell(grp, staticGrp, cols, floorDef, openNavFn, { floorMat: M.oakFloorMat });

      buildCorridorRooms(staticGrp, cols, y, M.ivoryWallMat, [
        { cx: 67.5, x1: 74.0, en: 'FERTILITY · IVF & EMBRYOLOGY LAB', kr: '난임센터 · 배아배양실', bg: '#5a3846', acc: '#ffd2e4', headMat: M.pastelPinkMat },
        { cx: 82.5, x1: 91.5, en: 'POSTPARTUM MATERNITY SUITES', kr: '모자동실 · 산후회복병동', bg: '#5a3846', acc: '#ffd2e4', headMat: M.oakMat },
        { cx: 101.2, doorX: 104.2, doorW: 2.2, en: 'LACTATION & BREAST HEALTH CLINIC', kr: '모유수유 · 유방건강센터', bg: '#523447', acc: '#ffd2e4', headMat: M.pastelPinkMat },
      ], [
        { cx: 67.5, x1: 75.0, en: 'LABOUR, DELIVERY & C-SECTION OR', kr: '가족분만실 · 제왕절개수술실', bg: '#5a3846', acc: '#ffd2e4', headMat: M.surgicalBlueMat },
        { cx: 81.5, x1: 89.5, en: 'PRENATAL ULTRASOUND & OB-GYN', kr: '산전초음파 · 산부인과외래', bg: '#4f3548', acc: '#ffe0ee', headMat: M.oakMat },
        { cx: 100.5, doorX: 95.5, doorW: 2.4, en: 'NEWBORN NURSERY & NICU VIEWING', kr: '신생아실 · 신생아집중치료', bg: '#4f3548', acc: '#ffe0ee', headMat: M.pastelPinkMat },
      ], 2.85);

      const ivfLab = buildLabBench();
      ivfLab.position.set(67.5, y, -85.0);
      grp.add(ivfLab);
      addColBox(cols, 67.5, -85.0, 2.3, 0.9);

      const ldr = buildOperatingTheatre('DELIVERY & C-SECTION', '분만 · 제왕절개');
      ldr.position.set(67.5, y, -66.5);
      grp.add(ldr);
      tagInteractable(ldr, 'sr_9f_ldr_bed');
      addColBox(cols, 67.5, -66.5, 2.2, 1.8);
      registerSpot({
        id: 'sr_9f_ldr_bed', title: '9F Labour, Delivery & C-Section Suite', floor: 0, category: 'town', x: 67.5, y: y, z: -66.5, radius: 4.0,
        actions: [
          {
            id: '9f_ldr_deliver', label: 'Assist Active Labour & Delivery on 9F (Animated)', hint: 'Coach contractions & deliver healthy newborn (+Career XP)',
            pose: 'deliver_baby', careerTask: 'maternity_tour',
            anchor: { x: 67.5, y: y, z: -64.9, yaw: Math.PI, floorY: y, exitX: 67.5, exitZ: -63.5, exitYaw: 0 },
            rates: { composure: 14, fun: 12 }, statusText: 'Delivering baby inside 9F Maternity Delivery Suite...',
          },
          {
            id: '9f_ldr_rest', label: 'Lie on 9F Delivery Bed (Expectant Mother)', hint: 'Recline gently with fetal monitoring', pose: 'labor_breathe',
            anchor: { x: 67.5, y: y + 0.95, z: -66.25, yaw: 0, rigOffsetY: -0.012, floorY: y, exitX: 68.9, exitZ: -65.2, exitYaw: 0 },
            rates: { energy: 12, composure: 10 }, statusText: 'Resting inside 9F Family Delivery Suite...',
          },
        ],
      });

      [80.5, 86.0].forEach(function (mx, mIdx) {
        const mb = buildKoreanBed({ vip: true });
        mb.position.set(mx, y, -85.0);
        grp.add(mb);
        const ppId = 'sr_9f_postpartum_' + (mIdx + 1);
        tagInteractable(mb, ppId);
        addColBox(cols, mx, -85.0, 2.2, 2.2);
        registerSpot({
          id: ppId, title: '9F VIP Postpartum Maternity Suite 0' + (mIdx + 1), floor: 0, category: 'town', x: mx, y: y, z: -85.0, radius: 3.4,
          actions: [
            {
              id: ppId + '_rest', label: 'Rest in Maternity Suite Bed 0' + (mIdx + 1), hint: '+22 Energy/s & +14 Poise/s', pose: 'sleep',
              anchor: { x: mx, y: y + 0.60, z: -84.2, yaw: 0, rigOffsetY: -0.015, floorY: y, exitX: mx + 1.25, exitZ: -83.4, exitYaw: 0 },
              rates: { energy: 22, composure: 14 }, statusText: 'Recovering in 9F Postpartum Maternity Suite 0' + (mIdx + 1) + '...',
            },
            {
              id: ppId + '_care', label: 'Check Maternal Vitals & Feed Newborn (Animated)', hint: 'Postpartum obstetric care & swaddled baby (+Career XP)', pose: 'give_meds', careerTask: 'maternity_tour',
              anchor: { x: mx + 0.95, y: y, z: -84.65, yaw: -Math.PI * 0.5, floorY: y, exitX: mx + 1.35, exitZ: -83.4, exitYaw: 0 },
              rates: { composure: 12, fun: 8 }, statusText: 'Caring for mother & newborn in 9F Maternity Suite...',
            },
          ],
        });
      });

      const preDesk = buildConsultDesk();
      preDesk.position.set(81.5, y, -66.0);
      grp.add(preDesk);
      addColBox(cols, 81.5, -66.0, 1.7, 0.9);
      addLoungeSofaGroup(staticGrp, cols, 101.2, y, -85.0, M.creamFabricMat);

      // Richly Equipped 9F Nursery Bassinets with Rounded Acrylic Dome Hoods + Clickable Tags
      [-64.5, -67.5, -70.5].forEach(function (nz, nIdx) {
        const crib = new THREE.Group();
        crib.position.set(101.0, y, nz);
        addM(crib, unitBox, M.ivoryMat, 0.95, 0.72, 0.65, 0, 0.36, 0);
        const tubMesh = new THREE.Mesh(keepGeo(new THREE.CapsuleGeometry(0.24, 0.42, 4, 8)), M.clearObsGlassMat);
        tubMesh.rotation.z = Math.PI * 0.5;
        tubMesh.scale.set(0.65, 1.0, 0.96);
        tubMesh.position.set(0, 0.82, 0);
        const domeMesh = new THREE.Mesh(keepGeo(new THREE.SphereGeometry(0.42, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.46)), M.clearObsGlassMat);
        domeMesh.scale.set(1.04, 0.62, 0.74);
        domeMesh.position.set(0, 0.88, 0);
        crib.add(tubMesh, domeMesh);
        grp.add(crib);
        const nurId = 'sr_9f_nursery_' + (nIdx + 1);
        tagInteractable(crib, nurId);
        addColBox(cols, 101.0, nz, 1.05, 0.75);
        registerSpot({
          id: nurId, title: '9F NICU Warm Bassinet 0' + (nIdx + 1), floor: 0, category: 'town', x: 101.0, y: y, z: nz, radius: 3.0,
          actions: [
            {
              id: nurId + '_tend', label: 'Cradle & Soothe Swaddled Baby 0' + (nIdx + 1), hint: 'Hold newborn & bond (+16 Poise & Fun)', pose: 'tend_baby', careerTask: 'maternity_tour',
              anchor: { x: 99.6, y: y, z: nz, yaw: Math.PI * 0.5, floorY: y, exitX: 98.4, exitZ: nz, exitYaw: -Math.PI * 0.5 },
              rates: { composure: 16, fun: 16 }, statusText: 'Cradling & soothing newborn at Nursery Bassinet 0' + (nIdx + 1) + '...',
            },
            {
              id: nurId + '_feed', label: 'Bottle-Feed Swaddled Newborn (Animated)', hint: 'Gentle nursery feeding (+Career XP)', pose: 'feed_baby', careerTask: 'maternity_tour',
              anchor: { x: 99.6, y: y, z: nz, yaw: Math.PI * 0.5, floorY: y, exitX: 98.4, exitZ: nz, exitYaw: -Math.PI * 0.5 },
              rates: { composure: 16, fun: 16 }, statusText: 'Bottle-feeding newborn gently on 9F...',
            },
          ],
        });
      });

      registerSpot({
        id: 'sr_9f_maternity', title: '9F Women’s Health, Maternity & Ultrasound Centre', floor: 0, category: 'town', x: 81.5, y: y, z: -66.0, radius: 4.5,
        actions: [
          {
            id: '9f_ultrasound_exam', label: 'Perform Prenatal Ultrasound & OB Check (Animated)', hint: 'Scan obstetric ultrasound & care notes (+Career XP)',
            pose: 'work_examine',
            careerTask: 'maternity_tour',
            anchor: { x: 84.8, y: y, z: -64.8, yaw: Math.PI, floorY: y, exitX: 84.8, exitZ: -66.8, exitYaw: 0 },
            rates: { composure: 10, fun: 8 },
            statusText: 'Conducting Prenatal Ultrasound & OB-GYN consultation on 9F...',
          },
          {
            id: '9f_tour', label: 'Visit Maternity Suites, IVF Lab & Newborn Nursery', hint: '+25 Poise, +18 Fun & Royal Patronage Clout (+2)', instant: true,
            careerTask: 'maternity_tour',
            onInstant: function (actCtx) {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 25, fun: 18 });
              recordDispatchGossip(actCtx, 'Sweetest royal visit: Princess tours Newborn Nursery & Maternal Care Floor at Seoul Royal Medical Centre!', 2, 0);
              actCtx.toast('Toured 9F Maternity, IVF Embryology Lab & Newborn Nursery! (+2 Clout)');
            },
          },
        ],
      });

      registerSpot({
        id: 'sr_9f_nicu', title: '9F Newborn Nursery & NICU Viewing Gallery', floor: 0, category: 'town', x: 99.2, y: y, z: -67.5, radius: 4.2,
        actions: [
          {
            id: '9f_nicu_check', label: 'Monitor NICU Incubators & Newborn Vitals (Animated)', hint: 'Inspect radiant warmers & phototherapy bays (+45 Career XP)',
            pose: 'work_examine',
            careerTask: 'maternity_tour',
            anchor: { x: 99.6, y: y, z: -67.5, yaw: Math.PI * 0.5, floorY: y, exitX: 98.0, exitZ: -67.5, exitYaw: -Math.PI * 0.5 },
            rates: { composure: 12, fun: 10 },
            statusText: 'Checking NICU bassinets & phototherapy incubators on 9F...',
          },
          {
            id: '9f_tend_newborn', label: 'Cradle & Soothe Swaddled Newborn (Animated)',
            hint: 'Hold swaddled baby gently inside 9F Nursery (+16 Poise & Fun)',
            pose: 'tend_baby',
            careerTask: 'maternity_tour',
            anchor: { x: 99.6, y: y, z: -68.4, yaw: Math.PI * 0.5, floorY: y, exitX: 98.0, exitZ: -67.5, exitYaw: -Math.PI * 0.5 },
            rates: { composure: 16, fun: 16 },
            statusText: 'Gently cradling & soothing a swaddled newborn in 9F Nursery...',
          },
          {
            id: '9f_carry_newborn', label: 'Hold Swaddled Newborn While Walking Floor',
            hint: 'Carry baby bundle gently across Maternity Lounge',
            instant: true, careerTask: 'maternity_tour',
            onInstant: function () {
              if (window.CrownCommands && typeof window.CrownCommands.carryMedicalItem === 'function') {
                window.CrownCommands.carryMedicalItem('babyBundle', 'Swaddled Newborn Baby');
              }
            },
          },
          {
            id: '9f_ivf_lab', label: 'Inspect IVF Embryology Clean Bench (Animated)', hint: 'Micro-lab fertility inspection (+Career XP)',
            pose: 'work_operate',
            careerTask: 'genomics_lab',
            anchor: { x: 67.5, y: y, z: -83.8, yaw: Math.PI, floorY: y, exitX: 67.5, exitZ: -82.4, exitYaw: 0 },
            rates: { composure: 10, fun: 6 },
            statusText: 'Observing 9F IVF Embryology Lab clean bench...',
          },
        ],
      });

      // Stock 9F Embryology IVF Dishes, Newborn Swaddles, Rugs, Rocking Chairs & Milk Warmers
      const sb9 = createStockBatcher(grp);
      sb9.box(M.pastelPinkMat, 101.2, y + 0.003, -85.0, 5.2, 0.016, 4.8);
      sb9.box(M.pastelPinkMat, 83.2, y + 0.003, -85.0, 7.6, 0.016, 4.6);
      [-0.35, 0.0, 0.35].forEach(function (ox) {
        sb9.cyl(M.pastelSkyMat, 67.5 + ox, y + 0.96, -84.78, 0.12, 0.04, 0.12);
        sb9.cyl(SM.foil, 67.5 + ox, y + 1.06, -85.22, 0.10, 0.24, 0.10);
      });
      [-64.5, -67.5, -70.5].forEach(function (nz, ni) {
        sb9.box(ni % 2 === 0 ? M.pastelPinkMat : M.pastelSkyMat, 100.78, y + 0.78, nz, 0.24, 0.10, 0.26);
        sb9.cyl(M.porcelainMat, 101.24, y + 0.80, nz - 0.12, 0.12, 0.16, 0.12);
        sb9.cyl(M.pastelSkyMat, 101.24, y + 0.80, nz + 0.14, 0.07, 0.16, 0.07);
      });
      sb9.cyl(M.pastelSkyMat, 81.9, y + 0.88, -66.0, 0.08, 0.18, 0.08);
      emitBabyWarmer(sb9, cols, 70.8, y, -66.5);
      emitUltrasoundCart(sb9, cols, 83.8, y, -66.0);
      emitChairAndStool(sb9, 81.5, y, -67.0, 0, M.sageWallMat, false);
      emitChairAndStool(sb9, 81.5, y, -64.8, Math.PI, M.creamFabricMat, false);
      sb9.box(M.ivoryMat, 86.2, y + 0.28, -64.0, 1.85, 0.44, 0.78);
      sb9.box(M.pastelPinkMat, 86.2, y + 0.56, -64.0, 1.80, 0.14, 0.74);
      addColBox(cols, 86.2, -64.0, 1.95, 0.88);
      [80.5, 86.0].forEach(function (mx) {
        emitBedHeadUnit(sb9, mx, y, -87.4, 2.0, 0);
        emitOverbedTable(sb9, mx + 1.15, y, -84.6);
      });
      emitBabyWarmer(sb9, cols, 78.1, y, -85.0);
      emitBabyWarmer(sb9, cols, 83.5, y, -85.0);
      emitChairAndStool(sb9, 78.1, y, -83.4, Math.PI, M.pastelPinkMat, false);
      emitChairAndStool(sb9, 83.5, y, -83.4, Math.PI, M.pastelPinkMat, false);
      emitBiosafetyCabinet(sb9, cols, 71.0, y, -89.4, false);
      emitChairAndStool(sb9, 66.8, y, -84.0, Math.PI, M.sageWallMat, true);
      emitChairAndStool(sb9, 68.2, y, -84.0, Math.PI, M.sageWallMat, true);
      // Lactation breast milk prep bar, mint birthing ball, Fetal CTG telemetry cart & curved nursing gliders
      const birthBall = new THREE.Mesh(keepGeo(new THREE.SphereGeometry(0.32, 16, 12)), M.pastelMintMat);
      birthBall.position.set(70.8, y + 0.32, -64.4);
      grp.add(birthBall);
      // Fetal CTG Cardiotocograph Monitor beside LDR bed
      addM(staticGrp, unitBox, M.ivoryMat, 0.44, 0.94, 0.40, 69.2, y + 0.47, -67.5);
      addM(staticGrp, unitBox, M.darkMetalMat, 0.38, 0.26, 0.05, 69.2, y + 1.08, -67.5);
      addM(staticGrp, keepGeo(new THREE.PlaneGeometry(0.32, 0.20)), M.ecgScreenMat, 1, 1, 1, 69.2, y + 1.08, -67.47);
      sb9.box(M.oakMat, 101.2, y + 0.45, -89.6, 2.6, 0.90, 0.65);
      sb9.cyl(M.porcelainMat, 100.6, y + 1.02, -89.6, 0.18, 0.22, 0.18);
      sb9.cyl(M.pastelPinkMat, 101.3, y + 1.00, -89.6, 0.14, 0.18, 0.14);
      addColBox(cols, 101.2, -89.6, 2.7, 0.75);
      emitComputerOnWheels(sb9, cols, 98.4, y, -66.5, Math.PI * 0.5);
      [-64.5, -67.5, -70.5].forEach(function (nz) {
        sb9.box(M.chromeMat, 101.0, y + 1.32, nz, 0.74, 0.08, 0.24);
        sb9.box(M.coolGlowMat, 101.0, y + 1.27, nz, 0.66, 0.03, 0.18);
      });
      sb9.flush();

      kit.mergeStaticGroup(staticGrp);
      return { group: grp, colliders: cols, walls: walls };
    }

    // -----------------------------------------------------------
    // 10F CHILDREN'S HOSPITAL FLOOR
    // -----------------------------------------------------------
    function build10F(floorDef, openNavFn) {
      const grp = new THREE.Group();
      const staticGrp = new THREE.Group();
      grp.add(staticGrp);
      const cols = [];
      const y = floorDef.y;

      const walls = addBaseShell(grp, staticGrp, cols, floorDef, openNavFn, { floorMat: M.oakFloorMat });

      buildCorridorRooms(staticGrp, cols, y, M.ivoryWallMat, [
        { cx: 67.5, x1: 74.0, en: 'CHILD DEV · SPEECH · SENSORY', kr: '소아발달 · 언어 · 감각통합실', bg: '#2d5c4e', acc: '#c9ffe6', headMat: M.pastelMintMat },
        { cx: 83.0, x1: 91.5, en: 'CHILDREN’S PLAYROOM & LIBRARY', kr: '어린이 놀이방 · 동화도서관', bg: '#295770', acc: '#c4f0ff', headMat: M.pastelSkyMat },
        { cx: 101.2, doorX: 104.2, doorW: 2.2, en: 'PARENT LOUNGE & NURSING ROOM', kr: '보호자 라운지 · 수유실', bg: '#4e4234', acc: '#ffe5ba', headMat: M.pastelMintMat },
      ], [
        { cx: 67.0, x1: 72.5, en: 'PAEDIATRIC WARDS & PICU 1001', kr: '소아입원병실 · 소아중환자실', bg: '#295770', acc: '#c4f0ff', headMat: M.pastelSkyMat },
        { cx: 77.5, x1: 83.5, en: 'PAED ONCOLOGY & NEURO 1002', kr: '소아혈액종양 · 소아신경', bg: '#295770', acc: '#c4f0ff', headMat: M.pastelSkyMat },
        { cx: 87.8, x1: 94.5, en: 'PAEDIATRIC NURSING STATION', kr: '어린이병원 간호스테이션', bg: '#2d5c4e', acc: '#c9ffe6', headMat: M.sageWallMat },
        { cx: 100.5, doorX: 96.0, doorW: 2.2, en: 'PAEDIATRIC ER & ISOLATION', kr: '소아응급 · 무균병실', bg: '#3e4c5c', acc: '#d4f6ff', headMat: M.pastelSkyMat },
      ], 2.85);

      // Playroom Carpet, Round Table & Story Bookcase
      addM(staticGrp, keepGeo(new THREE.CylinderGeometry(3.2, 3.2, 0.006, 24)), M.pastelSkyMat, 1, 1, 1, 83.0, y + 0.003, -84.5);
      addM(staticGrp, unitBox, M.oakMat, 2.2, 0.54, 1.1, 83.0, y + 0.27, -84.5);
      addM(staticGrp, unitBox, M.pastelMintMat, 2.6, 1.55, 0.55, 83.0, y + 0.775, -89.2);
      addColBox(cols, 83.0, -84.5, 2.3, 1.2);
      addColBox(cols, 83.0, -89.2, 2.7, 0.65);

      [67.0, 77.5, 100.5].forEach(function (px) {
        const pb = buildKoreanBed({ paed: true });
        pb.position.set(px, y, -66.2);
        grp.add(pb);
        addColBox(cols, px, -66.2, 2.2, 2.2);
      });
      const devDesk = buildConsultDesk();
      devDesk.position.set(67.5, y, -85.0);
      grp.add(devDesk);
      addColBox(cols, 67.5, -85.0, 1.6, 0.9);
      addNursingHub(grp, staticGrp, cols, 89.0, y, -66.2, null, null, M.sageWallMat);
      addLoungeSofaGroup(staticGrp, cols, 101.2, y, -85.0, M.creamFabricMat);

      registerSpot({
        id: 'sr_10f_paeds', title: '10F Children’s Playroom & Storytelling Library', floor: 0, category: 'town', x: 83.0, y: y, z: -82.8, radius: 4.8,
        actions: [
          {
            id: '10f_read_story', label: 'Sit & Read Storybooks to Paediatric Patients (Animated)', hint: 'Human reading animation · +20 Fun/s & +14 Poise/s (+45 Career XP)',
            pose: 'sit_read',
            careerTask: 'paed_charity',
            anchor: { x: 83.0, y: y, z: -83.5, yaw: Math.PI, rigOffsetY: -0.44, floorY: y, exitX: 83.0, exitZ: -81.8, exitYaw: 0 },
            rates: { fun: 20, composure: 14 },
            statusText: 'Reading picture storybooks in the 10F Children’s Playroom...',
          },
          {
            id: '10f_play_visit', label: 'Gift Plush Toys & Sponsor Playroom (+30 Fun, +3 Clout)', hint: '+30 Fun, +20 Poise & +3 Clout', instant: true,
            careerTask: 'paed_charity',
            onInstant: function (actCtx) {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 30, composure: 20 });
              recordDispatchGossip(actCtx, 'Beloved Princess spotted reading storybooks in the 10F Children’s Playroom!', 3, 0);
              actCtx.toast('Children cheered during story hour! (+30 Fun, +3 Clout)');
            },
          },
        ],
      });

      registerSpot({
        id: 'sr_10f_nurse_hub', title: '10F Paediatric Nursing Station', floor: 0, category: 'town', x: 89.0, y: y, z: -68.2, radius: 3.8,
        actions: [
          {
            id: '10f_nurse_chart', label: 'Update Paediatric Care & NICU Charts (Animated)', hint: 'Paediatric nursing telemetry (+Career XP)',
            pose: 'work_station',
            careerTask: 'ward_care',
            anchor: { x: 89.0, y: y, z: -67.3, yaw: 0, floorY: y, exitX: 89.0, exitZ: -69.2, exitYaw: Math.PI },
            rates: { composure: 10, fun: 8 },
            statusText: 'Updating paediatric care charts at the 10F Nurses Hub...',
          },
        ],
      });

      // Stock 10F Children's Playroom Toy Blocks, Storybooks, Plushies, Rugs & Nurse Props
      const sb10 = createStockBatcher(grp);
      sb10.box(M.pastelMintMat, 101.2, y + 0.003, -85.0, 5.2, 0.016, 4.8);
      [82.3, 82.7, 83.1, 83.5].forEach(function (tx, ti) {
        sb10.box([SM.banana, SM.coral, M.pastelSkyMat, SM.lavender][ti], tx, y + 0.62, -84.45, 0.16, 0.16, 0.16, 0, 0.3, 0);
        sb10.sph([SM.berry, SM.teaGreen, SM.amber, M.pastelPinkMat][ti], tx, y + 0.64, -84.72, 0.16, 0.16, 0.16);
      });
      for (let sx = 82.0; sx <= 84.0; sx += 0.22) {
        sb10.box([SM.coral, SM.banana, M.pastelSkyMat, SM.teaGreen][Math.round(sx * 5) % 4], sx, y + 1.69, -89.2, 0.14, 0.26, 0.32);
      }
      sb10.sph(SM.amber, 82.3, y + 1.70, -89.08, 0.24, 0.24, 0.24);
      sb10.sph(M.pastelPinkMat, 83.7, y + 1.70, -89.08, 0.24, 0.24, 0.24);
      sb10.box(M.pastelSkyMat, 67.8, y + 0.83, -85.0, 0.28, 0.08, 0.22);
      [67.0, 77.5, 100.5].forEach(function (px) {
        emitBedHeadUnit(sb10, px, y, -68.4, 1.9, 0);
        emitOverbedTable(sb10, px + 0.85, y, -66.0);
        emitChairAndStool(sb10, px - 1.25, y, -66.2, Math.PI * 0.5, M.pastelSkyMat, false);
      });
      sb10.box(M.pastelMintMat, 64.6, y + 0.06, -85.0, 1.6, 0.10, 2.2);
      sb10.box(SM.banana, 64.6, y + 0.28, -85.5, 0.48, 0.36, 0.48);
      sb10.box(SM.coral, 64.6, y + 0.24, -84.5, 0.42, 0.28, 0.42);
      emitChairAndStool(sb10, 67.5, y, -86.0, 0, M.pastelMintMat, false);
      emitChairAndStool(sb10, 67.5, y, -83.8, Math.PI, M.pastelSkyMat, true);
      [81.6, 84.4].forEach(function (cx) {
        emitChairAndStool(sb10, cx, y, -84.5, cx < 83 ? Math.PI * 0.5 : -Math.PI * 0.5, M.pastelSkyMat, false);
      });
      [-83.5, -85.5].forEach(function (cz) {
        emitChairAndStool(sb10, 83.0, y, cz, cz < -84.5 ? 0 : Math.PI, M.pastelMintMat, false);
      });
      emitComputerOnWheels(sb10, cols, 86.2, y, -66.2, Math.PI * 0.5);
      emitChairAndStool(sb10, 89.0, y, -65.2, Math.PI, M.sageWallMat, false);
      sb10.box(M.oakMat, 101.2, y + 0.45, -89.8, 2.4, 0.90, 0.65);
      sb10.cyl(M.porcelainMat, 100.6, y + 1.02, -89.8, 0.22, 0.24, 0.22);
      sb10.cyl(M.pastelPinkMat, 101.6, y + 1.02, -89.8, 0.18, 0.22, 0.18);
      addColBox(cols, 101.2, -89.8, 2.5, 0.75);
      sb10.flush();

      kit.mergeStaticGroup(staticGrp);
      return { group: grp, colliders: cols, walls: walls };
    }

    // -----------------------------------------------------------
    // 11F ONCOLOGY, RADIATION LINAC & DIALYSIS CENTRE
    // -----------------------------------------------------------
    function build11F(floorDef, openNavFn) {
      const grp = new THREE.Group();
      const staticGrp = new THREE.Group();
      grp.add(staticGrp);
      const cols = [];
      const y = floorDef.y;

      const walls = addBaseShell(grp, staticGrp, cols, floorDef, openNavFn, { floorMat: M.clinicalFloorMat });

      buildCorridorRooms(staticGrp, cols, y, M.mriShieldMat, [
        { cx: 67.5, x1: 74.0, en: 'ONCOLOGY PHARMACY & MIXING', kr: '항암조제 무균약국', bg: '#214a42', headMat: M.sageWallMat },
        { cx: 82.0, x1: 91.5, en: 'CHEMOTHERAPY INFUSION LOUNGE', kr: '항암주사센터 · 면역치료', bg: '#2a4654', headMat: M.medicalBlueMat },
        { cx: 101.2, doorX: 104.2, doorW: 2.2, en: 'RO WATER TREATMENT & SUPPLY', kr: '역삼투 정수처리실', bg: '#1d4c49', headMat: M.chromeMat },
      ], [
        { cx: 67.5, x1: 75.5, en: 'RADIATION LINAC VAULT & CONTROL', kr: '방사선종양 선형가속기실', bg: '#2f3246', headMat: M.darkSlateMat },
        { cx: 83.5, x1: 93.0, en: 'PALLIATIVE & ONCO CONSULTATION', kr: '종양외래 · 완화의료상담', bg: '#3e3545', headMat: M.oakMat },
        { cx: 100.5, doorX: 95.5, doorW: 2.4, en: 'HAEMODIALYSIS TREATMENT WARD', kr: '인공신장실 · 혈액투석센터', bg: '#1d4c49', headMat: M.medicalBlueMat },
      ], 2.95);

      const linac = buildLinacMachine();
      linac.position.set(67.2, y, -66.5);
      grp.add(linac);
      addColBox(cols, 67.2, -66.5, 2.0, 3.0);

      [77.0, 81.5, 86.0].forEach(function (cx) {
        const bay = buildDialysisBay();
        bay.position.set(cx, y, -85.0);
        grp.add(bay);
        addColBox(cols, cx, -85.0, 1.6, 1.5);
      });

      const oncoPharm = buildLabBench();
      oncoPharm.position.set(67.5, y, -85.5);
      grp.add(oncoPharm);
      addColBox(cols, 67.5, -85.5, 2.3, 0.9);

      const palDesk = buildConsultDesk();
      palDesk.position.set(83.5, y, -66.0);
      grp.add(palDesk);
      addColBox(cols, 83.5, -66.0, 1.7, 0.9);

      [-64.5, -68.5].forEach(function (dz) {
        const db = buildDialysisBay();
        db.position.set(100.5, y, dz);
        db.rotation.y = -Math.PI * 0.5;
        grp.add(db);
        addColBox(cols, 100.5, dz, 1.6, 1.5);
      });
      // RO Water Tanks
      addM(staticGrp, unitCyl, M.chromeMat, 1.2, 2.2, 1.2, 101.2, y + 1.1, -86.0);
      addColBox(cols, 101.2, -86.0, 1.4, 1.4);

      registerSpot({
        id: 'sr_11f_onco_pharm', title: '11F Oncology Pharmacy & Sterile Mixing Suite', floor: 0, category: 'town', x: 67.5, y: y, z: -83.8, radius: 3.8,
        actions: [
          {
            id: '11f_mix_onco', label: 'Compound Oncology Infusion under Hood (Animated)', hint: 'Sterile clean-bench pharmacy compounding (+45 Career XP)',
            pose: 'work_operate',
            careerTask: 'onco_mix',
            anchor: { x: 67.5, y: y, z: -84.2, yaw: Math.PI, floorY: y, exitX: 67.5, exitZ: -82.6, exitYaw: 0 },
            rates: { composure: 10, hygiene: 8 },
            statusText: 'Compounding sterile oncology medications in 11F Pharmacy...',
          },
        ],
      });

      registerSpot({
        id: 'sr_11f_infusion', title: '11F Chemotherapy Infusion & Immunotherapy Lounge', floor: 0, category: 'town', x: 81.5, y: y, z: -83.2, radius: 4.4,
        actions: [
          {
            id: '11f_chemo_monitor', label: 'Monitor Chemo Infusion & IV Comfort (Animated)', hint: 'Check infusion pumps, warm blankets & hydration (+45 Career XP)',
            pose: 'work_examine',
            careerTask: 'chemo_dialysis',
            anchor: { x: 81.5, y: y, z: -83.6, yaw: Math.PI, floorY: y, exitX: 81.5, exitZ: -81.8, exitYaw: 0 },
            rates: { composure: 12, fun: 6 },
            statusText: 'Supervising chemotherapy & immunotherapy infusions on 11F...',
          },
          {
            id: '11f_support_care', label: 'Lead Oncology & Dialysis Precision Rounds (+₡170)', hint: '+₡170 Crowns & +18 Poise', instant: true,
            careerTask: 'chemo_dialysis',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 170;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 18 });
              actCtx.toast('11F LINAC Radiation, Infusion & Dialysis RO Water verified! (+₡170)');
            },
          },
        ],
      });

      registerSpot({
        id: 'sr_11f_linac', title: '11F Radiation LINAC Vault & Dialysis Suite', floor: 0, category: 'town', x: 72.5, y: y, z: -64.5, radius: 4.2,
        actions: [
          {
            id: '11f_linac_console', label: 'Operate Radiation LINAC Physics Console (Animated)', hint: 'Align beam telemetry & radiation shielding (+Career XP)',
            pose: 'work_station',
            careerTask: 'chemo_dialysis',
            anchor: { x: 72.8, y: y, z: -64.4, yaw: Math.PI, floorY: y, exitX: 72.8, exitZ: -63.0, exitYaw: 0 },
            rates: { composure: 10, fun: 6 },
            statusText: 'Calibrating 11F Radiation LINAC treatment beams...',
          },
        ],
      });

      // Richly Furnish 11F Rooms (Oncology Pharmacy cabinets, Chemo rugs/nurse hub/warmers, RO filter bank, LINAC QA & Palliative lounge)
      const sb11 = createStockBatcher(grp);
      // Warm woven rugs across Infusion Lounge, Palliative Office & Dialysis Ward
      sb11.box(M.creamFabricMat, 82.0, y + 0.003, -85.0, 11.4, 0.016, 6.2);
      sb11.box(M.pastelPinkMat, 83.5, y + 0.003, -66.0, 8.2, 0.016, 6.0);
      sb11.box(M.pastelMintMat, 100.2, y + 0.003, -66.5, 7.0, 0.016, 7.6);
      sb11.box(M.pastelSkyMat, 67.5, y + 0.003, -85.5, 6.4, 0.016, 5.4);
      // Oncology Pharmacy (NW): tall medicine shelf, vials, pass-through cart & sterile compounding hood
      sb11.box(M.ivoryMat, 64.6, y + 1.0, -89.6, 2.2, 2.0, 0.56);
      addColBox(cols, 64.6, -89.6, 2.3, 0.66);
      [66.9, 67.3, 67.7, 68.1].forEach(function (vx, vi) {
        sb11.cyl([SM.amberGlass, SM.lavender, M.medicalBlueMat, M.porcelainMat][vi], vx, y + 1.02, -85.22, 0.08, 0.20, 0.08);
        sb11.box(M.pastelSkyMat, vx, y + 0.97, -85.72, 0.16, 0.08, 0.22);
      });
      // Chemo Infusion Lounge: Blanket warmer cabinet, Nurse charting hub + COW, hydration refreshment cart, IV poles & privacy screens
      sb11.box(M.ivoryMat, 75.2, y + 0.92, -89.6, 1.35, 1.84, 0.56);
      sb11.box(M.wardLinenMat, 75.2, y + 1.18, -89.4, 0.92, 0.34, 0.36);
      addColBox(cols, 75.2, -89.6, 1.45, 0.66);
      sb11.box(M.oakMat, 89.0, y + 0.46, -89.4, 2.0, 0.92, 0.62);
      sb11.cyl(M.chromeMat, 88.5, y + 1.06, -89.4, 0.22, 0.24, 0.22);
      sb11.cyl(M.porcelainMat, 89.2, y + 1.00, -89.4, 0.10, 0.12, 0.10);
      addColBox(cols, 89.0, -89.4, 2.1, 0.72);
      emitComputerOnWheels(sb11, cols, 89.2, y, -83.8, -Math.PI * 0.5);
      [77.0, 81.5, 86.0].forEach(function (cx) {
        sb11.box(M.pastelMintMat, cx - 0.15, y + 0.50, -84.65, 0.34, 0.10, 0.28);
        sb11.cyl(M.porcelainMat, cx + 0.56, y + 1.36, -85.32, 0.09, 0.14, 0.09);
        sb11.cyl(M.chromeMat, cx + 0.62, y + 1.05, -85.6, 0.04, 1.9, 0.04);
        sb11.cyl(M.pastelSkyMat, cx + 0.62, y + 1.85, -85.45, 0.12, 0.22, 0.08);
        emitOverbedTable(sb11, cx + 0.65, y, -83.8);
      });
      // RO Water Treatment secondary filtration cylinders & water-lab desk
      sb11.cyl(M.medicalBlueMat, 98.5, y + 0.96, -86.0, 0.75, 1.92, 0.75);
      sb11.cyl(M.medicalBlueMat, 103.8, y + 0.96, -86.0, 0.75, 1.92, 0.75);
      addColBox(cols, 98.5, -86.0, 0.85, 0.85);
      addColBox(cols, 103.8, -86.0, 0.85, 0.85);
      sb11.box(M.chromeMat, 96.4, y + 0.45, -89.4, 2.2, 0.90, 0.65);
      addColBox(cols, 96.4, -89.4, 2.3, 0.75);
      // Haemodialysis extra supply cart & dialyzer cabinets
      [-64.5, -68.5].forEach(function (dz) {
        sb11.box(M.creamFabricMat, 100.3, y + 0.50, dz, 0.28, 0.10, 0.32);
        emitOverbedTable(sb11, 99.3, y, dz + 0.65);
      });
      sb11.box(M.ivoryMat, 103.8, y + 0.98, -62.5, 1.6, 1.96, 0.56);
      addColBox(cols, 103.8, -62.5, 1.7, 0.66);
      // Palliative consultation: family table + bookcase + chairs + couch
      sb11.box(M.medicalBlueMat, 83.8, y + 0.83, -66.0, 0.28, 0.06, 0.22);
      sb11.cyl(M.champagneMat, 83.1, y + 0.89, -66.0, 0.12, 0.20, 0.12);
      sb11.box(M.walnutMat, 78.6, y + 1.05, -62.0, 1.8, 2.1, 0.52);
      addColBox(cols, 78.6, -62.0, 1.9, 0.62);
      sb11.cyl(M.oakMat, 78.6, y + 0.37, -65.5, 1.15, 0.74, 1.15);
      addColBox(cols, 78.6, -65.5, 1.25, 1.25);
      emitChairAndStool(sb11, 77.6, y, -65.5, Math.PI * 0.5, M.creamFabricMat, false);
      emitChairAndStool(sb11, 79.6, y, -65.5, -Math.PI * 0.5, M.creamFabricMat, false);
      // LINAC console, QA cart & immobilization rack
      sb11.box(M.darkSlateMat, 72.8, y + 0.42, -65.5, 1.5, 0.84, 0.72);
      sb11.box(M.darkMetalMat, 72.5, y + 1.08, -65.7, 0.46, 0.34, 0.05);
      sb11.box(M.icuScreenMat, 72.5, y + 1.08, -65.67, 0.40, 0.28, 0.02);
      sb11.box(M.darkMetalMat, 73.1, y + 1.08, -65.7, 0.46, 0.34, 0.05);
      sb11.box(M.ecgScreenMat, 73.1, y + 1.08, -65.67, 0.40, 0.28, 0.02);
      addColBox(cols, 72.8, -65.5, 1.6, 0.85);
      emitChairAndStool(sb11, 72.4, y, -64.5, Math.PI, M.darkSlateMat, false);
      emitChairAndStool(sb11, 73.2, y, -64.5, Math.PI, M.darkSlateMat, false);
      emitBiosafetyCabinet(sb11, cols, 71.2, y, -89.4, false);
      emitChairAndStool(sb11, 66.8, y, -84.4, Math.PI, M.sageWallMat, true);
      emitChairAndStool(sb11, 68.2, y, -84.4, Math.PI, M.sageWallMat, true);
      emitChairAndStool(sb11, 83.5, y, -67.0, 0, M.oakMat, false);
      emitChairAndStool(sb11, 83.5, y, -64.8, Math.PI, M.creamFabricMat, false);
      sb11.box(M.ivoryMat, 88.5, y + 0.28, -64.2, 1.85, 0.44, 0.78);
      sb11.box(M.medicalBlueMat, 88.5, y + 0.56, -64.2, 1.80, 0.14, 0.74);
      addColBox(cols, 88.5, -64.2, 1.95, 0.88);
      sb11.box(M.chromeMat, 98.2, y + 0.06, -66.5, 0.54, 0.10, 0.54);
      sb11.cyl(M.chromeMat, 98.2, y + 0.68, -66.7, 0.06, 1.24, 0.06);
      sb11.box(M.darkMetalMat, 98.2, y + 1.32, -66.68, 0.26, 0.16, 0.08);
      addColBox(cols, 98.2, -66.5, 0.65, 0.65);
      emitCrashCart(sb11, cols, 98.2, y, -69.5);
      sb11.flush();

      kit.mergeStaticGroup(staticGrp);
      return { group: grp, colliders: cols, walls: walls };
    }

    // -----------------------------------------------------------
    // 12F HOSPITAL ADMINISTRATION & EXECUTIVE BOARDROOM
    // -----------------------------------------------------------
    function build12F(floorDef, openNavFn) {
      const grp = new THREE.Group();
      const staticGrp = new THREE.Group();
      grp.add(staticGrp);
      const cols = [];
      const y = floorDef.y;

      const walls = addBaseShell(grp, staticGrp, cols, floorDef, openNavFn, { floorMat: M.carpetFloorMat });

      buildCorridorRooms(staticGrp, cols, y, M.oakMat, [
        { cx: 67.5, x1: 74.0, en: 'PRESIDENT & CEO EXECUTIVE SUITE', kr: '의료원장 · 병원장실', bg: '#382b22', acc: '#e8c87e', headMat: M.walnutMat },
        { cx: 79.0, x1: 84.5, en: 'CMO · CNO · CFO OFFICES', kr: '진료 · 간호 · 재무부원장실', bg: '#382b22', acc: '#e8c87e', headMat: M.walnutMat },
        { cx: 88.2, x1: 91.5, en: 'HR · PAYROLL · RECRUITMENT', kr: '인사팀 · 급여 · 채용관리', bg: '#302d2a', acc: '#e8cb88', headMat: M.oakMat },
        { cx: 101.2, doorX: 104.2, doorW: 2.2, en: 'EXECUTIVE LOUNGE & RESTROOMS', kr: '임원라운지 · 귀빈휴게실', bg: '#382b22', acc: '#e8c87e', headMat: M.walnutMat },
      ], [
        { cx: 69.0, x1: 76.5, en: 'HOSPITAL EXECUTIVE BOARDROOM', kr: '병원 대회의실 · 이사회실', bg: '#382b22', acc: '#e8c87e', headMat: M.walnutMat },
        { cx: 82.0, x1: 88.5, en: 'FINANCE · LEGAL · QI & RISK', kr: '재무 · 법무 · 적정진료관리', bg: '#302d2a', acc: '#e8cb88', headMat: M.oakMat },
        { cx: 96.5, doorX: 95.5, doorW: 2.4, en: 'PR · INTL RELATIONS & IT SEC', kr: '대외협력 · 홍보 · 보안관리실', bg: '#2b3440', acc: '#a8e4ff', headMat: M.oakMat },
      ], 2.9);

      // Boardroom long walnut conference table + 10 executive chairs + display wall + credenza
      addM(staticGrp, unitBox, M.walnutMat, 6.2, 0.78, 2.2, 69.0, y + 0.39, -66.5);
      addM(staticGrp, unitBox, M.darkMetalMat, 2.8, 1.35, 0.08, 69.0, y + 1.55, -61.5);
      addM(staticGrp, keepGeo(new THREE.PlaneGeometry(2.6, 1.15)), M.icuScreenMat, 1, 1, 1, 69.0, y + 1.55, -61.56);
      [66.6, 68.2, 69.8, 71.4].forEach(function (cx) {
        [-68.0, -65.0].forEach(function (cz) {
          addM(staticGrp, unitBox, M.darkSlateMat, 0.52, 0.48, 0.52, cx, y + 0.24, cz);
          addM(staticGrp, unitBox, M.darkSlateMat, 0.52, 0.54, 0.12, cx, y + 0.72, cz + (cz < -66.5 ? -0.22 : 0.22));
        });
      });
      addM(staticGrp, unitBox, M.walnutMat, 1.8, 0.92, 0.62, 63.4, y + 0.46, -62.4);
      addColBox(cols, 69.0, -66.5, 6.6, 3.2);
      addColBox(cols, 63.4, -62.4, 1.9, 0.72);

      [
        { x: 67.5, z: -85.0, bz: -89.8 }, { x: 79.0, z: -85.0, bz: -89.8 }, { x: 88.0, z: -85.0, bz: -89.8 },
        { x: 82.0, z: -66.0, bz: -62.0 }, { x: 96.5, z: -66.0, bz: -62.0 },
      ].forEach(function (ox) {
        const d = buildConsultDesk();
        d.position.set(ox.x, y, ox.z);
        grp.add(d);
        addColBox(cols, ox.x, ox.z, 1.7, 0.9);
        addM(staticGrp, unitBox, M.walnutMat, 2.1, 2.05, 0.52, ox.x, y + 1.025, ox.bz);
        addColBox(cols, ox.x, ox.bz, 2.2, 0.62);
      });
      addLoungeSofaGroup(staticGrp, cols, 101.2, y, -85.0, M.champagneMat);
      addPlantPot(staticGrp, cols, 63.6, y, -88.8);
      addPlantPot(staticGrp, cols, 96.8, y, -88.8);

      registerSpot({
        id: 'sr_12f_exec', title: '12F Executive Boardroom & Hospital Administration', floor: 0, category: 'town', x: 69.0, y: y, z: -69.5, radius: 5.0,
        actions: [
          {
            id: '12f_board_seat', label: 'Take Executive Seat at Boardroom Table (Animated)', hint: 'Preside over boardroom or dine at conference table (+45 Career XP)',
            pose: 'sit',
            careerTask: 'board_exec',
            anchor: {
              x: 68.2, y: y, z: -68.0, yaw: 0, rigOffsetY: -0.45,
              floorY: y, exitX: 68.2, exitZ: -69.6, exitYaw: Math.PI,
              seats: [
                { x: 66.6, y: y, z: -68.0, yaw: 0, rigOffsetY: -0.45 },
                { x: 68.2, y: y, z: -68.0, yaw: 0, rigOffsetY: -0.45 },
                { x: 69.8, y: y, z: -68.0, yaw: 0, rigOffsetY: -0.45 },
                { x: 71.4, y: y, z: -68.0, yaw: 0, rigOffsetY: -0.45 },
                { x: 68.2, y: y, z: -65.0, yaw: Math.PI, rigOffsetY: -0.45 },
                { x: 69.8, y: y, z: -65.0, yaw: Math.PI, rigOffsetY: -0.45 },
              ],
            },
            rates: { composure: 16, fun: 8 },
            statusText: 'Presiding at the 12F Seoul Royal Executive Boardroom Table...',
          },
          {
            id: '12f_board_meeting', label: 'Chair Hospital Executive Board Meeting (+₡250)', hint: '+₡250 Royal Patron Fee & +4 Clout', instant: true,
            careerTask: 'board_exec',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 250;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 22 });
              recordDispatchGossip(actCtx, 'Royal Leadership: Princess chairs Seoul Royal University Medical Centre Boardroom!', 4, 0);
              actCtx.toast('Board resolution approved! Earned +₡250 Crowns & +4 Clout.');
            },
          },
        ],
      });

      // Stock 12F Executive Boardroom Dossiers, Carafes, Policy Binders, Woven Rugs & Desk Accessories
      const sb12 = createStockBatcher(grp);
      sb12.box(M.champagneMat, 69.0, y + 0.003, -66.5, 8.2, 0.016, 5.2);
      sb12.box(M.creamFabricMat, 101.2, y + 0.003, -85.0, 5.2, 0.016, 4.8);
      [66.6, 68.2, 69.8, 71.4].forEach(function (cx) {
        [-67.1, -65.9].forEach(function (cz) {
          sb12.box(M.walnutMat, cx, y + 0.81, cz, 0.32, 0.05, 0.24);
          sb12.box(M.champagneMat, cx + 0.22, y + 0.82, cz, 0.08, 0.06, 0.14);
        });
        sb12.cyl(SM.foil, cx, y + 0.90, -66.5, 0.12, 0.24, 0.12);
      });
      [
        { x: 67.5, z: -85.0, bz: -89.8 }, { x: 79.0, z: -85.0, bz: -89.8 }, { x: 88.0, z: -85.0, bz: -89.8 },
        { x: 82.0, z: -66.0, bz: -62.0 }, { x: 96.5, z: -66.0, bz: -62.0 },
      ].forEach(function (ox) {
        sb12.box(M.creamFabricMat, ox.x, y + 0.003, ox.z, 3.8, 0.016, 3.6);
        sb12.box(M.erRedMat, ox.x + 0.35, y + 0.83, ox.z, 0.28, 0.06, 0.22);
        for (let bx = ox.x - 0.7; bx <= ox.x + 0.7; bx += 0.24) {
          sb12.box(bx < ox.x ? M.walnutMat : M.emeraldMat, bx, y + 2.18, ox.bz, 0.16, 0.26, 0.30);
        }
        emitChairAndStool(sb12, ox.x, y, ox.z + (ox.z < -75 ? -1.0 : 1.0), ox.z < -75 ? 0 : Math.PI, M.walnutMat, false);
        emitChairAndStool(sb12, ox.x, y, ox.z + (ox.z < -75 ? 1.05 : -1.05), ox.z < -75 ? Math.PI : 0, M.creamFabricMat, false);
      });
      sb12.box(SM.foil, 63.4, y + 0.94, -62.4, 0.64, 0.04, 0.36);
      sb12.cyl(SM.foil, 63.25, y + 1.08, -62.4, 0.16, 0.22, 0.16);
      sb12.cyl(M.porcelainMat, 63.55, y + 1.02, -62.4, 0.10, 0.12, 0.10);
      sb12.box(M.ivoryMat, 74.9, y + 0.56, -62.5, 0.85, 1.12, 0.65);
      sb12.box(M.darkSlateMat, 74.9, y + 1.14, -62.5, 0.76, 0.10, 0.56);
      sb12.box(M.porcelainMat, 75.7, y + 0.68, -62.5, 0.36, 1.36, 0.36);
      sb12.cyl(M.waterMat, 75.7, y + 1.54, -62.5, 0.28, 0.36, 0.28);
      addColBox(cols, 75.2, -62.5, 1.4, 0.75);
      sb12.flush();

      kit.mergeStaticGroup(staticGrp);
      return { group: grp, colliders: cols, walls: walls };
    }

    // -----------------------------------------------------------
    // 13F RESEARCH LABS & ACADEMIC MEDICINE
    // -----------------------------------------------------------
    function build13F(floorDef, openNavFn) {
      const grp = new THREE.Group();
      const staticGrp = new THREE.Group();
      grp.add(staticGrp);
      const cols = [];
      const y = floorDef.y;

      const walls = addBaseShell(grp, staticGrp, cols, floorDef, openNavFn, { floorMat: M.terrazzoMat });

      buildCorridorRooms(staticGrp, cols, y, M.ivoryWallMat, [
        { cx: 67.5, x1: 74.0, en: 'GENETICS & MOLECULAR LAB', kr: '유전체 · 분자생물학연구소', bg: '#1e3a4c', acc: '#9ee6ff', headMat: M.medicalBlueMat },
        { cx: 81.5, x1: 89.5, en: 'AI MEDTECH & ROBOTICS LAB', kr: 'AI의료로봇 · 바이오공학실', bg: '#1d4456', acc: '#9ee6ff', headMat: M.darkSlateMat },
        { cx: 101.2, doorX: 104.2, doorW: 2.2, en: 'MEDICAL LIBRARY & ARCHIVES', kr: '의학학술도서관 · 열람실', bg: '#3a2d24', acc: '#f2d499', headMat: M.walnutMat },
      ], [
        { cx: 68.5, x1: 76.5, en: 'TIERED MEDICAL LECTURE HALL', kr: '대강의실 · 임상학술세미나', bg: '#382c22', acc: '#f2d499', headMat: M.oakMat },
        { cx: 82.0, x1: 88.5, en: 'CLINICAL TRIALS & ETHICS', kr: '임상시험센터 · 연구윤리심의', bg: '#25443e', acc: '#b6f2db', headMat: M.oakMat },
        { cx: 99.5, doorX: 95.5, doorW: 2.4, en: 'ACADEMIC FACULTY OFFICES', kr: '의과대학 교수연구실', bg: '#3a2d24', acc: '#f2d499', headMat: M.walnutMat },
      ], 2.9);

      [67.5, 81.5].forEach(function (rx) {
        const b = buildLabBench();
        b.position.set(rx, y, -85.0);
        grp.add(b);
        addColBox(cols, rx, -85.0, 2.3, 0.9);
      });
      // Extra Cryo-Freezer & PCR Workstation
      addM(staticGrp, unitBox, M.ivoryMat, 1.35, 2.1, 0.85, 64.2, y + 1.05, -89.4);
      addColBox(cols, 64.2, -89.4, 1.45, 0.95);
      // Tiered lecture benches + seats + Professor Lectern & Screen in Lecture Hall
      [-64.5, -67.0, -69.5].forEach(function (lz, idx) {
        addM(staticGrp, unitBox, M.oakMat, 5.2, 0.72 + idx * 0.14, 0.75, 68.5, y + 0.36 + idx * 0.07, lz);
        for (let sx = 66.4; sx <= 70.6; sx += 1.4) {
          addM(staticGrp, unitBox, M.medicalBlueMat, 0.48, 0.42, 0.46, sx, y + 0.48 + idx * 0.14, lz - 0.56);
        }
        addColBox(cols, 68.5, lz - 0.15, 5.3, 1.25);
      });
      addM(staticGrp, unitBox, M.walnutMat, 0.95, 1.15, 0.65, 68.5, y + 0.575, -62.2);
      addM(staticGrp, unitBox, M.darkMetalMat, 3.6, 1.65, 0.08, 68.5, y + 1.95, -61.35);
      addM(staticGrp, keepGeo(new THREE.PlaneGeometry(3.4, 1.45)), M.icuScreenMat, 1, 1, 1, 68.5, y + 1.95, -61.41);
      addColBox(cols, 68.5, -62.2, 1.05, 0.75);
      // Tall walnut bookstacks + study reading table & chairs in Medical Library
      [99.2, 102.5].forEach(function (bx) {
        addM(staticGrp, unitBox, M.walnutMat, 2.2, 2.35, 0.65, bx, y + 1.175, -88.2);
        [0.65, 1.25, 1.85].forEach(function (ry, rIdx) {
          addM(staticGrp, unitBox, rIdx % 2 === 0 ? M.erRedMat : M.emeraldMat, 1.85, 0.24, 0.42, bx, y + ry, -88.15);
        });
        addColBox(cols, bx, -88.2, 2.3, 0.75);
      });
      addM(staticGrp, unitBox, M.oakMat, 2.2, 0.76, 1.1, 95.8, y + 0.38, -84.2);
      addM(staticGrp, unitBox, M.warmGlowMat, 0.24, 0.32, 0.24, 95.8, y + 0.92, -84.2);
      [95.0, 96.6].forEach(function (lx) {
        addM(staticGrp, unitBox, M.sageWallMat, 0.46, 0.44, 0.46, lx, y + 0.22, -83.1);
        addM(staticGrp, unitBox, M.sageWallMat, 0.46, 0.44, 0.46, lx, y + 0.22, -85.3);
      });
      addColBox(cols, 95.8, -84.2, 2.3, 2.2);
      const facDesk = buildConsultDesk();
      facDesk.position.set(99.5, y, -66.0);
      grp.add(facDesk);
      addColBox(cols, 99.5, -66.0, 1.7, 0.9);
      const trialsDesk = buildConsultDesk();
      trialsDesk.position.set(82.0, y, -66.0);
      grp.add(trialsDesk);
      addColBox(cols, 82.0, -66.0, 1.7, 0.9);

      registerSpot({
        id: 'sr_13f_research', title: '13F Genomics & AI Robotics Research Labs', floor: 0, category: 'town', x: 81.5, y: y, z: -83.4, radius: 4.8,
        actions: [
          {
            id: '13f_wet_lab', label: 'Run Genomics Sequencing & Robotics Bench (Animated)', hint: 'Operate biomedical pipettes & AI console (+45 Career XP)',
            pose: 'work_operate',
            careerTask: 'genomics_lab',
            anchor: { x: 81.5, y: y, z: -83.9, yaw: Math.PI, floorY: y, exitX: 81.5, exitZ: -82.2, exitYaw: 0 },
            rates: { composure: 12, fun: 10 },
            statusText: 'Running AI MedTech & Genomics sequences on 13F...',
          },
          {
            id: '13f_grant_review', label: 'Fund Biomedical Discovery & MedTech Research (+₡190)', hint: '+₡190 Crowns, +20 Poise & +3 Clout', instant: true,
            careerTask: 'genomics_lab',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 190;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 20, fun: 12 });
              actCtx.toast('Clinical trials & biomedical breakthrough approved! (+₡190)');
            },
          },
        ],
      });

      registerSpot({
        id: 'sr_13f_lecture', title: '13F Tiered Medical Lecture Hall', floor: 0, category: 'town', x: 68.5, y: y, z: -63.4, radius: 4.4,
        actions: [
          {
            id: '13f_deliver_lecture', label: 'Teach Academic Medicine Grand Rounds (Animated)', hint: 'Lecture at walnut podium to medical fellows (+45 Career XP)',
            pose: 'work_station',
            careerTask: 'med_lecture',
            anchor: { x: 68.5, y: y, z: -62.9, yaw: Math.PI, floorY: y, exitX: 68.5, exitZ: -64.4, exitYaw: 0 },
            rates: { composure: 14, fun: 10 },
            statusText: 'Delivering Grand Rounds Medical Lecture on 13F...',
          },
        ],
      });

      registerSpot({
        id: 'sr_13f_library', title: '13F Medical Library & Study Table', floor: 0, category: 'town', x: 95.8, y: y, z: -84.2, radius: 3.6,
        actions: [
          {
            id: '13f_study_journals', label: 'Sit & Study Medical Journals at Library Table (Animated)', hint: 'Human reading animation · +14 Fun/s & +16 Poise/s (+Career XP)',
            pose: 'sit_read',
            careerTask: 'med_lecture',
            anchor: {
              x: 94.2, y: y, z: -84.2, yaw: Math.PI * 0.5, rigOffsetY: -0.44,
              floorY: y, exitX: 93.2, exitZ: -84.2, exitYaw: -Math.PI * 0.5,
              seats: [
                { x: 94.2, y: y, z: -84.2, yaw: Math.PI * 0.5, rigOffsetY: -0.44 },
                { x: 97.4, y: y, z: -84.2, yaw: -Math.PI * 0.5, rigOffsetY: -0.44 },
                { x: 95.0, y: y, z: -83.1, yaw: Math.PI, rigOffsetY: -0.44 },
                { x: 96.6, y: y, z: -83.1, yaw: Math.PI, rigOffsetY: -0.44 },
              ],
            },
            rates: { composure: 16, fun: 12 },
            statusText: 'Reading peer-reviewed journals in the 13F Medical Library...',
          },
        ],
      });

      // Stock 13F Biomedical Lab Flasks, Library Hardcover Encyclopedias, Rugs & Lecture Hall Notebooks
      const sb13 = createStockBatcher(grp);
      sb13.box(M.creamFabricMat, 99.0, y + 0.003, -85.2, 8.8, 0.016, 5.8);
      sb13.box(M.pastelSkyMat, 74.5, y + 0.003, -85.0, 12.0, 0.016, 5.2);
      [67.5, 81.5].forEach(function (rx) {
        [-0.35, 0.0, 0.35].forEach(function (ox, oi) {
          sb13.cone([M.medicalBlueMat, SM.amberGlass, SM.teaGreen][oi], rx + ox, y + 1.03, -84.72, 0.14, 0.22, 0.14);
          sb13.cyl(SM.foil, rx + ox, y + 1.02, -85.22, 0.08, 0.20, 0.08);
        });
      });
      [99.2, 102.5].forEach(function (bx) {
        [0.65, 1.25, 1.85].forEach(function (ry) {
          for (let ox = -0.78; ox <= 0.78; ox += 0.22) {
            sb13.box([M.erRedMat, M.emeraldMat, M.medicalBlueMat, SM.amber][Math.round((bx + ox) * 5) % 4], bx + ox, y + ry + 0.15, -88.08, 0.14, 0.28, 0.36);
          }
        });
      });
      sb13.box(M.erRedMat, 95.3, y + 0.79, -84.2, 0.34, 0.05, 0.26);
      sb13.box(M.medicalBlueMat, 96.3, y + 0.79, -84.2, 0.34, 0.05, 0.26);
      sb13.cyl(M.darkMetalMat, 68.5, y + 1.26, -62.2, 0.04, 0.24, 0.04);
      [-64.5, -67.0, -69.5].forEach(function (lz, idx) {
        for (let sx = 66.4; sx <= 70.6; sx += 1.4) {
          sb13.box(M.ivoryMat, sx, y + 0.75 + idx * 0.14, lz, 0.32, 0.04, 0.24);
        }
      });
      emitBiosafetyCabinet(sb13, cols, 71.2, y, -89.4, false);
      [66.8, 68.2, 80.8, 82.2].forEach(function (lx) {
        emitChairAndStool(sb13, lx, y, -83.9, Math.PI, M.medicalBlueMat, true);
      });
      sb13.box(M.darkSlateMat, 85.8, y + 0.44, -85.0, 1.2, 0.88, 0.76);
      sb13.box(M.darkMetalMat, 85.5, y + 1.12, -85.2, 0.46, 0.34, 0.05);
      sb13.box(M.icuScreenMat, 85.5, y + 1.12, -85.17, 0.40, 0.28, 0.02);
      sb13.box(M.darkMetalMat, 86.1, y + 1.12, -85.2, 0.46, 0.34, 0.05);
      sb13.box(M.ecgScreenMat, 86.1, y + 1.12, -85.17, 0.40, 0.28, 0.02);
      addColBox(cols, 85.8, -85.0, 1.3, 0.9);
      emitChairAndStool(sb13, 82.0, y, -67.0, 0, M.oakMat, false);
      emitChairAndStool(sb13, 82.0, y, -64.8, Math.PI, M.creamFabricMat, false);
      emitChairAndStool(sb13, 99.5, y, -67.0, 0, M.walnutMat, false);
      emitChairAndStool(sb13, 99.5, y, -64.8, Math.PI, M.creamFabricMat, false);
      emitChairAndStool(sb13, 94.2, y, -84.2, Math.PI * 0.5, M.sageWallMat, false);
      emitChairAndStool(sb13, 97.4, y, -84.2, -Math.PI * 0.5, M.sageWallMat, false);
      sb13.flush();

      kit.mergeStaticGroup(staticGrp);
      return { group: grp, colliders: cols, walls: walls };
    }

    // -----------------------------------------------------------
    // 14F VIP PATIENT ACCOMMODATION (WALLED LUXURY SUITES)
    // -----------------------------------------------------------
    function build14F(floorDef, openNavFn) {
      const grp = new THREE.Group();
      const staticGrp = new THREE.Group();
      grp.add(staticGrp);
      const cols = [];
      const y = floorDef.y;

      const walls = addBaseShell(grp, staticGrp, cols, floorDef, openNavFn, { floorMat: M.oakFloorMat });

      buildCorridorRooms(staticGrp, cols, y, M.walnutMat, [
        { cx: 68.5, x1: 75.5, en: 'ROYAL VIP SUITE 1402', kr: '로얄 VIP 스위트 1402', bg: '#3a2b1d', acc: '#eed289', headMat: M.walnutMat },
        { cx: 83.5, x1: 91.5, en: 'EXECUTIVE VIP SUITE 1403', kr: '이그제큐티브 스위트 1403', bg: '#3a2b1d', acc: '#eed289', headMat: M.walnutMat },
        { cx: 101.2, doorX: 104.2, doorW: 2.2, en: 'VIP CONCIERGE & PRIVATE SPA BATH', kr: 'VIP 컨시어지 · 프라이빗 스파', bg: '#3a2b1d', acc: '#eed289', headMat: M.walnutMat },
      ], [
        { cx: 69.0, x1: 77.5, en: 'PRESIDENTIAL SUITE 1401', kr: '프레지덴셜 스위트 1401', bg: '#3a2b1d', acc: '#eed289', headMat: M.walnutMat },
        { cx: 84.5, x1: 92.5, en: 'CHEF PANTRY & SECURITY LOBBY', kr: '전용셰프 팬트리 · 보안데스크', bg: '#322922', acc: '#e8cb88', headMat: M.oakMat },
        { cx: 100.5, doorX: 95.5, doorW: 2.4, en: 'DELUXE VIP SUITE 1404', kr: '디럭스 스위트 1404', bg: '#3a2b1d', acc: '#eed289', headMat: M.walnutMat },
      ], 2.95);

      const vipSuites = [
        { id: 'sr_14f_presidential', x: 67.5, z: -66.5, en: 'PRESIDENTIAL VIP SUITE 1401' },
        { id: 'sr_14f_royal', x: 67.5, z: -85.0, en: 'ROYAL VIP SUITE 1402' },
        { id: 'sr_14f_exec', x: 82.0, z: -85.0, en: 'EXECUTIVE VIP SUITE 1403' },
        { id: 'sr_14f_deluxe', x: 99.5, z: -66.5, en: 'DELUXE VIP SUITE 1404' },
      ];
      vipSuites.forEach(function (vs) {
        const vb = buildKoreanBed({ vip: true });
        vb.position.set(vs.x, y, vs.z);
        grp.add(vb);
        addColBox(cols, vs.x, vs.z, 2.2, 2.2);
        addLoungeSofaGroup(staticGrp, cols, vs.x + 3.2, y, vs.z + 0.2, M.champagneMat);
        // Walnut Wardrobe + Private Dining Table & Floral Centerpiece
        addM(staticGrp, unitBox, M.walnutMat, 1.05, 2.15, 0.58, vs.x - 2.6, y + 1.075, vs.z);
        addColBox(cols, vs.x - 2.6, vs.z, 1.15, 0.68);
        const dinZ = vs.z < -75 ? -88.8 : -62.4;
        addM(staticGrp, unitCyl, M.oakMat, 0.92, 0.74, 0.92, vs.x + 3.1, y + 0.37, dinZ);
        addM(staticGrp, unitCyl, M.champagneMat, 0.18, 0.28, 0.18, vs.x + 3.1, y + 0.88, dinZ);
        addColBox(cols, vs.x + 3.1, dinZ, 1.05, 1.05);
        tagInteractable(vb, vs.id);
        registerSpot({
          id: vs.id, title: '14F · ' + vs.en, floor: 0, category: 'town', x: vs.x, y: y, z: vs.z, radius: 3.6,
          actions: [{
            id: vs.id + '_rest', label: 'Rest in ' + vs.en, hint: '+28 Energy/s & +22 Poise/s', pose: 'sleep',
            anchor: { x: vs.x, y: y + 0.62, z: vs.z + 0.80, yaw: 0, rigOffsetY: 0.09, floorY: y, exitX: vs.x + 1.5, exitZ: vs.z + 0.8, exitYaw: 0 },
            rates: { energy: 28, composure: 22 }, statusText: 'Resting in private walnut ' + vs.en + '...',
          }],
        });
      });

      const vipDesk = buildConsultDesk();
      vipDesk.position.set(84.5, y, -66.0);
      grp.add(vipDesk);
      addColBox(cols, 84.5, -66.0, 1.7, 0.9);
      addM(staticGrp, unitBox, M.walnutMat, 3.2, 0.94, 0.68, 84.5, y + 0.47, -62.2);
      addM(staticGrp, unitBox, M.chromeMat, 0.85, 2.05, 0.75, 89.2, y + 1.025, -62.2);
      addColBox(cols, 84.5, -62.2, 3.3, 0.78);
      addColBox(cols, 89.2, -62.2, 0.95, 0.85);

      if (hCtx.placeToilet) hCtx.placeToilet(grp, cols, { id: 'sr_14f_vip_wc', title: '14F Private VIP Spa Bathroom', floor: 0, rustic: false, x: 103.5, y: y, z: -85.0, yaw: 0 });
      if (hCtx.placeShower) hCtx.placeShower(grp, cols, { id: 'sr_14f_vip_shower', title: '14F VIP Rain Shower', floor: 0, rustic: false, x: 100.8, y: y, z: -85.0, yaw: 0, exitZOffset: 1.2 });

      registerSpot({
        id: 'sr_14f_dining', title: '14F VIP Suite Private Chef Dining Table', floor: 0, category: 'town',
        x: 70.6, y: y, z: -62.4,
        bounds: { minX: 69.4, maxX: 71.8, minZ: -63.8, maxZ: -61.2 },
        radius: 2.2,
        actions: [{
          id: '14f_vip_table_sit', label: 'Sit at Presidential Suite Private Table', hint: 'Sit cleanly or dine with your carried hospital tray',
          pose: 'eat',
          anchor: {
            x: 69.85, y: y, z: -62.4, yaw: Math.PI * 0.5, rigOffsetY: -0.45,
            floorY: y, exitX: 69.85, exitZ: -64.2, exitYaw: 0,
            seats: [
              { x: 69.85, y: y, z: -62.4, yaw: Math.PI * 0.5, rigOffsetY: -0.45 },
              { x: 71.35, y: y, z: -62.4, yaw: -Math.PI * 0.5, rigOffsetY: -0.45 },
            ],
          },
          rates: { hunger: 12, energy: 6, composure: 10 },
          statusText: 'Dining in the 14F Presidential VIP Suite...',
        }],
      });

      // Stock 14F Royal VIP Suites Dining Tea Sets, Silk Robes, Plush Rugs, Fruit Bowls & Chef Pantry
      const sb14 = createStockBatcher(grp);
      vipSuites.forEach(function (vs) {
        const dinZ = vs.z < -75 ? -88.8 : -62.4;
        sb14.box(M.champagneMat, vs.x + 1.4, y + 0.003, vs.z, 7.2, 0.016, 5.2);
        sb14.cyl(M.porcelainMat, vs.x + 2.85, y + 0.80, dinZ, 0.12, 0.12, 0.12);
        sb14.cyl(M.porcelainMat, vs.x + 3.35, y + 0.80, dinZ, 0.12, 0.12, 0.12);
        sb14.sph(SM.berry, vs.x + 3.1, y + 1.06, dinZ, 0.22, 0.18, 0.22);
        sb14.box(M.vipSilkMat, vs.x - 2.6, y + 2.22, vs.z, 0.54, 0.12, 0.36);
        emitChairAndStool(sb14, vs.x + 2.35, y, dinZ, Math.PI * 0.5, M.walnutMat, false);
        emitChairAndStool(sb14, vs.x + 3.85, y, dinZ, -Math.PI * 0.5, M.walnutMat, false);
        sb14.box(M.oakMat, vs.x - 2.6, y + 0.38, vs.z + 1.15, 0.86, 0.76, 0.52);
        sb14.box(M.darkMetalMat, vs.x - 2.6, y + 0.90, vs.z + 1.15, 0.32, 0.28, 0.26);
        addColBox(cols, vs.x - 2.6, vs.z + 1.15, 0.96, 0.62);
        const tvZ = vs.z < -75 ? -90.4 : -61.2;
        sb14.box(M.darkMetalMat, vs.x, y + 1.56, tvZ, 1.45, 0.84, 0.06);
        sb14.box(M.icuScreenMat, vs.x, y + 1.56, tvZ + (vs.z < -75 ? 0.04 : -0.04), 1.35, 0.74, 0.02);
      });
      for (let px = 83.4; px <= 85.6; px += 0.44) {
        sb14.cyl(SM.teaGreen, px, y + 1.08, -62.2, 0.10, 0.28, 0.10);
        sb14.box(M.porcelainMat, px, y + 1.02, -61.98, 0.26, 0.12, 0.20);
      }
      emitChairAndStool(sb14, 84.5, y, -67.0, 0, M.walnutMat, false);
      emitChairAndStool(sb14, 84.5, y, -64.8, Math.PI, M.champagneMat, false);
      sb14.box(M.walnutMat, 104.8, y + 0.55, -88.6, 0.55, 1.10, 0.65);
      sb14.box(M.vipSilkMat, 104.8, y + 1.16, -88.6, 0.46, 0.14, 0.46);
      addColBox(cols, 104.8, -88.6, 0.65, 0.75);
      sb14.flush();

      kit.mergeStaticGroup(staticGrp);
      return { group: grp, colliders: cols, walls: walls };
    }

    // -----------------------------------------------------------
    // 15F VIP RECOVERY, WELLNESS PAVILION, HEALING GARDEN & HELIPAD
    // -----------------------------------------------------------
    function build15F(floorDef, openNavFn) {
      const grp = new THREE.Group();
      const staticGrp = new THREE.Group();
      grp.add(staticGrp);
      const cols = [];
      const y = floorDef.y;

      addFloorSlabWithStairCutout(staticGrp, y, M.terrazzoMat, true, true);
      const wallN = new THREE.Group();
      const wallS = new THREE.Group();
      const wallE = new THREE.Group();
      const wallW = new THREE.Group();
      // Solid 0.58m architectural stone parapet plinth + 0.85m safety glass balustrade + champagne cap
      addColWallX(wallN, cols, y, 0.58, B1_Z0, B1_X0, B1_X1, null, 0, M.ivoryWallMat);
      addM(wallN, unitBox, M.glassMat, B1_W - 0.4, 0.82, 0.10, B1_CX, y + 0.99, B1_Z0);
      addM(wallN, unitBox, M.champagneMat, B1_W + 0.2, 0.10, 0.28, B1_CX, y + 1.42, B1_Z0);

      addColWallX(wallS, cols, y, 0.58, B1_Z1, B1_X0, B1_X1, null, 0, M.ivoryWallMat);
      addM(wallS, unitBox, M.glassMat, B1_W - 0.4, 0.82, 0.10, B1_CX, y + 0.99, B1_Z1);
      addM(wallS, unitBox, M.champagneMat, B1_W + 0.2, 0.10, 0.28, B1_CX, y + 1.42, B1_Z1);

      addColWallZ(wallW, cols, y, 0.58, B1_X0, B1_Z0, B1_Z1, null, 0, M.ivoryWallMat);
      addM(wallW, unitBox, M.glassMat, 0.10, 0.82, B1_D - 0.4, B1_X0, y + 0.99, B1_CZ);
      addM(wallW, unitBox, M.champagneMat, 0.28, 0.10, B1_D + 0.2, B1_X0, y + 1.42, B1_CZ);

      addColWallZ(wallE, cols, y, 0.58, B1_X1, B1_Z0, B1_Z1, null, 0, M.ivoryWallMat);
      addM(wallE, unitBox, M.glassMat, 0.10, 0.82, B1_D - 0.4, B1_X1, y + 0.99, B1_CZ);
      addM(wallE, unitBox, M.champagneMat, 0.28, 0.10, B1_D + 0.2, B1_X1, y + 1.42, B1_CZ);
      grp.add(wallN, wallS, wallE, wallW);

      const elev = buildElevatorLobbyBank('15F', y, openNavFn);
      grp.add(elev);
      addColBox(cols, 94.6, -78.7, 4.4, 0.45, true);
      buildStairwellBay(floorDef, staticGrp, cols, grp, openNavFn);

      // East Half (x: 95.4..105.6, z: -90.6..-61.4): Enclosed Sky Conservatory & Wellness Spa Pavilion (split oak deck around stairwell!)
      addM(staticGrp, unitBox, M.oakFloorMat, 10.2, 0.006, STAIR_Z0 - -90.4, 100.5, y + 0.003, (-90.4 + STAIR_Z0) * 0.5);
      addM(staticGrp, unitBox, M.oakFloorMat, 10.2, 0.006, -61.6 - STAIR_Z1, 100.5, y + 0.003, (STAIR_Z1 + -61.6) * 0.5);
      addM(staticGrp, unitBox, M.oakFloorMat, STAIR_X0 - 95.4, 0.006, STAIR_Z1 - STAIR_Z0, (95.4 + STAIR_X0) * 0.5, y + 0.003, (STAIR_Z0 + STAIR_Z1) * 0.5);
      addM(staticGrp, unitBox, M.oakFloorMat, 105.6 - STAIR_X1, 0.006, STAIR_Z1 - STAIR_Z0, (STAIR_X1 + 105.6) * 0.5, y + 0.003, (STAIR_Z0 + STAIR_Z1) * 0.5);
      addColWallZ(staticGrp, cols, y, 3.05, 95.4, -73.0, -61.6, -67.0, 2.8, M.ivoryWallMat);
      addColWallZ(staticGrp, cols, y, 3.05, 95.4, -90.4, -79.2, -84.8, 2.8, M.ivoryWallMat);
      addM(staticGrp, unitBox, M.oakMat, 10.4, 0.14, 29.0, 100.5, y + 3.15, B1_CZ);
      addM(staticGrp, unitBox, M.glassMat, 6.2, 0.08, 22.0, 100.5, y + 3.24, B1_CZ);
      // Wellness Sofa Lounge (South Conservatory) + Tea Bar & Yoga Studio (North Conservatory)
      addLoungeSofaGroup(staticGrp, cols, 100.2, y, -66.5, M.vipSilkMat);
      addM(staticGrp, unitBox, M.oakMat, 3.4, 0.94, 0.72, 101.0, y + 0.47, -89.0);
      addM(staticGrp, unitBox, M.porcelainMat, 3.48, 0.06, 0.78, 101.0, y + 0.97, -89.0);
      addM(staticGrp, unitBox, M.pastelMintMat, 1.85, 0.016, 0.78, 99.6, y + 0.012, -84.2);
      addM(staticGrp, unitBox, M.pastelPinkMat, 1.85, 0.016, 0.78, 102.2, y + 0.012, -84.2);
      addPlantPot(staticGrp, cols, 96.5, y, -63.0);
      addPlantPot(staticGrp, cols, 104.2, y, -63.0);
      addPlantPot(staticGrp, cols, 96.5, y, -88.8);
      addColBox(cols, 101.0, -89.0, 3.5, 0.82);
      placeSign(staticGrp, '15F · SKY WELLNESS CONSERVATORY', '명상 · 힐링스파 · 스카이라운지', 100.2, y + 2.55, -62.4, Math.PI, '#294238', '#e6cf8e', 3.6, 0.5);

      // Center Sky Healing Garden (x: 75.5..91.5, twin raised lawn beds + central promenade + blooming shrubs + lanterns)
      [78.6, 87.4].forEach(function (gx) {
        addM(staticGrp, unitBox, M.ivoryWallMat, 4.4, 0.24, 24.4, gx, y + 0.12, -76.0);
        addM(staticGrp, unitBox, M.foliageMat, 4.0, 0.12, 24.0, gx, y + 0.24, -76.0);
      });
      addM(staticGrp, unitBox, M.oakFloorMat, 4.6, 0.006, 25.0, 83.0, y + 0.003, -76.0);
      // Central Lotus Water Fountain
      addM(staticGrp, unitCyl, M.ivoryMat, 2.5, 0.44, 2.5, 83.0, y + 0.22, -76.0);
      addM(staticGrp, unitCyl, M.waterMat, 2.1, 0.36, 2.1, 83.0, y + 0.28, -76.0);
      addColBox(cols, 83.0, -76.0, 2.6, 2.6);
      // North Healing Pergola + Benches + Blooming Cherry Shrubs
      addM(staticGrp, unitBox, M.oakMat, 4.8, 0.14, 4.2, 83.0, y + 2.75, -84.0);
      addM(staticGrp, unitBox, M.oakMat, 1.8, 0.44, 0.55, 81.3, y + 0.22, -84.0);
      addM(staticGrp, unitBox, M.oakMat, 1.8, 0.44, 0.55, 84.7, y + 0.22, -84.0);
      addColBox(cols, 81.3, -84.0, 1.9, 0.65);
      addColBox(cols, 84.7, -84.0, 1.9, 0.65);
      [[-2.1, -1.9], [2.1, -1.9], [-2.1, 1.9], [2.1, 1.9]].forEach(function (pp, pIdx) {
        addM(staticGrp, unitBox, M.oakMat, 0.18, 2.75, 0.18, 83.0 + pp[0], y + 1.375, -84.0 + pp[1]);
        addM(staticGrp, keepGeo(new THREE.DodecahedronGeometry(0.82, 1)), pIdx % 2 === 0 ? M.foliageMat : M.pastelPinkMat, 1, 1.1, 1, 83.0 + pp[0], y + 0.85, -84.0 + pp[1] + 2.8);
      });
      // Rooftop Azalea Bushes & Warm Stone Garden Lanterns along Lawn Edges
      [-88.0, -80.5, -71.5, -64.5].forEach(function (gz, gIdx) {
        [78.6, 87.4].forEach(function (lx, sIdx) {
          addM(staticGrp, keepGeo(new THREE.DodecahedronGeometry(0.68, 1)), (gIdx + sIdx) % 2 === 0 ? M.pastelPinkMat : M.foliageMat, 1.1, 0.9, 1.1, lx, y + 0.72, gz);
          addM(staticGrp, unitBox, M.ivoryMat, 0.26, 0.72, 0.26, lx + (lx < 83 ? 1.8 : -1.8), y + 0.36, gz);
          addM(staticGrp, unitBox, M.warmGlowMat, 0.20, 0.22, 0.20, lx + (lx < 83 ? 1.8 : -1.8), y + 0.82, gz);
        });
      });
      registerSpot({
        id: 'sr_15f_healing_garden', title: '15F Sky Healing Garden & Meditation Wellness', floor: 0, category: 'town', x: 83.0, y: y, z: -84.0, radius: 4.5,
        actions: [{
          id: '15f_meditate', label: 'Meditate & Rest in Rooftop Healing Garden', hint: '+24 Energy/s, +24 Poise/s & +14 Fun/s (+Career XP)', pose: 'sit',
          careerTask: 'sky_wellness',
          anchor: { x: 81.3, y: y, z: -84.0, yaw: Math.PI * 0.5, rigOffsetY: -0.44, floorY: y, exitX: 83.0, exitZ: -81.8, exitYaw: 0 },
          rates: { energy: 24, composure: 24, fun: 14 }, statusText: 'Meditating high in Seoul Royal’s Sky Healing Garden...',
        }],
      });

      registerSpot({
        id: 'sr_15f_yoga', title: '15F Sky Conservatory Yoga & Breathwork Mat', floor: 0, category: 'town', x: 100.9, y: y, z: -84.2, radius: 3.4,
        actions: [{
          id: '15f_sky_yoga', label: 'Practice Rooftop Yoga & Breathwork (Animated)', hint: '+22 Energy/s, +22 Poise/s & +16 Fun/s (+45 Career XP)',
          pose: 'workout',
          careerTask: 'sky_wellness',
          anchor: { x: 99.6, y: y, z: -84.2, yaw: Math.PI, floorY: y, exitX: 99.6, exitZ: -82.4, exitYaw: 0 },
          rates: { energy: 22, composure: 22, fun: 16 },
          statusText: 'Practicing mindfulness & sky yoga in the 15F Conservatory...',
        }],
      });

      registerSpot({
        id: 'sr_15f_sky_cafe', title: '15F Sky Wellness Matcha & Tea Bar', floor: 0, category: 'town', x: 101.0, y: y, z: -88.2, radius: 3.2,
        actions: [
          {
            id: '15f_order_matcha_bento', label: 'Buy Organic Matcha & Avocado Bento Tray (₡15)', hint: 'Receive real 3D tray · Walk with tray or sit at table (+50 Food, +20 Poise)',
            instant: true,
            careerTask: 'nutrition_cafe',
            onInstant: function (actCtx) {
              if (actCtx.orderFood) {
                actCtx.orderFood({
                  id: '15f_matcha_bento',
                  name: 'Matcha Bento & Ceremonial Green Tea',
                  cost: 15,
                  nutrition: 50,
                  fun: 20,
                  plateHex: 0x4ca66d,
                  soupHex: 0x16a34a,
                  drinkHex: 0x15803d,
                  careerTask: 'nutrition_cafe',
                }, actCtx);
              }
            },
          },
          {
            id: '15f_order_matcha_sit', label: 'Buy Ceremonial Tea Tray & Sit at Sky Bar Now (₡15)', hint: 'Pick up tray and sit at the conservatory barstool to eat bite-by-bite',
            instant: true,
            careerTask: 'nutrition_cafe',
            onInstant: function (actCtx) {
              if (actCtx.orderFood) {
                actCtx.orderFood({
                  id: '15f_matcha_sit',
                  name: 'Sky Wellness Sushi & Matcha Set',
                  cost: 15,
                  nutrition: 52,
                  fun: 22,
                  plateHex: 0xf472b6,
                  soupHex: 0x22c55e,
                  drinkHex: 0x14532d,
                  autoSit: true,
                  careerTask: 'nutrition_cafe',
                }, actCtx);
              }
            },
          },
          {
            id: '15f_drink_matcha', label: 'Order Iced Matcha Oat Latte (₡9)', hint: 'Carry drink in hand & sip overlooking the Seoul skyline (+22 Food)',
            instant: true,
            careerTask: 'nutrition_cafe',
            onInstant: function (actCtx) {
              if (actCtx.orderFood) {
                actCtx.orderFood({
                  id: '15f_matcha_latte',
                  name: 'Iced Ceremonial Matcha Latte',
                  cost: 9,
                  nutrition: 22,
                  fun: 18,
                  drinkHex: 0x16a34a,
                  mode: 'drink',
                  careerTask: 'nutrition_cafe',
                }, actCtx);
              }
            },
          },
          {
            id: '15f_sit_matcha_bar', label: 'Sit at Sky Wellness Matcha Barstool', hint: 'Sit cleanly (or eat your carried meal)',
            pose: 'eat',
            anchor: {
              x: 100.2, y: y, z: -88.0, yaw: Math.PI, rigOffsetY: -0.45,
              floorY: y, exitX: 100.2, exitZ: -86.8, exitYaw: 0,
              seats: [
                { x: 100.2, y: y, z: -88.0, yaw: Math.PI, rigOffsetY: -0.45 },
                { x: 101.0, y: y, z: -88.0, yaw: Math.PI, rigOffsetY: -0.45 },
                { x: 101.8, y: y, z: -88.0, yaw: Math.PI, rigOffsetY: -0.45 },
              ],
            },
            rates: { hunger: 10, fun: 10, composure: 10 },
            statusText: 'Sitting at the 15F Sky Wellness Matcha Bar...',
          },
        ],
      });

      // West Pad: HELIPAD & MEDICAL AIR ACCESS + Perimeter Beacons + Windsock + EMS Flight Desk
      const heliPad = new THREE.Group();
      addM(heliPad, unitCyl, M.darkSlateMat, 10.6, 0.14, 10.6, 0, 0.07, 0);
      const hRing = new THREE.Mesh(keepGeo(new THREE.RingGeometry(4.2, 4.65, 32)), M.roadYellowMat);
      hRing.rotation.x = -Math.PI * 0.5;
      hRing.position.y = 0.155;
      heliPad.add(hRing);
      addM(heliPad, unitBox, M.roadYellowMat, 0.65, 0.04, 3.8, -1.2, 0.15, 0);
      addM(heliPad, unitBox, M.roadYellowMat, 0.65, 0.04, 3.8, 1.2, 0.15, 0);
      addM(heliPad, unitBox, M.roadYellowMat, 2.4, 0.04, 0.65, 0, 0.15, 0);
      for (let bi = 0; bi < 8; bi++) {
        const ba = (bi / 8) * Math.PI * 2;
        addM(heliPad, unitCyl, M.roadYellowMat, 0.22, 0.18, 0.22, Math.cos(ba) * 5.05, 0.22, Math.sin(ba) * 5.05);
      }
      // Parked Seoul Royal Doctor-Heli Emergency Chopper
      addM(heliPad, unitBox, M.ivoryMat, 1.8, 1.35, 3.6, 0, 1.12, 0.4);
      addM(heliPad, unitBox, M.erRedMat, 1.84, 0.28, 3.64, 0, 0.72, 0.4);
      addM(heliPad, unitBox, M.glassMat, 1.72, 0.72, 1.15, 0, 1.25, 1.9);
      addM(heliPad, unitBox, M.ivoryMat, 0.34, 0.36, 3.2, 0, 1.15, -2.8);
      const heliRotorGrp = new THREE.Group();
      heliRotorGrp.position.set(0, 2.15, 0.2);
      heliRotorGrp.userData.noMerge = true;
      heliRotorGrp.userData.noFreeze = true;
      addM(heliRotorGrp, unitCyl, M.chromeMat, 0.32, 0.20, 0.32, 0, -0.06, 0);
      addM(heliRotorGrp, unitBox, M.darkMetalMat, 5.8, 0.05, 0.22, 0, 0, 0);
      addM(heliRotorGrp, unitBox, M.darkMetalMat, 0.22, 0.05, 5.8, 0, 0, 0);
      heliPad.add(heliRotorGrp);
      heliPad.position.set(68.5, y, -76.0);
      grp.add(heliPad);
      addColBox(cols, 68.5, -76.0, 2.2, 4.0);
      // Windsock Mast & EMS Air Flight Control Kiosk
      addM(staticGrp, unitCyl, M.chromeMat, 0.12, 3.4, 0.12, 63.2, y + 1.7, -63.2);
      addM(staticGrp, unitCyl, M.erRedMat, 0.38, 0.85, 0.38, 63.65, y + 3.25, -63.2, 0, 0, Math.PI * 0.45);
      addM(staticGrp, unitBox, M.darkSlateMat, 1.85, 1.05, 0.72, 72.8, y + 0.525, -63.2);
      addM(staticGrp, keepGeo(new THREE.PlaneGeometry(1.15, 0.42)), M.ecgScreenMat, 1, 1, 1, 72.8, y + 1.32, -63.2);
      addColBox(cols, 72.8, -63.2, 1.95, 0.82);
      placeSign(staticGrp, 'MEDICAL AIR HELIPAD · 닥터헬기', '응급의료헬기장 (H)', 68.5, y + 2.2, -62.5, Math.PI, '#1d242e', '#ffd452', 3.0, 0.48);

      registerSpot({
        id: 'sr_15f_helipad', title: '15F Medical Air Rescue Helipad (H)', floor: 0, category: 'town', x: 68.5, y: y, z: -72.8, radius: 5.5,
        actions: [
          {
            id: '15f_flight_control', label: 'Operate Doctor-Heli EMS Flight Radio (Animated)', hint: 'Coordinate rooftop air-ambulance landing & trauma prep (+45 Career XP)',
            pose: 'work_operate',
            careerTask: 'ems_heli',
            anchor: { x: 72.8, y: y, z: -64.1, yaw: 0, floorY: y, exitX: 72.8, exitZ: -65.4, exitYaw: Math.PI },
            rates: { composure: 10, fun: 10 },
            statusText: 'Directing Doctor-Heli trauma air rescue on the 15F Helipad...',
          },
          {
            id: '15f_helipad_dispatch', label: 'Coordinate Air Ambulance Rescue Dispatch (+₡240)', hint: '+₡240 Crowns, +18 Poise & +4 Clout', instant: true,
            careerTask: 'ems_heli',
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 240;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 18, fun: 10 });
              recordDispatchGossip(actCtx, 'Skyline Rescue: Royal Heiress directs Air Ambulance landing on 15F Helipad!', 4, 0);
              actCtx.toast('Doctor-Heli air rescue coordinated! (+₡240 Crowns & +4 Clout)');
            },
          },
          {
            id: '15f_live_medevac_trigger', label: 'Launch Live Doctor-Heli Rooftop Medevac!',
            hint: 'Watch Flight Medic Tae rush stretcher & patient off the spinning chopper',
            instant: true, careerTask: 'ems_heli',
            onInstant: function () {
              if (window.CrownCommands && typeof window.CrownCommands.triggerHeliRescue === 'function') {
                window.CrownCommands.triggerHeliRescue(true);
              }
            },
          },
        ],
      });

      // Stock 15F Sky Conservatory Matcha Bar, Rolled Yoga Towels, Lounge Rugs & EMS Helipad Kit
      const sb15 = createStockBatcher(grp);
      sb15.box(M.vipSilkMat, 100.2, y + 0.042, -66.5, 5.4, 0.016, 4.6);
      sb15.cyl(SM.teaGreen, 100.2, y + 1.12, -89.0, 0.20, 0.22, 0.20);
      [100.7, 101.0, 101.3].forEach(function (tx) {
        sb15.cyl(M.porcelainMat, tx, y + 1.06, -89.0, 0.10, 0.10, 0.10);
      });
      sb15.cyl(SM.lavender, 101.8, y + 1.10, -89.0, 0.10, 0.18, 0.10);
      sb15.cyl(M.porcelainMat, 99.6, y + 0.16, -84.2, 0.18, 0.56, 0.18, Math.PI * 0.5, 0, 0);
      sb15.cyl(M.pastelPinkMat, 102.2, y + 0.16, -84.2, 0.18, 0.56, 0.18, Math.PI * 0.5, 0, 0);
      sb15.box(SM.coral, 72.25, y + 1.16, -63.2, 0.38, 0.22, 0.28);
      sb15.box(M.darkMetalMat, 73.3, y + 1.16, -63.2, 0.22, 0.16, 0.16);
      [100.2, 101.0, 101.8].forEach(function (sx) {
        emitChairAndStool(sb15, sx, y, -88.0, Math.PI, M.vipSilkMat, true);
      });
      emitChairAndStool(sb15, 97.6, y, -66.5, Math.PI * 0.5, M.vipSilkMat, false);
      emitChairAndStool(sb15, 102.8, y, -66.5, -Math.PI * 0.5, M.vipSilkMat, false);
      sb15.box(M.chromeMat, 70.8, y + 0.32, -64.8, 1.85, 0.12, 0.72);
      sb15.box(M.erRedMat, 70.8, y + 0.50, -64.8, 1.80, 0.16, 0.68);
      addColBox(cols, 70.8, -64.8, 1.95, 0.82);
      emitCrashCart(sb15, cols, 68.5, y, -63.4);
      [77.2, 88.8].forEach(function (bx) {
        sb15.box(M.oakMat, bx, y + 0.24, -69.5, 0.62, 0.44, 1.8);
        addColBox(cols, bx, -69.5, 0.72, 1.9);
      });
      sb15.flush();

      kit.mergeStaticGroup(staticGrp);
      return { group: grp, colliders: cols, walls: { wallN: wallN, wallS: wallS, wallE: wallE, wallW: wallW }, heliRotor: heliRotorGrp };
    }

    const floorCache = {};
    const floorDefByKey = {};
    FLOOR_DEFS.forEach(function (fd) { floorDefByKey[fd.key] = fd; });

    function getOrBuildFloor(key, openNavFn) {
      if (floorCache[key]) return floorCache[key];
      const fd = floorDefByKey[key];
      if (!fd) return null;
      let built = null;
      if (key === 'GF') built = buildGF(fd, openNavFn);
      else if (key === 'B1' || key === 'B2' || key === 'B3') built = buildBasement(fd, openNavFn);
      else if (key === '2F') built = build2F(fd, openNavFn);
      else if (key === '3F') built = build3F(fd, openNavFn);
      else if (key === '4F') built = build4F(fd, openNavFn);
      else if (key === '5F') built = build5F(fd, openNavFn);
      else if (key === '6F') {
        built = buildWardFloor(fd, openNavFn, {
          stationEn: '6F · GENERAL NURSING STATION', stationKr: '6층 일반병동 간호스테이션',
          rooms: [
            { x: 66.5, z: -66.5, en: 'PRIVATE ROOM 601', kr: '1인실 601' },
            { x: 66.5, z: -85.0, en: '2-BED WARD 602', kr: '2인실 602' },
            { x: 77.5, z: -85.0, en: '4-BED WARD 603', kr: '4인실 603' },
            { x: 100.5, z: -66.5, en: 'ISOLATION & ACCESSIBLE 604', kr: '격리 · 무장애병실' },
          ],
        });
      } else if (key === '7F') {
        built = buildWardFloor(fd, openNavFn, {
          stationEn: '7F · SPECIALIST WARD STATION', stationKr: '7층 전문진료병동 간호스테이션',
          rooms: [
            { x: 66.5, z: -66.5, en: 'CARDIOLOGY · NEURO 701', kr: '심장 · 신경병동' },
            { x: 66.5, z: -85.0, en: 'RESP · GI · ENDO 702', kr: '호흡 · 소화 · 내분비' },
            { x: 77.5, z: -85.0, en: 'ORTHO · CT SURGERY 703', kr: '정형 · 흉부외과병동' },
            { x: 100.5, z: -66.5, en: 'UROLOGY · VASCULAR 704', kr: '비뇨 · 혈관외과병동' },
          ],
        });
      } else if (key === '8F') {
        built = buildWardFloor(fd, openNavFn, {
          stationEn: '8F · LONG-STAY & COMPLEX CARE', stationKr: '8층 암 · 재활 · 장기병동',
          rooms: [
            { x: 66.5, z: -66.5, en: 'ONCOLOGY & HAEM 801', kr: '종양 · 혈액내과병동' },
            { x: 66.5, z: -85.0, en: 'NEURO & INPATIENT REHAB 802', kr: '신경재활 · 회복병동' },
            { x: 77.5, z: -85.0, en: 'GERIATRIC & PALLIATIVE 803', kr: '노인의학 · 완화의료' },
            { x: 100.5, z: -66.5, en: 'COMPLEX CARE & LOUNGE 804', kr: '장기요양 · 가족휴게실' },
          ],
        });
      } else if (key === '9F') built = build9F(fd, openNavFn);
      else if (key === '10F') built = build10F(fd, openNavFn);
      else if (key === '11F') built = build11F(fd, openNavFn);
      else if (key === '12F') built = build12F(fd, openNavFn);
      else if (key === '13F') built = build13F(fd, openNavFn);
      else if (key === '14F') built = build14F(fd, openNavFn);
      else if (key === '15F') built = build15F(fd, openNavFn);

      if (built) {
        built.group.userData.staticVisibilityOnly = true;
        built.group.userData.noMerge = true;
        built.group.userData.noFreeze = true;
        if (built.walls) {
          ['wallN', 'wallS', 'wallE', 'wallW'].forEach(function (wk) {
            if (built.walls[wk]) {
              built.walls[wk].userData.staticVisibilityOnly = true;
              if (kit && typeof kit.mergeStaticGroup === 'function') {
                kit.mergeStaticGroup(built.walls[wk], { hitBoxes: hCtx.staticHitBoxes, ownerGroup: built.walls[wk] });
              }
              built.walls[wk].userData.noMerge = true;
            }
          });
        }
        if (kit) {
          if (typeof kit.dedupeStaticMaterials === 'function') kit.dedupeStaticMaterials(built.group);
          if (typeof kit.mergeStaticGroup === 'function') {
            kit.mergeStaticGroup(built.group, {
              filter: function (m) {
                return !(m.userData && (m.userData.noMerge || m.userData.rig || m.userData.rotor || m.userData.coverPivot));
              },
              hitBoxes: hCtx.staticHitBoxes,
              ownerGroup: built.group,
            });
          }
        }
        built.def = fd;
        floorCache[key] = built;
      }
      return built;
    }

    function getFloorDefForY(yNow) {
      if (typeof yNow !== 'number') return floorDefByKey.GF;
      if (yNow <= -9.5) return floorDefByKey.B3;
      if (yNow <= -5.7) return floorDefByKey.B2;
      if (yNow <= -1.84) return floorDefByKey.B1;
      let best = floorDefByKey.GF;
      let bestDiff = Math.abs(yNow - best.y);
      for (let i = 0; i < FLOOR_DEFS.length; i++) {
        const fd = FLOOR_DEFS[i];
        const d = Math.abs(yNow - fd.y);
        if (d < bestDiff) {
          bestDiff = d;
          best = fd;
        }
      }
      return best;
    }

    return {
      FLOOR_DEFS: FLOOR_DEFS,
      FLOOR_HEIGHT: FLOOR_HEIGHT,
      STAIR: {
        x0: STAIR_X0,
        x1: STAIR_X1,
        landX0: STAIR_LAND_X0,
        z0: STAIR_Z0,
        z1: STAIR_Z1,
        zMid: STAIR_Z_MID,
      },
      BOUNDS: { cx: B1_CX, cz: B1_CZ, w: B1_W, d: B1_D, minX: B1_X0, maxX: B1_X1, minZ: B1_Z0, maxZ: B1_Z1 },
      floorDefByKey: floorDefByKey,
      floorCache: floorCache,
      getOrBuildFloor: getOrBuildFloor,
      getFloorDefForY: getFloorDefForY,
      createStockBatcher: createStockBatcher,
      SM: SM,
      placeSign: placeSign,
      buildKoreanBed: buildKoreanBed,
      buildOperatingTheatre: buildOperatingTheatre,
      buildConsultDesk: buildConsultDesk,
      buildLabBench: buildLabBench,
      buildLinacMachine: buildLinacMachine,
      buildDialysisBay: buildDialysisBay,
      buildMriScanner: buildMriScanner,
      buildCtScanner: buildCtScanner,
      emitBedHeadUnit: emitBedHeadUnit,
      emitCrashCart: emitCrashCart,
      emitOverbedTable: emitOverbedTable,
      emitComputerOnWheels: emitComputerOnWheels,
      emitWaitingBeam: emitWaitingBeam,
      emitScrubSink: emitScrubSink,
      emitUltrasoundCart: emitUltrasoundCart,
      emitVentilatorCart: emitVentilatorCart,
      emitBabyWarmer: emitBabyWarmer,
      emitBiosafetyCabinet: emitBiosafetyCabinet,
      emitChairAndStool: emitChairAndStool,
      emitWheelchairProp: emitWheelchairProp,
      emitExamEyePanel: emitExamEyePanel,
    };
  }

  window.CrownHospitalFloors = {
    FLOOR_DEFS: FLOOR_DEFS,
    FLOOR_HEIGHT: FLOOR_HEIGHT,
    createManager: createFloorManager,
  };
})();
