/* Crown & Scandal 3D — Seoul Royal University Medical Centre (서울로얄대학교병원)
 * Master Campus Controller:
 *  - Grand Arrival Forecourt, Security Gatehouse, Ambulance & VIP/Taxi Drop-Offs (z: -13..-58)
 *  - Campus Road Grid, EV & Visitor Parking Lots, Shuttle Stop, Covered Glass Walkways
 *  - 15-Storey Building 1 Exterior Curtain-Wall Tower (InstancedMesh) + 5-Storey Skylit Atrium
 *  - Zero-Lag Single-Active-Floor Streaming Controller (B3–15F) + Campus Buildings 2–8
 */
(function () {
  'use strict';

  function buildRoyalHospital(ctx) {
    const THREE = ctx.THREE;
    const kit = ctx.kit;
    const townGroup = ctx.townGroup;
    if (!THREE || !kit || !townGroup) return null;

    const localMats = [];
    const localGeos = [];
    const localTex = [];
    function keepMat(m) { localMats.push(m); return m; }
    function keepGeo(g) { localGeos.push(g); return g; }
    function keepTex(t) { t.colorSpace = THREE.SRGBColorSpace; localTex.push(t); return t; }

    const sharedColliders = ctx.sharedColliders;
    const walkableFloors = ctx.walkableFloors || [];
    const poolZones = ctx.poolZones || [];
    const townZones = ctx.townZones || [];
    const townDirectory = ctx.townDirectory || [];
    const asphaltMat = ctx.asphaltMat || keepMat(new THREE.MeshStandardMaterial({ color: 0x3b404b, roughness: 0.86 }));
    const sidewalkMat = ctx.sidewalkMat || keepMat(new THREE.MeshStandardMaterial({ color: 0xded6c8, roughness: 0.68 }));
    const roadLineMat = ctx.roadLineMat || keepMat(new THREE.MeshBasicMaterial({ color: 0xf8f1df, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    const driveMat = ctx.driveMat || sidewalkMat;
    const addBox = ctx.addBox;
    const addCircle = ctx.addCircle;
    const tagInteractable = ctx.tagInteractable;
    const registerSpot = ctx.registerSpot;
    const registerDrivableCar = ctx.registerDrivableCar;
    const recordDispatchGossip = ctx.recordDispatchGossip;

    function makeCanvasTex(w, h, drawFn, repeat) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const g2d = c.getContext('2d');
      drawFn(g2d, w, h);
      const tex = keepTex(new THREE.CanvasTexture(c));
      if (repeat) {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(repeat[0], repeat[1]);
      }
      return tex;
    }

    // -----------------------------------------------------------
    // KOREAN LUXURY HOSPITAL PBR MATERIAL & TEXTURE PALETTE
    // -----------------------------------------------------------
    const marbleTex = makeCanvasTex(256, 256, function (c, w, h) {
      c.fillStyle = '#f6f2ea';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(184, 165, 136, 0.25)';
      c.lineWidth = 2;
      c.beginPath(); c.moveTo(0, 80); c.lineTo(w, 120); c.moveTo(40, 0); c.lineTo(140, h); c.stroke();
      c.strokeStyle = 'rgba(205, 180, 122, 0.22)';
      c.strokeRect(4, 4, w - 8, h - 8);
    }, [8, 6]);

    const terrazzoTex = makeCanvasTex(256, 256, function (c, w, h) {
      c.fillStyle = '#f1ece2';
      c.fillRect(0, 0, w, h);
      const dots = ['#cbb489', '#999287', '#d8cfbe', '#7b8a82'];
      for (let i = 0; i < 120; i++) {
        c.fillStyle = dots[i % dots.length];
        c.fillRect((i * 47 + 13) % w, (i * 83 + 19) % h, 3, 3);
      }
    }, [8, 6]);

    const atriumMedallionTex = makeCanvasTex(512, 512, function (c, w, h) {
      c.fillStyle = '#faf5eb';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#caa258';
      c.lineWidth = 10;
      c.beginPath(); c.arc(w * 0.5, h * 0.5, 220, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = '#364d42';
      c.lineWidth = 6;
      c.beginPath(); c.arc(w * 0.5, h * 0.5, 165, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#2d4037';
      c.font = 'bold 28px Georgia, serif';
      c.textAlign = 'center';
      c.fillText('SEOUL ROYAL MEDICAL CENTRE', w * 0.5, h * 0.47);
      c.fillStyle = '#9c7834';
      c.font = 'bold 24px sans-serif';
      c.fillText('서울로얄대학교병원', w * 0.5, h * 0.55);
    });

    const ecgScreenTex = makeCanvasTex(384, 256, function (c, w, h) {
      c.fillStyle = '#071117';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#10222d';
      c.fillRect(0, 0, w, 28);
      c.fillStyle = '#8ce3ff';
      c.font = 'bold 14px sans-serif';
      c.fillText('OR-3 ANESTHESIA TELEMETRY · SINUS', 12, 19);
      c.strokeStyle = 'rgba(140, 227, 255, 0.14)';
      c.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 32) {
        c.beginPath(); c.moveTo(gx, 28); c.lineTo(gx, h); c.stroke();
      }
      // Green ECG Lead II
      c.strokeStyle = '#47f268';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(10, 68);
      for (let x = 18; x < 268; x += 48) {
        c.lineTo(x, 68); c.lineTo(x + 8, 58); c.lineTo(x + 14, 34); c.lineTo(x + 20, 84); c.lineTo(x + 25, 68);
      }
      c.stroke();
      // Cyan SpO2 Pleth wave
      c.strokeStyle = '#38d8ff';
      c.lineWidth = 2.6;
      c.beginPath();
      for (let x = 10; x <= 268; x += 4) {
        const py = 132 - Math.max(0, Math.sin((x % 48) / 48 * Math.PI)) * 24;
        if (x === 10) c.moveTo(x, py); else c.lineTo(x, py);
      }
      c.stroke();
      // Magenta ABP + Yellow EtCO2 waves
      c.strokeStyle = '#ff63a4';
      c.lineWidth = 2.6;
      c.beginPath();
      for (let x = 10; x <= 268; x += 4) {
        const py = 192 - Math.max(0, Math.sin(((x + 12) % 48) / 48 * Math.PI)) * 20;
        if (x === 10) c.moveTo(x, py); else c.lineTo(x, py);
      }
      c.stroke();
      c.strokeStyle = '#ffd166';
      c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(10, 238);
      for (let x = 16; x < 268; x += 64) {
        c.lineTo(x, 238); c.lineTo(x + 6, 214); c.lineTo(x + 36, 212); c.lineTo(x + 42, 238);
      }
      c.stroke();
      // Right numeric column
      c.fillStyle = '#0d1b24';
      c.fillRect(276, 32, 100, h - 38);
      c.font = 'bold 34px sans-serif';
      c.fillStyle = '#47f268'; c.fillText('64', 292, 74);
      c.fillStyle = '#38d8ff'; c.fillText('99%', 288, 134);
      c.font = 'bold 22px sans-serif';
      c.fillStyle = '#ff63a4'; c.fillText('116/74', 284, 190);
      c.font = 'bold 18px sans-serif';
      c.fillStyle = '#ffd166'; c.fillText('CO2 38', 284, 234);
    });

    const icuScreenTex = makeCanvasTex(256, 192, function (c, w, h) {
      c.fillStyle = '#0d263d';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#99e6ff';
      c.font = 'bold 20px sans-serif';
      c.fillText('SEOUL ROYAL ICU TELEMETRY', 14, 34);
      c.fillStyle = '#4de8a4';
      c.fillRect(18, 62, 180, 18);
      c.fillStyle = '#5ac8fa';
      c.fillRect(18, 96, 140, 18);
      c.fillStyle = '#ffd166';
      c.fillRect(18, 130, 210, 18);
    });

    const orClockTex = makeCanvasTex(256, 96, function (c, w, h) {
      c.fillStyle = '#182128';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#99aab5';
      c.lineWidth = 4;
      c.strokeRect(4, 4, w - 8, h - 8);
      c.fillStyle = '#e7f8ff';
      c.font = 'bold 42px monospace';
      c.textAlign = 'center';
      c.fillText('16:14', w * 0.5, 52);
      c.fillStyle = '#6fe3c1';
      c.font = 'bold 14px sans-serif';
      c.fillText('OR-3 · 20.4°C · POSITIVE PRESS', w * 0.5, 78);
    });

    const orFeedScreenTex = makeCanvasTex(512, 288, function (c, w, h) {
      c.fillStyle = '#091620';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#102a3b';
      c.fillRect(0, 0, w, 34);
      c.fillStyle = '#ff4d6d';
      c.beginPath(); c.arc(24, 17, 6, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#e6f6ff';
      c.font = 'bold 16px sans-serif';
      c.fillText('REC · OR-3 SURGICAL GALLERY OVERHEAD FEED', 40, 23);
      // Left endoscopic / surgical table view
      const g = c.createRadialGradient(170, 160, 18, 170, 160, 140);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.35, '#8dd8ea');
      g.addColorStop(1, '#183f54');
      c.fillStyle = g;
      c.fillRect(16, 48, 300, 222);
      c.fillStyle = '#2b7ea1';
      c.fillRect(62, 118, 206, 86);
      c.fillStyle = '#73d2de';
      c.fillRect(92, 134, 146, 56);
      // Right split telemetry + surgical phase
      c.fillStyle = '#0f202c';
      c.fillRect(330, 48, 166, 222);
      c.fillStyle = '#47f268';
      c.font = 'bold 26px sans-serif';
      c.fillText('HR 64', 346, 92);
      c.fillStyle = '#38d8ff';
      c.fillText('SpO2 99%', 346, 138);
      c.fillStyle = '#ff7eb3';
      c.font = 'bold 20px sans-serif';
      c.fillText('BP 116/74', 346, 182);
      c.fillStyle = '#9be8d0';
      c.font = 'bold 14px sans-serif';
      c.fillText('STAGE: SUTURE', 346, 226);
      c.fillText('CHIEF: DR. SEO', 346, 250);
    });

    function drawAnatomyPoster(isVascular) {
      return makeCanvasTex(384, 512, function (c, w, h) {
        c.fillStyle = '#f6f3ed';
        c.fillRect(0, 0, w, h);
        c.strokeStyle = '#242b33';
        c.lineWidth = 10;
        c.strokeRect(8, 8, w - 16, h - 16);
        c.fillStyle = '#1f2c36';
        c.font = 'bold 20px sans-serif';
        c.textAlign = 'center';
        c.fillText(isVascular ? 'SYSTEMA VASCULARE' : 'SYSTEMA MUSCULARE', w * 0.5, 42);
        c.fillStyle = '#677784';
        c.font = '13px sans-serif';
        c.fillText('SEOUL ROYAL ANATOMY PLATE', w * 0.5, 62);
        const cx = w * 0.5;
        // Head
        c.fillStyle = isVascular ? '#e8d7cc' : '#c95c4b';
        c.beginPath(); c.arc(cx, 114, 24, 0, Math.PI * 2); c.fill();
        // Neck & Torso
        c.fillStyle = isVascular ? '#eddcd1' : '#be4b3c';
        c.beginPath();
        c.moveTo(cx - 12, 136); c.lineTo(cx + 12, 136);
        c.lineTo(cx + 50, 166); c.lineTo(cx + 38, 286);
        c.lineTo(cx - 38, 286); c.lineTo(cx - 50, 166);
        c.closePath(); c.fill();
        // Arms & Legs
        c.lineWidth = 16;
        c.lineCap = 'round';
        c.strokeStyle = isVascular ? '#e6cfc2' : '#c75746';
        c.beginPath(); c.moveTo(cx - 46, 168); c.lineTo(cx - 72, 272); c.stroke();
        c.beginPath(); c.moveTo(cx + 46, 168); c.lineTo(cx + 72, 272); c.stroke();
        c.lineWidth = 22;
        c.beginPath(); c.moveTo(cx - 22, 286); c.lineTo(cx - 28, 436); c.stroke();
        c.beginPath(); c.moveTo(cx + 22, 286); c.lineTo(cx + 28, 436); c.stroke();
        if (isVascular) {
          // Heart, arteries & veins
          c.fillStyle = '#c82333';
          c.beginPath(); c.arc(cx + 6, 198, 13, 0, Math.PI * 2); c.fill();
          c.strokeStyle = '#c82333'; c.lineWidth = 4;
          c.beginPath();
          c.moveTo(cx, 120); c.lineTo(cx, 280);
          c.moveTo(cx, 166); c.lineTo(cx - 66, 266);
          c.moveTo(cx, 166); c.lineTo(cx + 66, 266);
          c.moveTo(cx, 280); c.lineTo(cx - 24, 424);
          c.moveTo(cx, 280); c.lineTo(cx + 24, 424);
          c.stroke();
          c.strokeStyle = '#2563eb'; c.lineWidth = 3;
          c.beginPath();
          c.moveTo(cx - 6, 124); c.lineTo(cx - 6, 282);
          c.moveTo(cx - 6, 174); c.lineTo(cx - 60, 266);
          c.moveTo(cx + 6, 174); c.lineTo(cx + 60, 266);
          c.stroke();
        } else {
          // Striated muscle fibers & tendinous insertions
          c.strokeStyle = '#f2ded7'; c.lineWidth = 2.2;
          for (let my = 168; my <= 220; my += 10) {
            c.beginPath(); c.moveTo(cx - 38, my); c.lineTo(cx - 6, my + 6); c.stroke();
            c.beginPath(); c.moveTo(cx + 38, my); c.lineTo(cx + 6, my + 6); c.stroke();
          }
          c.beginPath(); c.moveTo(cx, 166); c.lineTo(cx, 286); c.stroke();
          c.strokeRect(cx - 24, 230, 48, 48);
        }
        // Callout labels along sides
        c.fillStyle = '#4b5563';
        for (let ly = 132; ly <= 420; ly += 48) {
          c.fillRect(28, ly, 42, 4);
          c.fillRect(w - 70, ly, 42, 4);
        }
      });
    }
    const anatomyMuscleTex = drawAnatomyPoster(false);
    const anatomyVascularTex = drawAnatomyPoster(true);

    const surgicalDrapeTex = makeCanvasTex(256, 256, function (c, w, h) {
      c.fillStyle = '#4ea8c7';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(225, 248, 255, 0.24)';
      c.lineWidth = 2;
      for (let i = -w; i < w * 2; i += 32) {
        c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h, h); c.stroke();
        c.beginPath(); c.moveTo(i, h); c.lineTo(i + h, 0); c.stroke();
      }
      c.fillStyle = 'rgba(255, 255, 255, 0.14)';
      for (let x = 16; x < w; x += 32) {
        for (let y = 16; y < h; y += 32) {
          c.beginPath(); c.arc(x, y, 4, 0, Math.PI * 2); c.fill();
        }
      }
    }, [2, 2]);

    const dirTex = makeCanvasTex(256, 256, function (c, w, h) {
      c.fillStyle = '#14222c';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#d4af64';
      c.lineWidth = 6;
      c.strokeRect(6, 6, w - 12, h - 12);
      c.fillStyle = '#f5d98f';
      c.font = 'bold 22px sans-serif';
      c.textAlign = 'center';
      c.fillText('SEOUL ROYAL', w * 0.5, 42);
      c.fillStyle = '#ffffff';
      c.font = '15px sans-serif';
      c.fillText('서울로얄대학교병원', w * 0.5, 68);
      c.textAlign = 'left';
      const rows = ['15F Sky Garden / Helipad', '14F VIP Suites', '11F Oncology / Dialysis', '9F-10F Women / Child', '4F-5F Surgery / ICU', '2F-3F Outpatient / MRI', 'GF Atrium / ER / Intl', 'B1-B3 Logistics / Parking'];
      rows.forEach(function (r, idx) {
        c.fillStyle = idx % 2 === 0 ? '#a8e8ff' : '#f4eedf';
        c.fillText(r, 22, 102 + idx * 18);
      });
    });

    const clinicalTex = makeCanvasTex(256, 256, function (c, w, h) {
      c.fillStyle = '#eff3f5';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(130, 154, 168, 0.18)';
      c.lineWidth = 2;
      for (let g = 0; g <= w; g += 64) {
        c.beginPath(); c.moveTo(g, 0); c.lineTo(g, h); c.stroke();
        c.beginPath(); c.moveTo(0, g); c.lineTo(w, g); c.stroke();
      }
    }, [10, 8]);

    const carpetTex = makeCanvasTex(256, 256, function (c, w, h) {
      c.fillStyle = '#e7dfd1';
      c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(170, 145, 102, 0.14)';
      for (let i = 0; i < 64; i++) {
        c.fillRect((i * 41) % w, (i * 29) % h, 14, 4);
      }
    }, [8, 6]);

    const materials = {
      ivoryWallMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xf4eee3, roughness: 0.54 })),
      ivoryMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xf8f4ec, roughness: 0.45 })),
      tileWallMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xe6eff2, roughness: 0.36 })),
      mriShieldMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xd8e3e8, roughness: 0.42 })),
      marbleFloorMat: keepMat(new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.34 })),
      terrazzoMat: keepMat(new THREE.MeshStandardMaterial({ map: terrazzoTex, roughness: 0.38 })),
      terrazzoFloorMat: keepMat(new THREE.MeshStandardMaterial({ map: terrazzoTex, roughness: 0.38 })),
      clinicalFloorMat: keepMat(new THREE.MeshStandardMaterial({ map: clinicalTex, roughness: 0.36 })),
      carpetFloorMat: keepMat(new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.82 })),
      oakFloorMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xcfa97d, roughness: 0.58 })),
      oakMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xb88958, roughness: 0.54 })),
      lightWoodMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xdec099, roughness: 0.52 })),
      walnutMat: keepMat(new THREE.MeshStandardMaterial({ color: 0x563622, roughness: 0.46 })),
      champagneMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xcda962, roughness: 0.28, metalness: 0.78 })),
      chromeMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xd8dfe6, roughness: 0.22, metalness: 0.84 })),
      stainlessMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.20, metalness: 0.88 })),
      darkMetalMat: keepMat(new THREE.MeshStandardMaterial({ color: 0x262b33, roughness: 0.4, metalness: 0.65 })),
      darkSlateMat: keepMat(new THREE.MeshStandardMaterial({ color: 0x3b424c, roughness: 0.72 })),
      concreteMat: keepMat(new THREE.MeshStandardMaterial({ color: 0x5c626b, roughness: 0.88 })),
      sageWallMat: keepMat(new THREE.MeshStandardMaterial({ color: 0x4b684b, roughness: 0.55 })),
      creamFabricMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xf1e8d9, roughness: 0.78 })),
      wardLinenMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xe7decb, roughness: 0.75 })),
      vipSilkMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xfaf5eb, roughness: 0.5 })),
      porcelainMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 })),
      surgicalBlueMat: keepMat(new THREE.MeshStandardMaterial({ color: 0x2367ad, roughness: 0.5 })),
      surgicalDrapeMat: keepMat(new THREE.MeshStandardMaterial({ map: surgicalDrapeTex, roughness: 0.68 })),
      surgicalMintMat: keepMat(new THREE.MeshStandardMaterial({ color: 0x5cc7aa, roughness: 0.58 })),
      medicalBlueMat: keepMat(new THREE.MeshStandardMaterial({ color: 0x2f7ea3, roughness: 0.46 })),
      erRedMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xa6202e, roughness: 0.45 })),
      emeraldMat: keepMat(new THREE.MeshStandardMaterial({ color: 0x2f7d58, roughness: 0.48 })),
      pastelSkyMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xb7dff0, roughness: 0.65 })),
      pastelMintMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xc2e8d4, roughness: 0.65 })),
      pastelPinkMat: keepMat(new THREE.MeshStandardMaterial({ color: 0xf2cfd9, roughness: 0.62 })),
      roadYellowMat: keepMat(new THREE.MeshBasicMaterial({ color: 0xf5cb5c })),
      warmGlowMat: keepMat(new THREE.MeshBasicMaterial({ color: 0xffe8b8 })),
      cabinetGlowMat: keepMat(new THREE.MeshBasicMaterial({ color: 0xfff5de })),
      coolGlowMat: keepMat(new THREE.MeshBasicMaterial({ color: 0xdff5ff })),
      ecgScreenMat: keepMat(new THREE.MeshBasicMaterial({ map: ecgScreenTex })),
      icuScreenMat: keepMat(new THREE.MeshBasicMaterial({ map: icuScreenTex })),
      orClockMat: keepMat(new THREE.MeshBasicMaterial({ map: orClockTex })),
      orFeedScreenMat: keepMat(new THREE.MeshBasicMaterial({ map: orFeedScreenTex })),
      anatomyMuscleMat: keepMat(new THREE.MeshBasicMaterial({ map: anatomyMuscleTex })),
      anatomyVascularMat: keepMat(new THREE.MeshBasicMaterial({ map: anatomyVascularTex })),
      dirTexMat: keepMat(new THREE.MeshBasicMaterial({ map: dirTex })),
      atriumMedallionMat: keepMat(new THREE.MeshStandardMaterial({ map: atriumMedallionTex, roughness: 0.28 })),
      waterMat: keepMat(new THREE.MeshStandardMaterial({ color: 0x45c2d4, roughness: 0.14, transparent: true, opacity: 0.82 })),
      ivFluidMat: keepMat(new THREE.MeshPhysicalMaterial({ color: 0xcbf3fc, roughness: 0.12, transparent: true, opacity: 0.78 })),
      foliageMat: keepMat(new THREE.MeshStandardMaterial({ color: 0x4d7d47, roughness: 0.76 })),
      trunkMat: keepMat(new THREE.MeshStandardMaterial({ color: 0x5c402c, roughness: 0.88 })),
      glassMat: keepMat(new THREE.MeshPhysicalMaterial({ color: 0xd9f1fb, roughness: 0.08, transparent: true, opacity: 0.34, depthWrite: false })),
      clearObsGlassMat: keepMat(new THREE.MeshPhysicalMaterial({ color: 0xeaf7fc, roughness: 0.04, metalness: 0.06, transparent: true, opacity: 0.18, depthWrite: false })),
      curtainGlassMat: keepMat(new THREE.MeshPhysicalMaterial({ color: 0xc8e7f5, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false })),
      frostedGlassMat: keepMat(new THREE.MeshPhysicalMaterial({ color: 0xeef5f7, roughness: 0.45, transparent: true, opacity: 0.62, depthWrite: false })),
      sidewalkMat: sidewalkMat,
    };

    const hospRoot = new THREE.Group();
    hospRoot.userData.staticVisibilityOnly = true;
    hospRoot.userData.noMerge = true;
    hospRoot.userData.noFreeze = true;
    townGroup.add(hospRoot);
    if (Array.isArray(ctx.dynamicNodes)) ctx.dynamicNodes.push(hospRoot);

    const floorContainer = new THREE.Group();
    floorContainer.userData.staticVisibilityOnly = true;
    floorContainer.userData.noMerge = true;
    floorContainer.userData.noFreeze = true;
    hospRoot.add(floorContainer);

    const campusGroup = new THREE.Group();
    campusGroup.userData.staticVisibilityOnly = true;
    campusGroup.userData.noMerge = true;
    hospRoot.add(campusGroup);

    const floorMgr = window.CrownHospitalFloors.createManager({
      THREE: THREE,
      kit: kit,
      materials: materials,
      keepGeo: keepGeo,
      keepMat: keepMat,
      makeCanvasTex: makeCanvasTex,
      registerSpot: registerSpot,
      tagInteractable: tagInteractable,
      recordDispatchGossip: recordDispatchGossip,
      staticHitBoxes: ctx.staticHitBoxes,
      placeToilet: ctx.placeToilet,
      placeVanitySink: ctx.placeVanitySink,
      placeShower: ctx.placeShower,
      stepFloor: function (dir, actCtx) {
        stepFloor(dir, actCtx);
      },
    });

    const campusMgr = window.CrownHospitalCampus.build({
      THREE: THREE,
      kit: kit,
      materials: materials,
      floorsApi: floorMgr,
      keepGeo: keepGeo,
      campusGroup: campusGroup,
      sharedColliders: sharedColliders,
      walkableFloors: walkableFloors,
      poolZones: poolZones,
      townZones: townZones,
      townDirectory: townDirectory,
      registerSpot: registerSpot,
      tagInteractable: tagInteractable,
      recordDispatchGossip: recordDispatchGossip,
      staticHitBoxes: ctx.staticHitBoxes,
      placeToilet: ctx.placeToilet,
      placeVanitySink: ctx.placeVanitySink,
      placeShower: ctx.placeShower,
    });

    // -----------------------------------------------------------
    // ACTIVE FLOOR STREAMING CONTROLLER (ZERO-LAG 19 LEVELS)
    // -----------------------------------------------------------
    let activeFloorKey = 'GF';
    let lastPlayerCtrl = null;
    let lastCamCtrl = null;
    let lastSyncHud = null;

    function setPlayerRefs(pCtrl, cCtrl, syncHudFn) {
      if (pCtrl) lastPlayerCtrl = pCtrl;
      if (cCtrl) lastCamCtrl = cCtrl;
      if (typeof syncHudFn === 'function') lastSyncHud = syncHudFn;
    }

    function openNavigator(actCtx, floorKeyHint) {
      if (actCtx && actCtx.playerCtrl) lastPlayerCtrl = actCtx.playerCtrl;
      campusMgr.openNavigatorModal(
        floorKeyHint || activeFloorKey,
        function (targetKey) {
          goToFloor(targetKey, lastPlayerCtrl);
        },
        function (bld) {
          const pc = lastPlayerCtrl;
          if (pc && typeof pc.teleport === 'function') {
            setActiveFloor('GF');
            const targetYaw = typeof bld.entryYaw === 'number' ? bld.entryYaw : Math.PI;
            pc.teleport(bld.entryX, bld.entryZ, targetYaw, 0.12);
            if (lastCamCtrl && typeof lastCamCtrl.resetCamera === 'function') {
              lastCamCtrl.resetCamera(targetYaw);
            }
            if (lastSyncHud && pc.actor) lastSyncHud(pc.actor.root.position);
            if (window.CrownGame && window.CrownGame.toast && bld.name) {
              window.CrownGame.toast('Arrived at ' + bld.name + '!');
            }
          }
        }
      );
    }

    function setActiveFloor(key) {
      if (!floorMgr.floorDefByKey[key]) key = 'GF';
      activeFloorKey = key;
      const obj = floorMgr.getOrBuildFloor(key, openNavigator);
      if (obj && !obj.group.parent) {
        floorContainer.add(obj.group);
      }
      hospRoot.visible = true;
      floorContainer.visible = true;
      const keys = Object.keys(floorMgr.floorCache);
      for (let i = 0; i < keys.length; i++) {
        const k = keys[i];
        const cached = floorMgr.floorCache[k];
        if (cached && cached.group) {
          const show = (k === activeFloorKey);
          cached.group.visible = show;
          if (show) cached.group.updateMatrixWorld(true);
        }
      }
      return obj;
    }

    function goToFloor(targetKey, playerCtrl) {
      const pc = playerCtrl || lastPlayerCtrl;
      if (pc) lastPlayerCtrl = pc;
      const obj = setActiveFloor(targetKey);
      if (!obj) return;
      const spawnPos = { x: 91.5, y: obj.def.y, z: -75.2 };
      updateCutaway(spawnPos, 'auto', { x: 91.5, y: obj.def.y + 2.4, z: -81.4 });
      if (pc && typeof pc.teleport === 'function') {
        pc.teleport(spawnPos.x, spawnPos.z, Math.PI, obj.def.y);
        if (lastCamCtrl && typeof lastCamCtrl.resetCamera === 'function') {
          lastCamCtrl.resetCamera(Math.PI);
        }
        if (lastSyncHud && pc.actor) lastSyncHud(pc.actor.root.position);
      }
      if (window.CrownGame && window.CrownGame.toast) {
        window.CrownGame.toast(obj.def.title);
      }
    }

    function stepFloor(delta, actCtx) {
      const defs = floorMgr.FLOOR_DEFS; // sorted 15F -> B3
      const curIdx = defs.findIndex(function (d) { return d.key === activeFloorKey; });
      if (curIdx === -1) return;
      const nextIdx = Math.max(0, Math.min(defs.length - 1, curIdx - delta));
      const target = defs[nextIdx];
      goToFloor(target.key, actCtx && actCtx.playerCtrl ? actCtx.playerCtrl : lastPlayerCtrl);
    }

    // Build Ground Floor immediately so GF Spots & Hospital NPCs work at startup!
    setActiveFloor('GF');

    // Underground Dark Retaining Surround Shell (visible only when inside B1-B3 so zero void peeks)
    const basementSurround = new THREE.Group();
    basementSurround.visible = false;
    const surFloor = new THREE.Mesh(keepGeo(new THREE.PlaneGeometry(110, 86)), materials.darkSlateMat);
    surFloor.rotation.x = -Math.PI * 0.5;
    surFloor.position.set(84.0, -11.6, -76.0);
    basementSurround.add(surFloor);
    hospRoot.add(basementSurround);

    // -----------------------------------------------------------
    // BUILDING 1 — 15-STOREY MODERN KOREAN GLASS/STONE TOWER EXTERIOR (Per-Floor Cutaway Tiers)
    // -----------------------------------------------------------
    const b1TowerUpper = new THREE.Group();
    const b1TowerGroundShell = new THREE.Group();
    const b1CrownGroup = new THREE.Group();
    const b1UpperTiers = {};
    const B = floorMgr.BOUNDS;
    const FH = floorMgr.FLOOR_HEIGHT;
    const uBox = kit.g.box1;
    const dummy = new THREE.Object3D();

    // Build per-floor facade tiers (fl = 1..13 -> 2F..14F) so lower floors always remain visible below any upper floor!
    const upperBandCount = 13;
    for (let fl = 1; fl <= upperBandCount; fl++) {
      const tier = new THREE.Group();
      const yMid = 0.12 + fl * FH + FH * 0.5;
      const ySlab = 0.12 + fl * FH + 0.4;
      [-1, 1].forEach(function (sideZ) {
        const sNS = new THREE.Mesh(uBox, materials.ivoryWallMat);
        sNS.scale.set(B.w + 0.25, 0.95, 0.34);
        sNS.position.set(B.cx, ySlab, B.cz + sideZ * (B.d * 0.5));
        const gNS = new THREE.Mesh(uBox, materials.curtainGlassMat);
        gNS.scale.set(B.w - 1.4, FH - 1.15, 0.14);
        gNS.position.set(B.cx, yMid + 0.35, B.cz + sideZ * (B.d * 0.5));
        tier.add(sNS, gNS);
      });
      [-1, 1].forEach(function (sideX) {
        const sEW = new THREE.Mesh(uBox, materials.ivoryWallMat);
        sEW.scale.set(0.34, 0.95, B.d + 0.25);
        sEW.position.set(B.cx + sideX * (B.w * 0.5), ySlab, B.cz);
        const gEW = new THREE.Mesh(uBox, materials.curtainGlassMat);
        gEW.scale.set(0.14, FH - 1.15, B.d - 1.4);
        gEW.position.set(B.cx + sideX * (B.w * 0.5), yMid + 0.35, B.cz);
        tier.add(sEW, gEW);
      });
      [-16, -6, 6, 16].forEach(function (fx) {
        [-1, 1].forEach(function (sz) {
          const fin = new THREE.Mesh(uBox, materials.champagneMat);
          fin.scale.set(0.24, FH, 0.24);
          fin.position.set(B.cx + fx, yMid, B.cz + sz * (B.d * 0.5 + 0.18));
          tier.add(fin);
        });
      });
      kit.mergeStaticGroup(tier);
      b1UpperTiers[fl] = tier;
      b1TowerUpper.add(tier);
    }

    // 15F Parapet Crown & Helipad Sign Visible from Ground and 15F!
    const topY = 0.12 + 14 * FH;
    const crownBand = new THREE.Mesh(uBox, materials.champagneMat);
    crownBand.scale.set(B.w + 0.5, 0.55, 0.45);
    crownBand.position.set(B.cx, topY + 0.28, B.maxZ);
    b1CrownGroup.add(crownBand);

    // Grand Illuminated Crown Medical Banner & Korean Signage at 3F + 15F Crown
    floorMgr.placeSign(b1TowerGroundShell, 'SEOUL ROYAL UNIVERSITY MEDICAL CENTRE', '서울로얄대학교병원 · 응급의료센터', B.cx, 4.4, B.maxZ + 0.35, 0, '#1e2c26', '#ebd08a', 14.5, 1.35);
    floorMgr.placeSign(b1CrownGroup, 'SEOUL ROYAL MEDICAL CENTRE', '서울로얄대학교병원', B.cx, topY + 1.45, B.maxZ + 0.45, 0, '#1e2c26', '#f2d99b', 16.0, 1.85);

    // Rooftop Red Crosses flanking Crown Sign
    [-11.5, 11.5].forEach(function (cxOff) {
      const ch = new THREE.Mesh(uBox, materials.erRedMat);
      ch.scale.set(2.2, 0.65, 0.3);
      ch.position.set(B.cx + cxOff, topY + 1.45, B.maxZ + 0.45);
      const cv = new THREE.Mesh(uBox, materials.erRedMat);
      cv.scale.set(0.65, 2.2, 0.3);
      cv.position.set(B.cx + cxOff, topY + 1.45, B.maxZ + 0.45);
      b1CrownGroup.add(ch, cv);
    });
    b1TowerUpper.add(b1CrownGroup);

    // Grand Architectural Entrance Canopy on Ground Floor South (x=84, z=-61..-56.4)
    const canopy = new THREE.Group();
    const canDeck = new THREE.Mesh(uBox, materials.ivoryMat);
    canDeck.scale.set(16.0, 0.38, 4.8);
    canDeck.position.set(B.cx, 4.15, B.maxZ + 2.4);
    const canGold = new THREE.Mesh(uBox, materials.champagneMat);
    canGold.scale.set(16.2, 0.14, 4.95);
    canGold.position.set(B.cx, 4.38, B.maxZ + 2.4);
    canopy.add(canDeck, canGold);
    [-6.6, 6.6].forEach(function (px) {
      const col = new THREE.Mesh(uBox, materials.oakMat);
      col.scale.set(0.62, 4.1, 0.62);
      col.position.set(B.cx + px, 2.05, B.maxZ + 4.2);
      canopy.add(col);
      addBox(sharedColliders, B.cx + px, B.maxZ + 4.2, 0.72, 0.72);
    });
    // Covered Ambulance Bay West Wing Canopy (x=66.5, z=-57.5)
    const ambCanopy = new THREE.Mesh(uBox, materials.erRedMat);
    ambCanopy.scale.set(9.4, 0.36, 5.2);
    ambCanopy.position.set(66.5, 3.85, B.maxZ + 2.6);
    canopy.add(ambCanopy);
    floorMgr.placeSign(canopy, 'AMBULANCE & EMERGENCY ENTRANCE', '응급실 구급차 진입로', 66.5, 3.85, B.maxZ + 5.28, 0, '#9d1e2e', '#ffe4e8', 5.2, 0.68);
    b1TowerGroundShell.add(canopy);
    kit.mergeStaticGroup(b1TowerGroundShell, { hitBoxes: ctx.staticHitBoxes, ownerGroup: b1TowerGroundShell });
    kit.mergeStaticGroup(b1CrownGroup, { hitBoxes: ctx.staticHitBoxes, ownerGroup: b1CrownGroup });

    hospRoot.add(b1TowerGroundShell, b1TowerUpper);

    // -----------------------------------------------------------
    // GRAND FORECOURT, AVENUE CONNECTION, PARKING & UNDERGROUND RAMP
    // -----------------------------------------------------------
    const plazaGrp = new THREE.Group();
    // Main Campus Boulevard connecting East Avenue (z=-10.5) to Hospital Forecourt & Building 1
    const blvdRoad = new THREE.Mesh(keepGeo(new THREE.PlaneGeometry(11.6, 48.0)), asphaltMat);
    blvdRoad.rotation.x = -Math.PI * 0.5;
    blvdRoad.position.set(79.6, 0.026, -34.5);
    blvdRoad.receiveShadow = true;
    plazaGrp.add(blvdRoad);

    // Campus East-West Connector Boulevard (z = -54.0, x = 22..148) + Ring Road (z = -160)
    const ewCampus = new THREE.Mesh(keepGeo(new THREE.PlaneGeometry(126.0, 6.2)), asphaltMat);
    ewCampus.rotation.x = -Math.PI * 0.5;
    ewCampus.position.set(84.0, 0.023, -54.0);
    const northRing = new THREE.Mesh(keepGeo(new THREE.PlaneGeometry(126.0, 5.4)), asphaltMat);
    northRing.rotation.x = -Math.PI * 0.5;
    northRing.position.set(84.0, 0.023, -160.0);
    // West & East Campus Avenues (x = 55.5 & x = 112.5, z = -54..-160)
    const westCampusAve = new THREE.Mesh(keepGeo(new THREE.PlaneGeometry(5.6, 110.0)), asphaltMat);
    westCampusAve.rotation.x = -Math.PI * 0.5;
    westCampusAve.position.set(55.5, 0.029, -107.0);
    const eastCampusAve = new THREE.Mesh(keepGeo(new THREE.PlaneGeometry(5.6, 110.0)), asphaltMat);
    eastCampusAve.rotation.x = -Math.PI * 0.5;
    eastCampusAve.position.set(112.5, 0.029, -107.0);
    plazaGrp.add(ewCampus, northRing, westCampusAve, eastCampusAve);

    // Drop-off Paved Plaza, Forecourt Sidewalks & Landscaped Entry Aprons (z = -57..-13)
    const dropPlaza = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(50.0, 0.08, 8.4)), materials.terrazzoMat);
    dropPlaza.position.set(84.0, 0.04, -57.2);
    plazaGrp.add(dropPlaza);
    // West & East Boulevard Terrazzo Walkways + Curbs so grass never meets gatehouse directly
    [
      { x: 71.2, w: 5.4, z: -33.0, d: 44.0 },
      { x: 88.2, w: 5.8, z: -33.0, d: 44.0 },
    ].forEach(function (wk) {
      const sw = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(wk.w, 0.072, wk.d)), sidewalkMat);
      sw.position.set(wk.x, 0.036, wk.z);
      sw.receiveShadow = true;
      plazaGrp.add(sw);
      walkableFloors.push({ minX: wk.x - wk.w * 0.5, maxX: wk.x + wk.w * 0.5, minZ: wk.z - wk.d * 0.5, maxZ: wk.z + wk.d * 0.5, y: 0.072 });
    });
    // Low landscaped hedge beds & warm bollard lamps lining arrival walkways
    [68.8, 90.8].forEach(function (hx) {
      const curb = new THREE.Mesh(uBox, materials.ivoryMat);
      curb.scale.set(1.1, 0.24, 34.0);
      curb.position.set(hx, 0.12, -33.0);
      const hedge = new THREE.Mesh(uBox, materials.foliageMat);
      hedge.scale.set(0.82, 0.44, 33.4);
      hedge.position.set(hx, 0.38, -33.0);
      plazaGrp.add(curb, hedge);
      [-45.0, -35.0, -25.0].forEach(function (bz) {
        const post = new THREE.Mesh(uBox, materials.darkMetalMat);
        post.scale.set(0.16, 0.95, 0.16);
        post.position.set(hx + (hx < 80 ? 0.95 : -0.95), 0.475, bz);
        const cap = new THREE.Mesh(uBox, materials.warmGlowMat);
        cap.scale.set(0.20, 0.22, 0.20);
        cap.position.set(hx + (hx < 80 ? 0.95 : -0.95), 1.02, bz);
        plazaGrp.add(post, cap);
      });
    });
    // Paved ER Ambulance Arrival Apron (x = 62..74, z = -61..-53 — cleanly proud of dropPlaza top 0.08)
    const erApron = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(12.5, 0.06, 7.6)), asphaltMat);
    erApron.position.set(68.0, 0.056, -57.2);
    plazaGrp.add(erApron);

    // Security Gatehouse Booth & Monument Sign at z = -18.5
    const gateBooth = new THREE.Mesh(uBox, materials.oakMat);
    gateBooth.scale.set(2.4, 2.7, 2.2);
    gateBooth.position.set(72.5, 1.35, -18.5);
    const gateGlass = new THREE.Mesh(uBox, materials.glassMat);
    gateGlass.scale.set(2.48, 1.1, 2.28);
    gateGlass.position.set(72.5, 1.85, -18.5);
    plazaGrp.add(gateBooth, gateGlass);
    addBox(sharedColliders, 72.5, -18.5, 2.6, 2.4);
    // Entrance Arch Pillars outside boulevard lanes supporting overhead Welcome Sign (clear of ambulances)
    [74.2, 85.0].forEach(function (ax) {
      const aPillar = new THREE.Mesh(uBox, materials.oakMat);
      aPillar.scale.set(0.42, 3.6, 0.42);
      aPillar.position.set(ax, 1.8, -16.5);
      plazaGrp.add(aPillar);
      addBox(sharedColliders, ax, -16.5, 0.52, 0.52);
    });
    const archBeam = new THREE.Mesh(uBox, materials.champagneMat);
    archBeam.scale.set(11.4, 0.24, 0.46);
    archBeam.position.set(79.6, 3.55, -16.5);
    plazaGrp.add(archBeam);
    floorMgr.placeSign(plazaGrp, 'SEOUL ROYAL MEDICAL CENTRE', '서울로얄대학교병원 · 정문 게이트', 79.6, 3.18, -16.25, 0, '#1e2c26', '#f2d99b', 6.8, 0.92);

    // Covered Shuttle Bus Stop & VIP Waiting Shelter (x=88.5, z=-24.0)
    const busStop = new THREE.Mesh(uBox, materials.champagneMat);
    busStop.scale.set(2.6, 0.14, 5.2);
    busStop.position.set(88.8, 2.65, -24.0);
    const busBench = new THREE.Mesh(uBox, materials.oakMat);
    busBench.scale.set(0.8, 0.45, 3.8);
    busBench.position.set(89.2, 0.225, -24.0);
    plazaGrp.add(busStop, busBench);
    addBox(sharedColliders, 89.2, -24.0, 1.0, 4.0);
    floorMgr.placeSign(plazaGrp, 'CAMPUS SHUTTLE & TAXI STAND', '병원 순환셔틀 · 택시승강장', 88.8, 2.25, -21.2, 0, '#233b4a', '#a8e8ff', 2.4, 0.44);

    // Surface Visitor, Accessible & EV Charging Parking Bays (West Campus Plaza x = 26..51, z = -59..-64)
    const parkApron = new THREE.Mesh(keepGeo(new THREE.PlaneGeometry(24.0, 7.6)), asphaltMat);
    parkApron.rotation.x = -Math.PI * 0.5;
    parkApron.position.set(38.0, 0.030, -59.5);
    plazaGrp.add(parkApron);
    for (let bx = 28.0; bx <= 48.0; bx += 4.0) {
      const stripe = new THREE.Mesh(keepGeo(new THREE.PlaneGeometry(0.14, 4.4)), roadLineMat);
      stripe.rotation.x = -Math.PI * 0.5;
      stripe.position.set(bx, 0.038, -60.5);
      plazaGrp.add(stripe);
    }

    // Underground Garage Ramp leading down from West Campus Avenue (x = 58.2, z = -54..-72) into B2 (y = -7.6)
    const rampLen = 18.0;
    const rampAngle = Math.atan2(7.6, rampLen);
    const rampMesh = new THREE.Mesh(keepGeo(new THREE.BoxGeometry(4.4, 0.24, Math.hypot(rampLen, 7.6))), driveMat);
    rampMesh.position.set(59.8, -3.8, -63.0);
    rampMesh.rotation.x = rampAngle;
    plazaGrp.add(rampMesh);
    floorMgr.placeSign(plazaGrp, 'UNDERGROUND PARKING B2 ▼', '지하주차장 (B2) 진입로', 59.8, 2.8, -54.2, 0, '#1e2c3a', '#8de4ff', 3.4, 0.56);

    // Campus Instanced Trees & Lamps along Campus Boulevards
    const treePts = [
      [71.8, -28.0], [71.8, -40.0], [87.4, -28.0], [87.4, -40.0],
      [60.0, -49.0], [108.0, -49.0], [52.0, -93.0], [116.0, -93.0],
      [52.0, -127.0], [116.0, -127.0], [70.0, -102.0], [98.0, -102.0],
    ];
    const trInst = new THREE.InstancedMesh(kit.g.cyl1, materials.trunkMat, treePts.length);
    const crInst = new THREE.InstancedMesh(keepGeo(new THREE.DodecahedronGeometry(1.45, 1)), materials.foliageMat, treePts.length);
    treePts.forEach(function (tp, idx) {
      dummy.position.set(tp[0], 1.2, tp[1]);
      dummy.scale.set(0.28, 2.4, 0.28);
      dummy.updateMatrix();
      trInst.setMatrixAt(idx, dummy.matrix);
      dummy.position.set(tp[0], 3.1, tp[1]);
      dummy.scale.set(1.0, 1.25, 1.0);
      dummy.updateMatrix();
      crInst.setMatrixAt(idx, dummy.matrix);
      addCircle(sharedColliders, tp[0], tp[1], 0.45);
    });
    trInst.computeBoundingSphere();
    crInst.computeBoundingSphere();
    plazaGrp.add(trInst, crInst);
    if (typeof kit.dedupeStaticMaterials === 'function') kit.dedupeStaticMaterials(hospRoot);
    kit.mergeStaticGroup(plazaGrp, { hitBoxes: ctx.staticHitBoxes, ownerGroup: plazaGrp });

    hospRoot.add(plazaGrp);

    // Drivable Seoul Royal Emergency Ambulances (Forecourt Boulevard + GF ER Rapid-Response Bay!)
    if (registerDrivableCar) {
      registerDrivableCar({
        id: 'hospital_ambulance_car',
        title: 'Seoul Royal Emergency Ambulance',
        x: 84.8, z: -15.2, yaw: 0,
        paintHex: 'ambulance', isSuv: true, isConvertible: false, shortcut: true, inDirectory: true,
        gossipText: 'Sirens blaring! Royal Heiress spotted driving the Seoul Royal Emergency Ambulance!',
      });
      registerDrivableCar({
        id: 'hospital_er_ambulance',
        title: 'GF ER Bay Rapid-Response Ambulance',
        x: 68.2, z: -55.8, yaw: -Math.PI * 0.5,
        paintHex: 'ambulance', isSuv: true, isConvertible: false, shortcut: true, inDirectory: true,
        gossipText: 'Emergency dispatch! Princess takes the wheel of the Seoul Royal GF ER Ambulance!',
      });
    }

    // -----------------------------------------------------------
    // DIRECTORY REGISTRATION & ZONE DETECTION
    // -----------------------------------------------------------
    townZones.push({ minX: B.minX - 1.5, maxX: B.maxX + 1.5, minZ: B.minZ - 1.5, maxZ: B.maxZ + 1.5, label: 'Seoul Royal Main General Hospital (서울로얄대학교병원)' });
    townZones.push({ minX: 70.0, maxX: 92.0, minZ: -58.0, maxZ: -12.0, label: 'Seoul Royal Hospital Grand Arrival Forecourt' });

    const navSpot = {
      id: 'seoul_royal_campus_nav',
      title: 'Seoul Royal University Medical Centre (8 Buildings · 19 Levels)',
      floor: 0,
      category: 'town',
      shortcut: true,
      x: B.cx, y: 0.12, z: -61.5,
      radius: 4.5,
      isDirectoryOnly: true,
      actions: [
        {
          id: 'open_sr_nav',
          label: 'Open 19-Floor & 8-Building Campus Navigator',
          hint: 'Instant travel across B3–15F, Helipad, Cancer, Children, Maternity, Med School & Rehab',
          instant: true,
          onInstant: function (actCtx) { openNavigator(actCtx, activeFloorKey); },
        },
        {
          id: 'go_15f_sky',
          label: 'Visit 15F Rooftop Healing Garden & Helipad',
          hint: 'Take express lift straight to 15F sky sanctuary',
          instant: true,
          onInstant: function (actCtx) { goToFloor('15F', actCtx.playerCtrl); },
        },
      ],
    };
    registerSpot(navSpot);
    townDirectory.push(navSpot);

    // -----------------------------------------------------------
    // HEIGHT, COLLISION, DRIVABILITY & CUTAWAY HOOKS
    // -----------------------------------------------------------
    const STAIR_BOUNDS = floorMgr.STAIR || {
      x0: 97.6, x1: 102.4, landX0: 101.0,
      z0: -77.68, z1: -74.84, zMid: -76.26,
    };

    function groundHeightAtHospital(x, z, yNow) {
      // Underground Parking Ramp (x = 57.6..62.0, z = -54..-72)
      if (x >= 57.6 && x <= 62.2 && z <= -54.0 && z >= -72.0) {
        if (yNow <= -1.2 || z <= -56.0) {
          const t = THREE.MathUtils.clamp((-54.0 - z) / 18.0, 0, 1);
          const ry = 0.04 - t * 7.64;
          if (Math.abs(yNow - ry) < 2.8) return ry;
        }
      }
      // Building 1 Main General Hospital (19 Levels: B3..15F)
      if (x >= B.minX && x <= B.maxX && z >= B.minZ && z <= B.maxZ) {
        // Walkable Switchback Stairwell Core (x: 97.6..102.8, z: -77.15..-74.05)
        if (x >= STAIR_BOUNDS.x0 - 0.12 && x <= STAIR_BOUNDS.x1 + 0.12 && z >= STAIR_BOUNDS.z0 - 0.12 && z <= STAIR_BOUNDS.z1 + 0.12) {
          const defs = floorMgr.FLOOR_DEFS; // sorted 15F -> B3
          const tRun = THREE.MathUtils.clamp((x - STAIR_BOUNDS.x0) / (STAIR_BOUNDS.landX0 - STAIR_BOUNDS.x0), 0, 1);
          const isSouthLane = z >= STAIR_BOUNDS.zMid;
          let bestY = null;
          let bestDiff = Infinity;
          for (let i = 0; i < defs.length - 1; i++) {
            const upper = defs[i];
            const lower = defs[i + 1];
            const yMid = (lower.y + upper.y) * 0.5;
            const candY = isSouthLane
              ? lower.y + tRun * (yMid - lower.y)
              : upper.y - tRun * (upper.y - yMid);
            const diff = Math.abs(candY - yNow);
            if (diff < bestDiff) {
              bestDiff = diff;
              bestY = candY;
            }
          }
          // On B3 South end or 15F North end if near exact floor level
          if (bestY !== null) return bestY;
        }
        return floorMgr.getFloorDefForY(yNow).y;
      }
      return null;
    }

    function isInBuilding1(x, z) {
      return x >= B.minX - 0.3 && x <= B.maxX + 0.3 && z >= B.minZ - 0.3 && z <= B.maxZ + 0.3;
    }

    function isOnUpperFloor(x, z, yNow) {
      if (isInBuilding1(x, z) && (yNow >= 2.0 || yNow <= -1.2)) return true;
      return false;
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
              const d = Math.sqrt(dSq);
              x = cxB + (dx / d) * radius;
              z = czB + (dz / d) * radius;
            } else {
              const pL = x - c.minX;
              const pR = c.maxX - x;
              const pT = z - c.minZ;
              const pB = c.maxZ - z;
              const mp = Math.min(pL, pR, pT, pB);
              if (mp === pL) x = c.minX - radius;
              else if (mp === pR) x = c.maxX + radius;
              else if (mp === pT) z = c.minZ - radius;
              else z = c.maxZ + radius;
            }
          }
        }
      }
      return { x: x, z: z };
    }

    function resolveHospitalCollision(nx, nz, radius, yNow) {
      // Check Buildings 2-8 interior colliders if near/inside them
      const bRes = campusMgr.resolveBuildingCollision(nx, nz, radius, yNow);
      if (bRes) return bRes;

      // Building 1 colliders for the entity's actual floor (never mutate activeFloorKey from NPC collisions!)
      if (isInBuilding1(nx, nz)) {
        const fDef = floorMgr.getFloorDefForY(yNow);
        const wasCached = Boolean(floorMgr.floorCache[fDef.key]);
        const targetObj = floorMgr.getOrBuildFloor(fDef.key, openNavigator);
        if (targetObj) {
          if (!wasCached && targetObj.group && targetObj.group.parent !== floorContainer) {
            targetObj.group.visible = (fDef.key === activeFloorKey);
            floorContainer.add(targetObj.group);
          }
          let rx = nx;
          let rz = nz;
          if (fDef.key !== 'GF') {
            // Keep actor safely inside perimeter slab on elevated floors & basements (except B2 ramp doorway!)
            const onB2RampDoor = fDef.key === 'B2' && nx < B.minX + 1.5 && nz >= -74.2 && nz <= -69.8;
            if (!onB2RampDoor) {
              rx = THREE.MathUtils.clamp(rx, B.minX + 0.42, B.maxX - 0.42);
              rz = THREE.MathUtils.clamp(rz, B.minZ + 0.42, B.maxZ - 0.42);
            }
          }
          return resolveBoxList(targetObj.colliders, rx, rz, radius);
        }
      }
      return null;
    }

    function isExtraDrivable(x, z, r) {
      const pad = typeof r === 'number' ? r : 0.35;
      // Arrival Forecourt Boulevard & GF ER Ambulance Entrance Apron
      if (x >= 73.5 - pad && x <= 85.8 + pad && z >= -58.0 && z <= -10.0) return true;
      if (x >= 60.5 - pad && x <= 75.5 + pad && z >= -61.8 && z <= -50.5) return true;
      // Campus E-W Plaza Boulevard & North Ring Road
      if (x >= 21.0 && x <= 147.0 && ((z >= -57.5 && z <= -50.5) || (z >= -163.0 && z <= -157.0))) return true;
      // Campus West & East Avenues (x=55.5, x=112.5 — strictly south of z=-50.5 on hospital campus)
      if ((Math.abs(x - 55.5) <= 3.0 + pad || Math.abs(x - 112.5) <= 3.0 + pad) && z >= -163.0 && z <= -50.5) return true;
      // West Surface Visitor Parking Apron (x=25..51, z=-63.5..-55.5)
      if (x >= 25.0 && x <= 51.0 && z >= -63.5 && z <= -55.5) return true;
      // Underground Parking Ramp (x=57.4..62.2, z=-74..-54) + B2 Garage Interior
      if (x >= 57.4 && x <= 62.2 && z >= -74.0 && z <= -54.0) return true;
      if (activeFloorKey === 'B2' && x >= B.minX && x <= 93.0 && z >= B.minZ && z <= B.maxZ) return true;
      return false;
    }

    function isOnCampus(pos) {
      return Boolean(pos && pos.x >= 20.0 && pos.x <= 150.0 && pos.z <= -15.0 && pos.z >= -176.0);
    }

    function detectZone(pos) {
      if (!pos) return null;
      if (isInBuilding1(pos.x, pos.z)) {
        const fd = floorMgr.getFloorDefForY(pos.y);
        return 'Seoul Royal Main Hospital · ' + fd.key + ' (' + fd.zone + ')';
      }
      if (pos.z <= -52.0 && pos.x >= 22.0 && pos.x <= 146.0) {
        return 'Seoul Royal University Medical Centre Campus';
      }
      return null;
    }

    function applyWallCutaway(wallsObj, activeInside, bounds, playerPos, camPos) {
      if (!wallsObj) return;
      if (wallsObj.ceilingGrp) {
        wallsObj.ceilingGrp.visible = !activeInside || Boolean(camPos && camPos.y < (playerPos.y + 2.35));
      }
      if (!activeInside) {
        if (wallsObj.wallN) wallsObj.wallN.visible = true;
        if (wallsObj.wallS) wallsObj.wallS.visible = true;
        if (wallsObj.wallE) wallsObj.wallE.visible = true;
        if (wallsObj.wallW) wallsObj.wallW.visible = true;
        return;
      }
      let hideN = false;
      let hideS = false;
      let hideE = false;
      let hideW = false;
      if (!camPos || (camPos.y - playerPos.y > 18.0)) {
        hideN = true; hideS = true; hideE = true; hideW = true;
      } else {
        hideN = camPos.z < bounds.minZ + 1.0 || (camPos.z < playerPos.z - 0.8 && camPos.z < bounds.cz);
        hideS = camPos.z > bounds.maxZ - 1.0 || (camPos.z > playerPos.z + 0.8 && camPos.z > bounds.cz);
        hideW = camPos.x < bounds.minX + 1.0 || (camPos.x < playerPos.x - 0.8 && camPos.x < bounds.cx);
        hideE = camPos.x > bounds.maxX - 1.0 || (camPos.x > playerPos.x + 0.8 && camPos.x > bounds.cx);
        if (!hideN && !hideS && !hideE && !hideW) {
          if (Math.abs(camPos.z - playerPos.z) >= Math.abs(camPos.x - playerPos.x)) {
            if (camPos.z >= playerPos.z) hideS = true; else hideN = true;
          } else {
            if (camPos.x >= playerPos.x) hideE = true; else hideW = true;
          }
        }
      }
      if (wallsObj.wallN) wallsObj.wallN.visible = !hideN;
      if (wallsObj.wallS) wallsObj.wallS.visible = !hideS;
      if (wallsObj.wallE) wallsObj.wallE.visible = !hideE;
      if (wallsObj.wallW) wallsObj.wallW.visible = !hideW;
    }

    function updateCutaway(playerPos, mode, camPos) {
      if (!playerPos) return;
      const forceExterior = mode === 'exterior';
      const insideB1 = !forceExterior && isInBuilding1(playerPos.x, playerPos.z);

      if (insideB1) {
        const fd = floorMgr.getFloorDefForY(playerPos.y);
        if (fd && fd.key !== activeFloorKey) setActiveFloor(fd.key);
        const activeFd = floorMgr.floorDefByKey[activeFloorKey] || fd;
        const activeIdx = activeFd ? activeFd.idx : 0;
        b1TowerUpper.visible = true;
        // Show ground canopy + every exterior floor tier strictly below the active storey so 2F-15F never float in empty sky!
        b1TowerGroundShell.visible = (activeIdx >= 0);
        b1CrownGroup.visible = (activeIdx >= 14);
        for (let fl = 1; fl <= upperBandCount; fl++) {
          if (b1UpperTiers[fl]) b1UpperTiers[fl].visible = (activeIdx > fl);
        }
      } else {
        b1TowerUpper.visible = true;
        b1TowerGroundShell.visible = true;
        b1CrownGroup.visible = true;
        for (let fl = 1; fl <= upperBandCount; fl++) {
          if (b1UpperTiers[fl]) b1UpperTiers[fl].visible = true;
        }
        if (!forceExterior && Math.abs(playerPos.y) < 1.35 && activeFloorKey !== 'GF') {
          setActiveFloor('GF');
        }
      }

      const curObj = floorMgr.floorCache[activeFloorKey];
      if (curObj && curObj.walls) {
        applyWallCutaway(curObj.walls, insideB1, B, playerPos, camPos);
      }

      const isSub = insideB1 && (activeFloorKey === 'B1' || activeFloorKey === 'B2' || activeFloorKey === 'B3');
      basementSurround.visible = isSub;
      campusMgr.updateProximity(playerPos.x, playerPos.z, playerPos.y, forceExterior, camPos);
    }

    function clipCameraPos(focusPos, desiredCamPos) {
      if (!focusPos || !desiredCamPos) return;
      if (!isInBuilding1(focusPos.x, focusPos.z)) return;
      if (desiredCamPos.y - focusPos.y > 4.8) return;
      const curObj = floorMgr.floorCache[activeFloorKey];
      if (!curObj || !Array.isArray(curObj.colliders)) return;
      const dx = desiredCamPos.x - focusPos.x;
      const dz = desiredCamPos.z - focusPos.z;
      const segLen = Math.hypot(dx, dz);
      if (segLen < 0.6) return;

      const pad = 0.34;
      let bestT = 1.0;
      const list = curObj.colliders;
      for (let i = 0; i < list.length; i++) {
        const c = list[i];
        if (!c || !c.isWall) continue;
        // Skip outer building perimeter edges since camera-side outer curtain glass already cuts away
        if (
          c.maxZ <= B.minZ + 0.55 ||
          c.minZ >= B.maxZ - 0.55 ||
          c.maxX <= B.minX + 0.55 ||
          c.minX >= B.maxX - 0.55
        ) {
          continue;
        }
        const x0 = c.minX - pad;
        const x1 = c.maxX + pad;
        const z0 = c.minZ - pad;
        const z1 = c.maxZ + pad;
        if (focusPos.x >= x0 && focusPos.x <= x1 && focusPos.z >= z0 && focusPos.z <= z1) continue;

        let tMin = 0.0;
        let tMax = bestT;
        if (Math.abs(dx) < 1e-6) {
          if (focusPos.x < x0 || focusPos.x > x1) continue;
        } else {
          const tx1 = (x0 - focusPos.x) / dx;
          const tx2 = (x1 - focusPos.x) / dx;
          tMin = Math.max(tMin, Math.min(tx1, tx2));
          tMax = Math.min(tMax, Math.max(tx1, tx2));
          if (tMin > tMax) continue;
        }
        if (Math.abs(dz) < 1e-6) {
          if (focusPos.z < z0 || focusPos.z > z1) continue;
        } else {
          const tz1 = (z0 - focusPos.z) / dz;
          const tz2 = (z1 - focusPos.z) / dz;
          tMin = Math.max(tMin, Math.min(tz1, tz2));
          tMax = Math.min(tMax, Math.max(tz1, tz2));
          if (tMin > tMax) continue;
        }
        if (tMin > 0.05 && tMin < bestT) {
          bestT = tMin;
        }
      }
      if (bestT < 0.995) {
        const minT = Math.min(0.95, 1.75 / segLen);
        const finalT = Math.max(minT, bestT * 0.96);
        desiredCamPos.x = focusPos.x + dx * finalT;
        desiredCamPos.z = focusPos.z + dz * finalT;
        desiredCamPos.y += (1.0 - finalT) * 1.1;
      }
    }

    function isInSubterraneanBasement(playerPos) {
      if (!playerPos) return false;
      return isInBuilding1(playerPos.x, playerPos.z) && playerPos.y < -1.0;
    }

    function update(elapsedSec) {
      const f15 = floorMgr.floorCache['15F'];
      if (f15 && f15.heliRotor && f15.group && f15.group.visible) {
        f15.heliRotor.rotation.y = elapsedSec * 14.0;
      }
    }

    return {
      groundHeightAtHospital: groundHeightAtHospital,
      isOnUpperFloor: isOnUpperFloor,
      resolveHospitalCollision: resolveHospitalCollision,
      isExtraDrivable: isExtraDrivable,
      detectZone: detectZone,
      updateCutaway: updateCutaway,
      clipCameraPos: clipCameraPos,
      isInSubterraneanBasement: isInSubterraneanBasement,
      isOnCampus: isOnCampus,
      setPlayerRefs: setPlayerRefs,
      setActiveFloor: setActiveFloor,
      openNavigator: openNavigator,
      goToFloor: goToFloor,
      update: update,
      getActiveFloorKey: function () { return activeFloorKey; },
      FLOOR_DEFS: floorMgr.FLOOR_DEFS,
      dispose: function () {
        if (campusMgr && typeof campusMgr.dispose === 'function') campusMgr.dispose();
        localGeos.forEach(function (g) { g.dispose(); });
        localMats.forEach(function (m) { m.dispose(); });
        localTex.forEach(function (t) { t.dispose(); });
      },
    };
  }

  window.CrownHospital = {
    build: buildRoyalHospital,
  };
})();
