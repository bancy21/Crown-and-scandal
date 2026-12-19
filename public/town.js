(function () {
  'use strict';

  function buildRivieraTown(ctx) {
    const THREE = ctx.THREE;
    const kit = ctx.kit;
    const scene = ctx.scene;
    if (!THREE || !kit || !scene) return null;

    const sharedColliders = ctx.sharedColliders;
    const ivoryMat = ctx.ivoryMat;
    const whiteMarbleMat = ctx.whiteMarbleMat;
    const parquetMat = ctx.parquetMat;
    const marbleMat = ctx.marbleMat;
    const goldMat = ctx.goldMat;
    const glassMat = ctx.glassMat;
    const cottageFloorMat = ctx.cottageFloorMat;
    const cottageWallMat = ctx.cottageWallMat;
    const slateRoofMat = ctx.slateRoofMat;
    const waterMat = ctx.waterMat;
    const boxwoodMat = ctx.boxwoodMat;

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

    const townGroup = new THREE.Group();
    scene.add(townGroup);

    const cutaways = [];
    const walkableFloors = [];
    const townZones = [];
    const poolZones = [];
    const townDirectory = [];
    const vehicles = [];
    const horsesList = [];
    const farmAnimals = [];
    const tvScreens = [];
    const animatedFlames = [];
    const poolFloatRings = [];
    const windmillRotors = [];
    const townDoors = [];
    const dynamicNodes = [];
    let lastTownElapsed = 0;
    let villaPoolState = null;
    let diveSplashUntil = 0;
    let villaSplashRing = null;
    let villaSplashRing2 = null;
    let villaStrollerGroup = null;

    const asphaltMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x3b404b, roughness: 0.86 }));
    const sidewalkMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xded6c8, roughness: 0.68 }));
    const roadLineMat = kit.keepMat(new THREE.MeshBasicMaterial({ color: 0xf8f1df, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    const driveMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x8e8c87, roughness: 0.85 }));
    const tileFloorMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xe3dfd8, roughness: 0.52 }));
    const clinicalFloorMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xedf4f7, roughness: 0.44 }));
    const hospitalWallMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xf4f8fa, roughness: 0.58 }));
    const brickMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x9b4d42, roughness: 0.76 }));
    const terracottaMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xa6503f, roughness: 0.72 }));
    const pastelPinkWall = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xf6e2e6, roughness: 0.72 }));
    const mintWallMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xe1ede5, roughness: 0.72 }));
    const skyWallMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xe2eaf2, roughness: 0.72 }));
    const butterWallMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xf7ecd5, roughness: 0.72 }));
    const stoneWallMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xd8cfc2, roughness: 0.74 }));
    const clubDarkMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x1d1624, roughness: 0.48, metalness: 0.25 }));
    const poolDeckMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xf0e7d8, roughness: 0.65 }));

    // -----------------------------------------------------------
    // 1. EXPANDED SIMS-4 ASPHALT STREET GRID (North + South Green Land)
    // -----------------------------------------------------------
    const dashSpecs = [];

    function addStreetStrip(x, z, w, d, isHorizontal) {
      const road = new THREE.Mesh(new THREE.PlaneGeometry(w, d), asphaltMat);
      road.rotation.x = -Math.PI / 2;
      road.position.set(x, isHorizontal ? 0.024 : 0.028, z);
      road.receiveShadow = true;
      townGroup.add(road);

      if (isHorizontal) {
        [-d * 0.5 - 0.55, d * 0.5 + 0.55].forEach(function (dz) {
          const sw = new THREE.Mesh(new THREE.BoxGeometry(w, 0.072, 1.1), sidewalkMat);
          sw.position.set(x, 0.036, z + dz);
          sw.receiveShadow = true;
          townGroup.add(sw);
        });
        for (let sx = x - w * 0.5 + 3; sx <= x + w * 0.5 - 3; sx += 5.5) {
          dashSpecs.push([sx, z, 2.4, 0.14]);
        }
      } else {
        [-w * 0.5 - 0.55, w * 0.5 + 0.55].forEach(function (dx) {
          const sw = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.076, d), sidewalkMat);
          sw.position.set(x + dx, 0.038, z);
          sw.receiveShadow = true;
          townGroup.add(sw);
        });
        for (let sz = z - d * 0.5 + 3; sz <= z + d * 0.5 - 3; sz += 5.5) {
          dashSpecs.push([x, sz, 0.14, 2.4]);
        }
      }
    }

    // West Town Streets (connected straight across to Château West Side Lane x = -44)
    addStreetStrip(-101.0, -10.5, 114, 4.4, true);
    addStreetStrip(-101.0, 0.0, 114, 4.4, true);
    addStreetStrip(-101.0, 19.2, 114, 4.2, true);
    addStreetStrip(-67.0, 4.0, 4.0, 88.0, false);
    addStreetStrip(-95.0, 18.0, 4.4, 57.0, false);
    addStreetStrip(-123.5, 18.0, 4.4, 57.0, false);
    addStreetStrip(-153.5, 4.0, 4.0, 88.0, false);

    // West Retail Parkway & Boulevard Extensions (x = -236 to -298, serving standalone Target & Walmart)
    addStreetStrip(-267.0, 0.0, 62.0, 4.4, true);
    addStreetStrip(-243.0, 19.2, 14.0, 4.2, true);
    addStreetStrip(-267.0, 48.0, 62.0, 5.6, true);
    addStreetStrip(-250.0, 1.5, 4.4, 95.0, false);

    // East Campus, Hospital & Riviera Streets (shifted East edge 156.5 to clear 3-Storey Montieri Hotel + Valet Lot)
    addStreetStrip(105.0, -10.5, 122, 4.4, true);
    addStreetStrip(105.0, 0.0, 122, 4.4, true);
    addStreetStrip(105.0, 19.2, 122, 4.2, true);
    addStreetStrip(67.0, 2.0, 4.0, 88.0, false);
    addStreetStrip(92.5, 2.0, 4.4, 88.0, false);
    addStreetStrip(120.5, 2.0, 4.4, 88.0, false);
    addStreetStrip(156.5, 2.0, 4.0, 88.0, false);

    // Zebra Crosswalks at Major Town, Hospital, Mansionette & School Crossings
    [
      [-79.5, -10.5], [-111.5, -10.5], [-139.0, -10.5],
      [-83.0, 19.2], [-111.0, 19.2], [-139.0, 19.2],
      [79.6, -10.5], [106.5, -10.5], [133.6, -10.5],
      [79.6, 19.2], [106.5, 19.2], [133.6, 19.2],
      [79.6, 48.0], [106.5, 48.0], [-81.0, 48.0], [-111.0, 48.0],
    ].forEach(function (cw) {
      for (let bar = -1.4; bar <= 1.4; bar += 0.7) {
        dashSpecs.push([cw[0] + bar, cw[1], 0.36, 3.2]);
      }
    });

    if (dashSpecs.length) {
      const dashDummy = new THREE.Object3D();
      const dashInst = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), roadLineMat, dashSpecs.length);
      for (let di = 0; di < dashSpecs.length; di++) {
        const sp = dashSpecs[di];
        dashDummy.position.set(sp[0], 0.036, sp[1]);
        dashDummy.rotation.set(-Math.PI / 2, 0, 0);
        dashDummy.scale.set(sp[2], sp[3], 1);
        dashDummy.updateMatrix();
        dashInst.setMatrixAt(di, dashDummy.matrix);
      }
      dashInst.computeBoundingSphere();
      townGroup.add(dashInst);
    }

    function recordDispatchGossip(ctxAct, headline, cloutDelta, scandalDelta) {
      const g = ctxAct.game || window.CrownGame;
      if (!g) return;
      if (!g.reputation) g.reputation = { clout: 50, scandal: 0, rank: 'Crown Heiress' };
      g.reputation.clout = Math.max(0, Math.min(100, (g.reputation.clout || 50) + (cloutDelta || 0)));
      g.reputation.scandal = Math.max(0, Math.min(100, (g.reputation.scandal || 0) + (scandalDelta || 0)));
      if (!Array.isArray(g.gossipLog)) g.gossipLog = [];
      if (headline) {
        const clean = headline.indexOf('Crown Dispatch:') === 0 ? headline : 'Crown Dispatch: ' + headline;
        g.gossipLog.unshift({ day: (g.world && g.world.day) || 1, text: clean });
        if (g.gossipLog.length > 24) g.gossipLog.length = 24;
      }
    }

    function registerDrivableCar(cfg) {
      const car = kit.buildParkedCar(cfg.paintHex, cfg.isSuv, cfg.id, Boolean(cfg.isConvertible));
      car.position.set(cfg.x, 0.02, cfg.z);
      car.rotation.y = cfg.yaw || 0;
      townGroup.add(car);
      tagInteractable(car, cfg.id);
      const carSpot = {
        id: cfg.id,
        title: cfg.title,
        floor: 0,
        category: 'town',
        shortcut: Boolean(cfg.shortcut),
        x: cfg.x, y: 0.02, z: cfg.z,
        radius: 3.9,
        actions: [
          {
            id: cfg.id + '_drive',
            type: 'drive_vehicle',
            vehicleId: cfg.id,
            label: 'Get In & Drive ' + cfg.title,
            hint: 'Drive across avenues, suburbs, farm, hospital & beachfront!',
            instant: true,
          },
          {
            id: cfg.id + '_chauffeur',
            type: 'chauffeur_drive',
            vehicleId: cfg.id,
            label: 'Have Chauffeur Lucien Drive Me...',
            hint: 'Ride in passenger seat while Lucien drives to any destination!',
            instant: true,
          },
          {
            id: cfg.id + '_passengers',
            type: 'invite_car_passengers',
            vehicleId: cfg.id,
            label: 'Invite Companions Into Car',
            hint: 'Board friends, courtiers or staff into passenger seats with you',
            instant: true,
          },
          {
            id: cfg.id + '_doors',
            type: 'toggle_car_doors',
            vehicleId: cfg.id,
            label: 'Open / Close Car Doors',
            hint: 'Swing driver & passenger doors open or shut',
            instant: true,
          },
          {
            id: cfg.id + '_headlights',
            type: 'toggle_car_headlights',
            vehicleId: cfg.id,
            label: 'Toggle Headlights ON / OFF',
            hint: 'Switch forward beam headlights on or off',
            instant: true,
          },
          {
            id: cfg.id + '_park_bay',
            type: 'park_nearest_bay',
            vehicleId: cfg.id,
            label: 'Park Cleanly in Nearest Lot Stall / Driveway',
            hint: 'Aligns cleanly into Hospital MD Lot, Visitor Lot, or Home Driveway',
            instant: true,
          },
          {
            id: cfg.id + '_horn',
            label: 'Sound Horn & Pose by Vehicle',
            hint: '+8 Fun & Royal Press Buzz',
            instant: true,
            onInstant: function (actCtx) {
              if (window.CrownAudio) window.CrownAudio.playHorn ? window.CrownAudio.playHorn() : window.CrownAudio.playSelect();
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 8 });
              if (cfg.gossipText) {
                recordDispatchGossip(actCtx, cfg.gossipText, 2, 1);
              }
              actCtx.toast('Beep beep! Press Drive anytime to cruise in ' + cfg.title + '.');
            },
          },
        ],
      };
      registerSpot(carSpot);
      vehicles.push({
        id: cfg.id,
        title: cfg.title,
        group: car,
        spot: carSpot,
        x: cfg.x,
        z: cfg.z,
        yaw: cfg.yaw || 0,
        radius: 1.45,
      });
      if (cfg.inDirectory) {
        townDirectory.push(carSpot);
      }
      return carSpot;
    }

    const clearWindowMat = kit.keepMat(new THREE.MeshPhysicalMaterial({
      color: 0xdff2fa,
      roughness: 0.08,
      metalness: 0.06,
      clearcoat: 0.9,
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
    }));
    const windowFrameMat = kit.keepMat(new THREE.MeshStandardMaterial({
      color: 0x2a2d34,
      roughness: 0.44,
      metalness: 0.48,
    }));

    function buildPiercedWallSeg(opts) {
      const axis = opts.axis; // 'x' (constant z, spans x) or 'z' (constant x, spans z)
      const sillGrp = opts.sillGrp;
      const wallGrp = opts.wallGrp;
      const colList = opts.colList;
      const yBase = opts.yBase || 0;
      const wallH = opts.wallH || 3.6;
      const sillH = typeof opts.sillH === 'number' ? Math.min(opts.sillH, wallH) : Math.min(0.78, wallH);
      const coord = opts.coord;
      const minSpan = Math.min(opts.minSpan, opts.maxSpan);
      const maxSpan = Math.max(opts.minSpan, opts.maxSpan);
      const thick = opts.thick || 0.28;
      const wMat = opts.wallMat || ivoryMat;
      const gMat = opts.glassMat || clearWindowMat;
      const fMat = opts.frameMat || windowFrameMat;
      const doCast = Boolean(opts.castShadow);
      const gaps = Array.isArray(opts.gaps) ? opts.gaps.slice() : [];

      gaps.sort(function (a, b) {
        return (a.center - a.w * 0.5) - (b.center - b.w * 0.5);
      });

      function addOrientedBox(targetGrp, wSpan, hSpan, posSpan, posY) {
        if (!targetGrp || wSpan <= 0.03 || hSpan <= 0.03) return;
        const bw = axis === 'x' ? wSpan : thick;
        const bd = axis === 'x' ? thick : wSpan;
        const bx = axis === 'x' ? posSpan : coord;
        const bz = axis === 'x' ? coord : posSpan;
        const m = new THREE.Mesh(new THREE.BoxGeometry(bw, hSpan, bd), wMat);
        m.position.set(bx, posY, bz);
        m.castShadow = doCast;
        m.receiveShadow = true;
        targetGrp.add(m);
      }

      function addOrientedCol(cSpan, cWidth) {
        if (!colList || cWidth <= 0.05) return;
        if (axis === 'x') {
          addBox(colList, cSpan, coord, cWidth, thick + 0.1, true);
        } else {
          addBox(colList, coord, cSpan, thick + 0.1, cWidth, true);
        }
      }

      function addOrientedMesh(targetGrp, wSpan, hSpan, tSpan, posSpan, posY, mat) {
        if (!targetGrp || wSpan <= 0.01 || hSpan <= 0.01) return;
        const bw = axis === 'x' ? wSpan : tSpan;
        const bd = axis === 'x' ? tSpan : wSpan;
        const bx = axis === 'x' ? posSpan : coord;
        const bz = axis === 'x' ? coord : posSpan;
        const m = new THREE.Mesh(new THREE.BoxGeometry(bw, hSpan, bd), mat);
        m.position.set(bx, posY, bz);
        targetGrp.add(m);
      }

      let cur = minSpan;
      for (let i = 0; i < gaps.length; i++) {
        const g = gaps[i];
        const g0 = Math.max(cur, g.center - g.w * 0.5);
        const g1 = Math.min(maxSpan, g.center + g.w * 0.5);
        if (g1 <= g0 + 0.1) continue;

        if (g0 - cur > 0.06) {
          const pw = g0 - cur;
          const pc = cur + pw * 0.5;
          if (sillH > 0.02) {
            addOrientedBox(sillGrp, pw, sillH, pc, yBase + sillH * 0.5);
          }
          if (wallH - sillH > 0.02) {
            addOrientedBox(wallGrp, pw, wallH - sillH, pc, yBase + sillH + (wallH - sillH) * 0.5);
          }
          addOrientedCol(pc, pw);
        }

        const gw = g1 - g0;
        const gc = (g0 + g1) * 0.5;
        if (g.type === 'door') {
          const doorTop = Math.min(wallH, g.top || 2.75);
          if (wallH - doorTop > 0.04) {
            addOrientedBox(wallGrp, gw, wallH - doorTop, gc, yBase + doorTop + (wallH - doorTop) * 0.5);
          }
        } else {
          // Pierced transparent window bay
          const winBot = typeof g.bottom === 'number' ? Math.max(0.18, g.bottom) : sillH;
          const winTop = typeof g.top === 'number' ? Math.min(wallH - 0.14, g.top) : Math.max(winBot + 0.85, wallH - 0.42);
          if (sillH > 0.02) {
            const baseSillTop = Math.min(sillH, winBot);
            addOrientedBox(sillGrp, gw, baseSillTop, gc, yBase + baseSillTop * 0.5);
            if (winBot > sillH + 0.02) {
              addOrientedBox(wallGrp, gw, winBot - sillH, gc, yBase + sillH + (winBot - sillH) * 0.5);
            }
          } else if (winBot > 0.02) {
            addOrientedBox(sillGrp, gw, winBot, gc, yBase + winBot * 0.5);
          }
          if (wallH - winTop > 0.04) {
            addOrientedBox(wallGrp, gw, wallH - winTop, gc, yBase + winTop + (wallH - winTop) * 0.5);
          }
          const wh = winTop - winBot;
          if (wh > 0.2) {
            const wy = yBase + winBot + wh * 0.5;
            addOrientedMesh(wallGrp, gw - 0.04, wh, 0.045, gc, wy, gMat);
            // Slim window frame & mullions
            addOrientedMesh(wallGrp, gw, 0.07, thick + 0.04, gc, yBase + winBot + 0.03, fMat);
            addOrientedMesh(wallGrp, gw, 0.07, thick + 0.04, gc, yBase + winTop - 0.03, fMat);
            addOrientedMesh(wallGrp, 0.07, wh, thick + 0.03, g0 + 0.035, wy, fMat);
            addOrientedMesh(wallGrp, 0.07, wh, thick + 0.03, g1 - 0.035, wy, fMat);
            if (gw >= 1.9 && g.mullions !== false) {
              const mCount = Math.max(1, Math.floor(gw / 1.55));
              for (let mi = 1; mi <= mCount; mi++) {
                const mx = g0 + (mi / (mCount + 1)) * gw;
                addOrientedMesh(wallGrp, 0.05, wh, 0.08, mx, wy, fMat);
              }
            }
          }
          addOrientedCol(gc, gw);
        }
        cur = g1;
      }

      if (maxSpan - cur > 0.06) {
        const pw = maxSpan - cur;
        const pc = cur + pw * 0.5;
        if (sillH > 0.02) {
          addOrientedBox(sillGrp, pw, sillH, pc, yBase + sillH * 0.5);
        }
        if (wallH - sillH > 0.02) {
          addOrientedBox(wallGrp, pw, wallH - sillH, pc, yBase + sillH + (wallH - sillH) * 0.5);
        }
        addOrientedCol(pc, pw);
      }
    }

    function buildPiercedWallX(opts) {
      opts.axis = 'x';
      return buildPiercedWallSeg(opts);
    }

    function buildPiercedWallZ(opts) {
      opts.axis = 'z';
      return buildPiercedWallSeg(opts);
    }

    function buildAutoWallGaps(spanLen, center, hasDoor, doorW, wallH, allowWindows, customWindows, isAllGlass) {
      const gaps = [];
      if (hasDoor) {
        gaps.push({ type: 'door', center: center, w: doorW, top: Math.min(wallH - 0.2, 2.75) });
      }
      if (Array.isArray(customWindows)) {
        for (let i = 0; i < customWindows.length; i++) {
          gaps.push(customWindows[i]);
        }
        return gaps;
      }
      if (isAllGlass) {
        const gTop = Math.max(1.5, wallH - 0.25);
        if (hasDoor) {
          const leftW = spanLen * 0.5 - doorW * 0.5 - 0.6;
          if (leftW >= 1.2) {
            gaps.push({ type: 'window', center: center - doorW * 0.5 - 0.3 - leftW * 0.5, w: leftW, bottom: 0.25, top: gTop });
            gaps.push({ type: 'window', center: center + doorW * 0.5 + 0.3 + leftW * 0.5, w: leftW, bottom: 0.25, top: gTop });
          }
        } else {
          gaps.push({ type: 'window', center: center, w: Math.max(1.5, spanLen - 0.8), bottom: 0.25, top: gTop });
        }
        return gaps;
      }
      if (!allowWindows || spanLen < 6.4 || wallH < 2.6) return gaps;
      const wTop = Math.min(wallH - 0.42, 2.85);
      if (hasDoor) {
        const wingW = spanLen * 0.5 - doorW * 0.5;
        if (wingW >= 2.6) {
          const winW = Math.min(3.8, wingW - 1.0);
          const off = doorW * 0.5 + wingW * 0.5;
          gaps.push({ type: 'window', center: center - off, w: winW, bottom: 0.78, top: wTop });
          gaps.push({ type: 'window', center: center + off, w: winW, bottom: 0.78, top: wTop });
        }
      } else if (spanLen >= 13.5) {
        const winW = Math.min(3.6, (spanLen - 4.0) * 0.36);
        gaps.push({ type: 'window', center: center - spanLen * 0.25, w: winW, bottom: 0.78, top: wTop });
        gaps.push({ type: 'window', center: center + spanLen * 0.25, w: winW, bottom: 0.78, top: wTop });
      } else {
        const winW = Math.min(4.2, spanLen - 2.6);
        if (winW >= 1.6) {
          gaps.push({ type: 'window', center: center, w: winW, bottom: 0.78, top: wTop });
        }
      }
      return gaps;
    }

    /**
     * Sims-4 Enterable Architectural Lot Builder (Pierced Windows + Directional Cutaway Walls)
     */
    function addEnterableLot(cfg) {
      const w = cfg.w;
      const d = cfg.d;
      const wallH = cfg.wallH || 3.6;
      const roofBaseY = typeof cfg.roofY === 'number' ? cfg.roofY : wallH;
      const sillH = typeof cfg.sillH === 'number' ? cfg.sillH : (cfg.wallMat === glassMat ? 0.25 : 0.78);
      const cx = cfg.x;
      const cz = cfg.z;
      const baseFloorY = 0.12;

      const lotPad = new THREE.Mesh(new THREE.BoxGeometry(w + 2.2, 0.08, d + 2.2), sidewalkMat);
      lotPad.position.set(cx, 0.04, cz);
      lotPad.receiveShadow = true;
      townGroup.add(lotPad);

      const floor = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), cfg.floorMat || tileFloorMat);
      floor.position.set(cx, 0.06, cz);
      floor.receiveShadow = true;
      townGroup.add(floor);

      const wallMat = cfg.wallMat || ivoryMat;
      const isAllGlass = wallMat === glassMat;
      const allowWindows = cfg.windows !== false;
      const customWins = cfg.windowGaps || {};
      const doorW = cfg.doorW || 2.6;
      const doorFace = cfg.doorFace || 'S';

      const wallNGrp = new THREE.Group();
      const wallSGrp = new THREE.Group();
      const wallEGrp = new THREE.Group();
      const wallWGrp = new THREE.Group();
      townGroup.add(wallNGrp, wallSGrp, wallEGrp, wallWGrp);

      buildPiercedWallX({
        sillGrp: townGroup,
        wallGrp: wallNGrp,
        colList: sharedColliders,
        yBase: 0,
        wallH: wallH,
        sillH: sillH,
        coord: cz - d * 0.5,
        minSpan: cx - w * 0.5,
        maxSpan: cx + w * 0.5,
        thick: 0.28,
        wallMat: isAllGlass ? ivoryMat : wallMat,
        glassMat: clearWindowMat,
        gaps: buildAutoWallGaps(w, cx, doorFace.indexOf('N') !== -1, doorW, wallH, allowWindows, customWins.N, isAllGlass),
      });
      buildPiercedWallX({
        sillGrp: townGroup,
        wallGrp: wallSGrp,
        colList: sharedColliders,
        yBase: 0,
        wallH: wallH,
        sillH: sillH,
        coord: cz + d * 0.5,
        minSpan: cx - w * 0.5,
        maxSpan: cx + w * 0.5,
        thick: 0.28,
        wallMat: isAllGlass ? ivoryMat : wallMat,
        glassMat: clearWindowMat,
        gaps: buildAutoWallGaps(w, cx, doorFace.indexOf('S') !== -1, doorW, wallH, allowWindows, customWins.S, isAllGlass),
      });
      buildPiercedWallZ({
        sillGrp: townGroup,
        wallGrp: wallWGrp,
        colList: sharedColliders,
        yBase: 0,
        wallH: wallH,
        sillH: sillH,
        coord: cx - w * 0.5,
        minSpan: cz - d * 0.5,
        maxSpan: cz + d * 0.5,
        thick: 0.28,
        wallMat: isAllGlass ? ivoryMat : wallMat,
        glassMat: clearWindowMat,
        gaps: buildAutoWallGaps(d, cz, doorFace.indexOf('W') !== -1, doorW, wallH, allowWindows, customWins.W, isAllGlass),
      });
      buildPiercedWallZ({
        sillGrp: townGroup,
        wallGrp: wallEGrp,
        colList: sharedColliders,
        yBase: 0,
        wallH: wallH,
        sillH: sillH,
        coord: cx + w * 0.5,
        minSpan: cz - d * 0.5,
        maxSpan: cz + d * 0.5,
        thick: 0.28,
        wallMat: isAllGlass ? ivoryMat : wallMat,
        glassMat: clearWindowMat,
        gaps: buildAutoWallGaps(d, cz, doorFace.indexOf('E') !== -1, doorW, wallH, allowWindows, customWins.E, isAllGlass),
      });

      // Articulated Swinging Entrance Doors on every town building doorway (open automatically on foot OR when driving up!)
      if (!cfg.noDoors && typeof kit.buildHingedDoors === 'function') {
        const doorLeafCol = cfg.doorColor || (wallMat === clubDarkMat ? 0x2b1d36 : 0xfaf2e4);
        const doorFrame = wallMat === brickMat || wallMat === clubDarkMat ? ivoryMat : (isAllGlass ? ivoryMat : wallMat);
        for (let fi = 0; fi < doorFace.length; fi++) {
          const df = doorFace[fi];
          let dpx = cx;
          let dpz = cz;
          let dRot = 0;
          if (df === 'S') { dpz = cz + d * 0.5; dRot = 0; }
          else if (df === 'N') { dpz = cz - d * 0.5; dRot = Math.PI; }
          else if (df === 'E') { dpx = cx + w * 0.5; dRot = Math.PI * 0.5; }
          else if (df === 'W') { dpx = cx - w * 0.5; dRot = -Math.PI * 0.5; }
          else continue;
          const doorsObj = kit.buildHingedDoors({
            width: Math.max(1.8, doorW - 0.08),
            height: Math.min(wallH - 0.35, 2.65),
            count: doorW >= 1.9 ? 2 : 1,
            frameMat: doorFrame,
            leafColor: doorLeafCol,
            handleMat: goldMat,
            glassMat: clearWindowMat,
            filigree: doorW >= 2.2,
          });
          doorsObj.group.position.set(dpx, baseFloorY, dpz);
          doorsObj.group.rotation.y = dRot;
          townGroup.add(doorsObj.group);
          const doorId = 'door_' + cfg.id + '_' + df;
          tagInteractable(doorsObj.leftPivot, doorId);
          if (doorsObj.rightPivot) tagInteractable(doorsObj.rightPivot, doorId);
          doorsObj.group.userData.noMerge = true;
          doorsObj.group.userData.noFreeze = true;
          dynamicNodes.push(doorsObj.group);
          townDoors.push({
            id: doorId,
            title: cfg.title + ' Doors',
            x: dpx,
            y: baseFloorY,
            z: dpz,
            radius: 4.0,
            doors: doorsObj,
            openRatio: 0,
            manualOpen: false,
          });
        }
      }

      const roofGrp = new THREE.Group();
      if (cfg.flatRoof) {
        const slab = new THREE.Mesh(new THREE.BoxGeometry(w + 0.8, 0.45, d + 0.8), cfg.roofMat || slateRoofMat);
        slab.position.set(cx, roofBaseY + 0.22, cz);
        slab.castShadow = true;
        roofGrp.add(slab);
        const cornice = new THREE.Mesh(new THREE.BoxGeometry(w + 1.1, 0.18, d + 1.1), ivoryMat);
        cornice.position.set(cx, roofBaseY + 0.48, cz);
        roofGrp.add(cornice);
      } else {
        const gable = kit.buildGableRoof(w, d, cfg.pitchH || 2.15, cfg.roofMat || terracottaMat, ivoryMat, {
          chimney: cfg.chimney !== false,
          dormer: Boolean(cfg.dormer),
          cupola: Boolean(cfg.cupola),
        });
        gable.position.set(cx, roofBaseY - 0.02, cz);
        roofGrp.add(gable);
      }
      townGroup.add(roofGrp);

      const sign = kit.buildPlotSign(cfg.signTitle || cfg.title, cfg.signColor);
      if (doorFace === 'E') {
        sign.position.set(cx + w * 0.5 + 1.35, 0, cz - doorW * 0.82);
        sign.rotation.y = Math.PI * 0.5;
      } else if (doorFace === 'W') {
        sign.position.set(cx - w * 0.5 - 1.35, 0, cz - doorW * 0.82);
        sign.rotation.y = -Math.PI * 0.5;
      } else if (doorFace === 'N') {
        sign.position.set(cx + doorW * 0.85, 0, cz - d * 0.5 - 1.25);
        sign.rotation.y = Math.PI;
      } else {
        sign.position.set(cx + doorW * 0.85, 0, cz + d * 0.5 + 1.25);
      }
      townGroup.add(sign);

      walkableFloors.push({
        minX: cx - w * 0.5,
        maxX: cx + w * 0.5,
        minZ: cz - d * 0.5,
        maxZ: cz + d * 0.5,
        y: baseFloorY,
      });

      cutaways.push({
        minX: cx - w * 0.5 - 0.6,
        maxX: cx + w * 0.5 + 0.6,
        minZ: cz - d * 0.5 - 0.6,
        maxZ: cz + d * 0.5 + 0.6,
        cx: cx,
        cz: cz,
        roofGrp: roofGrp,
        wallN: wallNGrp,
        wallS: wallSGrp,
        wallE: wallEGrp,
        wallW: wallWGrp,
        y2Thresh: cfg.y2Thresh,
        y3Thresh: cfg.y3Thresh,
        y4Thresh: cfg.y4Thresh,
      });

      townZones.push({
        minX: cx - w * 0.5 - 0.5,
        maxX: cx + w * 0.5 + 0.5,
        minZ: cz - d * 0.5 - 0.5,
        maxZ: cz + d * 0.5 + 0.5,
        label: cfg.title,
      });

      const lotCat = cfg.dirCategory || cfg.category || 'town';
      const customActs = Array.isArray(cfg.actions) ? cfg.actions : [];
      if (customActs.length > 0) {
        registerSpot({
          id: cfg.id,
          title: cfg.title,
          floor: 0,
          category: lotCat,
          shortcut: Boolean(cfg.shortcut),
          x: cx,
          y: baseFloorY,
          z: cz,
          radius: Math.max(4.4, Math.min(w, d) * 0.62),
          actions: customActs,
        });
      }

      const entrySpotId = cfg.id + '_plot_visit';
      const teleX = doorFace === 'E' ? cx + 2.4 : doorFace === 'W' ? cx - 2.4 : cx;
      const teleZ = doorFace.indexOf('S') !== -1 ? cz + d * 0.28 : doorFace.indexOf('N') !== -1 ? cz - d * 0.28 : cz;
      const teleYaw = doorFace === 'E' ? -Math.PI * 0.5 : doorFace === 'W' ? Math.PI * 0.5 : Math.PI;
      const dirEntry = {
        id: entrySpotId,
        title: cfg.title,
        floor: 0,
        category: lotCat,
        x: cx,
        y: baseFloorY,
        z: cz,
        radius: 3.0,
        isDirectoryOnly: true,
        actions: [
          {
            id: 'visit_' + cfg.id,
            label: 'Visit & Walk Inside ' + cfg.title,
            hint: cfg.subtitle || 'Explore & use interactive plot',
            instant: true,
            onInstant: function (actCtx) {
              actCtx.playerCtrl.teleport(teleX, teleZ, teleYaw, baseFloorY);
              actCtx.toast('Arrived at ' + cfg.title);
            },
          },
        ].concat(customActs),
      };
      registerSpot(dirEntry);
      townDirectory.push(dirEntry);

      return {
        cx: cx,
        cz: cz,
        y: baseFloorY,
        w: w,
        d: d,
        roofGrp: roofGrp,
        wallNGrp: wallNGrp,
        wallSGrp: wallSGrp,
        wallEGrp: wallEGrp,
        wallWGrp: wallWGrp,
      };
    }

    function addPicketYard(cx, cz, frontEdgeX, minZ, maxZ) {
      [-1, 1].forEach(function (side) {
        const segLen = (maxZ - minZ) * 0.5 - 1.6;
        const railZ = side < 0 ? minZ + segLen * 0.5 : maxZ - segLen * 0.5;
        const fence = kit.buildPicketFence(segLen, 0.88, ivoryMat);
        fence.position.set(frontEdgeX, 0, railZ);
        fence.rotation.y = Math.PI * 0.5;
        townGroup.add(fence);
        addBox(sharedColliders, frontEdgeX, railZ, 0.25, segLen);
      });
      [-2.8, 2.8].forEach(function (sz) {
        const bush = new THREE.Group();
        bush.position.set(frontEdgeX - 0.75, 0, cz + sz);
        kit.addMesh(bush, kit.g.sphere1, boxwoodMat, 0.92, 0.78, 0.92, 0, 0.36, 0);
        kit.addMesh(bush, kit.g.sphere1, boxwoodMat, 0.68, 0.62, 0.68, 0.16, 0.62, -0.10);
        kit.addMesh(bush, kit.g.sphere1, kit.palette.fabricColors.rose, 0.16, 0.14, 0.16, -0.18, 0.58, 0.22);
        kit.addMesh(bush, kit.g.sphere1, kit.palette.fabricColors.rose, 0.14, 0.14, 0.14, 0.22, 0.52, -0.18);
        townGroup.add(bush);
      });
    }

    // -----------------------------------------------------------
    // 2. ROYAL MOTORCADE: 2 PALACE AUTO PAVILIONS + COURTYARD ROADSTER
    // -----------------------------------------------------------
    const westPav = kit.buildAutoPavilion(9.2, 7.6);
    westPav.position.set(-38.8, 0, -22.5);
    townGroup.add(westPav);
    const eastPav = kit.buildAutoPavilion(9.2, 7.6);
    eastPav.position.set(38.8, 0, -22.5);
    townGroup.add(eastPav);

    townZones.push({ minX: -43.5, maxX: -34.0, minZ: -26.5, maxZ: -18.5, label: 'West Royal Auto Pavilion' });
    townZones.push({ minX: 34.0, maxX: 43.5, minZ: -26.5, maxZ: -18.5, label: 'East Royal Auto Pavilion' });

    registerDrivableCar({
      id: 'royal_palace_car',
      title: 'Royal Pearl Convertible Roadster',
      x: 12.2, z: 36.2, yaw: -Math.PI * 0.5,
      paintHex: '#f6ebd8', isSuv: false, isConvertible: true, shortcut: true, inDirectory: true,
      gossipText: 'Crown Princess turns heads in her open-top Pearl Convertible Roadster!',
    });
    registerDrivableCar({
      id: 'royal_palace_limo',
      title: 'Obsidian Royal Ceremonial Limousine',
      x: -40.8, z: -22.5, yaw: 0,
      paintHex: '#1d1f28', isSuv: true, isConvertible: false, shortcut: true, inDirectory: true,
      gossipText: 'Royal Ceremonial Limousine rolled out from the West Auto Pavilion!',
    });
    registerDrivableCar({
      id: 'royal_palace_coupe',
      title: 'Burgundy Crown Sport Coupe',
      x: -36.8, z: -22.5, yaw: 0,
      paintHex: '#9c223c', isSuv: false, isConvertible: true, shortcut: false, inDirectory: true,
      gossipText: 'Speeding royalty! Crimson Sport Coupe spotted leaving the Palace!',
    });
    registerDrivableCar({
      id: 'royal_palace_tourer',
      title: 'Sapphire Riviera Touring Sedan',
      x: 36.8, z: -22.5, yaw: 0,
      paintHex: '#2c4e70', isSuv: false, isConvertible: false, shortcut: false, inDirectory: true,
    });
    registerDrivableCar({
      id: 'royal_palace_suv',
      title: 'Champagne State Royal SUV',
      x: 40.8, z: -22.5, yaw: 0,
      paintHex: '#f0e6d2', isSuv: true, isConvertible: false, shortcut: false, inDirectory: true,
    });

    // -----------------------------------------------------------
    // 3. 4 AUTHENTIC 3-BEDROOM + 2-BATHROOM MIDDLE-CLASS HOUSES + CARS
    // -----------------------------------------------------------
    const middleHouses = [
      { id: 'mid_house_1', title: 'Elmwood 3-Bedroom Villa', x: -83.0, z: 9.8, carHex: '#e2d7c5', isSuv: false, wall: skyWallMat, tone: 'sapphire', roof: slateRoofMat },
      { id: 'mid_house_2', title: 'Lavender Gables 3-Bed Home', x: -83.0, z: 28.5, carHex: '#d998a8', isSuv: false, wall: pastelPinkWall, tone: 'rose', roof: slateRoofMat },
      { id: 'mid_house_3', title: 'Oakridge 3-Bedroom House', x: -111.0, z: 9.8, carHex: '#4f6d9a', isSuv: false, wall: mintWallMat, tone: 'emerald', roof: terracottaMat },
      { id: 'mid_house_4', title: 'Coastal Crest 3-Bed Family Home', x: -111.0, z: 28.5, carHex: '#3c5a4f', isSuv: true, wall: butterWallMat, tone: 'champagne', roof: terracottaMat },
    ];

    middleHouses.forEach(function (mh, mIdx) {
      const lot = addEnterableLot({
        id: mh.id,
        title: mh.title,
        signTitle: mh.title,
        signColor: '#2c3d4f',
        subtitle: '3 Bedrooms, 2 Full Bathrooms, Kitchen, Lounge & Car outside',
        dirCategory: 'cottages',
        x: mh.x,
        z: mh.z,
        w: 14.2,
        d: 11.2,
        wallH: 3.6,
        pitchH: 2.15,
        dormer: true,
        chimney: true,
        doorFace: 'E',
        doorW: 2.5,
        floorMat: tileFloorMat,
        wallMat: mh.wall,
        roofMat: mh.roof,
      });

      const cx = lot.cx;
      const cz = lot.cz;
      const y = lot.y;

      // Covered Front Porch + White Picket Yard facing East Road
      const porch = kit.buildFrontPorch(6.6, 2.2, ivoryMat);
      porch.rotation.y = Math.PI * 0.5;
      porch.position.set(cx + lot.w * 0.5 + 1.1, 0, cz);
      townGroup.add(porch);
      addPicketYard(cx, cz, cx + lot.w * 0.5 + 2.6, cz - 5.2, cz + 5.2);

      // Paved Driveway + Drivable Family Car outside
      const driveX = cx + 11.6;
      const driveZ = cz + 3.2;
      const driveway = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.0), driveMat);
      driveway.rotation.x = -Math.PI / 2;
      driveway.position.set(driveX, 0.02, driveZ);
      townGroup.add(driveway);

      registerDrivableCar({
        id: mh.id + '_car',
        title: mh.title + ' Family Car',
        x: driveX, z: driveZ, yaw: Math.PI * 0.5,
        paintHex: mh.carHex, isSuv: mh.isSuv, isConvertible: false, shortcut: mIdx === 0, inDirectory: false,
        gossipText: 'Princess spotted cruising in a suburban family car along Willow Creek Lane!',
      });

      // Partitioned 3-Bedroom + 2-Bathroom + Living/Kitchen Floorplan!
      // West Bedroom Column (`x = cx - 2.6`, divided into 3 real bedrooms with doorways)
      addWallZ(townGroup, sharedColliders, 0, 3.3, cx - 2.6, cz - 5.5, cz - 1.8, cz - 3.6, 1.5, 0.22, mh.wall);
      addWallZ(townGroup, sharedColliders, 0, 3.3, cx - 2.6, cz - 1.8, cz + 1.9, cz + 0.0, 1.5, 0.22, mh.wall);
      addWallZ(townGroup, sharedColliders, 0, 3.3, cx - 2.6, cz + 1.9, cz + 5.5, cz + 3.6, 1.5, 0.22, mh.wall);
      addWallX(townGroup, sharedColliders, 0, 3.3, cz - 1.8, cx - 7.0, cx - 2.6, null, 0, 0.22, mh.wall);
      addWallX(townGroup, sharedColliders, 0, 3.3, cz + 1.9, cx - 7.0, cx - 2.6, null, 0, 0.22, mh.wall);

      // Central Enclosed Bathroom #1 (North) & Bathroom #2 (South)
      addWallZ(townGroup, sharedColliders, 0, 3.3, cx + 1.2, cz - 5.5, cz - 2.4, null, 0, 0.22, mh.wall);
      addWallX(townGroup, sharedColliders, 0, 3.3, cz - 2.4, cx - 2.6, cx + 1.2, cx - 0.1, 1.4, 0.22, mh.wall);
      addWallZ(townGroup, sharedColliders, 0, 3.3, cx + 1.2, cz + 2.4, cz + 5.5, null, 0, 0.22, mh.wall);
      addWallX(townGroup, sharedColliders, 0, 3.3, cz + 2.4, cx - 2.6, cx + 1.2, cx - 0.1, 1.4, 0.22, mh.wall);

      // 3 Separate Bedrooms with Beds, Bookshelf & Wardrobe
      placeBed(townGroup, sharedColliders, {
        id: mh.id + '_bed_1', title: mh.title + ' Master Bedroom #1', floor: 0, cottage: true,
        x: cx - 5.4, y: y, z: cz - 3.7, yaw: Math.PI * 0.5, tone: mh.tone, w: 1.65, d: 2.15, noSideTable: true,
      });
      placeBed(townGroup, sharedColliders, {
        id: mh.id + '_bed_2', title: mh.title + ' Family Bedroom #2', floor: 0, cottage: true,
        x: cx - 5.4, y: y, z: cz + 0.0, yaw: Math.PI * 0.5, tone: 'rose', w: 1.55, d: 2.1, noSideTable: true,
      });
      placeBed(townGroup, sharedColliders, {
        id: mh.id + '_bed_3', title: mh.title + ' Guest Bedroom #3', floor: 0, cottage: true,
        x: cx - 5.4, y: y, z: cz + 3.7, yaw: Math.PI * 0.5, tone: 'champagne', w: 1.55, d: 2.1, noSideTable: true,
      });
      const mwWard = kit.buildWardrobe(mh.id + '_ward', true);
      mwWard.position.set(cx - 3.9, y, cz - 5.05);
      townGroup.add(mwWard);
      addBox(sharedColliders, cx - 3.9, cz - 5.05, 1.4, 0.65);

      // Enclosed Full Bathroom #1 (North: Toilet + Vanity Sink + Bathtub)
      placeToilet(townGroup, sharedColliders, {
        id: mh.id + '_toilet_1', title: mh.title + ' Master Bath Toilet', floor: 0, rustic: true,
        x: cx - 1.9, y: y, z: cz - 4.85, yaw: 0,
      });
      placeVanitySink(townGroup, sharedColliders, {
        id: mh.id + '_sink_1', title: mh.title + ' Master Bath Vanity', floor: 0, rustic: true,
        x: cx - 0.1, y: y, z: cz - 4.95, yaw: 0,
      });
      if (placeTub) {
        placeTub(townGroup, sharedColliders, {
          id: mh.id + '_tub_1', title: mh.title + ' Master Bathtub', floor: 0, rustic: true,
          x: cx - 1.3, y: y, z: cz - 3.45, yaw: 0, exitZOffset: 0.95,
        });
      }

      // Enclosed Bathroom #2 (South: Toilet + Vanity Sink + Walk-in Rain Shower)
      placeToilet(townGroup, sharedColliders, {
        id: mh.id + '_toilet_2', title: mh.title + ' Washroom #2 Toilet', floor: 0, rustic: true,
        x: cx - 1.9, y: y, z: cz + 4.85, yaw: Math.PI,
      });
      placeVanitySink(townGroup, sharedColliders, {
        id: mh.id + '_sink_2', title: mh.title + ' Washroom #2 Vanity', floor: 0, rustic: true,
        x: cx - 0.1, y: y, z: cz + 4.95, yaw: Math.PI,
      });
      if (placeShower) {
        placeShower(townGroup, sharedColliders, {
          id: mh.id + '_shower_2', title: mh.title + ' Bathroom #2 Rain Shower', floor: 0, rustic: true,
          x: cx - 1.5, y: y, z: cz + 3.4, yaw: Math.PI * 0.5, exitZOffset: 1.0,
        });
      }

      // East Open-Plan Kitchen (Stove, French-Door Fridge, Breakfast Island) & Living Salon
      const kCounter = kit.buildKitchenCounter(mh.id + '_stove', true);
      kCounter.position.set(cx + 3.6, y, cz - 4.8);
      townGroup.add(kCounter);
      tagInteractable(kCounter, mh.id + '_stove');
      addBox(sharedColliders, cx + 3.6, cz - 4.8, 3.0, 0.9);
      registerSpot({
        id: mh.id + '_stove',
        title: mh.title + ' Kitchen',
        floor: 0,
        category: 'cottages',
        x: cx + 3.6, y: y, z: cz - 4.8,
        radius: 3.0,
        actions: [
          {
            id: mh.id + '_cook',
            label: 'Cook Home-Style Brunch at Stove',
            hint: '+16 Food/s & +7 Fun/s',
            pose: 'cook',
            anchor: { x: cx + 3.6, y: y, z: cz - 3.7, yaw: Math.PI, floorY: y, exitX: cx + 3.6, exitZ: cz - 3.7, exitYaw: Math.PI },
            rates: { hunger: 16, fun: 7 },
            statusText: 'Cooking inside ' + mh.title + '...',
          },
          {
            id: mh.id + '_plate_home_meal',
            label: 'Plate Homemade Pasta & Bread to Carry to Table',
            hint: 'Carry real homemade food plate to the breakfast bar & sit to eat (+52 Food)',
            instant: true,
            onInstant: function (actCtx) {
              if (actCtx.orderFood) {
                actCtx.orderFood({
                  id: mh.id + '_home_meal',
                  name: 'Homemade Brunch & Fresh Toast',
                  cost: 0,
                  nutrition: 52,
                  fun: 16,
                  plateHex: 0xd97706,
                  drinkHex: 0xf59e0b,
                  mode: 'home',
                }, actCtx);
              }
            },
          },
          {
            id: mh.id + '_pour_home_drink',
            label: 'Pour Warm Cocoa / Herbal Tea Mug',
            hint: 'Carry mug in hand & sip at the breakfast island or sofa (+18 Food)',
            instant: true,
            onInstant: function (actCtx) {
              if (actCtx.orderFood) {
                actCtx.orderFood({
                  id: mh.id + '_home_cocoa',
                  name: 'Warm Homestyle Herbal Tea & Cocoa',
                  cost: 0,
                  nutrition: 18,
                  fun: 14,
                  drinkHex: 0x78350f,
                  mode: 'drink',
                }, actCtx);
              }
            },
          },
        ],
      });

      const mhFridgeId = mh.id + '_fridge';
      const fridge = kit.buildFridge(true);
      fridge.position.set(cx + 6.1, y, cz - 4.8);
      townGroup.add(fridge);
      tagInteractable(fridge, mhFridgeId);
      addBox(sharedColliders, cx + 6.1, cz - 4.8, 0.95, 0.78);
      registerSpot({
        id: mhFridgeId,
        title: mh.title + ' Refrigerator',
        floor: 0,
        category: 'cottages',
        x: cx + 6.1, y: y, z: cz - 3.7,
        radius: 2.9,
        actions: window.CrownInteract && window.CrownInteract.buildFridgeActions
          ? window.CrownInteract.buildFridgeActions(mhFridgeId, mh.title + ' Fridge')
          : [],
      });

      const island = kit.buildModernBreakfastIsland();
      island.position.set(cx + 3.6, y, cz - 2.3);
      townGroup.add(island);
      tagInteractable(island, mh.id + '_island');
      addBox(sharedColliders, cx + 3.6, cz - 2.3, 2.5, 1.0);
      const mhBarSeats = [
        { x: cx + 3.1, y: y, z: cz - 1.54, yaw: Math.PI, rigOffsetY: -0.20, floorY: y, exitX: cx + 3.1, exitZ: cz - 0.8, exitYaw: 0, approachX: cx + 3.1, approachZ: cz - 0.85 },
        { x: cx + 3.85, y: y, z: cz - 1.54, yaw: Math.PI, rigOffsetY: -0.20, floorY: y, exitX: cx + 3.85, exitZ: cz - 0.8, exitYaw: 0, approachX: cx + 3.85, approachZ: cz - 0.85 },
        { x: cx + 4.5, y: y, z: cz - 1.54, yaw: Math.PI, rigOffsetY: -0.20, floorY: y, exitX: cx + 4.5, exitZ: cz - 0.8, exitYaw: 0, approachX: cx + 4.5, approachZ: cz - 0.85 },
      ];
      registerSpot({
        id: mh.id + '_island',
        title: mh.title + ' Breakfast Bar',
        floor: 0,
        category: 'cottages',
        x: cx + 3.6, y: y, z: cz - 2.3,
        radius: 3.0,
        seats: mhBarSeats,
        actions: [
          {
            id: mh.id + '_eat_bar',
            label: 'Sit at Breakfast Bar & Eat',
            hint: '+18 Food/s & +6 Fun/s',
            pose: 'eat',
            anchor: {
              x: cx + 3.1, y: y, z: cz - 1.54, yaw: Math.PI, rigOffsetY: -0.20, floorY: y, exitX: cx + 3.1, exitZ: cz - 0.8, exitYaw: 0,
              partnerAnchor: mhBarSeats[1],
              seats: mhBarSeats,
            },
            rates: { hunger: 18, fun: 6 },
            statusText: 'Dining at ' + mh.title + ' breakfast island...',
          },
          {
            id: mh.id + '_call_meal',
            label: 'Call Household to Breakfast',
            hint: 'Each member sits in their own separate stool!',
            type: 'call_to_meal',
            spotId: mh.id + '_island',
          },
        ],
      });

      const mhRug = kit.buildRug(3.6, 3.0, mh.tone);
      mhRug.position.set(cx + 3.8, y, cz + 2.8);
      townGroup.add(mhRug);

      const mhCoffee = kit.buildCoffeeTable(true);
      mhCoffee.position.set(cx + 3.8, y, cz + 2.85);
      townGroup.add(mhCoffee);
      addBox(sharedColliders, cx + 3.8, cz + 2.85, 1.35, 0.75);

      placeSofa(townGroup, sharedColliders, {
        id: mh.id + '_sofa', title: mh.title + ' Living Sofa', floor: 0, cottage: true,
        x: cx + 3.8, y: y, z: cz + 4.4, yaw: 0, tone: mh.tone, w: 2.3,
      });
      placeArmchair(townGroup, sharedColliders, {
        id: mh.id + '_chair', title: mh.title + ' Reading Armchair', floor: 0, cottage: true,
        x: cx + 5.7, y: y, z: cz + 2.8, yaw: -Math.PI * 0.5, tone: 'rose',
      });
      const tv = kit.buildWallTVConsole(true, mh.id + '_tv');
      tv.position.set(cx + 3.8, y, cz + 1.15);
      townGroup.add(tv);
      tvScreens.push(tv);
      tagInteractable(tv, mh.id + '_tv');
      addBox(sharedColliders, cx + 3.8, cz + 1.15, 1.8, 0.5);
      registerSpot({
        id: mh.id + '_tv',
        title: mh.title + ' Smart TV Console',
        floor: 0,
        category: 'cottages',
        x: cx + 3.8, y: y, z: cz + 1.15,
        radius: 3.4,
        actions: [
          {
            id: mh.id + '_watch_tv',
            label: 'Lounge & Watch Riviera Court Drama',
            hint: '+16 Fun/s & +5 Energy/s',
            pose: 'sofa',
            anchor: { x: cx + 3.8, y: y, z: cz + 4.48, yaw: Math.PI, rigOffsetY: -0.45, floorY: y, exitX: cx + 3.8, exitZ: cz + 3.4, exitYaw: 0 },
            rates: { fun: 16, energy: 5 },
            statusText: 'Watching TV in ' + mh.title + '...',
          },
        ],
      });

      const shelf = kit.buildBookshelf(mh.id + '_shelf', true);
      shelf.position.set(cx + 2.1, y, cz + 4.95);
      townGroup.add(shelf);
      tagInteractable(shelf, mh.id + '_shelf');
      addBox(sharedColliders, cx + 2.1, cz + 4.95, 1.5, 0.5);
      registerSpot({
        id: mh.id + '_shelf',
        title: mh.title + ' Family Bookshelf',
        floor: 0,
        category: 'cottages',
        x: cx + 2.1, y: y, z: cz + 4.95,
        radius: 3.0,
        actions: [
          {
            id: mh.id + '_read_shelf',
            label: 'Hold Book & Read Suburban Novel',
            hint: '+10 Poise/s & +10 Fun/s',
            pose: 'read',
            anchor: { x: cx + 2.1, y: y, z: cz + 3.85, yaw: 0, floorY: y, exitX: cx + 2.1, exitZ: cz + 3.85, exitYaw: 0 },
            rates: { composure: 10, fun: 10 },
            statusText: 'Reading beside ' + mh.title + ' bookshelf...',
          },
        ],
      });

      const mhChand = kit.buildChandelier(0.75);
      mhChand.position.set(cx + 3.6, y + 2.95, cz + 0.5);
      lot.roofGrp.add(mhChand);
    });

    // -----------------------------------------------------------
    // 3B. 4 ENTERABLE 2-BEDROOM STONE MANSIONETTES (Willow Creek North, z = -21.0)
    // -----------------------------------------------------------
    const mansionettes = [
      { id: 'mansionette_1', title: 'Ashford 2-Bedroom Mansionette', x: -79.5, z: -21.0, carHex: '#7e303c', tone: 'crimson' },
      { id: 'mansionette_2', title: 'Bellevue 2-Bed Mansionette', x: -95.5, z: -21.0, carHex: null, tone: 'sapphire' },
      { id: 'mansionette_3', title: 'Wisteria 2-Bed Mansionette', x: -111.5, z: -21.0, carHex: '#4f6d9a', tone: 'lavender' },
      { id: 'mansionette_4', title: 'Cotswold 2-Bed Mansionette', x: -127.5, z: -21.0, carHex: null, tone: 'emerald' },
    ];

    mansionettes.forEach(function (ms, msIdx) {
      const lot = addEnterableLot({
        id: ms.id,
        title: ms.title,
        signTitle: ms.title,
        signColor: '#3f342a',
        subtitle: '2 Bedrooms, Enclosed Full Bath, Lounge, Kitchen & Front Yard',
        dirCategory: 'cottages',
        x: ms.x,
        z: ms.z,
        w: 12.2,
        d: 9.4,
        wallH: 3.5,
        pitchH: 2.05,
        dormer: true,
        chimney: true,
        doorFace: 'S',
        doorW: 2.4,
        floorMat: parquetMat,
        wallMat: stoneWallMat,
        roofMat: slateRoofMat,
      });

      const cx = lot.cx;
      const cz = lot.cz;
      const y = lot.y;

      const msPorch = kit.buildFrontPorch(5.4, 1.9, ivoryMat);
      msPorch.position.set(cx, 0, cz + lot.d * 0.5 + 0.95);
      townGroup.add(msPorch);

      if (ms.carHex) {
        const msDrive = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.2), driveMat);
        msDrive.rotation.x = -Math.PI / 2;
        msDrive.position.set(cx + 4.1, 0.02, cz + 6.2);
        townGroup.add(msDrive);

        registerDrivableCar({
          id: ms.id + '_car',
          title: ms.title + ' Coupe',
          x: cx + 4.1, z: cz + 6.2, yaw: 0,
          paintHex: ms.carHex, isSuv: false, isConvertible: false, shortcut: false, inDirectory: false,
        });
      }

      // Internal Partition Walls: 2 West Bedrooms + 1 NE Full Bathroom + Open Kitchen/Living
      addWallZ(townGroup, sharedColliders, 0, 3.2, cx - 1.5, cz - 4.6, cz, cz - 2.3, 1.4, 0.22, stoneWallMat);
      addWallZ(townGroup, sharedColliders, 0, 3.2, cx - 1.5, cz, cz + 4.6, cz + 2.3, 1.4, 0.22, stoneWallMat);
      addWallX(townGroup, sharedColliders, 0, 3.2, cz, cx - 6.0, cx - 1.5, null, 0, 0.22, stoneWallMat);
      addWallZ(townGroup, sharedColliders, 0, 3.2, cx + 2.0, cz - 4.6, cz - 1.2, null, 0, 0.22, stoneWallMat);
      addWallX(townGroup, sharedColliders, 0, 3.2, cz - 1.2, cx + 2.0, cx + 6.0, cx + 3.1, 1.4, 0.22, stoneWallMat);

      placeBed(townGroup, sharedColliders, {
        id: ms.id + '_bed_1', title: ms.title + ' Bedroom #1', floor: 0, cottage: true,
        x: cx - 4.1, y: y, z: cz - 2.4, yaw: Math.PI * 0.5, tone: ms.tone, w: 1.6, d: 2.1, noSideTable: true,
      });
      placeBed(townGroup, sharedColliders, {
        id: ms.id + '_bed_2', title: ms.title + ' Bedroom #2', floor: 0, cottage: true,
        x: cx - 4.1, y: y, z: cz + 2.3, yaw: Math.PI * 0.5, tone: 'champagne', w: 1.55, d: 2.1, noSideTable: true,
      });

      // Full Enclosed Mansionette Bathroom (Toilet + Vanity Sink + Bathtub)
      placeToilet(townGroup, sharedColliders, {
        id: ms.id + '_toilet', title: ms.title + ' Bathroom Toilet', floor: 0, rustic: true,
        x: cx + 5.2, y: y, z: cz - 4.0, yaw: -Math.PI * 0.5,
      });
      placeVanitySink(townGroup, sharedColliders, {
        id: ms.id + '_sink', title: ms.title + ' Bathroom Vanity', floor: 0, rustic: true,
        x: cx + 3.4, y: y, z: cz - 4.1, yaw: 0,
      });
      if (placeTub) {
        placeTub(townGroup, sharedColliders, {
          id: ms.id + '_tub', title: ms.title + ' Bathtub', floor: 0, rustic: true,
          x: cx + 4.4, y: y, z: cz - 2.4, yaw: 0, exitZOffset: 0.9,
        });
      }

      // Open Living & Kitchen
      const mKitchen = kit.buildKitchenCounter(ms.id + '_stove', true);
      mKitchen.position.set(cx + 0.1, y, cz - 4.0);
      townGroup.add(mKitchen);
      tagInteractable(mKitchen, ms.id + '_stove');
      addBox(sharedColliders, cx + 0.1, cz - 4.0, 2.8, 0.9);
      registerSpot({
        id: ms.id + '_stove',
        title: ms.title + ' Kitchenette',
        floor: 0,
        category: 'cottages',
        x: cx + 0.1, y: y, z: cz - 4.0,
        radius: 3.0,
        actions: [
          {
            id: ms.id + '_cook', label: 'Cook Dinner at Stone Kitchen', hint: '+15 Food/s & +6 Fun/s', pose: 'cook',
            anchor: { x: cx + 0.1, y: y, z: cz - 2.9, yaw: Math.PI, floorY: y, exitX: cx + 0.1, exitZ: cz - 2.9, exitYaw: Math.PI },
            rates: { hunger: 15, fun: 6 }, statusText: 'Cooking inside ' + ms.title + '...',
          },
          {
            id: ms.id + '_plate_home_meal',
            label: 'Serve Homemade Dinner Plate & Sit to Eat',
            hint: 'Carry real 3D home plate & dine in ' + ms.title + ' (+50 Food)',
            instant: true,
            onInstant: function (actCtx) {
              if (actCtx.orderFood) {
                actCtx.orderFood({
                  id: ms.id + '_dinner_plate',
                  name: 'Warm Stone-Kitchen Herb Roast Plate',
                  cost: 0,
                  nutrition: 50,
                  fun: 15,
                  plateHex: 0xb45309,
                  drinkHex: 0xf43f5e,
                  mode: 'home',
                }, actCtx);
              }
            },
          },
        ],
      });

      const msFridgeId = ms.id + '_fridge';
      const mFridge = kit.buildFridge(true);
      mFridge.position.set(cx + 1.4, y, cz - 2.6);
      mFridge.rotation.y = -Math.PI * 0.5;
      townGroup.add(mFridge);
      tagInteractable(mFridge, msFridgeId);
      addBox(sharedColliders, cx + 1.4, cz - 2.6, 0.85, 0.9);
      registerSpot({
        id: msFridgeId,
        title: ms.title + ' Refrigerator',
        floor: 0,
        category: 'cottages',
        x: cx + 0.5, y: y, z: cz - 2.6,
        radius: 2.9,
        actions: window.CrownInteract && window.CrownInteract.buildFridgeActions
          ? window.CrownInteract.buildFridgeActions(msFridgeId, ms.title + ' Fridge')
          : [],
      });

      const msRug = kit.buildRug(3.2, 2.6, ms.tone);
      msRug.position.set(cx + 3.4, y, cz + 1.6);
      townGroup.add(msRug);
      const msCoffee = kit.buildCoffeeTable(true);
      msCoffee.position.set(cx + 3.4, y, cz + 1.6);
      townGroup.add(msCoffee);
      addBox(sharedColliders, cx + 3.4, cz + 1.6, 1.3, 0.72);

      placeSofa(townGroup, sharedColliders, {
        id: ms.id + '_sofa', title: ms.title + ' Lounge Sofa', floor: 0, cottage: true,
        x: cx + 4.9, y: y, z: cz + 1.6, yaw: -Math.PI * 0.5, tone: ms.tone, w: 2.2,
      });
      const msTv = kit.buildWallTVConsole(true, ms.id + '_tv');
      msTv.rotation.y = Math.PI * 0.5;
      msTv.position.set(cx + 1.6, y, cz + 1.6);
      townGroup.add(msTv);
      tvScreens.push(msTv);
      tagInteractable(msTv, ms.id + '_tv');
      addBox(sharedColliders, cx + 1.6, cz + 1.6, 0.5, 1.7);
      registerSpot({
        id: ms.id + '_tv',
        title: ms.title + ' Living TV Console',
        floor: 0,
        category: 'cottages',
        x: cx + 1.6, y: y, z: cz + 1.6,
        radius: 3.2,
        actions: [{
          id: ms.id + '_watch_tv', label: 'Watch Evening News on Sofa', hint: '+15 Fun/s & +5 Energy/s', pose: 'sofa',
          anchor: { x: cx + 4.82, y: y, z: cz + 1.6, yaw: -Math.PI * 0.5, rigOffsetY: -0.45, floorY: y, exitX: cx + 3.8, exitZ: cz + 1.6, exitYaw: -Math.PI * 0.5 },
          rates: { fun: 15, energy: 5 }, statusText: 'Watching TV in ' + ms.title + '...',
        }],
      });
    });

    // -----------------------------------------------------------
    // 4. ROYAL EQUESTRIAN STABLES — MOVING PATROLLING HORSES! (x = -139.0, z = 9.5)
    // -----------------------------------------------------------
    const stX = -139.0;
    const stZ = 9.5;
    const paddockMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xd9bf8d, roughness: 0.92 }));
    const paddockGround = new THREE.Mesh(new THREE.PlaneGeometry(20.0, 14.0), paddockMat);
    paddockGround.rotation.x = -Math.PI / 2;
    paddockGround.position.set(stX, 0.025, stZ);
    townGroup.add(paddockGround);

    const barnWall = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.4, 11.4), terracottaMat);
    barnWall.position.set(stX - 7.4, 1.7, stZ);
    barnWall.castShadow = true;
    townGroup.add(barnWall);
    addBox(sharedColliders, stX - 7.4, stZ, 4.4, 11.4);
    const barnGable = kit.buildGableRoof(4.6, 11.6, 1.8, kit.palette.oak, ivoryMat, { chimney: false });
    barnGable.position.set(stX - 7.4, 3.38, stZ);
    townGroup.add(barnGable);

    // Sculpted Stable Stall Doors (cross-braced Dutch doors), Round Hay Bales & Water Trough
    const stableTrimGrp = new THREE.Group();
    stableTrimGrp.position.set(stX - 5.18, 0, stZ);
    [-3.4, 0, 3.4].forEach(function (dz) {
      kit.addMesh(stableTrimGrp, kit.g.cushion, kit.palette.oak, 0.08, 2.15, 1.52, 0, 1.08, dz);
      kit.addMesh(stableTrimGrp, kit.g.box1, ivoryMat, 0.11, 2.24, 0.10, 0, 1.12, dz - 0.76);
      kit.addMesh(stableTrimGrp, kit.g.box1, ivoryMat, 0.11, 2.24, 0.10, 0, 1.12, dz + 0.76);
      kit.addMesh(stableTrimGrp, kit.g.box1, ivoryMat, 0.11, 0.10, 1.56, 0, 2.22, dz);
      kit.addMesh(stableTrimGrp, kit.g.box1, ivoryMat, 0.11, 0.08, 1.46, 0, 1.15, dz);
      kit.addMesh(stableTrimGrp, kit.g.box1, ivoryMat, 0.11, 0.07, 1.48, 0, 0.62, dz, 0.56, 0, 0);
      kit.addMesh(stableTrimGrp, kit.g.box1, ivoryMat, 0.11, 0.07, 1.48, 0, 0.62, dz, -0.56, 0, 0);
    });
    const hayMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xd9b35b, roughness: 0.88 }));
    const waterTroughMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x3b8ea5, roughness: 0.16, metalness: 0.12 }));
    [-4.6, -4.05].forEach(function (hz, hi) {
      kit.addMesh(stableTrimGrp, kit.g.cyl1, hayMat, 0.88, 0.72, 0.88, 0.68, 0.44 + hi * 0.02, hz, 0, 0, Math.PI * 0.5);
      kit.addMesh(stableTrimGrp, kit.g.torus1, kit.palette.mahogany, 0.88, 0.88, 0.16, 0.68, 0.44 + hi * 0.02, hz, 0, Math.PI * 0.5, 0);
    });
    kit.addMesh(stableTrimGrp, kit.g.cushion, kit.palette.oak, 0.72, 0.46, 1.65, 0.65, 0.23, 4.75);
    kit.addMesh(stableTrimGrp, kit.g.cushion, waterTroughMat, 0.56, 0.08, 1.48, 0.65, 0.44, 4.75);
    townGroup.add(stableTrimGrp);

    // Post-and-Rail Equestrian Paddock Fence (open 2-rail woodwork instead of solid wall slabs!)
    [
      [stX, stZ - 7.0, 20.0, 0.28],
      [stX - 6.0, stZ + 7.0, 8.0, 0.28],
      [stX + 6.0, stZ + 7.0, 8.0, 0.28],
      [stX + 10.0, stZ - 4.0, 0.28, 6.0],
      [stX + 10.0, stZ + 4.4, 0.28, 5.2],
    ].forEach(function (fn) {
      const fGrp = new THREE.Group();
      const alongX = fn[2] >= fn[3];
      const len = alongX ? fn[2] : fn[3];
      fGrp.position.set(fn[0], 0, fn[1]);
      if (!alongX) fGrp.rotation.y = Math.PI * 0.5;
      kit.addMesh(fGrp, kit.g.cushion, kit.palette.oak, len, 0.09, 0.07, 0, 0.54, 0);
      kit.addMesh(fGrp, kit.g.cushion, kit.palette.oak, len, 0.09, 0.07, 0, 0.96, 0);
      const posts = Math.max(2, Math.round(len / 2.4));
      for (let pi = 0; pi <= posts; pi++) {
        const px = -len * 0.5 + (pi / posts) * len;
        kit.addMesh(fGrp, kit.g.cushion, kit.palette.oak, 0.13, 1.14, 0.13, px, 0.57, 0);
        kit.addMesh(fGrp, kit.g.sphere1, ivoryMat, 0.15, 0.12, 0.15, px, 1.16, 0);
      }
      townGroup.add(fGrp);
      addBox(sharedColliders, fn[0], fn[1], fn[2], fn[3]);
    });

    const stableSign = kit.buildPlotSign('Royal Equestrian Stables', '#4b3022');
    stableSign.position.set(stX + 10.6, 0, stZ + 2.5);
    stableSign.rotation.y = Math.PI * 0.5;
    townGroup.add(stableSign);

    townZones.push({ minX: stX - 10, maxX: stX + 10, minZ: stZ - 7, maxZ: stZ + 7, label: 'Royal Equestrian Stables' });
    const horses = [
      { id: 'horse_1', title: 'Royal Chestnut Stallion (Vesper)', x: stX + 2.5, z: stZ - 3.6, rx: 5.0, rz: 2.0, cxOff: 1.5, czOff: -2.0, speed: 0.34, yaw: 0.4, coat: '#7e4327', mane: '#1f140f' },
      { id: 'horse_2', title: 'White Andalusian Mare (Celeste)', x: stX + 4.8, z: stZ + 2.4, rx: 4.2, rz: 2.2, cxOff: 2.8, czOff: 2.4, speed: 0.29, yaw: -0.7, coat: '#f4efe6', mane: '#d9d0c1' },
      { id: 'horse_3', title: 'Midnight Friesian Steed (Onyx)', x: stX - 1.5, z: stZ + 2.8, rx: 3.6, rz: 2.4, cxOff: 0.2, czOff: 0.8, speed: 0.31, yaw: 1.2, coat: '#242228', mane: '#121014' },
      { id: 'horse_4', title: 'Golden Palomino Pony (Aurelia)', x: stX - 1.2, z: stZ - 3.8, rx: 3.8, rz: 1.8, cxOff: 0.0, czOff: -2.4, speed: 0.27, yaw: -0.3, coat: '#c9934c', mane: '#faf0d6' },
    ];
    horses.forEach(function (hr, hi) {
      const hMesh = kit.buildHorse(hr.coat, hr.mane, hr.id);
      hMesh.position.set(hr.x, 0.03, hr.z);
      hMesh.rotation.y = hr.yaw;
      townGroup.add(hMesh);
      tagInteractable(hMesh, hr.id);
      const stand = localToWorld(hr.x, hr.z, hr.yaw, 0.95, 0.2);
      const horseSpot = {
        id: hr.id,
        title: hr.title,
        floor: 0,
        category: 'town',
        shortcut: hi === 0,
        x: hr.x, y: 0.03, z: hr.z,
        radius: 3.8,
        actions: [
          {
            id: hr.id + '_mount',
            type: 'mount_horse',
            horseId: hr.id,
            label: 'Mount & Ride ' + hr.title,
            hint: 'Trots & canters smoothly across paddocks, streets & campuses!',
            instant: true,
          },
          {
            id: hr.id + '_pet',
            label: 'Pet & Brush ' + hr.title,
            hint: '+16 Fun/s & +10 Poise/s',
            pose: 'pet_horse',
            anchor: { x: stand.x, y: 0.03, z: stand.z, yaw: hr.yaw - Math.PI * 0.5, floorY: 0, exitX: stand.x, exitZ: stand.z, exitYaw: hr.yaw },
            rates: { fun: 16, composure: 10 },
            statusText: 'Brushing the glossy coat of ' + hr.title + '...',
          },
          {
            id: hr.id + '_ride',
            label: 'Feed Golden Carrots (+28 Fun)',
            hint: '+28 Fun & Crown Dispatch Equestrian Clout',
            instant: true,
            onInstant: function (actCtx) {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 28, composure: 14 });
              recordDispatchGossip(actCtx, 'Princess spotted feeding golden carrots to ' + hr.title + ' at the Royal Stables!', 4, 0);
              actCtx.toast(hr.title + ' whinnies happily! (+28 Fun, +4 Clout)');
            },
          },
        ],
      };
      registerSpot(horseSpot);
      horsesList.push({
        id: hr.id,
        title: hr.title,
        group: hMesh,
        spot: horseSpot,
        baseY: 0.03,
        x: hr.x,
        z: hr.z,
        yaw: hr.yaw,
        patrolCx: stX + hr.cxOff,
        patrolCz: stZ + hr.czOff,
        patrolRx: hr.rx,
        patrolRz: hr.rz,
        patrolSpeed: hr.speed,
        phase: hi * 1.65,
        radius: 0.85,
      });
      if (hi === 0) townDirectory.push(horseSpot);
    });

    // -----------------------------------------------------------
    // 4B. GREENFIELDS ROYAL FARM (North-West Green Land: Barn, Silo, Windmill, Crops, Pasture, Farmhouse)
    // -----------------------------------------------------------
    const farmHouse = addEnterableLot({
      id: 'plot_farm',
      title: 'Greenfields Royal Farmhouse & Farm',
      signTitle: 'Greenfields Royal Farm',
      signColor: '#486028',
      subtitle: 'Farmhouse, Red Barn, Silo, Windmill, Crops & Pastures',
      dirCategory: 'town',
      x: -141.5, z: -35.5, w: 10.6, d: 8.4,
      dormer: true, chimney: true,
      doorFace: 'S',
      floorMat: parquetMat, wallMat: butterWallMat, roofMat: terracottaMat,
      shutterMat: kit.palette.fabricColors.emerald,
    });
    // Farmhouse Full Furnished Interior + Enclosed Bathroom!
    addWallZ(townGroup, sharedColliders, 0, 3.2, farmHouse.cx + 1.6, farmHouse.cz - 4.1, farmHouse.cz - 0.6, null, 0, 0.22, butterWallMat);
    addWallX(townGroup, sharedColliders, 0, 3.2, farmHouse.cz - 0.6, farmHouse.cx + 1.6, farmHouse.cx + 5.2, farmHouse.cx + 3.0, 1.4, 0.22, butterWallMat);
    placeBed(townGroup, sharedColliders, {
      id: 'farm_bed', title: 'Farmhouse Timber Quilt Bed', floor: 0, cottage: true,
      x: farmHouse.cx - 3.6, y: farmHouse.y, z: farmHouse.cz - 2.3, yaw: Math.PI * 0.5, tone: 'emerald', w: 1.6, d: 2.1, noSideTable: true,
    });
    const farmStove = kit.buildKitchenCounter('farm_kitchen', true);
    farmStove.position.set(farmHouse.cx - 0.6, farmHouse.y, farmHouse.cz - 3.4);
    townGroup.add(farmStove);
    tagInteractable(farmStove, 'farm_kitchen');
    addBox(sharedColliders, farmHouse.cx - 0.6, farmHouse.cz - 3.4, 2.8, 0.85);
    registerSpot({
      id: 'farm_kitchen',
      title: 'Farmhouse Country Kitchen',
      floor: 0,
      category: 'town',
      x: farmHouse.cx - 0.6, y: farmHouse.y, z: farmHouse.cz - 3.4,
      radius: 2.9,
      actions: [
        {
          id: 'farm_cook', label: 'Cook Farm-Fresh Supper', hint: '+16 Food/s & +6 Fun/s', pose: 'cook',
          anchor: { x: farmHouse.cx - 0.6, y: farmHouse.y, z: farmHouse.cz - 2.3, yaw: Math.PI, floorY: farmHouse.y, exitX: farmHouse.cx - 0.6, exitZ: farmHouse.cz - 2.3, exitYaw: Math.PI },
          statusText: 'Cooking farm-fresh stew in the country kitchen...',
          rates: { hunger: 16.0, fun: 6.0, energy: -1.2 },
        },
        {
          id: 'farm_plate_supper',
          label: 'Plate Warm Farmhouse Stew & Fresh Bread',
          hint: 'Carry real 3D home meal plate to eat (+54 Food)',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood) {
              actCtx.orderFood({
                id: 'farm_country_stew',
                name: 'Farm-Fresh Country Stew & Sourdough',
                cost: 0,
                nutrition: 54,
                fun: 16,
                plateHex: 0xc2410c,
                drinkHex: 0xfde047,
                mode: 'home',
              }, actCtx);
            }
          },
        },
      ],
    });
    const farmFridge = kit.buildFridge(true);
    farmFridge.position.set(farmHouse.cx - 4.4, farmHouse.y, farmHouse.cz + 1.4);
    farmFridge.rotation.y = Math.PI * 0.5;
    townGroup.add(farmFridge);
    tagInteractable(farmFridge, 'farm_fridge');
    addBox(sharedColliders, farmHouse.cx - 4.4, farmHouse.cz + 1.4, 0.8, 0.9);
    registerSpot({
      id: 'farm_fridge',
      title: 'Farmhouse Pantry Refrigerator',
      floor: 0,
      category: 'cottages',
      x: farmHouse.cx - 3.4, y: farmHouse.y, z: farmHouse.cz + 1.4,
      radius: 2.9,
      actions: window.CrownInteract && window.CrownInteract.buildFridgeActions
        ? window.CrownInteract.buildFridgeActions('farm_fridge', 'Farmhouse Fridge')
        : [],
    });
    const farmRug = kit.buildRug(2.8, 2.2, 'champagne');
    farmRug.position.set(farmHouse.cx + 2.8, farmHouse.y, farmHouse.cz + 1.6);
    townGroup.add(farmRug);
    placeSofa(townGroup, sharedColliders, {
      id: 'farm_sofa', title: 'Farmhouse Hearth Sofa', floor: 0, cottage: true,
      x: farmHouse.cx + 3.2, y: farmHouse.y, z: farmHouse.cz + 2.8, yaw: Math.PI, tone: 'champagne', w: 2.2,
    });
    placeToilet(townGroup, sharedColliders, {
      id: 'farm_toilet', title: 'Farmhouse Bathroom Toilet', floor: 0, rustic: true,
      x: farmHouse.cx + 4.4, y: farmHouse.y, z: farmHouse.cz - 3.4, yaw: -Math.PI * 0.5,
    });
    placeVanitySink(townGroup, sharedColliders, {
      id: 'farm_sink', title: 'Farmhouse Bathroom Vanity', floor: 0, rustic: true,
      x: farmHouse.cx + 2.8, y: farmHouse.y, z: farmHouse.cz - 3.5, yaw: 0,
    });
    if (placeTub) {
      placeTub(townGroup, sharedColliders, {
        id: 'farm_tub', title: 'Farmhouse Copper Tub', floor: 0, rustic: true,
        x: farmHouse.cx + 3.6, y: farmHouse.y, z: farmHouse.cz - 1.9, yaw: 0, exitZOffset: 0.9,
      });
    }

    // Classic Red Farm Barn + Cross-Braced Barn Doors + Hay Bales + Silo + Windmill + Tractor
    const farmBarn = new THREE.Mesh(new THREE.BoxGeometry(7.2, 4.2, 9.0), brickMat);
    farmBarn.position.set(-127.0, 2.1, -39.5);
    farmBarn.castShadow = true;
    townGroup.add(farmBarn);
    addBox(sharedColliders, -127.0, -39.5, 7.2, 9.0);
    const farmBarnRoof = kit.buildGableRoof(7.4, 9.2, 2.4, slateRoofMat, ivoryMat, { chimney: false });
    farmBarnRoof.position.set(-127.0, 4.18, -39.5);
    townGroup.add(farmBarnRoof);
    const fBarnTrim = new THREE.Group();
    fBarnTrim.position.set(-127.0, 0, -34.96);
    kit.addMesh(fBarnTrim, kit.g.box1, ivoryMat, 2.95, 2.55, 0.10, 0, 1.28, 0);
    kit.addMesh(fBarnTrim, kit.g.cushion, kit.palette.fabricColors.crimson, 2.65, 2.38, 0.12, 0, 1.22, 0.02);
    [-0.66, 0.66].forEach(function (dx) {
      kit.addMesh(fBarnTrim, kit.g.box1, ivoryMat, 0.08, 2.38, 0.14, dx, 1.22, 0.04, 0, 0, 0.45);
      kit.addMesh(fBarnTrim, kit.g.box1, ivoryMat, 0.08, 2.38, 0.14, dx, 1.22, 0.04, 0, 0, -0.45);
    });
    kit.addMesh(fBarnTrim, kit.g.box1, ivoryMat, 1.28, 1.05, 0.10, 0, 3.32, 0);
    kit.addMesh(fBarnTrim, kit.g.cushion, kit.palette.oak, 1.08, 0.88, 0.12, 0, 3.32, 0.02);
    const farmHayMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xd9b35b, roughness: 0.88 }));
    kit.addMesh(fBarnTrim, kit.g.cyl1, farmHayMat, 0.96, 0.82, 0.96, -2.55, 0.48, 0.72, Math.PI * 0.5, 0, 0.22);
    kit.addMesh(fBarnTrim, kit.g.cyl1, farmHayMat, 0.92, 0.80, 0.92, -1.75, 0.46, 0.85, Math.PI * 0.5, 0, -0.18);
    townGroup.add(fBarnTrim);

    const silo = kit.buildSilo();
    silo.position.set(-121.0, 0, -40.5);
    townGroup.add(silo);
    addCircle(sharedColliders, -121.0, -40.5, 1.8);

    const windmill = kit.buildWindmill();
    windmill.position.set(-133.5, 0, -44.2);
    townGroup.add(windmill);
    addCircle(sharedColliders, -133.5, -44.2, 1.2);
    if (windmill.userData && windmill.userData.rotor) {
      windmillRotors.push(windmill.userData.rotor);
    }

    const tractor = kit.buildTractor('farm_tractor');
    tractor.position.set(-124.0, 0, -33.2);
    tractor.rotation.y = 0.28;
    townGroup.add(tractor);
    tagInteractable(tractor, 'farm_tractor');
    addBox(sharedColliders, -124.0, -33.2, 2.2, 2.6);
    registerSpot({
      id: 'farm_tractor',
      title: 'Greenfields Royal Tractor & Barn',
      floor: 0,
      category: 'town',
      shortcut: true,
      x: -124.0, y: 0, z: -33.2,
      radius: 4.0,
      actions: [
        {
          id: 'drive_tractor_chore',
          label: 'Plow Fields & Deliver Fresh Dairy (+₡130)',
          hint: '+₡130 Crowns, +18 Fun & +3 Clout',
          instant: true,
          onInstant: function (actCtx) {
            actCtx.game.money = (actCtx.game.money || 0) + 130;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 18, hunger: 12, energy: -4 });
            recordDispatchGossip(actCtx, 'Hands-on royalty! Crown Princess spotted steering the Greenfields Farm tractor!', 3, 1);
            actCtx.toast('Royal farm delivery complete! (+₡130 Crowns, +18 Fun)');
          },
        },
      ],
    });
    townDirectory.push(ctx.spots ? ctx.spots.farm_tractor : { id: 'farm_tractor', title: 'Greenfields Royal Farm', category: 'town', actions: [] });

    // 4 Harvestable Raised Crop Beds (Wheat, Pumpkins, Strawberries)
    [
      { x: -112.0, z: -34.0, kind: 'wheat' },
      { x: -112.0, z: -37.8, kind: 'pumpkins' },
      { x: -105.5, z: -34.0, kind: 'berries' },
      { x: -105.5, z: -37.8, kind: 'wheat' },
    ].forEach(function (cb, cbi) {
      const bed = kit.buildCropBed(cb.kind, 'farm_harvest_crops');
      bed.position.set(cb.x, 0, cb.z);
      townGroup.add(bed);
      tagInteractable(bed, 'farm_harvest_crops');
      addBox(sharedColliders, cb.x, cb.z, 4.4, 2.4);
    });
    registerSpot({
      id: 'farm_harvest_crops',
      title: 'Organic Strawberry, Pumpkin & Wheat Beds',
      floor: 0,
      category: 'town',
      x: -108.8, y: 0, z: -35.8,
      radius: 5.5,
      actions: [
        {
          id: 'harvest_organic',
          label: 'Harvest Fresh Strawberries & Organic Harvest (+₡85)',
          hint: '+₡85 Crowns, +28 Food & +16 Fun',
          instant: true,
          onInstant: function (actCtx) {
            actCtx.game.money = (actCtx.game.money || 0) + 85;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hunger: 28, fun: 16 });
            actCtx.toast('Fresh strawberries & golden wheat harvested! (+₡85, +28 Food)');
          },
        },
      ],
    });

    // Fenced Farm Animal Pasture (Cows, Sheep, Chickens)
    const pasturePad = new THREE.Mesh(new THREE.PlaneGeometry(18.0, 12.0), paddockMat);
    pasturePad.rotation.x = -Math.PI / 2;
    pasturePad.position.set(-92.0, 0.02, -39.0);
    townGroup.add(pasturePad);
    [
      [-92.0, -45.0, 18.0, 0.24],
      [-92.0, -33.0, 18.0, 0.24],
      [-101.0, -39.0, 0.24, 12.0],
      [-83.0, -39.0, 0.24, 12.0],
    ].forEach(function (fn) {
      const fGrp = new THREE.Group();
      const alongX = fn[2] >= fn[3];
      const len = alongX ? fn[2] : fn[3];
      fGrp.position.set(fn[0], 0, fn[1]);
      if (!alongX) fGrp.rotation.y = Math.PI * 0.5;
      kit.addMesh(fGrp, kit.g.cushion, kit.palette.oak, len, 0.08, 0.06, 0, 0.46, 0);
      kit.addMesh(fGrp, kit.g.cushion, kit.palette.oak, len, 0.08, 0.06, 0, 0.82, 0);
      const posts = Math.max(2, Math.round(len / 2.25));
      for (let pi = 0; pi <= posts; pi++) {
        const px = -len * 0.5 + (pi / posts) * len;
        kit.addMesh(fGrp, kit.g.cushion, kit.palette.oak, 0.12, 0.98, 0.12, px, 0.49, 0);
      }
      townGroup.add(fGrp);
      addBox(sharedColliders, fn[0], fn[1], fn[2], fn[3]);
    });
    [
      { kind: 'cow', x: -95.5, z: -40.2, rx: 1.6, rz: 1.2 },
      { kind: 'cow', x: -89.5, z: -37.8, rx: 1.4, rz: 1.1 },
      { kind: 'sheep', x: -92.8, z: -41.6, rx: 1.8, rz: 1.4 },
      { kind: 'sheep', x: -87.4, z: -40.8, rx: 1.3, rz: 1.2 },
      { kind: 'chicken', x: -96.2, z: -36.0, rx: 1.0, rz: 0.9 },
      { kind: 'chicken', x: -94.0, z: -35.6, rx: 0.9, rz: 0.9 },
    ].forEach(function (fa, fi) {
      const am = kit.buildFarmAnimal(fa.kind, 'farm_animals_pasture');
      am.position.set(fa.x, 0.02, fa.z);
      townGroup.add(am);
      tagInteractable(am, 'farm_animals_pasture');
      farmAnimals.push({
        group: am,
        kind: fa.kind,
        homeX: fa.x,
        homeZ: fa.z,
        rx: fa.rx,
        rz: fa.rz,
        phase: fi * 1.4,
      });
    });
    registerSpot({
      id: 'farm_animals_pasture',
      title: 'Royal Dairy Cows, Sheep & Henhouse Pasture',
      floor: 0,
      category: 'town',
      x: -92.0, y: 0, z: -39.0,
      radius: 6.2,
      actions: [
        {
          id: 'tend_pasture',
          label: 'Feed Farm Cows, Pet Lambs & Gather Eggs (+₡65)',
          hint: '+₡65 Crowns, +22 Fun & +14 Food',
          instant: true,
          onInstant: function (actCtx) {
            actCtx.game.money = (actCtx.game.money || 0) + 65;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 22, hunger: 14 });
            actCtx.toast('Warm milk & fresh eggs gathered at Greenfields Pasture! (+₡65)');
          },
        },
      ],
    });
    townZones.push({ minX: -148, maxX: -82, minZ: -47, maxZ: -30, label: 'Greenfields Royal Farm & Pastures' });

    // -----------------------------------------------------------
    // 4C. WEST TOWN SQUARE PARK — FOUNDERS' GREEN GAZEBO & CHESS (x = -139.0, z = 28.5)
    // -----------------------------------------------------------
    const parkX = -139.0;
    const parkZ = 28.5;
    const parkPad = new THREE.Mesh(new THREE.BoxGeometry(19.0, 0.08, 12.0), sidewalkMat);
    parkPad.position.set(parkX, 0.04, parkZ);
    townGroup.add(parkPad);
    const gazebo = kit.buildGazebo('town_park_gazebo');
    gazebo.position.set(parkX, 0.08, parkZ);
    townGroup.add(gazebo);
    tagInteractable(gazebo, 'town_park_gazebo');
    registerSpot({
      id: 'town_park_gazebo',
      title: "Founders' Green Park Gazebo",
      floor: 0,
      category: 'schools',
      shortcut: true,
      x: parkX, y: 0.08, z: parkZ,
      radius: 4.5,
      actions: [
        {
          id: 'park_picnic',
          label: 'Rest & Read Under Park Gazebo',
          hint: '+12 Energy/s & +12 Poise/s',
          pose: 'sit_read',
          anchor: { x: parkX - 1.5, y: 0.42, z: parkZ, yaw: Math.PI * 0.5, rigOffsetY: -0.46, floorY: 0.42, exitX: parkX, exitZ: parkZ + 3.4, exitYaw: 0 },
          rates: { energy: 12, composure: 12, fun: 8 },
          statusText: "Relaxing inside Founders' Green Gazebo...",
        },
      ],
    });
    const parkChess = kit.buildChessTable('town_park_chess');
    parkChess.position.set(parkX + 6.2, 0.08, parkZ - 2.6);
    townGroup.add(parkChess);
    tagInteractable(parkChess, 'town_park_chess');
    addCircle(sharedColliders, parkX + 6.2, parkZ - 2.6, 0.8);
    registerSpot({
      id: 'town_park_chess',
      title: 'Town Square Outdoor Chess Table',
      floor: 0,
      category: 'schools',
      x: parkX + 6.2, y: 0.08, z: parkZ - 2.6,
      radius: 3.2,
      actions: [
        {
          id: 'play_park_chess',
          label: 'Play Strategy Chess with Townspeople',
          hint: '+15 Fun/s & +10 Poise/s',
          pose: 'sit',
          anchor: { x: parkX + 6.2, y: 0.08, z: parkZ - 1.5, yaw: Math.PI, rigOffsetY: -0.45, floorY: 0.08, exitX: parkX + 4.8, exitZ: parkZ - 1.5, exitYaw: 0 },
          rates: { fun: 15, composure: 10 },
          statusText: 'Outsmarting town rivals at outdoor chess...',
        },
      ],
    });
    townZones.push({ minX: parkX - 9.5, maxX: parkX + 9.5, minZ: parkZ - 6.0, maxZ: parkZ + 6.0, label: "Founders' Town Square Park" });

    // -----------------------------------------------------------
    // 5. HOSPITAL — SEOUL ROYAL UNIVERSITY MEDICAL CENTRE (Delegated to hospital.js)
    // -----------------------------------------------------------
    let hospitalMod = null;
    if (window.CrownHospital && typeof window.CrownHospital.build === 'function') {
      hospitalMod = window.CrownHospital.build({
        THREE: THREE,
        kit: kit,
        townGroup: townGroup,
        sharedColliders: sharedColliders,
        ivoryMat: ivoryMat,
        slateRoofMat: slateRoofMat,
        boxwoodMat: boxwoodMat,
        poolDeckMat: poolDeckMat,
        sidewalkMat: sidewalkMat,
        asphaltMat: asphaltMat,
        roadLineMat: roadLineMat,
        driveMat: driveMat,
        clinicalFloorMat: clinicalFloorMat,
        hospitalWallMat: hospitalWallMat,
        walkableFloors: walkableFloors,
        poolZones: poolZones,
        addBox: addBox,
        addCircle: addCircle,
        addWallX: addWallX,
        addWallZ: addWallZ,
        placeToilet: placeToilet,
        placeVanitySink: placeVanitySink,
        placeShower: placeShower,
        tagInteractable: tagInteractable,
        registerSpot: registerSpot,
        addEnterableLot: addEnterableLot,
        registerDrivableCar: registerDrivableCar,
        recordDispatchGossip: recordDispatchGossip,
        townDirectory: townDirectory,
        townZones: townZones,
        townDoors: townDoors,
        dynamicNodes: dynamicNodes,
        spots: ctx.spots,
        staticHitBoxes: ctx.staticHitBoxes,
      });
    }

    // -----------------------------------------------------------
    // 6. THE SCHOOLS & PROMOTED NORTH UNIVERSITY CAMPUS (East Quarter!)
    // -----------------------------------------------------------
    // 6A) Académie Couronne — Royal Prep High School (x = 79.6, z = 9.5)
    const hs = addEnterableLot({
      id: 'plot_high_school',
      title: 'Académie Couronne High School',
      signTitle: 'Royal Prep High School',
      signColor: '#1f3a5c',
      subtitle: 'Classrooms, lockers, art studio & washroom',
      dirCategory: 'schools',
      x: 79.6, z: 9.5, w: 18.0, d: 11.2,
      wallH: 4.0,
      pitchH: 2.3,
      cupola: true,
      chimney: false,
      doorFace: 'S',
      doorW: 3.0,
      floorMat: parquetMat, wallMat: brickMat, roofMat: slateRoofMat,
      shutterMat: kit.palette.fabricColors.champagne,
    });
    const hsPorch = kit.buildFrontPorch(6.8, 2.2, ivoryMat);
    hsPorch.position.set(hs.cx, 0, hs.cz + hs.d * 0.5 + 1.1);
    townGroup.add(hsPorch);

    const lockers = kit.buildSchoolLockers('hs_lockers');
    lockers.position.set(hs.cx - 6.2, hs.y, hs.cz - 4.8);
    townGroup.add(lockers);
    tagInteractable(lockers, 'hs_lockers');
    addBox(sharedColliders, hs.cx - 6.2, hs.cz - 4.8, 3.4, 0.7);
    registerSpot({
      id: 'hs_lockers',
      title: 'High School Hallway Lockers',
      floor: 0,
      category: 'schools',
      shortcut: true,
      x: hs.cx - 6.2, y: hs.y, z: hs.cz - 4.8,
      radius: 3.6,
      actions: [{
        id: 'locker_gossip', label: 'Swap Secrets & Love Notes at Lockers', hint: '+22 Fun & Crown Dispatch High-School Rumor!', instant: true,
        onInstant: function (actCtx) {
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 22, composure: 10 });
          recordDispatchGossip(actCtx, 'High School Scandal: Secret crimson envelope slipped into Locker #7 at Académie Couronne!', 3, 4);
          actCtx.toast('Locker whispers stirred! (+22 Fun, +4 Scandal)');
        },
      }],
    });

    const chalk = kit.buildChalkboardLectern('hs_classroom');
    chalk.position.set(hs.cx + 1.2, hs.y, hs.cz - 4.9);
    townGroup.add(chalk);
    tagInteractable(chalk, 'hs_classroom');
    addBox(sharedColliders, hs.cx + 1.2, hs.cz - 4.9, 3.8, 1.3);

    [[-0.6, -1.6], [2.4, -1.6], [-0.6, 0.8], [2.4, 0.8]].forEach(function (dp, di) {
      const desk = kit.buildSchoolDeskSet('hs_classroom');
      desk.position.set(hs.cx + dp[0], hs.y, hs.cz + dp[1]);
      townGroup.add(desk);
      tagInteractable(desk, 'hs_classroom');
      addBox(sharedColliders, hs.cx + dp[0], hs.cz + dp[1], 1.1, 1.3);
      if (di === 0) {
        registerSpot({
          id: 'hs_classroom',
          title: 'High School Royal History Classroom',
          floor: 0,
          category: 'schools',
          shortcut: true,
          x: hs.cx + dp[0], y: hs.y, z: hs.cz + dp[1],
          radius: 4.5,
          actions: [
            {
              id: 'attend_hs_class', label: 'Attend Royal Etiquette & History Class', hint: '+16 Poise/s & Study Academic Skill', pose: 'sit_read',
              anchor: { x: hs.cx + dp[0], y: hs.y, z: hs.cz + dp[1] + 0.65, yaw: Math.PI, rigOffsetY: -0.45, floorY: hs.y, exitX: hs.cx - 2.4, exitZ: hs.cz + 1.8, exitYaw: 0 },
              rates: { composure: 16, fun: 6, energy: -2 }, statusText: 'Taking diligent notes in Académie Couronne class...',
            },
            {
              id: 'hs_ace_quiz', label: 'Pass Pop Quiz & Earn Royal Allowance (+₡95)', hint: '+₡95 Crowns, +18 Poise & +4 Clout', instant: true,
              onInstant: function (actCtx) {
                actCtx.game.money = (actCtx.game.money || 0) + 95;
                if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 18, fun: 12 });
                recordDispatchGossip(actCtx, 'Top of the class! Royal Heiress aced Académie Couronne Honors Quiz.', 4, 0);
                actCtx.toast('A+ Honors Grade! Earned +₡95 Crowns & +4 Clout!');
              },
            },
          ],
        });
      }
    });

    const hsEasel = kit.buildEasel('hs_art_easel');
    hsEasel.position.set(hs.cx + 6.4, hs.y, hs.cz - 2.0);
    hsEasel.rotation.y = -Math.PI * 0.35;
    townGroup.add(hsEasel);
    tagInteractable(hsEasel, 'hs_art_easel');
    addCircle(sharedColliders, hs.cx + 6.4, hs.cz - 2.0, 0.7);

    // 6A High School Dense Classroom, Locker, Library & Art Studio Stocking (InstancedMesh batched)
    if (typeof kit.buildBookshelf === 'function') {
      const hsShelf = kit.buildBookshelf('hs_classroom', false);
      hsShelf.position.set(hs.cx + 8.35, hs.y, hs.cz + 1.6);
      hsShelf.rotation.y = -Math.PI * 0.5;
      townGroup.add(hsShelf);
      tagInteractable(hsShelf, 'hs_classroom');
      addBox(sharedColliders, hs.cx + 8.35, hs.cz + 1.6, 0.55, 1.75);
    }
    const hsArtTbl = new THREE.Group();
    hsArtTbl.position.set(hs.cx + 6.8, hs.y, hs.cz - 4.5);
    kit.addMesh(hsArtTbl, kit.g.cushion, ivoryMat, 1.48, 0.08, 0.82, 0, 0.76, 0);
    [[-0.62, -0.30], [0.62, -0.30], [-0.62, 0.30], [0.62, 0.30]].forEach(function (lp) {
      kit.addMesh(hsArtTbl, kit.g.leg, goldMat, 0.95, 0.74, 0.95, lp[0], 0, lp[1]);
    });
    townGroup.add(hsArtTbl);
    addBox(sharedColliders, hs.cx + 6.8, hs.cz - 4.5, 1.5, 0.85);

    (function stockHighSchool() {
      const hDum = new THREE.Object3D();
      const boxG = kit.g.cushion || kit.g.box1;
      const cylG = kit.g.cyl1;
      const deskPts = [[-0.6, -1.6], [2.4, -1.6], [-0.6, 0.8], [2.4, 0.8]];
      const hsLaptopMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x333b48, roughness: 0.36, metalness: 0.65 }));
      const hsScreenMat = kit.keepMat(new THREE.MeshBasicMaterial({ color: 0x99e8ff }));
      const hsPropMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.48 }));
      const laps = new THREE.InstancedMesh(boxG, hsLaptopMat, 4);
      const scrs = new THREE.InstancedMesh(kit.g.box1, hsScreenMat, 4);
      const colProps = new THREE.InstancedMesh(boxG, hsPropMat, 14);
      const paintCans = new THREE.InstancedMesh(cylG, hsPropMat, 8);
      const hCol = new THREE.Color();
      deskPts.forEach(function (dp, idx) {
        const dx = hs.cx + dp[0];
        const dz = hs.cz + dp[1];
        hDum.position.set(dx + 0.18, hs.y + 0.805, dz - 0.02);
        hDum.rotation.set(0, 0, 0);
        hDum.scale.set(0.32, 0.025, 0.22);
        hDum.updateMatrix();
        laps.setMatrixAt(idx, hDum.matrix);
        hDum.position.set(dx + 0.18, hs.y + 0.90, dz - 0.12);
        hDum.rotation.set(-0.26, 0, 0);
        hDum.scale.set(0.31, 0.20, 0.018);
        hDum.updateMatrix();
        scrs.setMatrixAt(idx, hDum.matrix);
        // Textbooks & pencil pouches beside laptops
        hDum.position.set(dx - 0.32, hs.y + 0.815, dz - 0.18);
        hDum.rotation.set(0, 0.12, 0);
        hDum.scale.set(0.24, 0.05, 0.18);
        hDum.updateMatrix();
        colProps.setMatrixAt(idx * 2, hDum.matrix);
        hCol.setHex([0x2d5da8, 0xa82e46, 0x2b7a58, 0xd49635][idx % 4]);
        colProps.setColorAt(idx * 2, hCol);
        hDum.position.set(dx - 0.32, hs.y + 0.86, dz - 0.18);
        hDum.rotation.set(0, -0.08, 0);
        hDum.scale.set(0.22, 0.04, 0.16);
        hDum.updateMatrix();
        colProps.setMatrixAt(idx * 2 + 1, hDum.matrix);
        hCol.setHex([0xf2c94c, 0x56ccf2, 0xeb5757, 0x9b51e0][idx % 4]);
        colProps.setColorAt(idx * 2 + 1, hCol);
        // Tumbler on corner
        hDum.position.set(dx + 0.38, hs.y + 0.87, dz - 0.20);
        hDum.rotation.set(0, 0, 0);
        hDum.scale.set(0.08, 0.14, 0.08);
        hDum.updateMatrix();
        paintCans.setMatrixAt(idx, hDum.matrix);
        hCol.setHex([0xef476f, 0x118ab2, 0x06d6a0, 0xffd166][idx % 4]);
        paintCans.setColorAt(idx, hCol);
      });
      // Backpacks beside lockers + stacked canvases on art table
      for (let bi = 0; bi < 4; bi++) {
        hDum.position.set(hs.cx - 7.1 + bi * 0.62, hs.y + 0.22, hs.cz - 4.28);
        hDum.rotation.set(0.14, 0, 0);
        hDum.scale.set(0.32, 0.42, 0.22);
        hDum.updateMatrix();
        colProps.setMatrixAt(8 + bi, hDum.matrix);
        hCol.setHex([0xd64560, 0x2f6fa8, 0x3b8f68, 0xe0a138][bi]);
        colProps.setColorAt(8 + bi, hCol);
      }
      // Art canvases on art studio table
      for (let ci = 0; ci < 2; ci++) {
        hDum.position.set(hs.cx + 6.35 + ci * 0.18, hs.y + 0.96, hs.cz - 4.62);
        hDum.rotation.set(-0.22, 0.15 * ci, 0);
        hDum.scale.set(0.42, 0.34, 0.04);
        hDum.updateMatrix();
        colProps.setMatrixAt(12 + ci, hDum.matrix);
        hCol.setHex(ci === 0 ? 0xf7e3af : 0xd4eefc);
        colProps.setColorAt(12 + ci, hCol);
      }
      // Art paint jars on art studio table
      for (let pi = 0; pi < 4; pi++) {
        hDum.position.set(hs.cx + 6.95 + (pi % 2) * 0.22, hs.y + 0.87, hs.cz - 4.65 + Math.floor(pi / 2) * 0.24);
        hDum.rotation.set(0, 0, 0);
        hDum.scale.set(0.10, 0.14, 0.10);
        hDum.updateMatrix();
        paintCans.setMatrixAt(4 + pi, hDum.matrix);
        hCol.setHex([0xe63946, 0x457b9d, 0xf4a261, 0x2a9d8f][pi]);
        paintCans.setColorAt(4 + pi, hCol);
      }
      if (colProps.instanceColor) colProps.instanceColor.needsUpdate = true;
      if (paintCans.instanceColor) paintCans.instanceColor.needsUpdate = true;
      [laps, scrs, colProps, paintCans].forEach(function (im) {
        im.computeBoundingBox();
        im.computeBoundingSphere();
        townGroup.add(im);
      });
    })();

    registerSpot({
      id: 'hs_art_easel',
      title: 'High School Art Studio Easel',
      floor: 0,
      category: 'schools',
      x: hs.cx + 6.4, y: hs.y, z: hs.cz - 2.0,
      radius: 3.4,
      actions: [{
        id: 'paint_hs_canvas', label: 'Paint Portrait for School Exhibition', hint: '+16 Fun/s & +10 Poise/s', pose: 'paint',
        anchor: { x: hs.cx + 5.7, y: hs.y, z: hs.cz - 1.5, yaw: -Math.PI * 0.35, floorY: hs.y, exitX: hs.cx + 4.8, exitZ: hs.cz, exitYaw: 0 },
        rates: { fun: 16, composure: 10 }, statusText: 'Painting a pastel canvas in High School Art Lab...',
      }],
    });
    // High School Student Washroom (SW Corner)
    placeToilet(townGroup, sharedColliders, { id: 'hs_toilet', title: 'High School Washroom Toilet', floor: 0, rustic: true, x: hs.cx - 7.8, y: hs.y, z: hs.cz + 4.2, yaw: Math.PI * 0.5 });
    placeVanitySink(townGroup, sharedColliders, { id: 'hs_sink', title: 'High School Washroom Sink', floor: 0, rustic: true, x: hs.cx - 6.0, y: hs.y, z: hs.cz + 4.5, yaw: Math.PI });
    townDirectory.push(ctx.spots ? ctx.spots.hs_classroom : { id: 'hs_classroom', title: 'Académie Couronne High School', category: 'schools', actions: [] });

    // 6B) Crown University, Cathedral Library & Clock Tower + Cherry Blossom Quad (Delegated to university.js)
    let universityMod = null;
    if (window.CrownUniversity && typeof window.CrownUniversity.build === 'function') {
      universityMod = window.CrownUniversity.build({
        THREE: THREE,
        kit: kit,
        townGroup: townGroup,
        sharedColliders: sharedColliders,
        walkableFloors: walkableFloors,
        cutaways: cutaways,
        townZones: townZones,
        townDirectory: townDirectory,
        townDoors: townDoors,
        dynamicNodes: dynamicNodes,
        ivoryMat: ivoryMat,
        marbleMat: marbleMat,
        whiteMarbleMat: whiteMarbleMat,
        parquetMat: parquetMat,
        brickMat: brickMat,
        slateRoofMat: slateRoofMat,
        goldMat: goldMat,
        glassMat: clearWindowMat,
        clearWindowMat: clearWindowMat,
        sidewalkMat: sidewalkMat,
        asphaltMat: asphaltMat,
        roadLineMat: roadLineMat,
        driveMat: driveMat,
        boxwoodMat: boxwoodMat,
        addBox: addBox,
        addCircle: addCircle,
        addWallX: addWallX,
        addWallZ: addWallZ,
        buildPiercedWallX: buildPiercedWallX,
        buildPiercedWallZ: buildPiercedWallZ,
        placeToilet: placeToilet,
        placeVanitySink: placeVanitySink,
        placeSofa: placeSofa,
        placeArmchair: placeArmchair,
        tagInteractable: tagInteractable,
        registerSpot: registerSpot,
        addEnterableLot: addEnterableLot,
        addStreetStrip: addStreetStrip,
        registerDrivableCar: registerDrivableCar,
        recordDispatchGossip: recordDispatchGossip,
        spots: ctx.spots,
      });
    }

    // 6C) CROWN UNIVERSITY NORTH CAMPUS — HONORS DORMITORIES & CLOCK TOWER (x = 106.5, z = -23.0)
    const uniN = addEnterableLot({
      id: 'plot_uni_north',
      title: 'Crown University Dorms & Clock Hall',
      signTitle: 'University Dorms',
      signColor: '#4c2638',
      subtitle: '2 Student Dorm Bedrooms, 2 Bathrooms, Library & Commons',
      dirCategory: 'schools',
      x: 106.5, z: -23.0, w: 18.0, d: 13.0,
      wallH: 4.5,
      pitchH: 2.6,
      cupola: true,
      dormer: true,
      chimney: false,
      doorFace: 'S',
      doorW: 3.0,
      floorMat: parquetMat, wallMat: brickMat, roofMat: slateRoofMat,
      shutterMat: kit.palette.fabricColors.champagne,
    });
    const uniNPorch = kit.buildFrontPorch(6.8, 2.2, ivoryMat);
    uniNPorch.position.set(uniN.cx, 0, uniN.cz + uniN.d * 0.5 + 1.1);
    townGroup.add(uniNPorch);

    // 2 Partitioned Dorm Bedrooms (West Wing) & 2 Campus Washrooms (East Wing: NE Bathroom #1 + SE Bathroom #2)
    addWallZ(townGroup, sharedColliders, 0, 3.6, uniN.cx - 3.6, uniN.cz - 6.4, uniN.cz, uniN.cz - 3.2, 1.5, 0.22, ivoryMat);
    addWallZ(townGroup, sharedColliders, 0, 3.6, uniN.cx - 3.6, uniN.cz, uniN.cz + 6.4, uniN.cz + 3.2, 1.5, 0.22, ivoryMat);
    addWallX(townGroup, sharedColliders, 0, 3.6, uniN.cz, uniN.cx - 8.9, uniN.cx - 3.6, null, 0, 0.22, ivoryMat);
    addWallZ(townGroup, sharedColliders, 0, 3.6, uniN.cx + 3.8, uniN.cz - 6.4, uniN.cz - 2.6, uniN.cz - 4.4, 1.5, 0.22, ivoryMat);
    addWallX(townGroup, sharedColliders, 0, 3.6, uniN.cz - 2.6, uniN.cx + 3.8, uniN.cx + 8.9, null, 0, 0.22, ivoryMat);
    // Bathroom #2 (SE Wing: cx+4.4..cx+8.9, cz+2.6..cz+6.4, doorway West into Commons at cz+4.5)
    addWallZ(townGroup, sharedColliders, 0, 3.6, uniN.cx + 4.4, uniN.cz + 2.6, uniN.cz + 6.4, uniN.cz + 4.5, 1.5, 0.22, ivoryMat);
    addWallX(townGroup, sharedColliders, 0, 3.6, uniN.cz + 2.6, uniN.cx + 4.4, uniN.cx + 8.9, null, 0, 0.22, ivoryMat);

    placeBed(townGroup, sharedColliders, {
      id: 'uni_dorm_bed_1', title: 'Honors Dorm Room #1', floor: 0, cottage: true,
      x: uniN.cx - 6.8, y: uniN.y, z: uniN.cz - 3.4, yaw: Math.PI * 0.5, tone: 'crimson', w: 1.6, d: 2.1, noSideTable: true,
    });
    placeBed(townGroup, sharedColliders, {
      id: 'uni_dorm_bed_2', title: 'Honors Dorm Room #2', floor: 0, cottage: true,
      x: uniN.cx - 6.8, y: uniN.y, z: uniN.cz + 3.4, yaw: Math.PI * 0.5, tone: 'sapphire', w: 1.6, d: 2.1, noSideTable: true,
    });
    // Dorm Wardrobes inside Bedrooms #1 & #2
    if (typeof kit.buildWardrobe === 'function') {
      const w1 = kit.buildWardrobe('uni_dorm_wardrobe_1', false);
      w1.position.set(uniN.cx - 8.2, uniN.y, uniN.cz - 1.1);
      w1.rotation.y = Math.PI * 0.5;
      townGroup.add(w1);
      addBox(sharedColliders, uniN.cx - 8.2, uniN.cz - 1.1, 0.72, 1.25);
      const w2 = kit.buildWardrobe('uni_dorm_wardrobe_2', false);
      w2.position.set(uniN.cx - 8.2, uniN.y, uniN.cz + 1.1);
      w2.rotation.y = Math.PI * 0.5;
      townGroup.add(w2);
      addBox(sharedColliders, uniN.cx - 8.2, uniN.cz + 1.1, 0.72, 1.25);
    }
    placeToilet(townGroup, sharedColliders, { id: 'uni_dorm_toilet', title: 'Dorm Bathroom #1 Toilet', floor: 0, rustic: false, x: uniN.cx + 7.8, y: uniN.y, z: uniN.cz - 5.5, yaw: -Math.PI * 0.5 });
    placeVanitySink(townGroup, sharedColliders, { id: 'uni_dorm_sink', title: 'Dorm Bathroom #1 Vanity', floor: 0, rustic: false, x: uniN.cx + 6.0, y: uniN.y, z: uniN.cz - 5.6, yaw: 0 });
    if (placeShower) {
      placeShower(townGroup, sharedColliders, { id: 'uni_dorm_shower', title: 'Dorm Shower Cubicle', floor: 0, rustic: false, x: uniN.cx + 5.2, y: uniN.y, z: uniN.cz - 4.1, yaw: Math.PI * 0.5, exitZOffset: 1.0 });
    }
    // Bathroom #2 Fixtures
    placeToilet(townGroup, sharedColliders, { id: 'uni_dorm_toilet_2', title: 'Dorm Bathroom #2 Toilet', floor: 0, rustic: false, x: uniN.cx + 7.8, y: uniN.y, z: uniN.cz + 5.4, yaw: -Math.PI * 0.5 });
    placeVanitySink(townGroup, sharedColliders, { id: 'uni_dorm_sink_2', title: 'Dorm Bathroom #2 Vanity', floor: 0, rustic: false, x: uniN.cx + 6.0, y: uniN.y, z: uniN.cz + 5.5, yaw: Math.PI });

    const uniRug = kit.buildRug(4.2, 3.2, 'crimson');
    uniRug.position.set(uniN.cx, uniN.y, uniN.cz);
    townGroup.add(uniRug);
    const uniCoffee = kit.buildCoffeeTable(false);
    uniCoffee.position.set(uniN.cx, uniN.y, uniN.cz);
    townGroup.add(uniCoffee);
    addBox(sharedColliders, uniN.cx, uniN.cz, 1.3, 0.75);
    placeSofa(townGroup, sharedColliders, {
      id: 'uni_commons_sofa', title: 'Honors Commons Velvet Sofa', floor: 0,
      x: uniN.cx, y: uniN.y, z: uniN.cz - 2.1, yaw: 0, tone: 'crimson', w: 2.5,
    });
    if (typeof placeArmchair === 'function') {
      placeArmchair(townGroup, sharedColliders, {
        id: 'uni_commons_armchair', title: 'Honors Reading Armchair', floor: 0,
        x: uniN.cx + 2.3, y: uniN.y, z: uniN.cz - 0.1, yaw: -Math.PI * 0.5, tone: 'sapphire',
      });
    }
    const uniNorthDesk = kit.buildWritingDesk('uni_north_study', 'sapphire');
    uniNorthDesk.position.set(uniN.cx + 6.4, uniN.y, uniN.cz - 0.2);
    uniNorthDesk.rotation.y = -Math.PI * 0.5;
    townGroup.add(uniNorthDesk);
    tagInteractable(uniNorthDesk, 'uni_north_study');
    addBox(sharedColliders, uniN.cx + 6.4, uniN.cz - 0.2, 1.0, 1.5);

    // 6C University Dorms Dense Study, Commons Library & Mini-Fridge Stocking
    if (typeof kit.buildBookshelf === 'function') {
      const dormShelf = kit.buildBookshelf('uni_north_study', false);
      dormShelf.position.set(uniN.cx - 0.6, uniN.y, uniN.cz - 5.85);
      townGroup.add(dormShelf);
      tagInteractable(dormShelf, 'uni_north_study');
      addBox(sharedColliders, uniN.cx - 0.6, uniN.cz - 5.85, 1.75, 0.55);
      const dormShelf2 = kit.buildBookshelf('uni_north_study', false);
      dormShelf2.position.set(uniN.cx - 2.4, uniN.y, uniN.cz - 5.85);
      townGroup.add(dormShelf2);
      tagInteractable(dormShelf2, 'uni_north_study');
      addBox(sharedColliders, uniN.cx - 2.4, uniN.cz - 5.85, 1.75, 0.55);
    }
    if (typeof kit.buildBeverageCooler === 'function') {
      const dormCooler = kit.buildBeverageCooler();
      dormCooler.position.set(uniN.cx + 1.5, uniN.y, uniN.cz - 5.75);
      townGroup.add(dormCooler);
      tagInteractable(dormCooler, 'uni_dorm_cooler');
      addBox(sharedColliders, uniN.cx + 1.5, uniN.cz - 5.75, 1.2, 0.75);
      registerSpot({
        id: 'uni_dorm_cooler',
        title: 'Dorm Commons Beverage & Snack Fridge',
        floor: 0,
        category: 'schools',
        x: uniN.cx + 1.5, y: uniN.y, z: uniN.cz - 4.8,
        radius: 2.9,
        actions: window.CrownInteract && window.CrownInteract.buildFridgeActions
          ? window.CrownInteract.buildFridgeActions('uni_dorm_cooler', 'Dorm Mini-Fridge')
          : [],
      });
    }
    [uniN.cz - 5.6, uniN.cz + 5.6].forEach(function (dz, di) {
      if (typeof kit.buildWritingDesk === 'function') {
        const dDesk = kit.buildWritingDesk('uni_north_study', di === 0 ? 'crimson' : 'sapphire');
        dDesk.position.set(uniN.cx - 6.8, uniN.y, dz);
        dDesk.scale.set(0.84, 1, 0.84);
        townGroup.add(dDesk);
        tagInteractable(dDesk, 'uni_north_study');
        addBox(sharedColliders, uniN.cx - 6.8, dz, 1.35, 0.75);
      }
    });
    (function stockUniDorms() {
      const uDum = new THREE.Object3D();
      const boxG = kit.g.cushion || kit.g.box1;
      const cylG = kit.g.cyl1;
      const uLapMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x2f3542, roughness: 0.35, metalness: 0.68 }));
      const uScrMat = kit.keepMat(new THREE.MeshBasicMaterial({ color: 0xa4ecff }));
      const uBookMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 }));
      const uChairMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x3b4963, roughness: 0.62 }));
      const uLaps = new THREE.InstancedMesh(boxG, uLapMat, 4);
      const uScrs = new THREE.InstancedMesh(kit.g.box1, uScrMat, 4);
      const uBooks = new THREE.InstancedMesh(boxG, uBookMat, 8);
      const uMugs = new THREE.InstancedMesh(cylG, uBookMat, 4);
      const uChairSeats = new THREE.InstancedMesh(boxG, uChairMat, 3);
      const uChairBacks = new THREE.InstancedMesh(boxG, uChairMat, 3);
      const uCol = new THREE.Color();
      // Commons study desk (uniN.cx+6.4, uniN.cz-0.2 rotated -PI/2) + coffee table + 2 dorm desks
      const lapPts = [
        { x: uniN.cx + 6.45, y: uniN.y + 0.87, z: uniN.cz - 0.15, ry: -Math.PI * 0.5 },
        { x: uniN.cx - 6.8, y: uniN.y + 0.87, z: uniN.cz - 5.6, ry: 0 },
        { x: uniN.cx - 6.8, y: uniN.y + 0.87, z: uniN.cz + 5.6, ry: 0 },
        { x: uniN.cx + 0.32, y: uniN.y + 0.53, z: uniN.cz - 0.14, ry: 0.25 },
      ];
      lapPts.forEach(function (lp, i) {
        uDum.position.set(lp.x, lp.y, lp.z);
        uDum.rotation.set(0, lp.ry, 0);
        uDum.scale.set(0.32, 0.025, 0.22);
        uDum.updateMatrix();
        uLaps.setMatrixAt(i, uDum.matrix);
        uDum.position.set(lp.x - Math.sin(lp.ry) * 0.1, lp.y + 0.095, lp.z - Math.cos(lp.ry) * 0.1);
        uDum.rotation.set(-0.24, lp.ry, 0);
        uDum.scale.set(0.30, 0.18, 0.018);
        uDum.updateMatrix();
        uScrs.setMatrixAt(i, uDum.matrix);
        // Stacked textbooks + ceramic mugs
        uDum.position.set(lp.x + Math.cos(lp.ry) * 0.36, lp.y + 0.02, lp.z - Math.sin(lp.ry) * 0.36);
        uDum.rotation.set(0, lp.ry + 0.12, 0);
        uDum.scale.set(0.24, 0.05, 0.18);
        uDum.updateMatrix();
        uBooks.setMatrixAt(i * 2, uDum.matrix);
        uCol.setHex([0x7b1e34, 0x1f4e78, 0x2b6e4d, 0xc7922c][i % 4]);
        uBooks.setColorAt(i * 2, uCol);
        uDum.position.set(lp.x + Math.cos(lp.ry) * 0.36, lp.y + 0.065, lp.z - Math.sin(lp.ry) * 0.36);
        uDum.rotation.set(0, lp.ry - 0.1, 0);
        uDum.scale.set(0.22, 0.04, 0.16);
        uDum.updateMatrix();
        uBooks.setMatrixAt(i * 2 + 1, uDum.matrix);
        uCol.setHex([0xd4a238, 0x3f88c5, 0xc94a63, 0x5d9c73][i % 4]);
        uBooks.setColorAt(i * 2 + 1, uCol);
        uDum.position.set(lp.x - Math.cos(lp.ry) * 0.28, lp.y + 0.055, lp.z + Math.sin(lp.ry) * 0.28);
        uDum.rotation.set(0, 0, 0);
        uDum.scale.set(0.08, 0.11, 0.08);
        uDum.updateMatrix();
        uMugs.setMatrixAt(i, uDum.matrix);
        uCol.setHex([0xfbf7f0, 0xd88396, 0x89c2d9, 0xe8c574][i % 4]);
        uMugs.setColorAt(i, uCol);
      });
      // Study chairs at Commons desk + Dorm desks
      [
        { x: uniN.cx + 5.5, z: uniN.cz - 0.2, ry: Math.PI * 0.5 },
        { x: uniN.cx - 6.8, z: uniN.cz - 4.8, ry: 0 },
        { x: uniN.cx - 6.8, z: uniN.cz + 4.8, ry: Math.PI },
      ].forEach(function (ch, ci) {
        uDum.position.set(ch.x, uniN.y + 0.44, ch.z);
        uDum.rotation.set(0, ch.ry, 0);
        uDum.scale.set(0.46, 0.08, 0.46);
        uDum.updateMatrix();
        uChairSeats.setMatrixAt(ci, uDum.matrix);
        uDum.position.set(ch.x - Math.sin(ch.ry) * 0.20, uniN.y + 0.72, ch.z - Math.cos(ch.ry) * 0.20);
        uDum.rotation.set(0, ch.ry, 0);
        uDum.scale.set(0.46, 0.50, 0.08);
        uDum.updateMatrix();
        uChairBacks.setMatrixAt(ci, uDum.matrix);
      });
      if (uBooks.instanceColor) uBooks.instanceColor.needsUpdate = true;
      if (uMugs.instanceColor) uMugs.instanceColor.needsUpdate = true;
      [uLaps, uScrs, uBooks, uMugs, uChairSeats, uChairBacks].forEach(function (im) {
        im.computeBoundingBox();
        im.computeBoundingSphere();
        townGroup.add(im);
      });
    })();

    registerSpot({
      id: 'uni_north_study',
      title: 'University Dorm Honours Study Desk',
      floor: 0,
      category: 'schools',
      x: uniN.cx + 6.4, y: uniN.y, z: uniN.cz - 0.2,
      radius: 3.4,
      actions: [{
        id: 'uni_thesis_write', label: 'Draft Royal Doctorate Thesis (+₡140)', hint: '+₡140 Crowns & +22 Poise', instant: true,
        onInstant: function (actCtx) {
          actCtx.game.money = (actCtx.game.money || 0) + 140;
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 22, fun: 8 });
          actCtx.toast('Academic grant awarded for University Thesis! (+₡140 Crowns)');
        },
      }],
    });

    // 6D) BOTANIC GLASSHOUSE CONSERVATORY & HEALING GARDENS (x = 133.6, z = -23.0)
    const botanic = addEnterableLot({
      id: 'plot_botanic',
      title: 'Botanic Conservatory Glasshouse',
      signTitle: 'Botanic Glasshouse',
      signColor: '#255c42',
      subtitle: 'Rare orchids, palms, herbal tea Salon & botanical stroll',
      dirCategory: 'schools',
      x: 133.6, z: -23.0, w: 16.0, d: 12.0,
      wallH: 4.0,
      flatRoof: true,
      doorFace: 'S',
      floorMat: marbleMat, wallMat: glassMat, roofMat: glassMat,
      windows: false,
    });
    [[-4.8, -3.2], [4.8, -3.2], [-4.8, 3.0], [4.8, 3.0]].forEach(function (pt) {
      const pPlant = kit.buildPedestalPlant(true);
      pPlant.position.set(botanic.cx + pt[0], botanic.y, botanic.cz + pt[1]);
      townGroup.add(pPlant);
      addCircle(sharedColliders, botanic.cx + pt[0], botanic.cz + pt[1], 0.55);
    });
    const botTable = kit.buildTableSet('botanic_tea_table', false);
    botTable.position.set(botanic.cx, botanic.y, botanic.cz - 0.5);
    townGroup.add(botTable);
    tagInteractable(botTable, 'botanic_tea_table');
    addBox(sharedColliders, botanic.cx, botanic.cz - 0.5, 1.6, 1.0);
    registerSpot({
      id: 'botanic_tea_table',
      title: 'Botanic Conservatory Herbal Tea Salon',
      floor: 0,
      category: 'schools',
      x: botanic.cx, y: botanic.y, z: botanic.cz - 0.5,
      radius: 3.8,
      actions: [{
        id: 'sip_botanic_tea', label: 'Sip Jasmine Tea Among Orchids', hint: '+15 Poise/s & +14 Energy/s', pose: 'eat',
        anchor: {
          x: botanic.cx - 1.0, y: botanic.y, z: botanic.cz - 0.5, yaw: Math.PI * 0.5, rigOffsetY: -0.45, floorY: botanic.y, exitX: botanic.cx, exitZ: botanic.cz + 1.8, exitYaw: 0,
          partnerAnchor: { x: botanic.cx + 1.0, y: botanic.y, z: botanic.cz - 0.5, yaw: -Math.PI * 0.5, rigOffsetY: -0.45 },
        },
        rates: { composure: 15, energy: 14, hunger: 6 }, statusText: 'Sipping rare jasmine tea inside Botanic Glasshouse...',
      }],
    });

    // -----------------------------------------------------------
    // 7. WALLFLOUR & MAISON BRIOCHE 2-STORY PATISSERIE + BUMBLEBEE GLASSHOUSE (Delegated to bakery.js)
    // -----------------------------------------------------------
    let bakeryMod = null;
    if (window.CrownBakery && typeof window.CrownBakery.build === 'function') {
      bakeryMod = window.CrownBakery.build({
        THREE: THREE,
        kit: kit,
        townGroup: townGroup,
        sharedColliders: sharedColliders,
        ivoryMat: ivoryMat,
        parquetMat: parquetMat,
        sidewalkMat: sidewalkMat,
        goldMat: goldMat,
        glassMat: glassMat,
        terracottaMat: terracottaMat,
        addBox: addBox,
        addCircle: addCircle,
        addWallX: addWallX,
        addWallZ: addWallZ,
        placeToilet: placeToilet,
        placeVanitySink: placeVanitySink,
        tagInteractable: tagInteractable,
        registerSpot: registerSpot,
        recordDispatchGossip: recordDispatchGossip,
        cutaways: cutaways,
        walkableFloors: walkableFloors,
        townDirectory: townDirectory,
        townZones: townZones,
        townDoors: townDoors,
        dynamicNodes: dynamicNodes,
      });
    }

    // SUPERMARKET (x = -111.0, z = 40.0)
    const market = addEnterableLot({
      id: 'plot_supermarket',
      title: 'Marché Royale Supermarket',
      signTitle: 'Supermarket Marché',
      signColor: '#25523b',
      subtitle: 'Fresh produce aisles, beverage coolers, checkout POS & restroom',
      dirCategory: 'town',
      x: -111.0, z: 40.0, w: 13.6, d: 8.6,
      flatRoof: true, doorFace: 'S',
      floorMat: kit.palette.checkeredTile || tileFloorMat, wallMat: mintWallMat, roofMat: slateRoofMat,
      shutterMat: kit.palette.fabricColors.emerald,
    });
    [-3.6, 0, 3.6].forEach(function (ax, ai) {
      const aisleId = 'market_aisle_' + ai;
      const aisleMeta = [
        {
          title: 'Marché Fresh Produce Aisle',
          item: 'Heirloom Peaches & Organic Berries', price: 9, nutrition: 26,
          item2: 'Honeycrisp Apples & Fresh Avocados', price2: 11, nutrition2: 24,
        },
        {
          title: 'Marché Gourmet Pantry Aisle',
          item: 'Tuscan Olive Oil & Artisanal Pasta', price: 14, nutrition: 28,
          item2: 'Truffle Sea Salt & Wildflower Honey', price2: 16, nutrition2: 20,
        },
        {
          title: 'Marché Artisan Bakery Aisle',
          item: 'Warm Brioche Loaf & Croissants', price: 8, nutrition: 26,
          item2: 'French Baguettes & Almond Tart', price2: 12, nutrition2: 28,
        },
      ][ai];
      const gondola = kit.buildGroceryGondola(aisleId, ['produce', 'grocery', 'bakery'][ai]);
      gondola.position.set(market.cx + ax, market.y, market.cz - 1.5);
      townGroup.add(gondola);
      tagInteractable(gondola, aisleId);
      addBox(sharedColliders, market.cx + ax, market.cz - 1.5, 2.2, 0.85);
      registerSpot({
        id: aisleId,
        title: aisleMeta.title,
        floor: 0,
        category: 'town',
        x: market.cx + ax, y: market.y, z: market.cz - 1.5,
        radius: 3.2,
        actions: [
          {
            id: aisleId + '_add',
            label: 'Put ' + aisleMeta.item + ' in Basket / Trolley (₡' + aisleMeta.price + ')',
            hint: 'Add to your Marché Royale cart · Pay at Checkout POS',
            instant: true,
            onInstant: function (actCtx) {
              if (actCtx.shopping) actCtx.shopping.addToBasket('marche', { id: aisleId + '_good', name: aisleMeta.item, price: aisleMeta.price, category: 'grocery', nutrition: aisleMeta.nutrition }, actCtx);
            },
          },
          {
            id: aisleId + '_add2',
            label: 'Put ' + aisleMeta.item2 + ' in Basket / Trolley (₡' + aisleMeta.price2 + ')',
            hint: 'Add second selection to your cart · Pay at Checkout POS',
            instant: true,
            onInstant: function (actCtx) {
              if (actCtx.shopping) actCtx.shopping.addToBasket('marche', { id: aisleId + '_good2', name: aisleMeta.item2, price: aisleMeta.price2, category: 'grocery', nutrition: aisleMeta.nutrition2 }, actCtx);
            },
          },
          {
            id: aisleId + '_trolley',
            label: 'Push Green Marché Royale Shopping Trolley',
            hint: 'Wheel a rolling trolley down aisles & chillers',
            instant: true,
            onInstant: function (actCtx) {
              if (actCtx.shopping) actCtx.shopping.pickCart('marche', actCtx);
            },
          },
          {
            id: aisleId + '_basket',
            label: 'Pick Up Green Marché Royale Handheld Basket',
            hint: 'Carry basket while browsing aisles & chillers',
            instant: true,
            onInstant: function (actCtx) {
              if (actCtx.shopping) actCtx.shopping.pickBasket('marche', actCtx);
            },
          },
        ],
      });
    });
    [-1.1, 1.6].forEach(function (cxOff, ci) {
      const cart = kit.buildShoppingCart({ accentColor: 0x25523b, filled: ci === 0, interactId: 'market_cart_bay' });
      cart.position.set(market.cx + cxOff, market.y, market.cz + 2.25);
      cart.rotation.y = ci === 0 ? -0.35 : 0.15;
      townGroup.add(cart);
      addBox(sharedColliders, market.cx + cxOff, market.cz + 2.25, 0.65, 0.85);
    });
    registerSpot({
      id: 'market_cart_bay',
      title: 'Marché Royale Shopping Trolley & Basket Bay',
      floor: 0,
      category: 'town',
      x: market.cx + 0.25, y: market.y, z: market.cz + 2.25,
      radius: 3.6,
      actions: [
        {
          id: 'market_grab_cart',
          label: 'Push Green Marché Royale Shopping Trolley',
          hint: 'Wheel a rolling trolley through produce, bakery & coolers, then pay at Checkout!',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.pickCart('marche', actCtx);
          },
        },
        {
          id: 'marche_grab_basket',
          label: 'Pick Up Green Marché Royale Handheld Basket',
          hint: 'Carry basket on your arm through aisles before paying at checkout',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.pickBasket('marche', actCtx);
          },
        },
      ],
    });
    [-5.6, -4.4].forEach(function (fx) {
      const mF = kit.buildFridge(false);
      mF.position.set(market.cx + fx, market.y, market.cz - 3.4);
      townGroup.add(mF);
      tagInteractable(mF, 'market_fridge');
      addBox(sharedColliders, market.cx + fx, market.cz - 3.4, 0.95, 0.78);
    });
    registerSpot({
      id: 'market_fridge',
      title: 'Marché Royale Chilled Grab & Go Fridge',
      floor: 0,
      category: 'town',
      x: market.cx - 5.0, y: market.y, z: market.cz - 2.3,
      radius: 3.2,
      actions: (window.CrownInteract && window.CrownInteract.buildFridgeActions
        ? window.CrownInteract.buildFridgeActions('market_fridge', 'Chilled Case')
        : []).concat([
        {
          id: 'market_fridge_basket',
          label: 'Put Chilled Champagne & Juice Bottle in Basket / Trolley (₡16)',
          hint: 'Add chilled beverages to your Marché Royale cart · Pay at Checkout',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('marche', { id: 'marche_drink', name: 'Chilled Riviera Cider & Berry Bowl', price: 16, category: 'grocery', nutrition: 24 }, actCtx);
          },
        },
        {
          id: 'market_fridge_dairy',
          label: 'Put Organic Brie, Milk & Yogurt in Basket / Trolley (₡13)',
          hint: 'Add chilled dairy & artisanal cheese · Pay at Checkout',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('marche', { id: 'marche_brie', name: 'Organic Brie & Farm Milk', price: 13, category: 'grocery', nutrition: 26 }, actCtx);
          },
        },
      ]),
    });
    const mCooler = kit.buildBeverageCooler();
    mCooler.position.set(market.cx + 5.2, market.y, market.cz - 3.4);
    townGroup.add(mCooler);
    tagInteractable(mCooler, 'market_fridge');
    addBox(sharedColliders, market.cx + 5.2, market.cz - 3.4, 1.2, 0.8);
    const checkout = kit.buildCashierCounter('market_checkout', '#25523b', 'CHECKOUT POS');
    checkout.position.set(market.cx - 3.6, market.y, market.cz + 1.8);
    townGroup.add(checkout);
    tagInteractable(checkout, 'market_checkout');
    addBox(sharedColliders, market.cx - 3.6, market.cz + 1.8, 2.5, 0.9);
    registerSpot({
      id: 'market_checkout',
      title: 'Marché Royale Grocery Checkout',
      floor: 0,
      category: 'town',
      x: market.cx - 3.6, y: market.y, z: market.cz + 1.8,
      radius: 4.0,
      actions: [
        {
          id: 'buy_groceries', label: 'Pay & Leave With Marché Royale Bags', hint: 'Checks out your basket/trolley (or grabs a ₡42 Gourmet Hamper Bag) to carry home!', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) {
              const ok = actCtx.shopping.checkoutBasket('marche', actCtx, {
                name: 'Gourmet Groceries & Champagne',
                cost: 42,
                category: 'grocery',
                boost: { hunger: 32, fun: 16, composure: 10 },
                toast: 'Gourmet hamper bagged! Carry your green Marché Royale bag home to unpack.',
              });
              if (ok) {
                recordDispatchGossip(actCtx, 'A royal princess spotted shopping with her own Marché Royale bags!', 2, 1);
              }
            }
          },
        },
        {
          id: 'market_grab_cart_chk', label: 'Push Green Marché Royale Shopping Trolley', hint: 'Wheel trolley through aisles before paying at checkout', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.pickCart('marche', actCtx);
          },
        },
        {
          id: 'marche_grab_basket', label: 'Pick Up Green Marché Royale Shopping Basket', hint: 'Carry basket through aisles before paying at checkout', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.pickBasket('marche', actCtx);
          },
        },
      ],
    });
    addWallZ(townGroup, sharedColliders, 0, 3.3, market.cx + 3.4, market.cz + 1.2, market.cz + 4.2, market.cz + 2.7, 1.2, 0.2, mintWallMat);
    addWallX(townGroup, sharedColliders, 0, 3.3, market.cz + 1.2, market.cx + 3.4, market.cx + 6.7, null, 0, 0.2, mintWallMat);
    placeToilet(townGroup, sharedColliders, { id: 'market_toilet', title: 'Supermarket Washroom Toilet', floor: 0, rustic: true, x: market.cx + 5.7, y: market.y, z: market.cz + 3.2, yaw: -Math.PI * 0.5 });
    placeVanitySink(townGroup, sharedColliders, { id: 'market_sink', title: 'Supermarket Washroom Sink', floor: 0, rustic: true, x: market.cx + 4.5, y: market.y, z: market.cz + 1.9, yaw: 0 });

    // PIZZA PLACE — PALAZZO NAPOLI (x = -139.0, z = 40.0 — Full Sims-4 Pizzeria with Cashier, Menu, Showcase, Booths & Restroom!)
    const pizza = addEnterableLot({
      id: 'plot_pizza',
      title: 'Palazzo Napoli Pizza Place',
      signTitle: 'Pizza Place Napoli',
      signColor: '#8d2f23',
      subtitle: 'Wood-fired oven, hot slice vitrine, cashier counter, booths & washroom',
      dirCategory: 'town',
      x: -139.0, z: 40.0, w: 12.0, d: 8.6,
      dormer: true, doorFace: 'S',
      floorMat: kit.palette.pizzeriaTile || tileFloorMat, wallMat: butterWallMat, roofMat: terracottaMat,
      shutterMat: kit.palette.fabricColors.crimson,
    });
    const pizzaOven = kit.buildFireplace('pizza_oven', true);
    pizzaOven.position.set(pizza.cx - 3.6, pizza.y, pizza.cz - 3.4);
    townGroup.add(pizzaOven);
    if (pizzaOven.userData && pizzaOven.userData.flames) animatedFlames.push(pizzaOven.userData.flames);
    tagInteractable(pizzaOven, 'pizza_oven');
    addBox(sharedColliders, pizza.cx - 3.6, pizza.cz - 3.4, 2.4, 1.2);

    const pizzaCashier = kit.buildCashierCounter('pizza_cashier', '#8d2f23', 'PIZZA CASHIER');
    pizzaCashier.position.set(pizza.cx + 0.9, pizza.y, pizza.cz - 2.2);
    townGroup.add(pizzaCashier);
    tagInteractable(pizzaCashier, 'pizza_cashier');
    addBox(sharedColliders, pizza.cx + 0.9, pizza.cz - 2.2, 2.5, 0.9);

    const pizzaShowcase = kit.buildPizzaDisplayCase('pizza_case');
    pizzaShowcase.position.set(pizza.cx - 1.3, pizza.y, pizza.cz - 2.2);
    townGroup.add(pizzaShowcase);
    tagInteractable(pizzaShowcase, 'pizza_cashier');
    addBox(sharedColliders, pizza.cx - 1.3, pizza.cz - 2.2, 1.85, 0.9);

    if (kit.palette.pizzaMenu) {
      const menuBoard = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.25, 0.08), kit.palette.pizzaMenu);
      menuBoard.position.set(pizza.cx + 0.9, pizza.y + 2.25, pizza.cz - 4.05);
      townGroup.add(menuBoard);
    }
    const pCooler = kit.buildBeverageCooler();
    pCooler.position.set(pizza.cx + 4.4, pizza.y, pizza.cz - 3.5);
    townGroup.add(pCooler);
    addBox(sharedColliders, pizza.cx + 4.4, pizza.cz - 3.5, 1.2, 0.8);

    const pArt = kit.buildWallArt('landscape', 1.5, 1.15);
    pArt.rotation.y = Math.PI * 0.5;
    pArt.position.set(pizza.cx - 5.75, pizza.y + 2.0, pizza.cz);
    townGroup.add(pArt);

    [
      { x: pizza.cx - 3.6, z: pizza.cz + 0.7 },
      { x: pizza.cx - 0.8, z: pizza.cz + 0.7 },
      { x: pizza.cx - 3.6, z: pizza.cz + 2.9 },
    ].forEach(function (bt) {
      const bSet = kit.buildBoothTableSet('pizza_table');
      bSet.position.set(bt.x, pizza.y, bt.z);
      townGroup.add(bSet);
      tagInteractable(bSet, 'pizza_table');
      addBox(sharedColliders, bt.x, bt.z, 1.65, 1.1);
    });

    function onOrderPizza(actCtx) {
      if (actCtx.orderFood) {
        actCtx.orderFood({
          id: 'napoli_pizza_tray',
          name: 'Brick-Oven Margherita Pizza & Italian Soda',
          cost: 24,
          nutrition: 50,
          fun: 16,
          plateHex: 0xef4444,
          soupHex: 0xfacc15,
          drinkHex: 0xf97316,
          mode: 'meal',
        }, actCtx);
      }
    }
    const pizzaDrinkAction = {
      id: 'order_pizza_drink',
      label: 'Order Sparkling Blood Orange Italian Soda (₡7)',
      hint: 'Carry cold drink in hand & sip at Pizzeria Booth (+18 Food)',
      instant: true,
      onInstant: function (actCtx) {
        if (actCtx.orderFood) {
          actCtx.orderFood({
            id: 'napoli_orange_soda',
            name: 'Sparkling Blood Orange Soda',
            cost: 7,
            nutrition: 18,
            fun: 14,
            drinkHex: 0xf97316,
            mode: 'drink',
          }, actCtx);
        }
      },
    };
    const pizzaEatAction = {
      id: 'eat_pizza_sit', label: 'Sit in Pizzeria Booth & Eat Slice', hint: '+20 Food/s & +10 Fun/s', pose: 'eat',
      anchor: {
        x: pizza.cx - 4.58, y: pizza.y, z: pizza.cz + 0.7, yaw: Math.PI * 0.5, rigOffsetY: -0.45, floorY: pizza.y, exitX: pizza.cx - 2.3, exitZ: pizza.cz + 0.7, exitYaw: 0,
        partnerAnchor: { x: pizza.cx - 2.62, y: pizza.y, z: pizza.cz + 0.7, yaw: -Math.PI * 0.5, rigOffsetY: -0.45 },
      },
      rates: { hunger: 20, fun: 10 }, statusText: 'Feasting on wood-fired pizza at Palazzo Napoli...',
    };
    registerSpot({
      id: 'pizza_cashier',
      title: 'Palazzo Napoli Cashier & Slice Counter',
      floor: 0,
      category: 'town',
      x: pizza.cx + 0.9, y: pizza.y, z: pizza.cz - 2.2,
      radius: 3.6,
      actions: [
        { id: 'order_pizza_cashier', label: 'Pay Cashier for Truffle Pizza & Soda Tray (₡24)', hint: 'Carry real 3D pizza tray to any booth (+50 Food)', instant: true, onInstant: onOrderPizza },
        pizzaDrinkAction,
        pizzaEatAction,
      ],
    });
    registerSpot({
      id: 'pizza_table',
      title: 'Palazzo Napoli Pizzeria Dining Booths',
      floor: 0,
      category: 'town',
      x: pizza.cx - 2.6, y: pizza.y, z: pizza.cz + 1.4,
      radius: 4.0,
      actions: [
        pizzaEatAction,
        { id: 'order_pizza_booth', label: 'Order Truffle Pizza & Soda Tray to Table (₡24)', hint: 'Carry real 3D pizza tray (+50 Food)', instant: true, onInstant: onOrderPizza },
        pizzaDrinkAction,
      ],
    });
    registerSpot({
      id: 'pizza_oven',
      title: 'Wood-Fired Pizza Oven',
      floor: 0,
      category: 'town',
      x: pizza.cx - 3.6, y: pizza.y, z: pizza.cz - 3.4,
      radius: 3.4,
      actions: [
        { id: 'order_pizza', label: 'Order Brick-Oven Margherita Tray (₡24)', hint: 'Carry real 3D pizza tray (+50 Food)', instant: true, onInstant: onOrderPizza },
        pizzaDrinkAction,
        pizzaEatAction,
      ],
    });
    addWallZ(townGroup, sharedColliders, 0, 3.3, pizza.cx + 2.4, pizza.cz + 1.0, pizza.cz + 4.2, pizza.cz + 2.6, 1.2, 0.2, butterWallMat);
    addWallX(townGroup, sharedColliders, 0, 3.3, pizza.cz + 1.0, pizza.cx + 2.4, pizza.cx + 5.9, null, 0, 0.2, butterWallMat);
    placeToilet(townGroup, sharedColliders, { id: 'pizza_toilet', title: 'Pizzeria Washroom Toilet', floor: 0, rustic: true, x: pizza.cx + 5.0, y: pizza.y, z: pizza.cz + 3.2, yaw: -Math.PI * 0.5 });
    placeVanitySink(townGroup, sharedColliders, { id: 'pizza_sink', title: 'Pizzeria Washroom Sink', floor: 0, rustic: true, x: pizza.cx + 3.6, y: pizza.y, z: pizza.cz + 1.7, yaw: 0 });

    // -----------------------------------------------------------
    // 8. SEAMSTRESS, SHOPPING ARCADE, CLUB, POOL & HOTEL (Enriched!)
    // -----------------------------------------------------------
    const seam = addEnterableLot({
      id: 'plot_seamstress',
      title: 'Maison de Couture Seamstress',
      signTitle: 'Seamstress Couture',
      signColor: '#7f3c5c',
      subtitle: 'Silk gowns, fitting mirrors, lounge & partitioned washroom',
      dirCategory: 'town',
      x: 79.6, z: 39.8, w: 12.0, d: 8.2,
      dormer: true, doorFace: 'S',
      floorMat: parquetMat, wallMat: pastelPinkWall, roofMat: slateRoofMat,
      shutterMat: kit.palette.fabricColors.rose,
    });
    const seamRug = kit.buildRug(3.6, 2.8, 'rose');
    seamRug.position.set(seam.cx, seam.y, seam.cz);
    townGroup.add(seamRug);
    const seamVanity = kit.buildDressingVanity('seamstress_fitting', 'rose');
    seamVanity.position.set(seam.cx, seam.y, seam.cz - 3.0);
    townGroup.add(seamVanity);
    tagInteractable(seamVanity, 'seamstress_fitting');
    addBox(sharedColliders, seam.cx, seam.cz - 3.0, 1.4, 0.8);
    [-3.6, -2.0, 3.4].forEach(function (mx, mi) {
      const gCol = [kit.palette.fabricColors.rose, kit.palette.fabricColors.sapphire, kit.palette.fabricColors.gold || kit.palette.gold][mi];
      kit.addMesh(townGroup, kit.g.cyl1, kit.palette.gold, 0.1, 0.9, 0.1, seam.cx + mx, seam.y + 0.45, seam.cz - 2.1);
      kit.addMesh(townGroup, kit.g.cone1, gCol, 0.72, 1.15, 0.72, seam.cx + mx, seam.y + 1.05, seam.cz - 2.1);
      addCircle(sharedColliders, seam.cx + mx, seam.cz - 2.1, 0.42);
    });
    const seamDesk = kit.buildCashierCounter('seamstress_fitting', '#7f3c5c', 'ATELIER POS');
    seamDesk.position.set(seam.cx + 3.2, seam.y, seam.cz + 1.0);
    seamDesk.rotation.y = -Math.PI * 0.5;
    townGroup.add(seamDesk);
    tagInteractable(seamDesk, 'seamstress_fitting');
    addBox(sharedColliders, seam.cx + 3.2, seam.cz + 1.0, 0.9, 2.4);

    // Couture Sculpted Sewing Station + Gold Flywheel, Silk Drape & Handbag (seam.cx - 4.3, seam.cz - 0.1)
    (function buildSeamSewingTable() {
      const swGrp = kit.buildSewingStation('seamstress_fitting');
      swGrp.position.set(seam.cx - 4.3, seam.y, seam.cz - 0.1);
      townGroup.add(swGrp);
      if (typeof kit.buildDesignerHandbag === 'function') {
        const atelierBag = kit.buildDesignerHandbag({ mat: kit.palette.fabricColors.rose, style: 'kelly', scale: 1.05, interactId: 'seamstress_fitting' });
        atelierBag.position.set(seam.cx + 3.05, seam.y + 0.94, seam.cz + 0.55);
        atelierBag.rotation.y = -Math.PI * 0.4;
        townGroup.add(atelierBag);
      }
      addBox(sharedColliders, seam.cx - 4.3, seam.cz - 0.1, 1.35, 0.78);
    })();

    // Hand-Sewing Velvet Armchair & Garment Rack
    placeArmchair(townGroup, sharedColliders, {
      id: 'seam_hand_chair', title: 'Embroiderer’s Velvet Armchair', floor: 0,
      x: seam.cx - 1.2, y: seam.y, z: seam.cz + 1.8, yaw: Math.PI * 0.2, tone: 'rose',
    });
    (function buildGarmentRackAndBridalArch() {
      // Brass Garment Display Rack with Sculpted Silk Hangers (seam.cx + 1.5, seam.cz - 2.9)
      const rack = new THREE.Group();
      rack.position.set(seam.cx + 1.5, seam.y, seam.cz - 2.9);
      kit.addMesh(rack, kit.g.cyl1, kit.palette.gold, 0.04, 1.55, 0.04, -0.75, 0.78, 0);
      kit.addMesh(rack, kit.g.cyl1, kit.palette.gold, 0.04, 1.55, 0.04, 0.75, 0.78, 0);
      kit.addMesh(rack, kit.g.cyl1, kit.palette.gold, 0.03, 1.56, 0.03, 0, 1.54, 0, 0, 0, Math.PI * 0.5);
      [-0.45, -0.15, 0.15, 0.45].forEach(function (hx, hi) {
        const dressCol = [kit.palette.fabricColors.rose, kit.palette.fabricColors.sapphire, kit.palette.fabricColors.champagne, kit.palette.fabricColors.emerald][hi];
        if (typeof kit.buildGarmentHanger === 'function') {
          const hGown = kit.buildGarmentHanger({ kind: hi % 2 === 0 ? 'dress' : 'coat', mat: dressCol, scale: 1.45, noMerge: true });
          hGown.position.set(hx, 0.90, 0);
          rack.add(hGown);
        } else {
          kit.addMesh(rack, kit.g.garmentDress || kit.g.cushion, dressCol, 1.2, 1.2, 1.2, hx, 1.02, 0);
        }
      });
      townGroup.add(rack);
      tagInteractable(rack, 'seamstress_fitting');

      // Curved Bridal Floral Arch + Sculpted White Bridal Gown & Tailored Groom Tuxedo Mannequins (seam.cx + 3.5, seam.cz + 2.85)
      const arch = new THREE.Group();
      arch.position.set(seam.cx + 3.5, seam.y, seam.cz + 2.85);
      arch.rotation.y = -Math.PI * 0.25;
      const ivoryWood = kit.palette.ivory || whiteMarbleMat;
      [-1.08, 1.08].forEach(function (ax) {
        kit.addMesh(arch, kit.g.cyl1, ivoryWood, 0.16, 1.88, 0.16, ax, 0.94, 0);
        kit.addMesh(arch, kit.g.vaseUrn, ivoryWood, 0.55, 0.45, 0.55, ax, 0.02, 0);
      });
      const floralArchTop = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.085, 8, 20, Math.PI), ivoryWood);
      floralArchTop.position.set(0, 1.88, 0);
      arch.add(floralArchTop);
      for (let fi = 0; fi < 7; fi++) {
        const ang = (fi / 6) * Math.PI;
        const flwMat = fi % 2 === 0 ? kit.palette.fabricColors.rose : kit.palette.fabricColors.champagne;
        kit.addMesh(arch, kit.g.sphere1, flwMat, 0.24, 0.20, 0.22, Math.cos(ang) * 1.12, 1.92 + Math.sin(ang) * 1.12, 0.05);
      }
      // Bridal Gown Form (left) & Tailored Navy Tuxedo Mannequin (right)
      kit.addMesh(arch, kit.g.cyl1, kit.palette.gold, 0.07, 0.85, 0.07, -0.46, 0.42, 0);
      kit.addMesh(arch, kit.g.cone1, ivoryWood, 0.64, 1.12, 0.64, -0.46, 0.96, 0);
      kit.addMesh(arch, kit.g.sphere1, ivoryWood, 0.22, 0.28, 0.18, -0.46, 1.48, 0);
      kit.addMesh(arch, kit.g.cyl1, kit.palette.gold, 0.07, 0.85, 0.07, 0.46, 0.42, 0);
      kit.addMesh(arch, kit.g.cyl1, kit.palette.fabricColors.sapphire, 0.24, 0.62, 0.18, 0.46, 1.14, 0);
      kit.addMesh(arch, kit.g.cushion, kit.palette.fabricColors.sapphire, 0.42, 0.34, 0.20, 0.46, 1.32, 0);
      kit.addMesh(arch, kit.g.cushion, ivoryWood, 0.12, 0.30, 0.22, 0.46, 1.33, 0.02);
      kit.addMesh(arch, kit.g.sphere1, kit.palette.iron, 0.06, 0.04, 0.04, 0.46, 1.46, 0.12);
      townGroup.add(arch);
      tagInteractable(arch, 'seamstress_fitting');
      addBox(sharedColliders, seam.cx + 3.5, seam.cz + 2.85, 2.1, 0.9);
    })();

    registerSpot({
      id: 'seamstress_fitting',
      title: 'Seamstress Fitting Mirror & Bridal Atelier',
      floor: 0,
      category: 'town',
      x: seam.cx, y: seam.y, z: seam.cz - 1.2,
      radius: 5.5,
      actions: [
        {
          id: 'open_cas_seamstress', label: 'Commission Bespoke Gown (Open Wardrobe / CAS)', hint: 'Customize outfit, tiara & accessories', instant: true,
          onInstant: function () { if (window.CrownSave) window.CrownSave.save(true); window.CrownMenu.go('creator'); },
        },
        {
          id: 'seam_machine_work', label: 'Operate Couture Sewing Machine', hint: '+14 Poise/s & +10 Fun/s', pose: 'sew_machine',
          anchor: { x: seam.cx - 4.3, y: seam.y, z: seam.cz + 0.56, yaw: Math.PI, rigOffsetY: -0.45, floorY: seam.y, exitX: seam.cx - 3.3, exitZ: seam.cz + 0.56, exitYaw: Math.PI * 0.5 },
          rates: { composure: 14, fun: 10 }, statusText: 'Stitching silk seams cleanly at the couture sewing machine...',
        },
        {
          id: 'seam_hand_embroidery', label: 'Hand-Stitch Lace Embroidery in Armchair', hint: '+12 Poise/s & +8 Energy/s', pose: 'sew_hand',
          anchor: { x: seam.cx - 1.2, y: seam.y, z: seam.cz + 1.8, yaw: Math.PI * 0.2, rigOffsetY: -0.48, floorY: seam.y, exitX: seam.cx - 0.3, exitZ: seam.cz + 1.3, exitYaw: 0 },
          rates: { composure: 12, energy: 8, fun: 8 }, statusText: 'Embroidering pearl beadwork by hand...',
        },
        {
          id: 'seam_deliver_commission', label: 'Finish & Deliver Royal Gown Order (+₡65)', hint: 'Earn +₡65 atelier commission & +4 Clout', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.game) actCtx.game.money = (actCtx.game.money || 0) + 65;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 16, fun: 12 });
            recordDispatchGossip(actCtx, 'Maison de Couture delivered a custom hand-beaded gown to court!', 4, 0);
            actCtx.toast('Couture commission delivered! (+₡65 & +4 Clout)');
          },
        },
        {
          id: 'seam_bridal_arch_admire', label: 'Practice Bridal Walk & Admire Couture Mirror', hint: '+22 Poise & +16 Fun', pose: 'admire_mirror',
          anchor: { x: seam.cx, y: seam.y, z: seam.cz - 2.15, yaw: Math.PI, floorY: seam.y, exitX: seam.cx, exitZ: seam.cz - 1.3, exitYaw: 0 },
          rates: { composure: 22, fun: 16 }, statusText: 'Pivoting gracefully before the gilded bridal fitting mirror...',
        },
        {
          id: 'fit_couture', label: 'Fit Silk Dress & Adjust Hem (-₡110)', hint: '+28 Poise & +4 Crown Dispatch Clout', instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 110) return actCtx.toast('Need ₡110 Crowns.');
            actCtx.game.money -= 110;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 28, fun: 16 });
            recordDispatchGossip(actCtx, 'A stunning custom gown just left Maison de Couture!', 4, 0);
            actCtx.toast('Tailored couture perfection! (+28 Poise, +4 Clout)');
          },
        },
      ],
    });
    addWallZ(townGroup, sharedColliders, 0, 3.3, seam.cx - 2.6, seam.cz + 1.0, seam.cz + 4.0, seam.cz + 2.5, 1.2, 0.2, pastelPinkWall);
    addWallX(townGroup, sharedColliders, 0, 3.3, seam.cz + 1.0, seam.cx - 5.9, seam.cx - 2.6, null, 0, 0.2, pastelPinkWall);
    placeToilet(townGroup, sharedColliders, { id: 'seam_toilet', title: 'Atelier Powder Toilet', floor: 0, rustic: false, x: seam.cx - 4.9, y: seam.y, z: seam.cz + 3.0, yaw: Math.PI * 0.5 });
    placeVanitySink(townGroup, sharedColliders, { id: 'seam_sink', title: 'Atelier Powder Sink', floor: 0, rustic: false, x: seam.cx - 3.8, y: seam.y, z: seam.cz + 1.6, yaw: 0 });

    // GALERIE ROYALE GRAND SHOPPING MALL (4 Storeys + Covered Valet Garage + Skylight Atrium, x = 106.5, z = 39.0)
    let mallMod = null;
    if (window.CrownMall && typeof window.CrownMall.build === 'function') {
      mallMod = window.CrownMall.build({
        THREE: THREE,
        kit: kit,
        townGroup: townGroup,
        sharedColliders: sharedColliders,
        walkableFloors: walkableFloors,
        cutaways: cutaways,
        townZones: townZones,
        townDirectory: townDirectory,
        townDoors: townDoors,
        dynamicNodes: dynamicNodes,
        ivoryMat: ivoryMat,
        marbleMat: marbleMat,
        whiteMarbleMat: whiteMarbleMat,
        parquetMat: parquetMat,
        goldMat: goldMat,
        glassMat: clearWindowMat,
        clearWindowMat: clearWindowMat,
        sidewalkMat: sidewalkMat,
        asphaltMat: asphaltMat,
        roadLineMat: roadLineMat,
        boxwoodMat: boxwoodMat,
        addBox: addBox,
        addCircle: addCircle,
        addWallX: addWallX,
        addWallZ: addWallZ,
        buildPiercedWallX: buildPiercedWallX,
        buildPiercedWallZ: buildPiercedWallZ,
        placeToilet: placeToilet,
        placeVanitySink: placeVanitySink,
        placeSofa: placeSofa,
        placeArmchair: placeArmchair,
        tagInteractable: tagInteractable,
        registerSpot: registerSpot,
        registerDrivableCar: registerDrivableCar,
        recordDispatchGossip: recordDispatchGossip,
      });
    }

    // TARGET SUPERSTORE & WALMART SUPERCENTER (Two Completely Separate Standalone West Stores)
    let targetMod = null;
    let walmartMod = null;
    const retailStoreCtx = {
      THREE: THREE,
      kit: kit,
      townGroup: townGroup,
      sharedColliders: sharedColliders,
      walkableFloors: walkableFloors,
      cutaways: cutaways,
      townZones: townZones,
      townDirectory: townDirectory,
      townDoors: townDoors,
      dynamicNodes: dynamicNodes,
      ivoryMat: ivoryMat,
      goldMat: goldMat,
      glassMat: clearWindowMat,
      clearWindowMat: clearWindowMat,
      sidewalkMat: sidewalkMat,
      asphaltMat: asphaltMat,
      roadLineMat: roadLineMat,
      boxwoodMat: boxwoodMat,
      addBox: addBox,
      addCircle: addCircle,
      addWallX: addWallX,
      addWallZ: addWallZ,
      buildPiercedWallX: buildPiercedWallX,
      placeToilet: placeToilet,
      placeVanitySink: placeVanitySink,
      tagInteractable: tagInteractable,
      registerSpot: registerSpot,
      registerDrivableCar: registerDrivableCar,
      recordDispatchGossip: recordDispatchGossip,
    };
    if (window.CrownTarget && typeof window.CrownTarget.build === 'function') {
      targetMod = window.CrownTarget.build(retailStoreCtx);
    }
    if (window.CrownWalmart && typeof window.CrownWalmart.build === 'function') {
      walmartMod = window.CrownWalmart.build(retailStoreCtx);
    }

    // CLUB COURONNE PRIVÉ (18+, x = 133.6, z = 39.4)
    const club = addEnterableLot({
      id: 'plot_club',
      title: 'Club Couronne Privé (18+)',
      signTitle: 'Club Nightlife 18+',
      signColor: '#36143d',
      subtitle: 'VIP velvet booths, illuminated dancefloor, bar & washroom',
      dirCategory: 'town',
      x: 133.6, z: 39.4, w: 13.6, d: 8.6,
      flatRoof: true, windows: false, doorFace: 'S',
      floorMat: clubDarkMat, wallMat: clubDarkMat, roofMat: slateRoofMat,
    });
    const danceFloorMat = kit.keepMat(new THREE.MeshBasicMaterial({ color: 0xd966ff }));
    const danceFloor = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 4.2), danceFloorMat);
    danceFloor.rotation.x = -Math.PI / 2;
    danceFloor.position.set(club.cx, club.y + 0.03, club.cz + 0.2);
    danceFloor.userData.noMerge = true;
    townGroup.add(danceFloor);
    const djBooth = kit.buildKitchenCounter('club_dj', false);
    djBooth.position.set(club.cx, club.y, club.cz - 3.0);
    townGroup.add(djBooth);
    tagInteractable(djBooth, 'club_dj');
    addBox(sharedColliders, club.cx, club.cz - 3.0, 3.0, 0.9);
    placeSofa(townGroup, sharedColliders, {
      id: 'club_vip_booth', title: 'Club Couronne VIP Booth', floor: 0,
      x: club.cx - 4.4, y: club.y, z: club.cz - 0.6, yaw: Math.PI * 0.5, tone: 'crimson', w: 2.6,
    });
    placeToilet(townGroup, sharedColliders, { id: 'club_toilet', title: 'Club Couronne VIP Restroom', floor: 0, rustic: false, x: club.cx + 5.6, y: club.y, z: club.cz - 2.9, yaw: -Math.PI * 0.5 });
    placeVanitySink(townGroup, sharedColliders, { id: 'club_sink', title: 'Club Powder Mirror Vanity', floor: 0, rustic: false, x: club.cx + 5.4, y: club.y, z: club.cz + 0.6, yaw: -Math.PI * 0.5 });
    const clubChand = kit.buildChandelier(0.95);
    clubChand.position.set(club.cx, club.y + 3.0, club.cz);
    club.roofGrp.add(clubChand);
    registerSpot({
      id: 'club_dj',
      title: 'Club Couronne Dancefloor & Bar',
      floor: 0,
      category: 'town',
      shortcut: true,
      x: club.cx, y: club.y, z: club.cz + 0.2,
      radius: 4.5,
      actions: [
        {
          id: 'club_dance', label: 'Dance Under Chandelier Lasers', hint: '+22 Fun/s & VIP Scandal Buzz', pose: 'dance',
          anchor: { x: club.cx, y: club.y, z: club.cz + 0.2, yaw: Math.PI, floorY: club.y, exitX: club.cx, exitZ: club.cz + 2.2, exitYaw: 0 },
          rates: { fun: 22, energy: -3 }, statusText: 'Dancing at Club Couronne Privé...',
        },
        {
          id: 'club_toast', label: 'Order Sparkling Velvet Cocktail / Champagne (₡18)', hint: 'Carry VIP drink in hand +26 Fun & +5 Scandal on Crown Dispatch', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood && actCtx.orderFood({
              id: 'club_velvet_champagne',
              name: 'VIP Velvet Rosé Champagne',
              cost: 18,
              nutrition: 18,
              fun: 26,
              drinkHex: 0xf43f5e,
              mode: 'drink',
            }, actCtx)) {
              recordDispatchGossip(actCtx, 'After-hours scandal: Heiress photographed sipping rosé champagne inside Club Couronne Privé!', 3, 5);
            }
          },
        },
      ],
    });

    // VILLA AZURE RESORT LAGOON SWIMMING POOL (x = 79.6, z = 27.6)
    const poolX = 79.6;
    const poolZ = 27.6;

    // 2D helpers in local pool space (lx = x - poolX, lz = z - poolZ)
    const lagoonPtsLocal = [
      [-3.4, -3.2], [-1.6, -3.9], [0.6, -4.1], [3.0, -3.8], [5.1, -3.1], [6.2, -1.8],
      [5.5, -0.4], [4.1, 0.45], [4.4, 1.35], [6.0, 2.25], [6.3, 3.75], [5.1, 4.95],
      [2.9, 5.65], [0.4, 5.75], [-2.1, 5.45], [-4.2, 4.55], [-5.2, 2.95],
      [-4.6, 1.55], [-3.5, 0.75], [-3.7, -0.15], [-4.9, -1.05], [-4.7, -2.35],
    ];
    function pointInLocalPoly(lx, lz, poly) {
      let inside = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const xi = poly[i][0], zi = poly[i][1];
        const xj = poly[j][0], zj = poly[j][1];
        const intersect = ((zi > lz) !== (zj > lz)) && (lx < ((xj - xi) * (lz - zi)) / ((zj - zi) || 1e-6) + xi);
        if (intersect) inside = !inside;
      }
      return inside;
    }
    function buildSmoothShapePts(ctrlPts, segsPerEdge) {
      const vecs = ctrlPts.map(function (p) { return new THREE.Vector2(p[0], -p[1]); });
      const curve = new THREE.SplineCurve(vecs.concat([vecs[0]]));
      return curve.getSpacedPoints(ctrlPts.length * (segsPerEdge || 3));
    }
    const smoothLagoonPts2D = buildSmoothShapePts(lagoonPtsLocal, 3);
    const lagoonPolyWorld = smoothLagoonPts2D.map(function (v) { return [v.x, -v.y]; });

    // Iridescent Turquoise / Aqua / Lavender Glass Mosaic Texture
    const mosaicCanvas = document.createElement('canvas');
    mosaicCanvas.width = 256;
    mosaicCanvas.height = 256;
    const mCtx = mosaicCanvas.getContext('2d');
    mCtx.fillStyle = '#127d91';
    mCtx.fillRect(0, 0, 256, 256);
    const tilePalette = ['#1ca3b8', '#22b8c9', '#38d0dc', '#5b9fe0', '#7e8be6', '#a48ee6', '#5de2dc', '#18889e'];
    for (let ty = 0; ty < 16; ty++) {
      for (let tx = 0; tx < 16; tx++) {
        const idx = ((tx * 7 + ty * 13 + (tx ^ ty) * 5) % tilePalette.length);
        mCtx.fillStyle = tilePalette[idx];
        mCtx.fillRect(tx * 16 + 1, ty * 16 + 1, 14, 14);
        mCtx.fillStyle = 'rgba(255,255,255,0.22)';
        mCtx.fillRect(tx * 16 + 2, ty * 16 + 2, 12, 3);
      }
    }
    const mosaicTex = new THREE.CanvasTexture(mosaicCanvas);
    mosaicTex.colorSpace = THREE.SRGBColorSpace;
    mosaicTex.wrapS = THREE.RepeatWrapping;
    mosaicTex.wrapT = THREE.RepeatWrapping;
    mosaicTex.repeat.set(6, 5);
    const mosaicMat = kit.keepMat(new THREE.MeshStandardMaterial({
      map: mosaicTex,
      roughness: 0.18,
      metalness: 0.16,
    }));
    const copingStoneMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xebe0cd, roughness: 0.56 }));
    const darkTimberMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x2c2019, roughness: 0.62 }));
    const darkRoofMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x1d1a1f, roughness: 0.72 }));
    const warmOrbMat = kit.keepMat(new THREE.MeshStandardMaterial({
      color: 0xfff3d4,
      emissive: 0xffc66e,
      emissiveIntensity: 1.55,
      roughness: 0.22,
    }));
    const boulderMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x7c7468, roughness: 0.9 }));
    const palmBarkMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x6f533a, roughness: 0.88 }));
    const palmFrondMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0x2e6f3d, roughness: 0.68, side: THREE.DoubleSide }));

    // Extruded Travertine Patio Deck (y = 0 .. 0.24) with clean freeform lagoon cutout hole
    const patioShape = new THREE.Shape();
    patioShape.moveTo(-9.6, -6.7);
    patioShape.lineTo(9.6, -6.7);
    patioShape.lineTo(9.6, 5.7);
    patioShape.lineTo(-9.6, 5.7);
    patioShape.closePath();

    const holePath = new THREE.Path();
    smoothLagoonPts2D.forEach(function (pt, idx) {
      if (idx === 0) holePath.moveTo(pt.x, pt.y);
      else holePath.lineTo(pt.x, pt.y);
    });
    holePath.closePath();
    patioShape.holes.push(holePath);

    const patioGeo = new THREE.ExtrudeGeometry(patioShape, { depth: 0.24, bevelEnabled: false });
    patioGeo.rotateX(-Math.PI / 2);
    const poolDeck = new THREE.Mesh(patioGeo, poolDeckMat);
    poolDeck.position.set(poolX, 0.0, poolZ);
    poolDeck.receiveShadow = true;
    townGroup.add(poolDeck);
    walkableFloors.push({ minX: poolX - 9.6, maxX: poolX + 9.6, minZ: poolZ - 5.7, maxZ: poolZ + 6.7, y: 0.24 });

    // Sunken Lagoon Mosaic Floor (y = -0.68) & Inner Basin Wall
    const floorShape = new THREE.Shape();
    smoothLagoonPts2D.forEach(function (pt, idx) {
      const sx = pt.x * 1.06;
      const sy = pt.y * 1.06;
      if (idx === 0) floorShape.moveTo(sx, sy);
      else floorShape.lineTo(sx, sy);
    });
    floorShape.closePath();
    const basinFloorGeo = new THREE.ExtrudeGeometry(floorShape, { depth: 0.14, bevelEnabled: false });
    basinFloorGeo.rotateX(-Math.PI / 2);
    const basinFloor = new THREE.Mesh(basinFloorGeo, mosaicMat);
    basinFloor.position.set(poolX, -0.82, poolZ);
    basinFloor.receiveShadow = true;
    townGroup.add(basinFloor);

    // Curved Basin Wall Ring + Iridescent Coping Trim
    const wallRingShape = new THREE.Shape();
    smoothLagoonPts2D.forEach(function (pt, idx) {
      const ox = pt.x * 1.07;
      const oy = pt.y * 1.07;
      if (idx === 0) wallRingShape.moveTo(ox, oy);
      else wallRingShape.lineTo(ox, oy);
    });
    wallRingShape.closePath();
    wallRingShape.holes.push(holePath);
    const basinWallGeo = new THREE.ExtrudeGeometry(wallRingShape, { depth: 0.92, bevelEnabled: false });
    basinWallGeo.rotateX(-Math.PI / 2);
    const basinWall = new THREE.Mesh(basinWallGeo, mosaicMat);
    basinWall.position.set(poolX, -0.68, poolZ);
    townGroup.add(basinWall);

    const copingShape = new THREE.Shape();
    smoothLagoonPts2D.forEach(function (pt, idx) {
      const cx = pt.x * 1.09;
      const cy = pt.y * 1.09;
      if (idx === 0) copingShape.moveTo(cx, cy);
      else copingShape.lineTo(cx, cy);
    });
    copingShape.closePath();
    copingShape.holes.push(holePath);
    const copingGeo = new THREE.ExtrudeGeometry(copingShape, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.02, bevelSegments: 1, curveSegments: 8 });
    copingGeo.rotateX(-Math.PI / 2);
    const copingMesh = new THREE.Mesh(copingGeo, copingStoneMat);
    copingMesh.position.set(poolX, 0.23, poolZ);
    copingMesh.receiveShadow = true;
    townGroup.add(copingMesh);

    // 3 Wide Curved Iridescent Submerged Entry Steps in SW Bay
    function buildCurvedStepMesh(cx, cz, radius, startAng, endAng, topY, depthH) {
      const stShape = new THREE.Shape();
      const segs = 14;
      for (let i = 0; i <= segs; i++) {
        const a = startAng + (endAng - startAng) * (i / segs);
        const sx = cx + Math.cos(a) * radius;
        const sy = -(cz + Math.sin(a) * radius);
        if (i === 0) stShape.moveTo(sx, sy);
        else stShape.lineTo(sx, sy);
      }
      const rIn = Math.max(0.35, radius - 0.72);
      for (let i = segs; i >= 0; i--) {
        const a = startAng + (endAng - startAng) * (i / segs);
        stShape.lineTo(cx + Math.cos(a) * rIn, -(cz + Math.sin(a) * rIn));
      }
      stShape.closePath();
      const gStep = new THREE.ExtrudeGeometry(stShape, { depth: depthH, bevelEnabled: false });
      gStep.rotateX(-Math.PI / 2);
      const mStep = new THREE.Mesh(gStep, mosaicMat);
      mStep.position.set(poolX, topY - depthH, poolZ);
      mStep.receiveShadow = true;
      return mStep;
    }
    // Center of SW step arc in local space: (-2.7, 3.85) radiating out toward (-1.8, 4.95)
    const stepArcCx = -2.35;
    const stepArcCz = 3.95;
    townGroup.add(buildCurvedStepMesh(stepArcCx, stepArcCz, 2.35, Math.PI * 0.15, Math.PI * 0.92, 0.06, 0.74));
    townGroup.add(buildCurvedStepMesh(stepArcCx, stepArcCz, 1.72, Math.PI * 0.12, Math.PI * 0.94, -0.14, 0.54));
    townGroup.add(buildCurvedStepMesh(stepArcCx, stepArcCz, 1.12, Math.PI * 0.08, Math.PI * 0.96, -0.38, 0.30));

    function getVillaStepFloorY(x, z) {
      const lx = x - poolX;
      const lz = z - poolZ;
      if (!pointInLocalPoly(lx, lz, lagoonPolyWorld)) return null;
      const dx = lx - stepArcCx;
      const dz = lz - stepArcCz;
      const r = Math.hypot(dx, dz);
      const ang = Math.atan2(dz, dx);
      if (ang >= 0.12 && ang <= Math.PI * 0.96) {
        if (r >= 1.68 && r <= 2.42) return 0.06;
        if (r >= 1.08 && r < 1.68) return -0.14;
        if (r >= 0.45 && r < 1.08) return -0.38;
      }
      return -0.68;
    }

    function isPointInVillaWater(x, z) {
      const lx = x - poolX;
      const lz = z - poolZ;
      if (!pointInLocalPoly(lx, lz, lagoonPolyWorld)) return false;
      const fy = getVillaStepFloorY(x, z);
      // Step 1 (0.06) is shallow ankle-wade; Step 2 (-0.14), Step 3 (-0.38) and Deep Lagoon (-0.68) count as swimming water
      return fy !== null && fy <= -0.10;
    }

    // Crystal-Clear Translucent Animated GLSL Lagoon Water Surface (y = 0.20)
    const poolWaterUniforms = {
      uTime: { value: 0 },
      uShallowColor: { value: new THREE.Color(0x2fd6df) },
      uDeepColor: { value: new THREE.Color(0x0b7991) },
      uSkyColor: { value: new THREE.Color(0xffdcb0) },
    };
    const lagoonWaterShape = new THREE.Shape();
    smoothLagoonPts2D.forEach(function (pt, idx) {
      if (idx === 0) lagoonWaterShape.moveTo(pt.x, pt.y);
      else lagoonWaterShape.lineTo(pt.x, pt.y);
    });
    lagoonWaterShape.closePath();
    const lagoonWaterGeo = new THREE.ShapeGeometry(lagoonWaterShape, 10);
    lagoonWaterGeo.rotateX(-Math.PI / 2);
    const lagoonWaterMat = kit.keepMat(new THREE.ShaderMaterial({
      uniforms: poolWaterUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: [
        'uniform float uTime;',
        'varying vec2 vWorldXZ;',
        'varying float vWave;',
        'void main() {',
        '  vec4 wp = modelMatrix * vec4(position, 1.0);',
        '  float w = sin(wp.x * 2.1 + uTime * 2.1) * 0.012 + cos(wp.z * 2.6 - uTime * 1.7) * 0.011 + sin((wp.x + wp.z) * 3.8 + uTime * 2.8) * 0.006;',
        '  wp.y += w;',
        '  vWorldXZ = wp.xz;',
        '  vWave = w;',
        '  gl_Position = projectionMatrix * viewMatrix * wp;',
        '}',
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform vec3 uShallowColor;',
        'uniform vec3 uDeepColor;',
        'uniform vec3 uSkyColor;',
        'varying vec2 vWorldXZ;',
        'varying float vWave;',
        'void main() {',
        '  float ripA = sin(vWorldXZ.x * 5.2 + uTime * 2.4) * cos(vWorldXZ.y * 4.8 - uTime * 1.9);',
        '  float ripB = sin((vWorldXZ.x - vWorldXZ.y) * 6.5 + uTime * 3.1);',
        '  float caustic = smoothstep(0.35, 0.95, 0.5 + 0.32 * ripA + 0.22 * ripB);',
        '  float glint = pow(max(0.0, 0.52 + 0.48 * sin(vWorldXZ.x * 8.4 + uTime * 3.2) * cos(vWorldXZ.y * 7.6 - uTime * 2.7)), 10.0);',
        '  vec3 col = mix(uDeepColor, uShallowColor, 0.52 + caustic * 0.35);',
        '  col += uSkyColor * (glint * 0.55 + caustic * 0.08 + vWave * 2.2);',
        '  float alpha = clamp(0.34 + glint * 0.24 + caustic * 0.06, 0.30, 0.58);',
        '  gl_FragColor = vec4(col, alpha);',
        '}',
      ].join('\n'),
    }));
    const lagoonWaterMesh = new THREE.Mesh(lagoonWaterGeo, lagoonWaterMat);
    lagoonWaterMesh.position.set(poolX, 0.20, poolZ);
    lagoonWaterMesh.renderOrder = 3;
    lagoonWaterMesh.userData.noMerge = true;
    townGroup.add(lagoonWaterMesh);
    tagInteractable(lagoonWaterMesh, 'azure_pool_swim');
    tagInteractable(basinFloor, 'azure_pool_swim');
    tagInteractable(copingMesh, 'azure_pool_swim');

    // Resort Extras Group (floating orb lights + pastel swim ring + underwater light discs)
    const poolExtras = new THREE.Group();
    poolExtras.position.set(poolX, 0, poolZ);
    poolExtras.userData.noMerge = true;
    const floatRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.16, 12, 24),
      kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xf4a9b8, roughness: 0.28 }))
    );
    floatRing.rotation.x = Math.PI * 0.5;
    floatRing.position.set(1.4, 0.21, 1.8);
    floatRing.userData.noMerge = true;
    poolExtras.add(floatRing);
    poolFloatRings.push({ mesh: floatRing, baseX: 1.4, baseZ: 1.8, worldX: poolX + 1.4, worldZ: poolZ + 1.8, waterY: 0.21 });

    // Glowing floating water spheres + submerged turquoise cove lights
    const floatingOrbs = [];
    [[2.4, 0.19, -1.6, 0.18], [-1.2, 0.19, 0.4, 0.15]].forEach(function (fo) {
      const orb = new THREE.Mesh(new THREE.SphereGeometry(fo[3], 14, 10), warmOrbMat);
      orb.position.set(fo[0], fo[1], fo[2]);
      orb.userData.noMerge = true;
      poolExtras.add(orb);
      floatingOrbs.push({ mesh: orb, baseY: fo[1], phase: fo[0] + fo[2] });
    });
    const underwaterOrbMat = kit.keepMat(new THREE.MeshStandardMaterial({
      color: 0x9cf8ff,
      emissive: 0x3ef0ff,
      emissiveIntensity: 1.6,
      roughness: 0.2,
    }));
    [[-1.8, -0.58, 2.2], [2.2, -0.58, -2.5], [3.4, -0.58, 2.8]].forEach(function (uw) {
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 12), underwaterOrbMat);
      lamp.position.set(uw[0], uw[1], uw[2]);
      poolExtras.add(lamp);
    });
    townGroup.add(poolExtras);
    tagInteractable(poolExtras, 'azure_pool_swim');

    // Ringed Tropical Palm Trees + Curved Stone Planter Peninsulas + Glowing Garden Orbs
    function buildLagoonPalm(px, pz, scaleH, tiltX, tiltZ) {
      const palmGrp = new THREE.Group();
      palmGrp.position.set(px, 0.24, pz);
      const segs = 5;
      let curX = 0, curY = 0, curZ = 0;
      for (let s = 0; s < segs; s++) {
        const t = s / segs;
        const rBot = 0.22 * (1 - t * 0.42);
        const rTop = 0.22 * (1 - (t + 0.18) * 0.42);
        const segH = scaleH / segs;
        const trunkSeg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, segH * 1.06, 7), palmBarkMat);
        curX += tiltX * t * 0.18;
        curZ += tiltZ * t * 0.18;
        curY = (s + 0.5) * segH;
        trunkSeg.position.set(curX, curY, curZ);
        trunkSeg.rotation.set(tiltZ * 0.12, 0, -tiltX * 0.12);
        palmGrp.add(trunkSeg);
      }
      const crownY = scaleH;
      for (let f = 0; f < 7; f++) {
        const ang = (f / 7) * Math.PI * 2;
        const frond = new THREE.Mesh(new THREE.ConeGeometry(0.32, 2.35, 4), palmFrondMat);
        frond.scale.set(1.0, 1.0, 0.14);
        frond.position.set(curX + Math.cos(ang) * 1.02, crownY + 0.15, curZ + Math.sin(ang) * 1.02);
        frond.rotation.order = 'YXZ';
        frond.rotation.y = -ang + Math.PI * 0.5;
        frond.rotation.x = Math.PI * 0.36;
        palmGrp.add(frond);
      }
      // Warm Amber Palm Trunk Uplight Fixture
      const upOrb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), warmOrbMat);
      upOrb.position.set(0.32, 0.16, 0.24);
      palmGrp.add(upOrb);
      townGroup.add(palmGrp);
    }

    buildLagoonPalm(poolX - 5.1, poolZ + 0.35, 5.4, 0.25, -0.15);
    buildLagoonPalm(poolX + 5.2, poolZ + 0.65, 5.6, -0.22, -0.12);
    buildLagoonPalm(poolX + 6.9, poolZ - 4.5, 5.9, -0.18, 0.18);
    buildLagoonPalm(poolX + 1.8, poolZ - 4.9, 5.1, 0.12, 0.14);
    buildLagoonPalm(poolX - 7.8, poolZ + 4.4, 4.8, 0.18, -0.14);

    // Coastal Boulders & Glowing Spherical Garden Lamps on the Two Lagoon Peninsulas + Corners
    [
      [poolX - 4.3, poolZ + 0.4, 0.42], [poolX - 5.4, poolZ - 0.1, 0.36],
      [poolX + 4.6, poolZ + 0.5, 0.44], [poolX + 5.5, poolZ + 1.1, 0.34],
      [poolX - 7.0, poolZ + 4.8, 0.46], [poolX + 7.2, poolZ + 4.9, 0.40],
    ].forEach(function (bk) {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(bk[2], 0), boulderMat);
      rock.scale.set(1.25, 0.72, 1.05);
      rock.position.set(bk[0], 0.24 + bk[2] * 0.35, bk[1]);
      townGroup.add(rock);
    });

    [
      [poolX - 3.9, poolZ + 0.65, 0.22], [poolX + 4.5, poolZ + 0.75, 0.24],
      [poolX + 5.6, poolZ + 0.2, 0.19], [poolX - 6.3, poolZ + 4.6, 0.22],
      [poolX + 7.6, poolZ - 3.9, 0.21], [poolX + 3.2, poolZ - 4.2, 0.18],
    ].forEach(function (go) {
      const gOrb = new THREE.Mesh(new THREE.SphereGeometry(go[2], 12, 10), warmOrbMat);
      gOrb.position.set(go[0], 0.24 + go[2] * 0.85, go[1]);
      townGroup.add(gOrb);
    });

    // Instanced Tropical Shrubs & Blossoms framing planters + perimeter (computeBoundingSphere required!)
    const shrubCoords = [
      [-4.6, 0.55], [-5.2, 0.9], [-4.2, -0.2], [4.7, 0.2], [5.4, 0.9], [4.9, 1.3],
      [-7.4, 4.9], [-6.6, 5.2], [7.2, -4.6], [7.8, -3.5], [7.9, 1.5], [7.8, 3.6],
      [-0.5, -5.0], [2.4, -5.1], [5.6, -4.9], [-8.8, 3.8],
    ];
    const shrubGeo = new THREE.DodecahedronGeometry(0.42, 1);
    const shrubInst = new THREE.InstancedMesh(shrubGeo, boxwoodMat, shrubCoords.length);
    const blossomMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xf7d8e8, emissive: 0x3b1f2e, emissiveIntensity: 0.2, roughness: 0.55 }));
    const blossomGeo = new THREE.DodecahedronGeometry(0.14, 0);
    const blossomInst = new THREE.InstancedMesh(blossomGeo, blossomMat, shrubCoords.length * 2);
    const _shrubM4 = new THREE.Matrix4();
    const _shrubS = new THREE.Vector3();
    const _shrubQ = new THREE.Quaternion();
    const _shrubP = new THREE.Vector3();
    shrubCoords.forEach(function (sc, idx) {
      _shrubP.set(poolX + sc[0], 0.42, poolZ + sc[1]);
      _shrubS.set(1.15 + (idx % 3) * 0.22, 0.72 + (idx % 2) * 0.25, 1.1);
      _shrubM4.compose(_shrubP, _shrubQ, _shrubS);
      shrubInst.setMatrixAt(idx, _shrubM4);
      for (let b = 0; b < 2; b++) {
        _shrubP.set(poolX + sc[0] + (b === 0 ? -0.18 : 0.20), 0.64, poolZ + sc[1] + (b === 0 ? 0.14 : -0.16));
        _shrubS.set(1, 0.85, 1);
        _shrubM4.compose(_shrubP, _shrubQ, _shrubS);
        blossomInst.setMatrixAt(idx * 2 + b, _shrubM4);
      }
    });
    shrubInst.instanceMatrix.needsUpdate = true;
    shrubInst.computeBoundingSphere();
    blossomInst.instanceMatrix.needsUpdate = true;
    blossomInst.computeBoundingSphere();
    townGroup.add(shrubInst);
    townGroup.add(blossomInst);

    // Dark-Timber Resort Cabana Dining Pavilion (NW Poolside Terrace, x: poolX-6.7, z: poolZ-2.8)
    const cabX = poolX - 6.7;
    const cabZ = poolZ - 2.8;
    const cabGrp = new THREE.Group();
    cabGrp.position.set(cabX, 0.24, cabZ);
    const cabRoof = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.22, 4.6), darkRoofMat);
    cabRoof.position.set(0, 2.78, 0);
    cabRoof.castShadow = true;
    cabGrp.add(cabRoof);
    const cabPeak = new THREE.Mesh(new THREE.ConeGeometry(3.45, 0.95, 4), darkRoofMat);
    cabPeak.rotation.y = Math.PI * 0.25;
    cabPeak.position.set(0, 3.34, 0);
    cabGrp.add(cabPeak);
    const cabCeilingGlow = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), warmOrbMat);
    cabCeilingGlow.position.set(0, 2.52, 0);
    cabGrp.add(cabCeilingGlow);
    [[-2.2, -2.0], [2.2, -2.0], [-2.2, 2.0], [2.2, 2.0]].forEach(function (cp) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.74, 0.22), darkTimberMat);
      col.position.set(cp[0], 1.37, cp[1]);
      col.castShadow = true;
      cabGrp.add(col);
      addCircle(sharedColliders, cabX + cp[0], cabZ + cp[1], 0.22);
    });
    // Back stucco screen wall + outdoor teak dining table & 4 cushioned chairs
    const cabBackWall = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.55, 0.16), ivoryMat);
    cabBackWall.position.set(0, 1.28, -2.05);
    cabGrp.add(cabBackWall);
    addBox(sharedColliders, cabX, cabZ - 2.05, 4.4, 0.25);

    kit.addMesh(cabGrp, kit.g.cushion, darkTimberMat, 2.08, 0.09, 1.18, 0, 0.74, 0.2);
    [-0.74, 0.74].forEach(function (tx) {
      kit.addMesh(cabGrp, kit.g.leg, darkTimberMat, 1.05, 0.72, 1.05, tx, 0, 0.2);
    });
    kit.addMesh(cabGrp, kit.g.vaseUrn, goldMat, 0.6, 0.6, 0.6, 0, 0.79, 0.2);
    kit.addMesh(cabGrp, kit.g.sphere1, kit.palette.fabricColors.rose, 0.18, 0.13, 0.18, 0, 1.04, 0.2);
    addBox(sharedColliders, cabX, cabZ + 0.2, 2.05, 1.15);

    const cabSeatOffsets = [
      { dx: -0.62, dz: -0.65, yaw: 0 },
      { dx: 0.62, dz: -0.65, yaw: 0 },
      { dx: -0.62, dz: 1.05, yaw: Math.PI },
      { dx: 0.62, dz: 1.05, yaw: Math.PI },
    ];
    cabSeatOffsets.forEach(function (cs) {
      const sign = cs.yaw === 0 ? -1 : 1;
      kit.addMesh(cabGrp, kit.g.cushion, darkTimberMat, 0.50, 0.08, 0.48, cs.dx, 0.40, cs.dz);
      kit.addMesh(cabGrp, kit.g.cushion, kit.palette.fabricColors.champagne, 0.44, 0.08, 0.42, cs.dx, 0.46, cs.dz);
      kit.addMesh(cabGrp, kit.g.cushion, darkTimberMat, 0.50, 0.46, 0.09, cs.dx, 0.68, cs.dz + sign * 0.20);
      kit.addMesh(cabGrp, kit.g.pillow, kit.palette.fabricColors.champagne, 0.36, 0.32, 0.10, cs.dx, 0.65, cs.dz + sign * 0.12);
      [-0.18, 0.18].forEach(function (lx) {
        kit.addMesh(cabGrp, kit.g.leg, darkTimberMat, 0.78, 0.40, 0.78, cs.dx + lx, 0, cs.dz + 0.16);
        kit.addMesh(cabGrp, kit.g.leg, darkTimberMat, 0.78, 0.40, 0.78, cs.dx + lx, 0, cs.dz - 0.16);
      });
    });
    townGroup.add(cabGrp);
    tagInteractable(cabGrp, 'pool_cabana_dining');
    registerSpot({
      id: 'pool_cabana_dining',
      title: 'Lagoon Cabana Dining Pavilion',
      floor: 0,
      category: 'dining',
      x: cabX, y: 0.24, z: cabZ + 0.2, radius: 3.1,
      actions: [
        {
          id: 'dine_cabana', label: 'Dine & Sip Cocktails in Cabana', hint: '+30 Hunger/s & +14 Fun/s overlooking the lagoon', pose: 'eat',
          anchor: { x: cabX - 0.62, y: 0.24, z: cabZ + 1.05, yaw: Math.PI, rigOffsetY: -0.49, floorY: 0.24, exitX: cabX - 0.62, exitZ: cabZ + 1.85, exitYaw: 0 },
          seats: cabSeatOffsets.map(function (cs) {
            return { x: cabX + cs.dx, y: 0.24, z: cabZ + cs.dz, yaw: cs.yaw, rigOffsetY: -0.49, floorY: 0.24 };
          }),
          rates: { hunger: 30, fun: 14, composure: 8 },
          statusText: 'Enjoying twilight bites & chilled rosé beneath the Villa Azure Cabana...',
        },
        {
          id: 'chat_cabana', label: 'Lounge & Chat in Shade', hint: '+12 Energy/s & +12 Composure/s', pose: 'sofa',
          anchor: { x: cabX + 0.62, y: 0.24, z: cabZ + 1.05, yaw: Math.PI, rigOffsetY: -0.49, floorY: 0.24, exitX: cabX + 0.62, exitZ: cabZ + 1.85, exitYaw: 0 },
          rates: { energy: 12, composure: 12, fun: 10 },
          statusText: 'Relaxing under the dark-timber cabana overlooking the glowing lagoon...',
        },
      ],
    });

    // Pool Zone registration using freeform polygon check
    villaPoolState = {
      uniforms: poolWaterUniforms,
      floatingOrbs: floatingOrbs,
      waterY: 0.20,
      isPointInWater: isPointInVillaWater,
      getGroundY: getVillaStepFloorY,
    };
    poolZones.push({
      minX: poolX - 5.4,
      maxX: poolX + 6.5,
      minZ: poolZ - 4.3,
      maxZ: poolZ + 6.0,
      y: 0.20,
      isPointInWater: isPointInVillaWater,
      getGroundY: getVillaStepFloorY,
    });
    townZones.push({ minX: poolX - 9.8, maxX: poolX + 9.8, minZ: poolZ - 6.0, maxZ: poolZ + 6.8, label: 'Villa Azure Swimming Pool' });

    const poolSign = kit.buildPlotSign('Villa Azure Swimming Pool', '#1c637a');
    poolSign.position.set(poolX - 9.8, 0, poolZ + 3.2);
    poolSign.rotation.y = -Math.PI * 0.5;
    townGroup.add(poolSign);

    // 3 Cushioned Sun Loungers positioned on the back-right stone terrace (matching reference photo!)
    [1.2, 4.2, 7.1].forEach(function (lx, li) {
      const lounger = kit.buildPoolLounger(['champagne', 'rose', 'sapphire'][li], 'pool_lounger_' + li);
      lounger.position.set(poolX + lx, 0.24, poolZ - 4.7);
      townGroup.add(lounger);
      tagInteractable(lounger, 'pool_lounger_' + li);
      addBox(sharedColliders, poolX + lx, poolZ - 4.7, 0.9, 1.9);
      registerSpot({
        id: 'pool_lounger_' + li, title: 'Poolside Sun Lounger', floor: 0, category: 'town',
        x: poolX + lx, y: 0.24, z: poolZ - 4.7, radius: 2.2,
        actions: [{
          id: 'tan_' + li, label: 'Sunbathe on Riviera Pool Lounger', hint: '+12 Energy/s & +10 Fun/s', pose: 'daydream',
          anchor: { x: poolX + lx, y: 0.66, z: poolZ - 4.82, yaw: 0, rigOffsetY: 0.08, floorY: 0.24, exitX: poolX + lx + 1.1, exitZ: poolZ - 4.5, exitYaw: 0 },
          rates: { energy: 12, fun: 10, composure: 5 }, statusText: 'Basking beside the shimmering Villa Azure Resort Lagoon...',
        }],
      });
    });

    // Stainless Steel Curved Pool Ladder + Expanding Splash VFX Rings + Royal Baby Stroller
    (function buildLagoonLadderAndStroller() {
      const chromeMat = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xe6eef5, roughness: 0.18, metalness: 0.85 }));
      const lad = new THREE.Group();
      lad.position.set(poolX + 5.75, 0.24, poolZ + 0.15);
      lad.rotation.y = -Math.PI * 0.5;
      [-0.24, 0.24].forEach(function (rx) {
        kit.addMesh(lad, kit.g.cyl1, chromeMat, 0.032, 0.72, 0.032, rx, 0.36, -0.18);
        kit.addMesh(lad, kit.g.cyl1, chromeMat, 0.032, 0.42, 0.032, rx, 0.70, 0.02, Math.PI * 0.5, 0, 0);
        kit.addMesh(lad, kit.g.cyl1, chromeMat, 0.032, 1.15, 0.032, rx, 0.14, 0.22);
      });
      [0.25, -0.05, -0.35].forEach(function (ry) {
        kit.addMesh(lad, kit.g.box1, chromeMat, 0.48, 0.04, 0.08, 0, ry, 0.22);
      });
      townGroup.add(lad);
      tagInteractable(lad, 'azure_pool_swim');

      const splashMat = kit.keepMat(new THREE.MeshBasicMaterial({ color: 0xe0fbff, transparent: true, opacity: 0.78, side: THREE.DoubleSide }));
      villaSplashRing = new THREE.Mesh(new THREE.RingGeometry(0.24, 0.44, 24), splashMat);
      villaSplashRing.rotation.x = -Math.PI * 0.5;
      villaSplashRing.position.set(poolX + 2.8, 0.23, poolZ + 0.15);
      villaSplashRing.visible = false;
      villaSplashRing.userData.noMerge = true;
      townGroup.add(villaSplashRing);
      villaSplashRing2 = new THREE.Mesh(new THREE.RingGeometry(0.14, 0.28, 24), splashMat);
      villaSplashRing2.rotation.x = -Math.PI * 0.5;
      villaSplashRing2.position.set(poolX + 2.8, 0.235, poolZ + 0.15);
      villaSplashRing2.visible = false;
      villaSplashRing2.userData.noMerge = true;
      townGroup.add(villaSplashRing2);

      // Pushable Sculpted Royal Baby Pram on South Poolside Promenade (poolX - 5.2, 0.24, poolZ + 5.1)
      const st = kit.buildPramStroller('rose', 'villa_baby_stroller');
      st.position.set(poolX - 5.2, 0.24, poolZ + 5.1);
      st.rotation.y = Math.PI * 0.5;
      const babySkin = kit.keepMat(new THREE.MeshStandardMaterial({ color: 0xf0c7ab, roughness: 0.55 }));
      const babyHead = new THREE.Mesh(kit.g.sphere1, babySkin);
      babyHead.scale.set(0.11, 0.11, 0.11);
      babyHead.position.set(0, 0.70, 0.08);
      babyHead.castShadow = false;
      st.add(babyHead);
      villaStrollerGroup = st;
      st.userData.baseX = poolX - 5.2;
      st.userData.baseZ = poolZ + 5.1;
      townGroup.add(st);
      tagInteractable(st, 'villa_baby_stroller');
      addBox(sharedColliders, poolX - 5.2, poolZ + 5.1, 0.92, 0.68);
    })();

    registerSpot({
      id: 'villa_baby_stroller',
      title: 'Royal Baby Pram & Poolside Stroller',
      floor: 0,
      category: 'town',
      x: poolX - 5.2, y: 0.24, z: poolZ + 5.1,
      radius: 2.8,
      actions: [
        {
          id: 'stroll_baby_promenade', label: 'Push Baby Stroller Along Pool Promenade', hint: '+18 Fun/s & +14 Poise/s', pose: 'push_stroller',
          anchor: { x: poolX - 5.88, y: 0.24, z: poolZ + 5.1, yaw: -Math.PI * 0.5, floorY: 0.24, exitX: poolX - 6.4, exitZ: poolZ + 5.1, exitYaw: 0 },
          rates: { fun: 18, composure: 14 },
          statusText: 'Strolling the royal baby pram gently beside the azure lagoon...',
        },
        {
          id: 'lift_royal_baby', label: 'Lift & Play with Royal Baby Overhead', hint: '+22 Fun/s & +16 Poise/s', pose: 'lift_baby',
          anchor: { x: poolX - 5.88, y: 0.24, z: poolZ + 5.1, yaw: -Math.PI * 0.5, floorY: 0.24, exitX: poolX - 6.4, exitZ: poolZ + 5.1, exitYaw: 0 },
          rates: { fun: 22, composure: 16 },
          statusText: 'Lifting and bouncing the royal baby with warm laughter...',
        },
      ],
    });

    registerSpot({
      id: 'azure_pool_swim',
      title: 'Villa Azure Swimming Pool',
      floor: 0,
      category: 'toilets',
      shortcut: true,
      x: poolX - 1.2, y: 0.24, z: poolZ + 4.7,
      bounds: { minX: poolX - 5.6, maxX: poolX + 6.6, minZ: poolZ - 4.4, maxZ: poolZ + 6.2 },
      radius: 2.6,
      actions: [
        {
          id: 'swim_azure', label: 'Wade Down Steps & Swim', hint: '+16 Fun/s & +12 Hygiene/s (switches into swimwear!)', instant: true,
          onInstant: function (actCtx) {
            actCtx.playerCtrl.teleport(poolX + 0.4, poolZ + 1.0, Math.PI, 0.20);
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 12, hygiene: 10 });
            actCtx.toast('Changed into swimwear and waded into the Villa Azure Lagoon!');
          },
        },
        {
          id: 'climb_pool_ladder', label: 'Climb Chrome Pool Ladder', hint: '+14 Fun/s & +12 Hygiene/s', pose: 'climb_ladder',
          anchor: { x: poolX + 5.45, y: 0.14, z: poolZ + 0.15, yaw: Math.PI * 0.5, floorY: 0.24, exitX: poolX + 6.3, exitZ: poolZ + 0.15, exitYaw: Math.PI * 0.5 },
          rates: { fun: 14, hygiene: 12 },
          statusText: 'Climbing up the stainless pool ladder from the crystal water...',
        },
        {
          id: 'dive_pool_edge', label: 'Dive Cleanly From Pool Edge (+Splash VFX)', hint: '+22 Fun & +14 Poise splash entry', pose: 'pool_edge_dive',
          anchor: { x: poolX + 5.55, y: 0.24, z: poolZ + 0.15, yaw: Math.PI * 0.5, floorY: 0.24, exitX: poolX + 3.2, exitZ: poolZ + 0.15, exitYaw: Math.PI * 0.5 },
          rates: { fun: 22, composure: 14, hygiene: 12 },
          onStart: function () { diveSplashUntil = lastTownElapsed + 4.0; },
          statusText: 'Executing a clean poolside dive with sparkling water splash...',
        },
        {
          id: 'float_azure', label: 'Float on Back & Relax', hint: '+12 Energy/s, +16 Fun/s & +10 Hygiene/s', pose: 'swim_float',
          anchor: { x: poolX - 0.8, y: 0.20, z: poolZ + 0.4, yaw: 0, rigOffsetY: -0.22, floorY: 0.24, exitX: poolX - 4.4, exitZ: poolZ + 5.8, exitYaw: 0 },
          rates: { energy: 12, fun: 16, hygiene: 10, composure: 8 },
          statusText: 'Floating face-up on the crystal Villa Azure Lagoon...',
        },
        {
          id: 'splash_azure', label: 'Splash & Play in Lagoon', hint: '+20 Fun/s & +12 Hygiene/s', pose: 'swim_splash',
          anchor: { x: poolX + 1.4, y: 0.20, z: poolZ + 0.6, yaw: Math.PI, rigOffsetY: -0.96, floorY: 0.24, exitX: poolX - 4.4, exitZ: poolZ + 5.8, exitYaw: 0 },
          rates: { fun: 20, hygiene: 12 },
          statusText: 'Splashing playfully in the sparkling Villa Azure Lagoon...',
        },
      ],
    });
    townDirectory.push(ctx.spots ? ctx.spots.azure_pool_swim : { id: 'azure_pool_swim', title: 'Villa Azure Swimming Pool', category: 'town', x: poolX - 1.2, y: 0.24, z: poolZ + 4.7, actions: [] });

    // Cherry Blossom University Quad is built inside university.js (at x = 106.5, z = 27.6)


    // GRAND HÔTEL MONTIERI PARIS (3-STOREY + COURTYARD VALET PARKING, delegated to hotel.js)
    let hotelMod = null;
    if (window.CrownHotel && typeof window.CrownHotel.build === 'function') {
      hotelMod = window.CrownHotel.build({
        THREE: THREE,
        kit: kit,
        townGroup: townGroup,
        sharedColliders: sharedColliders,
        walkableFloors: walkableFloors,
        cutaways: cutaways,
        townZones: townZones,
        townDirectory: townDirectory,
        townDoors: townDoors,
        dynamicNodes: dynamicNodes,
        animatedFlames: animatedFlames,
        ivoryMat: ivoryMat,
        marbleMat: marbleMat,
        whiteMarbleMat: whiteMarbleMat,
        parquetMat: parquetMat,
        goldMat: goldMat,
        glassMat: clearWindowMat,
        clearWindowMat: clearWindowMat,
        slateRoofMat: slateRoofMat,
        waterMat: waterMat,
        boxwoodMat: boxwoodMat,
        addBox: addBox,
        addCircle: addCircle,
        addWallX: addWallX,
        addWallZ: addWallZ,
        buildPiercedWallX: buildPiercedWallX,
        buildPiercedWallZ: buildPiercedWallZ,
        placeBed: placeBed,
        placeToilet: placeToilet,
        placeVanitySink: placeVanitySink,
        placeTub: placeTub,
        tagInteractable: tagInteractable,
        registerSpot: registerSpot,
        registerDrivableCar: registerDrivableCar,
        recordDispatchGossip: recordDispatchGossip,
      });
    }

    // AUTONOMOUS CARPOOL CRUISERS ON RIVIERA BOULEVARDS
    const cruisers = [];
    if (kit && typeof kit.buildParkedCar === 'function') {
      const cruiserDefs = [
        {
          id: 'boulevard_cruiser_west',
          paintHex: '#253954',
          isConvertible: true,
          speed: 6.4,
          loop: [[-123.5, 0.0], [-67.0, 0.0], [-67.0, -10.5], [-123.5, -10.5]],
          riders: [
            { seat: 'driver', hex: '#1e2738', trim: '#d4af55', hair: 'slick-gala', male: true },
            { seat: 'frontPass', hex: '#b85d74', trim: '#fff4e4', hair: 'royal-waves', male: false },
            { seat: 'rearRight', hex: '#4f7a9e', trim: '#f8e6c8', hair: 'riviera-bob', male: false },
          ],
        },
        {
          id: 'boulevard_cruiser_east',
          paintHex: '#7d2236',
          isConvertible: false,
          speed: 6.0,
          loop: [[67.0, 0.0], [120.5, 0.0], [120.5, -10.5], [67.0, -10.5]],
          riders: [
            { seat: 'driver', hex: '#283244', trim: '#d4af55', hair: 'wavy-curtain-shag', male: true },
            { seat: 'frontPass', hex: '#4b7a5e', trim: '#faf2e6', hair: 'romantic-bun', male: false },
          ],
        },
        {
          id: 'boulevard_ambulance_town',
          paintHex: 'ambulance',
          isSuv: true,
          isConvertible: false,
          isAmbulance: true,
          speed: 8.6,
          emergencySpeed: 12.2,
          loop: [[-153.5, -10.5], [120.5, -10.5], [120.5, 0.0], [-153.5, 0.0]],
          riders: [
            { seat: 'driver', hex: '#1d4b6e', trim: '#eef6fc', hair: 'slick-gala', male: true },
            { seat: 'frontPass', hex: '#1d4b6e', trim: '#a6e4ff', hair: 'romantic-bun', male: false },
          ],
        },
        {
          id: 'campus_er_ambulance',
          paintHex: 'ambulance',
          isSuv: true,
          isConvertible: false,
          isAmbulance: true,
          speed: 8.2,
          emergencySpeed: 11.8,
          loop: [[77.6, -13.0], [77.6, -54.0], [55.5, -54.0], [55.5, -160.0], [112.5, -160.0], [112.5, -54.0], [81.2, -54.0], [81.2, -13.0]],
          riders: [
            { seat: 'driver', hex: '#1d4b6e', trim: '#eef6fc', hair: 'wavy-curtain-shag', male: true },
            { seat: 'frontPass', hex: '#225e6e', trim: '#ffd6de', hair: 'riviera-bob', male: false },
          ],
        },
        {
          id: 'hospital_riviera_ambulance',
          paintHex: 'ambulance',
          isSuv: true,
          isConvertible: false,
          isAmbulance: true,
          speed: 8.8,
          emergencySpeed: 12.4,
          loop: [[120.5, -10.5], [120.5, 48.0], [67.0, 48.0], [67.0, -10.5], [79.6, -10.5], [79.6, -54.0], [112.5, -54.0], [112.5, -160.0], [55.5, -160.0], [55.5, -54.0], [79.6, -54.0], [79.6, -10.5]],
          riders: [
            { seat: 'driver', hex: '#1d4b6e', trim: '#eef6fc', hair: 'slick-gala', male: true },
            { seat: 'frontPass', hex: '#1d4b6e', trim: '#a6e4ff', hair: 'royal-waves', male: false },
          ],
        },
        {
          id: 'west_district_sedan',
          paintHex: '#4e6d5a',
          isConvertible: false,
          speed: 5.9,
          loop: [[-218.0, 0.0], [-123.5, 0.0], [-123.5, 48.0], [-218.0, 48.0]],
          riders: [
            { seat: 'driver', hex: '#26342d', trim: '#f2dec0', hair: 'male-curl-fringe', male: true },
            { seat: 'frontPass', hex: '#a65e70', trim: '#fff4e4', hair: 'sleek-tucked-bob', male: false },
          ],
        },
        {
          id: 'west_suburb_convertible',
          paintHex: '#d49b3b',
          isConvertible: true,
          speed: 6.5,
          loop: [[-123.5, 19.2], [-67.0, 19.2], [-67.0, 48.0], [-123.5, 48.0]],
          riders: [
            { seat: 'driver', hex: '#5c3c28', trim: '#f8e6c8', hair: 'riviera-bob', male: false },
            { seat: 'frontPass', hex: '#23324b', trim: '#d4af55', hair: 'slick-gala', male: true },
          ],
        },
        {
          id: 'university_mall_suv',
          paintHex: '#2c3e5a',
          isSuv: true,
          isConvertible: false,
          speed: 6.2,
          loop: [[67.0, 0.0], [156.5, 0.0], [156.5, 48.0], [67.0, 48.0]],
          riders: [
            { seat: 'driver', hex: '#2c2235', trim: '#d4af55', hair: 'wavy-curtain-shag', male: true },
            { seat: 'rearRight', hex: '#4f7a9e', trim: '#faf2e6', hair: 'royal-waves', male: false },
          ],
        },
        {
          id: 'east_airfield_convertible',
          paintHex: '#8b3a52',
          isConvertible: true,
          speed: 6.8,
          loop: [[156.5, 0.0], [222.0, 0.0], [222.0, 48.0], [156.5, 48.0]],
          riders: [
            { seat: 'driver', hex: '#1e2738', trim: '#e8c87e', hair: 'marie-updo', male: false },
            { seat: 'frontPass', hex: '#384654', trim: '#eef4f8', hair: 'male-curl-fringe', male: true },
          ],
        },
        {
          id: 'medical_campus_commuter',
          paintHex: '#236b64',
          isConvertible: false,
          speed: 5.6,
          loop: [[55.5, -54.0], [112.5, -54.0], [112.5, -160.0], [55.5, -160.0]],
          riders: [
            { seat: 'driver', hex: '#f4f8fc', trim: '#1f4f46', hair: 'slick-gala', male: true },
            { seat: 'frontPass', hex: '#e3f1ea', trim: '#1f5446', hair: 'romantic-bun', male: false },
          ],
        },
        {
          id: 'boulevard_police_patrol',
          paintHex: 'police',
          isSuv: false,
          isConvertible: false,
          isPolice: true,
          speed: 7.4,
          emergencySpeed: 11.4,
          loop: [[67.0, 0.0], [-67.0, 0.0], [-67.0, 48.0], [67.0, 48.0]],
          riders: [
            { seat: 'driver', hex: '#102242', trim: '#facc15', hair: 'slick-gala', male: true },
            { seat: 'frontPass', hex: '#102242', trim: '#facc15', hair: 'romantic-bun', male: false },
          ],
        },
      ];
      cruiserDefs.forEach(function (cd) {
        const car = kit.buildParkedCar(cd.paintHex, Boolean(cd.isSuv), null, cd.isConvertible);
        car.traverse(function (m) { if (m.isMesh) m.castShadow = false; });
        const initNx = (cd.loop[1] ? cd.loop[1][0] : cd.loop[0][0]) - cd.loop[0][0];
        const initNz = (cd.loop[1] ? cd.loop[1][1] : cd.loop[0][1]) - cd.loop[0][1];
        const initYaw = (Math.abs(initNx) + Math.abs(initNz)) > 0.01 ? Math.atan2(initNx, initNz) : Math.PI * 0.5;
        car.position.set(cd.loop[0][0], 0.03, cd.loop[0][1]);
        car.rotation.y = initYaw;
        car.userData.noMerge = true;
        townGroup.add(car);
        dynamicNodes.push(car);
        if (window.CrownPlayer && typeof window.CrownPlayer.buildRoyalCharacterMesh === 'function' && car.userData.seats) {
          cd.riders.forEach(function (rd, rIdx) {
            const seatCoord = car.userData.seats[rd.seat];
            if (!seatCoord) return;
            const rMesh = window.CrownPlayer.buildRoyalCharacterMesh(
              {
                body: rd.male
                  ? { bodyType: 'tailored-masc', sliders: { height: 1.02, shoulders: 1.12, waist: 0.92, hips: 0.90, bust: 0.72 } }
                  : { sliders: { height: 0.96 } },
                look: { hairStyle: rd.male ? 'male-curl-fringe' : rd.hair, gender: rd.male ? 'male' : 'female', facialHair: rd.male ? 'light-stubble' : 'none' },
                wardrobe: { outfitId: rd.male ? 'chore-jacket-widejeans' : 'riviera-resort-midi', themeId: 'signature' },
              },
              { name: cd.id + '_rider_' + rIdx, role: rd.seat === 'driver' ? 'chauffeur' : 'royal', gender: rd.male ? 'male' : 'female', dressHex: rd.hex, trimHex: rd.trim, showPlumbob: false }
            );
            if (!rMesh || !rMesh.root) return;
            rMesh.root.position.set(0, 0, 0);
            rMesh.root.rotation.set(0, 0, 0);
            if (window.CrownAnim && typeof window.CrownAnim.applyPose === 'function') {
              const rBaseLeg = rMesh.baseLeg || 0.94;
              window.CrownAnim.applyPose(rMesh, rd.seat === 'driver' ? 'drive' : 'drive_passenger', 0.016, rIdx * 0.7, {
                steer: 0,
                rigOffsetY: -rBaseLeg * 0.62,
              });
            }
            if (typeof kit.mergeStaticGroup === 'function') {
              const hiddenNodes = [];
              rMesh.root.traverse(function (m) {
                if (m !== rMesh.root && m.visible === false) { hiddenNodes.push(m); return; }
                if (m.userData) { delete m.userData.noMerge; delete m.userData.rig; delete m.userData.noFreeze; delete m.userData.noMatDedupe; }
                if (m.isMesh) m.castShadow = false;
              });
              for (let hi = 0; hi < hiddenNodes.length; hi++) {
                if (hiddenNodes[hi].parent) hiddenNodes[hi].parent.remove(hiddenNodes[hi]);
              }
              rMesh.root.updateMatrixWorld(true);
              if (typeof kit.dedupeStaticMaterials === 'function') kit.dedupeStaticMaterials(rMesh.root);
              kit.mergeStaticGroup(rMesh.root, { skipKeepGeo: true });
            }
            rMesh.root.userData.noMerge = true;
            if (typeof seatCoord.add === 'function') {
              rMesh.root.position.set(0, -0.28, 0);
              rMesh.root.rotation.set(0, 0, 0);
              seatCoord.add(rMesh.root);
            } else {
              rMesh.root.position.set(seatCoord.x, (typeof seatCoord.y === 'number' ? seatCoord.y : 0.44) - 0.28, seatCoord.z);
              rMesh.root.rotation.set(0, 0, 0);
              car.add(rMesh.root);
            }
          });
        }
        cruisers.push({
          id: cd.id,
          group: car,
          loop: cd.loop,
          segIdx: 0,
          x: cd.loop[0][0],
          z: cd.loop[0][1],
          yaw: initYaw,
          maxSpeed: cd.speed,
          emergencySpeed: cd.emergencySpeed || cd.speed,
          isAmbulance: Boolean(cd.isAmbulance),
          isPolice: Boolean(cd.isPolice),
          curSpeed: cd.speed,
          wheelRot: 0,
          radius: 1.5,
        });
      });

      // Neighborhood & School Curbside Bus Stop Shelters
      if (typeof kit.buildBusStopSign === 'function') {
        const busStops = [
          { id: 'bus_stop_willow_east', title: 'Willow Creek East', x: -71.8, z: 16.9, yaw: 0 },
          { id: 'bus_stop_willow_west', title: 'Willow Creek West', x: -114.0, z: 16.9, yaw: 0 },
          { id: 'bus_stop_primary', title: 'Primary Academy', x: -220.8, z: 35.4, yaw: Math.PI * 0.5 },
          { id: 'bus_stop_high_school', title: 'High School Curb', x: 74.2, z: 16.9, yaw: 0 },
        ];
        busStops.forEach(function (bs) {
          const stopMesh = kit.buildBusStopSign(bs.title, bs.id);
          stopMesh.position.set(bs.x, 0.02, bs.z);
          stopMesh.rotation.y = bs.yaw;
          townGroup.add(stopMesh);
          addBox(sharedColliders, bs.x, bs.z, bs.yaw === 0 ? 2.2 : 1.1, bs.yaw === 0 ? 1.1 : 2.2);
          registerSpot({
            id: bs.id,
            title: 'School Bus Stop: ' + bs.title,
            floor: 0,
            category: 'schools',
            x: bs.x,
            y: 0.02,
            z: bs.z,
            radius: 3.4,
            actions: [{
              id: bs.id + '_wait',
              label: 'Wait on Bus Stop Bench (06:45–08:05 & 15:00–16:30)',
              hint: '+8 Energy/s · Watch the Yellow School Bus pull up!',
              pose: 'sit',
              anchor: {
                x: bs.x - Math.cos(bs.yaw) * 0.25,
                y: 0.05,
                z: bs.z + Math.sin(bs.yaw) * 0.25,
                yaw: bs.yaw,
                rigOffsetY: -0.45,
                floorY: 0.02,
                exitX: bs.x + Math.sin(bs.yaw) * 1.1,
                exitZ: bs.z + Math.cos(bs.yaw) * 1.1,
                exitYaw: bs.yaw,
              },
              rates: { energy: 8, composure: 4 },
              statusText: 'Waiting at ' + bs.title + ' School Bus Stop...',
            }],
          });
        });
      }

      // Scheduled Yellow School Buses (Route 07 Primary + Route 12 High School)
      if (typeof kit.buildSchoolBus === 'function') {
        const schoolBusDefs = [
          {
            id: 'school_bus_primary',
            code: '07',
            speed: 6.4,
            isChildBus: true,
            parkPos: { x: -218.0, z: 42.5, yaw: 0 },
            loop: [
              { x: -71.8, z: 19.2, isStop: true, dwellSec: 5.5, amRiders: 3, pmRiders: 5 },
              { x: -114.0, z: 19.2, isStop: true, dwellSec: 5.5, amRiders: 5, pmRiders: 2 },
              { x: -123.5, z: 19.2 },
              { x: -218.0, z: 19.2 },
              { x: -218.0, z: 32.0, isStop: true, dwellSec: 6.0, amRiders: 6, pmRiders: 6 },
              { x: -218.0, z: 48.0 },
              { x: -67.0, z: 48.0 },
              { x: -67.0, z: 19.2 },
            ],
          },
          {
            id: 'school_bus_highschool',
            code: '12',
            speed: 6.8,
            isChildBus: false,
            parkPos: { x: 87.2, z: 17.5, yaw: Math.PI * 0.5 },
            loop: [
              { x: -114.0, z: 19.2, isStop: true, dwellSec: 5.5, amRiders: 3, pmRiders: 4 },
              { x: -71.8, z: 19.2, isStop: true, dwellSec: 5.5, amRiders: 5, pmRiders: 2 },
              { x: -67.0, z: 19.2 },
              { x: -67.0, z: 0.0 },
              { x: 67.0, z: 0.0 },
              { x: 67.0, z: 19.2 },
              { x: 74.2, z: 19.2, isStop: true, dwellSec: 6.0, amRiders: 6, pmRiders: 6 },
              { x: 120.5, z: 19.2, isStop: true, dwellSec: 4.5, amRiders: 2, pmRiders: 4 },
              { x: 120.5, z: 0.0 },
              { x: -123.5, z: 0.0 },
              { x: -123.5, z: 19.2 },
            ],
          },
        ];

        schoolBusDefs.forEach(function (sb) {
          const bus = kit.buildSchoolBus(sb.code, null);
          bus.traverse(function (m) { if (m.isMesh) m.castShadow = false; });
          const pt0 = sb.loop[0];
          const pt1 = sb.loop[1];
          const initYaw = Math.atan2(pt1.x - pt0.x, pt1.z - pt0.z);
          bus.position.set(sb.parkPos.x, 0.03, sb.parkPos.z);
          bus.rotation.y = sb.parkPos.yaw;
          bus.userData.noMerge = true;
          bus.userData.noFreeze = true;
          townGroup.add(bus);
          dynamicNodes.push(bus);

          const riderMeshes = [];
          const busSeats = bus.userData.schoolBus && bus.userData.schoolBus.seats ? bus.userData.schoolBus.seats : [];
          if (window.CrownPlayer && typeof window.CrownPlayer.buildRoyalCharacterMesh === 'function' && busSeats.length) {
            const stuColors = ['#2f5888', '#a83d56', '#3a7a5c', '#6e498c', '#c97834', '#266b8a'];
            const bpColors = ['#d94b57', '#2b6cb0', '#2f855a', '#b7791f', '#805ad5', '#0f766e'];
            for (let si = 0; si < busSeats.length; si++) {
              const sc = busSeats[si];
              const isDrv = si === 0;
              const isMaleStu = isDrv || (si % 2 === 1);
              const sMesh = window.CrownPlayer.buildRoyalCharacterMesh(
                {
                  body: isDrv
                    ? { bodyType: 'tailored-masc', sliders: { height: 1.0, shoulders: 1.08 } }
                    : sb.isChildBus
                      ? { sliders: { height: 0.96 } }
                      : { sliders: { height: 0.98 } },
                  look: {
                    ageGroup: isDrv ? 'adult' : (sb.isChildBus ? 'child' : 'teen'),
                    hairStyle: isMaleStu ? 'wavy-curtain-shag' : (si % 3 === 0 ? 'riviera-bob' : 'braided-pigtails'),
                    gender: isMaleStu ? 'male' : 'female',
                  },
                  wardrobe: { outfitId: isDrv ? 'equestrian-tailored' : (isMaleStu ? 'chore-jacket-widejeans' : 'preppy-cardigan-tennis'), themeId: 'signature' },
                },
                {
                  name: sb.id + '_rider_' + si,
                  role: isDrv ? 'chauffeur' : 'student',
                  gender: isMaleStu ? 'male' : 'female',
                  ageGroup: isDrv ? 'adult' : (sb.isChildBus ? 'child' : 'teen'),
                  dressHex: isDrv ? '#1e2c44' : stuColors[(si - 1) % stuColors.length],
                  trimHex: isDrv ? '#e6c367' : '#f8f1df',
                  hasBackpack: !isDrv,
                  backpackHex: bpColors[(si - 1) % bpColors.length],
                  showPlumbob: false,
                }
              );
              if (!sMesh || !sMesh.root) continue;
              sMesh.root.position.set(0, 0, 0);
              sMesh.root.rotation.set(0, 0, 0);
              if (window.CrownAnim && typeof window.CrownAnim.applyPose === 'function') {
                const rBaseLeg = sMesh.baseLeg || 0.94;
                window.CrownAnim.applyPose(sMesh, isDrv ? 'drive' : 'drive_passenger', 0.016, si * 0.6, {
                  steer: 0,
                  rigOffsetY: -rBaseLeg * 0.62,
                });
              }
              if (typeof kit.mergeStaticGroup === 'function') {
                const hiddenNodes = [];
                sMesh.root.traverse(function (m) {
                  if (m !== sMesh.root && m.visible === false) { hiddenNodes.push(m); return; }
                  if (m.userData) { delete m.userData.noMerge; delete m.userData.rig; delete m.userData.noFreeze; delete m.userData.noMatDedupe; }
                  if (m.isMesh) m.castShadow = false;
                });
                for (let hi = 0; hi < hiddenNodes.length; hi++) {
                  if (hiddenNodes[hi].parent) hiddenNodes[hi].parent.remove(hiddenNodes[hi]);
                }
                sMesh.root.updateMatrixWorld(true);
                if (typeof kit.dedupeStaticMaterials === 'function') kit.dedupeStaticMaterials(sMesh.root);
                kit.mergeStaticGroup(sMesh.root, { skipKeepGeo: true });
              }
              sMesh.root.userData.noMerge = true;
              sMesh.root.position.set(sc.x, sc.y - 0.14, sc.z);
              sMesh.root.rotation.set(0, 0, 0);
              bus.add(sMesh.root);
              riderMeshes.push(sMesh);
            }
          }

          cruisers.push({
            id: sb.id,
            group: bus,
            loop: sb.loop,
            segIdx: 0,
            x: sb.parkPos.x,
            z: sb.parkPos.z,
            yaw: sb.parkPos.yaw || initYaw,
            maxSpeed: sb.speed,
            emergencySpeed: sb.speed,
            isAmbulance: false,
            isSchoolBus: true,
            parkPos: sb.parkPos,
            stopTimer: 0,
            lastStopIdx: -1,
            activeRiderCount: 0,
            riderMeshes: riderMeshes,
            curSpeed: 0,
            wheelRot: 0,
            radius: 2.3,
          });
        });
      }
    }

    // -----------------------------------------------------------
    // 9. RIVIERA INSTANCED CYPRESS TREES, PASTEL BLOSSOMS & STREETLAMPS
    // -----------------------------------------------------------
    const dObj = new THREE.Object3D();
    const tCol = new THREE.Color();
    const lampSpots = [
      [-67.0, -7.2], [-95.0, -7.2], [-123.5, -7.2], [-153.5, -7.2],
      [67.0, -7.2], [92.5, -7.2], [120.5, -7.2], [156.5, -7.2],
      [-67.0, -14.0], [-95.0, -14.0], [-123.5, -14.0],
      [67.0, -14.0], [92.5, -14.0], [120.5, -14.0],
      [-67.0, 34.5], [-95.0, 34.5], [-123.5, 34.5], [-153.5, 34.5],
      [67.0, 34.5], [92.5, 34.5], [120.5, 34.5], [156.5, 34.5],
      [-40, 44.8], [-20, 44.8], [20, 44.8], [40, 44.8],
      [-81, 45.2], [-111, 45.2], [-139, 45.2],
      [79.6, 45.2], [99.2, 45.2], [115.6, 45.2], [133.6, 45.2],
    ];
    const lampPostMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.08, 0.12, 3.6, 8), kit.palette.iron, lampSpots.length);
    const lampCapMesh = new THREE.InstancedMesh(new THREE.ConeGeometry(0.28, 0.25, 6), goldMat, lampSpots.length);
    const lampBulbMesh = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.22, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xffebb8 }),
      lampSpots.length
    );
    lampSpots.forEach(function (lp, i) {
      dObj.position.set(lp[0], 1.8, lp[1]);
      dObj.rotation.set(0, 0, 0);
      dObj.scale.set(1, 1, 1);
      dObj.updateMatrix();
      lampPostMesh.setMatrixAt(i, dObj.matrix);
      dObj.position.set(lp[0], 3.92, lp[1]);
      dObj.updateMatrix();
      lampCapMesh.setMatrixAt(i, dObj.matrix);
      dObj.position.set(lp[0], 3.68, lp[1]);
      dObj.updateMatrix();
      lampBulbMesh.setMatrixAt(i, dObj.matrix);
    });
    lampPostMesh.castShadow = false;
    lampPostMesh.computeBoundingSphere();
    lampCapMesh.computeBoundingSphere();
    lampBulbMesh.computeBoundingSphere();
    townGroup.add(lampPostMesh, lampCapMesh, lampBulbMesh);

    const grovePts = [];
    for (let gx = -150; gx <= -68; gx += 12) {
      if (Math.abs(gx - -67.0) > 3.5) grovePts.push([gx, -51.5]);
      grovePts.push([gx, 52.8]);
    }
    for (let gx2 = 68; gx2 <= 148; gx2 += 12) {
      if (gx2 < 52 || gx2 > 118) grovePts.push([gx2, -51.5]);
      grovePts.push([gx2, 52.8]);
    }
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c412d, roughness: 0.9 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78 });
    const groveTrunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.22, 0.34, 2.4, 7), trunkMat, grovePts.length);
    const groveCrowns = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1.65, 1), leafMat, grovePts.length);
    const groveCrownsTop = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1.18, 1), leafMat, grovePts.length);
    grovePts.forEach(function (gp, i) {
      const sc = 0.85 + ((i * 13) % 20) / 55;
      dObj.position.set(gp[0], 1.2 * sc, gp[1]);
      dObj.scale.set(sc, sc, sc);
      dObj.rotation.set(0, i * 0.7, 0);
      dObj.updateMatrix();
      groveTrunks.setMatrixAt(i, dObj.matrix);
      dObj.position.set(gp[0], 3.0 * sc, gp[1]);
      dObj.scale.set(sc * 0.96, sc * (i % 3 === 0 ? 1.42 : 0.96), sc * 0.96);
      dObj.updateMatrix();
      groveCrowns.setMatrixAt(i, dObj.matrix);
      dObj.position.set(gp[0] + (i % 2 === 0 ? 0.24 : -0.24), 4.05 * sc, gp[1] + (i % 3 === 0 ? 0.2 : -0.18));
      dObj.scale.set(sc * 0.92, sc * 0.95, sc * 0.92);
      dObj.updateMatrix();
      groveCrownsTop.setMatrixAt(i, dObj.matrix);
      if (i % 4 === 0) tCol.setHex(0xf3bfd0);
      else if (i % 4 === 1) tCol.setHex(0x6c9658);
      else tCol.setHex(0x4b7444);
      groveCrowns.setColorAt(i, tCol);
      tCol.offsetHSL(0, 0.02, 0.06);
      groveCrownsTop.setColorAt(i, tCol);
    });
    if (groveCrowns.instanceColor) groveCrowns.instanceColor.needsUpdate = true;
    if (groveCrownsTop.instanceColor) groveCrownsTop.instanceColor.needsUpdate = true;
    groveCrowns.castShadow = false;
    groveCrownsTop.castShadow = false;
    groveTrunks.computeBoundingSphere();
    groveCrowns.computeBoundingSphere();
    groveCrownsTop.computeBoundingSphere();
    townGroup.add(groveTrunks, groveCrowns, groveCrownsTop);

    let expansionMod = null;
    if (window.CrownKingdomExpansion && typeof window.CrownKingdomExpansion.build === 'function') {
      expansionMod = window.CrownKingdomExpansion.build({
        THREE: THREE,
        kit: kit,
        townGroup: townGroup,
        sharedColliders: sharedColliders,
        walkableFloors: walkableFloors,
        cutaways: cutaways,
        townZones: townZones,
        townDirectory: townDirectory,
        townDoors: townDoors,
        dynamicNodes: dynamicNodes,
        ivoryMat: ivoryMat,
        marbleMat: marbleMat,
        whiteMarbleMat: whiteMarbleMat,
        parquetMat: parquetMat,
        goldMat: goldMat,
        glassMat: glassMat,
        slateRoofMat: slateRoofMat,
        waterMat: waterMat,
        boxwoodMat: boxwoodMat,
        sidewalkMat: sidewalkMat,
        asphaltMat: asphaltMat,
        terracottaMat: terracottaMat,
        pastelPinkWall: pastelPinkWall,
        mintWallMat: mintWallMat,
        skyWallMat: skyWallMat,
        butterWallMat: butterWallMat,
        stoneWallMat: stoneWallMat,
        clubDarkMat: clubDarkMat,
        tileFloorMat: tileFloorMat,
        addBox: addBox,
        addCircle: addCircle,
        addWallX: addWallX,
        addWallZ: addWallZ,
        placeBed: placeBed,
        placeToilet: placeToilet,
        placeVanitySink: placeVanitySink,
        placeShower: placeShower,
        placeSofa: placeSofa,
        placeArmchair: placeArmchair,
        tagInteractable: tagInteractable,
        registerSpot: registerSpot,
        addEnterableLot: addEnterableLot,
        addStreetStrip: addStreetStrip,
        recordDispatchGossip: recordDispatchGossip,
      });
    }

    let part2Mod = null;
    if (window.CrownPart2 && typeof window.CrownPart2.buildTownPart2 === 'function') {
      part2Mod = window.CrownPart2.buildTownPart2({
        THREE: THREE,
        kit: kit,
        townGroup: townGroup,
        sharedColliders: sharedColliders,
        walkableFloors: walkableFloors,
        cutaways: cutaways,
        townZones: townZones,
        townDirectory: townDirectory,
        townDoors: townDoors,
        dynamicNodes: dynamicNodes,
        ivoryMat: ivoryMat,
        marbleMat: marbleMat,
        whiteMarbleMat: whiteMarbleMat,
        parquetMat: parquetMat,
        goldMat: goldMat,
        glassMat: clearWindowMat,
        clearWindowMat: clearWindowMat,
        slateRoofMat: slateRoofMat,
        boxwoodMat: boxwoodMat,
        sidewalkMat: sidewalkMat,
        asphaltMat: asphaltMat,
        terracottaMat: terracottaMat,
        pastelPinkWall: pastelPinkWall,
        butterWallMat: butterWallMat,
        tileFloorMat: tileFloorMat,
        addBox: addBox,
        addCircle: addCircle,
        addWallX: addWallX,
        addWallZ: addWallZ,
        buildPiercedWallX: buildPiercedWallX,
        buildPiercedWallZ: buildPiercedWallZ,
        placeToilet: placeToilet,
        placeVanitySink: placeVanitySink,
        placeSofa: placeSofa,
        tagInteractable: tagInteractable,
        registerSpot: registerSpot,
        addEnterableLot: addEnterableLot,
        addStreetStrip: addStreetStrip,
        recordDispatchGossip: recordDispatchGossip,
        spots: ctx.spots,
      });
    }

    let estatesMod = null;
    if (window.CrownEstatesParking && typeof window.CrownEstatesParking.build === 'function') {
      estatesMod = window.CrownEstatesParking.build({
        THREE: THREE,
        kit: kit,
        townGroup: townGroup,
        sharedColliders: sharedColliders,
        walkableFloors: walkableFloors,
        cutaways: cutaways,
        townZones: townZones,
        townDirectory: townDirectory,
        townDoors: townDoors,
        dynamicNodes: dynamicNodes,
        animatedFlames: animatedFlames,
        tvScreens: tvScreens,
        poolZones: poolZones,
        poolFloatRings: poolFloatRings,
        ivoryMat: ivoryMat,
        marbleMat: marbleMat,
        whiteMarbleMat: whiteMarbleMat,
        parquetMat: parquetMat,
        goldMat: goldMat,
        glassMat: clearWindowMat,
        clearWindowMat: clearWindowMat,
        slateRoofMat: slateRoofMat,
        waterMat: waterMat,
        boxwoodMat: boxwoodMat,
        sidewalkMat: sidewalkMat,
        asphaltMat: asphaltMat,
        terracottaMat: terracottaMat,
        brickMat: brickMat,
        pastelPinkWall: pastelPinkWall,
        mintWallMat: mintWallMat,
        skyWallMat: skyWallMat,
        butterWallMat: butterWallMat,
        stoneWallMat: stoneWallMat,
        tileFloorMat: tileFloorMat,
        addBox: addBox,
        addCircle: addCircle,
        addWallX: addWallX,
        addWallZ: addWallZ,
        buildPiercedWallX: buildPiercedWallX,
        buildPiercedWallZ: buildPiercedWallZ,
        placeBed: placeBed,
        placeToilet: placeToilet,
        placeVanitySink: placeVanitySink,
        placeTub: placeTub,
        placeShower: placeShower,
        placeSofa: placeSofa,
        placeArmchair: placeArmchair,
        tagInteractable: tagInteractable,
        registerSpot: registerSpot,
        addEnterableLot: addEnterableLot,
        addStreetStrip: addStreetStrip,
        registerDrivableCar: registerDrivableCar,
        recordDispatchGossip: recordDispatchGossip,
      });
    }

    let policeCourthouseMod = null;
    if (window.CrownPoliceCourthouse && typeof window.CrownPoliceCourthouse.build === 'function') {
      policeCourthouseMod = window.CrownPoliceCourthouse.build({
        THREE: THREE,
        kit: kit,
        townGroup: townGroup,
        sharedColliders: sharedColliders,
        walkableFloors: walkableFloors,
        cutaways: cutaways,
        townZones: townZones,
        townDirectory: townDirectory,
        townDoors: townDoors,
        dynamicNodes: dynamicNodes,
        tvScreens: tvScreens,
        estatesMod: estatesMod,
        ivoryMat: ivoryMat,
        marbleMat: marbleMat,
        whiteMarbleMat: whiteMarbleMat,
        parquetMat: parquetMat,
        goldMat: goldMat,
        glassMat: clearWindowMat,
        clearWindowMat: clearWindowMat,
        slateRoofMat: slateRoofMat,
        sidewalkMat: sidewalkMat,
        asphaltMat: asphaltMat,
        brickMat: brickMat,
        tileFloorMat: tileFloorMat,
        boxwoodMat: boxwoodMat,
        addBox: addBox,
        addCircle: addCircle,
        addWallX: addWallX,
        addWallZ: addWallZ,
        buildPiercedWallX: buildPiercedWallX,
        buildPiercedWallZ: buildPiercedWallZ,
        placeToilet: placeToilet,
        placeVanitySink: placeVanitySink,
        placeShower: placeShower,
        placeSofa: placeSofa,
        placeArmchair: placeArmchair,
        tagInteractable: tagInteractable,
        registerSpot: registerSpot,
        addStreetStrip: addStreetStrip,
        registerDrivableCar: registerDrivableCar,
        recordDispatchGossip: recordDispatchGossip,
      });
    }

    // Tag animated nodes and spatially batch static town geometry for low draw calls + frustum culling
    danceFloor.userData.noMerge = true;
    dynamicNodes.push(danceFloor);
    for (let i = 0; i < tvScreens.length; i++) {
      if (tvScreens[i]) {
        tvScreens[i].userData.noMerge = true;
        dynamicNodes.push(tvScreens[i]);
      }
    }
    for (let i = 0; i < animatedFlames.length; i++) {
      const fl = animatedFlames[i];
      for (let k = 0; k < fl.length; k++) {
        if (fl[k]) {
          fl[k].userData.noMerge = true;
          dynamicNodes.push(fl[k]);
        }
      }
    }
    for (let i = 0; i < poolFloatRings.length; i++) {
      if (poolFloatRings[i] && poolFloatRings[i].mesh) {
        poolFloatRings[i].mesh.userData.noMerge = true;
        dynamicNodes.push(poolFloatRings[i].mesh);
      }
    }
    for (let i = 0; i < windmillRotors.length; i++) {
      if (windmillRotors[i]) {
        windmillRotors[i].userData.noMerge = true;
        dynamicNodes.push(windmillRotors[i]);
      }
    }
    for (let i = 0; i < vehicles.length; i++) {
      if (vehicles[i] && vehicles[i].group) {
        vehicles[i].group.userData.noMerge = true;
        dynamicNodes.push(vehicles[i].group);
      }
    }
    for (let i = 0; i < horsesList.length; i++) {
      if (horsesList[i] && horsesList[i].group) {
        horsesList[i].group.userData.noMerge = true;
        dynamicNodes.push(horsesList[i].group);
      }
    }
    for (let i = 0; i < farmAnimals.length; i++) {
      if (farmAnimals[i] && farmAnimals[i].group) {
        farmAnimals[i].group.userData.noMerge = true;
        dynamicNodes.push(farmAnimals[i].group);
      }
    }

    if (kit && typeof kit.mergeStaticGroup === 'function') {
      const staticMergeFilter = function (m) {
        return !(m.userData && (m.userData.noMerge || m.userData.rig || m.userData.rotor || m.userData.coverPivot));
      };
      const hitBoxes = ctx.staticHitBoxes || null;
      const cutawaySet = new Set();
      function registerCutawayBranch(grp) {
        if (!grp || cutawaySet.has(grp)) return;
        cutawaySet.add(grp);
        grp.userData.staticVisibilityOnly = true;
      }
      function registerWallQuad(wq) {
        if (!wq) return;
        registerCutawayBranch(wq.wallN);
        registerCutawayBranch(wq.wallS);
        registerCutawayBranch(wq.wallE);
        registerCutawayBranch(wq.wallW);
      }
      for (let i = 0; i < cutaways.length; i++) {
        const c = cutaways[i];
        // Mark cutaway branches staticVisibilityOnly BEFORE material dedupe so wall/roof materials coalesce cleanly
        registerCutawayBranch(c.wallN);
        registerCutawayBranch(c.wallS);
        registerCutawayBranch(c.wallE);
        registerCutawayBranch(c.wallW);
        registerWallQuad(c.upperWalls);
        registerWallQuad(c.floor3Walls);
        registerWallQuad(c.floor4Walls);
        registerCutawayBranch(c.roofGrp);
        registerCutawayBranch(c.upperGrp);
        registerCutawayBranch(c.floor3Grp);
        registerCutawayBranch(c.floor4Grp);
      }
      if (typeof kit.dedupeStaticMaterials === 'function') {
        kit.dedupeStaticMaterials(townGroup);
      }
      cutawaySet.forEach(function (grp) {
        kit.mergeStaticGroup(grp, { filter: staticMergeFilter, hitBoxes: hitBoxes, ownerGroup: grp });
        grp.userData.noMerge = true;
      });

      function hasSpecialDescendant(node) {
        if (!node) return false;
        const ud = node.userData;
        if (ud && (ud.noMerge || ud.rig || ud.rotor || ud.coverPivot)) return true;
        if (node.isInstancedMesh || node.isLight) return true;
        const ch = node.children;
        for (let k = 0; k < ch.length; k++) {
          if (hasSpecialDescendant(ch[k])) return true;
        }
        return false;
      }

      const spatialChunkMap = new Map();
      const _tmpBox = new THREE.Box3();
      const _tmpCtr = new THREE.Vector3();
      townGroup.updateMatrixWorld(true);
      const origChildren = townGroup.children.slice();
      for (let ci = 0; ci < origChildren.length; ci++) {
        const ch = origChildren[ci];
        if (cutawaySet.has(ch)) continue;
        if (hasSpecialDescendant(ch)) {
          const cud = ch.userData || {};
          if (!cud.noMerge && !cud.rig && !cud.rotor && !cud.coverPivot) {
            kit.mergeStaticGroup(ch, { filter: staticMergeFilter, hitBoxes: hitBoxes, ownerGroup: ch });
          }
          continue;
        }
        _tmpBox.setFromObject(ch);
        if (_tmpBox.isEmpty()) continue;
        _tmpBox.getCenter(_tmpCtr);
        const key = Math.floor(_tmpCtr.x / 84) + ',' + Math.floor(_tmpCtr.z / 84);
        let chunkGrp = spatialChunkMap.get(key);
        if (!chunkGrp) {
          chunkGrp = new THREE.Group();
          spatialChunkMap.set(key, chunkGrp);
        }
        chunkGrp.add(ch);
      }
      spatialChunkMap.forEach(function (chunkGrp) {
        if (chunkGrp.children.length > 0) {
          townGroup.add(chunkGrp);
          kit.mergeStaticGroup(chunkGrp, { filter: staticMergeFilter, hitBoxes: hitBoxes, ownerGroup: chunkGrp });
        }
      });
    }

    function groundHeightAtTown(x, z, yNow) {
      if (hospitalMod && typeof hospitalMod.groundHeightAtHospital === 'function') {
        const hoh = hospitalMod.groundHeightAtHospital(x, z, yNow);
        if (typeof hoh === 'number') return hoh;
      }
      if (universityMod && typeof universityMod.groundHeightAtUniversity === 'function') {
        const uh = universityMod.groundHeightAtUniversity(x, z, yNow);
        if (typeof uh === 'number') return uh;
      }
      if (part2Mod && typeof part2Mod.groundHeightAtPart2 === 'function') {
        const p2h = part2Mod.groundHeightAtPart2(x, z, yNow);
        if (typeof p2h === 'number') return p2h;
      }
      if (expansionMod && typeof expansionMod.groundHeightAtExpansion === 'function') {
        const eh = expansionMod.groundHeightAtExpansion(x, z, yNow);
        if (typeof eh === 'number') return eh;
      }
      if (hotelMod && typeof hotelMod.groundHeightAtHotel === 'function') {
        const hh = hotelMod.groundHeightAtHotel(x, z, yNow);
        if (typeof hh === 'number') return hh;
      }
      if (mallMod && typeof mallMod.groundHeightAtMall === 'function') {
        const mh = mallMod.groundHeightAtMall(x, z, yNow);
        if (typeof mh === 'number') return mh;
      }
      if (bakeryMod && typeof bakeryMod.groundHeightAtBakery === 'function') {
        const bh = bakeryMod.groundHeightAtBakery(x, z, yNow);
        if (typeof bh === 'number') return bh;
      }
      if (estatesMod && typeof estatesMod.groundHeightAtEstates === 'function') {
        const ehEst = estatesMod.groundHeightAtEstates(x, z, yNow);
        if (typeof ehEst === 'number') return ehEst;
      }
      if (policeCourthouseMod && typeof policeCourthouseMod.groundHeightAtJustice === 'function') {
        const jh = policeCourthouseMod.groundHeightAtJustice(x, z, yNow);
        if (typeof jh === 'number') return jh;
      }
      for (let p = 0; p < poolZones.length; p++) {
        const pz = poolZones[p];
        if (x >= pz.minX && x <= pz.maxX && z >= pz.minZ && z <= pz.maxZ) {
          if (typeof pz.getGroundY === 'function') {
            const gy = pz.getGroundY(x, z);
            if (typeof gy === 'number') return gy;
          } else {
            return 0.08;
          }
        }
      }
      for (let i = 0; i < walkableFloors.length; i++) {
        const wf = walkableFloors[i];
        if (x >= wf.minX && x <= wf.maxX && z >= wf.minZ && z <= wf.maxZ) return wf.y;
      }
      return null;
    }

    function setWallQuadVisibility(wq, hideN, hideS, hideE, hideW) {
      if (!wq) return;
      if (wq.wallN) wq.wallN.visible = !hideN;
      if (wq.wallS) wq.wallS.visible = !hideS;
      if (wq.wallE) wq.wallE.visible = !hideE;
      if (wq.wallW) wq.wallW.visible = !hideW;
    }

    function updateTownCutaway(playerPos, camPos, floorMode) {
      const mode = floorMode || 'auto';
      const forceExterior = mode === 'exterior';
      const forcedLevel = mode !== 'auto' && /^[1-7]f$/.test(mode) ? parseInt(mode.charAt(0), 10) : 0;

      if (hospitalMod && typeof hospitalMod.updateCutaway === 'function') {
        hospitalMod.updateCutaway(playerPos, mode, camPos);
      }

      for (let i = 0; i < cutaways.length; i++) {
        const c = cutaways[i];
        const inside = !forceExterior &&
          playerPos.x >= c.minX && playerPos.x <= c.maxX &&
          playerPos.z >= c.minZ && playerPos.z <= c.maxZ;

        if (!inside) {
          if (c._lastCutKey !== 'out') {
            c._lastCutKey = 'out';
            if (c.roofGrp) c.roofGrp.visible = true;
            if (c.upperGrp) c.upperGrp.visible = true;
            if (c.floor3Grp) c.floor3Grp.visible = true;
            if (c.floor4Grp) c.floor4Grp.visible = true;
            setWallQuadVisibility(c, false, false, false, false);
            setWallQuadVisibility(c.upperWalls, false, false, false, false);
            setWallQuadVisibility(c.floor3Walls, false, false, false, false);
            setWallQuadVisibility(c.floor4Walls, false, false, false, false);
          }
          continue;
        }

        const maxFloor = c.floor4Grp ? 4 : c.floor3Grp ? 3 : c.upperGrp ? 2 : 1;
        const y2T = typeof c.y2Thresh === 'number' ? c.y2Thresh : 2.2;
        const y3T = typeof c.y3Thresh === 'number' ? c.y3Thresh : 6.4;
        const y4T = typeof c.y4Thresh === 'number' ? c.y4Thresh : 10.0;

        let activeFloor = 1;
        if (forcedLevel > 0) {
          activeFloor = Math.min(maxFloor, forcedLevel);
        } else if (c.floor4Grp && playerPos.y >= y4T) {
          activeFloor = 4;
        } else if (c.floor3Grp && playerPos.y >= y3T) {
          activeFloor = 3;
        } else if (c.upperGrp && playerPos.y >= y2T) {
          activeFloor = 2;
        }

        const bMinX = c.minX + 0.6;
        const bMaxX = c.maxX - 0.6;
        const bMinZ = c.minZ + 0.6;
        const bMaxZ = c.maxZ - 0.6;
        const cx = typeof c.cx === 'number' ? c.cx : (bMinX + bMaxX) * 0.5;
        const cz = typeof c.cz === 'number' ? c.cz : (bMinZ + bMaxZ) * 0.5;

        let hideN = false;
        let hideS = false;
        let hideE = false;
        let hideW = false;
        if (!camPos || (camPos.y - playerPos.y > 15.0)) {
          hideN = true;
          hideS = true;
          hideE = true;
          hideW = true;
        } else {
          hideN = camPos.z < bMinZ + 0.8 || (camPos.z < playerPos.z - 0.9 && camPos.z < cz);
          hideS = camPos.z > bMaxZ - 0.8 || (camPos.z > playerPos.z + 0.9 && camPos.z > cz);
          hideW = camPos.x < bMinX + 0.8 || (camPos.x < playerPos.x - 0.9 && camPos.x < cx);
          hideE = camPos.x > bMaxX - 0.8 || (camPos.x > playerPos.x + 0.9 && camPos.x > cx);
          if (!hideN && !hideS && !hideE && !hideW) {
            if (Math.abs(camPos.z - playerPos.z) >= Math.abs(camPos.x - playerPos.x)) {
              if (camPos.z >= playerPos.z) hideS = true; else hideN = true;
            } else {
              if (camPos.x >= playerPos.x) hideE = true; else hideW = true;
            }
          }
        }

        const inKey = activeFloor + ':' + (hideN ? 1 : 0) + (hideS ? 1 : 0) + (hideE ? 1 : 0) + (hideW ? 1 : 0);
        if (c._lastCutKey === inKey) continue;
        c._lastCutKey = inKey;

        if (c.roofGrp) c.roofGrp.visible = false;
        if (c.upperGrp) c.upperGrp.visible = activeFloor >= 2;
        if (c.floor3Grp) c.floor3Grp.visible = activeFloor >= 3;
        if (c.floor4Grp) c.floor4Grp.visible = activeFloor >= 4;

        // Cut away exterior walls on the active floor; keep lower-floor exterior walls up to support upper floors
        setWallQuadVisibility(c, activeFloor === 1 && hideN, activeFloor === 1 && hideS, activeFloor === 1 && hideE, activeFloor === 1 && hideW);
        setWallQuadVisibility(c.upperWalls, activeFloor === 2 && hideN, activeFloor === 2 && hideS, activeFloor === 2 && hideE, activeFloor === 2 && hideW);
        setWallQuadVisibility(c.floor3Walls, activeFloor === 3 && hideN, activeFloor === 3 && hideS, activeFloor === 3 && hideE, activeFloor === 3 && hideW);
        setWallQuadVisibility(c.floor4Walls, activeFloor === 4 && hideN, activeFloor === 4 && hideS, activeFloor === 4 && hideE, activeFloor === 4 && hideW);
      }
    }

    function detectTownZone(pos) {
      if (hospitalMod && typeof hospitalMod.detectZone === 'function') {
        const hoz = hospitalMod.detectZone(pos);
        if (hoz) return hoz;
      }
      if (universityMod && typeof universityMod.detectZone === 'function') {
        const uz = universityMod.detectZone(pos);
        if (uz) return uz;
      }
      if (part2Mod && typeof part2Mod.detectZonePart2 === 'function') {
        const p2z = part2Mod.detectZonePart2(pos);
        if (p2z) return p2z;
      }
      if (hotelMod && typeof hotelMod.detectZone === 'function') {
        const hz = hotelMod.detectZone(pos);
        if (hz) return hz;
      }
      if (mallMod && typeof mallMod.detectZone === 'function') {
        const mz = mallMod.detectZone(pos);
        if (mz) return mz;
      }
      if (targetMod && typeof targetMod.detectZone === 'function') {
        const tzRetail = targetMod.detectZone(pos);
        if (tzRetail) return tzRetail;
      }
      if (walmartMod && typeof walmartMod.detectZone === 'function') {
        const wzRetail = walmartMod.detectZone(pos);
        if (wzRetail) return wzRetail;
      }
      if (bakeryMod && typeof bakeryMod.detectZone === 'function') {
        const bz = bakeryMod.detectZone(pos);
        if (bz) return bz;
      }
      if (estatesMod && typeof estatesMod.detectZone === 'function') {
        const ezEst = estatesMod.detectZone(pos);
        if (ezEst) return ezEst;
      }
      if (policeCourthouseMod && typeof policeCourthouseMod.detectZone === 'function') {
        const jz = policeCourthouseMod.detectZone(pos);
        if (jz) return jz;
      }
      for (let i = 0; i < townZones.length; i++) {
        const tz = townZones[i];
        if (pos.x >= tz.minX && pos.x <= tz.maxX && pos.z >= tz.minZ && pos.z <= tz.maxZ) {
          return tz.label;
        }
      }
      if (pos.x < -64) return 'Willow Creek Suburbs, Mansionettes & Farm';
      if (pos.x > 64) return 'Royal Hospital, Campus, Hotel & Promenade';
      return null;
    }

    function isOnUpperFloor(x, z, yNow) {
      if (hospitalMod && typeof hospitalMod.isOnUpperFloor === 'function' && hospitalMod.isOnUpperFloor(x, z, yNow)) {
        return true;
      }
      if (universityMod && typeof universityMod.isOnUpperFloor === 'function' && universityMod.isOnUpperFloor(x, z, yNow)) {
        return true;
      }
      if (part2Mod && typeof part2Mod.isOnUpperFloor === 'function' && part2Mod.isOnUpperFloor(x, z, yNow)) {
        return true;
      }
      if (expansionMod && typeof expansionMod.isOnUpperFloor === 'function' && expansionMod.isOnUpperFloor(x, z, yNow)) {
        return true;
      }
      if (hotelMod && typeof hotelMod.isOnUpperFloor === 'function' && hotelMod.isOnUpperFloor(x, z, yNow)) {
        return true;
      }
      if (mallMod && typeof mallMod.isOnUpperFloor === 'function' && mallMod.isOnUpperFloor(x, z, yNow)) {
        return true;
      }
      if (estatesMod && typeof estatesMod.isOnUpperFloor === 'function' && estatesMod.isOnUpperFloor(x, z, yNow)) {
        return true;
      }
      if (policeCourthouseMod && typeof policeCourthouseMod.isOnUpperFloor === 'function' && policeCourthouseMod.isOnUpperFloor(x, z, yNow)) {
        return true;
      }
      return Boolean(bakeryMod && typeof bakeryMod.isOnUpperFloor === 'function' && bakeryMod.isOnUpperFloor(x, z, yNow));
    }

    function resolveUpperCollision(nx, nz, radius, yNow) {
      if (hospitalMod && typeof hospitalMod.resolveHospitalCollision === 'function') {
        const hrHosp = hospitalMod.resolveHospitalCollision(nx, nz, radius, yNow);
        if (hrHosp) return hrHosp;
      }
      if (universityMod && typeof universityMod.resolveUpperCollision === 'function') {
        const ur = universityMod.resolveUpperCollision(nx, nz, radius, yNow);
        if (ur) return ur;
      }
      if (part2Mod && typeof part2Mod.resolveUpperCollision === 'function') {
        const p2r = part2Mod.resolveUpperCollision(nx, nz, radius, yNow);
        if (p2r) return p2r;
      }
      if (expansionMod && typeof expansionMod.resolveUpperCollision === 'function') {
        const er = expansionMod.resolveUpperCollision(nx, nz, radius, yNow);
        if (er) return er;
      }
      if (hotelMod && typeof hotelMod.resolveUpperCollision === 'function') {
        const hr = hotelMod.resolveUpperCollision(nx, nz, radius, yNow);
        if (hr) return hr;
      }
      if (mallMod && typeof mallMod.resolveUpperCollision === 'function') {
        const mr = mallMod.resolveUpperCollision(nx, nz, radius, yNow);
        if (mr) return mr;
      }
      if (bakeryMod && typeof bakeryMod.resolveUpperCollision === 'function') {
        const br = bakeryMod.resolveUpperCollision(nx, nz, radius, yNow);
        if (br) return br;
      }
      if (estatesMod && typeof estatesMod.resolveUpperCollision === 'function') {
        const erEst = estatesMod.resolveUpperCollision(nx, nz, radius, yNow);
        if (erEst) return erEst;
      }
      if (policeCourthouseMod && typeof policeCourthouseMod.resolveUpperCollision === 'function') {
        const jr = policeCourthouseMod.resolveUpperCollision(nx, nz, radius, yNow);
        if (jr) return jr;
      }
      return null;
    }

    function toggleDoor(doorId) {
      for (let i = 0; i < townDoors.length; i++) {
        const td = townDoors[i];
        if (td.id === doorId) {
          td.manualOpen = !td.manualOpen;
          return td;
        }
      }
      return null;
    }

    function update(elapsedSec, activeTransport, playerPos, floorMode) {
      if (hospitalMod && typeof hospitalMod.update === 'function') {
        hospitalMod.update(elapsedSec);
      }
      const dtDoor = Math.min(0.08, Math.max(0.008, elapsedSec - lastTownElapsed || 0.016));
      lastTownElapsed = elapsedSec;
      const hasP = Boolean(playerPos);
      const px = hasP ? playerPos.x : 0;
      const py = hasP ? playerPos.y : 0;
      const pz = hasP ? playerPos.z : 0;

      if (!hasP || (px - club.cx) * (px - club.cx) + (pz - club.cz) * (pz - club.cz) < 3600) {
        const hue = (elapsedSec * 0.14) % 1;
        danceFloorMat.color.setHSL(hue, 0.72, 0.62);
      }

      const activeCar = activeTransport && activeTransport.kind === 'car' ? activeTransport.entity : null;
      const activeSpeed = activeTransport ? Math.abs(activeTransport.speed || 0) : 0;

      const isLiveEmergency = Boolean(window.CrownEmergencyActiveUntil && performance.now() < window.CrownEmergencyActiveUntil);
      const isPoliceEmergency = Boolean(window.CrownPoliceEmergencyUntil && performance.now() < window.CrownPoliceEmergencyUntil);

      const gWorldClock = (window.CrownGame && window.CrownGame.world) || {};
      const townHour = typeof gWorldClock.hour === 'number' ? gWorldClock.hour : 10.5;
      const townDay = Math.max(1, Math.floor(Number(gWorldClock.day || 1)));
      const isTownWeekend = ((townDay - 1) % 7) >= 5;
      const isBusMorning = !isTownWeekend && townHour >= 6.75 && townHour < 8.15;
      const isBusAfternoon = !isTownWeekend && townHour >= 14.95 && townHour < 16.5;
      const isBusActiveWindow = isBusMorning || isBusAfternoon;

      // Autonomous Boulevard Carpool Cruisers, Scheduled School Buses & Moving Ambulances
      for (let ci = 0; ci < cruisers.length; ci++) {
        const cr = cruisers[ci];
        if (cr.isSchoolBus) {
          const busCtrl = cr.group && cr.group.userData && cr.group.userData.schoolBus;
          if (!isBusActiveWindow && cr.parkPos) {
            // Parked neatly outside commute hours with doors closed & lights off
            cr.curSpeed = 0;
            cr.stopTimer = 0;
            cr.x = cr.parkPos.x;
            cr.z = cr.parkPos.z;
            cr.yaw = cr.parkPos.yaw || 0;
            cr.group.position.set(cr.x, 0.03, cr.z);
            cr.group.rotation.y = cr.yaw;
            if (busCtrl) {
              busCtrl.openRatio = 0;
              busCtrl.stopArmRatio = 0;
              if (busCtrl.stopArm) busCtrl.stopArm.rotation.y = 0;
              if (busCtrl.doorLeaf) busCtrl.doorLeaf.rotation.y = 0;
              if (busCtrl.amberMat) busCtrl.amberMat.color.setHex(0x5c3c08);
              if (busCtrl.redMat) busCtrl.redMat.color.setHex(0x551218);
            }
            if (Array.isArray(cr.riderMeshes)) {
              for (let ri = 0; ri < cr.riderMeshes.length; ri++) {
                if (cr.riderMeshes[ri] && cr.riderMeshes[ri].root) cr.riderMeshes[ri].root.visible = false;
              }
            }
            continue;
          }
          // Ensure riders are visible according to commute progress
          if (Array.isArray(cr.riderMeshes)) {
            const wantRiders = Math.max(1, cr.activeRiderCount || (isBusMorning ? 4 : 5));
            for (let ri = 0; ri < cr.riderMeshes.length; ri++) {
              if (cr.riderMeshes[ri] && cr.riderMeshes[ri].root) {
                cr.riderMeshes[ri].root.visible = ri === 0 || ri <= wantRiders;
              }
            }
          }
        }

        const nextWpIdx = (cr.segIdx + 1) % cr.loop.length;
        const targetPt = cr.loop[nextWpIdx];
        const tpX = Array.isArray(targetPt) ? targetPt[0] : targetPt.x;
        const tpZ = Array.isArray(targetPt) ? targetPt[1] : targetPt.z;
        const toX = tpX - cr.x;
        const toZ = tpZ - cr.z;
        const dist = Math.hypot(toX, toZ);
        let atScheduledStop = false;
        if (cr.isSchoolBus && cr.stopTimer > 0) {
          atScheduledStop = true;
          cr.stopTimer = Math.max(0, cr.stopTimer - dtDoor);
          if (cr.stopTimer <= 0) {
            cr.segIdx = nextWpIdx;
          }
        } else if (dist < 0.85) {
          if (cr.isSchoolBus && targetPt && targetPt.isStop && cr.lastStopIdx !== nextWpIdx) {
            cr.stopTimer = targetPt.dwellSec || 5.5;
            cr.lastStopIdx = nextWpIdx;
            cr.activeRiderCount = isBusMorning ? (targetPt.amRiders || 4) : (targetPt.pmRiders || 4);
            atScheduledStop = true;
          } else {
            cr.segIdx = nextWpIdx;
            cr.lastStopIdx = -1;
          }
        }
        const nx = dist > 0.01 ? toX / dist : Math.sin(cr.yaw);
        const nz = dist > 0.01 ? toZ / dist : Math.cos(cr.yaw);
        let yieldStop = atScheduledStop;
        if (!yieldStop && hasP && Math.abs(py - 0.03) < 2.5) {
          const pdx = px - cr.x;
          const pdz = pz - cr.z;
          const fwd = pdx * nx + pdz * nz;
          const lat = Math.abs(pdx * nz - pdz * nx);
          if (fwd > 0.3 && fwd < 5.0 && lat < 1.85) {
            yieldStop = true;
          }
        }
        if (!yieldStop && activeCar && activeCar.group) {
          const cdx = activeCar.group.position.x - cr.x;
          const cdz = activeCar.group.position.z - cr.z;
          const cfwd = cdx * nx + cdz * nz;
          const clat = Math.abs(cdx * nz - cdz * nx);
          if (cfwd > 0.4 && cfwd < 6.2 && clat < 2.2) {
            yieldStop = true;
          }
        }
        if (!yieldStop) {
          for (let cj = 0; cj < cruisers.length; cj++) {
            if (cj === ci) continue;
            const other = cruisers[cj];
            const odx = other.x - cr.x;
            const odz = other.z - cr.z;
            const ofwd = odx * nx + odz * nz;
            const olat = Math.abs(odx * nz - odz * nx);
            if (ofwd > 0.25 && ofwd < 6.4 && olat < 2.15) {
              const sameDir = nx * Math.sin(other.yaw) + nz * Math.cos(other.yaw) > 0.35;
              if (sameDir || ci > cj) {
                yieldStop = true;
                break;
              }
            }
          }
        }
        const approachingBusStop = Boolean(cr.isSchoolBus && targetPt && targetPt.isStop && dist < 12.0);
        const targetMax = (cr.isAmbulance && isLiveEmergency) || (cr.isPolice && isPoliceEmergency)
          ? cr.emergencySpeed
          : (approachingBusStop ? cr.maxSpeed * 0.52 : cr.maxSpeed);
        const goalSpeed = yieldStop ? 0 : targetMax;
        cr.curSpeed += (goalSpeed - cr.curSpeed) * Math.min(1, dtDoor * 6.0);
        cr.x += nx * cr.curSpeed * dtDoor;
        cr.z += nz * cr.curSpeed * dtDoor;
        const desiredYaw = Math.atan2(nx, nz);
        let diffYaw = desiredYaw - cr.yaw;
        while (diffYaw > Math.PI) diffYaw -= Math.PI * 2;
        while (diffYaw < -Math.PI) diffYaw += Math.PI * 2;
        cr.yaw += diffYaw * Math.min(1, dtDoor * 6.5);
        cr.group.position.set(cr.x, 0.03, cr.z);
        cr.group.rotation.y = cr.yaw;
        cr.wheelRot += cr.curSpeed * dtDoor * 2.2;
        const ud = cr.group.userData;
        if (ud && Array.isArray(ud.wheels)) {
          for (let wi = 0; wi < ud.wheels.length; wi++) {
            ud.wheels[wi].rotation.x = cr.wheelRot;
          }
        }
        if (ud && Array.isArray(ud.frontSteer)) {
          const steerAng = THREE.MathUtils.clamp(diffYaw * 0.45, -0.35, 0.35);
          for (let si = 0; si < ud.frontSteer.length; si++) {
            ud.frontSteer[si].rotation.y = steerAng;
          }
        }
        if (ud && ud.schoolBus) {
          const sbCtrl = ud.schoolBus;
          const targetOpen = atScheduledStop ? 1 : 0;
          sbCtrl.openRatio += (targetOpen - sbCtrl.openRatio) * Math.min(1, dtDoor * 6.5);
          sbCtrl.stopArmRatio += (targetOpen - sbCtrl.stopArmRatio) * Math.min(1, dtDoor * 7.5);
          if (sbCtrl.stopArm) sbCtrl.stopArm.rotation.y = -sbCtrl.stopArmRatio * Math.PI * 0.48;
          if (sbCtrl.doorLeaf) sbCtrl.doorLeaf.rotation.y = sbCtrl.openRatio * Math.PI * 0.46;
          const flashOn = Math.sin(elapsedSec * 7.0 + ci) >= 0;
          if (sbCtrl.amberMat) sbCtrl.amberMat.color.setHex(approachingBusStop && !atScheduledStop ? (flashOn ? 0xffc12b : 0x5c3c08) : 0x5c3c08);
          if (sbCtrl.redMat) sbCtrl.redMat.color.setHex(atScheduledStop ? (flashOn ? 0xff2b38 : 0x551218) : 0x551218);
        }
        if (ud && ud.ambulanceLights) {
          const flashRate = isLiveEmergency ? 12.0 : 5.5;
          const phase = Math.sin(elapsedSec * flashRate + ci * 1.4) >= 0;
          if (ud.ambulanceLights.redMat) ud.ambulanceLights.redMat.color.setHex(phase ? 0xff2b38 : 0x551218);
          if (ud.ambulanceLights.blueMat) ud.ambulanceLights.blueMat.color.setHex(phase ? 0x163866 : 0x3ba8ff);
        }
        if (ud && ud.policeLights) {
          const pdRate = isPoliceEmergency ? 13.0 : 6.0;
          const pdPhase = Math.sin(elapsedSec * pdRate + ci * 1.7) >= 0;
          if (ud.policeLights.redMat) ud.policeLights.redMat.color.setHex(pdPhase ? 0xff2238 : 0x551218);
          if (ud.policeLights.blueMat) ud.policeLights.blueMat.color.setHex(pdPhase ? 0x163866 : 0x3ba8ff);
        }
      }

      for (let v = 0; v < vehicles.length; v++) {
        const vh = vehicles[v];
        if (vh.spot) {
          vh.spot.x = vh.group.position.x;
          vh.spot.z = vh.group.position.z;
        }
        const ambL = vh.group && vh.group.userData && vh.group.userData.ambulanceLights;
        if (ambL) {
          const activeAmb = isLiveEmergency || activeCar === vh;
          const phase = Math.sin(elapsedSec * (isLiveEmergency ? 12.0 : 5.0)) >= 0;
          if (ambL.redMat) ambL.redMat.color.setHex(activeAmb ? (phase ? 0xff2b38 : 0x551218) : 0xcf2532);
          if (ambL.blueMat) ambL.blueMat.color.setHex(activeAmb ? (phase ? 0x163866 : 0x3ba8ff) : 0x2679e8);
        }
        const polL = vh.group && vh.group.userData && vh.group.userData.policeLights;
        if (polL) {
          const activePol = isPoliceEmergency || activeCar === vh;
          const polPhase = Math.sin(elapsedSec * (isPoliceEmergency ? 13.0 : 5.5)) >= 0;
          if (polL.redMat) polL.redMat.color.setHex(activePol ? (polPhase ? 0xff2238 : 0x551218) : 0xb91c1c);
          if (polL.blueMat) polL.blueMat.color.setHex(activePol ? (polPhase ? 0x163866 : 0x3ba8ff) : 0x1d4ed8);
        }
        const cd = vh.group && vh.group.userData && vh.group.userData.carDoors;
        if (cd) {
          if (cd.doorBurstTimer > 0) {
            cd.doorBurstTimer = Math.max(0, cd.doorBurstTimer - dtDoor);
          }
          let targetOpen = cd.manualOpen ? 1 : 0;
          if (!targetOpen && activeCar === vh) {
            targetOpen = activeSpeed > 0.75 ? 0 : cd.doorBurstTimer > 0 ? 1 : 0;
          } else if (!targetOpen && hasP) {
            const dx = vh.group.position.x - px;
            const dz = vh.group.position.z - pz;
            if (cd.doorBurstTimer > 0 || dx * dx + dz * dz < 11.5) targetOpen = 1;
          }
          if (Math.abs(cd.openRatio - targetOpen) > 0.002) {
            cd.openRatio += (targetOpen - cd.openRatio) * Math.min(1, dtDoor * 8.5);
            if (cd.left) cd.left.rotation.y = -cd.openRatio * 1.05;
            if (cd.right) cd.right.rotation.y = cd.openRatio * 1.05;
          }
        }
      }

      // Swinging Storefront & House Doors (automatically open on foot OR driving up to them!)
      for (let di = 0; di < townDoors.length; di++) {
        const td = townDoors[di];
        if (hasP) {
          const ddx = td.x - px;
          const ddz = td.z - pz;
          const distSq = ddx * ddx + ddz * ddz;
          if (distSq > 324 && td.openRatio <= 0.002 && !td.manualOpen) continue;
          const rad = (td.radius || 3.8) + (activeCar ? 2.2 : 0);
          const nearPlayer = Math.abs(td.y - py) < 2.2 && distSq < rad * rad;
          const target = td.manualOpen || nearPlayer ? 1 : 0;
          if (Math.abs(td.openRatio - target) > 0.002) {
            td.openRatio += (target - td.openRatio) * Math.min(1, dtDoor * 7.5);
            const ang = td.openRatio * (td.doors.maxAngle || 1.42);
            if (td.doors.leftPivot) td.doors.leftPivot.rotation.y = ang;
            if (td.doors.rightPivot) td.doors.rightPivot.rotation.y = -ang;
          }
        }
      }

      // Spin Greenfields Windmill blades continuously
      for (let w = 0; w < windmillRotors.length; w++) {
        const wr = windmillRotors[w];
        if (hasP && wr.parent) {
          const dx = wr.parent.position.x - px;
          const dz = wr.parent.position.z - pz;
          if (dx * dx + dz * dz > 15625) continue;
        }
        wr.rotation.z = elapsedSec * 0.85;
      }

      // Gently patrol Cows, Sheep & Chickens in Greenfields Farm Pasture
      for (let a = 0; a < farmAnimals.length; a++) {
        const fa = farmAnimals[a];
        if (hasP) {
          const dx = fa.group.position.x - px;
          const dz = fa.group.position.z - pz;
          if (dx * dx + dz * dz > 4624) continue;
        }
        const ap = elapsedSec * 0.25 + fa.phase;
        const ax = fa.homeX + Math.sin(ap) * fa.rx;
        const az = fa.homeZ + Math.cos(ap * 0.8) * fa.rz;
        const adx = Math.cos(ap) * fa.rx * 0.25;
        const adz = -Math.sin(ap * 0.8) * fa.rz * 0.2;
        fa.group.position.set(ax, 0.02, az);
        if (Math.abs(adx) + Math.abs(adz) > 0.001) {
          fa.group.rotation.y = Math.atan2(adx, adz);
        }
        const fRig = fa.group.userData && fa.group.userData.rig;
        if (fRig) {
          if (fRig.headPivot) fRig.headPivot.rotation.x = Math.sin(elapsedSec * 1.4 + fa.phase) * 0.22;
          if (fRig.legs && fRig.legs.length >= 4) {
            const ls = Math.sin(elapsedSec * 3.4 + fa.phase) * 0.24;
            fRig.legs[0].rotation.x = ls;
            fRig.legs[3].rotation.x = ls;
            fRig.legs[1].rotation.x = -ls;
            fRig.legs[2].rotation.x = -ls;
          }
        }
      }

      // Living Walking & Grazing Horses in Paddock!
      const mountedHorseId =
        activeTransport && activeTransport.kind === 'horse' && activeTransport.entity
          ? activeTransport.entity.id
          : null;
      for (let h = 0; h < horsesList.length; h++) {
        const hr = horsesList[h];
        if (hr.id !== mountedHorseId) {
          if (hasP) {
            const dx = hr.group.position.x - px;
            const dz = hr.group.position.z - pz;
            if (dx * dx + dz * dz > 5476) continue;
          }
          const cycle = (elapsedSec * hr.patrolSpeed + hr.phase) % 14.0;
          const isGrazing = cycle > 10.6;
          if (!isGrazing) {
            hr._walkT = (hr._walkT || hr.phase) + 0.016 * hr.patrolSpeed;
          }
          const theta = hr._walkT !== undefined ? hr._walkT : hr.phase;
          const nx = hr.patrolCx + Math.cos(theta) * hr.patrolRx;
          const nz = hr.patrolCz + Math.sin(theta * 2) * hr.patrolRz;
          const vx = -Math.sin(theta) * hr.patrolRx;
          const vz = Math.cos(theta * 2) * hr.patrolRz * 2;
          hr.x = nx;
          hr.z = nz;
          hr.group.position.set(nx, hr.baseY, nz);
          if (!isGrazing && (Math.abs(vx) + Math.abs(vz) > 0.001)) {
            hr.yaw = Math.atan2(vx, vz);
            hr.group.rotation.y = hr.yaw;
          }
          const rig = hr.group && hr.group.userData && hr.group.userData.rig;
          if (rig) {
            const ph = elapsedSec + hr.phase;
            if (rig.headPivot) {
              rig.headPivot.rotation.x = isGrazing ? 0.62 + Math.sin(ph * 2.5) * 0.08 : Math.sin(ph * 3.2) * 0.08;
              rig.headPivot.rotation.y = isGrazing ? Math.sin(ph * 0.8) * 0.16 : 0;
            }
            if (rig.tailPivot) {
              rig.tailPivot.rotation.x = Math.sin(ph * 2.6) * 0.09;
              rig.tailPivot.rotation.z = Math.sin(ph * 1.9) * 0.16;
            }
            if (rig.earL) rig.earL.rotation.x = Math.sin(ph * 4.0) * 0.14;
            if (rig.earR) rig.earR.rotation.x = -Math.sin(ph * 4.0 + 0.6) * 0.14;
            if (rig.legs && rig.legs.length >= 4) {
              const stride = isGrazing ? 0 : Math.sin(elapsedSec * 5.2 + hr.phase) * 0.36;
              rig.legs[0].rotation.x = stride;
              rig.legs[3].rotation.x = stride;
              rig.legs[1].rotation.x = -stride;
              rig.legs[2].rotation.x = -stride;
            }
          }
        }
        if (hr.spot) {
          hr.spot.x = hr.group.position.x;
          hr.spot.z = hr.group.position.z;
        }
      }

      for (let t = 0; t < tvScreens.length; t++) {
        const tv = tvScreens[t];
        if (tv && tv.userData && tv.userData.tvMat) {
          if (hasP) {
            const dx = tv.position.x - px;
            const dz = tv.position.z - pz;
            if (dx * dx + dz * dz > 3025) continue;
          }
          const tvHue = ((elapsedSec * 0.08 + t * 0.22) % 1);
          tv.userData.tvMat.color.setHSL(tvHue, 0.52, 0.58 + Math.sin(elapsedSec * 3.2 + t) * 0.08);
        }
      }

      for (let f = 0; f < animatedFlames.length; f++) {
        const fl = animatedFlames[f];
        if (hasP && fl.length > 0 && fl[0].parent) {
          const p0 = fl[0].parent;
          const dx = p0.position.x - px;
          const dz = p0.position.z - pz;
          if (dx * dx + dz * dz > 3025) continue;
        }
        for (let k = 0; k < fl.length; k++) {
          fl[k].scale.y = 0.82 + Math.sin(elapsedSec * (9.5 + k * 2.1) + f) * 0.28;
        }
      }

      if (villaPoolState) {
        if (villaPoolState.uniforms && villaPoolState.uniforms.uTime) {
          villaPoolState.uniforms.uTime.value = elapsedSec;
        }
        if (Array.isArray(villaPoolState.floatingOrbs)) {
          for (let oi = 0; oi < villaPoolState.floatingOrbs.length; oi++) {
            const fo = villaPoolState.floatingOrbs[oi];
            if (fo.mesh) fo.mesh.position.y = fo.baseY + Math.sin(elapsedSec * 1.9 + fo.phase) * 0.015;
          }
        }
      }
      if (villaSplashRing && villaSplashRing2) {
        const spActive = diveSplashUntil > elapsedSec;
        villaSplashRing.visible = spActive;
        villaSplashRing2.visible = spActive;
        if (spActive) {
          const spT = (elapsedSec * 1.6) % 1.0;
          const spScale = 0.8 + spT * 3.2;
          villaSplashRing.scale.set(spScale, spScale, 1);
          const spScale2 = 0.6 + ((spT + 0.5) % 1.0) * 2.6;
          villaSplashRing2.scale.set(spScale2, spScale2, 1);
        }
      }
      if (villaStrollerGroup) {
        villaStrollerGroup.rotation.z = Math.sin(elapsedSec * 1.8) * 0.02;
      }
      for (let r = 0; r < poolFloatRings.length; r++) {
        const pr = poolFloatRings[r];
        if (pr.mesh) {
          if (hasP) {
            const dx = (typeof pr.worldX === 'number' ? pr.worldX : pr.baseX) - px;
            const dz = (typeof pr.worldZ === 'number' ? pr.worldZ : pr.baseZ) - pz;
            if (dx * dx + dz * dz > 4225) continue;
          }
          pr.mesh.position.x = pr.baseX + Math.sin(elapsedSec * 0.45) * 0.28;
          pr.mesh.position.z = pr.baseZ + Math.cos(elapsedSec * 0.35) * 0.24;
          pr.mesh.position.y = (typeof pr.waterY === 'number' ? pr.waterY : 0.29) + Math.sin(elapsedSec * 2.0) * 0.018;
        }
      }
      if (universityMod && typeof universityMod.update === 'function') {
        universityMod.update(elapsedSec);
      }
      if (mallMod && typeof mallMod.update === 'function') {
        mallMod.update(elapsedSec);
      }
      if (part2Mod && typeof part2Mod.update === 'function') {
        part2Mod.update(elapsedSec, activeTransport, playerPos, floorMode);
      }
      if (estatesMod && typeof estatesMod.update === 'function') {
        estatesMod.update(elapsedSec, activeTransport, playerPos);
      }
      if (policeCourthouseMod && typeof policeCourthouseMod.update === 'function') {
        policeCourthouseMod.update(elapsedSec, activeTransport, playerPos);
      }
    }

    return {
      groundHeightAtTown: groundHeightAtTown,
      updateTownCutaway: updateTownCutaway,
      detectTownZone: detectTownZone,
      isOnUpperFloor: isOnUpperFloor,
      resolveUpperCollision: resolveUpperCollision,
      isInSubterraneanBasement: function (pos) {
        return Boolean(hospitalMod && typeof hospitalMod.isInSubterraneanBasement === 'function' && hospitalMod.isInSubterraneanBasement(pos));
      },
      isExtraDrivable: function (x, z, r) {
        const m = typeof r === 'number' ? r : 0.4;
        // West Retail Parkway & West Boulevard Extensions (-298 .. -236)
        if (x >= -298.5 && x <= -235.5) {
          if (Math.abs(z - 0.0) <= 2.5 - m * 0.2 || (z >= 45.0 && z <= 50.8)) return true;
          if (x >= -252.5 && Math.abs(z - 19.2) <= 2.4 - m * 0.2) return true;
        }
        if (Math.abs(x - -250.0) <= 2.5 - m * 0.2 && z >= -46.0 && z <= 49.5) return true;
        return Boolean(
          (targetMod && typeof targetMod.isExtraDrivable === 'function' && targetMod.isExtraDrivable(x, z, r)) ||
          (walmartMod && typeof walmartMod.isExtraDrivable === 'function' && walmartMod.isExtraDrivable(x, z, r)) ||
          (hospitalMod && typeof hospitalMod.isExtraDrivable === 'function' && hospitalMod.isExtraDrivable(x, z, r)) ||
          (universityMod && typeof universityMod.isExtraDrivable === 'function' && universityMod.isExtraDrivable(x, z, r)) ||
          (expansionMod && typeof expansionMod.isExtraDrivable === 'function' && expansionMod.isExtraDrivable(x, z, r)) ||
          (part2Mod && typeof part2Mod.isExtraDrivable === 'function' && part2Mod.isExtraDrivable(x, z, r)) ||
          (estatesMod && typeof estatesMod.isExtraDrivable === 'function' && estatesMod.isExtraDrivable(x, z, r)) ||
          (policeCourthouseMod && typeof policeCourthouseMod.isExtraDrivable === 'function' && policeCourthouseMod.isExtraDrivable(x, z, r))
        );
      },
      toggleDoor: toggleDoor,
      townDirectory: townDirectory,
      townDoors: townDoors,
      vehicles: vehicles,
      cruisers: cruisers,
      horses: horsesList,
      jets: part2Mod && part2Mod.jets ? part2Mod.jets : [],
      poolZones: poolZones,
      dynamicNodes: dynamicNodes,
      hospital: hospitalMod,
      estates: estatesMod,
      justice: policeCourthouseMod,
      clipCameraPos: function (focusPos, desiredCamPos) {
        if (hospitalMod && typeof hospitalMod.clipCameraPos === 'function') {
          hospitalMod.clipCameraPos(focusPos, desiredCamPos);
        }
      },
      update: update,
      dispose: function () {
        if (universityMod && typeof universityMod.dispose === 'function') universityMod.dispose();
        if (hospitalMod && typeof hospitalMod.dispose === 'function') hospitalMod.dispose();
        if (bakeryMod && typeof bakeryMod.dispose === 'function') bakeryMod.dispose();
        if (hotelMod && typeof hotelMod.dispose === 'function') hotelMod.dispose();
        if (mallMod && typeof mallMod.dispose === 'function') mallMod.dispose();
        if (targetMod && typeof targetMod.dispose === 'function') targetMod.dispose();
        if (walmartMod && typeof walmartMod.dispose === 'function') walmartMod.dispose();
        if (expansionMod && typeof expansionMod.dispose === 'function') expansionMod.dispose();
        if (part2Mod && typeof part2Mod.dispose === 'function') part2Mod.dispose();
        if (estatesMod && typeof estatesMod.dispose === 'function') estatesMod.dispose();
        if (policeCourthouseMod && typeof policeCourthouseMod.dispose === 'function') policeCourthouseMod.dispose();
      },
    };
  }

  window.CrownTown = {
    build: buildRivieraTown,
  };
})();
