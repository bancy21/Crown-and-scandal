/* Crown & Scandal 3D — Part 2: Versailles Hedge Maze, Primary Academy + Playground, Campus Cafeteria & Tiered Lecture Hall, Sports Grounds, Royal Riviera Airfield & Flyable 3D Private Jet */
(function () {
  'use strict';

  function makeCanvasSignTexture(THREE, width, height, drawFn) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const g = canvas.getContext('2d');
    if (g) drawFn(g, width, height);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // -----------------------------------------------------------
  // 1. VERSAILLES FORMAL HEDGE MAZE (Castle West Parterre Gardens)
  // -----------------------------------------------------------
  function buildHedgeMaze(ctx) {
    const THREE = ctx.THREE;
    const kit = ctx.kit;
    const scene = ctx.scene;
    if (!THREE || !kit || !scene) return null;

    const sharedColliders = ctx.sharedColliders;
    const boxwoodMat = ctx.boxwoodMat;
    const whiteMarbleMat = ctx.whiteMarbleMat;
    const goldMat = ctx.goldMat;
    const ivoryMat = ctx.ivoryMat;
    const grassMat = ctx.grassMat;
    const addBox = ctx.addBox;
    const addCircle = ctx.addCircle;
    const tagInteractable = ctx.tagInteractable;
    const registerSpot = ctx.registerSpot;

    const mazeCx = -28.0;
    const mazeCz = 34.0;
    const mazeW = 12.6;
    const mazeD = 9.8;

    const mazeGroup = new THREE.Group();
    mazeGroup.name = 'palace_hedge_maze';
    scene.add(mazeGroup);

    // Lush emerald turf lawn base (y = 0.12)
    const lawn = new THREE.Mesh(new THREE.BoxGeometry(mazeW + 0.4, 0.12, mazeD + 0.4), grassMat);
    lawn.position.set(mazeCx, 0.06, mazeCz);
    lawn.receiveShadow = true;
    mazeGroup.add(lawn);

    // Gravel labyrinth inner paths (y = 0.128)
    const gravelMat = new THREE.MeshStandardMaterial({ color: 0xefe4d0, roughness: 0.82 });
    const gravelPad = new THREE.Mesh(new THREE.BoxGeometry(mazeW - 0.6, 0.03, mazeD - 0.6), gravelMat);
    gravelPad.position.set(mazeCx, 0.12, mazeCz);
    gravelPad.receiveShadow = true;
    mazeGroup.add(gravelPad);

    // Central Octagonal Marble Plaza (y = 0.16)
    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.85, 0.08, 8), whiteMarbleMat);
    plaza.position.set(mazeCx, 0.14, mazeCz);
    plaza.receiveShadow = true;
    mazeGroup.add(plaza);

    // Gilded Celestial Armillary Sphere Monument at center
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.48, 1.05, 8), whiteMarbleMat);
    ped.position.set(mazeCx, 0.68, mazeCz);
    mazeGroup.add(ped);
    addCircle(sharedColliders, mazeCx, mazeCz, 0.56);

    const ringA = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.045, 8, 20), goldMat);
    ringA.position.set(mazeCx, 1.65, mazeCz);
    ringA.rotation.x = 0.55;
    mazeGroup.add(ringA);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 8, 20), goldMat);
    ringB.position.set(mazeCx, 1.65, mazeCz);
    ringB.rotation.y = Math.PI * 0.5;
    ringB.rotation.x = -0.45;
    mazeGroup.add(ringB);
    const coreOrb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), goldMat);
    coreOrb.position.set(mazeCx, 1.65, mazeCz);
    mazeGroup.add(coreOrb);
    tagInteractable(ped, 'palace_hedge_maze');
    tagInteractable(coreOrb, 'palace_hedge_maze');

    // Two Romantic Marble Garden Benches inside central plaza
    const benchVelvet = new THREE.MeshStandardMaterial({ color: 0xd98fa0, roughness: 0.72 });
    [
      { dx: -1.15, dz: 0, yaw: Math.PI * 0.5 },
      { dx: 1.15, dz: 0, yaw: -Math.PI * 0.5 },
    ].forEach(function (b) {
      const bg = typeof kit.buildGardenBench === 'function'
        ? kit.buildGardenBench(whiteMarbleMat, ivoryMat, benchVelvet, 'palace_hedge_maze')
        : new THREE.Group();
      bg.position.set(mazeCx + b.dx, 0.16, mazeCz + b.dz);
      bg.rotation.y = b.yaw;
      mazeGroup.add(bg);
      tagInteractable(bg, 'palace_hedge_maze');
      addBox(sharedColliders, mazeCx + b.dx, mazeCz + b.dz, 0.55, 1.35);
    });

    // Walkable Labyrinth Hedge Wall Segments (1.55m tall trimmed boxwood walls + corner finials)
    // Outer rectangle leaves clean 2.0m North (z = 29.1) & South (z = 38.9) arch entrances!
    const hH = 1.55;
    const hT = 0.38;
    const wallSpecs = [
      // North Perimeter (gap [-29.0 .. -27.0])
      { cx: mazeCx - 3.65, cz: mazeCz - mazeD * 0.5, w: 5.3, d: hT },
      { cx: mazeCx + 3.65, cz: mazeCz - mazeD * 0.5, w: 5.3, d: hT },
      // South Perimeter (gap [-29.0 .. -27.0])
      { cx: mazeCx - 3.65, cz: mazeCz + mazeD * 0.5, w: 5.3, d: hT },
      { cx: mazeCx + 3.65, cz: mazeCz + mazeD * 0.5, w: 5.3, d: hT },
      // West & East Perimeter (gap at middle z = 34.0)
      { cx: mazeCx - mazeW * 0.5, cz: mazeCz - 2.95, w: hT, d: 3.9 },
      { cx: mazeCx - mazeW * 0.5, cz: mazeCz + 2.95, w: hT, d: 3.9 },
      { cx: mazeCx + mazeW * 0.5, cz: mazeCz - 2.95, w: hT, d: 3.9 },
      { cx: mazeCx + mazeW * 0.5, cz: mazeCz + 2.95, w: hT, d: 3.9 },
      // Inner Concentric Maze Ring Walls (with >1.8m wide aisles on every path!)
      { cx: mazeCx - 1.9, cz: mazeCz - 2.55, w: 4.4, d: hT },
      { cx: mazeCx + 2.5, cz: mazeCz - 2.55, w: 3.2, d: hT },
      { cx: mazeCx - 2.5, cz: mazeCz + 2.55, w: 3.2, d: hT },
      { cx: mazeCx + 1.9, cz: mazeCz + 2.55, w: 4.4, d: hT },
      // Vertical Maze Baffles
      { cx: mazeCx - 4.1, cz: mazeCz - 0.45, w: hT, d: 3.8 },
      { cx: mazeCx + 4.1, cz: mazeCz + 0.45, w: hT, d: 3.8 },
      { cx: mazeCx - 2.2, cz: mazeCz + 0.45, w: hT, d: 2.2 },
      { cx: mazeCx + 2.2, cz: mazeCz - 0.45, w: hT, d: 2.2 },
    ];

    const hedgeInst = new THREE.InstancedMesh(kit.g.cushion || new THREE.BoxGeometry(1, 1, 1), boxwoodMat, wallSpecs.length);
    const hDummy = new THREE.Object3D();
    wallSpecs.forEach(function (ws, wi) {
      hDummy.position.set(ws.cx, hH * 0.5 + 0.08, ws.cz);
      hDummy.rotation.set(0, 0, 0);
      hDummy.scale.set(ws.w, hH, ws.d);
      hDummy.updateMatrix();
      hedgeInst.setMatrixAt(wi, hDummy.matrix);
      addBox(sharedColliders, ws.cx, ws.cz, ws.w, ws.d, true);
    });
    hedgeInst.castShadow = true;
    hedgeInst.receiveShadow = true;
    hedgeInst.computeBoundingSphere();
    mazeGroup.add(hedgeInst);

    // 4 Corner Boxwood Topiary Urns at N/S Entrances
    const urnSpots = [
      [mazeCx - 1.15, mazeCz - mazeD * 0.5],
      [mazeCx + 1.15, mazeCz - mazeD * 0.5],
      [mazeCx - 1.15, mazeCz + mazeD * 0.5],
      [mazeCx + 1.15, mazeCz + mazeD * 0.5],
    ];
    const urnInst = new THREE.InstancedMesh(kit.g.vaseUrn || new THREE.CylinderGeometry(0.28, 0.22, 0.55, 8), whiteMarbleMat, urnSpots.length);
    const orbInst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.32, 10, 8), boxwoodMat, urnSpots.length);
    urnSpots.forEach(function (us, ui) {
      hDummy.position.set(us[0], 1.56, us[1]);
      hDummy.scale.set(2.4, 1.75, 2.4);
      hDummy.updateMatrix();
      urnInst.setMatrixAt(ui, hDummy.matrix);
      hDummy.position.set(us[0], 2.28, us[1]);
      hDummy.scale.set(1, 1, 1);
      hDummy.updateMatrix();
      orbInst.setMatrixAt(ui, hDummy.matrix);
    });
    urnInst.computeBoundingSphere();
    orbInst.computeBoundingSphere();
    mazeGroup.add(urnInst, orbInst);

    const mazeSpot = {
      id: 'palace_hedge_maze',
      title: 'Versailles Royal Hedge Maze & Rotunda',
      floor: 0,
      category: 'gardens',
      shortcut: true,
      x: mazeCx,
      y: 0.16,
      z: mazeCz,
      radius: 4.6,
      actions: [
        {
          id: 'solve_hedge_maze',
          label: 'Navigate & Solve Royal Hedge Labyrinth',
          hint: '+28 Fun, +16 Poise & +3 Crown Dispatch Clout',
          instant: true,
          onInstant: function (actCtx) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 28, composure: 16 });
            if (actCtx.game && actCtx.game.reputation) {
              actCtx.game.reputation.clout = Math.min(100, (actCtx.game.reputation.clout || 50) + 3);
            }
            if (actCtx.game) {
              if (!Array.isArray(actCtx.game.gossipLog)) actCtx.game.gossipLog = [];
              actCtx.game.gossipLog.unshift({
                day: (actCtx.game.world && actCtx.game.world.day) || 1,
                text: 'Crown Dispatch: Princess raced courtiers to the gilded center of the Versailles Hedge Maze!',
              });
            }
            actCtx.toast('Conquered the Versailles Hedge Maze! (+28 Fun, +3 Clout)');
          },
        },
        {
          id: 'hedge_maze_bench',
          label: 'Sit in Secret Rotunda Sanctuary',
          hint: '+12 Energy/s, +14 Fun/s & +10 Poise/s',
          pose: 'sit',
          anchor: {
            x: mazeCx - 1.15, y: 0.16, z: mazeCz, yaw: Math.PI * 0.5, rigOffsetY: -0.44,
            floorY: 0.16, exitX: mazeCx, exitZ: mazeCz + 1.2, exitYaw: 0,
            partnerAnchor: { x: mazeCx + 1.15, y: 0.16, z: mazeCz, yaw: -Math.PI * 0.5, rigOffsetY: -0.44 },
          },
          rates: { energy: 12, fun: 14, composure: 10 },
          statusText: 'Whispering secrets inside the sunlit Versailles Hedge Maze rotunda...',
        },
        {
          id: 'hedge_maze_photo',
          label: 'Pose at Celestial Armillary Sphere (+2 Clout)',
          hint: '+20 Fun & +14 Poise',
          instant: true,
          onInstant: function (actCtx) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 20, composure: 14 });
            if (actCtx.game && actCtx.game.reputation) {
              actCtx.game.reputation.clout = Math.min(100, (actCtx.game.reputation.clout || 50) + 2);
            }
            actCtx.toast('Gilded labyrinth portrait captured! (+2 Clout)');
          },
        },
      ],
    };
    registerSpot(mazeSpot);

    return {
      group: mazeGroup,
      spot: mazeSpot,
      bounds: { minX: mazeCx - mazeW * 0.5 - 0.3, maxX: mazeCx + mazeW * 0.5 + 0.3, minZ: mazeCz - mazeD * 0.5 - 0.3, maxZ: mazeCz + mazeD * 0.5 + 0.3 },
      dispose: function () {
        gravelMat.dispose();
        benchVelvet.dispose();
      },
    };
  }

  // -----------------------------------------------------------
  // 2. PART 2 TOWN EXPANSION: PRIMARY ACADEMY + PLAYGROUND,
  //    CAFETERIA, LECTURE HALL, SPORTS GROUNDS & ROYAL AIRFIELD + JET
  // -----------------------------------------------------------
  function buildTownPart2(ctx) {
    const THREE = ctx.THREE;
    const kit = ctx.kit;
    const townGroup = ctx.townGroup;
    if (!THREE || !kit || !townGroup) return null;

    const sharedColliders = ctx.sharedColliders;
    const walkableFloors = ctx.walkableFloors;
    const townZones = ctx.townZones;
    const townDirectory = ctx.townDirectory;
    const dynamicNodes = ctx.dynamicNodes;

    const ivoryMat = ctx.ivoryMat;
    const marbleMat = ctx.marbleMat;
    const whiteMarbleMat = ctx.whiteMarbleMat || marbleMat;
    const parquetMat = ctx.parquetMat;
    const goldMat = ctx.goldMat;
    const glassMat = ctx.glassMat;
    const slateRoofMat = ctx.slateRoofMat;
    const boxwoodMat = ctx.boxwoodMat;
    const sidewalkMat = ctx.sidewalkMat;
    const asphaltMat = ctx.asphaltMat;
    const terracottaMat = ctx.terracottaMat;
    const pastelPinkWall = ctx.pastelPinkWall;
    const butterWallMat = ctx.butterWallMat;
    const tileFloorMat = ctx.tileFloorMat;

    const cutaways = ctx.cutaways || [];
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
    const tagInteractable = ctx.tagInteractable;
    const registerSpot = ctx.registerSpot;
    const addEnterableLot = ctx.addEnterableLot;
    const addStreetStrip = ctx.addStreetStrip;
    const recordDispatchGossip = ctx.recordDispatchGossip;

    const localMats = [];
    const localTexs = [];
    function keepMat(m) { localMats.push(m); return m; }
    function keepTex(t) { localTexs.push(t); return t; }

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
    // 2A. ROYAL PRIMARY ACADEMY & OUTDOOR PLAYGROUND (West Civic Quarter)
    // -----------------------------------------------------------
    const pri = addEnterableLot({
      id: 'plot_primary_school',
      title: 'Royal Primary Academy',
      signTitle: 'Royal Primary Academy',
      signColor: '#2d688a',
      subtitle: 'Storytime reading rug, junior desks, chalkboard & washroom',
      dirCategory: 'schools',
      x: -233.0, z: 32.0, w: 16.0, d: 11.4,
      wallH: 3.8,
      pitchH: 2.2,
      cupola: true,
      doorFace: 'E',
      doorW: 2.8,
      floorMat: parquetMat, wallMat: butterWallMat, roofMat: terracottaMat,
      shutterMat: kit.palette.fabricColors.sapphire,
    });
    const priPorch = kit.buildFrontPorch(5.4, 2.0, ivoryMat);
    priPorch.rotation.y = Math.PI * 0.5;
    priPorch.position.set(pri.cx + pri.w * 0.5 + 1.0, 0, pri.cz);
    townGroup.add(priPorch);

    // Walkway connecting Primary Academy front porch to N-S Road (x = -218.0)
    const priWalk = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.06, 3.2), sidewalkMat);
    priWalk.position.set(-222.2, 0.03, pri.cz);
    townGroup.add(priWalk);

    const priChalk = kit.buildChalkboardLectern('primary_classroom');
    priChalk.rotation.y = Math.PI * 0.5;
    priChalk.position.set(pri.cx - 6.6, pri.y, pri.cz - 1.2);
    townGroup.add(priChalk);
    tagInteractable(priChalk, 'primary_classroom');
    addBox(sharedColliders, pri.cx - 6.6, pri.cz - 1.2, 1.3, 3.6);

    [[-2.8, -2.2], [-2.8, 1.4], [0.6, -2.2], [0.6, 1.4]].forEach(function (dp, di) {
      const pDesk = kit.buildSchoolDeskSet('primary_classroom');
      pDesk.rotation.y = Math.PI * 0.5;
      pDesk.position.set(pri.cx + dp[0], pri.y, pri.cz + dp[1]);
      townGroup.add(pDesk);
      tagInteractable(pDesk, 'primary_classroom');
      addBox(sharedColliders, pri.cx + dp[0], pri.cz + dp[1], 1.25, 1.1);
      if (di === 0) {
        registerSpot({
          id: 'primary_classroom',
          title: 'Primary Academy Junior Classroom',
          floor: 0,
          category: 'schools',
          shortcut: true,
          x: pri.cx + dp[0], y: pri.y, z: pri.cz + dp[1],
          radius: 4.5,
          actions: [
            {
              id: 'pri_attend_lesson',
              label: 'Join Art & Reading Lesson',
              hint: '+16 Fun/s & +12 Poise/s',
              pose: 'sit_read',
              anchor: { x: pri.cx + dp[0] + 0.55, y: pri.y + 0.08, z: pri.cz + dp[1], yaw: -Math.PI * 0.5, rigOffsetY: -0.45, floorY: pri.y, exitX: pri.cx + 2.8, exitZ: pri.cz, exitYaw: 0 },
              rates: { fun: 16, composure: 12 },
              statusText: 'Helping junior students with reading & pastel sketches...',
            },
            {
              id: 'pri_teach_class',
              label: 'Guest-Teach Royal Kindness & Music (+₡110)',
              hint: '+₡110 Crowns, +20 Fun & +4 Clout',
              instant: true,
              onInstant: function (actCtx) {
                actCtx.game.money = (actCtx.game.money || 0) + 110;
                if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 20, composure: 16 });
                recordDispatchGossip(actCtx, 'Beloved Princess cheered on young scholars as guest teacher at Royal Primary Academy!', 4, 0);
                actCtx.toast('Junior class loved your story lesson! (+₡110, +4 Clout)');
              },
            },
          ],
        });
      }
    });

    const storyRug = kit.buildRug(3.8, 3.0, 'rose');
    storyRug.position.set(pri.cx - 3.6, pri.y, pri.cz + 3.6);
    townGroup.add(storyRug);
    const storyShelf = kit.buildBookshelf('primary_story_corner', false);
    storyShelf.position.set(pri.cx - 5.2, pri.y, pri.cz + 4.8);
    townGroup.add(storyShelf);
    tagInteractable(storyShelf, 'primary_story_corner');
    addBox(sharedColliders, pri.cx - 5.2, pri.cz + 4.8, 1.7, 0.55);
    registerSpot({
      id: 'primary_story_corner',
      title: 'Primary Academy Storytime Rug',
      floor: 0,
      category: 'schools',
      x: pri.cx - 3.6, y: pri.y, z: pri.cz + 3.6,
      radius: 3.4,
      actions: [{
        id: 'pri_read_stories', label: 'Read Kingdom Fairy Tales on Rug', hint: '+14 Fun/s & +12 Poise/s', pose: 'sit_read',
        anchor: { x: pri.cx - 3.6, y: pri.y + 0.04, z: pri.cz + 3.6, yaw: 0, rigOffsetY: -0.78, floorY: pri.y, exitX: pri.cx - 1.5, exitZ: pri.cz + 3.2, exitYaw: 0 },
        rates: { fun: 14, composure: 12 }, statusText: 'Reading illustrated fairy tales on the Primary Academy story rug...',
      }],
    });

    // Enclosed Junior Washroom in NE Corner
    addWallZ(townGroup, sharedColliders, 0, 3.3, pri.cx + 3.8, pri.cz - 5.5, pri.cz - 2.0, pri.cz - 3.8, 1.2, 0.2, butterWallMat);
    addWallX(townGroup, sharedColliders, 0, 3.3, pri.cz - 2.0, pri.cx + 3.8, pri.cx + 7.8, null, 0, 0.2, butterWallMat);
    placeToilet(townGroup, sharedColliders, { id: 'pri_toilet', title: 'Primary Academy Washroom Toilet', floor: 0, rustic: true, x: pri.cx + 6.9, y: pri.y, z: pri.cz - 4.7, yaw: -Math.PI * 0.5 });
    placeVanitySink(townGroup, sharedColliders, { id: 'pri_sink', title: 'Primary Academy Washroom Sink', floor: 0, rustic: true, x: pri.cx + 5.2, y: pri.y, z: pri.cz - 4.8, yaw: 0 });
    townDirectory.push(ctx.spots ? ctx.spots.primary_classroom : { id: 'primary_classroom', title: 'Royal Primary Academy', category: 'schools', actions: [] });

    // JUNIOR OUTDOOR PLAYGROUND (x = -233.0, z = 9.5)
    const pgX = -233.0;
    const pgZ = 9.5;
    const pgW = 15.6;
    const pgD = 10.6;
    const pgTurfMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x5aa67a, roughness: 0.85 }));
    const pgSlideMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x3b8ed0, roughness: 0.42, metalness: 0.1 }));
    const pgRedMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xc9425a, roughness: 0.5 }));
    const pgWoodMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x8c5e3c, roughness: 0.72 }));

    const pgPad = new THREE.Mesh(new THREE.BoxGeometry(pgW, 0.16, pgD), pgTurfMat);
    pgPad.position.set(pgX, 0.04, pgZ);
    pgPad.receiveShadow = true;
    townGroup.add(pgPad);
    walkableFloors.push({ minX: pgX - pgW * 0.5, maxX: pgX + pgW * 0.5, minZ: pgZ - pgD * 0.5, maxZ: pgZ + pgD * 0.5, y: 0.08 });

    // Playground Walkway connecting to Road x = -218.0
    const pgWalk = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.06, 3.0), sidewalkMat);
    pgWalk.position.set(-222.6, 0.03, pgZ);
    townGroup.add(pgWalk);

    // Picket Fence Perimeter (open East entry gap z: 7.5..11.5)
    [
      [pgX, pgZ - pgD * 0.5, pgW, 0.2],
      [pgX, pgZ + pgD * 0.5, pgW, 0.2],
      [pgX - pgW * 0.5, pgZ, 0.2, pgD],
      [pgX + pgW * 0.5, pgZ - 3.65, 0.2, 3.3],
      [pgX + pgW * 0.5, pgZ + 3.65, 0.2, 3.3],
    ].forEach(function (fn) {
      const alongX = fn[2] >= fn[3];
      const segLen = alongX ? fn[2] : fn[3];
      if (typeof kit.buildPicketFence === 'function') {
        const pf = kit.buildPicketFence(segLen, 0.9, ivoryMat);
        pf.position.set(fn[0], 0.04, fn[1]);
        if (!alongX) pf.rotation.y = Math.PI * 0.5;
        townGroup.add(pf);
      } else {
        const fMesh = new THREE.Mesh(new THREE.BoxGeometry(fn[2], 0.88, fn[3]), ivoryMat);
        fMesh.position.set(fn[0], 0.48, fn[1]);
        townGroup.add(fMesh);
      }
      addBox(sharedColliders, fn[0], fn[1], fn[2] + 0.1, fn[3] + 0.1);
    });

    // Animated Dual Swing Set (North-West side of playground)
    const swingFrame = new THREE.Group();
    swingFrame.position.set(pgX - 3.8, 0.08, pgZ - 2.4);
    [-1.9, 1.9].forEach(function (sx) {
      [-0.8, 0.8].forEach(function (sz) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.75, 8), pgRedMat);
        leg.position.set(sx, 1.32, sz);
        leg.rotation.x = sz > 0 ? -0.28 : 0.28;
        swingFrame.add(leg);
      });
    });
    const topBar = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 4.1, 8), goldMat);
    topBar.rotation.z = Math.PI * 0.5;
    topBar.position.set(0, 2.55, 0);
    swingFrame.add(topBar);
    const swingPivots = [];
    [-0.85, 0.85].forEach(function (sx) {
      const piv = new THREE.Group();
      piv.position.set(sx, 2.55, 0);
      [-0.24, 0.24].forEach(function (cx) {
        const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.85, 6), goldMat);
        chain.position.set(cx, -0.92, 0);
        piv.add(chain);
      });
      const seat = new THREE.Mesh(kit.g.cushion || new THREE.BoxGeometry(1, 1, 1), pgSlideMat);
      seat.scale.set(0.62, 0.09, 0.36);
      seat.position.set(0, -1.86, 0);
      piv.add(seat);
      piv.userData.noMerge = true;
      piv.userData.noFreeze = true;
      dynamicNodes.push(piv);
      swingFrame.add(piv);
      swingPivots.push(piv);
    });
    townGroup.add(swingFrame);
    tagInteractable(swingFrame, 'primary_playground');
    addBox(sharedColliders, pgX - 3.8, pgZ - 2.4, 4.1, 1.7);

    // Animated Spinning Carousel (Center of playground)
    const carouselGrp = new THREE.Group();
    carouselGrp.position.set(pgX + 0.8, 0.08, pgZ + 0.8);
    const carStem = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.3, 10), goldMat);
    carStem.position.y = 0.15;
    carouselGrp.add(carStem);
    const carouselRotor = new THREE.Group();
    carouselRotor.position.y = 0.26;
    const carDisk = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 0.12, 16), pgRedMat);
    carouselRotor.add(carDisk);
    for (let hi = 0; hi < 4; hi++) {
      const ang = (hi / 4) * Math.PI * 2;
      const bar = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.035, 6, 12, Math.PI), goldMat);
      bar.position.set(Math.cos(ang) * 0.9, 0.45, Math.sin(ang) * 0.9);
      bar.rotation.y = -ang;
      carouselRotor.add(bar);
    }
    carouselRotor.userData.noMerge = true;
    carouselRotor.userData.noFreeze = true;
    carouselRotor.userData.rotor = true;
    dynamicNodes.push(carouselRotor);
    carouselGrp.add(carouselRotor);
    townGroup.add(carouselGrp);
    tagInteractable(carouselGrp, 'primary_playground');
    addCircle(sharedColliders, pgX + 0.8, pgZ + 0.8, 1.65);

    // Royal Slide (South-West corner)
    const slideGrp = new THREE.Group();
    slideGrp.position.set(pgX - 4.2, 0.08, pgZ + 2.6);
    kit.addMesh(slideGrp, kit.g.cushion, pgWoodMat, 1.15, 0.12, 1.15, -0.9, 1.75, 0);
    [-1.4, -0.4].forEach(function (px) {
      [-0.48, 0.48].forEach(function (pz) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.35, 8), pgWoodMat);
        post.position.set(px, 1.18, pz);
        slideGrp.add(post);
      });
    });
    [-0.48, 0.48].forEach(function (rz) {
      kit.addMesh(slideGrp, kit.g.cyl1, goldMat, 0.05, 1.05, 0.05, -0.9, 2.28, rz, 0, 0, Math.PI * 0.5);
    });
    for (let rung = 0; rung < 5; rung++) {
      kit.addMesh(slideGrp, kit.g.cyl1, goldMat, 0.045, 0.92, 0.045, -1.42, 0.34 + rung * 0.32, 0, Math.PI * 0.5, 0, 0);
    }
    kit.addMesh(slideGrp, kit.g.cushion, pgSlideMat, 2.6, 0.12, 0.78, 0.65, 0.92, 0, 0, 0, -0.62);
    [-0.38, 0.38].forEach(function (sz) {
      kit.addMesh(slideGrp, kit.g.cushion, goldMat, 2.62, 0.16, 0.06, 0.65, 1.02, sz, 0, 0, -0.62);
    });
    townGroup.add(slideGrp);
    tagInteractable(slideGrp, 'primary_playground');
    addBox(sharedColliders, pgX - 4.2, pgZ + 2.6, 3.6, 1.3);

    // Parent Observation Bench
    const pgBench = typeof kit.buildGardenBench === 'function'
      ? kit.buildGardenBench(pgWoodMat, kit.palette.iron || pgWoodMat, null, 'primary_playground')
      : new THREE.Group();
    pgBench.position.set(pgX + 4.4, 0.08, pgZ - 2.6);
    townGroup.add(pgBench);
    tagInteractable(pgBench, 'primary_playground');
    addBox(sharedColliders, pgX + 4.4, pgZ - 2.6, 2.2, 0.8);

    const pgSpot = {
      id: 'primary_playground',
      title: 'Primary Academy Junior Playground',
      floor: 0,
      category: 'schools',
      shortcut: true,
      x: pgX + 1.0, y: 0.08, z: pgZ,
      radius: 5.5,
      actions: [
        {
          id: 'pg_swing_ride',
          label: 'Play on Playground Swings & Carousel',
          hint: '+28 Fun & +10 Poise',
          instant: true,
          onInstant: function (actCtx) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 28, composure: 10 });
            actCtx.toast('Carefree laughter at the Primary Academy Playground! (+28 Fun)');
          },
        },
        {
          id: 'pg_observe_bench',
          label: 'Rest on Playground Observation Bench',
          hint: '+12 Energy/s & +10 Fun/s',
          pose: 'sit',
          anchor: { x: pgX + 4.4, y: 0.12, z: pgZ - 2.55, yaw: 0, rigOffsetY: -0.44, floorY: 0.08, exitX: pgX + 4.4, exitZ: pgZ - 1.2, exitYaw: 0 },
          rates: { energy: 12, fun: 10, composure: 8 },
          statusText: 'Watching children spin on the carousel from the playground bench...',
        },
      ],
    };
    registerSpot(pgSpot);
    townDirectory.push(pgSpot);

    // -----------------------------------------------------------
    // 2B. THE ICON BISTRO · LE RÉFECTOIRE ROYAL (Photos 1 & 4)
    //     Center: (138.5, 27.6), w=22.4, d=11.4, wallH=5.0
    // -----------------------------------------------------------
    const bistroBrickTex = keepTex(makeCanvasSignTexture(THREE, 256, 256, function (g, cw, ch) {
      g.fillStyle = '#8b4c40';
      g.fillRect(0, 0, cw, ch);
      const rows = 8;
      const cols = 4;
      const bh = ch / rows;
      const bw = cw / cols;
      for (let r = 0; r < rows; r++) {
        const off = (r % 2) * (bw * 0.5);
        for (let col = -1; col <= cols; col++) {
          const shade = (r * 7 + col * 5) % 3;
          g.fillStyle = shade === 0 ? '#9c594b' : shade === 1 ? '#7d4136' : '#8d4d40';
          g.fillRect(col * bw + off + 2, r * bh + 2, bw - 4, bh - 4);
        }
      }
    }));
    bistroBrickTex.wrapS = THREE.RepeatWrapping;
    bistroBrickTex.wrapT = THREE.RepeatWrapping;
    bistroBrickTex.repeat.set(3, 2);

    const bistroBrickMat = keepMat(new THREE.MeshStandardMaterial({ map: bistroBrickTex, roughness: 0.78 }));
    const bistroCharcoalMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x1e2126, roughness: 0.55 }));
    const bistroSteelMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xc2c8cf, roughness: 0.28, metalness: 0.72 }));
    const bistroOakMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x6e4a32, roughness: 0.52 }));
    const bistroFloorMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xc8c4bd, roughness: 0.34, metalness: 0.06 }));
    const bistroGlassMat = keepMat(new THREE.MeshPhysicalMaterial({
      color: 0xdff2fa, roughness: 0.08, metalness: 0.06, clearcoat: 0.9, transparent: true, opacity: 0.28, depthWrite: false,
    }));

    const cafeWinsN = [
      { type: 'window', center: 138.5 - 6.4, w: 6.8, bottom: 0.45, top: 3.15 },
      { type: 'window', center: 138.5 + 6.4, w: 6.8, bottom: 0.45, top: 3.15 },
    ];
    const cafeWinsS = [
      { type: 'window', center: 138.5 - 6.8, w: 5.4, bottom: 0.45, top: 3.15 },
      { type: 'window', center: 138.5, w: 5.4, bottom: 0.45, top: 3.15 },
      { type: 'window', center: 138.5 + 6.8, w: 5.4, bottom: 0.45, top: 3.15 },
    ];
    const cafeWinsEW = [
      { type: 'window', center: 27.6 - 2.6, w: 4.0, bottom: 0.45, top: 3.15 },
      { type: 'window', center: 27.6 + 2.6, w: 4.0, bottom: 0.45, top: 3.15 },
    ];
    const cafe = addEnterableLot({
      id: 'plot_campus_cafeteria',
      title: 'THE ICON Bistro (2-Storey Campus Cafeteria)',
      signTitle: 'THE ICON Bistro · Cafeteria',
      signColor: '#23272e',
      subtitle: '1F stainless salad & panini bar + walkable 2F International Flag Mezzanine Dining Hall',
      dirCategory: 'schools',
      x: 138.5, z: 27.6, w: 22.4, d: 11.4,
      wallH: 3.4,
      roofY: 6.8,
      sillH: 0.45,
      y2Thresh: 2.2,
      flatRoof: true,
      doorFace: 'N',
      doorW: 3.2,
      windowGaps: {
        N: cafeWinsN,
        S: cafeWinsS,
        E: cafeWinsEW,
        W: cafeWinsEW,
      },
      floorMat: bistroFloorMat, wallMat: bistroBrickMat, roofMat: slateRoofMat,
      shutterMat: kit.palette.fabricColors.crimson,
    });
    const cafeY2 = 3.52;
    const cafe2Grp = new THREE.Group();
    townGroup.add(cafe2Grp);
    const cafe2Colliders = [];
    const c2WallN = new THREE.Group();
    const c2WallS = new THREE.Group();
    const c2WallE = new THREE.Group();
    const c2WallW = new THREE.Group();
    cafe2Grp.add(c2WallN, c2WallS, c2WallE, c2WallW);

    if (typeof buildPiercedWallX === 'function' && typeof buildPiercedWallZ === 'function') {
      const c2MinX = cafe.cx - cafe.w * 0.5;
      const c2MaxX = cafe.cx + cafe.w * 0.5;
      const c2MinZ = cafe.cz - cafe.d * 0.5;
      const c2MaxZ = cafe.cz + cafe.d * 0.5;
      buildPiercedWallX({
        sillGrp: cafe2Grp, wallGrp: c2WallN, colList: cafe2Colliders,
        yBase: 3.4, wallH: 3.4, sillH: 0.45, coord: c2MinZ, minSpan: c2MinX, maxSpan: c2MaxX, thick: 0.28,
        wallMat: bistroBrickMat, glassMat: clearWindowMat || bistroGlassMat, frameMat: bistroCharcoalMat,
        gaps: cafeWinsS,
      });
      buildPiercedWallX({
        sillGrp: cafe2Grp, wallGrp: c2WallS, colList: cafe2Colliders,
        yBase: 3.4, wallH: 3.4, sillH: 0.45, coord: c2MaxZ, minSpan: c2MinX, maxSpan: c2MaxX, thick: 0.28,
        wallMat: bistroBrickMat, glassMat: clearWindowMat || bistroGlassMat, frameMat: bistroCharcoalMat,
        gaps: cafeWinsS,
      });
      buildPiercedWallZ({
        sillGrp: cafe2Grp, wallGrp: c2WallW, colList: cafe2Colliders,
        yBase: 3.4, wallH: 3.4, sillH: 0.45, coord: c2MinX, minSpan: c2MinZ, maxSpan: c2MaxZ, thick: 0.28,
        wallMat: bistroBrickMat, glassMat: clearWindowMat || bistroGlassMat, frameMat: bistroCharcoalMat,
        gaps: cafeWinsEW,
      });
      buildPiercedWallZ({
        sillGrp: cafe2Grp, wallGrp: c2WallE, colList: cafe2Colliders,
        yBase: 3.4, wallH: 3.4, sillH: 0.45, coord: c2MaxX, minSpan: c2MinZ, maxSpan: c2MaxZ, thick: 0.28,
        wallMat: bistroBrickMat, glassMat: clearWindowMat || bistroGlassMat, frameMat: bistroCharcoalMat,
        gaps: cafeWinsEW,
      });
    }

    for (let ci = cutaways.length - 1; ci >= 0; ci--) {
      if (cutaways[ci].roofGrp === cafe.roofGrp) {
        cutaways[ci].upperGrp = cafe2Grp;
        cutaways[ci].upperWalls = { wallN: c2WallN, wallS: c2WallS, wallE: c2WallE, wallW: c2WallW };
        break;
      }
    }

    // Sleek Dark Charcoal Header Soffit "THE ICON Bistro" + Illuminated Menu Boards (Photo 1)
    const fasciaSoffit = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.72, 0.35), bistroCharcoalMat);
    fasciaSoffit.position.set(cafe.cx - 5.8, cafe.y + 3.00, cafe.cz + 4.35);
    townGroup.add(fasciaSoffit);

    const iconLogoTex = keepTex(makeCanvasSignTexture(THREE, 512, 128, function (g, cw, ch) {
      g.fillStyle = '#1e2126';
      g.fillRect(0, 0, cw, ch);
      g.fillStyle = '#f8f9fa';
      g.font = 'bold 54px sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('THE ICON', cw * 0.44, ch * 0.52);
      g.font = '26px sans-serif';
      g.fillStyle = '#cfd6de';
      g.fillText('Bistro', cw * 0.78, ch * 0.54);
    }));
    const iconSignMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 0.64),
      keepMat(new THREE.MeshBasicMaterial({ map: iconLogoTex }))
    );
    iconSignMesh.rotation.y = Math.PI;
    iconSignMesh.position.set(cafe.cx - 5.8, cafe.y + 3.00, cafe.cz + 4.16);
    townGroup.add(iconSignMesh);

    const menuTex = keepTex(makeCanvasSignTexture(THREE, 512, 160, function (g, cw, ch) {
      g.fillStyle = '#14171b';
      g.fillRect(0, 0, cw, ch);
      g.strokeStyle = '#383e47';
      g.lineWidth = 4;
      for (let k = 0; k < 4; k++) {
        const bx = 10 + k * 124;
        g.strokeRect(bx, 12, 114, ch - 24);
        g.fillStyle = '#f3e7cb';
        g.font = 'bold 14px sans-serif';
        g.fillText(['HOT PLATES', 'SALAD BAR', 'PASTRIES', 'ESPRESSO'][k], bx + 10, 36);
        g.fillStyle = '#b4bdc7';
        g.font = '11px sans-serif';
        g.fillText('• Panini  ₡24', bx + 10, 66);
        g.fillText('• Quiche  ₡18', bx + 10, 88);
        g.fillText('• Matcha  ₡12', bx + 10, 110);
      }
    }));
    const menuPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(6.8, 0.92),
      keepMat(new THREE.MeshBasicMaterial({ map: menuTex }))
    );
    menuPanel.rotation.y = Math.PI;
    menuPanel.position.set(cafe.cx - 5.8, cafe.y + 2.18, cafe.cz + 4.35);
    townGroup.add(menuPanel);

    // Brushed Stainless-Steel Serving Line + Glass Refrigerated Salad & Pastry Display Case (Photo 1)
    const serveLine = new THREE.Group();
    serveLine.position.set(cafe.cx - 5.8, cafe.y, cafe.cz + 3.05);
    kit.addMesh(serveLine, kit.g.cushion, bistroSteelMat, 7.6, 0.92, 1.08, 0, 0.46, 0);
    // Glass Vitrine Top Case
    kit.addMesh(serveLine, kit.g.cushion, bistroGlassMat, 6.2, 0.62, 0.88, -0.4, 1.22, 0);
    kit.addMesh(serveLine, kit.g.cushion, bistroSteelMat, 6.26, 0.04, 0.92, -0.4, 1.54, 0);
    // Colorful Salad Bowls, Panini Trays & Pastry Plates inside the Glass Case
    const dishCols = [0x6cb84d, 0xf28b3c, 0xead15b, 0xd94b57, 0x73c991];
    for (let di = 0; di < 7; di++) {
      const dx = -2.8 + di * 0.84;
      const bowlMat = keepMat(new THREE.MeshStandardMaterial({ color: dishCols[di % dishCols.length], roughness: 0.45 }));
      kit.addMesh(serveLine, kit.g.cyl1, ivoryMat, 0.42, 0.06, 0.42, dx, 0.96, 0.05);
      kit.addMesh(serveLine, kit.g.sphere1, bowlMat, 0.34, 0.14, 0.34, dx, 1.03, 0.05);
      kit.addMesh(serveLine, kit.g.cushion, bowlMat, 0.36, 0.08, 0.28, dx, 1.25, -0.12);
    }
    // Cutlery Caddies & Tray Stack at East end
    kit.addMesh(serveLine, kit.g.cyl1, bistroSteelMat, 0.22, 0.24, 0.22, 3.2, 1.04, 0.12);
    kit.addMesh(serveLine, kit.g.cushion, bistroCharcoalMat, 0.48, 0.18, 0.36, 3.2, 1.01, -0.25);

    townGroup.add(serveLine);
    tagInteractable(serveLine, 'cafeteria_counter');
    addBox(sharedColliders, cafe.cx - 5.8, cafe.cz + 3.05, 7.7, 1.15);

    registerSpot({
      id: 'cafeteria_counter',
      title: 'THE ICON Bistro & Salad Counter',
      floor: 0,
      category: 'schools',
      shortcut: true,
      x: cafe.cx - 5.8, y: cafe.y, z: cafe.cz + 3.05,
      radius: 4.5,
      actions: [
        {
          id: 'cafe_buy_lunch', label: 'Order Campus Panini & Fresh Salad Bowl Tray (₡24)', hint: 'Carry real 3D tray · Sit with friends/doctors at table to eat (+48 Food)', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood) {
              actCtx.orderFood({
                id: 'icon_bistro_panini',
                name: 'Campus Panini & Fresh Salad Tray',
                cost: 24,
                nutrition: 48,
                fun: 14,
                plateHex: 0xd97706,
                soupHex: 0x16a34a,
                drinkHex: 0x0ea5e9,
                mode: 'meal',
              }, actCtx);
            }
          },
        },
        {
          id: 'cafe_buy_matcha', label: 'Order Iced Vanilla Matcha Latte (₡9)', hint: 'Carry drink in hand & sip at any campus table (+20 Food)', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood) {
              actCtx.orderFood({
                id: 'icon_bistro_matcha',
                name: 'Iced Vanilla Matcha Latte',
                cost: 9,
                nutrition: 20,
                fun: 16,
                drinkHex: 0x22c55e,
                mode: 'drink',
              }, actCtx);
            }
          },
        },
        {
          id: 'cafe_work_barista', label: 'Pick Up Bistro Barista Shift (+₡95)', hint: '+₡95 Crowns & +14 Fun', instant: true,
          onInstant: function (actCtx) {
            actCtx.game.money = (actCtx.game.money || 0) + 95;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 14, energy: -4 });
            actCtx.toast('Served campus lattes & lunch trays at THE ICON Bistro! (+₡95 Crowns)');
          },
        },
      ],
    });

    // Walkable East Cafeteria Staircase (1F 0.12 -> 2F 3.52 at x=148.2, z=23.8 -> 28.9)
    const cafeStX = cafe.cx + 9.7; // 148.2
    const cafeStZ0 = cafe.cz - 3.8; // 23.8
    const cafeStZ1 = cafe.cz + 1.3; // 28.9
    for (let si = 0; si < 13; si++) {
      const t = (si + 0.5) / 13;
      const sy = cafe.y + t * (cafeY2 - cafe.y);
      const sz = cafeStZ0 + t * (cafeStZ1 - cafeStZ0);
      kit.addMesh(townGroup, kit.g.box1, bistroOakMat, 1.55, 0.14, 0.42, cafeStX, sy - 0.07, sz);
    }
    kit.addMesh(townGroup, kit.g.box1, bistroCharcoalMat, 0.06, 0.86, cafeStZ1 - cafeStZ0, cafeStX - 0.80, (cafe.y + cafeY2) * 0.5 + 0.35, (cafeStZ0 + cafeStZ1) * 0.5, 0.58, 0, 0);
    addBox(cafe2Colliders, cafeStX - 0.80, (cafeStZ0 + cafeStZ1) * 0.5, 0.16, cafeStZ1 - cafeStZ0);

    // 2F Walkable International Flag Mezzanine Gallery + 2F Dining Hall + Track Lights (Photo 4)
    // Mezzanine Deck: x = cafe.cx - 11.0 .. cafe.cx + 11.0, z = cafe.cz + 1.4 .. cafe.cz + 5.5
    const cafeMezMinZ = cafe.cz + 1.4; // 29.0
    const cafeMezMaxZ = cafe.cz + 5.5; // 33.1
    kit.addMesh(cafe2Grp, kit.g.box1, bistroFloorMat, cafe.w - 0.4, 0.22, cafeMezMaxZ - cafeMezMinZ, cafe.cx, cafeY2 - 0.11, (cafeMezMinZ + cafeMezMaxZ) * 0.5);
    // Glass + Charcoal Overlook Railing along North edge of 2F gallery (leaving East stairs x>147.2 open!)
    kit.addMesh(cafe2Grp, kit.g.box1, bistroGlassMat, 19.4, 0.96, 0.06, cafe.cx - 1.3, cafeY2 + 0.48, cafeMezMinZ + 0.04);
    kit.addMesh(cafe2Grp, kit.g.box1, bistroCharcoalMat, 19.4, 0.07, 0.09, cafe.cx - 1.3, cafeY2 + 0.98, cafeMezMinZ + 0.04);
    addBox(cafe2Colliders, cafe.cx - 1.3, cafeMezMinZ + 0.04, 19.4, 0.16);

    // Colorful International Flags strung across the 2F Mezzanine Balcony Rail (InstancedMesh, Photo 4)
    const flagCols = [0xd9383a, 0x2b6cb0, 0x2f855a, 0xecc94b, 0x805ad5, 0xed8936, 0xf7fafc];
    const fDummy = new THREE.Object3D();
    const flagCount = 26;
    const flagGeo = new THREE.PlaneGeometry(0.42, 0.30);
    const flagMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, side: THREE.DoubleSide }));
    const flagInst = new THREE.InstancedMesh(flagGeo, flagMat, flagCount);
    const tmpCol = new THREE.Color();
    for (let fi = 0; fi < flagCount; fi++) {
      const fx = (cafe.cx - 10.6) + (fi / (flagCount - 1)) * 18.4;
      const sag = Math.sin((fi % 6) / 5 * Math.PI) * 0.14;
      fDummy.position.set(fx, cafeY2 + 0.64 - sag, cafeMezMinZ - 0.06);
      fDummy.rotation.set(0.08, 0, Math.sin(fi * 0.7) * 0.08);
      fDummy.scale.set(1, 1, 1);
      fDummy.updateMatrix();
      flagInst.setMatrixAt(fi, fDummy.matrix);
      tmpCol.setHex(flagCols[fi % flagCols.length]);
      flagInst.setColorAt(fi, tmpCol);
    }
    flagInst.computeBoundingSphere();
    cafe2Grp.add(flagInst);

    // 2F Mezzanine Dining Tables + Espresso & Waffle Bar (Photo 4)
    const cafe2Seats = [];
    [cafe.cx - 8.4, cafe.cx - 4.4, cafe.cx - 0.4, cafe.cx + 3.6].forEach(function (tx) {
      const tbl2 = kit.buildTableSet('cafeteria_2f_dining', false);
      tbl2.position.set(tx, cafeY2, cafe.cz + 3.45);
      cafe2Grp.add(tbl2);
      tagInteractable(tbl2, 'cafeteria_2f_dining');
      addBox(cafe2Colliders, tx, cafe.cz + 3.45, 1.5, 1.0);
      cafe2Seats.push(
        { x: tx - 0.92, y: cafeY2, z: cafe.cz + 3.45, yaw: Math.PI * 0.5, rigOffsetY: -0.45, floorY: cafeY2, exitX: tx - 1.35, exitZ: cafe.cz + 2.35, exitYaw: 0 },
        { x: tx + 0.92, y: cafeY2, z: cafe.cz + 3.45, yaw: -Math.PI * 0.5, rigOffsetY: -0.45, floorY: cafeY2, exitX: tx + 1.35, exitZ: cafe.cz + 2.35, exitYaw: 0 }
      );
    });
    registerSpot({
      id: 'cafeteria_2f_dining',
      title: 'THE ICON Bistro 2F Flag Mezzanine Dining Hall',
      floor: 1,
      category: 'schools',
      shortcut: true,
      x: cafe.cx - 2.4, y: cafeY2, z: cafe.cz + 3.45,
      radius: 5.8,
      seats: cafe2Seats,
      actions: [
        {
          id: 'cafe_2f_eat', label: 'Dine Upstairs Beneath the International Flags (2F)', hint: '+18 Food/s & +14 Fun/s', pose: 'eat',
          anchor: {
            x: cafe2Seats[2].x, y: cafeY2, z: cafe2Seats[2].z, yaw: Math.PI * 0.5, rigOffsetY: -0.45,
            floorY: cafeY2, exitX: cafe2Seats[2].exitX, exitZ: cafe2Seats[2].exitZ, exitYaw: 0,
            partnerAnchor: cafe2Seats[3], seats: cafe2Seats,
          },
          rates: { hunger: 18, fun: 14, energy: 6 }, statusText: 'Lunching on the sunlit 2F Mezzanine at THE ICON Bistro...',
        },
      ],
    });

    // Stock 2F Mezzanine Dining Tables & Espresso Bar (batched InstancedMeshes!)
    const c2Dum = new THREE.Object3D();
    const c2PlateMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xfaf7f0, roughness: 0.28 }));
    const c2FoodMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x3b7a57, roughness: 0.62 }));
    const c2PastryMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xd99b52, roughness: 0.55 }));
    const c2GlassMat = keepMat(new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, roughness: 0.08, transparent: true, opacity: 0.55 }));
    const c2Plates = new THREE.InstancedMesh(kit.g.cyl1, c2PlateMat, 8);
    const c2Bowls = new THREE.InstancedMesh(kit.g.cyl1, c2FoodMat, 8);
    [cafe.cx - 8.4, cafe.cx - 4.4, cafe.cx - 0.4, cafe.cx + 3.6].forEach(function (tx, ti) {
      [-0.32, 0.32].forEach(function (dx, si) {
        const idx = ti * 2 + si;
        c2Dum.position.set(tx + dx, cafeY2 + 0.78, cafe.cz + 3.45 + (si === 0 ? -0.10 : 0.10));
        c2Dum.rotation.set(0, 0, 0);
        c2Dum.scale.set(0.22, 0.03, 0.22);
        c2Dum.updateMatrix();
        c2Plates.setMatrixAt(idx, c2Dum.matrix);

        c2Dum.position.set(tx + dx, cafeY2 + 0.83, cafe.cz + 3.45 + (si === 0 ? -0.10 : 0.10));
        c2Dum.scale.set(0.14, 0.08, 0.14);
        c2Dum.updateMatrix();
        c2Bowls.setMatrixAt(idx, c2Dum.matrix);
      });
    });
    c2Plates.computeBoundingBox(); c2Plates.computeBoundingSphere();
    c2Bowls.computeBoundingBox(); c2Bowls.computeBoundingSphere();
    cafe2Grp.add(c2Plates, c2Bowls);

    const bar2 = kit.buildCashierCounter('cafeteria_2f_bar', '#23272e', '2F ESPRESSO BAR');
    bar2.rotation.y = Math.PI;
    bar2.position.set(cafe.cx + 7.2, cafeY2, cafe.cz + 4.3);
    cafe2Grp.add(bar2);
    tagInteractable(bar2, 'cafeteria_2f_bar');
    addBox(cafe2Colliders, cafe.cx + 7.2, cafe.cz + 4.3, 2.7, 0.95);
    kit.addMesh(cafe2Grp, kit.g.box1, bistroSteelMat, 0.56, 0.42, 0.40, cafe.cx + 6.5, cafeY2 + 1.18, cafe.cz + 4.32);
    kit.addMesh(cafe2Grp, kit.g.box1, c2GlassMat, 0.76, 0.34, 0.44, cafe.cx + 7.4, cafeY2 + 1.14, cafe.cz + 4.28);
    kit.addMesh(cafe2Grp, kit.g.cyl1, c2PastryMat, 0.26, 0.08, 0.26, cafe.cx + 7.4, cafeY2 + 1.04, cafe.cz + 4.28);
    kit.addMesh(cafe2Grp, kit.g.cyl1, c2PlateMat, 0.12, 0.22, 0.12, cafe.cx + 8.0, cafeY2 + 1.08, cafe.cz + 4.32);
    registerSpot({
      id: 'cafeteria_2f_bar',
      title: 'THE ICON Bistro 2F Espresso & Waffle Bar',
      floor: 1,
      category: 'schools',
      x: cafe.cx + 7.2, y: cafeY2, z: cafe.cz + 4.3,
      radius: 3.8,
      actions: [
        {
          id: 'cafe_2f_coffee', label: 'Order 2F Matcha Latte & Belgian Waffle Tray (₡18)', hint: 'Carry real tray · Sit beneath the 2F flags to eat (+40 Food)', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood) {
              actCtx.orderFood({
                id: 'icon_2f_waffle',
                name: 'Belgian Waffle & Matcha Latte',
                cost: 18,
                nutrition: 40,
                fun: 16,
                plateHex: 0xf59e0b,
                drinkHex: 0x16a34a,
                mode: 'pastry',
              }, actCtx);
            }
          },
        },
        {
          id: 'cafe_2f_drink', label: 'Order Caramel Espresso Frappe (₡8)', hint: 'Carry drink in hand & sip at mezzanine tables (+20 Food)', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood) {
              actCtx.orderFood({
                id: 'icon_2f_frappe',
                name: 'Caramel Espresso Frappe',
                cost: 8,
                nutrition: 20,
                fun: 16,
                drinkHex: 0x92400e,
                mode: 'drink',
              }, actCtx);
            }
          },
        },
      ],
    });

    // Track Lighting Grid Overhead at 2F Ceiling Height
    const trackGrp = new THREE.Group();
    [-2.0, 0.6].forEach(function (tz) {
      kit.addMesh(trackGrp, kit.g.box1, bistroSteelMat, 18.0, 0.06, 0.08, cafe.cx, cafe.y + 6.35, cafe.cz + tz);
    });
    cafe.roofGrp.add(trackGrp);

    // 3 Long Communal Oak Tables + 2 Round Cafe Tables (10 individual multi-NPC seats!)
    const cafeteriaSeats = [];
    [cafe.cx - 2.2, cafe.cx + 2.2, cafe.cx + 6.6].forEach(function (tx, idx) {
      const tbl = kit.buildTableSet('cafeteria_dining', false);
      tbl.position.set(tx, cafe.y, cafe.cz - 0.5);
      townGroup.add(tbl);
      tagInteractable(tbl, 'cafeteria_dining');
      addBox(sharedColliders, tx, cafe.cz - 0.5, 1.5, 1.0);
      cafeteriaSeats.push(
        { x: tx - 0.92, y: cafe.y, z: cafe.cz - 0.5, yaw: Math.PI * 0.5, rigOffsetY: -0.45, floorY: cafe.y, exitX: tx - 1.35, exitZ: cafe.cz + 1.0, exitYaw: 0, approachX: tx - 1.35, approachZ: cafe.cz - 0.5 },
        { x: tx + 0.92, y: cafe.y, z: cafe.cz - 0.5, yaw: -Math.PI * 0.5, rigOffsetY: -0.45, floorY: cafe.y, exitX: tx + 1.35, exitZ: cafe.cz + 1.0, exitYaw: 0, approachX: tx + 1.35, approachZ: cafe.cz - 0.5 }
      );
      if (idx < 2) {
        const rTbl = new THREE.Group();
        const rX = tx + 2.1;
        const rZ = cafe.cz - 3.3;
        rTbl.position.set(rX, cafe.y, rZ);
        kit.addMesh(rTbl, kit.g.cyl1, bistroOakMat, 1.08, 0.06, 1.08, 0, 0.75, 0);
        kit.addMesh(rTbl, kit.g.cyl1, bistroCharcoalMat, 0.12, 0.74, 0.12, 0, 0.37, 0);
        townGroup.add(rTbl);
        tagInteractable(rTbl, 'cafeteria_dining');
        addCircle(sharedColliders, rX, rZ, 0.62);
        cafeteriaSeats.push(
          { x: rX - 0.76, y: cafe.y, z: rZ, yaw: Math.PI * 0.5, rigOffsetY: -0.45, floorY: cafe.y, exitX: rX - 1.2, exitZ: rZ, exitYaw: 0 },
          { x: rX + 0.76, y: cafe.y, z: rZ, yaw: -Math.PI * 0.5, rigOffsetY: -0.45, floorY: cafe.y, exitX: rX + 1.2, exitZ: rZ, exitYaw: 0 }
        );
      }
    });

    registerSpot({
      id: 'cafeteria_dining',
      title: 'THE ICON Bistro Dining Tables',
      floor: 0,
      category: 'schools',
      x: cafe.cx + 2.2, y: cafe.y, z: cafe.cz - 0.5,
      radius: 6.0,
      seats: cafeteriaSeats,
      actions: [
        {
          id: 'cafe_sit_eat', label: 'Eat Campus Lunch with Friends', hint: '+18 Food/s & +12 Fun/s', pose: 'eat',
          anchor: {
            x: cafeteriaSeats[2].x, y: cafe.y, z: cafeteriaSeats[2].z, yaw: Math.PI * 0.5, rigOffsetY: -0.45,
            floorY: cafe.y, exitX: cafeteriaSeats[2].exitX, exitZ: cafeteriaSeats[2].exitZ, exitYaw: 0,
            partnerAnchor: cafeteriaSeats[3], seats: cafeteriaSeats,
          },
          rates: { hunger: 18, fun: 12, energy: 4 }, statusText: 'Sharing lunch & campus gossip at THE ICON Bistro...',
        },
        {
          id: 'cafe_call_meal', label: 'Call Friends & Classmates to Lunch Table', hint: 'Seats up to 9 companions in separate chairs!', type: 'call_to_meal', spotId: 'cafeteria_dining',
        },
      ],
    });
    // Enclosed Cafeteria Restroom (SE Corner)
    addWallZ(townGroup, sharedColliders, 0, 3.3, cafe.cx + 6.4, cafe.cz + 1.8, cafe.cz + 5.5, cafe.cz + 3.6, 1.2, 0.2, butterWallMat);
    addWallX(townGroup, sharedColliders, 0, 3.3, cafe.cz + 1.8, cafe.cx + 6.4, cafe.cx + 11.0, null, 0, 0.2, butterWallMat);
    placeToilet(townGroup, sharedColliders, { id: 'cafeteria_toilet', title: 'Cafeteria Restroom Toilet', floor: 0, rustic: true, x: cafe.cx + 10.0, y: cafe.y, z: cafe.cz + 4.4, yaw: -Math.PI * 0.5 });
    placeVanitySink(townGroup, sharedColliders, { id: 'cafeteria_sink', title: 'Cafeteria Restroom Sink', floor: 0, rustic: true, x: cafe.cx + 8.0, y: cafe.y, z: cafe.cz + 2.6, yaw: 0 });

    // -----------------------------------------------------------
    // 2C. AMPHITHEÂTRE ROYAL LECTURE HALL (Photos 3, 5 & 6)
    //     4 Stepped Emerald-Seat Tiers, Slatted Timber Ceiling, Laptops & Dual Hanging Monitors
    // -----------------------------------------------------------
    const lecAmberTimberMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xb98249, roughness: 0.48 }));
    const lecPaleOakMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xd9b382, roughness: 0.44 }));
    const lecEmeraldSeatMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x1e5c42, roughness: 0.68 }));
    const lecFloorMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xdfd8cc, roughness: 0.45 }));
    const lecAmberGlowMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xffc670 }));
    const lecLaptopMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xc2c8d0, roughness: 0.28, metalness: 0.72 }));
    const lecScreenGlowMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xe6f2ff }));
    const lecBottleMat = keepMat(new THREE.MeshPhysicalMaterial({ color: 0xaee6f7, roughness: 0.1, transparent: true, opacity: 0.7 }));

    const lecWinsNS = [
      { type: 'window', center: 107.0 - 6.0, w: 3.6, bottom: 0.78, top: 3.25 },
      { type: 'window', center: 107.0, w: 3.6, bottom: 0.78, top: 3.25 },
      { type: 'window', center: 107.0 + 6.0, w: 3.6, bottom: 0.78, top: 3.25 },
    ];
    const lecWinsE = [
      { type: 'window', center: -38.5 - 3.0, w: 3.6, bottom: 0.78, top: 3.25 },
      { type: 'window', center: -38.5 + 3.0, w: 3.6, bottom: 0.78, top: 3.25 },
    ];
    const lecWinsW = [
      { type: 'window', center: -38.5 - 4.0, w: 2.4, bottom: 0.78, top: 3.25 },
      { type: 'window', center: -38.5 + 4.0, w: 2.4, bottom: 0.78, top: 3.25 },
    ];
    const lec = addEnterableLot({
      id: 'plot_lecture_hall',
      title: 'Amphithéâtre Royal (2-Tier Lecture Hall)',
      signTitle: 'Royal Lecture Hall',
      signColor: '#4c2638',
      subtitle: '4 emerald-seat tiers + walkable 2F Upper Auditorium Balcony & stage lectern',
      dirCategory: 'schools',
      x: 107.0, z: -38.5, w: 20.6, d: 13.0,
      wallH: 3.5,
      roofY: 6.8,
      sillH: 0.78,
      y2Thresh: 2.3,
      pitchH: 2.5,
      cupola: true,
      doorFace: 'W',
      doorW: 3.0,
      windowGaps: {
        N: lecWinsNS,
        S: lecWinsNS,
        E: lecWinsE,
        W: lecWinsW,
      },
      floorMat: lecFloorMat, wallMat: ivoryMat, roofMat: slateRoofMat,
      shutterMat: kit.palette.fabricColors.crimson,
    });
    const lecY2 = 3.82;
    const lec2Grp = new THREE.Group();
    townGroup.add(lec2Grp);
    const lec2Colliders = [];
    const l2WallN = new THREE.Group();
    const l2WallS = new THREE.Group();
    const l2WallE = new THREE.Group();
    const l2WallW = new THREE.Group();
    lec2Grp.add(l2WallN, l2WallS, l2WallE, l2WallW);

    if (typeof buildPiercedWallX === 'function' && typeof buildPiercedWallZ === 'function') {
      const lMinX = lec.cx - lec.w * 0.5;
      const lMaxX = lec.cx + lec.w * 0.5;
      const lMinZ = lec.cz - lec.d * 0.5;
      const lMaxZ = lec.cz + lec.d * 0.5;
      buildPiercedWallX({
        sillGrp: lec2Grp, wallGrp: l2WallN, colList: lec2Colliders,
        yBase: 3.5, wallH: 3.3, sillH: 0.78, coord: lMinZ, minSpan: lMinX, maxSpan: lMaxX, thick: 0.28,
        wallMat: ivoryMat, glassMat: clearWindowMat || glassMat, gaps: lecWinsNS,
      });
      buildPiercedWallX({
        sillGrp: lec2Grp, wallGrp: l2WallS, colList: lec2Colliders,
        yBase: 3.5, wallH: 3.3, sillH: 0.78, coord: lMaxZ, minSpan: lMinX, maxSpan: lMaxX, thick: 0.28,
        wallMat: ivoryMat, glassMat: clearWindowMat || glassMat, gaps: lecWinsNS,
      });
      buildPiercedWallZ({
        sillGrp: lec2Grp, wallGrp: l2WallW, colList: lec2Colliders,
        yBase: 3.5, wallH: 3.3, sillH: 0.78, coord: lMinX, minSpan: lMinZ, maxSpan: lMaxZ, thick: 0.28,
        wallMat: ivoryMat, glassMat: clearWindowMat || glassMat, gaps: lecWinsW,
      });
      buildPiercedWallZ({
        sillGrp: lec2Grp, wallGrp: l2WallE, colList: lec2Colliders,
        yBase: 3.5, wallH: 3.3, sillH: 0.78, coord: lMaxX, minSpan: lMinZ, maxSpan: lMaxZ, thick: 0.28,
        wallMat: ivoryMat, glassMat: clearWindowMat || glassMat, gaps: lecWinsE,
      });
    }

    for (let ci = cutaways.length - 1; ci >= 0; ci--) {
      if (cutaways[ci].roofGrp === lec.roofGrp) {
        cutaways[ci].upperGrp = lec2Grp;
        cutaways[ci].upperWalls = { wallN: l2WallN, wallS: l2WallS, wallE: l2WallE, wallW: l2WallW };
        break;
      }
    }

    const lecPorch = kit.buildFrontPorch(5.4, 2.0, ivoryMat);
    lecPorch.rotation.y = -Math.PI * 0.5;
    lecPorch.position.set(lec.cx - lec.w * 0.5 - 1.0, 0, lec.cz);
    townGroup.add(lecPorch);
    const lecWalk = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.06, 3.0), sidewalkMat);
    lecWalk.position.set(95.9, 0.03, lec.cz);
    townGroup.add(lecWalk);

    // Acoustic Timber Pier Pilasters & Recessed Amber Light Slots aligned to solid piers between N & S windows
    [
      { gN: lec.wallNGrp, gS: lec.wallSGrp, yMid: 1.85, h: 3.25 },
      { gN: l2WallN, gS: l2WallS, yMid: 5.15, h: 3.0 },
    ].forEach(function (band) {
      [-9.0, -3.0, 3.0, 9.0].forEach(function (dx, pi) {
        const wx = lec.cx + dx;
        kit.addMesh(band.gN, kit.g.box1, lecAmberTimberMat, 0.85, band.h, 0.14, wx, band.yMid, lec.cz - lec.d * 0.5 + 0.20);
        kit.addMesh(band.gS, kit.g.box1, lecAmberTimberMat, 0.85, band.h, 0.14, wx, band.yMid, lec.cz + lec.d * 0.5 - 0.20);
        if (pi === 1 || pi === 2) {
          kit.addMesh(band.gN, kit.g.box1, lecAmberGlowMat, 0.10, band.h - 0.4, 0.18, wx, band.yMid, lec.cz - lec.d * 0.5 + 0.22);
          kit.addMesh(band.gS, kit.g.box1, lecAmberGlowMat, 0.10, band.h - 0.4, 0.18, wx, band.yMid, lec.cz + lec.d * 0.5 - 0.22);
        }
      });
    });

    // Acoustic Slatted Timber Ceiling Fins + Spotlight Truss + Dual Hanging Monitors inside lec.roofGrp (Photos 3, 5 & 6)
    const lecSlatCount = 24;
    const lecSlatInst = new THREE.InstancedMesh(kit.g.box1, lecPaleOakMat, lecSlatCount);
    const sDum = new THREE.Object3D();
    for (let si = 0; si < lecSlatCount; si++) {
      sDum.position.set(lec.cx - 8.8 + si * 0.78, lec.y + 6.35, lec.cz);
      sDum.scale.set(0.14, 0.22, lec.d - 1.0);
      sDum.updateMatrix();
      lecSlatInst.setMatrixAt(si, sDum.matrix);
    }
    lecSlatInst.computeBoundingSphere();
    lec.roofGrp.add(lecSlatInst);

    [-2.4, 2.4].forEach(function (mz) {
      const monitorGrp = new THREE.Group();
      kit.addMesh(monitorGrp, kit.g.cyl1, bistroCharcoalMat, 0.08, 1.5, 0.08, 0, 0.75, 0);
      kit.addMesh(monitorGrp, kit.g.box1, bistroCharcoalMat, 0.14, 0.95, 1.65, 0, 0, 0, 0, 0, 0.18);
      kit.addMesh(monitorGrp, kit.g.box1, lecScreenGlowMat, 0.04, 0.82, 1.50, 0.08, 0, 0, 0, 0, 0.18);
      monitorGrp.position.set(lec.cx + 0.5, lec.y + 5.15, lec.cz + mz);
      lec.roofGrp.add(monitorGrp);
    });

    // Wide Pale-Oak Curved Stage Platform (West Side) + Panoramic Presentation Screen (Photo 5)
    const stageDeck = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.28, 10.6), lecPaleOakMat);
    stageDeck.position.set(lec.cx - 7.3, lec.y + 0.14, lec.cz);
    stageDeck.receiveShadow = true;
    townGroup.add(stageDeck);

    const lecTex = keepTex(makeCanvasSignTexture(THREE, 768, 320, function (g, cw, ch) {
      g.fillStyle = '#183228';
      g.fillRect(0, 0, cw, ch);
      g.strokeStyle = '#d4af55';
      g.lineWidth = 10;
      g.strokeRect(8, 8, cw - 16, ch - 16);
      g.fillStyle = '#f8f1df';
      g.font = 'bold 42px Georgia, serif';
      g.textAlign = 'center';
      g.fillText('AMPHITHÉÂTRE ROYAL', cw * 0.5, 92);
      g.font = '24px sans-serif';
      g.fillStyle = '#9fd8cb';
      g.fillText('Constitutional History · Crown Diplomacy · Royal Economics', cw * 0.5, 166);
      g.fillStyle = '#e7c97f';
      g.font = '20px Georgia, serif';
      g.fillText('Dean Beaumont & Faculty Honors Lecture Series', cw * 0.5, 232);
    }));
    const lecBoardMat = keepMat(new THREE.MeshBasicMaterial({ map: lecTex }));
    const lecBoard = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.5, 6.8), lecBoardMat);
    lecBoard.position.set(lec.cx - 9.85, lec.y + 2.35, lec.cz - 0.8);
    townGroup.add(lecBoard);

    const lecPodium = kit.buildDebatePodium('lecture_podium');
    lecPodium.rotation.y = Math.PI * 0.5;
    lecPodium.position.set(lec.cx - 5.9, lec.y + 0.28, lec.cz);
    townGroup.add(lecPodium);
    tagInteractable(lecPodium, 'lecture_podium');
    addBox(sharedColliders, lec.cx - 5.9, lec.cz, 0.9, 1.3);
    registerSpot({
      id: 'lecture_podium',
      title: 'Amphitheatre Keynote Lectern',
      floor: 0,
      category: 'schools',
      shortcut: true,
      x: lec.cx - 5.9, y: lec.y + 0.28, z: lec.cz,
      radius: 4.0,
      actions: [{
        id: 'lec_deliver_keynote', label: 'Deliver Royal Keynote Lecture (+₡165)', hint: '+₡165 Honorarium, +26 Poise & +7 Clout', instant: true,
        onInstant: function (actCtx) {
          actCtx.game.money = (actCtx.game.money || 0) + 165;
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 26, fun: 16 });
          recordDispatchGossip(actCtx, 'Packed house! Amphithéâtre Royal erupted in applause for the Princess’s keynote lecture.', 7, 0);
          actCtx.toast('Keynote lecture triumphant! (+₡165, +7 Clout)');
        },
      }],
    });

    // 4 Stepped Emerald-Seat Tiers (x: lec.cx - 1.2 .. lec.cx + 7.4) with Laptops, Notebooks & Water Bottles (Photos 3 & 6)
    const lectureSeats = [];
    const lecLapSpecs = [];
    const lecBottleSpecs = [];
    [0, 1, 2, 3].forEach(function (ti) {
      const tierX = lec.cx - 1.1 + ti * 2.45;
      const tierH = 0.28 * (ti + 1);
      const tierStep = new THREE.Mesh(new THREE.BoxGeometry(2.42, tierH, 10.6), lecFloorMat);
      tierStep.position.set(tierX, lec.y + tierH * 0.5, lec.cz);
      tierStep.receiveShadow = true;
      townGroup.add(tierStep);

      // Sloped Oak Student Desk Strip
      const deskStrip = new THREE.Mesh(kit.g.cushion || new THREE.BoxGeometry(1, 1, 1), lecPaleOakMat);
      deskStrip.scale.set(0.48, 0.72, 9.2);
      deskStrip.position.set(tierX - 0.85, lec.y + tierH + 0.36, lec.cz);
      townGroup.add(deskStrip);

      // Sculpted Individual Emerald-Green Upholstered Auditorium Seats (with cushions, backs & armrests)
      const seatRowGrp = new THREE.Group();
      for (let si = -4; si <= 4; si++) {
        const zOff = si * 1.02;
        kit.addMesh(seatRowGrp, kit.g.cyl1, lecLaptopMat, 0.12, 0.34, 0.12, tierX + 0.08, lec.y + tierH + 0.17, lec.cz + zOff);
        kit.addMesh(seatRowGrp, kit.g.cushion, lecEmeraldSeatMat, 0.48, 0.10, 0.54, tierX + 0.04, lec.y + tierH + 0.36, lec.cz + zOff);
        kit.addMesh(seatRowGrp, kit.g.pillow || kit.g.cushion, lecEmeraldSeatMat, 0.10, 0.46, 0.52, tierX + 0.28, lec.y + tierH + 0.58, lec.cz + zOff);
        kit.addMesh(seatRowGrp, kit.g.cushion, lecPaleOakMat, 0.36, 0.04, 0.06, tierX + 0.04, lec.y + tierH + 0.52, lec.cz + zOff - 0.30);
        kit.addMesh(seatRowGrp, kit.g.cushion, lecPaleOakMat, 0.36, 0.04, 0.06, tierX + 0.04, lec.y + tierH + 0.52, lec.cz + zOff + 0.30);
      }
      townGroup.add(seatRowGrp);
      tagInteractable(seatRowGrp, 'lecture_seating');
      addBox(sharedColliders, tierX - 0.85, lec.cz, 0.52, 9.2);

      [-2.8, 0.0, 2.8].forEach(function (sz) {
        lectureSeats.push({
          x: tierX + 0.04, y: lec.y + tierH, z: lec.cz + sz, yaw: -Math.PI * 0.5, rigOffsetY: -0.45,
          floorY: lec.y + tierH, exitX: tierX + 0.72, exitZ: lec.cz + sz, exitYaw: -Math.PI * 0.5,
        });
        lecLapSpecs.push([tierX - 0.86, lec.y + tierH + 0.74, lec.cz + sz]);
        lecBottleSpecs.push([tierX - 0.88, lec.y + tierH + 0.83, lec.cz + sz + 0.35]);
      });
    });

    if (lecLapSpecs.length) {
      const lDum = new THREE.Object3D();
      const lBase = new THREE.InstancedMesh(kit.g.cushion || kit.g.box1, lecLaptopMat, lecLapSpecs.length);
      const lScr = new THREE.InstancedMesh(kit.g.box1, lecScreenGlowMat, lecLapSpecs.length);
      const lBot = new THREE.InstancedMesh(kit.g.cyl1, lecBottleMat, lecBottleSpecs.length);
      for (let i = 0; i < lecLapSpecs.length; i++) {
        const lp = lecLapSpecs[i];
        lDum.position.set(lp[0], lp[1], lp[2]);
        lDum.rotation.set(0, 0, 0);
        lDum.scale.set(0.24, 0.02, 0.34);
        lDum.updateMatrix();
        lBase.setMatrixAt(i, lDum.matrix);

        lDum.position.set(lp[0] - 0.11, lp[1] + 0.10, lp[2]);
        lDum.rotation.set(0, 0, 0.24);
        lDum.scale.set(0.02, 0.20, 0.34);
        lDum.updateMatrix();
        lScr.setMatrixAt(i, lDum.matrix);
      }
      for (let i = 0; i < lecBottleSpecs.length; i++) {
        const bt = lecBottleSpecs[i];
        lDum.position.set(bt[0], bt[1], bt[2]);
        lDum.rotation.set(0, 0, 0);
        lDum.scale.set(0.06, 0.18, 0.06);
        lDum.updateMatrix();
        lBot.setMatrixAt(i, lDum.matrix);
      }
      lBase.computeBoundingSphere();
      lScr.computeBoundingSphere();
      lBot.computeBoundingSphere();
      townGroup.add(lBase, lScr, lBot);
    }

    registerSpot({
      id: 'lecture_seating',
      title: 'Amphithéâtre Tiered Emerald Seating',
      floor: 0,
      category: 'schools',
      x: lec.cx - 1.1, y: lec.y + 0.28, z: lec.cz,
      radius: 6.2,
      seats: lectureSeats,
      actions: [{
        id: 'lec_attend_seminar', label: 'Take Emerald Tier Seat & Attend Lecture', hint: '+18 Poise/s & +10 Fun/s', pose: 'sit_read',
        anchor: {
          x: lectureSeats[1].x, y: lectureSeats[1].y, z: lectureSeats[1].z, yaw: -Math.PI * 0.5, rigOffsetY: -0.45,
          floorY: lectureSeats[1].floorY, exitX: lectureSeats[1].exitX, exitZ: lectureSeats[1].exitZ, exitYaw: -Math.PI * 0.5,
          partnerAnchor: lectureSeats[0], seats: lectureSeats,
        },
        rates: { composure: 18, fun: 10 }, statusText: 'Taking laptop notes in Amphithéâtre Royal...',
      }],
    });
    placeToilet(townGroup, sharedColliders, { id: 'lecture_toilet', title: 'Lecture Hall Washroom Toilet', floor: 0, rustic: false, x: lec.cx - 9.0, y: lec.y, z: lec.cz + 5.2, yaw: Math.PI * 0.5 });
    placeVanitySink(townGroup, sharedColliders, { id: 'lecture_sink', title: 'Lecture Hall Marble Vanity', floor: 0, rustic: false, x: lec.cx - 7.0, y: lec.y, z: lec.cz + 5.3, yaw: Math.PI });

    // 2F Upper Auditorium Balcony (x = lec.cx + 3.2 .. lec.cx + 10.1, z = lec.cz - 5.8 .. lec.cz + 5.8, Photo 5)
    // Walkable South-East Staircase along z = lec.cz + 5.75 (-32.75), x = lec.cx + 1.8 .. lec.cx + 8.6
    const lecStZ = lec.cz + 5.75;
    const lecStX0 = lec.cx + 1.8;
    const lecStX1 = lec.cx + 8.6;
    for (let si = 0; si < 14; si++) {
      const t = (si + 0.5) / 14;
      const sy = lec.y + t * (lecY2 - lec.y);
      const sx = lecStX0 + t * (lecStX1 - lecStX0);
      kit.addMesh(townGroup, kit.g.box1, lecPaleOakMat, 0.52, 0.14, 1.05, sx, sy - 0.07, lecStZ);
    }
    const lecBalcMinX = lec.cx + 3.2;
    const lecBalcMaxX = lec.cx + 10.0;
    kit.addMesh(lec2Grp, kit.g.box1, lecPaleOakMat, lecBalcMaxX - lecBalcMinX, 0.24, 11.8, (lecBalcMinX + lecBalcMaxX) * 0.5, lecY2 - 0.12, lec.cz);
    kit.addMesh(lec2Grp, kit.g.box1, lecPaleOakMat, 0.18, 0.92, 10.4, lecBalcMinX + 0.08, lecY2 + 0.46, lec.cz - 0.4);
    addBox(lec2Colliders, lecBalcMinX + 0.10, lec.cz - 0.4, 0.24, 10.4);

    const lecBalcSeats = [];
    const balcLapSpecs = [];
    const balcBottleSpecs = [];
    [lec.cx + 4.8, lec.cx + 7.6].forEach(function (bx) {
      const dStrip = new THREE.Mesh(kit.g.cushion || new THREE.BoxGeometry(1, 1, 1), lecPaleOakMat);
      dStrip.scale.set(0.45, 0.72, 8.2);
      dStrip.position.set(bx - 0.78, lecY2 + 0.36, lec.cz - 0.5);
      lec2Grp.add(dStrip);
      const balRowGrp = new THREE.Group();
      for (let si = -3; si <= 3; si++) {
        const zOff = si * 1.12;
        kit.addMesh(balRowGrp, kit.g.cyl1, lecLaptopMat, 0.12, 0.34, 0.12, bx + 0.04, lecY2 + 0.17, lec.cz - 0.5 + zOff);
        kit.addMesh(balRowGrp, kit.g.cushion, lecEmeraldSeatMat, 0.46, 0.10, 0.52, bx, lecY2 + 0.36, lec.cz - 0.5 + zOff);
        kit.addMesh(balRowGrp, kit.g.pillow || kit.g.cushion, lecEmeraldSeatMat, 0.10, 0.44, 0.50, bx + 0.23, lecY2 + 0.56, lec.cz - 0.5 + zOff);
      }
      lec2Grp.add(balRowGrp);
      tagInteractable(balRowGrp, 'lecture_balcony_seating');
      addBox(lec2Colliders, bx - 0.78, lec.cz - 0.5, 0.48, 8.2);
      [-2.6, 0.0, 2.4].forEach(function (sz) {
        lecBalcSeats.push({
          x: bx, y: lecY2, z: lec.cz - 0.5 + sz, yaw: -Math.PI * 0.5, rigOffsetY: -0.45,
          floorY: lecY2, exitX: bx + 0.72, exitZ: lec.cz - 0.5 + sz, exitYaw: -Math.PI * 0.5,
        });
        balcLapSpecs.push([bx - 0.79, lecY2 + 0.74, lec.cz - 0.5 + sz]);
        balcBottleSpecs.push([bx - 0.81, lecY2 + 0.83, lec.cz - 0.5 + sz + 0.35]);
      });
    });
    if (balcLapSpecs.length) {
      const bDum = new THREE.Object3D();
      const bBase = new THREE.InstancedMesh(kit.g.cushion || kit.g.box1, lecLaptopMat, balcLapSpecs.length);
      const bScr = new THREE.InstancedMesh(kit.g.box1, lecScreenGlowMat, balcLapSpecs.length);
      const bBot = new THREE.InstancedMesh(kit.g.cyl1, lecBottleMat, balcBottleSpecs.length);
      for (let i = 0; i < balcLapSpecs.length; i++) {
        const lp = balcLapSpecs[i];
        bDum.position.set(lp[0], lp[1], lp[2]);
        bDum.rotation.set(0, 0, 0);
        bDum.scale.set(0.24, 0.02, 0.34);
        bDum.updateMatrix();
        bBase.setMatrixAt(i, bDum.matrix);

        bDum.position.set(lp[0] - 0.11, lp[1] + 0.10, lp[2]);
        bDum.rotation.set(0, 0, 0.24);
        bDum.scale.set(0.02, 0.20, 0.34);
        bDum.updateMatrix();
        bScr.setMatrixAt(i, bDum.matrix);
      }
      for (let i = 0; i < balcBottleSpecs.length; i++) {
        const bt = balcBottleSpecs[i];
        bDum.position.set(bt[0], bt[1], bt[2]);
        bDum.rotation.set(0, 0, 0);
        bDum.scale.set(0.06, 0.18, 0.06);
        bDum.updateMatrix();
        bBot.setMatrixAt(i, bDum.matrix);
      }
      bBase.computeBoundingBox(); bBase.computeBoundingSphere();
      bScr.computeBoundingBox(); bScr.computeBoundingSphere();
      bBot.computeBoundingBox(); bBot.computeBoundingSphere();
      lec2Grp.add(bBase, bScr, bBot);
    }
    registerSpot({
      id: 'lecture_balcony_seating',
      title: 'Amphithéâtre Royal 2F Upper Balcony',
      floor: 1,
      category: 'schools',
      shortcut: true,
      x: lec.cx + 5.6, y: lecY2, z: lec.cz - 0.5,
      radius: 5.5,
      seats: lecBalcSeats,
      actions: [{
        id: 'lec_balcony_sit', label: 'Watch Keynote from 2F Auditorium Balcony', hint: '+20 Poise/s & +12 Fun/s', pose: 'sit_read',
        anchor: {
          x: lecBalcSeats[0].x, y: lecY2, z: lecBalcSeats[0].z, yaw: -Math.PI * 0.5, rigOffsetY: -0.45,
          floorY: lecY2, exitX: lecBalcSeats[0].exitX, exitZ: lecBalcSeats[0].exitZ, exitYaw: -Math.PI * 0.5,
          partnerAnchor: lecBalcSeats[1], seats: lecBalcSeats,
        },
        rates: { composure: 20, fun: 12 }, statusText: 'Watching Amphithéâtre Royal from the 2F balcony...',
      }],
    });

    // -----------------------------------------------------------
    // 2D. CAMPUS ATHLETICS TRACK, TURF PITCH & TENNIS/BASKETBALL COURT
    // -----------------------------------------------------------
    const spX = 237.5;
    const spZ = 34.0;
    const trackClayMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xb5533e, roughness: 0.85 }));
    const turfMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x397a46, roughness: 0.82 }));
    const whitePaintMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xf7f5ef }));

    const trackPad = new THREE.Mesh(new THREE.BoxGeometry(20.6, 0.08, 20.6), trackClayMat);
    trackPad.position.set(spX, 0.04, spZ);
    trackPad.receiveShadow = true;
    townGroup.add(trackPad);
    const pitchPad = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.09, 14.8), turfMat);
    pitchPad.position.set(spX, 0.045, spZ);
    pitchPad.receiveShadow = true;
    townGroup.add(pitchPad);
    // White centerline & circle markings
    const pitchLine = new THREE.Mesh(new THREE.PlaneGeometry(14.6, 0.16), whitePaintMat);
    pitchLine.rotation.x = -Math.PI / 2;
    pitchLine.position.set(spX, 0.095, spZ);
    townGroup.add(pitchLine);
    const centerRing = new THREE.Mesh(new THREE.RingGeometry(1.9, 2.08, 24), whitePaintMat);
    centerRing.rotation.x = -Math.PI / 2;
    centerRing.position.set(spX, 0.095, spZ);
    townGroup.add(centerRing);

    // North & South Soccer Goals
    [-6.9, 6.9].forEach(function (gz) {
      const gGrp = new THREE.Group();
      gGrp.position.set(spX, 0.09, spZ + gz);
      [-1.5, 1.5].forEach(function (gx) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.85, 8), whitePaintMat);
        post.position.set(gx, 0.92, 0);
        gGrp.add(post);
      });
      const crossbar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.12, 8), whitePaintMat);
      crossbar.rotation.z = Math.PI * 0.5;
      crossbar.position.set(0, 1.84, 0);
      gGrp.add(crossbar);
      townGroup.add(gGrp);
      addBox(sharedColliders, spX, spZ + gz, 3.1, 0.5);
    });
    // Spectator Bleachers along East Edge (contoured plank benches over stringer supports)
    [0, 1, 2].forEach(function (bi) {
      const benchH = 0.35 + bi * 0.35;
      const plank = new THREE.Mesh(kit.g.cushion || new THREE.BoxGeometry(1, 1, 1), ivoryMat);
      plank.scale.set(0.54, 0.12, 10.5);
      plank.position.set(spX + 8.9 + bi * 0.52, benchH, spZ);
      townGroup.add(plank);
      [-4.2, 0, 4.2].forEach(function (sz) {
        kit.addMesh(townGroup, kit.g.cyl1, goldMat, 0.08, benchH, 0.08, spX + 8.9 + bi * 0.52, benchH * 0.5, spZ + sz);
      });
    });
    addBox(sharedColliders, spX + 9.4, spZ, 1.7, 10.6);

    const sportsSpot = {
      id: 'campus_sports_grounds',
      title: 'Royal Campus Track & Athletics Pitch',
      floor: 0,
      category: 'schools',
      shortcut: true,
      x: spX, y: 0.09, z: spZ,
      radius: 7.2,
      actions: [
        {
          id: 'sports_track_sprint', label: 'Run Laps on Athletics Track', hint: '+22 Fun/s & +14 Poise/s', pose: 'workout',
          anchor: { x: spX - 8.6, y: 0.08, z: spZ, yaw: 0, floorY: 0.08, exitX: spX - 9.8, exitZ: spZ, exitYaw: 0 },
          rates: { fun: 22, composure: 14, energy: -3 }, statusText: 'Sprinting the terracotta athletics oval at Campus Sports Grounds...',
        },
        {
          id: 'sports_soccer_match', label: 'Score Winner in Campus Match (+₡110)', hint: '+₡110 Prize, +30 Fun & +4 Clout', instant: true,
          onInstant: function (actCtx) {
            actCtx.game.money = (actCtx.game.money || 0) + 110;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 30, composure: 16 });
            recordDispatchGossip(actCtx, 'Royal striker! Princess scored the championship penalty at Campus Sports Grounds!', 4, 0);
            actCtx.toast('Championship goal!! (+₡110, +30 Fun, +4 Clout)');
          },
        },
      ],
    };
    registerSpot(sportsSpot);
    townDirectory.push(sportsSpot);

    // TENNIS & BASKETBALL COURT (x = 237.5, z = 8.4)
    const tcX = 237.5;
    const tcZ = 8.4;
    const courtBlueMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x246794, roughness: 0.65 }));
    const courtApronMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x3b7a57, roughness: 0.76 }));
    const tcApron = new THREE.Mesh(new THREE.BoxGeometry(20.6, 0.08, 13.2), courtApronMat);
    tcApron.position.set(tcX, 0.04, tcZ);
    tcApron.receiveShadow = true;
    townGroup.add(tcApron);
    const tcInner = new THREE.Mesh(new THREE.BoxGeometry(16.4, 0.09, 9.6), courtBlueMat);
    tcInner.position.set(tcX, 0.045, tcZ);
    tcInner.receiveShadow = true;
    townGroup.add(tcInner);
    const tcNet = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.92, 9.8), ivoryMat);
    tcNet.position.set(tcX, 0.54, tcZ);
    townGroup.add(tcNet);
    addBox(sharedColliders, tcX, tcZ, 0.4, 9.8);
    // Twin Basketball Hoops at N/S edges
    [-5.8, 5.8].forEach(function (hz) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.05, 8), goldMat);
      pole.position.set(tcX, 1.56, tcZ + hz);
      townGroup.add(pole);
      const board = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.85, 0.08), ivoryMat);
      board.position.set(tcX, 2.85, tcZ + hz + (hz < 0 ? 0.25 : -0.25));
      townGroup.add(board);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.03, 6, 14), pgRedMat);
      rim.rotation.x = Math.PI * 0.5;
      rim.position.set(tcX, 2.55, tcZ + hz + (hz < 0 ? 0.52 : -0.52));
      townGroup.add(rim);
      addCircle(sharedColliders, tcX, tcZ + hz, 0.38);
    });
    const tennisSpot = {
      id: 'campus_tennis_court',
      title: 'Royal Tennis & Basketball Courts',
      floor: 0,
      category: 'schools',
      x: tcX, y: 0.09, z: tcZ,
      radius: 6.5,
      actions: [
        {
          id: 'play_campus_tennis', label: 'Play Riviera Singles Tennis & Basketball', hint: '+24 Fun & +14 Poise', instant: true,
          onInstant: function (actCtx) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 24, composure: 14 });
            actCtx.toast('Ace serve & three-pointers on the Campus Courts! (+24 Fun)');
          },
        },
      ],
    };
    registerSpot(tennisSpot);

    // -----------------------------------------------------------
    // 2E. ROYAL RIVIERA AIRFIELD, VIP TERMINAL & FLYABLE 3D PRIVATE JET
    // -----------------------------------------------------------
    // Connect East roads cleanly out to Airport VIP Terminal Curb Loop (x = 253.0)
    addStreetStrip(245.5, 0.0, 17.5, 4.4, true);
    addStreetStrip(245.5, 19.2, 17.5, 4.2, true);
    addStreetStrip(245.5, 48.0, 17.5, 5.6, true);
    addStreetStrip(253.0, 24.0, 4.2, 52.0, false);

    // Airport Departures Board CanvasTexture
    const depTex = keepTex(makeCanvasSignTexture(THREE, 512, 256, function (g, cw, ch) {
      g.fillStyle = '#0f1c2e';
      g.fillRect(0, 0, cw, ch);
      g.strokeStyle = '#d4af55';
      g.lineWidth = 8;
      g.strokeRect(8, 8, cw - 16, ch - 16);
      g.fillStyle = '#f2c96b';
      g.font = 'bold 28px Georgia, serif';
      g.textAlign = 'center';
      g.fillText('ROYAL RIVIERA AIRFIELD · VIP', cw * 0.5, 46);
      g.font = 'bold 20px monospace';
      g.textAlign = 'left';
      g.fillStyle = '#9be7ff';
      g.fillText('FLT CS-01  RIVIERA TOUR    BOARDING', 34, 98);
      g.fillStyle = '#f8f1df';
      g.fillText('FLT CS-02  ILE D’OR FLY    ON TIME', 34, 140);
      g.fillText('FLT CS-03  MONACO BAY      VIP READY', 34, 182);
      g.fillStyle = '#7de6a3';
      g.fillText('GATE A1    ROYAL JET       CAPTAIN VANCE', 34, 224);
    }));

    // Enterable VIP Jet Terminal (x = 261.0, z = 34.0, W door opens to drop-off curb, E opens directly to Apron!)
    const term = addEnterableLot({
      id: 'airfield_terminal',
      title: 'Royal Riviera Airfield VIP Terminal',
      signTitle: 'Royal VIP Airfield',
      signColor: '#1a3656',
      subtitle: 'Private Jet boarding gate, departures board, lounge & washroom',
      dirCategory: 'town',
      x: 261.0, z: 34.0, w: 11.0, d: 13.0,
      wallH: 4.2,
      flatRoof: true,
      doorFace: 'WE',
      doorW: 3.0,
      floorMat: whiteMarbleMat, wallMat: ivoryMat, roofMat: slateRoofMat,
      shutterMat: kit.palette.fabricColors.sapphire,
      shortcut: true,
      actions: [
        {
          id: 'term_jet_charter',
          label: 'Charter Private Jet & Scenic Kingdom Flight',
          hint: 'Take off with Captain Vance or fly freely above Crown & Scandal!',
          type: 'jet_charter',
        },
        {
          id: 'term_vip_lounge',
          label: 'Enjoy VIP Champagne Departure Lounge (₡40)',
          hint: '+24 Fun, +16 Poise & +10 Energy',
          instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 40) return actCtx.toast('Need ₡40 Crowns.');
            actCtx.game.money -= 40;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 24, composure: 16, energy: 10 });
            actCtx.toast('Pre-flight champagne & macaron service enjoyed! (+24 Fun)');
          },
        },
      ],
    });
    // Departures Screen on North Interior Wall
    const depBoardMat = keepMat(new THREE.MeshStandardMaterial({ map: depTex, emissive: 0x162d47, emissiveIntensity: 0.45 }));
    const depBoard = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.0, 0.14), depBoardMat);
    depBoard.position.set(term.cx, term.y + 2.2, term.cz - 6.1);
    townGroup.add(depBoard);
    // Terminal Check-in Desk + VIP Lounge Sofa + Washroom
    const termDesk = kit.buildCashierCounter('airfield_terminal', '#1a3656', 'VIP GATE A1');
    termDesk.position.set(term.cx + 1.8, term.y, term.cz - 3.6);
    townGroup.add(termDesk);
    tagInteractable(termDesk, 'airfield_terminal');
    addBox(sharedColliders, term.cx + 1.8, term.cz - 3.6, 2.6, 0.9);
    placeSofa(townGroup, sharedColliders, { id: 'term_vip_sofa', title: 'Airfield VIP Lounge Sofa', floor: 0, x: term.cx - 2.6, y: term.y, z: term.cz + 3.8, yaw: Math.PI, tone: 'sapphire', w: 2.6 });
    placeToilet(townGroup, sharedColliders, { id: 'term_toilet', title: 'VIP Terminal Restroom Toilet', floor: 0, rustic: false, x: term.cx + 4.4, y: term.y, z: term.cz + 5.2, yaw: -Math.PI * 0.5 });
    placeVanitySink(townGroup, sharedColliders, { id: 'term_sink', title: 'VIP Terminal Marble Vanity', floor: 0, rustic: false, x: term.cx + 2.5, y: term.y, z: term.cz + 5.4, yaw: Math.PI });

    // Airfield Control Tower (x = 262.0, z = 11.0)
    const towerGrp = new THREE.Group();
    towerGrp.position.set(262.0, 0, 11.0);
    const tPlinth = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.2, 4.6), ivoryMat);
    tPlinth.position.y = 0.6;
    towerGrp.add(tPlinth);
    const tShaft = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 2.0, 10.6, 10), ivoryMat);
    tShaft.position.y = 6.5;
    towerGrp.add(tShaft);
    const tCab = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 2.2, 2.4, 8), glassMat);
    tCab.position.y = 12.9;
    towerGrp.add(tCab);
    const tRoof = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 3.4, 0.85, 8), slateRoofMat);
    tRoof.position.y = 14.5;
    towerGrp.add(tRoof);
    const radarDish = new THREE.Group();
    radarDish.position.set(0, 15.35, 0);
    const rPed = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.65, 8), goldMat);
    rPed.position.y = -0.15;
    const dishBowlMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.35, metalness: 0.45, side: THREE.DoubleSide }));
    const dishBowl = new THREE.Mesh(new THREE.SphereGeometry(0.92, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), dishBowlMat);
    dishBowl.rotation.x = Math.PI * 0.5;
    dishBowl.position.set(0, 0.18, -0.35);
    const feedHorn = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.62, 8), goldMat);
    feedHorn.rotation.x = Math.PI * 0.5;
    feedHorn.position.set(0, 0.18, 0.32);
    const rBar = new THREE.Mesh(kit.g.cushion || new THREE.BoxGeometry(1, 1, 1), goldMat);
    rBar.scale.set(1.65, 0.16, 0.22);
    rBar.position.set(0, 0.18, 0);
    radarDish.add(rPed, dishBowl, feedHorn, rBar);
    radarDish.userData.noMerge = true;
    radarDish.userData.noFreeze = true;
    radarDish.userData.rotor = true;
    dynamicNodes.push(radarDish);
    towerGrp.add(radarDish);
    townGroup.add(towerGrp);
    addBox(sharedColliders, 262.0, 11.0, 4.6, 4.6);

    // Asphalt Apron, Taxiway & Main Runway (x = 294.0, z = -46..+44)
    const runwayDarkMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x2b303a, roughness: 0.84 }));
    const apronMesh = new THREE.Mesh(new THREE.PlaneGeometry(22.5, 22.0), runwayDarkMat);
    apronMesh.rotation.x = -Math.PI / 2;
    apronMesh.position.set(277.25, 0.025, 33.0);
    apronMesh.receiveShadow = true;
    townGroup.add(apronMesh);

    const runwayMesh = new THREE.Mesh(new THREE.PlaneGeometry(11.0, 90.0), runwayDarkMat);
    runwayMesh.rotation.x = -Math.PI / 2;
    runwayMesh.position.set(294.0, 0.030, -1.0);
    runwayMesh.receiveShadow = true;
    townGroup.add(runwayMesh);

    // Centerline & Threshold Markings + Runway Lights
    const rwMarkSpecs = [];
    for (let rz = -42; rz <= 40; rz += 6.5) rwMarkSpecs.push([294.0, rz, 0.35, 3.2]);
    [-2.4, -1.2, 1.2, 2.4].forEach(function (ox) {
      rwMarkSpecs.push([294.0 + ox, -43.5, 0.55, 2.8]);
      rwMarkSpecs.push([294.0 + ox, 41.5, 0.55, 2.8]);
    });
    const rwDummy = new THREE.Object3D();
    const rwMarksInst = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), whitePaintMat, rwMarkSpecs.length);
    rwMarkSpecs.forEach(function (ms, mi) {
      rwDummy.position.set(ms[0], 0.038, ms[1]);
      rwDummy.rotation.set(-Math.PI / 2, 0, 0);
      rwDummy.scale.set(ms[2], ms[3], 1);
      rwDummy.updateMatrix();
      rwMarksInst.setMatrixAt(mi, rwDummy.matrix);
    });
    rwMarksInst.computeBoundingSphere();
    townGroup.add(rwMarksInst);

    const rwLightMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xffd27a }));
    const rwLights = [];
    for (let lz = -44; lz <= 42; lz += 7.8) {
      rwLights.push([288.2, lz], [299.8, lz]);
    }
    const rwLightInst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.16, 6, 5), rwLightMat, rwLights.length);
    rwLights.forEach(function (lp, li) {
      rwDummy.position.set(lp[0], 0.16, lp[1]);
      rwDummy.rotation.set(0, 0, 0);
      rwDummy.scale.set(1, 1, 1);
      rwDummy.updateMatrix();
      rwLightInst.setMatrixAt(li, rwDummy.matrix);
    });
    rwLightInst.computeBoundingSphere();
    townGroup.add(rwLightInst);

    // -----------------------------------------------------------
    // 2F. FLAGSHIP ULTRA-LUXURY ROYAL PRIVATE JET (royal_private_jet)
    //     Local +Z = Forward Nose so yaw = Math.PI aims North (-Z)
    //     Local +X = Port (West/Terminal side when parked at 278,34)
    // -----------------------------------------------------------
    const jetWhiteMat = keepMat(new THREE.MeshPhysicalMaterial({ color: 0xf9f7f2, roughness: 0.18, metalness: 0.14, clearcoat: 0.92, clearcoatRoughness: 0.12 }));
    const jetWhiteDoubleMat = keepMat(new THREE.MeshPhysicalMaterial({ color: 0xf9f7f2, roughness: 0.18, metalness: 0.14, clearcoat: 0.92, clearcoatRoughness: 0.12, side: THREE.DoubleSide }));
    const jetGoldMat = goldMat;
    const jetSlateMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x1c2f4d, roughness: 0.34, metalness: 0.48 }));
    const jetGlassMat = keepMat(new THREE.MeshPhysicalMaterial({ color: 0x1a4870, emissive: 0x0b2238, emissiveIntensity: 0.22, roughness: 0.05, metalness: 0.35, clearcoat: 0.95, transparent: true, opacity: 0.54, side: THREE.DoubleSide }));
    const jetCrimsonMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x9b1f39, roughness: 0.52 }));
    const jetWalnutMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x5c3621, roughness: 0.32, metalness: 0.08 }));
    const jetCreamMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xf7efe2, roughness: 0.42 }));
    const jetMarbleMat = whiteMarbleMat;
    const jetSteelMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xd8dee6, roughness: 0.22, metalness: 0.85 }));
    const jetWarmLedMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xfff0cc, emissive: 0xffd280, emissiveIntensity: 0.85, roughness: 0.3 }));

    // Cockpit Avionics Glass Display Texture (SRGBColorSpace)
    const avionicsTex = keepTex(makeCanvasSignTexture(THREE, 512, 192, function (g, cw, ch) {
      g.fillStyle = '#091524';
      g.fillRect(0, 0, cw, ch);
      [24, 186, 348].forEach(function (sx, idx) {
        g.fillStyle = '#0c233a';
        g.fillRect(sx, 18, 140, 156);
        g.strokeStyle = '#38bdf8';
        g.lineWidth = 3;
        g.strokeRect(sx, 18, 140, 156);
        if (idx !== 1) {
          g.fillStyle = '#1e78b4';
          g.fillRect(sx + 10, 28, 120, 66);
          g.fillStyle = '#6c4828';
          g.fillRect(sx + 10, 94, 120, 68);
          g.strokeStyle = '#ffffff';
          g.lineWidth = 2;
          g.beginPath();
          g.moveTo(sx + 20, 94);
          g.lineTo(sx + 120, 94);
          g.stroke();
          g.strokeStyle = '#4ade80';
          g.strokeRect(sx + 54, 78, 32, 32);
        } else {
          g.strokeStyle = '#38bdf8';
          g.beginPath();
          g.arc(sx + 70, 98, 44, 0, Math.PI * 2);
          g.stroke();
          g.fillStyle = '#facc15';
          g.fillRect(sx + 66, 92, 8, 14);
          g.fillStyle = '#a7f3d0';
          g.font = 'bold 14px monospace';
          g.fillText('HDG 360', sx + 38, 38);
          g.fillText('ALT 12000', sx + 28, 162);
        }
      });
    }));
    const jetAvionicsMat = keepMat(new THREE.MeshStandardMaterial({ map: avionicsTex, emissive: 0x1e6091, emissiveIntensity: 0.72, roughness: 0.2 }));

    // Cabin OLED Sky-Cinema / Live Route Map Texture (SRGBColorSpace)
    const cinemaTex = keepTex(makeCanvasSignTexture(THREE, 512, 256, function (g, cw, ch) {
      const grad = g.createLinearGradient(0, 0, 0, ch);
      grad.addColorStop(0, '#0d2542');
      grad.addColorStop(1, '#134e6f');
      g.fillStyle = grad;
      g.fillRect(0, 0, cw, ch);
      g.fillStyle = 'rgba(130, 215, 165, 0.35)';
      g.beginPath();
      g.ellipse(150, 120, 95, 55, -0.2, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.ellipse(365, 130, 82, 48, 0.25, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#facc15';
      g.setLineDash([8, 6]);
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(95, 145);
      g.quadraticCurveTo(256, 56, 405, 128);
      g.stroke();
      g.setLineDash([]);
      g.fillStyle = '#fff8e7';
      g.font = 'bold 22px sans-serif';
      g.fillText('CROWN AIRWAYS · FLIGHT CS-01', 26, 36);
      g.fillStyle = '#9be7ff';
      g.font = '18px monospace';
      g.fillText('DEST: ILE D\'OR   MACH 0.88   ALT 38,000 FT', 26, 232);
    }));
    const jetCinemaMat = keepMat(new THREE.MeshStandardMaterial({ map: cinemaTex, emissive: 0x164266, emissiveIntensity: 0.65, roughness: 0.2 }));

    const jetGrp = new THREE.Group();
    jetGrp.position.set(278.0, 0.04, 34.0);
    jetGrp.rotation.y = Math.PI;
    jetGrp.userData.noMerge = true;
    jetGrp.userData.noFreeze = true;
    dynamicNodes.push(jetGrp);

    // Sculpted Open-Top Lower Hull Belly Cradle (z = -5.6 to +6.4, hollow walkable floor at y = 1.05)
    const bellyShape = new THREE.Shape();
    bellyShape.moveTo(1.36, 1.05);
    bellyShape.lineTo(1.12, 0.72);
    bellyShape.lineTo(0.58, 0.34);
    bellyShape.lineTo(0, 0.24);
    bellyShape.lineTo(-0.58, 0.34);
    bellyShape.lineTo(-1.12, 0.72);
    bellyShape.lineTo(-1.36, 1.05);
    bellyShape.lineTo(-1.18, 1.05);
    bellyShape.lineTo(1.18, 1.05);
    bellyShape.closePath();
    const bellyGeo = new THREE.ExtrudeGeometry(bellyShape, { depth: 12.0, bevelEnabled: false, curveSegments: 6 });
    bellyGeo.translate(0, 0, -5.6);
    const bellyHull = new THREE.Mesh(bellyGeo, jetWhiteMat);
    bellyHull.castShadow = true;
    bellyHull.receiveShadow = true;
    jetGrp.add(bellyHull);

    // Starboard (-X) Lower Cabin Wall (full z = -5.6..+6.4, y = 1.05..1.84)
    const starLowerShape = new THREE.Shape();
    starLowerShape.moveTo(-1.36, 1.05);
    starLowerShape.lineTo(-1.44, 1.84);
    starLowerShape.lineTo(-1.30, 1.84);
    starLowerShape.lineTo(-1.18, 1.05);
    starLowerShape.closePath();
    const starLowerGeo = new THREE.ExtrudeGeometry(starLowerShape, { depth: 12.0, bevelEnabled: false });
    starLowerGeo.translate(0, 0, -5.6);
    const starLowerWall = new THREE.Mesh(starLowerGeo, jetWhiteMat);
    starLowerWall.castShadow = true;
    starLowerWall.receiveShadow = true;
    jetGrp.add(starLowerWall);

    // Port (+X) Lower Cabin Wall SPLIT AROUND VIP BOARDING DOORWAY (open doorway z = 4.55..5.65!)
    const portLowerShape = new THREE.Shape();
    portLowerShape.moveTo(1.36, 1.05);
    portLowerShape.lineTo(1.44, 1.84);
    portLowerShape.lineTo(1.30, 1.84);
    portLowerShape.lineTo(1.18, 1.05);
    portLowerShape.closePath();
    const portAftGeo = new THREE.ExtrudeGeometry(portLowerShape, { depth: 10.15, bevelEnabled: false });
    portAftGeo.translate(0, 0, -5.6);
    const portAftWall = new THREE.Mesh(portAftGeo, jetWhiteMat);
    portAftWall.castShadow = true;
    portAftWall.receiveShadow = true;
    jetGrp.add(portAftWall);

    const portFwdGeo = new THREE.ExtrudeGeometry(portLowerShape, { depth: 0.75, bevelEnabled: false });
    portFwdGeo.translate(0, 0, 5.65);
    const portFwdWall = new THREE.Mesh(portFwdGeo, jetWhiteMat);
    portFwdWall.castShadow = true;
    portFwdWall.receiveShadow = true;
    jetGrp.add(portFwdWall);

    // Continuous Upper Window Lintel / Header Band (y = 2.28..2.38, stays visible even when roofShell opens!)
    [-1, 1].forEach(function (sideSign) {
      const hdrShape = new THREE.Shape();
      if (sideSign < 0) {
        hdrShape.moveTo(-1.44, 2.28);
        hdrShape.lineTo(-1.44, 2.38);
        hdrShape.lineTo(-1.30, 2.38);
        hdrShape.lineTo(-1.30, 2.28);
      } else {
        hdrShape.moveTo(1.44, 2.28);
        hdrShape.lineTo(1.44, 2.38);
        hdrShape.lineTo(1.30, 2.38);
        hdrShape.lineTo(1.30, 2.28);
      }
      hdrShape.closePath();
      const hdrGeo = new THREE.ExtrudeGeometry(hdrShape, { depth: 12.0, bevelEnabled: false });
      hdrGeo.translate(0, 0, -5.6);
      const hdrMesh = new THREE.Mesh(hdrGeo, jetWhiteMat);
      hdrMesh.castShadow = true;
      jetGrp.add(hdrMesh);
    });

    // Gold Doorframe Posts & Swung-Open Boarding Door (z = 4.55..5.65 on Port +X)
    [4.54, 5.66].forEach(function (dz) {
      const dPost = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.24, 0.08), jetGoldMat);
      dPost.position.set(1.37, 1.67, dz);
      jetGrp.add(dPost);
    });
    const doorSill = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.045, 1.12), jetGoldMat);
    doorSill.position.set(1.30, 1.04, 5.10);
    jetGrp.add(doorSill);
    const doorCarpet = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.025, 0.96), jetCrimsonMat);
    doorCarpet.position.set(1.31, 1.06, 5.10);
    jetGrp.add(doorCarpet);

    const openCabinDoor = new THREE.Group();
    openCabinDoor.position.set(1.42, 1.66, 5.66);
    openCabinDoor.rotation.y = -0.35;
    const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.20, 0.88), jetWhiteMat);
    doorLeaf.position.set(0.32, 0, 0.44);
    doorLeaf.rotation.y = Math.PI * 0.5;
    openCabinDoor.add(doorLeaf);
    const doorWindow = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.34, 0.36), jetGlassMat);
    doorWindow.position.set(0.32, 0.24, 0.44);
    doorWindow.rotation.y = Math.PI * 0.5;
    openCabinDoor.add(doorWindow);
    const doorTrim = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.06, 0.88), jetGoldMat);
    doorTrim.position.set(0.32, -0.08, 0.44);
    doorTrim.rotation.y = Math.PI * 0.5;
    openCabinDoor.add(doorTrim);
    jetGrp.add(openCabinDoor);

    // Aerodynamic Lathe Nose Cone (+Z) split cleanly so upper cowling opens with roofShell & never clips cockpit avionics
    const nosePts = [
      new THREE.Vector2(0.02, 2.95),
      new THREE.Vector2(0.42, 2.55),
      new THREE.Vector2(0.86, 1.90),
      new THREE.Vector2(1.22, 1.05),
      new THREE.Vector2(1.42, 0.0),
    ];
    const noseLowerGeo = new THREE.LatheGeometry(nosePts, 16, -Math.PI * 0.5, Math.PI);
    noseLowerGeo.rotateX(Math.PI * 0.5);
    const noseLowerCone = new THREE.Mesh(noseLowerGeo, jetWhiteDoubleMat);
    noseLowerCone.position.set(0, 1.54, 6.38);
    noseLowerCone.scale.set(1.0, 0.86, 1.0);
    noseLowerCone.castShadow = true;
    jetGrp.add(noseLowerCone);

    const noseUpperGeo = new THREE.LatheGeometry(nosePts, 16, Math.PI * 0.5, Math.PI);
    noseUpperGeo.rotateX(Math.PI * 0.5);
    const noseUpperCone = new THREE.Mesh(noseUpperGeo, jetWhiteDoubleMat);
    noseUpperCone.position.set(0, 1.54, 6.38);
    noseUpperCone.scale.set(1.0, 0.86, 1.0);
    noseUpperCone.castShadow = true;

    const tailPts = [
      new THREE.Vector2(0.04, 3.25),
      new THREE.Vector2(0.36, 2.45),
      new THREE.Vector2(0.84, 1.45),
      new THREE.Vector2(1.24, 0.55),
      new THREE.Vector2(1.42, 0.0),
    ];
    const tailGeo = new THREE.LatheGeometry(tailPts, 18);
    tailGeo.rotateX(-Math.PI * 0.5);
    const tailCone = new THREE.Mesh(tailGeo, jetWhiteMat);
    tailCone.position.set(0, 1.72, -5.58);
    jetGrp.add(tailCone);

    // Exterior Livery Cheatlines + True See-Through Panoramic Framed Cabin Windows!
    const starWinZ = [4.20, 2.85, 1.50, 0.15, -1.20, -2.55, -3.90];
    const portWinZ = [3.70, 2.25, 0.80, -0.65, -2.10, -3.55];

    [-1, 1].forEach(function (sideSign) {
      const sx = sideSign * 1.455;
      if (sideSign < 0) {
        const goldStripe = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.10, 12.4), jetGoldMat);
        goldStripe.position.set(sx, 1.56, 0.4);
        jetGrp.add(goldStripe);
        const navyStripe = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.085, 12.4), jetSlateMat);
        navyStripe.position.set(sx, 1.43, 0.4);
        jetGrp.add(navyStripe);
      } else {
        // Port side livery split cleanly around boarding doorway z = 4.55..5.65
        const goldAft = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.10, 10.35), jetGoldMat);
        goldAft.position.set(sx, 1.56, -0.62);
        jetGrp.add(goldAft);
        const navyAft = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.085, 10.35), jetSlateMat);
        navyAft.position.set(sx, 1.43, -0.62);
        jetGrp.add(navyAft);
        const goldFwd = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.10, 0.95), jetGoldMat);
        goldFwd.position.set(sx, 1.56, 6.12);
        jetGrp.add(goldFwd);
        const navyFwd = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.085, 0.95), jetSlateMat);
        navyFwd.position.set(sx, 1.43, 6.12);
        jetGrp.add(navyFwd);
      }

      // Solid aft & forward window-belt wall bulkheads + inter-window fuselage pillars
      const winList = sideSign < 0 ? starWinZ : portWinZ;
      const aftBlkZ0 = -5.60;
      const aftBlkZ1 = winList[winList.length - 1] - 0.52;
      const aftBlk = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.45, aftBlkZ1 - aftBlkZ0), jetWhiteMat);
      aftBlk.position.set(sideSign * 1.37, 2.06, (aftBlkZ0 + aftBlkZ1) * 0.5);
      jetGrp.add(aftBlk);

      const fwdBlkZ0 = sideSign < 0 ? (winList[0] + 0.52) : 5.65;
      const fwdBlkZ1 = 6.40;
      const fwdBlk = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.45, fwdBlkZ1 - fwdBlkZ0), jetWhiteMat);
      fwdBlk.position.set(sideSign * 1.37, 2.06, (fwdBlkZ0 + fwdBlkZ1) * 0.5);
      jetGrp.add(fwdBlk);

      if (sideSign > 0) {
        const doorPreBlk = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.45, 4.55 - (winList[0] + 0.52)), jetWhiteMat);
        doorPreBlk.position.set(1.37, 2.06, (4.55 + winList[0] + 0.52) * 0.5);
        jetGrp.add(doorPreBlk);
      }

      for (let wi = 0; wi < winList.length; wi++) {
        const wz = winList[wi];
        // Translucent Sky-Tinted Panoramic Glass Pane
        const pane = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.42, 0.98), jetGlassMat);
        pane.position.set(sideSign * 1.40, 2.06, wz);
        jetGrp.add(pane);
        // Exterior & Interior Gold Window Bezels (top & bottom)
        const sillGold = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.032, 1.02), jetGoldMat);
        sillGold.position.set(sideSign * 1.385, 1.85, wz);
        jetGrp.add(sillGold);
        const topGold = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.028, 1.02), jetGoldMat);
        topGold.position.set(sideSign * 1.385, 2.27, wz);
        jetGrp.add(topGold);
        // White Fuselage Pillar between adjacent windows
        if (wi + 1 < winList.length) {
          const zMid = (wz + winList[wi + 1]) * 0.5;
          const pLen = Math.max(0.14, (wz - winList[wi + 1]) - 0.98);
          const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.45, pLen), jetWhiteMat);
          pillar.position.set(sideSign * 1.37, 2.06, zMid);
          jetGrp.add(pillar);
        }
      }
    });

    // Permanent Wraparound Cockpit Windshields & Frames (visible open OR closed!)
    const windCenter = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.52, 0.04), jetGlassMat);
    windCenter.position.set(0, 2.10, 6.72);
    windCenter.rotation.x = -0.52;
    jetGrp.add(windCenter);
    [-1, 1].forEach(function (sideSign) {
      const windSide = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.48, 0.72), jetGlassMat);
      windSide.position.set(sideSign * 1.04, 2.09, 6.50);
      windSide.rotation.y = sideSign * 0.68;
      windSide.rotation.z = -sideSign * 0.28;
      jetGrp.add(windSide);
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.54, 0.08), jetWhiteMat);
      mullion.position.set(sideSign * 0.68, 2.10, 6.72);
      mullion.rotation.x = -0.52;
      jetGrp.add(mullion);
    });
    const centerMullion = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.54, 0.08), jetWhiteMat);
    centerMullion.position.set(0, 2.10, 6.74);
    centerMullion.rotation.x = -0.52;
    jetGrp.add(centerMullion);
    const cockpitBrow = new THREE.Mesh(new THREE.BoxGeometry(1.60, 0.10, 0.42), jetWhiteMat);
    cockpitBrow.position.set(0, 2.34, 6.46);
    jetGrp.add(cockpitBrow);

    // Cutaway Upper Fuselage Roof Shell (starts at y = 2.38 on top of permanent window lintel)
    const roofShell = new THREE.Group();
    roofShell.userData.noMerge = true;
    roofShell.userData.noFreeze = true;
    roofShell.add(noseUpperCone);
    const roofShape = new THREE.Shape();
    roofShape.moveTo(1.44, 2.38);
    roofShape.lineTo(1.24, 2.78);
    roofShape.lineTo(0.72, 3.06);
    roofShape.lineTo(0, 3.16);
    roofShape.lineTo(-0.72, 3.06);
    roofShape.lineTo(-1.24, 2.78);
    roofShape.lineTo(-1.44, 2.38);
    roofShape.lineTo(-1.30, 2.38);
    roofShape.lineTo(-1.12, 2.70);
    roofShape.lineTo(-0.62, 2.96);
    roofShape.lineTo(0, 3.04);
    roofShape.lineTo(0.62, 2.96);
    roofShape.lineTo(1.12, 2.70);
    roofShape.lineTo(1.30, 2.38);
    roofShape.closePath();
    const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 12.0, bevelEnabled: false, curveSegments: 6 });
    roofGeo.translate(0, 0, -5.6);
    const roofCanopy = new THREE.Mesh(roofGeo, jetWhiteMat);
    roofCanopy.castShadow = true;
    roofShell.add(roofCanopy);

    const satcomDome = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 8), jetWhiteMat);
    satcomDome.scale.set(0.75, 0.48, 2.1);
    satcomDome.position.set(0, 3.18, -1.2);
    roofShell.add(satcomDome);

    const roofBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), jetCrimsonMat);
    roofBeacon.position.set(0, 3.20, 1.4);
    roofShell.add(roofBeacon);

    jetGrp.add(roofShell);
    jetGrp.userData.roofShell = roofShell;

    // -----------------------------------------------------------
    // LUXURY 4-ZONE CABIN INTERIOR (Floor y = 1.02)
    // -----------------------------------------------------------
    const cabinFloor = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.04, 11.6), jetWalnutMat);
    cabinFloor.position.set(0, 1.01, 0.35);
    cabinFloor.receiveShadow = true;
    jetGrp.add(cabinFloor);

    const aisleRunner = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.018, 9.8), jetCrimsonMat);
    aisleRunner.position.set(0, 1.052, -0.25);
    jetGrp.add(aisleRunner);

    const runnerTrim = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.012, 9.86), jetGoldMat);
    runnerTrim.position.set(0, 1.038, -0.25);
    jetGrp.add(runnerTrim);

    // Warm LED Cornice Valance Lights along both interior cabin walls
    [-1.24, 1.24].forEach(function (lx) {
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 10.6), jetWarmLedMat);
      led.position.set(lx, 1.84, 0.25);
      jetGrp.add(led);
    });

    // Cockpit Partition Pillars + Illuminated Glass Avionics Console + Dual Yokes & Pilot Chairs (z = 5.35..6.85)
    [-0.86, 0.86].forEach(function (bx) {
      const bWall = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.16, 0.12), jetWalnutMat);
      bWall.position.set(bx, 1.62, 5.25);
      jetGrp.add(bWall);
    });
    const glareDash = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.42, 0.54), jetSlateMat);
    glareDash.position.set(0, 1.32, 6.72);
    jetGrp.add(glareDash);
    const avScreenMesh = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.28, 0.04), jetAvionicsMat);
    avScreenMesh.position.set(0, 1.44, 6.46);
    avScreenMesh.rotation.x = -0.22;
    jetGrp.add(avScreenMesh);
    const pedestal = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.36, 0.62), jetSlateMat);
    pedestal.position.set(0, 1.18, 6.32);
    jetGrp.add(pedestal);
    [-0.06, 0.06].forEach(function (tx) {
      const throt = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.16, 6), jetSteelMat);
      throt.position.set(tx, 1.42, 6.36);
      throt.rotation.x = -0.3;
      jetGrp.add(throt);
    });

    function buildExecutiveChair(px, pz, faceYaw, isPilot) {
      const cg = new THREE.Group();
      cg.position.set(px, 1.04, pz);
      cg.rotation.y = faceYaw;
      const cMat = isPilot ? jetSlateMat : jetCreamMat;
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.20, 0.18, 10), jetGoldMat);
      ped.position.y = 0.09;
      cg.add(ped);
      const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.14, 0.50), cMat);
      cushion.position.y = 0.24;
      cg.add(cushion);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.62, 0.13), cMat);
      back.position.set(0, 0.56, -0.20);
      back.rotation.x = -0.10;
      cg.add(back);
      const headR = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 0.11), isPilot ? jetGoldMat : jetCreamMat);
      headR.position.set(0, 0.92, -0.24);
      cg.add(headR);
      [-0.27, 0.27].forEach(function (ax) {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.12, 0.44), jetWalnutMat);
        arm.position.set(ax, 0.38, -0.02);
        cg.add(arm);
      });
      jetGrp.add(cg);
    }

    // Pilot & Co-Pilot Chairs + Dual Control Yokes
    [-0.44, 0.44].forEach(function (px) {
      buildExecutiveChair(px, 5.95, 0, true);
      const yokeCol = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.34, 8), jetSteelMat);
      yokeCol.position.set(px, 1.24, 6.42);
      yokeCol.rotation.x = -0.24;
      jetGrp.add(yokeCol);
      const yokeBar = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 6, 12, Math.PI * 1.25), jetSlateMat);
      yokeBar.position.set(px, 1.40, 6.38);
      yokeBar.rotation.z = -0.38;
      jetGrp.add(yokeBar);
    });

    // Forward Galley & Marble Champagne Bar (z = 4.0..5.1)
    const galleyCounterL = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.88, 1.10), jetWalnutMat);
    galleyCounterL.position.set(-0.92, 1.48, 4.55);
    jetGrp.add(galleyCounterL);
    const galleyTopL = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.06, 1.14), jetMarbleMat);
    galleyTopL.position.set(-0.92, 1.94, 4.55);
    jetGrp.add(galleyTopL);
    const espressoMach = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.32, 0.28), jetSteelMat);
    espressoMach.position.set(-0.96, 2.12, 4.82);
    jetGrp.add(espressoMach);
    const iceBucket = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.20, 12), jetSteelMat);
    iceBucket.position.set(-0.88, 2.07, 4.35);
    jetGrp.add(iceBucket);
    const champBottle = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.042, 0.26, 10), jetGoldMat);
    champBottle.position.set(-0.88, 2.20, 4.35);
    champBottle.rotation.z = 0.22;
    jetGrp.add(champBottle);
    for (let fl = 0; fl < 3; fl++) {
      const flute = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.01, 0.14, 8), jetGlassMat);
      flute.position.set(-0.74, 2.04, 4.18 + fl * 0.12);
      jetGrp.add(flute);
    }

    const galleyCounterR = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.88, 1.05), jetWalnutMat);
    galleyCounterR.position.set(0.94, 1.48, 4.55);
    jetGrp.add(galleyCounterR);
    const galleyTopR = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.06, 1.09), jetMarbleMat);
    galleyTopR.position.set(0.94, 1.94, 4.55);
    jetGrp.add(galleyTopR);
    const pastryTier = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.03, 12), jetGoldMat);
    pastryTier.position.set(0.90, 2.00, 4.45);
    jetGrp.add(pastryTier);
    const pastryTop = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.16, 10), jetCreamMat);
    pastryTop.position.set(0.90, 2.09, 4.45);
    jetGrp.add(pastryTop);

    // 8 VIP Quilted Leather Club Chairs (4 rows x 2 sides) + 4 Walnut Dining Tables w/ Brass Lamps
    [
      { z: 3.12, yaw: Math.PI },
      { z: 1.62, yaw: 0 },
      { z: 0.36, yaw: Math.PI },
      { z: -1.12, yaw: 0 },
    ].forEach(function (row) {
      buildExecutiveChair(-0.82, row.z, row.yaw, false);
      buildExecutiveChair(0.82, row.z, row.yaw, false);
    });

    [2.37, -0.38].forEach(function (tz) {
      [-0.86, 0.86].forEach(function (tx) {
        const tblPed = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.62, 8), jetGoldMat);
        tblPed.position.set(tx, 1.35, tz);
        jetGrp.add(tblPed);
        const tblTop = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.05, 0.62), jetWalnutMat);
        tblTop.position.set(tx, 1.67, tz);
        jetGrp.add(tblTop);
        const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.16, 8), jetGoldMat);
        lampBase.position.set(tx * 1.15, 1.77, tz);
        jetGrp.add(lampBase);
        const lampShade = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.11, 10), jetWarmLedMat);
        lampShade.position.set(tx * 1.15, 1.88, tz);
        jetGrp.add(lampShade);
        [-0.14, 0.14].forEach(function (pzOff) {
          const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.10, 0.02, 12), jetCreamMat);
          plate.position.set(tx * 0.85, 1.71, tz + pzOff);
          jetGrp.add(plate);
        });
      });
    });

    // Mid-Aft VIP Lounge Divan (Port) + Coffee Table + OLED Flight Cinema Screen (Starboard)
    const vipSofaBase = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.34, 1.65), jetCrimsonMat);
    vipSofaBase.position.set(-0.88, 1.21, -2.62);
    jetGrp.add(vipSofaBase);
    const vipSofaBack = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.48, 1.65), jetCrimsonMat);
    vipSofaBack.position.set(-1.18, 1.54, -2.62);
    jetGrp.add(vipSofaBack);
    const coffeeTbl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.96), jetWalnutMat);
    coffeeTbl.position.set(-0.24, 1.44, -2.62);
    jetGrp.add(coffeeTbl);

    const credenza = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.62, 1.60), jetWalnutMat);
    credenza.position.set(0.98, 1.35, -2.62);
    jetGrp.add(credenza);
    const cinemaTv = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.62, 1.26), jetCinemaMat);
    cinemaTv.position.set(1.16, 1.98, -2.62);
    jetGrp.add(cinemaTv);

    // Aft Master Stateroom Partition + Plush Silk Sleeper Daybed + En-Suite Marble Lavatory (z = -3.45..-5.5)
    [-0.92, 0.92].forEach(function (bx) {
      const aftDiv = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.18, 0.10), jetWalnutMat);
      aftDiv.position.set(bx, 1.62, -3.52);
      jetGrp.add(aftDiv);
    });

    const masterBedFrame = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.30, 1.42), jetWalnutMat);
    masterBedFrame.position.set(-0.72, 1.19, -4.35);
    jetGrp.add(masterBedFrame);
    const masterMattress = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.14, 1.34), jetCreamMat);
    masterMattress.position.set(-0.72, 1.38, -4.35);
    jetGrp.add(masterMattress);
    const masterThrow = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.06, 0.62), jetCrimsonMat);
    masterThrow.position.set(-0.72, 1.44, -4.02);
    jetGrp.add(masterThrow);
    const masterPillow = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.28), jetCreamMat);
    masterPillow.position.set(-0.72, 1.48, -4.85);
    jetGrp.add(masterPillow);

    buildExecutiveChair(0.78, -4.22, -Math.PI * 0.5, false);

    // En-Suite Aft Marble Vanity & Lavatory
    const lavVanity = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.78, 0.48), jetMarbleMat);
    lavVanity.position.set(0.66, 1.42, -5.22);
    jetGrp.add(lavVanity);
    const lavMirror = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 16), jetWarmLedMat);
    lavMirror.rotation.x = Math.PI * 0.5;
    lavMirror.position.set(0.66, 2.06, -5.42);
    jetGrp.add(lavMirror);
    const lavToilet = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.16, 0.42, 12), jetMarbleMat);
    lavToilet.position.set(-0.68, 1.24, -5.28);
    jetGrp.add(lavToilet);

    // -----------------------------------------------------------
    // SWEPT TAPERED AIRFOIL WINGS, GOLD WINGLETS, T-TAIL & TURBOFANS
    // -----------------------------------------------------------
    const wingShapeR = new THREE.Shape();
    wingShapeR.moveTo(0.0, 1.75);
    wingShapeR.lineTo(6.95, -0.85);
    wingShapeR.lineTo(6.95, -1.85);
    wingShapeR.lineTo(0.0, -1.05);
    wingShapeR.closePath();
    const wingGeoR = new THREE.ExtrudeGeometry(wingShapeR, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 1 });
    wingGeoR.rotateX(Math.PI * 0.5);

    const wingShapeL = new THREE.Shape();
    wingShapeL.moveTo(0.0, 1.75);
    wingShapeL.lineTo(0.0, -1.05);
    wingShapeL.lineTo(-6.95, -1.85);
    wingShapeL.lineTo(-6.95, -0.85);
    wingShapeL.closePath();
    const wingGeoL = new THREE.ExtrudeGeometry(wingShapeL, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 1 });
    wingGeoL.rotateX(Math.PI * 0.5);

    const navStrobes = [];
    const navRedMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xff3b52 }));
    const navGreenMat = keepMat(new THREE.MeshBasicMaterial({ color: 0x38f288 }));

    [-1, 1].forEach(function (side) {
      const wing = new THREE.Mesh(side === -1 ? wingGeoL : wingGeoR, jetWhiteMat);
      wing.position.set(side * 1.12, 0.96, 0.45);
      wing.castShadow = true;
      jetGrp.add(wing);

      const winglet = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.05, 0.88), jetGoldMat);
      winglet.position.set(side * 8.10, 1.42, -0.92);
      winglet.rotation.z = -side * 0.24;
      winglet.rotation.x = -0.22;
      jetGrp.add(winglet);

      const strobe = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), side === 1 ? navRedMat : navGreenMat);
      strobe.position.set(side * 8.20, 1.88, -1.12);
      jetGrp.add(strobe);
      navStrobes.push(strobe);

      // Swept Horizontal T-Tailplane
      const hStab = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.12, 1.02), jetWhiteMat);
      hStab.position.set(side * 1.48, 4.18, -8.12);
      hStab.rotation.y = side * 0.28;
      jetGrp.add(hStab);
    });

    // Vertical Tailfin + Royal Crest
    const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.75, 2.05), jetSlateMat);
    tailFin.position.set(0, 3.05, -7.45);
    tailFin.rotation.x = -0.36;
    jetGrp.add(tailFin);
    const finCrest = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.92, 0.92), jetCrimsonMat);
    finCrest.position.set(0, 3.25, -7.52);
    finCrest.rotation.x = -0.36;
    jetGrp.add(finCrest);
    const finGoldTrim = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 1.85), jetGoldMat);
    finGoldTrim.position.set(0, 2.35, -7.15);
    finGoldTrim.rotation.x = -0.36;
    jetGrp.add(finGoldTrim);

    // Twin Aft-Mounted Turbofan Engines with Spinning 10-Blade Fan Rotors + Exhaust Cones
    const fanRotors = [];
    [-1.82, 1.82].forEach(function (ex) {
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.18, 1.05), jetWhiteMat);
      pylon.position.set(ex * 0.72, 1.82, -4.95);
      jetGrp.add(pylon);

      const nacelle = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.46, 2.45, 16), jetWhiteMat);
      nacelle.rotation.x = Math.PI * 0.5;
      nacelle.position.set(ex, 1.84, -5.05);
      jetGrp.add(nacelle);

      const intakeRing = new THREE.Mesh(new THREE.TorusGeometry(0.49, 0.06, 8, 18), jetGoldMat);
      intakeRing.position.set(ex, 1.84, -3.86);
      jetGrp.add(intakeRing);

      const nozzleCone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.58, 12), jetSlateMat);
      nozzleCone.rotation.x = -Math.PI * 0.5;
      nozzleCone.position.set(ex, 1.84, -6.48);
      jetGrp.add(nozzleCone);

      const fanHub = new THREE.Group();
      fanHub.position.set(ex, 1.84, -3.92);
      const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.24, 10), jetSteelMat);
      spinner.rotation.x = Math.PI * 0.5;
      fanHub.add(spinner);
      for (let bi = 0; bi < 10; bi++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.84, 0.03), jetSlateMat);
        blade.rotation.z = (bi / 10) * Math.PI;
        fanHub.add(blade);
      }
      fanHub.userData.noMerge = true;
      fanHub.userData.noFreeze = true;
      fanHub.userData.rotor = true;
      jetGrp.add(fanHub);
      fanRotors.push(fanHub);
    });

    // Retractable Tricycle Landing Gear Struts & Twin Tires
    const gearGrp = new THREE.Group();
    const tireMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x191b20, roughness: 0.85 }));
    [
      { x: 0, z: 6.75 },
      { x: -1.68, z: -0.45 },
      { x: 1.68, z: -0.45 },
    ].forEach(function (lg) {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.62, 8), jetSteelMat);
      strut.position.set(lg.x, 0.36, lg.z);
      gearGrp.add(strut);
      [-0.10, 0.10].forEach(function (wx) {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.12, 12), tireMat);
        wheel.rotation.z = Math.PI * 0.5;
        wheel.position.set(lg.x + wx, 0.20, lg.z);
        gearGrp.add(wheel);
      });
    });
    jetGrp.add(gearGrp);

    // VIP Red-Carpeted Walkable Boarding Airstair on Port/West (+X local -> faces Terminal East door!)
    const airstairGrp = new THREE.Group();
    for (let st = 0; st < 6; st++) {
      const sx = 1.42 + st * 0.25;
      const sy = 0.96 - st * 0.175;
      const tread = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 1.06), jetWhiteMat);
      tread.position.set(sx, sy, 5.10);
      airstairGrp.add(tread);
      const carpetStep = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.025, 0.90), jetCrimsonMat);
      carpetStep.position.set(sx, sy + 0.04, 5.10);
      airstairGrp.add(carpetStep);
    }
    [-0.56, 0.56].forEach(function (rzOff) {
      const railBar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.85, 8), jetGoldMat);
      railBar.position.set(2.05, 1.08, 5.10 + rzOff);
      railBar.rotation.z = 0.92;
      airstairGrp.add(railBar);
    });
    jetGrp.add(airstairGrp);

    jetGrp.userData.fanRotors = fanRotors;
    jetGrp.userData.navStrobes = navStrobes;
    jetGrp.userData.airstair = airstairGrp;
    jetGrp.userData.landingGear = gearGrp;
    jetGrp.userData.roofOverride = null;
    jetGrp.userData.seats = {
      cockpit: { x: -0.44, y: 1.06, z: 5.95, yawOffset: 0 },
      copilot: { x: 0.44, y: 1.06, z: 5.95, yawOffset: 0 },
      purser: { x: -0.22, y: 1.02, z: 4.45, yawOffset: Math.PI },
      stewardess: { x: 0.20, y: 1.02, z: 1.80, yawOffset: Math.PI },
      vip1: { x: -0.82, y: 1.14, z: 3.12, yawOffset: Math.PI },
      vip2: { x: 0.82, y: 1.14, z: 3.12, yawOffset: Math.PI },
      vip3: { x: -0.82, y: 1.14, z: 1.62, yawOffset: 0 },
      vip4: { x: 0.82, y: 1.14, z: 1.62, yawOffset: 0 },
      vip5: { x: -0.82, y: 1.14, z: 0.36, yawOffset: Math.PI },
      vip6: { x: 0.82, y: 1.14, z: 0.36, yawOffset: Math.PI },
      vip7: { x: -0.82, y: 1.14, z: -1.12, yawOffset: 0 },
      vip8: { x: 0.82, y: 1.14, z: -1.12, yawOffset: 0 },
      vip9: { x: -0.86, y: 1.16, z: -2.10, yawOffset: Math.PI * 0.5 },
      vip10: { x: -0.86, y: 1.16, z: -2.62, yawOffset: Math.PI * 0.5 },
      vip11: { x: -0.86, y: 1.16, z: -3.14, yawOffset: Math.PI * 0.5 },
      vip12: { x: -0.72, y: 1.24, z: -4.15, yawOffset: Math.PI * 0.5 },
      vip13: { x: -0.72, y: 1.24, z: -4.65, yawOffset: Math.PI * 0.5 },
      vip14: { x: 0.78, y: 1.14, z: -4.22, yawOffset: -Math.PI * 0.5 },
    };

    townGroup.add(jetGrp);
    tagInteractable(jetGrp, 'royal_private_jet');

    // Apron VIP Red Carpet Runner + Brass Velvet Stanchions + VIP Luggage Trolley + Ground Power Tug
    const apronRunner = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.025, 1.45), jetCrimsonMat);
    apronRunner.position.set(272.2, 0.044, 29.0);
    townGroup.add(apronRunner);
    for (let si = 0; si < 3; si++) {
      [-0.82, 0.82].forEach(function (szOff) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.09, 0.88, 8), jetGoldMat);
        post.position.set(270.0 + si * 2.1, 0.46, 29.0 + szOff);
        townGroup.add(post);
      });
    }

    // Designer VIP Baggage Cart (x = 272.2, z = 36.4)
    const bagCart = new THREE.Group();
    bagCart.position.set(272.2, 0.04, 36.4);
    const bagDeck = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.14, 0.95), jetGoldMat);
    bagDeck.position.y = 0.28;
    bagCart.add(bagDeck);
    const trunk1 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.42, 0.44), jetCrimsonMat);
    trunk1.position.set(-0.34, 0.56, -0.14);
    bagCart.add(trunk1);
    const trunk2 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.36, 0.42), jetCreamMat);
    trunk2.position.set(0.36, 0.53, 0.12);
    bagCart.add(trunk2);
    const trunk3 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.22, 12), jetGoldMat);
    trunk3.position.set(0.34, 0.82, 0.12);
    bagCart.add(trunk3);
    townGroup.add(bagCart);
    addBox(sharedColliders, 272.2, 36.4, 1.75, 1.15);

    // Airfield GPU & Tow Tug Cart (x = 272.4, z = 24.4)
    const gpuCart = new THREE.Group();
    gpuCart.position.set(272.4, 0.04, 24.4);
    const tugMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xe6a825, roughness: 0.38, metalness: 0.25 }));
    const gpuBody = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.72, 1.05), tugMat);
    gpuBody.position.y = 0.48;
    gpuCart.add(gpuBody);
    const gpuCab = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.56, 0.92), jetSlateMat);
    gpuCab.position.set(0.42, 1.06, 0);
    gpuCart.add(gpuCab);
    townGroup.add(gpuCart);
    addBox(sharedColliders, 272.4, 24.4, 1.95, 1.25);

    const jetSpot = {
      id: 'royal_private_jet',
      title: 'Crown Princess Royal Private Jet',
      floor: 0,
      category: 'town',
      shortcut: true,
      isJetSpot: true,
      x: 278.0, y: 0.04, z: 34.0,
      bounds: { minX: 275.1, maxX: 279.6, minZ: 27.9, maxZ: 40.5 },
      radius: 4.8,
      actions: [
        {
          id: 'jet_cabin_lounge',
          label: 'Sit, Dine or Nap in Jet Cabin (No Driving)',
          hint: 'Pick any VIP club chair, crimson divan or sleeper bed without taking cockpit controls!',
          type: 'jet_cabin_activity',
          jetId: 'royal_private_jet',
        },
        {
          id: 'jet_captain_tour',
          label: 'Fly Scenic Tour w/ Captain Vance & Full Crew',
          hint: 'Take your VIP lounge seat while Vance & Damien fly & Camille serves champagne!',
          type: 'jet_captain_flight',
          jetId: 'royal_private_jet',
        },
        {
          id: 'jet_invite_friends',
          label: 'Invite Friends Aboard Private Jet (Up to 14 VIPs)',
          hint: 'Seat 14 VIP guests across the leather club suites, sofa & stateroom!',
          type: 'jet_passengers',
          jetId: 'royal_private_jet',
        },
        {
          id: 'jet_pilot_manual',
          label: 'Drive / Pilot Royal Private Jet Yourself',
          hint: 'Take the left cockpit yoke, taxi across the apron & hold Space/W (or Climb) to fly!',
          type: 'board_jet',
          jetId: 'royal_private_jet',
        },
        {
          id: 'jet_cabin_champagne',
          label: 'Enjoy In-Flight Champagne & Macaron Service',
          hint: 'Purser Camille & Amélie serve chilled vintage champagne · +28 Fun, +22 Hunger, +14 Poise',
          instant: true,
          onInstant: function (actCtx) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 28, hunger: 22, composure: 14, energy: 8 });
            actCtx.toast('Camille & Amélie poured vintage Riviera champagne & macarons!');
          },
        },
        {
          id: 'jet_toggle_roof',
          label: 'Toggle Jet Cabin Roof Cutaway (Open / Closed)',
          hint: 'Switch between open dollhouse view of the luxury cabin or closed sleek hull',
          instant: true,
          onInstant: function (actCtx) {
            const curOv = jetGrp.userData.roofOverride;
            jetGrp.userData.roofOverride = curOv === 'closed' ? 'open' : 'closed';
            actCtx.toast(jetGrp.userData.roofOverride === 'closed' ? 'Private Jet roof closed for full exterior look.' : 'Private Jet cutaway opened — admire the cabin!');
          },
        },
        {
          id: 'jet_photo_stair',
          label: 'Paparazzi Red-Carpet Airstair Pose (+4 Clout)',
          hint: '+22 Fun & Crown Dispatch Jet-Set Headline',
          instant: true,
          onInstant: function (actCtx) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 22, composure: 14 });
            recordDispatchGossip(actCtx, 'Jet-set glamour! Princess photographed on the red-carpeted Royal Private Jet airstair.', 4, 1);
            actCtx.toast('Iconic airstair fashion shot captured! (+4 Clout)');
          },
        },
      ],
    };
    registerSpot(jetSpot);
    townDirectory.push(jetSpot);

    const jetDef = {
      id: 'royal_private_jet',
      title: 'Crown Princess Royal Private Jet',
      group: jetGrp,
      spot: jetSpot,
      homeX: 278.0,
      homeY: 0.04,
      homeZ: 34.0,
      homeYaw: Math.PI,
      x: 278.0,
      y: 0.04,
      z: 34.0,
      yaw: Math.PI,
      radius: 3.4,
    };

    // Part 2 District Zones
    townZones.push(
      { minX: -244, maxX: -222, minZ: 24, maxZ: 42, label: 'Royal Primary Academy' },
      { minX: -244, maxX: -222, minZ: 2, maxZ: 17, label: 'Primary Academy Junior Playground' },
      { minX: 126, maxX: 151, minZ: 21, maxZ: 34, label: 'THE ICON Bistro (Campus Cafeteria)' },
      { minX: 96, maxX: 118, minZ: -46, maxZ: -31, label: 'Amphithéâtre Royal (Lecture Hall)' },
      { minX: 225, maxX: 250, minZ: 22, maxZ: 46, label: 'Royal Campus Track & Athletics Pitch' },
      { minX: 225, maxX: 250, minZ: 0, maxZ: 17, label: 'Royal Tennis & Basketball Courts' },
      { minX: 253, maxX: 312, minZ: -48, maxZ: 50, label: 'Royal Riviera Airfield & VIP Jet Apron' }
    );

    function groundHeightAtPart2(x, z, yNow) {
      // Junior Playground Cushion Turf (y = 0.08)
      if (x >= pgX - pgW * 0.5 && x <= pgX + pgW * 0.5 && z >= pgZ - pgD * 0.5 && z <= pgZ + pgD * 0.5 && yNow < 1.8) {
        return 0.08;
      }
      // THE ICON Bistro 2F Staircase & International Flag Mezzanine (y = 3.52)
      if (x >= cafe.cx - cafe.w * 0.5 && x <= cafe.cx + cafe.w * 0.5 && z >= cafe.cz - cafe.d * 0.5 && z <= cafe.cz + cafe.d * 0.5) {
        if (x >= cafeStX - 0.9 && x <= cafeStX + 0.9 && z >= cafeStZ0 - 0.3 && z <= cafeStZ1 + 0.3) {
          const tC = THREE.MathUtils.clamp((z - cafeStZ0) / (cafeStZ1 - cafeStZ0), 0, 1);
          const sCY = cafe.y + tC * (cafeY2 - cafe.y);
          if (Math.abs(yNow - sCY) < 2.2) return sCY;
        }
        if (yNow >= 2.4 && z >= cafeMezMinZ && z <= cafeMezMaxZ) {
          return cafeY2;
        }
      }
      // Amphitheatre Lecture Hall 2F Balcony Staircase, Balcony Deck + 4 Stepped Tiers
      if (x >= lec.cx - lec.w * 0.5 && x <= lec.cx + lec.w * 0.5 && z >= lec.cz - lec.d * 0.5 && z <= lec.cz + lec.d * 0.5) {
        if (z >= lecStZ - 0.65 && z <= lecStZ + 0.65 && x >= lecStX0 - 0.3 && x <= lecStX1 + 0.3) {
          const tL = THREE.MathUtils.clamp((x - lecStX0) / (lecStX1 - lecStX0), 0, 1);
          const sLY = lec.y + tL * (lecY2 - lec.y);
          if (Math.abs(yNow - sLY) < 2.2) return sLY;
        }
        if (yNow >= 2.5 && x >= lecBalcMinX && x <= lecBalcMaxX) {
          return lecY2;
        }
      }
      if (x >= lec.cx - 9.6 && x <= lec.cx - 5.0 && z >= lec.cz - 5.3 && z <= lec.cz + 5.3 && yNow < 3.0) {
        return lec.y + 0.28;
      }
      if (x >= lec.cx - 2.35 && x <= lec.cx + 7.5 && z >= lec.cz - 5.3 && z <= lec.cz + 5.3 && yNow < 3.0) {
        const ti = Math.min(3, Math.max(0, Math.floor((x - (lec.cx - 2.35)) / 2.45)));
        return lec.y + 0.28 * (ti + 1);
      }
      // Sports & Tennis Courts (y = 0.09)
      if (x >= 227.0 && x <= 248.0 && ((z >= 23.5 && z <= 44.5) || (z >= 1.65 && z <= 15.15)) && yNow < 1.8) {
        return 0.09;
      }
      // Royal Private Jet Walkable Boarding Airstair & Interior Cabin Floor
      if (jetDef && jetDef.y < 0.25 && yNow < 2.3) {
        const jCos = Math.cos(jetDef.yaw || 0);
        const jSin = Math.sin(jetDef.yaw || 0);
        const relX = x - jetDef.x;
        const relZ = z - jetDef.z;
        const locX = relX * jCos - relZ * jSin;
        const locZ = relX * jSin + relZ * jCos;
        if (locX >= 1.25 && locX <= 2.90 && locZ >= 4.48 && locZ <= 5.72 && yNow < 1.9) {
          const tStair = THREE.MathUtils.clamp((2.82 - locX) / (2.82 - 1.32), 0, 1);
          return 0.04 + tStair * (1.05 - 0.04);
        }
        if (Math.abs(locX) <= 1.32 && locZ >= -5.45 && locZ <= 6.25 && yNow >= 0.52) {
          return 1.05;
        }
      }
      // Airfield Apron & Runway (y = 0.04)
      if (((x >= 266.0 && x <= 299.6 && z >= 22.0 && z <= 44.0) || (x >= 288.4 && x <= 299.6 && z >= -46.0 && z <= 44.0)) && yNow < 1.8) {
        return 0.04;
      }
      return null;
    }

    function isOnUpperFloor(x, z, yNow) {
      if (yNow >= 2.4 && x >= cafe.cx - cafe.w * 0.5 && x <= cafe.cx + cafe.w * 0.5 && z >= cafe.cz - cafe.d * 0.5 && z <= cafe.cz + cafe.d * 0.5) {
        return true;
      }
      if (yNow >= 2.5 && x >= lec.cx - lec.w * 0.5 && x <= lec.cx + lec.w * 0.5 && z >= lec.cz - lec.d * 0.5 && z <= lec.cz + lec.d * 0.5) {
        return true;
      }
      return false;
    }

    function resolveUpperCollision(nx, nz, radius, yNow) {
      if (yNow >= 2.4 && xInBox(nx, nz, cafe.cx, cafe.cz, cafe.w, cafe.d)) {
        const rx = THREE.MathUtils.clamp(nx, cafe.cx - cafe.w * 0.5 + 0.35, cafe.cx + cafe.w * 0.5 - 0.35);
        let rz = THREE.MathUtils.clamp(nz, cafe.cz - cafe.d * 0.5 + 0.35, cafe.cz + cafe.d * 0.5 - 0.35);
        if (rx < cafeStX - 0.9 && rz < cafeMezMinZ + 0.3) rz = cafeMezMinZ + 0.3;
        return resolveBoxList(cafe2Colliders, rx, rz, radius);
      }
      if (yNow >= 2.5 && xInBox(nx, nz, lec.cx, lec.cz, lec.w, lec.d)) {
        const rz = THREE.MathUtils.clamp(nz, lec.cz - lec.d * 0.5 + 0.35, lec.cz + lec.d * 0.5 - 0.35);
        const minBalcX = rz > lecStZ - 0.68 ? lecStX0 - 0.4 : lecBalcMinX + 0.35;
        const rx = THREE.MathUtils.clamp(nx, minBalcX, lec.cx + lec.w * 0.5 - 0.35);
        return resolveBoxList(lec2Colliders, rx, rz, radius);
      }
      return null;
    }

    function xInBox(x, z, cxB, czB, wB, dB) {
      return x >= cxB - wB * 0.5 && x <= cxB + wB * 0.5 && z >= czB - dB * 0.5 && z <= czB + dB * 0.5;
    }

    function detectZonePart2(pos) {
      if (pos.y > 4.5 && pos.x > 250 && pos.x < 310) {
        return 'Royal Airspace Above Riviera Airfield';
      }
      if (pos.y >= 2.4 && xInBox(pos.x, pos.z, cafe.cx, cafe.cz, cafe.w, cafe.d)) {
        return 'THE ICON Bistro 2F · Flag Mezzanine Dining Hall';
      }
      if (pos.y >= 2.5 && xInBox(pos.x, pos.z, lec.cx, lec.cz, lec.w, lec.d)) {
        return 'Amphithéâtre Royal 2F · Upper Balcony';
      }
      return null;
    }

    function isExtraDrivable(x, z) {
      // Extended East avenues (z = 0, 19.2, 48.0) & Airport Terminal Loop Road (x = 253.0)
      if (x >= 236.5 && x <= 255.6) {
        if (Math.abs(z - 0.0) <= 2.6 || Math.abs(z - 19.2) <= 2.5 || (z >= 44.8 && z <= 50.8)) return true;
        if (Math.abs(x - 253.0) <= 2.5 && z >= -2.5 && z <= 50.5) return true;
      }
      return false;
    }

    function update(elapsedSec, activeTransport, playerPos, floorMode) {
      const hasP = Boolean(playerPos);
      const px = hasP ? playerPos.x : 0;
      const pz = hasP ? playerPos.z : 0;

      // Gently swing playground swings + rotate carousel only when near Primary Playground
      if (!hasP || ((px - -232.0) * (px - -232.0) + (pz - 9.5) * (pz - 9.5) < 5625)) {
        for (let si = 0; si < swingPivots.length; si++) {
          swingPivots[si].rotation.x = Math.sin(elapsedSec * 1.8 + si * 1.4) * 0.24;
        }
        carouselRotor.rotation.y = elapsedSec * 0.65;
      }

      if (!hasP || ((px - 262.0) * (px - 262.0) + (pz - 11.0) * (pz - 11.0) < 14400)) {
        radarDish.rotation.y = elapsedSec * 1.1;
      }

      const activeJet = activeTransport && activeTransport.kind === 'jet' ? activeTransport.entity : null;
      const dxJ = px - jetGrp.position.x;
      const dzJ = pz - jetGrp.position.z;
      const nearJet = !hasP || (dxJ * dxJ + dzJ * dzJ <= 484);

      if (!activeJet && nearJet) {
        for (let fi = 0; fi < fanRotors.length; fi++) {
          fanRotors[fi].rotation.z = elapsedSec * 2.2;
        }
      }

      if ((activeJet || nearJet) && Array.isArray(navStrobes)) {
        const strobeOn = Math.sin(elapsedSec * 6.5) > 0.35;
        for (let ni = 0; ni < navStrobes.length; ni++) {
          navStrobes[ni].visible = strobeOn;
        }
      }

      if (roofShell) {
        const ov = jetGrp.userData && jetGrp.userData.roofOverride;
        const distSqJ = dxJ * dxJ + dzJ * dzJ;
        let showRoof = roofShell.visible;
        if (ov === 'closed' || floorMode === 'exterior') {
          showRoof = true;
        } else if (ov === 'open' || activeJet === jetDef) {
          showRoof = false;
        } else if (hasP) {
          if (distSqJ <= 400) showRoof = false;
          else if (distSqJ >= 484) showRoof = true;
        } else {
          showRoof = true;
        }
        if (roofShell.visible !== showRoof) {
          roofShell.visible = showRoof;
        }
      }
    }

    return {
      jets: [jetDef],
      groundHeightAtPart2: groundHeightAtPart2,
      isOnUpperFloor: isOnUpperFloor,
      resolveUpperCollision: resolveUpperCollision,
      detectZonePart2: detectZonePart2,
      isExtraDrivable: isExtraDrivable,
      update: update,
      dispose: function () {
        localMats.forEach(function (m) { m.dispose(); });
        localTexs.forEach(function (t) { t.dispose(); });
      },
    };
  }

  window.CrownPart2 = {
    buildHedgeMaze: buildHedgeMaze,
    buildTownPart2: buildTownPart2,
  };
})();
