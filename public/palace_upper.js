(function () {
  'use strict';

  function buildUpperFloors(ctx) {
    const THREE = ctx.THREE;
    const kit = ctx.kit;
    if (!THREE || !kit) return null;

    const palaceRoot = ctx.palaceRoot;
    const ivoryMat = ctx.ivoryMat;
    const wingFacadeMat = ctx.wingFacadeMat;
    const pavFacadeMat = ctx.pavFacadeMat;
    const marbleMat = ctx.marbleMat;
    const parquetMat = ctx.parquetMat;
    const goldMat = ctx.goldMat;
    const blushRugMat = ctx.blushRugMat;
    const addBox = ctx.addBox;
    const addCircle = ctx.addCircle;
    const addWallX = ctx.addWallX;
    const addWallZ = ctx.addWallZ;
    const placeBed = ctx.placeBed;
    const placeToilet = ctx.placeToilet;
    const placeVanitySink = ctx.placeVanitySink;
    const placeTub = ctx.placeTub;
    const placeShower = ctx.placeShower;
    const placeSofa = ctx.placeSofa;
    const placeArmchair = ctx.placeArmchair;
    const tagInteractable = ctx.tagInteractable;
    const registerSpot = ctx.registerSpot;
    const localToWorld = ctx.localToWorld;

    const floorGroups = {};
    const frontCutaways = {};
    const floorColliders = { 4: [], 5: [], 6: [], 7: [] };

    [4, 5, 6, 7].forEach(function (f) {
      floorGroups[f] = new THREE.Group();
      frontCutaways[f] = new THREE.Group();
      palaceRoot.add(floorGroups[f], frontCutaways[f]);
    });

    // Helper: Build floor slab leaving optional rectangular stair hole open
    function addFloorSlabWithOpening(parent, floorY, mat, hole) {
      if (!hole) {
        const slab = new THREE.Mesh(new THREE.PlaneGeometry(61.0, 21.4), mat);
        slab.rotation.x = -Math.PI / 2;
        slab.position.set(0, floorY, -28.0);
        parent.add(slab);
        return;
      }
      // North strip behind stair (z: -38.6 .. hole.zMin)
      const nDepth = hole.zMin - -38.6;
      if (nDepth > 0.1) {
        const nSlab = new THREE.Mesh(new THREE.PlaneGeometry(61.0, nDepth), mat);
        nSlab.rotation.x = -Math.PI / 2;
        nSlab.position.set(0, floorY, -38.6 + nDepth * 0.5);
        parent.add(nSlab);
      }
      // South strip in front of stair (z: hole.zMax .. -17.4)
      const sDepth = -17.4 - hole.zMax;
      if (sDepth > 0.1) {
        const sSlab = new THREE.Mesh(new THREE.PlaneGeometry(61.0, sDepth), mat);
        sSlab.rotation.x = -Math.PI / 2;
        sSlab.position.set(0, floorY, hole.zMax + sDepth * 0.5);
        parent.add(sSlab);
      }
      // West strip left of hole (x: -30.5 .. hole.xMin)
      const hDepth = hole.zMax - hole.zMin;
      const hZ = (hole.zMin + hole.zMax) * 0.5;
      const wWidth = hole.xMin - -30.5;
      if (wWidth > 0.1) {
        const wSlab = new THREE.Mesh(new THREE.PlaneGeometry(wWidth, hDepth), mat);
        wSlab.rotation.x = -Math.PI / 2;
        wSlab.position.set(-30.5 + wWidth * 0.5, floorY, hZ);
        parent.add(wSlab);
      }
      // East strip right of hole (x: hole.xMax .. 30.5)
      const eWidth = 30.5 - hole.xMax;
      if (eWidth > 0.1) {
        const eSlab = new THREE.Mesh(new THREE.PlaneGeometry(eWidth, hDepth), mat);
        eSlab.rotation.x = -Math.PI / 2;
        eSlab.position.set(hole.xMax + eWidth * 0.5, floorY, hZ);
        parent.add(eSlab);
      }
    }

    // Helper: Build Baroque Front Facade Cutaway Row for floor f
    function addFacadeCutawayRow(targetGrp, colList, centerY) {
      [
        { x: -26.0, z: -17.4, w: 10.0, d: 1.2, mat: pavFacadeMat },
        { x: -16.0, z: -18.0, w: 10.0, d: 0.7, mat: wingFacadeMat },
        { x: -7.8, z: -17.2, w: 7.4, d: 1.2, mat: pavFacadeMat },
        { x: 7.8, z: -17.2, w: 7.4, d: 1.2, mat: pavFacadeMat },
        { x: 16.0, z: -18.0, w: 10.0, d: 0.7, mat: wingFacadeMat },
        { x: 26.0, z: -17.4, w: 10.0, d: 1.2, mat: pavFacadeMat },
      ].forEach(function (seg) {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(seg.w, 5.0, seg.d), seg.mat);
        wall.position.set(seg.x, centerY, seg.z);
        targetGrp.add(wall);
        addBox(colList, seg.x, seg.z, seg.w, seg.d + 0.2);
      });
    }

    // Helper: Stair Flight along X from bottomX to topX at zCenter
    function addHorizontalStairFlight(parent, colList, floorY, bottomX, topX, zCenter) {
      const steps = 14;
      const dir = topX > bottomX ? 1 : -1;
      for (let i = 0; i < steps; i++) {
        const t = i / (steps - 1);
        const sx = bottomX + (topX - bottomX) * t;
        const sy = floorY + 0.18 + t * 4.72;
        const st = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.35, 2.3), marbleMat);
        st.position.set(sx, sy, zCenter);
        parent.add(st);
      }
      const midX = (bottomX + topX) * 0.5;
      const midY = floorY + 3.05;
      const span = Math.abs(topX - bottomX) + 0.8;
      [-1.25, 1.25].forEach(function (dz) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(span, 0.78, 0.16), goldMat);
        rail.position.set(midX, midY, zCenter + dz);
        rail.rotation.z = dir * 0.58;
        parent.add(rail);
        addBox(colList, midX, zCenter + dz, span, 0.32);
      });
    }

    // Golden Royal Palace Elevator / Lift Doors on ALL 7 Floors (x = -5.6, z = -23.8 on corridor side)
    const floorLiftLevels = [
      { f: 1, label: '1F Palace Lobby & Dining', x: 0, z: -20.5, y: 0.65 },
      { f: 2, label: '2F Princess & Queen Suites', x: 0, z: -20.8, y: 5.65 },
      { f: 3, label: '3F Mansard Games & Reading', x: 0.2, z: -21.8, y: 10.65 },
      { f: 4, label: '4F Royal Treasury & Crown Vault', x: 0, z: -21.2, y: 15.65 },
      { f: 5, label: '5F Spa Conservatory & Ambassadors', x: 0, z: -21.2, y: 20.65 },
      { f: 6, label: '6F Grand Theatre & Music Hall', x: 0, z: -21.2, y: 25.65 },
      { f: 7, label: '7F Sky Penthouse & Observatory', x: 0, z: -21.2, y: 30.65 },
    ];

    function buildLiftActions(curFloor) {
      return floorLiftLevels
        .filter(function (lv) {
          return lv.f !== curFloor;
        })
        .map(function (lv) {
          return {
            id: 'lift_' + curFloor + '_to_' + lv.f,
            label: 'Take Golden Lift to ' + lv.label,
            hint: 'Instant Palace Elevator Ride',
            instant: true,
            onInstant: function (actCtx) {
              actCtx.playerCtrl.teleport(lv.x, lv.z, Math.PI, lv.y);
              actCtx.toast('Arrived at ' + lv.label);
            },
          };
        });
    }

    floorLiftLevels.forEach(function (lv) {
      const hostGrp =
        lv.f === 1 ? ctx.floor1Group :
        lv.f === 2 ? ctx.floor2Group :
        lv.f === 3 ? ctx.floor3Group : floorGroups[lv.f];
      const colArr =
        lv.f === 1 ? ctx.floor1Colliders :
        lv.f === 2 ? ctx.floor2Colliders :
        lv.f === 3 ? ctx.floor3Colliders : floorColliders[lv.f];
      if (!hostGrp) return;

      const liftX = -7.6;
      const liftZ = -24.55;
      const cab = new THREE.Group();
      cab.position.set(liftX, lv.y, liftZ);
      kit.addMesh(cab, kit.g.cushion, kit.palette.gold, 2.2, 3.6, 0.36, 0, 1.8, 0);
      kit.addMesh(cab, kit.g.box1, kit.palette.brass, 0.85, 3.1, 0.4, -0.46, 1.65, 0.04);
      kit.addMesh(cab, kit.g.box1, kit.palette.brass, 0.85, 3.1, 0.4, 0.46, 1.65, 0.04);
      kit.addMesh(cab, kit.g.cyl1, kit.palette.gold, 0.24, 0.14, 0.24, 0, 3.55, 0.2, Math.PI * 0.5, 0, 0);
      hostGrp.add(cab);
      const liftId = 'royal_lift_' + lv.f;
      tagInteractable(cab, liftId);
      addBox(colArr, liftX, liftZ, 2.2, 0.5);
      registerSpot({
        id: liftId,
        title: 'Golden Royal Palace Lift (' + lv.f + 'F)',
        floor: lv.f,
        category: 'floors',
        shortcut: lv.f === 1 || lv.f === 4 || lv.f === 7,
        x: liftX,
        y: lv.y,
        z: liftZ,
        radius: 3.6,
        actions: buildLiftActions(lv.f),
      });
    });

    // -----------------------------------------------------------
    // STAIR 3F -> 4F (West Gallery: x = -13.5 up to -20.5, z = -22.2)
    // -----------------------------------------------------------
    addHorizontalStairFlight(ctx.floor3Group, ctx.floor3Colliders, 10.65, -13.5, -20.5, -22.2);

    // -----------------------------------------------------------
    // FLOOR 4 (y = 15.65): ROYAL TREASURY, CROWN VAULT & GALA SALON (Beds #16-#17, Toilet #8)
    // -----------------------------------------------------------
    const f4G = floorGroups[4];
    const f4C = floorColliders[4];
    const y4 = 15.65;
    addFloorSlabWithOpening(f4G, y4, parquetMat, { xMin: -21.0, xMax: -13.0, zMin: -23.5, zMax: -20.9 });
    addBox(f4C, -17.0, -20.75, 8.2, 0.3);
    addBox(f4C, -17.0, -23.65, 8.2, 0.3);
    addWallX(f4G, f4C, y4, 5.0, -38.6, -30.6, 30.6, null, 0, 0.7, wingFacadeMat);
    addWallZ(f4G, f4C, y4, 5.0, -30.6, -38.6, -17.4, null, 0, 0.7, pavFacadeMat);
    addWallZ(f4G, f4C, y4, 5.0, 30.6, -38.6, -17.4, null, 0, 0.7, pavFacadeMat);
    addFacadeCutawayRow(frontCutaways[4], f4C, 18.15);

    // 4F Partitions
    addWallX(f4G, f4C, y4, 4.9, -25.2, -30.4, -10.5, -20.5, 2.8, 0.3, ivoryMat);
    addWallX(f4G, f4C, y4, 4.9, -25.2, -10.5, 8.0, -1.2, 3.0, 0.3, ivoryMat);
    addWallX(f4G, f4C, y4, 4.9, -25.2, 8.0, 21.5, 14.5, 2.4, 0.3, ivoryMat);
    addWallX(f4G, f4C, y4, 4.9, -25.2, 21.5, 30.4, 25.5, 2.2, 0.3, ivoryMat);
    addWallZ(f4G, f4C, y4, 4.9, -10.5, -38.4, -25.2, null, 0, 0.28, ivoryMat);
    addWallZ(f4G, f4C, y4, 4.9, 8.0, -38.4, -25.2, null, 0, 0.28, ivoryMat);
    addWallZ(f4G, f4C, y4, 4.9, 21.5, -38.4, -25.2, null, 0, 0.28, ivoryMat);

    // Stair 4F -> 5F (East Gallery: x = +12.5 up to +19.5, z = -22.2)
    addHorizontalStairFlight(f4G, f4C, y4, 12.5, 19.5, -22.2);

    // 4F Gala Salon & Crown Jewel Vault
    const rug4 = typeof kit.buildRug === 'function'
      ? kit.buildRug(11.0, 6.2, 'champagne')
      : new THREE.Mesh(new THREE.PlaneGeometry(11.0, 6.2), blushRugMat);
    if (!rug4.isGroup) rug4.rotation.x = -Math.PI / 2;
    rug4.position.set(0, y4 + 0.02, -31.8);
    f4G.add(rug4);
    const ch4 = kit.buildChandelier(1.15, true);
    ch4.position.set(0, y4 + 4.1, -31.8);
    f4G.add(ch4);

    // Royal Crown Jewel Display Case + Velvet Stanchions + Gold Bullion & Guard Armour (4F West Vault)
    const vaultGrp = new THREE.Group();
    vaultGrp.position.set(-22.0, y4 + 0.02, -33.0);
    [[-0.95, -0.58], [0.95, -0.58], [-0.95, 0.58], [0.95, 0.58]].forEach(function (vp) {
      kit.addMesh(vaultGrp, kit.g.leg, kit.palette.gold, 1.2, 0.92, 1.2, vp[0], 0, vp[1]);
    });
    kit.addMesh(vaultGrp, kit.g.cushion, kit.palette.gold, 2.24, 0.16, 1.54, 0, 0.90, 0);
    kit.addMesh(vaultGrp, kit.g.pillow, kit.palette.fabricColors.crimson, 1.88, 0.16, 1.22, 0, 1.02, 0);
    kit.addMesh(vaultGrp, kit.g.torus1, kit.palette.gold, 0.55, 0.55, 0.35, -0.45, 1.15, 0, Math.PI * 0.5, 0, 0);
    kit.addMesh(vaultGrp, kit.g.octa1, kit.palette.fabricColors.sapphire, 0.24, 0.30, 0.24, 0.42, 1.22, 0);
    kit.addMesh(vaultGrp, kit.g.octa1, kit.palette.fabricColors.emerald, 0.16, 0.20, 0.16, 0.0, 1.18, 0.18);
    kit.addMesh(vaultGrp, kit.g.box1, kit.palette.crystal, 2.1, 0.85, 1.4, 0, 1.4, 0);
    [[-1.65, -1.1], [1.65, -1.1], [-1.65, 1.1], [1.65, 1.1]].forEach(function (sp) {
      kit.addMesh(vaultGrp, kit.g.cyl1, kit.palette.gold, 0.08, 0.92, 0.08, sp[0], 0.46, sp[1]);
      kit.addMesh(vaultGrp, kit.g.sphere1, kit.palette.gold, 0.14, 0.14, 0.14, sp[0], 0.95, sp[1]);
    });
    kit.addMesh(vaultGrp, kit.g.cyl1, kit.palette.fabricColors.crimson, 0.05, 3.2, 0.05, 0, 0.84, 1.1, 0, 0, Math.PI * 0.5);
    kit.addMesh(vaultGrp, kit.g.cyl1, kit.palette.fabricColors.crimson, 0.05, 3.2, 0.05, 0, 0.84, -1.1, 0, 0, Math.PI * 0.5);
    f4G.add(vaultGrp);
    tagInteractable(vaultGrp, 'crown_vault_4f');
    addBox(f4C, -22.0, -33.0, 2.6, 2.1);
    // Gold Bullion Ingot & Treasure Chest Pedestals + Ceremonial Guards
    [-35.8, -30.2].forEach(function (bz) {
      const chestPed = new THREE.Group();
      chestPed.position.set(-16.2, y4 + 0.02, bz);
      kit.addMesh(chestPed, kit.g.cushion, kit.palette.mahogany, 1.2, 0.58, 0.72, 0, 0.29, 0);
      kit.addMesh(chestPed, kit.g.cushion, kit.palette.gold, 1.26, 0.08, 0.78, 0, 0.61, 0);
      [-0.3, 0, 0.3].forEach(function (gx) {
        kit.addMesh(chestPed, kit.g.box1, kit.palette.gold, 0.24, 0.12, 0.42, gx, 0.71, 0);
      });
      f4G.add(chestPed);
      tagInteractable(chestPed, 'crown_vault_4f');
      addBox(f4C, -16.2, bz, 1.3, 0.82);
    });
    [-24.6, -19.4].forEach(function (ax) {
      const armour = new THREE.Group();
      armour.position.set(ax, y4 + 0.02, -36.8);
      kit.addMesh(armour, kit.g.cushion, marbleMat, 0.72, 0.36, 0.72, 0, 0.18, 0);
      kit.addMesh(armour, kit.g.cyl1, kit.palette.gold, 0.26, 0.85, 0.22, 0, 0.82, 0);
      kit.addMesh(armour, kit.g.capsule1, kit.palette.iron || marbleMat, 0.34, 0.52, 0.24, 0, 1.48, 0);
      kit.addMesh(armour, kit.g.sphere1, kit.palette.gold, 0.22, 0.26, 0.22, 0, 1.94, 0);
      f4G.add(armour);
      addCircle(f4C, ax, -36.8, 0.42);
    });
    registerSpot({
      id: 'crown_vault_4f',
      title: '4F Royal Crown Treasury Vault',
      floor: 4,
      category: 'living',
      shortcut: true,
      x: -22.0, y: y4, z: -33.0,
      radius: 3.5,
      actions: [
        {
          id: 'inspect_jewels_4f',
          label: 'Inspect Dynasty Crown Jewels',
          hint: '+16 Poise & Crown Dispatch Clout',
          careerTask: 'crown_vault',
          instant: true,
          onInstant: function (actCtx) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 16, fun: 10 });
            if (actCtx.game && actCtx.game.reputation) actCtx.game.reputation.clout = Math.min(100, (actCtx.game.reputation.clout || 50) + 3);
            if (window.CrownDynasty && typeof window.CrownDynasty.recordMilestone === 'function') {
              window.CrownDynasty.recordMilestone('inspectedCrownJewels', actCtx.game);
            }
            actCtx.toast('The Sapphire Diadem gleams! (+16 Poise, +3 Clout)');
          },
        },
      ],
    });

    // 4F Privy Council Cabinet Table & 6 Council Chairs (West Half of 4F Central Hall)
    const privyTbl = new THREE.Group();
    privyTbl.position.set(-6.6, y4 + 0.02, -31.8);
    kit.addMesh(privyTbl, kit.g.cushion, kit.palette.mahogany, 2.1, 0.12, 4.4, 0, 0.80, 0);
    kit.addMesh(privyTbl, kit.g.cushion, kit.palette.gold, 2.16, 0.06, 4.46, 0, 0.88, 0);
    kit.addMesh(privyTbl, kit.g.cushion, kit.palette.fabricColors.emerald, 1.35, 0.03, 3.4, 0, 0.91, 0);
    [[-0.78, -1.7], [0.78, -1.7], [-0.78, 1.7], [0.78, 1.7]].forEach(function (lp) {
      kit.addMesh(privyTbl, kit.g.leg, kit.palette.gold, 1.2, 0.78, 1.2, lp[0], 0, lp[1]);
    });
    kit.addMesh(privyTbl, kit.g.box1, kit.palette.fabricColors.crimson, 0.88, 0.04, 1.3, 0, 0.94, 0);
    kit.addMesh(privyTbl, kit.g.vaseUrn, kit.palette.gold, 0.45, 0.52, 0.45, 0, 0.96, -1.2);
    f4G.add(privyTbl);
    tagInteractable(privyTbl, 'privy_council_4f');
    addBox(f4C, -6.6, -31.8, 2.25, 4.55);
    [-33.2, -31.8, -30.4].forEach(function (cz) {
      [-1, 1].forEach(function (side) {
        const pc = kit.buildDiningChair('emerald', false);
        pc.position.set(-6.6 + side * 1.48, y4 + 0.02, cz);
        pc.rotation.y = side < 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        f4G.add(pc);
        tagInteractable(pc, 'privy_council_4f');
      });
    });
    registerSpot({
      id: 'privy_council_4f',
      title: '4F Privy Council Cabinet Table',
      floor: 4,
      category: 'living',
      shortcut: true,
      x: -6.6, y: y4 + 0.02, z: -31.8,
      radius: 4.0,
      actions: [
        {
          id: 'open_privy_laws_4f',
          label: 'Convene Privy Council & Enact Kingdom Laws',
          hint: 'Pass Crown taxation, marriage & press edicts, bestow noble titles & manage staff',
          instant: true,
          onInstant: function () {
            if (window.CrownCommands && typeof window.CrownCommands.openCourtHubSheet === 'function') {
              window.CrownCommands.openCourtHubSheet('governance');
            }
          },
        },
        {
          id: 'sit_privy_council_4f',
          label: 'Chair Cabinet Strategy Briefing',
          hint: '+16 Poise/s & +10 Fun/s',
          pose: 'sit',
          anchor: { x: -5.12, y: y4 + 0.02, z: -31.8, yaw: -Math.PI * 0.5, rigOffsetY: -0.46, floorY: y4, exitX: -4.2, exitZ: -31.8, exitYaw: Math.PI * 0.5 },
          rates: { composure: 16, fun: 10 },
          statusText: 'Reviewing Realm Treaties & Privy Council dispatches...',
        },
      ],
    });

    placeSofa(f4G, f4C, { id: 'sofa_4f', title: '4F Gala Salon Sofa', floor: 4, x: 0.4, y: y4 + 0.02, z: -34.2, yaw: 0, tone: 'creamTufted', w: 2.8 });
    placeArmchair(f4G, f4C, { id: 'chair_4f_w', title: '4F Gala Salon West Chair', floor: 4, x: -2.0, y: y4 + 0.02, z: -31.8, yaw: Math.PI * 0.5, tone: 'champagne' });
    placeArmchair(f4G, f4C, { id: 'chair_4f_e', title: '4F Gala Salon East Chair', floor: 4, x: 2.8, y: y4 + 0.02, z: -31.8, yaw: -Math.PI * 0.5, tone: 'champagne' });
    if (typeof kit.buildSideTableLamp === 'function') {
      [-1.7, 2.5].forEach(function (lx) {
        const sl4 = kit.buildSideTableLamp('creamTufted');
        sl4.position.set(lx, y4 + 0.02, -34.2);
        f4G.add(sl4);
        addCircle(f4C, lx, -34.2, 0.3);
      });
    }
    if (typeof kit.buildFlutedColumn === 'function') {
      [-5.2, 5.2].forEach(function (cx) {
        const col4 = kit.buildFlutedColumn(4.7, false);
        col4.position.set(cx, y4 + 0.02, -37.8);
        f4G.add(col4);
        addCircle(f4C, cx, -37.8, 0.36);
      });
    }
    if (typeof kit.buildCoffeeTable === 'function') {
      const ct4 = kit.buildCoffeeTable(false, true);
      ct4.position.set(0.4, y4 + 0.02, -31.8);
      f4G.add(ct4);
      addBox(f4C, 0.4, -31.8, 1.95, 1.18);
    }
    placeBed(f4G, f4C, { id: 'bed_16', title: 'Bedroom #16 (Ruby Regency 4F)', floor: 4, canopy: true, x: 14.8, y: y4 + 0.02, z: -34.2, yaw: 0, tone: 'crimson', w: 2.3, d: 2.8 });
    placeBed(f4G, f4C, { id: 'bed_17', title: 'Bedroom #17 (Diamond State 4F)', floor: 4, x: 26.8, y: y4 + 0.02, z: -34.2, yaw: 0, tone: 'champagne', w: 2.1, d: 2.7 });
    if (kit.palette && kit.palette.blueBorderMarble) {
      const b4Floor = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 11.4), kit.palette.blueBorderMarble);
      b4Floor.rotation.x = -Math.PI / 2;
      b4Floor.position.set(-27.2, y4 + 0.012, -31.8);
      f4G.add(b4Floor);
    }
    if (kit.palette && kit.palette.slateBluePanel) {
      kit.addMesh(f4G, kit.g.box1, kit.palette.slateBluePanel, 0.06, 3.8, 11.8, -30.18, y4 + 2.0, -31.8);
    }
    placeToilet(f4G, f4C, { id: 'toilet_8', title: '4F Treasury Suite Toilet #8', floor: 4, x: -28.6, y: y4 + 0.02, z: -36.0, yaw: Math.PI * 0.5 });
    placeVanitySink(f4G, f4C, { id: 'sink_8', title: '4F Treasury Vanity', floor: 4, style: 'slate', x: -28.6, y: y4 + 0.02, z: -32.8, yaw: Math.PI * 0.5 });
    if (typeof placeTub === 'function') {
      placeTub(f4G, f4C, { id: 'tub_4f', title: '4F Treasury Porcelain Bathtub', floor: 4, style: 'slate', x: -28.4, y: y4 + 0.02, z: -29.2, yaw: Math.PI * 0.5 });
    }

    // 4F Private Royal Office & Advisory Study (South-East Gallery: x = 2.0..10.2, z = -24.5..-18.2)
    if (typeof kit.buildRug === 'function') {
      const offRug4 = kit.buildRug(6.2, 4.0, 'emerald');
      offRug4.position.set(5.6, y4 + 0.02, -21.2);
      f4G.add(offRug4);
    }
    if (typeof kit.buildBookshelf === 'function') {
      const offShelf4 = kit.buildBookshelf('office_shelf_4f', true);
      offShelf4.position.set(2.4, y4 + 0.02, -24.4);
      f4G.add(offShelf4);
      addBox(f4C, 2.4, -24.4, 1.8, 0.55);
      const offShelf4E = kit.buildBookshelf('office_shelf_4f', true);
      offShelf4E.position.set(8.8, y4 + 0.02, -24.4);
      f4G.add(offShelf4E);
      addBox(f4C, 8.8, -24.4, 1.8, 0.55);
    }
    if (typeof kit.buildPedestalPlant === 'function') {
      const offPlant4 = kit.buildPedestalPlant(true);
      offPlant4.position.set(9.8, y4 + 0.02, -19.2);
      f4G.add(offPlant4);
      addCircle(f4C, 9.8, -19.2, 0.34);
    }
    const officeDeskGrp = typeof kit.buildWritingDesk === 'function' ? kit.buildWritingDesk('royal_office_4f', 'emerald') : new THREE.Group();
    officeDeskGrp.position.set(5.8, y4 + 0.02, -21.2);
    officeDeskGrp.rotation.y = Math.PI;
    // Royal Gold Dispatch Seal & Ledger on Desk
    kit.addMesh(officeDeskGrp, kit.g.cyl1, kit.palette.gold, 0.24, 0.08, 0.24, 0.42, 0.84, 0.14);
    kit.addMesh(officeDeskGrp, kit.g.box1, kit.palette.crimson, 0.34, 0.05, 0.26, -0.34, 0.83, 0.1);
    f4G.add(officeDeskGrp);
    tagInteractable(officeDeskGrp, 'royal_office_4f');
    addBox(f4C, 5.8, -21.2, 2.0, 1.0);
    placeArmchair(f4G, f4C, { id: 'office_chair_4f', title: '4F Royal Advisory Armchair', floor: 4, x: 8.6, y: y4 + 0.02, z: -21.4, yaw: -Math.PI * 0.5, tone: 'emerald' });
    registerSpot({
      id: 'royal_office_4f',
      title: '4F Private Royal Office & Advisory Study',
      floor: 4,
      category: 'living',
      shortcut: true,
      x: 5.8, y: y4 + 0.02, z: -21.2,
      radius: 3.8,
      actions: [
        {
          id: 'draft_decree_4f',
          label: 'Draft Royal Decree & State Correspondence',
          hint: '+16 Poise/s & +8 Fun/s',
          careerTask: 'royal_decree',
          pose: 'work_station',
          onStart: function (actCtx) {
            if (window.CrownDynasty && typeof window.CrownDynasty.recordMilestone === 'function') {
              window.CrownDynasty.recordMilestone('signedDecree', actCtx.game);
            }
          },
          anchor: { x: 5.8, y: y4 + 0.02, z: -20.1, yaw: Math.PI, floorY: y4, exitX: 5.8, exitZ: -19.2, exitYaw: 0 },
          rates: { composure: 16, fun: 8 },
          statusText: 'Signing royal decrees & reviewing state dispatches in your Private Office...',
        },
        {
          id: 'office_grant_4f',
          label: 'Authorize Crown Treasury Stipend (+₡140)',
          hint: 'Collect Sovereign Governance Stipend & +4 Clout',
          careerTask: 'royal_decree',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.game) {
              actCtx.game.money = (actCtx.game.money || 0) + 140;
              if (actCtx.game.reputation) actCtx.game.reputation.clout = Math.min(100, (actCtx.game.reputation.clout || 50) + 4);
            }
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 14, fun: 6 });
            if (window.CrownDynasty && typeof window.CrownDynasty.recordMilestone === 'function') {
              window.CrownDynasty.recordMilestone('signedDecree', actCtx.game);
            }
            actCtx.toast('Signed State Decree! +₡140 Crowns & +4 Clout.');
          },
        },
        {
          id: 'office_governance_4f',
          label: 'Open Kingdom Laws, Peerage & Staff Directives',
          hint: 'Enact royal decrees, adjust Crown taxation & manage palace hierarchy',
          instant: true,
          onInstant: function () {
            if (window.CrownCommands && typeof window.CrownCommands.openCourtHubSheet === 'function') {
              window.CrownCommands.openCourtHubSheet('governance');
            }
          },
        },
        {
          id: 'office_security_cycle_4f',
          label: 'Cycle Palace Gate Security Directive',
          hint: 'Switch between Open Public Tours, Royal Clearance & Palace Lockdown',
          instant: true,
          onInstant: function (actCtx) {
            if (window.CrownCommands && typeof window.CrownCommands.cycleSecurityMode === 'function') {
              window.CrownCommands.cycleSecurityMode();
            } else {
              actCtx.toast('Royal Gate Security status updated.');
            }
          },
        },
      ],
    });

    // -----------------------------------------------------------
    // FLOOR 5 (y = 20.65): AMBASSADORS' WING & ROYAL SPA CONSERVATORY (Beds #18-#19, Toilet #9)
    // -----------------------------------------------------------
    const f5G = floorGroups[5];
    const f5C = floorColliders[5];
    const y5 = 20.65;
    addFloorSlabWithOpening(f5G, y5, marbleMat, { xMin: 12.0, xMax: 20.0, zMin: -23.5, zMax: -20.9 });
    addBox(f5C, 16.0, -20.75, 8.2, 0.3);
    addBox(f5C, 16.0, -23.65, 8.2, 0.3);
    addWallX(f5G, f5C, y5, 5.0, -38.6, -30.6, 30.6, null, 0, 0.7, wingFacadeMat);
    addWallZ(f5G, f5C, y5, 5.0, -30.6, -38.6, -17.4, null, 0, 0.7, pavFacadeMat);
    addWallZ(f5G, f5C, y5, 5.0, 30.6, -38.6, -17.4, null, 0, 0.7, pavFacadeMat);
    addFacadeCutawayRow(frontCutaways[5], f5C, 23.15);

    addWallX(f5G, f5C, y5, 4.9, -25.2, -30.4, -10.5, -20.5, 2.8, 0.3, ivoryMat);
    addWallX(f5G, f5C, y5, 4.9, -25.2, -10.5, 10.5, 0, 3.0, 0.3, ivoryMat);
    addWallX(f5G, f5C, y5, 4.9, -25.2, 10.5, 30.4, 20.5, 2.8, 0.3, ivoryMat);
    addWallZ(f5G, f5C, y5, 4.9, -10.5, -38.4, -25.2, null, 0, 0.28, ivoryMat);
    addWallZ(f5G, f5C, y5, 4.9, 10.5, -38.4, -25.2, null, 0, 0.28, ivoryMat);

    // Stair 5F -> 6F (West Gallery: x = -13.5 up to -20.5, z = -22.2)
    addHorizontalStairFlight(f5G, f5C, y5, -13.5, -20.5, -22.2);

    // 5F Rosewater Spa Thermal Plunge Pool (Image 7 Limestone Colonnade, Classical Statue Niche & Turquoise Mosaic)
    const spaGrp = new THREE.Group();
    spaGrp.position.set(-21.5, y5 + 0.02, -33.2);
    kit.addMesh(spaGrp, kit.g.cushion, kit.palette.creamMarble, 5.4, 0.56, 4.2, 0, 0.28, 0);
    if (kit.palette && kit.palette.poolMosaic) {
      kit.addMesh(spaGrp, kit.g.box1, kit.palette.poolMosaic, 4.6, 0.04, 3.4, 0, 0.49, 0);
    }
    if (kit.palette && kit.palette.warmCoveGlow) {
      kit.addMesh(spaGrp, kit.g.box1, kit.palette.warmCoveGlow, 4.66, 0.03, 0.05, 0, 0.52, -1.68);
      kit.addMesh(spaGrp, kit.g.box1, kit.palette.warmCoveGlow, 4.66, 0.03, 0.05, 0, 0.52, 1.68);
    }
    const spaWaterMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x5cd8ea, roughness: 0.1, metalness: 0.12, transparent: true, opacity: 0.62 }));
    kit.addMesh(spaGrp, kit.g.box1, spaWaterMat, 4.6, 0.08, 3.4, 0, 0.55, 0);
    f5G.add(spaGrp);
    tagInteractable(spaGrp, 'spa_pool_5f');
    const spaPoolZone = { minX: -23.9, maxX: -19.1, minZ: -35.0, maxZ: -31.4, y: y5 + 0.16 };
    registerSpot({
      id: 'spa_pool_5f',
      title: '5F Rosewater Thermal Spa Plunge',
      floor: 5,
      category: 'toilets',
      shortcut: true,
      x: -21.5, y: y5, z: -33.2,
      bounds: { minX: -24.2, maxX: -18.8, minZ: -35.3, maxZ: -31.1 },
      radius: 2.5,
      actions: [
        {
          id: 'swim_spa_5f',
          label: 'Soak & Swim in Thermal Spa',
          hint: '+18 Hygiene/s & +10 Energy/s (swim freely inside!)',
          instant: true,
          onInstant: function (actCtx) {
            actCtx.playerCtrl.teleport(-21.5, -33.2, Math.PI * 0.5, y5 + 0.16);
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hygiene: 18, energy: 10, composure: 9 });
            actCtx.toast('Stepped into the warm 5F mineral spa pool!');
          },
        },
      ],
    });
    if (typeof kit.buildFlutedColumn === 'function') {
      [[-25.4, -36.4], [-17.6, -36.4], [-25.4, -29.8], [-17.6, -29.8]].forEach(function (cp) {
        const col5 = kit.buildFlutedColumn(4.6, false);
        col5.position.set(cp[0], y5 + 0.02, cp[1]);
        f5G.add(col5);
        addCircle(f5C, cp[0], cp[1], 0.36);
      });
    }
    if (typeof kit.buildClassicalStatue === 'function') {
      const spaStatue = kit.buildClassicalStatue(1.9);
      spaStatue.position.set(-21.5, y5 + 0.02, -37.6);
      f5G.add(spaStatue);
      if (kit.palette && kit.palette.warmCoveGlow) {
        kit.addMesh(f5G, kit.g.box1, kit.palette.warmCoveGlow, 1.0, 0.04, 1.0, -21.5, y5 + 0.03, -37.6);
      }
      addCircle(f5C, -21.5, -37.6, 0.45);
    }
    if (typeof kit.buildPoolLounger === 'function') {
      [-34.6, -31.6].forEach(function (lz) {
        const chLounger = kit.buildPoolLounger('creamTufted');
        chLounger.position.set(-15.0, y5 + 0.02, lz);
        chLounger.rotation.y = -Math.PI * 0.5;
        f5G.add(chLounger);
        addBox(f5C, -15.0, lz, 1.9, 0.85);
      });
    }
    const spaPlant2 = kit.buildPedestalPlant(true);
    spaPlant2.position.set(-14.0, y5 + 0.02, -29.0);
    f5G.add(spaPlant2);
    addCircle(f5C, -14.0, -29.0, 0.34);

    // 5F Diplomatic Council Chamber & Palm Conservatory
    const confTable = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.12, 24), kit.palette.mahogany);
    confTable.position.set(0, y5 + 0.78, -32.2);
    f5G.add(confTable);
    const confPed = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1.1, 0.75, 16), goldMat);
    confPed.position.set(0, y5 + 0.38, -32.2);
    f5G.add(confPed);
    addCircle(f5C, 0, -32.2, 2.2);
    // Stock 5F Diplomatic Table with Centerpiece Golden Urn, Batched State Folios & Goblets
    kit.addMesh(f5G, kit.g.vaseUrn, goldMat, 1.1, 1.1, 1.1, 0, y5 + 0.85, -32.2);
    kit.addMesh(f5G, kit.g.sphere1, kit.palette.fabricColors.rose, 0.36, 0.26, 0.36, 0, y5 + 1.32, -32.2);
    (function stockConf5F() {
      const pDum = new THREE.Object3D();
      const folios = new THREE.InstancedMesh(kit.g.box1, kit.palette.fabricColors.crimson, 6);
      const goblets = new THREE.InstancedMesh(kit.g.cyl1, goldMat, 6);
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        pDum.position.set(Math.cos(ang) * 1.55, y5 + 0.86, -32.2 + Math.sin(ang) * 1.55);
        pDum.rotation.set(0, -ang + Math.PI * 0.5, 0);
        pDum.scale.set(0.36, 0.04, 0.26);
        pDum.updateMatrix();
        folios.setMatrixAt(i, pDum.matrix);
        pDum.position.set(Math.cos(ang + 0.22) * 1.28, y5 + 0.93, -32.2 + Math.sin(ang + 0.22) * 1.28);
        pDum.rotation.set(0, 0, 0);
        pDum.scale.set(0.08, 0.16, 0.08);
        pDum.updateMatrix();
        goblets.setMatrixAt(i, pDum.matrix);
      }
      [folios, goblets].forEach(function (im) {
        im.computeBoundingBox();
        im.computeBoundingSphere();
        f5G.add(im);
      });
    })();
    for (let ci = 0; ci < 6; ci++) {
      const ang = (ci / 6) * Math.PI * 2;
      const dc = kit.buildDiningChair(ci % 2 === 0 ? 'emerald' : 'champagne', false);
      dc.position.set(Math.cos(ang) * 2.95, y5 + 0.02, -32.2 + Math.sin(ang) * 2.95);
      dc.rotation.y = -ang - Math.PI * 0.5;
      f5G.add(dc);
    }
    const ch5 = kit.buildChandelier(1.15, true);
    ch5.position.set(0, y5 + 4.15, -32.2);
    f5G.add(ch5);
    [-3.2, 3.2].forEach(function (fx, fi) {
      kit.addMesh(f5G, kit.g.cyl1, goldMat, 0.08, 3.6, 0.08, fx, y5 + 1.82, -37.2);
      kit.addMesh(f5G, kit.g.box1, fi === 0 ? kit.palette.fabricColors.sapphire : kit.palette.fabricColors.crimson, 0.08, 1.45, 0.9, fx + (fi === 0 ? 0.45 : -0.45), y5 + 2.8, -37.2, 0, Math.PI * 0.5, 0);
    });
    const spaPlant1 = kit.buildPedestalPlant(true);
    spaPlant1.position.set(-14.0, y5 + 0.02, -37.2);
    f5G.add(spaPlant1);

    placeBed(f5G, f5C, { id: 'bed_18', title: 'Bedroom #18 (Ambassador Gold 5F)', floor: 5, x: 18.0, y: y5 + 0.02, z: -34.2, yaw: 0, tone: 'emerald', w: 2.3, d: 2.8 });
    placeBed(f5G, f5C, { id: 'bed_19', title: 'Bedroom #19 (Versailles Rose 5F)', floor: 5, x: 26.8, y: y5 + 0.02, z: -34.2, yaw: 0, tone: 'rose', w: 2.1, d: 2.7 });
    placeToilet(f5G, f5C, { id: 'toilet_9', title: '5F Spa Toilet #9', floor: 5, x: -28.8, y: y5 + 0.02, z: -36.5, yaw: Math.PI * 0.5 });
    if (typeof placeShower === 'function') {
      placeShower(f5G, f5C, { id: 'shower_5f', title: '5F Spa Cascade Shower', floor: 5, x: -28.8, y: y5 + 0.02, z: -29.2, yaw: 0 });
    }

    // 5F Royal Nursery & Family Playroom (South-East Gallery: x = 2.0..10.5, z = -24.5..-18.2)
    if (typeof kit.buildRug === 'function') {
      const nursRug = kit.buildRug(6.2, 4.2, 'blush');
      nursRug.position.set(5.8, y5 + 0.02, -21.2);
      f5G.add(nursRug);
    }
    const cribGrp = new THREE.Group();
    cribGrp.position.set(7.6, y5 + 0.02, -22.8);
    const cribIvory = kit.palette.ivory || ivoryMat;
    kit.addMesh(cribGrp, kit.g.cushion, cribIvory, 1.52, 0.12, 0.98, 0, 0.36, 0);
    kit.addMesh(cribGrp, kit.g.cushion, kit.palette.fabricColors.rose, 1.38, 0.16, 0.84, 0, 0.48, 0);
    kit.addMesh(cribGrp, kit.g.pillow, kit.palette.creamSilk || cribIvory, 0.44, 0.10, 0.58, -0.44, 0.58, 0);
    // Open spindle side rails instead of solid boards!
    [-0.44, 0.44].forEach(function (rz) {
      kit.addMesh(cribGrp, kit.g.cushion, cribIvory, 1.46, 0.06, 0.06, 0, 0.96, rz);
      kit.addMesh(cribGrp, kit.g.cushion, cribIvory, 1.46, 0.06, 0.06, 0, 0.46, rz);
      [-0.56, -0.34, -0.11, 0.11, 0.34, 0.56].forEach(function (sx) {
        kit.addMesh(cribGrp, kit.g.cyl1, cribIvory, 0.032, 0.50, 0.032, sx, 0.71, rz);
      });
    });
    [-0.71, 0.71].forEach(function (px) {
      kit.addMesh(cribGrp, kit.g.cyl1, kit.palette.gold, 0.055, 1.65, 0.055, px, 0.82, -0.44);
      kit.addMesh(cribGrp, kit.g.cyl1, kit.palette.gold, 0.055, 1.65, 0.055, px, 0.82, 0.44);
      kit.addMesh(cribGrp, kit.g.sphere1, kit.palette.gold, 0.10, 0.10, 0.10, px, 1.72, -0.44);
      kit.addMesh(cribGrp, kit.g.sphere1, kit.palette.gold, 0.10, 0.10, 0.10, px, 1.72, 0.44);
    });
    kit.addMesh(cribGrp, kit.g.cushion, kit.palette.fabricColors.champagne, 1.56, 0.10, 1.02, 0, 1.68, 0);
    kit.addMesh(cribGrp, kit.g.cyl1, kit.palette.gold, 0.02, 0.24, 0.02, 0, 1.54, 0);
    kit.addMesh(cribGrp, kit.g.sphere1, kit.palette.gold, 0.12, 0.12, 0.12, 0, 1.38, 0);
    f5G.add(cribGrp);
    tagInteractable(cribGrp, 'royal_nursery_5f');
    addBox(f5C, 7.6, -22.8, 1.65, 1.1);

    // Sculpted Hand-Carved Rocking Horse + Toy Chest
    const rockGrp = new THREE.Group();
    rockGrp.position.set(4.4, y5 + 0.02, -20.2);
    [-0.20, 0.20].forEach(function (rz) {
      kit.addMesh(rockGrp, kit.g.archRib || kit.g.cushion, kit.palette.mahogany, 1.15, 0.22, 0.46, 0, 0.12, rz, Math.PI, 0, 0);
      kit.addMesh(rockGrp, kit.g.cyl1, kit.palette.mahogany, 0.055, 0.34, 0.055, -0.22, 0.26, rz);
      kit.addMesh(rockGrp, kit.g.cyl1, kit.palette.mahogany, 0.055, 0.34, 0.055, 0.22, 0.26, rz);
    });
    kit.addMesh(rockGrp, kit.g.capsule1, cribIvory, 0.28, 0.46, 0.28, 0, 0.48, 0, 0, 0, Math.PI * 0.5);
    kit.addMesh(rockGrp, kit.g.capsule1, cribIvory, 0.18, 0.26, 0.18, 0.30, 0.66, 0, 0, 0, -0.45);
    kit.addMesh(rockGrp, kit.g.sphere1, cribIvory, 0.22, 0.18, 0.16, 0.44, 0.80, 0, 0, 0, -0.4);
    kit.addMesh(rockGrp, kit.g.cone1, kit.palette.fabricColors.champagne, 0.14, 0.26, 0.12, -0.38, 0.44, 0, 0, 0, 0.6);
    kit.addMesh(rockGrp, kit.g.pillow, kit.palette.fabricColors.crimson, 0.30, 0.08, 0.26, -0.02, 0.64, 0);
    kit.addMesh(rockGrp, kit.g.cushion, kit.palette.gold, 0.64, 0.34, 0.42, 0.92, 0.17, -0.25);
    f5G.add(rockGrp);
    tagInteractable(rockGrp, 'royal_nursery_5f');
    addBox(f5C, 4.4, -20.2, 1.2, 0.75);

    if (typeof kit.buildBookshelf === 'function') {
      const nursShelf = kit.buildBookshelf('royal_nursery_5f', false);
      nursShelf.position.set(5.6, y5 + 0.02, -24.4);
      f5G.add(nursShelf);
      addBox(f5C, 5.6, -24.4, 1.75, 0.55);
    }
    // Rounded Wooden Toy Blocks & Teddy Plush beside Rocking Horse
    [
      { x: 5.5, z: -20.8, mat: kit.palette.fabricColors.rose },
      { x: 5.8, z: -20.8, mat: kit.palette.fabricColors.sapphire },
      { x: 5.65, z: -20.8, yOff: 0.24, mat: goldMat },
    ].forEach(function (tb) {
      kit.addMesh(f5G, kit.g.cushion, tb.mat, 0.22, 0.22, 0.22, tb.x, y5 + 0.13 + (tb.yOff || 0), tb.z);
    });
    if (typeof kit.buildRetailProduct === 'function') {
      const nursPlush = kit.buildRetailProduct('plush', { color: 0xd98fa0, scale: 1.35, interactId: 'royal_nursery_5f' });
      nursPlush.position.set(6.2, y5 + 0.02, -20.8);
      nursPlush.rotation.y = -0.4;
      f5G.add(nursPlush);
    }

    placeArmchair(f5G, f5C, { id: 'nursery_chair_5f', title: '5F Royal Nursery Armchair', floor: 5, x: 2.8, y: y5 + 0.02, z: -22.6, yaw: Math.PI * 0.5, tone: 'rose' });
    registerSpot({
      id: 'royal_nursery_5f',
      title: '5F Royal Nursery & Playroom',
      floor: 5,
      category: 'living',
      shortcut: true,
      x: 5.8, y: y5 + 0.02, z: -21.2,
      radius: 4.0,
      actions: [
        {
          id: 'nursery_lullaby_5f',
          label: 'Rock Royal Cradle & Sing Lullaby',
          hint: '+18 Fun/s & +14 Poise/s',
          pose: 'sit',
          anchor: { x: 2.8, y: y5, z: -22.6, yaw: Math.PI * 0.5, rigOffsetY: -0.46, floorY: y5, exitX: 4.5, exitZ: -21.6, exitYaw: 0 },
          rates: { fun: 18, composure: 14 },
          statusText: 'Humming a royal lullaby beside the gilded nursery cradle...',
        },
        {
          id: 'nursery_play_5f',
          label: 'Play in the Royal Nursery Playroom',
          hint: '+22 Fun/s & Cheerful Mood',
          pose: 'play_kid',
          anchor: { x: 5.8, y: y5 + 0.02, z: -20.6, yaw: 0, floorY: y5, exitX: 5.8, exitZ: -19.2, exitYaw: 0 },
          rates: { fun: 22, composure: 8 },
          statusText: 'Enjoying whimsical playtime in the 5F Royal Nursery...',
        },
      ],
    });

    // -----------------------------------------------------------
    // FLOOR 6 (y = 25.65): GRAND THEATRE STAGE & MUSIC CONSERVATORY (Beds #20-#21, Toilet #10)
    // -----------------------------------------------------------
    const f6G = floorGroups[6];
    const f6C = floorColliders[6];
    const y6 = 25.65;
    addFloorSlabWithOpening(f6G, y6, parquetMat, { xMin: -21.0, xMax: -13.0, zMin: -23.5, zMax: -20.9 });
    addBox(f6C, -17.0, -20.75, 8.2, 0.3);
    addBox(f6C, -17.0, -23.65, 8.2, 0.3);
    addWallX(f6G, f6C, y6, 5.0, -38.6, -30.6, 30.6, null, 0, 0.7, wingFacadeMat);
    addWallZ(f6G, f6C, y6, 5.0, -30.6, -38.6, -17.4, null, 0, 0.7, pavFacadeMat);
    addWallZ(f6G, f6C, y6, 5.0, 30.6, -38.6, -17.4, null, 0, 0.7, pavFacadeMat);
    addFacadeCutawayRow(frontCutaways[6], f6C, 28.15);

    addWallX(f6G, f6C, y6, 4.9, -25.2, -30.4, 8.0, 0, 3.4, 0.3, ivoryMat);
    addWallX(f6G, f6C, y6, 4.9, -25.2, 8.0, 30.4, 19.0, 2.6, 0.3, ivoryMat);
    addWallZ(f6G, f6C, y6, 4.9, 8.0, -38.4, -25.2, null, 0, 0.28, ivoryMat);

    // Stair 6F -> 7F (East Gallery: x = +12.5 up to +19.5, z = -22.2)
    addHorizontalStairFlight(f6G, f6C, y6, 12.5, 19.5, -22.2);

    // 6F Royal Theatre Cinema Hall, Portoro Marble Floor, Dark Fluted Columns & Ottoman Seating (Image 2)
    if (kit.palette && kit.palette.portoroMarble) {
      const p6Floor = new THREE.Mesh(new THREE.PlaneGeometry(17.6, 12.6), kit.palette.portoroMarble);
      p6Floor.rotation.x = -Math.PI / 2;
      p6Floor.position.set(-18.0, y6 + 0.014, -31.8);
      f6G.add(p6Floor);
    }
    const stageGrp = new THREE.Group();
    stageGrp.position.set(-18.0, y6 + 0.02, -34.2);
    kit.addMesh(stageGrp, kit.g.cushion, kit.palette.mahogany, 10.5, 0.45, 5.2, 0, 0.22, 0);
    kit.addMesh(stageGrp, kit.g.cushion, kit.palette.gold, 10.7, 0.08, 5.4, 0, 0.46, 0);
    const stageCurtain = kit.buildCurtainPair('crimson', 9.2, 3.8);
    stageCurtain.position.set(0, 0.45, -2.0);
    stageGrp.add(stageCurtain);
    f6G.add(stageGrp);
    if (typeof kit.buildCinemaScreenWall === 'function') {
      const cinemaWall = kit.buildCinemaScreenWall(8.6, 3.6);
      cinemaWall.position.set(-18.0, y6 + 0.45, -37.9);
      f6G.add(cinemaWall);
    }
    if (typeof kit.buildFlutedColumn === 'function') {
      [[-24.2, -36.8], [-11.8, -36.8], [-24.2, -28.0], [-11.8, -28.0]].forEach(function (cp) {
        const col6 = kit.buildFlutedColumn(4.7, true);
        col6.position.set(cp[0], y6 + 0.02, cp[1]);
        f6G.add(col6);
        addCircle(f6C, cp[0], cp[1], 0.36);
      });
    }
    if (typeof kit.buildClassicalStatue === 'function') {
      [-25.8, -10.2].forEach(function (sx) {
        const st6 = kit.buildClassicalStatue(1.9);
        st6.position.set(sx, y6 + 0.02, -33.2);
        f6G.add(st6);
        addCircle(f6C, sx, -33.2, 0.42);
      });
    }
    const ch6 = kit.buildChandelier(1.28, true);
    ch6.position.set(-18.0, y6 + 4.35, -31.0);
    f6G.add(ch6);
    tagInteractable(stageGrp, 'theatre_stage_6f');
    registerSpot({
      id: 'theatre_stage_6f',
      title: '6F Royal Velvet Theatre Stage',
      floor: 6,
      category: 'living',
      shortcut: true,
      x: -18.0, y: y6, z: -34.2,
      radius: 4.8,
      actions: [
        {
          id: 'perform_stage_6f',
          label: 'Perform Opera & Royal Waltz on Stage',
          hint: '+18 Fun/s & +12 Poise/s',
          pose: 'dance',
          anchor: { x: -18.0, y: y6 + 0.5, z: -33.6, yaw: 0, floorY: y6, exitX: -18.0, exitZ: -30.0, exitYaw: 0 },
          rates: { fun: 18, composure: 12 },
          statusText: 'Commanding the royal spotlight upon the 6F Theatre Stage...',
        },
      ],
    });
    // Audience Cream Tufted Cinema Armchairs (2 Tiers: Front Ottomans + Back Row) & Side Champagne Bar
    [-21.0, -18.0, -15.0].forEach(function (ax, ai) {
      placeArmchair(f6G, f6C, { id: 'theatre_seat_' + ai, title: 'Royal Theatre Velvet Seat', floor: 6, ottoman: true, x: ax, y: y6 + 0.02, z: -29.0, yaw: Math.PI, tone: 'creamTufted' });
    });
    [-21.8, -19.2, -16.8, -14.2].forEach(function (ax2, ai2) {
      placeArmchair(f6G, f6C, { id: 'theatre_row2_' + ai2, title: 'Royal Theatre Dress Circle Seat', floor: 6, x: ax2, y: y6 + 0.02, z: -26.5, yaw: Math.PI, tone: 'crimson' });
    });
    const thBar = new THREE.Group();
    thBar.position.set(-11.4, y6 + 0.02, -26.8);
    thBar.rotation.y = -Math.PI * 0.5;
    kit.addMesh(thBar, kit.g.cushion, kit.palette.mahogany, 2.2, 0.82, 0.58, 0, 0.41, 0);
    kit.addMesh(thBar, kit.g.cushion, goldMat, 2.26, 0.07, 0.64, 0, 0.85, 0);
    kit.addMesh(thBar, kit.g.vaseUrn, goldMat, 0.9, 0.75, 0.9, -0.55, 0.89, 0);
    kit.addMesh(thBar, kit.g.cyl1, kit.palette.crystal || ivoryMat, 0.08, 0.16, 0.08, -0.25, 0.96, 0);
    kit.addMesh(thBar, kit.g.cyl1, kit.palette.crystal || ivoryMat, 0.08, 0.16, 0.08, -0.08, 0.96, 0);
    kit.addMesh(thBar, kit.g.cushion, kit.palette.fabricColors.crimson, 0.34, 0.06, 0.26, 0.55, 0.90, 0);
    f6G.add(thBar);
    addBox(f6C, -11.4, -26.8, 0.65, 2.3);

    placeBed(f6G, f6C, { id: 'bed_20', title: 'Bedroom #20 (Prima Donna Suite 6F)', floor: 6, x: 14.5, y: y6 + 0.02, z: -34.2, yaw: 0, tone: 'lavender', w: 2.3, d: 2.8 });
    placeBed(f6G, f6C, { id: 'bed_21', title: 'Bedroom #21 (Sapphire Loggia 6F)', floor: 6, x: 26.5, y: y6 + 0.02, z: -34.2, yaw: 0, tone: 'sapphire', w: 2.1, d: 2.7 });
    placeToilet(f6G, f6C, { id: 'toilet_10', title: '6F Theatre Dressing Toilet #10', floor: 6, x: -28.8, y: y6 + 0.02, z: -36.5, yaw: Math.PI * 0.5 });
    placeVanitySink(f6G, f6C, { id: 'sink_10', title: '6F Dressing Room Vanity', floor: 6, x: -28.8, y: y6 + 0.02, z: -33.2, yaw: Math.PI * 0.5 });
    if (typeof placeShower === 'function') {
      placeShower(f6G, f6C, { id: 'shower_6f', title: '6F Theatre Rain Shower', floor: 6, x: -28.8, y: y6 + 0.02, z: -29.2, yaw: 0 });
    }

    // 6F Versailles Royal Chapel Sanctuary (x: -8.5..+7.5, z: -38.2..-25.4)
    const chapelGrp = new THREE.Group();
    chapelGrp.position.set(-0.5, y6 + 0.02, -31.8);
    // Crimson & Gold Ceremonial Aisle Runner
    kit.addMesh(chapelGrp, kit.g.cushion, kit.palette.fabricColors.crimson, 2.3, 0.025, 11.4, 0, 0.015, 0.4);
    kit.addMesh(chapelGrp, kit.g.cushion, goldMat, 2.48, 0.018, 11.55, 0, 0.008, 0.4);
    // Rose Stained-Glass Vaulted Window Backdrop
    kit.addMesh(chapelGrp, kit.g.cushion, goldMat, 4.6, 3.8, 0.16, 0, 2.35, -6.15);
    kit.addMesh(chapelGrp, kit.g.box1, kit.palette.fabricColors.sapphire, 4.2, 3.4, 0.18, 0, 2.35, -6.13);
    kit.addMesh(chapelGrp, kit.g.cyl1, goldMat, 2.3, 0.22, 2.3, 0, 2.65, -6.08, Math.PI * 0.5, 0, 0);
    kit.addMesh(chapelGrp, kit.g.cyl1, kit.palette.fabricColors.rose, 1.9, 0.24, 1.9, 0, 2.65, -6.06, Math.PI * 0.5, 0, 0);
    kit.addMesh(chapelGrp, kit.g.cyl1, kit.palette.fabricColors.champagne, 1.0, 0.26, 1.0, 0, 2.65, -6.04, Math.PI * 0.5, 0, 0);
    // Marble Dais & Gilded High Altar + Altar Candelabras + Golden Cathedral Pipe Organ + Lectern
    kit.addMesh(chapelGrp, kit.g.cushion, marbleMat, 6.2, 0.24, 2.6, 0, 0.12, -4.9);
    kit.addMesh(chapelGrp, kit.g.cushion, ivoryMat, 2.6, 0.96, 0.95, 0, 0.72, -5.0);
    kit.addMesh(chapelGrp, kit.g.cushion, goldMat, 2.74, 0.09, 1.05, 0, 1.22, -5.0);
    kit.addMesh(chapelGrp, kit.g.cushion, kit.palette.fabricColors.crimson, 1.15, 0.68, 0.98, 0, 0.72, -4.96);
    [-0.95, 0.95].forEach(function (cx) {
      kit.addMesh(chapelGrp, kit.g.cyl1, goldMat, 0.08, 0.42, 0.08, cx, 1.45, -5.0);
      kit.addMesh(chapelGrp, kit.g.sphere1, kit.palette.warmBulb, 0.09, 0.13, 0.09, cx, 1.72, -5.0);
    });
    // Golden Cathedral Pipe Organ on East Chancel Wall + Royal Lectern
    kit.addMesh(chapelGrp, kit.g.cushion, kit.palette.mahogany, 2.2, 1.25, 0.85, 5.1, 0.62, -5.4);
    [-0.75, -0.45, -0.15, 0.15, 0.45, 0.75].forEach(function (ox, oi) {
      const ph = 1.65 + (2.5 - Math.abs(oi - 2.5)) * 0.45;
      kit.addMesh(chapelGrp, kit.g.cyl1, goldMat, 0.13, ph, 0.13, 5.1 + ox, 1.25 + ph * 0.5, -5.4);
    });
    kit.addMesh(chapelGrp, kit.g.cyl1, goldMat, 0.22, 1.22, 0.22, -3.1, 0.82, -4.1);
    kit.addMesh(chapelGrp, kit.g.box1, kit.palette.mahogany, 0.68, 0.10, 0.52, -3.1, 1.46, -4.1, 0.35, 0, 0);
    // 6 Carved & Cushioned Chapel Pews flanking the aisle
    [-1.8, 0.4, 2.6].forEach(function (pz) {
      [-2.8, 2.8].forEach(function (px) {
        kit.addMesh(chapelGrp, kit.g.cushion, kit.palette.mahogany, 2.25, 0.10, 0.60, px, 0.42, pz);
        kit.addMesh(chapelGrp, kit.g.cushion, kit.palette.fabricColors.crimson, 2.12, 0.10, 0.50, px, 0.49, pz);
        kit.addMesh(chapelGrp, kit.g.cushion, kit.palette.mahogany, 2.25, 0.58, 0.10, px, 0.76, pz + 0.25);
        [-1.08, 1.08].forEach(function (ex) {
          kit.addMesh(chapelGrp, kit.g.leg, kit.palette.mahogany, 0.85, 0.44, 0.85, px + ex, 0, pz - 0.16);
          kit.addMesh(chapelGrp, kit.g.leg, kit.palette.mahogany, 0.85, 0.44, 0.85, px + ex, 0, pz + 0.20);
          kit.addMesh(chapelGrp, kit.g.archRib || kit.g.cushion, kit.palette.mahogany, 0.36, 0.20, 0.10, px + ex, 0.50, pz, 0, Math.PI * 0.5, 0);
        });
        addBox(f6C, -0.5 + px, -31.8 + pz, 2.3, 0.72);
      });
    });
    addBox(f6C, -0.5, -36.8, 2.8, 1.1);
    addBox(f6C, 4.6, -37.2, 2.3, 1.0);
    f6G.add(chapelGrp);
    tagInteractable(chapelGrp, 'royal_chapel_6f');
    registerSpot({
      id: 'royal_chapel_6f',
      title: '6F Versailles Royal Chapel',
      floor: 6,
      category: 'living',
      shortcut: true,
      x: -0.5, y: y6 + 0.02, z: -31.8,
      radius: 5.0,
      actions: [
        {
          id: 'chapel_vespers_6f',
          label: 'Pray & Attend Royal Vespers',
          hint: '+22 Poise/s & +14 Serenity',
          pose: 'pray_chapel',
          anchor: { x: -3.3, y: y6 + 0.02, z: -33.6, yaw: Math.PI, rigOffsetY: -0.44, floorY: y6, exitX: -0.5, exitZ: -33.6, exitYaw: Math.PI },
          rates: { composure: 22, energy: 6, fun: 10 },
          statusText: 'Kneeling quietly beneath the rose stained-glass window for Royal Vespers...',
        },
        {
          id: 'chapel_vows_6f',
          label: 'Renew Royal Marriage Vows at Altar',
          hint: '+10 Clout & Romantic Elegance',
          pose: 'bow_court',
          anchor: { x: -0.5, y: y6 + 0.26, z: -35.6, yaw: Math.PI, floorY: y6, exitX: -0.5, exitZ: -33.4, exitYaw: 0 },
          rates: { composure: 20, fun: 18 },
          statusText: 'Exchanging ceremonial vows beside the gilded high altar...',
        },
        {
          id: 'chapel_choir_6f',
          label: 'Direct Royal Cathedral Choir',
          hint: '+18 Fun/s & +16 Poise/s',
          pose: 'converse',
          anchor: { x: 2.3, y: y6 + 0.02, z: -31.4, yaw: Math.PI, rigOffsetY: -0.44, floorY: y6, exitX: -0.5, exitZ: -31.4, exitYaw: Math.PI },
          rates: { fun: 18, composure: 16 },
          statusText: 'Listening to choral harmonies echoing through Versailles Chapel...',
        },
      ],
    });

    // -----------------------------------------------------------
    // FLOOR 7 (y = 30.65): CROWN HEIRESS SKY PENTHOUSE & STARLIGHT OBSERVATORY (Bed #22, Toilet #11)
    // -----------------------------------------------------------
    const f7G = floorGroups[7];
    const f7C = floorColliders[7];
    const y7 = 30.65;
    addFloorSlabWithOpening(f7G, y7, marbleMat, { xMin: 12.0, xMax: 20.0, zMin: -23.5, zMax: -20.9 });
    addBox(f7C, 16.0, -20.75, 8.2, 0.3);
    addBox(f7C, 16.0, -23.65, 8.2, 0.3);
    addWallX(f7G, f7C, y7, 4.2, -38.6, -30.6, 30.6, null, 0, 0.7, wingFacadeMat);
    addWallZ(f7G, f7C, y7, 4.2, -30.6, -38.6, -17.4, null, 0, 0.7, pavFacadeMat);
    addWallZ(f7G, f7C, y7, 4.2, 30.6, -38.6, -17.4, null, 0, 0.7, pavFacadeMat);
    addFacadeCutawayRow(frontCutaways[7], f7C, 32.8);

    addWallX(f7G, f7C, y7, 4.0, -25.2, -30.4, -10.5, -20.5, 2.8, 0.28, ivoryMat);
    addWallZ(f7G, f7C, y7, 4.0, -10.5, -38.4, -25.2, null, 0, 0.28, ivoryMat);

    const ch7 = kit.buildChandelier(1.3, true);
    ch7.position.set(0, y7 + 3.6, -31.8);
    f7G.add(ch7);

    // 7F Starlight Brass Observatory Telescope + Celestial Armillary Sphere (Center Sky Lounge)
    const teleGrp = new THREE.Group();
    teleGrp.position.set(0, y7 + 0.02, -33.5);
    kit.addMesh(teleGrp, kit.g.cyl1, kit.palette.mahogany, 0.09, 1.35, 0.09, -0.32, 0.65, 0.22, 0.25, 0, -0.2);
    kit.addMesh(teleGrp, kit.g.cyl1, kit.palette.mahogany, 0.09, 1.35, 0.09, 0.32, 0.65, 0.22, 0.25, 0, 0.2);
    kit.addMesh(teleGrp, kit.g.cyl1, kit.palette.mahogany, 0.09, 1.35, 0.09, 0, 0.65, -0.32, -0.28, 0, 0);
    kit.addMesh(teleGrp, kit.g.cyl1, kit.palette.gold, 0.16, 1.65, 0.16, 0, 1.48, 0.15, 1.05, 0, 0);
    kit.addMesh(teleGrp, kit.g.cyl1, kit.palette.brass, 0.22, 0.22, 0.22, 0, 1.85, 0.78, 1.05, 0, 0);
    f7G.add(teleGrp);
    tagInteractable(teleGrp, 'telescope_7f');
    addCircle(f7C, 0, -33.5, 0.85);
    const armillary = new THREE.Group();
    armillary.position.set(3.4, y7 + 0.02, -34.2);
    kit.addMesh(armillary, kit.g.cyl1, marbleMat, 0.44, 0.85, 0.44, 0, 0.42, 0);
    kit.addMesh(armillary, kit.g.torus1, goldMat, 0.66, 0.66, 0.10, 0, 1.24, 0);
    kit.addMesh(armillary, kit.g.torus1, goldMat, 0.56, 0.56, 0.10, 0, 1.24, 0, Math.PI * 0.35, 0.4, 0);
    kit.addMesh(armillary, kit.g.sphere1, kit.palette.fabricColors.sapphire, 0.24, 0.24, 0.24, 0, 1.24, 0);
    f7G.add(armillary);
    addCircle(f7C, 3.4, -34.2, 0.42);
    registerSpot({
      id: 'telescope_7f',
      title: '7F Royal Starlight Telescope & Lookout',
      floor: 7,
      category: 'living',
      shortcut: true,
      x: 0, y: y7, z: -33.5,
      radius: 3.6,
      actions: [
        {
          id: 'stargaze_7f',
          label: 'Stargaze & Survey Riviera Kingdom',
          hint: '+16 Fun/s & +14 Poise/s',
          pose: 'stargaze',
          anchor: { x: 0, y: y7 + 0.02, z: -34.65, yaw: 0, floorY: y7, exitX: 0, exitZ: -35.2, exitYaw: 0 },
          rates: { fun: 16, composure: 14 },
          statusText: 'Surveying the sparkling Riviera coast from the 7F Penthouse Observatory...',
        },
      ],
    });

    placeBed(f7G, f7C, { id: 'bed_22', title: 'Bedroom #22 (7F Sky Penthouse Canopy)', floor: 7, canopy: true, circularRug: true, shortcut: true, x: -20.5, y: y7 + 0.02, z: -34.2, yaw: 0, tone: 'plum', w: 2.6, d: 3.0 });
    if (typeof kit.buildBedWindowLounge === 'function') {
      const lounge7 = kit.buildBedWindowLounge('plum');
      lounge7.position.set(-13.8, y7 + 0.02, -30.5);
      lounge7.rotation.y = -Math.PI * 0.35;
      f7G.add(lounge7);
      addBox(f7C, -13.8, -30.5, 2.2, 2.2);
    }
    if (typeof kit.buildSideTableLamp === 'function') {
      const sLamp7 = kit.buildSideTableLamp('plum');
      sLamp7.position.set(-23.2, y7 + 0.02, -36.5);
      f7G.add(sLamp7);
      addCircle(f7C, -23.2, -36.5, 0.3);
    }
    placeSofa(f7G, f7C, { id: 'sofa_7f', title: '7F Penthouse Sky Lounge Sofa', floor: 7, x: 9.0, y: y7 + 0.02, z: -33.2, yaw: 0, tone: 'creamTufted', w: 2.8 });
    if (typeof kit.buildRug === 'function') {
      const r7 = kit.buildRug(6.0, 4.2, 'champagne');
      r7.position.set(9.0, y7 + 0.02, -31.2);
      f7G.add(r7);
    }
    if (typeof kit.buildCoffeeTable === 'function') {
      const ct7 = kit.buildCoffeeTable(false, true);
      ct7.position.set(9.0, y7 + 0.02, -31.0);
      f7G.add(ct7);
      addBox(f7C, 9.0, -31.0, 1.95, 1.18);
    }
    placeArmchair(f7G, f7C, { id: 'chair_7f', title: '7F Observatory Reading Chair', floor: 7, x: -4.2, y: y7 + 0.02, z: -31.8, yaw: Math.PI * 0.5, tone: 'rose' });
    if (kit.palette && kit.palette.mahoganyPanel) {
      kit.addMesh(f7G, kit.g.box1, kit.palette.mahoganyPanel, 0.06, 3.6, 11.4, -30.18, y7 + 1.85, -31.8);
    }
    placeToilet(f7G, f7C, { id: 'toilet_11', title: '7F Penthouse Bath Toilet #11', floor: 7, x: -28.6, y: y7 + 0.02, z: -36.5, yaw: Math.PI * 0.5 });
    placeVanitySink(f7G, f7C, { id: 'sink_11', title: '7F Sky Penthouse Marble Vanity', floor: 7, style: 'baroque', x: -28.6, y: y7 + 0.02, z: -32.8, yaw: Math.PI * 0.5 });
    if (typeof placeTub === 'function') {
      placeTub(f7G, f7C, { id: 'tub_7f', title: '7F Penthouse Gold Soaking Tub', floor: 7, style: 'baroque', x: -28.4, y: y7 + 0.02, z: -29.0, yaw: Math.PI * 0.5 });
    }

    // 7F East Wing: Palace Sky Gym & Wellness Studio (x = 18.0..30.0, z = -38.2..-25.2)
    addWallZ(f7G, f7C, y7, 4.0, 17.5, -38.4, -25.2, -31.8, 2.8, 0.26, ivoryMat);
    const gymMatFloor = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x2c3442, roughness: 0.72 }));
    const gymStudioPad = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 12.0), gymMatFloor);
    gymStudioPad.rotation.x = -Math.PI / 2;
    gymStudioPad.position.set(24.0, y7 + 0.015, -31.8);
    f7G.add(gymStudioPad);
    // Wall Fitness Mirror along North Wall
    const gymMirror = new THREE.Mesh(new THREE.BoxGeometry(8.2, 2.5, 0.08), kit.palette.crystal || marbleMat);
    gymMirror.position.set(24.0, y7 + 1.5, -38.12);
    f7G.add(gymMirror);
    // 1. Sky Treadmill with glowing Touchscreen Console & Side Rails
    const tm = new THREE.Group();
    tm.position.set(21.4, y7 + 0.02, -35.6);
    kit.addMesh(tm, kit.g.cushion, kit.palette.iron || gymMatFloor, 0.96, 0.16, 1.92, 0, 0.08, 0);
    kit.addMesh(tm, kit.g.cyl1, kit.palette.gold, 0.06, 1.15, 0.06, -0.4, 0.65, -0.78);
    kit.addMesh(tm, kit.g.cyl1, kit.palette.gold, 0.06, 1.15, 0.06, 0.4, 0.65, -0.78);
    kit.addMesh(tm, kit.g.cyl1, kit.palette.iron || gymMatFloor, 0.045, 0.56, 0.045, -0.4, 0.92, -0.52, Math.PI * 0.42, 0, 0);
    kit.addMesh(tm, kit.g.cyl1, kit.palette.iron || gymMatFloor, 0.045, 0.56, 0.045, 0.4, 0.92, -0.52, Math.PI * 0.42, 0, 0);
    kit.addMesh(tm, kit.g.cushion, kit.palette.iron || gymMatFloor, 0.88, 0.34, 0.22, 0, 1.24, -0.78, -0.45, 0, 0);
    kit.addMesh(tm, kit.g.box1, kit.palette.fabricColors.sapphire, 0.68, 0.22, 0.04, 0, 1.26, -0.68, -0.45, 0, 0);
    f7G.add(tm);
    tagInteractable(tm, 'palace_gym_7f');
    addBox(f7C, 21.4, -35.6, 1.05, 1.95);

    // 2. Contoured Pilates Reformer Bed & Sliding Carriage (x = 21.2, z = -31.8)
    const refGrp = new THREE.Group();
    refGrp.position.set(21.2, y7 + 0.02, -31.8);
    kit.addMesh(refGrp, kit.g.cushion, kit.palette.oak || ivoryMat, 0.84, 0.18, 2.30, 0, 0.24, 0);
    [[-0.36, -1.04], [0.36, -1.04], [-0.36, 1.04], [0.36, 1.04]].forEach(function (rp) {
      kit.addMesh(refGrp, kit.g.leg, kit.palette.gold, 0.7, 0.22, 0.7, rp[0], 0, rp[1]);
    });
    kit.addMesh(refGrp, kit.g.cushion, kit.palette.creamSilk || ivoryMat, 0.68, 0.12, 1.06, 0, 0.36, 0.12);
    kit.addMesh(refGrp, kit.g.cyl1, goldMat, 0.05, 0.72, 0.05, 0, 0.52, -1.04, 0, 0, Math.PI * 0.5);
    kit.addMesh(refGrp, kit.g.pillow, kit.palette.fabricColors.rose, 0.36, 0.08, 0.24, 0, 0.44, 0.44);
    f7G.add(refGrp);
    tagInteractable(refGrp, 'palace_gym_7f');
    addBox(f7C, 21.2, -31.8, 0.92, 2.35);

    // 3. Tubular Squat Rack + Olympic Barbell & Weight Plates (x = 27.6, z = -35.4)
    const squatRack = new THREE.Group();
    squatRack.position.set(27.6, y7 + 0.02, -35.4);
    [-0.62, 0.62].forEach(function (rx) {
      kit.addMesh(squatRack, kit.g.cyl1, kit.palette.iron || gymMatFloor, 0.09, 2.05, 0.09, rx, 1.02, -0.35);
      kit.addMesh(squatRack, kit.g.cushion, kit.palette.iron || gymMatFloor, 0.14, 0.09, 1.08, rx, 0.05, 0);
    });
    kit.addMesh(squatRack, kit.g.cyl1, goldMat, 0.06, 1.32, 0.06, 0, 2.02, -0.35, 0, 0, Math.PI * 0.5);
    kit.addMesh(squatRack, kit.g.cyl1, goldMat, 0.04, 1.72, 0.04, 0, 1.15, -0.25, 0, 0, Math.PI * 0.5);
    [-0.76, 0.76].forEach(function (wx) {
      kit.addMesh(squatRack, kit.g.cyl1, kit.palette.iron || gymMatFloor, 0.34, 0.08, 0.34, wx, 1.15, -0.25, 0, 0, Math.PI * 0.5);
      kit.addMesh(squatRack, kit.g.cyl1, kit.palette.fabricColors.crimson, 0.24, 0.06, 0.24, wx * 1.10, 1.15, -0.25, 0, 0, Math.PI * 0.5);
    });
    f7G.add(squatRack);
    tagInteractable(squatRack, 'palace_gym_7f');
    addBox(f7C, 27.6, -35.4, 1.6, 1.25);

    // 4. Crimson Heavy Boxing Bag & Stand (x = 26.0, z = -31.8)
    const boxStand = new THREE.Group();
    boxStand.position.set(26.0, y7 + 0.02, -31.8);
    kit.addMesh(boxStand, kit.g.cyl1, kit.palette.iron || gymMatFloor, 0.92, 0.07, 0.92, 0, 0.035, -0.45);
    kit.addMesh(boxStand, kit.g.cyl1, kit.palette.iron || gymMatFloor, 0.08, 2.15, 0.08, 0, 1.08, -0.45);
    kit.addMesh(boxStand, kit.g.cyl1, goldMat, 0.07, 0.58, 0.07, 0, 2.12, -0.20, Math.PI * 0.5, 0, 0);
    kit.addMesh(boxStand, kit.g.capsule1, kit.palette.fabricColors.crimson, 0.36, 0.85, 0.36, 0, 1.38, 0.04);
    f7G.add(boxStand);
    tagInteractable(boxStand, 'palace_gym_7f');
    addCircle(f7C, 26.0, -31.8, 0.55);

    // 5. Sunset Yoga & Stretch Mats with Bolsters (x = 21.6, 25.0, z = -28.4)
    [21.6, 25.0].forEach(function (ymx, ymi) {
      const mCol = ymi === 0 ? kit.palette.fabricColors.rose : kit.palette.fabricColors.emerald;
      const yMat = new THREE.Group();
      yMat.position.set(ymx, y7 + 0.02, -28.4);
      kit.addMesh(yMat, kit.g.cushion, mCol, 0.95, 0.04, 2.0, 0, 0.02, 0);
      kit.addMesh(yMat, kit.g.cyl1, mCol, 0.14, 0.92, 0.14, 0, 0.08, -0.92, 0, 0, Math.PI * 0.5);
      f7G.add(yMat);
      tagInteractable(yMat, 'palace_gym_7f');
    });
    // 7F Sky Gym Gold Dumbbell Rack + Rolled Towel & Hydration Station
    const gymRack = new THREE.Group();
    gymRack.position.set(29.2, y7 + 0.02, -31.8);
    kit.addMesh(gymRack, kit.g.cushion, kit.palette.iron || gymMatFloor, 0.56, 1.05, 1.85, 0, 0.52, 0);
    kit.addMesh(gymRack, kit.g.cushion, goldMat, 0.60, 0.07, 1.92, 0, 1.06, 0);
    [-0.55, 0, 0.55].forEach(function (dz) {
      kit.addMesh(gymRack, kit.g.cyl1, goldMat, 0.14, 0.24, 0.14, -0.05, 0.72, dz, Math.PI * 0.5, 0, 0);
      kit.addMesh(gymRack, kit.g.cyl1, ivoryMat, 0.14, 0.28, 0.14, 0.08, 1.18, dz, 0, 0, Math.PI * 0.5);
    });
    kit.addMesh(gymRack, kit.g.cyl1, kit.palette.crystal || ivoryMat, 0.10, 0.24, 0.10, -0.15, 1.20, -0.35);
    f7G.add(gymRack);
    addBox(f7C, 29.2, -31.8, 0.65, 1.95);
    registerSpot({
      id: 'palace_gym_7f',
      title: '7F Palace Sky Gym & Wellness Studio',
      floor: 7,
      category: 'living',
      shortcut: true,
      x: 24.0, y: y7 + 0.02, z: -32.2,
      radius: 4.8,
      actions: [
        {
          id: 'gym_cardio_7f',
          label: 'Run Cardio Interval on Sky Treadmill',
          hint: '+20 Fun/s & +14 Poise/s',
          pose: 'workout',
          anchor: { x: 21.4, y: y7 + 0.18, z: -35.4, yaw: Math.PI, floorY: y7, exitX: 21.4, exitZ: -33.2, exitYaw: 0 },
          rates: { fun: 20, composure: 14, energy: -2 },
          statusText: 'Running with panoramic Kingdom views on the 7F Sky Treadmill...',
        },
        {
          id: 'gym_pilates_7f',
          label: 'Sculpt Core on Pilates Reformer Bed',
          hint: '+22 Poise/s & +16 Fun/s',
          pose: 'pilates_reformer',
          anchor: { x: 21.2, y: y7 + 0.02, z: -31.7, yaw: 0, rigOffsetY: -0.52, floorY: y7, exitX: 22.8, exitZ: -31.7, exitYaw: Math.PI * 0.5 },
          rates: { composure: 22, fun: 16, energy: -1 },
          statusText: 'Gliding cleanly along the 7F Pilates Reformer carriage...',
        },
        {
          id: 'gym_squat_7f',
          label: 'Lift Olympic Barbell at Squat Rack',
          hint: '+24 Strength Poise & +14 Fun/s',
          pose: 'barbell_squat',
          anchor: { x: 27.6, y: y7 + 0.02, z: -34.7, yaw: 0, floorY: y7, exitX: 27.6, exitZ: -33.4, exitYaw: 0 },
          rates: { composure: 24, fun: 14, energy: -3 },
          statusText: 'Squatting & pressing the gilded barbell inside 7F Sky Gym...',
        },
        {
          id: 'gym_box_7f',
          label: 'Spar Combinations on Heavy Punching Bag',
          hint: '+24 Fun/s & +16 Poise/s',
          pose: 'box_bag',
          anchor: { x: 26.0, y: y7 + 0.02, z: -31.0, yaw: Math.PI, floorY: y7, exitX: 26.0, exitZ: -29.8, exitYaw: 0 },
          rates: { fun: 24, composure: 16, energy: -3 },
          statusText: 'Throwing crisp jabs & hooks at the crimson heavy bag...',
        },
        {
          id: 'gym_yoga_7f',
          label: 'Flow Through Lunge & Downward Dog Stretch',
          hint: '+18 Poise/s & +14 Energy/s',
          pose: 'yoga_stretch',
          anchor: { x: 25.0, y: y7 + 0.06, z: -28.4, yaw: Math.PI, floorY: y7, exitX: 25.0, exitZ: -30.6, exitYaw: 0 },
          rates: { composure: 18, energy: 14, fun: 10 },
          statusText: 'Holding deep lunges & restorative stretches on the mat...',
        },
      ],
    });

    if (kit && typeof kit.mergeStaticGroup === 'function') {
      // Allow static interactable props (desks, beds, trim) to merge cleanly by interactId;
      // castle.js runs dedupeStaticMaterials first then merges floorGroups[4..7] and frontCutaways[4..7].
    }

    // Ground height helper strictly for stairs 3->4, 4->5, 5->6, 6->7 + floors 4..7
    function groundHeightAtUpper(x, z, yNow) {
      // Stair 6F -> 7F (x: 12.5 [25.65] -> 19.5 [30.65], z in [-23.4 .. -21.0])
      if (x >= 12.2 && x <= 19.8 && z <= -20.9 && z >= -23.5 && yNow >= 23.2) {
        const t7 = THREE.MathUtils.clamp((x - 12.5) / 7.0, 0, 1);
        const stair7Y = 25.65 + t7 * 5.0;
        if (Math.abs(yNow - stair7Y) < 2.5) return stair7Y;
      }
      // Floor 7 (y = 30.65)
      if (yNow >= 28.2 && Math.abs(x) <= 30.6 && z <= -17.2 && z >= -38.6) return 30.65;

      // Stair 5F -> 6F (x: -13.5 [20.65] -> -20.5 [25.65], z in [-23.4 .. -21.0])
      if (x <= -13.2 && x >= -20.8 && z <= -20.9 && z >= -23.5 && yNow >= 18.2 && yNow < 28.2) {
        const t6 = THREE.MathUtils.clamp((-13.5 - x) / 7.0, 0, 1);
        const stair6Y = 20.65 + t6 * 5.0;
        if (Math.abs(yNow - stair6Y) < 2.5) return stair6Y;
      }
      // Floor 6 (y = 25.65)
      if (yNow >= 23.2 && Math.abs(x) <= 30.6 && z <= -17.2 && z >= -38.6) return 25.65;

      // Stair 4F -> 5F (x: 12.5 [15.65] -> 19.5 [20.65], z in [-23.4 .. -21.0])
      if (x >= 12.2 && x <= 19.8 && z <= -20.9 && z >= -23.5 && yNow >= 13.2 && yNow < 23.2) {
        const t5 = THREE.MathUtils.clamp((x - 12.5) / 7.0, 0, 1);
        const stair5Y = 15.65 + t5 * 5.0;
        if (Math.abs(yNow - stair5Y) < 2.5) return stair5Y;
      }
      // Floor 5 (y = 20.65)
      if (yNow >= 18.2 && Math.abs(x) <= 30.6 && z <= -17.2 && z >= -38.6) {
        if (x >= spaPoolZone.minX && x <= spaPoolZone.maxX && z >= spaPoolZone.minZ && z <= spaPoolZone.maxZ) {
          return y5 + 0.16;
        }
        return 20.65;
      }

      // Stair 3F -> 4F (x: -13.5 [10.65] -> -20.5 [15.65], z in [-23.4 .. -21.0])
      if (x <= -13.2 && x >= -20.8 && z <= -20.9 && z >= -23.5 && yNow >= 8.2 && yNow < 18.2) {
        const t4 = THREE.MathUtils.clamp((-13.5 - x) / 7.0, 0, 1);
        const stair4Y = 10.65 + t4 * 5.0;
        if (Math.abs(yNow - stair4Y) < 2.5) return stair4Y;
      }
      // Floor 4 (y = 15.65)
      if (yNow >= 13.2 && Math.abs(x) <= 30.6 && z <= -17.2 && z >= -38.6) return 15.65;

      return null;
    }

    function isInUpperPool(pos) {
      return (
        pos.y >= 18.2 &&
        pos.y < 23.2 &&
        pos.x >= spaPoolZone.minX &&
        pos.x <= spaPoolZone.maxX &&
        pos.z >= spaPoolZone.minZ &&
        pos.z <= spaPoolZone.maxZ
      );
    }

    function getColliderFloor(yNow) {
      if (yNow >= 28.2) return { floor: 7, list: floorColliders[7] };
      if (yNow >= 23.2) return { floor: 6, list: floorColliders[6] };
      if (yNow >= 18.2) return { floor: 5, list: floorColliders[5] };
      if (yNow >= 13.2) return { floor: 4, list: floorColliders[4] };
      return null;
    }

    function setUpperCutaway(activeLevel, isExterior) {
      [4, 5, 6, 7].forEach(function (f) {
        if (isExterior) {
          floorGroups[f].visible = true;
          frontCutaways[f].visible = true;
        } else {
          floorGroups[f].visible = activeLevel >= f;
          frontCutaways[f].visible = activeLevel > f;
        }
      });
    }

    function detectUpperZone(pos) {
      if (pos.y >= 28.2) return '7F Sky Penthouse & Starlight Observatory';
      if (pos.y >= 23.2) return '6F Grand Theatre & Music Conservatory';
      if (pos.y >= 18.2) return '5F Rosewater Spa & Ambassadors Wing';
      if (pos.y >= 13.2) return '4F Royal Treasury & Gala Salon';
      return null;
    }

    return {
      groundHeightAtUpper: groundHeightAtUpper,
      getColliderFloor: getColliderFloor,
      setUpperCutaway: setUpperCutaway,
      detectUpperZone: detectUpperZone,
      isInUpperPool: isInUpperPool,
      floorGroups: floorGroups,
      frontCutaways: frontCutaways,
    };
  }

  window.CrownPalaceUpper = {
    build: buildUpperFloors,
  };
})();
