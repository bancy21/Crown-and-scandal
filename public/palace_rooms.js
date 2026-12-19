(function () {
  'use strict';

  function furnishPalaceRooms(ctx) {
    const THREE = ctx.THREE;
    const kit = ctx.kit;
    if (!THREE || !kit) return;

    const floor1Group = ctx.floor1Group;
    const floor1Colliders = ctx.floor1Colliders;
    const floor2Group = ctx.floor2Group;
    const floor2Colliders = ctx.floor2Colliders;
    const floor3Group = ctx.floor3Group;
    const floor3Colliders = ctx.floor3Colliders;
    const addBox = ctx.addBox;
    const addCircle = ctx.addCircle;
    const tagInteractable = ctx.tagInteractable;
    const registerSpot = ctx.registerSpot;
    const localToWorld = ctx.localToWorld;

    function addArt(parent, x, y, z, yaw, variant, w, h) {
      const art = kit.buildWallArt(variant, w || 1.4, h || 1.65);
      art.position.set(x, y, z);
      art.rotation.y = yaw || 0;
      parent.add(art);
    }

    function addDrapes(parent, x, y, z, yaw, tone, spanW, h) {
      const dr = kit.buildCurtainPair(tone, spanW || 2.4, h || 3.6);
      dr.position.set(x, y, z);
      dr.rotation.y = yaw || 0;
      parent.add(dr);
    }

    function addChandelier(parent, x, y, z, scale, grand) {
      const ch = kit.buildChandelier(scale || 1.0, Boolean(grand));
      ch.position.set(x, y, z);
      parent.add(ch);
    }

    function addColumn(parent, colList, x, y, z, height, isDark) {
      if (typeof kit.buildFlutedColumn !== 'function') return;
      const col = kit.buildFlutedColumn(height || 4.7, Boolean(isDark));
      col.position.set(x, y, z);
      parent.add(col);
      if (colList) addCircle(colList, x, z, 0.36);
    }

    function addWallAccentPanel(parent, mat, w, h, d, x, y, z) {
      if (!mat) return;
      kit.addMesh(parent, kit.g.box1, mat, w, h, d, x, y, z);
    }

    function addPlant(parent, colList, x, y, z, tall) {
      const pl = kit.buildPedestalPlant(Boolean(tall));
      pl.position.set(x, y, z);
      parent.add(pl);
      if (colList) addCircle(colList, x, z, 0.34);
    }

    function addChest(parent, colList, id, x, y, z, yaw, tone, rustic) {
      const ch = kit.buildChestOfDrawers(id, tone, Boolean(rustic));
      ch.position.set(x, y, z);
      ch.rotation.y = yaw || 0;
      parent.add(ch);
      if (colList) addBox(colList, x, z, 0.95, 0.65);
    }

    function addTowelStand(parent, colList, x, y, z, yaw) {
      const st = kit.buildBathTowelStand();
      st.position.set(x, y, z);
      if (yaw) st.rotation.y = yaw;
      parent.add(st);
      if (colList) addBox(colList, x, z, yaw ? 0.45 : 0.7, yaw ? 0.7 : 0.45);
    }

    function addWardrobeSpot(parent, colList, id, title, floor, x, y, z, yaw) {
      const wd = kit.buildWardrobe(id, false);
      wd.position.set(x, y, z);
      wd.rotation.y = yaw || 0;
      parent.add(wd);
      tagInteractable(wd, id);
      if (colList) addBox(colList, x, z, 1.35, 0.72);
      const stand = localToWorld(x, z, yaw || 0, 0, 0.95);
      registerSpot({
        id: id,
        title: title,
        floor: floor,
        category: 'living',
        x: x,
        y: y,
        z: z,
        radius: 2.8,
        actions: [
          {
            id: id + '_dress',
            label: 'Open Wardrobe (Change Gown & Style)',
            hint: 'Enter Atelier wardrobe customization',
            instant: true,
            onInstant: function () {
              if (window.CrownSave) window.CrownSave.save(true);
              window.CrownMenu.go('creator');
            },
          },
          {
            id: id + '_freshen',
            label: 'Adjust Tiara & Silk Sash',
            hint: 'Instant +16 Poise & +10 Hygiene',
            instant: true,
            onInstant: function (actCtx) {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 16, hygiene: 10 });
              actCtx.toast('Immaculate royal attire! (+16 Poise, +10 Bath)');
            },
          },
        ],
        _stand: stand,
      });
    }

    function addVanitySpot(parent, colList, id, title, floor, x, y, z, yaw, tone) {
      const vn = kit.buildDressingVanity(id, tone);
      vn.position.set(x, y, z);
      vn.rotation.y = yaw || 0;
      parent.add(vn);
      tagInteractable(vn, id);
      if (colList) addBox(colList, x, z, 1.25, 0.7);
      const sit = localToWorld(x, z, yaw || 0, 0, 0.62);
      const ex = localToWorld(x, z, yaw || 0, 0, 1.28);
      registerSpot({
        id: id,
        title: title,
        floor: floor,
        category: 'living',
        x: x,
        y: y,
        z: z,
        radius: 3.0,
        actions: [
          {
            id: id + '_powder',
            label: 'Powder Nose & Spritz Perfume',
            hint: '+14 Poise/s & +10 Hygiene/s',
            pose: 'powder',
            anchor: {
              x: sit.x, y: y, z: sit.z, yaw: (yaw || 0) + Math.PI, rigOffsetY: -0.46,
              floorY: y - 0.02, exitX: ex.x, exitZ: ex.z, exitYaw: yaw || 0,
            },
            rates: { composure: 14, hygiene: 10, fun: 4 },
            statusText: 'Powdering cheeks & fixing hair at ' + title + '...',
          },
          {
            id: id + '_admire',
            label: 'Admire Self & Practice Royal Speech',
            hint: '+18 Poise/s & +8 Clout Confidence',
            pose: 'admire_mirror',
            anchor: {
              x: sit.x, y: y, z: sit.z, yaw: (yaw || 0) + Math.PI, rigOffsetY: -0.46,
              floorY: y - 0.02, exitX: ex.x, exitZ: ex.z, exitYaw: yaw || 0,
            },
            rates: { composure: 18, fun: 8 },
            statusText: 'Admiring gown & rehearsing royal decrees in the mirror...',
          },
        ],
      });
    }

    function addDeskSpot(parent, colList, id, title, floor, x, y, z, yaw, tone) {
      const dk = kit.buildWritingDesk(id, tone);
      dk.position.set(x, y, z);
      dk.rotation.y = yaw || 0;
      parent.add(dk);
      tagInteractable(dk, id);
      if (colList) addBox(colList, x, z, 1.4, 0.8);
      const sit = localToWorld(x, z, yaw || 0, 0, 0.72);
      const ex = localToWorld(x, z, yaw || 0, 0, 1.4);
      registerSpot({
        id: id,
        title: title,
        floor: floor,
        category: 'living',
        x: x,
        y: y,
        z: z,
        radius: 3.0,
        actions: [
          {
            id: id + '_write',
            label: 'Write With Feather Quill & Parchment',
            hint: '+14 Poise/s & +8 Fun/s',
            pose: 'write_quill',
            anchor: {
              x: sit.x, y: y, z: sit.z, yaw: (yaw || 0) + Math.PI, rigOffsetY: -0.46,
              floorY: y - 0.02, exitX: ex.x, exitZ: ex.z, exitYaw: yaw || 0,
            },
            rates: { composure: 14, fun: 8 },
            statusText: 'Dipping white quill & inscribing royal parchment...',
          },
          {
            id: id + '_bills',
            label: 'Review & Pay Household Bills',
            hint: 'Settle palace upkeep & estate debt',
            instant: true,
            onInstant: function (actCtx) {
              if (window.CrownCommands && typeof window.CrownCommands.openBillsLedger === 'function') {
                window.CrownCommands.openBillsLedger();
              } else {
                const gState = actCtx && actCtx.game;
                const due = (gState && gState.bills && gState.bills.debtBalance) || 0;
                actCtx.toast(due > 0 ? ('Current estate bills due: ₡' + due) : 'All household bills are settled!');
              }
            },
          },
        ],
      });
    }

    function addDecorativeArmchair(parent, colList, id, title, floor, x, y, z, yaw, tone) {
      const ch = kit.buildArmchair({ tone: tone, interactId: id });
      ch.position.set(x, y, z);
      ch.rotation.y = yaw || 0;
      parent.add(ch);
      tagInteractable(ch, id);
      if (colList) addCircle(colList, x, z, 0.44);
      const sit = localToWorld(x, z, yaw || 0, 0, 0.06);
      const ex = localToWorld(x, z, yaw || 0, 0, 0.94);
      registerSpot({
        id: id,
        title: title,
        floor: floor,
        category: 'living',
        x: x,
        y: y,
        z: z,
        radius: 2.8,
        actions: [
          {
            id: id + '_sit_read',
            label: 'Hold Book & Read in ' + title,
            hint: '+11 Poise/s & +9 Fun/s',
            pose: 'sit_read',
            anchor: {
              x: sit.x, y: y, z: sit.z, yaw: yaw || 0, rigOffsetY: -0.46,
              floorY: y - 0.02, exitX: ex.x, exitZ: ex.z, exitYaw: yaw || 0,
            },
            rates: { composure: 11, fun: 9, energy: 6 },
            statusText: 'Holding an open book and reading in ' + title + '...',
          },
          {
            id: id + '_sit',
            label: 'Sit & Relax in ' + title,
            hint: '+9 Energy/s & +7 Poise/s',
            pose: 'sit',
            anchor: {
              x: sit.x, y: y, z: sit.z, yaw: yaw || 0, rigOffsetY: -0.46,
              floorY: y - 0.02, exitX: ex.x, exitZ: ex.z, exitYaw: yaw || 0,
            },
            rates: { energy: 9, composure: 7, fun: 4 },
            statusText: 'Relaxing in ' + title + '...',
          },
        ],
      });
    }

    // -----------------------------------------------------------
    // 1. FLOOR 1 STATE ROOMS (Banquet, Kitchen, Living Salon, Ballroom, Foyer)
    // -----------------------------------------------------------
    // Foyer Grand Portraits, Hall of Mirrors Pier Arches, Statues & Velvet Drapes
    addArt(floor1Group, -5.8, 3.0, -38.1, 0, 0, 1.8, 2.2);
    addArt(floor1Group, 5.8, 3.0, -38.1, 0, 1, 1.8, 2.2);
    addDrapes(floor1Group, -5.8, 0.67, -38.15, 0, 'crimson', 2.4, 4.1);
    addDrapes(floor1Group, 5.8, 0.67, -38.15, 0, 'crimson', 2.4, 4.1);
    addPlant(floor1Group, floor1Colliders, -3.6, 0.67, -28.0, true);
    addPlant(floor1Group, floor1Colliders, 3.6, 0.67, -28.0, true);
    addPlant(floor1Group, floor1Colliders, -8.8, 0.67, -18.8, true);
    addPlant(floor1Group, floor1Colliders, 8.8, 0.67, -18.8, true);
    if (typeof kit.buildClassicalStatue === 'function') {
      [[-5.2, -22.2], [5.2, -22.2], [-4.2, -37.2], [4.2, -37.2]].forEach(function (sp) {
        const st1 = kit.buildClassicalStatue(1.95);
        st1.position.set(sp[0], 0.67, sp[1]);
        floor1Group.add(st1);
        addCircle(floor1Colliders, sp[0], sp[1], 0.44);
      });
    }
    // Tall Gilded Hall of Mirrors Wall Arches & Crimson Settees along East/West Gallery Piers
    [-9.52, 9.52].forEach(function (mx) {
      const mYaw = mx < 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      [-20.0, -27.2].forEach(function (mz) {
        const mGrp = new THREE.Group();
        mGrp.position.set(mx, 0.67, mz);
        mGrp.rotation.y = mYaw;
        kit.addMesh(mGrp, kit.g.cushion, kit.palette.gold, 1.85, 3.35, 0.12, 0, 2.05, 0);
        kit.addMesh(mGrp, kit.g.box1, kit.palette.crystal || kit.palette.whiteMarble, 1.52, 2.95, 0.14, 0, 2.05, 0.02);
        floor1Group.add(mGrp);
      });
      addDecorativeArmchair(floor1Group, floor1Colliders, 'gallery_chair_' + (mx < 0 ? 'w' : 'e'), 'Hall of Mirrors Gallery Seat', 1, mx + (mx < 0 ? 0.85 : -0.85), 0.67, -27.2, mYaw, 'crimson');
    });

    // Banquet Dining Setting ON TOP of banquet_table (-15.8, 1.57, -22.2) + Dining Chandelier & Credenza
    const setting = kit.buildBanquetSetting();
    setting.position.set(-15.8, 1.57, -22.2);
    floor1Group.add(setting);
    addChandelier(floor1Group, -15.8, 4.95, -22.2, 1.15, true);
    addChest(floor1Group, floor1Colliders, 'buffet_1f', -10.5, 0.67, -20.2, -Math.PI * 0.5, 'champagne');
    addArt(floor1Group, -10.22, 3.1, -20.2, -Math.PI * 0.5, 2, 1.7, 1.4);
    addDrapes(floor1Group, -15.8, 0.67, -18.55, Math.PI, 'rose', 3.4, 4.0);

    // Kitchen Marble Island + Suspended Copper Pot Rack + Bakehouse Counter + China Scullery
    const island = kit.buildKitchenIsland();
    island.position.set(-16.2, 0.67, -32.8);
    floor1Group.add(island);
    addBox(floor1Colliders, -16.2, -32.65, 3.05, 1.95);
    const potRack = new THREE.Group();
    potRack.position.set(-16.2, 3.75, -32.8);
    kit.addMesh(potRack, kit.g.cushion, kit.palette.gold, 2.4, 0.08, 1.15, 0, 0, 0);
    [[-0.85, -0.38], [0.85, -0.38], [-0.85, 0.38], [0.85, 0.38]].forEach(function (rp) {
      kit.addMesh(potRack, kit.g.cyl1, kit.palette.iron || kit.palette.gold, 0.03, 1.4, 0.03, rp[0], 0.72, rp[1]);
    });
    [-0.75, -0.25, 0.25, 0.75].forEach(function (px, pi) {
      kit.addMesh(potRack, kit.g.cyl1, kit.palette.brass || kit.palette.gold, 0.26 + (pi % 2) * 0.08, 0.16, 0.26 + (pi % 2) * 0.08, px, -0.28, (pi % 2 === 0 ? 0.22 : -0.22));
    });
    floor1Group.add(potRack);
    const bakeCounter = new THREE.Group();
    bakeCounter.position.set(-20.95, 0.67, -34.2);
    kit.addMesh(bakeCounter, kit.g.cushion, kit.palette.mahogany, 0.92, 0.92, 3.4, 0, 0.46, 0);
    kit.addMesh(bakeCounter, kit.g.cushion, kit.palette.creamMarble, 0.98, 0.08, 3.5, 0, 0.95, 0);
    kit.addMesh(bakeCounter, kit.g.vaseUrn, kit.palette.gold, 0.52, 0.52, 0.52, 0, 1.0, -0.8);
    kit.addMesh(bakeCounter, kit.g.cyl1, kit.palette.crystal || kit.palette.whiteMarble, 0.36, 0.24, 0.36, 0, 1.12, 0.7);
    floor1Group.add(bakeCounter);
    addBox(floor1Colliders, -20.95, -34.2, 1.0, 3.5);
    addChest(floor1Group, floor1Colliders, 'kitchen_china_hutch', -12.4, 0.67, -37.2, 0, 'emerald', false);
    if (typeof kit.buildFridge === 'function') {
      const pFridge = kit.buildFridge(false);
      pFridge.position.set(-19.5, 0.67, -37.2);
      floor1Group.add(pFridge);
      tagInteractable(pFridge, 'palace_kitchen_fridge');
      addBox(floor1Colliders, -19.5, -37.2, 1.72, 0.88);
      registerSpot({
        id: 'palace_kitchen_fridge',
        title: 'Palace Sub-Zero Refrigerator',
        floor: 1,
        category: 'living',
        x: -19.5,
        y: 0.67,
        z: -36.1,
        radius: 3.1,
        actions: window.CrownInteract && window.CrownInteract.buildFridgeActions
          ? window.CrownInteract.buildFridgeActions('palace_kitchen_fridge', 'Sub-Zero Fridge')
          : [],
      });
    }
    if (typeof kit.buildPantryButlerArches === 'function') {
      const arches = kit.buildPantryButlerArches();
      arches.position.set(-10.08, 0.67, -33.2);
      arches.rotation.y = -Math.PI * 0.5;
      floor1Group.add(arches);
    }
    addChandelier(floor1Group, -16.2, 4.95, -33.2, 1.12, true);
    addChandelier(floor1Group, -18.8, 4.95, -33.2, 0.82, true);
    addChandelier(floor1Group, -13.4, 4.95, -33.2, 0.82, true);
    addChest(floor1Group, floor1Colliders, 'kitchen_pantry', -21.1, 0.67, -30.2, Math.PI * 0.5, 'champagne', true);

    // 1F Drawing Living Room Finishes (Grand Chandelier, Side Lamps, Twin Wing Armchairs, Columns, Palms)
    addChandelier(floor1Group, 16.5, 4.95, -22.2, 1.25, true);
    addArt(floor1Group, 16.2, 3.0, -27.45, 0, 3, 2.2, 1.6);
    addArt(floor1Group, 10.22, 3.0, -20.5, Math.PI * 0.5, 0, 1.5, 1.8);
    addDrapes(floor1Group, 16.2, 0.67, -18.55, Math.PI, 'crimson', 3.2, 4.0);
    addPlant(floor1Group, floor1Colliders, 20.6, 0.67, -25.2, true);
    addPlant(floor1Group, floor1Colliders, 20.6, 0.67, -19.2, true);
    if (typeof ctx.placeArmchair === 'function') {
      ctx.placeArmchair(floor1Group, floor1Colliders, {
        id: 'chair_living_2', title: 'Salon Damask Wing Chair', floor: 1,
        x: 19.4, y: 0.67, z: -25.2, yaw: Math.PI, tone: 'champagne',
      });
    }
    if (typeof kit.buildSideTableLamp === 'function') {
      [16.2, 19.8].forEach(function (lx) {
        const sl = kit.buildSideTableLamp('champagne');
        sl.position.set(lx, 0.67, -19.0);
        floor1Group.add(sl);
        addCircle(floor1Colliders, lx, -19.0, 0.3);
      });
    }
    addColumn(floor1Group, floor1Colliders, 10.4, 0.67, -26.8, 4.7, false);
    addColumn(floor1Group, floor1Colliders, 21.1, 0.67, -26.8, 4.7, false);

    // Ballroom State Finishes (Grand Chandelier + Twin Throne Portraits & Palms)
    addChandelier(floor1Group, 16.0, 4.95, -33.2, 1.35, true);
    addArt(floor1Group, 16.0, 3.2, -38.1, 0, 0, 2.6, 2.0);
    addDrapes(floor1Group, 16.0, 0.67, -38.15, 0, 'crimson', 3.8, 4.2);
    addPlant(floor1Group, floor1Colliders, 11.2, 0.67, -37.2, true);
    addPlant(floor1Group, floor1Colliders, 20.8, 0.67, -37.2, true);

    // 1F Toilets & Bathrooms Finishes (#1 East, #2 West + Showers)
    addTowelStand(floor1Group, floor1Colliders, 23.0, 0.67, -18.6, 0);
    addPlant(floor1Group, floor1Colliders, 29.4, 0.67, -22.8, false);
    if (typeof ctx.placeShower === 'function') {
      ctx.placeShower(floor1Group, floor1Colliders, { id: 'shower_1f_east', title: '1F East Marble Shower', floor: 1, x: 23.2, y: 0.67, z: -22.4, yaw: 0 });
      ctx.placeShower(floor1Group, floor1Colliders, { id: 'shower_1f_west', title: '1F West Marble Shower', floor: 1, x: -23.2, y: 0.67, z: -22.4, yaw: Math.PI * 0.5 });
    }
    addTowelStand(floor1Group, floor1Colliders, -23.0, 0.67, -18.6, 0);
    addPlant(floor1Group, floor1Colliders, -29.4, 0.67, -22.8, false);

    // 1F Finished Bedrooms #1, #2, #3
    // Bedroom #1 (x: 22..30.4, z: -23.6..-31.2)
    addArt(floor1Group, 30.1, 2.95, -27.5, -Math.PI * 0.5, 1, 1.5, 1.7);
    addChest(floor1Group, floor1Colliders, 'chest_b1', 29.2, 0.67, -24.4, Math.PI, 'rose');
    addVanitySpot(floor1Group, floor1Colliders, 'vanity_b1', 'Suite #1 Dressing Vanity', 1, 23.2, 0.67, -29.8, Math.PI * 0.5, 'rose');
    addDecorativeArmchair(floor1Group, floor1Colliders, 'chair_b1', 'Suite #1 Silk Chair', 1, 23.2, 0.67, -25.4, 0.55, 'rose');
    addPlant(floor1Group, floor1Colliders, 29.5, 0.67, -30.3, false);

    // Bedroom #2 (x: 22..30.4, z: -31.2..-38.4)
    addArt(floor1Group, 30.1, 2.95, -35.0, -Math.PI * 0.5, 2, 1.5, 1.7);
    addChest(floor1Group, floor1Colliders, 'chest_b2', 29.2, 0.67, -37.8, 0, 'champagne');
    addDeskSpot(floor1Group, floor1Colliders, 'desk_b2', 'Suite #2 Champagne Writing Desk', 1, 23.4, 0.67, -33.0, Math.PI * 0.5, 'champagne');
    addDecorativeArmchair(floor1Group, floor1Colliders, 'chair_b2', 'Suite #2 Reading Chair', 1, 23.2, 0.67, -37.0, 0.5, 'champagne');
    addPlant(floor1Group, floor1Colliders, 29.5, 0.67, -32.2, false);

    // Bedroom #3 (x: -30.4..-22, z: -23.6..-38.4)
    addArt(floor1Group, -30.1, 2.95, -31.0, Math.PI * 0.5, 3, 1.6, 1.8);
    addWardrobeSpot(floor1Group, floor1Colliders, 'wardrobe_b3', 'Suite #3 Lavender Wardrobe (1F)', 1, -23.2, 0.67, -33.2, -Math.PI * 0.5);
    addVanitySpot(floor1Group, floor1Colliders, 'vanity_b3', 'Suite #3 Dressing Vanity', 1, -29.3, 0.67, -36.8, Math.PI * 0.5, 'lavender');
    addDecorativeArmchair(floor1Group, floor1Colliders, 'chair_b3', 'Suite #3 Velvet Chair', 1, -23.2, 0.67, -36.6, -0.5, 'lavender');
    addPlant(floor1Group, floor1Colliders, -29.4, 0.67, -24.6, true);

    // -----------------------------------------------------------
    // 2. FLOOR 2 FINISHED SUITES (Master Bath, Master Suite #4, #5-#9, Salon)
    // -----------------------------------------------------------
    // Master Marble Bath Finishes (Image 5 Baroque Mahogany Paneling, Bench, Gilded Glass Screen & Persian Bath Rug)
    addChandelier(floor2Group, -25.6, 9.75, -34.2, 1.1, true);
    addWallAccentPanel(floor2Group, kit.palette.mahoganyPanel, 7.6, 3.8, 0.06, -26.0, 7.6, -38.18);
    addWallAccentPanel(floor2Group, kit.palette.mahoganyPanel, 0.06, 3.8, 12.6, -30.18, 7.6, -31.8);
    if (typeof kit.buildMasterBathExtras === 'function') {
      const mExtras = kit.buildMasterBathExtras();
      mExtras.position.set(-25.6, 5.67, -34.2);
      floor2Group.add(mExtras);
      addBox(floor2Colliders, -25.6, -32.82, 1.48, 0.54);
    }
    addTowelStand(floor2Group, floor2Colliders, -23.0, 5.67, -32.2, -Math.PI * 0.5);
    addPlant(floor2Group, floor2Colliders, -22.8, 5.67, -26.2, true);
    addArt(floor2Group, -26.0, 7.9, -38.1, 0, 1, 1.4, 1.5);

    // Bedroom #4 Master Princess Canopy Suite Finishes (Image 4 Rotunda Columns, Crystal Chandelier & Lounge Lamp)
    addChandelier(floor2Group, -16.5, 9.75, -31.5, 1.25, true);
    addArt(floor2Group, -16.5, 8.2, -38.1, 0, 0, 2.0, 1.7);
    addDrapes(floor2Group, -16.5, 5.67, -38.12, 0, 'plum', 3.4, 4.1);
    addWardrobeSpot(floor2Group, floor2Colliders, 'wardrobe_b4', 'Princess Royal Wardrobe (2F)', 2, -20.6, 5.67, -37.3, 0);
    addVanitySpot(floor2Group, floor2Colliders, 'vanity_b4', 'Princess Dressing Vanity (2F)', 2, -12.8, 5.67, -37.3, 0, 'plum');
    addPlant(floor2Group, floor2Colliders, -12.4, 5.67, -26.2, true);
    addColumn(floor2Group, floor2Colliders, -21.2, 5.67, -26.0, 4.7, false);
    addColumn(floor2Group, floor2Colliders, -11.9, 5.67, -26.0, 4.7, false);
    if (typeof kit.buildSideTableLamp === 'function') {
      const sLamp4 = kit.buildSideTableLamp('plum');
      sLamp4.position.set(-19.2, 5.67, -35.8);
      floor2Group.add(sLamp4);
      addCircle(floor2Colliders, -19.2, -35.8, 0.3);
    }

    // Bedroom #5 (x: -30.4..-22.4, z: -24.8..-18.2)
    addArt(floor2Group, -30.1, 7.9, -19.8, Math.PI * 0.5, 2, 1.4, 1.5);
    addChest(floor2Group, floor2Colliders, 'chest_b5', -24.2, 5.67, -18.8, Math.PI, 'crimson');
    addPlant(floor2Group, floor2Colliders, -29.4, 5.67, -23.8, false);

    // Bedroom #6 (x: -11.2..-3.5, z: -38.4..-25.0)
    addChandelier(floor2Group, -7.2, 9.75, -32.0, 0.95);
    addArt(floor2Group, -7.2, 8.1, -38.1, 0, 1, 1.6, 1.6);
    addWardrobeSpot(floor2Group, floor2Colliders, 'wardrobe_b6', 'Sapphire Suite Wardrobe (2F)', 2, -10.3, 5.67, -37.4, 0);
    addDeskSpot(floor2Group, floor2Colliders, 'desk_b6', 'Sapphire Suite Writing Desk', 2, -4.6, 5.67, -37.3, 0, 'sapphire');

    // Bedroom #7 Queen Mother Imperial Suite (x: 7.8..17.4, z: -38.4..-25.0)
    addChandelier(floor2Group, 12.5, 9.75, -31.5, 1.1);
    addArt(floor2Group, 12.5, 8.15, -38.1, 0, 0, 1.9, 1.7);
    addWardrobeSpot(floor2Group, floor2Colliders, 'wardrobe_b7', 'Queen Mother Wardrobe (2F)', 2, 8.8, 5.67, -37.4, 0);
    addVanitySpot(floor2Group, floor2Colliders, 'vanity_b7', 'Queen Mother Dressing Vanity', 2, 16.0, 5.67, -37.3, 0, 'crimson');
    addPlant(floor2Group, floor2Colliders, 8.6, 5.67, -26.2, true);

    // 2F East Bath Finishes (Image 6 Slate-Blue Panelling, Blue-Bordered Marble Floor & Arch Portal)
    if (kit.palette && kit.palette.blueBorderMarble) {
      const b2Floor = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 10.6), kit.palette.blueBorderMarble);
      b2Floor.rotation.x = -Math.PI / 2;
      b2Floor.position.set(20.1, 5.662, -32.2);
      floor2Group.add(b2Floor);
    }
    addWallAccentPanel(floor2Group, kit.palette.slateBluePanel, 0.06, 3.8, 11.8, 22.42, 7.6, -32.2);
    if (typeof kit.buildSlateArchPortal === 'function') {
      const sp2 = kit.buildSlateArchPortal(4.0, 3.8);
      sp2.position.set(20.1, 5.65, -31.4);
      floor2Group.add(sp2);
    }
    addTowelStand(floor2Group, floor2Colliders, 18.6, 5.67, -37.4, 0);
    if (typeof ctx.placeTub === 'function') {
      ctx.placeTub(floor2Group, floor2Colliders, { id: 'tub_2f_east', title: '2F East Suite Bathtub', floor: 2, style: 'slate', x: 20.2, y: 5.67, z: -29.6, yaw: Math.PI * 0.5 });
    }

    // Bedroom #8 (x: 22.8..30.4, z: -38.4..-25.0)
    addArt(floor2Group, 30.1, 8.0, -34.0, -Math.PI * 0.5, 3, 1.5, 1.6);
    addWardrobeSpot(floor2Group, floor2Colliders, 'wardrobe_b8', 'Suite #8 Emerald Wardrobe (2F)', 2, 23.8, 5.67, -30.6, Math.PI * 0.5);
    addChest(floor2Group, floor2Colliders, 'chest_b8', 29.2, 5.67, -37.6, 0, 'emerald');
    addDecorativeArmchair(floor2Group, floor2Colliders, 'chair_b8', 'Suite #8 Emerald Armchair', 2, 23.8, 5.67, -37.3, 0.4, 'emerald');

    // Bedroom #9 (x: 22.4..30.4, z: -24.8..-18.2)
    addArt(floor2Group, 30.1, 7.9, -19.8, -Math.PI * 0.5, 2, 1.4, 1.5);
    addChest(floor2Group, floor2Colliders, 'chest_b9', 24.0, 5.67, -18.8, Math.PI, 'champagne');
    addDecorativeArmchair(floor2Group, floor2Colliders, 'chair_b9', 'Suite #9 Sunlit Chair', 2, 24.0, 5.67, -23.6, -0.4, 'champagne');
    addPlant(floor2Group, floor2Colliders, 29.4, 5.67, -23.8, false);

    // 2F Upper Gallery Salon Finishes
    addChandelier(floor2Group, 0, 9.75, -21.2, 1.15);
    if (typeof kit.buildRug === 'function') {
      const galRug2 = kit.buildRug(5.8, 4.2, 'lavender');
      galRug2.position.set(0, 5.67, -20.8);
      floor2Group.add(galRug2);
    }
    if (typeof kit.buildCoffeeTable === 'function') {
      const galTbl2 = kit.buildCoffeeTable(false, false);
      galTbl2.position.set(0, 5.67, -21.0);
      floor2Group.add(galTbl2);
      addBox(floor2Colliders, 0, -21.0, 1.4, 0.9);
    }
    addDecorativeArmchair(floor2Group, floor2Colliders, 'gallery_2f_w', '2F Gallery Velvet Armchair (West)', 2, -2.4, 5.67, -21.0, Math.PI * 0.5, 'champagne');
    addDecorativeArmchair(floor2Group, floor2Colliders, 'gallery_2f_e', '2F Gallery Velvet Armchair (East)', 2, 2.4, 5.67, -21.0, -Math.PI * 0.5, 'champagne');
    addPlant(floor2Group, floor2Colliders, -3.8, 5.67, -19.2, true);
    addPlant(floor2Group, floor2Colliders, 3.8, 5.67, -19.2, true);
    const gfClock2 = kit.buildGrandfatherClock();
    gfClock2.position.set(16.6, 5.67, -24.3);
    floor2Group.add(gfClock2);
    addBox(floor2Colliders, 16.6, -24.3, 0.75, 0.55);

    // -----------------------------------------------------------
    // 3. FLOOR 3 FINISHED MANSARD SUITES (#10-#15) + GAMES & ART ACTIVITIES PARLOR
    // -----------------------------------------------------------
    // Bedroom #10 (x: -30.4..-22.2, z: -38.4..-25.0)
    addArt(floor3Group, -30.1, 12.6, -34.2, Math.PI * 0.5, 2, 1.4, 1.4);
    addWardrobeSpot(floor3Group, floor3Colliders, 'wardrobe_b10', 'Suite #10 Ivory Wardrobe (3F)', 3, -23.4, 10.67, -37.4, 0);
    addPlant(floor3Group, floor3Colliders, -29.4, 10.67, -26.2, false);

    // 3F West Bath (#6 + Rain Shower + Image 6 Slate-Blue Portal & Floor Tile)
    if (kit.palette && kit.palette.blueBorderMarble) {
      const b3wFloor = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 11.2), kit.palette.blueBorderMarble);
      b3wFloor.rotation.x = -Math.PI / 2;
      b3wFloor.position.set(-19.6, 10.662, -31.8);
      floor3Group.add(b3wFloor);
    }
    addWallAccentPanel(floor3Group, kit.palette.slateBluePanel, 0.06, 3.2, 11.6, -21.82, 12.25, -31.8);
    if (typeof kit.buildSlateArchPortal === 'function') {
      const sp3w = kit.buildSlateArchPortal(3.8, 3.2);
      sp3w.position.set(-19.6, 10.65, -31.4);
      floor3Group.add(sp3w);
    }
    addTowelStand(floor3Group, floor3Colliders, -21.0, 10.67, -32.2, Math.PI * 0.5);
    if (typeof ctx.placeShower === 'function') {
      ctx.placeShower(floor3Group, floor3Colliders, { id: 'shower_3f_west', title: '3F West Suite Shower', floor: 3, x: -18.4, y: 10.67, z: -28.8, yaw: 0 });
    }

    // Bedroom #11 (x: -17.0..-8.6, z: -38.4..-25.0)
    addArt(floor3Group, -12.8, 12.6, -38.1, 0, 3, 1.5, 1.4);
    addWardrobeSpot(floor3Group, floor3Colliders, 'wardrobe_b11', 'Suite #11 Rosewood Wardrobe (3F)', 3, -15.8, 10.67, -37.4, 0);
    addDeskSpot(floor3Group, floor3Colliders, 'desk_b11', 'Suite #11 Reading Desk (3F)', 3, -9.8, 10.67, -37.3, 0, 'rose');

    // Bedroom #12 (x: -8.2..2.4, z: -38.4..-25.0)
    addChandelier(floor3Group, -3.0, 13.7, -32.0, 0.9);
    addArt(floor3Group, -3.0, 12.6, -38.1, 0, 1, 1.6, 1.4);
    addWardrobeSpot(floor3Group, floor3Colliders, 'wardrobe_b12', 'Suite #12 Midnight Wardrobe (3F)', 3, -6.9, 10.67, -37.4, 0);
    addVanitySpot(floor3Group, floor3Colliders, 'vanity_b12', 'Suite #12 Dressing Vanity (3F)', 3, 1.2, 10.67, -37.3, 0, 'sapphire');

    // Bedroom #13 Imperial Dome Canopy Suite (x: 7.8..17.4, z: -38.4..-25.0)
    addChandelier(floor3Group, 12.6, 13.7, -32.0, 0.95);
    addArt(floor3Group, 12.6, 12.6, -38.1, 0, 0, 1.8, 1.5);
    addWardrobeSpot(floor3Group, floor3Colliders, 'wardrobe_b13', 'Imperial Dome Wardrobe (3F)', 3, 8.8, 10.67, -37.4, 0);
    addVanitySpot(floor3Group, floor3Colliders, 'vanity_b13', 'Imperial Dome Vanity (3F)', 3, 16.0, 10.67, -37.3, 0, 'crimson');

    // 3F East Bath (#7 + Rain Shower + Image 6 Slate-Blue Portal & Floor Tile)
    if (kit.palette && kit.palette.blueBorderMarble) {
      const b3eFloor = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 11.2), kit.palette.blueBorderMarble);
      b3eFloor.rotation.x = -Math.PI / 2;
      b3eFloor.position.set(20.1, 10.662, -31.8);
      floor3Group.add(b3eFloor);
    }
    addWallAccentPanel(floor3Group, kit.palette.slateBluePanel, 0.06, 3.2, 11.6, 22.42, 12.25, -31.8);
    if (typeof kit.buildSlateArchPortal === 'function') {
      const sp3e = kit.buildSlateArchPortal(3.8, 3.2);
      sp3e.position.set(20.1, 10.65, -31.4);
      floor3Group.add(sp3e);
    }
    addTowelStand(floor3Group, floor3Colliders, 18.6, 10.67, -37.4, 0);
    if (typeof ctx.placeShower === 'function') {
      ctx.placeShower(floor3Group, floor3Colliders, { id: 'shower_3f_east', title: '3F East Suite Shower', floor: 3, x: 20.6, y: 10.67, z: -28.8, yaw: Math.PI * 0.5 });
    }

    // Bedroom #14 (x: 22.8..30.4, z: -38.4..-25.0)
    addArt(floor3Group, 27.6, 12.6, -38.1, 0, 3, 1.5, 1.4);
    addWardrobeSpot(floor3Group, floor3Colliders, 'wardrobe_b14', 'Suite #14 Dormer Wardrobe (3F)', 3, 24.0, 10.67, -32.4, Math.PI * 0.5);
    addChest(floor3Group, floor3Colliders, 'chest_b14', 24.0, 10.67, -37.4, 0, 'emerald');
    addDecorativeArmchair(floor3Group, floor3Colliders, 'chair_b14', 'Suite #14 Dormer Chair', 3, 24.0, 10.67, -27.4, 0.6, 'emerald');

    // Bedroom #15 (x: -30.4..-21.2, z: -24.6..-18.2)
    addArt(floor3Group, -30.1, 12.5, -19.8, Math.PI * 0.5, 1, 1.4, 1.4);
    addChest(floor3Group, floor3Colliders, 'chest_b15', -22.6, 10.67, -18.8, Math.PI, 'lavender');
    addPlant(floor3Group, floor3Colliders, -29.4, 10.67, -23.8, false);

    // 3F Imperial Activities & Games Parlor (South Corridor `z = -24.6 .. -18.2`)
    const gfClock3 = kit.buildGrandfatherClock();
    gfClock3.position.set(-12.0, 10.67, -24.3);
    floor3Group.add(gfClock3);
    addBox(floor3Colliders, -12.0, -24.3, 0.75, 0.55);
    // Brass & Mahogany Terrestrial Library Globe Stand in 3F Reading Parlor
    const globeStand = new THREE.Group();
    globeStand.position.set(-8.8, 10.67, -21.6);
    kit.addMesh(globeStand, kit.g.cyl1, kit.palette.mahogany, 0.24, 0.10, 0.24, 0, 0.05, 0);
    kit.addMesh(globeStand, kit.g.cyl1, kit.palette.gold, 0.06, 0.76, 0.06, 0, 0.44, 0);
    kit.addMesh(globeStand, kit.g.torus1, kit.palette.gold, 0.56, 0.56, 0.12, 0, 1.08, 0);
    kit.addMesh(globeStand, kit.g.sphere1, kit.palette.fabricColors.sapphire, 0.48, 0.48, 0.48, 0, 1.08, 0);
    floor3Group.add(globeStand);
    addCircle(floor3Colliders, -8.8, -21.6, 0.36);
    addDecorativeArmchair(floor3Group, floor3Colliders, 'parlor_3f_armchair_w', '3F Parlor Rose Armchair', 3, -3.1, 10.67, -19.6, -Math.PI * 0.35, 'rose');
    addDecorativeArmchair(floor3Group, floor3Colliders, 'parlor_3f_armchair_e', '3F Parlor Emerald Armchair', 3, 17.2, 10.67, -19.6, Math.PI * 0.35, 'emerald');

    const bShelf3 = kit.buildBookshelf('bookshelf_3f', false);
    bShelf3.position.set(10.0, 10.67, -24.4);
    floor3Group.add(bShelf3);
    tagInteractable(bShelf3, 'bookshelf_3f');
    addBox(floor3Colliders, 10.0, -24.4, 1.7, 0.5);
    registerSpot({
      id: 'bookshelf_3f',
      title: '3F Mansard Archive Bookshelf',
      floor: 3,
      category: 'living',
      x: 10.0,
      y: 10.67,
      z: -24.4,
      radius: 3.0,
      actions: [
        {
          id: 'read_3f',
          label: 'Pick Up Book & Read Archive Tome',
          hint: '+12 Poise/s & +9 Fun/s',
          pose: 'read',
          anchor: {
            x: 10.0, y: 10.67, z: -23.4, yaw: Math.PI,
            floorY: 10.65, exitX: 10.0, exitZ: -23.4, exitYaw: 0,
          },
          rates: { composure: 12, fun: 9 },
          statusText: 'Holding open leather-bound chronicle & reading...',
        },
      ],
    });

    addChandelier(floor3Group, 0.5, 13.7, -20.8, 0.95);
    addPlant(floor3Group, floor3Colliders, -16.0, 10.67, -19.0, true);
    addPlant(floor3Group, floor3Colliders, 26.5, 10.67, -19.0, true);

    // Interactive Royal Chess Table (3F Parlor)
    const chessTbl = kit.buildChessTable('chess_table_3f');
    chessTbl.position.set(0.2, 10.67, -20.5);
    floor3Group.add(chessTbl);
    tagInteractable(chessTbl, 'chess_table_3f');
    addBox(floor3Colliders, 0.2, -20.5, 1.3, 1.3);
    registerSpot({
      id: 'chess_table_3f',
      title: 'Royal Marble Chess Table (3F)',
      floor: 3,
      category: 'living',
      shortcut: true,
      x: 0.2,
      y: 10.67,
      z: -20.5,
      radius: 3.2,
      actions: [
        {
          id: 'play_chess_3f',
          label: 'Play Royal Court Chess',
          hint: '+16 Fun/s & +10 Poise/s',
          pose: 'chess',
          anchor: {
            x: 0.2, y: 10.67, z: -19.54, yaw: Math.PI, rigOffsetY: -0.45,
            floorY: 10.65, exitX: 1.4, exitZ: -19.54, exitYaw: Math.PI * 0.5,
          },
          rates: { fun: 16, composure: 10 },
          statusText: 'Strategizing a royal checkmate on the inlaid chessboard...',
        },
      ],
    });

    // Interactive Portrait Easel (3F Art Alcove)
    const easel = kit.buildEasel('easel_3f');
    easel.position.set(22.5, 10.67, -20.4);
    easel.rotation.y = -0.35;
    floor3Group.add(easel);
    tagInteractable(easel, 'easel_3f');
    addBox(floor3Colliders, 22.5, -20.4, 1.0, 1.0);
    const easelStand = localToWorld(22.5, -20.4, -0.35, 0, 0.95);
    registerSpot({
      id: 'easel_3f',
      title: 'Royal Painting Easel (3F)',
      floor: 3,
      category: 'living',
      x: 22.5,
      y: 10.67,
      z: -20.4,
      radius: 3.0,
      actions: [
        {
          id: 'paint_3f',
          label: 'Paint Dynasty Oil Portrait',
          hint: '+15 Fun/s & +9 Poise/s',
          pose: 'paint',
          anchor: {
            x: easelStand.x, y: 10.67, z: easelStand.z, yaw: -0.35 + Math.PI,
            floorY: 10.65, exitX: easelStand.x, exitZ: easelStand.z, exitYaw: -0.35 + Math.PI,
          },
          rates: { fun: 15, composure: 9 },
          statusText: 'Painting an oil portrait in the 3F sunlit studio...',
        },
      ],
    });

    // -----------------------------------------------------------
    // 4. COMMONERS' COTTAGES INTERIOR FINISHING (All 10 Enterable Homes!)
    // -----------------------------------------------------------
    if (Array.isArray(ctx.cottages)) {
      ctx.cottages.forEach(function (ct, ci) {
        const grp = ct.grp;
        if (!grp) return;
        const innerDir = ct.doorX > ct.cx ? -1 : 1;
        // Woven Cozy Rug in Center Living Zone
        if (typeof kit.buildRug === 'function') {
          const rug = kit.buildRug(2.6, 2.1, ['champagne', 'rose', 'sapphire', 'emerald'][ci % 4]);
          rug.position.set(ct.cx - innerDir * 0.65, 0.09, ct.cz - 0.05);
          grp.add(rug);
        }
        // Framed Pastoral Artwork on Back Wall
        addArt(grp, ct.cx + innerDir * 3.45, 1.85, ct.cz - 0.1, innerDir < 0 ? Math.PI * 0.5 : -Math.PI * 0.5, ci, 1.05, 0.9);
        // Cottage Chest of Drawers beside South Front Wall
        addChest(grp, ctx.sharedColliders, 'cot_chest_' + (ci + 1), ct.cx - innerDir * 3.05, 0.08, ct.cz + 2.65, Math.PI, 'rustic', true);
        // Cottage Reading Armchair in Living Area
        if (typeof ctx.placeArmchair === 'function') {
          ctx.placeArmchair(grp, ctx.sharedColliders, {
            id: 'cot_chair_' + (ci + 1),
            title: ct.title + ' Reading Chair',
            floor: 0,
            cottage: true,
            x: ct.cx + innerDir * 0.15,
            y: 0.08,
            z: ct.cz - 0.1,
            yaw: innerDir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5,
            tone: ['champagne', 'rose', 'sapphire', 'emerald'][ci % 4],
          });
        }
        // Cottage Hanging Candle Chandelier
        const lantern = kit.buildChandelier(0.55);
        lantern.position.set(ct.cx, 2.75, ct.cz);
        grp.add(lantern);
      });
    }
  }

  window.CrownPalaceRooms = {
    furnish: furnishPalaceRooms,
  };
})();
