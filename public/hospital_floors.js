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
    const _instDummy = new THREE.Object3D();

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
      im.computeBoundingSphere();
      parent.add(im);
      return im;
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
      return new THREE.Mesh(keepGeo(new THREE.PlaneGeometry(w || 2.1, h || 0.52)), mat);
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
      addM(g, unitBox, isPaed ? M.pastelSkyMat : (isVip ? M.vipSilkMat : M.wardLinenMat), 1.08, 0.16, 1.48, 0, 0.54, 0.24);
      addM(g, unitBox, M.porcelainMat, 0.72, 0.12, 0.40, 0, 0.56, -0.78);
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

    function buildOperatingTheatre(title, krTitle) {
      const g = new THREE.Group();
      addM(g, unitBox, M.chromeMat, 0.54, 0.12, 0.84, 0, 0.06, 0);
      addM(g, unitCyl, M.chromeMat, 0.24, 0.62, 0.24, 0, 0.40, 0);
      addM(g, unitBox, M.ivoryMat, 0.78, 0.10, 1.92, 0, 0.76, 0);
      addM(g, unitBox, M.surgicalBlueMat, 0.84, 0.12, 1.42, 0, 0.84, 0.12);
      addM(g, unitCyl, M.ivoryMat, 0.20, 0.55, 0.20, 0, 2.95, -0.15);
      [-1, 1].forEach(function (sd) {
        addM(g, unitBox, M.ivoryMat, 0.82, 0.10, 0.10, sd * 0.42, 2.78, -0.15);
        addM(g, unitCyl, M.ivoryMat, 0.82, 0.12, 0.82, sd * 0.68, 2.52, 0.18, 0.24, 0, sd * -0.22);
        addM(g, unitCyl, M.warmGlowMat, 0.68, 0.04, 0.68, sd * 0.68, 2.46, 0.18, 0.24, 0, sd * -0.22);
      });
      addM(g, unitBox, M.ivoryMat, 0.64, 1.10, 0.52, 0.94, 0.55, -0.45);
      addM(g, unitBox, M.darkMetalMat, 0.52, 0.36, 0.06, 0.94, 1.42, -0.42);
      addM(g, keepGeo(new THREE.PlaneGeometry(0.46, 0.30)), M.ecgScreenMat, 1, 1, 1, 0.94, 1.42, -0.385);
      addM(g, unitBox, M.chromeMat, 0.72, 0.82, 0.48, -0.94, 0.41, 0.22);
      addM(g, unitBox, M.surgicalBlueMat, 0.66, 0.04, 0.42, -0.94, 0.84, 0.22);
      if (title) placeSign(g, title, krTitle || '수술실', 0, 2.38, -1.75, 0, '#165b73', '#9ae4f7', 1.85, 0.44);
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
      addInstBoxes(grp, M.warmGlowMat, boxes);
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

    // Builds floor slab + SEPARATE N/S/E/W perimeter walls for camera-facing Sims-4 cutaway!
    function addBaseShell(grp, staticGrp, cols, floorDef, openNavFn, opts) {
      const o = opts || {};
      const y = floorDef.y;
      const wallH = FLOOR_HEIGHT - 0.18;
      const fMat = o.floorMat || M.marbleFloorMat;

      addM(staticGrp, unitBox, fMat, B1_W, 0.16, B1_D, B1_CX, y - 0.08, B1_CZ);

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
          // Curtain-glass band + ivory spandrel walls on 2F–14F for airy luxury Korean look!
          addColWallX(wallN, cols, y, 1.05, B1_Z0, B1_X0, B1_X1, null, 0, M.ivoryWallMat);
          addM(wallN, unitBox, M.glassMat, B1_W - 0.6, wallH - 1.35, 0.14, B1_CX, y + 1.05 + (wallH - 1.35) * 0.5, B1_Z0);
          addM(wallN, unitBox, M.champagneMat, B1_W, 0.25, 0.22, B1_CX, y + wallH - 0.125, B1_Z0);

          addColWallX(wallS, cols, y, 1.05, B1_Z1, B1_X0, B1_X1, null, 0, M.ivoryWallMat);
          addM(wallS, unitBox, M.glassMat, B1_W - 0.6, wallH - 1.35, 0.14, B1_CX, y + 1.05 + (wallH - 1.35) * 0.5, B1_Z1);
          addM(wallS, unitBox, M.champagneMat, B1_W, 0.25, 0.22, B1_CX, y + wallH - 0.125, B1_Z1);

          addColWallZ(wallW, cols, y, 1.05, B1_X0, B1_Z0, B1_Z1, null, 0, M.ivoryWallMat);
          addM(wallW, unitBox, M.glassMat, 0.14, wallH - 1.35, B1_D - 0.6, B1_X0, y + 1.05 + (wallH - 1.35) * 0.5, B1_CZ);
          addM(wallW, unitBox, M.champagneMat, 0.22, 0.25, B1_D, B1_X0, y + wallH - 0.125, B1_CZ);

          addColWallZ(wallE, cols, y, 1.05, B1_X1, B1_Z0, B1_Z1, null, 0, M.ivoryWallMat);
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

      // Corridor oak wainscotting strips + lighting strip
      if (!o.noCorridor) {
        addM(staticGrp, unitBox, M.terrazzoMat, B1_W - 1.2, 0.03, 4.0, B1_CX, y + 0.015, -75.5);
        addCorridorLights(grp, y);
      }

      placeSign(staticGrp, floorDef.title, '서울로얄대학교병원 · ' + floorDef.kr, B1_CX, y + 2.95, B1_Z0 + 0.25, 0, '#1f2c28', '#d4af64', 5.2, 0.62);

      return { wallN: wallN, wallS: wallS, wallE: wallE, wallW: wallW };
    }

    // Standard luxury hospital room wing layout helper: builds enclosed North & South suite bays
    // around the E-W corridor (z: -77.5..-73.5) with wide 2.4m doorways!
    function buildCorridorRooms(staticGrp, cols, y, wallMat, northRooms, southRooms, wallH) {
      const h = wallH || 2.85;
      // Corridor North & South spine walls with doors aligned to every room
      if (northRooms && northRooms.length) {
        const nDoors = northRooms.map(function (r) { return { c: r.doorX || r.cx, w: r.doorW || 2.5 }; });
        addColWallX(staticGrp, cols, y, h, -77.8, B1_X0 + 0.2, B1_X1 - 0.2, nDoors, 0, wallMat);
        for (let i = 0; i < northRooms.length - 1; i++) {
          const divX = (northRooms[i].x1 !== undefined ? northRooms[i].x1 : (northRooms[i].cx + northRooms[i + 1].cx) * 0.5);
          addColWallZ(staticGrp, cols, y, h, divX, B1_Z0 + 0.2, -77.8, null, 0, wallMat);
        }
        northRooms.forEach(function (r) {
          if (r.en) placeSign(staticGrp, r.en, r.kr || '진료실', r.doorX || r.cx, y + 2.42, -77.66, 0, r.bg || '#243a35', r.acc || '#f2d996', 2.4, 0.44);
          // Oak accent feature headwall at back of room
          addM(staticGrp, unitBox, r.headMat || M.oakMat, Math.min(4.8, (r.w || 6.5) - 1.4), 2.2, 0.08, r.cx, y + 1.1, B1_Z0 + 0.26);
        });
      }
      if (southRooms && southRooms.length) {
        const sDoors = southRooms.map(function (r) { return { c: r.doorX || r.cx, w: r.doorW || 2.5 }; });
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
      addM(staticGrp, keepGeo(new THREE.CylinderGeometry(5.2, 5.2, 0.03, 32)), M.atriumMedallionMat, 1, 1, 1, 84.0, y + 0.02, -73.0);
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
          actions: [{
            id: erB.id + '_rest', label: 'Rest & Stabilize in ' + erB.lbl, hint: '+20 Energy/s & +12 Poise/s', pose: 'sleep',
            anchor: { x: erB.x, y: y + 0.56, z: erB.z + 0.88, yaw: 0, rigOffsetY: 0.09, floorY: y, exitX: erB.x + 1.2, exitZ: erB.z + 0.4, exitYaw: 0 },
            rates: { energy: 20, composure: 12 }, statusText: 'Recovering inside ' + erB.lbl + '...',
          }],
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
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 150;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 14, energy: -5 });
              recordDispatchGossip(actCtx, 'Royal Heroine spotted assisting emergency physicians at Seoul Royal Medical Centre!', 3, 0);
              actCtx.toast('ER shift complete! +₡150 Crowns & +3 Clout.');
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
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 180;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 15, energy: -6 });
              recordDispatchGossip(actCtx, 'Patron of Healing: Princess leads surgical rounds at Seoul Royal Medical Centre!', 4, 0);
              actCtx.toast('Surgical rounds complete! +₡180 Crowns & +4 Clout.');
            },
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
        actions: [{
          id: 'nurse_chart_rounds', label: 'Review Patient Telemetry & Charts (+₡110)', hint: '+₡110 Crowns & +14 Poise', instant: true,
          onInstant: function (actCtx) {
            actCtx.game.money = (actCtx.game.money || 0) + 110;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 14, fun: 8 });
            actCtx.toast('Hospital telemetry verified! Earned +₡110 Crowns.');
          },
        }],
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
          actions: [{
            id: bd.id + '_rest', label: 'Rest in ' + bd.lbl, hint: '+18 Energy/s & +10 Poise/s', pose: 'sleep',
            anchor: {
              x: bd.x - (bd.vip ? 0.88 : 0),
              y: y + 0.56,
              z: bd.z + (bd.vip ? 0 : 0.88),
              yaw: bd.vip ? -Math.PI * 0.5 : 0,
              rigOffsetY: 0.09,
              floorY: y,
              exitX: bd.x + (bd.vip ? -1.45 : 0),
              exitZ: bd.z + (bd.vip ? 0 : 1.3),
              exitYaw: bd.vip ? Math.PI * 0.5 : 0,
            },
            rates: { energy: 18, composure: 10 }, statusText: 'Resting in ' + bd.lbl + '...',
          }],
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
        actions: [{
          id: 'gf_cafe_snack', label: 'Order Warm Brioche & Yuja Tea (₡18)', hint: '+48 Food, +25 Energy & +14 Fun', instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 18) return actCtx.toast('Need ₡18 Crowns.');
            actCtx.game.money -= 18;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hunger: 48, energy: 25, fun: 14 });
            actCtx.toast('Fresh bakery pastry & Korean yuja tea enjoyed! (+48 Food, +25 Energy)');
          },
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
        actions: [{
          id: 'gf_conv_snack', label: 'Buy Fresh Kimbap, Banana Milk & Drip Coffee (₡12)', hint: '+42 Food, +28 Energy & +12 Fun', instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 12) return actCtx.toast('Need ₡12 Crowns.');
            actCtx.game.money -= 12;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hunger: 42, energy: 28, fun: 12 });
            actCtx.toast('24H Convenience bento & banana milk hit the spot! (+42 Food, +28 Energy)');
          },
        }],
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
        actions: [{
          id: 'buy_vitamins', label: 'Collect Korean Ginseng & Rosewater Tonics (₡20)', hint: '+45 Energy & +35 Hygiene', instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 20) return actCtx.toast('Need ₡20 Crowns.');
            actCtx.game.money -= 20;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 45, hygiene: 35 });
            actCtx.toast('Pharmacy prescription tonics taken! (+45 Energy, +35 Hygiene)');
          },
        }],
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
        actions: [{
          id: 'gf_buy_flowers', label: 'Send Royal Orchid Bouquet & Get-Well Basket (₡25)', hint: '+24 Fun & +22 Poise', instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 25) return actCtx.toast('Need ₡25 Crowns.');
            actCtx.game.money -= 25;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 24, composure: 22 });
            actCtx.toast('Fresh Royal Orchid Bouquet & wellness hamper arranged! (+24 Fun, +22 Poise)');
          },
        }],
      });

      // GF Retail Concourse & Plaster Room Finishing Touches + Overhead Warm Lights
      addM(staticGrp, unitBox, M.chromeMat, 1.5, 1.8, 0.65, 65.5, y + 0.9, -90.0);
      addColBox(cols, 65.5, -90.0, 1.6, 0.75);
      addInstBoxes(grp, M.warmGlowMat, [
        { x: 76.5, y: y + 3.25, z: -86.2, sx: 4.5, sy: 0.06, sz: 0.42 },
        { x: 89.8, y: y + 3.25, z: -86.2, sx: 4.2, sy: 0.06, sz: 0.42 },
        { x: 96.5, y: y + 3.25, z: -86.2, sx: 4.2, sy: 0.06, sz: 0.42 },
        { x: 102.8, y: y + 3.25, z: -86.2, sx: 3.6, sy: 0.06, sz: 0.42 },
        { x: 84.0, y: y + 3.25, z: -72.0, sx: 8.5, sy: 0.06, sz: 0.55 },
      ]);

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
          { cx: 94.0, x1: 99.5, en: 'STAFF CAFETERIA & PANTRY', kr: '직원식당 · 휴게실', bg: '#463829', acc: '#f4d9a6', headMat: M.oakMat },
          { cx: 102.8, en: 'STAFF LOCKER & CHANGING ROOM', kr: '탈의실 · 샤워실', bg: '#373e48', acc: '#d4e2f0', headMat: M.oakMat },
        ], [
          { cx: 67.5, x1: 75.0, en: 'AUTOCLAVE & STERILE CORE', kr: '고압멸균 · 무균공급', bg: '#1b4754', acc: '#9fe6ff', headMat: M.chromeMat },
          { cx: 81.5, x1: 89.5, en: 'MEDICAL SUPPLY & LOADING BAY', kr: '중앙자재 · 하역장', bg: '#3c4045', acc: '#f5d27a', headMat: M.darkSlateMat },
          { cx: 95.0, x1: 105.6, en: 'AUTOMATED HOSPITAL LAUNDRY', kr: '자동세탁실 · 린넨보관', bg: '#2f4552', acc: '#bfe9ff', headMat: M.ivoryMat },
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
        // Staff Cafeteria Dining Tables + Serving Bar + Lockers
        [90.8, 96.2].forEach(function (tx) {
          addM(staticGrp, unitBox, M.oakMat, 2.2, 0.74, 1.1, tx, y + 0.37, -84.2);
          addM(staticGrp, unitBox, M.sageWallMat, 2.0, 0.42, 0.42, tx, y + 0.21, -83.1);
          addM(staticGrp, unitBox, M.sageWallMat, 2.0, 0.42, 0.42, tx, y + 0.21, -85.3);
          addColBox(cols, tx, -84.2, 2.3, 2.8);
        });
        addM(staticGrp, unitBox, M.chromeMat, 4.6, 0.95, 0.75, 93.5, y + 0.475, -89.4);
        addM(staticGrp, unitBox, M.glassMat, 4.4, 0.45, 0.12, 93.5, y + 1.18, -89.1);
        addColBox(cols, 93.5, -89.4, 4.7, 0.85);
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

        registerSpot({
          id: 'sr_b1_logistics', title: 'B1 Central Logistics, Pharmacy & Staff Dining', floor: 0, category: 'town', x: 84.0, y: y, z: -75.5, radius: 4.5,
          actions: [{
            id: 'b1_staff_meal', label: 'Staff Cafeteria Hot Meal & CSSD Logistics Shift (+₡130)', hint: '+45 Food, +₡130 Crowns', instant: true,
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 130;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hunger: 45, composure: 10 });
              actCtx.toast('B1 Logistics & CSSD inspected! Enjoyed staff cafeteria meal (+₡130).');
            },
          }],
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
        { cx: 101.2, en: 'DERM · OPHTHALMOLOGY · ENT · DENTAL', kr: '피부 · 안과 · 이비인후과 · 치과', bg: '#5a4332' },
      ], [
        { cx: 66.5, x1: 71.0, en: 'NEUROLOGY & NEUROSURGERY SUITE', kr: '신경과 · 신경외과 · 수면클리닉', bg: '#22415c' },
        { cx: 75.5, x1: 80.5, en: 'PHLEBOTOMY & VITALS SCREENING', kr: '채혈실 · 기초검사 · 간호스테이션', bg: '#1f5446' },
        { cx: 85.5, x1: 91.5, en: 'OUTPATIENT RECEPTION & QUEUE', kr: '외래접수 · 수납 · 대기라운지', bg: '#2c3d35' },
        { cx: 96.2, x1: 100.5, en: 'PSYCHIATRY · REHAB · FAMILY MED', kr: '정신건강 · 재활 · 가정의학', bg: '#483b5c' },
        { cx: 103.2, en: 'PLASTIC SURGERY · NUTRITION', kr: '성형외과 · 영양 · 유전클리닉', bg: '#5a3a48' },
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
        actions: [{
          id: '2f_specialist_consult', label: 'Attend Specialist Consultation & Heart/Eye Exam (+₡120)', hint: '+45 Energy, +25 Poise & +₡120 Royal Grant', instant: true,
          onInstant: function (actCtx) {
            actCtx.game.money = (actCtx.game.money || 0) + 120;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 45, composure: 25 });
            actCtx.toast('Outpatient Specialist consultation complete across Cardiology, ENT & Dental! (+₡120)');
          },
        }],
      });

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
        { cx: 101.0, en: 'BLOOD BANK & PATHOLOGY VAULT', kr: '혈액은행 · 병리검사과', bg: '#4e242c', headMat: M.erRedMat },
      ], [
        { cx: 67.5, x1: 74.5, en: '3.0T MRI SUITE & CONTROL BOOTH', kr: '자기공명영상실 (3.0T MRI)', bg: '#183f52', headMat: M.medicalBlueMat },
        { cx: 79.5, x1: 86.0, en: 'X-RAY · MAMMOGRAPHY · ULTRASOUND', kr: 'X-Ray · 유방촬영 · 초음파', bg: '#234a54', headMat: M.ivoryMat },
        { cx: 99.5, en: 'ENDOSCOPY SUITE & RECOVERY', kr: '소화기내시경센터 · 회복실', bg: '#1f4d43', headMat: M.sageWallMat },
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
        id: 'sr_3f_imaging', title: '3F Diagnostic Imaging (MRI/CT), Lab & Endoscopy', floor: 0, category: 'town', x: 75.5, y: y, z: -75.5, radius: 5.0,
        actions: [{
          id: '3f_full_scan', label: 'Run Full MRI, CT & Clinical Blood Panel (+₡140)', hint: '+50 Energy, +25 Poise & +₡140 Grant', instant: true,
          onInstant: function (actCtx) {
            actCtx.game.money = (actCtx.game.money || 0) + 140;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 50, composure: 25 });
            actCtx.toast('3.0T MRI, CT & PCR Lab screening passed 100% clear! (+₡140)');
          },
        }],
      });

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
        { cx: 66.5, x1: 72.5, en: 'OR-2 · ORTHOPAEDIC & SPINE', kr: '정형외과 · 척추수술실', bg: '#165b73', headMat: M.surgicalBlueMat },
        { cx: 77.5, x1: 82.5, en: 'OR-3 · CARDIOVASCULAR HYBRID', kr: '심장혈관 하이브리드수술실', bg: '#165b73', headMat: M.surgicalBlueMat },
        { cx: 86.8, x1: 91.5, en: 'OR-4 · NEUROSURGERY SUITE', kr: '신경외과 뇌수술실', bg: '#165b73', headMat: M.surgicalBlueMat },
        { cx: 101.2, en: 'STERILE CORE & CSSD LIFT', kr: '무균물품보관 · 수술준비실', bg: '#214d43', headMat: M.sageWallMat },
      ], [
        { cx: 66.5, x1: 72.5, en: 'OR-1 · GENERAL & EMERGENCY', kr: '일반외과 · 응급수술실', bg: '#165b73', headMat: M.surgicalBlueMat },
        { cx: 79.5, x1: 88.5, en: 'PACU RECOVERY & PRE-OP BAYS', kr: '마취회복실 · 수술전준비', bg: '#1f4f5c', headMat: M.ivoryMat },
        { cx: 100.5, en: 'OR-5 · ROBOTIC & ENT / EYE', kr: '로봇수술 · 이비인후 · 안과', bg: '#165b73', headMat: M.surgicalBlueMat },
      ], 2.95);

      [
        { x: 66.5, z: -66.8, en: 'OR-1 GENERAL SURGERY', kr: '일반외과 수술실' },
        { x: 66.8, z: -84.5, en: 'OR-2 ORTHO & SPINE', kr: '정형외과 수술실' },
        { x: 77.5, z: -84.5, en: 'OR-3 CARDIO HYBRID', kr: '심장혈관 수술실' },
        { x: 86.8, z: -84.5, en: 'OR-4 NEUROSURGERY', kr: '신경외과 수술실' },
        { x: 100.5, z: -66.8, en: 'OR-5 ROBOTIC SURGERY', kr: '로봇수술실' },
      ].forEach(function (o) {
        const th = buildOperatingTheatre(o.en, o.kr);
        th.position.set(o.x, y, o.z);
        grp.add(th);
        addColBox(cols, o.x, o.z, 2.2, 1.8);
      });

      [76.0, 79.8, 83.6].forEach(function (px) {
        const b = buildKoreanBed({ noGuardian: true });
        b.position.set(px, y, -66.2);
        grp.add(b);
        addColBox(cols, px, -66.2, 1.3, 2.2);
      });

      // Sterile Core supply shelves, pre-op nursing station & stainless scrub sinks
      addM(staticGrp, unitBox, M.chromeMat, 3.2, 2.1, 0.85, 101.2, y + 1.05, -86.2);
      addM(staticGrp, unitBox, M.chromeMat, 2.6, 0.95, 0.65, 96.5, y + 0.475, -89.6);
      addColBox(cols, 101.2, -86.2, 3.3, 0.95);
      addColBox(cols, 96.5, -89.6, 2.7, 0.75);
      addM(staticGrp, unitBox, M.ivoryMat, 2.4, 0.92, 0.72, 87.0, y + 0.46, -65.2);
      addM(staticGrp, unitBox, M.chromeMat, 1.8, 1.05, 0.55, 74.2, y + 0.525, -89.6);
      addColBox(cols, 87.0, -65.2, 2.5, 0.82);

      registerSpot({
        id: 'sr_4f_surgery', title: '4F Main Surgical Centre & Robotic Theatres', floor: 0, category: 'town', x: 77.5, y: y, z: -75.5, radius: 5.0,
        actions: [{
          id: '4f_lead_surgery', label: 'Lead Robotic & Cardiovascular Surgical Rounds (+₡220)', hint: '+₡220 Crowns, +20 Poise & +4 Clout', instant: true,
          onInstant: function (actCtx) {
            actCtx.game.money = (actCtx.game.money || 0) + 220;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 20, energy: -6 });
            recordDispatchGossip(actCtx, 'Medical Excellence: Crown Heiress observes 4F Robotic Surgical Theatre at Seoul Royal Medical Centre!', 4, 0);
            actCtx.toast('4F Surgical rounds completed! Earned +₡220 Crowns & +4 Clout.');
          },
        }],
      });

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
        { cx: 101.2, en: 'ICU FAMILY WAITING & CONSULT', kr: '보호자 대기실 · 상담실', bg: '#3e352a', headMat: M.oakMat },
      ], [
        { cx: 66.8, x1: 72.5, en: 'MEDICAL & GENERAL ICU', kr: '내과 · 일반 중환자실', bg: '#1c424c', headMat: M.sageWallMat },
        { cx: 77.5, x1: 83.0, en: 'SURGICAL & CARDIAC CCU', kr: '외과 · 심장계 중환자실', bg: '#1c424c', headMat: M.sageWallMat },
        { cx: 87.2, x1: 94.0, en: 'ICU TELEMETRY NURSE HUB', kr: '중앙모니터링 간호스테이션', bg: '#254a3f', headMat: M.sageWallMat },
        { cx: 100.5, en: 'RESPIRATORY & CRITICAL CARE', kr: '호흡치료 · 중환자집중치료', bg: '#1e4652', headMat: M.sageWallMat },
      ], 2.85);

      [
        { x: 66.8, z: -66.2 }, { x: 77.5, z: -66.2 }, { x: 66.8, z: -85.0 },
        { x: 77.5, z: -85.0 }, { x: 87.2, z: -85.0 }, { x: 100.5, z: -66.2 },
      ].forEach(function (ic) {
        const bay = buildIcuBay();
        bay.position.set(ic.x, y, ic.z);
        grp.add(bay);
        addColBox(cols, ic.x, ic.z, 2.8, 2.4);
      });

      addNursingHub(grp, staticGrp, cols, 88.0, y, -66.5, 'CENTRAL ICU TELEMETRY', '중환자 중앙관제', M.sageWallMat);
      addLoungeSofaGroup(staticGrp, cols, 101.2, y, -85.2, M.creamFabricMat);
      addPlantPot(staticGrp, cols, 96.5, y, -88.2);
      // Crash cart + family consult desk
      addM(staticGrp, unitBox, M.erRedMat, 0.85, 1.05, 0.55, 84.5, y + 0.525, -62.8);
      addColBox(cols, 84.5, -62.8, 0.95, 0.65);

      registerSpot({
        id: 'sr_5f_icu', title: '5F Intensive Care & Central Monitoring Hub', floor: 0, category: 'town', x: 84.0, y: y, z: -75.5, radius: 5.0,
        actions: [{
          id: '5f_icu_rounds', label: 'Inspect ICU Telemetry & Critical Care Rounds (+₡180)', hint: '+₡180 Crowns & +18 Poise', instant: true,
          onInstant: function (actCtx) {
            actCtx.game.money = (actCtx.game.money || 0) + 180;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 18 });
            actCtx.toast('All 5F ICU & HDU monitors verified stable! (+₡180)');
          },
        }],
      });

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
        { cx: 101.2, en: 'FAMILY PANTRY & LOUNGE', kr: '가족휴게실 · 탕비실', bg: '#4a3d2f' },
      ], [
        { cx: 66.8, x1: 72.5, en: spec.rooms[0].en, kr: spec.rooms[0].kr, bg: '#2c3d35' },
        { cx: 78.5, x1: 86.0, en: spec.stationEn, kr: spec.stationKr, bg: '#254438' },
        { cx: 89.5, x1: 94.5, en: 'DOCTORS & NURSES WORKROOM', kr: '의국 · 간호사실', bg: '#2e3d4a' },
        { cx: 100.5, en: spec.rooms[3].en, kr: spec.rooms[3].kr, bg: '#2c3d35' },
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
          if (bIdx === 0) {
            const spotId = 'sr_' + floorDef.key + '_bed' + spotSuffix;
            tagInteractable(b, spotId);
            const exOffX = bc.ry ? (bc.ry > 0 ? 1.4 : -1.4) : 1.35;
            const exOffZ = bc.ry ? 0 : 0.85;
            const anchX = bc.x + (bc.ry ? (bc.ry > 0 ? 0.88 : -0.88) : 0);
            const anchZ = bc.z + (bc.ry ? 0 : 0.88);
            registerSpot({
              id: spotId, title: floorDef.key + ' · ' + roomInfo.en, floor: 0, category: 'town', x: bc.x, y: y, z: bc.z, radius: 3.4,
              actions: [{
                id: spotId + '_rest', label: 'Rest in ' + roomInfo.en, hint: '+20 Energy/s & +14 Poise/s', pose: 'sleep',
                anchor: { x: anchX, y: y + 0.56, z: anchZ, yaw: bc.ry || 0, rigOffsetY: 0.09, floorY: y, exitX: bc.x + exOffX, exitZ: bc.z + exOffZ, exitYaw: 0 },
                rates: { energy: 20, composure: 14 }, statusText: 'Resting on ' + floorDef.key + ' (' + roomInfo.en + ')...',
              }],
            });
          }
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
        { cx: 101.2, en: 'LACTATION & BREAST HEALTH CLINIC', kr: '모유수유 · 유방건강센터', bg: '#523447', acc: '#ffd2e4', headMat: M.pastelPinkMat },
      ], [
        { cx: 67.5, x1: 75.0, en: 'LABOUR, DELIVERY & C-SECTION OR', kr: '가족분만실 · 제왕절개수술실', bg: '#5a3846', acc: '#ffd2e4', headMat: M.surgicalBlueMat },
        { cx: 81.5, x1: 89.5, en: 'PRENATAL ULTRASOUND & OB-GYN', kr: '산전초음파 · 산부인과외래', bg: '#4f3548', acc: '#ffe0ee', headMat: M.oakMat },
        { cx: 100.5, en: 'NEWBORN NURSERY & NICU VIEWING', kr: '신생아실 · 신생아집중치료', bg: '#4f3548', acc: '#ffe0ee', headMat: M.pastelPinkMat },
      ], 2.85);

      const ivfLab = buildLabBench();
      ivfLab.position.set(67.5, y, -85.0);
      grp.add(ivfLab);
      addColBox(cols, 67.5, -85.0, 2.3, 0.9);

      const ldr = buildOperatingTheatre('DELIVERY & C-SECTION', '분만 · 제왕절개');
      ldr.position.set(67.5, y, -66.5);
      grp.add(ldr);
      addColBox(cols, 67.5, -66.5, 2.2, 1.8);

      [80.5, 86.0].forEach(function (mx) {
        const mb = buildKoreanBed({ vip: true });
        mb.position.set(mx, y, -85.0);
        grp.add(mb);
        addColBox(cols, mx, -85.0, 2.2, 2.2);
      });

      const preDesk = buildConsultDesk();
      preDesk.position.set(81.5, y, -66.0);
      grp.add(preDesk);
      addColBox(cols, 81.5, -66.0, 1.7, 0.9);
      addLoungeSofaGroup(staticGrp, cols, 101.2, y, -85.0, M.creamFabricMat);

      [-64.5, -67.5, -70.5].forEach(function (nz) {
        addM(staticGrp, unitBox, M.ivoryMat, 0.95, 0.72, 0.65, 101.0, y + 0.36, nz);
        addM(staticGrp, unitBox, M.glassMat, 0.88, 0.28, 0.58, 101.0, y + 0.86, nz);
        addColBox(cols, 101.0, nz, 1.05, 0.75);
      });

      registerSpot({
        id: 'sr_9f_maternity', title: '9F Women’s Health, Maternity, Fertility & NICU', floor: 0, category: 'town', x: 84.0, y: y, z: -75.5, radius: 5.0,
        actions: [{
          id: '9f_tour', label: 'Visit Maternity Suites, IVF Lab & Newborn Nursery', hint: '+25 Poise, +18 Fun & Royal Patronage Clout (+2)', instant: true,
          onInstant: function (actCtx) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 25, fun: 18 });
            recordDispatchGossip(actCtx, 'Sweetest royal visit: Princess tours Newborn Nursery & Maternal Care Floor at Seoul Royal Medical Centre!', 2, 0);
            actCtx.toast('Toured 9F Maternity, IVF Embryology Lab & Newborn Nursery! (+2 Clout)');
          },
        }],
      });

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
        { cx: 101.2, en: 'PARENT LOUNGE & NURSING ROOM', kr: '보호자 라운지 · 수유실', bg: '#4e4234', acc: '#ffe5ba', headMat: M.pastelMintMat },
      ], [
        { cx: 67.0, x1: 72.5, en: 'PAEDIATRIC WARDS & PICU 1001', kr: '소아입원병실 · 소아중환자실', bg: '#295770', acc: '#c4f0ff', headMat: M.pastelSkyMat },
        { cx: 77.5, x1: 83.5, en: 'PAED ONCOLOGY & NEURO 1002', kr: '소아혈액종양 · 소아신경', bg: '#295770', acc: '#c4f0ff', headMat: M.pastelSkyMat },
        { cx: 87.8, x1: 94.5, en: 'PAEDIATRIC NURSING STATION', kr: '어린이병원 간호스테이션', bg: '#2d5c4e', acc: '#c9ffe6', headMat: M.sageWallMat },
        { cx: 100.5, en: 'PAEDIATRIC ER & ISOLATION', kr: '소아응급 · 무균병실', bg: '#3e4c5c', acc: '#d4f6ff', headMat: M.pastelSkyMat },
      ], 2.85);

      // Playroom Carpet, Round Table & Story Bookcase
      addM(staticGrp, keepGeo(new THREE.CylinderGeometry(3.2, 3.2, 0.04, 24)), M.pastelSkyMat, 1, 1, 1, 83.0, y + 0.03, -84.5);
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
        id: 'sr_10f_paeds', title: '10F Children’s Hospital, Playroom & Development', floor: 0, category: 'town', x: 83.0, y: y, z: -75.5, radius: 5.0,
        actions: [{
          id: '10f_play_visit', label: 'Read Storybooks & Gift Toys in Children’s Playroom', hint: '+30 Fun, +20 Poise & +3 Clout', instant: true,
          onInstant: function (actCtx) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 30, composure: 20 });
            recordDispatchGossip(actCtx, 'Beloved Princess spotted reading storybooks in the 10F Children’s Playroom!', 3, 0);
            actCtx.toast('Children cheered during story hour! (+30 Fun, +3 Clout)');
          },
        }],
      });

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
        { cx: 101.2, en: 'RO WATER TREATMENT & SUPPLY', kr: '역삼투 정수처리실', bg: '#1d4c49', headMat: M.chromeMat },
      ], [
        { cx: 67.5, x1: 75.5, en: 'RADIATION LINAC VAULT & CONTROL', kr: '방사선종양 선형가속기실', bg: '#2f3246', headMat: M.darkSlateMat },
        { cx: 83.5, x1: 93.0, en: 'PALLIATIVE & ONCO CONSULTATION', kr: '종양외래 · 완화의료상담', bg: '#3e3545', headMat: M.oakMat },
        { cx: 100.5, en: 'HAEMODIALYSIS TREATMENT WARD', kr: '인공신장실 · 혈액투석센터', bg: '#1d4c49', headMat: M.medicalBlueMat },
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
        id: 'sr_11f_oncology', title: '11F Oncology, Radiation LINAC & Dialysis Centre', floor: 0, category: 'town', x: 80.0, y: y, z: -75.5, radius: 5.0,
        actions: [{
          id: '11f_support_care', label: 'Lead Oncology & Dialysis Precision Rounds (+₡170)', hint: '+₡170 Crowns & +18 Poise', instant: true,
          onInstant: function (actCtx) {
            actCtx.game.money = (actCtx.game.money || 0) + 170;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 18 });
            actCtx.toast('11F LINAC Radiation, Infusion & Dialysis RO Water verified! (+₡170)');
          },
        }],
      });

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
        { cx: 101.2, en: 'EXECUTIVE LOUNGE & RESTROOMS', kr: '임원라운지 · 귀빈휴게실', bg: '#382b22', acc: '#e8c87e', headMat: M.walnutMat },
      ], [
        { cx: 69.0, x1: 76.5, en: 'HOSPITAL EXECUTIVE BOARDROOM', kr: '병원 대회의실 · 이사회실', bg: '#382b22', acc: '#e8c87e', headMat: M.walnutMat },
        { cx: 82.0, x1: 88.5, en: 'FINANCE · LEGAL · QI & RISK', kr: '재무 · 법무 · 적정진료관리', bg: '#302d2a', acc: '#e8cb88', headMat: M.oakMat },
        { cx: 96.5, en: 'PR · INTL RELATIONS & IT SEC', kr: '대외협력 · 홍보 · 보안관리실', bg: '#2b3440', acc: '#a8e4ff', headMat: M.oakMat },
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
        id: 'sr_12f_exec', title: '12F Executive Boardroom & Hospital Administration', floor: 0, category: 'town', x: 69.0, y: y, z: -74.5, radius: 5.0,
        actions: [{
          id: '12f_board_meeting', label: 'Chair Hospital Executive Board Meeting (+₡250)', hint: '+₡250 Royal Patron Fee & +4 Clout', instant: true,
          onInstant: function (actCtx) {
            actCtx.game.money = (actCtx.game.money || 0) + 250;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 22 });
            recordDispatchGossip(actCtx, 'Royal Leadership: Princess chairs Seoul Royal University Medical Centre Boardroom!', 4, 0);
            actCtx.toast('Board resolution approved! Earned +₡250 Crowns & +4 Clout.');
          },
        }],
      });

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
        { cx: 101.2, en: 'MEDICAL LIBRARY & ARCHIVES', kr: '의학학술도서관 · 열람실', bg: '#3a2d24', acc: '#f2d499', headMat: M.walnutMat },
      ], [
        { cx: 68.5, x1: 76.5, en: 'TIERED MEDICAL LECTURE HALL', kr: '대강의실 · 임상학술세미나', bg: '#382c22', acc: '#f2d499', headMat: M.oakMat },
        { cx: 82.0, x1: 88.5, en: 'CLINICAL TRIALS & ETHICS', kr: '임상시험센터 · 연구윤리심의', bg: '#25443e', acc: '#b6f2db', headMat: M.oakMat },
        { cx: 99.5, en: 'ACADEMIC FACULTY OFFICES', kr: '의과대학 교수연구실', bg: '#3a2d24', acc: '#f2d499', headMat: M.walnutMat },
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
        id: 'sr_13f_research', title: '13F Medical Research Labs & Academic Library', floor: 0, category: 'town', x: 76.5, y: y, z: -75.5, radius: 5.0,
        actions: [{
          id: '13f_grant_review', label: 'Fund Biomedical Discovery & MedTech Research (+₡190)', hint: '+₡190 Crowns, +20 Poise & +3 Clout', instant: true,
          onInstant: function (actCtx) {
            actCtx.game.money = (actCtx.game.money || 0) + 190;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 20, fun: 12 });
            actCtx.toast('Clinical trials & biomedical breakthrough approved! (+₡190)');
          },
        }],
      });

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
        { cx: 101.2, en: 'VIP CONCIERGE & PRIVATE SPA BATH', kr: 'VIP 컨시어지 · 프라이빗 스파', bg: '#3a2b1d', acc: '#eed289', headMat: M.walnutMat },
      ], [
        { cx: 69.0, x1: 77.5, en: 'PRESIDENTIAL SUITE 1401', kr: '프레지덴셜 스위트 1401', bg: '#3a2b1d', acc: '#eed289', headMat: M.walnutMat },
        { cx: 84.5, x1: 92.5, en: 'CHEF PANTRY & SECURITY LOBBY', kr: '전용셰프 팬트리 · 보안데스크', bg: '#322922', acc: '#e8cb88', headMat: M.oakMat },
        { cx: 100.5, en: 'DELUXE VIP SUITE 1404', kr: '디럭스 스위트 1404', bg: '#3a2b1d', acc: '#eed289', headMat: M.walnutMat },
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
            anchor: { x: vs.x, y: y + 0.56, z: vs.z + 0.88, yaw: 0, rigOffsetY: 0.09, floorY: y, exitX: vs.x + 1.5, exitZ: vs.z + 0.8, exitYaw: 0 },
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

      addM(staticGrp, unitBox, M.terrazzoMat, B1_W, 0.16, B1_D, B1_CX, y - 0.08, B1_CZ);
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

      // East Half (x: 95.4..105.6, z: -90.6..-61.4): Enclosed Sky Conservatory & Wellness Spa Pavilion
      addM(staticGrp, unitBox, M.oakFloorMat, 10.2, 0.06, 28.8, 100.5, y + 0.03, B1_CZ);
      addColWallZ(staticGrp, cols, y, 3.05, 95.4, -73.0, -61.6, -67.0, 2.8, M.ivoryWallMat);
      addColWallZ(staticGrp, cols, y, 3.05, 95.4, -90.4, -79.2, -84.8, 2.8, M.ivoryWallMat);
      addM(staticGrp, unitBox, M.oakMat, 10.4, 0.14, 29.0, 100.5, y + 3.15, B1_CZ);
      addM(staticGrp, unitBox, M.glassMat, 6.2, 0.08, 22.0, 100.5, y + 3.24, B1_CZ);
      // Wellness Sofa Lounge (South Conservatory) + Tea Bar & Yoga Studio (North Conservatory)
      addLoungeSofaGroup(staticGrp, cols, 100.2, y, -66.5, M.vipSilkMat);
      addM(staticGrp, unitBox, M.oakMat, 3.4, 0.94, 0.72, 101.0, y + 0.47, -89.0);
      addM(staticGrp, unitBox, M.porcelainMat, 3.48, 0.06, 0.78, 101.0, y + 0.97, -89.0);
      addM(staticGrp, unitBox, M.pastelMintMat, 1.85, 0.04, 0.78, 99.6, y + 0.06, -84.2);
      addM(staticGrp, unitBox, M.pastelPinkMat, 1.85, 0.04, 0.78, 102.2, y + 0.06, -84.2);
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
      addM(staticGrp, unitBox, M.oakFloorMat, 4.6, 0.06, 25.0, 83.0, y + 0.03, -76.0);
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
          id: '15f_meditate', label: 'Meditate & Rest in Rooftop Healing Garden', hint: '+24 Energy/s, +24 Poise/s & +14 Fun/s', pose: 'sit',
          anchor: { x: 81.3, y: y, z: -84.0, yaw: Math.PI * 0.5, rigOffsetY: -0.44, floorY: y, exitX: 83.0, exitZ: -81.8, exitYaw: 0 },
          rates: { energy: 24, composure: 24, fun: 14 }, statusText: 'Meditating high in Seoul Royal’s Sky Healing Garden...',
        }],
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
      addM(heliPad, unitBox, M.darkMetalMat, 5.8, 0.05, 0.22, 0, 2.15, 0.2);
      addM(heliPad, unitBox, M.darkMetalMat, 0.22, 0.05, 5.8, 0, 2.15, 0.2);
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
        actions: [{
          id: '15f_helipad_dispatch', label: 'Coordinate Air Ambulance Rescue Dispatch (+₡240)', hint: '+₡240 Crowns, +18 Poise & +4 Clout', instant: true,
          onInstant: function (actCtx) {
            actCtx.game.money = (actCtx.game.money || 0) + 240;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 18, fun: 10 });
            recordDispatchGossip(actCtx, 'Skyline Rescue: Royal Heiress directs Air Ambulance landing on 15F Helipad!', 4, 0);
            actCtx.toast('Doctor-Heli air rescue coordinated! (+₡240 Crowns & +4 Clout)');
          },
        }],
      });

      kit.mergeStaticGroup(staticGrp);
      return { group: grp, colliders: cols, walls: { wallN: wallN, wallS: wallS, wallE: wallE, wallW: wallW } };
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
        built.group.userData.noMerge = true;
        built.group.userData.noFreeze = true;
        built.def = fd;
        floorCache[key] = built;
      }
      return built;
    }

    function getFloorDefForY(yNow) {
      if (typeof yNow !== 'number') return floorDefByKey.GF;
      if (yNow <= -9.4) return floorDefByKey.B3;
      if (yNow <= -5.5) return floorDefByKey.B2;
      if (yNow <= -1.6) return floorDefByKey.B1;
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
      BOUNDS: { cx: B1_CX, cz: B1_CZ, w: B1_W, d: B1_D, minX: B1_X0, maxX: B1_X1, minZ: B1_Z0, maxZ: B1_Z1 },
      floorDefByKey: floorDefByKey,
      floorCache: floorCache,
      getOrBuildFloor: getOrBuildFloor,
      getFloorDefForY: getFloorDefForY,
      placeSign: placeSign,
      buildKoreanBed: buildKoreanBed,
      buildOperatingTheatre: buildOperatingTheatre,
      buildConsultDesk: buildConsultDesk,
      buildLabBench: buildLabBench,
      buildLinacMachine: buildLinacMachine,
      buildDialysisBay: buildDialysisBay,
      buildMriScanner: buildMriScanner,
      buildCtScanner: buildCtScanner,
    };
  }

  window.CrownHospitalFloors = {
    FLOOR_DEFS: FLOOR_DEFS,
    FLOOR_HEIGHT: FLOOR_HEIGHT,
    createManager: createFloorManager,
  };
})();
