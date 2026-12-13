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

    // Helper for bespoke illuminated boutique fascia header signs
    function makeStoreSignMat(title, subtitle, bgHex, fgHex, borderHex) {
      const tex = makeTexture(512, 128, function (g, w, h) {
        g.fillStyle = bgHex || '#1b1718';
        g.fillRect(0, 0, w, h);
        g.strokeStyle = borderHex || '#d7b264';
        g.lineWidth = 6;
        g.strokeRect(6, 6, w - 12, h - 12);
        g.fillStyle = fgHex || '#fff4dc';
        g.font = subtitle ? 'bold 42px Georgia, serif' : 'bold 50px Georgia, serif';
        g.textAlign = 'center';
        g.fillText(title, w * 0.5, subtitle ? 64 : 80);
        if (subtitle) {
          g.fillStyle = borderHex || '#d7b264';
          g.font = '600 20px sans-serif';
          g.fillText(subtitle, w * 0.5, 102);
        }
      });
      return keepMat(new THREE.MeshStandardMaterial({
        map: tex,
        emissive: new THREE.Color(bgHex || '#241b16'),
        emissiveMap: tex,
        emissiveIntensity: 0.42,
        roughness: 0.36,
      }));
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

    // Checkered Stone Tile Texture for 1F Boutique Floor (Video 4)
    const checkerTex = makeTexture(256, 256, function (g, w, h) {
      const sz = w / 4;
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          g.fillStyle = (r + c) % 2 === 0 ? '#f6efe3' : '#2d2522';
          g.fillRect(c * sz, r * sz, sz, sz);
        }
      }
    }, 3, 4);
    const checkerFloorMat = keepMat(new THREE.MeshStandardMaterial({ map: checkerTex, roughness: 0.24, metalness: 0.06 }));

    // Black & White Vertical Striped Luxury Storefront Portal Texture (Video 4 Sephora/Bendel motif)
    const bwStripeTex = makeTexture(256, 256, function (g, w, h) {
      const stripes = 8;
      const sw = w / stripes;
      for (let i = 0; i < stripes; i++) {
        g.fillStyle = i % 2 === 0 ? '#141417' : '#f7f5f2';
        g.fillRect(i * sw, 0, sw, h);
      }
    }, 1, 1);
    const bwStripeMat = keepMat(new THREE.MeshStandardMaterial({ map: bwStripeTex, roughness: 0.34 }));

    // Vertical Wood-Slat Counter Texture (Video 4 Coffeehouse)
    const woodSlatTex = makeTexture(256, 256, function (g, w, h) {
      g.fillStyle = '#3b2416';
      g.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 16) {
        g.fillStyle = '#9c663b';
        g.fillRect(x + 2, 0, 10, h);
      }
    }, 2, 1);
    const woodSlatMat = keepMat(new THREE.MeshStandardMaterial({ map: woodSlatTex, roughness: 0.56 }));

    // Gingham / Plaid Upholstery Texture (Video 1 Menswear Armchair)
    const plaidTex = makeTexture(128, 128, function (g, w, h) {
      g.fillStyle = '#d8cbb8';
      g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(130, 52, 48, 0.42)';
      for (let i = 0; i < w; i += 32) {
        g.fillRect(i, 0, 14, h);
        g.fillRect(0, i, w, 14);
      }
      g.fillStyle = 'rgba(42, 62, 82, 0.28)';
      for (let i = 16; i < w; i += 32) {
        g.fillRect(i, 0, 6, h);
        g.fillRect(0, i, w, 6);
      }
    }, 2, 2);
    const plaidMat = keepMat(new THREE.MeshStandardMaterial({ map: plaidTex, roughness: 0.82 }));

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
    const chromeMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xdbe2ea, roughness: 0.16, metalness: 0.88 }));
    const champagneBronzeMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xc8a464, roughness: 0.28, metalness: 0.82 }));
    const warmOakMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xba8b5c, roughness: 0.54 }));
    const walnutMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x5c3c28, roughness: 0.58 }));
    const creamVelvetMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xf4eadc, roughness: 0.82 }));
    const pinkOttomanMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xf497b6, roughness: 0.76 }));
    const roseVelvetMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xc26c82, roughness: 0.80 }));
    const emeraldVelvetMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x2a614c, roughness: 0.80 }));
    const crimsonVelvetMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x8b1e35, roughness: 0.78 }));
    const navyVelvetMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x213554, roughness: 0.78 }));
    const amberGlassMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.22, metalness: 0.1 }));
    const espressoDarkMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x1e1816, roughness: 0.52 }));
    const cinemaFloorMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x36111e, roughness: 0.85 }));
    const marketTileMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xe6ece7, roughness: 0.42 }));
    const techFloorMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xdfe3e8, roughness: 0.36 }));
    const arcadeFloorMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x1e182e, roughness: 0.52 }));
    const starbucksGreenMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x00704a, roughness: 0.38 }));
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
    const crystalBulbMat = keepMat(new THREE.MeshBasicMaterial({ color: 0xfff6dc }));
    const waterPoolMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x3dc4d6, roughness: 0.14, transparent: true, opacity: 0.82 }));
    const foliageMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x4f7d47, roughness: 0.76 }));
    const oliveLeafMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x628b56, roughness: 0.74 }));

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
      g.fillText('GRAND SHOPPING MALL · CAFÉS · VINYL · CINEMA', w * 0.5, 184);
    });
    const marqueeMat = keepMat(new THREE.MeshStandardMaterial({ map: marqueeTex, emissive: 0x3a2a12, emissiveIntensity: 0.35, roughness: 0.4 }));

    // Butterfly / Crest Glass Entrance Emblem Texture (Video 4)
    const entranceCrestTex = makeTexture(512, 256, function (g, w, h) {
      g.clearRect(0, 0, w, h);
      g.fillStyle = 'rgba(22, 18, 22, 0.72)';
      g.fillRect(24, 18, w - 48, h - 36);
      g.strokeStyle = '#e8c97e';
      g.lineWidth = 6;
      g.strokeRect(28, 22, w - 56, h - 44);
      // Stylized butterfly / crown motif above lettering
      g.fillStyle = '#f7df9d';
      g.beginPath();
      g.ellipse(w * 0.5 - 30, 74, 26, 16, -0.35, 0, Math.PI * 2);
      g.ellipse(w * 0.5 + 30, 74, 26, 16, 0.35, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#fff9ee';
      g.font = 'bold 46px Georgia, serif';
      g.textAlign = 'center';
      g.fillText('GRAND MALL', w * 0.5, 152);
      g.fillStyle = '#e8c97e';
      g.font = '600 22px sans-serif';
      g.fillText('GALERIE ROYALE · FASHION & LIFESTYLE', w * 0.5, 198);
    });
    const entranceCrestMat = keepMat(new THREE.MeshStandardMaterial({
      map: entranceCrestTex,
      transparent: true,
      emissive: 0x4b3818,
      emissiveMap: entranceCrestTex,
      emissiveIntensity: 0.45,
      roughness: 0.25,
    }));

    // Fashion Lookbook Poster Stand Textures (Video 1 & Video 4!)
    function makeLookbookMat(accentHex, coatHex, brandTxt, subTxt) {
      const tex = makeTexture(256, 384, function (g, w, h) {
        g.fillStyle = '#f8f2e8';
        g.fillRect(0, 0, w, h);
        g.strokeStyle = '#2c2523';
        g.lineWidth = 8;
        g.strokeRect(8, 8, w - 16, h - 16);
        g.fillStyle = '#e8dfd1';
        g.fillRect(22, 24, w - 44, 232);
        // Stylized fashion figure silhouette in trench coat / Y2K outfit
        g.fillStyle = '#d4a484';
        g.beginPath();
        g.arc(w * 0.5, 76, 18, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#4a2b1d';
        g.beginPath();
        g.arc(w * 0.5, 70, 20, Math.PI, 0);
        g.fill();
        g.fillStyle = coatHex || '#c29b6f';
        g.beginPath();
        g.moveTo(w * 0.5 - 24, 98);
        g.lineTo(w * 0.5 + 24, 98);
        g.lineTo(w * 0.5 + 36, 224);
        g.lineTo(w * 0.5 - 36, 224);
        g.closePath();
        g.fill();
        // Color swatch strip at bottom just like Video 1 lookbook stand!
        const sw = [accentHex || '#b4485c', coatHex || '#c29b6f', '#263448', '#d9c5a3'];
        for (let i = 0; i < 4; i++) {
          g.fillStyle = sw[i];
          g.fillRect(36 + i * 48, 272, 36, 28);
        }
        g.fillStyle = '#1f1918';
        g.font = 'bold 26px Georgia, serif';
        g.textAlign = 'center';
        g.fillText(brandTxt || 'AUTUMN LOOKBOOK', w * 0.5, 336);
        g.fillStyle = '#6c5a4e';
        g.font = '15px sans-serif';
        g.fillText(subTxt || 'GALERIE ROYALE EDIT', w * 0.5, 362);
      });
      return keepMat(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.42 }));
    }
    const lookbookMatA = makeLookbookMat('#b84562', '#b98f62', 'MAISON ROYALE', 'ATELIER COUTURE 1F');
    const lookbookMatB = makeLookbookMat('#00704a', '#d97b98', 'Y2K COLLECTION', 'BEAUTY & COFFEE 1F-2F');

    // Starbucks-Inspired Circular Emblem + Coffee Chalkboard Menu (Video 4)
    const coffeeLogoTex = makeTexture(256, 256, function (g, w, h) {
      g.clearRect(0, 0, w, h);
      g.beginPath();
      g.arc(w * 0.5, h * 0.5, 118, 0, Math.PI * 2);
      g.fillStyle = '#006241';
      g.fill();
      g.lineWidth = 10;
      g.strokeStyle = '#ffffff';
      g.stroke();
      g.beginPath();
      g.arc(w * 0.5, h * 0.5, 72, 0, Math.PI * 2);
      g.fillStyle = '#ffffff';
      g.fill();
      g.fillStyle = '#006241';
      g.font = 'bold 24px sans-serif';
      g.textAlign = 'center';
      g.fillText('COURONNE', w * 0.5, 58);
      g.fillText('COFFEE', w * 0.5, 214);
      // Coffee crown emblem
      g.beginPath();
      g.moveTo(w * 0.5 - 26, 152);
      g.lineTo(w * 0.5 + 26, 152);
      g.lineTo(w * 0.5 + 20, 108);
      g.lineTo(w * 0.5, 92);
      g.lineTo(w * 0.5 - 20, 108);
      g.closePath();
      g.fill();
    });
    const coffeeLogoMat = keepMat(new THREE.MeshStandardMaterial({
      map: coffeeLogoTex,
      transparent: true,
      emissive: 0x064e3b,
      emissiveIntensity: 0.42,
      roughness: 0.3,
    }));

    const coffeeMenuTex = makeTexture(512, 256, function (g, w, h) {
      g.fillStyle = '#1b1d20';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#b48a5a';
      g.lineWidth = 10;
      g.strokeRect(8, 8, w - 16, h - 16);
      g.fillStyle = '#f6eedc';
      g.font = 'bold 28px Georgia, serif';
      g.textAlign = 'center';
      g.fillText('ROASTERY & ESPRESSO MENU', w * 0.5, 48);
      const items = [
        ['Iced Caramel Macchiato', '₡9'],
        ['Matcha Oat Cream Latte', '₡10'],
        ['Vanilla Sweet Cream Cold Brew', '₡9'],
        ['Warm Butter Almond Croissant', '₡8'],
      ];
      g.textAlign = 'left';
      items.forEach(function (it, idx) {
        const y = 94 + idx * 38;
        g.fillStyle = '#a7f3d0';
        g.font = '600 20px sans-serif';
        g.fillText(it[0], 34, y);
        g.fillStyle = '#fde68a';
        g.textAlign = 'right';
        g.fillText(it[1], w - 34, y);
        g.textAlign = 'left';
      });
    });
    const coffeeMenuMat = keepMat(new THREE.MeshStandardMaterial({ map: coffeeMenuTex, emissive: 0x16241c, emissiveIntensity: 0.32 }));

    // Beauty Portrait Texture for Sephora / Aura Wall (Video 4)
    const beautyPortraitTex = makeTexture(256, 256, function (g, w, h) {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#2e1f27');
      grad.addColorStop(1, '#120e12');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#f2c9b0';
      g.beginPath();
      g.arc(w * 0.5, 96, 44, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#43281d';
      g.beginPath();
      g.arc(w * 0.5, 84, 48, Math.PI * 0.9, Math.PI * 2.1);
      g.fill();
      g.fillStyle = '#d6456b';
      g.fillRect(w * 0.5 - 12, 114, 24, 7);
      g.fillStyle = '#f6d59e';
      g.font = 'bold 24px Georgia, serif';
      g.textAlign = 'center';
      g.fillText('AURA BEAUTY', w * 0.5, 224);
    });
    const beautyPortraitMat = keepMat(new THREE.MeshStandardMaterial({ map: beautyPortraitTex, emissive: 0x261520, emissiveIntensity: 0.35 }));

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
        ['4F', '#ff9cd1', 'Food · Bistro · Cinema'],
        ['3F', '#7fe6ff', 'Vinyl · Tech · Wig Salon'],
        ['2F', '#9ff2b5', 'Market · Books & Coffee'],
        ['1F', '#ffe28f', 'Fashion · Sephora · Gems'],
        ['P1', '#cbd5e1', 'Valet Parking & EV Bays'],
      ];
      floors.forEach(function (fl, i) {
        const y = 105 + i * 76;
        g.fillStyle = 'rgba(255,255,255,0.08)';
        g.fillRect(20, y - 30, w - 40, 62);
        g.fillStyle = fl[1];
        g.font = 'bold 26px sans-serif';
        g.fillText(fl[0], 32, y + 8);
        g.fillStyle = '#f8f4ec';
        g.font = '14px sans-serif';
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
        g.fillText(s[2], 240, y);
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

    const xGar = 100.6;
    const doorX = 108.6;

    const voidMinX = 106.0;
    const voidMaxX = 111.2;
    const voidMinZ = 37.2;
    const voidMaxZ = 41.4;

    const escX0 = 102.2;
    const escX1 = 107.6;
    const escZA = 34.9;
    const escZB = 36.15;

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

    // Helper: Anti-theft EAS retail security gates flanking boutique doorways (Video 4)
    function placeEasSecurityGates(grp, colList, xPos, zPos, yBase, doorwayAxis, gateSpan) {
      const half = (gateSpan || 1.6) * 0.5;
      [-half, half].forEach(function (off) {
        const gx = doorwayAxis === 'x' ? xPos + off : xPos;
        const gz = doorwayAxis === 'z' ? zPos + off : zPos;
        const gate = new THREE.Group();
        gate.position.set(gx, yBase, gz);
        if (doorwayAxis === 'x') gate.rotation.y = Math.PI * 0.5;
        addPart(gate, kit.g.box1, chromeMat, 0.36, 0.06, 0.08, 0, 0.03, 0);
        addPart(gate, kit.g.box1, chromeMat, 0.05, 1.48, 0.06, -0.15, 0.74, 0);
        addPart(gate, kit.g.box1, chromeMat, 0.05, 1.48, 0.06, 0.15, 0.74, 0);
        addPart(gate, kit.g.box1, vitrineGlassMat, 0.25, 1.38, 0.02, 0, 0.76, 0);
        addPart(gate, kit.g.box1, neonCyanMat, 0.06, 0.04, 0.07, 0, 1.44, 0);
        grp.add(gate);
        if (colList) {
          if (colList === sharedColliders) addCircle(colList, gx, gz, 0.16);
          else addUpperColliderBox(colList, gx, gz, 0.28, 0.28);
        }
      });
    }

    // Helper: Tiered Crystal Chandelier (hung under upper slab so cutaway hides it automatically!)
    function placeCrystalChandelier(grp, xPos, yTop, zPos, scale) {
      const ch = new THREE.Group();
      ch.position.set(xPos, yTop, zPos);
      const sc = scale || 1;
      ch.scale.set(sc, sc, sc);
      addPart(ch, kit.g.cyl1, champagneBronzeMat, 0.04, 0.44, 0.04, 0, -0.22, 0);
      addPart(ch, kit.g.torus1, champagneBronzeMat, 0.42, 0.42, 0.42, 0, -0.46, 0, Math.PI * 0.5, 0, 0);
      addPart(ch, kit.g.torus1, champagneBronzeMat, 0.26, 0.26, 0.26, 0, -0.64, 0, Math.PI * 0.5, 0, 0);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        addPart(ch, kit.g.sphere1, crystalBulbMat, 0.06, 0.09, 0.06, Math.cos(a) * 0.40, -0.40, Math.sin(a) * 0.40);
        addPart(ch, kit.g.cone1, vitrineGlassMat, 0.04, 0.12, 0.04, Math.cos(a) * 0.26, -0.68, Math.sin(a) * 0.26, Math.PI, 0, 0);
      }
      addPart(ch, kit.g.sphere1, crystalBulbMat, 0.10, 0.12, 0.10, 0, -0.76, 0);
      grp.add(ch);
    }

    // Exterior Sidewalk Pad, Front Riviera Patio Apron & Quad Connector Walkway
    const mallPad = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(w + 1.6, 0.08, d + 2.2)), sidewalkMat);
    mallPad.position.set(cx, 0.04, cz + 0.5);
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

    // Wall separating Valet Garage (x = 96.2..100.6) & 1F Mall Atrium (with glass vestibule at z = 39.0)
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

    // South Riviera Porte-Cochère Marquee + Butterfly/Crown Glass Crest + Entrance Bollards + Lookbook Stand (Video 1 & Video 4)
    const canopyGrp = new THREE.Group();
    canopyGrp.position.set(doorX, 3.28, zS + 1.05);
    addPart(canopyGrp, kit.g.box1, darkSteelMat, 5.2, 0.16, 2.1, 0, 0, 0);
    addPart(canopyGrp, kit.g.box1, champagneBronzeMat, 5.3, 0.08, 2.18, 0, 0.08, 0);
    addPart(canopyGrp, kit.g.box1, marqueeMat, 4.6, 0.68, 0.12, 0, 0.44, 1.02);
    addPart(canopyGrp, kit.g.box1, entranceCrestMat, 3.4, 1.05, 0.08, 0, 0.96, -0.92);
    [-2.2, 2.2].forEach(function (px) {
      addPart(canopyGrp, kit.g.cyl1, champagneBronzeMat, 0.12, 3.25, 0.12, px, -1.62, 0.85);
    });
    mallGroup.add(canopyGrp);
    tagInteractable(canopyGrp, 'mall_directory');

    // 4 Chrome Entrance Security Bollards outside Main Doors (Video 4)
    [106.7, 107.4, 109.8, 110.5].forEach(function (bx) {
      const bol = new THREE.Group();
      bol.position.set(bx, 0.08, zS + 1.05);
      addPart(bol, kit.g.cyl1, chromeMat, 0.13, 0.74, 0.13, 0, 0.37, 0);
      addPart(bol, kit.g.sphere1, warmGlowMat, 0.12, 0.06, 0.12, 0, 0.74, 0);
      mallGroup.add(bol);
      tagInteractable(bol, 'mall_directory');
      addCircle(sharedColliders, bx, zS + 1.05, 0.14);
    });

    const arrivalRunner = new THREE.Mesh(keepGeo(new THREE.PlaneGeometry(2.6, 1.8)), crimsonVelvetMat);
    arrivalRunner.rotation.x = -Math.PI * 0.5;
    arrivalRunner.position.set(doorX, 0.09, zS + 0.9);
    mallGroup.add(arrivalRunner);

    // Exterior Lookbook Display Stand (105.6, zS + 0.7)
    const extLookStand = new THREE.Group();
    extLookStand.position.set(105.6, 0.08, zS + 0.68);
    addPart(extLookStand, kit.g.box1, darkSteelMat, 0.76, 1.82, 0.14, 0, 0.91, 0);
    addPart(extLookStand, kit.g.box1, lookbookMatA, 0.66, 1.48, 0.16, 0, 0.96, 0);
    mallGroup.add(extLookStand);
    tagInteractable(extLookStand, 'shop_cashier');
    addBox(sharedColliders, 105.6, zS + 0.68, 0.82, 0.25);

    // 1F Exterior Boulevard Umbrella Coffee Patio (x = 112.4 & 114.2, z = 44.95) with Planter Greenery Boxes (Video 4)
    [112.4, 114.2].forEach(function (ux, ui) {
      const pat = new THREE.Group();
      pat.position.set(ux, 0.08, zS + 0.85);
      // Square dark-steel table + wood tabletop + 2 chairs + sculpted iced coffee cups
      addPart(pat, kit.g.cyl1, darkSteelMat, 0.09, 0.74, 0.09, 0, 0.37, 0);
      addPart(pat, kit.g.cushion, warmOakMat, 0.78, 0.055, 0.78, 0, 0.75, 0);
      if (typeof kit.buildRetailProduct === 'function') {
        const cupA = kit.buildRetailProduct('cup', { mat: starbucksGreenMat, scale: 0.95 });
        cupA.position.set(-0.15, 0.775, 0.08);
        pat.add(cupA);
        const cupB = kit.buildRetailProduct('cup', { mat: creamVelvetMat, scale: 0.95 });
        cupB.position.set(0.15, 0.775, -0.08);
        pat.add(cupB);
      }
      // Market umbrella pole & crisp espresso canopy
      addPart(pat, kit.g.cyl1, darkSteelMat, 0.05, 2.35, 0.05, 0, 1.18, 0);
      addPart(pat, kit.g.cone1, espressoDarkMat, 1.42, 0.42, 1.42, 0, 2.32, 0);
      // Bistro chairs East/West
      [-0.58, 0.58].forEach(function (dx) {
        addPart(pat, kit.g.cushion, warmOakMat, 0.39, 0.06, 0.39, dx, 0.44, 0);
        addPart(pat, kit.g.pillow, warmOakMat, 0.37, 0.36, 0.07, dx + (dx < 0 ? -0.16 : 0.16), 0.63, 0, 0, Math.PI * 0.5, 0);
        addPart(pat, kit.g.cyl1, darkSteelMat, 0.06, 0.44, 0.06, dx, 0.22, 0);
      });
      mallGroup.add(pat);
      tagInteractable(pat, 'mall_patio_cafe');
      addBox(sharedColliders, ux, zS + 0.85, 0.9, 0.85);
      // Planter box border with lush leafy shrubs along sidewalk edge (clearing lamp at 115.6)
      if (ui === 0) {
        const plBox = new THREE.Group();
        plBox.position.set(113.3, 0.08, zS + 1.42);
        addPart(plBox, kit.g.cushion, darkSteelMat, 2.55, 0.34, 0.30, 0, 0.17, 0);
        for (let bi = -3; bi <= 3; bi++) {
          addPart(plBox, kit.g.sphere1, oliveLeafMat, 0.40, 0.32 + (Math.abs(bi) % 2) * 0.08, 0.30, bi * 0.34, 0.42, 0);
        }
        mallGroup.add(plBox);
        tagInteractable(plBox, 'mall_patio_cafe');
        addBox(sharedColliders, 113.3, zS + 1.42, 2.6, 0.32);
      }
    });
    // Outdoor Coffeehouse Storefront Sign mounted on 1F South-East wall
    addPart(mallGroup, kit.g.cyl1, coffeeLogoMat, 0.72, 0.08, 0.72, 113.4, 3.12, zS + 0.18, Math.PI * 0.5, 0, 0);
    addPart(mallGroup, kit.g.box1, makeStoreSignMat('COURONNE COFFEE', 'OUTDOOR UMBRELLA PATIO', '#1c2b24', '#f8f0dc', '#00704a'), 3.4, 0.46, 0.10, 113.4, 3.55, zS + 0.18);

    registerSpot({
      id: 'mall_patio_cafe',
      title: 'Boulevard Umbrella Coffee Patio (Outside Mall)',
      floor: 0,
      category: 'meals',
      x: 113.3, y: 0.08, z: zS + 0.85,
      radius: 3.4,
      actions: [
        {
          id: 'mall_patio_sit', label: 'Sip Iced Matcha Under Patio Umbrella', hint: '+16 Fun/s & +10 Energy/s', pose: 'drink_sip',
          carriedItem: 'icedCoffee',
          anchor: { x: 111.82, y: 0.08, z: zS + 0.85, yaw: Math.PI * 0.5, rigOffsetY: -0.46, floorY: 0.08, exitX: 111.2, exitZ: zS + 0.85, exitYaw: -Math.PI * 0.5 },
          rates: { fun: 16, energy: 10, hunger: 8 }, statusText: 'Relaxing under the mall sidewalk cafe umbrella with an iced latte...',
        },
        {
          id: 'mall_patio_order', label: 'Order Iced Caramel Macchiato & Croissant (₡14)', hint: 'Carry 3D Iced Coffee Cup (+24 Food, +14 Fun)', instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 14) return actCtx.toast('Need ₡14 Crowns.');
            actCtx.game.money -= 14;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hunger: 24, energy: 16, fun: 14 });
            if (actCtx.playerCtrl && actCtx.playerCtrl.actor) {
              actCtx.playerCtrl.actor.carriedItem = 'icedCoffee';
              if (actCtx.playerCtrl.actor.heldProps && actCtx.playerCtrl.actor.heldProps.icedCoffee) {
                actCtx.playerCtrl.actor.heldProps.icedCoffee.visible = true;
              }
            }
            actCtx.toast('Picked up an Iced Caramel Macchiato! (+24 Food, +16 Energy)');
          },
        },
      ],
    });

    const plotSign = kit.buildPlotSign('Galerie Royale Mall · 4F', '#3a241c');
    plotSign.position.set(116.2, 0, zS + 0.58);
    mallGroup.add(plotSign);

    // -----------------------------------------------------------
    // 3. UPPER FLOOR SLABS (2F, 3F, 4F) + EXTERIOR GLASS CURTAIN WALLS + ATRIUM RAILINGS
    // -----------------------------------------------------------
    function buildUpperFloorShell(grp, wallColliders, yBase, floorMat, isTopFloor, floorBadgeLabel) {
      const slabs = [
        { x: 99.2, z: cz, sw: 6.0, sd: d },
        { x: 104.1, z: 40.45, sw: 3.8, sd: 7.3 },
        { x: 108.6, z: 42.75, sw: 5.2, sd: 2.7 },
        { x: 108.45, z: 35.55, sw: 1.7, sd: 3.3 },
        { x: 110.25, z: 36.6, sw: 1.9, sd: 1.2 },
        { x: 114.0, z: cz, sw: 5.6, sd: d },
      ];
      slabs.forEach(function (sl) {
        const sMesh = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(sl.sw, 0.20, sl.sd)), floorMat);
        sMesh.position.set(sl.x, yBase - 0.10, sl.z);
        sMesh.receiveShadow = true;
        grp.add(sMesh);
      });

      const nwTrim = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(5.4, 0.20, 0.4)), floorMat);
      nwTrim.position.set(104.9, yBase - 0.10, 34.1);
      grp.add(nwTrim);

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

      // Frameless Glass Atrium Balustrades + Champagne Bronze Handrail + Floor Directory Sign Badge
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

      addPart(grp, kit.g.box1, balustradeGlassMat, 5.4, 1.0, 0.06, 104.9, yBase + 0.50, 36.82);
      addPart(grp, kit.g.box1, champagneBronzeMat, 5.4, 0.06, 0.09, 104.9, yBase + 1.02, 36.82);
      addUpperColliderBox(wallColliders, 104.9, 36.82, 5.4, 0.18);

      if (floorBadgeLabel) {
        const badgeMat = makeStoreSignMat(floorBadgeLabel, '', '#221d1c', '#f8e2a8', '#c8a464');
        addPart(grp, kit.g.box1, badgeMat, 1.45, 0.32, 0.08, 108.6, yBase + 2.75, 36.86);
      }

      return { wallN: wN, wallS: wS, wallE: wE, wallW: wW };
    }

    const w2Quads = buildUpperFloorShell(mall2Grp, f2Colliders, y2, terrazzoMat, false, '2F · MARKET & COFFEE');
    const w3Quads = buildUpperFloorShell(mall3Grp, f3Colliders, y3, techFloorMat, false, '3F · VINYL, TECH & WIGS');
    const w4Quads = buildUpperFloorShell(mall4Grp, f4Colliders, y4, terrazzoMat, true, '4F · BISTRO, FOOD & CINEMA');

    // Architectural Skylight Roof + Illuminated Facade Marquee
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
    const skyGroup = new THREE.Group();
    skyGroup.position.set(107.0, roofY + 0.2, 39.2);
    addPart(skyGroup, kit.g.box1, skylightGlassMat, 8.8, 0.12, 4.8, 0, 0.55, 0);
    for (let sx = -4.2; sx <= 4.2; sx += 1.4) {
      addPart(skyGroup, kit.g.box1, darkSteelMat, 0.10, 0.85, 4.9, sx, 0.42, 0);
    }
    for (let sz = -2.2; sz <= 2.2; sz += 1.1) {
      addPart(skyGroup, kit.g.box1, darkSteelMat, 8.9, 0.10, 0.10, 0, 0.72, sz);
    }
    addPart(mallRoofGrp, kit.g.box1, champagneBronzeMat, w + 0.6, 0.34, d + 0.6, cx, roofY + 0.32, cz);
    addPart(mallRoofGrp, kit.g.box1, marqueeMat, 9.6, 1.35, 0.24, cx, roofY + 1.15, zS + 0.22);
    mallRoofGrp.add(skyGroup);

    // -----------------------------------------------------------
    // 4. VERTICAL CIRCULATION: ANIMATED ESCALATORS & PANORAMIC GLASS ELEVATOR
    // -----------------------------------------------------------
    const escStepConfigs = [];
    const escDum = new THREE.Object3D();

    function buildEscalatorRun(grp, xStart, yStart, xEnd, yEnd, zMid, numSteps, dirSign) {
      const len = Math.hypot(xEnd - xStart, yEnd - yStart);
      const run = xEnd - xStart;
      const rise = yEnd - yStart;
      const ang = Math.atan2(rise, Math.abs(run));
      const dir = run >= 0 ? 1 : -1;
      const midX = (xStart + xEnd) * 0.5;
      const midY = (yStart + yEnd) * 0.5;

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

        // Warm glowing LED skirt strip along escalator sides (Video 4!)
        const skirtLed = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(len + 0.15, 0.03, 0.03)), warmGlowMat);
        skirtLed.position.set(midX, midY + 0.05, zMid + dz * 0.92);
        skirtLed.rotation.z = dir * ang;
        grp.add(skirtLed);
      });

      for (let i = 0; i < numSteps; i++) {
        escStepConfigs.push({
          xStart: xStart,
          yStart: yStart,
          run: run,
          rise: rise,
          zMid: zMid,
          stepIdx: i,
          numSteps: numSteps,
          dirSign: dirSign || 1,
        });
      }
    }

    buildEscalatorRun(mallGroup, escX0, y1, escX1, y2, escZA, 14, 1);
    buildEscalatorRun(mall2Grp, escX1, y2, escX0, y3, escZB, 14, 1);
    buildEscalatorRun(mall3Grp, escX0, y3, escX1, y4, escZA, 14, 1);

    const escStepMat = keepMat(new THREE.MeshStandardMaterial({ color: 0x454b57, roughness: 0.45, metalness: 0.65 }));
    const escStepInst = new THREE.InstancedMesh(kit.g.box1, escStepMat, escStepConfigs.length);
    escStepInst.userData.noMerge = true;
    escStepInst.userData.noFreeze = true;
    function updateEscalatorSteps(elapsedSec) {
      const phase = (elapsedSec || 0) * 0.22;
      for (let i = 0; i < escStepConfigs.length; i++) {
        const sc = escStepConfigs[i];
        let t = ((sc.stepIdx + 0.5) / sc.numSteps + phase * sc.dirSign) % 1;
        if (t < 0) t += 1;
        escDum.position.set(sc.xStart + sc.run * t, sc.yStart + sc.rise * t - 0.04, sc.zMid);
        escDum.rotation.set(0, 0, 0);
        escDum.scale.set(Math.abs(sc.run) / sc.numSteps + 0.04, 0.12, 1.06);
        escDum.updateMatrix();
        escStepInst.setMatrixAt(i, escDum.matrix);
      }
      escStepInst.instanceMatrix.needsUpdate = true;
    }
    updateEscalatorSteps(0);
    escStepInst.computeBoundingBox();
    escStepInst.computeBoundingSphere();
    mallGroup.add(escStepInst);
    dynamicNodes.push(escStepInst);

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
          id: 'mall_go_1f', label: 'Ride Elevator to 1F · Atrium, Couture, Sephora & Jewelry', hint: 'Ground Level + Valet Garage', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(108.6, 36.2, 0, y1); actCtx.toast('Arrived at 1F Grand Atrium!'); },
        },
        {
          id: 'mall_go_2f', label: 'Ride Elevator to 2F · Supermarket, Bookstore & Coffeehouse', hint: 'Second Floor Gallery', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(108.6, 36.4, 0, y2); actCtx.toast('Arrived at 2F Market, Books & Coffee!'); },
        },
        {
          id: 'mall_go_3f', label: 'Ride Elevator to 3F · Vinyl Records, Tech & Wig Salon', hint: 'Third Floor Lifestyle', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(112.4, 36.6, -Math.PI * 0.5, y3); actCtx.toast('Arrived at 3F Vinyl, Tech & Wig Salon!'); },
        },
        {
          id: 'mall_go_4f', label: 'Ride Elevator to 4F · Bistro Terrace, Food Court & Cinema', hint: 'Top Floor Dining & Entertainment', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(108.6, 36.4, 0, y4); actCtx.toast('Arrived at 4F Bistro Terrace, Food Court & Cinema!'); },
        },
      ],
    });

    // -----------------------------------------------------------
    // 5. 1F INTERIOR: VALET GARAGE, FOUNTAIN PLANTER BENCHES, COUTURE, JEWELRY & SEPHORA
    // -----------------------------------------------------------
    // 5A. West Covered Valet Garage (x = 96.2..100.6, z = 33.9..44.1)
    [34.3, 37.0, 41.0, 43.7].forEach(function (lz) {
      addPart(mallGroup, kit.g.box1, roadLineMat, 3.6, 0.015, 0.12, 98.4, 0.13, lz);
    });
    [35.4, 42.4].forEach(function (wz) {
      addPart(mallGroup, kit.g.box1, goldMat, 0.16, 0.12, 1.8, 100.1, 0.18, wz);
    });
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

    // 5B. Grand Central Atrium Fountain with Greenery Planter Curb & Wrap-Around Wood Seating Benches (Video 1)
    const ftnGrp = new THREE.Group();
    ftnGrp.position.set(108.6, y1, 39.0);
    // Outer greenery planter border & wooden seating benches
    addPart(ftnGrp, kit.g.cyl1, travertineMat, 2.58, 0.24, 2.58, 0, 0.12, 0);
    addPart(ftnGrp, kit.g.cyl1, foliageMat, 2.44, 0.20, 2.44, 0, 0.22, 0);
    addPart(ftnGrp, kit.g.cyl1, whiteMarbleMat, 1.98, 0.36, 1.98, 0, 0.22, 0);
    addPart(ftnGrp, kit.g.cyl1, waterPoolMat, 1.68, 0.26, 1.68, 0, 0.32, 0);
    addPart(ftnGrp, kit.g.cyl1, goldMat, 0.32, 0.96, 0.32, 0, 0.72, 0);
    addPart(ftnGrp, kit.g.cyl1, whiteMarbleMat, 0.88, 0.18, 0.88, 0, 1.22, 0);
    addPart(ftnGrp, kit.g.sphere1, goldMat, 0.22, 0.22, 0.22, 0, 1.48, 0);
    // 4 curved-layout teak-wood seating benches around the fountain rim
    [
      [0, -1.42, 0],
      [0, 1.42, 0],
      [-1.42, 0, Math.PI * 0.5],
      [1.42, 0, Math.PI * 0.5],
    ].forEach(function (bn) {
      const bMesh = addPart(ftnGrp, kit.g.box1, warmOakMat, 1.15, 0.10, 0.36, bn[0], 0.44, bn[1], 0, bn[2], 0);
      bMesh.castShadow = false;
      addPart(ftnGrp, kit.g.box1, darkSteelMat, 0.88, 0.42, 0.24, bn[0], 0.21, bn[1], 0, bn[2], 0);
    });
    mallGroup.add(ftnGrp);
    const atriumPlume = new THREE.Mesh(keepGeo(new THREE.CylinderGeometry(0.12, 0.28, 0.72, 10)), waterPoolMat);
    atriumPlume.position.set(108.6, y1 + 1.78, 39.0);
    atriumPlume.userData.noMerge = true;
    atriumPlume.userData.noFreeze = true;
    dynamicNodes.push(atriumPlume);
    mallGroup.add(atriumPlume);
    addCircle(sharedColliders, 108.6, 39.0, 1.56);
    tagInteractable(ftnGrp, 'mall_atrium_fountain');

    registerSpot({
      id: 'mall_atrium_fountain',
      title: 'Galerie Royale Atrium Fountain & Olive Court',
      floor: 0,
      category: 'town',
      x: 108.6, y: y1, z: 39.0,
      radius: 3.8,
      actions: [
        {
          id: 'mall_fountain_wish', label: 'Make a Wishing Coin Toss & Admire Atrium (₡5)', hint: '+18 Fun & +12 Poise', instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 5) return actCtx.toast('Need ₡5 Crowns.');
            actCtx.game.money -= 5;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 18, composure: 12 });
            actCtx.toast('Tossed a gold crown under the 4-storey skylight! (+18 Fun, +12 Poise)');
          },
        },
        {
          id: 'mall_fountain_sit', label: 'Rest on Fountain Planter Bench With Shopping Bags', hint: '+14 Energy/s & +10 Poise/s', pose: 'sit',
          anchor: {
            x: 108.6, y: y1, z: 40.42, yaw: 0, rigOffsetY: -0.45, floorY: y1, exitX: 108.6, exitZ: 41.2, exitYaw: 0,
            partnerAnchor: { x: 108.6, y: y1, z: 37.58, yaw: Math.PI, rigOffsetY: -0.45 },
          },
          rates: { energy: 14, composure: 10, fun: 8 }, statusText: 'Resting on the wood courtyard bench beside the atrium fountain...',
        },
        {
          id: 'mall_selfie_atrium', label: 'Take Y2K Flip-Phone Selfie by Courtyard Olive Trees', hint: '+22 Fun & +5 Crown Dispatch Clout', pose: 'selfie',
          anchor: { x: 107.0, y: y1, z: 38.4, yaw: 0.45, floorY: y1, exitX: 107.4, exitZ: 39.2, exitYaw: 0 },
          rates: { fun: 22, composure: 12 }, statusText: 'Snapping candid Y2K mall selfies under the atrium skylight...',
        },
      ],
    });

    // 4 Sculpted Indoor Olive Trees with Hanging Glass Pendant Lanterns (Video 1)
    [
      [106.2, 37.3], [111.0, 37.3], [106.2, 41.2], [111.0, 41.2],
    ].forEach(function (tp) {
      const tr = new THREE.Group();
      tr.position.set(tp[0], y1, tp[1]);
      addPart(tr, kit.g.cyl1, travertineMat, 0.56, 0.48, 0.56, 0, 0.24, 0);
      addPart(tr, kit.g.cyl1, foliageMat, 0.46, 0.14, 0.46, 0, 0.46, 0);
      addPart(tr, kit.g.cyl1, walnutMat, 0.14, 1.65, 0.14, 0, 1.18, 0);
      addPart(tr, kit.g.sphere1, oliveLeafMat, 0.96, 0.72, 0.96, 0, 2.15, 0);
      // Hanging warm glass pendant lantern dangling from olive branch
      addPart(tr, kit.g.cyl1, darkSteelMat, 0.02, 0.34, 0.02, 0.38, 1.88, 0.12);
      addPart(tr, kit.g.sphere1, crystalBulbMat, 0.14, 0.18, 0.14, 0.38, 1.66, 0.12);
      mallGroup.add(tr);
      tagInteractable(tr, 'mall_atrium_fountain');
      addCircle(sharedColliders, tp[0], tp[1], 0.34);
    });

    // Atrium Vertical Fashion Lookbook Poster Stand (106.2, 38.9)
    const atrLookStand = new THREE.Group();
    atrLookStand.position.set(106.2, y1, 38.9);
    atrLookStand.rotation.y = Math.PI * 0.5;
    addPart(atrLookStand, kit.g.box1, darkSteelMat, 0.72, 1.80, 0.12, 0, 0.90, 0);
    addPart(atrLookStand, kit.g.box1, lookbookMatB, 0.62, 1.46, 0.14, 0, 0.95, 0);
    mallGroup.add(atrLookStand);
    tagInteractable(atrLookStand, 'shop_cashier');
    addBox(sharedColliders, 106.2, 38.9, 0.26, 0.76);

    // Concierge / Security Desk (106.4, 42.8), Directory Totem (110.3, 42.8), ATM (111.35, 43.45)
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
          id: 'mall_dir_map', label: 'Check Mall Map & Go to Top-Floor Bistro & Food Court (4F)', hint: 'Directory shortcut up to 4F Bistro Terrace, Food Court & Cinema', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(108.6, 36.4, 0, y4); actCtx.toast('Headed up to 4F Bistro Terrace & Entertainment!'); },
        },
      ],
    });

    // 5C. West 1F: Maison Royale Couture & Handbag Gallery (x = 100.8..105.7, z = 36.8..43.8)
    // Open Archway + Illuminated Storefront Header Sign + EAS Anti-Theft Scanner Gates (Video 1 & Video 4)
    addWallZ(mallGroup, sharedColliders, 0, floorH, 105.8, 36.8, zS, 39.8, 3.0, 0.2, travertineMat);
    addPart(mallGroup, kit.g.box1, makeStoreSignMat('MAISON ROYALE', 'COUTURE · HANDBAGS · MENSWEAR', '#241b1c', '#f8e2a8', '#c8a464'), 0.14, 0.54, 2.75, 105.92, y1 + 3.05, 39.8);
    placeEasSecurityGates(mallGroup, sharedColliders, 105.5, 39.8, y1, 'z', 2.2);

    // Checkered Stone Floor Overlay + Crystal Chandelier (Chandelier hung from mall2Grp so cutaway hides cleanly!)
    const boutiqueChecker = new THREE.Mesh(keepGeo(new THREE.PlaneGeometry(4.65, 6.65)), checkerFloorMat);
    boutiqueChecker.rotation.x = -Math.PI * 0.5;
    boutiqueChecker.position.set(103.3, y1 + 0.008, 40.3);
    boutiqueChecker.receiveShadow = true;
    mallGroup.add(boutiqueChecker);
    placeCrystalChandelier(mall2Grp, 103.3, y2 - 0.18, 40.2, 1.08);

    // Signature Pink Velvet Tufted Lounge Ottoman Bench in center of Boutique (Video 4!)
    const pinkOttoman = new THREE.Group();
    pinkOttoman.position.set(103.35, y1, 40.25);
    addPart(pinkOttoman, kit.g.cushion, pinkOttomanMat, 1.38, 0.28, 0.72, 0, 0.24, 0);
    addPart(pinkOttoman, kit.g.cushion, pinkOttomanMat, 1.30, 0.12, 0.64, 0, 0.41, 0);
    addPart(pinkOttoman, kit.g.cushion, champagneBronzeMat, 1.40, 0.06, 0.74, 0, 0.09, 0);
    [[-0.60, -0.28], [0.60, -0.28], [-0.60, 0.28], [0.60, 0.28]].forEach(function (lp) {
      addPart(pinkOttoman, kit.g.leg, champagneBronzeMat, 0.9, 0.09, 0.9, lp[0], 0, lp[1]);
    });
    // Sculpted Kelly handbag resting on end of ottoman
    if (typeof kit.buildDesignerHandbag === 'function') {
      const ottoBag = kit.buildDesignerHandbag({ mat: creamVelvetMat, trimMat: goldMat, style: 'kelly', scale: 1.05 });
      ottoBag.position.set(0.44, 0.46, 0.04);
      ottoBag.rotation.y = -0.35;
      pinkOttoman.add(ottoBag);
    }
    mallGroup.add(pinkOttoman);
    tagInteractable(pinkOttoman, 'shop_cashier');
    addBox(sharedColliders, 103.35, 40.25, 1.44, 0.78);

    // Oak Folded-Sweater Display Table (Video 1!)
    const sweaterTable = new THREE.Group();
    sweaterTable.position.set(103.35, y1, 38.0);
    addPart(sweaterTable, kit.g.cushion, warmOakMat, 1.45, 0.08, 0.78, 0, 0.78, 0);
    addPart(sweaterTable, kit.g.cushion, walnutMat, 1.25, 0.56, 0.62, 0, 0.46, 0);
    [[-0.60, -0.28], [0.60, -0.28], [-0.60, 0.28], [0.60, 0.28]].forEach(function (lp) {
      addPart(sweaterTable, kit.g.leg, walnutMat, 1.0, 0.20, 1.0, lp[0], 0, lp[1]);
    });
    [
      [-0.44, [crimsonVelvetMat, creamVelvetMat, crimsonVelvetMat]],
      [-0.15, [creamVelvetMat, roseVelvetMat, creamVelvetMat]],
      [0.15, [emeraldVelvetMat, creamVelvetMat, emeraldVelvetMat]],
      [0.44, [navyVelvetMat, creamVelvetMat, navyVelvetMat]],
    ].forEach(function (sw) {
      if (typeof kit.buildFoldedGarmentStack === 'function') {
        const stack = kit.buildFoldedGarmentStack({ colors: sw[1], scale: 0.96 });
        stack.position.set(sw[0], 0.82, 0);
        sweaterTable.add(stack);
      }
    });
    mallGroup.add(sweaterTable);
    tagInteractable(sweaterTable, 'shop_cashier');
    addBox(sharedColliders, 103.35, 38.0, 1.52, 0.84);

    // Plaid Accent Armchair + Fluted Pedestal Displaying Structured 3D Handbags (Video 1)
    const plaidChair = new THREE.Group();
    plaidChair.position.set(101.8, y1, 37.35);
    plaidChair.rotation.y = 0.55;
    addPart(plaidChair, kit.g.cushion, plaidMat, 0.62, 0.34, 0.60, 0, 0.26, 0);
    addPart(plaidChair, kit.g.cushion, plaidMat, 0.62, 0.54, 0.14, 0, 0.56, -0.23);
    addPart(plaidChair, kit.g.cushion, plaidMat, 0.12, 0.36, 0.56, -0.26, 0.44, 0);
    addPart(plaidChair, kit.g.cushion, plaidMat, 0.12, 0.36, 0.56, 0.26, 0.44, 0);
    addPart(plaidChair, kit.g.cyl1, walnutMat, 0.06, 0.14, 0.06, -0.24, 0.07, 0.22);
    addPart(plaidChair, kit.g.cyl1, walnutMat, 0.06, 0.14, 0.06, 0.24, 0.07, 0.22);
    mallGroup.add(plaidChair);
    tagInteractable(plaidChair, 'shop_cashier');
    addBox(sharedColliders, 101.8, 37.35, 0.72, 0.72);

    // Structured 3D Handbags on Travertine Display Pedestals
    [
      { x: 104.85, z: 37.9, bagMat: roseVelvetMat, style: 'quilted' },
      { x: 102.2, z: 42.1, bagMat: espressoDarkMat, style: 'tote' },
    ].forEach(function (hb) {
      const ped = new THREE.Group();
      ped.position.set(hb.x, y1, hb.z);
      addPart(ped, kit.g.cyl1, travertineMat, 0.46, 0.92, 0.46, 0, 0.46, 0);
      addPart(ped, kit.g.cyl1, champagneBronzeMat, 0.48, 0.04, 0.48, 0, 0.93, 0);
      if (typeof kit.buildDesignerHandbag === 'function') {
        const bag = kit.buildDesignerHandbag({ mat: hb.bagMat, trimMat: goldMat, style: hb.style, scale: 1.18 });
        bag.position.set(0, 0.95, 0);
        ped.add(bag);
      }
      mallGroup.add(ped);
      tagInteractable(ped, 'shop_cashier');
      addCircle(sharedColliders, hb.x, hb.z, 0.32);
    });

    // Sculpted Fashion Mannequins (Torso, Shoulders, Waist, Head, Draped Dress/Coat)
    [
      { x: 101.9, z: 39.2, col: roseVelvetMat },
      { x: 105.15, z: 42.0, col: navyVelvetMat },
    ].forEach(function (mq) {
      const mGrp = new THREE.Group();
      mGrp.position.set(mq.x, y1, mq.z);
      addPart(mGrp, kit.g.cyl1, whiteMarbleMat, 0.66, 0.14, 0.66, 0, 0.07, 0);
      addPart(mGrp, kit.g.cyl1, champagneBronzeMat, 0.06, 0.72, 0.06, 0, 0.43, 0);
      addPart(mGrp, kit.g.cone1, mq.col, 0.50, 0.78, 0.44, 0, 0.84, 0);
      addPart(mGrp, kit.g.cyl1, mq.col, 0.34, 0.42, 0.24, 0, 1.24, 0);
      addPart(mGrp, kit.g.cyl1, goldMat, 0.36, 0.04, 0.26, 0, 1.10, 0);
      addPart(mGrp, kit.g.capsule1, mq.col, 0.16, 0.28, 0.16, 0, 1.40, 0, 0, 0, Math.PI * 0.5);
      addPart(mGrp, kit.g.sphere1, creamVelvetMat, 0.15, 0.19, 0.16, 0, 1.62, 0);
      mallGroup.add(mGrp);
      tagInteractable(mGrp, 'shop_cashier');
      addCircle(sharedColliders, mq.x, mq.z, 0.38);
    });

    // Walnut Illuminated Wardrobe Alcoves & Sculpted Garment Hangers (x = 101.15, z = 38.8 & 41.2)
    [38.8, 41.2].forEach(function (rz) {
      const rack = new THREE.Group();
      rack.position.set(101.15, y1, rz);
      addPart(rack, kit.g.box1, walnutMat, 0.48, 2.35, 1.68, -0.18, 1.18, 0);
      addPart(rack, kit.g.box1, warmGlowMat, 0.34, 0.04, 1.56, -0.10, 2.26, 0);
      addPart(rack, kit.g.cyl1, champagneBronzeMat, 0.04, 1.52, 0.04, 0.04, 1.48, 0, Math.PI * 0.5, 0, 0);
      // Cream hatboxes with ribbon & lids on top shelf
      addPart(rack, kit.g.cyl1, creamVelvetMat, 0.26, 0.18, 0.26, -0.08, 2.02, -0.45);
      addPart(rack, kit.g.cyl1, goldMat, 0.27, 0.03, 0.27, -0.08, 2.11, -0.45);
      addPart(rack, kit.g.cushion, roseVelvetMat, 0.28, 0.16, 0.28, -0.08, 2.01, 0.42);
      const coatCols = [roseVelvetMat, emeraldVelvetMat, creamVelvetMat, navyVelvetMat, crimsonVelvetMat];
      for (let hi = 0; hi < 5; hi++) {
        if (typeof kit.buildGarmentHanger === 'function') {
          const grm = kit.buildGarmentHanger({ mat: coatCols[hi], kind: hi % 2 === 0 ? 'coat' : 'dress', scale: 1.05 });
          grm.position.set(0.04, 1.04, -0.56 + hi * 0.28);
          rack.add(grm);
        }
      }
      mallGroup.add(rack);
      tagInteractable(rack, 'shop_cashier');
      addBox(sharedColliders, 101.15, rz, 0.72, 1.72);
    });

    // Fitting Mirror Alcove & Fashion POS Counter ('shop_cashier') + Sculpted Boutique Shopping Bags on Counter!
    const fitMirror = new THREE.Group();
    fitMirror.position.set(101.5, y1, 43.45);
    addPart(fitMirror, kit.g.cushion, champagneBronzeMat, 1.35, 2.2, 0.10, 0, 1.1, 0);
    addPart(fitMirror, kit.g.cushion, mirrorMat, 1.18, 2.02, 0.12, 0, 1.12, -0.02);
    mallGroup.add(fitMirror);
    tagInteractable(fitMirror, 'shop_cashier');
    addBox(sharedColliders, 101.5, 43.45, 1.4, 0.3);

    const fashionPos = kit.buildCashierCounter('shop_cashier', '#4a3520', 'MAISON ROYALE');
    fashionPos.position.set(104.2, y1, 42.9);
    fashionPos.scale.set(0.86, 1, 0.86);
    mallGroup.add(fashionPos);
    tagInteractable(fashionPos, 'shop_cashier');
    addBox(sharedColliders, 104.2, 42.9, 2.0, 0.8);
    // Crisp Gusseted Boutique Shopping Bags with Rope Handles & Tissue Paper perched on POS counter
    if (typeof kit.buildShoppingBag === 'function') {
      const posBagA = kit.buildShoppingBag({ color: '#f4a6b8', accentColor: '#d9b25f', label: 'MAISON', hasTissue: true, scale: 1.08 });
      posBagA.position.set(103.65, y1 + 0.99, 42.85);
      posBagA.rotation.y = Math.PI + 0.18;
      mallGroup.add(posBagA);
      tagInteractable(posBagA, 'shop_cashier');

      const posBagB = kit.buildShoppingBag({ color: '#f7eee4', accentColor: '#c8a464', label: 'ROYALE', hasTissue: true, scale: 1.16 });
      posBagB.position.set(104.65, y1 + 0.99, 42.85);
      posBagB.rotation.y = Math.PI - 0.14;
      mallGroup.add(posBagB);
      tagInteractable(posBagB, 'shop_cashier');
    }

    registerSpot({
      id: 'shop_cashier',
      title: 'Maison Royale Department Store (1F)',
      floor: 0,
      category: 'town',
      shortcut: true,
      x: 104.2, y: y1, z: 41.8,
      radius: 4.2,
      actions: [
        {
          id: 'buy_luxury_bag', label: 'Buy Designer Handbag & Leave With Pink Bag (₡90)', hint: 'Carry real 3D Maison Royale bag · +30 Fun, +20 Poise & +5 Clout', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping && actCtx.shopping.awardStoreBag('maison_royale', 'Maison Royale Designer Handbag', 90, 'fashion', actCtx)) {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 30, composure: 20 });
              recordDispatchGossip(actCtx, 'Royal shopping spree at Galerie Royale Mall turns every head!', 5, 0);
              actCtx.toast('Maison Royale boutique shopping bag in hand! (+30 Fun, +5 Clout)');
            }
          },
        },
        {
          id: 'mall_boutique_lounge', label: 'Hang Out on Pink Velvet Boutique Ottoman', hint: '+14 Fun/s & +12 Poise/s', pose: 'sofa',
          anchor: {
            x: 103.35, y: y1, z: 40.45, yaw: 0, rigOffsetY: -0.46, floorY: y1, exitX: 103.35, exitZ: 41.2, exitYaw: 0,
            partnerAnchor: { x: 103.05, y: y1, z: 40.05, yaw: Math.PI, rigOffsetY: -0.46 },
          },
          rates: { fun: 14, composure: 12, energy: 8 }, statusText: 'Lounging on the pink velvet ottoman under the chandelier...',
        },
        {
          id: 'mall_open_wardrobe', label: 'Try Outfits in Fitting Mirror (Open Wardrobe)', hint: 'Customize gown, tiara & accessories', instant: true,
          onInstant: function () { if (window.CrownSave) window.CrownSave.save(true); window.CrownMenu.go('creator'); },
        },
      ],
    });

    // 5D. East 1F: 1F Restroom (NE), Lumière Fine Jewelry & Aura Sephora Cosmetics
    // North wing partition wall + open Jewelry entrance (36.9..39.0) + B&W Striped Portal framing Sephora entrance (40.8..42.9) (Video 4!)
    addWallZ(mallGroup, sharedColliders, 0, floorH, 111.4, zN, 36.85, null, 0, 0.2, travertineMat);
    addWallZ(mallGroup, sharedColliders, 0, floorH, 111.4, 39.05, 40.0, null, 0, 0.2, travertineMat);
    addPart(mallGroup, kit.g.box1, bwStripeMat, 0.28, floorH - 0.2, 0.85, 111.38, y1 + (floorH - 0.2) * 0.5, 40.35);
    addPart(mallGroup, kit.g.box1, bwStripeMat, 0.28, floorH - 0.2, 0.85, 111.38, y1 + (floorH - 0.2) * 0.5, 43.35);
    addBox(sharedColliders, 111.38, 40.35, 0.30, 0.85);
    addBox(sharedColliders, 111.38, 43.35, 0.30, 1.45);
    addPart(mallGroup, kit.g.box1, bwStripeMat, 0.28, 0.72, 3.8, 111.38, y1 + floorH - 0.42, 41.85);
    addPart(mallGroup, kit.g.box1, makeStoreSignMat('AURA · SEPHORA', 'PERFUMERY & SKINCARE', '#141417', '#ffffff', '#e5e7eb'), 0.14, 0.48, 2.3, 111.24, y1 + 3.12, 41.85);
    placeEasSecurityGates(mallGroup, sharedColliders, 111.8, 41.85, y1, 'z', 1.6);

    // Illuminated Jewelry Storefront Sign & Classical Fluted Columns (z = 37.9)
    addPart(mallGroup, kit.g.box1, makeStoreSignMat('LUMIÈRE JEWELRY', 'HAUTE JOAILLERIE · SWISS', '#1c3234', '#f8e2a8', '#c8a464'), 0.14, 0.48, 2.2, 111.24, y1 + 3.12, 37.9);
    [36.85, 39.05].forEach(function (pz) {
      addPart(mallGroup, kit.g.cyl1, whiteMarbleMat, 0.28, floorH - 0.2, 0.28, 111.38, y1 + (floorH - 0.2) * 0.5, pz);
      addCircle(sharedColliders, 111.38, pz, 0.18);
    });

    // 1F Restroom Enclosure (114.6..116.8, 33.9..36.2)
    addWallZ(mallGroup, sharedColliders, 0, floorH, 114.6, zN, 36.2, 35.1, 1.1, 0.18, whiteMarbleMat);
    addWallX(mallGroup, sharedColliders, 0, floorH, 36.2, 114.6, xR, null, 0, 0.18, whiteMarbleMat);
    placeToilet(mallGroup, sharedColliders, { id: 'mall_toilet_1f', title: '1F Mall Marble Restroom', floor: 0, rustic: false, x: 116.1, y: y1, z: 34.6, yaw: -Math.PI * 0.5 });
    placeVanitySink(mallGroup, sharedColliders, { id: 'mall_sink_1f', title: '1F Mall Vanity Sink', floor: 0, rustic: false, x: 115.6, y: y1, z: 35.75, yaw: Math.PI });

    // Lumière Fine Jewelry: Octagonal Glass Display Islands + Velvet Consultation Barstools + Mirrors + Chandelier (Video 1)
    placeCrystalChandelier(mall2Grp, 113.8, y2 - 0.18, 38.0, 0.92);
    [
      { x: 112.9, z: 37.6, gemMat: goldMat },
      { x: 115.2, z: 37.6, gemMat: neonCyanMat },
      { x: 114.1, z: 39.2, gemMat: roseVelvetMat },
    ].forEach(function (jv, idx) {
      const vit = new THREE.Group();
      vit.position.set(jv.x, y1, jv.z);
      addPart(vit, kit.g.cyl1, whiteMarbleMat, 1.15, 0.88, 0.78, 0, 0.44, 0);
      addPart(vit, kit.g.cyl1, vitrineGlassMat, 1.08, 0.50, 0.70, 0, 1.13, 0);
      addPart(vit, kit.g.cyl1, champagneBronzeMat, 1.12, 0.04, 0.74, 0, 1.40, 0);
      addPart(vit, kit.g.torus1, jv.gemMat, 0.15, 0.15, 0.15, -0.22, 0.98, 0, Math.PI * 0.3, 0, 0);
      addPart(vit, kit.g.octa1 || kit.g.sphere1, goldMat, 0.16, 0.16, 0.16, 0.20, 1.01, 0);
      // Tabletop consultation mirror on first & second vitrine
      if (idx < 2) {
        addPart(vit, kit.g.cyl1, mirrorMat, 0.22, 0.26, 0.04, 0, 1.56, 0);
        addPart(vit, kit.g.cyl1, creamVelvetMat, 0.34, 0.56, 0.34, 0, 0.28, 0.64);
        addPart(vit, kit.g.cyl1, champagneBronzeMat, 0.08, 0.50, 0.08, 0, 0.25, 0.64);
      }
      mallGroup.add(vit);
      tagInteractable(vit, 'mall_jewelry');
      addBox(sharedColliders, jv.x, jv.z, 1.25, 0.9);
    });
    registerSpot({
      id: 'mall_jewelry',
      title: 'Lumière Fine Jewelry & Watch Salon (1F)',
      floor: 0,
      category: 'town',
      x: 114.0, y: y1, z: 38.4,
      radius: 3.4,
      actions: [{
        id: 'buy_mall_tiara', label: 'Purchase Diamond Necklace & Carry Lumière Bag (₡160)', hint: 'Carry emerald-and-gold Lumière bag · +35 Poise, +24 Fun & +7 Clout', instant: true,
        onInstant: function (actCtx) {
          if (actCtx.shopping && actCtx.shopping.awardStoreBag('lumiere', 'Diamond Necklace & Swiss Watch', 160, 'jewelry', actCtx)) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 35, fun: 24 });
            recordDispatchGossip(actCtx, 'Sparkling haute joaillerie acquired at Lumière inside Galerie Royale!', 7, 0);
            actCtx.toast('Diamond & Swiss watch packed in a Lumière shopping bag! (+35 Poise, +7 Clout)');
          }
        },
      }],
    });

    // Aura Cosmetics / Sephora: Matte Charcoal Bays, Lathe Perfume Flacons, Beauty Portraits & Stone Tester Island (Video 4!)
    const sephoraEastBay = addPart(mallGroup, kit.g.cushion, espressoDarkMat, 0.42, 2.25, 3.2, 116.38, y1 + 1.12, 41.85);
    const sephoraSouthBay = addPart(mallGroup, kit.g.cushion, espressoDarkMat, 3.4, 2.25, 0.42, 114.2, y1 + 1.12, 43.72);
    tagInteractable(sephoraEastBay, 'mall_cosmetics');
    tagInteractable(sephoraSouthBay, 'mall_cosmetics');
    addBox(sharedColliders, 116.38, 41.85, 0.5, 3.25);
    addBox(sharedColliders, 114.2, 43.72, 3.45, 0.48);

    // 3 Backlit Beauty Portraits mounted above charcoal wall bays (Video 4)
    [40.8, 41.85, 42.9].forEach(function (pz) {
      const pFrame = addPart(mallGroup, kit.g.cushion, beautyPortraitMat, 0.06, 0.84, 0.72, 116.14, y1 + 2.74, pz);
      tagInteractable(pFrame, 'mall_cosmetics');
    });

    // Real LatheGeometry crystal perfume flacons & apothecary jars on Sephora illuminated bays
    const sephoraShelves = new THREE.Group();
    const fragCols = [0xf59e0b, 0xf472b6, 0xfef3c7, 0xc084fc, 0x38bdf8];
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 6; col++) {
        if (typeof kit.buildPerfumeFlacon === 'function') {
          const flE = kit.buildPerfumeFlacon({ color: fragCols[(row + col) % 5], crystalCap: col % 2 === 0, scale: 1.05 });
          flE.position.set(116.10, y1 + 0.84 + row * 0.54, 40.55 + col * 0.52);
          flE.rotation.y = -Math.PI * 0.5;
          sephoraShelves.add(flE);

          const flS = kit.buildPerfumeFlacon({ color: fragCols[(row * 2 + col + 1) % 5], crystalCap: col % 2 === 1, scale: 1.05 });
          flS.position.set(112.8 + col * 0.52, y1 + 0.84 + row * 0.54, 43.44);
          flS.rotation.y = Math.PI;
          sephoraShelves.add(flS);
        }
      }
    }
    mallGroup.add(sephoraShelves);
    tagInteractable(sephoraShelves, 'mall_cosmetics');

    // Stone Fragrance Tester Island with Amber Pump Bottles, Crystal Flacons & Countertop Mirror (Video 4 close-up!)
    const fragTable = new THREE.Group();
    fragTable.position.set(113.5, y1, 41.7);
    addPart(fragTable, kit.g.cushion, darkSteelMat, 1.38, 0.84, 0.84, 0, 0.42, 0);
    addPart(fragTable, kit.g.cushion, whiteMarbleMat, 1.44, 0.08, 0.90, 0, 0.86, 0);
    addPart(fragTable, kit.g.cyl1, champagneBronzeMat, 0.38, 0.04, 0.38, 0, 0.91, 0);
    addPart(fragTable, kit.g.cyl1, mirrorMat, 0.24, 0.28, 0.04, 0.42, 1.04, 0);
    [[-0.38, -0.20, 'pump'], [-0.18, -0.20, 'crystal'], [-0.38, 0.20, 'pump'], [-0.18, 0.20, 'crystal'], [0.02, 0, 'pump']].forEach(function (bp, bi) {
      if (typeof kit.buildPerfumeFlacon === 'function') {
        const bottle = kit.buildPerfumeFlacon({
          mat: bp[2] === 'pump' ? amberGlassMat : roseVelvetMat,
          kind: bp[2] === 'pump' ? 'pump' : 'perfume',
          crystalCap: bp[2] === 'crystal',
          scale: 1.15,
        });
        bottle.position.set(bp[0], 0.895, bp[1]);
        bottle.rotation.y = bi * 0.35;
        fragTable.add(bottle);
      }
    });
    mallGroup.add(fragTable);
    tagInteractable(fragTable, 'mall_cosmetics');
    addBox(sharedColliders, 113.5, 41.7, 1.5, 0.95);

    registerSpot({
      id: 'mall_cosmetics',
      title: 'Aura · Sephora Beauty & Fragrance Bar (1F)',
      floor: 0,
      category: 'town',
      x: 114.2, y: y1, z: 42.0,
      radius: 3.4,
      actions: [
        {
          id: 'buy_perfume', label: 'Buy Rose Oud Perfume & Leave With Sephora Bag (₡45)', hint: 'Carry sleek black-and-white Aura Sephora bag · +22 Poise, +18 Hygiene', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping && actCtx.shopping.awardStoreBag('sephora', 'Rose Oud Perfume & Lipstick Set', 45, 'beauty', actCtx)) {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 22, hygiene: 18, fun: 14 });
              actCtx.toast('Signature perfume & Aura Sephora bag in hand! (+22 Poise, +18 Bath)');
            }
          },
        },
        {
          id: 'mall_cosmetics_sample', label: 'Test Skincare Pump Testers & Mirror Glow-Up', hint: '+16 Poise/s & +14 Hygiene/s', pose: 'admire_mirror',
          anchor: { x: 112.4, y: y1, z: 41.7, yaw: Math.PI * 0.5, floorY: y1, exitX: 112.0, exitZ: 41.7, exitYaw: -Math.PI * 0.5 },
          rates: { composure: 16, hygiene: 14, fun: 10 }, statusText: 'Sampling botanical skincare & misting fragrance testers...',
        },
      ],
    });

    // -----------------------------------------------------------
    // 6. 2F INTERIOR: GOURMET SUPERMARKET, BOOKSTORE ROTUNDA, STARBUCKS COFFEEHOUSE & KIOSK
    // -----------------------------------------------------------
    // 6A. West 2F: Le Marché Gourmet Supermarket & Pharmacy
    addPart(mall2Grp, kit.g.box1, makeStoreSignMat('LE MARCHÉ · PHARMACY', 'ORGANIC MARKET & TONICS', '#1b3d2b', '#f8f2e4', '#86efac'), 0.14, 0.48, 2.5, 105.0, y2 + 3.05, 40.8);
    [36.4, 38.8, 41.2].forEach(function (czItem) {
      const cl = kit.buildBeverageCooler();
      cl.position.set(96.95, y2, czItem);
      cl.rotation.y = Math.PI * 0.5;
      mall2Grp.add(cl);
      tagInteractable(cl, 'mall_supermarket');
      addUpperColliderBox(f2Colliders, 96.95, czItem, 0.85, 1.35);
    });

    const grocColors = [0xd94848, 0x3ba86b, 0xf2c94c, 0x4b93d6, 0xe879f9];
    [99.6, 101.6].forEach(function (ax, aIdx) {
      const gondola = new THREE.Group();
      gondola.position.set(ax, y2, 39.2);
      addPart(gondola, kit.g.cushion, marketTileMat, 0.56, 1.75, 2.8, 0, 0.88, 0);
      [0.55, 1.05, 1.55].forEach(function (sy, sIdx) {
        addPart(gondola, kit.g.cushion, warmOakMat, 0.68, 0.05, 2.84, 0, sy, 0);
        if (typeof kit.buildRetailProduct === 'function') {
          const kinds = ['bottle', 'can', 'jar', 'carton', 'produce'];
          for (let k = 0; k < 6; k++) {
            [-0.23, 0.23].forEach(function (ox, sideIdx) {
              const kind = kinds[(k + sIdx + aIdx + sideIdx) % kinds.length];
              const pr = kit.buildRetailProduct(kind, { color: grocColors[(k + sIdx + sideIdx) % 5], scale: 0.92 });
              pr.position.set(ox, sy + 0.02, -1.05 + k * 0.42);
              pr.rotation.y = ox > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
              gondola.add(pr);
            });
          }
        }
      });
      mall2Grp.add(gondola);
      tagInteractable(gondola, 'mall_supermarket');
      addUpperColliderBox(f2Colliders, ax, 39.2, 0.70, 2.9);
    });

    [98.4, 99.1].forEach(function (cxCart) {
      const cart = typeof kit.buildShoppingCart === 'function'
        ? kit.buildShoppingCart({ accentColor: 0x15803d, filled: true, scale: 0.96 })
        : new THREE.Group();
      cart.position.set(cxCart, y2, 42.6);
      mall2Grp.add(cart);
      tagInteractable(cart, 'mall_supermarket');
      addUpperColliderBox(f2Colliders, cxCart, 42.6, 0.58, 0.78);
    });
    const pharmDesk = kit.buildCashierCounter('mall_supermarket', '#25523b', 'PHARMACY · POS');
    pharmDesk.position.set(103.8, y2, 42.8);
    pharmDesk.scale.set(0.86, 1, 0.86);
    mall2Grp.add(pharmDesk);
    tagInteractable(pharmDesk, 'mall_supermarket');
    addUpperColliderBox(f2Colliders, 103.8, 42.8, 2.0, 0.8);
    [103.2, 103.65, 104.25].forEach(function (px, pi) {
      if (pi === 2 && typeof kit.buildShoppingBag === 'function') {
        const gBag = kit.buildShoppingBag({ color: '#1b3d2b', accentColor: '#86efac', label: 'LE MARCHE', hasTissue: true, scale: 0.96 });
        gBag.position.set(px, y2 + 0.96, 42.78);
        mall2Grp.add(gBag);
        tagInteractable(gBag, 'mall_supermarket');
      } else if (typeof kit.buildPerfumeFlacon === 'function') {
        const btl = kit.buildPerfumeFlacon({ color: pi === 0 ? 0x16a34a : 0x38bdf8, kind: 'pump', scale: 1.08 });
        btl.position.set(px, y2 + 0.96, 42.78);
        mall2Grp.add(btl);
        tagInteractable(btl, 'mall_supermarket');
      }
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
          id: 'mall_market_grab_cart', label: 'Push Green Le Marché Shopping Trolley', hint: 'Wheel a rolling trolley through Le Marché aisles, then pay at Pharmacy POS', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.pickCart('le_marche', actCtx);
          },
        },
        {
          id: 'mall_market_pick_basket', label: 'Pick Up Green Le Marché Handheld Basket', hint: 'Shop shelves & chillers with basket, then pay at Pharmacy POS', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.pickBasket('le_marche', actCtx);
          },
        },
        {
          id: 'mall_buy_groceries', label: 'Put Artisan Fruit, Brioche & Sparkling Juice in Basket / Trolley (₡16)', hint: 'Add gourmet groceries to cart · Pay at Checkout POS', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('le_marche', { id: 'le_marche_fruit', name: 'Artisan Produce & Brioche', price: 16, category: 'grocery', nutrition: 34 }, actCtx);
          },
        },
        {
          id: 'mall_buy_cheese_cider', label: 'Put Artisanal Cheese & Sparkling Cider in Basket / Trolley (₡20)', hint: 'Add chilled charcuterie & sparkling cider · Pay at Checkout POS', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('le_marche', { id: 'le_marche_cheese', name: 'Artisanal Cheese & Sparkling Cider', price: 20, category: 'grocery', nutrition: 30 }, actCtx);
          },
        },
        {
          id: 'mall_buy_vitamins', label: 'Put Pharmacy Wellness Tonic in Basket / Trolley (₡18)', hint: 'Add botanical elixir & vitamins to cart · Pay at Checkout POS', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) actCtx.shopping.addToBasket('le_marche', { id: 'le_marche_tonic', name: 'Botanical Wellness Elixir', price: 18, category: 'beauty', nutrition: 14 }, actCtx);
          },
        },
        {
          id: 'mall_market_checkout', label: 'Pay & Bag Le Marché Groceries at POS', hint: 'Checks out your basket/trolley (or grabs a ₡36 gourmet bag) to carry home!', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping) {
              actCtx.shopping.checkoutBasket('le_marche', actCtx, {
                name: 'Le Marché Gourmet Hamper',
                cost: 36,
                category: 'grocery',
                boost: { hunger: 32, energy: 18, fun: 16 },
                toast: 'Fresh fruit, gelato & botanical tonic packed in a Le Marché bag!',
              });
            }
          },
        },
      ],
    });

    // 6B. South 2F Atrium Bridge: Macaron Kiosk + Floral Tier Display
    const kiosk2F = new THREE.Group();
    kiosk2F.position.set(108.6, y2, 43.15);
    addPart(kiosk2F, kit.g.cushion, creamVelvetMat, 2.2, 0.92, 0.72, 0, 0.46, 0);
    const macDome = new THREE.Mesh(keepGeo(new THREE.SphereGeometry(0.42, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5)), vitrineGlassMat);
    macDome.position.set(-0.46, 0.96, 0);
    kiosk2F.add(macDome);
    // Tiered colorful macaron stand + glazed porcelain flower vase inside kiosk
    addPart(kiosk2F, kit.g.cyl1, goldMat, 0.38, 0.03, 0.38, -0.46, 0.98, 0);
    addPart(kiosk2F, kit.g.cyl1, roseVelvetMat, 0.28, 0.055, 0.28, -0.46, 1.02, 0);
    addPart(kiosk2F, kit.g.cyl1, neonCyanMat, 0.21, 0.055, 0.21, -0.46, 1.08, 0);
    addPart(kiosk2F, kit.g.cyl1, goldMat, 0.14, 0.055, 0.14, -0.46, 1.14, 0);
    addPart(kiosk2F, kit.g.vaseUrn, roseVelvetMat, 1.25, 1.25, 1.25, 0.62, 0.96, 0);
    addPart(kiosk2F, kit.g.sphere1, oliveLeafMat, 0.34, 0.24, 0.34, 0.62, 1.38, 0);
    addPart(kiosk2F, kit.g.sphere1, roseVelvetMat, 0.18, 0.16, 0.18, 0.54, 1.48, 0.06);
    addPart(kiosk2F, kit.g.sphere1, creamVelvetMat, 0.16, 0.15, 0.16, 0.70, 1.48, -0.05);
    if (typeof kit.buildShoppingBag === 'function') {
      const mBag = kit.buildShoppingBag({ color: '#f9a8d4', accentColor: '#c8a464', label: 'MACARON', hasTissue: true, scale: 0.95 });
      mBag.position.set(0.18, 0.96, 0.02);
      kiosk2F.add(mBag);
    }
    addPart(kiosk2F, kit.g.cushion, champagneBronzeMat, 2.3, 0.08, 0.78, 0, 0.94, 0);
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
      actions: [
        {
          id: 'mall_buy_macaron_bag', label: 'Buy Boxed Macarons & Take Pink Gift Bag (₡24)', hint: 'Carry pastel Macaron Kiosk shopping bag home (+22 Fun, +16 Poise)', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping && actCtx.shopping.awardStoreBag('macaron', 'Boxed Rose & Pistachio Macarons', 24, 'grocery', actCtx)) {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 22, composure: 16 });
              actCtx.toast('Ribbon-tied box of macarons tucked inside a pastel gift bag!');
            }
          },
        },
        {
          id: 'mall_buy_macarons', label: 'Order Macaron Plate & Tea to Eat Now (₡22)', hint: 'Carry real 3D pastry tray · Sit anywhere to eat (+36 Food, +18 Fun)', instant: true,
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
        },
      ],
    });

    // 6C. East 2F: "BOOKS & COFFEE" (Circular Rotunda Bookstore North + Starbucks Roastery South + 2F Restroom)
    addUpperWallZ(mall2Grp, f2Colliders, y2, floorH, 114.6, zN, 36.2, 35.1, 1.1, 0.18, whiteMarbleMat);
    addUpperWallX(mall2Grp, f2Colliders, y2, floorH, 36.2, 114.6, xR, null, 0, 0.18, whiteMarbleMat);
    placeToilet(mall2Grp, f2Colliders, { id: 'mall_toilet_2f', title: '2F Mall Restroom', floor: 2, rustic: false, x: 116.1, y: y2, z: 34.6, yaw: -Math.PI * 0.5 });
    placeVanitySink(mall2Grp, f2Colliders, { id: 'mall_sink_2f', title: '2F Mall Vanity Sink', floor: 2, rustic: false, x: 115.6, y: y2, z: 35.75, yaw: Math.PI });

    // Overhead Bookstore Sign Header at East Atrium Gallery
    addPart(mall2Grp, kit.g.box1, makeStoreSignMat('BOOKS & COFFEE', 'LIBRAIRIE · COURONNE ROASTERS', '#2f2219', '#f7e5be', '#c8a464'), 0.14, 0.52, 2.8, 111.35, y2 + 3.05, 38.4);

    // Walnut Bookshelves along East Wall (x = 116.1, z = 37.2, 39.1)
    [37.2, 39.1].forEach(function (bz) {
      const sh = kit.buildBookshelf('mall_bookstore', false);
      sh.position.set(116.1, y2, bz);
      sh.rotation.y = -Math.PI * 0.5;
      mall2Grp.add(sh);
      tagInteractable(sh, 'mall_bookstore');
      addUpperColliderBox(f2Colliders, 116.1, bz, 0.55, 1.7);
    });

    // Signature Tiered Circular Book Rotunda Table Overflowing with Sculpted Hardcover Books (Video 1!)
    const bookRotunda = new THREE.Group();
    bookRotunda.position.set(114.1, y2, 38.0);
    addPart(bookRotunda, kit.g.cyl1, warmOakMat, 1.38, 0.72, 1.38, 0, 0.36, 0);
    addPart(bookRotunda, kit.g.cyl1, warmOakMat, 0.86, 0.32, 0.86, 0, 0.88, 0);
    addPart(bookRotunda, kit.g.box1, darkSteelMat, 0.34, 0.24, 0.05, 0, 1.16, 0);
    if (typeof kit.buildHardcoverBook === 'function') {
      const rotMats = [crimsonVelvetMat, navyVelvetMat, emeraldVelvetMat, goldMat, roseVelvetMat];
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const bk = kit.buildHardcoverBook({ coverMat: rotMats[i % 5], height: 0.25, depth: 0.20 });
        bk.position.set(Math.cos(a) * 0.50, 0.75, Math.sin(a) * 0.50);
        bk.rotation.set(Math.PI * 0.5, -a, 0);
        bookRotunda.add(bk);
      }
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const bk2 = kit.buildHardcoverBook({ coverMat: rotMats[(i + 2) % 5], height: 0.23, depth: 0.18 });
        bk2.position.set(Math.cos(a) * 0.28, 1.07, Math.sin(a) * 0.28);
        bk2.rotation.set(Math.PI * 0.5, -a, 0);
        bookRotunda.add(bk2);
      }
    }
    mall2Grp.add(bookRotunda);
    tagInteractable(bookRotunda, 'mall_bookstore');
    addUpperColliderBox(f2Colliders, 114.1, 38.0, 1.44, 1.44);

    const readChair = kit.buildArmchair({ tone: 'emerald' });
    readChair.position.set(112.1, y2, 38.6);
    readChair.rotation.y = Math.PI * 0.5;
    mall2Grp.add(readChair);
    tagInteractable(readChair, 'mall_bookstore');
    addUpperColliderBox(f2Colliders, 112.1, 38.6, 0.9, 0.9);

    registerSpot({
      id: 'mall_bookstore',
      title: 'Librairie "Books & Coffee" Rotunda (2F)',
      floor: 2,
      category: 'town',
      x: 113.6, y: y2, z: 38.4,
      radius: 3.6,
      actions: [
        {
          id: 'mall_read_book', label: 'Browse Book Rotunda & Read in Armchair', hint: '+18 Poise/s & +12 Fun/s', pose: 'sit_read',
          anchor: { x: 112.1, y: y2, z: 38.6, yaw: Math.PI * 0.5, rigOffsetY: -0.45, floorY: y2, exitX: 111.5, exitZ: 38.6, exitYaw: -Math.PI * 0.5 },
          rates: { composure: 18, fun: 12, energy: 6 }, statusText: 'Reading hardcover novels at 2F Books & Coffee...',
        },
        {
          id: 'mall_browse_rotunda', label: 'Flip Through New Hardcovers on Book Table', hint: '+14 Fun/s & +12 Poise/s', pose: 'browse_shelf',
          anchor: { x: 113.0, y: y2, z: 37.8, yaw: Math.PI * 0.5, floorY: y2, exitX: 112.2, exitZ: 37.8, exitYaw: -Math.PI * 0.5 },
          rates: { fun: 14, composure: 12 }, statusText: 'Browsing art monographs and bestsellers on the round display...',
        },
        {
          id: 'mall_buy_stationery', label: 'Buy Hardcover Novel & Leave With Bookstore Bag (₡32)', hint: 'Carry Librairie shopping bag · +22 Poise & +16 Fun', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping && actCtx.shopping.awardStoreBag('bookstore', 'Hardcover Novel & Fountain Pen', 32, 'books', actCtx)) {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 22, fun: 16 });
              actCtx.toast('Wrapped a hardcover edition and fountain pen in a Librairie bag! (+22 Poise)');
            }
          },
        },
      ],
    });

    // 6D. East 2F South: Starbucks-Inspired Couronne Coffeehouse Espresso Bar (Video 4!)
    const sbCounter = new THREE.Group();
    sbCounter.position.set(114.2, y2, 42.6);
    addPart(sbCounter, kit.g.cushion, woodSlatMat, 3.3, 0.94, 0.72, 0, 0.47, 0);
    addPart(sbCounter, kit.g.cushion, warmOakMat, 3.38, 0.08, 0.78, 0, 0.96, 0);
    addPart(sbCounter, kit.g.cushion, warmGlowMat, 3.24, 0.05, 0.04, 0, 0.88, -0.37);
    // Double-group commercial espresso machine + steam wands + cup warmer (Video 4!)
    addPart(sbCounter, kit.g.cushion, darkSteelMat, 0.68, 0.44, 0.42, -0.95, 1.22, 0.05);
    addPart(sbCounter, kit.g.cushion, chromeMat, 0.64, 0.16, 0.44, -0.95, 1.32, 0.05);
    [-1.08, -0.82].forEach(function (ex) {
      addPart(sbCounter, kit.g.cyl1, chromeMat, 0.07, 0.08, 0.07, ex, 1.18, -0.14);
      addPart(sbCounter, kit.g.cyl1, creamVelvetMat, 0.07, 0.09, 0.07, ex, 1.05, -0.14);
    });
    // Glass pastry display case + sculpted curved croissants & frosted cake + cup organizer caddy
    addPart(sbCounter, kit.g.cushion, vitrineGlassMat, 0.82, 0.42, 0.46, 0.10, 1.21, 0);
    addPart(sbCounter, kit.g.croissant, goldMat, 1.15, 1.15, 1.15, -0.12, 1.05, 0, Math.PI * 0.48, 0.2, 0);
    addPart(sbCounter, kit.g.croissant, warmOakMat, 1.15, 1.15, 1.15, 0.10, 1.05, 0.04, Math.PI * 0.48, -0.25, 0);
    addPart(sbCounter, kit.g.cyl1, roseVelvetMat, 0.14, 0.08, 0.14, 0.30, 1.05, -0.02);
    // Wooden condiment/cup/lid caddy + sculpted iced coffee cups
    addPart(sbCounter, kit.g.cushion, warmOakMat, 0.48, 0.22, 0.24, 1.08, 1.11, 0.04);
    if (typeof kit.buildRetailProduct === 'function') {
      const cA = kit.buildRetailProduct('cup', { mat: creamVelvetMat, scale: 0.96 });
      cA.position.set(0.96, 1.20, 0.04);
      sbCounter.add(cA);
      const cB = kit.buildRetailProduct('cup', { mat: starbucksGreenMat, scale: 0.96 });
      cB.position.set(1.18, 1.20, 0.04);
      sbCounter.add(cB);
    }
    mall2Grp.add(sbCounter);
    tagInteractable(sbCounter, 'mall_coffeehouse');
    addUpperColliderBox(f2Colliders, 114.2, 42.6, 3.4, 0.85);

    // Overhead Chalkboard Menu + Circular Green Coffee Logo Emblem on East Wall (116.45, 42.6)
    const sbMenuMesh = addPart(mall2Grp, kit.g.box1, coffeeMenuMat, 0.12, 1.05, 2.15, 116.52, y2 + 2.25, 42.4);
    const sbLogoMesh = addPart(mall2Grp, kit.g.cyl1, coffeeLogoMat, 0.78, 0.08, 0.78, 116.50, y2 + 3.05, 40.95, 0, 0, Math.PI * 0.5);
    tagInteractable(sbMenuMesh, 'mall_coffeehouse');
    tagInteractable(sbLogoMesh, 'mall_coffeehouse');

    // Cozy 2F Café Bistro Table (112.4, 41.0)
    const sbTbl = new THREE.Group();
    sbTbl.position.set(112.4, y2, 41.0);
    addPart(sbTbl, kit.g.cyl1, darkSteelMat, 0.09, 0.74, 0.09, 0, 0.37, 0);
    addPart(sbTbl, kit.g.cyl1, warmOakMat, 0.74, 0.06, 0.74, 0, 0.76, 0);
    if (typeof kit.buildRetailProduct === 'function') {
      const tcA = kit.buildRetailProduct('cup', { mat: starbucksGreenMat, scale: 0.92 });
      tcA.position.set(-0.14, 0.79, 0.06);
      sbTbl.add(tcA);
      const tcB = kit.buildRetailProduct('mug', { mat: creamVelvetMat, scale: 0.92 });
      tcB.position.set(0.14, 0.79, -0.06);
      sbTbl.add(tcB);
    }
    mall2Grp.add(sbTbl);
    tagInteractable(sbTbl, 'mall_coffeehouse');
    addUpperColliderBox(f2Colliders, 112.4, 41.0, 0.85, 0.85);

    registerSpot({
      id: 'mall_coffeehouse',
      title: 'Couronne Coffeehouse & Espresso Bar (2F)',
      floor: 2,
      category: 'meals',
      x: 113.8, y: y2, z: 41.6,
      radius: 3.4,
      actions: [
        {
          id: 'mall_order_matcha', label: 'Order Iced Matcha / Caramel Frappuccino (₡12)', hint: 'Carry real 3D Iced Coffee Cup · +24 Food, +18 Energy', instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 12) return actCtx.toast('Need ₡12 Crowns.');
            actCtx.game.money -= 12;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hunger: 24, energy: 18, fun: 12 });
            if (actCtx.playerCtrl && actCtx.playerCtrl.actor) {
              actCtx.playerCtrl.actor.carriedItem = 'icedCoffee';
              if (actCtx.playerCtrl.actor.heldProps && actCtx.playerCtrl.actor.heldProps.icedCoffee) {
                actCtx.playerCtrl.actor.heldProps.icedCoffee.visible = true;
              }
            }
            actCtx.toast('Barista poured a fresh Iced Oat Latte! (+24 Food, +18 Energy)');
          },
        },
        {
          id: 'mall_coffee_sit', label: 'Sip Espresso & Croissant at 2F Café Table', hint: '+18 Energy/s & +14 Fun/s', pose: 'drink_sip',
          carriedItem: 'icedCoffee',
          anchor: { x: 111.75, y: y2, z: 41.0, yaw: Math.PI * 0.5, rigOffsetY: -0.45, floorY: y2, exitX: 111.3, exitZ: 41.0, exitYaw: -Math.PI * 0.5 },
          rates: { energy: 18, fun: 14, hunger: 12 }, statusText: 'Sipping artisan roast coffee at the 2F Roastery bar...',
        },
        {
          id: 'mall_coffee_takeaway_bag', label: 'Buy Take-Home Coffee Beans & Pastry Gift Bag (₡20)', hint: 'Carry branded Couronne Coffeehouse shopping bag (+22 Fun)', instant: true,
          onInstant: function (actCtx) {
            if ((actCtx.game.money || 0) < 20) return actCtx.toast('Need ₡20 Crowns.');
            actCtx.game.money -= 20;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 22 });
            if (actCtx.shopping) actCtx.shopping.awardStoreBag('coffeehouse', 'Couronne Roast Beans & Pastries');
          },
        },
      ],
    });

    // -----------------------------------------------------------
    // 7. 3F INTERIOR: AETHER TECH, VINYL & RECORDS LOUNGE, SPORT & HAIR/WIG SALON
    // -----------------------------------------------------------
    // 7A. West 3F-North: Aether Electronics & Tech Flagship
    addPart(mall3Grp, kit.g.box1, makeStoreSignMat('AETHER TECH', 'SERIES X · STUDIO AUDIO', '#111827', '#7ce7ff', '#38bdf8'), 0.14, 0.46, 2.3, 101.65, y3 + 3.05, 36.2);
    const techWallFrame = addPart(mall3Grp, kit.g.box1, darkSteelMat, 0.14, 2.2, 4.4, 96.48, y3 + 1.85, 39.2);
    const techWallScreen = addPart(mall3Grp, kit.g.box1, techScreenMat, 0.16, 1.98, 4.18, 96.51, y3 + 1.85, 39.2);
    tagInteractable(techWallFrame, 'mall_tech');
    tagInteractable(techWallScreen, 'mall_tech');

    [
      { x: 98.8, z: 38.0 },
      { x: 98.8, z: 41.4 },
    ].forEach(function (tt) {
      const tbl = new THREE.Group();
      tbl.position.set(tt.x, y3, tt.z);
      addPart(tbl, kit.g.cushion, warmOakMat, 1.75, 0.08, 0.92, 0, 0.86, 0);
      addPart(tbl, kit.g.cushion, warmOakMat, 0.08, 0.84, 0.82, -0.78, 0.42, 0);
      addPart(tbl, kit.g.cushion, warmOakMat, 0.08, 0.84, 0.82, 0.78, 0.42, 0);
      if (typeof kit.buildRetailProduct === 'function') {
        const lap = kit.buildRetailProduct('laptop', { screenMat: techScreenMat, scale: 1.05 });
        lap.position.set(-0.46, 0.90, 0);
        tbl.add(lap);
        const hph = kit.buildRetailProduct('headphones', { mat: neonCyanMat, scale: 1.08 });
        hph.position.set(0.12, 0.90, 0.02);
        tbl.add(hph);
        const gp = kit.buildRetailProduct('gamepad', { mat: neonPinkMat, scale: 1.08 });
        gp.position.set(0.56, 0.90, 0.04);
        tbl.add(gp);
      }
      mall3Grp.add(tbl);
      tagInteractable(tbl, 'mall_tech');
      addUpperColliderBox(f3Colliders, tt.x, tt.z, 1.82, 1.0);
    });

    const techBar = kit.buildCashierCounter('mall_tech', '#1f2937', 'AETHER GENIUS BAR');
    techBar.position.set(99.2, y3, 35.0);
    techBar.scale.set(0.86, 1, 0.86);
    mall3Grp.add(techBar);
    tagInteractable(techBar, 'mall_tech');
    addUpperColliderBox(f3Colliders, 99.2, 35.0, 2.0, 0.8);
    if (typeof kit.buildShoppingBag === 'function') {
      const techBag = kit.buildShoppingBag({ color: '#1f2937', accentColor: '#38bdf8', label: 'AETHER', hasTissue: false, scale: 1.04 });
      techBag.position.set(98.7, y3 + 0.96, 35.0);
      mall3Grp.add(techBag);
      tagInteractable(techBag, 'mall_tech');
    }

    registerSpot({
      id: 'mall_tech',
      title: 'Aether Electronics & Tech Flagship (3F)',
      floor: 3,
      category: 'town',
      shortcut: true,
      x: 99.8, y: y3, z: 39.6,
      radius: 4.2,
      actions: [
        {
          id: 'mall_buy_phone', label: 'Buy Aether Pro Smartphone & Take Tech Bag (₡140)', hint: 'Carry charcoal Aether Tech bag · +34 Fun, +16 Poise & +4 Clout', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping && actCtx.shopping.awardStoreBag('aether', 'Aether Pro Smartphone & Studio Headphones', 140, 'tech', actCtx)) {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 34, composure: 16 });
              recordDispatchGossip(actCtx, 'Royal Princess unboxed the newest Aether Pro at 3F Tech Flagship!', 4, 0);
              actCtx.toast('New Aether Pro smartphone packed in your Aether Tech bag! (+34 Fun, +4 Clout)');
            }
          },
        },
        {
          id: 'mall_demo_tech', label: 'Test Spatial Audio & Studio Displays', hint: '+16 Fun/s & +8 Poise/s', pose: 'work_station',
          anchor: { x: 98.8, y: y3, z: 39.0, yaw: Math.PI, floorY: y3, exitX: 100.2, exitZ: 39.4, exitYaw: 0 },
          rates: { fun: 16, composure: 8 }, statusText: 'Trying the newest gadgets at Aether Tech Store...',
        },
      ],
    });

    // 7A-2. Mid-West 3F: "VINYL & RECORDS" Boutique Lounge
    addUpperWallZ(mall3Grp, f3Colliders, y3, floorH, 101.4, 37.2, zS, 40.4, 2.2, 0.16, walnutMat);
    addPart(mall3Grp, kit.g.box1, makeStoreSignMat('VINYL & RECORDS', 'HI-FI LISTENING LOUNGE', '#1b1718', '#fde68a', '#f59e0b'), 0.14, 0.46, 2.2, 101.52, y3 + 3.05, 40.4);

    // Charcoal Accent Wall on South Wall displaying 3x2 Framed Album Art Covers & Grooved Vinyl LPs
    const vWall = addPart(mall3Grp, kit.g.box1, espressoDarkMat, 3.6, 2.45, 0.16, 103.5, y3 + 1.38, 43.76);
    tagInteractable(vWall, 'mall_vinyl');
    const albumCols = [roseVelvetMat, neonCyanMat, goldMat, crimsonVelvetMat, emeraldVelvetMat, neonPinkMat];
    for (let ai = 0; ai < 6; ai++) {
      const ax = 102.45 + (ai % 3) * 1.02;
      const ay = y3 + (ai < 3 ? 2.12 : 1.48);
      const slv = addPart(mall3Grp, kit.g.box1, albumCols[ai], 0.48, 0.48, 0.05, ax, ay, 43.65);
      const dsc = addPart(mall3Grp, kit.g.cyl1, espressoDarkMat, 0.34, 0.03, 0.34, ax + 0.18, ay, 43.62, Math.PI * 0.5, 0, 0);
      tagInteractable(slv, 'mall_vinyl');
      tagInteractable(dsc, 'mall_vinyl');
    }

    // 2 Black Metal LP Record Crates packed with sculpted vinyl sleeves + protruding LPs
    const vinylCols = [0xf43f5e, 0x38bdf8, 0xfacc15, 0xa855f7, 0x10b981, 0xfb923c];
    [102.5, 104.3].forEach(function (vx, cIdx) {
      const cr = new THREE.Group();
      cr.position.set(vx, y3, 42.45);
      addPart(cr, kit.g.cushion, darkSteelMat, 1.05, 0.46, 0.56, 0, 0.68, 0);
      addPart(cr, kit.g.cyl1, darkSteelMat, 0.05, 0.52, 0.05, -0.44, 0.26, -0.20);
      addPart(cr, kit.g.cyl1, darkSteelMat, 0.05, 0.52, 0.05, 0.44, 0.26, -0.20);
      addPart(cr, kit.g.cyl1, darkSteelMat, 0.05, 0.52, 0.05, -0.44, 0.26, 0.20);
      addPart(cr, kit.g.cyl1, darkSteelMat, 0.05, 0.52, 0.05, 0.44, 0.26, 0.20);
      if (typeof kit.buildRetailProduct === 'function') {
        for (let k = 0; k < 7; k++) {
          const lp = kit.buildRetailProduct('vinyl', { color: vinylCols[(k + cIdx * 2) % 6], scale: 1.04 });
          lp.position.set(-0.36 + k * 0.12, 0.88, 0);
          lp.rotation.z = 0.14;
          cr.add(lp);
        }
      }
      mall3Grp.add(cr);
      tagInteractable(cr, 'mall_vinyl');
      addUpperColliderBox(f3Colliders, vx, 42.45, 1.12, 0.65);
    });

    // Mid-Century Walnut Turntable Credenza + Spinning Vinyl Disc + Dual Hi-Fi Speakers
    const ttCredenza = new THREE.Group();
    ttCredenza.position.set(103.5, y3, 38.0);
    addPart(ttCredenza, kit.g.cushion, walnutMat, 2.0, 0.58, 0.58, 0, 0.49, 0);
    [[-0.86, -0.22], [0.86, -0.22], [-0.86, 0.22], [0.86, 0.22]].forEach(function (lp) {
      addPart(ttCredenza, kit.g.leg, warmOakMat, 0.9, 0.20, 0.9, lp[0], 0, lp[1]);
    });
    addPart(ttCredenza, kit.g.cushion, warmOakMat, 0.52, 0.07, 0.42, -0.35, 0.82, 0);
    addPart(ttCredenza, kit.g.cyl1, chromeMat, 0.02, 0.26, 0.02, -0.16, 0.88, -0.02, Math.PI * 0.48, 0.25, 0);
    addPart(ttCredenza, kit.g.cushion, darkSteelMat, 0.32, 0.72, 0.34, -0.82, 1.14, 0);
    addPart(ttCredenza, kit.g.cushion, darkSteelMat, 0.32, 0.72, 0.34, 0.82, 1.14, 0);
    addPart(ttCredenza, kit.g.cyl1, warmOakMat, 0.22, 0.04, 0.22, -0.82, 1.24, 0.17, Math.PI * 0.5, 0, 0);
    addPart(ttCredenza, kit.g.cyl1, warmOakMat, 0.22, 0.04, 0.22, 0.82, 1.24, 0.17, Math.PI * 0.5, 0, 0);
    mall3Grp.add(ttCredenza);
    tagInteractable(ttCredenza, 'mall_vinyl');
    addUpperColliderBox(f3Colliders, 103.5, 38.0, 2.08, 0.66);

    const vinylDiscMesh = new THREE.Mesh(keepGeo(new THREE.CylinderGeometry(0.16, 0.16, 0.014, 14)), espressoDarkMat);
    vinylDiscMesh.position.set(103.15, y3 + 0.865, 38.0);
    vinylDiscMesh.userData.noMerge = true;
    vinylDiscMesh.userData.noFreeze = true;
    dynamicNodes.push(vinylDiscMesh);
    mall3Grp.add(vinylDiscMesh);
    tagInteractable(vinylDiscMesh, 'mall_vinyl');

    registerSpot({
      id: 'mall_vinyl',
      title: 'Vinyl & Records Hi-Fi Listening Lounge (3F)',
      floor: 3,
      category: 'town',
      x: 103.5, y: y3, z: 40.4,
      radius: 3.4,
      actions: [
        {
          id: 'mall_browse_vinyl', label: 'Flip Through Vinyl Crates & Listen to Hi-Fi', hint: '+22 Fun/s & +10 Poise/s', pose: 'browse_shelf',
          anchor: { x: 103.4, y: y3, z: 41.6, yaw: 0, floorY: y3, exitX: 103.4, exitZ: 40.6, exitYaw: Math.PI },
          rates: { fun: 22, composure: 10 }, statusText: 'Crate-digging classic vinyl LPs & spinning synth records...',
        },
        {
          id: 'mall_buy_vinyl', label: 'Buy Gold Vinyl LP & Take Records Bag (₡36)', hint: 'Carry Vinyl & Records boutique bag · +28 Fun & +3 Clout', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping && actCtx.shopping.awardStoreBag('vinyl', 'Riviera Gold-Pressing Vinyl LP', 36, 'music', actCtx)) {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 28, composure: 12 });
              recordDispatchGossip(actCtx, 'Scored a rare gold-pressing vinyl LP at 3F Vinyl & Records!', 3, 0);
              actCtx.toast('Rare Riviera Gold-Pressing LP bagged! (+28 Fun, +3 Clout)');
            }
          },
        },
      ],
    });

    // 7B. South 3F Bridge: Toy, Plush & Royal Souvenir Kiosk (with real Plush Bears & Gift Bags!)
    const toyKiosk = new THREE.Group();
    toyKiosk.position.set(108.6, y3, 43.15);
    addPart(toyKiosk, kit.g.cushion, warmOakMat, 2.2, 0.88, 0.72, 0, 0.44, 0);
    addPart(toyKiosk, kit.g.cushion, creamVelvetMat, 2.28, 0.06, 0.78, 0, 0.88, 0);
    if (typeof kit.buildRetailProduct === 'function') {
      const bearA = kit.buildRetailProduct('plush', { color: 0xc8935c, scale: 1.05 });
      bearA.position.set(-0.62, 0.88, 0);
      toyKiosk.add(bearA);
      const bearB = kit.buildRetailProduct('plush', { mat: roseVelvetMat, scale: 1.0 });
      bearB.position.set(0.0, 0.88, 0);
      toyKiosk.add(bearB);
    }
    if (typeof kit.buildShoppingBag === 'function') {
      const toyBag = kit.buildShoppingBag({ color: '#38bdf8', accentColor: '#fde68a', label: 'TOYBOX', hasTissue: true, scale: 1.05 });
      toyBag.position.set(0.62, 0.88, 0);
      toyKiosk.add(toyBag);
    }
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
        id: 'mall_buy_plush', label: 'Buy Crown Teddy Bear & Take Toybox Bag (₡28)', hint: 'Carry sky-blue Royal Toybox shopping bag · +28 Fun & +8 Poise', instant: true,
        onInstant: function (actCtx) {
          if (actCtx.shopping && actCtx.shopping.awardStoreBag('toys', 'Velvet Crown Teddy Bear', 28, 'gifts', actCtx)) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 28, composure: 8 });
            actCtx.toast('Wrapped a velvet plush bear in your sky-blue Toybox bag! (+28 Fun)');
          }
        },
      }],
    });

    // 7C. East 3F North: Atelier Sport & Sculpted Sneaker Wall
    const shoeWallBacking = addPart(mall3Grp, kit.g.box1, darkSteelMat, 0.14, 2.4, 3.6, 116.45, y3 + 1.35, 36.2);
    tagInteractable(shoeWallBacking, 'mall_sports');
    const sneakerWallGrp = new THREE.Group();
    const shoeColors = [0xf8fafc, 0xff5e7e, 0x38bdf8, 0xfacc15];
    for (let si = 0; si < 12; si++) {
      const row = Math.floor(si / 4);
      const col = si % 4;
      const sx = 116.22;
      const sy = y3 + 0.68 + row * 0.56;
      const sz = 35.0 + col * 0.78;
      addPart(sneakerWallGrp, kit.g.box1, chromeMat, 0.28, 0.025, 0.34, sx, sy - 0.02, sz);
      if (typeof kit.buildSneaker === 'function') {
        const snk = kit.buildSneaker({ upperColor: shoeColors[si % 4], accentColor: 0x1e293b, scale: 1.05 });
        snk.position.set(sx, sy, sz);
        sneakerWallGrp.add(snk);
      }
    }
    mall3Grp.add(sneakerWallGrp);
    tagInteractable(sneakerWallGrp, 'mall_sports');

    const sportBench = new THREE.Group();
    sportBench.position.set(113.6, y3, 36.4);
    addPart(sportBench, kit.g.cushion, warmOakMat, 1.42, 0.12, 0.65, 0, 0.38, 0);
    [[-0.58, -0.24], [0.58, -0.24], [-0.58, 0.24], [0.58, 0.24]].forEach(function (lp) {
      addPart(sportBench, kit.g.leg, darkSteelMat, 1.0, 0.34, 1.0, lp[0], 0, lp[1]);
    });
    addPart(sportBench, kit.g.cyl1, emeraldVelvetMat, 0.18, 0.8, 0.18, -0.45, 0.46, 0, 0, 0, Math.PI * 0.5);
    if (typeof kit.buildSneaker === 'function') {
      const snA = kit.buildSneaker({ upperColor: 0xf43f5e, scale: 1.05 });
      snA.position.set(0.24, 0.44, 0);
      snA.rotation.y = 0.28;
      sportBench.add(snA);
      const snB = kit.buildSneaker({ upperColor: 0x38bdf8, scale: 1.05 });
      snB.position.set(0.42, 0.44, 0.08);
      snB.rotation.y = -0.22;
      sportBench.add(snB);
    }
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
        id: 'mall_buy_sneakers', label: 'Buy Riviera Sneakers & Carry Sport Bag (₡75)', hint: 'Carry Atelier Sport sneaker bag · +28 Fun & +14 Energy', instant: true,
        onInstant: function (actCtx) {
          if (actCtx.shopping && actCtx.shopping.awardStoreBag('sports', 'Limited-Edition Riviera Sneakers', 75, 'fashion', actCtx)) {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 28, energy: 14, composure: 8 });
            actCtx.toast('Laced up fresh sneakers & packed the box in your Atelier Sport bag! (+28 Fun)');
          }
        },
      }],
    });

    // 7D. East 3F South: Lumina Hair, Wig & Beauty Salon
    addUpperWallX(mall3Grp, f3Colliders, y3, floorH, 39.0, 112.8, xR, null, 0, 0.18, travertineMat);
    addPart(mall3Grp, kit.g.box1, makeStoreSignMat('LUMINA HAIR & WIGS', 'STYLING · BLOWOUTS · NAILS', '#422030', '#fce7f3', '#f472b6'), 0.14, 0.46, 2.3, 111.45, y3 + 3.05, 41.4);

    // Illuminated Oak Wig & Hair Display Shelving Wall along South Wall
    const wigWall = new THREE.Group();
    wigWall.position.set(114.3, y3, 43.65);
    addPart(wigWall, kit.g.cushion, warmOakMat, 3.6, 2.35, 0.36, 0, 1.18, 0);
    addPart(wigWall, kit.g.cushion, warmGlowMat, 3.4, 0.04, 0.32, 0, 2.28, -0.02);
    mall3Grp.add(wigWall);
    tagInteractable(wigWall, 'mall_salon');
    addUpperColliderBox(f3Colliders, 114.3, 43.65, 3.65, 0.44);

    // 8 Styled Wig Mannequin Heads across diverse hair colors & textures
    (function stockWigDisplayWall() {
      const wigColors = [0xf2d179, 0x261a14, 0xb84a28, 0x5c3621, 0x1a171c, 0xd49b5c, 0x8c2f44, 0x3f2419];
      const headMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xf4dfd4, roughness: 0.42 }));
      for (let wi = 0; wi < 8; wi++) {
        const wx = 112.95 + (wi % 4) * 0.90;
        const wy = y3 + (wi < 4 ? 1.56 : 0.92);
        const wz = 43.46;
        const wm = new THREE.Group();
        wm.position.set(wx, wy, wz);
        addPart(wm, kit.g.cyl1, champagneBronzeMat, 0.08, 0.14, 0.08, 0, 0.06, 0);
        addPart(wm, kit.g.sphere1, headMat, 0.12, 0.15, 0.12, 0, 0.20, 0);
        const hMat = keepMat(new THREE.MeshStandardMaterial({ color: wigColors[wi], roughness: 0.56 }));
        if (wi % 3 === 0) {
          addPart(wm, kit.g.sphere1, hMat, 0.18, 0.16, 0.16, 0, 0.25, 0);
          addPart(wm, kit.g.sphere1, hMat, 0.10, 0.10, 0.10, -0.11, 0.34, 0);
          addPart(wm, kit.g.sphere1, hMat, 0.10, 0.10, 0.10, 0.11, 0.34, 0);
        } else if (wi % 3 === 1) {
          addPart(wm, kit.g.cyl1, hMat, 0.15, 0.28, 0.15, 0, 0.18, 0.02);
        } else {
          addPart(wm, kit.g.sphere1, hMat, 0.17, 0.18, 0.16, 0, 0.24, 0.01);
          addPart(wm, kit.g.cyl1, hMat, 0.16, 0.22, 0.12, 0, 0.10, 0.04);
        }
        mall3Grp.add(wm);
        tagInteractable(wm, 'mall_salon');
      }
    })();

    // Arched Styling Vanities + Reclining Chairs + Rolling Salon Tool Trolley
    [40.2, 42.1].forEach(function (sz) {
      if (typeof kit.buildDressingVanity === 'function') {
        const sv = kit.buildDressingVanity('mall_salon', 'rose');
        sv.position.set(115.6, y3, sz);
        sv.rotation.y = -Math.PI * 0.5;
        mall3Grp.add(sv);
        tagInteractable(sv, 'mall_salon');
        addUpperColliderBox(f3Colliders, 115.6, sz, 0.8, 1.45);
      }
    });
    const salonTrolley = new THREE.Group();
    salonTrolley.position.set(114.4, y3, 41.2);
    [0.14, 0.44, 0.74].forEach(function (ty) {
      addPart(salonTrolley, kit.g.cushion, darkSteelMat, 0.40, 0.05, 0.34, 0, ty, 0);
    });
    [[-0.17, -0.14], [0.17, -0.14], [-0.17, 0.14], [0.17, 0.14]].forEach(function (tp) {
      addPart(salonTrolley, kit.g.cyl1, chromeMat, 0.025, 0.76, 0.025, tp[0], 0.40, tp[1]);
      addPart(salonTrolley, kit.g.sphere1, darkSteelMat, 0.04, 0.04, 0.04, tp[0], 0.03, tp[1]);
    });
    addPart(salonTrolley, kit.g.cyl1, roseVelvetMat, 0.09, 0.16, 0.09, -0.06, 0.86, 0);
    if (typeof kit.buildPerfumeFlacon === 'function') {
      const serum = kit.buildPerfumeFlacon({ color: 0xf472b6, kind: 'pump', scale: 0.95 });
      serum.position.set(0.09, 0.78, 0);
      salonTrolley.add(serum);
    }
    mall3Grp.add(salonTrolley);
    tagInteractable(salonTrolley, 'mall_salon');
    addUpperColliderBox(f3Colliders, 114.4, 41.2, 0.44, 0.40);

    const nailBar = new THREE.Group();
    nailBar.position.set(112.5, y3, 42.0);
    addPart(nailBar, kit.g.cushion, whiteMarbleMat, 1.35, 0.82, 0.62, 0, 0.41, 0);
    addPart(nailBar, kit.g.cyl1, champagneBronzeMat, 0.36, 0.46, 0.36, 0, 0.23, -0.58);
    [roseVelvetMat, neonPinkMat, goldMat, creamVelvetMat].forEach(function (pm, pi) {
      addPart(nailBar, kit.g.cyl1, pm, 0.07, 0.12, 0.07, -0.42 + pi * 0.15, 0.88, -0.10);
    });
    addPart(nailBar, kit.g.pillow, roseVelvetMat, 0.32, 0.10, 0.26, 0.38, 0.87, 0.06);
    addPart(nailBar, kit.g.pillow, creamVelvetMat, 0.30, 0.08, 0.24, 0.38, 0.96, 0.06);
    mall3Grp.add(nailBar);
    tagInteractable(nailBar, 'mall_salon');
    addUpperColliderBox(f3Colliders, 112.5, 42.0, 1.4, 0.82);

    registerSpot({
      id: 'mall_salon',
      title: 'Lumina Hair, Wig & Beauty Salon (3F)',
      floor: 3,
      category: 'town',
      x: 114.0, y: y3, z: 41.2,
      radius: 3.6,
      actions: [
        {
          id: 'mall_salon_glam', label: 'Wig Install, Blowout & Take Salon Gift Bag (₡50)', hint: '+36 Hygiene, +30 Poise & Silk Haircare Bag', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.shopping && actCtx.shopping.awardStoreBag('salon', 'Silk Haircare Serum & Wig Care Kit', 50, 'beauty', actCtx)) {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hygiene: 36, composure: 30, fun: 18 });
              recordDispatchGossip(actCtx, 'Fresh gloss blowout & silk wig install spotted leaving Lumina Salon!', 4, 0);
              actCtx.toast('Salon blowout complete & Lumina Salon gift bag in hand! (+36 Bath, +30 Poise)');
            }
          },
        },
        {
          id: 'mall_salon_sit', label: 'Relax in Salon Styling Chair', hint: '+18 Poise/s & +14 Hygiene/s', pose: 'sit',
          anchor: { x: 114.6, y: y3, z: 40.2, yaw: Math.PI * 0.5, rigOffsetY: -0.46, floorY: y3, exitX: 113.5, exitZ: 40.2, exitYaw: -Math.PI * 0.5 },
          rates: { composure: 18, hygiene: 14, fun: 12 }, statusText: 'Getting pampered at Lumina Hair & Wig Salon...',
        },
      ],
    });

    // 8. 4F INTERIOR: FOOD COURT, STRING-LIT BISTRO TERRACE, ARCADE & CINEMA
    const fcCounter = addPart(mall4Grp, kit.g.cushion, darkSteelMat, 0.95, 1.02, 7.2, 97.0, y4 + 0.51, 38.8);
    addPart(mall4Grp, kit.g.cushion, whiteMarbleMat, 1.02, 0.08, 7.28, 97.0, y4 + 1.04, 38.8);
    const fcMenu = addPart(mall4Grp, kit.g.cushion, foodMenuMat, 0.14, 1.35, 5.2, 96.52, y4 + 2.45, 38.8);
    addPart(mall4Grp, kit.g.cushion, vitrineGlassMat, 0.55, 0.52, 6.4, 97.2, y4 + 1.34, 38.8);
    tagInteractable(fcCounter, 'mall_food_court');
    tagInteractable(fcMenu, 'mall_food_court');
    [36.2, 37.9, 39.6, 41.3].forEach(function (fz, fi) {
      const trayCols = [crimsonVelvetMat, goldMat, roseVelvetMat, neonCyanMat];
      const fItem = addPart(mall4Grp, kit.g.cushion, trayCols[fi], 0.42, 0.14, 0.65, 97.1, y4 + 1.16, fz);
      tagInteractable(fItem, 'mall_food_court');
    });
    addUpperColliderBox(f4Colliders, 96.9, 38.8, 1.35, 7.3);

    const fcSeatDefs = [
      { tx: 100.2, tz: 38.2 },
      { tx: 100.2, tz: 41.4 },
      { tx: 102.6, tz: 38.2 },
    ];
    const fcChairMatrices = [];
    const fcChairSeatMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xb87544, roughness: 0.58 }));
    fcSeatDefs.forEach(function (ft) {
      const fcTbl = new THREE.Group();
      addPart(fcTbl, kit.g.cyl1, whiteMarbleMat, 1.10, 0.08, 1.10, ft.tx, y4 + 0.76, ft.tz);
      addPart(fcTbl, kit.g.cyl1, darkSteelMat, 0.14, 0.74, 0.14, ft.tx, y4 + 0.37, ft.tz);
      mall4Grp.add(fcTbl);
      tagInteractable(fcTbl, 'mall_food_court');
      addUpperColliderBox(f4Colliders, ft.tx, ft.tz, 1.20, 1.20);
      [-0.74, 0.74].forEach(function (dx) {
        escDum.position.set(ft.tx + dx, y4 + 0.44, ft.tz);
        escDum.rotation.set(0, 0, 0);
        escDum.scale.set(0.44, 0.10, 0.44);
        escDum.updateMatrix();
        fcChairMatrices.push(escDum.matrix.clone());
        escDum.position.set(ft.tx + dx + (dx < 0 ? -0.18 : 0.18), y4 + 0.68, ft.tz);
        escDum.scale.set(0.08, 0.42, 0.42);
        escDum.updateMatrix();
        fcChairMatrices.push(escDum.matrix.clone());
        addPart(mall4Grp, kit.g.cyl1, darkSteelMat, 0.08, 0.42, 0.08, ft.tx + dx, y4 + 0.21, ft.tz);
      });
    });
    if (fcChairMatrices.length) {
      const fcChairs = new THREE.InstancedMesh(kit.g.cushion, fcChairSeatMat, fcChairMatrices.length);
      for (let i = 0; i < fcChairMatrices.length; i++) fcChairs.setMatrixAt(i, fcChairMatrices[i]);
      fcChairs.computeBoundingBox();
      fcChairs.computeBoundingSphere();
      mall4Grp.add(fcChairs);
      tagInteractable(fcChairs, 'mall_food_court');
    }
    (function stockFoodCourt() {
      const fcColMat = keepMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.42 }));
      const fcTrays = new THREE.InstancedMesh(kit.g.cushion, fcColMat, 6);
      const fcBowls = new THREE.InstancedMesh(kit.g.cyl1, fcColMat, 6);
      const fcBoba = new THREE.InstancedMesh(kit.g.cyl1, fcColMat, 6);
      const fCol = new THREE.Color();
      fcSeatDefs.forEach(function (ft, ti) {
        [-0.26, 0.26].forEach(function (dx, si) {
          const idx = ti * 2 + si;
          escDum.position.set(ft.tx + dx, y4 + 0.81, ft.tz);
          escDum.rotation.set(0, 0, 0);
          escDum.scale.set(0.32, 0.025, 0.24);
          escDum.updateMatrix();
          fcTrays.setMatrixAt(idx, escDum.matrix);
          fCol.setHex(si === 0 ? 0x22262e : 0x8b1e35);
          fcTrays.setColorAt(idx, fCol);

          escDum.position.set(ft.tx + dx - 0.04, y4 + 0.85, ft.tz);
          escDum.rotation.set(0, 0, 0);
          escDum.scale.set(0.16, 0.07, 0.16);
          escDum.updateMatrix();
          fcBowls.setMatrixAt(idx, escDum.matrix);
          fCol.setHex([0xf2b857, 0xfff8ef, 0xe86b52][ti % 3]);
          fcBowls.setColorAt(idx, fCol);

          escDum.position.set(ft.tx + dx + 0.09, y4 + 0.89, ft.tz + 0.06);
          escDum.rotation.set(0, 0, 0);
          escDum.scale.set(0.065, 0.14, 0.065);
          escDum.updateMatrix();
          fcBoba.setMatrixAt(idx, escDum.matrix);
          fCol.setHex([0xf79be0, 0x7ce7ff, 0xd4a373][(ti + si) % 3]);
          fcBoba.setColorAt(idx, fCol);
        });
      });
      [fcTrays, fcBowls, fcBoba].forEach(function (im) {
        if (im.instanceColor) im.instanceColor.needsUpdate = true;
        im.computeBoundingBox();
        im.computeBoundingSphere();
        mall4Grp.add(im);
        tagInteractable(im, 'mall_food_court');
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
            x: 99.46, y: y4, z: 38.2, yaw: Math.PI * 0.5, rigOffsetY: -0.45, floorY: y4, exitX: 98.4, exitZ: 38.2, exitYaw: 0,
            partnerAnchor: { x: 100.94, y: y4, z: 38.2, yaw: -Math.PI * 0.5, rigOffsetY: -0.45 },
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

    // 8B. South 4F Overlook: LE JARDIN SKYVIEW TERRACE BISTRO
    addPart(mall4Grp, kit.g.box1, makeStoreSignMat('LE JARDIN BISTRO', 'TERRACE DINING · WINE & FARE', '#233227', '#fef3c7', '#d8b264'), 2.6, 0.44, 0.12, 106.4, y4 + 2.78, 43.82);

    [
      { bx: 104.2, bz: 42.6 },
      { bx: 107.6, bz: 42.6 },
    ].forEach(function (bt) {
      const bTbl = new THREE.Group();
      bTbl.position.set(bt.bx, y4, bt.bz);
      addPart(bTbl, kit.g.cyl1, darkSteelMat, 0.10, 0.74, 0.10, 0, 0.37, 0);
      addPart(bTbl, kit.g.cushion, creamVelvetMat, 0.96, 0.14, 0.96, 0, 0.75, 0);
      addPart(bTbl, kit.g.cushion, darkSteelMat, 0.14, 0.16, 0.04, 0, 0.89, 0);
      addPart(bTbl, kit.g.cyl1, vitrineGlassMat, 0.07, 0.16, 0.07, -0.22, 0.89, 0.12);
      addPart(bTbl, kit.g.cyl1, vitrineGlassMat, 0.07, 0.16, 0.07, 0.22, 0.89, -0.12);
      addPart(bTbl, kit.g.cyl1, crystalBulbMat, 0.06, 0.08, 0.06, 0.12, 0.86, 0.14);
      [-0.72, 0.72].forEach(function (dx) {
        addPart(bTbl, kit.g.cushion, warmOakMat, 0.40, 0.06, 0.40, dx, 0.45, 0);
        addPart(bTbl, kit.g.pillow, warmOakMat, 0.38, 0.42, 0.07, dx + (dx < 0 ? -0.16 : 0.16), 0.67, 0, 0, Math.PI * 0.5, 0);
        addPart(bTbl, kit.g.cyl1, darkSteelMat, 0.06, 0.44, 0.06, dx, 0.22, 0);
      });
      mall4Grp.add(bTbl);
      tagInteractable(bTbl, 'mall_bistro_terrace');
      addUpperColliderBox(f4Colliders, bt.bx, bt.bz, 1.1, 1.05);
    });

    [105.9, 109.2].forEach(function (px) {
      const pl = new THREE.Group();
      pl.position.set(px, y4, 41.72);
      addPart(pl, kit.g.cushion, warmOakMat, 0.92, 0.46, 0.38, 0, 0.23, 0);
      addPart(pl, kit.g.sphere1, oliveLeafMat, 0.46, 0.48, 0.32, -0.16, 0.64, 0);
      addPart(pl, kit.g.sphere1, oliveLeafMat, 0.48, 0.54, 0.34, 0.14, 0.68, 0);
      mall4Grp.add(pl);
      tagInteractable(pl, 'mall_bistro_terrace');
      addUpperColliderBox(f4Colliders, px, 41.72, 0.96, 0.42);
    });
    [103.0, 109.2].forEach(function (sx) {
      addPart(mall4Grp, kit.g.cyl1, darkSteelMat, 0.06, 2.55, 0.06, sx, y4 + 1.28, 41.75);
    });
    addPart(mall4Grp, kit.g.cyl1, darkSteelMat, 0.025, 6.2, 0.025, 106.1, y4 + 2.48, 41.75, 0, 0, Math.PI * 0.5);
    for (let bi = 0; bi < 9; bi++) {
      const lx = 103.3 + bi * 0.70;
      const sag = Math.sin((bi / 8) * Math.PI) * 0.14;
      addPart(mall4Grp, kit.g.sphere1, crystalBulbMat, 0.075, 0.09, 0.075, lx, y4 + 2.44 - sag, 41.75);
    }

    registerSpot({
      id: 'mall_bistro_terrace',
      title: 'Le Jardin Skyview Terrace Bistro (4F)',
      floor: 4,
      category: 'meals',
      x: 105.9, y: y4, z: 42.6,
      radius: 3.6,
      actions: [
        {
          id: 'mall_bistro_dine', label: 'Dine Under Bistro String Lights (Table Service)', hint: '+24 Food/s, +18 Poise/s & +14 Fun/s', pose: 'eat',
          anchor: {
            x: 103.48, y: y4, z: 42.6, yaw: Math.PI * 0.5, rigOffsetY: -0.45, floorY: y4, exitX: 102.6, exitZ: 42.6, exitYaw: -Math.PI * 0.5,
            partnerAnchor: { x: 104.92, y: y4, z: 42.6, yaw: -Math.PI * 0.5, rigOffsetY: -0.45 },
          },
          rates: { hunger: 24, composure: 18, fun: 14 }, statusText: 'Enjoying candlelit bistro dining overlooking the 4-storey atrium...',
        },
        {
          id: 'mall_bistro_order', label: 'Order Steak Frites, Rosé & Crème Brûlée (₡38)', hint: 'Waiter brings 3D Gourmet Meal Tray (+62 Food, +18 Poise)', instant: true,
          onInstant: function (actCtx) {
            if (actCtx.orderFood) {
              actCtx.orderFood({
                id: 'mall_bistro_steak',
                name: 'Terrace Bistro Steak Frites & Rosé',
                cost: 38,
                nutrition: 62,
                fun: 22,
                plateHex: 0x991b1b,
                soupHex: 0xfde68a,
                drinkHex: 0xfb7185,
                mode: 'meal',
              }, actCtx);
            }
          },
        },
      ],
    });

    placeSofa(mall4Grp, f4Colliders, { id: 'mall_4f_lounge', title: '4F Atrium Skyview Sofa', floor: 4, x: 110.2, y: y4, z: 43.25, yaw: Math.PI, tone: 'champagne', w: 1.5 });

    // 8C. East 4F North: Starlight Arcade, Neon Photo Booth & 4F Restroom
    addUpperWallZ(mall4Grp, f4Colliders, y4, floorH, 114.6, zN, 36.2, 35.1, 1.1, 0.18, whiteMarbleMat);
    addUpperWallX(mall4Grp, f4Colliders, y4, floorH, 36.2, 114.6, xR, null, 0, 0.18, whiteMarbleMat);
    placeToilet(mall4Grp, f4Colliders, { id: 'mall_toilet_4f', title: '4F Food Court Restroom', floor: 4, rustic: false, x: 116.1, y: y4, z: 34.6, yaw: -Math.PI * 0.5 });
    placeVanitySink(mall4Grp, f4Colliders, { id: 'mall_sink_4f', title: '4F Food Court Vanity', floor: 4, rustic: false, x: 115.6, y: y4, z: 35.75, yaw: Math.PI });

    [
      { x: 111.9, z: 34.45, glow: neonPinkMat },
      { x: 112.75, z: 34.45, glow: neonCyanMat },
      { x: 113.6, z: 34.45, glow: neonGreenMat },
    ].forEach(function (ac) {
      const cab = new THREE.Group();
      cab.position.set(ac.x, y4, ac.z);
      addPart(cab, kit.g.cushion, arcadeFloorMat, 0.66, 1.02, 0.64, 0, 0.51, 0);
      addPart(cab, kit.g.cushion, arcadeFloorMat, 0.64, 0.86, 0.46, 0, 1.44, -0.08);
      addPart(cab, kit.g.cushion, ac.glow, 0.54, 0.44, 0.06, 0, 1.28, 0.16, -0.22, 0, 0);
      addPart(cab, kit.g.cushion, ac.glow, 0.60, 0.20, 0.16, 0, 1.78, 0.20);
      addPart(cab, kit.g.cyl1, chromeMat, 0.02, 0.10, 0.02, -0.12, 1.06, 0.22);
      addPart(cab, kit.g.sphere1, ac.glow, 0.04, 0.04, 0.04, -0.12, 1.12, 0.22);
      mall4Grp.add(cab);
      tagInteractable(cab, 'mall_arcade');
      addUpperColliderBox(f4Colliders, ac.x, ac.z, 0.7, 0.68);
    });
    const prizeCab = new THREE.Group();
    prizeCab.position.set(114.25, y4, 34.45);
    addPart(prizeCab, kit.g.cushion, arcadeFloorMat, 0.58, 0.88, 0.58, 0, 0.44, 0);
    addPart(prizeCab, kit.g.cushion, vitrineGlassMat, 0.52, 0.82, 0.52, 0, 1.28, 0);
    addPart(prizeCab, kit.g.cushion, arcadeFloorMat, 0.60, 0.12, 0.60, 0, 1.72, 0);
    if (typeof kit.buildRetailProduct === 'function') {
      const pBear = kit.buildRetailProduct('plush', { mat: roseVelvetMat, scale: 0.72 });
      pBear.position.set(0, 0.94, 0);
      prizeCab.add(pBear);
    }
    mall4Grp.add(prizeCab);
    tagInteractable(prizeCab, 'mall_arcade');
    addUpperColliderBox(f4Colliders, 114.25, 34.45, 0.62, 0.62);

    const photoBooth = new THREE.Group();
    photoBooth.position.set(115.7, y4, 37.8);
    addPart(photoBooth, kit.g.cushion, darkSteelMat, 1.35, 2.25, 1.35, 0, 1.12, 0);
    addPart(photoBooth, kit.g.cushion, neonPinkMat, 1.2, 0.24, 0.08, -0.04, 2.08, -0.66);
    addPart(photoBooth, kit.g.cushion, roseVelvetMat, 0.08, 1.8, 0.9, -0.68, 0.9, 0.15);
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

    // 8D. East 4F South: Royale Boutique Cinema
    addUpperWallX(mall4Grp, f4Colliders, y4, floorH, 39.1, 112.9, xR, null, 0, 0.18, cinemaFloorMat);
    const cineFloorOverlay = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(5.2, 0.04, 4.6)), cinemaFloorMat);
    cineFloorOverlay.position.set(114.1, y4 + 0.02, 41.5);
    mall4Grp.add(cineFloorOverlay);

    addPart(mall4Grp, kit.g.box1, darkSteelMat, 0.14, 2.35, 3.8, 116.46, y4 + 1.85, 41.5);
    const mallCineScreen = addPart(mall4Grp, kit.g.box1, cinemaScreenMat, 0.16, 2.1, 3.55, 116.42, y4 + 1.85, 41.5);
    mallCineScreen.userData.noMerge = true;
    dynamicNodes.push(mallCineScreen);
    tagInteractable(mallCineScreen, 'mall_cinema');

    [40.4, 41.5, 42.6].forEach(function (czSeat) {
      const seat = new THREE.Group();
      seat.position.set(113.5, y4, czSeat);
      addPart(seat, kit.g.cushion, crimsonVelvetMat, 0.62, 0.44, 0.64, 0, 0.22, 0);
      addPart(seat, kit.g.cushion, crimsonVelvetMat, 0.16, 0.72, 0.64, -0.24, 0.56, 0);
      mall4Grp.add(seat);
      tagInteractable(seat, 'mall_cinema');
      addUpperColliderBox(f4Colliders, 113.5, czSeat, 0.7, 0.7);
    });
    const popCart = new THREE.Group();
    popCart.position.set(112.1, y4, 39.9);
    addPart(popCart, kit.g.cushion, crimsonVelvetMat, 0.78, 0.88, 0.56, 0, 0.44, 0);
    addPart(popCart, kit.g.cushion, vitrineGlassMat, 0.66, 0.52, 0.46, 0, 1.14, 0);
    [[-0.32, -0.21], [0.32, -0.21], [-0.32, 0.21], [0.32, 0.21]].forEach(function (cp) {
      addPart(popCart, kit.g.cyl1, goldMat, 0.03, 0.56, 0.03, cp[0], 1.16, cp[1]);
    });
    addPart(popCart, kit.g.sphere1, goldMat, 0.42, 0.22, 0.32, 0, 1.00, 0);
    addPart(popCart, kit.g.cyl1, crimsonVelvetMat, 0.12, 0.18, 0.12, -0.22, 1.58, 0.10);
    if (typeof kit.buildRetailProduct === 'function') {
      const soda = kit.buildRetailProduct('cup', { mat: neonCyanMat, scale: 0.92 });
      soda.position.set(0.22, 1.49, -0.10);
      popCart.add(soda);
    }
    addPart(popCart, kit.g.cushion, goldMat, 0.76, 0.12, 0.56, 0, 1.46, 0);
    addPart(popCart, kit.g.cushion, crimsonVelvetMat, 0.80, 0.08, 0.60, 0, 1.54, 0);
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
    walkableFloors.push({ minX: xL - 1.5, maxX: xR + 0.8, minZ: zN - 0.8, maxZ: zS + 1.6, y: y1 });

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

    townZones.push({ minX: xL - 0.6, maxX: xR + 0.6, minZ: zN - 0.6, maxZ: zS + 1.4, label: 'Galerie Royale Grand Shopping Mall' });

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
          id: 'dir_mall_1f', label: 'Visit 1F · Atrium, Couture, Sephora, Jewelry & Patio Café', hint: 'Main Riviera entrance, umbrella patio & luxury salons', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(doorX, 41.2, Math.PI, y1); },
        },
        {
          id: 'dir_mall_2f', label: 'Visit 2F · Supermarket, Book Rotunda & Coffeehouse', hint: 'Groceries, pharmacy, espresso bar & books', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(108.6, 36.4, 0, y2); },
        },
        {
          id: 'dir_mall_3f', label: 'Visit 3F · Vinyl Records, Tech, Sports & Wig Salon', hint: 'Vinyl LP crates, electronics, sneaker wall & hair salon', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(103.5, 40.2, 0, y3); },
        },
        {
          id: 'dir_mall_4f', label: 'Visit 4F · Bistro Terrace, Food Court, Arcade & Cinema', hint: 'String-lit balcony dining, food court & movie theater', instant: true,
          onInstant: function (actCtx) { actCtx.playerCtrl.teleport(104.2, 40.4, 0, y4); },
        },
      ],
    };
    registerSpot(mallDir);
    townDirectory.push(mallDir);

    function groundHeightAtMall(x, z, yNow) {
      if (x < xL - 1.6 || x > xR + 0.2 || z < zN - 0.6 || z > zS + 1.4) return null;
      if (z > zS + 0.25 && yNow < 2.2) return 0.08;
      if (x < xL) return 0.04;

      if (yNow < 5.7 && x >= escX0 - 0.35 && x <= escX1 + 0.35 && z >= escZA - 0.75 && z <= escZA + 0.75) {
        const t1 = THREE.MathUtils.clamp((x - escX0) / (escX1 - escX0), 0, 1);
        const h1 = y1 + t1 * (y2 - y1);
        if (Math.abs(yNow - h1) < 2.2) return h1;
      }
      if (yNow >= 2.2 && yNow < 9.5 && x >= escX0 - 0.35 && x <= escX1 + 0.35 && z >= escZB - 0.75 && z <= escZB + 0.75) {
        const t2 = THREE.MathUtils.clamp((escX1 - x) / (escX1 - escX0), 0, 1);
        const h2 = y2 + t2 * (y3 - y2);
        if (Math.abs(yNow - h2) < 2.2) return h2;
      }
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
      if (pos.x < xL || pos.x > xR || pos.z < zN || pos.z > zS + 1.4) return null;
      if (pos.z > zS + 0.1 && pos.y < 2.2) return 'Galerie Royale · Boulevard Coffee Patio';
      if (pos.y >= 9.8) {
        if (pos.x < 103.5) return 'Galerie Royale 4F · Gourmet Food Court';
        if (pos.z >= 39.2 && pos.x >= 111.4) return 'Galerie Royale 4F · Boutique Cinema';
        if (pos.x >= 111.4) return 'Galerie Royale 4F · Starlight Arcade & Photo Booth';
        return 'Galerie Royale 4F · Le Jardin Skyview Bistro';
      }
      if (pos.y >= 6.1) {
        if (pos.x < 101.4) return 'Galerie Royale 3F · Aether Tech Flagship';
        if (pos.x < 105.8) return 'Galerie Royale 3F · Vinyl & Records Lounge';
        if (pos.x >= 111.4 && pos.z < 39.0) return 'Galerie Royale 3F · Atelier Sport & Athleisure';
        if (pos.x >= 111.4) return 'Galerie Royale 3F · Lumina Hair & Wig Salon';
        return 'Galerie Royale 3F · Toy & Gift Atrium Gallery';
      }
      if (pos.y >= 2.3) {
        if (pos.x < 105.2) return 'Galerie Royale 2F · Le Marché Gourmet Supermarket';
        if (pos.x >= 111.4 && pos.z < 40.2) return 'Galerie Royale 2F · Books & Coffee Rotunda';
        if (pos.x >= 111.4) return 'Galerie Royale 2F · Couronne Coffeehouse';
        return 'Galerie Royale 2F · Macaron & Florist Gallery';
      }
      if (pos.x < xGar) return 'Galerie Royale P1 · Covered Valet & EV Garage';
      if (pos.x < 105.9) return 'Galerie Royale 1F · Maison Royale Boutique';
      if (pos.x >= 111.4 && pos.z < 40.0) return 'Galerie Royale 1F · Lumière Fine Jewelry';
      if (pos.x >= 111.4) return 'Galerie Royale 1F · Aura Sephora Beauty Bar';
      return 'Galerie Royale 1F · Grand Skylight Atrium';
    }

    function update(elapsedSec) {
      if (atriumPlume) {
        const pulse = 1.0 + Math.sin(elapsedSec * 5.2) * 0.14;
        atriumPlume.scale.set(1 + Math.sin(elapsedSec * 3.6) * 0.05, pulse, 1 + Math.cos(elapsedSec * 3.6) * 0.05);
        atriumPlume.rotation.y = elapsedSec * 1.3;
      }
      if (escStepInst) {
        updateEscalatorSteps(elapsedSec);
      }
      if (elevCab) {
        const cyc = (elapsedSec * 0.085) % 2;
        const frac = cyc <= 1 ? cyc : 2 - cyc;
        const smooth = frac * frac * (3 - 2 * frac);
        elevCab.position.y = y1 + 0.08 + smooth * (y4 - y1);
      }
      if (vinylDiscMesh) {
        vinylDiscMesh.rotation.y = elapsedSec * 2.1;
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
