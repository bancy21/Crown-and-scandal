/* Crown & Scandal 3D — Hospital Reserved/Public Parking Lots, Lower & Middle Class Housing Tiers */
(function () {
  'use strict';

  function buildEstatesAndParking(ctx) {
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
    const animatedFlames = ctx.animatedFlames || [];
    const tvScreens = ctx.tvScreens || [];
    const poolZones = ctx.poolZones || [];
    const poolFloatRings = ctx.poolFloatRings || [];

    const ivoryMat = ctx.ivoryMat;
    const marbleMat = ctx.marbleMat;
    const whiteMarbleMat = ctx.whiteMarbleMat || marbleMat;
    const parquetMat = ctx.parquetMat;
    const goldMat = ctx.goldMat;
    const glassMat = ctx.clearWindowMat || ctx.glassMat;
    const slateRoofMat = ctx.slateRoofMat;
    const waterMat = ctx.waterMat;
    const boxwoodMat = ctx.boxwoodMat;
    const sidewalkMat = ctx.sidewalkMat;
    const asphaltMat = ctx.asphaltMat;
    const terracottaMat = ctx.terracottaMat;
    const brickMat = ctx.brickMat;
    const butterWallMat = ctx.butterWallMat;
    const mintWallMat = ctx.mintWallMat;
    const skyWallMat = ctx.skyWallMat;
    const pastelPinkWall = ctx.pastelPinkWall;
    const stoneWallMat = ctx.stoneWallMat;
    const tileFloorMat = ctx.tileFloorMat;

    const addBox = ctx.addBox;
    const addCircle = ctx.addCircle;
    const addWallX = ctx.addWallX;
    const addWallZ = ctx.addWallZ;
    const buildPiercedWallX = ctx.buildPiercedWallX;
    const buildPiercedWallZ = ctx.buildPiercedWallZ;
    const placeBed = ctx.placeBed;
    const placeToilet = ctx.placeToilet;
    const placeVanitySink = ctx.placeVanitySink;
    const placeTub = ctx.placeTub;
    const placeShower = ctx.placeShower;
    const placeSofa = ctx.placeSofa;
    const placeArmchair = ctx.placeArmchair;
    const tagInteractable = ctx.tagInteractable;
    const registerSpot = ctx.registerSpot;
    const addEnterableLot = ctx.addEnterableLot;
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
      m.castShadow = sy > 1.2 && sx * sz > 0.25;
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
      const tex = makeSignTex(512, 160, function (g2, w, h) {
        g2.fillStyle = bgHex || '#1e293b';
        g2.fillRect(0, 0, w, h);
        g2.strokeStyle = accentHex || '#f59e0b';
        g2.lineWidth = 8;
        g2.strokeRect(6, 6, w - 12, h - 12);
        g2.fillStyle = fgHex || '#ffffff';
        g2.textAlign = 'center';
        g2.font = 'bold 34px Georgia, serif';
        g2.fillText(text, w * 0.5, subText ? 68 : 94);
        if (subText) {
          g2.fillStyle = accentHex || '#fcd34d';
          g2.font = 'bold 22px system-ui, sans-serif';
          g2.fillText(subText, w * 0.5, 118);
        }
      });
      return keepMat(new THREE.MeshStandardMaterial({
        map: tex,
        emissive: new THREE.Color(bgHex || '#1e293b'),
        emissiveMap: tex,
        emissiveIntensity: 0.24,
        roughness: 0.42,
      }));
    }

    // Shared multi-floor & parking registries across Residential Tiers + Mansions + Hospital Lots
    const upperFloorSlabs = [];      // { minX, maxX, minZ, maxZ, y, minY }
    const stairRamps = [];           // { minX, maxX, minZ, maxZ, axis, y0, y1, fromCoord, toCoord }
    const upperColliderFloors = [];  // { minY, maxY, minX, maxX, minZ, maxZ, colliders: [] }
    const drivableRects = [];        // [minX, maxX, minZ, maxZ]
    const parkingBays = [];          // { id, label, lotName, x, z, yaw, accessible, reserved }
    const animatedGates = [];        // { arm, ledMat, x, z, openRatio }
    const animatedWaterslides = [];  // { id, minX, maxX, minZ, maxZ, topY }
    const zoneBoxes = [];            // { minX, maxX, minZ, maxZ, label }
    const estateCatalog = [];        // Extra real estate entries for openRealEstateSheet

    function registerDrivableRect(minX, maxX, minZ, maxZ) {
      drivableRects.push([Math.min(minX, maxX), Math.max(minX, maxX), Math.min(minZ, maxZ), Math.max(minZ, maxZ)]);
    }

    function registerParkingBay(bay) {
      parkingBays.push(bay);
    }

    // Shared palettes
    const giwaDarkMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x2c303a, roughness: 0.72, metalness: 0.12 }));
    const hanokWoodMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x7c5032, roughness: 0.64 }));
    const cedarMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x9b6640, roughness: 0.62 }));
    const sageWoodMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x7a9685, roughness: 0.66 }));
    const slateSidingMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x697685, roughness: 0.7 }));
    const creamPlasterMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xf4ede1, roughness: 0.74 }));
    const darkBronzeMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x3b312a, roughness: 0.38, metalness: 0.55 }));
    const garageDoorMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xd9d2c5, roughness: 0.55, metalness: 0.14 }));
    const roadPaintWhiteMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xf5f5f5 }));
    const roadPaintYellowMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    const accessibleBlueMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.78 }));
    const evGreenMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.45, roughness: 0.35 }));
    const evBodyMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.45 }));

    const isaStencMat = keepMat(new THREE.MeshBasicMaterial({
      map: makeSignTex(128, 128, function (g2, w, h) {
        g2.fillStyle = '#1d4ed8';
        g2.fillRect(0, 0, w, h);
        g2.strokeStyle = '#ffffff';
        g2.lineWidth = 7;
        g2.strokeRect(8, 8, w - 16, h - 16);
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

    function registerStoveSpot(opts) {
      const grp = kit.buildKitchenCounter(opts.id, opts.rustic !== false);
      grp.position.set(opts.x, opts.y, opts.z);
      grp.rotation.y = opts.yaw || 0;
      townGroup.add(grp);
      tagInteractable(grp, opts.id);
      const isRot = Math.abs(Math.sin(opts.yaw || 0)) > 0.7;
      addBox(sharedColliders, opts.x, opts.z, isRot ? 0.95 : 2.8, isRot ? 2.8 : 0.95);
      const fwdX = Math.sin(opts.yaw || 0);
      const fwdZ = Math.cos(opts.yaw || 0);
      const spot = {
        id: opts.id,
        title: opts.title,
        floor: opts.floor || 0,
        category: opts.category || 'town',
        x: opts.x + fwdX * 1.15,
        y: opts.y,
        z: opts.z + fwdZ * 1.15,
        radius: 2.9,
        actions: [
          {
            id: opts.id + '_cook',
            label: 'Cook Fresh Meal in Kitchen',
            hint: '+16 Food/s & +6 Fun/s',
            pose: 'cook',
            anchor: {
              x: opts.x + fwdX * 1.05,
              y: opts.y,
              z: opts.z + fwdZ * 1.05,
              yaw: (opts.yaw || 0) + Math.PI,
              floorY: opts.y,
              exitX: opts.x + fwdX * 1.25,
              exitZ: opts.z + fwdZ * 1.25,
              exitYaw: opts.yaw || 0,
            },
            rates: { hunger: 16, fun: 6, energy: -1.0 },
            statusText: 'Cooking a hot homemade meal at ' + opts.title + '...',
          },
          {
            id: opts.id + '_serve',
            label: 'Plate Warm Dinner & Sit to Eat',
            hint: 'Carry hot 3D meal plate (+52 Food)',
            instant: true,
            onInstant: function (actCtx) {
              if (actCtx.orderFood) {
                actCtx.orderFood({
                  id: opts.id + '_plate',
                  name: opts.mealName || 'Homemade Chef Supper Plate',
                  cost: 0,
                  nutrition: 52,
                  fun: 15,
                  plateHex: 0xc2410c,
                  drinkHex: 0xf43f5e,
                  mode: 'home',
                }, actCtx);
              }
            },
          },
        ],
      };
      registerSpot(spot);
      return grp;
    }

    function registerFridgeSpot(opts) {
      const f = kit.buildFridge(opts.rustic !== false);
      f.position.set(opts.x, opts.y, opts.z);
      f.rotation.y = opts.yaw || 0;
      townGroup.add(f);
      tagInteractable(f, opts.id);
      addBox(sharedColliders, opts.x, opts.z, 0.9, 0.9);
      const fwdX = Math.sin(opts.yaw || 0);
      const fwdZ = Math.cos(opts.yaw || 0);
      registerSpot({
        id: opts.id,
        title: opts.title,
        floor: opts.floor || 0,
        category: opts.category || 'town',
        x: opts.x + fwdX * 0.95,
        y: opts.y,
        z: opts.z + fwdZ * 0.95,
        radius: 2.8,
        actions: window.CrownInteract && window.CrownInteract.buildFridgeActions
          ? window.CrownInteract.buildFridgeActions(opts.id, opts.title)
          : [],
      });
    }

    function registerTvSpot(opts) {
      const tv = kit.buildWallTVConsole(opts.modern !== false, opts.id);
      tv.position.set(opts.x, opts.y, opts.z);
      tv.rotation.y = opts.yaw || 0;
      townGroup.add(tv);
      tvScreens.push(tv);
      tagInteractable(tv, opts.id);
      const isRot = Math.abs(Math.sin(opts.yaw || 0)) > 0.7;
      addBox(sharedColliders, opts.x, opts.z, isRot ? 0.52 : 1.75, isRot ? 1.75 : 0.52);
      const fwdX = Math.sin(opts.yaw || 0);
      const fwdZ = Math.cos(opts.yaw || 0);
      registerSpot({
        id: opts.id,
        title: opts.title,
        floor: opts.floor || 0,
        category: opts.category || 'town',
        x: opts.x + fwdX * 1.4,
        y: opts.y,
        z: opts.z + fwdZ * 1.4,
        radius: 3.1,
        actions: [{
          id: opts.id + '_watch',
          label: 'Watch Movie & Relax on Lounge Sofa',
          hint: '+16 Fun/s & +5 Energy/s',
          pose: 'sofa',
          anchor: {
            x: opts.x + fwdX * 2.55,
            y: opts.y,
            z: opts.z + fwdZ * 2.55,
            yaw: (opts.yaw || 0) + Math.PI,
            rigOffsetY: -0.45,
            floorY: opts.y,
            exitX: opts.x + fwdX * 1.75,
            exitZ: opts.z + fwdZ * 1.75,
            exitYaw: (opts.yaw || 0) + Math.PI,
          },
          rates: { fun: 16, energy: 5 },
          statusText: 'Relaxing in ' + opts.title + '...',
        }],
      });
    }

    function registerStudyDesk(parent, colList, opts) {
      const desk = kit.buildWritingDesk(Boolean(opts.dark));
      desk.position.set(opts.x, opts.y, opts.z);
      desk.rotation.y = opts.yaw || 0;
      parent.add(desk);
      tagInteractable(desk, opts.id);
      const isRot = Math.abs(Math.sin(opts.yaw || 0)) > 0.7;
      addBox(colList, opts.x, opts.z, isRot ? 0.85 : 1.5, isRot ? 1.5 : 0.85);
      const fwdX = Math.sin(opts.yaw || 0);
      const fwdZ = Math.cos(opts.yaw || 0);
      registerSpot({
        id: opts.id,
        title: opts.title,
        floor: opts.floor || 0,
        category: opts.category || 'town',
        x: opts.x + fwdX * 0.9,
        y: opts.y,
        z: opts.z + fwdZ * 0.9,
        radius: 2.6,
        actions: [{
          id: opts.id + '_work',
          label: 'Work / Study at Home Desk',
          hint: '+10 Poise/s & +8 Career Skill',
          pose: 'desk',
          anchor: {
            x: opts.x + fwdX * 0.76,
            y: opts.y,
            z: opts.z + fwdZ * 0.76,
            yaw: (opts.yaw || 0) + Math.PI,
            rigOffsetY: -0.42,
            floorY: opts.y,
            exitX: opts.x + fwdX * 1.25,
            exitZ: opts.z + fwdZ * 1.25,
            exitYaw: opts.yaw || 0,
          },
          rates: { composure: 10, fun: 4 },
          statusText: 'Working cleanly at ' + opts.title + '...',
        }],
      });
    }

    function addGarageStructure(cfg) {
      const gGrp = new THREE.Group();
      const gx = cfg.x;
      const gz = cfg.z;
      const gw = cfg.w || 5.4;
      const gd = cfg.d || 6.2;
      const gh = cfg.h || 3.2;
      const wallM = cfg.wallMat || ivoryMat;
      const roofM = cfg.roofMat || slateRoofMat;
      const openFace = cfg.openFace || 'E'; // 'E', 'W', or 'S'

      addPart(gGrp, kit.g.box1, sidewalkMat, gw + 0.4, 0.08, gd + 0.4, gx, 0.04, gz);
      addPart(gGrp, kit.g.box1, asphaltMat, gw - 0.3, 0.09, gd - 0.3, gx, 0.046, gz);
      const roof = kit.buildGableRoof(gw + 0.3, gd + 0.3, 1.35, roofM, ivoryMat, { chimney: false });
      roof.position.set(gx, gh, gz);
      gGrp.add(roof);

      if (openFace !== 'N') { addWallX(gGrp, sharedColliders, 0, gh, gz - gd * 0.5, gx - gw * 0.5, gx + gw * 0.5, null, 0, 0.22, wallM); }
      if (openFace !== 'S') { addWallX(gGrp, sharedColliders, 0, gh, gz + gd * 0.5, gx - gw * 0.5, gx + gw * 0.5, null, 0, 0.22, wallM); }
      if (openFace !== 'W') { addWallZ(gGrp, sharedColliders, 0, gh, gx - gw * 0.5, gz - gd * 0.5, gz + gd * 0.5, null, 0, 0.22, wallM); }
      if (openFace !== 'E') { addWallZ(gGrp, sharedColliders, 0, gh, gx + gw * 0.5, gz - gd * 0.5, gz + gd * 0.5, null, 0, 0.22, wallM); }

      // Raised rolled-up sectional garage door header & trim
      if (openFace === 'E' || openFace === 'W') {
        const fx = openFace === 'E' ? gx + gw * 0.5 : gx - gw * 0.5;
        addPart(gGrp, kit.g.box1, garageDoorMat, 0.16, 0.65, gd - 0.5, fx, gh - 0.35, gz);
      } else {
        const fz = openFace === 'S' ? gz + gd * 0.5 : gz - gd * 0.5;
        addPart(gGrp, kit.g.box1, garageDoorMat, gw - 0.5, 0.65, 0.16, gx, gh - 0.35, fz);
      }
      townGroup.add(gGrp);
    }

    function addDrivewayApron(minX, maxX, minZ, maxZ, bayInfo) {
      const cx = (minX + maxX) * 0.5;
      const cz = (minZ + maxZ) * 0.5;
      const dw = Math.abs(maxX - minX);
      const dd = Math.abs(maxZ - minZ);
      addPart(townGroup, kit.g.box1, asphaltMat, dw, 0.06, dd, cx, 0.032, cz);
      registerDrivableRect(minX, maxX, minZ, maxZ);
      if (bayInfo) {
        registerParkingBay({
          id: bayInfo.id,
          label: bayInfo.label,
          lotName: bayInfo.lotName || 'Residential Driveway',
          x: bayInfo.x,
          z: bayInfo.z,
          yaw: bayInfo.yaw || 0,
          accessible: false,
          reserved: false,
          isDriveway: true,
        });
      }
    }

    // -----------------------------------------------------------
    // 1. NEW RESIDENTIAL & HOSPITAL ROAD EXTENSIONS
    // -----------------------------------------------------------
    // Extend West Parkway (x = -250) North from z = -46 to z = -166 (center z = -106, len 120)
    addStreetStrip(-250.0, -106.0, 4.4, 120.0, false);
    registerDrivableRect(-253.0, -247.0, -166.0, -45.5);

    // Extend West Suburb Avenue (x = -67) North from z = -42 to z = -166 (center z = -104, len 124)
    addStreetStrip(-67.0, -104.0, 4.4, 124.0, false);
    registerDrivableRect(-70.0, -64.0, -166.0, -41.5);

    // Extend Hospital Campus Connector (z = -54) West from x = 22 to x = -12 (center x = 5, width 34)
    addStreetStrip(5.0, -54.0, 34.0, 4.4, true);
    registerDrivableRect(-12.5, 22.5, -56.8, -51.2);

    // Extend East Airfield Avenue (x = 253) North from z = -2 to z = -112 (center z = -57, len 110) + Del Sol Spur
    addStreetStrip(253.0, -57.0, 4.4, 110.0, false);
    addStreetStrip(258.5, -98.0, 14.0, 4.4, true);
    registerDrivableRect(250.0, 256.0, -112.0, -1.5);
    registerDrivableRect(252.5, 266.0, -101.0, -95.0);

    // -----------------------------------------------------------
    // 2. HOSPITAL DOCTORS & STAFF RESERVED PARKING LOT (x = -2..22, z = -86..-58)
    //    Completely isolated from Visitor Traffic & connected cleanly via z=-54 & clinical walk
    // -----------------------------------------------------------
    (function buildDoctorsReservedLot() {
      const lotCx = 10.0;
      const lotCz = -72.0;
      const lotW = 24.0;
      const lotD = 28.0;
      const grp = new THREE.Group();

      // Lot Asphalt Slab & Curbs
      addPart(grp, kit.g.box1, sidewalkMat, lotW + 1.6, 0.08, lotD + 1.6, lotCx, 0.04, lotCz);
      addPart(grp, kit.g.box1, asphaltMat, lotW, 0.06, lotD, lotCx, 0.048, lotCz);
      // Entry Apron connecting South onto z = -54 Boulevard
      addPart(grp, kit.g.box1, asphaltMat, 6.2, 0.06, 4.6, lotCx, 0.046, -56.2);

      // Perimeter concrete curbs & landscaped buffer
      addPart(grp, kit.g.box1, sidewalkMat, lotW + 1.2, 0.24, 0.5, lotCx, 0.12, -86.2);
      addBox(sharedColliders, lotCx, -86.2, lotW + 1.2, 0.6);
      addPart(grp, kit.g.box1, sidewalkMat, 0.5, 0.24, lotD, -2.2, 0.12, lotCz);
      addBox(sharedColliders, -2.2, lotCz, 0.6, lotD);
      addPart(grp, kit.g.box1, sidewalkMat, 0.5, 0.24, 11.5, 22.2, 0.12, -80.2);
      addPart(grp, kit.g.box1, sidewalkMat, 0.5, 0.24, 11.5, 22.2, 0.12, -63.8);
      addBox(sharedColliders, 22.2, -80.2, 0.6, 11.5);
      addBox(sharedColliders, 22.2, -63.8, 0.6, 11.5);

      // Clinical Private Sidewalk linking Doctors Lot East (x = 22) straight to Hospital West Entrance (x = 56)
      addPart(grp, kit.g.box1, sidewalkMat, 34.0, 0.08, 3.0, 39.0, 0.042, lotCz);

      // Overhead Permit Sign Gantry at Doctors Lot Entry
      [-3.4, 3.4].forEach(function (dx) {
        addPart(grp, kit.g.cyl1, darkBronzeMat, 0.18, 4.0, 0.18, lotCx + dx, 2.0, -58.0);
        addBox(sharedColliders, lotCx + dx, -58.0, 0.4, 0.4);
      });
      const mdBanner = makeBannerMat('RESERVED — MD & CLINICAL STAFF', 'PERMIT & BADGE ACCESS ONLY · AUTHORIZED VEHICLES', '#0f3f5c', '#ffffff', '#38bdf8');
      addPart(grp, kit.g.box1, mdBanner, 6.9, 1.05, 0.24, lotCx, 4.15, -58.0);

      // Automated Rising Barrier Arm + RFID Badge Kiosk (raises automatically as you approach!)
      const kioskX = lotCx - 3.0;
      const kioskZ = -58.0;
      addPart(grp, kit.g.box1, evBodyMat, 0.48, 1.28, 0.42, kioskX, 0.64, kioskZ);
      const ledMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xef4444 }));
      const ledNode = addPart(grp, kit.g.box1, ledMat, 0.22, 0.18, 0.44, kioskX, 1.08, kioskZ);
      ledNode.userData.noMerge = true;

      const armPivot = new THREE.Group();
      armPivot.position.set(kioskX + 0.18, 0.96, kioskZ);
      armPivot.userData.noMerge = true;
      const armBar = addPart(armPivot, kit.g.box1, roadPaintYellowMat, 5.4, 0.10, 0.10, 2.7, 0, 0);
      armBar.userData.noMerge = true;
      for (let st = 0.6; st <= 4.8; st += 1.0) {
        const stripe = addPart(armPivot, kit.g.box1, brickMat, 0.42, 0.11, 0.11, st, 0, 0);
        stripe.userData.noMerge = true;
      }
      grp.add(armPivot);
      dynamicNodes.push(armPivot, ledNode);
      animatedGates.push({ arm: armPivot, ledMat: ledMat, x: lotCx, z: -58.0, openRatio: 0 });

      const badgeSpot = {
        id: 'hosp_md_gate_kiosk',
        title: 'MD / Staff Reserved Barrier Gate & Badge Reader',
        floor: 0,
        category: 'town',
        x: kioskX,
        y: 0.05,
        z: kioskZ + 0.8,
        radius: 3.2,
        actions: [
          {
            id: 'scan_md_badge',
            label: 'Swipe Physician RFID Access Badge',
            hint: 'Opens staff clinical gate & logs arrival (+4 Clout)',
            instant: true,
            onInstant: function (actCtx) {
              const g = actCtx.game || window.CrownGame;
              if (g && g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 4);
              actCtx.toast('MD Access Verified — Clinical Barrier Gate Opened!');
            },
          },
        ],
      };
      tagInteractable(grp, 'hosp_md_gate_kiosk');
      registerSpot(badgeSpot);

      // 10 Reserved MD / Staff Parking Stalls (5 West Row x = 3.2, 5 East Row x = 16.8) + Wheel Stops + Dual EV Chargers
      const stallZs = [-82.5, -77.5, -72.5, -67.5, -62.5];
      stallZs.forEach(function (sz, idx) {
        // West row (facing East -> yaw = PI/2)
        addPart(grp, kit.g.box1, roadPaintYellowMat, 5.2, 0.014, 0.12, 2.4, 0.082, sz - 2.1);
        addPart(grp, kit.g.box1, roadPaintYellowMat, 5.2, 0.014, 0.12, 2.4, 0.082, sz + 2.1);
        addPart(grp, kit.g.box1, sidewalkMat, 0.26, 0.14, 1.9, 0.35, 0.14, sz);
        registerParkingBay({
          id: 'hosp_md_bay_w' + (idx + 1),
          label: 'MD Reserved Stall W-' + (idx + 1),
          lotName: 'Doctors & Staff Reserved Lot',
          x: 2.6,
          z: sz,
          yaw: Math.PI * 0.5,
          accessible: false,
          reserved: true,
        });

        // East row (facing West -> yaw = -PI/2)
        addPart(grp, kit.g.box1, roadPaintYellowMat, 5.2, 0.014, 0.12, 17.6, 0.082, sz - 2.1);
        addPart(grp, kit.g.box1, roadPaintYellowMat, 5.2, 0.014, 0.12, 17.6, 0.082, sz + 2.1);
        addPart(grp, kit.g.box1, sidewalkMat, 0.26, 0.14, 1.9, 19.65, 0.14, sz);
        registerParkingBay({
          id: 'hosp_md_bay_e' + (idx + 1),
          label: 'Staff Permit Stall E-' + (idx + 1),
          lotName: 'Doctors & Staff Reserved Lot',
          x: 17.4,
          z: sz,
          yaw: -Math.PI * 0.5,
          accessible: false,
          reserved: true,
        });
      });

      // EV Charging Pedestals at North Curb (x = 3.5 & x = 16.5, z = -85.2)
      [3.5, 16.5].forEach(function (ex, ei) {
        addPart(grp, kit.g.box1, evBodyMat, 0.52, 1.48, 0.32, ex, 0.74, -85.4);
        addPart(grp, kit.g.box1, evGreenMat, 0.34, 0.24, 0.34, ex, 1.15, -85.4);
        registerSpot({
          id: 'hosp_md_ev_' + (ei + 1),
          title: 'Doctors Lot EV Fast Charger #' + (ei + 1),
          floor: 0,
          category: 'town',
          x: ex,
          y: 0.06,
          z: -84.2,
          radius: 2.8,
          actions: [{
            id: 'hosp_ev_charge_' + ei,
            label: 'Plug In & Fast-Charge Staff EV',
            hint: 'Green hospital fleet sustainability (+3 Clout)',
            instant: true,
            onInstant: function (actCtx) {
              const g = actCtx.game || window.CrownGame;
              if (g && g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 3);
              actCtx.toast('Connected to Doctors EV Fast Charger — Battery charging!');
            },
          }],
        });
      });

      townGroup.add(grp);
      registerDrivableRect(-1.5, 21.5, -85.5, -53.5);
      zoneBoxes.push({ minX: -3, maxX: 23, minZ: -87, maxZ: -57, label: 'Doctors & Staff Reserved Parking Lot' });

      // 3 Drivable Clinical Staff Vehicles parked cleanly inside Reserved Stalls
      if (typeof registerDrivableCar === 'function') {
        registerDrivableCar({
          id: 'hosp_md_sedan',
          title: 'Chief Surgeon’s Obsidian Sedan (MD-1)',
          paintHex: '#1d2430',
          isSuv: false,
          x: 2.6,
          z: -82.5,
          yaw: Math.PI * 0.5,
          inDirectory: true,
          gossipText: 'Chief of Surgery arrives in the Physicians-Only Obsidian Sedan!',
        });
        registerDrivableCar({
          id: 'hosp_attending_suv',
          title: 'Attending Physician Pearl SUV (MD-3)',
          paintHex: '#edf2f7',
          isSuv: true,
          x: 2.6,
          z: -72.5,
          yaw: Math.PI * 0.5,
          inDirectory: false,
          gossipText: 'Attending Physician pulls out from the MD Reserved Lot!',
        });
        registerDrivableCar({
          id: 'hosp_nurse_hybrid',
          title: 'Charge Nurse Sage Hybrid (Staff-2)',
          paintHex: '#3f6e5c',
          isSuv: false,
          x: 17.4,
          z: -77.5,
          yaw: -Math.PI * 0.5,
          inDirectory: false,
          gossipText: 'Charge Nurse finishes clinical shift in the green staff hybrid!',
        });
      }
    })();

    // -----------------------------------------------------------
    // 3. HOSPITAL PATIENTS & VISITORS PUBLIC PARKING LOT (x = 46.5..64.5, z = -48..-20)
    //    Outside Main Atrium & Outpatient Entrance, clear of A&E Ambulance Bay (x=62..74, z=-61..-53)
    //    Includes 4 Extra-Wide Blue Accessible / Wheelchair Van Stalls (>25% ratio) + Curb Ramps + Drop-off Curb
    // -----------------------------------------------------------
    (function buildVisitorPublicLot() {
      const lotCx = 55.5;
      const lotCz = -34.0;
      const lotW = 18.0;
      const lotD = 28.0;
      const grp = new THREE.Group();

      // Paved Lot & Entry Curb Apron onto x = 67 Street
      addPart(grp, kit.g.box1, sidewalkMat, lotW + 1.4, 0.08, lotD + 1.4, lotCx, 0.04, lotCz);
      addPart(grp, kit.g.box1, asphaltMat, lotW, 0.06, lotD, lotCx, 0.048, lotCz);
      addPart(grp, kit.g.box1, asphaltMat, 4.6, 0.06, 6.2, 65.2, 0.046, lotCz);

      // Patient Drop-Off Sidewalk Canopy & Sloped Curb Cuts along East Edge facing Atrium (x = 64.5)
      addPart(grp, kit.g.box1, sidewalkMat, 1.8, 0.10, 7.6, 64.9, 0.05, -24.2);
      addPart(grp, kit.g.box1, accessibleBlueMat, 1.5, 0.03, 2.2, 64.7, 0.066, -24.2, 0, 0, -0.06); // Sloped curb ramp
      const dropBanner = makeBannerMat('PATIENT DROP-OFF & ACCESSIBLE ENTRY', 'DIRECT STEP-FREE ATRIUM ACCESS · NO PARKING CURB', '#0c4a6e', '#ffffff', '#7dd3fc');
      addPart(grp, kit.g.box1, dropBanner, 0.22, 0.72, 4.2, 64.8, 2.55, -24.2);
      addPart(grp, kit.g.cyl1, ivoryMat, 0.14, 2.4, 0.14, 64.8, 1.2, -26.1);
      addPart(grp, kit.g.cyl1, ivoryMat, 0.14, 2.4, 0.14, 64.8, 1.2, -22.3);

      // Overhead Visitor Parking Gantry & Entry Ticket Kiosk at x = 64.2, z = -34
      const visBanner = makeBannerMat('PATIENT & VISITOR PARKING', 'WHEELCHAIR VAN BAYS + PUBLIC OUTPATIENT LOT', '#1d4ed8', '#ffffff', '#facc15');
      addPart(grp, kit.g.cyl1, evBodyMat, 0.16, 3.8, 0.16, 64.4, 1.9, -37.2);
      addPart(grp, kit.g.cyl1, evBodyMat, 0.16, 3.8, 0.16, 64.4, 1.9, -30.8);
      addPart(grp, kit.g.box1, visBanner, 0.24, 1.0, 6.5, 64.4, 3.9, -34.0);

      // Ticket Dispenser Kiosk
      addPart(grp, kit.g.box1, evBodyMat, 0.45, 1.25, 0.45, 64.2, 0.63, -36.8);
      addBox(sharedColliders, 64.2, -36.8, 0.6, 0.6);
      registerSpot({
        id: 'hosp_visitor_ticket_kiosk',
        title: 'Hospital Visitor Parking Ticket Kiosk',
        floor: 0,
        category: 'town',
        x: 65.1,
        y: 0.05,
        z: -36.8,
        radius: 3.0,
        actions: [
          {
            id: 'take_visitor_ticket',
            label: 'Take Validated Outpatient Parking Ticket',
            hint: 'First 3 hours free for patients & visitors',
            instant: true,
            onInstant: function (actCtx) {
              actCtx.toast('Visitor Parking Ticket dispensed — outpatient & accessible stalls open!');
            },
          },
        ],
      });

      // 4 Extra-Wide Blue Accessible / Wheelchair Van Bays along South-East & West Prime Front Row
      // (Each bay 3.4m wide + 1.5m diagonal striped access aisle + ISA wheelchair icon + sloped ramp)
      const accBays = [
        { x: 60.4, z: -23.0, yaw: -Math.PI * 0.5, id: 'hosp_acc_bay_1', label: 'Accessible Wheelchair Van Bay A-1' },
        { x: 60.4, z: -27.2, yaw: -Math.PI * 0.5, id: 'hosp_acc_bay_2', label: 'Accessible Wheelchair Van Bay A-2' },
        { x: 50.6, z: -23.0, yaw: Math.PI * 0.5, id: 'hosp_acc_bay_3', label: 'Accessible Wheelchair Van Bay A-3' },
        { x: 50.6, z: -27.2, yaw: Math.PI * 0.5, id: 'hosp_acc_bay_4', label: 'Accessible Wheelchair Van Bay A-4' },
      ];
      accBays.forEach(function (ab) {
        addPart(grp, kit.g.box1, accessibleBlueMat, 4.9, 0.015, 2.7, ab.x, 0.082, ab.z);
        addPart(grp, kit.g.box1, isaStencMat, 1.25, 0.018, 1.25, ab.x, 0.085, ab.z);
        // Diagonal striped access aisle between & beside van bays
        addPart(grp, kit.g.box1, roadPaintWhiteMat, 4.9, 0.014, 0.14, ab.x, 0.082, ab.z + 1.55);
        addPart(grp, kit.g.box1, roadPaintWhiteMat, 4.9, 0.014, 0.14, ab.x, 0.082, ab.z - 1.55);
        registerParkingBay({
          id: ab.id,
          label: ab.label,
          lotName: 'Hospital Patient & Visitor Lot (Accessible)',
          x: ab.x,
          z: ab.z,
          yaw: ab.yaw,
          accessible: true,
          reserved: false,
        });
      });

      // 8 Standard Public Visitor Bays (z = -46 .. -39, both West & East rows)
      [-45.8, -42.4, -39.0, -35.6].forEach(function (vz, vi) {
        addPart(grp, kit.g.box1, roadPaintWhiteMat, 4.8, 0.014, 0.12, 50.4, 0.082, vz - 1.55);
        addPart(grp, kit.g.box1, roadPaintWhiteMat, 4.8, 0.014, 0.12, 50.4, 0.082, vz + 1.55);
        registerParkingBay({
          id: 'hosp_vis_bay_w' + (vi + 1),
          label: 'Visitor Stall W-' + (vi + 1),
          lotName: 'Hospital Patient & Visitor Lot',
          x: 50.6,
          z: vz,
          yaw: Math.PI * 0.5,
          accessible: false,
          reserved: false,
        });

        addPart(grp, kit.g.box1, roadPaintWhiteMat, 4.8, 0.014, 0.12, 60.6, 0.082, vz - 1.55);
        addPart(grp, kit.g.box1, roadPaintWhiteMat, 4.8, 0.014, 0.12, 60.6, 0.082, vz + 1.55);
        registerParkingBay({
          id: 'hosp_vis_bay_e' + (vi + 1),
          label: 'Visitor Stall E-' + (vi + 1),
          lotName: 'Hospital Patient & Visitor Lot',
          x: 60.4,
          z: vz,
          yaw: -Math.PI * 0.5,
          accessible: false,
          reserved: false,
        });
      });

      // North & West Curbs (leaving open curb cut to Atrium crosswalk)
      addPart(grp, kit.g.box1, sidewalkMat, lotW, 0.22, 0.45, lotCx, 0.11, -48.1);
      addBox(sharedColliders, lotCx, -48.1, lotW, 0.5);
      addPart(grp, kit.g.box1, sidewalkMat, 0.45, 0.22, lotD, 46.3, 0.11, lotCz);
      addBox(sharedColliders, 46.3, lotCz, 0.5, lotD);
      addPart(grp, kit.g.box1, sidewalkMat, lotW, 0.22, 0.45, lotCx, 0.11, -19.9);
      addBox(sharedColliders, lotCx, -19.9, lotW, 0.5);

      townGroup.add(grp);
      registerDrivableRect(46.8, 67.5, -47.6, -20.4);
      zoneBoxes.push({ minX: 46, maxX: 65.5, minZ: -49, maxZ: -19, label: 'Hospital Patients & Visitors Public Parking Lot' });

      // 3 Drivable Visitor & Accessible Mobility Vehicles
      if (typeof registerDrivableCar === 'function') {
        registerDrivableCar({
          id: 'hosp_visitor_van',
          title: 'Wheelchair-Accessible Family Mobility Van',
          paintHex: '#2563eb',
          isSuv: true,
          x: 60.4,
          z: -23.0,
          yaw: -Math.PI * 0.5,
          inDirectory: true,
          gossipText: 'Accessible Mobility Van parked steps from the Hospital Main Atrium!',
        });
        registerDrivableCar({
          id: 'hosp_visitor_sedan',
          title: 'Outpatient Sky-Blue Sedan',
          paintHex: '#6086ab',
          isSuv: false,
          x: 50.6,
          z: -42.4,
          yaw: Math.PI * 0.5,
          inDirectory: false,
          gossipText: 'Patient departs cleanly from the Hospital Visitor Lot!',
        });
        registerDrivableCar({
          id: 'hosp_visitor_coupe',
          title: 'Visitor Champagne Compact Coupe',
          paintHex: '#d4b483',
          isSuv: false,
          x: 60.4,
          z: -45.8,
          yaw: -Math.PI * 0.5,
          inDirectory: false,
          gossipText: 'Visitor pulls out of Hospital Outpatient Parking!',
        });
      }
    })();

    // -----------------------------------------------------------
    // 4. LOWER-CLASS HOMES (1–2 BEDROOMS, 1 BATH) — West North Parkway (x = -268.5)
    // -----------------------------------------------------------
    // A) Willow Creek Starter Cottage (1BR, 1BA, Porch + Yard, L-Kitchen, Living, Bath)
    (function buildWillowStarterCottage() {
      const cx = -268.5;
      const cz = -60.0;
      const w = 12.2;
      const d = 9.6;
      const y = 0.12;
      const lot = addEnterableLot({
        id: 'willow_starter_cottage',
        title: 'Willow Creek Starter Cottage (1BR / 1BA)',
        signTitle: 'Willow Starter Cottage',
        signColor: '#4d6b53',
        subtitle: 'Lower Class · 1 Bedroom, 1 Full Bath, L-Kitchen & Front Porch',
        dirCategory: 'cottages',
        x: cx, z: cz, w: w, d: d, wallH: 3.4, pitchH: 1.9,
        dormer: false, chimney: true,
        doorFace: 'E', doorW: 2.0,
        floorMat: parquetMat, wallMat: sageWoodMat, roofMat: slateRoofMat,
      });

      // Front Porch facing East street (x = -250) & Compact Gravel Driveway Pad
      const porch = kit.buildFrontPorch(2.2, 4.4, ivoryMat, kit.palette.oak);
      porch.position.set(cx + w * 0.5 + 1.0, 0, cz);
      porch.rotation.y = Math.PI * 0.5;
      townGroup.add(porch);
      addDrivewayApron(-261.2, -252.0, cz - 4.4, cz - 1.2, {
        id: 'bay_willow_cottage', label: 'Willow Starter Cottage Pad', x: -256.8, z: cz - 2.8, yaw: Math.PI * 0.5,
      });

      // Partition Walls: West Half = Bedroom (North-West) & Bath (South-West); East Half = Open Living + L-Kitchen
      addWallZ(townGroup, sharedColliders, 0, 3.2, cx - 0.6, cz - 4.6, cz + 4.6, cz - 1.8, 1.3, 0.2, ivoryMat);
      addWallX(townGroup, sharedColliders, 0, 3.2, cz + 0.6, cx - 5.9, cx - 0.6, cx - 3.0, 1.25, 0.2, ivoryMat);

      // 1 Bedroom (NW): Bed, Nightstands, Wardrobe
      placeBed(townGroup, sharedColliders, {
        id: 'willow_starter_bed', title: 'Starter Cottage Queen Bed', floor: 0, cottage: true,
        x: cx - 3.7, y: y, z: cz - 2.6, yaw: Math.PI * 0.5, tone: 'emerald', w: 1.65, d: 2.1,
      });
      const wWardrobe = kit.buildWardrobe(true);
      wWardrobe.position.set(cx - 5.2, y, cz - 0.4);
      wWardrobe.rotation.y = Math.PI * 0.5;
      townGroup.add(wWardrobe);
      addBox(sharedColliders, cx - 5.2, cz - 0.4, 0.75, 1.5);

      // 1 Equipped Washroom (SW): Toilet, Sink Vanity + Mirror, Combo Tub/Shower
      placeToilet(townGroup, sharedColliders, {
        id: 'willow_starter_toilet', title: 'Cottage Washroom Toilet', floor: 0, rustic: true,
        x: cx - 5.1, y: y, z: cz + 3.8, yaw: Math.PI * 0.5,
      });
      placeVanitySink(townGroup, sharedColliders, {
        id: 'willow_starter_sink', title: 'Cottage Vanity & Mirror', floor: 0, rustic: true,
        x: cx - 3.1, y: y, z: cz + 4.1, yaw: Math.PI,
      });
      if (placeTub) {
        placeTub(townGroup, sharedColliders, {
          id: 'willow_starter_tub', title: 'Cottage Combo Tub & Shower', floor: 0, rustic: true,
          x: cx - 1.6, y: y, z: cz + 2.8, yaw: Math.PI, exitXOffset: -1.1,
        });
      }

      // Open Living + Compact L-Shape Kitchen + 2-Seat Dinette (East)
      registerStoveSpot({ id: 'willow_starter_stove', title: 'Cottage L-Shape Kitchen Stove', x: cx + 2.0, y: y, z: cz - 3.9, yaw: 0, rustic: true, mealName: 'Cozy Vegetable Soup & Toast' });
      registerFridgeSpot({ id: 'willow_starter_fridge', title: 'Cottage Refrigerator', x: cx + 4.8, y: y, z: cz - 3.9, yaw: 0, rustic: true });
      const dSet = kit.buildTableSet(2, true);
      dSet.position.set(cx + 3.4, y, cz - 1.3);
      townGroup.add(dSet);
      addBox(sharedColliders, cx + 3.4, cz - 1.3, 1.35, 1.2);

      const sRug = kit.buildRug(3.2, 2.5, 'emerald');
      sRug.position.set(cx + 2.8, y, cz + 2.2);
      townGroup.add(sRug);
      placeSofa(townGroup, sharedColliders, { id: 'willow_starter_sofa', title: 'Cottage Sofa', floor: 0, cottage: true, x: cx + 1.0, y: y, z: cz + 2.3, yaw: Math.PI * 0.5, tone: 'emerald', w: 2.1 });
      registerTvSpot({ id: 'willow_starter_tv', title: 'Cottage Living TV', x: cx + 4.8, y: y, z: cz + 2.3, yaw: -Math.PI * 0.5, modern: false });

      estateCatalog.push({
        id: 'willow_starter_cottage',
        title: 'Willow Creek Starter Cottage',
        subtitle: 'Lower Class · 1 Bedroom, 1 Bath, L-Kitchen & Front Porch',
        price: 260,
        x: cx + 2.2, y: y, z: cz, yaw: -Math.PI * 0.5,
      });
    })();

    // B) Korean Brick Bilra Row House (2BR, 1BA, Brick Facade + Exterior Stoop + Galley Kitchen)
    (function buildKoreanBrickBilra() {
      const cx = -268.5;
      const cz = -78.0;
      const w = 12.8;
      const d = 10.0;
      const y = 0.12;
      addEnterableLot({
        id: 'korean_brick_bilra',
        title: 'Korean Brick Bilra Row House (2BR / 1BA)',
        signTitle: 'Seoul Brick Bilra',
        signColor: '#8d3b32',
        subtitle: 'Lower Class · Red Brick Exterior Stoop, 2 Bedrooms, 1 Bath & Galley Kitchen',
        dirCategory: 'cottages',
        x: cx, z: cz, w: w, d: d, wallH: 3.5, flatRoof: true,
        doorFace: 'E', doorW: 2.0,
        floorMat: tileFloorMat, wallMat: brickMat, roofMat: slateRoofMat,
      });

      // Red-Brick Concrete Exterior Stoop & Handrails + Driveway Apron
      addPart(townGroup, kit.g.box1, stoneWallMat, 2.0, 0.24, 2.8, cx + w * 0.5 + 1.0, 0.12, cz);
      addDrivewayApron(-261.2, -252.0, cz - 4.6, cz - 1.5, {
        id: 'bay_korean_bilra', label: 'Korean Brick Bilra Pad', x: -256.8, z: cz - 3.0, yaw: Math.PI * 0.5,
      });

      // Partitions: 2 Bedrooms (NW + SW) + 1 Full Bath (South-Center) + Galley Kitchen & Living (East)
      addWallZ(townGroup, sharedColliders, 0, 3.3, cx - 1.2, cz - 4.8, cz + 4.8, cz - 2.3, 1.3, 0.2, creamPlasterMat);
      addWallX(townGroup, sharedColliders, 0, 3.3, cz, cx - 6.2, cx - 1.2, cx - 2.6, 1.25, 0.2, creamPlasterMat);
      addWallZ(townGroup, sharedColliders, 0, 3.3, cx + 1.8, cz + 1.2, cz + 4.8, null, 0, 0.2, creamPlasterMat);
      addWallX(townGroup, sharedColliders, 0, 3.3, cz + 1.2, cx - 1.2, cx + 1.8, cx + 0.3, 1.2, 0.2, creamPlasterMat);

      // 2 Bedrooms
      placeBed(townGroup, sharedColliders, { id: 'bilra_bed_1', title: 'Bilra Bedroom #1', floor: 0, cottage: true, x: cx - 4.2, y: y, z: cz - 2.5, yaw: Math.PI * 0.5, tone: 'navy', w: 1.6, d: 2.05 });
      placeBed(townGroup, sharedColliders, { id: 'bilra_bed_2', title: 'Bilra Bedroom #2', floor: 0, cottage: true, x: cx - 4.2, y: y, z: cz + 2.4, yaw: Math.PI * 0.5, tone: 'champagne', w: 1.5, d: 2.0 });
      const bWard = kit.buildWardrobe(true);
      bWard.position.set(cx - 5.5, y, cz - 0.8);
      bWard.rotation.y = Math.PI * 0.5;
      townGroup.add(bWard);

      // 1 Equipped Washroom (South-Center)
      placeToilet(townGroup, sharedColliders, { id: 'bilra_toilet', title: 'Bilra Washroom Toilet', floor: 0, rustic: false, x: cx - 0.4, y: y, z: cz + 4.1, yaw: Math.PI });
      placeVanitySink(townGroup, sharedColliders, { id: 'bilra_sink', title: 'Bilra Sink Vanity & Mirror', floor: 0, rustic: false, x: cx + 1.0, y: y, z: cz + 4.2, yaw: Math.PI });
      if (placeShower) {
        placeShower(townGroup, sharedColliders, { id: 'bilra_shower', title: 'Bilra Shower Cubicle', floor: 0, rustic: false, x: cx - 0.3, y: y, z: cz + 2.2, yaw: Math.PI * 0.5 });
      }

      // Open Living + Galley Kitchen + 2-Seat Dinette
      registerStoveSpot({ id: 'bilra_stove', title: 'Bilra Galley Kitchen', x: cx + 1.8, y: y, z: cz - 4.2, yaw: 0, rustic: false, mealName: 'Kimchi Jjigae & Warm Steamed Rice' });
      registerFridgeSpot({ id: 'bilra_fridge', title: 'Bilra Fridge', x: cx + 5.0, y: y, z: cz - 4.1, yaw: 0, rustic: false });
      const bTable = kit.buildTableSet(2, true);
      bTable.position.set(cx + 3.4, y, cz - 1.6);
      townGroup.add(bTable);
      addBox(sharedColliders, cx + 3.4, cz - 1.6, 1.3, 1.1);
      placeSofa(townGroup, sharedColliders, { id: 'bilra_sofa', title: 'Bilra Living Sofa', floor: 0, cottage: true, x: cx + 2.7, y: y, z: cz + 2.6, yaw: Math.PI * 0.5, tone: 'rose', w: 2.0 });
      registerTvSpot({ id: 'bilra_tv', title: 'Bilra Living TV', x: cx + 5.6, y: y, z: cz + 2.6, yaw: -Math.PI * 0.5, modern: true });

      estateCatalog.push({
        id: 'korean_brick_bilra',
        title: 'Korean Brick Bilra Row House',
        subtitle: 'Lower Class · Red Brick Facade, 2 Bedrooms, 1 Bath & Galley Kitchen',
        price: 340,
        x: cx + 2.2, y: y, z: cz, yaw: -Math.PI * 0.5,
      });
    })();

    // C) Saltbox Studio (Asymmetric Sloped Saltbox Roof, 1BR Alcove, 1BA, L-Kitchen & Studio Living)
    (function buildSaltboxStudio() {
      const cx = -268.5;
      const cz = -96.0;
      const w = 11.4;
      const d = 9.2;
      const y = 0.12;
      const lot = addEnterableLot({
        id: 'saltbox_studio',
        title: 'Saltbox Studio Cottage (1BR / 1BA)',
        signTitle: 'Saltbox Studio',
        signColor: '#485566',
        subtitle: 'Lower Class · Classic Saltbox Roofline, Studio Living, 1BR & Bath',
        dirCategory: 'cottages',
        x: cx, z: cz, w: w, d: d, wallH: 3.4, flatRoof: true,
        doorFace: 'E', doorW: 2.0,
        floorMat: parquetMat, wallMat: slateSidingMat, roofMat: giwaDarkMat,
      });
      // Replace flat roof cap with authentic asymmetric Saltbox Pitched Roof
      if (lot && lot.roofGrp) {
        while (lot.roofGrp.children.length) lot.roofGrp.remove(lot.roofGrp.children[0]);
        addPart(lot.roofGrp, kit.g.box1, giwaDarkMat, 7.8, 0.25, d + 0.8, cx - 2.0, 4.15, cz, 0, 0, 0.34);
        addPart(lot.roofGrp, kit.g.box1, giwaDarkMat, 5.6, 0.25, d + 0.8, cx + 2.9, 4.45, cz, 0, 0, -0.44);
        addPart(lot.roofGrp, kit.g.box1, ivoryMat, 0.7, 1.8, 0.7, cx - 0.6, 5.6, cz - 1.8);
      }

      addDrivewayApron(-261.2, -252.0, cz - 4.2, cz - 1.2, {
        id: 'bay_saltbox_studio', label: 'Saltbox Studio Pad', x: -256.8, z: cz - 2.7, yaw: Math.PI * 0.5,
      });

      // Bedroom + Bath Partitions
      addWallZ(townGroup, sharedColliders, 0, 3.2, cx - 0.8, cz - 4.4, cz + 4.4, cz - 2.1, 1.3, 0.2, creamPlasterMat);
      addWallX(townGroup, sharedColliders, 0, 3.2, cz + 0.4, cx - 5.5, cx - 0.8, cx - 2.9, 1.2, 0.2, creamPlasterMat);

      placeBed(townGroup, sharedColliders, { id: 'saltbox_bed', title: 'Saltbox Alcove Bed', floor: 0, cottage: true, x: cx - 3.4, y: y, z: cz - 2.4, yaw: Math.PI * 0.5, tone: 'sapphire', w: 1.6, d: 2.05 });
      placeToilet(townGroup, sharedColliders, { id: 'saltbox_toilet', title: 'Saltbox Washroom Toilet', floor: 0, rustic: true, x: cx - 4.8, y: y, z: cz + 3.6, yaw: Math.PI * 0.5 });
      placeVanitySink(townGroup, sharedColliders, { id: 'saltbox_sink', title: 'Saltbox Sink & Mirror', floor: 0, rustic: true, x: cx - 2.9, y: y, z: cz + 3.8, yaw: Math.PI });
      if (placeTub) {
        placeTub(townGroup, sharedColliders, { id: 'saltbox_tub', title: 'Saltbox Combo Tub/Shower', floor: 0, rustic: true, x: cx - 1.7, y: y, z: cz + 2.4, yaw: Math.PI });
      }

      registerStoveSpot({ id: 'saltbox_stove', title: 'Saltbox Galley Kitchen', x: cx + 1.8, y: y, z: cz - 3.8, yaw: 0, rustic: true, mealName: 'Warm Herb Pasta Bowl' });
      registerFridgeSpot({ id: 'saltbox_fridge', title: 'Saltbox Refrigerator', x: cx + 4.4, y: y, z: cz - 3.7, yaw: 0, rustic: true });
      const sbDin = kit.buildTableSet(2, true);
      sbDin.position.set(cx + 3.1, y, cz - 1.3);
      townGroup.add(sbDin);
      addBox(sharedColliders, cx + 3.1, cz - 1.3, 1.25, 1.1);
      placeSofa(townGroup, sharedColliders, { id: 'saltbox_sofa', title: 'Saltbox Studio Sofa', floor: 0, cottage: true, x: cx + 0.9, y: y, z: cz + 2.1, yaw: Math.PI * 0.5, tone: 'sapphire', w: 2.0 });
      registerTvSpot({ id: 'saltbox_tv', title: 'Saltbox Studio TV', x: cx + 4.7, y: y, z: cz + 2.1, yaw: -Math.PI * 0.5, modern: true });

      estateCatalog.push({
        id: 'saltbox_studio',
        title: 'Saltbox Studio Cottage',
        subtitle: 'Lower Class · Asymmetric Saltbox Roof, 1BR, 1BA & Studio Living',
        price: 290,
        x: cx + 2.0, y: y, z: cz, yaw: -Math.PI * 0.5,
      });
    })();

    // -----------------------------------------------------------
    // 5. MIDDLE-CLASS HOMES (3BR, 2BA + ATTACHED GARAGE/DRIVEWAY + DRIVABLE CAR)
    // -----------------------------------------------------------
    // D) Craftsman Family Home (x = -270, z = -120, w = 17.6, d = 13.4)
    (function buildCraftsmanHome() {
      const cx = -270.0;
      const cz = -120.0;
      const w = 17.6;
      const d = 13.4;
      const y = 0.12;
      addEnterableLot({
        id: 'craftsman_family_home',
        title: 'Craftsman Family Home (3BR / 2BA + Garage)',
        signTitle: 'Craftsman Family Home',
        signColor: '#5c4b3b',
        subtitle: 'Middle Class · 3 Bedrooms, 2 Baths, Study, Island Kitchen & Garage',
        dirCategory: 'town',
        x: cx, z: cz, w: w, d: d, wallH: 3.7, pitchH: 2.2,
        dormer: true, chimney: true,
        doorFace: 'E', doorW: 2.4,
        floorMat: parquetMat, wallMat: cedarMat, roofMat: slateRoofMat,
      });

      // Attached Garage on SE side + paved driveway onto x = -250 + Drivable Family Car
      addGarageStructure({ x: cx + 6.4, z: cz + 9.8, w: 5.0, d: 5.8, h: 3.2, wallMat: cedarMat, roofMat: slateRoofMat, openFace: 'E' });
      addDrivewayApron(-261.2, -251.5, cz + 7.2, cz + 12.2, {
        id: 'bay_craftsman_driveway', label: 'Craftsman Garage Driveway', x: -257.2, z: cz + 9.8, yaw: Math.PI * 0.5,
      });
      if (typeof registerDrivableCar === 'function') {
        registerDrivableCar({
          id: 'craftsman_family_sedan',
          title: 'Craftsman Family Slate Sedan',
          paintHex: '#4b5d6b',
          isSuv: false,
          x: -257.2,
          z: cz + 9.8,
          yaw: Math.PI * 0.5,
          inDirectory: true,
          gossipText: 'Pulling out of the Craftsman Family Home driveway!',
        });
      }

      // Rooms Layout (3BR, 2BA, Foyer, Living w/ Fireplace, U-Island Kitchen + 6-seat Dining, Home Study)
      // Spine Hallway wall at x = cx - 1.0
      addWallZ(townGroup, sharedColliders, 0, 3.5, cx - 1.0, cz - 6.5, cz + 6.5, cz - 4.2, 1.35, 0.22, ivoryMat);
      addWallX(townGroup, sharedColliders, 0, 3.5, cz - 1.8, cx - 8.6, cx - 1.0, cx - 2.6, 1.3, 0.22, ivoryMat);
      addWallX(townGroup, sharedColliders, 0, 3.5, cz + 2.4, cx - 8.6, cx - 1.0, cx - 2.6, 1.3, 0.22, ivoryMat);
      addWallZ(townGroup, sharedColliders, 0, 3.5, cx - 5.2, cz - 6.5, cz - 1.8, cz - 3.6, 1.2, 0.2, ivoryMat); // Master en-suite divider
      addWallZ(townGroup, sharedColliders, 0, 3.5, cx + 3.2, cz + 1.8, cz + 6.5, null, 0, 0.2, ivoryMat); // Shared Bath #2 & Study divider
      addWallX(townGroup, sharedColliders, 0, 3.5, cz + 1.8, cx - 1.0, cx + 3.2, cx + 1.0, 1.3, 0.2, ivoryMat);

      // Master Suite (NW, x: cx-5.2..cx-1.0, z: cz-6.5..cz-1.8) + Master En-Suite Bath #1 (far NW corner)
      placeBed(townGroup, sharedColliders, { id: 'craft_master_bed', title: 'Craftsman Master King Bed', floor: 0, x: cx - 3.0, y: y, z: cz - 4.4, yaw: 0, tone: 'emerald', w: 1.9, d: 2.2 });
      placeToilet(townGroup, sharedColliders, { id: 'craft_ensuite_toilet', title: 'Master En-Suite Toilet', floor: 0, rustic: false, x: cx - 7.8, y: y, z: cz - 5.8, yaw: Math.PI * 0.5 });
      placeVanitySink(townGroup, sharedColliders, { id: 'craft_ensuite_sink', title: 'Master En-Suite Vanity', floor: 0, rustic: false, x: cx - 6.2, y: y, z: cz - 5.9, yaw: 0 });
      if (placeShower) placeShower(townGroup, sharedColliders, { id: 'craft_ensuite_shower', title: 'Master Glass Rain Shower', floor: 0, rustic: false, x: cx - 7.6, y: y, z: cz - 2.8, yaw: Math.PI * 0.5 });

      // Bedroom #2 & Bedroom #3 (West-Mid & SW) w/ Desks & Closets
      placeBed(townGroup, sharedColliders, { id: 'craft_bed_2', title: 'Craftsman Family Bedroom #2', floor: 0, cottage: true, x: cx - 6.8, y: y, z: cz + 0.3, yaw: Math.PI * 0.5, tone: 'sapphire', w: 1.55, d: 2.05 });
      const cWard2 = kit.buildWardrobe(true); cWard2.position.set(cx - 8.0, y, cz + 1.7); cWard2.rotation.y = Math.PI * 0.5; townGroup.add(cWard2);
      placeBed(townGroup, sharedColliders, { id: 'craft_bed_3', title: 'Craftsman Kids Bedroom #3', floor: 0, cottage: true, x: cx - 6.8, y: y, z: cz + 4.4, yaw: Math.PI * 0.5, tone: 'rose', w: 1.5, d: 2.0 });
      registerStudyDesk(townGroup, sharedColliders, { id: 'craft_kids_desk', title: 'Kids Bedroom Desk', x: cx - 2.8, y: y, z: cz + 5.5, yaw: Math.PI, dark: false });

      // Shared Family Bath #2 (South-Center: separate tub, glass shower, vanity, toilet)
      placeToilet(townGroup, sharedColliders, { id: 'craft_bath2_toilet', title: 'Family Bath Toilet', floor: 0, rustic: false, x: cx - 0.1, y: y, z: cz + 5.7, yaw: Math.PI * 0.5 });
      placeVanitySink(townGroup, sharedColliders, { id: 'craft_bath2_sink', title: 'Family Bath Vanity & Mirror', floor: 0, rustic: false, x: cx + 1.4, y: y, z: cz + 5.9, yaw: Math.PI });
      if (placeTub) placeTub(townGroup, sharedColliders, { id: 'craft_bath2_tub', title: 'Family Bath Soaking Tub', floor: 0, rustic: false, x: cx + 1.5, y: y, z: cz + 3.6, yaw: Math.PI });

      // Home Study (SE)
      registerStudyDesk(townGroup, sharedColliders, { id: 'craft_study_desk', title: 'Craftsman Home Study Desk', x: cx + 6.4, y: y, z: cz + 5.0, yaw: Math.PI, dark: true });
      const cBook = kit.buildBookshelf(true); cBook.position.set(cx + 4.2, y, cz + 4.4); cBook.rotation.y = Math.PI * 0.5; townGroup.add(cBook);

      // U-Shape Island Kitchen + 6-Seat Dining Room (NE) + Fireplace Living Room (East-Center)
      registerStoveSpot({ id: 'craft_stove', title: 'Craftsman Island Kitchen', x: cx + 1.6, y: y, z: cz - 5.8, yaw: 0, rustic: false, mealName: 'Cedar-Plank Roast & Herb Potatoes' });
      registerFridgeSpot({ id: 'craft_fridge', title: 'Craftsman Kitchen Fridge', x: cx + 4.2, y: y, z: cz - 5.7, yaw: 0, rustic: false });
      const cIsland = kit.buildKitchenIsland(true); cIsland.position.set(cx + 2.4, y, cz - 3.6); townGroup.add(cIsland); addBox(sharedColliders, cx + 2.4, cz - 3.6, 2.4, 1.0);
      const cDin = kit.buildTableSet(6, false); cDin.position.set(cx + 6.2, y, cz - 3.8); townGroup.add(cDin); addBox(sharedColliders, cx + 6.2, cz - 3.8, 2.2, 1.3);

      const cFp = kit.buildFireplace(true); cFp.position.set(cx + 4.8, y, cz + 0.5); cFp.rotation.y = -Math.PI * 0.5; townGroup.add(cFp);
      placeSofa(townGroup, sharedColliders, { id: 'craft_living_sofa', title: 'Craftsman Hearth Sofa', floor: 0, x: cx + 1.2, y: y, z: cz - 0.3, yaw: Math.PI * 0.5, tone: 'emerald', w: 2.3 });
      registerTvSpot({ id: 'craft_tv', title: 'Craftsman Living TV Lounge', x: cx + 7.5, y: y, z: cz - 1.2, yaw: -Math.PI * 0.5, modern: true });

      estateCatalog.push({
        id: 'craftsman_family_home',
        title: 'Craftsman Family Home',
        subtitle: 'Middle Class · 3BR, 2BA, Home Study, Island Kitchen & Attached Garage',
        price: 780,
        x: cx + 5.2, y: y, z: cz, yaw: -Math.PI * 0.5,
      });
    })();

    // E) Eunpyeong Neo-Hanok Courtyard (x = -270, z = -148, w = 18.4, d = 14.4)
    (function buildEunpyeongNeoHanok() {
      const cx = -270.0;
      const cz = -148.0;
      const w = 18.4;
      const d = 14.4;
      const y = 0.12;
      const lot = addEnterableLot({
        id: 'eunpyeong_neo_hanok',
        title: 'Eunpyeong Neo-Hanok Courtyard (3BR / 2BA + Garage)',
        signTitle: 'Eunpyeong Neo-Hanok',
        signColor: '#363b45',
        subtitle: 'Middle Class · Curved Giwa Tiled Eaves, Courtyard, 3BR, 2BA & SUV Carport',
        dirCategory: 'town',
        x: cx, z: cz, w: w, d: d, wallH: 3.6, flatRoof: true,
        doorFace: 'E', doorW: 2.4,
        floorMat: parquetMat, wallMat: creamPlasterMat, roofMat: giwaDarkMat,
      });
      // Replace roofGrp slab with authentic curved Korean Giwa eaves & timber brackets
      if (lot && lot.roofGrp) {
        while (lot.roofGrp.children.length) lot.roofGrp.remove(lot.roofGrp.children[0]);
        addPart(lot.roofGrp, kit.g.box1, giwaDarkMat, w + 2.2, 0.32, d + 2.2, cx, 3.75, cz);
        const giwaUpper = kit.buildGableRoof(w + 0.8, d + 0.8, 2.35, giwaDarkMat, hanokWoodMat, { chimney: false });
        giwaUpper.position.set(cx, 3.85, cz);
        lot.roofGrp.add(giwaUpper);
        // Sculpted upturned corner eave tips (Cheoma)
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (sgn) {
          addPart(lot.roofGrp, kit.g.box1, giwaDarkMat, 2.4, 0.22, 2.4, cx + sgn[0] * (w * 0.5 + 0.5), 3.92, cz + sgn[1] * (d * 0.5 + 0.5), sgn[1] * -0.14, 0, sgn[0] * 0.14);
        });
      }

      // Timber Hanok Columns & Stone Madang Veranda + Carport/Driveway + Family SUV
      addGarageStructure({ x: cx + 6.4, z: cz + 10.6, w: 5.4, d: 6.2, h: 3.3, wallMat: creamPlasterMat, roofMat: giwaDarkMat, openFace: 'E' });
      addDrivewayApron(-261.2, -251.5, cz + 7.8, cz + 13.4, {
        id: 'bay_hanok_driveway', label: 'Eunpyeong Hanok Carport Driveway', x: -257.2, z: cz + 10.6, yaw: Math.PI * 0.5,
      });
      if (typeof registerDrivableCar === 'function') {
        registerDrivableCar({
          id: 'hanok_family_suv',
          title: 'Eunpyeong Neo-Hanok Touring SUV',
          paintHex: '#2f3d4c',
          isSuv: true,
          x: -257.2,
          z: cz + 10.6,
          yaw: Math.PI * 0.5,
          inDirectory: true,
          gossipText: 'Touring SUV heads down Willow Parkway from the Neo-Hanok Courtyard!',
        });
      }

      // Exposed dark Hanok interior beams & courtyard garden stone pad
      addPart(townGroup, kit.g.box1, stoneWallMat, 3.8, 0.05, 3.8, cx + 1.8, y + 0.02, cz + 0.2);
      const madangPlant = kit.buildPedestalPlant(true);
      madangPlant.position.set(cx + 1.8, y, cz + 0.2);
      townGroup.add(madangPlant);

      // 3BR, 2BA, Hearth Living, U-Island Kitchen, 6-seat Dining, Home Study
      addWallZ(townGroup, sharedColliders, 0, 3.4, cx - 1.2, cz - 7.0, cz + 7.0, cz - 4.4, 1.35, 0.2, hanokWoodMat);
      addWallX(townGroup, sharedColliders, 0, 3.4, cz - 2.0, cx - 9.0, cx - 1.2, cx - 2.6, 1.3, 0.2, hanokWoodMat);
      addWallX(townGroup, sharedColliders, 0, 3.4, cz + 2.4, cx - 9.0, cx - 1.2, cx - 2.6, 1.3, 0.2, hanokWoodMat);
      addWallZ(townGroup, sharedColliders, 0, 3.4, cx - 5.4, cz - 7.0, cz - 2.0, cz - 3.8, 1.2, 0.18, hanokWoodMat);
      addWallZ(townGroup, sharedColliders, 0, 3.4, cx + 3.4, cz + 2.2, cz + 7.0, null, 0, 0.2, hanokWoodMat);
      addWallX(townGroup, sharedColliders, 0, 3.4, cz + 2.2, cx - 1.2, cx + 3.4, cx + 1.1, 1.25, 0.2, hanokWoodMat);

      placeBed(townGroup, sharedColliders, { id: 'hanok_master_bed', title: 'Hanok Master Bedroom', floor: 0, x: cx - 3.2, y: y, z: cz - 4.6, yaw: 0, tone: 'champagne', w: 1.9, d: 2.2 });
      placeToilet(townGroup, sharedColliders, { id: 'hanok_ensuite_toilet', title: 'Master Hanok En-Suite Toilet', floor: 0, rustic: false, x: cx - 8.1, y: y, z: cz - 6.2, yaw: Math.PI * 0.5 });
      placeVanitySink(townGroup, sharedColliders, { id: 'hanok_ensuite_sink', title: 'Master Hanok Stone Vanity', floor: 0, rustic: false, x: cx - 6.6, y: y, z: cz - 6.3, yaw: 0 });
      if (placeShower) placeShower(townGroup, sharedColliders, { id: 'hanok_ensuite_shower', title: 'Master Hinoki Rain Shower', floor: 0, rustic: false, x: cx - 7.9, y: y, z: cz - 3.0, yaw: Math.PI * 0.5 });

      placeBed(townGroup, sharedColliders, { id: 'hanok_bed_2', title: 'Hanok Bedroom #2', floor: 0, cottage: true, x: cx - 7.2, y: y, z: cz + 0.2, yaw: Math.PI * 0.5, tone: 'emerald', w: 1.55, d: 2.05 });
      placeBed(townGroup, sharedColliders, { id: 'hanok_bed_3', title: 'Hanok Bedroom #3', floor: 0, cottage: true, x: cx - 7.2, y: y, z: cz + 4.7, yaw: Math.PI * 0.5, tone: 'rose', w: 1.5, d: 2.0 });
      registerStudyDesk(townGroup, sharedColliders, { id: 'hanok_kids_desk', title: 'Hanok Study Table', x: cx - 3.2, y: y, z: cz + 5.9, yaw: Math.PI, dark: true });

      placeToilet(townGroup, sharedColliders, { id: 'hanok_bath2_toilet', title: 'Family Bath Toilet', floor: 0, rustic: false, x: cx - 0.2, y: y, z: cz + 6.1, yaw: Math.PI * 0.5 });
      placeVanitySink(townGroup, sharedColliders, { id: 'hanok_bath2_sink', title: 'Family Bath Double Vanity', floor: 0, rustic: false, x: cx + 1.5, y: y, z: cz + 6.2, yaw: Math.PI });
      if (placeTub) placeTub(townGroup, sharedColliders, { id: 'hanok_bath2_tub', title: 'Hanok Deep Soaking Tub', floor: 0, rustic: false, x: cx + 1.5, y: y, z: cz + 3.8, yaw: Math.PI });

      registerStudyDesk(townGroup, sharedColliders, { id: 'hanok_study_desk', title: 'Sarangbang Calligraphy Study', x: cx + 6.6, y: y, z: cz + 5.2, yaw: Math.PI, dark: true });
      registerStoveSpot({ id: 'hanok_stove', title: 'Neo-Hanok Island Kitchen', x: cx + 1.8, y: y, z: cz - 6.3, yaw: 0, rustic: false, mealName: 'Bulgogi & Jeon Royal Hanok Table' });
      registerFridgeSpot({ id: 'hanok_fridge', title: 'Neo-Hanok Refrigerator', x: cx + 4.6, y: y, z: cz - 6.2, yaw: 0, rustic: false });
      const hIsl = kit.buildKitchenIsland(true); hIsl.position.set(cx + 2.6, y, cz - 4.0); townGroup.add(hIsl); addBox(sharedColliders, cx + 2.6, cz - 4.0, 2.4, 1.0);
      const hDin = kit.buildTableSet(6, false); hDin.position.set(cx + 6.6, y, cz - 4.2); townGroup.add(hDin); addBox(sharedColliders, cx + 6.6, cz - 4.2, 2.2, 1.3);

      placeSofa(townGroup, sharedColliders, { id: 'hanok_sofa', title: 'Daecheong Lounge Sofa', floor: 0, x: cx + 5.4, y: y, z: cz + 0.1, yaw: -Math.PI * 0.5, tone: 'champagne', w: 2.3 });
      registerTvSpot({ id: 'hanok_tv', title: 'Hanok Salon TV', x: cx + 8.2, y: y, z: cz + 0.1, yaw: -Math.PI * 0.5, modern: true });

      estateCatalog.push({
        id: 'eunpyeong_neo_hanok',
        title: 'Eunpyeong Neo-Hanok Courtyard',
        subtitle: 'Middle Class · Giwa Eaves, 3BR, 2BA, Island Kitchen, Study & SUV Garage',
        price: 890,
        x: cx + 5.6, y: y, z: cz, yaw: -Math.PI * 0.5,
      });
    })();

    // F) Two-Story Suburb Villa (x = -46, z = -70, w = 16.4, d = 13.2) — Full 2 Floors + Stairs + Auto-Lift Cutaway!
    (function buildTwoStorySuburbVilla() {
      const cx = -46.0;
      const cz = -70.0;
      const w = 16.4;
      const d = 13.2;
      const y1 = 0.12;
      const y2 = 3.92;
      const xL = cx - w * 0.5;
      const xR = cx + w * 0.5;
      const zN = cz - d * 0.5;
      const zS = cz + d * 0.5;

      // Ground Floor Shell (doors West facing x = -67 Avenue)
      const lot = addEnterableLot({
        id: 'two_story_suburb_villa',
        title: 'Two-Story Suburb Villa (3BR / 2BA + Garage)',
        signTitle: 'Two-Story Suburb Villa',
        signColor: '#3a546d',
        subtitle: 'Middle Class · 2 Full Floors, Staircase, 3BR, 2BA, Study & Garage',
        dirCategory: 'town',
        x: cx, z: cz, w: w, d: d, wallH: 3.7, roofY: 7.6, pitchH: 2.1,
        dormer: true, chimney: true,
        doorFace: 'W', doorW: 2.4,
        floorMat: parquetMat, wallMat: ivoryMat, roofMat: slateRoofMat,
        y2Thresh: 2.3,
      });

      // Attached Garage on SW side facing x = -67 + long paved driveway + Drivable Sedan
      addGarageStructure({ x: cx - 5.2, z: cz + 10.0, w: 5.6, d: 6.0, h: 3.2, wallMat: ivoryMat, roofMat: slateRoofMat, openFace: 'W' });
      addDrivewayApron(-64.2, -54.0, cz + 7.2, cz + 12.8, {
        id: 'bay_suburb_villa_driveway', label: 'Two-Story Suburb Villa Driveway', x: -59.5, z: cz + 10.0, yaw: -Math.PI * 0.5,
      });
      if (typeof registerDrivableCar === 'function') {
        registerDrivableCar({
          id: 'suburb_villa_sedan',
          title: 'Suburb Villa Ivory Touring Sedan',
          paintHex: '#e6dfd1',
          isSuv: false,
          x: -59.5,
          z: cz + 10.0,
          yaw: -Math.PI * 0.5,
          inDirectory: true,
          gossipText: 'Touring Sedan pulls out from Two-Story Suburb Villa driveway!',
        });
      }

      // 2F Structural Group + Directional Walls (Auto-lifts cleanly via town.js cutaway when inside 1F!)
      const upperGrp = new THREE.Group();
      const uWallN = new THREE.Group();
      const uWallS = new THREE.Group();
      const uWallE = new THREE.Group();
      const uWallW = new THREE.Group();
      upperGrp.add(uWallN, uWallS, uWallE, uWallW);
      townGroup.add(upperGrp);

      // Attach upperGrp to lot's cutaway entry
      for (let ci = cutaways.length - 1; ci >= 0; ci--) {
        if (Math.abs(cutaways[ci].cx - cx) < 0.2 && Math.abs(cutaways[ci].cz - cz) < 0.2) {
          cutaways[ci].upperGrp = upperGrp;
          cutaways[ci].upperWalls = { wallN: uWallN, wallS: uWallS, wallE: uWallE, wallW: uWallW };
          break;
        }
      }

      const upCols = [];
      upperColliderFloors.push({ minY: 2.3, maxY: 7.5, minX: xL - 0.5, maxX: xR + 0.5, minZ: zN - 0.5, maxZ: zS + 0.5, colliders: upCols });

      // 2F Floor Slab (leaving stairwell opening on NE corner x: cx+3.6..xR-0.4, z: cz-2.2..cz+2.2)
      addPart(upperGrp, kit.g.box1, parquetMat, w - 4.4, 0.22, d - 0.2, cx - 2.1, y2 - 0.11, cz);
      addPart(upperGrp, kit.g.box1, parquetMat, 4.4, 0.22, 4.4, cx + 6.0, y2 - 0.11, cz - 4.4);
      addPart(upperGrp, kit.g.box1, parquetMat, 4.4, 0.22, 4.4, cx + 6.0, y2 - 0.11, cz + 4.4);
      upperFloorSlabs.push({ minX: xL, maxX: cx + 3.6, minZ: zN, maxZ: zS, y: y2, minY: 2.3 });
      upperFloorSlabs.push({ minX: cx + 3.6, maxX: xR, minZ: zN, maxZ: cz - 2.2, y: y2, minY: 2.3 });
      upperFloorSlabs.push({ minX: cx + 3.6, maxX: xR, minZ: cz + 2.2, maxZ: zS, y: y2, minY: 2.3 });

      // Walkable 1F -> 2F Staircase along East Wall (z goes cz-2.2 -> cz+2.2? Actually stair along Z? Or along X: x = cx+2.8 -> cx+6.6 at z = cz)
      // Stair spans z from cz + 2.0 (bottom, y1=0.12) north to cz - 2.0 (top, y2=3.92) at x in [cx+4.2, cx+7.2]!
      const stCount = 12;
      for (let si = 0; si < stCount; si++) {
        const sy = y1 + ((si + 0.5) / stCount) * (y2 - y1);
        const sz = (cz + 2.0) - ((si + 0.5) / stCount) * 4.0;
        addPart(townGroup, kit.g.box1, hanokWoodMat, 2.2, 0.24, 0.42, cx + 5.7, sy, sz);
      }
      addPart(townGroup, kit.g.box1, goldMat, 0.08, 0.9, 4.2, cx + 4.55, y1 + 2.2, cz, 0.72, 0, 0);
      stairRamps.push({ minX: cx + 4.2, maxX: cx + 7.4, minZ: cz - 2.2, maxZ: cz + 2.2, axis: 'z', fromCoord: cz + 2.0, toCoord: cz - 2.0, y0: y1, y1: y2 });

      // 2F Exterior Pierced Walls
      buildPiercedWallX({ sillGrp: upperGrp, wallGrp: uWallN, colList: upCols, yBase: y2, wallH: 3.6, sillH: 0.78, coord: zN, minSpan: xL, maxSpan: xR, thick: 0.26, wallMat: ivoryMat, gaps: [{ type: 'window', center: cx - 3.6, w: 3.2, bottom: 0.78, top: 2.8 }, { type: 'window', center: cx + 3.6, w: 3.2, bottom: 0.78, top: 2.8 }] });
      buildPiercedWallX({ sillGrp: upperGrp, wallGrp: uWallS, colList: upCols, yBase: y2, wallH: 3.6, sillH: 0.78, coord: zS, minSpan: xL, maxSpan: xR, thick: 0.26, wallMat: ivoryMat, gaps: [{ type: 'window', center: cx - 3.6, w: 3.2, bottom: 0.78, top: 2.8 }, { type: 'window', center: cx + 3.6, w: 3.2, bottom: 0.78, top: 2.8 }] });
      buildPiercedWallZ({ sillGrp: upperGrp, wallGrp: uWallW, colList: upCols, yBase: y2, wallH: 3.6, sillH: 0.78, coord: xL, minSpan: zN, maxSpan: zS, thick: 0.26, wallMat: ivoryMat, gaps: [{ type: 'window', center: cz - 2.8, w: 2.8, bottom: 0.78, top: 2.8 }, { type: 'window', center: cz + 2.8, w: 2.8, bottom: 0.78, top: 2.8 }] });
      buildPiercedWallZ({ sillGrp: upperGrp, wallGrp: uWallE, colList: upCols, yBase: y2, wallH: 3.6, sillH: 0.78, coord: xR, minSpan: zN, maxSpan: zS, thick: 0.26, wallMat: ivoryMat, gaps: [{ type: 'window', center: cz, w: 3.2, bottom: 0.78, top: 2.8 }] });

      // 1F Furnishings: Foyer, Fireplace Living Room, U-Island Kitchen + 6-Seat Dining, Home Study, 1F Bath #1
      addWallX(townGroup, sharedColliders, 0, 3.5, cz + 2.2, xL + 4.4, cx + 3.4, cx + 1.2, 1.3, 0.2, ivoryMat);
      addWallZ(townGroup, sharedColliders, 0, 3.5, cx + 0.8, cz + 2.2, zS, null, 0, 0.2, ivoryMat);
      const vFp = kit.buildFireplace(true); vFp.position.set(cx - 2.2, y1, zN + 0.55); townGroup.add(vFp);
      placeSofa(townGroup, sharedColliders, { id: 'villa2f_sofa', title: 'Suburb Villa Living Sofa', floor: 0, x: cx - 2.2, y: y1, z: cz - 2.4, yaw: Math.PI, tone: 'sapphire', w: 2.3 });
      registerTvSpot({ id: 'villa2f_tv', title: 'Suburb Villa Great Room TV', x: cx - 5.4, y: y1, z: cz - 2.4, yaw: Math.PI * 0.5, modern: true });

      registerStoveSpot({ id: 'villa2f_stove', title: 'Suburb Villa Island Kitchen', x: cx + 2.4, y: y1, z: zN + 0.7, yaw: 0, rustic: false, mealName: 'Herb Crusted Salmon & Risotto' });
      registerFridgeSpot({ id: 'villa2f_fridge', title: 'Suburb Villa Kitchen Fridge', x: cx + 5.2, y: y1, z: zN + 0.7, yaw: 0, rustic: false });
      const vIsl = kit.buildKitchenIsland(true); vIsl.position.set(cx + 2.4, y1, cz - 3.6); townGroup.add(vIsl); addBox(sharedColliders, cx + 2.4, cz - 3.6, 2.4, 1.0);
      const vDin = kit.buildTableSet(6, false); vDin.position.set(cx + 1.8, y1, cz + 0.2); townGroup.add(vDin); addBox(sharedColliders, cx + 1.8, cz + 0.2, 2.2, 1.3);

      registerStudyDesk(townGroup, sharedColliders, { id: 'villa2f_study', title: 'Suburb Villa Home Study', x: cx + 2.2, y: y1, z: cz + 5.4, yaw: Math.PI, dark: true });
      placeToilet(townGroup, sharedColliders, { id: 'villa2f_bath1_toilet', title: '1F Guest Bath Toilet', floor: 0, rustic: false, x: cx - 0.1, y: y1, z: cz + 5.8, yaw: -Math.PI * 0.5 });
      placeVanitySink(townGroup, sharedColliders, { id: 'villa2f_bath1_sink', title: '1F Guest Bath Vanity', floor: 0, rustic: false, x: cx - 2.0, y: y1, z: cz + 5.9, yaw: Math.PI });

      // 2F Furnishings: 3 Bedrooms (Master + Kids + Family) + Full Bath #2 (Tub + Shower + Vanity + Toilet)
      addWallZ(upperGrp, upCols, y2, 3.4, cx - 1.0, zN, zS, cz, 1.3, 0.2, ivoryMat);
      addWallX(upperGrp, upCols, y2, 3.4, cz, xL, cx + 3.2, cx + 0.8, 1.3, 0.2, ivoryMat);
      placeBed(upperGrp, upCols, { id: 'villa2f_master_bed', title: '2F Master King Suite', floor: 1, x: cx - 4.4, y: y2, z: cz - 3.4, yaw: 0, tone: 'rose', w: 1.9, d: 2.2 });
      placeBed(upperGrp, upCols, { id: 'villa2f_bed_2', title: '2F Family Bedroom #2', floor: 1, cottage: true, x: cx - 4.6, y: y2, z: cz + 3.4, yaw: Math.PI * 0.5, tone: 'emerald', w: 1.55, d: 2.05 });
      placeBed(upperGrp, upCols, { id: 'villa2f_bed_3', title: '2F Kids Bedroom #3', floor: 1, cottage: true, x: cx + 1.4, y: y2, z: cz - 3.6, yaw: 0, tone: 'sapphire', w: 1.5, d: 2.0 });
      registerStudyDesk(upperGrp, upCols, { id: 'villa2f_kids_desk', title: '2F Kids Homework Desk', floor: 1, x: cx + 2.0, y: y2, z: cz - 1.2, yaw: Math.PI, dark: false });

      // 2F Full Family Bath
      placeToilet(upperGrp, upCols, { id: 'villa2f_bath2_toilet', title: '2F Master Bath Toilet', floor: 1, rustic: false, x: cx + 0.1, y: y2, z: cz + 5.8, yaw: Math.PI * 0.5 });
      placeVanitySink(upperGrp, upCols, { id: 'villa2f_bath2_sink', title: '2F Master Bath Vanity & Mirror', floor: 1, rustic: false, x: cx + 1.8, y: y2, z: cz + 5.9, yaw: Math.PI });
      if (placeTub) placeTub(upperGrp, upCols, { id: 'villa2f_bath2_tub', title: '2F Soaking Bathtub', floor: 1, rustic: false, x: cx + 2.2, y: y2, z: cz + 2.2, yaw: Math.PI });
      if (placeShower) placeShower(upperGrp, upCols, { id: 'villa2f_bath2_shower', title: '2F Glass Shower', floor: 1, rustic: false, x: cx - 0.1, y: y2, z: cz + 2.2, yaw: Math.PI * 0.5 });

      estateCatalog.push({
        id: 'two_story_suburb_villa',
        title: 'Two-Story Suburb Villa',
        subtitle: 'Middle Class · 2 Full Floors, 3BR, 2BA, Study, Island Kitchen & Garage',
        price: 960,
        x: xL + 2.2, y: y1, z: cz, yaw: Math.PI * 0.5,
      });
    })();

    // Shared runtime helpers object passed to CrownLuxuryMansions (Step 2)
    const sharedState = {
      upperFloorSlabs: upperFloorSlabs,
      stairRamps: stairRamps,
      upperColliderFloors: upperColliderFloors,
      drivableRects: drivableRects,
      parkingBays: parkingBays,
      animatedGates: animatedGates,
      animatedWaterslides: animatedWaterslides,
      zoneBoxes: zoneBoxes,
      estateCatalog: estateCatalog,
      addPart: addPart,
      makeSignTex: makeSignTex,
      makeBannerMat: makeBannerMat,
      registerStoveSpot: registerStoveSpot,
      registerFridgeSpot: registerFridgeSpot,
      registerTvSpot: registerTvSpot,
      registerStudyDesk: registerStudyDesk,
      addGarageStructure: addGarageStructure,
      addDrivewayApron: addDrivewayApron,
      registerDrivableRect: registerDrivableRect,
      registerParkingBay: registerParkingBay,
      giwaDarkMat: giwaDarkMat,
      hanokWoodMat: hanokWoodMat,
      creamPlasterMat: creamPlasterMat,
      darkBronzeMat: darkBronzeMat,
      garageDoorMat: garageDoorMat,
    };

    if (window.CrownLuxuryMansions && typeof window.CrownLuxuryMansions.build === 'function') {
      window.CrownLuxuryMansions.build(ctx, sharedState);
    }

    function groundHeightAtEstates(x, z, yNow) {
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
        if (c.type === 'circle') {
          const dx = x - c.x;
          const dz = z - c.z;
          const minDist = c.r + radius;
          const dSq = dx * dx + dz * dz;
          if (dSq < minDist * minDist && dSq > 0.00001) {
            const dist = Math.sqrt(dSq);
            x = c.x + (dx / dist) * minDist;
            z = c.z + (dz / dist) * minDist;
          }
        } else {
          const cx = Math.max(c.minX, Math.min(c.maxX, x));
          const cz = Math.max(c.minZ, Math.min(c.maxZ, z));
          const dx = x - cx;
          const dz = z - cz;
          const dSq = dx * dx + dz * dz;
          if (dSq < radius * radius) {
            if (dSq > 0.00001) {
              const d = Math.sqrt(dSq);
              x = cx + (dx / d) * radius;
              z = cz + (dz / d) * radius;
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

    function findNearestParkingBay(x, z, maxDist) {
      let best = null;
      let bestSq = typeof maxDist === 'number' ? maxDist * maxDist : Infinity;
      for (let i = 0; i < parkingBays.length; i++) {
        const b = parkingBays[i];
        const dx = b.x - x;
        const dz = b.z - z;
        const dSq = dx * dx + dz * dz;
        if (dSq < bestSq) {
          bestSq = dSq;
          best = b;
        }
      }
      return best;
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
    }

    return {
      groundHeightAtEstates: groundHeightAtEstates,
      isOnUpperFloor: isOnUpperFloor,
      resolveUpperCollision: resolveUpperCollision,
      isExtraDrivable: isExtraDrivable,
      detectZone: detectZone,
      findNearestParkingBay: findNearestParkingBay,
      registerDrivableRect: registerDrivableRect,
      registerParkingBay: registerParkingBay,
      parkingBays: parkingBays,
      estateCatalog: estateCatalog,
      update: update,
      dispose: function () {
        for (let i = 0; i < localMats.length; i++) if (localMats[i] && localMats[i].dispose) localMats[i].dispose();
        for (let j = 0; j < localGeos.length; j++) if (localGeos[j] && localGeos[j].dispose) localGeos[j].dispose();
        for (let k = 0; k < localTex.length; k++) if (localTex[k] && localTex[k].dispose) localTex[k].dispose();
      },
    };
  }

  window.CrownEstatesParking = {
    build: buildEstatesAndParking,
  };
})();
