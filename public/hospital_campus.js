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
      addInstBoxes(cfg.ceilingGrp || intStatic, M.warmGlowMat, [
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
      const ceilingGrp = new THREE.Group();
      ceilingGrp.userData.staticVisibilityOnly = true;
      intGrp.add(intStatic, ceilingGrp);
      intGrp.userData.staticVisibilityOnly = true;
      intGrp.userData.noFreeze = true;
      shellGrp.userData.staticVisibilityOnly = true;
      roofGrp.userData.staticVisibilityOnly = true;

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
        wg.userData.staticVisibilityOnly = true;
        kit.mergeStaticGroup(wg, { hitBoxes: hCtx.staticHitBoxes, ownerGroup: wg });
        wg.userData.noMerge = true;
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
          ceilingGrp: ceilingGrp,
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
          actions: [
            {
              id: 'b2_linac_sim', label: 'Operate Radiation LINAC & Tumour Board Console', hint: '+14 Poise/s & +8 Fun/s · Advances Oncology Pharmacist / Physician career', pose: 'work_operate',
              anchor: { x: b.cx - 5.2, y: y, z: b.cz - 3.6, yaw: Math.PI, floorY: y, exitX: b.cx - 4.0, exitZ: b.cz - 2.6, exitYaw: 0 },
              rates: { composure: 14, fun: 8 },
              statusText: 'Calibrating LINAC Radiation Beam & Oncology Treatment Plan...',
              careerTask: 'onco_mix',
            },
            {
              id: 'b2_counsel_sit', label: 'Rest in Cancer Centre Family Counselling Lounge', hint: '+16 Poise/s & +10 Energy/s', pose: 'sofa',
              anchor: { x: b.cx + 6.8, y: y + 0.42, z: b.cz + 6.4, yaw: 0, rigOffsetY: -0.46, floorY: y + 0.42, exitX: b.cx + 4.8, exitZ: b.cz + 5.2, exitYaw: 0 },
              rates: { composure: 16, energy: 10 },
              statusText: 'Supporting families in the Seoul Royal Cancer Centre lounge...',
            },
            {
              id: 'b2_cancer_rounds', label: 'Visit Cancer Centre, LINAC & Infusion Lounge (+₡160)', hint: '+₡160 Crowns, +18 Poise & +3 Clout', instant: true,
              careerTask: 'onco_mix',
              onInstant: function (actCtx) {
                actCtx.game.money = (actCtx.game.money || 0) + 160;
                if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 18, energy: 25 });
                recordDispatchGossip(actCtx, 'Patron of Hope: Princess visits patients at Seoul Royal Cancer Centre!', 3, 0);
                actCtx.toast('Cancer Centre Infusion & Oncology Pharmacy supported! (+₡160)');
              },
            },
          ],
        };
        registerSpot(spot);
        townDirectory.push(spot);
      } else if (b.id === 'b3_children') {
        buildStandardCampusPartitions(b, intStatic, cols, y, roomWallH, {
          ceilingGrp: ceilingGrp,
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
          actions: [
            {
              id: 'b3_read_kids', label: 'Sit at Playroom Table & Read Storybooks', hint: '+20 Fun/s & +12 Poise/s · Advances Paediatric Charity career', pose: 'sit_read',
              anchor: { x: b.cx - 5.4, y: y + 0.34, z: b.cz + 6.0, yaw: -Math.PI * 0.5, rigOffsetY: -0.45, floorY: y + 0.34, exitX: b.cx - 4.8, exitZ: b.cz + 4.4, exitYaw: 0 },
              rates: { fun: 20, composure: 12 },
              statusText: 'Reading illustrated storybooks in the Children’s Playroom...',
              careerTask: 'paed_charity',
            },
            {
              id: 'b3_nicu_watch', label: 'Check Paediatric NICU Incubators & Vitals', hint: '+14 Poise/s & +8 Fun/s', pose: 'work_examine',
              anchor: { x: b.cx + 7.5, y: y, z: b.cz - 4.9, yaw: Math.PI, floorY: y, exitX: b.cx + 6.2, exitZ: b.cz - 3.6, exitYaw: 0 },
              rates: { composure: 14, fun: 8 },
              statusText: 'Checking neonatal incubator warmth and telemetry...',
              careerTask: 'maternity_tour',
            },
            {
              id: 'b3_children_play', label: 'Lead Paediatric Healing & Toy Gift Event (+₡150)', hint: '+30 Fun, +20 Poise & +3 Clout', instant: true,
              careerTask: 'paed_charity',
              onInstant: function (actCtx) {
                actCtx.game.money = (actCtx.game.money || 0) + 150;
                if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 30, composure: 20 });
                recordDispatchGossip(actCtx, 'Beloved Princess delights families inside Seoul Royal Children’s Hospital!', 3, 0);
                actCtx.toast('Children’s Hospital playroom & paediatric NICU supported! (+₡150)');
              },
            },
          ],
        };
        registerSpot(spot);
        townDirectory.push(spot);
      } else if (b.id === 'b4_women') {
        buildStandardCampusPartitions(b, intStatic, cols, y, roomWallH, {
          ceilingGrp: ceilingGrp,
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
          actions: [
            {
              id: 'b4_ultrasound_exam', label: 'Perform Prenatal Ultrasound & OB Exam', hint: '+16 Poise/s & +8 Fun/s · Advances Maternity & NICU career', pose: 'work_examine',
              anchor: { x: b.cx + 0.8, y: y, z: b.cz - 5.2, yaw: Math.PI, floorY: y, exitX: b.cx, exitZ: b.cz - 3.2, exitYaw: 0 },
              rates: { composure: 16, fun: 8 },
              statusText: 'Reviewing 4D prenatal ultrasound imaging...',
              careerTask: 'maternity_tour',
            },
            {
              id: 'b4_ivf_bench', label: 'Inspect IVF Embryology Clean Bench', hint: '+14 Poise/s & +10 Fun/s', pose: 'work_operate',
              anchor: { x: b.cx - 8.0, y: y, z: b.cz - 5.4, yaw: Math.PI, floorY: y, exitX: b.cx - 7.8, exitZ: b.cz - 3.4, exitYaw: 0 },
              rates: { composure: 14, fun: 10 },
              statusText: 'Inspecting embryology cleanroom microscope station...',
            },
            {
              id: 'b4_women_visit', label: 'Tour Maternity Suites, IVF Lab & Breast Health (+₡150)', hint: '+₡150 Crowns, +20 Poise & +25 Energy', instant: true,
              careerTask: 'maternity_tour',
              onInstant: function (actCtx) {
                actCtx.game.money = (actCtx.game.money || 0) + 150;
                if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 20, energy: 25 });
                actCtx.toast('Women’s & Maternity Hospital wellness & IVF centres inspected! (+₡150)');
              },
            },
          ],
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

        addInstBoxes(ceilingGrp, M.warmGlowMat, [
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
        // Illuminated Lecture Projection Screen on North Wall
        addM(intStatic, unitBox, M.darkSlateMat, 4.4, 1.65, 0.10, b.cx - 6.0, y + 1.85, b.cz - 9.65);
        addM(intStatic, unitBox, M.icuScreenMat, 4.1, 1.42, 0.12, b.cx - 6.0, y + 1.85, b.cz - 9.62);
        [-6.2, -4.4].forEach(function (rz) {
          addM(intStatic, unitBox, M.oakMat, 7.6, 0.74, 0.78, b.cx - 6.0, y + 0.37, b.cz + rz);
          addBoxCol(cols, b.cx - 6.0, b.cz + rz, 7.7, 0.88);
        });

        // Medical Library Bookstacks & Study Reading Table (NE Hall)
        [-8.0, -5.2].forEach(function (bz2) {
          addM(intStatic, unitBox, M.walnutMat, 5.2, 2.25, 0.55, b.cx + 6.2, y + 1.125, b.cz + bz2);
          addBoxCol(cols, b.cx + 6.2, b.cz + bz2, 5.3, 0.65);
        });
        addM(intStatic, unitBox, M.oakMat, 2.8, 0.74, 1.05, b.cx + 6.2, y + 0.37, b.cz - 6.6);
        addBoxCol(cols, b.cx + 6.2, b.cz - 6.6, 2.9, 1.15);

        // Student Commons Podium & Lounge
        addSofaSet(intStatic, cols, b.cx, y, b.cz + 6.4, M.creamFabricMat);

        // SW: Clinical Simulation Ward (Bed + Crash Cart + IV Pole + Supply Cabinet)
        const simBed = floorsApi.buildKoreanBed({ noGuardian: true });
        simBed.position.set(b.cx - 8.0, y, b.cz + 6.4);
        intGrp.add(simBed);
        addBoxCol(cols, b.cx - 8.0, b.cz + 6.4, 1.4, 2.2);
        addM(intStatic, unitBox, M.erRedMat, 0.85, 0.92, 0.55, b.cx - 10.2, y + 0.46, b.cz + 6.4);
        addM(intStatic, unitBox, M.ivoryMat, 1.6, 1.95, 0.52, b.cx - 8.0, y + 0.975, b.cz + 9.2);
        addBoxCol(cols, b.cx - 10.2, b.cz + 6.4, 0.95, 0.65);
        addBoxCol(cols, b.cx - 8.0, b.cz + 9.2, 1.7, 0.62);

        // SE: Anatomy & Pathology Lab (Lab Bench + Specimen Supply Cabinet)
        const anatLab = floorsApi.buildLabBench();
        anatLab.position.set(b.cx + 8.0, y, b.cz + 6.4);
        intGrp.add(anatLab);
        addBoxCol(cols, b.cx + 8.0, b.cz + 6.4, 2.3, 0.9);
        addM(intStatic, unitBox, M.ivoryMat, 2.0, 1.95, 0.52, b.cx + 8.0, y + 0.975, b.cz + 9.2);
        addBoxCol(cols, b.cx + 8.0, b.cz + 9.2, 2.1, 0.62);

        // Batched InstancedMesh Props across Lecture Theatre, Library, Clinical Sim & Anatomy Lab
        const b5Props = [];
        // Lecture laptops, glowing screens & textbooks along rows (-6.2, -4.4)
        [-6.2, -4.4].forEach(function (rz) {
          for (let lx = -8.6; lx <= -3.4; lx += 1.3) {
            b5Props.push({ m: M.chromeMat, x: b.cx + lx, y: y + 0.76, z: b.cz + rz, sx: 0.30, sy: 0.02, sz: 0.22 });
            b5Props.push({ m: M.icuScreenMat, x: b.cx + lx, y: y + 0.86, z: b.cz + rz - 0.10, sx: 0.28, sy: 0.20, sz: 0.02 });
            b5Props.push({ m: M.medicalBlueMat, x: b.cx + lx + 0.28, y: y + 0.76, z: b.cz + rz + 0.04, sx: 0.20, sy: 0.04, sz: 0.24 });
          }
        });
        // Medical Library books on stacks (-8.0, -5.2) + study lamps & books on reading table (-6.6)
        [-8.0, -5.2].forEach(function (bz2) {
          for (let bx = 4.0; bx <= 8.4; bx += 0.26) {
            b5Props.push({ m: bx % 0.52 < 0.26 ? M.erRedMat : M.medicalBlueMat, x: b.cx + bx, y: y + 2.38, z: b.cz + bz2, sx: 0.14, sy: 0.26, sz: 0.28 });
          }
        });
        [5.4, 6.2, 7.0].forEach(function (tx, ti) {
          b5Props.push({ m: ti === 1 ? M.erRedMat : M.medicalBlueMat, x: b.cx + tx, y: y + 0.77, z: b.cz - 6.55, sx: 0.26, sy: 0.05, sz: 0.20 });
          b5Props.push({ m: M.champagneMat, x: b.cx + tx, y: y + 0.90, z: b.cz - 6.80, sx: 0.10, sy: 0.24, sz: 0.10 });
        });
        // Clinical Sim & Anatomy specimens
        b5Props.push(
          { m: M.porcelainMat, x: b.cx - 10.2, y: y + 0.96, z: b.cz + 6.4, sx: 0.36, sy: 0.10, sz: 0.26 },
          { m: M.medicalBlueMat, x: b.cx - 8.2, y: y + 2.02, z: b.cz + 9.2, sx: 0.42, sy: 0.16, sz: 0.32 },
          { m: M.icuScreenMat, x: b.cx + 7.4, y: y + 1.04, z: b.cz + 6.4, sx: 0.22, sy: 0.20, sz: 0.18 },
          { m: M.pastelMintMat, x: b.cx + 8.3, y: y + 1.02, z: b.cz + 6.4, sx: 0.16, sy: 0.22, sz: 0.16 },
          { m: M.pastelSkyMat, x: b.cx + 8.7, y: y + 1.02, z: b.cz + 6.4, sx: 0.14, sy: 0.20, sz: 0.14 }
        );
        // Group props by material into InstancedMeshes
        const b5ByMat = new Map();
        b5Props.forEach(function (p) {
          let arr = b5ByMat.get(p.m);
          if (!arr) { arr = []; b5ByMat.set(p.m, arr); }
          arr.push(p);
        });
        b5ByMat.forEach(function (list, mat) {
          addInstBoxes(intGrp, mat, list);
        });

        tagInteractable(simBed, 'sr_b5_sim_ward');
        registerSpot({
          id: 'sr_b5_sim_ward', title: 'Building 5 · Clinical Simulation Ward & Anatomy Lab', floor: 0, category: 'schools',
          x: b.cx - 8.0, y: y, z: b.cz + 4.2, radius: 3.8,
          actions: [{
            id: 'b5_clinical_sim', label: 'Practice Bedside Triage & OSCE Exam on Sim Bed', hint: '+16 Poise/s & +10 Fun/s · Advances Academic career', pose: 'work_examine',
            anchor: { x: b.cx - 6.9, y: y, z: b.cz + 6.4, yaw: -Math.PI * 0.5, floorY: y, exitX: b.cx - 5.6, exitZ: b.cz + 4.2, exitYaw: 0 },
            rates: { composure: 16, fun: 10 },
            statusText: 'Demonstrating bedside OSCE diagnostic exam in the Sim Ward...',
            careerTask: 'med_lecture',
          }],
        });

        const spot = {
          id: 'sr_b5_college_spot', title: 'Building 5 · Seoul Royal College of Medicine', floor: 0, category: 'schools',
          x: b.cx, y: y, z: b.cz + 1.5, radius: 4.5,
          actions: [
            {
              id: 'b5_deliver_lecture_anim', label: 'Step Up to Podium & Teach Medical Lecture', hint: '+18 Poise/s & +10 Fun/s · Advances Professor career', pose: 'converse',
              anchor: { x: b.cx - 6.0, y: y, z: b.cz - 7.1, yaw: 0, floorY: y, exitX: b.cx - 6.0, exitZ: b.cz - 3.0, exitYaw: 0 },
              rates: { composure: 18, fun: 10 },
              statusText: 'Addressing medical scholars in the Lecture Theatre...',
              careerTask: 'med_lecture',
            },
            {
              id: 'b5_library_study', label: 'Sit at Medical Library Desk & Research Journals', hint: '+16 Poise/s & +8 Fun/s', pose: 'sit_read',
              anchor: { x: b.cx + 6.2, y: y + 0.42, z: b.cz - 5.9, yaw: Math.PI, rigOffsetY: -0.45, floorY: y + 0.42, exitX: b.cx + 5.8, exitZ: b.cz - 3.2, exitYaw: 0 },
              rates: { composure: 16, fun: 8 },
              statusText: 'Studying clinical journals inside the Medical Library...',
              careerTask: 'med_lecture',
            },
            {
              id: 'b5_med_lecture', label: 'Deliver Keynote Lecture & Clinical Sim Demo (+₡170)', hint: '+₡170 Crowns, +25 Poise & +4 Clout', instant: true,
              careerTask: 'med_lecture',
              onInstant: function (actCtx) {
                actCtx.game.money = (actCtx.game.money || 0) + 170;
                if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 25, fun: 12 });
                recordDispatchGossip(actCtx, 'Medical Scholars applaud Royal Heiress lecture at Seoul Royal College of Medicine!', 4, 0);
                actCtx.toast('Medical lecture & clinical skills simulation acclaimed! (+₡170)');
              },
            },
          ],
        };
        registerSpot(spot);
        townDirectory.push(spot);
      } else if (b.id === 'b6_research') {
        buildStandardCampusPartitions(b, intStatic, cols, y, roomWallH, {
          ceilingGrp: ceilingGrp,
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
          actions: [
            {
              id: 'b6_genomics_pipette', label: 'Run Genomics Wet-Lab & PCR Assay', hint: '+16 Poise/s & +12 Fun/s · Advances Scientist career', pose: 'work_operate',
              anchor: { x: b.cx - 7.8, y: y, z: b.cz - 5.1, yaw: Math.PI, floorY: y, exitX: b.cx - 7.6, exitZ: b.cz - 3.2, exitYaw: 0 },
              rates: { composure: 16, fun: 12 },
              statusText: 'Analysing sequencing data in the Genomics Wet Lab...',
              careerTask: 'genomics_lab',
            },
            {
              id: 'b6_robotics_test', label: 'Operate AI Surgical Robotics Testbed', hint: '+16 Poise/s & +14 Fun/s · Advances Scientist career', pose: 'work_operate',
              anchor: { x: b.cx + 9.2, y: y, z: b.cz - 6.0, yaw: Math.PI * 0.5, floorY: y, exitX: b.cx + 7.2, exitZ: b.cz - 3.2, exitYaw: 0 },
              rates: { composure: 16, fun: 14 },
              statusText: 'Testing micro-precision surgical AI robotics...',
              careerTask: 'genomics_lab',
            },
            {
              id: 'b6_ai_robotics', label: 'Test Surgical AI & Genetics Innovation (+₡180)', hint: '+₡180 Crowns, +18 Poise & +16 Fun', instant: true,
              careerTask: 'genomics_lab',
              onInstant: function (actCtx) {
                actCtx.game.money = (actCtx.game.money || 0) + 180;
                if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 18, fun: 16 });
                actCtx.toast('Medical Robotics & Genomics innovation breakthrough funded! (+₡180)');
              },
            },
          ],
        };
        registerSpot(spot);
        townDirectory.push(spot);
      } else if (b.id === 'b7_outpatient') {
        buildStandardCampusPartitions(b, intStatic, cols, y, roomWallH, {
          ceilingGrp: ceilingGrp,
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
          actions: [
            {
              id: 'b7_cardio_consult', label: 'Conduct Specialist Heart & Neuro Exam', hint: '+16 Poise/s & +10 Energy/s · Advances Physician career', pose: 'work_examine',
              anchor: { x: b.cx - 8.0, y: y, z: b.cz - 7.1, yaw: Math.PI, floorY: y, exitX: b.cx - 7.8, exitZ: b.cz - 3.4, exitYaw: 0 },
              rates: { composure: 16, energy: 10 },
              statusText: 'Performing outpatient cardiac & neurology examination...',
              careerTask: 'consult_2f',
            },
            {
              id: 'b7_phlebotomy_draw', label: 'Sit in Phlebotomy & ECG Check-Up Chair', hint: '+18 Energy/s & +12 Poise/s', pose: 'sit',
              anchor: { x: b.cx - 6.8, y: y + 0.42, z: b.cz + 6.4, yaw: 0, rigOffsetY: -0.44, floorY: y + 0.42, exitX: b.cx - 5.4, exitZ: b.cz + 4.4, exitYaw: 0 },
              rates: { energy: 18, composure: 12 },
              statusText: 'Resting for express outpatient blood draw & ECG check...',
            },
            {
              id: 'b7_rx_dispense', label: 'Dispense Outpatient Prescriptions', hint: '+14 Poise/s & +8 Fun/s · Advances Pharmacist career', pose: 'work_station',
              anchor: { x: b.cx + 7.4, y: y, z: b.cz + 5.9, yaw: 0, floorY: y, exitX: b.cx + 5.8, exitZ: b.cz + 4.4, exitYaw: 0 },
              rates: { composure: 14, fun: 8 },
              statusText: 'Preparing verified prescriptions at Outpatient Pharmacy...',
              careerTask: 'pharmacy_dispense',
            },
            {
              id: 'b7_rx_bag_carry',
              label: 'Collect Outpatient Drugs in Paper Pharmacy Bag',
              hint: 'Carry a bagged prescription order visibly in hand',
              instant: true,
              careerTask: 'pharmacy_dispense',
              onInstant: function (actCtx) {
                if (actCtx.playerCtrl && typeof actCtx.playerCtrl.setCarriedItem === 'function') {
                  actCtx.playerCtrl.setCarriedItem({ prop: 'pharmacyBag', label: 'Outpatient Prescription Bag' });
                  if (window.CrownCommands && typeof window.CrownCommands.carryMedicalItem === 'function') {
                    window.CrownCommands.carryMedicalItem('pharmacyBag', 'Outpatient Prescription Bag');
                  }
                  actCtx.toast('Collected Outpatient Prescription Pharmacy Bag!');
                }
              },
            },
            {
              id: 'b7_send_nurse_rx',
              label: 'Send Nurse to Collect Outpatient Drugs Bag (+₡95)',
              hint: 'Nurse walks to Outpatient Pharmacy & carries back bagged drugs',
              instant: true,
              onInstant: function () {
                if (window.CrownCommands && typeof window.CrownCommands.sendNurseForOutpatientBag === 'function') {
                  window.CrownCommands.sendNurseForOutpatientBag();
                }
              },
            },
            {
              id: 'b7_outpatient_care', label: 'Receive Multi-Specialty Outpatient Screening (+₡110)', hint: '+45 Energy, +22 Poise & +₡110', instant: true,
              careerTask: 'consult_2f',
              onInstant: function (actCtx) {
                actCtx.game.money = (actCtx.game.money || 0) + 110;
                if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 45, composure: 22 });
                actCtx.toast('Specialist Outpatient Consultation & Pharmacy complete! (+₡110)');
              },
            },
          ],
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

        addInstBoxes(ceilingGrp, M.warmGlowMat, [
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
            careerTask: 'hydro_rehab',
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
          actions: [
            {
              id: 'b8_gym_workout', label: 'Perform Physio Gym, Gait & Strength Workout', hint: '+14 Energy/s, +16 Fun/s & +14 Poise/s', pose: 'workout',
              anchor: { x: 93.0, y: y + 0.22, z: -129.8, yaw: Math.PI, floorY: y + 0.22, exitX: 91.5, exitZ: -125.5, exitYaw: 0 },
              rates: { energy: 14, fun: 16, composure: 14 },
              statusText: 'Running gait recovery & strength exercises in Building 8 Physio Gym...',
              careerTask: 'hydro_rehab',
            },
            {
              id: 'b8_ot_consult', label: 'Sit at Occupational & Speech Therapy Clinic', hint: '+16 Poise/s & +10 Fun/s', pose: 'sit',
              anchor: { x: 94.5, y: y + 0.42, z: -116.5, yaw: Math.PI, rigOffsetY: -0.44, floorY: y + 0.42, exitX: 91.6, exitZ: -117.5, exitYaw: -Math.PI * 0.5 },
              rates: { composure: 16, fun: 10 },
              statusText: 'Completing occupational & speech rehab therapy...',
              careerTask: 'hydro_rehab',
            },
            {
              id: 'b8_physio_session', label: 'Complete Royal Physiotherapy & Gait Recovery (+₡130)', hint: '+55 Energy, +25 Poise & +₡130 Grant', instant: true,
              careerTask: 'hydro_rehab',
              onInstant: function (actCtx) {
                actCtx.game.money = (actCtx.game.money || 0) + 130;
                if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 55, composure: 25, fun: 12 });
                actCtx.toast('Physio Gym, Speech/OT & Hydrotherapy session complete! (+₡130)');
              },
            },
          ],
        };
        registerSpot(physSpot);
        townDirectory.push(physSpot);
      }

      if (floorsApi.createStockBatcher) {
        const sb = floorsApi.createStockBatcher(intGrp);
        const SM = floorsApi.SM || {};
        if (b.id === 'b2_cancer') {
          // Oncology pharmacy shelves & mixing bench + reception & family lounge tea
          [0.52, 0.96, 1.40].forEach(function (sy, ti) {
            for (let ox = -0.8; ox <= 0.8; ox += 0.26) {
              sb.box(ti % 2 === 0 ? M.porcelainMat : (SM.teaGreen || M.emeraldMat), b.cx - 8.2 + ox, y + sy + 0.12, b.cz + 7.22, 0.18, 0.20, 0.18);
            }
          });
          [-0.4, 0.0, 0.4].forEach(function (ox) {
            sb.cyl(SM.amberGlass || M.champagneMat, b.cx - 8.2 + ox, y + 1.02, b.cz + 4.4, 0.09, 0.20, 0.09);
            sb.box(M.pastelSkyMat, b.cx - 8.2 + ox, y + 0.98, b.cz + 4.64, 0.18, 0.10, 0.20);
          });
          sb.box(M.medicalBlueMat, b.cx + 0.35, y + 0.83, b.cz + 3.6, 0.28, 0.06, 0.22);
          sb.cyl(M.porcelainMat, b.cx - 1.6, y + 0.41, b.cz + 7.75, 0.14, 0.12, 0.14);
          // B2 Enriched: Shielded LINAC operator console + dual chairs, Chemo IV poles, Waiting beam, Counselling bookcase & chairs, Receptionist chair
          sb.box(M.darkSlateMat, b.cx - 5.2, y + 0.44, b.cz - 4.4, 1.4, 0.88, 0.68);
          sb.box(M.icuScreenMat, b.cx - 5.5, y + 1.08, b.cz - 4.5, 0.42, 0.28, 0.03);
          sb.box(M.ecgScreenMat, b.cx - 4.9, y + 1.08, b.cz - 4.5, 0.42, 0.28, 0.03);
          addBoxCol(cols, b.cx - 5.2, b.cz - 4.4, 1.5, 0.78);
          floorsApi.emitChairAndStool(sb, b.cx - 5.5, y, b.cz - 3.5, Math.PI, M.darkSlateMat, false);
          floorsApi.emitChairAndStool(sb, b.cx - 4.9, y, b.cz - 3.5, Math.PI, M.darkSlateMat, false);
          [5.8, 8.2, 10.4].forEach(function (ox) {
            sb.cyl(M.chromeMat, b.cx + ox + 0.56, y + 1.05, b.cz - 7.3, 0.04, 1.85, 0.04);
            sb.cyl(M.pastelSkyMat, b.cx + ox + 0.56, y + 1.85, b.cz - 7.15, 0.14, 0.24, 0.08);
          });
          floorsApi.emitWaitingBeam(sb, cols, b.cx + 2.2, y, b.cz + 6.8, 3, -Math.PI * 0.5, M.medicalBlueMat);
          floorsApi.emitChairAndStool(sb, b.cx, y, b.cz + 4.4, Math.PI, M.sageWallMat, false);
          floorsApi.emitChairAndStool(sb, b.cx + 6.8, y, b.cz + 4.4, 0, M.creamFabricMat, false);
          sb.box(M.walnutMat, b.cx + 10.6, y + 1.0, b.cz + 4.8, 0.52, 2.0, 1.8);
          addBoxCol(cols, b.cx + 10.6, b.cz + 4.8, 0.62, 1.9);
          floorsApi.emitBiosafetyCabinet(sb, cols, b.cx - 10.6, y, b.cz + 4.4, false);
          floorsApi.emitChairAndStool(sb, b.cx - 8.2, y, b.cz + 3.4, Math.PI, M.medicalBlueMat, true);
          sb.box(M.pastelSkyMat, b.cx - 0.6, y + 0.052, b.cz + 6.8, 4.4, 0.016, 2.8);
          sb.box(M.creamFabricMat, b.cx + 6.8, y + 0.052, b.cz + 6.4, 3.6, 0.016, 2.6);
          if (floorsApi.emitWheelchairProp) floorsApi.emitWheelchairProp(sb, cols, b.cx + 10.6, y, b.cz + 0.2, -Math.PI * 0.5);
          if (floorsApi.emitComputerOnWheels) floorsApi.emitComputerOnWheels(sb, cols, b.cx + 2.4, y, b.cz - 6.2, 0);
        } else if (b.id === 'b3_children') {
          // Toy shelf packed with colourful blocks, plush spheres, storybooks + NICU tins/bottles
          [0.45, 0.90, 1.36].forEach(function (sy, ti) {
            for (let ox = -0.9; ox <= 0.9; ox += 0.24) {
              if (ti === 0) sb.box([SM.coral || M.erRedMat, SM.banana || M.roadYellowMat, M.pastelSkyMat, SM.teaGreen || M.emeraldMat][Math.round(ox * 5 + 10) % 4], b.cx - 6.4 + ox, y + sy + 0.14, b.cz + 8.58, 0.16, 0.24, 0.28);
              else if (ti === 1) sb.box(ox < 0 ? (SM.banana || M.roadYellowMat) : (SM.lavender || M.pastelPinkMat), b.cx - 6.4 + ox, y + sy + 0.12, b.cz + 8.58, 0.18, 0.18, 0.18);
              else sb.sph(ox < 0 ? (SM.amber || M.champagneMat) : M.pastelPinkMat, b.cx - 6.4 + ox, y + sy + 0.14, b.cz + 8.58, 0.20, 0.20, 0.20);
            }
          });
          [5.8, 9.2].forEach(function (ox) {
            sb.cyl(M.porcelainMat, b.cx + ox - 0.25, y + 1.00, b.cz - 6.4, 0.12, 0.16, 0.12);
            sb.cyl(M.pastelSkyMat, b.cx + ox + 0.25, y + 1.00, b.cz - 6.4, 0.07, 0.16, 0.07);
          });
          sb.box(SM.coral || M.erRedMat, b.cx + 7.5, y + 0.85, b.cz + 5.6, 0.22, 0.14, 0.20);
          // B3 Enriched: Paed ER crash cart + weight scale, NICU radiant warmer canopies & nursing chairs, Playroom low reading table & stools, Speech chairs
          floorsApi.emitCrashCart(sb, cols, b.cx - 7.8, y, b.cz - 3.6);
          [-9.2, -6.2].forEach(function (ox) {
            floorsApi.emitBedHeadUnit(sb, b.cx + ox, y, b.cz - 8.6, 1.8, 0);
          });
          [5.8, 9.2].forEach(function (ox) {
            sb.box(M.chromeMat, b.cx + ox, y + 1.65, b.cz - 6.4, 0.95, 0.08, 0.42);
            sb.box(M.coolGlowMat, b.cx + ox, y + 1.60, b.cz - 6.4, 0.82, 0.03, 0.32);
            floorsApi.emitChairAndStool(sb, b.cx + ox, y, b.cz - 4.8, Math.PI, M.pastelSkyMat, false);
          });
          sb.box(M.oakMat, b.cx - 6.4, y + 0.26, b.cz + 6.0, 1.6, 0.52, 0.95);
          addBoxCol(cols, b.cx - 6.4, b.cz + 6.0, 1.7, 1.05);
          floorsApi.emitChairAndStool(sb, b.cx - 7.4, y, b.cz + 6.0, Math.PI * 0.5, M.pastelMintMat, true);
          floorsApi.emitChairAndStool(sb, b.cx - 5.4, y, b.cz + 6.0, -Math.PI * 0.5, M.pastelSkyMat, true);
          floorsApi.emitChairAndStool(sb, b.cx - 2.2, y, b.cz + 6.1, Math.PI, M.pastelSkyMat, false);
          floorsApi.emitChairAndStool(sb, b.cx + 7.2, y, b.cz + 4.6, 0, M.pastelMintMat, false);
          floorsApi.emitChairAndStool(sb, b.cx + 7.2, y, b.cz + 6.6, Math.PI, M.creamFabricMat, false);
          sb.box(M.pastelMintMat, b.cx - 6.8, y + 0.052, b.cz + 6.2, 4.4, 0.016, 3.2);
          if (floorsApi.emitComputerOnWheels) floorsApi.emitComputerOnWheels(sb, cols, b.cx + 4.8, y, b.cz - 6.0, Math.PI * 0.5);
          if (floorsApi.emitWheelchairProp) floorsApi.emitWheelchairProp(sb, cols, b.cx - 10.6, y, b.cz + 0.2, Math.PI * 0.5);
        } else if (b.id === 'b4_women') {
          [-0.35, 0.0, 0.35].forEach(function (ox) {
            sb.cyl(M.pastelSkyMat, b.cx - 8.0 + ox, y + 0.96, b.cz - 6.42, 0.12, 0.05, 0.12);
            sb.cyl(SM.foil || M.chromeMat, b.cx - 8.0 + ox, y + 1.06, b.cz - 6.82, 0.10, 0.22, 0.10);
          });
          sb.cyl(M.pastelSkyMat, b.cx + 0.3, y + 0.86, b.cz - 6.2, 0.08, 0.18, 0.08);
          sb.box(M.pastelPinkMat, b.cx - 7.1, y + 0.62, b.cz + 6.4, 0.28, 0.12, 0.32);
          sb.box(SM.cardboard || M.oakMat, b.cx + 6.8, y + 0.42, b.cz + 7.15, 0.28, 0.12, 0.22);
          // B4 Enriched: Prenatal Ultrasound cart + OB-GYN exam couch, IVF biosafety hood + lab stools, Postpartum bassinet + wardrobe + nursing chair, Lactation bottle counter
          floorsApi.emitUltrasoundCart(sb, cols, b.cx + 1.8, y, b.cz - 6.2);
          sb.box(M.ivoryMat, b.cx, y + 0.28, b.cz - 8.2, 1.85, 0.44, 0.78);
          sb.box(M.pastelPinkMat, b.cx, y + 0.56, b.cz - 8.2, 1.80, 0.14, 0.74);
          addBoxCol(cols, b.cx, b.cz - 8.2, 1.95, 0.88);
          floorsApi.emitChairAndStool(sb, b.cx, y, b.cz - 5.2, Math.PI, M.pastelPinkMat, false);
          floorsApi.emitBiosafetyCabinet(sb, cols, b.cx - 10.6, y, b.cz - 6.6, false);
          floorsApi.emitChairAndStool(sb, b.cx - 8.6, y, b.cz - 5.6, Math.PI, M.sageWallMat, true);
          floorsApi.emitChairAndStool(sb, b.cx - 7.4, y, b.cz - 5.6, Math.PI, M.sageWallMat, true);
          floorsApi.emitBedHeadUnit(sb, b.cx - 8.0, y, b.cz + 8.6, 2.0, Math.PI);
          floorsApi.emitBabyWarmer(sb, cols, b.cx - 5.5, y, b.cz + 6.4);
          sb.box(M.walnutMat, b.cx - 10.8, y + 1.05, b.cz + 6.4, 0.72, 2.1, 1.15);
          addBoxCol(cols, b.cx - 10.8, b.cz + 6.4, 0.82, 1.25);
          floorsApi.emitChairAndStool(sb, b.cx - 5.5, y, b.cz + 4.8, 0, M.pastelPinkMat, false);
          sb.box(M.oakMat, b.cx + 6.8, y + 0.45, b.cz + 8.8, 2.4, 0.90, 0.65);
          sb.cyl(M.porcelainMat, b.cx + 6.3, y + 1.02, b.cz + 8.8, 0.18, 0.22, 0.18);
          addBoxCol(cols, b.cx + 6.8, b.cz + 8.8, 2.5, 0.75);
          floorsApi.emitChairAndStool(sb, b.cx, y, b.cz + 4.4, Math.PI, M.pastelPinkMat, false);
          sb.box(M.pastelPinkMat, b.cx - 7.8, y + 0.052, b.cz + 6.4, 4.2, 0.016, 3.4);
          sb.box(M.creamFabricMat, b.cx - 0.8, y + 0.052, b.cz + 6.8, 4.0, 0.016, 2.8);
          if (floorsApi.emitScrubSink) floorsApi.emitScrubSink(sb, cols, b.cx + 5.0, y, b.cz - 8.4, 0);
        } else if (b.id === 'b5_college') {
          // Medical library stacks filled with rows of encyclopedias + lecture desk notebooks + anatomy jars
          [-8.0, -5.2].forEach(function (bz2) {
            [0.65, 1.25, 1.85].forEach(function (ry) {
              for (let bx = b.cx + 4.0; bx <= b.cx + 8.4; bx += 0.24) {
                sb.box([M.erRedMat, M.emeraldMat, M.medicalBlueMat, SM.amber || M.champagneMat][Math.round(bx * 5) % 4], bx, y + ry + 0.14, b.cz + bz2 + 0.18, 0.14, 0.28, 0.24);
              }
            });
          });
          [-6.2, -4.4].forEach(function (rz) {
            for (let lx = b.cx - 9.0; lx <= b.cx - 3.0; lx += 1.5) {
              sb.box(M.ivoryMat, lx, y + 0.77, b.cz + rz, 0.34, 0.04, 0.24);
            }
          });
          sb.cyl(M.darkMetalMat, b.cx - 6.0, y + 1.08, b.cz - 8.2, 0.04, 0.24, 0.04);
          sb.cyl(SM.amberGlass || M.champagneMat, b.cx + 7.6, y + 1.04, b.cz + 6.4, 0.12, 0.22, 0.12);
          sb.box(M.porcelainMat, b.cx + 8.4, y + 1.00, b.cz + 6.4, 0.30, 0.12, 0.22);
          // B5 Enriched: Student lecture chairs behind desk rows, professor armchair, library chairs & kiosks, clinical sim COW/headwall, anatomy stools/biosafety/skeleton
          [-6.2, -4.4].forEach(function (rz) {
            for (let lx = -8.6; lx <= -3.4; lx += 1.3) {
              floorsApi.emitChairAndStool(sb, b.cx + lx, y, b.cz + rz + 0.72, Math.PI, M.medicalBlueMat, false);
            }
          });
          floorsApi.emitChairAndStool(sb, b.cx - 6.0, y, b.cz - 9.1, 0, M.walnutMat, false);
          [5.4, 6.2, 7.0].forEach(function (tx) {
            floorsApi.emitChairAndStool(sb, b.cx + tx, y, b.cz - 5.9, Math.PI, M.sageWallMat, false);
            floorsApi.emitChairAndStool(sb, b.cx + tx, y, b.cz - 7.3, 0, M.sageWallMat, false);
          });
          floorsApi.emitBedHeadUnit(sb, b.cx - 8.0, y, b.cz + 8.4, 1.6, Math.PI);
          floorsApi.emitComputerOnWheels(sb, cols, b.cx - 6.2, y, b.cz + 6.4, -Math.PI * 0.5);
          floorsApi.emitBiosafetyCabinet(sb, cols, b.cx + 10.6, y, b.cz + 6.4, false);
          [7.3, 8.7].forEach(function (ax) {
            floorsApi.emitChairAndStool(sb, b.cx + ax, y, b.cz + 5.4, Math.PI, M.medicalBlueMat, true);
            floorsApi.emitChairAndStool(sb, b.cx + ax, y, b.cz + 7.4, 0, M.medicalBlueMat, true);
          });
          sb.box(M.medicalBlueMat, b.cx - 6.0, y + 0.052, b.cz - 5.5, 8.8, 0.016, 5.2);
          sb.box(M.creamFabricMat, b.cx + 6.2, y + 0.052, b.cz - 6.4, 6.6, 0.016, 4.4);
          sb.cyl(M.porcelainMat, b.cx + 10.6, y + 0.90, b.cz + 8.4, 0.24, 1.65, 0.24);
          sb.sph(M.porcelainMat, b.cx + 10.6, y + 1.85, b.cz + 8.4, 0.26, 0.28, 0.26);
        } else if (b.id === 'b6_research') {
          [-9.4, -6.2].forEach(function (lx) {
            [-0.35, 0.0, 0.35].forEach(function (ox, oi) {
              sb.cone([M.medicalBlueMat, SM.amberGlass || M.champagneMat, SM.teaGreen || M.emeraldMat][oi], b.cx + lx + ox, y + 1.03, b.cz - 5.95, 0.14, 0.22, 0.14);
            });
          });
          sb.box(M.surgicalBlueMat, b.cx + 6.9, y + 0.90, b.cz - 5.8, 0.32, 0.08, 0.26);
          [6.4, 9.4].forEach(function (dx) {
            for (let ry = 0.65; ry <= 1.95; ry += 0.32) {
              sb.box(ry > 1.3 ? M.coolGlowMat : (SM.teaGreen || M.emeraldMat), b.cx + dx, y + ry, b.cz + 5.99, 0.85, 0.04, 0.03);
            }
          });
          // B6 Enriched: Genomics biosafety hood + -80C cryo freezer + lab stools, Robotics dual console + chairs, Research seminar table + chairs
          floorsApi.emitBiosafetyCabinet(sb, cols, b.cx - 10.6, y, b.cz - 8.6, false);
          floorsApi.emitBiosafetyCabinet(sb, cols, b.cx - 5.0, y, b.cz - 8.6, true);
          [-9.9, -8.9, -6.7, -5.7].forEach(function (lx) {
            floorsApi.emitChairAndStool(sb, b.cx + lx, y, b.cz - 5.2, Math.PI, M.medicalBlueMat, true);
          });
          sb.box(M.darkSlateMat, b.cx + 10.4, y + 0.44, b.cz - 6.0, 1.1, 0.88, 1.5);
          sb.box(M.icuScreenMat, b.cx + 10.4, y + 1.12, b.cz - 6.3, 0.05, 0.32, 0.44);
          sb.box(M.ecgScreenMat, b.cx + 10.4, y + 1.12, b.cz - 5.7, 0.05, 0.32, 0.44);
          addBoxCol(cols, b.cx + 10.4, b.cz - 6.0, 1.2, 1.6);
          floorsApi.emitChairAndStool(sb, b.cx + 9.4, y, b.cz - 6.0, Math.PI * 0.5, M.darkSlateMat, false);
          floorsApi.emitChairAndStool(sb, b.cx - 2.1, y, b.cz + 5.9, Math.PI, M.darkSlateMat, false);
          sb.box(M.oakMat, b.cx + 7.9, y + 0.37, b.cz + 4.1, 2.2, 0.74, 1.0);
          addBoxCol(cols, b.cx + 7.9, b.cz + 4.1, 2.3, 1.1);
          [7.3, 8.5].forEach(function (sx) {
            floorsApi.emitChairAndStool(sb, b.cx + sx, y, b.cz + 3.3, 0, M.sageWallMat, false);
            floorsApi.emitChairAndStool(sb, b.cx + sx, y, b.cz + 4.9, Math.PI, M.sageWallMat, false);
          });
          sb.box(M.creamFabricMat, b.cx + 7.9, y + 0.052, b.cz + 4.1, 3.6, 0.016, 2.4);
          sb.box(M.ivoryMat, b.cx + 7.5, y + 0.77, b.cz + 4.1, 0.32, 0.04, 0.24);
          sb.cyl(M.porcelainMat, b.cx + 8.3, y + 0.80, b.cz + 4.1, 0.14, 0.14, 0.14);
        } else if (b.id === 'b7_outpatient') {
          [0.52, 0.96, 1.40].forEach(function (sy, ti) {
            for (let ox = -0.8; ox <= 0.8; ox += 0.24) {
              sb.box(ti % 2 === 0 ? M.porcelainMat : M.medicalBlueMat, b.cx + 7.4 + ox, y + sy + 0.12, b.cz + 7.02, 0.18, 0.20, 0.16);
              if (ti === 1) sb.cyl(SM.amberGlass || M.champagneMat, b.cx + 7.4 + ox, y + sy + 0.12, b.cz + 7.22, 0.08, 0.18, 0.08);
            }
          });
          [-8.0, 8.0].forEach(function (ox) {
            sb.box(M.medicalBlueMat, b.cx + ox + 0.35, y + 0.83, b.cz - 6.0, 0.28, 0.06, 0.22);
          });
          [-9.2, -6.8].forEach(function (ox) {
            sb.cyl(SM.berry || M.erRedMat, b.cx + ox + 0.74, y + 1.36, b.cz + 6.1, 0.06, 0.14, 0.06);
          });
          // B7 Enriched: Specialist exam couches, doctor stools, guest chairs & eye charts + Express Waiting beams & COW
          [-8.0, 8.0].forEach(function (ox) {
            sb.box(M.ivoryMat, b.cx + ox, y + 0.28, b.cz - 8.4, 1.85, 0.44, 0.78);
            sb.box(M.medicalBlueMat, b.cx + ox, y + 0.56, b.cz - 8.4, 1.80, 0.14, 0.74);
            addBoxCol(cols, b.cx + ox, b.cz - 8.4, 1.95, 0.88);
            floorsApi.emitChairAndStool(sb, b.cx + ox, y, b.cz - 6.8, 0, M.sageWallMat, false);
            floorsApi.emitChairAndStool(sb, b.cx + ox, y, b.cz - 5.0, Math.PI, M.creamFabricMat, false);
            floorsApi.emitExamEyePanel(sb, b.cx + ox + (ox < 0 ? -3.7 : 3.7), y, b.cz - 6.0, ox < 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
          });
          floorsApi.emitWaitingBeam(sb, cols, b.cx - 2.2, y, b.cz + 4.8, 3, -Math.PI * 0.5, M.medicalBlueMat);
          floorsApi.emitChairAndStool(sb, b.cx, y, b.cz + 4.4, Math.PI, M.sageWallMat, false);
          floorsApi.emitComputerOnWheels(sb, cols, b.cx + 2.2, y, b.cz + 4.8, Math.PI * 0.5);
          sb.box(M.creamFabricMat, b.cx, y + 0.052, b.cz + 6.8, 4.2, 0.016, 2.8);
          if (floorsApi.emitWheelchairProp) floorsApi.emitWheelchairProp(sb, cols, b.cx - 10.6, y, b.cz + 0.2, Math.PI * 0.5);
        } else if (b.id === 'b8_rehab') {
          // Poolside rolled towels, physio gym kettlebells/dumbbells/therapy balls & OT/speech table props
          [74.4, 75.2, 76.0].forEach(function (tx) {
            sb.cyl(M.porcelainMat, tx, y + 0.49, -117.5, 0.14, 0.42, 0.14, Math.PI * 0.5, 0, 0);
          });
          for (let wx = 90.2; wx <= 93.4; wx += 0.55) {
            sb.box(M.darkMetalMat, wx, y + 0.18, -133.5, 0.34, 0.14, 0.14);
            sb.sph(wx < 91.8 ? M.medicalBlueMat : (SM.coral || M.erRedMat), wx, y + 0.22, -132.4, 0.22, 0.22, 0.22);
          }
          sb.sph(M.pastelSkyMat, 97.6, y + 0.42, -125.0, 0.72, 0.72, 0.72);
          sb.sph(M.pastelPinkMat, 97.6, y + 0.42, -127.0, 0.68, 0.68, 0.68);
          sb.box(M.medicalBlueMat, 94.8, y + 0.83, -117.5, 0.28, 0.06, 0.22);
          sb.box(SM.banana || M.roadYellowMat, 94.1, y + 0.86, -117.5, 0.16, 0.14, 0.16);
          // B8 Enriched: Poolside towel caddy & lifebuoy ring, 2 physio plinth beds, stationary exercise bike, posture mirror & OT/Speech chairs
          sb.box(M.oakMat, 71.2, y + 0.55, -116.5, 0.68, 1.10, 0.58);
          sb.box(M.porcelainMat, 71.2, y + 1.16, -116.5, 0.56, 0.14, 0.46);
          addBoxCol(cols, 71.2, -116.5, 0.78, 0.68);
          sb.cyl(M.erRedMat, 79.4, y + 1.25, -116.5, 0.52, 0.10, 0.52, Math.PI * 0.5, 0, 0);
          [92.8, 96.4].forEach(function (px) {
            sb.box(M.ivoryMat, px, y + 0.28, -124.2, 1.85, 0.44, 0.78);
            sb.box(M.emeraldMat, px, y + 0.56, -124.2, 1.80, 0.14, 0.74);
            addBoxCol(cols, px, -124.2, 1.95, 0.88);
          });
          sb.box(M.darkSlateMat, 98.0, y + 0.28, -130.5, 0.54, 0.52, 1.05);
          sb.cyl(M.chromeMat, 98.0, y + 0.78, -130.1, 0.08, 0.72, 0.08);
          sb.box(M.darkMetalMat, 98.0, y + 0.88, -130.9, 0.26, 0.10, 0.26);
          addBoxCol(cols, 98.0, -130.5, 0.68, 1.15);
          floorsApi.emitChairAndStool(sb, 94.5, y, -118.4, 0, M.sageWallMat, false);
          floorsApi.emitChairAndStool(sb, 94.5, y, -116.5, Math.PI, M.creamFabricMat, false);
          sb.box(M.darkSlateMat, 91.8, y + 0.06, -132.8, 4.4, 0.04, 2.6);
          sb.box(M.champagneMat, 93.0, y + 1.45, -134.65, 3.6, 1.75, 0.05);
          sb.box(M.glassMat, 93.0, y + 1.45, -134.60, 3.4, 1.55, 0.06);
          sb.box(M.walnutMat, 98.6, y + 0.90, -117.5, 0.62, 1.80, 1.6);
          addBoxCol(cols, 98.6, -117.5, 0.72, 1.7);
          if (floorsApi.emitWheelchairProp) floorsApi.emitWheelchairProp(sb, cols, 82.0, y, -119.5, 0);
        }
        sb.flush();
      }

      const campusStaticFilter = function (m) {
        return !(m.userData && (m.userData.noMerge || m.userData.rig || m.userData.rotor || m.userData.coverPivot));
      };
      kit.mergeStaticGroup(ceilingGrp, { filter: campusStaticFilter, hitBoxes: hCtx.staticHitBoxes, ownerGroup: ceilingGrp });
      ceilingGrp.userData.noMerge = true;
      kit.mergeStaticGroup(intStatic, { filter: campusStaticFilter, hitBoxes: hCtx.staticHitBoxes, ownerGroup: intGrp });
      kit.mergeStaticGroup(intGrp, { filter: campusStaticFilter, hitBoxes: hCtx.staticHitBoxes, ownerGroup: intGrp });
      intGrp.userData.noMerge = true;
      kit.mergeStaticGroup(roofGrp, { filter: campusStaticFilter, hitBoxes: hCtx.staticHitBoxes, ownerGroup: roofGrp });
      roofGrp.userData.noMerge = true;
      kit.mergeStaticGroup(shellGrp, { filter: campusStaticFilter, hitBoxes: hCtx.staticHitBoxes, ownerGroup: shellGrp });
      shellGrp.userData.noMerge = true;
      campusGroup.add(shellGrp, roofGrp, intGrp);
      buildings.push({
        def: b,
        minX: x0, maxX: x1, minZ: z0, maxZ: z1,
        shellGrp: shellGrp,
        roofGrp: roofGrp,
        intGrp: intGrp,
        ceilingGrp: ceilingGrp,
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
    // Campus Covered Walkway & Healing Courtyard Teak Benches, Wheelchairs & Illuminated Wayfinding Totems
    [
      { x: 56.0, z: -74.3, w: 2.0, d: 0.56 },
      { x: 112.0, z: -74.3, w: 2.0, d: 0.56 },
      { x: 39.6, z: -93.0, w: 0.56, d: 2.0 },
      { x: 128.4, z: -93.0, w: 0.56, d: 2.0 },
      { x: hgX - 6.8, z: hgZ, w: 0.64, d: 2.2 },
      { x: hgX + 6.8, z: hgZ, w: 0.64, d: 2.2 },
    ].forEach(function (bn) {
      addM(campusGroup, unitBox, M.oakMat, bn.w, 0.44, bn.d, bn.x, 0.22, bn.z);
      addBoxCol(sharedColliders, bn.x, bn.z, bn.w + 0.12, bn.d + 0.12);
    });
    [
      { x: 54.0, z: -77.6 },
      { x: 114.0, z: -77.6 },
      { x: 86.2, z: -96.5 },
    ].forEach(function (tot) {
      addM(campusGroup, unitBox, M.darkSlateMat, 0.52, 2.15, 0.22, tot.x, 1.075, tot.z);
      addM(campusGroup, unitBox, M.dirTexMat, 0.44, 1.35, 0.25, tot.x, 1.25, tot.z);
      addBoxCol(sharedColliders, tot.x, tot.z, 0.62, 0.34);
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

    if (kit && typeof kit.mergeStaticGroup === 'function') {
      if (typeof kit.dedupeStaticMaterials === 'function') kit.dedupeStaticMaterials(campusGroup);
      kit.mergeStaticGroup(campusGroup, {
        filter: function (m) {
          return !(m.userData && (m.userData.noMerge || m.userData.rig || m.userData.rotor || m.userData.coverPivot));
        },
        hitBoxes: hCtx.staticHitBoxes,
        ownerGroup: campusGroup,
      });
    }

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

      const hlTitle = document.createElement('div');
      hlTitle.textContent = '7 Live Hospital Highlights & Clinical Routines (Tap to Visit or Trigger)';
      hlTitle.style.cssText = 'font-size:13px;font-weight:700;margin:14px 0 8px;color:#7a1f2b;';
      card.appendChild(hlTitle);

      const hlGrid = document.createElement('div');
      hlGrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(205px,1fr));gap:8px;';
      const highlights = [
        { title: '1. Code Blue CPR & Defib', sub: 'GF ER Bay 01 · Live Resuscitation', floorKey: 'GF', cmd: 'triggerCodeBlue' },
        { title: '2. Live 3.0T MRI Scan Table', sub: '3F Diagnostics · Sliding Bore Patient', floorKey: '3F', cmd: null },
        { title: '3. Blood Bank & Sterile Core', sub: '3F Blood Fridge & 4F CSSD Cassettes', floorKey: '3F', cmd: 'dispatchBlood' },
        { title: '4. Plaster Cast & Eye/ENT', sub: 'GF Minor Ortho & 2F Specialist Wing', floorKey: 'GF', cmd: null },
        { title: '5. Housekeeping & Meal Tray', sub: 'B1 Kitchen Courier & Corridor Mop', floorKey: 'B1', cmd: 'dispatchMeal' },
        { title: '6. Newborn Nursery Cradling', sub: '9F Maternity NICU & Swaddled Babies', floorKey: '9F', cmd: null },
        { title: '7. Doctor-Heli Rooftop Rescue', sub: '15F Helipad Spinning Rotor & Medevac', floorKey: '15F', cmd: 'triggerHeliRescue' },
      ];
      highlights.forEach(function (hl) {
        const hBtn = document.createElement('button');
        hBtn.type = 'button';
        hBtn.style.cssText = 'text-align:left;padding:9px 11px;border-radius:11px;border:1px solid rgba(176,42,60,0.32);background:#fff7f8;cursor:pointer;display:flex;flex-direction:column;gap:2px;';
        hBtn.innerHTML = '<strong style="font-size:13px;color:#6e1824;">' + hl.title + '</strong><span style="font-size:11px;color:#6b4a4e;">' + hl.sub + '</span>';
        hBtn.onclick = function () {
          overlay.style.display = 'none';
          if (hl.floorKey) onSelectFloor(hl.floorKey);
          const cmds = window.CrownCommands;
          if (cmds) {
            if (hl.cmd === 'triggerCodeBlue' && cmds.triggerCodeBlue) cmds.triggerCodeBlue(true);
            else if (hl.cmd === 'triggerHeliRescue' && cmds.triggerHeliRescue) cmds.triggerHeliRescue(true);
            else if (hl.cmd === 'dispatchBlood' && cmds.dispatchHospitalCourier) cmds.dispatchHospitalCourier('blood');
            else if (hl.cmd === 'dispatchMeal' && cmds.dispatchHospitalCourier) cmds.dispatchHospitalCourier('meal');
          }
        };
        hlGrid.appendChild(hBtn);
      });
      card.appendChild(hlGrid);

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
      if (!camPos || (camPos.y - py > 14.0)) {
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
        if (b.ceilingGrp) b.ceilingGrp.visible = !inside || Boolean(camPos && camPos.y < 3.05);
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
