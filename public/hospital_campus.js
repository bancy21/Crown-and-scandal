/* Crown & Scandal 3D — Seoul Royal University Medical Centre
 * Campus Buildings 2–8 (Cancer, Children's, Women's/Maternity, College of Medicine,
 * Research & Innovation, Specialist Outpatient, Rehabilitation & Hydrotherapy Pool),
 * Enclosed Walled Rooms, Glazed Cutaway Facades, Covered Walkways & Campus Navigator UI.
 */
(function () {
  'use strict';

  function buildCampusBuildings(hCtx) {
    const THREE = hCtx.THREE;
    const kit = hCtx.kit;
    const M = hCtx.materials;
    const floorsApi = hCtx.floorsApi;
    const keepGeo = hCtx.keepGeo;
    const campusGroup = hCtx.campusGroup;
    const sharedColliders = hCtx.sharedColliders;
    const walkableFloors = hCtx.walkableFloors;
    const poolZones = hCtx.poolZones;
    const townZones = hCtx.townZones;
    const townDirectory = hCtx.townDirectory;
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

    function addBoxCol(list, x, z, w, d, isWall) {
      list.push({ type: 'box', minX: x - w * 0.5, maxX: x + w * 0.5, minZ: z - d * 0.5, maxZ: z + d * 0.5, isWall: Boolean(isWall) });
    }

    // Wall builders supporting multi-door arrays ([{ c, w }, ...]) or single doorCenter/doorW
    function addWallX(parent, list, floorY, h, z, x0, x1, doorSpec, doorW, mat, opts) {
      const t = 0.22;
      const wMat = mat || M.ivoryWallMat;
      const o = opts || {};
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
          addSpanX(parent, list, floorY, h, t, z, curX, g0, wMat, o.glazed);
        }
        if (g1 - g0 > 0.4) {
          const lH = Math.max(0.4, h - 2.45);
          addM(parent, unitBox, M.champagneMat, g1 - g0, lH, t + 0.03, (g0 + g1) * 0.5, floorY + h - lH * 0.5, z);
          addM(parent, unitBox, M.oakMat, 0.08, 2.45, t + 0.04, g0 + 0.04, floorY + 1.225, z);
          addM(parent, unitBox, M.oakMat, 0.08, 2.45, t + 0.04, g1 - 0.04, floorY + 1.225, z);
        }
        curX = Math.max(curX, g1);
      }
      if (endX - curX > 0.14) {
        addSpanX(parent, list, floorY, h, t, z, curX, endX, wMat, o.glazed);
      }
    }

    function addSpanX(parent, list, floorY, h, t, z, xa, xb, wMat, glazed) {
      const wSeg = xb - xa;
      const xc = (xa + xb) * 0.5;
      if (glazed && wSeg > 2.2) {
        addM(parent, unitBox, wMat, wSeg, 1.05, t, xc, floorY + 0.525, z);
        addM(parent, unitBox, M.glassMat, wSeg - 0.36, h - 1.35, 0.10, xc, floorY + 1.05 + (h - 1.35) * 0.5, z);
        addM(parent, unitBox, M.champagneMat, wSeg, 0.30, t + 0.02, xc, floorY + h - 0.15, z);
        addM(parent, unitBox, M.oakMat, 0.16, h, t + 0.03, xa + 0.08, floorY + h * 0.5, z);
        addM(parent, unitBox, M.oakMat, 0.16, h, t + 0.03, xb - 0.08, floorY + h * 0.5, z);
      } else {
        addM(parent, unitBox, wMat, wSeg, h, t, xc, floorY + h * 0.5, z);
      }
      addBoxCol(list, xc, z, wSeg, t + 0.08, true);
    }

    function addWallZ(parent, list, floorY, h, x, z0, z1, doorSpec, doorW, mat, opts) {
      const t = 0.22;
      const wMat = mat || M.ivoryWallMat;
      const o = opts || {};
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
          addSpanZ(parent, list, floorY, h, t, x, curZ, g0, wMat, o.glazed);
        }
        if (g1 - g0 > 0.4) {
          const lH = Math.max(0.4, h - 2.45);
          addM(parent, unitBox, M.champagneMat, t + 0.03, lH, g1 - g0, x, floorY + h - lH * 0.5, (g0 + g1) * 0.5);
          addM(parent, unitBox, M.oakMat, t + 0.04, 2.45, 0.08, x, floorY + 1.225, g0 + 0.04);
          addM(parent, unitBox, M.oakMat, t + 0.04, 2.45, 0.08, x, floorY + 1.225, g1 - 0.04);
        }
        curZ = Math.max(curZ, g1);
      }
      if (endZ - curZ > 0.14) {
        addSpanZ(parent, list, floorY, h, t, x, curZ, endZ, wMat, o.glazed);
      }
    }

    function addSpanZ(parent, list, floorY, h, t, x, za, zb, wMat, glazed) {
      const dSeg = zb - za;
      const zc = (za + zb) * 0.5;
      if (glazed && dSeg > 2.2) {
        addM(parent, unitBox, wMat, t, 1.05, dSeg, x, floorY + 0.525, zc);
        addM(parent, unitBox, M.glassMat, 0.10, h - 1.35, dSeg - 0.36, x, floorY + 1.05 + (h - 1.35) * 0.5, zc);
        addM(parent, unitBox, M.champagneMat, t + 0.02, 0.30, dSeg, x, floorY + h - 0.15, zc);
        addM(parent, unitBox, M.oakMat, t + 0.03, h, 0.16, x, floorY + h * 0.5, za + 0.08);
        addM(parent, unitBox, M.oakMat, t + 0.03, h, 0.16, x, floorY + h * 0.5, zb - 0.08);
      } else {
        addM(parent, unitBox, wMat, t, h, dSeg, x, floorY + h * 0.5, zc);
      }
      addBoxCol(list, x, zc, t + 0.08, dSeg, true);
    }

    function addSofaSet(parent, cols, x, y, z, mat) {
      addM(parent, unitBox, mat || M.creamFabricMat, 2.1, 0.42, 0.82, x, y + 0.21, z);
      addM(parent, unitBox, mat || M.creamFabricMat, 2.1, 0.46, 0.16, x, y + 0.54, z - 0.33);
      addM(parent, unitBox, M.oakMat, 1.05, 0.34, 0.58, x, y + 0.17, z + 0.96);
      addBoxCol(cols, x, z + 0.2, 2.2, 1.5);
    }

    function addIndoorPlant(parent, cols, x, y, z) {
      addM(parent, unitCyl, M.oakMat, 0.42, 0.48, 0.42, x, y + 0.24, z);
      addM(parent, unitCyl, M.trunkMat, 0.11, 0.96, 0.11, x, y + 0.80, z);
      addM(parent, keepGeo(new THREE.DodecahedronGeometry(0.50, 1)), M.foliageMat, 1, 1.15, 1, x, y + 1.45, z);
      addBoxCol(cols, x, z, 0.5, 0.5);
    }

    const buildings = [];
    const buildingDefs = [
      { id: 'b2_cancer', code: 'B2', name: 'Seoul Royal Cancer Centre', kr: '암센터 · 방사선 · 항암', cx: 38.0, cz: -76.0, w: 24.0, d: 20.0, h: 11.4, accent: '#234a5c', doorE: -76.0, doorS: 38.0, entryX: 46.5, entryZ: -76.0, entryYaw: -Math.PI * 0.5 },
      { id: 'b3_children', code: 'B3', name: 'Seoul Royal Children’s Hospital', kr: '어린이병원 · 소아응급 · NICU', cx: 38.0, cz: -110.0, w: 24.0, d: 20.0, h: 11.4, accent: '#2e6880', doorE: -110.0, doorN: 38.0, doorS: 38.0, entryX: 46.5, entryZ: -110.0, entryYaw: -Math.PI * 0.5 },
      { id: 'b4_women', code: 'B4', name: 'Women’s & Maternity Hospital', kr: '여성 · 모성 · 난임IVF병원', cx: 38.0, cz: -144.0, w: 24.0, d: 20.0, h: 11.4, accent: '#6d3e53', doorE: -144.0, doorS: 38.0, entryX: 46.5, entryZ: -144.0, entryYaw: -Math.PI * 0.5 },
      { id: 'b5_college', code: 'B5', name: 'College of Medicine', kr: '의과대학 · 강의실 · 해부실습', cx: 130.0, cz: -76.0, w: 24.0, d: 20.0, h: 11.4, accent: '#3c3128', doorW: -76.0, doorS: 130.0, entryX: 121.5, entryZ: -76.0, entryYaw: Math.PI * 0.5 },
      { id: 'b6_research', code: 'B6', name: 'Research & Innovation Centre', kr: '의생명연구원 · AI로봇의학', cx: 130.0, cz: -110.0, w: 24.0, d: 20.0, h: 11.4, accent: '#1d4456', doorW: -110.0, doorN: 130.0, doorS: 130.0, entryX: 121.5, entryZ: -110.0, entryYaw: Math.PI * 0.5 },
      { id: 'b7_outpatient', code: 'B7', name: 'Specialist Outpatient Centre', kr: '전문외래진료센터', cx: 130.0, cz: -144.0, w: 24.0, d: 20.0, h: 11.4, accent: '#2c4f44', doorW: -144.0, doorS: 130.0, entryX: 121.5, entryZ: -144.0, entryYaw: Math.PI * 0.5 },
      { id: 'b8_rehab', code: 'B8', name: 'Rehabilitation & Hydrotherapy Centre', kr: '재활의학센터 · 수중치료풀', cx: 84.0, cz: -124.0, w: 32.0, d: 22.0, h: 8.4, accent: '#275948', doorS: 84.0, doorW: -124.0, doorE: -124.0, entryX: 84.0, entryZ: -115.5, entryYaw: Math.PI },
    ];

    // Standard enclosed cross-wing partition template for 24x20 Campus Buildings (B2..B7)
    // Leaves a clear 4.0m E-W Corridor (z: cz-2..cz+2) & wide N-S Reception Hall (x: cx-4..cx+4, or cx-3.5..cx+3.5 if doorN)
    function buildStandardCampusPartitions(b, intStatic, cols, y, wallH, cfg) {
      const cx = b.cx;
      const cz = b.cz;
      const x0 = cx - b.w * 0.5;
      const x1 = cx + b.w * 0.5;
      const z0 = cz - b.d * 0.5;
      const z1 = cz + b.d * 0.5;
      const splitMidX = cfg.hasDoorN ? 3.6 : 4.0;
      const wMatN = cfg.northWallMat || M.ivoryWallMat;
      const wMatS = cfg.southWallMat || M.ivoryWallMat;

      // North Wing Enclosure (z = cz - 2.0): separates NW, N-Mid (if no central passthrough corridor), NE rooms
      const northDoors = [{ c: cx - 8.0, w: 2.6 }, { c: cx + 8.0, w: 2.6 }];
      if (!cfg.hasDoorN) northDoors.push({ c: cx, w: 2.8 });
      addWallX(intStatic, cols, y, wallH, cz - 2.0, x0 + 0.14, x1 - 0.14, northDoors, 0, wMatN);
      addWallZ(intStatic, cols, y, wallH, cx - splitMidX, z0 + 0.14, cz - 2.0, null, 0, wMatN);
      addWallZ(intStatic, cols, y, wallH, cx + splitMidX, z0 + 0.14, cz - 2.0, null, 0, wMatN);

      // South Wing Side Rooms (x = cx +/- 4.0, z = cz + 2.0 .. z1) with wide doorways from BOTH corridor & lobby!
      addWallX(intStatic, cols, y, wallH, cz + 2.0, x0 + 0.14, cx - 4.0, cx - 8.0, 2.6, wMatS);
      addWallX(intStatic, cols, y, wallH, cz + 2.0, cx + 4.0, x1 - 0.14, cx + 8.0, 2.6, wMatS);
      addWallZ(intStatic, cols, y, wallH, cx - 4.0, cz + 2.0, z1 - 0.14, cz + 6.0, 2.6, wMatS);
      addWallZ(intStatic, cols, y, wallH, cx + 4.0, cz + 2.0, z1 - 0.14, cz + 6.0, 2.6, wMatS);

      // Room doorway signs facing corridor (at height y + 2.55)
      if (cfg.signs) {
        cfg.signs.forEach(function (s) {
          floorsApi.placeSign(intStatic, s.en, s.kr, s.x, y + 2.55, s.z, s.ry || 0, b.accent, s.acc || '#f2d99b', s.w || 2.4, 0.44);
        });
      }

      // Instanced ceiling lighting strips for corridor + rooms (1 draw call!)
      addInstBoxes(intStatic, M.warmGlowMat, [
        { x: cx - 7.5, y: y + 3.05, z: cz, sx: 5.0, sy: 0.05, sz: 0.36 },
        { x: cx + 7.5, y: y + 3.05, z: cz, sx: 5.0, sy: 0.05, sz: 0.36 },
        { x: cx, y: y + 3.05, z: cz + 4.5, sx: 0.36, sy: 0.05, sz: 6.0 },
        { x: cx - 8.0, y: y + 3.05, z: cz - 6.0, sx: 3.4, sy: 0.05, sz: 0.34 },
        { x: cx + 8.0, y: y + 3.05, z: cz - 6.0, sx: 3.4, sy: 0.05, sz: 0.34 },
        { x: cx - 8.0, y: y + 3.05, z: cz + 6.0, sx: 3.4, sy: 0.05, sz: 0.34 },
        { x: cx + 8.0, y: y + 3.05, z: cz + 6.0, sx: 3.4, sy: 0.05, sz: 0.34 },
      ]);
    }

    function buildExteriorAndInteriorShell(b) {
      const y = 0.12;
      const x0 = b.cx - b.w * 0.5;
      const x1 = b.cx + b.w * 0.5;
      const z0 = b.cz - b.d * 0.5;
      const z1 = b.cz + b.d * 0.5;
      const wallH = 3.6;
      const roomWallH = 2.95;

      const shellGrp = new THREE.Group();
      const roofGrp = new THREE.Group();
      const intGrp = new THREE.Group();
      const intStatic = new THREE.Group();
      intGrp.add(intStatic);
      intGrp.userData.noMerge = true;
      intGrp.userData.noFreeze = true;
      shellGrp.userData.noMerge = true;
      roofGrp.userData.noMerge = true;

      const cols = [];
      // Floor slab pad + zone registration
      const fMat = b.id === 'b3_children' ? M.oakFloorMat : (b.id === 'b8_rehab' ? M.terrazzoFloorMat : M.marbleFloorMat);
      addM(shellGrp, unitBox, fMat, b.w, 0.16, b.d, b.cx, 0.08, b.cz);
      walkableFloors.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, y: y });
      townZones.push({ minX: x0 - 0.5, maxX: x1 + 0.5, minZ: z0 - 0.5, maxZ: z1 + 0.5, label: b.name + ' (' + b.kr + ')' });

      // Ground-level SEPARATE N/S/E/W perimeter walls with glazed curtain windows + clear doorways!
      const wallN = new THREE.Group();
      const wallS = new THREE.Group();
      const wallE = new THREE.Group();
      const wallW = new THREE.Group();
      addWallX(wallN, sharedColliders, y, wallH, z0, x0, x1, b.doorN || null, 3.2, M.ivoryWallMat, { glazed: true });
      addWallX(wallS, sharedColliders, y, wallH, z1, x0, x1, b.doorS || null, 3.4, M.ivoryWallMat, { glazed: true });
      addWallZ(wallW, sharedColliders, y, wallH, x0, z0, z1, b.doorW || null, 3.2, M.ivoryWallMat, { glazed: true });
      addWallZ(wallE, sharedColliders, y, wallH, x1, z0, z1, b.doorE || null, 3.2, M.ivoryWallMat, { glazed: true });
      [wallN, wallS, wallE, wallW].forEach(function (wg) {
        kit.mergeStaticGroup(wg);
        shellGrp.add(wg);
      });

      // Upper architectural glass-and-ivory curtain facade & parapet (toggles off when player enters building!)
      const upperH = b.h - wallH;
      addM(roofGrp, unitBox, M.ivoryWallMat, b.w + 0.2, upperH, 0.28, b.cx, y + wallH + upperH * 0.5, z0);
      addM(roofGrp, unitBox, M.ivoryWallMat, b.w + 0.2, upperH, 0.28, b.cx, y + wallH + upperH * 0.5, z1);
      addM(roofGrp, unitBox, M.ivoryWallMat, 0.28, upperH, b.d, x0, y + wallH + upperH * 0.5, b.cz);
      addM(roofGrp, unitBox, M.ivoryWallMat, 0.28, upperH, b.d, x1, y + wallH + upperH * 0.5, b.cz);
      addM(roofGrp, unitBox, M.curtainGlassMat, b.w - 2.4, upperH - 1.0, b.d + 0.1, b.cx, y + wallH + upperH * 0.5, b.cz);
      addM(roofGrp, unitBox, M.darkSlateMat, b.w + 0.6, 0.28, b.d + 0.6, b.cx, y + b.h + 0.14, b.cz);
      addM(roofGrp, unitBox, M.champagneMat, b.w + 0.72, 0.16, b.d + 0.72, b.cx, y + b.h + 0.30, b.cz);
      // Interior signage & canopies kept on exterior shell/doorways
      if (b.doorS) {
        floorsApi.placeSign(roofGrp, b.code + ' · ' + b.name.toUpperCase(), b.kr, b.cx, y + 3.85, z1 + 0.24, 0, b.accent, '#f2d99b', 5.4, 0.68);
        addM(roofGrp, unitBox, M.champagneMat, 5.2, 0.14, 2.4, b.cx, y + 3.45, z1 + 1.2);
        addM(roofGrp, unitBox, M.glassMat, 4.8, 0.06, 2.1, b.cx, y + 3.40, z1 + 1.2);
      }
      if (b.doorE) {
        floorsApi.placeSign(roofGrp, b.code + ' · ' + b.name.toUpperCase(), b.kr, x1 + 0.24, y + 3.85, b.cz, Math.PI * 0.5, b.accent, '#f2d99b', 5.0, 0.64);
      }
      if (b.doorW) {
        floorsApi.placeSign(roofGrp, b.code + ' · ' + b.name.toUpperCase(), b.kr, x0 - 0.24, y + 3.85, b.cz, -Math.PI * 0.5, b.accent, '#f2d99b', 5.0, 0.64);
      }

      // -----------------------------------------------------------
      // ENCLOSED ROOM PARTITIONS + RICH EQUIPMENT PER BUILDING
      // -----------------------------------------------------------
      if (b.id === 'b2_cancer') {
        buildStandardCampusPartitions(b, intStatic, cols, y, roomWallH, {
          northWallMat: M.mriShieldMat,
          signs: [
            { en: 'RADIATION LINAC BUNKER', kr: '방사선치료실', x: b.cx - 8.0, z: b.cz - 1.84 },
            { en: 'CT SIM & TUMOUR BOARD', kr: 'CT모의치료 · 종양회의실', x: b.cx, z: b.cz - 1.84 },
            { en: 'CHEMOTHERAPY INFUSION', kr: '항암주사치료실', x: b.cx + 8.0, z: b.cz - 1.84 },
            { en: 'ONCOLOGY PHARMACY', kr: '항암무균조제실', x: b.cx - 8.0, z: b.cz + 1.84, ry: Math.PI },
            { en: 'COUNSELLING & WASHROOM', kr: '가족상담실 · 화장실', x: b.cx + 8.0, z: b.cz + 1.84, ry: Math.PI },
          ],
        });
        // Central Oncology Reception + Lobby Seating
        const rd = floorsApi.buildConsultDesk();
        rd.position.set(b.cx, y, b.cz + 3.6);
        intGrp.add(rd);
        addBoxCol(cols, b.cx, b.cz + 3.6, 1.7, 0.9);
        addSofaSet(intStatic, cols, b.cx - 1.6, y, b.cz + 6.8, M.creamFabricMat);
        addIndoorPlant(intStatic, cols, b.cx + 2.8, y, b.cz + 7.2);

        // NW: Shielded LINAC Bunker
        const linac = floorsApi.buildLinacMachine();
        linac.position.set(b.cx - 8.0, y, b.cz - 6.2);
        intGrp.add(linac);
        addBoxCol(cols, b.cx - 8.0, b.cz - 6.2, 2.0, 3.0);

        // N-Mid: CT Simulator
        const ct = floorsApi.buildCtScanner();
        ct.position.set(b.cx, y, b.cz - 6.2);
        intGrp.add(ct);
        addBoxCol(cols, b.cx, b.cz - 6.2, 2.2, 2.2);

        // NE: Chemotherapy Infusion Chairs
        [5.8, 8.2, 10.4].forEach(function (ox) {
          const bay = floorsApi.buildDialysisBay();
          bay.position.set(b.cx + ox, y, b.cz - 6.6);
          intGrp.add(bay);
          addBoxCol(cols, b.cx + ox, b.cz - 6.6, 1.4, 1.4);
        });

        // SW: Oncology Pharmacy & Mixing Bench
        const phB2 = kit.buildPharmacyShelves ? kit.buildPharmacyShelves('sr_b2_cancer_spot') : floorsApi.buildLabBench();
        phB2.position.set(b.cx - 8.2, y, b.cz + 7.4);
        intGrp.add(phB2);
        addBoxCol(cols, b.cx - 8.2, b.cz + 7.4, 2.4, 0.9);
        const mixBench = floorsApi.buildLabBench();
        mixBench.position.set(b.cx - 8.2, y, b.cz + 4.4);
        intGrp.add(mixBench);
        addBoxCol(cols, b.cx - 8.2, b.cz + 4.4, 2.2, 0.9);

        // SE: Family Counselling Lounge + Accessible Restroom
        addSofaSet(intStatic, cols, b.cx + 6.8, y, b.cz + 6.4, M.creamFabricMat);
        if (hCtx.placeToilet) hCtx.placeToilet(intGrp, cols, { id: 'sr_b2_toilet', title: 'Cancer Centre Accessible Toilet', floor: 0, rustic: true, x: b.cx + 10.2, y: y, z: b.cz + 8.0, yaw: -Math.PI * 0.5 });

        const spot = {
          id: 'sr_b2_cancer_spot', title: 'Building 2 · Seoul Royal Cancer Centre', floor: 0, category: 'town',
          x: b.cx, y: y, z: b.cz + 1.5, radius: 4.5,
          actions: [{
            id: 'b2_cancer_rounds', label: 'Visit Cancer Centre, LINAC & Infusion Lounge (+₡160)', hint: '+₡160 Crowns, +18 Poise & +3 Clout', instant: true,
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 160;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 18, energy: 25 });
              recordDispatchGossip(actCtx, 'Patron of Hope: Princess visits patients at Seoul Royal Cancer Centre!', 3, 0);
              actCtx.toast('Cancer Centre Infusion & Oncology Pharmacy supported! (+₡160)');
            },
          }],
        };
        registerSpot(spot);
        townDirectory.push(spot);
      } else if (b.id === 'b3_children') {
        buildStandardCampusPartitions(b, intStatic, cols, y, roomWallH, {
          hasDoorN: true,
          northWallMat: M.pastelSkyMat,
          southWallMat: M.pastelMintMat,
          signs: [
            { en: 'PAEDIATRIC ER BAY', kr: '소아응급처치실', x: b.cx - 7.8, z: b.cz - 1.84 },
            { en: 'NICU NEONATAL VIEWING', kr: '신생아집중치료실', x: b.cx + 7.8, z: b.cz - 1.84 },
            { en: 'CHILD WARD & PLAYROOM', kr: '소아병동 · 놀이방', x: b.cx - 8.0, z: b.cz + 1.84, ry: Math.PI },
            { en: 'SPEECH & SENSORY CLINIC', kr: '아동발달 · 언어치료실', x: b.cx + 8.0, z: b.cz + 1.84, ry: Math.PI },
          ],
        });
        // Central Play Atrium Carpet (preserves straight N-S passthrough to doorN & doorS!)
        addM(intStatic, keepGeo(new THREE.CylinderGeometry(2.8, 2.8, 0.04, 24)), M.pastelSkyMat, 1, 1, 1, b.cx, y + 0.03, b.cz);
        const childDesk = floorsApi.buildConsultDesk();
        childDesk.position.set(b.cx - 2.2, y, b.cz + 5.2);
        intGrp.add(childDesk);
        addBoxCol(cols, b.cx - 2.2, b.cz + 5.2, 1.6, 0.85);
        addIndoorPlant(intStatic, cols, b.cx + 2.6, y, b.cz + 6.4);

        // NW: Paediatric ER & Treatment Beds
        [-9.2, -6.2].forEach(function (ox) {
          const pb = floorsApi.buildKoreanBed({ paed: true });
          pb.position.set(b.cx + ox, y, b.cz - 6.6);
          intGrp.add(pb);
          addBoxCol(cols, b.cx + ox, b.cz - 6.6, 2.0, 2.1);
        });

        // NE: NICU Incubator Gallery
        [5.8, 9.2].forEach(function (ox) {
          addM(intStatic, unitBox, M.ivoryMat, 1.25, 0.92, 0.82, b.cx + ox, y + 0.46, b.cz - 6.4);
          addM(intStatic, unitBox, M.glassMat, 1.18, 0.56, 0.76, b.cx + ox, y + 1.18, b.cz - 6.4);
          addM(intStatic, unitBox, M.pastelSkyMat, 0.95, 0.08, 0.58, b.cx + ox, y + 0.95, b.cz - 6.4);
          addBoxCol(cols, b.cx + ox, b.cz - 6.4, 1.35, 0.9);
        });

        // SW: Child Playroom & Paediatric Bed
        const swBed = floorsApi.buildKoreanBed({ paed: true });
        swBed.position.set(b.cx - 9.4, y, b.cz + 6.4);
        intGrp.add(swBed);
        addBoxCol(cols, b.cx - 9.4, b.cz + 6.4, 2.0, 2.1);
        addM(intStatic, unitBox, M.pastelMintMat, 2.4, 1.25, 0.62, b.cx - 6.4, y + 0.625, b.cz + 8.6);
        addBoxCol(cols, b.cx - 6.4, b.cz + 8.6, 2.5, 0.72);

        // SE: Speech / Child Dev + Accessible Washroom
        const speechDesk = floorsApi.buildConsultDesk();
        speechDesk.position.set(b.cx + 7.2, y, b.cz + 5.6);
        intGrp.add(speechDesk);
        addBoxCol(cols, b.cx + 7.2, b.cz + 5.6, 1.6, 0.85);
        if (hCtx.placeToilet) hCtx.placeToilet(intGrp, cols, { id: 'sr_b3_toilet', title: 'Children’s Paediatric Washroom', floor: 0, rustic: true, x: b.cx + 10.2, y: y, z: b.cz + 8.0, yaw: -Math.PI * 0.5 });

        const spot = {
          id: 'sr_b3_children_spot', title: 'Building 3 · Seoul Royal Children’s Hospital', floor: 0, category: 'town',
          x: b.cx, y: y, z: b.cz + 1.5, radius: 4.5,
          actions: [{
            id: 'b3_children_play', label: 'Lead Paediatric Healing & Toy Gift Event (+₡150)', hint: '+30 Fun, +20 Poise & +3 Clout', instant: true,
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 150;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 30, composure: 20 });
              recordDispatchGossip(actCtx, 'Beloved Princess delights families inside Seoul Royal Children’s Hospital!', 3, 0);
              actCtx.toast('Children’s Hospital playroom & paediatric NICU supported! (+₡150)');
            },
          }],
        };
        registerSpot(spot);
        townDirectory.push(spot);
      } else if (b.id === 'b4_women') {
        buildStandardCampusPartitions(b, intStatic, cols, y, roomWallH, {
          southWallMat: M.pastelPinkMat,
          signs: [
            { en: 'IVF & EMBRYOLOGY LAB', kr: '난임시술 · 배아연구실', x: b.cx - 8.0, z: b.cz - 1.84 },
            { en: 'PRENATAL ULTRASOUND', kr: '산전정밀초음파실', x: b.cx, z: b.cz - 1.84 },
            { en: 'DELIVERY & C-SECTION SUITE', kr: '분만 · 제왕절개수술실', x: b.cx + 8.0, z: b.cz - 1.84 },
            { en: 'POSTPARTUM MOTHER SUITES', kr: '모자병동 · 산후회복실', x: b.cx - 8.0, z: b.cz + 1.84, ry: Math.PI },
            { en: 'BREAST HEALTH & LACTATION', kr: '유방건강 · 모유수유실', x: b.cx + 8.0, z: b.cz + 1.84, ry: Math.PI },
          ],
        });
        // Maternity Reception & Waiting Lounge
        const matDesk = floorsApi.buildConsultDesk();
        matDesk.position.set(b.cx, y, b.cz + 3.6);
        intGrp.add(matDesk);
        addBoxCol(cols, b.cx, b.cz + 3.6, 1.6, 0.85);
        addSofaSet(intStatic, cols, b.cx - 1.2, y, b.cz + 6.8, M.creamFabricMat);

        // NW: IVF Clean Lab
        const ivf = floorsApi.buildLabBench();
        ivf.position.set(b.cx - 8.0, y, b.cz - 6.6);
        intGrp.add(ivf);
        addBoxCol(cols, b.cx - 8.0, b.cz - 6.6, 2.3, 0.9);

        // N-Mid: Prenatal Ultrasound Room
        const usDesk = floorsApi.buildConsultDesk();
        usDesk.position.set(b.cx, y, b.cz - 6.2);
        intGrp.add(usDesk);
        addBoxCol(cols, b.cx, b.cz - 6.2, 1.6, 0.85);

        // NE: Delivery & C-Section Suite
        const cs = floorsApi.buildOperatingTheatre('DELIVERY & C-SECTION SUITE', '분만 · 제왕절개수술실');
        cs.position.set(b.cx + 8.0, y, b.cz - 6.0);
        intGrp.add(cs);
        addBoxCol(cols, b.cx + 8.0, b.cz - 6.0, 2.2, 1.8);

        // SW: Postpartum Suites
        const mBed = floorsApi.buildKoreanBed({ vip: true });
        mBed.position.set(b.cx - 8.0, y, b.cz + 6.4);
        intGrp.add(mBed);
        addBoxCol(cols, b.cx - 8.0, b.cz + 6.4, 2.2, 2.2);

        // SE: Breast Health & Lactation Suite + Toilet
        addSofaSet(intStatic, cols, b.cx + 6.8, y, b.cz + 6.2, M.pastelPinkMat);
        if (hCtx.placeToilet) hCtx.placeToilet(intGrp, cols, { id: 'sr_b4_toilet', title: 'Maternity Accessible Restroom', floor: 0, rustic: true, x: b.cx + 10.2, y: y, z: b.cz + 8.0, yaw: -Math.PI * 0.5 });

        const spot = {
          id: 'sr_b4_women_spot', title: 'Building 4 · Women’s, Maternity & Fertility Hospital', floor: 0, category: 'town',
          x: b.cx, y: y, z: b.cz + 1.2, radius: 4.5,
          actions: [{
            id: 'b4_women_visit', label: 'Tour Maternity Suites, IVF Lab & Breast Health (+₡150)', hint: '+₡150 Crowns, +20 Poise & +25 Energy', instant: true,
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 150;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 20, energy: 25 });
              actCtx.toast('Women’s & Maternity Hospital wellness & IVF centres inspected! (+₡150)');
            },
          }],
        };
        registerSpot(spot);
        townDirectory.push(spot);
      } else if (b.id === 'b5_college') {
        // B5: North Half split into Tiered Lecture Theatre (West) & Medical Library (East); South split into Simulation Ward & Anatomy Lab!
        addWallX(intStatic, cols, y, roomWallH, b.cz - 2.0, x0 + 0.14, x1 - 0.14, [{ c: b.cx - 6.0, w: 3.0 }, { c: b.cx + 6.0, w: 3.0 }], 0, M.ivoryWallMat);
        addWallZ(intStatic, cols, y, roomWallH, b.cx, z0 + 0.14, b.cz - 2.0, null, 0, M.ivoryWallMat);
        addWallX(intStatic, cols, y, roomWallH, b.cz + 2.0, x0 + 0.14, b.cx - 4.0, b.cx - 8.0, 2.6, M.ivoryWallMat);
        addWallX(intStatic, cols, y, roomWallH, b.cz + 2.0, b.cx + 4.0, x1 - 0.14, b.cx + 8.0, 2.6, M.ivoryWallMat);
        addWallZ(intStatic, cols, y, roomWallH, b.cx - 4.0, b.cz + 2.0, z1 - 0.14, b.cz + 6.0, 2.6, M.ivoryWallMat);
        addWallZ(intStatic, cols, y, roomWallH, b.cx + 4.0, b.cz + 2.0, z1 - 0.14, b.cz + 6.0, 2.6, M.ivoryWallMat);
        floorsApi.placeSign(intStatic, 'MEDICAL LECTURE THEATRE', '의과대학 대강의실', b.cx - 6.0, y + 2.55, b.cz - 1.84, 0, b.accent, '#f5d896', 2.8, 0.44);
        floorsApi.placeSign(intStatic, 'MEDICAL LIBRARY & ARCHIVE', '의학도서관 · 자료실', b.cx + 6.0, y + 2.55, b.cz - 1.84, 0, b.accent, '#f5d896', 2.8, 0.44);
        floorsApi.placeSign(intStatic, 'CLINICAL SIMULATION WARD', '임상술기 시뮬레이션실', b.cx - 8.0, y + 2.55, b.cz + 1.84, Math.PI, b.accent, '#f5d896', 2.6, 0.44);
        floorsApi.placeSign(intStatic, 'ANATOMY & PATHOLOGY LAB', '해부 · 병리실습실', b.cx + 8.0, y + 2.55, b.cz + 1.84, Math.PI, b.accent, '#f5d896', 2.6, 0.44);

        addInstBoxes(intStatic, M.warmGlowMat, [
          { x: b.cx - 7.5, y: y + 3.05, z: b.cz, sx: 5.0, sy: 0.05, sz: 0.36 },
          { x: b.cx + 7.5, y: y + 3.05, z: b.cz, sx: 5.0, sy: 0.05, sz: 0.36 },
          { x: b.cx - 6.0, y: y + 3.05, z: b.cz - 6.0, sx: 5.5, sy: 0.05, sz: 0.36 },
          { x: b.cx + 6.0, y: y + 3.05, z: b.cz - 6.0, sx: 5.5, sy: 0.05, sz: 0.36 },
          { x: b.cx - 8.0, y: y + 3.05, z: b.cz + 6.0, sx: 3.4, sy: 0.05, sz: 0.34 },
          { x: b.cx + 8.0, y: y + 3.05, z: b.cz + 6.0, sx: 3.4, sy: 0.05, sz: 0.34 },
        ]);

        // Tiered Lecture Podium & Stepped Desk Rows (NW Hall)
        addM(intStatic, unitBox, M.walnutMat, 5.4, 0.95, 1.0, b.cx - 6.0, y + 0.475, b.cz - 8.2);
        addBoxCol(cols, b.cx - 6.0, b.cz - 8.2, 5.5, 1.1);
        [-6.2, -4.4].forEach(function (rz) {
          addM(intStatic, unitBox, M.oakMat, 7.6, 0.74, 0.78, b.cx - 6.0, y + 0.37, b.cz + rz);
          addBoxCol(cols, b.cx - 6.0, b.cz + rz, 7.7, 0.88);
        });

        // Medical Library Bookstacks & Reading Table (NE Hall)
        [-8.0, -5.2].forEach(function (bz2) {
          addM(intStatic, unitBox, M.walnutMat, 5.2, 2.25, 0.55, b.cx + 6.2, y + 1.125, b.cz + bz2);
          addBoxCol(cols, b.cx + 6.2, b.cz + bz2, 5.3, 0.65);
        });

        // Student Commons Podium & Lounge
        addSofaSet(intStatic, cols, b.cx, y, b.cz + 6.4, M.creamFabricMat);

        // SW: Clinical Simulation Ward
        const simBed = floorsApi.buildKoreanBed({ noGuardian: true });
        simBed.position.set(b.cx - 8.0, y, b.cz + 6.4);
        intGrp.add(simBed);
        addBoxCol(cols, b.cx - 8.0, b.cz + 6.4, 1.4, 2.2);

        // SE: Anatomy & Pathology Lab
        const anatLab = floorsApi.buildLabBench();
        anatLab.position.set(b.cx + 8.0, y, b.cz + 6.4);
        intGrp.add(anatLab);
        addBoxCol(cols, b.cx + 8.0, b.cz + 6.4, 2.3, 0.9);

        const spot = {
          id: 'sr_b5_college_spot', title: 'Building 5 · Seoul Royal College of Medicine', floor: 0, category: 'schools',
          x: b.cx, y: y, z: b.cz + 1.5, radius: 4.5,
          actions: [{
            id: 'b5_med_lecture', label: 'Deliver Keynote Lecture & Clinical Sim Demo (+₡170)', hint: '+₡170 Crowns, +25 Poise & +4 Clout', instant: true,
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 170;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 25, fun: 12 });
              recordDispatchGossip(actCtx, 'Medical Scholars applaud Royal Heiress lecture at Seoul Royal College of Medicine!', 4, 0);
              actCtx.toast('Medical lecture & clinical skills simulation acclaimed! (+₡170)');
            },
          }],
        };
        registerSpot(spot);
        townDirectory.push(spot);
      } else if (b.id === 'b6_research') {
        buildStandardCampusPartitions(b, intStatic, cols, y, roomWallH, {
          hasDoorN: true,
          northWallMat: M.tileWallMat,
          southWallMat: M.mriShieldMat,
          signs: [
            { en: 'GENOMICS WET LAB', kr: '유전체 · 분자생물학실', x: b.cx - 7.8, z: b.cz - 1.84 },
            { en: 'AI SURGICAL ROBOTICS', kr: 'AI 수술로봇 시험실', x: b.cx + 7.8, z: b.cz - 1.84 },
            { en: 'CRYO BIOBANK VAULT', kr: '인체유래물 · 바이오뱅크', x: b.cx - 8.0, z: b.cz + 1.84, ry: Math.PI },
            { en: 'AI SERVER & SEMINAR', kr: '의료빅데이터 · 세미나실', x: b.cx + 8.0, z: b.cz + 1.84, ry: Math.PI },
          ],
        });
        // Security Check-In Desk tucked to side so N-S spine to doorN/doorS remains clear
        const secDesk = floorsApi.buildConsultDesk();
        secDesk.position.set(b.cx - 2.1, y, b.cz + 5.0);
        intGrp.add(secDesk);
        addBoxCol(cols, b.cx - 2.1, b.cz + 5.0, 1.6, 0.85);

        // NW: Genomics Wet Labs
        [-9.4, -6.2].forEach(function (lx) {
          const lb = floorsApi.buildLabBench();
          lb.position.set(b.cx + lx, y, b.cz - 6.2);
          intGrp.add(lb);
          addBoxCol(cols, b.cx + lx, b.cz - 6.2, 2.3, 0.9);
        });

        // NE: AI Surgical Robotics Bay
        const robo = floorsApi.buildOperatingTheatre('AI ROBOTICS BAY', '수술로봇 테스트베드');
        robo.position.set(b.cx + 7.8, y, b.cz - 6.0);
        intGrp.add(robo);
        addBoxCol(cols, b.cx + 7.8, b.cz - 6.0, 2.2, 1.8);

        // SW: Biobank Cryo Tanks
        [-9.6, -6.8].forEach(function (cx2) {
          addM(intStatic, unitCyl, M.chromeMat, 0.65, 1.85, 0.65, b.cx + cx2, y + 0.925, b.cz + 6.5);
          addBoxCol(cols, b.cx + cx2, b.cz + 6.5, 0.8, 0.8);
        });

        // SE: Biomedical Supercomputer Server Banks
        [6.4, 9.4].forEach(function (dx) {
          addM(intStatic, unitBox, M.darkMetalMat, 1.35, 2.25, 1.15, b.cx + dx, y + 1.125, b.cz + 6.6);
          addM(intStatic, unitBox, M.icuScreenMat, 0.95, 0.14, 0.05, b.cx + dx, y + 1.70, b.cz + 6.00);
          addBoxCol(cols, b.cx + dx, b.cz + 6.6, 1.45, 1.25);
        });

        const spot = {
          id: 'sr_b6_research_spot', title: 'Building 6 · Research & Innovation Centre', floor: 0, category: 'town',
          x: b.cx, y: y, z: b.cz + 0.5, radius: 4.5,
          actions: [{
            id: 'b6_ai_robotics', label: 'Test Surgical AI & Genetics Innovation (+₡180)', hint: '+₡180 Crowns, +18 Poise & +16 Fun', instant: true,
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 180;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 18, fun: 16 });
              actCtx.toast('Medical Robotics & Genomics innovation breakthrough funded! (+₡180)');
            },
          }],
        };
        registerSpot(spot);
        townDirectory.push(spot);
      } else if (b.id === 'b7_outpatient') {
        buildStandardCampusPartitions(b, intStatic, cols, y, roomWallH, {
          signs: [
            { en: 'CARDIOLOGY & NEUROLOGY', kr: '심장내과 · 신경과 외래', x: b.cx - 8.0, z: b.cz - 1.84 },
            { en: 'EXPRESS CT SCREENING', kr: '외래 신속 CT검사실', x: b.cx, z: b.cz - 1.84 },
            { en: 'OPHTHALMOLOGY & ENT', kr: '안과 · 이비인후과', x: b.cx + 8.0, z: b.cz - 1.84 },
            { en: 'PHLEBOTOMY & ECG LAB', kr: '채혈실 · 심전도실', x: b.cx - 8.0, z: b.cz + 1.84, ry: Math.PI },
            { en: 'OUTPATIENT PHARMACY', kr: '외래전용 조제약국', x: b.cx + 8.0, z: b.cz + 1.84, ry: Math.PI },
          ],
        });
        // Express Waiting Lobby & Digital Queue Screen
        const opDesk = floorsApi.buildConsultDesk();
        opDesk.position.set(b.cx, y, b.cz + 3.6);
        intGrp.add(opDesk);
        addBoxCol(cols, b.cx, b.cz + 3.6, 1.6, 0.85);
        addSofaSet(intStatic, cols, b.cx, y, b.cz + 6.8, M.creamFabricMat);

        // NW & NE Specialist Consult Clinics
        const cdNW = floorsApi.buildConsultDesk();
        cdNW.position.set(b.cx - 8.0, y, b.cz - 6.0);
        intGrp.add(cdNW);
        addBoxCol(cols, b.cx - 8.0, b.cz - 6.0, 1.7, 0.9);
        const cdNE = floorsApi.buildConsultDesk();
        cdNE.position.set(b.cx + 8.0, y, b.cz - 6.0);
        intGrp.add(cdNE);
        addBoxCol(cols, b.cx + 8.0, b.cz - 6.0, 1.7, 0.9);

        // N-Mid: Express CT
        const ct = floorsApi.buildCtScanner();
        ct.position.set(b.cx, y, b.cz - 6.2);
        intGrp.add(ct);
        addBoxCol(cols, b.cx, b.cz - 6.2, 2.2, 2.2);

        // SW: Phlebotomy Draw Chairs
        [-9.2, -6.8].forEach(function (ox) {
          const draw = floorsApi.buildDialysisBay();
          draw.position.set(b.cx + ox, y, b.cz + 6.4);
          intGrp.add(draw);
          addBoxCol(cols, b.cx + ox, b.cz + 6.4, 1.4, 1.3);
        });

        // SE: Express Pharmacy + Accessible Restroom
        const ph = kit.buildPharmacyShelves ? kit.buildPharmacyShelves('sr_b7_outpatient_spot') : floorsApi.buildLabBench();
        ph.position.set(b.cx + 7.4, y, b.cz + 7.2);
        intGrp.add(ph);
        addBoxCol(cols, b.cx + 7.4, b.cz + 7.2, 2.4, 0.9);
        if (hCtx.placeToilet) hCtx.placeToilet(intGrp, cols, { id: 'sr_b7_toilet', title: 'Outpatient Express Restroom', floor: 0, rustic: true, x: b.cx + 10.2, y: y, z: b.cz + 7.8, yaw: -Math.PI * 0.5 });

        const spot = {
          id: 'sr_b7_outpatient_spot', title: 'Building 7 · Specialist Outpatient Centre', floor: 0, category: 'town',
          x: b.cx, y: y, z: b.cz + 0.8, radius: 4.5,
          actions: [{
            id: 'b7_outpatient_care', label: 'Receive Multi-Specialty Outpatient Screening (+₡110)', hint: '+45 Energy, +22 Poise & +₡110', instant: true,
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 110;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 45, composure: 22 });
              actCtx.toast('Specialist Outpatient Consultation & Pharmacy complete! (+₡110)');
            },
          }],
        };
        registerSpot(spot);
        townDirectory.push(spot);
      } else if (b.id === 'b8_rehab') {
        // B8: Interior Room Partitions dividing Hydrotherapy Pool Hall (West), Wet Shower/WC (N-Center), Physio Gym (NE), & OT/Speech Clinic (SE)!
        // Partition dividing Pool Hall (x: 68..85.5) from Physio Wing (x: 85.5..100), with 3.2m doorway at z = -119.5
        addWallZ(intStatic, cols, y, roomWallH, 85.5, z0 + 0.14, z1 - 0.14, -119.5, 3.2, M.tileWallMat);
        // Enclosed Shower & Accessible Toilet Wet-Room Partition at x: 80.5..85.5, z: -135..-130.5 (door at z=-130.5, x=83.0)
        addWallZ(intStatic, cols, y, roomWallH, 80.5, z0 + 0.14, -130.5, null, 0, M.tileWallMat);
        addWallX(intStatic, cols, y, roomWallH, -130.5, 80.5, 85.5, 83.0, 2.4, M.tileWallMat);
        // Physio Gym South Wall at z = -121.5 separating Gym (z:-135..-121.5) from OT Foyer/Clinic (z:-121.5..-113)
        addWallX(intStatic, cols, y, roomWallH, -121.5, 85.5, x1 - 0.14, 91.5, 3.2, M.ivoryWallMat);
        // OT & Speech Therapy Room Partition (x = 89.2, z = -121.5..-113, door at z = -117.5)
        addWallZ(intStatic, cols, y, roomWallH, 89.2, -121.5, z1 - 0.14, -117.5, 2.6, M.ivoryWallMat);

        floorsApi.placeSign(intStatic, 'HYDROTHERAPY WET ROOM', '수중치료 샤워 · 화장실', 83.0, y + 2.55, -130.35, 0, '#185468', '#a8f2ff', 2.4, 0.42);
        floorsApi.placeSign(intStatic, 'PHYSIOTHERAPY & GAIT GYM', '물리치료 · 보행훈련실', 91.5, y + 2.55, -121.35, 0, b.accent, '#b8f4d4', 2.8, 0.44);
        floorsApi.placeSign(intStatic, 'OCCUPATIONAL & SPEECH', '작업치료 · 언어치료실', 89.05, y + 2.55, -117.5, -Math.PI * 0.5, b.accent, '#f5d896', 2.4, 0.44);

        addInstBoxes(intStatic, M.warmGlowMat, [
          { x: 75.2, y: y + 3.05, z: -126.0, sx: 6.5, sy: 0.05, sz: 0.42 },
          { x: 75.2, y: y + 3.05, z: -117.5, sx: 6.0, sy: 0.05, sz: 0.36 },
          { x: 92.5, y: y + 3.05, z: -127.0, sx: 6.5, sy: 0.05, sz: 0.36 },
          { x: 94.5, y: y + 3.05, z: -117.5, sx: 4.5, sy: 0.05, sz: 0.36 },
        ]);

        // Heated Indoor Hydrotherapy Pool (preserves exact hpMinX..hpMaxZ swim zone!)
        const hpMinX = 71.0;
        const hpMaxX = 79.4;
        const hpMinZ = -130.5;
        const hpMaxZ = -121.5;
        addM(intStatic, unitBox, M.ivoryMat, 9.4, 0.24, 10.0, 75.2, y + 0.12, -126.0);
        addM(intStatic, unitBox, M.waterMat, hpMaxX - hpMinX, 0.14, hpMaxZ - hpMinZ, 75.2, y + 0.20, -126.0);
        floorsApi.placeSign(intStatic, 'INDOOR HYDROTHERAPY POOL · 수중재활풀', '수중운동치료실 (온수 34°C)', 75.2, y + 2.65, z0 + 0.25, 0, '#185468', '#a8f2ff', 4.2, 0.5);
        // Poolside Recovery Loungers South of Pool
        addSofaSet(intStatic, cols, 75.2, y, -117.5, M.creamFabricMat);

        poolZones.push({
          minX: hpMinX, maxX: hpMaxX, minZ: hpMinZ, maxZ: hpMaxZ,
          y: y + 0.22,
          getGroundY: function () { return y - 0.18; },
        });
        registerSpot({
          id: 'sr_b8_hydrotherapy', title: 'Building 8 · Indoor Hydrotherapy Rehabilitation Pool', floor: 0, category: 'town',
          x: 75.2, y: y, z: -126.0, radius: 5.5,
          actions: [{
            id: 'b8_swim_hydro', label: 'Swim & Recover in Heated Hydrotherapy Pool', hint: '+18 Energy/s, +16 Hygiene/s & +14 Poise/s', pose: 'swim',
            anchor: { x: 75.2, y: y + 0.22, z: -126.0, yaw: 0, floorY: y + 0.22, exitX: 81.2, exitZ: -126.0, exitYaw: 0 },
            rates: { energy: 18, hygiene: 16, composure: 14, fun: 12 },
            statusText: 'Swimming in Seoul Royal’s heated indoor Hydrotherapy Pool...',
          }],
        });

        // NE Wing: Physio Gym (Oak Sports Floor, Parallel Gait Bars, Treadmills)
        addM(intStatic, unitBox, M.oakFloorMat, 14.0, 0.10, 12.8, 92.8, y + 0.05, -128.2);
        [87.2, 88.6].forEach(function (gx) {
          addM(intStatic, unitCyl, M.chromeMat, 0.08, 0.95, 0.08, gx, y + 0.475, -130.0);
          addM(intStatic, unitCyl, M.chromeMat, 0.08, 0.95, 0.08, gx, y + 0.475, -124.2);
          addM(intStatic, unitBox, M.chromeMat, 0.08, 0.08, 6.0, gx, y + 0.95, -127.1);
          addBoxCol(cols, gx, -127.1, 0.25, 6.0);
        });
        [93.0, 95.5].forEach(function (tx) {
          addM(intStatic, unitBox, M.darkSlateMat, 1.0, 0.22, 1.85, tx, y + 0.11, -130.5);
          addM(intStatic, unitBox, M.darkMetalMat, 0.95, 1.15, 0.22, tx, y + 0.58, -131.35);
          addBoxCol(cols, tx, -130.5, 1.1, 2.0);
        });

        // SE Room: OT & Speech Therapy Desk
        const otDesk = floorsApi.buildConsultDesk();
        otDesk.position.set(94.5, y, -117.5);
        intGrp.add(otDesk);
        addBoxCol(cols, 94.5, -117.5, 1.7, 0.9);
        if (hCtx.placeShower) hCtx.placeShower(intGrp, cols, { id: 'sr_b8_shower', title: 'Rehab Accessible Hydro Shower', floor: 0, rustic: false, x: 84.0, y: y, z: -132.5, yaw: 0, exitZOffset: 1.1 });
        if (hCtx.placeToilet) hCtx.placeToilet(intGrp, cols, { id: 'sr_b8_toilet', title: 'Rehab Accessible Toilet', floor: 0, rustic: true, x: 81.5, y: y, z: -132.5, yaw: 0 });

        const physSpot = {
          id: 'sr_b8_rehab_spot', title: 'Building 8 · Physio Gym, Gait Lab & Hydrotherapy', floor: 0, category: 'town',
          x: 91.5, y: y, z: -124.0, radius: 4.5,
          actions: [{
            id: 'b8_physio_session', label: 'Complete Royal Physiotherapy & Gait Recovery (+₡130)', hint: '+55 Energy, +25 Poise & +₡130 Grant', instant: true,
            onInstant: function (actCtx) {
              actCtx.game.money = (actCtx.game.money || 0) + 130;
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 55, composure: 25, fun: 12 });
              actCtx.toast('Physio Gym, Speech/OT & Hydrotherapy session complete! (+₡130)');
            },
          }],
        };
        registerSpot(physSpot);
        townDirectory.push(physSpot);
      }

      kit.mergeStaticGroup(intStatic);
      campusGroup.add(shellGrp, roofGrp, intGrp);
      buildings.push({
        def: b,
        minX: x0, maxX: x1, minZ: z0, maxZ: z1,
        shellGrp: shellGrp,
        roofGrp: roofGrp,
        intGrp: intGrp,
        walls: { wallN: wallN, wallS: wallS, wallE: wallE, wallW: wallW },
        colliders: cols,
      });
    }

    buildingDefs.forEach(buildExteriorAndInteriorShell);

    // -----------------------------------------------------------
    // COVERED GLASS WALKWAYS, SKYBRIDGES & CENTRAL HEALING COURTYARD
    // -----------------------------------------------------------
    function addCoveredWalkway(cx, cz, w, d) {
      addM(campusGroup, unitBox, M.sidewalkMat, w, 0.12, d, cx, 0.06, cz);
      addM(campusGroup, unitBox, M.glassMat, w, 0.08, d, cx, 3.35, cz);
      addM(campusGroup, unitBox, M.champagneMat, w + 0.1, 0.12, 0.14, cx, 3.40, cz - d * 0.5);
      addM(campusGroup, unitBox, M.champagneMat, w + 0.1, 0.12, 0.14, cx, 3.40, cz + d * 0.5);
      walkableFloors.push({ minX: cx - w * 0.5, maxX: cx + w * 0.5, minZ: cz - d * 0.5, maxZ: cz + d * 0.5, y: 0.12 });
    }
    addCoveredWalkway(56.0, -76.0, 12.0, 4.2);
    addCoveredWalkway(112.0, -76.0, 12.0, 4.2);
    [56.0, 112.0].forEach(function (sx) {
      addM(campusGroup, unitBox, M.champagneMat, 12.2, 0.22, 3.4, sx, 4.1, -76.0);
      addM(campusGroup, unitBox, M.glassMat, 12.2, 2.4, 3.2, sx, 5.4, -76.0);
      addM(campusGroup, unitBox, M.ivoryMat, 12.2, 0.18, 3.4, sx, 6.7, -76.0);
    });
    addCoveredWalkway(38.0, -93.0, 4.0, 14.0);
    addCoveredWalkway(38.0, -127.0, 4.0, 14.0);
    addCoveredWalkway(130.0, -93.0, 4.0, 14.0);
    addCoveredWalkway(130.0, -127.0, 4.0, 14.0);
    addCoveredWalkway(84.0, -102.0, 5.2, 22.0);
    addCoveredWalkway(59.0, -124.0, 18.0, 3.8);
    addCoveredWalkway(109.0, -124.0, 18.0, 3.8);

    // Central Landscaped Healing Courtyard Pavilion between B1 (z=-91) & B8 (z=-113)
    const hgX = 84.0;
    const hgZ = -102.0;
    addM(campusGroup, unitBox, M.terrazzoMat, 16.0, 0.10, 16.0, hgX, 0.05, hgZ);
    const hgGazebo = kit.buildGazebo ? kit.buildGazebo('hospital_garden') : new THREE.Group();
    hgGazebo.position.set(hgX, 0.10, hgZ);
    campusGroup.add(hgGazebo);
    tagInteractable(hgGazebo, 'hospital_garden');
    [[-6.2, -5.0], [6.2, -5.0], [-6.2, 5.0], [6.2, 5.0]].forEach(function (hp) {
      addM(campusGroup, unitCyl, M.trunkMat, 0.24, 2.4, 0.24, hgX + hp[0], 1.2, hgZ + hp[1]);
      addM(campusGroup, keepGeo(new THREE.DodecahedronGeometry(1.3, 1)), M.foliageMat, 1, 1.1, 1, hgX + hp[0], 2.9, hgZ + hp[1]);
      addBoxCol(sharedColliders, hgX + hp[0], hgZ + hp[1], 0.8, 0.8);
    });
    registerSpot({
      id: 'hospital_garden',
      title: 'Seoul Royal Healing Courtyard Garden Pavilion',
      floor: 0, category: 'town', shortcut: true, x: hgX, y: 0.10, z: hgZ, radius: 5.2,
      actions: [
        {
          id: 'hg_therapy', label: 'Outdoor Healing Therapy in Medical Courtyard', hint: '+18 Energy/s, +14 Poise/s & +8 Fun/s', pose: 'sit',
          anchor: { x: hgX - 1.4, y: 0.42, z: hgZ, yaw: Math.PI * 0.5, rigOffsetY: -0.46, floorY: 0.42, exitX: hgX, exitZ: hgZ + 3.2, exitYaw: 0 },
          rates: { energy: 18, composure: 14, fun: 8 }, statusText: 'Recovering in the Seoul Royal Healing Courtyard...',
        },
        {
          id: 'hg_herbal_triage', label: 'Receive Korean Herbal Tea & Elixir (Free)', hint: 'Restores +45 Energy & +30 Hygiene', instant: true,
          onInstant: function (actCtx) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 45, hygiene: 30, composure: 15 });
            actCtx.toast('Korean chamomile & ginseng courtyard therapy complete! (+45 Energy)');
          },
        },
      ],
    });
    townZones.push({ minX: hgX - 9.0, maxX: hgX + 9.0, minZ: hgZ - 9.0, maxZ: hgZ + 9.0, label: 'Seoul Royal Healing Courtyard Garden' });

    // -----------------------------------------------------------
    // SEOUL ROYAL DIGITAL ELEVATOR & 8-BUILDING CAMPUS NAVIGATOR UI
    // -----------------------------------------------------------
    let navModal = null;
    function ensureNavModal(onSelectFloor, onSelectBuilding) {
      if (navModal) return navModal;
      const overlay = document.createElement('div');
      overlay.id = 'seoul-royal-nav-modal';
      overlay.style.cssText = [
        'position:fixed;inset:0;z-index:55;display:none;align-items:center;justify-content:center;',
        'background:rgba(18,22,20,0.62);backdrop-filter:blur(8px);padding:16px;',
      ].join('');

      const card = document.createElement('div');
      card.style.cssText = [
        'width:100%;max-width:680px;max-height:86vh;overflow-y:auto;border-radius:20px;',
        'background:#faf6ef;border:1.5px solid #c9a760;color:#231e1b;padding:20px;',
        'box-shadow:0 24px 60px rgba(0,0,0,0.38);font-family:var(--font-sans,sans-serif);',
      ].join('');

      const hdr = document.createElement('div');
      hdr.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;gap:12px;';
      hdr.innerHTML = '<div><div style="font-size:11px;font-weight:700;letter-spacing:0.1em;color:#8e6b29;">SEOUL ROYAL UNIVERSITY MEDICAL CENTRE · 서울로얄대학교병원</div><h2 style="margin:2px 0 0;font-family:var(--font-display,serif);font-size:24px;">Hospital Elevator &amp; Campus Navigator</h2></div>';
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.textContent = 'Close';
      closeBtn.style.cssText = 'padding:8px 14px;border-radius:10px;border:1px solid #c9a760;background:#fff;cursor:pointer;font-weight:600;';
      closeBtn.onclick = function () { overlay.style.display = 'none'; };
      hdr.appendChild(closeBtn);
      card.appendChild(hdr);

      const b1Title = document.createElement('div');
      b1Title.textContent = 'Building 1 — Main General Hospital (19 Levels: B3–15F & Rooftop Helipad)';
      b1Title.style.cssText = 'font-size:13px;font-weight:700;margin:8px 0 8px;color:#2c4239;';
      card.appendChild(b1Title);

      const floorGrid = document.createElement('div');
      floorGrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(195px,1fr));gap:8px;margin-bottom:16px;';
      floorsApi.FLOOR_DEFS.forEach(function (fd) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.floorKey = fd.key;
        btn.style.cssText = 'text-align:left;padding:9px 11px;border-radius:11px;border:1px solid rgba(180,145,75,0.45);background:#fffdf9;cursor:pointer;display:flex;flex-direction:column;gap:2px;';
        btn.innerHTML = '<strong style="font-size:13px;color:#1e2c26;">' + fd.key + ' · ' + fd.kr + '</strong><span style="font-size:11px;color:#625750;line-height:1.25;">' + fd.zone + '</span>';
        btn.onclick = function () {
          overlay.style.display = 'none';
          onSelectFloor(fd.key);
        };
        floorGrid.appendChild(btn);
      });
      card.appendChild(floorGrid);

      const b2Title = document.createElement('div');
      b2Title.textContent = 'Medical Campus — Buildings 2 to 8 & Healing Courtyard';
      b2Title.style.cssText = 'font-size:13px;font-weight:700;margin:6px 0 8px;color:#2c4239;';
      card.appendChild(b2Title);

      const campGrid = document.createElement('div');
      campGrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(205px,1fr));gap:8px;';
      buildingDefs.forEach(function (bd) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.style.cssText = 'text-align:left;padding:9px 11px;border-radius:11px;border:1px solid rgba(35,88,75,0.35);background:#f3f8f5;cursor:pointer;display:flex;flex-direction:column;gap:2px;';
        btn.innerHTML = '<strong style="font-size:13px;color:#173d31;">' + bd.code + ' · ' + bd.name + '</strong><span style="font-size:11px;color:#4f665d;">' + bd.kr + '</span>';
        btn.onclick = function () {
          overlay.style.display = 'none';
          onSelectBuilding(bd);
        };
        campGrid.appendChild(btn);
      });
      const gardenBtn = document.createElement('button');
      gardenBtn.type = 'button';
      gardenBtn.style.cssText = 'text-align:left;padding:9px 11px;border-radius:11px;border:1px solid rgba(35,88,75,0.35);background:#eef7f0;cursor:pointer;display:flex;flex-direction:column;gap:2px;';
      gardenBtn.innerHTML = '<strong style="font-size:13px;color:#173d31;">Healing Courtyard Plaza</strong><span style="font-size:11px;color:#4f665d;">치유의 정원 · Outdoor Pavilion</span>';
      gardenBtn.onclick = function () {
        overlay.style.display = 'none';
        onSelectBuilding({ entryX: hgX, entryZ: hgZ + 3.2, entryYaw: Math.PI, name: 'Healing Courtyard Plaza' });
      };
      campGrid.appendChild(gardenBtn);
      card.appendChild(campGrid);

      overlay.appendChild(card);
      overlay.addEventListener('click', function (ev) {
        if (ev.target === overlay) overlay.style.display = 'none';
      });
      document.body.appendChild(overlay);
      navModal = overlay;
      return navModal;
    }

    function openNavigatorModal(curKey, onSelectFloor, onSelectBuilding) {
      const m = ensureNavModal(onSelectFloor, onSelectBuilding);
      const btns = m.querySelectorAll('[data-floor-key]');
      for (let i = 0; i < btns.length; i++) {
        const active = btns[i].dataset.floorKey === curKey;
        btns[i].style.background = active ? '#f6e8c8' : '#fffdf9';
        btns[i].style.borderColor = active ? '#b38328' : 'rgba(180,145,75,0.45)';
      }
      m.style.display = 'flex';
    }

    function applyCampusWallCutaway(b, inside, px, pz, py, camPos) {
      const wObj = b.walls;
      if (!wObj) return;
      if (!inside) {
        wObj.wallN.visible = true;
        wObj.wallS.visible = true;
        wObj.wallE.visible = true;
        wObj.wallW.visible = true;
        return;
      }
      let hideN = false;
      let hideS = false;
      let hideE = false;
      let hideW = false;
      if (!camPos || (camPos.y - py > 9.0)) {
        hideN = true; hideS = true; hideE = true; hideW = true;
      } else {
        hideN = camPos.z < b.minZ + 1.0 || (camPos.z < pz - 0.8 && camPos.z < b.def.cz);
        hideS = camPos.z > b.maxZ - 1.0 || (camPos.z > pz + 0.8 && camPos.z > b.def.cz);
        hideW = camPos.x < b.minX + 1.0 || (camPos.x < px - 0.8 && camPos.x < b.def.cx);
        hideE = camPos.x > b.maxX - 1.0 || (camPos.x > px + 0.8 && camPos.x > b.def.cx);
        if (!hideN && !hideS && !hideE && !hideW) {
          if (Math.abs(camPos.z - pz) >= Math.abs(camPos.x - px)) {
            if (camPos.z >= pz) hideS = true; else hideN = true;
          } else {
            if (camPos.x >= px) hideE = true; else hideW = true;
          }
        }
      }
      wObj.wallN.visible = !hideN;
      wObj.wallS.visible = !hideS;
      wObj.wallE.visible = !hideE;
      wObj.wallW.visible = !hideW;
    }

    function updateProximity(px, pz, py, forceExterior, camPos) {
      for (let i = 0; i < buildings.length; i++) {
        const b = buildings[i];
        const near = Math.abs(px - b.def.cx) <= 125.0 && Math.abs(pz - b.def.cz) <= 125.0;
        const inside = !forceExterior && py < 4.5 && px >= b.minX && px <= b.maxX && pz >= b.minZ && pz <= b.maxZ;
        b.intGrp.visible = near;
        b.roofGrp.visible = !inside;
        applyCampusWallCutaway(b, inside, px, pz, py, camPos);
      }
    }

    function resolveBuildingCollision(nx, nz, radius, yNow) {
      if (yNow > 3.5 || yNow < -0.5) return null;
      for (let i = 0; i < buildings.length; i++) {
        const b = buildings[i];
        if (nx >= b.minX - 0.5 && nx <= b.maxX + 0.5 && nz >= b.minZ - 0.5 && nz <= b.maxZ + 0.5) {
          let x = nx;
          let z = nz;
          const list = b.colliders;
          for (let pass = 0; pass < 2; pass++) {
            for (let k = 0; k < list.length; k++) {
              const c = list[k];
              const cxB = THREE.MathUtils.clamp(x, c.minX, c.maxX);
              const czB = THREE.MathUtils.clamp(z, c.minZ, c.maxZ);
              const dx = x - cxB;
              const dz = z - czB;
              const dSq = dx * dx + dz * dz;
              if (dSq < radius * radius) {
                if (dSq > 0.00001) {
                  const d = Math.sqrt(dSq);
                  x = cxB + (dx / d) * radius;
                  z = czB + (dz / d) * radius;
                } else {
                  const pL = x - c.minX;
                  const pR = c.maxX - x;
                  const pT = z - c.minZ;
                  const pB = c.maxZ - z;
                  const mp = Math.min(pL, pR, pT, pB);
                  if (mp === pL) x = c.minX - radius;
                  else if (mp === pR) x = c.maxX + radius;
                  else if (mp === pT) z = c.minZ - radius;
                  else z = c.maxZ + radius;
                }
              }
            }
          }
          return { x: x, z: z };
        }
      }
      return null;
    }

    function dispose() {
      if (navModal && navModal.parentNode) {
        navModal.parentNode.removeChild(navModal);
        navModal = null;
      }
    }

    return {
      buildings: buildings,
      buildingDefs: buildingDefs,
      updateProximity: updateProximity,
      resolveBuildingCollision: resolveBuildingCollision,
      openNavigatorModal: openNavigatorModal,
      dispose: dispose,
    };
  }

  window.CrownHospitalCampus = {
    build: buildCampusBuildings,
  };
})();
