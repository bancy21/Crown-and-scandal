/* Crown & Scandal 3D — Galerie Royale Grand Shopping Mall (4 Storeys + Covered Valet Garage + Skylight Atrium) */
(function () {
  'use strict';

  function buildGalerieRoyaleMall(ctx) {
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

    const ivoryMat = ctx.ivoryMat;
    const marbleMat = ctx.marbleMat;
    const whiteMarbleMat = ctx.whiteMarbleMat || marbleMat;
    const parquetMat = ctx.parquetMat;
    const goldMat = ctx.goldMat;
    const glassMat = ctx.clearWindowMat || ctx.glassMat;
    const sidewalkMat = ctx.sidewalkMat;
    const asphaltMat = ctx.asphaltMat;
    const roadLineMat = ctx.roadLineMat;
    const boxwoodMat = ctx.boxwoodMat;

    const addBox = ctx.addBox;
    const addCircle = ctx.addCircle;
    const addWallX = ctx.addWallX;
    const addWallZ = ctx.addWallZ;
    const buildPiercedWallX = ctx.buildPiercedWallX;
    const buildPiercedWallZ = ctx.buildPiercedWallZ;
    const placeToilet = ctx.placeToilet;
    const placeVanitySink = ctx.placeVanitySink;
    const placeSofa = ctx.placeSofa;
    const placeArmchair = ctx.placeArmchair;
    const tagInteractable = ctx.tagInteractable;
    const registerSpot = ctx.registerSpot;
    const registerDrivableCar = ctx.registerDrivableCar;
    const recordDispatchGossip = ctx.recordDispatchGossip;

    const localMats = [];
    const localGeos = [];
    const localTex = [];
    function keepMat(m) { localMats.push(m); return m; }
    function keepGeo(g) { localGeos.push(g); return g; }
    function keepTex(t) { localTex.push(t); return t; }

    function makeTexture(w, h, drawFn, repX, repY) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const g = c.getContext('2d');
      drawFn(g, w, h);
      const tex = keepTex(new THREE.CanvasTexture(c));
      tex.colorSpace = THREE.SRGBColorSpace;
      if (repX || repY) {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(repX || 1, repY || 1);
      }
      return tex;
    }

    function addPart(parent, geo, mat, sx, sy, sz, x, y, z, rx, ry, rz) {
      const m = new THREE.Mesh(geo, mat);
      if (sx !== 1 || sy !== 1 || sz !== 1) m.scale.set(sx, sy, sz);
      m.position.set(x || 0, y || 0, z || 0);
      if (rx || ry || rz) m.rotation.set(rx || 0, ry || 0, rz || 0);
      parent.add(m);
      return m;
    }

    // -----------------------------------------------------------
    // 1. BESPOKE PROCEDURAL MATERIALS & CANVAS SIGNAGE
    // -----------------------------------------------------------
    const travertineMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xf2e9dc, roughness: 0.42, metalness: 0.04 }));
    const terrazzoTex = makeTexture(256, 256, function (g, w, h) {
      g.fillStyle = '#efe7da';
      g.fillRect(0, 0, w, h);
      const specks = ['#c6a46c', '#9e8d7d', '#d9cbb7', '#5a5047', '#e3b9b0'];
      for (let i = 0; i < 160; i++) {
        g.fillStyle = specks[i % specks.length];
        const px = (i * 53 + 17) % w;
        const py = (i * 89 + 23) % h;
        const r = 2 + (i % 4);
        g.fillRect(px, py, r, r);
      }
      g.strokeStyle = 'rgba(182, 148, 92, 0.25)';
      g.lineWidth = 3;
      g.strokeRect(4, 4, w - 8, h - 8);
    }, 5, 3);
    const terrazzoMat = keepMat(new THREE.MeshStandardMaterial({ map: terrazzoTex, roughness: 0.28, metalness: 0.06 }));

    const atriumMedallionTex = makeTexture(512, 512, function (g, w, h) {
      g.fillStyle = '#f6efe4';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#c9a35b';
      g.lineWidth = 10;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.save();
      g.translate(w * 0.5, h * 0.5);
      g.beginPath();
      g.arc(0, 0, 175, 0, Math.PI * 2);
      g.fillStyle = '#fcf8f1';
      g.fill();
      g.lineWidth = 8;
      g.strokeStyle = '#c9a35b';
      g.stroke();
      g.beginPath();
      g.arc(0, 0, 128, 0, Math.PI * 2);
      g.lineWidth = 5;
      g.strokeStyle = '#2d2622';
      g.stroke();
      for (let i = 0; i < 12; i++) {
        g.save();
        g.rotate((i * Math.PI) / 6);
        g.fillStyle = i % 2 === 0 ? '#c9a35b' : '#3a2d28';
        g.beginPath();
        g.moveTo(0, -14);
        g.lineTo(18, -110);
        g.lineTo(0, -124);
        g.lineTo(-18, -110);
        g.closePath();
        g.fill();
        g.restore();
      }
      g.restore();
    });
    const atriumFloorMat = keepMat(new THREE.MeshStandardMaterial({ map: atriumMedallionTex, roughness: 0.24, metalness: 0.08 }));

    const darkSteelMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x262930, roughness: 0.36, metalness: 0.72 }));
    const champagneBronzeMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xc8a464, roughness: 0.28, metalness: 0.82 }));
    const warmOakMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xba8b5c, roughness: 0.54 }));
    const walnutMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x5c3c28, roughness: 0.58 }));
    const creamVelvetMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xf4eadc, roughness: 0.82 }));
    const roseVelvetMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xc26c82, roughness: 0.80 }));
    const emeraldVelvetMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x2a614c, roughness: 0.80 }));
    const crimsonVelvetMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x8b1e35, roughness: 0.78 }));
    const navyVelvetMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x213554, roughness: 0.78 }));
    const cinemaFloorMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x36111e, roughness: 0.85 }));
    const marketTileMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xe6ece7, roughness: 0.42 }));
    const techFloorMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xdfe3e8, roughness: 0.36 }));
    const arcadeFloorMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x1e182e, roughness: 0.52 }));
    const skylightGlassMat = keepMat(new THREE.MeshPhysicalMaterial({
      color: 0xdff4ff,
      roughness: 0.08,
      metalness: 0.04,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    }));
    const balustradeGlassMat = keepMat(new THREE.MeshPhysicalMaterial({
      color: 0xdaf2fb,
      roughness: 0.08,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    }));
    const vitrineGlassMat = keepMat(new THREE.MeshPhysicalMaterial({
      color: 0xe8f8ff,
      roughness: 0.06,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    }));
    const mirrorMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xdcebf2, roughness: 0.06, metalness: 0.92 }));
    const neonPinkMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xff62c8 }));
    const neonCyanMat = keepMat(new THREE.MeshBasicMaterial({ color: 0x52f2ff }));
    const neonGreenMat = keepMat(new THREE.MeshBasicMaterial({ color: 0x3ef08a }));
    const warmGlowMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xfff0c8 }));
    const waterPoolMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x3dc4d6, roughness: 0.14, transparent: true, opacity: 0.82 }));
    const foliageMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x4f7d47, roughness: 0.76 }));

    const marqueeTex = makeTexture(1024, 256, function (g, w, h) {
      const grad = g.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, '#1e1918');
      grad.addColorStop(0.5, '#332824');
      grad.addColorStop(1, '#1e1918');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#d7b264';
      g.lineWidth = 10;
      g.strokeRect(10, 10, w - 20, h - 20);
      g.fillStyle = '#f8e3a8';
      g.font = 'bold 68px Georgia, serif';
      g.textAlign = 'center';
      g.fillText('GALERIE ROYALE', w * 0.5, 118);
      g.fillStyle = '#e5d4b3';
      g.font = '600 28px Georgia, serif';
      g.fillText('LUXURY SHOPPING MALL · DINING · CINEMA · VALET', w * 0.5, 184);
    });
    const marqueeMat = keepMat(new THREE.MeshStandardMaterial({ map: marqueeTex, emissive: 0x3a2a12, emissiveIntensity: 0.35, roughness: 0.4 }));

    const dirScreenTex = makeTexture(256, 512, function (g, w, h) {
      g.fillStyle = '#141e2e';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#d7b264';
      g.lineWidth = 8;
      g.strokeRect(8, 8, w - 16, h - 16);
      g.fillStyle = '#f5d98a';
      g.font = 'bold 26px Georgia, serif';
      g.textAlign = 'center';
      g.fillText('MALL DIRECTORY', w * 0.5, 52);
      g.textAlign = 'left';
      const floors = [
        ['4F', '#ff9cd1', 'Food Court · Cinema · Arcade'],
        ['3F', '#7fe6ff', 'Tech · Sports · Beauty Salon'],
        ['2F', '#9ff2b5', 'Market · Books · Cafe · Kiosk'],
        ['1F', '#ffe28f', 'Fashion · Jewelry · Cosmetics'],
        ['P1', '#cbd5e1', 'Valet Parking & EV Chargers'],
      ];
      floors.forEach(function (fl, i) {
        const y = 105 + i * 76;
        g.fillStyle = 'rgba(255,255,255,0.08)';
        g.fillRect(20, y - 30, w - 40, 62);
        g.fillStyle = fl[1];
        g.font = 'bold 26px sans-serif';
        g.fillText(fl[0], 32, y + 8);
        g.fillStyle = '#f8f4ec';
        g.font = '15px sans-serif';
        g.fillText(fl[2], 78, y + 6);
      });
    });
    const dirScreenMat = keepMat(new THREE.MeshStandardMaterial({ map: dirScreenTex, emissive: 0x203552, emissiveIntensity: 0.55 }));

    const foodMenuTex = makeTexture(512, 256, function (g, w, h) {
      g.fillStyle = '#1b1d22';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#d8b263';
      g.lineWidth = 6;
      g.strokeRect(8, 8, w - 16, h - 16);
      g.fillStyle = '#f6d27a';
      g.font = 'bold 26px Georgia, serif';
      g.textAlign = 'center';
      g.fillText('LE GRAND FOOD COURT · 4F', w * 0.5, 42);
      const stalls = [
        ['ATELIER BURGERS', '#ff926b', 'Truffle Smash Burger · Fries'],
        ['KYOTO RAMEN', '#7ce7ff', 'Tonkotsu Ramen · Salmon Sushi'],
        ['NAPOLI BRICK OVEN', '#ffd66b', 'Margherita · Creamy Alfredo'],
        ['PERLE BOBA & GELATO', '#f79be0', 'Brown Sugar Boba · Pistachio'],
      ];
      g.textAlign = 'left';
      stalls.forEach(function (s, i) {
        const y = 84 + i * 42;
        g.fillStyle = s[1];
        g.font = 'bold 17px sans-serif';
        g.fillText(s[0], 26, y);
        g.fillStyle = '#e8e2d8';
        g.font = '15px sans-serif';
        g.fillText(s[1], 240, y);
      });
    });
    const foodMenuMat = keepMat(new THREE.MeshStandardMaterial({ map: foodMenuTex, emissive: 0x2c2012, emissiveIntensity: 0.45 }));

    const cinemaScreenTex = makeTexture(512, 256, function (g, w, h) {
      const grad = g.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#1e1038');
      grad.addColorStop(0.5, '#7a2048');
      grad.addColorStop(1, '#f28c62');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,244,210,0.92)';
      g.font = 'bold 34px Georgia, serif';
      g.textAlign = 'center';
      g.fillText('SUNSET OVER RIVIERA BAY', w * 0.5, 118);
      g.font = '18px Georgia, serif';
      g.fillStyle = '#ffe5b4';
      g.fillText('NOW SHOWING · GALERIE ROYALE BOUTIQUE CINEMA', w * 0.5, 162);
    });
    const cinemaScreenMat = keepMat(new THREE.MeshStandardMaterial({ map: cinemaScreenTex, emissive: 0x5c2848, emissiveIntensity: 0.55 }));

    const techScreenTex = makeTexture(512, 256, function (g, w, h) {
      const grad = g.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#0f2847');
      grad.addColorStop(0.55, '#1d5c8f');
      grad.addColorStop(1, '#60d6e8');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#ffffff';
      g.font = 'bold 34px sans-serif';
      g.textAlign = 'center';
      g.fillText('AETHER PRO · SERIES X', w * 0.5, 115);
      g.font = '18px sans-serif';
      g.fillStyle = '#d4f6ff';
      g.fillText('Ultra-Slim Studio Display & Spatial Audio', w * 0.5, 155);
    });
    const techScreenMat = keepMat(new THREE.MeshStandardMaterial({ map: techScreenTex, emissive: 0x164a70, emissiveIntensity: 0.52 }));

    // -----------------------------------------------------------
    // 2. ARCHITECTURAL COORDINATES & MULTI-FLOOR SHELL
    // -----------------------------------------------------------
    // Cleanly fills East Boulevard Retail Block: x ∈ [96.2..116.8], z ∈ [33.9..44.1]
    const cx = 106.5;
    const cz = 39.0;
    const w = 20.6;
    const d = 10.2;
    const xL = cx - w * 0.5; // 96.2
    const xR = cx + w * 0.5; // 116.8
    const zN = cz - d * 0.5; // 33.9
    const zS = cz + d * 0.5; // 44.1

    const y1 = 0.14;
    const y2 = 3.94;
    const y3 = 7.74;
    const y4 = 11.54;
    const floorH = 3.80;

    // 1F Retail starts at xGarageSep = 100.6; x = 96.2..100.6 is Covered Valet Parking Garage!
    const xGar = 100.6;
    const doorX = 108.6;

    // Central Open Atrium Well on 2F, 3F, 4F
    const voidMinX = 106.0;
    const voidMaxX = 111.2;
    const voidMinZ = 37.2;
    const voidMaxZ = 41.4;

    // Escalators (criss-cross along North Gallery):
    // Esc 1->2: x = 102.2 (1F) -> 107.6 (2F) at z = 34.9
    // Esc 2->3: x = 107.6 (2F) -> 102.2 (3F) at z = 36.15
    // Esc 3->4: x = 102.2 (3F) -> 107.6 (4F) at z = 34.9
    const escX0 = 102.2;
    const escX1 = 107.6;
    const escZA = 34.9;
    const escZB = 36.15;

    // Panoramic Glass Elevator at (x = 110.1, z = 35.1)
    const elevX = 110.1;
    const elevZ = 35.1;

    const mallGroup = new THREE.Group();
    const mall2Grp = new THREE.Group();
    const mall3Grp = new THREE.Group();
    const mall4Grp = new THREE.Group();
    const mallRoofGrp = new THREE.Group();
    townGroup.add(mallGroup);
    mallGroup.add(mall2Grp, mall3Grp, mall4Grp, mallRoofGrp);

    const f2Colliders = [];
    const f3Colliders = [];
    const f4Colliders = [];

    function addUpperColliderBox(list, bx, bz, bw, bd) {
      list.push({
        minX: bx - bw * 0.5,
        maxX: bx + bw * 0.5,
        minZ: bz - bd * 0.5,
        maxZ: bz + bd * 0.5,
      });
    }

    function addUpperWallX(grp, list, yBase, wallH, zPos, minX, maxX, doorCx, doorW, thick, mat) {
      const th = thick || 0.22;
      if (doorCx != null && doorW > 0) {
        const gL = doorCx - doorW * 0.5;
        const gR = doorCx + doorW * 0.5;
        if (gL > minX + 0.05) {
          const wL = gL - minX;
          const mL = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(wL, wallH, th)), mat);
          mL.position.set(minX + wL * 0.5, yBase + wallH * 0.5, zPos);
          grp.add(mL);
          addUpperColliderBox(list, minX + wL * 0.5, zPos, wL, th);
        }
        if (maxX > gR + 0.05) {
          const wR = maxX - gR;
          const mR = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(wR, wallH, th)), mat);
          mR.position.set(gR + wR * 0.5, yBase + wallH * 0.5, zPos);
          grp.add(mR);
          addUpperColliderBox(list, gR + wR * 0.5, zPos, wR, th);
        }
        const lintelH = Math.max(0.45, wallH - 2.55);
        const mTop = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(doorW, lintelH, th)), mat);
        mTop.position.set(doorCx, yBase + wallH - lintelH * 0.5, zPos);
        grp.add(mTop);
      } else {
        const span = maxX - minX;
        const m = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(span, wallH, th)), mat);
        m.position.set(minX + span * 0.5, yBase + wallH * 0.5, zPos);
        grp.add(m);
        addUpperColliderBox(list, minX + span * 0.5, zPos, span, th);
      }
    }

    function addUpperWallZ(grp, list, yBase, wallH, xPos, minZ, maxZ, doorCz, doorW, thick, mat) {
      const th = thick || 0.22;
      if (doorCz != null && doorW > 0) {
        const gN = doorCz - doorW * 0.5;
        const gS = doorCz + doorW * 0.5;
        if (gN > minZ + 0.05) {
          const dN = gN - minZ;
          const mN = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(th, wallH, dN)), mat);
          mN.position.set(xPos, yBase + wallH * 0.5, minZ + dN * 0.5);
          grp.add(mN);
          addUpperColliderBox(list, xPos, minZ + dN * 0.5, th, dN);
        }
        if (maxZ > gS + 0.05) {
          const dS = maxZ - gS;
          const mS = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(th, wallH, dS)), mat);
          mS.position.set(xPos, yBase + wallH * 0.5, gS + dS * 0.5);
          grp.add(mS);
          addUpperColliderBox(list, xPos, gS + dS * 0.5, th, dS);
        }
        const lintelH = Math.max(0.45, wallH - 2.55);
        const mTop = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(th, lintelH, doorW)), mat);
        mTop.position.set(xPos, yBase + wallH - lintelH * 0.5, doorCz);
        grp.add(mTop);
      } else {
        const span = maxZ - minZ;
        const m = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(th, wallH, span)), mat);
        m.position.set(xPos, yBase + wallH * 0.5, minZ + span * 0.5);
        grp.add(m);
        addUpperColliderBox(list, xPos, minZ + span * 0.5, th, span);
      }
    }

    // Exterior Sidewalk Pad & Quad Connector Walkway
    const mallPad = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(w + 1.4, 0.08, d + 1.1)), sidewalkMat);
    mallPad.position.set(cx, 0.04, cz);
    mallPad.receiveShadow = true;
    mallGroup.add(mallPad);

    const northBridge = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(4.2, 0.08, 1.4)), sidewalkMat);
    northBridge.position.set(doorX, 0.04, 33.4);
    northBridge.receiveShadow = true;
    mallGroup.add(northBridge);

    // 1F Floor Slabs (West Garage Asphalt + Retail Terrazzo + Atrium Medallion)
    const garFloor = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(xGar - xL, 0.12, d)), asphaltMat);
    garFloor.position.set((xL + xGar) * 0.5, 0.06, cz);
    garFloor.receiveShadow = true;
    mallGroup.add(garFloor);

    const garApron = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(1.7, 0.06, 5.6)), asphaltMat);
    garApron.position.set(xL - 0.85, 0.03, cz);
    garApron.receiveShadow = true;
    mallGroup.add(garApron);

    const retail1Floor = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(xR - xGar, 0.16, d)), terrazzoMat);
    retail1Floor.position.set((xGar + xR) * 0.5, 0.06, cz);
    retail1Floor.receiveShadow = true;
    mallGroup.add(retail1Floor);

    const atriumDiskFloor = new THREE.Mesh(keepGeo(new THREE.PlaneGeometry(5.6, 5.6)), atriumFloorMat);
    atriumDiskFloor.rotation.x = -Math.PI * 0.5;
    atriumDiskFloor.position.set(108.6, y1 + 0.008, cz);
    atriumDiskFloor.receiveShadow = true;
    mallGroup.add(atriumDiskFloor);

    // 1F Exterior Pierced Cutaway Walls
    const m1WallN = new THREE.Group();
    const m1WallS = new THREE.Group();
    const m1WallE = new THREE.Group();
    const m1WallW = new THREE.Group();
    mallGroup.add(m1WallN, m1WallS, m1WallE, m1WallW);

    buildPiercedWallX({
      sillGrp: mallGroup, wallGrp: m1WallN, colList: sharedColliders,
      yBase: 0, wallH: floorH, sillH: 0.45, coord: zN, minSpan: xL, maxSpan: xR, thick: 0.28,
      wallMat: travertineMat, glassMat: glassMat,
      gaps: [
        { type: 'window', center: 98.4, w: 3.0, bottom: 0.45, top: 3.3 },
        { type: 'window', center: 103.6, w: 3.4, bottom: 0.45, top: 3.3 },
        { type: 'door', center: doorX, w: 2.8, bottom: 0, top: 2.85 },
        { type: 'window', center: 112.8, w: 2.6, bottom: 0.45, top: 3.3 },
      ],
    });
    buildPiercedWallX({
      sillGrp: mallGroup, wallGrp: m1WallS, colList: sharedColliders,
      yBase: 0, wallH: floorH, sillH: 0.45, coord: zS, minSpan: xL, maxSpan: xR, thick: 0.28,
      wallMat: travertineMat, glassMat: glassMat,
      gaps: [
        { type: 'window', center: 98.4, w: 3.0, bottom: 0.45, top: 3.3 },
        { type: 'window', center: 103.6, w: 4.2, bottom: 0.45, top: 3.3 },
        { type: 'door', center: doorX, w: 3.2, bottom: 0, top: 2.95 },
        { type: 'window', center: 113.8, w: 4.2, bottom: 0.45, top: 3.3 },
      ],
    });
    buildPiercedWallZ({
      sillGrp: mallGroup, wallGrp: m1WallW, colList: sharedColliders,
      yBase: 0, wallH: floorH, sillH: 0.45, coord: xL, minSpan: zN, maxSpan: zS, thick: 0.28,
      wallMat: travertineMat, glassMat: glassMat,
      gaps: [
        { type: 'door', center: cz, w: 5.4, bottom: 0, top: 3.35 },
      ],
    });
    buildPiercedWallZ({
      sillGrp: mallGroup, wallGrp: m1WallE, colList: sharedColliders,
      yBase: 0, wallH: floorH, sillH: 0.45, coord: xR, minSpan: zN, maxSpan: zS, thick: 0.28,
      wallMat: travertineMat, glassMat: glassMat,
      gaps: [
        { type: 'window', center: 37.8, w: 3.2, bottom: 0.45, top: 3.3 },
        { type: 'window', center: 42.0, w: 3.2, bottom: 0.45, top: 3.3 },
      ],
    });

    // Wall separating Valet Garage (x = 96.2..100.6) & 1F Mall Atrium (with sliding glass vestibule doors at z = 39.0)
    addWallZ(mallGroup, sharedColliders, 0, floorH, xGar, zN, zS, cz, 2.6, 0.24, travertineMat);
    addPart(mallGroup, kit.g.box1, glassMat, 0.08, 2.7, 2.5, xGar, y1 + 1.35, cz);

    // Grand Double Hinged Doors on South Riviera Entrance & North Quad Entrance
    [
      { id: 'door_mall_S', title: 'Galerie Royale South Doors', x: doorX, z: zS, rot: 0, dw: 3.1 },
      { id: 'door_mall_N', title: 'Galerie Royale Quad Doors', x: doorX, z: zN, rot: Math.PI, dw: 2.7 },
    ].forEach(function (dc) {
      if (typeof kit.buildHingedDoors === 'function') {
        const hd = kit.buildHingedDoors({
          width: dc.dw,
          height: 2.8,
          count: 2,
          frameMat: champagneBronzeMat,
          leafColor: 0x2d2420,
          handleMat: goldMat,
          glassMat: glassMat,
          filigree: true,
        });
        hd.group.position.set(dc.x, y1, dc.z);
        hd.group.rotation.y = dc.rot;
        hd.group.userData.noMerge = true;
        hd.group.userData.noFreeze = true;
        mallGroup.add(hd.group);
        dynamicNodes.push(hd.group);
        tagInteractable(hd.leftPivot, dc.id);
        if (hd.rightPivot) tagInteractable(hd.rightPivot, dc.id);
        townDoors.push({
          id: dc.id,
          title: dc.title,
          x: dc.x,
          y: y1,
          z: dc.z,
          radius: 4.2,
          doors: hd,
          openRatio: 0,
          manualOpen: false,
        });
      }
    });

    // South Riviera Porte-Cochère Marquee Canopy + Champagne Runner + Bollard Planters
    const canopyGrp = new THREE.Group();
    canopyGrp.position.set(doorX, 3.28, zS + 1.05);
    addPart(canopyGrp, kit.g.box1, darkSteelMat, 5.2, 0.16, 2.1, 0, 0, 0);
    addPart(canopyGrp, kit.g.box1, champagneBronzeMat, 5.3, 0.08, 2.18, 0, 0.08, 0);
    addPart(canopyGrp, kit.g.box1, marqueeMat, 4.6, 0.68, 0.12, 0, 0.44, 1.02);
    [-2.2, 2.2].forEach(function (px) {
      addPart(canopyGrp, kit.g.cyl1, champagneBronzeMat, 0.12, 3.25, 0.12, px, -1.62, 0.85);
    });
    mallGroup.add(canopyGrp);

    const arrivalRunner = new THREE.Mesh(keepGeo(new THREE.PlaneGeometry(2.6, 1.8)), crimsonVelvetMat);
    arrivalRunner.rotation.x = -Math.PI * 0.5;
    arrivalRunner.position.set(doorX, 0.09, zS + 0.9);
    mallGroup.add(arrivalRunner);

    const plotSign = kit.buildPlotSign('Galerie Royale Mall · 4F', '#3a241c');
    plotSign.position.set(doorX + 4.4, 0, zS + 0.65);
    mallGroup.add(plotSign);

    // -----------------------------------------------------------
    // 3. UPPER FLOOR SLABS (2F, 3F, 4F) + EXTERIOR GLASS CURTAIN WALLS + ATRIUM RAILINGS
    // -----------------------------------------------------------
    function buildUpperFloorShell(grp, wallColliders, yBase, floorMat, isTopFloor) {
      // 4 Clean Floor Slabs leaving Central Atrium Void (106.0..111.2, 37.2..41.4) + Esc Void (102.2..107.6, 34.3..36.8) + Elev Void (109.3..110.9, 34.3..36.0)
      const slabs = [
        // West Wing (x = 96.2..102.2, full Z 33.9..44.1)
        { x: 99.2, z: cz, sw: 6.0, sd: d },
        // Mid-West Strip South of Escalators (x = 102.2..106.0, z = 36.8..44.1)
        { x: 104.1, z: 40.45, sw: 3.8, sd: 7.3 },
        // South Atrium Bridge (x = 106.0..111.2, z = 41.4..44.1)
        { x: 108.6, z: 42.75, sw: 5.2, sd: 2.7 },
        // North-Center Strip between Escalators & Elevator (x = 107.6..109.3, z = 33.9..37.2)
        { x: 108.45, z: 35.55, sw: 1.7, sd: 3.3 },
        // NE Landing South of Elevator (x = 109.3..111.2, z = 36.0..37.2)
        { x: 110.25, z: 36.6, sw: 1.9, sd: 1.2 },
        // East Wing (x = 111.2..116.8, full Z 33.9..44.1)
        { x: 114.0, z: cz, sw: 5.6, sd: d },
      ];
      slabs.forEach(function (sl) {
        const sMesh = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(sl.sw, 0.20, sl.sd)), floorMat);
        sMesh.position.set(sl.x, yBase - 0.10, sl.z);
        sMesh.receiveShadow = true;
        grp.add(sMesh);
      });

      // North-West narrow trim north of Esc A (x = 102.2..107.6, z = 33.9..34.3)
      const nwTrim = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(5.4, 0.20, 0.4)), floorMat);
      nwTrim.position.set(104.9, yBase - 0.10, 34.1);
      grp.add(nwTrim);

      // Exterior Curtain Walls (with generous architectural glazing!)
      const wN = new THREE.Group();
      const wS = new THREE.Group();
      const wE = new THREE.Group();
      const wW = new THREE.Group();
      grp.add(wN, wS, wE, wW);

      const uSill = 0.65;
      buildPiercedWallX({
        sillGrp: grp, wallGrp: wN, colList: wallColliders,
        yBase: yBase, wallH: floorH, sillH: uSill, coord: zN, minSpan: xL, maxSpan: xR, thick: 0.24,
        wallMat: travertineMat, glassMat: glassMat,
        gaps: [
          { type: 'window', center: 99.2, w: 4.4, bottom: uSill, top: 3.25 },
          { type: 'window', center: 106.5, w: 6.2, bottom: uSill, top: 3.25 },
          { type: 'window', center: 113.4, w: 3.6, bottom: uSill, top: 3.25 },
        ],
      });
      buildPiercedWallX({
        sillGrp: grp, wallGrp: wS, colList: wallColliders,
        yBase: yBase, wallH: floorH, sillH: uSill, coord: zS, minSpan: xL, maxSpan: xR, thick: 0.24,
        wallMat: travertineMat, glassMat: glassMat,
        gaps: [
          { type: 'window', center: 99.6, w: 4.8, bottom: uSill, top: 3.25 },
          { type: 'window', center: 106.5, w: 6.4, bottom: uSill, top: 3.25 },
          { type: 'window', center: 113.6, w: 4.4, bottom: uSill, top: 3.25 },
        ],
      });
      buildPiercedWallZ({
        sillGrp: grp, wallGrp: wW, colList: wallColliders,
        yBase: yBase, wallH: floorH, sillH: uSill, coord: xL, minSpan: zN, maxSpan: zS, thick: 0.24,
        wallMat: travertineMat, glassMat: glassMat,
        gaps: isTopFloor ? [] : [
          { type: 'window', center: 36.4, w: 3.4, bottom: uSill, top: 3.25 },
          { type: 'window', center: 41.6, w: 3.4, bottom: uSill, top: 3.25 },
        ],
      });
      buildPiercedWallZ({
        sillGrp: grp, wallGrp: wE, colList: wallColliders,
        yBase: yBase, wallH: floorH, sillH: uSill, coord: xR, minSpan: zN, maxSpan: zS, thick: 0.24,
        wallMat: travertineMat, glassMat: glassMat,
        gaps: isTopFloor ? [] : [
          { type: 'window', center: 37.6, w: 3.2, bottom: uSill, top: 3.25 },
          { type: 'window', center: 41.8, w: 3.2, bottom: uSill, top: 3.25 },
        ],
      });

      // Frameless Glass Atrium Balustrades + Champagne Bronze Handrail around Central Atrium Void
      const rails = [
        { x: 108.6, z: voidMinZ, rw: 5.2, rd: 0.08, cW: 5.2, cD: 0.22 },
        { x: 108.6, z: voidMaxZ, rw: 5.2, rd: 0.08, cW: 5.2, cD: 0.22 },
        { x: voidMinX, z: 39.3, rw: 0.08, rd: 4.2, cW: 0.22, cD: 4.2 },
        { x: voidMaxX, z: 39.3, rw: 0.08, rd: 4.2, cW: 0.22, cD: 4.2 },
      ];
      rails.forEach(function (rl) {
        addPart(grp, kit.g.box1, balustradeGlassMat, rl.rw, 1.02, rl.rd, rl.x, yBase + 0.51, rl.z);
        addPart(grp, kit.g.box1, champagneBronzeMat, rl.rw + 0.04, 0.06, rl.rd + 0.04, rl.x, yBase + 1.04, rl.z);
        addUpperColliderBox(wallColliders, rl.x, rl.z, rl.cW, rl.cD);
      });

      // Glass guardrails shielding the south/west open escalator edges
      addPart(grp, kit.g.box1, balustradeGlassMat, 5.4, 1.0, 0.06, 104.9, yBase + 0.50, 36.82);
      addPart(grp, kit.g.box1, champagneBronzeMat, 5.4, 0.06, 0.09, 104.9, yBase + 1.02, 36.82);
      addUpperColliderBox(wallColliders, 104.9, 36.82, 5.4, 0.18);

      return { wallN: wN, wallS: wS, wallE: wE, wallW: wW };
    }

    const w2Quads = buildUpperFloorShell(mall2Grp, f2Colliders, y2, terrazzoMat, false);
    const w3Quads = buildUpperFloorShell(mall3Grp, f3Colliders, y3, techFloorMat, false);
    const w4Quads = buildUpperFloorShell(mall4Grp, f4Colliders, y4, terrazzoMat, true);

    // Architectural Skylight Roof + Illuminated Facade Marquee on Roof Perimeter
    const roofY = y4 + floorH; // 15.34
    const roofSlabs = [
      { x: 99.6, z: cz, sw: 6.8, sd: d + 0.4 },
      { x: 114.0, z: cz, sw: 5.8, sd: d + 0.4 },
      { x: 107.0, z: zN + 1.5, sw: 8.6, sd: 3.2 },
      { x: 107.0, z: zS - 1.3, sw: 8.6, sd: 2.8 },
    ];
    roofSlabs.forEach(function (rs) {
      addPart(mallRoofGrp, kit.g.box1, travertineMat, rs.sw, 0.28, rs.sd, rs.x, roofY + 0.14, rs.z);
    });
    // Vaulted Steel-Grid Glass Atrium Skylight
    const skyGroup = new THREE.Group();
    skyGroup.position.set(107.0, roofY + 0.2, 39.2);
    addPart(skyGroup, kit.g.box1, skylightGlassMat, 8.8, 0.12, 4.8, 0, 0.55, 0);
    for (let sx = -4.2; sx <= 4.2; sx += 1.4) {
      addPart(skyGroup, kit.g.box1, darkSteelMat, 0.10, 0.85, 4.9, sx, 0.42, 0);
    }
    for (let sz = -2.2; sz <= 2.2; sz += 1.1) {
      addPart(skyGroup, kit.g.box1, darkSteelMat, 8.9, 0.10, 0.10, 0, 0.72, sz);
    }
    // Roof Cornice + Illuminated GALERIE ROYALE Sky Sign facing South Riviera Boulevard
    addPart(mallRoofGrp, kit.g.box1, champagneBronzeMat, w + 0.6, 0.34, d + 0.6, cx, roofY + 0.32, cz);
    addPart(mallRoofGrp, kit.g.box1, marqueeMat, 9.6, 1.35, 0.24, cx, roofY + 1.15, zS + 0.22);
    mallRoofGrp.add(skyGroup);

    // -----------------------------------------------------------
    // 4. VERTICAL CIRCULATION: ESCALATORS & PANORAMIC GLASS ELEVATOR
    // -----------------------------------------------------------
    const stepMatrices = [];
    const sDum = new THREE.Object3D();

    function buildEscalatorRun(grp, xStart, yStart, xEnd, yEnd, zMid, numSteps) {
      const len = Math.hypot(xEnd - xStart, yEnd - yStart);
      const run = xEnd - xStart;
      const rise = yEnd - yStart;
      const ang = Math.atan2(rise, Math.abs(run));
      const dir = run >= 0 ? 1 : -1;
      const midX = (xStart + xEnd) * 0.5;
      const midY = (yStart + yEnd) * 0.5;

      // Structural dark-steel stringer truss + glass side balustrades + bronze handrails
      const beam = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(len + 0.3, 0.36, 1.18)), darkSteelMat);
      beam.position.set(midX, midY - 0.16, zMid);
      beam.rotation.z = dir * ang;
      grp.add(beam);

      [-0.58, 0.58].forEach(function (dz) {
        const glassSide = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(len + 0.2, 0.92, 0.05)), balustradeGlassMat);
        glassSide.position.set(midX, midY + 0.45, zMid + dz);
        glassSide.rotation.z = dir * ang;
        grp.add(glassSide);

        const railTop = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(len + 0.28, 0.07, 0.09)), champagneBronzeMat);
        railTop.position.set(midX, midY + 0.92, zMid + dz);
        railTop.rotation.z = dir * ang;
        grp.add(railTop);
      });

      // Steps (collected into single InstancedMesh for high FPS!)
      for (let i = 0; i < numSteps; i++) {
        const t = (i + 0.5) / numSteps;
        sDum.position.set(xStart + run * t, yStart + rise * t - 0.04, zMid);
        sDum.rotation.set(0, 0, 0);
        sDum.scale.set(Math.abs(run) / numSteps + 0.04, 0.12, 1.06);
        sDum.updateMatrix();
        stepMatrices.push(sDum.matrix.clone());
      }
    }

    buildEscalatorRun(mallGroup, escX0, y1, escX1, y2, escZA, 14);
    buildEscalatorRun(mall2Grp, escX1, y2, escX0, y3, escZB, 14);
    buildEscalatorRun(mall3Grp, escX0, y3, escX1, y4, escZA, 14);

    if (stepMatrices.length) {
      const escStepMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x454b57, roughness: 0.45, metalness: 0.65 }));
      const escStepInst = new THREE.InstancedMesh(kit.g.box1, escStepMat, stepMatrices.length);
      for (let i = 0; i < stepMatrices.length; i++) escStepInst.setMatrixAt(i, stepMatrices[i]);
      escStepInst.computeBoundingSphere();
      mallGroup.add(escStepInst);
    }

    // Panoramic Glass Elevator Shaft (1F -> 4F) + Animated Capsule Cab!
    const shaftH = roofY - y1;
    [
      [elevX - 0.85, elevZ - 0.85],
      [elevX + 0.85, elevZ - 0.85],
      [elevX - 0.85, elevZ + 0.85],
      [elevX + 0.85, elevZ + 0.85],
    ].forEach(function (ep) {
      addPart(mallGroup, kit.g.box1, champagneBronzeMat, 0.11, shaftH, 0.11, ep[0], y1 + shaftH * 0.5, ep[1]);
    });
    addPart(mallGroup, kit.g.box1, vitrineGlassMat, 1.68, shaftH, 0.05, elevX, y1 + shaftH * 0.5, elevZ + 0.85);
    addPart(mallGroup, kit.g.box1, vitrineGlassMat, 1.68, shaftH, 0.05, elevX, y1 + shaftH * 0.5, elevZ - 0.85);
    addCircle(sharedColliders, elevX, elevZ, 0.92);
    addUpperColliderBox(f2Colliders, elevX, elevZ, 1.75, 1.75);
    addUpperColliderBox(f3Colliders, elevX, elevZ, 1.75, 1.75);
    addUpperColliderBox(f4Colliders, elevX, elevZ, 1.75, 1.75);

    const elevCab = new THREE.Group();
    elevCab.position.set(elevX, y1 + 0.1, elevZ);
    elevCab.userData.noMerge = true;
    elevCab.userData.noFreeze = true;
    addPart(elevCab, kit.g.box1, champagneBronzeMat, 1.5, 0.14, 1.5, 0, 0.07, 0);
    addPart(elevCab, kit.g.box1, vitrineGlassMat, 1.44, 2.35, 1.44, 0, 1.32, 0);
    addPart(elevCab, kit.g.box1, warmGlowMat, 1.36, 0.08, 1.36, 0, 2.48, 0);
    addPart(elevCab, kit.g.box1, champagneBronzeMat, 1.5, 0.16, 1.5, 0, 2.58, 0);
    mallGroup.add(elevCab);
    dynamicNodes.push(elevCab);
    tagInteractable(elevCab, 'mall_elevator');

    registerSpot({
      id: 'mall_elevator',
      title: 'Panoramic Atrium Glass Elevator',
      floor: 0,
      category: 'town',
      shortcut: true,
      x: elevX, y: y1, z: elevZ + 1.45,
      bounds: { minX: xL, maxX: xR, minZ: zN, maxZ: zS },
      radius: 3.4,
      actions: [
        {
          id: 'mall_go_1f', label: 'Ride Elevator to 1F · Atrium, Fashion, Jewelry & Cosmetics', hint: 'Ground Level + Valet Garage', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(108.6, 36.2, 0, y1); actCtx.toast('Arrived at 1F Grand Atrium!'); },
        },
        {
          id: 'mall_go_2f', label: 'Ride Elevator to 2F · Supermarket, Bookstore & Macaron Kiosk', hint: 'Second Floor Gallery', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(108.6, 36.4, 0, y2); actCtx.toast('Arrived at 2F Market & Bookstore Gallery!'); },
        },
        {
          id: 'mall_go_3f', label: 'Ride Elevator to 3F · Tech Flagship, Sports & Beauty Salon', hint: 'Third Floor Lifestyle', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(112.4, 36.6, -Math.PI * 0.5, y3); actCtx.toast('Arrived at 3F Tech, Sports & Salon!'); },
        },
        {
          id: 'mall_go_4f', label: 'Ride Elevator to 4F · Food Court, Cinema & Starlight Arcade', hint: 'Top Floor Dining & Entertainment', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(108.6, 36.4, 0, y4); actCtx.toast('Arrived at 4F Food Court, Cinema & Arcade!'); },
        },
      ],
    });

    // -----------------------------------------------------------
    // 5. 1F INTERIOR: COVERED VALET GARAGE, ATRIUM, FASHION, JEWELRY, COSMETICS & RESTROOM
    // -----------------------------------------------------------
    // 5A. West Covered Valet Garage (x = 96.2..100.6, z = 33.9..44.1)
    [34.3, 37.0, 41.0, 43.7].forEach(function (lz) {
      addPart(mallGroup, kit.g.box1, roadLineMat, 3.6, 0.015, 0.12, 98.4, 0.13, lz);
    });
    [35.4, 42.4].forEach(function (wz) {
      addPart(mallGroup, kit.g.box1, goldMat, 0.16, 0.12, 1.8, 100.1, 0.18, wz);
    });
    // EV Wall Fast Charger + Glowing Sign
    const evCharger = new THREE.Group();
    evCharger.position.set(98.4, y1, 34.25);
    addPart(evCharger, kit.g.box1, darkSteelMat, 0.45, 1.35, 0.28, 0, 0.68, 0);
    addPart(evCharger, kit.g.box1, neonGreenMat, 0.28, 0.22, 0.30, 0, 1.05, 0.02);
    mallGroup.add(evCharger);
    tagInteractable(evCharger, 'mall_parking');
    addBox(sharedColliders, 98.4, 34.25, 0.55, 0.45);

    if (typeof kit.buildParkedCar === 'function') {
      const staticBayCar = kit.buildParkedCar('#304a6e', true, 'mall_parking', false);
      staticBayCar.position.set(98.3, 0.04, 35.45);
      staticBayCar.rotation.y = Math.PI * 0.5;
      mallGroup.add(staticBayCar);
      addBox(sharedColliders, 98.3, 35.45, 3.8, 1.9);

      if (typeof registerDrivableCar === 'function') {
        const valetCoupe = kit.buildParkedCar('#a8324c', false, null, true);
        valetCoupe.position.set(98.3, 0.04, 42.45);
        valetCoupe.rotation.y = -Math.PI * 0.5;
        mallGroup.add(valetCoupe);
        registerDrivableCar({
          id: 'mall_valet_convertible',
          title: 'Galerie Royale Valet Spider Convertible',
          group: valetCoupe,
          x: 98.3,
          z: 42.45,
          yaw: -Math.PI * 0.5,
          inDirectory: false,
          gossipText: 'Cruising out of Galerie Royale Valet Garage in a ruby convertible!',
        });
      }
    }

    registerSpot({
      id: 'mall_parking',
      title: 'Mall Valet Garage & EV Charging Bay',
      floor: 0,
      category: 'town',
      x: 98.4, y: y1, z: 39.0,
      radius: 4.5,
      actions: [{
        id: 'mall_valet_park', label: 'Valet Park & Connect EV Fast Charger (₡15)', hint: '+14 Poise & VIP Valet Priority', instant: true,
        onInstant: function (actCtx) {
          if ((actCtx.game.money || 0) < 15) return actCtx.toast('Need ₡15 Crowns.');
          actCtx.game.money -= 15;
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 14, fun: 8 });
          actCtx.toast('Valet ticket stamped & EV battery charging! (+14 Poise)');
        },
      }],
    });

    // 5B. Grand Central Atrium Fountain, Olive Trees, Concierge, Directory & ATM
    const ftnGrp = new THREE.Group();
    ftnGrp.position.set(108.6, y1, 39.0);
    addPart(ftnGrp, kit.g.cyl1, whiteMarbleMat, 2.25, 0.34, 2.25, 0, 0.17, 0);
    addPart(ftnGrp, kit.g.cyl1, waterPoolMat, 1.92, 0.24, 1.92, 0, 0.26, 0);
    addPart(ftnGrp, kit.g.cyl1, goldMat, 0.36, 0.95, 0.36, 0, 0.65, 0);
    addPart(ftnGrp, kit.g.cyl1, whiteMarbleMat, 0.96, 0.18, 0.96, 0, 1.15, 0);
    addPart(ftnGrp, kit.g.sphere1, goldMat, 0.24, 0.24, 0.24, 0, 1.42, 0);
    mallGroup.add(ftnGrp);
    const atriumPlume = new THREE.Mesh(keepGeo(new THREE.CylinderGeometry(0.12, 0.28, 0.72, 10)), waterPoolMat);
    atriumPlume.position.set(108.6, y1 + 1.72, 39.0);
    atriumPlume.userData.noMerge = true;
    atriumPlume.userData.noFreeze = true;
    dynamicNodes.push(atriumPlume);
    mallGroup.add(atriumPlume);
    addCircle(sharedColliders, 108.6, 39.0, 1.18);
    tagInteractable(ftnGrp, 'mall_atrium_fountain');

    registerSpot({
      id: 'mall_atrium_fountain',
      title: 'Galerie Royale Atrium Fountain & Olive Court',
      floor: 0,
      category: 'town',
      x: 108.6, y: y1, z: 39.0,
      radius: 3.6,
      actions: [{
        id: 'mall_fountain_wish', label: 'Make a Wishing Coin Toss & Admire Atrium (₡5)', hint: '+18 Fun & +12 Poise', instant: true,
        onInstant: function (actCtx) {
          if ((actCtx.game.money || 0) < 5) return actCtx.toast('Need ₡5 Crowns.');
          actCtx.game.money -= 5;
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 18, composure: 12 });
          actCtx.toast('Tossed a gold crown under the 4-storey skylight! (+18 Fun, +12 Poise)');
        },
      }],
    });

    // 4 Indoor Olive Trees framing the 1F Atrium corners
    [
      [106.2, 37.3], [111.0, 37.3], [106.2, 41.2], [111.0, 41.2],
    ].forEach(function (tp) {
      const tr = new THREE.Group();
      tr.position.set(tp[0], y1, tp[1]);
      addPart(tr, kit.g.cyl1, travertineMat, 0.56, 0.48, 0.56, 0, 0.24, 0);
      addPart(tr, kit.g.cyl1, walnutMat, 0.14, 1.65, 0.14, 0, 1.18, 0);
      addPart(tr, kit.g.sphere1, foliageMat, 0.92, 0.72, 0.92, 0, 2.15, 0);
      mallGroup.add(tr);
      addCircle(sharedColliders, tp[0], tp[1], 0.34);
    });

    // Concierge / Security Desk (106.4, 42.6), Directory Totem (110.3, 42.7), ATM (111.3, 43.3)
    const concDesk = kit.buildCashierCounter('mall_concierge', '#2b2420', 'CONCIERGE');
    concDesk.position.set(106.4, y1, 42.8);
    concDesk.scale.set(0.86, 1, 0.85);
    mallGroup.add(concDesk);
    tagInteractable(concDesk, 'mall_concierge');
    addBox(sharedColliders, 106.4, 42.8, 2.0, 0.78);

    const dirTotem = new THREE.Group();
    dirTotem.position.set(110.3, y1, 42.8);
    addPart(dirTotem, kit.g.box1, darkSteelMat, 0.82, 1.85, 0.22, 0, 0.92, 0);
    addPart(dirTotem, kit.g.box1, dirScreenMat, 0.70, 1.48, 0.24, 0, 0.98, 0);
    addPart(dirTotem, kit.g.box1, champagneBronzeMat, 0.92, 0.08, 0.38, 0, 0.04, 0);
    mallGroup.add(dirTotem);
    tagInteractable(dirTotem, 'mall_concierge');
    addBox(sharedColliders, 110.3, 42.8, 0.9, 0.4);

    const atmBox = new THREE.Group();
    atmBox.position.set(111.35, y1, 43.45);
    addPart(atmBox, kit.g.box1, darkSteelMat, 0.65, 1.65, 0.48, 0, 0.82, 0);
    addPart(atmBox, kit.g.box1, neonCyanMat, 0.42, 0.36, 0.04, 0, 1.15, -0.24);
    mallGroup.add(atmBox);
    tagInteractable(atmBox, 'mall_concierge');
    addBox(sharedColliders, 111.35, 43.45, 0.7, 0.55);

    registerSpot({
      id: 'mall_concierge',
      title: 'Mall Security, Concierge & Royal ATM',
      floor: 0,
      category: 'town',
      x: 106.4, y: y1, z: 42.2,
      radius: 3.6,
      actions: [
        {
          id: 'mall_atm_cash', label: 'Withdraw Royal Stipend at Mall ATM (+₡120)', hint: 'Refill spending allowance for shopping & dining', instant: true,
          onInstant: function (actCtx) {
            actCtx.game.money = (actCtx.game.money || 0) + 120;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 8, composure: 6 });
            actCtx.toast('Withdrew +₡120 Crowns at the Galerie Royale ATM!');
          },
        },
        {
          id: 'mall_dir_map', label: 'Check Mall Map & Go to Top-Floor Food Court (4F)', hint: 'Directory shortcut up to 4F Dining, Cinema & Arcade', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(108.6, 36.4, 0, y4); actCtx.toast('Headed up to 4F Food Court & Entertainment!'); },
        },
      ],
    });

    // 5C. West 1F: Maison Royale Anchor Department Store (x = 100.8..105.7, z = 36.8..43.8)
    // Open Arch Partition separating Atrium from Fashion Store
    addWallZ(mallGroup, sharedColliders, 0, floorH, 105.8, 36.8, zS, 39.8, 3.0, 0.2, travertineMat);

    // Mannequins on lit pedestals
    [
      { x: 102.0, z: 38.2, col: roseVelvetMat },
      { x: 104.2, z: 40.2, col: navyVelvetMat },
    ].forEach(function (mq) {
      const mGrp = new THREE.Group();
      mGrp.position.set(mq.x, y1, mq.z);
      addPart(mGrp, kit.g.cyl1, whiteMarbleMat, 0.72, 0.16, 0.72, 0, 0.08, 0);
      addPart(mGrp, kit.g.cyl1, champagneBronzeMat, 0.08, 0.75, 0.08, 0, 0.45, 0);
      addPart(mGrp, kit.g.cone1, mq.col, 0.56, 1.02, 0.56, 0, 0.96, 0);
      addPart(mGrp, kit.g.sphere1, creamVelvetMat, 0.19, 0.22, 0.19, 0, 1.62, 0);
      mallGroup.add(mGrp);
      addCircle(sharedColliders, mq.x, mq.z, 0.42);
    });

    // Gilded Garment Racks + Handbag/Shoe Shelving Wall
    [38.4, 41.2].forEach(function (rz) {
      const rack = new THREE.Group();
      rack.position.set(101.4, y1, rz);
      addPart(rack, kit.g.box1, champagneBronzeMat, 0.55, 0.04, 1.65, 0, 0.02, 0);
      addPart(rack, kit.g.cyl1, champagneBronzeMat, 0.05, 1.45, 0.05, 0, 0.72, -0.75);
      addPart(rack, kit.g.cyl1, champagneBronzeMat, 0.05, 1.45, 0.05, 0, 0.72, 0.75);
      addPart(rack, kit.g.cyl1, champagneBronzeMat, 0.04, 1.56, 0.04, 0, 1.44, 0, Math.PI * 0.5, 0, 0);
      const coatCols = [roseVelvetMat, emeraldVelvetMat, creamVelvetMat, navyVelvetMat, crimsonVelvetMat];
      for (let hi = 0; hi < 5; hi++) {
        addPart(rack, kit.g.box1, coatCols[hi], 0.36, 0.72, 0.12, 0, 1.02, -0.56 + hi * 0.28);
      }
      mallGroup.add(rack);
      addBox(sharedColliders, 101.4, rz, 0.65, 1.7);
    });

    // Fitting Mirror Alcove & Fashion POS Counter (keeps spot ID 'shop_cashier'!)
    const fitMirror = new THREE.Group();
    fitMirror.position.set(101.5, y1, 43.45);
    addPart(fitMirror, kit.g.box1, champagneBronzeMat, 1.35, 2.2, 0.10, 0, 1.1, 0);
    addPart(fitMirror, kit.g.box1, mirrorMat, 1.18, 2.02, 0.12, 0, 1.12, -0.02);
    mallGroup.add(fitMirror);
    addBox(sharedColliders, 101.5, 43.45, 1.4, 0.3);

    const fashionPos = kit.buildCashierCounter('shop_cashier', '#4a3520', 'MAISON ROYALE');
    fashionPos.position.set(104.2, y1, 42.8);
    fashionPos.scale.set(0.86, 1, 0.86);
    mallGroup.add(fashionPos);
    tagInteractable(fashionPos, 'shop_cashier');
    addBox(sharedColliders, 104.2, 42.8, 2.0, 0.8);

    registerSpot({
      id: 'shop_cashier',
      title: 'Maison Royale Department Store (1F)',
      floor: 0,
      category: 'town',
      shortcut: true,
      x: 104.2, y: y1, z: 41.8,
      radius: 4.0,
      actions: [
        {
          id: 'buy_luxury_bag', label: 'Buy Designer Handbag & Couture Gown (₡90)', hint: '+30 Fun, +20 Poise & +5 Clout', instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 90) return actCtx.toast('Need ₡90 Crowns.');
            actCtx.game.money -= 90;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 30, composure: 20 });
            recordDispatchGossip(actCtx, 'Royal shopping spree at Galerie Royale Mall turns every head!', 5, 0);
            actCtx.toast('Luxury shopping bags secured! (+30 Fun, +5 Clout)');
          },
        },
        {
          id: 'mall_open_wardrobe', label: 'Try Outfits in Fitting Mirror (Open Wardrobe)', hint: 'Customize gown, tiara & accessories', instant: true,
          onInstant: function () { if (window.CrownSave) window.CrownSave.save(true); window.CrownMenu.go('creator'); },
        },
      ],
    });

    // 5D. East 1F: 1F Restroom (NE), Fine Jewelry Salon & Cosmetics Bar
    addWallZ(mallGroup, sharedColliders, 0, floorH, 111.4, zN, zS, 39.2, 4.4, 0.2, travertineMat);
    // 1F Restroom Enclosure (114.6..116.8, 33.9..36.2)
    addWallZ(mallGroup, sharedColliders, 0, floorH, 114.6, zN, 36.2, 35.1, 1.1, 0.18, whiteMarbleMat);
    addWallX(mallGroup, sharedColliders, 0, floorH, 36.2, 114.6, xR, null, 0, 0.18, whiteMarbleMat);
    placeToilet(mallGroup, sharedColliders, { id: 'mall_toilet_1f', title: '1F Mall Marble Restroom', floor: 0, rustic: false, x: 116.1, y: y1, z: 34.6, yaw: -Math.PI * 0.5 });
    placeVanitySink(mallGroup, sharedColliders, { id: 'mall_sink_1f', title: '1F Mall Vanity Sink', floor: 0, rustic: false, x: 115.6, y: y1, z: 35.75, yaw: Math.PI });

    // Lumière Fine Jewelry & Watch Salon (111.8..116.4, z = 36.6..39.6)
    [
      { x: 112.9, z: 37.6, gemMat: goldMat },
      { x: 115.2, z: 37.6, gemMat: neonCyanMat },
      { x: 114.2, z: 39.2, gemMat: roseVelvetMat },
    ].forEach(function (jv) {
      const vit = new THREE.Group();
      vit.position.set(jv.x, y1, jv.z);
      addPart(vit, kit.g.box1, whiteMarbleMat, 1.25, 0.88, 0.72, 0, 0.44, 0);
      addPart(vit, kit.g.box1, vitrineGlassMat, 1.16, 0.52, 0.64, 0, 1.14, 0);
      addPart(vit, kit.g.box1, champagneBronzeMat, 1.22, 0.04, 0.68, 0, 1.41, 0);
      addPart(vit, kit.g.torus1, jv.gemMat, 0.16, 0.16, 0.16, -0.25, 0.98, 0, Math.PI * 0.3, 0, 0);
      addPart(vit, kit.g.octa1 || kit.g.sphere1, goldMat, 0.18, 0.18, 0.18, 0.25, 1.02, 0);
      mallGroup.add(vit);
      tagInteractable(vit, 'mall_jewelry');
      addBox(sharedColliders, jv.x, jv.z, 1.3, 0.8);
    });
    registerSpot({
      id: 'mall_jewelry',
      title: 'Lumière Fine Jewelry & Watch Salon (1F)',
      floor: 0,
      category: 'town',
      x: 114.0, y: y1, z: 38.4,
      radius: 3.4,
      actions: [{
        id: 'buy_mall_tiara', label: 'Purchase Diamond Necklace & Swiss Watch (₡160)', hint: '+35 Poise, +24 Fun & +7 Crown Clout', instant: true,
        onInstant: function (actCtx) {
          if ((actCtx.game.money || 0) < 160) return actCtx.toast('Need ₡160 Crowns.');
          actCtx.game.money -= 160;
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 35, fun: 24 });
          recordDispatchGossip(actCtx, 'Sparkling haute joaillerie acquired at Lumière inside Galerie Royale!', 7, 0);
          actCtx.toast('Diamond & Swiss watch boxed in velvet! (+35 Poise, +7 Clout)');
        },
      }],
    });

    // Aura Cosmetics, Skincare & Fragrance Bar (111.8..116.4, z = 40.4..43.8)
    const fragTable = new THREE.Group();
    fragTable.position.set(113.2, y1, 41.6);
    addPart(fragTable, kit.g.cyl1, whiteMarbleMat, 1.25, 0.84, 1.25, 0, 0.42, 0);
    addPart(fragTable, kit.g.cyl1, goldMat, 0.85, 0.18, 0.85, 0, 0.92, 0);
    [[-0.22, -0.18], [0.22, -0.18], [-0.22, 0.18], [0.22, 0.18], [0, 0]].forEach(function (bp, bi) {
      addPart(fragTable, kit.g.cyl1, bi % 2 === 0 ? roseVelvetMat : goldMat, 0.11, 0.24, 0.11, bp[0], 1.12, bp[1]);
    });
    mallGroup.add(fragTable);
    tagInteractable(fragTable, 'mall_cosmetics');
    addCircle(sharedColliders, 113.2, 41.6, 0.7);

    if (typeof kit.buildDressingVanity === 'function') {
      const cosVan = kit.buildDressingVanity('mall_cosmetics', 'rose');
      cosVan.position.set(115.6, y1, 42.2);
      cosVan.rotation.y = -Math.PI * 0.5;
      mallGroup.add(cosVan);
      tagInteractable(cosVan, 'mall_cosmetics');
      addBox(sharedColliders, 115.6, 42.2, 0.8, 1.5);
    }
    registerSpot({
      id: 'mall_cosmetics',
      title: 'Aura Cosmetics & Fragrance Bar (1F)',
      floor: 0,
      category: 'town',
      x: 114.2, y: y1, z: 42.0,
      radius: 3.4,
      actions: [{
        id: 'buy_perfume', label: 'Sample Rose Oud Perfume & Lipstick Bar (₡45)', hint: '+22 Poise, +18 Hygiene & +14 Fun', instant: true,
        onInstant: function (actCtx) {
          if ((actCtx.game.money || 0) < 45) return actCtx.toast('Need ₡45 Crowns.');
          actCtx.game.money -= 45;
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 22, hygiene: 18, fun: 14 });
          actCtx.toast('Signature rosewater perfume misted! (+22 Poise, +18 Bath)');
        },
      }],
    });

    // -----------------------------------------------------------
    // 6. 2F INTERIOR: GOURMET SUPERMARKET, BOOKSTORE CAFE, KIOSK & 2F RESTROOM
    // -----------------------------------------------------------
    // 6A. West 2F: Le Marché Gourmet Supermarket & Pharmacy (x = 96.4..104.8, z = 34.1..43.9)
    // Refrigerated Beverage & Produce Coolers along West wall (x = 96.8)
    [36.4, 38.8, 41.2].forEach(function (czItem) {
      const cl = kit.buildBeverageCooler();
      cl.position.set(96.95, y2, czItem);
      cl.rotation.y = Math.PI * 0.5;
      mall2Grp.add(cl);
      tagInteractable(cl, 'mall_supermarket');
      addUpperColliderBox(f2Colliders, 96.95, czItem, 0.85, 1.35);
    });

    // Instanced colorful grocery jars/bottles on 2 stocked supermarket aisles (x = 99.6 & x = 101.6)
    const grocMats = [neonGreenMat, roseVelvetMat, goldMat, neonCyanMat];
    const grocItemGeo = keepGeo(new THREE.CylinderGeometry(0.08, 0.08, 0.24, 6));
    const grocItems = new THREE.InstancedMesh(grocItemGeo, keepMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 })), 32);
    const gCol = new THREE.Color();
    let gIdx = 0;
    [99.6, 101.6].forEach(function (ax) {
      addPart(mall2Grp, kit.g.box1, marketTileMat, 0.55, 1.75, 2.8, ax, y2 + 0.88, 39.2);
      addUpperColliderBox(f2Colliders, ax, 39.2, 0.65, 2.9);
      for (let r = 0; r < 2; r++) {
        for (let k = 0; k < 8; k++) {
          sDum.position.set(ax + (r === 0 ? -0.18 : 0.18), y2 + 0.65 + (k % 2) * 0.52, 38.0 + k * 0.34);
          sDum.rotation.set(0, 0, 0);
          sDum.scale.set(1, 1, 1);
          sDum.updateMatrix();
          grocItems.setMatrixAt(gIdx, sDum.matrix);
          gCol.setHex([0xd94848, 0x3ba86b, 0xf2c94c, 0x4b93d6][gIdx % 4]);
          grocItems.setColorAt(gIdx, gCol);
          gIdx++;
        }
      }
    });
    if (grocItems.instanceColor) grocItems.instanceColor.needsUpdate = true;
    grocItems.computeBoundingBox();
    grocItems.computeBoundingSphere();
    mall2Grp.add(grocItems);

    // Chrome Shopping Carts filled with fresh produce + Pharmacy Counter stocked with bottles & boxes
    [98.4, 99.1].forEach(function (cxCart) {
      const cart = new THREE.Group();
      cart.position.set(cxCart, y2, 42.6);
      addPart(cart, kit.g.box1, darkSteelMat, 0.48, 0.45, 0.68, 0, 0.58, 0);
      addPart(cart, kit.g.cyl1, champagneBronzeMat, 0.04, 0.5, 0.04, 0, 0.72, 0.36);
      addPart(cart, kit.g.sphere1, emeraldVelvetMat, 0.16, 0.14, 0.16, -0.10, 0.84, -0.12);
      addPart(cart, kit.g.sphere1, crimsonVelvetMat, 0.15, 0.14, 0.15, 0.11, 0.84, 0.08);
      addPart(cart, kit.g.box1, goldMat, 0.18, 0.16, 0.24, -0.02, 0.86, 0.15);
      mall2Grp.add(cart);
      addUpperColliderBox(f2Colliders, cxCart, 42.6, 0.55, 0.75);
    });
    const pharmDesk = kit.buildCashierCounter('mall_supermarket', '#25523b', 'PHARMACY · POS');
    pharmDesk.position.set(103.8, y2, 42.8);
    pharmDesk.scale.set(0.86, 1, 0.86);
    mall2Grp.add(pharmDesk);
    tagInteractable(pharmDesk, 'mall_supermarket');
    addUpperColliderBox(f2Colliders, 103.8, 42.8, 2.0, 0.8);
    // Pharmacy wellness jars & pastel supplement boxes on pharmDesk counter
    [103.2, 103.55, 104.1, 104.4].forEach(function (px, pi) {
      addPart(mall2Grp, pi % 2 === 0 ? kit.g.cyl1 : kit.g.box1, grocMats[pi % 4], 0.14, 0.20, 0.14, px, y2 + 1.06, 42.78);
    });

    registerSpot({
      id: 'mall_supermarket',
      title: 'Le Marché Gourmet Supermarket & Pharmacy (2F)',
      floor: 2,
      category: 'town',
      x: 103.4, y: y2, z: 41.6,
      radius: 4.2,
      actions: [
        {
          id: 'mall_buy_groceries', label: 'Fill Cart with Artisan Produce & Treats (₡40)', hint: '+55 Food & +12 Fun', instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 40) return actCtx.toast('Need ₡40 Crowns.');
            actCtx.game.money -= 40;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hunger: 55, fun: 12 });
            actCtx.toast('Fresh fruit, gelato & pantry hamper checked out! (+55 Food)');
          },
        },
        {
          id: 'mall_buy_vitamins', label: 'Pick Up Pharmacy Wellness Tonic (₡25)', hint: '+30 Energy & +25 Hygiene', instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 25) return actCtx.toast('Need ₡25 Crowns.');
            actCtx.game.money -= 25;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 30, hygiene: 25 });
            actCtx.toast('Botanical wellness elixir refreshed you! (+30 Energy, +25 Hygiene)');
          },
        },
      ],
    });

    // 6B. South 2F Atrium Gallery: Artisan Macaron & Florist Kiosk (108.6, 43.15)
    const kiosk2F = new THREE.Group();
    kiosk2F.position.set(108.6, y2, 43.15);
    addPart(kiosk2F, kit.g.box1, creamVelvetMat, 2.2, 0.92, 0.72, 0, 0.46, 0);
    addPart(kiosk2F, kit.g.box1, vitrineGlassMat, 1.0, 0.56, 0.56, -0.45, 1.20, 0);
    // Pastel macaron gift boxes inside vitrine & ribboned bouquets
    addPart(kiosk2F, kit.g.box1, roseVelvetMat, 0.24, 0.14, 0.22, -0.62, 1.02, 0.05);
    addPart(kiosk2F, kit.g.box1, neonCyanMat, 0.24, 0.14, 0.22, -0.32, 1.02, -0.05);
    addPart(kiosk2F, kit.g.box1, goldMat, 0.22, 0.12, 0.20, -0.46, 1.16, 0);
    addPart(kiosk2F, kit.g.cyl1, roseVelvetMat, 0.38, 0.42, 0.38, 0.62, 1.14, 0);
    addPart(kiosk2F, kit.g.sphere1, roseVelvetMat, 0.32, 0.28, 0.32, 0.62, 1.46, 0);
    addPart(kiosk2F, kit.g.box1, champagneBronzeMat, 2.3, 0.08, 0.78, 0, 0.94, 0);
    mall2Grp.add(kiosk2F);
    tagInteractable(kiosk2F, 'mall_kiosk');
    addUpperColliderBox(f2Colliders, 108.6, 43.15, 2.3, 0.78);

    registerSpot({
      id: 'mall_kiosk',
      title: 'Pop-Up Macaron & Florist Kiosk (2F)',
      floor: 2,
      category: 'town',
      x: 108.6, y: y2, z: 42.0,
      radius: 3.0,
      actions: [{
        id: 'mall_buy_macarons', label: 'Buy Pastel Macaron Plate & Floral Tea (₡22)', hint: 'Carry real 3D pastry tray · Sit anywhere to eat (+36 Food, +18 Fun)', instant: true,
        onInstant: function (actCtx) {
          if (actCtx.orderFood) {
            actCtx.orderFood({
              id: 'mall_macaron_tray',
              name: 'Pistachio & Rose Macaron Plate',
              cost: 22,
              nutrition: 36,
              fun: 18,
              plateHex: 0xf472b6,
              drinkHex: 0xfb7185,
              mode: 'pastry',
            }, actCtx);
          }
        },
      }],
    });

    // 6C. East 2F: Librairie Bookstore, Reading Café & 2F Restroom
    addUpperWallZ(mall2Grp, f2Colliders, y2, floorH, 114.6, zN, 36.2, 35.1, 1.1, 0.18, whiteMarbleMat);
    addUpperWallX(mall2Grp, f2Colliders, y2, floorH, 36.2, 114.6, xR, null, 0, 0.18, whiteMarbleMat);
    placeToilet(mall2Grp, f2Colliders, { id: 'mall_toilet_2f', title: '2F Mall Restroom', floor: 2, rustic: false, x: 116.1, y: y2, z: 34.6, yaw: -Math.PI * 0.5 });
    placeVanitySink(mall2Grp, f2Colliders, { id: 'mall_sink_2f', title: '2F Mall Vanity Sink', floor: 2, rustic: false, x: 115.6, y: y2, z: 35.75, yaw: Math.PI });

    // Walnut Bookshelves along East Wall (x = 116.1, z = 37.6, 39.8, 42.0)
    [37.6, 39.8, 42.0].forEach(function (bz) {
      const sh = kit.buildBookshelf('mall_bookstore', false);
      sh.position.set(116.1, y2, bz);
      sh.rotation.y = -Math.PI * 0.5;
      mall2Grp.add(sh);
      tagInteractable(sh, 'mall_bookstore');
      addUpperColliderBox(f2Colliders, 116.1, bz, 0.55, 1.7);
    });
    // Reading Armchair, Side Table with Novels & Espresso Café Counter
    const readChair = kit.buildArmchair({ tone: 'emerald' });
    readChair.position.set(113.0, y2, 38.6);
    readChair.rotation.y = Math.PI * 0.5;
    mall2Grp.add(readChair);
    tagInteractable(readChair, 'mall_bookstore');
    addUpperColliderBox(f2Colliders, 113.0, 38.6, 0.9, 0.9);

    const readSideTbl = new THREE.Group();
    readSideTbl.position.set(113.0, y2, 37.5);
    addPart(readSideTbl, kit.g.cyl1, warmOakMat, 0.56, 0.06, 0.56, 0, 0.54, 0);
    addPart(readSideTbl, kit.g.cyl1, champagneBronzeMat, 0.08, 0.52, 0.08, 0, 0.26, 0);
    addPart(readSideTbl, kit.g.box1, crimsonVelvetMat, 0.24, 0.05, 0.18, -0.06, 0.595, 0);
    addPart(readSideTbl, kit.g.box1, navyVelvetMat, 0.20, 0.04, 0.16, -0.04, 0.64, 0.02);
    addPart(readSideTbl, kit.g.cyl1, creamVelvetMat, 0.09, 0.10, 0.09, 0.16, 0.62, -0.06);
    mall2Grp.add(readSideTbl);
    addUpperColliderBox(f2Colliders, 113.0, 37.5, 0.62, 0.62);

    const bookCafe = kit.buildCashierCounter('mall_bookstore', '#4d3222', 'LIBRAIRIE CAFÉ');
    bookCafe.position.set(113.6, y2, 42.7);
    bookCafe.scale.set(0.84, 1, 0.84);
    mall2Grp.add(bookCafe);
    tagInteractable(bookCafe, 'mall_bookstore');
    addUpperColliderBox(f2Colliders, 113.6, 42.7, 1.9, 0.8);
    // Espresso machine, pastry dome & stacked books on Librairie Café counter
    addPart(mall2Grp, kit.g.box1, darkSteelMat, 0.34, 0.36, 0.28, 113.05, y2 + 1.14, 42.68);
    addPart(mall2Grp, kit.g.cyl1, vitrineGlassMat, 0.30, 0.22, 0.30, 113.65, y2 + 1.07, 42.68);
    addPart(mall2Grp, kit.g.box1, goldMat, 0.24, 0.06, 0.18, 114.15, y2 + 0.99, 42.68);

    registerSpot({
      id: 'mall_bookstore',
      title: 'Librairie Couronne Bookstore & Café (2F)',
      floor: 2,
      category: 'town',
      x: 113.4, y: y2, z: 39.6,
      radius: 3.8,
      actions: [
        {
          id: 'mall_read_book', label: 'Browse Art Books & Sip Espresso', hint: '+18 Poise/s & +12 Fun/s', pose: 'sit_read',
          anchor: { x: 113.0, y: y2, z: 38.6, yaw: Math.PI * 0.5, rigOffsetY: -0.45, floorY: y2, exitX: 112.1, exitZ: 38.6, exitYaw: -Math.PI * 0.5 },
          rates: { composure: 18, fun: 12, energy: 6 }, statusText: 'Reading in the quiet 2F Librairie Café corner...',
        },
        {
          id: 'mall_buy_stationery', label: 'Buy Fountain Pen, Novels & Iced Latte (₡32)', hint: 'Receive carried Iced Latte +22 Poise', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood && actCtx.orderFood({
              id: 'mall_book_latte',
              name: 'Iced Oat Latte & Hardcover Novel',
              cost: 32,
              nutrition: 26,
              fun: 16,
              drinkHex: 0xb45309,
              mode: 'drink',
            }, actCtx)) {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 22 });
            }
          },
        },
      ],
    });

    // -----------------------------------------------------------
    // 7. 3F INTERIOR: AETHER TECH FLAGSHIP, SPORT/ATHLEISURE, BEAUTY SALON & TOY KIOSK
    // -----------------------------------------------------------
    // 7A. West 3F: Aether Electronics & Tech Flagship (x = 96.4..105.0, z = 34.1..43.9)
    // Giant Feature Screen on West Wall
    addPart(mall3Grp, kit.g.box1, darkSteelMat, 0.14, 2.2, 4.4, 96.48, y3 + 1.85, 39.2);
    addPart(mall3Grp, kit.g.box1, techScreenMat, 0.16, 1.98, 4.18, 96.51, y3 + 1.85, 39.2);

    // 3 Blond-Oak Display Tables with Glowing Laptops, Tablets & Phones
    [
      { x: 99.0, z: 38.0 },
      { x: 99.0, z: 41.4 },
      { x: 102.6, z: 41.4 },
    ].forEach(function (tt) {
      const tbl = new THREE.Group();
      tbl.position.set(tt.x, y3, tt.z);
      addPart(tbl, kit.g.box1, warmOakMat, 1.75, 0.08, 0.92, 0, 0.86, 0);
      addPart(tbl, kit.g.box1, warmOakMat, 0.08, 0.84, 0.82, -0.78, 0.42, 0);
      addPart(tbl, kit.g.box1, warmOakMat, 0.08, 0.84, 0.82, 0.78, 0.42, 0);
      // Open silver laptop + glowing screen + 2 sleek phones/tablets
      addPart(tbl, kit.g.box1, darkSteelMat, 0.38, 0.03, 0.28, -0.45, 0.92, 0);
      addPart(tbl, kit.g.box1, techScreenMat, 0.38, 0.26, 0.02, -0.45, 1.05, -0.13, -0.22, 0, 0);
      addPart(tbl, kit.g.box1, neonCyanMat, 0.22, 0.02, 0.30, 0.12, 0.91, 0);
      addPart(tbl, kit.g.box1, neonPinkMat, 0.12, 0.02, 0.20, 0.55, 0.91, 0.05);
      mall3Grp.add(tbl);
      tagInteractable(tbl, 'mall_tech');
      addUpperColliderBox(f3Colliders, tt.x, tt.z, 1.82, 1.0);
    });

    // Tech Genius Bar at NW corner (99.2, 35.0) + stocked product boxes & headphones
    const techBar = kit.buildCashierCounter('mall_tech', '#1f2937', 'AETHER GENIUS BAR');
    techBar.position.set(99.2, y3, 35.0);
    techBar.scale.set(0.86, 1, 0.86);
    mall3Grp.add(techBar);
    tagInteractable(techBar, 'mall_tech');
    addUpperColliderBox(f3Colliders, 99.2, 35.0, 2.0, 0.8);
    // Boxed Aether Pro gadgets & studio headphones across Genius Bar & Tech displays
    [98.6, 99.15, 99.7].forEach(function (tx, ti) {
      addPart(mall3Grp, kit.g.box1, ti === 1 ? neonCyanMat : creamVelvetMat, 0.24, 0.08, 0.20, tx, y3 + 1.00, 35.0);
    });
    const hpArch = new THREE.Mesh(keepGeo(new THREE.TorusGeometry(0.11, 0.025, 8, 12, Math.PI)), darkSteelMat);
    hpArch.position.set(102.35, y3 + 1.00, 41.35);
    mall3Grp.add(hpArch);

    registerSpot({
      id: 'mall_tech',
      title: 'Aether Electronics & Tech Flagship (3F)',
      floor: 3,
      category: 'town',
      shortcut: true,
      x: 100.6, y: y3, z: 39.6,
      radius: 4.5,
      actions: [
        {
          id: 'mall_buy_phone', label: 'Buy Aether Pro Smartphone & Headphones (₡140)', hint: '+34 Fun, +16 Poise & +4 Clout', instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 140) return actCtx.toast('Need ₡140 Crowns.');
            actCtx.game.money -= 140;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 34, composure: 16 });
            recordDispatchGossip(actCtx, 'Royal Princess unboxed the newest Aether Pro at 3F Tech Flagship!', 4, 0);
            actCtx.toast('New Aether Pro smartphone & studio audio! (+34 Fun, +4 Clout)');
          },
        },
        {
          id: 'mall_demo_tech', label: 'Test Spatial Audio & Studio Displays', hint: '+16 Fun/s & +8 Poise/s', pose: 'work_station',
          anchor: { x: 99.0, y: y3, z: 39.0, yaw: Math.PI, floorY: y3, exitX: 100.4, exitZ: 39.4, exitYaw: 0 },
          rates: { fun: 16, composure: 8 }, statusText: 'Trying the newest gadgets at Aether Tech Store...',
        },
      ],
    });

    // 7B. South 3F Bridge: Toy, Plush & Royal Souvenir Kiosk (108.6, 43.15)
    const toyKiosk = new THREE.Group();
    toyKiosk.position.set(108.6, y3, 43.15);
    addPart(toyKiosk, kit.g.box1, warmOakMat, 2.2, 0.88, 0.72, 0, 0.44, 0);
    addPart(toyKiosk, kit.g.sphere1, goldMat, 0.28, 0.34, 0.28, -0.62, 1.08, 0);
    addPart(toyKiosk, kit.g.box1, roseVelvetMat, 0.34, 0.30, 0.34, 0, 1.04, 0);
    addPart(toyKiosk, kit.g.box1, neonCyanMat, 0.32, 0.28, 0.32, 0.62, 1.03, 0);
    mall3Grp.add(toyKiosk);
    tagInteractable(toyKiosk, 'mall_toys');
    addUpperColliderBox(f3Colliders, 108.6, 43.15, 2.25, 0.78);

    registerSpot({
      id: 'mall_toys',
      title: 'Royal Toy & Plush Gift Boutique (3F)',
      floor: 3,
      category: 'town',
      x: 108.6, y: y3, z: 42.0,
      radius: 3.0,
      actions: [{
        id: 'mall_buy_plush', label: 'Buy Crown Teddy Bear & Gift Set (₡28)', hint: '+28 Fun & +8 Poise', instant: true,
        onInstant: function (actCtx) {
          if ((actCtx.game.money || 0) < 28) return actCtx.toast('Need ₡28 Crowns.');
          actCtx.game.money -= 28;
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 28, composure: 8 });
          actCtx.toast('Wrapped a velvet plush bear & royal gift box! (+28 Fun)');
        },
      }],
    });

    // 7C. East 3F North: Atelier Sport & Athleisure (x = 111.5..116.6, z = 34.1..38.8)
    addPart(mall3Grp, kit.g.box1, darkSteelMat, 0.14, 2.4, 3.6, 116.45, y3 + 1.35, 36.2);
    const shoeInst = new THREE.InstancedMesh(kit.g.box1, keepMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 })), 12);
    const shCol = new THREE.Color();
    for (let si = 0; si < 12; si++) {
      const row = Math.floor(si / 4);
      const col = si % 4;
      sDum.position.set(116.22, y3 + 0.72 + row * 0.56, 35.0 + col * 0.78);
      sDum.rotation.set(0, 0, 0);
      sDum.scale.set(0.28, 0.14, 0.18);
      sDum.updateMatrix();
      shoeInst.setMatrixAt(si, sDum.matrix);
      shCol.setHex([0xffffff, 0xff5e7e, 0x38bdf8, 0xfacc15][si % 4]);
      shoeInst.setColorAt(si, shCol);
    }
    if (shoeInst.instanceColor) shoeInst.instanceColor.needsUpdate = true;
    shoeInst.computeBoundingBox();
    shoeInst.computeBoundingSphere();
    mall3Grp.add(shoeInst);

    const sportBench = new THREE.Group();
    sportBench.position.set(113.6, y3, 36.4);
    addPart(sportBench, kit.g.box1, warmOakMat, 1.4, 0.44, 0.65, 0, 0.22, 0);
    addPart(sportBench, kit.g.cyl1, emeraldVelvetMat, 0.18, 0.8, 0.18, -0.45, 0.46, 0, 0, 0, Math.PI * 0.5);
    // Sneaker boxes & hydration bottle on sport bench
    addPart(sportBench, kit.g.box1, neonPinkMat, 0.34, 0.14, 0.24, 0.32, 0.51, 0);
    addPart(sportBench, kit.g.box1, neonCyanMat, 0.32, 0.14, 0.22, 0.34, 0.65, 0);
    addPart(sportBench, kit.g.cyl1, champagneBronzeMat, 0.08, 0.22, 0.08, -0.05, 0.55, 0.14);
    mall3Grp.add(sportBench);
    tagInteractable(sportBench, 'mall_sports');
    addUpperColliderBox(f3Colliders, 113.6, 36.4, 1.5, 0.75);

    registerSpot({
      id: 'mall_sports',
      title: 'Atelier Sport & Sneaker Wall (3F)',
      floor: 3,
      category: 'town',
      x: 114.2, y: y3, z: 37.4,
      radius: 3.4,
      actions: [{
        id: 'mall_buy_sneakers', label: 'Buy Limited-Edition Riviera Sneakers & Athleisure (₡75)', hint: '+28 Fun & +14 Energy', instant: true,
        onInstant: function (actCtx) {
          if ((actCtx.game.money || 0) < 75) return actCtx.toast('Need ₡75 Crowns.');
          actCtx.game.money -= 75;
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 28, energy: 14, composure: 8 });
          actCtx.toast('Laced up fresh limited-edition sneakers! (+28 Fun, +14 Energy)');
        },
      }],
    });

    // 7D. East 3F South: Lumina Hair, Nail & Beauty Salon (x = 111.5..116.6, z = 39.2..43.9)
    addUpperWallX(mall3Grp, f3Colliders, y3, floorH, 39.0, 112.8, xR, null, 0, 0.18, travertineMat);
    [40.4, 42.6].forEach(function (sz) {
      if (typeof kit.buildDressingVanity === 'function') {
        const sv = kit.buildDressingVanity('mall_salon', 'rose');
        sv.position.set(115.6, y3, sz);
        sv.rotation.y = -Math.PI * 0.5;
        mall3Grp.add(sv);
        tagInteractable(sv, 'mall_salon');
        addUpperColliderBox(f3Colliders, 115.6, sz, 0.8, 1.45);
      }
    });
    const nailBar = new THREE.Group();
    nailBar.position.set(112.8, y3, 42.4);
    addPart(nailBar, kit.g.box1, whiteMarbleMat, 1.45, 0.82, 0.65, 0, 0.41, 0);
    addPart(nailBar, kit.g.cyl1, champagneBronzeMat, 0.36, 0.46, 0.36, 0, 0.23, -0.62);
    // Nail polish pots, botanical serums & folded spa towels on nailBar
    [roseVelvetMat, neonPinkMat, goldMat, creamVelvetMat].forEach(function (pm, pi) {
      addPart(nailBar, kit.g.cyl1, pm, 0.07, 0.12, 0.07, -0.45 + pi * 0.16, 0.88, -0.10);
    });
    addPart(nailBar, kit.g.box1, roseVelvetMat, 0.34, 0.10, 0.28, 0.42, 0.87, 0.06);
    addPart(nailBar, kit.g.box1, creamVelvetMat, 0.32, 0.08, 0.26, 0.42, 0.96, 0.06);
    mall3Grp.add(nailBar);
    tagInteractable(nailBar, 'mall_salon');
    addUpperColliderBox(f3Colliders, 112.8, 42.4, 1.5, 0.85);

    registerSpot({
      id: 'mall_salon',
      title: 'Lumina Hair, Nail & Beauty Salon (3F)',
      floor: 3,
      category: 'town',
      x: 114.2, y: y3, z: 41.6,
      radius: 3.6,
      actions: [
        {
          id: 'mall_salon_glam', label: 'Get Blowout & Gel Manicure in Salon Chair (₡50)', hint: '+36 Hygiene, +30 Poise & +18 Fun', instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 50) return actCtx.toast('Need ₡50 Crowns.');
            actCtx.game.money -= 50;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hygiene: 36, composure: 30, fun: 18 });
            recordDispatchGossip(actCtx, 'Fresh gloss blowout spotted leaving Lumina Salon at Galerie Royale!', 4, 0);
            actCtx.toast('Salon blowout & French manicure complete! (+36 Bath, +30 Poise)');
          },
        },
        {
          id: 'mall_salon_sit', label: 'Relax in Salon Styling Chair', hint: '+18 Poise/s & +14 Hygiene/s', pose: 'sit',
          anchor: { x: 114.6, y: y3, z: 40.4, yaw: Math.PI * 0.5, rigOffsetY: -0.46, floorY: y3, exitX: 113.5, exitZ: 40.4, exitYaw: -Math.PI * 0.5 },
          rates: { composure: 18, hygiene: 14, fun: 12 }, statusText: 'Getting pampered at Lumina Mall Beauty Salon...',
        },
      ],
    });

    // -----------------------------------------------------------
    // 8. 4F INTERIOR: GOURMET FOOD COURT, BOUTIQUE CINEMA, ARCADE & 4F RESTROOM
    // -----------------------------------------------------------
    // 8A. West 4F: Le Grand Gourmet Food Court (x = 96.4..105.6, z = 34.1..43.9)
    // Continuous Culinary Counter & Menu Board along West Wall (x = 96.9)
    addPart(mall4Grp, kit.g.box1, darkSteelMat, 0.95, 1.02, 7.2, 97.0, y4 + 0.51, 38.8);
    addPart(mall4Grp, kit.g.box1, whiteMarbleMat, 1.02, 0.08, 7.28, 97.0, y4 + 1.04, 38.8);
    addPart(mall4Grp, kit.g.box1, foodMenuMat, 0.14, 1.35, 5.2, 96.52, y4 + 2.45, 38.8);
    // Illuminated Glass Food Display Sneeze-Guard + Warm Serving Trays
    addPart(mall4Grp, kit.g.box1, vitrineGlassMat, 0.55, 0.52, 6.4, 97.2, y4 + 1.34, 38.8);
    [36.2, 37.9, 39.6, 41.3].forEach(function (fz, fi) {
      const trayCols = [crimsonVelvetMat, goldMat, roseVelvetMat, neonCyanMat];
      addPart(mall4Grp, kit.g.box1, trayCols[fi], 0.42, 0.14, 0.65, 97.1, y4 + 1.16, fz);
    });
    addUpperColliderBox(f4Colliders, 96.9, 38.8, 1.35, 7.3);

    // 3 Food Court Dining Booth / Bistro Tables (100.6, 37.8 | 100.6, 41.4 | 103.6, 41.4)
    const fcSeatDefs = [
      { tx: 100.4, tz: 38.2 },
      { tx: 100.4, tz: 41.4 },
      { tx: 103.4, tz: 41.4 },
    ];
    const fcChairMatrices = [];
    const fcChairSeatMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xb87544, roughness: 0.58 }));
    fcSeatDefs.forEach(function (ft) {
      addPart(mall4Grp, kit.g.cyl1, whiteMarbleMat, 1.15, 0.08, 1.15, ft.tx, y4 + 0.76, ft.tz);
      addPart(mall4Grp, kit.g.cyl1, darkSteelMat, 0.14, 0.74, 0.14, ft.tx, y4 + 0.37, ft.tz);
      addUpperColliderBox(f4Colliders, ft.tx, ft.tz, 1.25, 1.25);
      [-0.78, 0.78].forEach(function (dx) {
        sDum.position.set(ft.tx + dx, y4 + 0.44, ft.tz);
        sDum.rotation.set(0, 0, 0);
        sDum.scale.set(0.44, 0.48, 0.44);
        sDum.updateMatrix();
        fcChairMatrices.push(sDum.matrix.clone());
      });
    });
    if (fcChairMatrices.length) {
      const fcChairs = new THREE.InstancedMesh(kit.g.box1, fcChairSeatMat, fcChairMatrices.length);
      for (let i = 0; i < fcChairMatrices.length; i++) fcChairs.setMatrixAt(i, fcChairMatrices[i]);
      fcChairs.computeBoundingBox();
      fcChairs.computeBoundingSphere();
      mall4Grp.add(fcChairs);
    }
    // Batched gourmet trays, ramen/burger bowls & boba cups on all 3 Food Court tables
    (function stockFoodCourt() {
      const fcColMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.42 }));
      const fcTrays = new THREE.InstancedMesh(kit.g.box1, fcColMat, 6);
      const fcBowls = new THREE.InstancedMesh(kit.g.cyl1, fcColMat, 6);
      const fcBoba = new THREE.InstancedMesh(kit.g.cyl1, fcColMat, 6);
      const fCol = new THREE.Color();
      fcSeatDefs.forEach(function (ft, ti) {
        [-0.28, 0.28].forEach(function (dx, si) {
          const idx = ti * 2 + si;
          sDum.position.set(ft.tx + dx, y4 + 0.81, ft.tz);
          sDum.rotation.set(0, 0, 0);
          sDum.scale.set(0.32, 0.025, 0.24);
          sDum.updateMatrix();
          fcTrays.setMatrixAt(idx, sDum.matrix);
          fCol.setHex(si === 0 ? 0x22262e : 0x8b1e35);
          fcTrays.setColorAt(idx, fCol);

          sDum.position.set(ft.tx + dx - 0.04, y4 + 0.85, ft.tz);
          sDum.rotation.set(0, 0, 0);
          sDum.scale.set(0.16, 0.07, 0.16);
          sDum.updateMatrix();
          fcBowls.setMatrixAt(idx, sDum.matrix);
          fCol.setHex([0xf2b857, 0xfff8ef, 0xe86b52][ti % 3]);
          fcBowls.setColorAt(idx, fCol);

          sDum.position.set(ft.tx + dx + 0.09, y4 + 0.89, ft.tz + 0.06);
          sDum.rotation.set(0, 0, 0);
          sDum.scale.set(0.065, 0.14, 0.065);
          sDum.updateMatrix();
          fcBoba.setMatrixAt(idx, sDum.matrix);
          fCol.setHex([0xf79be0, 0x7ce7ff, 0xd4a373][(ti + si) % 3]);
          fcBoba.setColorAt(idx, fCol);
        });
      });
      [fcTrays, fcBowls, fcBoba].forEach(function (im) {
        if (im.instanceColor) im.instanceColor.needsUpdate = true;
        im.computeBoundingBox();
        im.computeBoundingSphere();
        mall4Grp.add(im);
      });
    })();

    registerSpot({
      id: 'mall_food_court',
      title: 'Le Grand Gourmet Food Court (4F)',
      floor: 4,
      category: 'meals',
      shortcut: true,
      x: 98.6, y: y4, z: 39.2,
      radius: 4.8,
      actions: [
        {
          id: 'mall_eat_fc', label: 'Dine at 4F Food Court Table (Burgers, Ramen & Gelato)', hint: '+22 Food/s & +14 Fun/s', pose: 'eat',
          anchor: {
            x: 99.62, y: y4, z: 38.2, yaw: Math.PI * 0.5, rigOffsetY: -0.45, floorY: y4, exitX: 98.5, exitZ: 38.2, exitYaw: 0,
            partnerAnchor: { x: 101.18, y: y4, z: 38.2, yaw: -Math.PI * 0.5, rigOffsetY: -0.45 },
          },
          rates: { hunger: 22, fun: 14, energy: 6 }, statusText: 'Feasting on gourmet bowls & gelato at the 4F Food Court...',
        },
        {
          id: 'mall_order_boba', label: 'Order Smash Burger, Ramen & Boba Tray (₡28)', hint: 'Carry real 3D tray · Sit at Food Court Table to eat (+56 Food)', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood) {
              actCtx.orderFood({
                id: 'mall_fc_ramen_boba',
                name: 'Smash Burger, Ramen & Boba Tea',
                cost: 28,
                nutrition: 56,
                fun: 18,
                plateHex: 0xd97706,
                soupHex: 0xc2410c,
                drinkHex: 0xf472b6,
                mode: 'meal',
              }, actCtx);
            }
          },
        },
        {
          id: 'mall_order_boba_drink', label: 'Order Brown Sugar Boba Milk Tea Drink (₡10)', hint: 'Carry drink anywhere or sit to sip (+22 Food, +18 Fun)', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood) {
              actCtx.orderFood({
                id: 'mall_brown_sugar_boba',
                name: 'Brown Sugar Boba Milk Tea',
                cost: 10,
                nutrition: 22,
                fun: 18,
                drinkHex: 0x92400e,
                mode: 'drink',
              }, actCtx);
            }
          },
        },
      ],
    });

    // 8B. South 4F Skyview Terrace Lounge (108.6, 43.25) + Stocked Marble Coffee Table
    placeSofa(mall4Grp, f4Colliders, { id: 'mall_4f_lounge', title: '4F Atrium Skyview Sofa', floor: 4, x: 108.6, y: y4, z: 43.25, yaw: Math.PI, tone: 'champagne', w: 2.2 });
    const lounge4Tbl = new THREE.Group();
    lounge4Tbl.position.set(108.6, y4, 42.1);
    addPart(lounge4Tbl, kit.g.box1, whiteMarbleMat, 1.15, 0.06, 0.58, 0, 0.44, 0);
    addPart(lounge4Tbl, kit.g.cyl1, champagneBronzeMat, 0.08, 0.42, 0.08, -0.44, 0.21, 0);
    addPart(lounge4Tbl, kit.g.cyl1, champagneBronzeMat, 0.08, 0.42, 0.08, 0.44, 0.21, 0);
    addPart(lounge4Tbl, kit.g.box1, roseVelvetMat, 0.26, 0.04, 0.20, -0.22, 0.49, 0);
    addPart(lounge4Tbl, kit.g.cyl1, neonCyanMat, 0.07, 0.14, 0.07, 0.22, 0.54, 0);
    mall4Grp.add(lounge4Tbl);
    addUpperColliderBox(f4Colliders, 108.6, 42.1, 1.2, 0.65);

    // 8C. East 4F North: Starlight Arcade, Neon Photo Booth & 4F Restroom
    addUpperWallZ(mall4Grp, f4Colliders, y4, floorH, 114.6, zN, 36.2, 35.1, 1.1, 0.18, whiteMarbleMat);
    addUpperWallX(mall4Grp, f4Colliders, y4, floorH, 36.2, 114.6, xR, null, 0, 0.18, whiteMarbleMat);
    placeToilet(mall4Grp, f4Colliders, { id: 'mall_toilet_4f', title: '4F Food Court Restroom', floor: 4, rustic: false, x: 116.1, y: y4, z: 34.6, yaw: -Math.PI * 0.5 });
    placeVanitySink(mall4Grp, f4Colliders, { id: 'mall_sink_4f', title: '4F Food Court Vanity', floor: 4, rustic: false, x: 115.6, y: y4, z: 35.75, yaw: Math.PI });

    // 3 Retro Arcade Cabinets + Arcade Prize Showcase + Neon Photo Booth (x = 111.8..115.8, z = 34.5..38.8)
    [
      { x: 111.9, z: 34.45, glow: neonPinkMat },
      { x: 112.75, z: 34.45, glow: neonCyanMat },
      { x: 113.6, z: 34.45, glow: neonGreenMat },
    ].forEach(function (ac) {
      const cab = new THREE.Group();
      cab.position.set(ac.x, y4, ac.z);
      addPart(cab, kit.g.box1, arcadeFloorMat, 0.66, 1.85, 0.64, 0, 0.92, 0);
      addPart(cab, kit.g.box1, ac.glow, 0.54, 0.44, 0.06, 0, 1.24, 0.32);
      addPart(cab, kit.g.box1, ac.glow, 0.58, 0.18, 0.06, 0, 1.72, 0.32);
      mall4Grp.add(cab);
      tagInteractable(cab, 'mall_arcade');
      addUpperColliderBox(f4Colliders, ac.x, ac.z, 0.7, 0.68);
    });
    // Arcade Prize Cabinet (114.4, 34.45) with plushies & gold trophy
    const prizeCab = new THREE.Group();
    prizeCab.position.set(114.25, y4, 34.45);
    addPart(prizeCab, kit.g.box1, arcadeFloorMat, 0.58, 1.65, 0.58, 0, 0.82, 0);
    addPart(prizeCab, kit.g.box1, vitrineGlassMat, 0.52, 0.82, 0.52, 0, 1.28, 0);
    addPart(prizeCab, kit.g.sphere1, roseVelvetMat, 0.16, 0.18, 0.16, -0.10, 1.08, 0);
    addPart(prizeCab, kit.g.sphere1, goldMat, 0.16, 0.22, 0.16, 0.10, 1.12, 0);
    mall4Grp.add(prizeCab);
    addUpperColliderBox(f4Colliders, 114.25, 34.45, 0.62, 0.62);

    const photoBooth = new THREE.Group();
    photoBooth.position.set(115.7, y4, 37.8);
    addPart(photoBooth, kit.g.box1, darkSteelMat, 1.35, 2.25, 1.35, 0, 1.12, 0);
    addPart(photoBooth, kit.g.box1, neonPinkMat, 1.2, 0.24, 0.08, -0.04, 2.08, -0.66);
    addPart(photoBooth, kit.g.box1, roseVelvetMat, 0.08, 1.8, 0.9, -0.68, 0.9, 0.15);
    mall4Grp.add(photoBooth);
    tagInteractable(photoBooth, 'mall_arcade');
    addUpperColliderBox(f4Colliders, 115.7, 37.8, 1.45, 1.45);

    registerSpot({
      id: 'mall_arcade',
      title: 'Starlight Arcade & Neon Photo Booth (4F)',
      floor: 4,
      category: 'town',
      x: 113.4, y: y4, z: 36.8,
      radius: 3.6,
      actions: [
        {
          id: 'mall_play_arcade', label: 'Play Arcade & Win Claw Prize (₡10)', hint: '+32 Fun/s', pose: 'work_station',
          anchor: { x: 113.1, y: y4, z: 35.5, yaw: Math.PI, floorY: y4, exitX: 113.1, exitZ: 36.6, exitYaw: 0 },
          rates: { fun: 32, energy: -1 }, statusText: 'Chasing high scores at the 4F Starlight Arcade...',
        },
        {
          id: 'mall_photo_strip', label: 'Snap Neon Photo Booth Strip (₡12)', hint: '+28 Fun & +4 Crown Dispatch Clout', instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 12) return actCtx.toast('Need ₡12 Crowns.');
            actCtx.game.money -= 12;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 28, composure: 8 });
            recordDispatchGossip(actCtx, 'Playful neon photo-booth strips snapped upstairs at Galerie Royale!', 4, 0);
            actCtx.toast('4-frame neon photo strip printed! (+28 Fun, +4 Clout)');
          },
        },
      ],
    });

    // 8D. East 4F South: Royale Boutique Cinema (x = 111.5..116.6, z = 39.2..43.9)
    addUpperWallX(mall4Grp, f4Colliders, y4, floorH, 39.1, 112.9, xR, null, 0, 0.18, cinemaFloorMat);
    const cineFloorOverlay = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(5.2, 0.04, 4.6)), cinemaFloorMat);
    cineFloorOverlay.position.set(114.1, y4 + 0.02, 41.5);
    mall4Grp.add(cineFloorOverlay);

    // Glowing Cinema Screen mounted on East Wall (x = 116.45, z = 41.5)
    addPart(mall4Grp, kit.g.box1, darkSteelMat, 0.14, 2.35, 3.8, 116.46, y4 + 1.85, 41.5);
    const mallCineScreen = addPart(mall4Grp, kit.g.box1, cinemaScreenMat, 0.16, 2.1, 3.55, 116.42, y4 + 1.85, 41.5);
    mallCineScreen.userData.noMerge = true;
    dynamicNodes.push(mallCineScreen);

    // Crimson Velvet Cinema Seats facing East (+X) + Popcorn Stand with buckets & soda cups
    [40.4, 41.5, 42.6].forEach(function (czSeat) {
      const seat = new THREE.Group();
      seat.position.set(113.5, y4, czSeat);
      addPart(seat, kit.g.box1, crimsonVelvetMat, 0.62, 0.44, 0.64, 0, 0.22, 0);
      addPart(seat, kit.g.box1, crimsonVelvetMat, 0.16, 0.72, 0.64, -0.24, 0.56, 0);
      mall4Grp.add(seat);
      tagInteractable(seat, 'mall_cinema');
      addUpperColliderBox(f4Colliders, 113.5, czSeat, 0.7, 0.7);
    });
    const popCart = new THREE.Group();
    popCart.position.set(112.1, y4, 39.9);
    addPart(popCart, kit.g.box1, crimsonVelvetMat, 0.78, 0.88, 0.56, 0, 0.44, 0);
    addPart(popCart, kit.g.box1, vitrineGlassMat, 0.66, 0.52, 0.46, 0, 1.14, 0);
    addPart(popCart, kit.g.sphere1, goldMat, 0.42, 0.22, 0.32, 0, 1.00, 0);
    addPart(popCart, kit.g.cyl1, crimsonVelvetMat, 0.12, 0.18, 0.12, -0.22, 1.58, 0.10);
    addPart(popCart, kit.g.cyl1, neonCyanMat, 0.08, 0.18, 0.08, 0.22, 1.58, -0.10);
    addPart(popCart, kit.g.box1, goldMat, 0.72, 0.10, 0.52, 0, 1.44, 0);
    mall4Grp.add(popCart);
    tagInteractable(popCart, 'mall_cinema');
    addUpperColliderBox(f4Colliders, 112.1, 39.9, 0.85, 0.65);

    registerSpot({
      id: 'mall_cinema',
      title: 'Royale Boutique Screening Cinema (4F)',
      floor: 4,
      category: 'town',
      shortcut: true,
      x: 113.2, y: y4, z: 41.5,
      radius: 3.6,
      actions: [
        {
          id: 'mall_watch_movie', label: 'Watch Premiere Film in Velvet Cinema Seat', hint: '+32 Fun/s & +10 Energy/s', pose: 'sofa',
          anchor: { x: 113.5, y: y4, z: 41.5, yaw: Math.PI * 0.5, rigOffsetY: -0.50, floorY: y4, exitX: 112.3, exitZ: 41.5, exitYaw: -Math.PI * 0.5 },
          rates: { fun: 32, energy: 10, composure: 8 }, statusText: 'Watching Sunset Over Riviera Bay in 4F Boutique Cinema...',
        },
        {
          id: 'mall_buy_popcorn', label: 'Buy Butter Caramel Popcorn & Soda Tray (₡14)', hint: 'Carry real 3D cinema tray to velvet seats (+38 Food)', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood) {
              actCtx.orderFood({
                id: 'mall_cinema_popcorn',
                name: 'Caramel Popcorn & Sparkling Soda',
                cost: 14,
                nutrition: 38,
                fun: 16,
                plateHex: 0xfacc15,
                drinkHex: 0xef4444,
                mode: 'pastry',
              }, actCtx);
            }
          },
        },
      ],
    });

    // -----------------------------------------------------------
    // 9. CUTAWAY, TOWN ZONES, DIRECTORY SHORTCUTS & NAVIGATION API
    // -----------------------------------------------------------
    walkableFloors.push({ minX: xL - 1.5, maxX: xR + 0.8, minZ: zN - 0.8, maxZ: zS + 0.8, y: y1 });

    cutaways.push({
      minX: xL - 0.8,
      maxX: xR + 0.8,
      minZ: zN - 0.8,
      maxZ: zS + 0.8,
      cx: cx,
      cz: cz,
      wallN: m1WallN,
      wallS: m1WallS,
      wallE: m1WallE,
      wallW: m1WallW,
      upperGrp: mall2Grp,
      upperWalls: w2Quads,
      floor3Grp: mall3Grp,
      floor3Walls: w3Quads,
      floor4Grp: mall4Grp,
      floor4Walls: w4Quads,
      roofGrp: mallRoofGrp,
      y2Thresh: 2.3,
      y3Thresh: 6.1,
      y4Thresh: 9.8,
    });

    townZones.push({ minX: xL - 0.6, maxX: xR + 0.6, minZ: zN - 0.6, maxZ: zS + 0.6, label: 'Galerie Royale Grand Shopping Mall' });

    const mallDir = {
      id: 'mall_directory',
      title: 'Galerie Royale Shopping Mall (4 Storeys + Valet)',
      floor: 0,
      category: 'town',
      shortcut: true,
      x: doorX, y: y1, z: zS - 1.4,
      radius: 3.0,
      isDirectoryOnly: true,
      actions: [
        {
          id: 'dir_mall_1f', label: 'Visit 1F · Atrium, Fashion, Jewelry, Cosmetics & Valet', hint: 'Main Riviera entrance & luxury salons', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(doorX, 41.2, Math.PI, y1); },
        },
        {
          id: 'dir_mall_2f', label: 'Visit 2F · Gourmet Supermarket, Bookstore Café & Kiosk', hint: 'Groceries, pharmacy, espresso & books', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(108.6, 36.4, 0, y2); },
        },
        {
          id: 'dir_mall_3f', label: 'Visit 3F · Tech Flagship, Sports, Toys & Beauty Salon', hint: 'Electronics, sneaker wall & salon', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(100.8, 39.2, -Math.PI * 0.5, y3); },
        },
        {
          id: 'dir_mall_4f', label: 'Visit 4F · Food Court, Cinema & Starlight Arcade', hint: 'Gourmet stalls, movie theater & photo booth', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(100.4, 39.4, -Math.PI * 0.5, y4); },
        },
      ],
    };
    registerSpot(mallDir);
    townDirectory.push(mallDir);

    function groundHeightAtMall(x, z, yNow) {
      if (x < xL - 1.6 || x > xR + 0.2 || z < zN - 0.6 || z > zS + 0.4) return null;
      if (x < xL) return 0.04; // Valet asphalt apron off West Street

      // Escalator 1F <-> 2F (x = 102.2 -> 107.6, z = 34.9)
      if (yNow < 5.7 && x >= escX0 - 0.35 && x <= escX1 + 0.35 && z >= escZA - 0.75 && z <= escZA + 0.75) {
        const t1 = THREE.MathUtils.clamp((x - escX0) / (escX1 - escX0), 0, 1);
        const h1 = y1 + t1 * (y2 - y1);
        if (Math.abs(yNow - h1) < 2.2) return h1;
      }
      // Escalator 2F <-> 3F (x = 107.6 -> 102.2, z = 36.15)
      if (yNow >= 2.2 && yNow < 9.5 && x >= escX0 - 0.35 && x <= escX1 + 0.35 && z >= escZB - 0.75 && z <= escZB + 0.75) {
        const t2 = THREE.MathUtils.clamp((escX1 - x) / (escX1 - escX0), 0, 1);
        const h2 = y2 + t2 * (y3 - y2);
        if (Math.abs(yNow - h2) < 2.2) return h2;
      }
      // Escalator 3F <-> 4F (x = 102.2 -> 107.6, z = 34.9)
      if (yNow >= 6.0 && x >= escX0 - 0.35 && x <= escX1 + 0.35 && z >= escZA - 0.75 && z <= escZA + 0.75) {
        const t3 = THREE.MathUtils.clamp((x - escX0) / (escX1 - escX0), 0, 1);
        const h3 = y3 + t3 * (y4 - y3);
        if (Math.abs(yNow - h3) < 2.2) return h3;
      }

      if (yNow >= 9.8) return y4;
      if (yNow >= 6.1) return y3;
      if (yNow >= 2.3) return y2;
      return y1;
    }

    function isOnUpperFloor(x, z, yNow) {
      return yNow >= 2.3 && x >= xL - 0.6 && x <= xR + 0.6 && z >= zN - 0.6 && z <= zS + 0.6;
    }

    function resolveBoxList(list, rx, rz, radius) {
      let x = rx;
      let z = rz;
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < list.length; i++) {
          const c = list[i];
          const cxB = THREE.MathUtils.clamp(x, c.minX, c.maxX);
          const czB = THREE.MathUtils.clamp(z, c.minZ, c.maxZ);
          const dx = x - cxB;
          const dz = z - czB;
          const dSq = dx * dx + dz * dz;
          if (dSq < radius * radius) {
            if (dSq > 0.00001) {
              const dist = Math.sqrt(dSq);
              x = cxB + (dx / dist) * radius;
              z = czB + (dz / dist) * radius;
            } else {
              const pL = x - c.minX;
              const pR = c.maxX - x;
              const pT = z - c.minZ;
              const pB = c.maxZ - z;
              const mPen = Math.min(pL, pR, pT, pB);
              if (mPen === pL) x = c.minX - radius;
              else if (mPen === pR) x = c.maxX + radius;
              else if (mPen === pT) z = c.minZ - radius;
              else z = c.maxZ + radius;
            }
          }
        }
      }
      return { x: x, z: z };
    }

    function resolveUpperCollision(nx, nz, radius, yNow) {
      if (!isOnUpperFloor(nx, nz, yNow)) return null;
      const rx = THREE.MathUtils.clamp(nx, xL + 0.42, xR - 0.42);
      const rz = THREE.MathUtils.clamp(nz, zN + 0.42, zS - 0.42);
      const list = yNow >= 9.8 ? f4Colliders : (yNow >= 6.1 ? f3Colliders : f2Colliders);
      const out = resolveBoxList(list, rx, rz, radius);
      out.x = THREE.MathUtils.clamp(out.x, xL + 0.42, xR - 0.42);
      out.z = THREE.MathUtils.clamp(out.z, zN + 0.42, zS - 0.42);
      return out;
    }

    function detectZone(pos) {
      if (pos.x < xL || pos.x > xR || pos.z < zN || pos.z > zS) return null;
      if (pos.y >= 9.8) {
        if (pos.x < 105.8) return 'Galerie Royale 4F · Gourmet Food Court';
        if (pos.z >= 39.2 && pos.x >= 111.4) return 'Galerie Royale 4F · Boutique Cinema';
        if (pos.x >= 111.4) return 'Galerie Royale 4F · Starlight Arcade & Photo Booth';
        return 'Galerie Royale 4F · Skyview Atrium Gallery';
      }
      if (pos.y >= 6.1) {
        if (pos.x < 105.2) return 'Galerie Royale 3F · Aether Tech Flagship';
        if (pos.x >= 111.4 && pos.z < 39.0) return 'Galerie Royale 3F · Atelier Sport & Athleisure';
        if (pos.x >= 111.4) return 'Galerie Royale 3F · Lumina Hair & Nail Salon';
        return 'Galerie Royale 3F · Toy & Gift Atrium Gallery';
      }
      if (pos.y >= 2.3) {
        if (pos.x < 105.2) return 'Galerie Royale 2F · Le Marché Gourmet Supermarket';
        if (pos.x >= 111.4) return 'Galerie Royale 2F · Librairie Bookstore & Café';
        return 'Galerie Royale 2F · Macaron & Florist Gallery';
      }
      if (pos.x < xGar) return 'Galerie Royale P1 · Covered Valet & EV Garage';
      if (pos.x < 105.9) return 'Galerie Royale 1F · Maison Royale Luxury Fashion';
      if (pos.x >= 111.4 && pos.z < 39.8) return 'Galerie Royale 1F · Lumière Fine Jewelry';
      if (pos.x >= 111.4) return 'Galerie Royale 1F · Aura Cosmetics & Fragrance';
      return 'Galerie Royale 1F · Grand Skylight Atrium';
    }

    function update(elapsedSec) {
      if (atriumPlume) {
        const pulse = 1.0 + Math.sin(elapsedSec * 5.2) * 0.14;
        atriumPlume.scale.set(1 + Math.sin(elapsedSec * 3.6) * 0.05, pulse, 1 + Math.cos(elapsedSec * 3.6) * 0.05);
        atriumPlume.rotation.y = elapsedSec * 1.3;
      }
      if (elevCab) {
        // Gentle scenic travel between 1F and 4F
        const cyc = (elapsedSec * 0.085) % 2;
        const frac = cyc <= 1 ? cyc : 2 - cyc;
        const smooth = frac * frac * (3 - 2 * frac);
        elevCab.position.y = y1 + 0.08 + smooth * (y4 - y1);
      }
      if (mallCineScreen && cinemaScreenMat) {
        const hueGlow = 0.25 + 0.25 * Math.sin(elapsedSec * 1.4);
        cinemaScreenMat.emissiveIntensity = 0.42 + hueGlow * 0.35;
      }
    }

    return {
      groundHeightAtMall: groundHeightAtMall,
      isOnUpperFloor: isOnUpperFloor,
      resolveUpperCollision: resolveUpperCollision,
      detectZone: detectZone,
      update: update,
      dispose: function () {
        localMats.forEach(function (m) { m.dispose(); });
        localGeos.forEach(function (g) { g.dispose(); });
        localTex.forEach(function (t) { t.dispose(); });
      },
    };
  }

  window.CrownMall = {
    build: buildGalerieRoyaleMall,
  };
})();
