/* Crown & Scandal 3D — Upper-Class 5-Bedroom Multi-Wing Mansions (Auto-Lifting Multi-Floor Cutaways) */
(function () {
  'use strict';

  function buildLuxuryMansions(ctx, shared) {
    const THREE = ctx.THREE;
    const kit = ctx.kit;
    const townGroup = ctx.townGroup;
    if (!THREE || !kit || !townGroup || !shared) return;

    const sharedColliders = ctx.sharedColliders;
    const walkableFloors = ctx.walkableFloors;
    const cutaways = ctx.cutaways;
    const townZones = ctx.townZones;
    const townDirectory = ctx.townDirectory;
    const townDoors = ctx.townDoors;
    const dynamicNodes = ctx.dynamicNodes;
    const poolZones = ctx.poolZones || [];
    const tvScreens = ctx.tvScreens || [];

    const ivoryMat = ctx.ivoryMat;
    const marbleMat = ctx.marbleMat;
    const whiteMarbleMat = ctx.whiteMarbleMat || marbleMat;
    const parquetMat = ctx.parquetMat;
    const goldMat = ctx.goldMat;
    const glassMat = ctx.clearWindowMat || ctx.glassMat;
    const slateRoofMat = ctx.slateRoofMat;
    const waterMat = ctx.waterMat;
    const terracottaMat = ctx.terracottaMat;
    const pastelPinkWall = ctx.pastelPinkWall;
    const sidewalkMat = ctx.sidewalkMat || ctx.tileFloorMat || whiteMarbleMat;

    const addBox = ctx.addBox;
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
    const tagInteractable = ctx.tagInteractable;
    const registerSpot = ctx.registerSpot;
    const registerDrivableCar = ctx.registerDrivableCar;

    const addPart = shared.addPart;
    const registerStoveSpot = shared.registerStoveSpot;
    const registerFridgeSpot = shared.registerFridgeSpot;
    const registerStudyDesk = shared.registerStudyDesk;
    const addDrivewayApron = shared.addDrivewayApron;

    const glamPinkMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.35, metalness: 0.1 }));
    const glamHotPinkMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.32, metalness: 0.14 }));
    const cinemaVelvetMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x4c1d24, roughness: 0.72 }));
    const acousticWallMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x26232b, roughness: 0.86 }));
    const cinemaScreenMat = kit.keepMat(new THREE.MeshBasicMaterial({ color: 0xe0f2fe }));
    const saunaCedarMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xa46c3e, roughness: 0.7 }));
    const obsidianGlassFrame = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.55 }));
    const travertineMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xeae0cf, roughness: 0.62 }));

    function placeMansionSpaBath(parent, colList, prefix, titlePrefix, floorIdx, x, y, z, yaw, hasBacklit) {
      placeToilet(parent, colList, {
        id: prefix + '_toilet', title: titlePrefix + ' Toilet/Bidet Stall', floor: floorIdx, rustic: false,
        x: x - 1.1, y: y, z: z - 1.0, yaw: yaw || Math.PI * 0.5,
      });
      placeVanitySink(parent, colList, {
        id: prefix + '_vanity', title: titlePrefix + ' Double Marble Vanity', floor: floorIdx, rustic: false,
        x: x + 0.5, y: y, z: z - 1.1, yaw: 0,
      });
      if (hasBacklit) {
        const glow = addPart(parent, kit.g.box1, cinemaScreenMat, 1.35, 0.9, 0.04, x + 0.5, y + 1.55, z - 1.48);
        glow.castShadow = false;
      }
      if (placeTub) {
        placeTub(parent, colList, {
          id: prefix + '_tub', title: titlePrefix + ' Freestanding Soaking Tub', floor: floorIdx, rustic: false,
          x: x + 0.9, y: y, z: z + 0.85, yaw: Math.PI * 0.5,
        });
      }
      if (placeShower) {
        placeShower(parent, colList, {
          id: prefix + '_shower', title: titlePrefix + ' Frameless Glass Rain Shower', floor: floorIdx, rustic: false,
          x: x - 1.0, y: y, z: z + 0.85, yaw: Math.PI * 0.5,
        });
      }
    }

    function placeHomeTheaterRoom(parent, colList, prefix, title, floorIdx, cx, y, cz, exitX, exitZ) {
      // Wide cinema screen along North wall of Theater room + acoustic panels
      const scr = kit.buildCinemaScreenWall(4.8, 2.35);
      scr.position.set(cx, y, cz - 2.35);
      parent.add(scr);
      addPart(parent, kit.g.box1, acousticWallMat, 0.14, 2.6, 4.6, cx - 2.95, y + 1.35, cz);
      addPart(parent, kit.g.box1, acousticWallMat, 0.14, 2.6, 4.6, cx + 2.95, y + 1.35, cz);
      // 2 Tiered Cinema Lounger Rows + Snack/Popcorn Bar on South corner
      addPart(parent, kit.g.box1, cinemaVelvetMat, 4.2, 0.24, 1.4, cx, y + 0.12, cz + 1.4);
      placeSofa(parent, colList, {
        id: prefix + '_row1', title: title + ' Front Tiered Loungers', floor: floorIdx,
        x: cx, y: y, z: cz + 0.15, yaw: Math.PI, tone: 'crimson', w: 3.0,
      });
      placeSofa(parent, colList, {
        id: prefix + '_row2', title: title + ' Back Tiered Cinema Row', floor: floorIdx,
        x: cx, y: y + 0.24, z: cz + 1.45, yaw: Math.PI, tone: 'navy', w: 3.2,
      });
      // Snack & Popcorn Concession Bar
      const snack = kit.buildCashierCounter(prefix + '_snack');
      snack.position.set(cx - 2.1, y, cz + 2.1);
      snack.scale.set(0.75, 0.82, 0.75);
      parent.add(snack);
      addBox(colList, cx - 2.1, cz + 2.1, 1.3, 0.75);

      registerSpot({
        id: prefix + '_cinema',
        title: title + ' Private Home Theater',
        floor: floorIdx,
        category: 'town',
        x: cx,
        y: y,
        z: cz + 0.5,
        radius: 3.4,
        actions: [{
          id: prefix + '_watch_film',
          label: 'Watch 4K Premiere in Tiered Cinema Lounger',
          hint: '+24 Fun/s & +14 Poise/s',
          pose: 'sofa',
          anchor: {
            x: cx, y: y, z: cz + 0.15, yaw: Math.PI, rigOffsetY: -0.45, floorY: y,
            exitX: exitX || cx, exitZ: exitZ || (cz - 0.8), exitYaw: 0,
          },
          rates: { fun: 24, composure: 14, energy: 4 },
          statusText: 'Enjoying a private cinema screening with warm buttered popcorn...',
        }],
      });
    }

    function placeGymSaunaRoom(parent, colList, prefix, title, floorIdx, cx, y, cz) {
      // Treadmill / Workout Bench + Wall Mirror + Cedar Sauna Cabin
      addPart(parent, kit.g.box1, obsidianGlassFrame, 1.8, 0.16, 0.9, cx - 1.2, y + 0.2, cz - 0.8);
      addPart(parent, kit.g.box1, obsidianGlassFrame, 0.16, 1.25, 0.9, cx - 2.0, y + 0.75, cz - 0.8);
      addBox(colList, cx - 1.2, cz - 0.8, 1.9, 1.0);
      addPart(parent, kit.g.box1, saunaCedarMat, 2.2, 2.3, 2.0, cx + 1.3, y + 1.15, cz - 0.7);
      addPart(parent, kit.g.box1, glassMat, 1.0, 1.9, 0.06, cx + 1.3, y + 1.0, cz + 0.32);
      addBox(colList, cx + 1.3, cz - 0.7, 2.2, 2.0);
      registerSpot({
        id: prefix + '_gym',
        title: title + ' Private Gym & Cedar Sauna',
        floor: floorIdx,
        category: 'town',
        x: cx,
        y: y,
        z: cz + 1.1,
        radius: 3.2,
        actions: [
          {
            id: prefix + '_workout',
            label: 'Cardio Run & Strength Session (+Fun / +Poise)',
            hint: '+18 Fun/s & +12 Poise/s',
            pose: 'exercise',
            anchor: { x: cx - 1.2, y: y, z: cz + 0.7, yaw: 0, floorY: y, exitX: cx - 1.2, exitZ: cz + 1.4, exitYaw: 0 },
            rates: { fun: 18, composure: 12, energy: -2.0 },
            statusText: 'Training inside the private estate fitness pavilion...',
          },
          {
            id: prefix + '_sauna',
            label: 'Relax in Warm Cedar Sauna (+20 Hygiene / +18 Poise)',
            hint: '+20 Hygiene/s & +18 Poise/s',
            pose: 'sit',
            anchor: { x: cx + 1.3, y: y, z: cz + 0.85, yaw: 0, rigOffsetY: -0.42, floorY: y, exitX: cx + 1.3, exitZ: cz + 1.5, exitYaw: 0 },
            rates: { hygiene: 20, composure: 18, energy: 8 },
            statusText: 'Unwinding inside the fragrant cedar spa sauna...',
          },
        ],
      });
    }

    function placeWineEspressoBar(parent, colList, prefix, title, floorIdx, x, y, z) {
      const bar = kit.buildCashierCounter(prefix + '_winebar');
      bar.position.set(x, y, z);
      parent.add(bar);
      addBox(colList, x, z, 2.0, 0.9);
      registerSpot({
        id: prefix + '_bar',
        title: title + ' Wine & Espresso Bar',
        floor: floorIdx,
        category: 'town',
        x: x,
        y: y,
        z: z + 1.1,
        radius: 2.8,
        actions: [{
          id: prefix + '_espresso',
          label: 'Pull Craft Espresso & Tasting Glass (+18 Energy / +15 Fun)',
          hint: 'Serves real drink prop (+18 Energy, +15 Fun)',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood) {
              actCtx.orderFood({
                id: prefix + '_espresso_drink',
                name: 'Double Crema Estate Espresso',
                cost: 0, nutrition: 18, fun: 15,
                plateHex: 0xfef3c7, drinkHex: 0x3b2314, mode: 'drink',
              }, actCtx);
            }
          },
        }],
      });
    }

    function buildUpperEstate(cfg) {
      const cx = cfg.cx;
      const cz = cfg.cz;
      const w = 28.0;
      const d = 22.0;
      const xL = cx - w * 0.5;
      const xR = cx + w * 0.5;
      const zN = cz - d * 0.5;
      const zS = cz + d * 0.5;
      const y1 = 0.12;
      const y2 = 4.12;
      const y3 = cfg.isThreeStory ? 8.12 : null;
      const wallM = cfg.wallMat || ivoryMat;
      const floorM = cfg.floorMat || whiteMarbleMat;
      const roofM = cfg.roofMat || slateRoofMat;
      const doorDir = cfg.doorFace || 'W';

      // Lot slab & Exterior Foyer Portico
      addPart(townGroup, kit.g.box1, sidewalkMat, w + 3.0, 0.10, d + 3.0, cx, 0.05, cz);
      addPart(townGroup, kit.g.box1, floorM, w, 0.16, d, cx, 0.08, cz);
      walkableFloors.push({ minX: xL, maxX: xR, minZ: zN, maxZ: zS, y: y1 });

      // 1F Exterior Pierced Walls + Cutaway Group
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

      const floor3Grp = cfg.isThreeStory ? new THREE.Group() : null;
      const u3N = floor3Grp ? new THREE.Group() : null;
      const u3S = floor3Grp ? new THREE.Group() : null;
      const u3E = floor3Grp ? new THREE.Group() : null;
      const u3W = floor3Grp ? new THREE.Group() : null;
      if (floor3Grp) floor3Grp.add(u3N, u3S, u3E, u3W);

      const roofGrp = new THREE.Group();
      townGroup.add(w1N, w1S, w1E, w1W, upperGrp, roofGrp);
      if (floor3Grp) townGroup.add(floor3Grp);

      // Entry doors on 1F
      const gW = [{ type: 'window', center: cz - 6.0, w: 4.5, bottom: 0.45, top: 3.1 }, { type: 'window', center: cz + 6.0, w: 4.5, bottom: 0.45, top: 3.1 }];
      if (doorDir === 'W') gW.push({ type: 'door', center: cz, w: 3.2, top: 3.15 });
      const gE = [{ type: 'window', center: cz - 6.0, w: 4.5, bottom: 0.45, top: 3.1 }, { type: 'window', center: cz + 6.0, w: 4.5, bottom: 0.45, top: 3.1 }];
      if (doorDir === 'E') gE.push({ type: 'door', center: cz, w: 3.2, top: 3.15 });

      buildPiercedWallX({ sillGrp: townGroup, wallGrp: w1N, colList: sharedColliders, yBase: 0, wallH: 3.9, sillH: 0.45, coord: zN, minSpan: xL, maxSpan: xR, thick: 0.30, wallMat: wallM, gaps: [{ type: 'window', center: cx - 7.5, w: 5.5, bottom: 0.45, top: 3.1 }, { type: 'window', center: cx + 7.5, w: 5.5, bottom: 0.45, top: 3.1 }] });
      buildPiercedWallX({ sillGrp: townGroup, wallGrp: w1S, colList: sharedColliders, yBase: 0, wallH: 3.9, sillH: 0.45, coord: zS, minSpan: xL, maxSpan: xR, thick: 0.30, wallMat: wallM, gaps: [{ type: 'window', center: cx - 7.5, w: 5.5, bottom: 0.45, top: 3.1 }, { type: 'door', center: cx, w: 2.8, top: 3.0 }, { type: 'window', center: cx + 7.5, w: 5.5, bottom: 0.45, top: 3.1 }] });
      buildPiercedWallZ({ sillGrp: townGroup, wallGrp: w1W, colList: sharedColliders, yBase: 0, wallH: 3.9, sillH: 0.45, coord: xL, minSpan: zN, maxSpan: zS, thick: 0.30, wallMat: wallM, gaps: gW });
      buildPiercedWallZ({ sillGrp: townGroup, wallGrp: w1E, colList: sharedColliders, yBase: 0, wallH: 3.9, sillH: 0.45, coord: xR, minSpan: zN, maxSpan: zS, thick: 0.30, wallMat: wallM, gaps: gE });

      if (typeof kit.buildHingedDoors === 'function') {
        const dx = doorDir === 'W' ? xL : xR;
        const rot = doorDir === 'W' ? -Math.PI * 0.5 : Math.PI * 0.5;
        const dObj = kit.buildHingedDoors({ width: 3.1, height: 3.05, count: 2, frameMat: goldMat, leafColor: cfg.doorHex || 0xfaf2e4, handleMat: goldMat, glassMat: glassMat, filigree: true });
        dObj.group.position.set(dx, y1, cz);
        dObj.group.rotation.y = rot;
        townGroup.add(dObj.group);
        dObj.group.userData.noMerge = true;
        dObj.group.userData.noFreeze = true;
        dynamicNodes.push(dObj.group);
        const did = 'door_' + cfg.id + '_main';
        tagInteractable(dObj.leftPivot, did);
        tagInteractable(dObj.rightPivot, did);
        townDoors.push({ id: did, title: cfg.title + ' Grand Entry', x: dx, y: y1, z: cz, radius: 4.5, doors: dObj, openRatio: 0, manualOpen: false });
      }

      // 2F Floor Slab (leaving grand curved atrium stairwell opening in center: cx-2.6..cx+2.6, cz-2.6..cz+2.6)
      const col2 = [];
      shared.upperColliderFloors.push({ minY: 2.35, maxY: 6.8, minX: xL - 0.6, maxX: xR + 0.6, minZ: zN - 0.6, maxZ: zS + 0.6, colliders: col2 });
      addPart(upperGrp, kit.g.box1, floorM, 11.4, 0.24, d, cx - 8.3, y2 - 0.12, cz);
      addPart(upperGrp, kit.g.box1, floorM, 11.4, 0.24, d, cx + 8.3, y2 - 0.12, cz);
      addPart(upperGrp, kit.g.box1, floorM, 5.4, 0.24, 8.4, cx, y2 - 0.12, cz - 6.8);
      addPart(upperGrp, kit.g.box1, floorM, 5.4, 0.24, 8.4, cx, y2 - 0.12, cz + 6.8);
      shared.upperFloorSlabs.push({ minX: xL, maxX: cx - 2.6, minZ: zN, maxZ: zS, y: y2, minY: 2.35 });
      shared.upperFloorSlabs.push({ minX: cx + 2.6, maxX: xR, minZ: zN, maxZ: zS, y: y2, minY: 2.35 });
      shared.upperFloorSlabs.push({ minX: cx - 2.6, maxX: cx + 2.6, minZ: zN, maxZ: cz - 2.6, y: y2, minY: 2.35 });
      shared.upperFloorSlabs.push({ minX: cx - 2.6, maxX: cx + 2.6, minZ: cz + 2.6, maxZ: zS, y: y2, minY: 2.35 });

      // Grand Dual / Central Walkable Staircase (1F -> 2F along Z from cz+2.6 south to cz-2.6 north)
      for (let st = 0; st < 14; st++) {
        const sy = y1 + ((st + 0.5) / 14) * (y2 - y1);
        const sz = (cz + 2.5) - ((st + 0.5) / 14) * 5.0;
        addPart(townGroup, kit.g.box1, marbleMat, 3.6, 0.24, 0.44, cx, sy, sz);
      }
      addPart(townGroup, kit.g.box1, goldMat, 0.10, 0.9, 5.2, cx - 1.85, y1 + 2.35, cz, 0.72, 0, 0);
      addPart(townGroup, kit.g.box1, goldMat, 0.10, 0.9, 5.2, cx + 1.85, y1 + 2.35, cz, 0.72, 0, 0);
      shared.stairRamps.push({ minX: cx - 2.2, maxX: cx + 2.2, minZ: cz - 2.6, maxZ: cz + 2.6, axis: 'z', fromCoord: cz + 2.5, toCoord: cz - 2.5, y0: y1, y1: y2 });

      // 2F Exterior Pierced Walls
      buildPiercedWallX({ sillGrp: upperGrp, wallGrp: u2N, colList: col2, yBase: y2, wallH: 3.9, sillH: 0.45, coord: zN, minSpan: xL, maxSpan: xR, thick: 0.28, wallMat: wallM, gaps: [{ type: 'window', center: cx - 7.5, w: 5.5, bottom: 0.45, top: 3.1 }, { type: 'window', center: cx + 7.5, w: 5.5, bottom: 0.45, top: 3.1 }] });
      buildPiercedWallX({ sillGrp: upperGrp, wallGrp: u2S, colList: col2, yBase: y2, wallH: 3.9, sillH: 0.45, coord: zS, minSpan: xL, maxSpan: xR, thick: 0.28, wallMat: wallM, gaps: [{ type: 'window', center: cx - 7.5, w: 5.5, bottom: 0.45, top: 3.1 }, { type: 'window', center: cx + 7.5, w: 5.5, bottom: 0.45, top: 3.1 }] });
      buildPiercedWallZ({ sillGrp: upperGrp, wallGrp: u2W, colList: col2, yBase: y2, wallH: 3.9, sillH: 0.45, coord: xL, minSpan: zN, maxSpan: zS, thick: 0.28, wallMat: wallM, gaps: [{ type: 'window', center: cz - 5.2, w: 4.4, bottom: 0.45, top: 3.1 }, { type: 'window', center: cz + 5.2, w: 4.4, bottom: 0.45, top: 3.1 }] });
      buildPiercedWallZ({ sillGrp: upperGrp, wallGrp: u2E, colList: col2, yBase: y2, wallH: 3.9, sillH: 0.45, coord: xR, minSpan: zN, maxSpan: zS, thick: 0.28, wallMat: wallM, gaps: [{ type: 'window', center: cz - 5.2, w: 4.4, bottom: 0.45, top: 3.1 }, { type: 'window', center: cz + 5.2, w: 4.4, bottom: 0.45, top: 3.1 }] });

      // Roof or 3F Wing
      const roofBaseY = cfg.isThreeStory ? 12.0 : 8.05;
      if (cfg.isThreeStory && floor3Grp && y3 !== null) {
        const col3 = [];
        shared.upperColliderFloors.push({ minY: 6.5, maxY: 12.2, minX: xL - 0.6, maxX: xR + 0.6, minZ: zN - 0.6, maxZ: zS + 0.6, colliders: col3 });
        addPart(floor3Grp, kit.g.box1, floorM, 11.4, 0.24, d, cx - 8.3, y3 - 0.12, cz);
        addPart(floor3Grp, kit.g.box1, floorM, 11.4, 0.24, d, cx + 8.3, y3 - 0.12, cz);
        addPart(floor3Grp, kit.g.box1, floorM, 5.4, 0.24, 8.4, cx, y3 - 0.12, cz - 6.8);
        addPart(floor3Grp, kit.g.box1, floorM, 5.4, 0.24, 8.4, cx, y3 - 0.12, cz + 6.8);
        shared.upperFloorSlabs.push({ minX: xL, maxX: cx - 2.6, minZ: zN, maxZ: zS, y: y3, minY: 6.5 });
        shared.upperFloorSlabs.push({ minX: cx + 2.6, maxX: xR, minZ: zN, maxZ: zS, y: y3, minY: 6.5 });
        shared.upperFloorSlabs.push({ minX: cx - 2.6, maxX: cx + 2.6, minZ: zN, maxZ: cz - 2.6, y: y3, minY: 6.5 });
        shared.upperFloorSlabs.push({ minX: cx - 2.6, maxX: cx + 2.6, minZ: cz + 2.6, maxZ: zS, y: y3, minY: 6.5 });

        for (let st3 = 0; st3 < 14; st3++) {
          const sy3 = y2 + ((st3 + 0.5) / 14) * (y3 - y2);
          const sz3 = (cz + 2.5) - ((st3 + 0.5) / 14) * 5.0;
          addPart(upperGrp, kit.g.box1, marbleMat, 3.6, 0.24, 0.44, cx, sy3, sz3);
        }
        shared.stairRamps.push({ minX: cx - 2.2, maxX: cx + 2.2, minZ: cz - 2.6, maxZ: cz + 2.6, axis: 'z', fromCoord: cz + 2.5, toCoord: cz - 2.5, y0: y2, y1: y3 });

        buildPiercedWallX({ sillGrp: floor3Grp, wallGrp: u3N, colList: col3, yBase: y3, wallH: 3.8, sillH: 0.45, coord: zN, minSpan: xL, maxSpan: xR, thick: 0.26, wallMat: wallM, gaps: [{ type: 'window', center: cx - 7.5, w: 5.5, bottom: 0.45, top: 3.0 }, { type: 'window', center: cx + 7.5, w: 5.5, bottom: 0.45, top: 3.0 }] });
        buildPiercedWallX({ sillGrp: floor3Grp, wallGrp: u3S, colList: col3, yBase: y3, wallH: 3.8, sillH: 0.45, coord: zS, minSpan: xL, maxSpan: xR, thick: 0.26, wallMat: wallM, gaps: [{ type: 'window', center: cx - 7.5, w: 5.5, bottom: 0.45, top: 3.0 }, { type: 'door', center: cx, w: 3.2, top: 3.0 }, { type: 'window', center: cx + 7.5, w: 5.5, bottom: 0.45, top: 3.0 }] });
        buildPiercedWallZ({ sillGrp: floor3Grp, wallGrp: u3W, colList: col3, yBase: y3, wallH: 3.8, sillH: 0.45, coord: xL, minSpan: zN, maxSpan: zS, thick: 0.26, wallMat: wallM, gaps: [{ type: 'window', center: cz, w: 8.5, bottom: 0.45, top: 3.0 }] });
        buildPiercedWallZ({ sillGrp: floor3Grp, wallGrp: u3E, colList: col3, yBase: y3, wallH: 3.8, sillH: 0.45, coord: xR, minSpan: zN, maxSpan: zS, thick: 0.26, wallMat: wallM, gaps: [{ type: 'window', center: cz, w: 8.5, bottom: 0.45, top: 3.0 }] });

        // Penthouse 3F Suite #4, VIP/Staff Suite #5, Bath #4, Private Gym/Sauna
        addWallZ(floor3Grp, col3, y3, 3.6, cx - 3.0, zN, zS, cz, 1.4, 0.22, wallM);
        addWallZ(floor3Grp, col3, y3, 3.6, cx + 3.0, zN, zS, cz, 1.4, 0.22, wallM);
        addWallX(floor3Grp, col3, y3, 3.6, cz, xL, cx - 3.0, cx - 5.2, 1.3, 0.22, wallM);
        addWallX(floor3Grp, col3, y3, 3.6, cz, cx + 3.0, xR, cx + 5.2, 1.3, 0.22, wallM);

        placeBed(floor3Grp, col3, { id: cfg.id + '_bed_4', title: cfg.title + ' 3F Guest Suite #4', floor: 2, x: cx - 8.5, y: y3, z: cz - 5.5, yaw: 0, tone: 'rose', w: 1.85, d: 2.15 });
        placeBed(floor3Grp, col3, { id: cfg.id + '_bed_5', title: cfg.title + ' 3F VIP / Staff Suite #5', floor: 2, x: cx + 8.5, y: y3, z: cz - 5.5, yaw: 0, tone: 'champagne', w: 1.85, d: 2.15 });
        placeMansionSpaBath(floor3Grp, col3, cfg.id + '_bath4', cfg.title + ' 3F Spa Bath #4', 2, cx - 8.5, y3, cz + 5.5, Math.PI * 0.5, true);
        placeGymSaunaRoom(floor3Grp, col3, cfg.id + '_gym3', cfg.title + ' 3F Gym & Sauna', 2, cx + 8.5, y3, cz + 5.5);

        // 3F South Terrace Balcony overlooking Resort Pool
        addPart(floor3Grp, kit.g.box1, glamPinkMat, 8.0, 0.22, 4.2, cx, y3 - 0.11, zS + 2.1);
        shared.upperFloorSlabs.push({ minX: cx - 4.0, maxX: cx + 4.0, minZ: zS, maxZ: zS + 4.2, y: y3, minY: 6.5 });
      }

      // Roof Structure on roofGrp (Auto-lifts when walking anywhere inside!)
      addPart(roofGrp, kit.g.box1, roofM, w + 1.4, 0.42, d + 1.4, cx, roofBaseY + 0.21, cz);
      addPart(roofGrp, kit.g.box1, ivoryMat, w + 1.7, 0.18, d + 1.7, cx, roofBaseY + 0.48, cz);
      if (!cfg.flatRoof) {
        const crownRoof = kit.buildGableRoof(w + 0.4, d * 0.68, 2.8, roofM, ivoryMat, { chimney: true, dormer: true, cupola: true });
        crownRoof.position.set(cx, roofBaseY + 0.42, cz);
        roofGrp.add(crownRoof);
      }

      cutaways.push({
        minX: xL - 0.7, maxX: xR + 0.7, minZ: zN - 0.7, maxZ: zS + 0.7,
        cx: cx, cz: cz,
        roofGrp: roofGrp,
        upperGrp: upperGrp,
        floor3Grp: floor3Grp,
        wallN: w1N, wallS: w1S, wallE: w1E, wallW: w1W,
        upperWalls: { wallN: u2N, wallS: u2S, wallE: u2E, wallW: u2W },
        floor3Walls: floor3Grp ? { wallN: u3N, wallS: u3S, wallE: u3E, wallW: u3W } : null,
        y2Thresh: 2.35,
        y3Thresh: 6.5,
      });

      // --- 1F ROOM PARTITIONS & INTERIOR LUXURY FURNISHINGS ---
      // Left Wing (West): Great Room Lounge + Chandelier + Fireplace + 10-Seat Formal Dining Room
      // Right Wing (East): Chef's Kitchen (Marble Island + Commercial Range + Double Fridge + Wine/Espresso Bar) + Private Home Theater + VIP/Bath #1
      addWallZ(townGroup, sharedColliders, 0, 3.7, cx - 3.6, zN, zS, cz, 1.6, 0.22, wallM);
      addWallZ(townGroup, sharedColliders, 0, 3.7, cx + 3.6, zN, zS, cz, 1.6, 0.22, wallM);
      addWallX(townGroup, sharedColliders, 0, 3.7, cz - 1.2, cx + 3.6, xR, cx + 6.4, 1.5, 0.22, wallM);
      addWallX(townGroup, sharedColliders, 0, 3.7, cz + 4.2, cx + 3.6, xR, cx + 6.4, 1.5, 0.22, wallM);

      // Foyer Chandelier + Grand Columns
      const chand = kit.buildChandelier(true);
      chand.position.set(cx, 3.6, cz);
      townGroup.add(chand);

      // West Wing 1F: Great Room w/ Fireplace + 10-Seat Formal Dining Room
      const fp = kit.buildFireplace(true);
      fp.position.set(xL + 0.65, y1, cz - 5.5);
      fp.rotation.y = Math.PI * 0.5;
      townGroup.add(fp);
      placeSofa(townGroup, sharedColliders, { id: cfg.id + '_great_sofa', title: cfg.title + ' Great Room Sofa', floor: 0, x: cx - 7.8, y: y1, z: cz - 5.5, yaw: -Math.PI * 0.5, tone: cfg.tone || 'champagne', w: 2.8 });
      const din10 = kit.buildTableSet(8, false);
      din10.scale.set(1.32, 1.0, 1.15);
      din10.position.set(cx - 8.8, y1, cz + 5.6);
      townGroup.add(din10);
      addBox(sharedColliders, cx - 8.8, cz + 5.6, 3.6, 1.8);

      // East-North Wing 1F: Chef's Kitchen (Marble Island + Range + Double Fridge + Wine/Espresso Bar)
      registerStoveSpot({ id: cfg.id + '_chef_stove', title: cfg.title + ' Chef Commercial Range', x: cx + 7.4, y: y1, z: zN + 0.75, yaw: 0, rustic: false, mealName: 'Wagyu Filet & Truffle Risotto Tasting' });
      registerFridgeSpot({ id: cfg.id + '_fridge_1', title: cfg.title + ' Sub-Zero Double Fridge A', x: cx + 10.6, y: y1, z: zN + 0.75, yaw: 0, rustic: false });
      registerFridgeSpot({ id: cfg.id + '_fridge_2', title: cfg.title + ' Sub-Zero Double Fridge B', x: cx + 11.7, y: y1, z: zN + 0.75, yaw: 0, rustic: false });
      const isl1 = kit.buildKitchenIsland(true);
      isl1.scale.set(1.45, 1.05, 1.15);
      isl1.position.set(cx + 8.6, y1, cz - 5.8);
      townGroup.add(isl1);
      addBox(sharedColliders, cx + 8.6, cz - 5.8, 3.2, 1.2);
      placeWineEspressoBar(townGroup, sharedColliders, cfg.id, cfg.title, 0, cx + 11.8, y1, cz - 2.6);

      // East-Center Wing 1F: Private Home Theater (tiered loungers, wide screen, acoustic walls, snack bar)
      placeHomeTheaterRoom(townGroup, sharedColliders, cfg.id + '_theater', cfg.title, 0, cx + 8.8, y1, cz + 1.4, cx + 5.6, cz + 1.4);

      // East-South Wing 1F: Spa Pool Powder Bath #1 (OR VIP Suite #5 if 2-story)
      placeMansionSpaBath(townGroup, sharedColliders, cfg.id + '_bath1', cfg.title + ' 1F Spa Washroom #1', 0, cx + 6.4, y1, cz + 7.6, Math.PI * 0.5, true);
      if (!cfg.isThreeStory) {
        placeBed(townGroup, sharedColliders, { id: cfg.id + '_bed_5', title: cfg.title + ' 1F VIP Guest Suite #5', floor: 0, x: cx + 11.2, y: y1, z: cz + 7.6, yaw: -Math.PI * 0.5, tone: 'champagne', w: 1.85, d: 2.15 });
      }

      // --- 2F ROOM PARTITIONS & INTERIOR FURNISHINGS ---
      addWallZ(upperGrp, col2, y2, 3.7, cx - 3.6, zN, zS, cz, 1.6, 0.22, wallM);
      addWallZ(upperGrp, col2, y2, 3.7, cx + 3.6, zN, zS, cz, 1.6, 0.22, wallM);
      addWallX(upperGrp, col2, y2, 3.7, cz, xL, cx - 3.6, cx - 5.8, 1.4, 0.22, wallM);
      addWallX(upperGrp, col2, y2, 3.7, cz, cx + 3.6, xR, cx + 5.8, 1.4, 0.22, wallM);

      // 2F West-North: Master Suite #1 + Walk-in Boutique Closet + Private Balcony + Spa Washroom #2
      placeBed(upperGrp, col2, { id: cfg.id + '_master_bed', title: cfg.title + ' 2F Master Suite #1', floor: 1, x: cx - 7.8, y: y2, z: cz - 6.6, yaw: 0, tone: cfg.tone || 'rose', w: 2.1, d: 2.3 });
      const boutWard = kit.buildWardrobe(false);
      boutWard.position.set(cx - 12.6, y2, cz - 8.4);
      boutWard.rotation.y = Math.PI * 0.5;
      upperGrp.add(boutWard);
      const dres = kit.buildDressingVanity(false);
      dres.position.set(cx - 12.6, y2, cz - 5.6);
      dres.rotation.y = Math.PI * 0.5;
      upperGrp.add(dres);
      placeMansionSpaBath(upperGrp, col2, cfg.id + '_bath2', cfg.title + ' Master Spa En-Suite #2', 1, cx - 10.6, y2, cz - 2.4, Math.PI * 0.5, true);

      // 2F West-South: Suite #2 + Executive Study / Grand Piano Salon
      placeBed(upperGrp, col2, { id: cfg.id + '_bed_2', title: cfg.title + ' 2F Family Suite #2', floor: 1, x: cx - 10.2, y: y2, z: cz + 6.4, yaw: Math.PI * 0.5, tone: 'emerald', w: 1.8, d: 2.1 });
      const piano = kit.buildGrandPiano();
      piano.position.set(cx - 6.4, y2, cz + 7.2);
      upperGrp.add(piano);
      addBox(col2, cx - 6.4, cz + 7.2, 1.8, 1.8);
      registerStudyDesk(upperGrp, col2, { id: cfg.id + '_study', title: cfg.title + ' Executive Study', floor: 1, x: cx - 6.4, y: y2, z: cz + 3.2, yaw: 0, dark: true });

      // 2F East-North & East-South: Suite #3, Spa Washroom #3, and if 2-story -> Suite #4 & Gym/Sauna
      placeBed(upperGrp, col2, { id: cfg.id + '_bed_3', title: cfg.title + ' 2F Family Suite #3', floor: 1, x: cx + 7.8, y: y2, z: cz - 6.4, yaw: 0, tone: 'sapphire', w: 1.8, d: 2.1 });
      placeMansionSpaBath(upperGrp, col2, cfg.id + '_bath3', cfg.title + ' 2F Guest Spa Bath #3', 1, cx + 10.8, y2, cz - 2.4, Math.PI * 0.5, true);
      if (!cfg.isThreeStory) {
        placeBed(upperGrp, col2, { id: cfg.id + '_bed_4', title: cfg.title + ' 2F Family Suite #4', floor: 1, x: cx + 7.8, y: y2, z: cz + 6.8, yaw: Math.PI * 0.5, tone: 'navy', w: 1.8, d: 2.1 });
        placeGymSaunaRoom(upperGrp, col2, cfg.id + '_gym2', cfg.title + ' 2F Gym & Sauna', 1, cx + 11.4, y2, cz + 6.4);
        placeMansionSpaBath(upperGrp, col2, cfg.id + '_bath4', cfg.title + ' 2F Spa Bath #4', 1, cx + 5.6, y2, cz + 7.8, Math.PI * 0.5, true);
      }

      // Resort Swimming Pool (South Terrace for Malibu & Tartosa, East Terrace for Del Sol)
      const pX = cfg.poolX;
      const pZ = cfg.poolZ;
      const pW = cfg.poolW || 13.0;
      const pD = cfg.poolD || 7.2;
      addPart(townGroup, kit.g.box1, travertineMat, pW + 2.4, 0.14, pD + 2.4, pX, 0.07, pZ);
      addPart(townGroup, kit.g.box1, waterMat, pW, 0.06, pD, pX, 0.12, pZ);
      const lg1 = kit.buildPoolLounger(cfg.tone || 'rose'); lg1.position.set(pX - 4.0, 0.14, pZ + pD * 0.5 + 0.9); townGroup.add(lg1);
      const lg2 = kit.buildPoolLounger(cfg.tone || 'rose'); lg2.position.set(pX + 4.0, 0.14, pZ + pD * 0.5 + 0.9); townGroup.add(lg2);
      poolZones.push({ minX: pX - pW * 0.5, maxX: pX + pW * 0.5, minZ: pZ - pD * 0.5, maxZ: pZ + pD * 0.5, waterY: 0.16 });
      registerSpot({
        id: cfg.id + '_pool',
        title: cfg.title + ' Resort Infinity Pool',
        floor: 0,
        category: 'toilets',
        x: pX,
        y: 0.15,
        z: pZ,
        radius: 5.5,
        actions: [{
          id: cfg.id + '_swim',
          label: 'Dive Into Resort Pool',
          hint: '+20 Fun/s & +14 Hygiene/s',
          instant: true,
          onInstant: function (actCtx) {
            actCtx.playerCtrl.teleport(pX, pZ, 0, 0.16);
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 16, hygiene: 14 });
            actCtx.toast('Splashed into ' + cfg.title + ' Resort Pool!');
          },
        }],
      });

      // Showcase Multi-Car Garage + Motor Court Apron + 2 Luxury Drivable Vehicles
      const gX = cfg.garageX;
      const gZ = cfg.garageZ;
      addPart(townGroup, kit.g.box1, glassMat, 9.2, 3.6, 0.14, gX, 1.8, gZ - 3.6);
      addPart(townGroup, kit.g.box1, obsidianGlassFrame, 9.4, 0.25, 7.6, gX, 3.65, gZ);
      addDrivewayApron(cfg.driveMinX, cfg.driveMaxX, cfg.driveMinZ, cfg.driveMaxZ, {
        id: 'bay_' + cfg.id + '_motorcourt', label: cfg.title + ' Showcase Motor Court', x: gX, z: gZ - 1.6, yaw: cfg.carYaw || 0,
      });

      if (typeof registerDrivableCar === 'function' && Array.isArray(cfg.cars)) {
        cfg.cars.forEach(function (carCfg) {
          registerDrivableCar({
            id: carCfg.id,
            title: carCfg.title,
            paintHex: carCfg.paintHex,
            isSuv: Boolean(carCfg.isSuv),
            isConvertible: Boolean(carCfg.isConvertible),
            x: carCfg.x,
            z: carCfg.z,
            yaw: carCfg.yaw || 0,
            inDirectory: true,
            gossipText: carCfg.gossipText,
          });
        });
      }

      // Directory & Zone Registration
      const teleX = doorDir === 'W' ? xL + 3.2 : xR - 3.2;
      const teleYaw = doorDir === 'W' ? -Math.PI * 0.5 : Math.PI * 0.5;
      const dirEntry = {
        id: cfg.id,
        title: cfg.title,
        floor: 0,
        category: 'town',
        shortcut: true,
        x: teleX,
        y: y1,
        z: cz,
        radius: 4.5,
        actions: [{
          id: 'visit_' + cfg.id,
          label: 'Enter & Tour ' + cfg.title,
          hint: '5 Bedrooms · Home Theater · Chef Kitchen · Gym & Pool',
          instant: true,
          onInstant: function (actCtx) {
            actCtx.playerCtrl.teleport(teleX, cz, teleYaw, y1);
            actCtx.toast('Welcome inside ' + cfg.title + ' — roof & floors lift automatically!');
          },
        }],
      };
      registerSpot(dirEntry);
      townDirectory.push(dirEntry);
      shared.zoneBoxes.push({ minX: xL - 6, maxX: xR + 6, minZ: zN - 6, maxZ: zS + 14, label: cfg.title });
      shared.estateCatalog.push({
        id: cfg.id,
        title: cfg.title,
        subtitle: cfg.subtitle,
        price: cfg.price || 4800,
        x: teleX, y: y1, z: cz, yaw: teleYaw,
      });

      return { floor3Grp: floor3Grp, upperGrp: upperGrp, cx: cx, cz: cz, y1: y1, y2: y2, y3: y3 };
    }

    // -----------------------------------------------------------
    // 1) MALIBU-SEOUL BARBIE DREAMHOUSE MANSION (x = -46, z = -108)
    //    3 Full Floors + 3-Story Pink Spiral Waterslide + Glam Boutique Closet + Pink Convertible
    // -----------------------------------------------------------
    const barbie = buildUpperEstate({
      id: 'malibu_barbie_dreamhouse',
      title: 'Malibu-Seoul Barbie Dreamhouse Mansion',
      subtitle: 'Upper Class · 3 Floors, 5 Bedrooms, 4 Spa Baths, Theater & 3-Story Spiral Waterslide',
      price: 5800,
      cx: -46.0, cz: -108.0,
      isThreeStory: true,
      flatRoof: true,
      wallMat: pastelPinkWall,
      floorMat: whiteMarbleMat,
      roofMat: glamPinkMat,
      doorFace: 'W',
      doorHex: 0xf472b6,
      tone: 'rose',
      poolX: -46.0, poolZ: -91.5, poolW: 13.0, poolD: 6.8,
      garageX: -54.0, garageZ: -124.5,
      driveMinX: -66.5, driveMaxX: -48.0, driveMinZ: -129.0, driveMaxZ: -119.5,
      carYaw: -Math.PI * 0.5,
      cars: [
        {
          id: 'dreamhouse_pink_convertible',
          title: 'Malibu-Seoul Signature Pink Convertible',
          paintHex: '#f472b6',
          isConvertible: true,
          x: -54.0, z: -122.4, yaw: -Math.PI * 0.5,
          gossipText: 'Signature Pink Convertible glides out of the Malibu-Seoul Dreamhouse motor court!',
        },
        {
          id: 'dreamhouse_glam_suv',
          title: 'Dreamhouse Pearl Rose Luxury SUV',
          paintHex: '#f8e1e7',
          isSuv: true,
          x: -54.0, z: -126.4, yaw: -Math.PI * 0.5,
          gossipText: 'Pearl Rose Luxury SUV pulls up to the Barbie Dreamhouse!',
        },
      ],
    });

    // Build 3-Story Pink Spiral Waterslide from 3F South Terrace (y = 8.12) into Resort Pool (-46, -91.5)!
    if (barbie) {
      const slideGrp = new THREE.Group();
      const sCount = 28;
      for (let i = 0; i < sCount; i++) {
        const t = i / (sCount - 1);
        const ang = t * Math.PI * 2.35;
        const rad = 2.0 + (1 - t) * 0.5;
        const sx = -46.0 + Math.sin(ang) * rad;
        const sz = -94.2 + Math.cos(ang) * rad + t * 2.2;
        const sy = 8.15 * (1 - t) + 0.35 * t;
        addPart(slideGrp, kit.g.box1, i % 2 === 0 ? glamHotPinkMat : glamPinkMat, 1.15, 0.16, 0.72, sx, sy, sz, -0.34, ang, 0);
      }
      // Central chrome slide support pole
      addPart(slideGrp, kit.g.cyl1, goldMat, 0.24, 8.2, 0.24, -46.0, 4.1, -93.6);
      townGroup.add(slideGrp);
      tagInteractable(slideGrp, 'dreamhouse_spiral_waterslide');
      registerSpot({
        id: 'dreamhouse_spiral_waterslide',
        title: '3-Story Spiral Waterslide',
        floor: 2,
        category: 'toilets',
        x: -46.0,
        y: 8.12,
        z: -95.2,
        radius: 3.5,
        actions: [{
          id: 'ride_dreamhouse_slide',
          label: 'Splash Down 3-Story Spiral Waterslide Into Pool!',
          hint: '+30 Fun & +15 Poise instant splash arrival',
          instant: true,
          onInstant: function (actCtx) {
            actCtx.playerCtrl.teleport(-46.0, -91.2, 0, 0.16);
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 30, composure: 15, hygiene: 10 });
            actCtx.toast('Wheee!! Spiraled down 3 stories straight into the Dreamhouse Resort Pool!');
          },
        }],
      });
    }

    // -----------------------------------------------------------
    // 2) TARTOSA ARCHED MEDICAL PALAZZO (x = -46, z = -152)
    // -----------------------------------------------------------
    buildUpperEstate({
      id: 'tartosa_medical_palazzo',
      title: 'Tartosa Arched Medical Palazzo',
      subtitle: 'Upper Class · Limestone Arches, 5 Bedrooms, 4 Spa Baths, Home Theater & Pool',
      price: 5400,
      cx: -46.0, cz: -152.0,
      isThreeStory: false,
      flatRoof: false,
      wallMat: travertineMat,
      floorMat: whiteMarbleMat,
      roofMat: terracottaMat,
      doorFace: 'W',
      doorHex: 0x7c4a32,
      tone: 'champagne',
      poolX: -46.0, poolZ: -135.5, poolW: 13.0, poolD: 6.8,
      garageX: -54.0, garageZ: -168.0,
      driveMinX: -66.5, driveMaxX: -48.0, driveMinZ: -172.0, driveMaxZ: -163.0,
      carYaw: -Math.PI * 0.5,
      cars: [
        {
          id: 'palazzo_crimson_spider',
          title: 'Tartosa Crimson Spider Roadster',
          paintHex: '#9f1239',
          isConvertible: true,
          x: -54.0, z: -166.0, yaw: -Math.PI * 0.5,
          gossipText: 'Tartosa Crimson Spider cruises away from the Medical Palazzo!',
        },
        {
          id: 'palazzo_grand_sedan',
          title: 'Chief Physician’s Limestone Touring Sedan',
          paintHex: '#334155',
          isSuv: false,
          x: -54.0, z: -170.0, yaw: -Math.PI * 0.5,
          gossipText: 'Palazzo Chief Physician glides down Willow Parkway!',
        },
      ],
    });

    // -----------------------------------------------------------
    // 3) DEL SOL CLIFFSIDE GLASS ESTATE (x = +274, z = -98)
    // -----------------------------------------------------------
    buildUpperEstate({
      id: 'delsol_glass_estate',
      title: 'Del Sol Cliffside Glass Estate',
      subtitle: 'Upper Class · Cantilevered Glass Architecture, 5 Bedrooms, 4 Spa Baths, Theater & Infinity Pool',
      price: 6200,
      cx: 274.0, cz: -98.0,
      isThreeStory: false,
      flatRoof: true,
      wallMat: glassMat,
      floorMat: whiteMarbleMat,
      roofMat: obsidianGlassFrame,
      doorFace: 'W',
      doorHex: 0x0f172a,
      tone: 'navy',
      poolX: 294.0, poolZ: -98.0, poolW: 8.2, poolD: 14.0,
      garageX: 263.5, garageZ: -114.5,
      driveMinX: 251.5, driveMaxX: 270.0, driveMinZ: -119.5, driveMaxZ: -101.0,
      carYaw: -Math.PI * 0.5,
      cars: [
        {
          id: 'delsol_obsidian_coupe',
          title: 'Del Sol Obsidian Hypercar Spyder',
          paintHex: '#111827',
          isConvertible: true,
          x: 263.5, z: -112.5, yaw: -Math.PI * 0.5,
          gossipText: 'Del Sol Obsidian Hypercar roars down the East Cliffside Boulevard!',
        },
        {
          id: 'delsol_glacier_suv',
          title: 'Del Sol Glacier Executive SUV',
          paintHex: '#f8fafc',
          isSuv: true,
          x: 263.5, z: -116.5, yaw: -Math.PI * 0.5,
          gossipText: 'Glacier Executive SUV glides out of the Del Sol Glass Estate!',
        },
      ],
    });
  }

  window.CrownLuxuryMansions = {
    build: buildLuxuryMansions,
  };
})();
