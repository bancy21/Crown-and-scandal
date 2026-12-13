/* Crown & Scandal 3D — Walmart Supercenter (Standalone Enterable Store + Curbside Pickup Parking Lot) */
(function () {
  'use strict';

  function buildWalmartStore(ctx) {
    const THREE = ctx.THREE;
    const kit = ctx.kit;
    const townGroup = ctx.townGroup;
    if (!THREE || !kit || !townGroup) return null;

    const sharedColliders = ctx.sharedColliders;
    const walkableFloors = ctx.walkableFloors;
    const cutaways = ctx.cutaways;
    const townZones = ctx.townZones;
    const townDirectory = ctx.townDirectory;

    const ivoryMat = ctx.ivoryMat;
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
    const placeToilet = ctx.placeToilet;
    const placeVanitySink = ctx.placeVanitySink;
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

    function makeSignMat(title, subtitle, bgHex, fgHex, borderHex) {
      const tex = makeTexture(512, 128, function (g, w, h) {
        g.fillStyle = bgHex || '#0071ce';
        g.fillRect(0, 0, w, h);
        g.strokeStyle = borderHex || '#ffc220';
        g.lineWidth = 6;
        g.strokeRect(6, 6, w - 12, h - 12);
        g.fillStyle = fgHex || '#ffffff';
        g.font = subtitle ? 'bold 40px sans-serif' : 'bold 50px sans-serif';
        g.textAlign = 'center';
        g.fillText(title, w * 0.5, subtitle ? 64 : 82);
        if (subtitle) {
          g.fillStyle = '#ffe58f';
          g.font = '600 21px sans-serif';
          g.fillText(subtitle, w * 0.5, 102);
        }
      });
      return keepMat(new THREE.MeshStandardMaterial({
        map: tex,
        emissive: new THREE.Color(bgHex || '#0071ce'),
        emissiveMap: tex,
        emissiveIntensity: 0.42,
        roughness: 0.34,
      }));
    }

    // -----------------------------------------------------------
    // 1. WALMART SUPERCENTER COORDINATES & SIGNATURE PALETTE
    //    Completely standalone building North of North Blvd (z=0), West of West Retail Pkwy (x=-250)
    //    Store Footprint: x in [-292.5 .. -256.5] (36m), z in [-42.0 .. -22.0] (20m)
    //    Parking Lot:     x in [-293.5 .. -255.5], z in [-18.8 .. -2.4] (opens onto z=0 Blvd & x=-250 Pkwy)
    // -----------------------------------------------------------
    const cx = -274.5;
    const cz = -32.0;
    const w = 36.0;
    const d = 20.0;
    const xL = cx - w * 0.5;   // -292.5
    const xR = cx + w * 0.5;   // -256.5
    const zN = cz - d * 0.5;   // -42.0
    const zS = cz + d * 0.5;   // -22.0
    const yFloor = 0.14;
    const wallH = 4.8;

    const doorLeftX = -283.5;  // Grocery Entrance
    const doorRightX = -265.5; // Pharmacy & Home Entrance

    const walmartBlueMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x0071ce, roughness: 0.34, metalness: 0.1 }));
    const walmartDeepBlueMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x004c91, roughness: 0.36, metalness: 0.14 }));
    const walmartSparkMat = keepMat(new THREE.MeshStandardMaterial({
      color: 0xffc220,
      emissive: 0xd99b00,
      emissiveIntensity: 0.38,
      roughness: 0.25,
      metalness: 0.18,
    }));
    const walmartSlateMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x3b4552, roughness: 0.52, metalness: 0.22 }));
    const facadePanelMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xd8dde4, roughness: 0.72 }));
    const darkTrimMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x222831, roughness: 0.48, metalness: 0.3 }));
    const chromeMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xd8dee6, roughness: 0.2, metalness: 0.88 }));
    const warmWoodMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xba8b57, roughness: 0.56 }));
    const produceGreenMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x2f855a, roughness: 0.55 }));
    const pharmacyTealMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.42 }));
    const fridgeGlowMat = keepMat(new THREE.MeshStandardMaterial({
      color: 0xe6f8ff,
      emissive: 0x8ad4ff,
      emissiveIntensity: 0.42,
      roughness: 0.18,
    }));
    const screenGlowMat = keepMat(new THREE.MeshBasicMaterial({ color: 0x6ce5ff }));
    const interiorGlassMat = keepMat(new THREE.MeshPhysicalMaterial({
      color: 0xdcf1ff,
      roughness: 0.08,
      metalness: 0.05,
      transparent: true,
      opacity: 0.34,
    }));

    const concreteFloorTex = makeTexture(256, 256, function (g, pw, ph) {
      g.fillStyle = '#d9dee3';
      g.fillRect(0, 0, pw, ph);
      g.strokeStyle = 'rgba(130, 140, 152, 0.36)';
      g.lineWidth = 2;
      g.strokeRect(1, 1, pw - 2, ph - 2);
      g.beginPath();
      g.moveTo(pw * 0.5, 0); g.lineTo(pw * 0.5, ph);
      g.moveTo(0, ph * 0.5); g.lineTo(pw, ph * 0.5);
      g.stroke();
    }, 12, 7);
    const warehouseFloorMat = keepMat(new THREE.MeshStandardMaterial({ map: concreteFloorTex, roughness: 0.38, metalness: 0.06 }));

    const flutedFacadeTex = makeTexture(256, 256, function (g, pw, ph) {
      g.fillStyle = '#dde2e8';
      g.fillRect(0, 0, pw, ph);
      g.fillStyle = '#c8d0da';
      for (let x = 0; x < pw; x += 16) {
        g.fillRect(x, 0, 4, ph);
      }
      g.fillStyle = '#9ea9b8';
      g.fillRect(0, ph - 26, pw, 26);
    }, 10, 1);
    const flutedWallMat = keepMat(new THREE.MeshStandardMaterial({ map: flutedFacadeTex, roughness: 0.72 }));

    const marqueeTex = makeTexture(768, 160, function (g, pw, ph) {
      g.fillStyle = '#0071ce';
      g.fillRect(0, 0, pw, ph);
      g.fillStyle = '#ffc220';
      g.fillRect(0, ph - 16, pw, 16);
      // Bold white Walmart wordmark + 6-ray Spark emblem
      g.fillStyle = '#ffffff';
      g.font = '900 84px sans-serif';
      g.textAlign = 'left';
      g.fillText('Walmart', 110, 102);

      // 6-ray yellow Spark icon on right
      const sx = 576;
      const sy = 76;
      g.save();
      g.translate(sx, sy);
      g.fillStyle = '#ffc220';
      for (let k = 0; k < 6; k++) {
        g.save();
        g.rotate((k * Math.PI) / 3);
        g.beginPath();
        g.roundRect(-8, -44, 16, 26, 8);
        g.fill();
        g.restore();
      }
      g.restore();
    });
    const marqueeMat = keepMat(new THREE.MeshStandardMaterial({
      map: marqueeTex,
      emissive: 0x004c91,
      emissiveMap: marqueeTex,
      emissiveIntensity: 0.45,
      roughness: 0.28,
    }));

    const pickupTex = makeTexture(256, 256, function (g, pw, ph) {
      g.fillStyle = '#0071ce';
      g.fillRect(0, 0, pw, ph);
      g.fillStyle = '#ff6b00';
      g.fillRect(0, 0, pw, 52);
      g.strokeStyle = '#ffc220';
      g.lineWidth = 8;
      g.strokeRect(8, 8, pw - 16, ph - 16);
      g.fillStyle = '#ffffff';
      g.font = '900 32px sans-serif';
      g.textAlign = 'center';
      g.fillText('CURBSIDE', pw * 0.5, 38);
      g.font = 'bold 44px sans-serif';
      g.fillText('PICKUP', pw * 0.5, 130);
      g.fillStyle = '#ffc220';
      g.font = 'bold 34px sans-serif';
      g.fillText('BAY 1-3', pw * 0.5, 196);
    });
    const pickupSignMat = keepMat(new THREE.MeshStandardMaterial({
      map: pickupTex,
      emissive: 0x003c75,
      emissiveMap: pickupTex,
      emissiveIntensity: 0.34,
      roughness: 0.32,
    }));

    const storeGroup = new THREE.Group();
    const roofGrp = new THREE.Group();
    const wallNGrp = new THREE.Group();
    const wallSGrp = new THREE.Group();
    const wallEGrp = new THREE.Group();
    const wallWGrp = new THREE.Group();
    storeGroup.add(roofGrp, wallNGrp, wallSGrp, wallEGrp, wallWGrp);
    townGroup.add(storeGroup);

    // -----------------------------------------------------------
    // 2. DEDICATED WALMART PARKING LOT, CURBSIDE PICKUP & BLUE BOLLARDS
    // -----------------------------------------------------------
    // Concrete sidewalk promenade wrapping Storefront (z = -22 .. -18.8) + perimeter
    addPart(storeGroup, kit.g.box1, sidewalkMat, w + 4.0, 0.12, 3.6, cx, 0.06, zS + 1.4);
    addPart(storeGroup, kit.g.box1, sidewalkMat, w + 3.0, 0.08, d + 2.8, cx, 0.04, cz);
    // Parking Asphalt Field (z = -18.8 .. -2.0, x = -293.5 .. -255.5) + connection apron to z=0 Blvd
    const lotSurf = addPart(storeGroup, kit.g.box1, asphaltMat, 38.0, 0.06, 17.6, cx, 0.03, -10.2);
    lotSurf.receiveShadow = true;
    // South entry driveway connecting Walmart lot to North Blvd (z = 0.0) & East exit to West Retail Pkwy (x = -250.0)
    addPart(storeGroup, kit.g.box1, asphaltMat, 8.0, 0.06, 3.2, cx, 0.03, -1.5);
    addPart(storeGroup, kit.g.box1, asphaltMat, 5.2, 0.06, 6.4, -253.5, 0.03, -10.2);

    // Parking Stall Stripes + Curbside Orange Accent + Zebra Crosswalks
    const stripeDummy = new THREE.Object3D();
    const stripeSpecs = [];
    for (let sx = -290.5; sx <= -258.5; sx += 3.2) {
      stripeSpecs.push([sx, -16.4, 0.16, 4.4]);
      stripeSpecs.push([sx, -4.8, 0.16, 4.4]);
    }
    stripeSpecs.push([cx, -18.5, 33.5, 0.18]);
    stripeSpecs.push([cx, -2.5, 33.5, 0.18]);
    // Zebra Pedestrian Crosswalk leading straight into Grocery & Pharmacy Vestibules
    [doorLeftX, doorRightX].forEach(function (dxDoor) {
      for (let zb = -1.2; zb <= 1.2; zb += 0.6) {
        stripeSpecs.push([dxDoor + zb, -17.6, 0.34, 2.2]);
      }
    });
    const stripeInst = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), roadLineMat, stripeSpecs.length);
    stripeSpecs.forEach(function (sp, i) {
      stripeDummy.position.set(sp[0], 0.064, sp[1]);
      stripeDummy.rotation.set(-Math.PI / 2, 0, 0);
      stripeDummy.scale.set(sp[2], sp[3], 1);
      stripeDummy.updateMatrix();
      stripeInst.setMatrixAt(i, stripeDummy.matrix);
    });
    stripeInst.computeBoundingSphere();
    storeGroup.add(stripeInst);

    // Walmart Blue Cylindrical Safety Bollards along front sidewalk (z = -20.45)
    const bollardXs = [-289.0, -285.8, -281.2, -277.2, -274.5, -271.8, -267.8, -263.2, -260.0];
    const bollardInst = new THREE.InstancedMesh(keepGeo(new THREE.CylinderGeometry(0.18, 0.2, 1.05, 12)), walmartBlueMat, bollardXs.length);
    bollardXs.forEach(function (bx, i) {
      stripeDummy.position.set(bx, 0.56, zS + 1.55);
      stripeDummy.rotation.set(0, 0, 0);
      stripeDummy.scale.set(1, 1, 1);
      stripeDummy.updateMatrix();
      bollardInst.setMatrixAt(i, stripeDummy.matrix);
      addCircle(sharedColliders, bx, zS + 1.55, 0.28);
    });
    bollardInst.computeBoundingSphere();
    storeGroup.add(bollardInst);
    tagInteractable(bollardInst, 'walmart_supercenter');

    // 3 Walmart Curbside Grocery Pickup Bays (East Side Front Bays)
    [-265.2, -262.0, -258.8].forEach(function (dxBay) {
      const postGrp = new THREE.Group();
      postGrp.position.set(dxBay, 0.06, -18.4);
      addPart(postGrp, kit.g.cyl1, chromeMat, 0.06, 2.35, 0.06, 0, 1.18, 0);
      addPart(postGrp, kit.g.box1, pickupSignMat, 0.86, 0.96, 0.08, 0, 2.15, -0.04);
      addPart(postGrp, kit.g.box1, walmartSparkMat, 2.4, 0.02, 0.35, 0, 0.015, -1.4);
      storeGroup.add(postGrp);
      addCircle(sharedColliders, dxBay, -18.4, 0.25);
      tagInteractable(postGrp, 'walmart_curbside_pickup');
    });

    // Blue Shopping Cart Corral in center parking lane (-268.5, -10.2)
    const corralGrp = new THREE.Group();
    corralGrp.position.set(-268.5, 0.06, -10.2);
    [-0.95, 0.95].forEach(function (ox) {
      addPart(corralGrp, kit.g.box1, walmartBlueMat, 0.08, 0.95, 3.8, ox, 0.48, 0);
      addPart(corralGrp, kit.g.box1, chromeMat, 0.11, 0.08, 3.84, ox, 0.96, 0);
    });
    addPart(corralGrp, kit.g.box1, walmartBlueMat, 1.9, 1.0, 0.1, 0, 2.1, -1.8);
    for (let ci = 0; ci < 3; ci++) {
      const czOff = -1.1 + ci * 0.88;
      const extCart = kit.buildShoppingCart({ accentColor: 0x0071ce, filled: ci === 0, scale: 0.92 });
      extCart.position.set(0, 0, czOff);
      corralGrp.add(extCart);
    }
    storeGroup.add(corralGrp);
    tagInteractable(corralGrp, 'walmart_cart_bay');
    addBox(sharedColliders, -268.5, -10.2, 2.05, 3.9);

    // Decorative Sidewalk Planters flanking Center Sign Column
    [-277.6, -271.4].forEach(function (px) {
      const plGrp = new THREE.Group();
      plGrp.position.set(px, 0, zS + 0.85);
      addPart(plGrp, kit.g.cushion, walmartSlateMat, 1.35, 0.52, 1.35, 0, 0.34, 0);
      addPart(plGrp, kit.g.sphere1, boxwoodMat, 0.55, 0.65, 0.55, 0, 0.86, 0);
      storeGroup.add(plGrp);
      tagInteractable(plGrp, 'walmart_supercenter');
      addCircle(sharedColliders, px, zS + 0.85, 0.75);
    });

    // Two Drivable Parked Cars in Walmart Parking Lot
    registerDrivableCar({
      id: 'walmart_pickup_truck',
      title: 'Walmart Cobalt Blue Cruiser',
      x: -285.0,
      z: -15.6,
      yaw: Math.PI,
      paintHex: 0x0066cc,
      isSuv: false,
    });
    registerDrivableCar({
      id: 'walmart_family_van',
      title: 'Walmart Silver Family SUV',
      x: -262.0,
      z: -5.8,
      yaw: 0,
      paintHex: 0xc2cbd4,
      isSuv: true,
    });

    // -----------------------------------------------------------
    // 3. WALMART SUPERCENTER BUILDING SHELL & 3D SPARK MARQUEE
    // -----------------------------------------------------------
    const slab = addPart(storeGroup, kit.g.box1, warehouseFloorMat, w, 0.18, d, cx, 0.05, cz);
    slab.receiveShadow = true;
    walkableFloors.push({ minX: xL, maxX: xR, minZ: zN, maxZ: zS, y: yFloor });

    addWallX(wallNGrp, sharedColliders, yFloor, wallH, zN, xL, xR, null, 0, 0.34, flutedWallMat);
    addWallZ(wallWGrp, sharedColliders, yFloor, wallH, xL, zN, zS, null, 0, 0.34, flutedWallMat);
    addWallZ(wallEGrp, sharedColliders, yFloor, wallH, xR, zN, zS, null, 0, 0.34, flutedWallMat);

    // South Front Elevation: Grocery Door (-283.5, 3.4m wide) + Pharmacy/Home Door (-265.5, 3.4m wide)
    if (typeof buildPiercedWallX === 'function') {
      buildPiercedWallX(wallSGrp, sharedColliders, yFloor, wallH, zS, xL, cx, {
        wallMat: walmartBlueMat,
        glassMat: glassMat,
        frameMat: darkTrimMat,
        thickness: 0.32,
        doorCenter: doorLeftX,
        doorWidth: 3.4,
      });
      buildPiercedWallX(wallSGrp, sharedColliders, yFloor, wallH, zS, cx, xR, {
        wallMat: walmartBlueMat,
        glassMat: glassMat,
        frameMat: darkTrimMat,
        thickness: 0.32,
        doorCenter: doorRightX,
        doorWidth: 3.4,
      });
    } else {
      addWallX(wallSGrp, sharedColliders, yFloor, wallH, zS, xL, cx, doorLeftX, 3.4, 0.32, walmartBlueMat);
      addWallX(wallSGrp, sharedColliders, yFloor, wallH, zS, cx, xR, doorRightX, 3.4, 0.32, walmartBlueMat);
    }

    // Twin Blue & Yellow Canopy Porticos above entrances ("GROCERY" & "HOME & PHARMACY")
    const grocerySignMat = makeSignMat('GROCERY', 'FRESH PRODUCE & BAKERY', '#004c91', '#ffffff', '#ffc220');
    const pharmacySignMat = makeSignMat('PHARMACY', 'HOME & ELECTRONICS', '#004c91', '#ffffff', '#ffc220');
    [
      { x: doorLeftX, mat: grocerySignMat },
      { x: doorRightX, mat: pharmacySignMat },
    ].forEach(function (ent) {
      addPart(wallSGrp, kit.g.box1, walmartSlateMat, 5.0, 0.16, 1.9, ent.x, 3.45, zS + 0.95);
      addPart(wallSGrp, kit.g.box1, walmartSparkMat, 5.1, 0.18, 0.14, ent.x, 3.55, zS + 1.88);
      addPart(wallSGrp, kit.g.box1, ent.mat, 4.6, 0.72, 0.12, ent.x, 4.18, zS + 0.25);
    });

    // Cutaway Flat Supercenter Roof + Cobalt-Blue Parapet + Glowing Walmart Marquee + 3D 6-Ray Yellow Spark
    addPart(roofGrp, kit.g.box1, facadePanelMat, w + 0.6, 0.36, d + 0.6, cx, yFloor + wallH + 0.18, cz);
    addPart(roofGrp, kit.g.box1, walmartBlueMat, w + 0.8, 1.05, 0.36, cx, yFloor + wallH + 0.68, zS + 0.16);
    addPart(roofGrp, kit.g.box1, walmartSparkMat, w + 0.82, 0.16, 0.38, cx, yFloor + wallH + 1.24, zS + 0.16);
    addPart(roofGrp, kit.g.box1, marqueeMat, 15.6, 1.75, 0.28, cx, yFloor + wallH + 1.4, zS + 0.28);

    // 3D Sculpted Giant 6-Ray Walmart Spark Emblem centered above facade
    const sparkGrp = new THREE.Group();
    sparkGrp.position.set(cx, yFloor + wallH + 3.3, zS + 0.34);
    for (let k = 0; k < 6; k++) {
      const ray = new THREE.Mesh(keepGeo(new THREE.CapsuleGeometry(0.16, 0.46, 6, 10)), walmartSparkMat);
      const ang = (k * Math.PI) / 3;
      ray.position.set(Math.sin(ang) * 0.62, Math.cos(ang) * 0.62, 0);
      ray.rotation.z = -ang;
      sparkGrp.add(ray);
    }
    roofGrp.add(sparkGrp);
    tagInteractable(sparkGrp, 'walmart_supercenter');

    // -----------------------------------------------------------
    // 4. REALISTIC WALMART SUPERCENTER MULTI-DEPARTMENT INTERIOR
    // -----------------------------------------------------------
    function makeDeptBanner(txt, sub, x, z, rotY, spotId) {
      const m = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(3.9, 0.84, 0.12)), makeSignMat(txt, sub, '#0071ce', '#ffffff', '#ffc220'));
      m.position.set(x, yFloor + 3.25, z);
      if (rotY) m.rotation.y = rotY;
      storeGroup.add(m);
      if (spotId) tagInteractable(m, spotId);
    }

    function buildGondola(gx, gz, lenZ, hueArr, rollbackTopper, spotId, productKinds) {
      const g = new THREE.Group();
      g.position.set(gx, yFloor, gz);
      addPart(g, kit.g.box1, darkTrimMat, 1.04, 0.14, lenZ, 0, 0.07, 0);
      addPart(g, kit.g.box1, facadePanelMat, 0.08, 1.9, lenZ - 0.1, 0, 1.0, 0);
      addPart(g, kit.g.box1, rollbackTopper ? walmartSparkMat : walmartBlueMat, 1.08, 0.15, lenZ, 0, 2.0, 0);
      const kinds = productKinds && productKinds.length ? productKinds : ['carton', 'bottle', 'jar', 'can'];
      [0.48, 0.96, 1.44].forEach(function (sy, sIdx) {
        addPart(g, kit.g.box1, ivoryMat, 0.98, 0.05, lenZ - 0.08, 0, sy, 0);
        for (let oz = -lenZ * 0.42; oz <= lenZ * 0.42; oz += 0.56) {
          [-0.27, 0.27].forEach(function (ox, sideIdx) {
            const idx = Math.abs(Math.round(oz * 3)) + sIdx + sideIdx;
            const kind = kinds[idx % kinds.length];
            const prod = kit.buildRetailProduct(kind, {
              color: hueArr[idx % hueArr.length],
              scale: 1.05,
            });
            prod.position.set(ox, sy + 0.025, oz);
            prod.rotation.y = ox < 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            g.add(prod);
          });
        }
      });
      storeGroup.add(g);
      if (spotId) tagInteractable(g, spotId);
      addBox(sharedColliders, gx, gz, 1.1, lenZ + 0.1);
      return g;
    }

    // Vestibule Blue Shopping Cart Bay centered inside South storefront (-274.5, -22.9)
    const wmCartBay = new THREE.Group();
    wmCartBay.position.set(-274.5, yFloor, -22.9);
    for (let ci = 0; ci < 3; ci++) {
      const cxOff = -1.1 + ci * 1.1;
      const wmCart = kit.buildShoppingCart({ accentColor: 0x0071ce, filled: ci === 1, scale: 0.96 });
      wmCart.position.set(cxOff, 0, 0);
      wmCartBay.add(wmCart);
    }
    storeGroup.add(wmCartBay);
    tagInteractable(wmCartBay, 'walmart_cart_bay');
    addBox(sharedColliders, -274.5, -22.9, 3.2, 0.9);
    registerSpot({
      id: 'walmart_cart_bay',
      title: 'Walmart Blue Shopping Basket & Cart Bay',
      floor: 0,
      category: 'town',
      x: -274.5, y: yFloor, z: -22.9,
      radius: 4.0,
      actions: [
        {
          id: 'walmart_grab_cart_trolley',
          label: 'Push Blue Walmart Shopping Trolley (Wheel Cart Around Store)',
          hint: 'Wheel a rolling Walmart trolley through Supercenter aisles, load up to 20 items, then pay at Scan & Go!',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) {
              actCtx.shopping.pickCart('walmart', actCtx);
            } else {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 12, composure: 6 });
              actCtx.toast('Wheeling a roomy blue Walmart shopping trolley — Rollback hunting starts now!');
            }
          },
        },
        {
          id: 'walmart_grab_cart',
          label: 'Pick Up Blue Walmart Handheld Basket',
          hint: 'Carry basket through Walmart aisles, add Rollbacks, then pay at Scan & Go!',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) {
              actCtx.shopping.pickBasket('walmart', actCtx);
            } else {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 12, composure: 6 });
              actCtx.toast('Grabbed a roomy Walmart blue shopping basket — Rollback hunting starts now!');
            }
          },
        },
      ],
    });

    // 4A. Customer Service, Returns & MoneyCenter (-289.2, -25.4)
    const custSvc = kit.buildCashierCounter('walmart_customer_service', '#0071ce', 'CUSTOMER SERVICE');
    custSvc.position.set(-289.2, yFloor, -25.4);
    [-0.78, 0.82].forEach(function (bxO, bi) {
      const wBag = kit.buildShoppingBag({ color: '#0071ce', cuffColor: '#ffc220', accentColor: '#ffc220', label: 'WALMART', hasTissue: false, scale: 1.15 });
      wBag.position.set(bxO, 0.99, bi === 0 ? 0.12 : -0.08);
      custSvc.add(wBag);
    });
    storeGroup.add(custSvc);
    tagInteractable(custSvc, 'walmart_customer_service');
    addBox(sharedColliders, -289.2, -25.4, 2.8, 0.95);
    registerSpot({
      id: 'walmart_customer_service',
      title: 'Walmart Customer Service & MoneyCenter',
      floor: 0,
      category: 'town',
      shortcut: true,
      x: -289.2, y: yFloor, z: -25.4,
      radius: 4.0,
      actions: [
        {
          id: 'walmart_collect_rollback',
          label: 'Claim Walmart+ Rollback Rebate (+₡38)',
          hint: 'Everyday Low Prices savings rebate & MoneyCenter rewards',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.game) actCtx.game.money = (actCtx.game.money || 0) + 38;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 12, composure: 8 });
            actCtx.toast('Collected +₡38 Crowns from Walmart Customer Service!');
          },
        },
        {
          id: 'walmart_grab_spark_drink',
          label: 'Grab Ice-Cold Great Value Lemonade & Snack (₡7)',
          hint: '+20 Food & +12 Fun while browsing the aisles',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood) {
              actCtx.orderFood({
                id: 'walmart_spark_lemonade',
                name: 'Great Value Sparkling Lemonade',
                cost: 7,
                nutrition: 20,
                fun: 12,
                drinkHex: 0xffc220,
                mode: 'drink',
              }, actCtx);
            }
          },
        },
      ],
    });

    // Curbside Order Pickup Trigger Spot at Parking Bays
    registerSpot({
      id: 'walmart_curbside_pickup',
      title: 'Walmart Curbside Grocery Pickup Bay',
      floor: 0,
      category: 'town',
      x: -262.0, y: 0.06, z: -18.0,
      radius: 4.5,
      actions: [
        {
          id: 'walmart_curbside_load',
          label: 'Pick Up Curbside Blue Walmart Grocery Bags (₡16)',
          hint: 'Carry packed blue Walmart bags to your car or home (+24 Fun, +12 Poise)',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping && actCtx.shopping.awardStoreBag('walmart', 'Walmart Curbside Fresh Groceries', 16, 'grocery', actCtx)) {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 20, composure: 12 });
              actCtx.toast('Loaded packed blue Walmart Curbside grocery bags!');
            }
          },
        },
      ],
    });

    // 4B. Fresh Produce, Bakery & Hot Deli (-287.6, -31.8)
    makeDeptBanner('PRODUCE & BAKERY', 'FRESH BREAD · ROTISSERIE · FRUIT', -287.8, -31.8, Math.PI * 0.5, 'walmart_bakery');
    const breadMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xd99b43, roughness: 0.56 }));
    [-289.2, -285.8].forEach(function (px, pi) {
      const crateTbl = new THREE.Group();
      crateTbl.position.set(px, yFloor, -31.8);
      addPart(crateTbl, kit.g.cushion, warmWoodMat, 1.3, 0.78, 3.6, 0, 0.39, 0);
      addPart(crateTbl, kit.g.cushion, produceGreenMat, 1.36, 0.14, 3.66, 0, 0.78, 0);
      const fruitColors = [0xd9383a, 0x4caf50, 0xffb300, 0x8e44ad];
      for (let fz = -1.2, fi = 0; fz <= 1.25; fz += 0.8, fi++) {
        if (pi === 0) {
          // Fresh apples, pears, oranges with stems/leaves
          [-0.28, 0.28].forEach(function (fx, sideI) {
            const pCluster = kit.buildRetailProduct('produce', {
              color: fruitColors[(fi + sideI) % fruitColors.length],
              scale: 1.35,
            });
            pCluster.position.set(fx, 0.85, fz);
            crateTbl.add(pCluster);
          });
        } else {
          // Fresh Bakery Croissants & Golden French Baguettes
          addPart(crateTbl, kit.g.croissant, breadMat, 1.15, 1.15, 1.15, -0.26, 0.89, fz, 0, 0.4, 0);
          addPart(crateTbl, kit.g.capsule1, breadMat, 0.12, 0.42, 0.12, 0.28, 0.91, fz, Math.PI * 0.46, 0.3, 0);
        }
      }
      storeGroup.add(crateTbl);
      tagInteractable(crateTbl, 'walmart_bakery');
      addBox(sharedColliders, px, -31.8, 1.45, 3.7);
    });
    registerSpot({
      id: 'walmart_bakery',
      title: 'Walmart Fresh Produce & Bakery Deli',
      floor: 0,
      category: 'town',
      x: -287.6, y: yFloor, z: -31.8,
      radius: 4.2,
      actions: [
        {
          id: 'walmart_basket_bread',
          label: 'Put French Baguettes & Croissants in Basket (₡8)',
          hint: 'Add fresh bakery loaves to your Walmart basket · Pay at Scan & Go',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('walmart', { id: 'wm_bread', name: 'Warm French Baguettes & Croissants', price: 8, category: 'grocery', nutrition: 26 }, actCtx);
          },
        },
        {
          id: 'walmart_basket_fruit',
          label: 'Put Fresh Orchard Fruit Crate in Basket (₡9)',
          hint: 'Add apples, berries & pears to your Walmart basket · Pay at Scan & Go',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('walmart', { id: 'wm_fruit', name: 'Fresh Orchard Berry & Apple Crate', price: 9, category: 'grocery', nutrition: 24 }, actCtx);
          },
        },
        {
          id: 'walmart_buy_bakery',
          label: 'Grab Hot Deli Pastry & Fruit Cup to Eat Now (₡10)',
          hint: 'Carry warm plate & eat right away (+32 Food)',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood) {
              actCtx.orderFood({
                id: 'walmart_bakery_box',
                name: 'Walmart Bakery Croissant & Berry Box',
                cost: 10,
                nutrition: 32,
                fun: 12,
                plateHex: 0xffc220,
                drinkHex: 0xf97316,
                mode: 'meal',
              }, actCtx);
            }
          },
        },
      ],
    });

    // 4C. Supercenter Grocery & Cold Dairy/Frozen Coolers (-287.5, -37.8)
    makeDeptBanner('SUPERCENTER GROCERY', 'ROLLBACK DEALS · DAIRY · FROZEN', -287.5, -37.8, Math.PI * 0.5, 'walmart_grocery');
    const coolerWall = new THREE.Group();
    coolerWall.position.set(-291.6, yFloor, -37.2);
    for (let czO = -2.85; czO <= 2.9; czO += 1.42) {
      const clr = kit.buildBeverageCooler();
      clr.position.set(0, 0, czO);
      clr.rotation.y = Math.PI * 0.5;
      coolerWall.add(clr);
    }
    storeGroup.add(coolerWall);
    tagInteractable(coolerWall, 'walmart_grocery');
    addBox(sharedColliders, -291.6, -37.2, 1.0, 7.8);

    buildGondola(-285.2, -37.2, 5.0, [0x0071ce, 0xffc220, 0xd62828, 0x2a9d8f], true, 'walmart_grocery', ['carton', 'bottle', 'can', 'jar']);
    registerSpot({
      id: 'walmart_grocery',
      title: 'Walmart Grocery Aisles & Frozen Coolers',
      floor: 0,
      category: 'town',
      x: -287.2, y: yFloor, z: -37.4,
      radius: 4.5,
      actions: [
        {
          id: 'walmart_basket_dairy',
          label: 'Put Milk, Organic Eggs & Chilled Juice in Basket (₡10)',
          hint: 'Pick from cold dairy coolers into your basket · Pay at Scan & Go',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('walmart', { id: 'wm_dairy', name: 'Dairy Milk, Organic Eggs & Juice', price: 10, category: 'grocery', nutrition: 28 }, actCtx);
          },
        },
        {
          id: 'walmart_stock_pantry',
          label: 'Put Great Value Rollback Pantry Haul in Basket (₡15)',
          hint: 'Add family snacks, cereal & pasta to basket · Pay at Scan & Go',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('walmart', { id: 'wm_pantry', name: 'Great Value Rollback Pantry Haul', price: 15, category: 'grocery', nutrition: 34 }, actCtx);
          },
        },
      ],
    });

    // 4D. Walmart Pharmacy & Health Wellness Counter (-261.2, -26.8)
    makeDeptBanner('PHARMACY', 'PRESCRIPTIONS · WELLNESS · SKIN', -261.4, -26.8, -Math.PI * 0.5, 'walmart_pharmacy');
    const pharmDesk = new THREE.Group();
    pharmDesk.position.set(-259.6, yFloor, -26.8);
    addPart(pharmDesk, kit.g.cushion, ivoryMat, 1.25, 1.02, 4.2, 0, 0.51, 0);
    addPart(pharmDesk, kit.g.cushion, pharmacyTealMat, 1.32, 0.1, 4.3, 0, 1.04, 0);
    addPart(pharmDesk, kit.g.box1, interiorGlassMat, 0.08, 0.82, 3.9, -0.58, 1.5, 0);
    addPart(pharmDesk, kit.g.box1, walmartBlueMat, 0.14, 0.85, 3.8, 0.56, 2.25, 0);
    for (let pz = -1.4, pi = 0; pz <= 1.45; pz += 0.7, pi++) {
      const pItem = pi % 2 === 0
        ? kit.buildPerfumeFlacon({ kind: 'pump', color: pi === 0 ? 0x0f766e : 0x0071ce, scale: 1.15 })
        : kit.buildRetailProduct('carton', { color: pi === 1 ? 0xffc220 : 0x2a9d8f, scale: 1.1 });
      pItem.position.set(-0.24, 1.09, pz);
      pItem.rotation.y = -Math.PI * 0.5;
      pharmDesk.add(pItem);
    }
    storeGroup.add(pharmDesk);
    tagInteractable(pharmDesk, 'walmart_pharmacy');
    addBox(sharedColliders, -259.6, -26.8, 1.4, 4.4);
    registerSpot({
      id: 'walmart_pharmacy',
      title: 'Walmart Pharmacy & Wellness Center',
      floor: 0,
      category: 'town',
      x: -261.4, y: yFloor, z: -26.8,
      radius: 4.2,
      actions: [
        {
          id: 'walmart_wellness_pack',
          label: 'Put Vitamins & Skincare Cleanser in Basket / Trolley (₡16)',
          hint: 'Add wellness kit · Pay at Scan & Go',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('walmart', { id: 'wm_wellness', name: 'Pharmacy Vitamins & Skincare Set', price: 16, category: 'beauty', nutrition: 12 }, actCtx);
          },
        },
        {
          id: 'walmart_basket_sunscreen',
          label: 'Put Botanical Lotion & Hydration Mist in Basket / Trolley (₡14)',
          hint: 'Add pharmacy skincare essentials · Pay at Scan & Go',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('walmart', { id: 'wm_lotion', name: 'Botanical Lotion & Mist', price: 14, category: 'beauty', nutrition: 10 }, actCtx);
          },
        },
        {
          id: 'walmart_wellness_refresh',
          label: 'Quick Pharmacy Hydration & Skin Refresh (₡12)',
          hint: '+24 Hygiene, +18 Poise & +10 Energy',
          instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 12) return actCtx.toast('Need ₡12 Crowns.');
            actCtx.game.money -= 12;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hygiene: 24, composure: 18, energy: 10 });
            actCtx.toast('Restored glow & wellness at Walmart Pharmacy! (+24 Hygiene)');
          },
        },
      ],
    });

    // 4E. Walmart Apparel, Shoes & Sporting Goods (-261.8, -35.8)
    makeDeptBanner('APPAREL & GEAR', 'DENIM · LOUNGE · OUTDOOR', -262.0, -35.8, -Math.PI * 0.5, 'walmart_apparel');
    [-264.2, -260.4].forEach(function (rx, ri) {
      const rack = new THREE.Group();
      rack.position.set(rx, yFloor, -35.8);
      addPart(rack, kit.g.box1, darkTrimMat, 0.7, 0.08, 3.8, 0, 0.04, 0);
      addPart(rack, kit.g.cyl1, chromeMat, 0.04, 1.55, 0.04, 0, 0.78, -1.75);
      addPart(rack, kit.g.cyl1, chromeMat, 0.04, 1.55, 0.04, 0, 0.78, 1.75);
      addPart(rack, kit.g.cyl1, chromeMat, 0.04, 3.6, 0.04, 0, 1.54, 0, Math.PI * 0.5, 0, 0);
      const clothColors = [0x1d4ed8, 0xf59e0b, 0x374151, 0x10b981, 0xec4899];
      for (let hi = -1.25, gi = 0; hi <= 1.28; hi += 0.42, gi++) {
        const garment = kit.buildGarmentHanger({
          kind: (gi + ri) % 2 === 0 ? 'coat' : 'dress',
          color: clothColors[(gi + ri) % clothColors.length],
          scale: 1.32,
        });
        garment.position.set(0, 0.96, hi);
        garment.rotation.y = Math.PI * 0.5;
        rack.add(garment);
      }
      storeGroup.add(rack);
      tagInteractable(rack, 'walmart_apparel');
      addBox(sharedColliders, rx, -35.8, 0.85, 4.0);
    });
    // Footwear & Fleece Display Table in Apparel Hall (-262.3, -32.2)
    const wmShoeTbl = new THREE.Group();
    wmShoeTbl.position.set(-262.3, yFloor, -32.2);
    addPart(wmShoeTbl, kit.g.cushion, warmWoodMat, 1.5, 0.74, 1.1, 0, 0.37, 0);
    const wmSneak1 = kit.buildSneaker({ upperColor: 0x0071ce, soleColor: 0xffffff, scale: 1.25 });
    wmSneak1.position.set(-0.36, 0.74, 0.16);
    const wmSneak2 = kit.buildSneaker({ upperColor: 0xffc220, soleColor: 0xf8fafc, scale: 1.25 });
    wmSneak2.position.set(0.36, 0.74, 0.16);
    const wmFold = kit.buildFoldedGarmentStack({ colors: [0x1d4ed8, 0xf8fafc, 0x10b981], scale: 1.1 });
    wmFold.position.set(0, 0.74, -0.22);
    wmShoeTbl.add(wmSneak1, wmSneak2, wmFold);
    storeGroup.add(wmShoeTbl);
    tagInteractable(wmShoeTbl, 'walmart_apparel');
    addBox(sharedColliders, -262.3, -32.2, 1.6, 1.2);
    registerSpot({
      id: 'walmart_apparel',
      title: 'Walmart Apparel, Denim & Athleisure',
      floor: 0,
      category: 'town',
      x: -262.4, y: yFloor, z: -35.8,
      radius: 4.5,
      actions: [
        {
          id: 'walmart_buy_hoodie_set',
          label: 'Put Fleece Hoodie & Court Sneakers in Basket / Trolley (₡26)',
          hint: 'Add athleisure set & sneakers · Pay at Scan & Go',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('walmart', { id: 'wm_hoodie', name: 'Cozy Fleece & Court Sneakers', price: 26, category: 'fashion', nutrition: 10 }, actCtx);
          },
        },
        {
          id: 'walmart_basket_denim',
          label: 'Put Classic Denim Jacket & Lounge Tee in Basket / Trolley (₡24)',
          hint: 'Add folded apparel set to your cart · Pay at Scan & Go',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('walmart', { id: 'wm_denim', name: 'Denim Jacket & Lounge Tee', price: 24, category: 'fashion', nutrition: 8 }, actCtx);
          },
        },
        {
          id: 'walmart_open_wardrobe',
          label: 'Browse Walmart Wardrobe & Outfit Rack',
          hint: 'Switch outfits & seasonal loungewear',
          instant: true,
          onInstant: function () {
            if (window.CrownCommands && typeof window.CrownCommands.openWardrobe === 'function') {
              window.CrownCommands.openWardrobe();
            } else if (window.CrownUI && typeof window.CrownUI.openDrawer === 'function') {
              window.CrownUI.openDrawer('wardrobe');
            }
          },
        },
      ],
    });

    // 4F. Electronics & Toyland Showcase (-274.5, -41.2) + Center Rollback Deals Aisles (-274.5, -33.2)
    makeDeptBanner('ELECTRONICS & TOYS', '4K TVS · GAMING · TECH BAR', -274.5, -40.8, 0, 'walmart_electronics');
    const tvWall = new THREE.Group();
    tvWall.position.set(-274.5, yFloor, -41.2);
    addPart(tvWall, kit.g.box1, darkTrimMat, 9.2, 2.55, 0.42, 0, 1.28, 0);
    [-3.0, 0, 3.0].forEach(function (tx) {
      addPart(tvWall, kit.g.box1, screenGlowMat, 2.25, 1.25, 0.06, tx, 1.68, 0.24);
    });
    storeGroup.add(tvWall);
    tagInteractable(tvWall, 'walmart_electronics');
    addBox(sharedColliders, -274.5, -41.2, 9.4, 0.65);

    const wmTechTbl = new THREE.Group();
    wmTechTbl.position.set(-274.5, yFloor, -39.6);
    addPart(wmTechTbl, kit.g.cushion, facadePanelMat, 4.6, 0.84, 0.95, 0, 0.42, 0);
    addPart(wmTechTbl, kit.g.box1, walmartBlueMat, 4.64, 0.08, 0.98, 0, 0.84, 0);
    [
      { kind: 'laptop', col: 0x334155, x: -1.6 },
      { kind: 'gamepad', col: 0x0071ce, x: -0.55 },
      { kind: 'headphones', col: 0x1e293b, x: 0.55 },
      { kind: 'plush', col: 0xc08457, x: 1.6 },
    ].forEach(function (it) {
      const p = kit.buildRetailProduct(it.kind, { color: it.col, scale: 1.22 });
      p.position.set(it.x, 0.88, 0);
      wmTechTbl.add(p);
    });
    storeGroup.add(wmTechTbl);
    tagInteractable(wmTechTbl, 'walmart_electronics');
    addBox(sharedColliders, -274.5, -39.6, 4.7, 1.05);

    registerSpot({
      id: 'walmart_electronics',
      title: 'Walmart Electronics & Toyland Wall',
      floor: 0,
      category: 'town',
      x: -274.5, y: yFloor, z: -39.6,
      radius: 4.5,
      actions: [
        {
          id: 'walmart_basket_tech',
          label: 'Put Gaming Controller & Plush Toy in Basket / Trolley (₡28)',
          hint: 'Add controller & teddy bear · Pay at Scan & Go',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('walmart', { id: 'wm_tech', name: 'Gaming Controller & Plush Bear', price: 28, category: 'tech', nutrition: 8 }, actCtx);
          },
        },
        {
          id: 'walmart_basket_laptop',
          label: 'Put Ultra-Slim Tablet & Earbuds in Basket / Trolley (₡48)',
          hint: 'Add electronics bundle to cart · Pay at Scan & Go',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('walmart', { id: 'wm_tablet', name: 'Ultra-Slim Tablet & Earbuds', price: 48, category: 'tech', nutrition: 8 }, actCtx);
          },
        },
        {
          id: 'walmart_demo_arcade',
          label: 'Test Console & 4K Gaming Display at Electronics',
          hint: '+24 Fun & +8 Energy',
          instant: true,
          onInstant: function (actCtx) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 24, energy: 8 });
            actCtx.toast('Played the latest demo at Walmart Electronics! (+24 Fun)');
          },
        },
      ],
    });

    // Center Rollback Action Alley Gondolas
    buildGondola(-277.2, -33.2, 5.4, [0xffc220, 0x0071ce, 0xf87171, 0x34d399], true, 'walmart_deals', ['carton', 'mug', 'plush', 'bottle']);
    buildGondola(-271.8, -33.2, 5.4, [0x60a5fa, 0xfbbf24, 0x10b981, 0xe879f9], true, 'walmart_deals', ['gamepad', 'jar', 'carton', 'headphones']);
    registerSpot({
      id: 'walmart_deals',
      title: 'Walmart Yellow Rollback Action Alley',
      floor: 0,
      category: 'town',
      x: -274.5, y: yFloor, z: -33.2,
      radius: 4.4,
      actions: [
        {
          id: 'walmart_grab_deal',
          label: 'Put Yellow Rollback Bargain Bundle in Basket / Trolley (₡12)',
          hint: 'Add discounted household & snack bundle · Pay at Scan & Go',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('walmart', { id: 'wm_rollback', name: 'Yellow Rollback Clearance Bundle', price: 12, category: 'grocery', nutrition: 22 }, actCtx);
          },
        },
        {
          id: 'walmart_basket_home_mug',
          label: 'Put Rollback Ceramic Mug & Teddy Plush in Basket / Trolley (₡14)',
          hint: 'Add cozy home & toy bundle · Pay at Scan & Go',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('walmart', { id: 'wm_mug_plush', name: 'Rollback Mug & Teddy Plush', price: 14, category: 'home', nutrition: 8 }, actCtx);
          },
        },
      ],
    });

    // 4G. Scan & Go Self-Checkout + Blue-Vest Cashier Lanes (z = -25.4, x = -278 .. -271)
    [-278.0, -274.5, -271.0].forEach(function (rx, ri) {
      const lane = kit.buildCashierCounter('walmart_checkout', '#0071ce', ri === 1 ? 'SCAN & GO' : 'WALMART LANE ' + (ri + 1));
      lane.position.set(rx, yFloor, -25.4);
      const wBag = kit.buildShoppingBag({ color: '#0071ce', cuffColor: '#ffc220', accentColor: '#ffc220', label: 'WALMART', hasTissue: false, scale: 1.1 });
      wBag.position.set(0.75, 0.99, 0.14);
      lane.add(wBag);
      storeGroup.add(lane);
      tagInteractable(lane, 'walmart_checkout');
      addBox(sharedColliders, rx, -25.4, 2.2, 0.9);
    });
    registerSpot({
      id: 'walmart_checkout',
      title: 'Walmart Scan & Go / Checkout Lanes',
      floor: 0,
      category: 'town',
      shortcut: true,
      x: -274.5, y: yFloor, z: -25.4,
      radius: 4.5,
      actions: [
        {
          id: 'walmart_scan_and_go',
          label: 'Pay & Leave With Blue Walmart Shopping Bags',
          hint: 'Checks out your basket (or grabs a curated ₡22 Rollback bag) to carry home!',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) {
              const ok = actCtx.shopping.checkoutBasket('walmart', actCtx, {
                name: 'Walmart Supercenter Rollback Haul',
                cost: 22,
                category: 'mixed',
                boost: { fun: 22, composure: 14 },
                toast: 'All checked out with Walmart+ Scan & Go — carrying your blue shopping bags!',
              });
              if (ok) {
                recordDispatchGossip(actCtx, 'Checked out smoothly at Walmart Supercenter with blue shopping bags!', 2, 0);
              }
            }
          },
        },
      ],
    });

    // 4H. Walmart Restrooms (North-East corner near Electronics)
    placeToilet(storeGroup, sharedColliders, { id: 'walmart_toilet', title: 'Walmart Guest Restroom Toilet', floor: 0, x: -258.2, y: yFloor, z: -40.8, yaw: -Math.PI * 0.5 });
    placeVanitySink(storeGroup, sharedColliders, { id: 'walmart_sink', title: 'Walmart Restroom Mirror Sink', floor: 0, x: -260.4, y: yFloor, z: -40.8, yaw: 0 });

    // Cutaway, Zone & Directory Registration
    cutaways.push({
      minX: xL - 0.8,
      maxX: xR + 0.8,
      minZ: zN - 0.8,
      maxZ: zS + 0.8,
      cx: cx,
      cz: cz,
      roofGrp: roofGrp,
      wallN: wallNGrp,
      wallS: wallSGrp,
      wallE: wallEGrp,
      wallW: wallWGrp,
    });

    townZones.push(
      { minX: xL - 1.0, maxX: xR + 1.0, minZ: zN - 1.0, maxZ: zS + 1.5, label: 'Walmart Supercenter (Interior)' },
      { minX: xL - 1.5, maxX: xR + 1.5, minZ: -19.5, maxZ: -1.8, label: 'Walmart Curbside Pickup Parking Lot' }
    );

    const walmartDirSpot = {
      id: 'walmart_supercenter',
      title: 'Walmart Supercenter (Separate North-West Store)',
      floor: 0,
      category: 'town',
      shortcut: true,
      x: cx,
      y: yFloor,
      z: zS - 1.8,
      radius: 4.8,
      actions: [
        {
          id: 'visit_walmart_store',
          label: 'Walk Inside Walmart Main Entrance',
          hint: 'Explore Fresh Produce, Bakery, Grocery, Pharmacy, Electronics & Scan & Go',
          instant: true,
          onInstant: function (actCtx) {
            actCtx.playerCtrl.teleport(cx, zS - 1.8, 0, yFloor);
            actCtx.toast('Welcome inside Walmart Supercenter!');
          },
        },
      ],
    };
    registerSpot(walmartDirSpot);
    townDirectory.push(walmartDirSpot);

    function isExtraDrivable(x, z, r) {
      const m = typeof r === 'number' ? r : 0.4;
      // Walmart Front Parking Lot
      if (x >= xL - 1.0 + m && x <= xR + 1.0 - m && z >= -19.0 + m && z <= -1.4 - m) {
        return true;
      }
      // Walmart South entry driveway into z = 0 Blvd & East exit onto x = -250 Pkwy
      if (x >= cx - 4.5 + m && x <= cx + 4.5 - m && z >= -2.5 && z <= 1.2) return true;
      if (x >= xR - 0.5 && x <= -248.5 && z >= -13.5 + m && z <= -7.0 - m) return true;
      return false;
    }

    function detectZone(pos) {
      if (pos.x < xL - 1.5 || pos.x > xR + 1.5 || pos.z < zN - 1.0 || pos.z > -1.5) return null;
      if (pos.z > zS + 0.8) return 'Walmart Curbside Pickup Parking Lot';
      if (pos.x < -283.0 && pos.z < -34.5) return 'Walmart · Grocery & Frozen Coolers';
      if (pos.x < -283.0 && pos.z < -28.0) return 'Walmart · Fresh Produce & Bakery';
      if (pos.x < -283.0) return 'Walmart · Customer Service & MoneyCenter';
      if (pos.x > -266.5 && pos.z < -31.5) return 'Walmart · Apparel & Outdoor Gear';
      if (pos.x > -266.5) return 'Walmart · Pharmacy & Wellness';
      if (pos.z < -37.5) return 'Walmart · Electronics, 4K TVs & Toyland';
      if (pos.z > -27.0) return 'Walmart · Scan & Go / Checkout Lanes';
      return 'Walmart Supercenter · Yellow Rollback Action Alley';
    }

    return {
      isExtraDrivable: isExtraDrivable,
      detectZone: detectZone,
      dispose: function () {
        localMats.forEach(function (m) { m.dispose(); });
        localGeos.forEach(function (g) { g.dispose(); });
        localTex.forEach(function (t) { t.dispose(); });
      },
    };
  }

  window.CrownWalmart = {
    build: buildWalmartStore,
  };
})();
