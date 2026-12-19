/* Crown & Scandal 3D — Target Superstore (Standalone Enterable Store + Drive-Up Parking Lot) */
(function () {
  'use strict';

  function buildTargetStore(ctx) {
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
        g.fillStyle = bgHex || '#cc0000';
        g.fillRect(0, 0, w, h);
        g.strokeStyle = borderHex || '#ffffff';
        g.lineWidth = 6;
        g.strokeRect(6, 6, w - 12, h - 12);
        g.fillStyle = fgHex || '#ffffff';
        g.font = subtitle ? 'bold 42px sans-serif' : 'bold 52px sans-serif';
        g.textAlign = 'center';
        g.fillText(title, w * 0.5, subtitle ? 64 : 82);
        if (subtitle) {
          g.fillStyle = '#ffe6e6';
          g.font = '600 21px sans-serif';
          g.fillText(subtitle, w * 0.5, 102);
        }
      });
      return keepMat(new THREE.MeshStandardMaterial({
        map: tex,
        emissive: new THREE.Color(bgHex || '#cc0000'),
        emissiveMap: tex,
        emissiveIntensity: 0.42,
        roughness: 0.34,
      }));
    }

    // -----------------------------------------------------------
    // 1. TARGET ARCHITECTURAL COORDINATES & SIGNATURE PALETTE
    //    Located South of North Blvd (z=0), West of West Retail Pkwy (x=-250)
    //    Store Footprint: x in [-291.5 .. -257.5] (34m), z in [4.0 .. 24.0] (20m)
    //    Parking Lot:     x in [-292.5 .. -256.5], z in [24.0 .. 44.6]
    // -----------------------------------------------------------
    const cx = -274.5;
    const cz = 14.0;
    const w = 34.0;
    const d = 20.0;
    const xL = cx - w * 0.5;   // -291.5
    const xR = cx + w * 0.5;   // -257.5
    const zN = cz - d * 0.5;   // 4.0
    const zS = cz + d * 0.5;   // 24.0
    const yFloor = 0.14;
    const wallH = 4.6;

    const doorLeftX = -278.5;
    const doorRightX = -270.5;

    const targetRedMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xcc0000, roughness: 0.32, metalness: 0.08 }));
    const targetGlossRedMat = keepMat(new THREE.MeshStandardMaterial({
      color: 0xd90416,
      emissive: 0x6b0000,
      emissiveIntensity: 0.25,
      roughness: 0.24,
      metalness: 0.12,
    }));
    const targetDarkMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x262930, roughness: 0.45, metalness: 0.32 }));
    const facadeLightMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xf4f1eb, roughness: 0.68 }));
    const interiorWallMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xfaf7f2, roughness: 0.62 }));
    const chromeMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xd8dee6, roughness: 0.2, metalness: 0.88 }));
    const warmWoodMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xba8b57, roughness: 0.52 }));
    const darkWoodMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x4d3423, roughness: 0.55 }));
    const cafeGreenMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x0b5d3b, roughness: 0.42 }));
    const fridgeGlowMat = keepMat(new THREE.MeshStandardMaterial({
      color: 0xe6f8ff,
      emissive: 0x99dcff,
      emissiveIntensity: 0.42,
      roughness: 0.18,
    }));
    const screenGlowMat = keepMat(new THREE.MeshBasicMaterial({ color: 0x6ce5ff }));
    const bullseyeRingGlass = keepMat(new THREE.MeshPhysicalMaterial({
      color: 0xdcf1ff,
      roughness: 0.08,
      metalness: 0.05,
      transparent: true,
      opacity: 0.32,
    }));

    const floorTex = makeTexture(256, 256, function (g, pw, ph) {
      g.fillStyle = '#f2efe9';
      g.fillRect(0, 0, pw, ph);
      const specks = ['#d6cfc4', '#b8b0a4', '#df9b9b', '#e6e0d6'];
      for (let i = 0; i < 120; i++) {
        g.fillStyle = specks[i % specks.length];
        g.fillRect((i * 41 + 11) % pw, (i * 73 + 17) % ph, 3, 3);
      }
      g.strokeStyle = 'rgba(190, 182, 170, 0.28)';
      g.lineWidth = 2;
      g.strokeRect(1, 1, pw - 2, ph - 2);
    }, 10, 6);
    const terrazzoFloorMat = keepMat(new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.32, metalness: 0.04 }));

    const brickTex = makeTexture(256, 256, function (g, pw, ph) {
      g.fillStyle = '#e8dfd4';
      g.fillRect(0, 0, pw, ph);
      g.strokeStyle = 'rgba(180, 165, 148, 0.45)';
      g.lineWidth = 2;
      for (let row = 0; row < 8; row++) {
        const yy = row * 32;
        g.beginPath(); g.moveTo(0, yy); g.lineTo(pw, yy); g.stroke();
        const off = (row % 2) * 32;
        for (let col = 0; col < 5; col++) {
          const xx = (col * 64 + off) % pw;
          g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx, yy + 32); g.stroke();
        }
      }
    }, 8, 2);
    const targetBrickMat = keepMat(new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.76 }));

    const marqueeTex = makeTexture(768, 160, function (g, pw, ph) {
      g.fillStyle = '#cc0000';
      g.fillRect(0, 0, pw, ph);
      g.fillStyle = '#ffffff';
      g.fillRect(0, ph - 16, pw, 16);
      // Crisp Bullseye left of wordmark
      g.beginPath(); g.arc(125, 74, 48, 0, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill();
      g.beginPath(); g.arc(125, 74, 33, 0, Math.PI * 2); g.fillStyle = '#cc0000'; g.fill();
      g.beginPath(); g.arc(125, 74, 17, 0, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill();
      g.fillStyle = '#ffffff';
      g.font = '900 76px sans-serif';
      g.textAlign = 'left';
      g.fillText('TARGET', 202, 100);
    });
    const marqueeMat = keepMat(new THREE.MeshStandardMaterial({
      map: marqueeTex,
      emissive: 0xcc0000,
      emissiveMap: marqueeTex,
      emissiveIntensity: 0.48,
      roughness: 0.28,
    }));

    const driveUpTex = makeTexture(256, 256, function (g, pw, ph) {
      g.fillStyle = '#cc0000';
      g.fillRect(0, 0, pw, ph);
      g.strokeStyle = '#ffffff';
      g.lineWidth = 10;
      g.strokeRect(10, 10, pw - 20, ph - 20);
      g.fillStyle = '#ffffff';
      g.font = '900 38px sans-serif';
      g.textAlign = 'center';
      g.fillText('DRIVE UP', pw * 0.5, 96);
      g.font = 'bold 48px sans-serif';
      g.fillText('ORDER', pw * 0.5, 162);
      g.font = 'bold 34px sans-serif';
      g.fillText('PICKUP', pw * 0.5, 212);
    });
    const driveUpSignMat = keepMat(new THREE.MeshStandardMaterial({
      map: driveUpTex,
      emissive: 0x770000,
      emissiveMap: driveUpTex,
      emissiveIntensity: 0.32,
      roughness: 0.3,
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
    // 2. DEDICATED TARGET PARKING LOT, SIDEWALKS, DRIVE-UP BAYS & BULLSEYE BOLLARDS
    // -----------------------------------------------------------
    // Concrete sidewalk aprons wrapping Storefront + West/North perimeter
    addPart(storeGroup, kit.g.box1, sidewalkMat, w + 4.0, 0.12, 3.8, cx, 0.06, zS + 1.4); // Front Promenade (z = 24..27.3)
    addPart(storeGroup, kit.g.box1, sidewalkMat, w + 3.2, 0.08, d + 2.8, cx, 0.04, cz);
    // Parking Asphalt Field (z = 27.2 .. 44.8, x = -293.0 .. -255.0)
    const lotSurf = addPart(storeGroup, kit.g.box1, asphaltMat, 38.0, 0.06, 17.6, cx, 0.03, 36.0);
    lotSurf.receiveShadow = true;
    // Entry driveways connecting Target parking lot South into z = 48.0 Blvd & East into x = -250.0 Pkwy
    addPart(storeGroup, kit.g.box1, asphaltMat, 8.0, 0.06, 3.4, cx, 0.03, 45.6);
    addPart(storeGroup, kit.g.box1, asphaltMat, 5.2, 0.06, 6.4, -253.5, 0.03, 36.0);

    // White parking bay stripes + Red Drive-Up accent stripes + Zebra Crosswalk
    const stripeDummy = new THREE.Object3D();
    const stripeSpecs = [];
    // Left & Right rows of parking bays along South edge (facing North) and Center aisle (z = 30.8 & z = 41.2)
    for (let sx = -290.5; sx <= -258.5; sx += 3.2) {
      stripeSpecs.push([sx, 29.8, 0.16, 4.4]);
      stripeSpecs.push([sx, 41.8, 0.16, 4.4]);
    }
    stripeSpecs.push([-274.5, 27.6, 33.5, 0.18]);
    stripeSpecs.push([-274.5, 44.0, 33.5, 0.18]);
    // Zebra Pedestrian Crosswalk leading to both Front Doors
    [doorLeftX, doorRightX].forEach(function (dxDoor) {
      for (let zb = -1.2; zb <= 1.2; zb += 0.6) {
        stripeSpecs.push([dxDoor + zb, 28.4, 0.34, 2.2]);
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

    // Iconic Red Target Concrete Bollard Spheres along the front entry sidewalk (z = 25.4)
    const bollardXs = [-286.0, -282.5, -280.6, -276.4, -274.5, -272.6, -268.4, -266.5, -263.0];
    const bollardInst = new THREE.InstancedMesh(keepGeo(new THREE.SphereGeometry(0.46, 14, 10)), targetGlossRedMat, bollardXs.length);
    bollardXs.forEach(function (bx, i) {
      stripeDummy.position.set(bx, 0.56, zS + 1.55);
      stripeDummy.rotation.set(0, 0, 0);
      stripeDummy.scale.set(1, 1, 1);
      stripeDummy.updateMatrix();
      bollardInst.setMatrixAt(i, stripeDummy.matrix);
      addCircle(sharedColliders, bx, zS + 1.55, 0.52);
    });
    bollardInst.computeBoundingSphere();
    storeGroup.add(bollardInst);
    tagInteractable(bollardInst, 'target_superstore');

    // 3 Target "DRIVE UP" Reserved Sign Posts in front East bays
    [-265.2, -262.0, -258.8].forEach(function (dxBay) {
      const postGrp = new THREE.Group();
      postGrp.position.set(dxBay, 0.06, 27.6);
      addPart(postGrp, kit.g.cyl1, chromeMat, 0.06, 2.35, 0.06, 0, 1.18, 0);
      addPart(postGrp, kit.g.box1, driveUpSignMat, 0.82, 0.92, 0.08, 0, 2.15, 0.04);
      addPart(postGrp, kit.g.box1, targetRedMat, 2.4, 0.02, 0.35, 0, 0.015, 1.5);
      storeGroup.add(postGrp);
      addCircle(sharedColliders, dxBay, 27.6, 0.25);
      tagInteractable(postGrp, 'target_drive_up');
    });
    registerSpot({
      id: 'target_drive_up',
      title: 'Target Drive-Up & Curbside Pickup Bays',
      floor: 0,
      category: 'town',
      x: -262.0,
      y: 0.06,
      z: 27.6,
      radius: 4.5,
      actions: [
        {
          id: 'target_driveup_collect',
          label: 'Pick Up Target Drive-Up Order Bag (₡22)',
          hint: 'Carry packed red Target bags right to your car or home (+20 Fun, +12 Poise)',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping && actCtx.shopping.awardStoreBag('target', 'Target Drive-Up Curbside Order', 22, 'mixed', actCtx)) {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 20, composure: 12 });
              actCtx.toast('Picked up your packed red Target Drive-Up bag!');
            }
          },
        },
        {
          id: 'target_driveup_enter',
          label: 'Walk Inside Target Main Entrance',
          hint: 'Step inside Target to push a trolley or browse the aisles',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.playerCtrl) actCtx.playerCtrl.teleport(cx, zS - 1.8, Math.PI, yFloor);
            actCtx.toast('Entered Target Superstore!');
          },
        },
      ],
    });

    // Red Parking Lot Cart Corral + Realistic Wireframe Target Carts (x = -268.5, z = 36.2)
    const corralGrp = new THREE.Group();
    corralGrp.position.set(-268.5, 0.06, 36.2);
    [-0.95, 0.95].forEach(function (ox) {
      addPart(corralGrp, kit.g.box1, targetRedMat, 0.08, 0.95, 3.8, ox, 0.48, 0);
      addPart(corralGrp, kit.g.box1, chromeMat, 0.11, 0.08, 3.84, ox, 0.96, 0);
    });
    addPart(corralGrp, kit.g.box1, targetRedMat, 1.9, 1.0, 0.1, 0, 2.1, -1.8);
    for (let ci = 0; ci < 3; ci++) {
      const czOff = -1.1 + ci * 0.88;
      const extCart = kit.buildShoppingCart({ accentColor: 0xcc0000, filled: ci === 0, scale: 0.92 });
      extCart.position.set(0, 0, czOff);
      corralGrp.add(extCart);
    }
    storeGroup.add(corralGrp);
    tagInteractable(corralGrp, 'target_cart_bay');
    addBox(sharedColliders, -268.5, 36.2, 2.05, 3.9);

    // Decorative Street Planters flanking front doors
    [-282.8, -266.2].forEach(function (px) {
      const plGrp = new THREE.Group();
      plGrp.position.set(px, 0, zS + 0.9);
      addPart(plGrp, kit.g.cushion, ivoryMat, 1.4, 0.55, 1.4, 0, 0.34, 0);
      addPart(plGrp, kit.g.sphere1, boxwoodMat, 0.58, 0.68, 0.58, 0, 0.88, 0);
      storeGroup.add(plGrp);
      tagInteractable(plGrp, 'target_superstore');
      addCircle(sharedColliders, px, zS + 0.9, 0.78);
    });

    // Two Drivable Parked Cars in Target Parking Lot
    registerDrivableCar({
      id: 'target_customer_sedan',
      title: 'Target Crimson Compact Sedan',
      x: -284.2,
      z: 30.2,
      yaw: 0,
      paintHex: 0xcc1d2c,
      isSuv: false,
    });
    registerDrivableCar({
      id: 'target_driveup_suv',
      title: 'Target Pearl Family SUV',
      x: -262.0,
      z: 41.6,
      yaw: Math.PI,
      paintHex: 0xf4f1eb,
      isSuv: true,
    });

    // -----------------------------------------------------------
    // 3. SUPERSTORE SHELL, TWIN VESTIBULES & CUTAWAY ROOF
    // -----------------------------------------------------------
    const slab = addPart(storeGroup, kit.g.box1, terrazzoFloorMat, w, 0.18, d, cx, 0.05, cz);
    slab.receiveShadow = true;
    walkableFloors.push({ minX: xL, maxX: xR, minZ: zN, maxZ: zS, y: yFloor });

    // Exterior Walls (South wall pierced by Twin Wide Automatic Glass Doors!)
    addWallX(wallNGrp, sharedColliders, yFloor, wallH, zN, xL, xR, null, 0, 0.34, targetBrickMat);
    addWallZ(wallWGrp, sharedColliders, yFloor, wallH, xL, zN, zS, null, 0, 0.34, targetBrickMat);
    addWallZ(wallEGrp, sharedColliders, yFloor, wallH, xR, zN, zS, null, 0, 0.34, targetBrickMat);

    // South Front Elevation: Left segment | Left Door (3.2m) | Center Brick Column | Right Door (3.2m) | Right segment
    if (typeof buildPiercedWallX === 'function') {
      buildPiercedWallX(wallSGrp, sharedColliders, yFloor, wallH, zS, xL, cx, {
        wallMat: targetBrickMat,
        glassMat: glassMat,
        frameMat: targetDarkMat,
        thickness: 0.32,
        doorCenter: doorLeftX,
        doorWidth: 3.2,
      });
      buildPiercedWallX(wallSGrp, sharedColliders, yFloor, wallH, zS, cx, xR, {
        wallMat: targetBrickMat,
        glassMat: glassMat,
        frameMat: targetDarkMat,
        thickness: 0.32,
        doorCenter: doorRightX,
        doorWidth: 3.2,
      });
    } else {
      addWallX(wallSGrp, sharedColliders, yFloor, wallH, zS, xL, cx, doorLeftX, 3.2, 0.32, targetBrickMat);
      addWallX(wallSGrp, sharedColliders, yFloor, wallH, zS, cx, xR, doorRightX, 3.2, 0.32, targetBrickMat);
    }

    // Twin Glass Entrance Canopy Overhangs + Red Trim
    [doorLeftX, doorRightX].forEach(function (dxDoor) {
      addPart(wallSGrp, kit.g.box1, targetDarkMat, 4.4, 0.16, 1.8, dxDoor, 3.35, zS + 0.9);
      addPart(wallSGrp, kit.g.box1, targetGlossRedMat, 4.5, 0.22, 0.14, dxDoor, 3.45, zS + 1.78);
      // Open Glass Vestibule Side Fins
      addPart(wallSGrp, kit.g.box1, targetDarkMat, 0.08, 3.2, 0.08, dxDoor - 1.62, 1.68, zS + 0.05);
      addPart(wallSGrp, kit.g.box1, targetDarkMat, 0.08, 3.2, 0.08, dxDoor + 1.62, 1.68, zS + 0.05);
    });

    // Cutaway Flat Superstore Roof + Iconic Red Target Parapet & Giant 3D Bullseye Medallion
    addPart(roofGrp, kit.g.box1, facadeLightMat, w + 0.6, 0.36, d + 0.6, cx, yFloor + wallH + 0.18, cz);
    addPart(roofGrp, kit.g.box1, targetGlossRedMat, w + 0.8, 0.95, 0.34, cx, yFloor + wallH + 0.62, zS + 0.14);
    addPart(roofGrp, kit.g.box1, marqueeMat, 14.0, 1.65, 0.26, cx, yFloor + wallH + 1.25, zS + 0.26);

    // 3D Sculpted Giant Target Bullseye Crest centered above roof parapet
    const bullGrp = new THREE.Group();
    bullGrp.position.set(cx, yFloor + wallH + 3.05, zS + 0.32);
    const outerRing = new THREE.Mesh(keepGeo(new THREE.TorusGeometry(1.15, 0.24, 14, 32)), targetGlossRedMat);
    const innerRing = new THREE.Mesh(keepGeo(new THREE.TorusGeometry(0.68, 0.18, 12, 28)), facadeLightMat);
    const coreDot = new THREE.Mesh(keepGeo(new THREE.SphereGeometry(0.36, 16, 12)), targetGlossRedMat);
    bullGrp.add(outerRing, innerRing, coreDot);
    roofGrp.add(bullGrp);
    tagInteractable(bullGrp, 'target_superstore');

    // -----------------------------------------------------------
    // 4. REALISTIC TARGET MULTI-DEPARTMENT INTERIOR
    // -----------------------------------------------------------
    function makeDeptBanner(txt, sub, x, z, rotY, spotId) {
      const m = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(3.8, 0.82, 0.12)), makeSignMat(txt, sub, '#cc0000', '#ffffff', '#ffffff'));
      m.position.set(x, yFloor + 3.15, z);
      if (rotY) m.rotation.y = rotY;
      storeGroup.add(m);
      if (spotId) tagInteractable(m, spotId);
    }

    // Build reusable Retail Gondola / Product Shelf Row with realistic sculpted products
    function buildGondola(gx, gz, lenZ, hueArr, spotId, productKinds) {
      const g = new THREE.Group();
      g.position.set(gx, yFloor, gz);
      addPart(g, kit.g.box1, targetDarkMat, 1.0, 0.14, lenZ, 0, 0.07, 0);
      addPart(g, kit.g.box1, interiorWallMat, 0.08, 1.85, lenZ - 0.1, 0, 0.98, 0);
      addPart(g, kit.g.box1, targetRedMat, 1.04, 0.14, lenZ, 0, 1.95, 0);
      const kinds = productKinds && productKinds.length ? productKinds : ['carton', 'bottle', 'jar', 'mug'];
      [0.48, 0.94, 1.40].forEach(function (sy, sIdx) {
        addPart(g, kit.g.box1, ivoryMat, 0.96, 0.05, lenZ - 0.08, 0, sy, 0);
        // Stocked sculpted retail products on both sides of gondola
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
      addBox(sharedColliders, gx, gz, 1.08, lenZ + 0.1);
      return g;
    }

    // 4A. Vestibule Red Cart Rack & Guest Services / Order Pickup Counter (-286.0, 21.6)
    const cartBay = new THREE.Group();
    cartBay.position.set(-283.0, yFloor, 22.3);
    for (let ci = 0; ci < 3; ci++) {
      const cxOff = -1.1 + ci * 1.1;
      const inCart = kit.buildShoppingCart({ accentColor: 0xcc0000, filled: ci === 2, scale: 0.96 });
      inCart.position.set(cxOff, 0, 0);
      inCart.rotation.y = Math.PI;
      cartBay.add(inCart);
    }
    storeGroup.add(cartBay);
    tagInteractable(cartBay, 'target_cart_bay');
    addBox(sharedColliders, -283.0, 22.3, 3.2, 0.9);
    registerSpot({
      id: 'target_cart_bay',
      title: 'Target Red Shopping Basket & Cart Bay',
      floor: 0,
      category: 'town',
      x: -283.0, y: yFloor, z: 22.3,
      radius: 4.0,
      actions: [
        {
          id: 'target_grab_cart_trolley',
          label: 'Push Red Target Shopping Trolley (Wheel Cart Around Store)',
          hint: 'Wheel a rolling Target trolley down aisles, load up to 20 items, then pay at Checkout!',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) {
              actCtx.shopping.pickCart('target', actCtx);
            } else {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 12, composure: 6 });
              actCtx.toast('Wheeling a shiny red Target shopping trolley — ready for a Bullseye haul!');
            }
          },
        },
        {
          id: 'target_grab_cart',
          label: 'Pick Up Red Target Handheld Basket',
          hint: 'Carry basket on your arm, tap shelves to fill it, then pay at Checkout!',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) {
              actCtx.shopping.pickBasket('target', actCtx);
            } else {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 12, composure: 6 });
              actCtx.toast('Grabbed a shiny red Target shopping basket — ready for a Bullseye haul!');
            }
          },
        },
      ],
    });

    const pickupCounter = kit.buildCashierCounter('target_guest_service', '#cc0000', 'ORDER PICKUP');
    pickupCounter.position.set(-287.2, yFloor, 20.6);
    [-0.78, 0.82].forEach(function (bxO, bi) {
      const bag = kit.buildShoppingBag({ color: '#cc0000', cuffColor: '#ffffff', accentColor: '#ffffff', label: 'TARGET', hasTissue: true, scale: 1.15 });
      bag.position.set(bxO, 0.99, bi === 0 ? 0.12 : -0.08);
      pickupCounter.add(bag);
    });
    storeGroup.add(pickupCounter);
    tagInteractable(pickupCounter, 'target_guest_service');
    addBox(sharedColliders, -287.2, 20.6, 2.8, 0.95);
    registerSpot({
      id: 'target_guest_service',
      title: 'Target Guest Services & Order Pickup',
      floor: 0,
      category: 'town',
      shortcut: true,
      x: -287.2, y: yFloor, z: 20.6,
      radius: 4.0,
      actions: [
        {
          id: 'target_pickup_order',
          label: 'Pick Up RedCard Mobile Drive-Up Target Bag (₡22)',
          hint: 'Carry real red Target shopping bag in hand (+20 Fun & +12 Poise)',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping && actCtx.shopping.awardStoreBag('target', 'Target Drive-Up Curbside Order', 22, 'mixed', actCtx)) {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 20, composure: 12 });
              actCtx.toast('Picked up your packed red Target shopping bag!');
            }
          },
        },
        {
          id: 'target_apply_redcard',
          label: 'Earn Target Circle 5% Cashback (+₡35)',
          hint: 'Collect daily Target Circle Rewards bonus',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.game) actCtx.game.money = (actCtx.game.money || 0) + 35;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 12, composure: 8 });
            actCtx.toast('Collected +₡35 Crowns Target Circle cashback!');
          },
        },
      ],
    });

    // 4B. Bullseye's Playground (Dollar Spot) inside Right Front Entrance (-266.2, 20.2)
    makeDeptBanner("BULLSEYE'S", 'DOLLAR SPOT · $1-$5', -266.2, 20.2, 0, 'target_dollar_spot');
    [-267.8, -264.6].forEach(function (bx, bi) {
      const binTbl = new THREE.Group();
      binTbl.position.set(bx, yFloor, 20.2);
      addPart(binTbl, kit.g.cushion, warmWoodMat, 2.2, 0.78, 1.3, 0, 0.39, 0);
      addPart(binTbl, kit.g.cushion, targetGlossRedMat, 2.26, 0.14, 1.36, 0, 0.78, 0);
      const binColors = [0xf7a8b8, 0x99d9ea, 0xffd966, 0xa8e6cf];
      const spotKinds = ['mug', 'plush', 'jar', 'carton'];
      for (let k = 0; k < 4; k++) {
        const item = kit.buildRetailProduct(spotKinds[(k + bi) % spotKinds.length], {
          color: binColors[(k + bi) % 4],
          scale: 1.28,
        });
        item.position.set(-0.72 + k * 0.48, 0.85, (k % 2 === 0 ? 0.14 : -0.14));
        binTbl.add(item);
      }
      storeGroup.add(binTbl);
      tagInteractable(binTbl, 'target_dollar_spot');
      addBox(sharedColliders, bx, 20.2, 2.3, 1.4);
    });
    registerSpot({
      id: 'target_dollar_spot',
      title: "Bullseye's Playground (Dollar Spot)",
      floor: 0,
      category: 'town',
      x: -266.2, y: yFloor, z: 20.2,
      radius: 4.0,
      actions: [
        {
          id: 'target_basket_mug',
          label: 'Put Pastel Ceramic Mug in Basket (₡5)',
          hint: 'Adds to your Target basket · Pay at Checkout',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('target', { id: 'dollar_mug', name: 'Pastel Bullseye Ceramic Mug', price: 5, category: 'home', nutrition: 8 }, actCtx);
          },
        },
        {
          id: 'target_basket_planner',
          label: 'Put Gold Planner & Mini Plush in Basket (₡7)',
          hint: 'Adds cute stationery & plushie to basket · Pay at Checkout',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('target', { id: 'dollar_plush', name: 'Gold Planner & Mini Plush', price: 7, category: 'gifts', nutrition: 8 }, actCtx);
          },
        },
      ],
    });

    // 4C. Starbucks / Target Café Express Counter & Red Seating Tables (-287.6, 15.8)
    makeDeptBanner('STARBUCKS CAFÉ', 'ESPRESSO · MATCHA · POPCORN', -287.6, 15.8, Math.PI * 0.5, 'target_cafe');
    const cafeBar = new THREE.Group();
    cafeBar.position.set(-289.2, yFloor, 15.8);
    addPart(cafeBar, kit.g.cushion, darkWoodMat, 1.35, 1.02, 4.2, 0, 0.51, 0);
    addPart(cafeBar, kit.g.cushion, ivoryMat, 1.44, 0.08, 4.3, 0, 1.04, 0);
    addPart(cafeBar, kit.g.box1, cafeGreenMat, 0.14, 0.92, 3.8, -0.68, 2.15, 0);
    // Espresso Machine + Steamer Wands + Glass Pastry Vitrine with Golden Croissants + Cups
    addPart(cafeBar, kit.g.cushion, chromeMat, 0.52, 0.48, 0.72, -0.1, 1.32, -1.1);
    addPart(cafeBar, kit.g.cyl1, targetDarkMat, 0.08, 0.18, 0.08, 0.18, 1.24, -1.24);
    addPart(cafeBar, kit.g.cyl1, targetDarkMat, 0.08, 0.18, 0.08, 0.18, 1.24, -0.96);
    addPart(cafeBar, kit.g.box1, bullseyeRingGlass, 0.65, 0.55, 1.25, 0.25, 1.35, 0.85);
    const pastryMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xd99b43, roughness: 0.56 }));
    for (let ci = -0.35; ci <= 0.35; ci += 0.35) {
      addPart(cafeBar, kit.g.croissant, pastryMat, 0.95, 0.95, 0.95, 0.25, 1.15, 0.85 + ci, 0, 0.4, 0);
    }
    const cupDrink = kit.buildRetailProduct('cup', { color: 0xf472b6, scale: 1.1 });
    cupDrink.position.set(0.32, 1.08, -0.2);
    cafeBar.add(cupDrink);
    storeGroup.add(cafeBar);
    tagInteractable(cafeBar, 'target_cafe');
    addBox(sharedColliders, -289.2, 15.8, 1.5, 4.4);

    // 2 Target Red Bistro Tables beside Café (-285.6, 14.5 & 17.1)
    [14.5, 17.1].forEach(function (tz, ti) {
      const tbl = new THREE.Group();
      tbl.position.set(-285.6, yFloor, tz);
      addPart(tbl, kit.g.cyl1, targetGlossRedMat, 0.62, 0.06, 0.62, 0, 0.76, 0);
      addPart(tbl, kit.g.cyl1, chromeMat, 0.08, 0.74, 0.08, 0, 0.37, 0);
      const bistroDrink = kit.buildRetailProduct(ti === 0 ? 'cup' : 'mug', { color: ti === 0 ? 0xf472b6 : 0x0b5d3b, scale: 1.08 });
      bistroDrink.position.set(0.08, 0.79, -0.06);
      tbl.add(bistroDrink);
      [-0.78, 0.78].forEach(function (cxO) {
        addPart(tbl, kit.g.cushion, targetRedMat, 0.42, 0.08, 0.42, cxO, 0.44, 0);
        addPart(tbl, kit.g.cyl1, chromeMat, 0.06, 0.42, 0.06, cxO, 0.21, 0);
        addPart(tbl, kit.g.cushion, targetRedMat, 0.08, 0.44, 0.40, cxO + (cxO < 0 ? -0.18 : 0.18), 0.68, 0);
      });
      storeGroup.add(tbl);
      tagInteractable(tbl, 'target_cafe');
      addBox(sharedColliders, -285.6, tz, 1.9, 1.0);
    });
    registerSpot({
      id: 'target_cafe',
      title: 'Target Starbucks Café & Espresso Bar',
      floor: 0,
      category: 'town',
      x: -286.6, y: yFloor, z: 15.8,
      radius: 4.2,
      actions: [
        {
          id: 'target_order_pink_drink',
          label: 'Order Iced Pink Berry Refresher & Cake Pop (₡9)',
          hint: 'Carry iced cup around Target while you shop (+22 Food, +14 Fun)',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood) {
              actCtx.orderFood({
                id: 'target_pink_refresher',
                name: 'Iced Pink Berry Refresher',
                cost: 9,
                nutrition: 22,
                fun: 14,
                drinkHex: 0xf472b6,
                mode: 'drink',
              }, actCtx);
            }
          },
        },
        {
          id: 'target_cafe_sit',
          label: 'Sit at Target Café Table & Sip Latte',
          hint: '+16 Energy/s & +14 Fun/s',
          pose: 'drink_sip',
          anchor: {
            x: -286.38, y: yFloor, z: 14.5, yaw: Math.PI * 0.5, rigOffsetY: -0.45,
            floorY: yFloor, exitX: -284.4, exitZ: 14.5, exitYaw: 0,
          },
          rates: { energy: 16, fun: 14, hunger: 10 },
          statusText: 'Relaxing at Target Café with a freshly brewed iced drink...',
        },
      ],
    });

    // 4D. Ulta Beauty at Target Boutique (-262.0, 14.8)
    makeDeptBanner('BEAUTY & SKINCARE', 'ULTA BEAUTY AT TARGET', -261.8, 15.4, -Math.PI * 0.5, 'target_beauty');
    const beautyBar = new THREE.Group();
    beautyBar.position.set(-261.8, yFloor, 15.2);
    addPart(beautyBar, kit.g.cushion, ivoryMat, 1.15, 0.96, 4.4, 0, 0.48, 0);
    addPart(beautyBar, kit.g.cushion, keepMat(new THREE.MeshStandardMaterial({ color: 0xf3a0b8, roughness: 0.35 })), 1.2, 0.1, 4.45, 0, 0.98, 0);
    const beautyFlaconCols = [0xf472b6, 0xe11d48, 0xd97706, 0xa855f7, 0xfbbf24];
    for (let bi = -1.6, bIdx = 0; bi <= 1.65; bi += 0.8, bIdx++) {
      addPart(beautyBar, kit.g.box1, chromeMat, 0.08, 0.62, 0.44, 0, 1.32, bi);
      addPart(beautyBar, kit.g.box1, bullseyeRingGlass, 0.10, 0.54, 0.36, -0.02, 1.32, bi);
      const fl = kit.buildPerfumeFlacon({
        kind: bIdx % 2 === 0 ? 'perfume' : 'pump',
        color: beautyFlaconCols[bIdx % beautyFlaconCols.length],
        crystalCap: bIdx % 2 === 0,
        scale: 1.15,
      });
      fl.position.set(-0.32, 1.03, bi);
      fl.rotation.y = -Math.PI * 0.5;
      beautyBar.add(fl);
    }
    storeGroup.add(beautyBar);
    tagInteractable(beautyBar, 'target_beauty');
    addBox(sharedColliders, -261.8, 15.2, 1.3, 4.6);
    registerSpot({
      id: 'target_beauty',
      title: 'Ulta Beauty at Target Boutique',
      floor: 0,
      category: 'town',
      x: -261.8, y: yFloor, z: 15.2,
      radius: 4.2,
      actions: [
        {
          id: 'target_basket_serum',
          label: 'Put Luxury Rose Serum & Gloss in Basket / Trolley (₡22)',
          hint: 'Add Ulta Beauty skincare & lip gloss · Pay at Checkout',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('target', { id: 'ulta_serum', name: 'Ulta Rose Serum & Lip Gloss', price: 22, category: 'beauty', nutrition: 10 }, actCtx);
          },
        },
        {
          id: 'target_basket_perfume',
          label: 'Put Vanilla Bloom Eau de Parfum in Basket / Trolley (₡28)',
          hint: 'Add signature crystal flacon perfume · Pay at Checkout',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('target', { id: 'ulta_perfume', name: 'Vanilla Bloom Perfume', price: 28, category: 'beauty', nutrition: 8 }, actCtx);
          },
        },
        {
          id: 'target_basket_palette',
          label: 'Put Shimmer Blush & Silk Brush Set in Basket / Trolley (₡19)',
          hint: 'Add cosmetics palette to your cart · Pay at Checkout',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('target', { id: 'ulta_palette', name: 'Ulta Shimmer Palette & Brushes', price: 19, category: 'beauty', nutrition: 8 }, actCtx);
          },
        },
        {
          id: 'target_sample_beauty',
          label: 'Sample Free Fragrance & Skincare Testers',
          hint: '+18 Poise, +14 Fun & +12 Hygiene at Tester Bar',
          instant: true,
          onInstant: function (actCtx) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 18, fun: 14, hygiene: 12 });
            actCtx.toast('Tried complimentary Ulta Beauty mist & lip gloss! (+18 Poise)');
          },
        },
      ],
    });

    // 4E. Apparel & Fashion ("A New Day" / "Goodfellow") (-262.8, 8.2)
    makeDeptBanner('APPAREL & STYLE', 'A NEW DAY · GOODFELLOW', -263.5, 8.2, -Math.PI * 0.5, 'target_apparel');
    [-265.2, -261.2].forEach(function (rx, ri) {
      const rack = new THREE.Group();
      rack.position.set(rx, yFloor, 8.2);
      addPart(rack, kit.g.box1, targetDarkMat, 0.7, 0.08, 3.6, 0, 0.04, 0);
      addPart(rack, kit.g.cyl1, chromeMat, 0.04, 1.55, 0.04, 0, 0.78, -1.65);
      addPart(rack, kit.g.cyl1, chromeMat, 0.04, 1.55, 0.04, 0, 0.78, 1.65);
      addPart(rack, kit.g.cyl1, chromeMat, 0.04, 3.4, 0.04, 0, 1.54, 0, Math.PI * 0.5, 0, 0);
      const clothPalette = [0xd64161, 0x3b6998, 0xe8b86d, 0x4b7f52, 0xf2e8df];
      for (let hi = -1.2, gi = 0; hi <= 1.25; hi += 0.42, gi++) {
        const garment = kit.buildGarmentHanger({
          kind: (gi + ri) % 2 === 0 ? 'dress' : 'coat',
          color: clothPalette[(gi + ri) % clothPalette.length],
          scale: 1.32,
        });
        garment.position.set(0, 0.96, hi);
        garment.rotation.y = Math.PI * 0.5;
        rack.add(garment);
      }
      storeGroup.add(rack);
      tagInteractable(rack, 'target_apparel');
      addBox(sharedColliders, rx, 8.2, 0.85, 3.8);
    });
    // Fashion Accessory Display Table (Sculpted Handbags, Sneakers & Folded Sweaters)
    const targetAccTbl = new THREE.Group();
    targetAccTbl.position.set(-263.2, yFloor, 11.4);
    addPart(targetAccTbl, kit.g.cushion, warmWoodMat, 1.5, 0.74, 1.1, 0, 0.37, 0);
    const tBag = kit.buildDesignerHandbag({ style: 'tote', color: 0xcc0000, scale: 1.22 });
    tBag.position.set(-0.42, 0.74, 0.15);
    const tSneak = kit.buildSneaker({ upperColor: 0xcc0000, soleColor: 0xffffff, scale: 1.25 });
    tSneak.position.set(0.42, 0.74, 0.18);
    const tFold = kit.buildFoldedGarmentStack({ colors: [0xd64161, 0xf4eadb, 0x3b6998], scale: 1.1 });
    tFold.position.set(0.02, 0.74, -0.22);
    targetAccTbl.add(tBag, tSneak, tFold);
    storeGroup.add(targetAccTbl);
    tagInteractable(targetAccTbl, 'target_apparel');
    addBox(sharedColliders, -263.2, 11.4, 1.6, 1.2);
    registerSpot({
      id: 'target_apparel',
      title: 'Target Fashion & Apparel Hall',
      floor: 0,
      category: 'town',
      x: -263.2, y: yFloor, z: 8.2,
      radius: 4.5,
      actions: [
        {
          id: 'target_basket_knitwear',
          label: 'Put A New Day Knitwear & Tote Bag in Basket (₡34)',
          hint: 'Add designer tote & weekend knitwear to basket · Pay at Checkout',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('target', { id: 'target_knit_tote', name: 'A New Day Knitwear & Tote', price: 34, category: 'fashion', nutrition: 10 }, actCtx);
          },
        },
        {
          id: 'target_open_wardrobe',
          label: 'Try On Target Capsule Outfits & Wardrobe',
          hint: 'Change outfits freely inside Target Fashion Hall',
          instant: true,
          onInstant: function () {
            if (window.CrownCommands && typeof window.CrownCommands.openWardrobe === 'function') {
              window.CrownCommands.openWardrobe();
            } else if (window.CrownUI && typeof window.CrownUI.openDrawer === 'function') {
              window.CrownUI.openDrawer('wardrobe');
            }
          },
        },
        {
          id: 'target_shop_tote',
          label: 'Pick Up Folded Denim & White Sneakers to Basket (₡38)',
          hint: 'Add denim & Target sneakers to your basket · Pay at Checkout',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('target', { id: 'target_denim_sneak', name: 'Folded Denim & Court Sneakers', price: 38, category: 'fashion', nutrition: 10 }, actCtx);
          },
        },
      ],
    });

    // 4F. Electronics & Gaming Wall (-274.5, 5.2) + Home Goods Gondolas (-274.5, 11.4)
    makeDeptBanner('TECH & GAMING', '4K TVS · CONSOLES · AUDIO', -274.5, 5.0, 0, 'target_electronics');
    const tvWall = new THREE.Group();
    tvWall.position.set(-274.5, yFloor, 4.7);
    addPart(tvWall, kit.g.box1, targetDarkMat, 8.6, 2.55, 0.42, 0, 1.28, 0);
    [-2.8, 0, 2.8].forEach(function (tx) {
      addPart(tvWall, kit.g.box1, screenGlowMat, 2.1, 1.22, 0.06, tx, 1.68, 0.24);
    });
    storeGroup.add(tvWall);
    tagInteractable(tvWall, 'target_electronics');
    addBox(sharedColliders, -274.5, 4.7, 8.8, 0.65);

    const techDemoTbl = new THREE.Group();
    techDemoTbl.position.set(-274.5, yFloor, 6.2);
    addPart(techDemoTbl, kit.g.cushion, ivoryMat, 4.4, 0.84, 0.95, 0, 0.42, 0);
    addPart(techDemoTbl, kit.g.box1, targetGlossRedMat, 4.44, 0.08, 0.98, 0, 0.84, 0);
    [-1.4, 0, 1.4].forEach(function (tx, ti) {
      const kind = ti === 0 ? 'laptop' : (ti === 1 ? 'gamepad' : 'headphones');
      const prod = kit.buildRetailProduct(kind, { color: ti === 1 ? 0xcc0000 : 0x1e293b, scale: 1.25 });
      prod.position.set(tx, 0.88, 0);
      techDemoTbl.add(prod);
    });
    storeGroup.add(techDemoTbl);
    tagInteractable(techDemoTbl, 'target_electronics');
    addBox(sharedColliders, -274.5, 6.2, 4.5, 1.05);

    registerSpot({
      id: 'target_electronics',
      title: 'Target Tech, Audio & Gaming Showcase',
      floor: 0,
      category: 'town',
      x: -274.5, y: yFloor, z: 6.2,
      radius: 4.5,
      actions: [
        {
          id: 'target_basket_headphones',
          label: 'Put Wireless Studio Headphones in Basket / Trolley (₡42)',
          hint: 'Add noise-canceling headphones · Pay at Checkout',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('target', { id: 'target_headphones', name: 'Wireless Studio Headphones', price: 42, category: 'tech', nutrition: 8 }, actCtx);
          },
        },
        {
          id: 'target_basket_controller',
          label: 'Put Crimson Wireless Gamepad in Basket / Trolley (₡35)',
          hint: 'Add console controller to your cart · Pay at Checkout',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('target', { id: 'target_gamepad', name: 'Crimson Wireless Gamepad', price: 35, category: 'tech', nutrition: 8 }, actCtx);
          },
        },
        {
          id: 'target_basket_speaker',
          label: 'Put Portable Smart Speaker in Basket / Trolley (₡29)',
          hint: 'Add compact Bluetooth speaker · Pay at Checkout',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('target', { id: 'target_speaker', name: 'Portable Smart Speaker', price: 29, category: 'tech', nutrition: 8 }, actCtx);
          },
        },
        {
          id: 'target_play_demo',
          label: 'Play New Console Game at Red Target Demo Kiosk',
          hint: '+24 Fun & +8 Energy',
          instant: true,
          onInstant: function (actCtx) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 24, energy: 8 });
            actCtx.toast('Set the high score on the Target Gaming Demo wall! (+24 Fun)');
          },
        },
      ],
    });

    // Home Goods & Kitchen Gondolas (-276.8 & -272.2, z = 12.2)
    buildGondola(-276.8, 12.2, 5.2, [0xe6d7c3, 0x89a894, 0xd88c9a, 0xf2f0eb], 'target_home_goods', ['mug', 'jar', 'carton', 'plush']);
    buildGondola(-272.2, 12.2, 5.2, [0xc9a87c, 0x5f7470, 0xf4ede4, 0xd96b52], 'target_home_goods', ['jar', 'mug', 'headphones', 'carton']);
    registerSpot({
      id: 'target_home_goods',
      title: 'Target Home Goods & Hearth Studio',
      floor: 0,
      category: 'town',
      x: -274.5, y: yFloor, z: 12.2,
      radius: 4.5,
      actions: [
        {
          id: 'target_buy_home_candle',
          label: 'Put Hearth & Hand Candle & Stoneware in Basket / Trolley (₡18)',
          hint: 'Add ceramic mug & soy candle · Pay at Checkout',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('target', { id: 'target_candle', name: 'Hearth & Hand Candle & Ceramic', price: 18, category: 'home', nutrition: 8 }, actCtx);
          },
        },
        {
          id: 'target_basket_throw',
          label: 'Put Woven Cream Throw Blanket in Basket / Trolley (₡24)',
          hint: 'Add cozy woven lounge blanket · Pay at Checkout',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('target', { id: 'target_throw', name: 'Woven Cream Throw Blanket', price: 24, category: 'home', nutrition: 8 }, actCtx);
          },
        },
        {
          id: 'target_basket_vase',
          label: 'Put Glazed Ceramic Table Vase in Basket / Trolley (₡16)',
          hint: 'Add artisan home decor vase · Pay at Checkout',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('target', { id: 'target_vase', name: 'Glazed Ceramic Table Vase', price: 16, category: 'home', nutrition: 8 }, actCtx);
          },
        },
      ],
    });

    // 4G. Fresh Market & Illuminated Beverage/Dairy Coolers (-287.2, z = 7.8)
    makeDeptBanner('TARGET MARKET', 'FRESH PRODUCE & COOLERS', -286.6, 8.4, Math.PI * 0.5, 'target_market');
    const coolerWall = new THREE.Group();
    coolerWall.position.set(-290.6, yFloor, 8.4);
    for (let czO = -2.7; czO <= 2.75; czO += 1.35) {
      const clr = kit.buildBeverageCooler();
      clr.position.set(0, 0, czO);
      clr.rotation.y = Math.PI * 0.5;
      coolerWall.add(clr);
    }
    storeGroup.add(coolerWall);
    tagInteractable(coolerWall, 'target_market');
    addBox(sharedColliders, -290.6, 8.4, 1.0, 7.4);

    buildGondola(-284.2, 9.0, 4.8, [0xcc2936, 0x2f855a, 0xeab308, 0x3b82f6], 'target_market', ['bottle', 'can', 'jar', 'carton', 'produce']);
    registerSpot({
      id: 'target_market',
      title: 'Target Fresh Grocery & Cold Coolers',
      floor: 0,
      category: 'town',
      x: -286.6, y: yFloor, z: 8.8,
      radius: 4.5,
      actions: [
        {
          id: 'target_basket_produce',
          label: 'Put Fresh Strawberries & Organic Juice in Basket (₡11)',
          hint: 'Add fresh produce & cold drinks to your Target basket · Pay at Checkout',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('target', { id: 'target_berries', name: 'Good & Gather Berries & Juice', price: 11, category: 'grocery', nutrition: 26 }, actCtx);
          },
        },
        {
          id: 'target_basket_pantry',
          label: 'Put Artisanal Pasta, Tea & Brioche in Basket (₡14)',
          hint: 'Stock groceries into your basket to unpack in your kitchen at home',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('target', { id: 'target_pantry', name: 'Artisanal Pantry & Brioche Box', price: 14, category: 'grocery', nutrition: 32 }, actCtx);
          },
        },
        {
          id: 'target_buy_groceries',
          label: 'Grab Ready-to-Eat Good & Gather Lunch Box (₡16)',
          hint: 'Carry lunch box to eat now (+36 Food)',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood) {
              actCtx.orderFood({
                id: 'target_market_snack',
                name: 'Target Good & Gather Gourmet Box',
                cost: 16,
                nutrition: 36,
                fun: 12,
                plateHex: 0xcc0000,
                drinkHex: 0xf97316,
                mode: 'meal',
              }, actCtx);
            }
          },
        },
      ],
    });

    // 4H. Red-Shirt Cashier Lanes & Self-Checkout Kiosks (z = 19.6, x = -278 .. -271)
    [-277.6, -274.5, -271.4].forEach(function (rx, ri) {
      const lane = kit.buildCashierCounter('target_checkout', '#cc0000', ri === 1 ? 'SELF CHECKOUT' : 'TARGET LANE ' + (ri + 1));
      lane.position.set(rx, yFloor, 18.6);
      const tBag = kit.buildShoppingBag({ color: '#cc0000', cuffColor: '#ffffff', accentColor: '#ffffff', label: 'TARGET', hasTissue: true, scale: 1.1 });
      tBag.position.set(0.75, 0.99, 0.14);
      lane.add(tBag);
      storeGroup.add(lane);
      tagInteractable(lane, 'target_checkout');
      addBox(sharedColliders, rx, 18.6, 2.2, 0.9);
    });
    registerSpot({
      id: 'target_checkout',
      title: 'Target Self-Checkout & Red-Shirt Lanes',
      floor: 0,
      category: 'town',
      shortcut: true,
      x: -274.5, y: yFloor, z: 18.6,
      radius: 4.5,
      actions: [
        {
          id: 'target_scan_checkout',
          label: 'Pay & Leave With Red Target Shopping Bags',
          hint: 'Checks out your basket (or grabs a curated ₡25 Target bag) to carry home!',
          instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) {
              const ok = actCtx.shopping.checkoutBasket('target', actCtx, {
                name: 'Target Circle Essentials Haul',
                cost: 25,
                category: 'mixed',
                boost: { fun: 22, composure: 14 },
                toast: 'Beep! Checked out at Target — carrying your signature red shopping bag!',
              });
              if (ok) {
                recordDispatchGossip(actCtx, 'Princess spotted leaving Target with red Bullseye shopping bags!', 2, 0);
              }
            }
          },
        },
      ],
    });

    // 4I. Target Store Restrooms (North-West corner near Food/Market)
    placeToilet(storeGroup, sharedColliders, { id: 'target_toilet', title: 'Target Guest Restroom Toilet', floor: 0, x: -290.2, y: yFloor, z: 4.9, yaw: Math.PI * 0.5 });
    placeVanitySink(storeGroup, sharedColliders, { id: 'target_sink', title: 'Target Restroom Mirror Sink', floor: 0, x: -288.2, y: yFloor, z: 4.9, yaw: 0 });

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
      { minX: xL - 1.0, maxX: xR + 1.0, minZ: zN - 1.0, maxZ: zS + 1.5, label: 'Target Superstore (Bullseye Interior)' },
      { minX: xL - 1.5, maxX: xR + 1.5, minZ: zS + 1.5, maxZ: 45.2, label: 'Target Drive-Up Parking Lot' }
    );

    const targetDirSpot = {
      id: 'target_superstore',
      title: 'Target Superstore (Separate West Store)',
      floor: 0,
      category: 'town',
      shortcut: true,
      x: cx,
      y: yFloor,
      z: zS - 1.8,
      radius: 4.8,
      actions: [
        {
          id: 'visit_target_store',
          label: 'Walk Inside Target Main Entrance',
          hint: 'Explore Dollar Spot, Starbucks Café, Beauty, Tech, Market & Self-Checkout',
          instant: true,
          onInstant: function (actCtx) {
            actCtx.playerCtrl.teleport(cx, zS - 1.8, Math.PI, yFloor);
            actCtx.toast('Welcome inside Target Superstore!');
          },
        },
      ],
    };
    registerSpot(targetDirSpot);
    townDirectory.push(targetDirSpot);

    function isExtraDrivable(x, z, r) {
      const m = typeof r === 'number' ? r : 0.4;
      // Target Parking Lot & Drive-Up Apron (South of store front sidewalk)
      if (x >= xL - 1.0 + m && x <= xR + 1.0 - m && z >= 27.2 + m && z <= 45.8 - m) {
        return true;
      }
      // Target parking lot exit aprons to Waterfront Blvd (z=48) & West Retail Pkwy (x=-250)
      if (x >= cx - 4.5 + m && x <= cx + 4.5 - m && z >= 44.2 && z <= 48.2) return true;
      if (x >= xR - 0.5 && x <= -248.5 && z >= 32.6 + m && z <= 39.4 - m) return true;
      return false;
    }

    function detectZone(pos) {
      if (pos.x < xL - 1.5 || pos.x > xR + 1.5 || pos.z < zN - 1.0 || pos.z > 45.2) return null;
      if (pos.z > zS + 0.8) return 'Target Drive-Up Parking Lot';
      if (pos.x < -283.0 && pos.z < 12.8) return 'Target · Fresh Market & Coolers';
      if (pos.x < -283.0) return 'Target · Starbucks Café & Guest Services';
      if (pos.x > -267.5 && pos.z < 12.0) return 'Target · Apparel & Fashion Hall';
      if (pos.x > -267.5 && pos.z < 18.0) return 'Target · Ulta Beauty Boutique';
      if (pos.x > -270.0) return "Target · Bullseye's Playground (Dollar Spot)";
      if (pos.z < 8.5) return 'Target · Tech, 4K TVs & Gaming';
      if (pos.z > 17.5) return 'Target · Self-Checkout & Front Lanes';
      return 'Target Superstore · Home Goods & Center Aisles';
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

  window.CrownTarget = {
    build: buildTargetStore,
  };
})();
