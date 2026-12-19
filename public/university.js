/* Crown & Scandal 3D — 4-Storey Crown University (Cathedral Library, Classrooms, Science Lab, Union Bistro), Cherry Blossom Quad & University Parking Lot */
(function () {
  'use strict';

  function buildCrownUniversity(ctx) {
    const THREE = ctx.THREE;
    const kit = ctx.kit;
    const townGroup = ctx.townGroup;
    if (!THREE || !kit || !townGroup) return null;

    const sharedColliders = ctx.sharedColliders;
    const walkableFloors = ctx.walkableFloors;
    const cutaways = ctx.cutaways;
    const townZones = ctx.townZones;
    const townDirectory = ctx.townDirectory;
    const dynamicNodes = ctx.dynamicNodes;

    const ivoryMat = ctx.ivoryMat;
    const marbleMat = ctx.marbleMat;
    const whiteMarbleMat = ctx.whiteMarbleMat || marbleMat;
    const parquetMat = ctx.parquetMat;
    const brickMat = ctx.brickMat;
    const slateRoofMat = ctx.slateRoofMat;
    const goldMat = ctx.goldMat;
    const sidewalkMat = ctx.sidewalkMat;
    const asphaltMat = ctx.asphaltMat || kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x3b404b, roughness: 0.86 }));
    const roadLineMat = ctx.roadLineMat || kit.keepMat(new THREE.MeshBasicMaterial({ color: 0xf8f1df }));
    const boxwoodMat = ctx.boxwoodMat;

    const addBox = ctx.addBox;
    const addCircle = ctx.addCircle;
    const addWallX = ctx.addWallX;
    const addWallZ = ctx.addWallZ;
    const buildPiercedWallX = ctx.buildPiercedWallX;
    const buildPiercedWallZ = ctx.buildPiercedWallZ;
    const clearWindowMat = ctx.clearWindowMat || ctx.glassMat;
    const placeToilet = ctx.placeToilet;
    const placeVanitySink = ctx.placeVanitySink;
    const placeSofa = ctx.placeSofa;
    const placeArmchair = ctx.placeArmchair;
    const tagInteractable = ctx.tagInteractable;
    const registerSpot = ctx.registerSpot;
    const addEnterableLot = ctx.addEnterableLot;
    const registerDrivableCar = ctx.registerDrivableCar;
    const recordDispatchGossip = ctx.recordDispatchGossip;

    const localMats = [];
    const localGeos = [];
    const localTex = [];
    function keepMat(m) { localMats.push(m); return m; }
    function keepGeo(g) { localGeos.push(g); return g; }
    function keepTex(t) {
      t.colorSpace = THREE.SRGBColorSpace;
      localTex.push(t);
      return t;
    }

    function makeTex(w, h, drawFn, rep) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const g2 = c.getContext('2d');
      drawFn(g2, w, h);
      const tex = keepTex(new THREE.CanvasTexture(c));
      if (rep) {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(rep[0], rep[1]);
      }
      return tex;
    }

    function resolveBoxList(list, rx, rz, radius) {
      let x = rx;
      let z = rz;
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < list.length; i++) {
          const c = list[i];
          if (c.type === 'circle' || typeof c.r === 'number') {
            const dx = x - c.x;
            const dz = z - c.z;
            const minD = (c.r || 0.5) + radius;
            const dSq = dx * dx + dz * dz;
            if (dSq < minD * minD && dSq > 0.0001) {
              const d = Math.sqrt(dSq);
              x = c.x + (dx / d) * minD;
              z = c.z + (dz / d) * minD;
            }
          } else {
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
                const penL = x - c.minX;
                const penR = c.maxX - x;
                const penT = z - c.minZ;
                const penB = c.maxZ - z;
                const minP = Math.min(penL, penR, penT, penB);
                if (minP === penL) x = c.minX - radius;
                else if (minP === penR) x = c.maxX + radius;
                else if (minP === penT) z = c.minZ - radius;
                else z = c.maxZ + radius;
              }
            }
          }
        }
      }
      return { x: x, z: z };
    }

    // -----------------------------------------------------------
    // MATERIALS & PROCEDURAL TEXTURES
    // -----------------------------------------------------------
    const limestoneMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xe6dccb, roughness: 0.62 }));
    const warmArchStoneMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xd9cebc, roughness: 0.56 }));
    const darkMullionMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x26292e, roughness: 0.42, metalness: 0.52 }));
    const oakTableMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xc49c6e, roughness: 0.48 }));
    const loungeSofaMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xc2b8ac, roughness: 0.82 }));
    const emeraldSeatMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x1e5c42, roughness: 0.68 }));
    const treeBarkMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x523b2c, roughness: 0.86 }));
    const leafGreenMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x4b7843, roughness: 0.72 }));
    const haloGlowMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xfff0cc }));
    const laptopGlowMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xdff2ff }));
    const silverMetalMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xbcc4cc, roughness: 0.28, metalness: 0.72 }));
    const bookPaperMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xf7f1e3, roughness: 0.78 }));
    const labCyanMat = keepMat(new THREE.MeshBasicMaterial({ color: 0x8be9ff }));
    const parkBlueMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x265c96, roughness: 0.72 }));
    const parkYellowMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xe7b438, roughness: 0.55 }));
    const cathedralGlassMat = keepMat(new THREE.MeshPhysicalMaterial({
      color: 0xdceef8,
      roughness: 0.08,
      metalness: 0.06,
      clearcoat: 0.9,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    }));

    const travertineTex = makeTex(256, 256, function (g2, w, h) {
      g2.fillStyle = '#e7dfd0';
      g2.fillRect(0, 0, w, h);
      g2.strokeStyle = 'rgba(182, 165, 140, 0.28)';
      g2.lineWidth = 2;
      for (let i = 0; i <= w; i += 64) {
        g2.beginPath(); g2.moveTo(i, 0); g2.lineTo(i, h); g2.stroke();
        g2.beginPath(); g2.moveTo(0, i); g2.lineTo(w, i); g2.stroke();
      }
      g2.fillStyle = 'rgba(255, 250, 240, 0.22)';
      for (let k = 0; k < 18; k++) {
        g2.fillRect((k * 43) % w, (k * 71) % h, 28, 6);
      }
    }, [5, 3]);
    const travertineFloorMat = keepMat(new THREE.MeshStandardMaterial({ map: travertineTex, roughness: 0.24, metalness: 0.05 }));

    const brickPaverTex = makeTex(256, 256, function (g2, w, h) {
      g2.fillStyle = '#a35d4e';
      g2.fillRect(0, 0, w, h);
      const rows = 8;
      const cols = 4;
      const bh = h / rows;
      const bw = w / cols;
      for (let r = 0; r < rows; r++) {
        const off = (r % 2) * (bw * 0.5);
        for (let col = -1; col <= cols; col++) {
          const v = (r * 5 + col * 9) % 3;
          g2.fillStyle = v === 0 ? '#b26b5b' : v === 1 ? '#945245' : '#a76253';
          g2.fillRect(col * bw + off + 2, r * bh + 2, bw - 4, bh - 4);
        }
      }
    }, [6, 4]);
    const brickPaverMat = keepMat(new THREE.MeshStandardMaterial({ map: brickPaverTex, roughness: 0.80 }));

    const lawnTex = makeTex(128, 128, function (g2, w, h) {
      g2.fillStyle = '#3d7942';
      g2.fillRect(0, 0, w, h);
      g2.fillStyle = 'rgba(84, 146, 80, 0.35)';
      for (let i = 0; i < 40; i++) {
        g2.fillRect((i * 29) % w, (i * 47) % h, 8, 8);
      }
    }, [4, 3]);
    const quadLawnMat = keepMat(new THREE.MeshStandardMaterial({ map: lawnTex, roughness: 0.88 }));

    const clockTex = makeTex(256, 256, function (g2, w, h) {
      g2.fillStyle = '#f8f2e4';
      g2.beginPath();
      g2.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      g2.fill();
      g2.strokeStyle = '#c29a48';
      g2.lineWidth = 10;
      g2.stroke();
      g2.fillStyle = '#24201c';
      for (let a = 0; a < 12; a++) {
        const ang = (a / 12) * Math.PI * 2;
        const rx = w * 0.5 + Math.sin(ang) * (w * 0.34);
        const ry = h * 0.5 - Math.cos(ang) * (h * 0.34);
        g2.fillRect(rx - 4, ry - 4, 8, 8);
      }
      g2.strokeStyle = '#1f1c19';
      g2.lineWidth = 7;
      g2.beginPath(); g2.moveTo(w * 0.5, h * 0.5); g2.lineTo(w * 0.5, h * 0.24); g2.stroke();
      g2.lineWidth = 5;
      g2.beginPath(); g2.moveTo(w * 0.5, h * 0.5); g2.lineTo(w * 0.70, h * 0.56); g2.stroke();
    });
    const clockFaceMat = keepMat(new THREE.MeshStandardMaterial({ map: clockTex, roughness: 0.4 }));

    const parkSignTex = makeTex(512, 160, function (g2, cw, ch) {
      g2.fillStyle = '#142942';
      g2.fillRect(0, 0, cw, ch);
      g2.strokeStyle = '#d4af55';
      g2.lineWidth = 8;
      g2.strokeRect(8, 8, cw - 16, ch - 16);
      g2.fillStyle = '#ffffff';
      g2.font = 'bold 54px sans-serif';
      g2.textAlign = 'left';
      g2.textBaseline = 'middle';
      g2.fillText('P', 36, ch * 0.52);
      g2.fillStyle = '#f8e6be';
      g2.font = 'bold 28px Georgia, serif';
      g2.fillText('UNIVERSITY PARKING', 102, ch * 0.40);
      g2.font = '18px sans-serif';
      g2.fillStyle = '#a8d5f5';
      g2.fillText('10 Bays · Royal Faculty · Lecture Hall & Quad', 102, ch * 0.68);
    });
    const parkSignMat = keepMat(new THREE.MeshBasicMaterial({ map: parkSignTex }));

    const wayfindTex = makeTex(512, 256, function (g2, cw, ch) {
      g2.fillStyle = '#331a26';
      g2.fillRect(0, 0, cw, ch);
      g2.strokeStyle = '#d4af55';
      g2.lineWidth = 8;
      g2.strokeRect(8, 8, cw - 16, ch - 16);
      g2.fillStyle = '#f5dfb2';
      g2.font = 'bold 28px Georgia, serif';
      g2.textAlign = 'center';
      g2.fillText('CROWN UNIVERSITY CAMPUS', cw * 0.5, 42);
      g2.textAlign = 'left';
      g2.font = 'bold 20px sans-serif';
      g2.fillStyle = '#ffffff';
      g2.fillText('↑ 4-STOREY MAIN HALL & CLASSROOMS', 34, 96);
      g2.fillStyle = '#ffd787';
      g2.fillText('→ THE ICON BISTRO (2F CAFETERIA)', 34, 142);
      g2.fillStyle = '#9ce2ff';
      g2.fillText('↑ NORTH: LECTURE HALL & PARKING LOT', 34, 188);
      g2.fillStyle = '#f9c8d9';
      g2.fillText('↓ CHERRY BLOSSOM QUAD & FOUNTAIN', 34, 226);
    });
    const wayfindMat = keepMat(new THREE.MeshBasicMaterial({ map: wayfindTex }));

    const sakuraPinkMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xf4b2c7, roughness: 0.72 }));
    const sakuraLightMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xfbd4e1, roughness: 0.70 }));
    const quadWaterMat = keepMat(new THREE.MeshPhysicalMaterial({
      color: 0x35b6cf, roughness: 0.08, metalness: 0.05, clearcoat: 0.9, transparent: true, opacity: 0.82,
    }));

    // -----------------------------------------------------------
    // 1. 4-STOREY CROWN UNIVERSITY MAIN HALL & CATHEDRAL LIBRARY
    //    (x = 106.5, z = 9.5, w = 21.6, d = 12.8, 4 Full Storeys!)
    // -----------------------------------------------------------
    const uni = addEnterableLot({
      id: 'plot_university',
      title: 'Crown University (4-Storey Main Hall & Classrooms)',
      signTitle: 'Crown University 4F',
      signColor: '#4c2638',
      subtitle: '1F Cathedral Library, 2F Classrooms 201-202, 3F Science Lab & Dean, 4F Bistro Lounge',
      dirCategory: 'schools',
      x: 106.5,
      z: 9.5,
      w: 21.6,
      d: 12.8,
      wallH: 3.5,
      roofY: 14.1,
      sillH: 0.78,
      y2Thresh: 2.5,
      y3Thresh: 6.0,
      y4Thresh: 9.6,
      pitchH: 2.8,
      cupola: false,
      dormer: true,
      chimney: false,
      doorFace: 'S',
      doorW: 3.4,
      windowGaps: {
        N: [
          { type: 'window', center: 106.5 - 6.8, w: 3.6, bottom: 0.78, top: 3.25 },
          { type: 'window', center: 106.5, w: 3.6, bottom: 0.78, top: 3.25 },
          { type: 'window', center: 106.5 + 6.8, w: 3.6, bottom: 0.78, top: 3.25 },
        ],
        S: [
          { type: 'window', center: 106.5 - 6.6, w: 4.6, bottom: 0.55, top: 3.28 },
          { type: 'window', center: 106.5 + 6.6, w: 4.6, bottom: 0.55, top: 3.28 },
        ],
        W: [
          { type: 'window', center: 9.5 - 3.2, w: 3.2, bottom: 0.78, top: 3.25 },
          { type: 'window', center: 9.5 + 3.2, w: 3.2, bottom: 0.78, top: 3.25 },
        ],
        E: [
          { type: 'window', center: 9.5, w: 11.4, bottom: 0.55, top: 3.42, mullions: true },
        ],
      },
      floorMat: travertineFloorMat,
      wallMat: brickMat,
      roofMat: slateRoofMat,
      shutterMat: kit.palette.fabricColors.crimson,
    });

    const cx = uni.cx;
    const cz = uni.cz;
    const xL = cx - uni.w * 0.5; // 95.7
    const xR = cx + uni.w * 0.5; // 117.3
    const zN = cz - uni.d * 0.5; // 3.1
    const zS = cz + uni.d * 0.5; // 15.9
    const y1 = uni.y;  // 0.12
    const y2 = 3.62;
    const y3 = 7.12;
    const y4 = 10.62;

    const uni2Grp = new THREE.Group();
    const uni3Grp = new THREE.Group();
    const uni4Grp = new THREE.Group();
    townGroup.add(uni2Grp, uni3Grp, uni4Grp);

    const floor2Colliders = [];
    const floor3Colliders = [];
    const floor4Colliders = [];

    // 2F, 3F & 4F Pierced Exterior Walls with Directional Sims-4 Cutaways
    const u2WallN = new THREE.Group();
    const u2WallS = new THREE.Group();
    const u2WallE = new THREE.Group();
    const u2WallW = new THREE.Group();
    uni2Grp.add(u2WallN, u2WallS, u2WallE, u2WallW);

    const u3WallN = new THREE.Group();
    const u3WallS = new THREE.Group();
    const u3WallE = new THREE.Group();
    const u3WallW = new THREE.Group();
    uni3Grp.add(u3WallN, u3WallS, u3WallE, u3WallW);

    const u4WallN = new THREE.Group();
    const u4WallS = new THREE.Group();
    const u4WallE = new THREE.Group();
    const u4WallW = new THREE.Group();
    uni4Grp.add(u4WallN, u4WallS, u4WallE, u4WallW);

    const uniNorthWins = [
      { type: 'window', center: cx - 6.8, w: 3.6, bottom: 0.78, top: 3.25 },
      { type: 'window', center: cx, w: 3.6, bottom: 0.78, top: 3.25 },
      { type: 'window', center: cx + 6.8, w: 3.6, bottom: 0.78, top: 3.25 },
    ];
    const uniSouthWins = [
      { type: 'window', center: cx - 6.6, w: 4.4, bottom: 0.78, top: 3.25 },
      { type: 'window', center: cx, w: 3.6, bottom: 0.78, top: 3.25 },
      { type: 'window', center: cx + 6.6, w: 4.4, bottom: 0.78, top: 3.25 },
    ];
    const uniSideWins = [
      { type: 'window', center: cz - 3.2, w: 3.2, bottom: 0.78, top: 3.25 },
      { type: 'window', center: cz + 3.2, w: 3.2, bottom: 0.78, top: 3.25 },
    ];
    const glassMatUni = clearWindowMat || cathedralGlassMat;

    [
      { grp: uni2Grp, wN: u2WallN, wS: u2WallS, wE: u2WallE, wW: u2WallW, yBase: 3.5, h: 3.5, cols: floor2Colliders, is2F: true },
      { grp: uni3Grp, wN: u3WallN, wS: u3WallS, wE: u3WallE, wW: u3WallW, yBase: 7.0, h: 3.5, cols: floor3Colliders, is2F: false },
      { grp: uni4Grp, wN: u4WallN, wS: u4WallS, wE: u4WallE, wW: u4WallW, yBase: 10.5, h: 3.6, cols: floor4Colliders, is2F: false },
    ].forEach(function (fl) {
      if (typeof buildPiercedWallX !== 'function' || typeof buildPiercedWallZ !== 'function') return;
      buildPiercedWallX({
        sillGrp: fl.grp, wallGrp: fl.wN, colList: fl.cols,
        yBase: fl.yBase, wallH: fl.h, sillH: 0.78, coord: zN, minSpan: xL, maxSpan: xR, thick: 0.28,
        wallMat: brickMat, glassMat: glassMatUni, gaps: uniNorthWins,
      });
      buildPiercedWallX({
        sillGrp: fl.grp, wallGrp: fl.wS, colList: fl.cols,
        yBase: fl.yBase, wallH: fl.h, sillH: 0.78, coord: zS, minSpan: xL, maxSpan: xR, thick: 0.28,
        wallMat: brickMat, glassMat: glassMatUni, gaps: uniSouthWins,
      });
      buildPiercedWallZ({
        sillGrp: fl.grp, wallGrp: fl.wW, colList: fl.cols,
        yBase: fl.yBase, wallH: fl.h, sillH: 0.78, coord: xL, minSpan: zN, maxSpan: zS, thick: 0.28,
        wallMat: brickMat, glassMat: glassMatUni, gaps: uniSideWins,
      });
      buildPiercedWallZ({
        sillGrp: fl.grp, wallGrp: fl.wE, colList: fl.cols,
        yBase: fl.yBase, wallH: fl.h, sillH: fl.is2F ? 0.08 : 0.78, coord: xR, minSpan: zN, maxSpan: zS, thick: 0.28,
        wallMat: brickMat, glassMat: glassMatUni,
        gaps: fl.is2F
          ? [{ type: 'window', center: cz, w: uni.d - 1.4, bottom: 0.08, top: 3.42, mullions: true }]
          : uniSideWins,
      });
    });

    // Update the cutaway entry created by addEnterableLot with all 4 storeys & directional walls
    for (let ci = cutaways.length - 1; ci >= 0; ci--) {
      if (cutaways[ci].roofGrp === uni.roofGrp) {
        cutaways[ci].maxZ = zS + 0.9;
        cutaways[ci].upperGrp = uni2Grp;
        cutaways[ci].upperWalls = { wallN: u2WallN, wallS: u2WallS, wallE: u2WallE, wallW: u2WallW };
        cutaways[ci].floor3Grp = uni3Grp;
        cutaways[ci].floor3Walls = { wallN: u3WallN, wallS: u3WallS, wallE: u3WallE, wallW: u3WallW };
        cutaways[ci].floor4Grp = uni4Grp;
        cutaways[ci].floor4Walls = { wallN: u4WallN, wallS: u4WallS, wallE: u4WallE, wallW: u4WallW };
        break;
      }
    }

    // Hollow Perimeter Limestone Belt Courses & Floor-Split Corner Quoins (never block interior sightlines!)
    function addPerimeterBelt(parentGrp, beltY) {
      const bt = 0.36;
      kit.addMesh(parentGrp, kit.g.box1, limestoneMat, uni.w + 0.36, 0.22, bt, cx, beltY, zN - 0.02);
      kit.addMesh(parentGrp, kit.g.box1, limestoneMat, uni.w + 0.36, 0.22, bt, cx, beltY, zS + 0.02);
      kit.addMesh(parentGrp, kit.g.box1, limestoneMat, bt, 0.22, uni.d + 0.36, xL - 0.02, beltY, cz);
      kit.addMesh(parentGrp, kit.g.box1, limestoneMat, bt, 0.22, uni.d + 0.36, xR + 0.02, beltY, cz);
    }
    addPerimeterBelt(uni2Grp, y2 - 0.1);
    addPerimeterBelt(uni3Grp, y3 - 0.1);
    addPerimeterBelt(uni4Grp, y4 - 0.1);
    addPerimeterBelt(uni.roofGrp, 14.0);

    [[xL + 0.12, zN + 0.12], [xR - 0.12, zN + 0.12], [xL + 0.12, zS - 0.12], [xR - 0.12, zS - 0.12]].forEach(function (qc) {
      kit.addMesh(townGroup, kit.g.box1, limestoneMat, 0.48, 3.5, 0.48, qc[0], 1.75, qc[1]);
      kit.addMesh(uni2Grp, kit.g.box1, limestoneMat, 0.48, 3.5, 0.48, qc[0], 5.25, qc[1]);
      kit.addMesh(uni3Grp, kit.g.box1, limestoneMat, 0.48, 3.5, 0.48, qc[0], 8.75, qc[1]);
      kit.addMesh(uni4Grp, kit.g.box1, limestoneMat, 0.48, 3.6, 0.48, qc[0], 12.3, qc[1]);
    });

    // South Stone Portico Facing Cherry Blossom Quad
    const uniPorch = kit.buildFrontPorch(7.6, 2.3, limestoneMat);
    uniPorch.position.set(cx, 0, zS + 1.15);
    townGroup.add(uniPorch);

    // Tall Collegiate Clock & Bell Tower rising above Roofline (14.1m .. 22.8m, Photo 2)
    const clockTowerGrp = new THREE.Group();
    const twX = cx;
    const twZ = zS - 0.9;
    kit.addMesh(clockTowerGrp, kit.g.box1, brickMat, 3.8, 6.2, 2.7, twX, 14.1 + 3.0, twZ);
    [-1.82, 1.82].forEach(function (qx) {
      kit.addMesh(clockTowerGrp, kit.g.box1, limestoneMat, 0.36, 6.5, 2.85, twX + qx, 14.1 + 3.15, twZ);
    });
    kit.addMesh(clockTowerGrp, kit.g.box1, limestoneMat, 4.1, 0.32, 3.0, twX, 17.6, twZ);
    kit.addMesh(clockTowerGrp, kit.g.box1, limestoneMat, 4.1, 0.36, 3.0, twX, 20.4, twZ);
    const clockDiscS = new THREE.Mesh(keepGeo(new THREE.CircleGeometry(0.92, 20)), clockFaceMat);
    clockDiscS.position.set(twX, 18.6, twZ + 1.38);
    clockTowerGrp.add(clockDiscS);
    const clockDiscN = clockDiscS.clone();
    clockDiscN.rotation.y = Math.PI;
    clockDiscN.position.set(twX, 18.6, twZ - 1.38);
    clockTowerGrp.add(clockDiscN);
    [-0.72, 0.72].forEach(function (bx) {
      kit.addMesh(clockTowerGrp, kit.g.box1, darkMullionMat, 0.56, 1.35, 2.8, twX + bx, 19.65, twZ);
    });
    const spire = new THREE.Mesh(keepGeo(new THREE.ConeGeometry(2.3, 3.2, 4)), slateRoofMat);
    spire.rotation.y = Math.PI * 0.25;
    spire.position.set(twX, 21.9, twZ);
    clockTowerGrp.add(spire);
    kit.addMesh(clockTowerGrp, kit.g.cyl1, goldMat, 0.08, 0.85, 0.08, twX, 23.7, twZ);
    uni.roofGrp.add(clockTowerGrp);

    // Parabolic Cathedral Stone Arch Ribs across 1F–2F Double-Height East Atrium (split cleanly across 1F & 2F)
    const ribZs = [cz - 3.8, cz - 0.4, cz + 3.0];
    ribZs.forEach(function (rz) {
      kit.addMesh(townGroup, kit.g.box1, warmArchStoneMat, 0.72, 3.45, 0.62, xR - 0.55, 1.80, rz);
      kit.addMesh(uni2Grp, kit.g.box1, warmArchStoneMat, 0.72, 3.45, 0.62, xR - 0.55, 5.20, rz);
      addCircle(sharedColliders, xR - 0.55, rz, 0.42);
      const segs = 7;
      for (let si = 0; si < segs; si++) {
        const t0 = si / segs;
        const t1 = (si + 1) / segs;
        const ax0 = cx + 0.5 + t0 * 9.8;
        const ax1 = cx + 0.5 + t1 * 9.8;
        const ay0 = 6.95 - Math.pow(t0, 1.8) * 1.55;
        const ay1 = 6.95 - Math.pow(t1, 1.8) * 1.55;
        const len = Math.hypot(ax1 - ax0, ay1 - ay0) + 0.12;
        const seg = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(len, 0.34, 0.50)), warmArchStoneMat);
        seg.position.set((ax0 + ax1) * 0.5, (ay0 + ay1) * 0.5, rz);
        seg.rotation.z = Math.atan2(ay1 - ay0, ax1 - ax0);
        uni2Grp.add(seg);
      }
    });
    // Glowing Halo Chandeliers suspended inside the Cathedral Atrium
    [-0.6, 3.2, 6.2].forEach(function (hx) {
      const haloGrp = new THREE.Group();
      const ring = new THREE.Mesh(keepGeo(new THREE.TorusGeometry(0.95, 0.055, 10, 28)), haloGlowMat);
      ring.rotation.x = Math.PI * 0.5;
      haloGrp.add(ring);
      [-0.9, 0.9].forEach(function (rx) {
        kit.addMesh(haloGrp, kit.g.cyl1, darkMullionMat, 0.02, 1.15, 0.02, rx, 0.58, 0);
      });
      haloGrp.position.set(cx + hx, 5.95, cz + 0.6);
      uni2Grp.add(haloGrp);
    });

    // -----------------------------------------------------------
    // WALKABLE STACKED GRAND STAIRCASES (1F -> 2F -> 3F -> 4F) + ELEVATOR
    // -----------------------------------------------------------
    // Flight 1 (1F 0.12 -> 2F 3.62): West aisle x=97.2, z=12.4 -> 7.2
    const st1X = xL + 1.45; // 97.15
    const st1Z0 = cz + 2.9; // 12.4
    const st1Z1 = cz - 2.3; // 7.2
    for (let si = 0; si < 14; si++) {
      const t = (si + 0.5) / 14;
      const sy = y1 + t * (y2 - y1);
      const sz = st1Z0 + t * (st1Z1 - st1Z0);
      kit.addMesh(townGroup, kit.g.box1, oakTableMat, 1.65, 0.14, 0.39, st1X, sy - 0.07, sz);
    }
    kit.addMesh(townGroup, kit.g.box1, darkMullionMat, 0.06, 0.85, st1Z0 - st1Z1, st1X + 0.84, (y1 + y2) * 0.5 + 0.35, (st1Z0 + st1Z1) * 0.5, -0.60, 0, 0);

    // Flight 2 (2F 3.62 -> 3F 7.12): North-West corridor z=4.35, x=98.2 -> 103.6
    const st2Z = zN + 1.25; // 4.35
    const st2X0 = xL + 2.5; // 98.2
    const st2X1 = xL + 7.9; // 103.6
    for (let si = 0; si < 14; si++) {
      const t = (si + 0.5) / 14;
      const sy = y2 + t * (y3 - y2);
      const sx = st2X0 + t * (st2X1 - st2X0);
      kit.addMesh(uni2Grp, kit.g.box1, oakTableMat, 0.40, 0.14, 1.55, sx, sy - 0.07, st2Z);
    }
    kit.addMesh(uni2Grp, kit.g.box1, darkMullionMat, st2X1 - st2X0, 0.85, 0.06, (st2X0 + st2X1) * 0.5, (y2 + y3) * 0.5 + 0.35, st2Z + 0.80, 0, 0, 0.58);

    // Flight 3 (3F 7.12 -> 4F 10.62): West aisle x=97.15, z=12.4 -> 7.2
    for (let si = 0; si < 14; si++) {
      const t = (si + 0.5) / 14;
      const sy = y3 + t * (y4 - y3);
      const sz = st1Z0 + t * (st1Z1 - st1Z0);
      kit.addMesh(uni3Grp, kit.g.box1, oakTableMat, 1.65, 0.14, 0.39, st1X, sy - 0.07, sz);
    }
    kit.addMesh(uni3Grp, kit.g.box1, darkMullionMat, 0.06, 0.85, st1Z0 - st1Z1, st1X + 0.84, (y3 + y4) * 0.5 + 0.35, (st1Z0 + st1Z1) * 0.5, -0.60, 0, 0);

    // Gold & Glass University Atrium Elevator Shaft (x = 97.4, z = 14.4) split per floor for clean cutaway
    const elX = xL + 1.7;
    const elZ = zS - 1.3;
    function addLiftShaftSegment(parentGrp, yBot, segH) {
      const segGrp = new THREE.Group();
      segGrp.position.set(elX, yBot, elZ);
      const cy = segH * 0.5;
      kit.addMesh(segGrp, kit.g.box1, goldMat, 1.5, segH, 0.08, 0, cy, -0.76);
      kit.addMesh(segGrp, kit.g.box1, darkMullionMat, 0.10, segH, 0.10, -0.75, cy, 0.72);
      kit.addMesh(segGrp, kit.g.box1, darkMullionMat, 0.10, segH, 0.10, 0.75, cy, 0.72);
      kit.addMesh(segGrp, kit.g.box1, cathedralGlassMat, 1.48, segH - 0.1, 0.05, 0, cy, 0.72);
      parentGrp.add(segGrp);
      tagInteractable(segGrp, 'uni_elevator');
    }
    addLiftShaftSegment(townGroup, 0.12, 3.4);
    addLiftShaftSegment(uni2Grp, 3.52, 3.5);
    addLiftShaftSegment(uni3Grp, 7.02, 3.5);
    addLiftShaftSegment(uni4Grp, 10.52, 3.48);
    addBox(sharedColliders, elX, elZ - 0.65, 1.6, 0.35);
    addBox(floor2Colliders, elX, elZ - 0.65, 1.6, 0.35);
    addBox(floor3Colliders, elX, elZ - 0.65, 1.6, 0.35);
    addBox(floor4Colliders, elX, elZ - 0.65, 1.6, 0.35);

    registerSpot({
      id: 'uni_elevator',
      title: 'Crown University 4-Storey Elevator & Directory',
      floor: 0,
      category: 'schools',
      shortcut: true,
      x: elX + 1.4,
      y: y1,
      z: elZ - 0.2,
      radius: 4.5,
      actions: [
        {
          id: 'uni_lift_1f',
          label: '1F · Cathedral Library, Piano & Debate Hall',
          hint: 'Main sunlit library, oak study tables & ficus conservatory',
          instant: true,
          onInstant: function (actCtx) {
            actCtx.playerCtrl.teleport(cx, cz + 3.2, Math.PI, y1);
            actCtx.toast('Arrived at 1F Cathedral Library & Atrium!');
          },
        },
        {
          id: 'uni_lift_2f',
          label: '2F · Classrooms 201 & 202 + Library Mezzanine',
          hint: 'Walkable Constitutional Law & Economics classrooms + library balcony',
          instant: true,
          onInstant: function (actCtx) {
            actCtx.playerCtrl.teleport(cx + 0.5, cz + 1.4, Math.PI, y2);
            actCtx.toast('Arrived at 2F Classrooms 201 & 202!');
          },
        },
        {
          id: 'uni_lift_3f',
          label: '3F · Science & Computing Lab, Arts Studio & Dean Office',
          hint: 'Research lab benches, art studio easels & Dean Beaumont’s suite',
          instant: true,
          onInstant: function (actCtx) {
            actCtx.playerCtrl.teleport(cx + 0.4, cz + 1.6, Math.PI, y3);
            actCtx.toast('Arrived at 3F Royal Science Lab & Dean’s Suite!');
          },
        },
        {
          id: 'uni_lift_4f',
          label: '4F · Student Union Sky Bistro & International Flag Hall',
          hint: 'Top-floor cafe counter, dining tables, lounges & quad sky deck',
          instant: true,
          onInstant: function (actCtx) {
            actCtx.playerCtrl.teleport(cx + 0.4, cz + 1.4, Math.PI, y4);
            actCtx.toast('Arrived at 4F Student Union Bistro Sky Hall!');
          },
        },
      ],
    });

    // -----------------------------------------------------------
    // FLOOR 1 (y1 = 0.12) — CATHEDRAL LIBRARY, FICUS, TABLES, PODIUM, PIANO
    // -----------------------------------------------------------
    const ficus = new THREE.Group();
    ficus.position.set(cx + 6.9, y1, cz + 0.6);
    kit.addMesh(ficus, kit.g.cyl1, limestoneMat, 0.58, 0.52, 0.58, 0, 0.26, 0);
    kit.addMesh(ficus, kit.g.cyl1, treeBarkMat, 0.13, 2.25, 0.13, 0, 1.38, 0);
    [
      [0, 2.55, 0, 0.82],
      [-0.45, 2.25, 0.35, 0.58],
      [0.48, 2.35, -0.28, 0.60],
      [-0.25, 2.85, -0.25, 0.56],
    ].forEach(function (lc) {
      kit.addMesh(ficus, kit.g.sphere1, leafGreenMat, lc[3], lc[3] * 0.82, lc[3], lc[0], lc[1], lc[2]);
    });
    townGroup.add(ficus);
    addCircle(sharedColliders, cx + 6.9, cz + 0.6, 0.68);

    const librarySeats = [];
    const tableXs = [cx - 4.4, cx - 1.1, cx + 2.4];
    const lapSpecs = [];
    const bookSpecs = [];
    const flaskSpecs = [];

    tableXs.forEach(function (tx) {
      const tz = cz + 1.15;
      const tbl = new THREE.Group();
      tbl.position.set(tx, y1, tz);
      kit.addMesh(tbl, kit.g.cushion, oakTableMat, 2.40, 0.08, 1.25, 0, 0.74, 0);
      [[-1.05, -0.50], [1.05, -0.50], [-1.05, 0.50], [1.05, 0.50]].forEach(function (leg) {
        kit.addMesh(tbl, kit.g.leg, darkMullionMat, 0.9, 0.72, 0.9, leg[0], 0, leg[1]);
      });
      kit.addMesh(tbl, kit.g.cyl1, goldMat, 0.08, 0.04, 0.08, 0, 0.80, 0);
      kit.addMesh(tbl, kit.g.cyl1, darkMullionMat, 0.025, 0.34, 0.025, 0, 0.96, 0);
      kit.addMesh(tbl, kit.g.cone1, haloGlowMat, 0.16, 0.14, 0.16, 0, 1.14, 0);

      [-0.86, 0.86].forEach(function (czOff, sideIdx) {
        const chairYaw = sideIdx === 0 ? 0 : Math.PI;
        const cGrp = new THREE.Group();
        cGrp.position.set(tx + (sideIdx === 0 ? -0.45 : 0.45), y1, tz + czOff);
        cGrp.rotation.y = chairYaw;
        kit.addMesh(cGrp, kit.g.cushion, loungeSofaMat, 0.46, 0.09, 0.44, 0, 0.45, 0);
        kit.addMesh(cGrp, kit.g.pillow || kit.g.cushion, oakTableMat, 0.46, 0.42, 0.07, 0, 0.70, -0.20);
        [[-0.18, -0.16], [0.18, -0.16], [-0.18, 0.16], [0.18, 0.16]].forEach(function (lg) {
          kit.addMesh(cGrp, kit.g.leg, darkMullionMat, 0.75, 0.44, 0.75, lg[0], 0, lg[1]);
        });
        townGroup.add(cGrp);
        tagInteractable(cGrp, 'uni_library_tables');

        librarySeats.push({
          x: tx + (sideIdx === 0 ? -0.45 : 0.45),
          y: y1,
          z: tz + czOff,
          yaw: chairYaw,
          rigOffsetY: -0.45,
          floorY: y1,
          exitX: tx + (sideIdx === 0 ? -0.45 : 0.45),
          exitZ: tz + (sideIdx === 0 ? -1.45 : 1.45),
          exitYaw: chairYaw,
        });
      });

      townGroup.add(tbl);
      tagInteractable(tbl, 'uni_library_tables');
      addBox(sharedColliders, tx, tz, 2.50, 1.32);

      lapSpecs.push([tx - 0.55, y1 + 0.79, tz - 0.34, 0]);
      lapSpecs.push([tx + 0.55, y1 + 0.79, tz + 0.34, Math.PI]);
      bookSpecs.push([tx - 0.05, y1 + 0.80, tz - 0.36, 0.2]);
      bookSpecs.push([tx + 0.05, y1 + 0.80, tz + 0.36, -0.25]);
      flaskSpecs.push([tx - 0.82, y1 + 0.88, tz - 0.28]);
      flaskSpecs.push([tx + 0.82, y1 + 0.88, tz + 0.28]);
    });

    if (lapSpecs.length) {
      const dummy = new THREE.Object3D();
      const baseInst = new THREE.InstancedMesh(kit.g.cushion || kit.g.box1, silverMetalMat, lapSpecs.length);
      const scrInst = new THREE.InstancedMesh(kit.g.box1, laptopGlowMat, lapSpecs.length);
      const bkInst = new THREE.InstancedMesh(kit.g.cushion || kit.g.box1, bookPaperMat, bookSpecs.length);
      const flInst = new THREE.InstancedMesh(kit.g.cyl1, darkMullionMat, flaskSpecs.length);
      for (let i = 0; i < lapSpecs.length; i++) {
        const l = lapSpecs[i];
        dummy.position.set(l[0], l[1], l[2]);
        dummy.rotation.set(0, l[3], 0);
        dummy.scale.set(0.34, 0.025, 0.24);
        dummy.updateMatrix();
        baseInst.setMatrixAt(i, dummy.matrix);

        dummy.position.set(l[0], l[1] + 0.11, l[2] + (l[3] === 0 ? -0.11 : 0.11));
        dummy.rotation.set(l[3] === 0 ? -0.24 : 0.24, l[3], 0);
        dummy.scale.set(0.34, 0.22, 0.02);
        dummy.updateMatrix();
        scrInst.setMatrixAt(i, dummy.matrix);
      }
      for (let i = 0; i < bookSpecs.length; i++) {
        const b = bookSpecs[i];
        dummy.position.set(b[0], b[1], b[2]);
        dummy.rotation.set(0, b[3], 0);
        dummy.scale.set(0.36, 0.035, 0.26);
        dummy.updateMatrix();
        bkInst.setMatrixAt(i, dummy.matrix);
      }
      for (let i = 0; i < flaskSpecs.length; i++) {
        const f = flaskSpecs[i];
        dummy.position.set(f[0], f[1], f[2]);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(0.06, 0.18, 0.06);
        dummy.updateMatrix();
        flInst.setMatrixAt(i, dummy.matrix);
      }
      baseInst.computeBoundingSphere();
      scrInst.computeBoundingSphere();
      bkInst.computeBoundingSphere();
      flInst.computeBoundingSphere();
      townGroup.add(baseInst, scrInst, bkInst, flInst);
    }

    registerSpot({
      id: 'uni_library_tables',
      title: 'Cathedral Library Oak Study Tables (1F)',
      floor: 0,
      category: 'schools',
      shortcut: true,
      x: cx - 1.1,
      y: y1,
      z: cz + 1.15,
      radius: 5.8,
      seats: librarySeats,
      actions: [{
        id: 'uni_study_tables',
        label: 'Study & Research on Cathedral Library Laptops',
        hint: '+18 Poise/s & +10 Fun/s',
        pose: 'sit_read',
        anchor: {
          x: librarySeats[2].x,
          y: librarySeats[2].y,
          z: librarySeats[2].z,
          yaw: librarySeats[2].yaw,
          rigOffsetY: -0.45,
          floorY: y1,
          exitX: librarySeats[2].exitX,
          exitZ: librarySeats[2].exitZ,
          exitYaw: librarySeats[2].yaw,
          partnerAnchor: librarySeats[3],
          seats: librarySeats,
        },
        rates: { composure: 18, fun: 10, energy: 2 },
        statusText: 'Studying beneath the vaulted sunlit Cathedral Library arches...',
      }],
    });

    placeSofa(townGroup, sharedColliders, {
      id: 'uni_lounge_sofa',
      title: 'Cathedral Lounge Reading Sofa',
      floor: 0,
      x: cx + 6.4,
      y: y1,
      z: cz - 2.4,
      yaw: -Math.PI * 0.5,
      tone: 'champagne',
      w: 2.3,
    });

    const podium = kit.buildDebatePodium('uni_debate_podium');
    podium.position.set(cx - 4.4, y1, cz - 4.0);
    townGroup.add(podium);
    tagInteractable(podium, 'uni_debate_podium');
    addBox(sharedColliders, cx - 4.4, cz - 4.0, 1.3, 0.9);
    registerSpot({
      id: 'uni_debate_podium',
      title: 'University Diplomacy & Law Podium',
      floor: 0,
      category: 'schools',
      shortcut: true,
      x: cx - 4.4,
      y: y1,
      z: cz - 4.0,
      radius: 3.6,
      actions: [{
        id: 'uni_speech',
        label: 'Deliver Royal Debate Lecture (+₡150)',
        hint: '+28 Poise, +6 Clout & +₡150 Stipend',
        instant: true,
        onInstant: function (actCtx) {
          actCtx.game.money = (actCtx.game.money || 0) + 150;
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 28, fun: 14 });
          recordDispatchGossip(actCtx, 'Standing ovation! Princess captivated Crown University Cathedral Hall.', 6, 0);
          actCtx.toast('Brilliant speech at Crown University! (+₡150, +6 Clout)');
        },
      }],
    });

    const uniPiano = kit.buildGrandPiano('uni_conservatory_piano');
    uniPiano.position.set(cx + 4.0, y1, cz - 3.6);
    uniPiano.rotation.y = -Math.PI * 0.3;
    townGroup.add(uniPiano);
    tagInteractable(uniPiano, 'uni_conservatory_piano');
    addBox(sharedColliders, cx + 4.0, cz - 3.6, 2.2, 2.0);
    registerSpot({
      id: 'uni_conservatory_piano',
      title: 'Conservatory Concert Grand Piano',
      floor: 0,
      category: 'schools',
      x: cx + 4.0,
      y: y1,
      z: cz - 3.6,
      radius: 3.6,
      actions: [{
        id: 'uni_play_piano',
        label: 'Perform Chopin Concerto at Conservatory',
        hint: '+18 Fun/s & +14 Poise/s',
        pose: 'piano',
        anchor: {
          x: cx + 2.8,
          y: y1 + 0.08,
          z: cz - 2.3,
          yaw: -Math.PI * 0.3,
          rigOffsetY: -0.45,
          floorY: y1,
          exitX: cx + 1.8,
          exitZ: cz + 0.6,
          exitYaw: 0,
        },
        rates: { fun: 18, composure: 14 },
        statusText: 'Performing concert piano inside the sunlit Cathedral Conservatory...',
      }],
    });

    const uniShelf = kit.buildBookshelf('uni_honors_library', false);
    uniShelf.position.set(xL + 0.85, y1, cz - 3.8);
    uniShelf.rotation.y = Math.PI * 0.5;
    townGroup.add(uniShelf);
    tagInteractable(uniShelf, 'uni_honors_library');
    addBox(sharedColliders, xL + 0.85, cz - 3.8, 0.7, 1.8);
    [-1.4, 0.8].forEach(function (sx, si) {
      const sh = kit.buildBookshelf('uni_arch_bg_' + si, false);
      sh.position.set(cx + sx, y1, zN + 0.65);
      townGroup.add(sh);
      addBox(sharedColliders, cx + sx, zN + 0.65, 1.75, 0.55);
    });
    registerSpot({
      id: 'uni_honors_library',
      title: 'University Honors Archive Shelves',
      floor: 0,
      category: 'schools',
      x: xL + 0.85,
      y: y1,
      z: cz - 3.8,
      radius: 3.4,
      actions: [{
        id: 'uni_study_finals',
        label: 'Study Honors Thesis (Read Archive)',
        hint: '+16 Poise/s & +8 Fun/s',
        pose: 'read',
        anchor: {
          x: xL + 1.85,
          y: y1,
          z: cz - 3.8,
          yaw: -Math.PI * 0.5,
          floorY: y1,
          exitX: xL + 2.6,
          exitZ: cz - 3.8,
          exitYaw: 0,
        },
        rates: { composure: 16, fun: 8 },
        statusText: 'Researching royal jurisprudence at Crown University...',
      }],
    });

    // Enclosed SE 1F University Marble Washroom
    addWallZ(townGroup, sharedColliders, 0, 3.3, xR - 4.2, cz + 2.4, zS - 0.1, cz + 4.0, 1.2, 0.2, ivoryMat);
    addWallX(townGroup, sharedColliders, 0, 3.3, cz + 2.4, xR - 4.2, xR - 0.1, null, 0, 0.2, ivoryMat);
    placeToilet(townGroup, sharedColliders, { id: 'uni_toilet', title: 'University Hall Restroom Toilet', floor: 0, rustic: false, x: xR - 1.2, y: y1, z: zS - 1.2, yaw: -Math.PI * 0.5 });
    placeVanitySink(townGroup, sharedColliders, { id: 'uni_sink', title: 'University Hall Marble Vanity', floor: 0, rustic: false, x: xR - 2.8, y: y1, z: cz + 3.0, yaw: 0 });

    // -----------------------------------------------------------
    // FLOOR 2 (y2 = 3.62, uni2Grp) — CLASSROOMS 201 & 202 + CATHEDRAL MEZZANINE
    // -----------------------------------------------------------
    // 2F Slab: West Classrooms Core (xL..cx+1.4, z=3.3..15.7) leaving 1F Stairwell Open (x<98.6, z in 7.0..12.5)
    kit.addMesh(uni2Grp, kit.g.box1, warmArchStoneMat, 11.4, 0.22, 3.8, xL + 5.7, y2 - 0.11, zN + 2.0); // North corridor
    kit.addMesh(uni2Grp, kit.g.box1, warmArchStoneMat, 9.2, 0.22, 5.8, cx - 2.0, y2 - 0.11, cz + 0.1);  // Central Classroom 201 slab
    kit.addMesh(uni2Grp, kit.g.box1, warmArchStoneMat, 11.4, 0.22, 3.4, xL + 5.7, y2 - 0.11, zS - 1.7); // South Classroom 202 slab
    // East Library Overlook Balcony (x = cx+1.4 .. cx+7.6, z = 3.3 .. 8.2) looking down onto 1F Cathedral Hall!
    const mezW = 6.2;
    const mezD = 4.9;
    const mezCx = cx + 4.5;
    const mezCz = zN + 2.65;
    kit.addMesh(uni2Grp, kit.g.box1, warmArchStoneMat, mezW, 0.22, mezD, mezCx, y2 - 0.11, mezCz);
    kit.addMesh(uni2Grp, kit.g.box1, cathedralGlassMat, mezW, 1.0, 0.06, mezCx, y2 + 0.50, mezCz + mezD * 0.5 - 0.05);
    kit.addMesh(uni2Grp, kit.g.box1, darkMullionMat, mezW, 0.06, 0.09, mezCx, y2 + 1.02, mezCz + mezD * 0.5 - 0.05);
    kit.addMesh(uni2Grp, kit.g.box1, cathedralGlassMat, 0.06, 1.0, mezD, mezCx + mezW * 0.5 - 0.05, y2 + 0.50, mezCz);

    // Compact InstancedMesh Stock Batcher for 2F/3F/4F (keeps bounding spheres valid & draw calls minimal)
    function createFloorStockBatcher(parentGrp) {
      const boxBuckets = new Map();
      const cylBuckets = new Map();
      const sphBuckets = new Map();
      const bd = new THREE.Object3D();
      function push(map, mat, x, y, z, sx, sy, sz, rx, ry, rz) {
        if (!mat) return;
        let arr = map.get(mat);
        if (!arr) { arr = []; map.set(mat, arr); }
        arr.push([x, y, z, sx, sy, sz, rx || 0, ry || 0, rz || 0]);
      }
      function emit(geo, map) {
        map.forEach(function (list, mat) {
          if (!list.length) return;
          const im = new THREE.InstancedMesh(geo, mat, list.length);
          for (let i = 0; i < list.length; i++) {
            const it = list[i];
            bd.position.set(it[0], it[1], it[2]);
            bd.rotation.set(it[6], it[7], it[8]);
            bd.scale.set(it[3], it[4], it[5]);
            bd.updateMatrix();
            im.setMatrixAt(i, bd.matrix);
          }
          im.computeBoundingBox();
          im.computeBoundingSphere();
          parentGrp.add(im);
        });
      }
      return {
        box: function (mat, x, y, z, sx, sy, sz, rx, ry, rz) { push(boxBuckets, mat, x, y, z, sx, sy, sz, rx, ry, rz); },
        cyl: function (mat, x, y, z, sx, sy, sz, rx, ry, rz) { push(cylBuckets, mat, x, y, z, sx, sy, sz, rx, ry, rz); },
        sph: function (mat, x, y, z, sx, sy, sz) { push(sphBuckets, mat, x, y, z, sx, sy, sz); },
        flush: function () {
          emit(kit.g.box1, boxBuckets);
          emit(kit.g.cyl1, cylBuckets);
          emit(kit.g.sphere1 || kit.g.cyl1, sphBuckets);
        },
      };
    }

    const laptopSilverMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xc8cfd8, roughness: 0.28, metalness: 0.72 }));
    const screenWarmMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xe6f2ff }));
    const brassPropMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xd6b15e, roughness: 0.28, metalness: 0.78 }));
    const crimsonBookMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x8f2d3a, roughness: 0.62 }));
    const navyBookMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x26486b, roughness: 0.62 }));
    const emeraldBookMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x2d6b4c, roughness: 0.62 }));
    const parchmentPropMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xf7f1e1, roughness: 0.78 }));
    const walnutWoodMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x563925, roughness: 0.48 }));
    const ceramicCupMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xfaf7f0, roughness: 0.28 }));
    const bookColors = [crimsonBookMat, navyBookMat, emeraldBookMat, parchmentPropMat];

    function stockDeskSurface(sb, dx, dy, dz, rotY) {
      const sn = Math.sin(rotY);
      const cs = Math.cos(rotY);
      function wx(lx, lz) { return dx + lx * cs + lz * sn; }
      function wz(lx, lz) { return dz - lx * sn + lz * cs; }
      // Open laptop + glowing screen + open textbook + mug
      sb.box(laptopSilverMat, wx(-0.18, 0.02), dy + 0.76, wz(-0.18, 0.02), 0.30, 0.02, 0.22, 0, rotY, 0);
      sb.box(screenWarmMat, wx(-0.18, -0.08), dy + 0.86, wz(-0.18, -0.08), 0.28, 0.20, 0.02, -0.22, rotY, 0);
      sb.box(navyBookMat, wx(0.22, 0.04), dy + 0.76, wz(0.22, 0.04), 0.24, 0.03, 0.18, 0, rotY + 0.15, 0);
      sb.box(parchmentPropMat, wx(0.22, 0.04), dy + 0.78, wz(0.22, 0.04), 0.21, 0.02, 0.15, 0, rotY + 0.15, 0);
      sb.cyl(ceramicCupMat, wx(0.38, -0.10), dy + 0.80, wz(0.38, -0.10), 0.07, 0.10, 0.07);
    }

    const upShelf = kit.buildBookshelf('uni_mezz_books', false);
    upShelf.position.set(cx + 2.8, y2, zN + 0.65);
    uni2Grp.add(upShelf);
    addBox(floor2Colliders, cx + 2.8, zN + 0.65, 1.8, 0.55);

    const upShelf2 = kit.buildBookshelf('uni_mezz_books_2', false);
    upShelf2.position.set(cx + 5.2, y2, zN + 0.65);
    uni2Grp.add(upShelf2);
    addBox(floor2Colliders, cx + 5.2, zN + 0.65, 1.8, 0.55);

    const mezzPlant = kit.buildPedestalPlant(true);
    mezzPlant.position.set(cx + 6.9, y2, zN + 0.8);
    uni2Grp.add(mezzPlant);
    addCircle(floor2Colliders, cx + 6.9, zN + 0.8, 0.35);

    // Mezzanine Oak Reading Table & Armchair
    kit.addMesh(uni2Grp, kit.g.cushion, walnutWoodMat, 1.45, 0.07, 0.85, cx + 4.2, y2 + 0.76, mezCz);
    [[-0.62, -0.34], [0.62, -0.34], [-0.62, 0.34], [0.62, 0.34]].forEach(function (lo) {
      kit.addMesh(uni2Grp, kit.g.leg, brassPropMat, 0.85, 0.74, 0.85, cx + 4.2 + lo[0], y2, mezCz + lo[1]);
    });
    addBox(floor2Colliders, cx + 4.2, mezCz, 1.55, 0.95);

    placeArmchair(uni2Grp, floor2Colliders, {
      id: 'uni_mezz_chair',
      title: 'Cathedral Mezzanine Reading Chair',
      floor: 1,
      x: cx + 6.4,
      y: y2,
      z: mezCz,
      yaw: Math.PI * 0.35,
      tone: 'champagne',
    });

    // Partition Walls separating Classroom 201 (North-Center) & Classroom 202 (South-Center)
    addWallX(uni2Grp, floor2Colliders, y2, 2.65, cz + 0.2, xL + 3.2, cx + 1.2, cx - 1.6, 1.8, 0.18, ivoryMat);
    addWallZ(uni2Grp, floor2Colliders, y2, 2.65, cx + 1.2, cz - 3.0, zS - 0.2, cz + 2.5, 1.8, 0.18, ivoryMat);
    // Safety railing around West stairwell cutout on 2F
    kit.addMesh(uni2Grp, kit.g.box1, darkMullionMat, 0.06, 0.95, 5.4, xL + 2.45, y2 + 0.48, cz + 0.2);

    // CLASSROOM 201 — Constitutional Law & Royal Etiquette (cx - 2.2, cz - 1.4)
    const chalk201 = kit.buildChalkboardLectern('uni_classroom_201');
    chalk201.position.set(cx - 2.2, y2, cz - 2.6);
    uni2Grp.add(chalk201);
    tagInteractable(chalk201, 'uni_classroom_201');
    addBox(floor2Colliders, cx - 2.2, cz - 2.6, 3.6, 1.1);

    // Law Library Bookshelf along Classroom 201 East partition + Credenza along West rail
    const lawShelf201 = kit.buildBookshelf('uni_classroom_201', false);
    lawShelf201.rotation.y = -Math.PI * 0.5;
    lawShelf201.position.set(cx + 0.72, y2, cz - 1.6);
    uni2Grp.add(lawShelf201);
    tagInteractable(lawShelf201, 'uni_classroom_201');
    addBox(floor2Colliders, cx + 0.72, cz - 1.6, 0.55, 1.8);

    const sb2F = createFloorStockBatcher(uni2Grp);
    // Mezzanine reading table props (banker lamp, globe, stacked law tomes, mug)
    sb2F.cyl(brassPropMat, cx + 3.78, y2 + 0.94, mezCz - 0.16, 0.09, 0.30, 0.09);
    sb2F.cyl(emeraldBookMat, cx + 3.78, y2 + 1.10, mezCz - 0.16, 0.22, 0.14, 0.22);
    sb2F.sph(navyBookMat, cx + 4.62, y2 + 0.96, mezCz - 0.12, 0.14, 0.14, 0.14);
    sb2F.box(crimsonBookMat, cx + 4.18, y2 + 0.82, mezCz + 0.12, 0.30, 0.06, 0.22);
    sb2F.box(parchmentPropMat, cx + 4.18, y2 + 0.86, mezCz + 0.12, 0.26, 0.03, 0.19);
    sb2F.cyl(ceramicCupMat, cx + 4.55, y2 + 0.84, mezCz + 0.18, 0.07, 0.10, 0.07);
    // Books stacked along top of Mezzanine bookshelves
    for (let bi = 0; bi < 8; bi++) {
      sb2F.box(bookColors[bi % bookColors.length], cx + 2.2 + bi * 0.18, y2 + 1.98, zN + 0.65, 0.10, 0.22, 0.24);
      sb2F.box(bookColors[(bi + 1) % bookColors.length], cx + 4.6 + bi * 0.18, y2 + 1.98, zN + 0.65, 0.10, 0.22, 0.24);
    }
    // Classroom 201 Lectern Folio & Pointer
    sb2F.box(crimsonBookMat, cx - 2.2, y2 + 1.06, cz - 2.2, 0.32, 0.05, 0.24);
    sb2F.box(parchmentPropMat, cx - 2.2, y2 + 1.09, cz - 2.2, 0.28, 0.02, 0.20);

    const class201Seats = [];
    [[cx - 3.6, cz - 0.8], [cx - 0.8, cz - 0.8]].forEach(function (dp) {
      const dSet = kit.buildSchoolDeskSet('uni_classroom_201');
      dSet.position.set(dp[0], y2, dp[1]);
      uni2Grp.add(dSet);
      tagInteractable(dSet, 'uni_classroom_201');
      addBox(floor2Colliders, dp[0], dp[1], 1.15, 0.95);
      stockDeskSurface(sb2F, dp[0], y2, dp[1], 0);
      class201Seats.push({
        x: dp[0], y: y2, z: dp[1] + 0.65, yaw: Math.PI, rigOffsetY: -0.45,
        floorY: y2, exitX: dp[0], exitZ: dp[1] + 1.25, exitYaw: Math.PI,
      });
    });
    registerSpot({
      id: 'uni_classroom_201',
      title: 'Classroom 201: Constitutional Law & Etiquette (2F)',
      floor: 1,
      category: 'schools',
      shortcut: true,
      x: cx - 2.2,
      y: y2,
      z: cz - 0.8,
      radius: 4.8,
      seats: class201Seats,
      actions: [
        {
          id: 'uni_attend_201',
          label: 'Attend Classroom 201 Law Seminar (2F)',
          hint: '+20 Poise/s & +10 Fun/s',
          pose: 'sit_read',
          anchor: {
            x: class201Seats[0].x, y: y2, z: class201Seats[0].z, yaw: Math.PI, rigOffsetY: -0.45,
            floorY: y2, exitX: class201Seats[0].exitX, exitZ: class201Seats[0].exitZ, exitYaw: Math.PI,
            partnerAnchor: class201Seats[1], seats: class201Seats,
          },
          rates: { composure: 20, fun: 10 },
          statusText: 'Attending Constitutional Law seminar in Classroom 201 (2F)...',
        },
        {
          id: 'uni_teach_201',
          label: 'Deliver Guest Seminar at Classroom 201 (+₡120)',
          hint: '+₡120 Stipend & +4 Clout',
          instant: true,
          onInstant: function (actCtx) {
            actCtx.game.money = (actCtx.game.money || 0) + 120;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 22, fun: 12 });
            recordDispatchGossip(actCtx, 'Royal scholar led a standing-room seminar in Classroom 201!', 4, 0);
            actCtx.toast('Classroom 201 applauded your seminar! (+₡120, +4 Clout)');
          },
        },
      ],
    });

    // CLASSROOM 202 — Riviera Economics & Diplomacy (cx - 2.2, cz + 3.8)
    const chalk202 = kit.buildChalkboardLectern('uni_classroom_202');
    chalk202.rotation.y = Math.PI * 0.5;
    chalk202.position.set(cx - 5.2, y2, cz + 3.4);
    uni2Grp.add(chalk202);
    tagInteractable(chalk202, 'uni_classroom_202');
    addBox(floor2Colliders, cx - 5.2, cz + 3.4, 1.1, 3.4);

    // Classroom 202 South Bookshelf & Plant
    const econShelf202 = kit.buildBookshelf('uni_classroom_202', false);
    econShelf202.rotation.y = Math.PI;
    econShelf202.position.set(cx - 2.2, y2, zS - 0.52);
    uni2Grp.add(econShelf202);
    tagInteractable(econShelf202, 'uni_classroom_202');
    addBox(floor2Colliders, cx - 2.2, zS - 0.52, 1.8, 0.55);

    const plant202 = kit.buildPedestalPlant(true);
    plant202.position.set(cx + 0.4, y2, zS - 0.65);
    uni2Grp.add(plant202);
    addCircle(floor2Colliders, cx + 0.4, zS - 0.65, 0.35);

    sb2F.box(navyBookMat, cx - 4.8, y2 + 1.06, cz + 3.4, 0.24, 0.05, 0.32);
    sb2F.flush();

    const class202Seats = [];
    [[cx - 2.8, cz + 2.4], [cx - 2.8, cz + 4.4], [cx - 0.6, cz + 2.4], [cx - 0.6, cz + 4.4]].forEach(function (dp) {
      const dSet = kit.buildSchoolDeskSet('uni_classroom_202');
      dSet.rotation.y = Math.PI * 0.5;
      dSet.position.set(dp[0], y2, dp[1]);
      uni2Grp.add(dSet);
      tagInteractable(dSet, 'uni_classroom_202');
      addBox(floor2Colliders, dp[0], dp[1], 0.95, 1.15);
      stockDeskSurface(sb2F, dp[0], y2, dp[1], Math.PI * 0.5);
      class202Seats.push({
        x: dp[0] + 0.65, y: y2, z: dp[1], yaw: -Math.PI * 0.5, rigOffsetY: -0.45,
        floorY: y2, exitX: dp[0] + 1.25, exitZ: dp[1], exitYaw: -Math.PI * 0.5,
      });
    });
    sb2F.flush();

    registerSpot({
      id: 'uni_classroom_202',
      title: 'Classroom 202: Economics & Diplomacy (2F)',
      floor: 1,
      category: 'schools',
      x: cx - 1.8,
      y: y2,
      z: cz + 3.4,
      radius: 4.8,
      seats: class202Seats,
      actions: [{
        id: 'uni_attend_202',
        label: 'Take Seat in Classroom 202 (2F)',
        hint: '+18 Poise/s & +12 Fun/s',
        pose: 'sit_read',
        anchor: {
          x: class202Seats[0].x, y: y2, z: class202Seats[0].z, yaw: -Math.PI * 0.5, rigOffsetY: -0.45,
          floorY: y2, exitX: class202Seats[0].exitX, exitZ: class202Seats[0].exitZ, exitYaw: -Math.PI * 0.5,
          partnerAnchor: class202Seats[1], seats: class202Seats,
        },
        rates: { composure: 18, fun: 12 },
        statusText: 'Studying Royal Economics in Classroom 202 (2F)...',
      }],
    });

    // -----------------------------------------------------------
    // FLOOR 3 (y3 = 7.12, uni3Grp) — SCIENCE LAB 301, ARTS STUDIO 302, DEAN OFFICE 303
    // -----------------------------------------------------------
    // 3F Full Slabs (leaving 2F->3F Stairwell open at North x=98.2..103.6, z=3.4..5.2 AND 3F->4F West stairwell x=96.0..98.2, z=7.0..12.4)
    kit.addMesh(uni3Grp, kit.g.box1, warmArchStoneMat, 13.8, 0.22, 2.6, cx + 3.7, y3 - 0.11, zN + 1.3);
    kit.addMesh(uni3Grp, kit.g.box1, warmArchStoneMat, 18.8, 0.22, 9.8, cx + 1.2, y3 - 0.11, cz + 1.3);
    kit.addMesh(uni3Grp, kit.g.box1, warmArchStoneMat, 2.8, 0.22, 3.6, xL + 1.4, y3 - 0.11, zS - 1.8);
    // 3F Partition Walls
    addWallZ(uni3Grp, floor3Colliders, y3, 2.65, cx + 0.2, zN + 2.4, zS - 0.2, cz + 2.8, 2.0, 0.18, ivoryMat);
    addWallX(uni3Grp, floor3Colliders, y3, 2.65, cz + 0.6, cx + 0.2, xR - 0.2, cx + 4.2, 2.0, 0.18, ivoryMat);
    // Stair railings + colliders on 2F, 3F, 4F
    kit.addMesh(uni3Grp, kit.g.box1, darkMullionMat, 5.8, 0.95, 0.06, xL + 5.2, y3 + 0.48, zN + 2.45);
    addBox(floor3Colliders, xL + 5.2, zN + 2.45, 5.8, 0.16);
    kit.addMesh(uni3Grp, kit.g.box1, darkMullionMat, 0.06, 0.95, 5.4, xL + 2.45, y3 + 0.48, cz + 0.2);
    addBox(floor3Colliders, xL + 2.45, cz + 0.2, 0.16, 5.4);
    addBox(floor2Colliders, xL + 2.45, cz + 0.2, 0.16, 5.4);
    addBox(floor4Colliders, xL + 2.45, cz + 0.2, 0.16, 5.4);

    // Room 301 — Applied Royal Sciences & Computing Lab (x=99.6..106.4, z=5.8..14.8)
    const labBench = new THREE.Group();
    labBench.position.set(cx - 2.6, y3, cz + 0.2);
    kit.addMesh(labBench, kit.g.cushion, silverMetalMat, 4.4, 0.88, 1.35, 0, 0.44, 0);
    kit.addMesh(labBench, kit.g.cushion, darkMullionMat, 4.46, 0.07, 1.42, 0, 0.90, 0);
    [-1.4, -0.45, 0.45, 1.4].forEach(function (lx, li) {
      kit.addMesh(labBench, kit.g.cyl1, silverMetalMat, 0.05, 0.16, 0.05, lx, 0.98, 0);
      kit.addMesh(labBench, kit.g.cushion, darkMullionMat, 0.56, 0.36, 0.05, lx, 1.15, 0);
      kit.addMesh(labBench, kit.g.box1, labCyanMat, 0.50, 0.30, 0.06, lx, 1.15, (li % 2 === 0 ? 0.02 : -0.02));
      kit.addMesh(labBench, kit.g.vaseUrn, cathedralGlassMat, 0.7, 0.75, 0.7, lx + 0.22, 0.93, 0.38);
    });
    uni3Grp.add(labBench);
    tagInteractable(labBench, 'uni_science_lab');
    addBox(floor3Colliders, cx - 2.6, cz + 0.2, 4.5, 1.45);

    // Second Lab Reagent Bench + South Chemical Storage Shelving
    kit.addMesh(uni3Grp, kit.g.cushion, silverMetalMat, 3.8, 0.86, 1.15, cx - 2.6, y3 + 0.43, cz - 2.2);
    kit.addMesh(uni3Grp, kit.g.cushion, darkMullionMat, 3.86, 0.07, 1.22, cx - 2.6, y3 + 0.89, cz - 2.2);
    addBox(floor3Colliders, cx - 2.6, cz - 2.2, 3.9, 1.25);

    [-4.1, -1.2].forEach(function (sx) {
      kit.addMesh(uni3Grp, kit.g.cushion, walnutWoodMat, 2.2, 2.0, 0.52, cx + sx, y3 + 1.0, zS - 0.52);
      addBox(floor3Colliders, cx + sx, zS - 0.52, 2.3, 0.60);
    });

    const sb3F = createFloorStockBatcher(uni3Grp);
    // Lab flasks, microscope turrets, telemetry tablets & chemical bottles across both benches & shelves
    [-1.4, -0.4, 0.5, 1.3].forEach(function (ox, oi) {
      sb3F.cyl(labCyanMat, cx - 2.6 + ox, y3 + 1.04, cz - 2.3, 0.08, 0.24, 0.08);
      sb3F.cyl(brassPropMat, cx - 2.6 + ox - 0.22, y3 + 1.08, cz - 2.0, 0.07, 0.32, 0.07);
      sb3F.box(laptopSilverMat, cx - 2.6 + ox + 0.2, y3 + 0.94, cz + 0.55, 0.26, 0.03, 0.20);
      sb3F.cyl([crimsonBookMat, navyBookMat, emeraldBookMat, labCyanMat][oi], cx - 4.1 + ox * 0.65, y3 + 2.12, zS - 0.52, 0.09, 0.24, 0.09);
      sb3F.box(bookColors[oi], cx - 1.2 + ox * 0.65, y3 + 2.14, zS - 0.52, 0.18, 0.26, 0.28);
    });

    const labSeats = [
      { x: cx - 4.0, y: y3, z: cz + 1.4, yaw: Math.PI, rigOffsetY: -0.45, floorY: y3, exitX: cx - 4.0, exitZ: cz + 2.1, exitYaw: Math.PI },
      { x: cx - 1.2, y: y3, z: cz + 1.4, yaw: Math.PI, rigOffsetY: -0.45, floorY: y3, exitX: cx - 1.2, exitZ: cz + 2.1, exitYaw: Math.PI },
    ];
    registerSpot({
      id: 'uni_science_lab',
      title: 'Room 301: Applied Royal Sciences & Tech Lab (3F)',
      floor: 2,
      category: 'schools',
      shortcut: true,
      x: cx - 2.6,
      y: y3,
      z: cz + 1.4,
      radius: 4.5,
      seats: labSeats,
      actions: [
        {
          id: 'uni_run_experiment',
          label: 'Run Science & Tech Research Simulation',
          hint: '+20 Poise/s & +14 Fun/s',
          pose: 'work_station',
          anchor: {
            x: labSeats[0].x, y: y3, z: labSeats[0].z, yaw: Math.PI, floorY: y3,
            exitX: labSeats[0].exitX, exitZ: labSeats[0].exitZ, exitYaw: Math.PI,
            partnerAnchor: labSeats[1], seats: labSeats,
          },
          rates: { composure: 20, fun: 14 },
          statusText: 'Running royal laboratory analysis on 3F...',
        },
      ],
    });

    // Room 302 — Conservatory Fine Arts & Architecture Studio (NE 3F: cx+1.0..xR, zN..cz+0.6)
    [cx + 3.2, cx + 6.8].forEach(function (ex, ei) {
      const eas = kit.buildEasel('uni_arts_classroom');
      eas.position.set(ex, y3, cz - 3.4);
      eas.rotation.y = ei === 0 ? 0.25 : -0.25;
      uni3Grp.add(eas);
      tagInteractable(eas, 'uni_arts_classroom');
      addCircle(floor3Colliders, ex, cz - 3.4, 0.7);
    });
    // Sculpture Pedestal + Paint-Supply Worktable + Architectural Drafting Table
    kit.addMesh(uni3Grp, kit.g.cushion, oakTableMat, 1.84, 0.07, 0.92, cx + 5.0, y3 + 0.75, cz - 1.2);
    [[-0.78, -0.36], [0.78, -0.36], [-0.78, 0.36], [0.78, 0.36]].forEach(function (lg) {
      kit.addMesh(uni3Grp, kit.g.leg, walnutWoodMat, 0.85, 0.72, 0.85, cx + 5.0 + lg[0], y3, cz - 1.2 + lg[1]);
    });
    addBox(floor3Colliders, cx + 5.0, cz - 1.2, 1.9, 1.0);
    kit.addMesh(uni3Grp, kit.g.cyl1, ivoryMat, 0.68, 0.96, 0.68, cx + 9.2, y3 + 0.48, cz - 2.8);
    kit.addMesh(uni3Grp, kit.g.cushion, ivoryMat, 0.78, 0.10, 0.78, cx + 9.2, y3 + 0.96, cz - 2.8);
    addBox(floor3Colliders, cx + 9.2, cz - 2.8, 0.88, 0.88);
    sb3F.sph(parchmentPropMat, cx + 9.2, y3 + 1.32, cz - 2.8, 0.24, 0.32, 0.24);
    [-0.55, -0.18, 0.2, 0.55].forEach(function (px, pi) {
      sb3F.cyl(bookColors[pi], cx + 5.0 + px, y3 + 0.86, cz - 1.25, 0.06, 0.16, 0.06);
      sb3F.box(parchmentPropMat, cx + 5.0 + px, y3 + 0.80, cz - 0.95, 0.26, 0.03, 0.20);
    });

    registerSpot({
      id: 'uni_arts_classroom',
      title: 'Room 302: Architecture & Fine Arts Classroom (3F)',
      floor: 2,
      category: 'schools',
      x: cx + 4.8,
      y: y3,
      z: cz - 2.6,
      radius: 4.2,
      actions: [{
        id: 'uni_paint_studio',
        label: 'Sketch Architectural Vaults & Paint',
        hint: '+22 Fun/s & +14 Poise/s',
        pose: 'paint',
        anchor: { x: cx + 3.2, y: y3, z: cz - 2.5, yaw: Math.PI, floorY: y3, exitX: cx + 3.2, exitZ: cz - 1.4, exitYaw: 0 },
        rates: { fun: 22, composure: 14 },
        statusText: 'Painting & drafting in 3F Architecture Classroom 302...',
      }],
    });

    // Room 303 — Dean Beaumont's Office & 3F Washroom (SE 3F)
    const deanRug = kit.buildRug(4.6, 3.4, 'crimson');
    deanRug.position.set(cx + 3.6, y3, cz + 3.2);
    uni3Grp.add(deanRug);
    const deanDesk = kit.buildWritingDesk('uni_dean_office', 'crimson');
    deanDesk.position.set(cx + 3.6, y3, cz + 3.2);
    uni3Grp.add(deanDesk);
    tagInteractable(deanDesk, 'uni_dean_office');
    addBox(floor3Colliders, cx + 3.6, cz + 3.2, 1.9, 0.95);

    // Tall filled Dean Bookcases + Visitor Armchairs + Plant + Banker's Lamp/Ledger
    [cx + 1.5, cx + 5.7].forEach(function (bx) {
      const sh3 = kit.buildBookshelf('uni_dean_office', true);
      sh3.rotation.y = Math.PI;
      sh3.position.set(bx, y3, zS - 0.52);
      uni3Grp.add(sh3);
      addBox(floor3Colliders, bx, zS - 0.52, 1.8, 0.55);
    });
    placeArmchair(uni3Grp, floor3Colliders, { id: 'uni_dean_visitor_1', title: 'Dean Office Guest Chair', floor: 2, x: cx + 2.4, y: y3, z: cz + 1.8, yaw: 0.25, tone: 'crimson' });
    placeArmchair(uni3Grp, floor3Colliders, { id: 'uni_dean_visitor_2', title: 'Dean Office Guest Chair', floor: 2, x: cx + 4.8, y: y3, z: cz + 1.8, yaw: -0.25, tone: 'crimson' });
    const deanPlant = kit.buildPedestalPlant(true);
    deanPlant.position.set(cx + 6.9, y3, cz + 1.4);
    uni3Grp.add(deanPlant);
    addCircle(floor3Colliders, cx + 6.9, cz + 1.4, 0.35);

    sb3F.cyl(brassPropMat, cx + 3.05, y3 + 0.94, cz + 3.1, 0.08, 0.30, 0.08);
    sb3F.cyl(emeraldBookMat, cx + 3.05, y3 + 1.10, cz + 3.1, 0.22, 0.14, 0.22);
    sb3F.box(crimsonBookMat, cx + 3.65, y3 + 0.80, cz + 3.25, 0.36, 0.05, 0.26);
    sb3F.sph(brassPropMat, cx + 4.22, y3 + 0.94, cz + 3.12, 0.13, 0.13, 0.13);
    sb3F.flush();

    registerSpot({
      id: 'uni_dean_office',
      title: 'Room 303: Dean Beaumont’s Office (3F)',
      floor: 2,
      category: 'schools',
      x: cx + 3.6,
      y: y3,
      z: cz + 3.2,
      radius: 3.6,
      actions: [{
        id: 'uni_dean_honor',
        label: 'Apply for Royal Honors Fellowship (+₡180)',
        hint: '+₡180 Academic Award & +5 Clout',
        instant: true,
        onInstant: function (actCtx) {
          actCtx.game.money = (actCtx.game.money || 0) + 180;
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 22, fun: 12 });
          recordDispatchGossip(actCtx, 'Dean Beaumont awarded the Royal Honors Fellowship on the 3rd Floor!', 5, 0);
          actCtx.toast('Honors Fellowship granted! (+₡180, +5 Clout)');
        },
      }],
    });
    placeToilet(uni3Grp, floor3Colliders, { id: 'uni_3f_toilet', title: '3F Faculty Washroom Toilet', floor: 2, rustic: false, x: xR - 1.2, y: y3, z: zS - 1.2, yaw: -Math.PI * 0.5 });
    placeVanitySink(uni3Grp, floor3Colliders, { id: 'uni_3f_sink', title: '3F Faculty Vanity', floor: 2, rustic: false, x: xR - 2.8, y: y3, z: zS - 1.2, yaw: Math.PI });

    // -----------------------------------------------------------
    // FLOOR 4 (y4 = 10.62, uni4Grp) — STUDENT UNION BISTRO & SKY HALL
    // -----------------------------------------------------------
    kit.addMesh(uni4Grp, kit.g.box1, warmArchStoneMat, 21.2, 0.22, 3.8, cx, y4 - 0.11, zN + 2.0);
    kit.addMesh(uni4Grp, kit.g.box1, warmArchStoneMat, 18.6, 0.22, 5.6, cx + 1.3, y4 - 0.11, cz + 0.1);
    kit.addMesh(uni4Grp, kit.g.box1, warmArchStoneMat, 21.2, 0.22, 3.4, cx, y4 - 0.11, zS - 1.7);
    kit.addMesh(uni4Grp, kit.g.box1, darkMullionMat, 0.06, 0.95, 5.4, xL + 2.45, y4 + 0.48, cz + 0.2);

    // International Flag Banner Rail along 4F East Overlook & Counter (Photo 4)
    const skyBarCounter = kit.buildCashierCounter('uni_4f_bistro', '#23272e', '4F UNION BISTRO');
    skyBarCounter.position.set(cx - 1.8, y4, zN + 1.6);
    uni4Grp.add(skyBarCounter);
    tagInteractable(skyBarCounter, 'uni_4f_bistro');
    addBox(floor4Colliders, cx - 1.8, zN + 1.6, 2.8, 0.95);

    if (typeof kit.buildBeverageCooler === 'function') {
      const unionCooler = kit.buildBeverageCooler();
      unionCooler.position.set(cx - 4.4, y4, zN + 0.65);
      uni4Grp.add(unionCooler);
      tagInteractable(unionCooler, 'uni_4f_bistro');
      addBox(floor4Colliders, cx - 4.4, zN + 0.65, 1.35, 0.78);
    }

    const sb4F = createFloorStockBatcher(uni4Grp);
    // Stock 4F Bistro Counter (espresso machine, dome pastry display, matcha tins, stacked mugs)
    sb4F.box(silverMetalMat, cx - 2.55, y4 + 1.18, zN + 1.55, 0.56, 0.42, 0.42);
    sb4F.sph(cathedralGlassMat, cx - 1.55, y4 + 1.04, zN + 1.58, 0.38, 0.28, 0.38);
    sb4F.sph(brassPropMat, cx - 1.70, y4 + 1.06, zN + 1.58, 0.10, 0.07, 0.10);
    sb4F.sph(crimsonBookMat, cx - 1.40, y4 + 1.06, zN + 1.58, 0.10, 0.08, 0.10);
    sb4F.cyl(emeraldBookMat, cx - 0.92, y4 + 1.10, zN + 1.52, 0.12, 0.22, 0.12);
    sb4F.cyl(ceramicCupMat, cx - 0.70, y4 + 1.08, zN + 1.62, 0.08, 0.18, 0.08);

    registerSpot({
      id: 'uni_4f_bistro',
      title: '4F Student Union Bistro & Espresso Bar',
      floor: 3,
      category: 'schools',
      x: cx - 1.8,
      y: y4,
      z: zN + 1.6,
      radius: 4.0,
      actions: [
        {
          id: 'uni_4f_order',
          label: 'Order 4F Rooftop Bistro Rice Bowl & Matcha Tray (₡18)',
          hint: 'Carry real 3D tray · Sit at Panoramic Sky Tables to eat (+44 Food)',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood) {
              actCtx.orderFood({
                id: 'uni_4f_bento',
                name: '4F Union Teriyaki Bowl & Matcha',
                cost: 18,
                nutrition: 44,
                fun: 16,
                plateHex: 0xd97706,
                soupHex: 0x92400e,
                drinkHex: 0x16a34a,
                mode: 'meal',
              }, actCtx);
            }
          },
        },
        {
          id: 'uni_4f_espresso',
          label: 'Order 4F Iced Oat Espresso Drink (₡7)',
          hint: 'Carry drink in hand & sip while studying or chatting (+18 Food)',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood) {
              actCtx.orderFood({
                id: 'uni_4f_latte',
                name: 'Iced Oat Espresso Latte',
                cost: 7,
                nutrition: 18,
                fun: 15,
                drinkHex: 0x78350f,
                mode: 'drink',
              }, actCtx);
            }
          },
        },
      ],
    });

    // 4 Bistro Dining Tables across 4F (West-Center & East Sky Hall), each stocked with plates, bowls, cups & books
    const skySeats = [];
    [
      [cx - 3.6, cz + 0.6],
      [cx - 3.6, cz + 3.8],
      [cx + 3.2, cz + 0.6],
      [cx + 7.0, cz + 0.6],
    ].forEach(function (tp) {
      const tx = tp[0];
      const tz = tp[1];
      const tbl = kit.buildTableSet('uni_4f_dining', false);
      tbl.position.set(tx, y4, tz);
      uni4Grp.add(tbl);
      tagInteractable(tbl, 'uni_4f_dining');
      addBox(floor4Colliders, tx, tz, 1.5, 1.0);
      // Meals, bowls, matcha cups & laptops on table
      sb4F.cyl(ceramicCupMat, tx - 0.34, y4 + 0.78, tz - 0.12, 0.22, 0.03, 0.22);
      sb4F.cyl(emeraldBookMat, tx - 0.34, y4 + 0.83, tz - 0.12, 0.14, 0.08, 0.14);
      sb4F.cyl(ceramicCupMat, tx + 0.34, y4 + 0.78, tz + 0.12, 0.22, 0.03, 0.22);
      sb4F.cyl(brassPropMat, tx + 0.34, y4 + 0.83, tz + 0.12, 0.14, 0.08, 0.14);
      sb4F.cyl(emeraldBookMat, tx, y4 + 0.84, tz, 0.07, 0.16, 0.07);
      skySeats.push(
        { x: tx - 0.92, y: y4, z: tz, yaw: Math.PI * 0.5, rigOffsetY: -0.45, floorY: y4, exitX: tx - 1.4, exitZ: tz + 1.2, exitYaw: 0 },
        { x: tx + 0.92, y: y4, z: tz, yaw: -Math.PI * 0.5, rigOffsetY: -0.45, floorY: y4, exitX: tx + 1.4, exitZ: tz + 1.2, exitYaw: 0 }
      );
    });
    registerSpot({
      id: 'uni_4f_dining',
      title: '4F Student Union Panoramic Tables',
      floor: 3,
      category: 'schools',
      x: cx + 2.0,
      y: y4,
      z: cz + 0.6,
      radius: 6.0,
      seats: skySeats,
      actions: [{
        id: 'uni_4f_sit',
        label: 'Dine & Study at 4F Sky Bistro Tables',
        hint: '+16 Food/s, +14 Fun/s & +12 Poise/s',
        pose: 'eat',
        anchor: {
          x: skySeats[4].x, y: y4, z: skySeats[4].z, yaw: Math.PI * 0.5, rigOffsetY: -0.45,
          floorY: y4, exitX: skySeats[4].exitX, exitZ: skySeats[4].exitZ, exitYaw: 0,
          partnerAnchor: skySeats[5], seats: skySeats,
        },
        rates: { hunger: 16, fun: 14, composure: 12 },
        statusText: 'Relaxing in the 4F Student Union Sky Hall...',
      }],
    });

    // 4F Lounge Rug, Coffee Table, Flanked Armchairs, Honors Bookshelves & Plants
    const unionRug = kit.buildRug(5.8, 3.4, 'crimson');
    unionRug.position.set(cx + 5.0, y4, zS - 2.3);
    uni4Grp.add(unionRug);
    const unionCoffee = kit.buildCoffeeTable(false);
    unionCoffee.position.set(cx + 5.0, y4, zS - 2.9);
    uni4Grp.add(unionCoffee);
    addBox(floor4Colliders, cx + 5.0, zS - 2.9, 1.35, 0.78);
    sb4F.cyl(brassPropMat, cx + 4.75, y4 + 0.52, zS - 2.9, 0.16, 0.18, 0.16);
    sb4F.box(navyBookMat, cx + 5.25, y4 + 0.46, zS - 2.85, 0.28, 0.05, 0.22);

    placeSofa(uni4Grp, floor4Colliders, {
      id: 'uni_4f_sofa',
      title: '4F Union Panoramic Velvet Sofa',
      floor: 3,
      x: cx + 5.0,
      y: y4,
      z: zS - 1.5,
      yaw: Math.PI,
      tone: 'crimson',
      w: 2.5,
    });
    placeArmchair(uni4Grp, floor4Colliders, {
      id: 'uni_4f_lounge_chair_w',
      title: '4F Student Union Reading Chair',
      floor: 3,
      x: cx + 2.7,
      y: y4,
      z: zS - 2.8,
      yaw: Math.PI * 0.5,
      tone: 'champagne',
    });
    placeArmchair(uni4Grp, floor4Colliders, {
      id: 'uni_4f_lounge_chair_e',
      title: '4F Student Union Reading Chair',
      floor: 3,
      x: cx + 7.3,
      y: y4,
      z: zS - 2.8,
      yaw: -Math.PI * 0.5,
      tone: 'champagne',
    });

    // East Wall Archive Bookcases + Corner Plants on 4F
    [cz - 3.6, cz + 3.6].forEach(function (bz) {
      const sh4 = kit.buildBookshelf('uni_4f_dining', true);
      sh4.rotation.y = -Math.PI * 0.5;
      sh4.position.set(xR - 0.65, y4, bz);
      uni4Grp.add(sh4);
      addBox(floor4Colliders, xR - 0.65, bz, 0.55, 1.8);
    });
    [[cx - 6.8, zN + 0.8], [cx + 8.8, zN + 0.8], [cx - 6.8, zS - 0.8], [cx + 8.8, zS - 0.8]].forEach(function (pp) {
      const pl4 = kit.buildPedestalPlant(true);
      pl4.position.set(pp[0], y4, pp[1]);
      uni4Grp.add(pl4);
      addCircle(floor4Colliders, pp[0], pp[1], 0.35);
    });
    sb4F.flush();

    // Campus Wayfinding Directory Sign Plaza on Cherry Blossom Quad Corner (x=118.4, z=19.8)
    const waySign = new THREE.Group();
    waySign.position.set(117.6, 0, 21.8);
    kit.addMesh(waySign, kit.g.cyl1, darkMullionMat, 0.14, 2.5, 0.14, 0, 1.25, 0);
    const wayBoard = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(2.6, 1.35, 0.12)), wayfindMat);
    wayBoard.position.y = 2.45;
    waySign.add(wayBoard);
    townGroup.add(waySign);
    addCircle(sharedColliders, 117.6, 21.8, 0.55);

    // -----------------------------------------------------------
    // 2. CHERRY BLOSSOM COLLEGIATE QUAD & OCTAGONAL FOUNTAIN (Photo 2)
    //    Center (x = 106.5, z = 27.6, w = 22.0, d = 12.0)
    // -----------------------------------------------------------
    const qX = 106.5;
    const qZ = 27.6;
    const qW = 22.0;
    const qD = 12.0;
    const qY = 0.08;

    const quadBase = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(qW, 0.08, qD)), brickPaverMat);
    quadBase.position.set(qX, 0.04, qZ);
    quadBase.receiveShadow = true;
    townGroup.add(quadBase);
    walkableFloors.push({ minX: qX - qW * 0.5, maxX: qX + qW * 0.5, minZ: qZ - qD * 0.5, maxZ: qZ + qD * 0.5, y: qY });
    townZones.push({ minX: qX - qW * 0.5, maxX: qX + qW * 0.5, minZ: qZ - qD * 0.5, maxZ: qZ + qD * 0.5, label: 'Cherry Blossom University Quad' });

    [[-6.4, -3.4], [6.4, -3.4], [-6.4, 3.4], [6.4, 3.4]].forEach(function (lp) {
      const lx = qX + lp[0];
      const lz = qZ + lp[1];
      const lawn = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(6.2, 0.04, 3.4)), quadLawnMat);
      lawn.position.set(lx, qY + 0.02, lz);
      lawn.receiveShadow = true;
      townGroup.add(lawn);
      const hZ = lp[1] < 0 ? lz - 1.65 : lz + 1.65;
      kit.addMesh(townGroup, kit.g.box1, boxwoodMat, 5.8, 0.36, 0.34, lx, qY + 0.18, hZ);
    });

    const ftnGrp = new THREE.Group();
    ftnGrp.position.set(qX, qY, qZ);
    const ftnRim = new THREE.Mesh(keepGeo(new THREE.CylinderGeometry(2.35, 2.48, 0.44, 8)), limestoneMat);
    ftnRim.position.y = 0.22;
    ftnGrp.add(ftnRim);
    const ftnPool = new THREE.Mesh(keepGeo(new THREE.CylinderGeometry(2.05, 2.05, 0.34, 8)), quadWaterMat);
    ftnPool.position.y = 0.28;
    ftnGrp.add(ftnPool);
    kit.addMesh(ftnGrp, kit.g.cyl1, limestoneMat, 0.46, 1.05, 0.46, 0, 0.72, 0);
    const ftnBowl = new THREE.Mesh(keepGeo(new THREE.CylinderGeometry(1.05, 0.42, 0.32, 8)), limestoneMat);
    ftnBowl.position.y = 1.32;
    ftnGrp.add(ftnBowl);
    kit.addMesh(ftnGrp, kit.g.cyl1, limestoneMat, 0.24, 0.72, 0.24, 0, 1.75, 0);
    kit.addMesh(ftnGrp, kit.g.sphere1, goldMat, 0.18, 0.18, 0.18, 0, 2.18, 0);

    const fountainPlume = new THREE.Mesh(keepGeo(new THREE.CylinderGeometry(0.16, 0.36, 0.95, 10)), quadWaterMat);
    fountainPlume.position.set(qX, qY + 2.55, qZ);
    fountainPlume.userData.noMerge = true;
    fountainPlume.userData.noFreeze = true;
    dynamicNodes.push(fountainPlume);
    townGroup.add(ftnGrp, fountainPlume);
    addCircle(sharedColliders, qX, qZ, 2.45);
    tagInteractable(ftnGrp, 'campus_quad_fountain');

    registerSpot({
      id: 'campus_quad_fountain',
      title: 'Octagonal Cherry Blossom Quad Fountain',
      floor: 0,
      category: 'schools',
      shortcut: true,
      x: qX,
      y: qY,
      z: qZ,
      radius: 4.5,
      actions: [{
        id: 'quad_make_wish',
        label: 'Toss Gold Coin Into Campus Fountain (₡5)',
        hint: '+20 Fun & +14 Poise',
        instant: true,
        onInstant: function (actCtx) {
          if ((actCtx.game.money || 0) < 5) return actCtx.toast('Need ₡5 Crowns.');
          actCtx.game.money -= 5;
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 20, composure: 14 });
          actCtx.toast('Made an honors wish beneath the Cherry Blossoms! (+20 Fun, +14 Poise)');
        },
      }],
    });

    const sakuraCoords = [
      [qX - 4.4, qZ - 2.6, 1.05],
      [qX + 4.4, qZ - 2.6, 1.05],
      [qX - 4.6, qZ + 2.7, 1.00],
      [qX + 4.6, qZ + 2.7, 1.00],
      [qX - 9.2, qZ - 3.6, 0.92],
      [qX + 9.2, qZ + 3.6, 0.92],
    ];
    const blossomMatrices = [];
    const lightBlossomMatrices = [];
    const petalSpecs = [];
    const bDummy = new THREE.Object3D();

    sakuraCoords.forEach(function (tc, ti) {
      const tx = tc[0];
      const tz = tc[1];
      const sc = tc[2];
      kit.addMesh(townGroup, kit.g.cyl1, treeBarkMat, 0.26 * sc, 2.35 * sc, 0.26 * sc, tx, qY + 1.15 * sc, tz);
      kit.addMesh(townGroup, kit.g.cyl1, treeBarkMat, 0.14 * sc, 1.2 * sc, 0.14 * sc, tx - 0.35 * sc, qY + 2.35 * sc, tz + 0.12, 0.1, 0, 0.55);
      kit.addMesh(townGroup, kit.g.cyl1, treeBarkMat, 0.14 * sc, 1.2 * sc, 0.14 * sc, tx + 0.35 * sc, qY + 2.35 * sc, tz - 0.12, -0.1, 0, -0.55);
      addCircle(sharedColliders, tx, tz, 0.42);

      [
        [0, 3.1, 0, 1.75, 0.92, 1.75],
        [-1.15, 2.8, 0.55, 1.28, 0.74, 1.28],
        [1.15, 2.85, -0.45, 1.30, 0.74, 1.30],
        [0.15, 2.75, 1.05, 1.18, 0.68, 1.18],
        [-0.25, 3.35, -0.65, 1.22, 0.72, 1.22],
      ].forEach(function (co, ci) {
        bDummy.position.set(tx + co[0] * sc, qY + co[1] * sc, tz + co[2] * sc);
        bDummy.rotation.set(0, (ti * 0.7 + ci * 1.1), 0);
        bDummy.scale.set(co[3] * sc, co[4] * sc, co[5] * sc);
        bDummy.updateMatrix();
        if ((ci + ti) % 2 === 0) blossomMatrices.push(bDummy.matrix.clone());
        else lightBlossomMatrices.push(bDummy.matrix.clone());
      });

      for (let pi = 0; pi < 5; pi++) {
        const ang = (pi / 5) * Math.PI * 2 + ti;
        petalSpecs.push([tx + Math.cos(ang) * 1.4, qY + 0.045, tz + Math.sin(ang) * 1.4, ang]);
      }
    });

    if (blossomMatrices.length) {
      const instA = new THREE.InstancedMesh(kit.g.sphere1, sakuraPinkMat, blossomMatrices.length);
      for (let i = 0; i < blossomMatrices.length; i++) instA.setMatrixAt(i, blossomMatrices[i]);
      instA.castShadow = true;
      instA.computeBoundingSphere();
      townGroup.add(instA);
    }
    if (lightBlossomMatrices.length) {
      const instB = new THREE.InstancedMesh(kit.g.sphere1, sakuraLightMat, lightBlossomMatrices.length);
      for (let i = 0; i < lightBlossomMatrices.length; i++) instB.setMatrixAt(i, lightBlossomMatrices[i]);
      instB.castShadow = true;
      instB.computeBoundingSphere();
      townGroup.add(instB);
    }
    if (petalSpecs.length) {
      const pInst = new THREE.InstancedMesh(keepGeo(new THREE.PlaneGeometry(0.22, 0.16)), sakuraLightMat, petalSpecs.length);
      for (let i = 0; i < petalSpecs.length; i++) {
        const p = petalSpecs[i];
        bDummy.position.set(p[0], p[1], p[2]);
        bDummy.rotation.set(-Math.PI * 0.5, 0, p[3]);
        bDummy.scale.set(1, 1, 1);
        bDummy.updateMatrix();
        pInst.setMatrixAt(i, bDummy.matrix);
      }
      pInst.computeBoundingSphere();
      townGroup.add(pInst);
    }

    const quadBenches = [
      { x: qX - 3.0, z: qZ - 1.6, yaw: 0.72 },
      { x: qX + 3.0, z: qZ - 1.6, yaw: -0.72 },
      { x: qX - 3.0, z: qZ + 1.6, yaw: Math.PI - 0.72 },
      { x: qX + 3.0, z: qZ + 1.6, yaw: -Math.PI + 0.72 },
    ];
    const quadBenchSeats = [];
    quadBenches.forEach(function (qb) {
      const bGrp = new THREE.Group();
      bGrp.position.set(qb.x, qY, qb.z);
      bGrp.rotation.y = qb.yaw;
      kit.addMesh(bGrp, kit.g.box1, oakTableMat, 1.5, 0.08, 0.52, 0, 0.44, 0);
      kit.addMesh(bGrp, kit.g.box1, oakTableMat, 1.5, 0.42, 0.07, 0, 0.72, -0.22);
      kit.addMesh(bGrp, kit.g.box1, darkMullionMat, 0.08, 0.44, 0.46, -0.64, 0.22, 0);
      kit.addMesh(bGrp, kit.g.box1, darkMullionMat, 0.08, 0.44, 0.46, 0.64, 0.22, 0);
      townGroup.add(bGrp);
      tagInteractable(bGrp, 'campus_quad_bench');
      addCircle(sharedColliders, qb.x, qb.z, 0.75);
      quadBenchSeats.push({
        x: qb.x, y: qY, z: qb.z, yaw: qb.yaw, rigOffsetY: -0.45, floorY: qY,
        exitX: qb.x + Math.sin(qb.yaw) * 0.9, exitZ: qb.z + Math.cos(qb.yaw) * 0.9, exitYaw: qb.yaw,
      });
    });

    registerSpot({
      id: 'campus_quad_bench',
      title: 'Cherry Blossom Quad Bench',
      floor: 0,
      category: 'schools',
      x: qX - 3.0,
      y: qY,
      z: qZ + 1.6,
      radius: 5.5,
      seats: quadBenchSeats,
      actions: [{
        id: 'quad_bench_sit',
        label: 'Sit Under the Cherry Blossoms',
        hint: '+12 Poise/s & +14 Fun/s',
        pose: 'sit_read',
        anchor: {
          x: quadBenchSeats[2].x, y: qY, z: quadBenchSeats[2].z, yaw: quadBenchSeats[2].yaw,
          rigOffsetY: -0.45, floorY: qY, exitX: quadBenchSeats[2].exitX, exitZ: quadBenchSeats[2].exitZ,
          exitYaw: quadBenchSeats[2].yaw, partnerAnchor: quadBenchSeats[3], seats: quadBenchSeats,
        },
        rates: { composure: 12, fun: 14, energy: 6 },
        statusText: 'Relaxing under the pink cherry blossoms in the Quad...',
      }],
    });

    const quadGazebo = kit.buildGazebo('campus_quad_gazebo');
    quadGazebo.position.set(qX - 8.1, qY, qZ);
    townGroup.add(quadGazebo);
    tagInteractable(quadGazebo, 'campus_quad_gazebo');
    registerSpot({
      id: 'campus_quad_gazebo',
      title: 'University Campus Quad Pavilion',
      floor: 0,
      category: 'schools',
      x: qX - 8.1,
      y: qY,
      z: qZ,
      radius: 4.2,
      actions: [{
        id: 'quad_study',
        label: 'Study & Sketch at Campus Pavilion',
        hint: '+14 Poise/s & +10 Fun/s',
        pose: 'sit_read',
        anchor: {
          x: qX - 9.0, y: qY + 0.34, z: qZ, yaw: Math.PI * 0.5,
          rigOffsetY: -0.46, floorY: qY + 0.34, exitX: qX - 7.5, exitZ: qZ + 3.2, exitYaw: 0,
        },
        rates: { composure: 14, fun: 10, energy: 8 },
        statusText: 'Studying beneath the University Quad Pavilion...',
      }],
    });

    // -----------------------------------------------------------
    // 3. CROWN UNIVERSITY PARKING LOT & TRANSIT PLAZA
    //    (x = 124.2 .. 153.2, z = -46.0 .. -31.0, East of Lecture Hall!)
    // -----------------------------------------------------------
    const pkX = 138.7;
    const pkZ = -38.5;
    const pkW = 29.0;
    const pkD = 15.0;
    const pkMinX = pkX - pkW * 0.5; // 124.2
    const pkMaxX = pkX + pkW * 0.5; // 153.2
    const pkMinZ = pkZ - pkD * 0.5; // -46.0
    const pkMaxZ = pkZ + pkD * 0.5; // -31.0

    const pkDeck = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(pkW, 0.05, pkD)), asphaltMat);
    pkDeck.position.set(pkX, 0.015, pkZ);
    pkDeck.receiveShadow = true;
    townGroup.add(pkDeck);

    // Entry/Exit Driveway connecting East Campus Ave (x=120.5) cleanly to Parking Lot
    const pkApron = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(4.4, 0.05, 5.2)), asphaltMat);
    pkApron.position.set(122.3, 0.012, pkZ);
    pkApron.receiveShadow = true;
    townGroup.add(pkApron);
    // Pedestrian crosswalk connecting Lecture Hall <-> University Parking Lot
    for (let cw = -1.5; cw <= 1.5; cw += 0.75) {
      kit.addMesh(townGroup, kit.g.box1, roadLineMat, 2.2, 0.015, 0.34, 120.5, 0.042, pkZ + cw);
    }

    // Perimeter sidewalk curbs around Parking Lot
    kit.addMesh(townGroup, kit.g.box1, sidewalkMat, pkW + 0.6, 0.08, 0.9, pkX, 0.04, pkMinZ - 0.45);
    kit.addMesh(townGroup, kit.g.box1, sidewalkMat, pkW + 0.6, 0.08, 0.9, pkX, 0.04, pkMaxZ + 0.45);
    kit.addMesh(townGroup, kit.g.box1, sidewalkMat, 0.9, 0.08, pkD + 0.6, pkMaxX + 0.45, 0.04, pkZ);

    // 10 Painted Parking Stalls (5 North + 5 South) + Wheel Stops (InstancedMesh)
    const stallLineSpecs = [];
    const wheelStopSpecs = [];
    for (let bi = 0; bi <= 5; bi++) {
      const lx = 127.0 + bi * 4.8;
      stallLineSpecs.push([lx, 0.044, pkZ - 4.8, 0.14, 0.01, 4.6]);
      stallLineSpecs.push([lx, 0.044, pkZ + 4.8, 0.14, 0.01, 4.6]);
      if (bi < 5) {
        wheelStopSpecs.push([lx + 2.4, 0.11, pkZ - 6.7]);
        wheelStopSpecs.push([lx + 2.4, 0.11, pkZ + 6.7]);
      }
    }
    const lineInst = new THREE.InstancedMesh(kit.g.box1, roadLineMat, stallLineSpecs.length);
    const lDum = new THREE.Object3D();
    for (let i = 0; i < stallLineSpecs.length; i++) {
      const s = stallLineSpecs[i];
      lDum.position.set(s[0], s[1], s[2]);
      lDum.scale.set(s[3], s[4], s[5]);
      lDum.updateMatrix();
      lineInst.setMatrixAt(i, lDum.matrix);
    }
    lineInst.computeBoundingSphere();
    townGroup.add(lineInst);

    const stopInst = new THREE.InstancedMesh(kit.g.box1, parkYellowMat, wheelStopSpecs.length);
    for (let i = 0; i < wheelStopSpecs.length; i++) {
      const w = wheelStopSpecs[i];
      lDum.position.set(w[0], w[1], w[2]);
      lDum.scale.set(2.1, 0.14, 0.22);
      lDum.updateMatrix();
      stopInst.setMatrixAt(i, lDum.matrix);
    }
    stopInst.computeBoundingSphere();
    townGroup.add(stopInst);

    // 2 Blue VIP / Accessible Faculty Bays + EV Charging Towers
    [129.4, 134.2].forEach(function (bx) {
      kit.addMesh(townGroup, kit.g.box1, parkBlueMat, 4.3, 0.012, 4.4, bx, 0.041, pkZ + 4.8);
      kit.addMesh(townGroup, kit.g.box1, silverMetalMat, 0.28, 1.35, 0.22, bx, 0.68, pkMaxZ + 0.35);
      kit.addMesh(townGroup, kit.g.box1, labCyanMat, 0.20, 0.28, 0.25, bx, 1.15, pkMaxZ + 0.35);
    });

    // Illuminated Entrance Pylon "P · UNIVERSITY PARKING"
    const pkPylon = new THREE.Group();
    pkPylon.position.set(124.2, 0, pkZ - 4.2);
    kit.addMesh(pkPylon, kit.g.cyl1, darkMullionMat, 0.18, 2.8, 0.18, 0, 1.4, 0);
    const pkBoard = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(0.14, 1.15, 3.2)), parkSignMat);
    pkBoard.position.y = 2.65;
    pkPylon.add(pkBoard);
    townGroup.add(pkPylon);
    tagInteractable(pkPylon, 'uni_parking_lot');
    addCircle(sharedColliders, 124.2, pkZ - 4.2, 0.45);

    // 2 Drivable Campus Cars + 2 Decorative Parked Student/Faculty Cars
    if (typeof registerDrivableCar === 'function') {
      registerDrivableCar({
        id: 'uni_car_sedan',
        title: 'University Faculty Midnight Sedan',
        paintHex: '#1f3554',
        isSuv: false,
        x: 134.2,
        z: pkZ - 4.8,
        yaw: 0,
        shortcut: true,
        inDirectory: true,
        gossipText: 'Spotted the Royal Princess cruising straight out of Crown University Parking Lot!',
      });
      registerDrivableCar({
        id: 'uni_car_convertible',
        title: 'Campus Champagne Riviera Convertible',
        paintHex: '#e6d8bd',
        isSuv: false,
        isConvertible: true,
        x: 143.8,
        z: pkZ - 4.8,
        yaw: 0,
        inDirectory: true,
        gossipText: 'Top-down Riviera convertible turns heads outside the University Parking Lot!',
      });
    }
    if (typeof registerDrivableCar === 'function') {
      [
        { id: 'uni_dean_suv', title: 'University Dean’s Bordeaux SUV', x: 139.0, z: pkZ + 4.8, yaw: Math.PI, hex: '#7c2b3c', suv: true },
        { id: 'uni_faculty_sedan', title: 'Faculty Emerald Touring Sedan', x: 148.6, z: pkZ + 4.8, yaw: Math.PI, hex: '#385c4e', suv: false },
      ].forEach(function (dc) {
        registerDrivableCar({
          id: dc.id,
          title: dc.title,
          paintHex: dc.hex,
          isSuv: dc.suv,
          x: dc.x,
          z: dc.z,
          yaw: dc.yaw,
          inDirectory: false,
          gossipText: dc.title + ' pulls out of the Crown University Parking Lot!',
        });
      });
    }

    const parkLotSpot = {
      id: 'uni_parking_lot',
      title: 'Crown University Parking Lot (10 Bays + EV)',
      floor: 0,
      category: 'schools',
      shortcut: true,
      x: 129.4,
      y: 0.04,
      z: pkZ,
      radius: 7.0,
      actions: [
        {
          id: 'uni_park_ev',
          label: 'Use Campus EV Charger & Walk to Lecture Hall',
          hint: '+10 Poise & quick access to Amphitheatre & Classrooms',
          instant: true,
          onInstant: function (actCtx) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 10, fun: 8 });
            actCtx.toast('Campus vehicle parked & EV charger connected! (+10 Poise)');
          },
        },
      ],
    };
    registerSpot(parkLotSpot);
    townZones.push({ minX: pkMinX, maxX: pkMaxX, minZ: pkMinZ, maxZ: pkMaxZ, label: 'Crown University Parking Lot' });

    // -----------------------------------------------------------
    // HEIGHT, MULTI-FLOOR COLLISION, DRIVABILITY & ZONE HOOKS
    // -----------------------------------------------------------
    function groundHeightAtUniversity(x, z, yNow) {
      if (x >= xL && x <= xR && z >= zN && z <= zS) {
        // Flight 1 (1F 0.12 <-> 2F 3.62): West aisle
        if (yNow < 5.6 && x >= st1X - 0.9 && x <= st1X + 0.9 && z >= st1Z1 - 0.3 && z <= st1Z0 + 0.3) {
          const t1 = THREE.MathUtils.clamp((st1Z0 - z) / (st1Z0 - st1Z1), 0, 1);
          const s1Y = y1 + t1 * (y2 - y1);
          if (Math.abs(yNow - s1Y) < 2.2) return s1Y;
        }
        // Flight 2 (2F 3.62 <-> 3F 7.12): North-West corridor
        if (yNow >= 2.2 && yNow < 9.0 && z >= st2Z - 0.85 && z <= st2Z + 0.85 && x >= st2X0 - 0.3 && x <= st2X1 + 0.3) {
          const t2 = THREE.MathUtils.clamp((x - st2X0) / (st2X1 - st2X0), 0, 1);
          const s2Y = y2 + t2 * (y3 - y2);
          if (Math.abs(yNow - s2Y) < 2.2) return s2Y;
        }
        // Flight 3 (3F 7.12 <-> 4F 10.62): West aisle stacked above Flight 1
        if (yNow >= 5.6 && x >= st1X - 0.9 && x <= st1X + 0.9 && z >= st1Z1 - 0.3 && z <= st1Z0 + 0.3) {
          const t3 = THREE.MathUtils.clamp((st1Z0 - z) / (st1Z0 - st1Z1), 0, 1);
          const s3Y = y3 + t3 * (y4 - y3);
          if (Math.abs(yNow - s3Y) < 2.2) return s3Y;
        }

        if (yNow >= 9.6) return y4;
        if (yNow >= 6.0) return y3;
        if (yNow >= 2.5) {
          // On 2F, keep East open void at z > mezCz + mezD * 0.5 unwalkable (drop safely if off balcony)
          if (x > cx + 1.4 && z > mezCz + mezD * 0.5) return y1;
          return y2;
        }
      }
      if (x >= pkMinX && x <= pkMaxX && z >= pkMinZ && z <= pkMaxZ && yNow < 1.8) {
        return 0.04;
      }
      return null;
    }

    function isOnUpperFloor(x, z, yNow) {
      return yNow >= 2.4 && x >= xL - 0.8 && x <= xR + 0.8 && z >= zN - 0.8 && z <= zS + 0.8;
    }

    function resolveUpperCollision(nx, nz, radius, yNow) {
      if (!isOnUpperFloor(nx, nz, yNow)) return null;
      let rx = THREE.MathUtils.clamp(nx, xL + 0.38, xR - 0.38);
      let rz = THREE.MathUtils.clamp(nz, zN + 0.38, zS - 0.38);
      if (yNow >= 9.6) {
        return resolveBoxList(floor4Colliders, rx, rz, radius);
      }
      if (yNow >= 6.0) {
        return resolveBoxList(floor3Colliders, rx, rz, radius);
      }
      // On 2F, clamp East Mezzanine against South overlook glass railing
      if (rx > cx + 1.3 && rz > mezCz + mezD * 0.5 - 0.35) {
        rz = mezCz + mezD * 0.5 - 0.35;
      }
      return resolveBoxList(floor2Colliders, rx, rz, radius);
    }

    function isExtraDrivable(x, z) {
      if (x >= 118.2 && x <= pkMaxX + 0.4 && z >= pkMinZ - 0.2 && z <= pkMaxZ + 0.2) {
        return true;
      }
      return false;
    }

    function detectZone(pos) {
      if (pos.x >= xL && pos.x <= xR && pos.z >= zN && pos.z <= zS) {
        if (pos.y >= 9.6) return 'Crown University 4F · Student Union Sky Bistro';
        if (pos.y >= 6.0) return 'Crown University 3F · Science Lab, Arts & Dean Office';
        if (pos.y >= 2.5) return 'Crown University 2F · Classrooms 201-202 & Library Mezzanine';
        return 'Crown University 1F · Cathedral Library & Atrium';
      }
      if (pos.x >= qX - qW * 0.5 && pos.x <= qX + qW * 0.5 && pos.z >= qZ - qD * 0.5 && pos.z <= qZ + qD * 0.5) {
        return 'Cherry Blossom University Quad';
      }
      if (pos.x >= pkMinX && pos.x <= pkMaxX && pos.z >= pkMinZ && pos.z <= pkMaxZ) {
        return 'Crown University Parking Lot';
      }
      return null;
    }

    function update(elapsedSec) {
      if (fountainPlume) {
        const pulse = 1.0 + Math.sin(elapsedSec * 5.4) * 0.14;
        fountainPlume.scale.set(1 + Math.sin(elapsedSec * 3.8) * 0.06, pulse, 1 + Math.cos(elapsedSec * 3.8) * 0.06);
        fountainPlume.rotation.y = elapsedSec * 1.4;
      }
    }

    return {
      groundHeightAtUniversity: groundHeightAtUniversity,
      isOnUpperFloor: isOnUpperFloor,
      resolveUpperCollision: resolveUpperCollision,
      isExtraDrivable: isExtraDrivable,
      detectZone: detectZone,
      update: update,
      dispose: function () {
        localMats.forEach(function (m) { m.dispose(); });
        localGeos.forEach(function (g) { g.dispose(); });
        localTex.forEach(function (t) { t.dispose(); });
      },
    };
  }

  window.CrownUniversity = {
    build: buildCrownUniversity,
  };
})();
