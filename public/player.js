(function () {
  'use strict';

  window.CrownGame = window.CrownGame || {};

  function resolveOutfitPalette(wardrobe) {
    const W = window.CrownWardrobe;
    if (!W) {
      return {
        primary: '#ece8e2',
        secondary: '#cfa74e',
        accent: '#2b5ea8',
        trim: '#fffaf2',
        category: 'gowns',
        outfitId: 'versailles-ivory-gown',
      };
    }
    const cfg = W.clampWardrobe(wardrobe || W.createDefaultWardrobe());
    const outfit =
      W.OUTFITS.find(function (o) {
        return o.id === cfg.outfitId;
      }) || W.OUTFITS[0];
    const themeId = cfg.themeId === 'signature' ? outfit.defaultTheme : cfg.themeId;
    const theme =
      W.COLOR_THEMES.find(function (t) {
        return t.id === themeId;
      }) || W.COLOR_THEMES[1];
    return {
      primary: theme.primary,
      secondary: theme.secondary,
      accent: theme.accent,
      trim: theme.trim || '#fffaf2',
      category: outfit.category,
      outfitId: outfit.id,
    };
  }

  function resolveLookData(look) {
    const L = window.CrownLooks;
    const cfg = L ? L.clampLook(look || L.createDefaultLook()) : look || {};
    const skinPal = L && typeof L.getSkinPalette === 'function' ? L.getSkinPalette(cfg) : null;

    let lipHex = '#cc7b86';
    if (L && Array.isArray(L.LIPSTICK_SHADES)) {
      const foundLip = L.LIPSTICK_SHADES.find(function (item) {
        return item.id === cfg.lipstick;
      });
      if (foundLip) lipHex = foundLip.hex;
    }

    let eyeHex = cfg.eyeColorHex || '#3b6ca8';
    if (!cfg.eyeColorHex && L && Array.isArray(L.EYE_COLORS)) {
      const foundEye = L.EYE_COLORS.find(function (item) {
        return item.id === cfg.eyeColorId;
      });
      if (foundEye) eyeHex = foundEye.hex;
    }

    let blushHex = (skinPal && skinPal.blushTint) || '#e0899a';
    if (L && Array.isArray(L.BLUSH_STYLES)) {
      const foundBlush = L.BLUSH_STYLES.find(function (item) {
        return item.id === cfg.blush;
      });
      if (foundBlush && cfg.blush !== 'none') blushHex = foundBlush.hex;
    }

    let shadowHex = '#d8b57d';
    let shadowAlpha = 0.25;
    if (L && Array.isArray(L.EYESHADOW_PALETTES)) {
      const foundShadow = L.EYESHADOW_PALETTES.find(function (item) {
        return item.id === cfg.eyeshadow;
      });
      if (foundShadow) {
        shadowHex = foundShadow.hex;
        shadowAlpha = foundShadow.alpha;
      }
    }

    return {
      cfg: cfg,
      gender: cfg.gender || 'female',
      facialHair: cfg.facialHair || 'none',
      jawShape: cfg.jawShape || 'heart-taper',
      skinHex: (skinPal && skinPal.base) || '#f0cbb4',
      skinShadowHex: (skinPal && skinPal.shadow) || '#ca987b',
      skinHighlightHex: (skinPal && skinPal.highlight) || '#fde5d5',
      blushHex: blushHex,
      blushIntensity: typeof cfg.blushIntensity === 'number' ? cfg.blushIntensity : 0.45,
      hairRootHex: cfg.hairRootHex || '#a9854c',
      hairTipHex: cfg.hairTipHex || '#e9d39c',
      hairHighlightHex: cfg.hairHighlightHex || '#fff2cf',
      eyeHex: eyeHex,
      eyeShape: cfg.eyeShape || 'almond',
      eyeSize: cfg.faceSliders && typeof cfg.faceSliders.eyeSize === 'number' ? cfg.faceSliders.eyeSize : 1.0,
      eyeSpacing: cfg.faceSliders && typeof cfg.faceSliders.eyeSpacing === 'number' ? cfg.faceSliders.eyeSpacing : 1.0,
      eyeDepth: typeof cfg.eyeDepth === 'number' ? cfg.eyeDepth : 0.55,
      pupilShape: cfg.pupilShape || 'round',
      eyeliner: cfg.eyeliner || 'classic-wing',
      shadowHex: shadowHex,
      shadowAlpha: shadowAlpha,
      lipHex: lipHex,
      lipFullness: cfg.faceSliders && typeof cfg.faceSliders.lipFullness === 'number' ? cfg.faceSliders.lipFullness : 1.0,
      browStyle: cfg.browStyle || 'arched',
      freckles: cfg.freckles || 'none',
      mole: cfg.mole || 'none',
      hairStyle: cfg.hairStyle || 'regal-waves',
    };
  }

  function hexToRgba(hex, alpha) {
    const clean = String(hex || '#ffffff').replace('#', '');
    const r = parseInt(clean.slice(0, 2), 16) || 200;
    const g = parseInt(clean.slice(2, 4), 16) || 170;
    const b = parseInt(clean.slice(4, 6), 16) || 150;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  const _sharedTexCache = Object.create(null);
  const _sharedMatCache = Object.create(null);
  const _sharedGeoCache = Object.create(null);

  function markShared(res) {
    if (res) {
      if (!res.userData) res.userData = {};
      res.userData._sharedCache = true;
    }
    return res;
  }

  function getCachedGeo(key, builder) {
    if (!_sharedGeoCache[key]) {
      _sharedGeoCache[key] = markShared(builder());
    }
    return _sharedGeoCache[key];
  }

  function getCachedStdMat(key, params) {
    if (!_sharedMatCache[key]) {
      const THREE = window.THREE;
      _sharedMatCache[key] = markShared(new THREE.MeshStandardMaterial(params));
    }
    return _sharedMatCache[key];
  }

  function clearSharedCaches() {
    Object.keys(_sharedTexCache).forEach(function (k) {
      if (_sharedTexCache[k] && typeof _sharedTexCache[k].dispose === 'function') _sharedTexCache[k].dispose();
      delete _sharedTexCache[k];
    });
    Object.keys(_sharedMatCache).forEach(function (k) {
      if (_sharedMatCache[k] && typeof _sharedMatCache[k].dispose === 'function') _sharedMatCache[k].dispose();
      delete _sharedMatCache[k];
    });
    Object.keys(_sharedGeoCache).forEach(function (k) {
      if (_sharedGeoCache[k] && typeof _sharedGeoCache[k].dispose === 'function') _sharedGeoCache[k].dispose();
      delete _sharedGeoCache[k];
    });
  }

  /**
   * 512x512 (player) / 256x256 (NPC) crisp planar-projected royal face texture.
   * Front face vertices map cleanly into x=[0.16..0.84], y=[0.06..0.94]; back-of-head maps to [0..0.12].
   */
  function createRoyalFaceTexture(lookInfo, texSize) {
    const THREE = window.THREE;
    const size = texSize || 512;
    const s = size / 512;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (s !== 1) ctx.scale(s, s);
    const vSize = 512;

    ctx.fillStyle = lookInfo.skinHex;
    ctx.fillRect(0, 0, vSize, vSize);

    // Subtle facial volumetric sculpting (forehead light, temple & jaw contour)
    const cx = vSize * 0.5;
    const faceGlow = ctx.createRadialGradient(cx, vSize * 0.48, vSize * 0.04, cx, vSize * 0.5, vSize * 0.36);
    faceGlow.addColorStop(0, hexToRgba(lookInfo.skinHighlightHex, 0.36));
    faceGlow.addColorStop(0.65, hexToRgba(lookInfo.skinHex, 0));
    faceGlow.addColorStop(1, hexToRgba(lookInfo.skinShadowHex, 0.42));
    ctx.fillStyle = faceGlow;
    ctx.fillRect(vSize * 0.1, 0, vSize * 0.85, vSize);

    // Eye anchors match planar projection of sculptural head (+y = top of canvas in UV, canvas y=0 is top!)
    // In BufferGeometry UV v=0 is chin (bottom -> canvas y=vSize), v=1 is crown (top -> canvas y=0)
    const eyeY = vSize * 0.47;
    const eyeSep = vSize * 0.095 * lookInfo.eyeSpacing;
    const eyeScale = 0.92 + (lookInfo.eyeSize - 0.85) * 0.55;
    const rx = 25 * eyeScale;
    const ry = (lookInfo.eyeShape === 'doe' ? 16.5 : lookInfo.eyeShape === 'hooded' ? 12.2 : 14.5) * eyeScale;

    // Airbrushed Cheekbone Blush + Sims Mobile Soft Cheek Highlight
    if (lookInfo.blushIntensity > 0.02) {
      [-1, 1].forEach(function (side) {
        const bx = cx + side * vSize * 0.14;
        const by = vSize * 0.585;
        const bg = ctx.createRadialGradient(bx, by, 4, bx, by, 44);
        bg.addColorStop(0, hexToRgba(lookInfo.blushHex, Math.min(0.55, lookInfo.blushIntensity * 0.5)));
        bg.addColorStop(1, hexToRgba(lookInfo.blushHex, 0));
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(bx, by, 44, 0, Math.PI * 2);
        ctx.fill();

        const hl = ctx.createRadialGradient(bx - side * 4, by - 16, 2, bx - side * 4, by - 16, 22);
        hl.addColorStop(0, hexToRgba(lookInfo.skinHighlightHex, 0.32));
        hl.addColorStop(1, hexToRgba(lookInfo.skinHighlightHex, 0));
        ctx.fillStyle = hl;
        ctx.beginPath();
        ctx.arc(bx - side * 4, by - 16, 22, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Soft sculpted nose bridge highlight + subtle nostrils shadow (zero cone polygon needed!)
    const noseBridge = ctx.createLinearGradient(cx, eyeY - 4, cx, vSize * 0.615);
    noseBridge.addColorStop(0, hexToRgba(lookInfo.skinHighlightHex, 0.45));
    noseBridge.addColorStop(1, hexToRgba(lookInfo.skinHighlightHex, 0.14));
    ctx.strokeStyle = noseBridge;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, eyeY - 2);
    ctx.lineTo(cx, vSize * 0.6);
    ctx.stroke();

    ctx.fillStyle = hexToRgba(lookInfo.skinShadowHex, 0.34);
    ctx.beginPath();
    ctx.ellipse(cx, vSize * 0.616, 15, 5.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = hexToRgba(lookInfo.skinShadowHex, 0.55);
    [-1, 1].forEach(function (s) {
      ctx.beginPath();
      ctx.ellipse(cx + s * 6.5, vSize * 0.62, 2.8, 1.6, s * 0.25, 0, Math.PI * 2);
      ctx.fill();
    });

    // Freckles
    if (lookInfo.freckles && lookInfo.freckles !== 'none') {
      ctx.fillStyle = hexToRgba(lookInfo.skinShadowHex, 0.55);
      const count = lookInfo.freckles === 'full-cheek' ? 32 : 16;
      for (let i = 0; i < count; i++) {
        const fx = cx + Math.sin(i * 7.3) * (lookInfo.freckles === 'light-nose' ? 28 : 66);
        const fy = vSize * 0.555 + Math.cos(i * 4.1) * 14;
        ctx.beginPath();
        ctx.arc(fx, fy, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Beauty Mark / Mole
    if (lookInfo.mole && lookInfo.mole !== 'none') {
      ctx.fillStyle = '#331d19';
      let mx = cx - 44;
      let my = vSize * 0.57;
      if (lookInfo.mole === 'lip-corner') {
        mx = cx + 32;
        my = vSize * 0.695;
      } else if (lookInfo.mole === 'brow-arch') {
        mx = cx + 48;
        my = eyeY - 30;
      }
      ctx.beginPath();
      ctx.arc(mx, my, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // High-Definition Living Eyes (Orbital Depth + Eyeshadow + Optical Iris + Distinct Pupil Shape)
    const depth = typeof lookInfo.eyeDepth === 'number' ? lookInfo.eyeDepth : 0.55;
    const tiltAngle = lookInfo.eyeShape === 'cat-eye' ? -0.14 : lookInfo.eyeShape === 'doe' ? 0.03 : -0.06;

    [-1, 1].forEach(function (side) {
      const ex = cx + side * eyeSep;
      ctx.save();
      ctx.translate(ex, eyeY);
      ctx.rotate(side * tiltAngle);

      // Orbital depth socket shadow + eyeshadow
      const sock = ctx.createRadialGradient(0, -3, rx * 0.25, 0, -2, rx * 1.48);
      sock.addColorStop(0, hexToRgba(lookInfo.shadowHex, Math.max(0.18 + depth * 0.34, lookInfo.shadowAlpha)));
      sock.addColorStop(1, hexToRgba(lookInfo.skinHex, 0));
      ctx.fillStyle = sock;
      ctx.beginPath();
      ctx.ellipse(0, -2, rx * 1.45, ry * 1.55, 0, 0, Math.PI * 2);
      ctx.fill();

      // Crease shadow arc
      ctx.strokeStyle = hexToRgba(lookInfo.skinShadowHex, 0.35 + depth * 0.35);
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(-rx * 0.9, -ry * 0.72);
      ctx.quadraticCurveTo(0, -ry * 1.55, rx * 0.95, -ry * 0.65);
      ctx.stroke();

      // Almond Eye Sclera Opening
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(-rx, 1);
      ctx.bezierCurveTo(-rx * 0.48, -ry * 1.08, rx * 0.48, -ry * 1.08, rx, 0);
      ctx.bezierCurveTo(rx * 0.46, ry * 0.92, -rx * 0.46, ry * 0.92, -rx, 1);
      ctx.closePath();

      const scleraGrad = ctx.createLinearGradient(0, -ry, 0, ry);
      scleraGrad.addColorStop(0, '#cfc7ca');
      scleraGrad.addColorStop(0.28, '#fffcf9');
      scleraGrad.addColorStop(1, '#f1eae6');
      ctx.fillStyle = scleraGrad;
      ctx.fill();
      ctx.clip();

      // Tear duct pink corner
      ctx.fillStyle = 'rgba(214, 130, 140, 0.55)';
      ctx.beginPath();
      ctx.arc(-side * rx * 0.88, 0.5, rx * 0.14, 0, Math.PI * 2);
      ctx.fill();

      // Multi-ring Optical Iris
      const irisR = ry * 0.9;
      const irisGrad = ctx.createRadialGradient(0, irisR * 0.12, irisR * 0.12, 0, 0, irisR);
      irisGrad.addColorStop(0, lookInfo.eyeHex);
      irisGrad.addColorStop(0.68, lookInfo.eyeHex);
      irisGrad.addColorStop(0.9, '#1a121d');
      irisGrad.addColorStop(1, '#0d0810');
      ctx.fillStyle = irisGrad;
      ctx.beginPath();
      ctx.arc(0, 0, irisR, 0, Math.PI * 2);
      ctx.fill();

      // Subtle Golden/Bright Iris Collarette Rim
      ctx.strokeStyle = 'rgba(255, 240, 200, 0.25)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, irisR * 0.56, 0, Math.PI * 2);
      ctx.stroke();

      // Crisp CAS Pupil Shapes
      ctx.fillStyle = '#090609';
      const pShape = lookInfo.pupilShape;
      if (pShape === 'feline-slit') {
        ctx.beginPath();
        ctx.ellipse(0, 0, irisR * 0.22, irisR * 0.7, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (pShape === 'almond-soft') {
        ctx.beginPath();
        ctx.ellipse(0, 0, irisR * 0.36, irisR * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (pShape === 'dilated') {
        ctx.beginPath();
        ctx.arc(0, 0, irisR * 0.62, 0, Math.PI * 2);
        ctx.fill();
      } else if (pShape === 'pinpoint') {
        ctx.beginPath();
        ctx.arc(0, 0, irisR * 0.25, 0, Math.PI * 2);
        ctx.fill();
      } else if (pShape === 'starlight') {
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const ang = (k / 8) * Math.PI * 2;
          const rPt = k % 2 === 0 ? irisR * 0.58 : irisR * 0.28;
          if (k === 0) ctx.moveTo(Math.cos(ang) * rPt, Math.sin(ang) * rPt);
          else ctx.lineTo(Math.cos(ang) * rPt, Math.sin(ang) * rPt);
        }
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, irisR * 0.44, 0, Math.PI * 2);
        ctx.fill();
      }

      // Glossy Living Catchlights
      ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
      ctx.beginPath();
      ctx.arc(-irisR * 0.34, -irisR * 0.34, irisR * 0.24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.62)';
      ctx.beginPath();
      ctx.arc(irisR * 0.28, irisR * 0.28, irisR * 0.12, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Upper Eyelash Line + Parisian Winged Eyeliner
      ctx.strokeStyle = '#150d12';
      ctx.lineWidth = lookInfo.eyeliner === 'none' ? 2.4 : 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-rx, 1);
      ctx.bezierCurveTo(-rx * 0.48, -ry * 1.12, rx * 0.48, -ry * 1.12, rx, 0);
      if (lookInfo.eyeliner !== 'none') {
        ctx.lineTo(rx + side * 8, -6);
      }
      ctx.stroke();

      // Lower Lash Shadow
      ctx.strokeStyle = 'rgba(42, 26, 30, 0.38)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-rx * 0.72, ry * 0.42);
      ctx.quadraticCurveTo(0, ry * 0.94, rx * 0.78, ry * 0.35);
      ctx.stroke();

      ctx.restore();

      // Arched Feathered Eyebrows
      ctx.strokeStyle = lookInfo.hairRootHex;
      ctx.lineWidth = lookInfo.gender === 'male' ? 6.2 : 4.6;
      ctx.lineCap = 'round';
      const browY = eyeY - ry * 1.75;
      ctx.beginPath();
      ctx.moveTo(ex - side * rx * 0.85, browY + 4);
      ctx.quadraticCurveTo(
        ex + side * rx * 0.1,
        browY - (lookInfo.browStyle === 'soft-straight' ? 4 : 9),
        ex + side * rx * 1.08,
        browY + 2
      );
      ctx.stroke();
    });

    // Sculpted Cupid's Bow Couture Lips
    const lipY = vSize * 0.71;
    const lipW = 28 * (0.9 + lookInfo.lipFullness * 0.14);
    const lipH = 10.5 * (0.82 + lookInfo.lipFullness * 0.28);

    ctx.fillStyle = lookInfo.lipHex;
    ctx.beginPath();
    ctx.moveTo(cx - lipW, lipY);
    ctx.quadraticCurveTo(cx - lipW * 0.42, lipY - lipH * 0.92, cx - lipW * 0.16, lipY - lipH * 0.76);
    ctx.quadraticCurveTo(cx, lipY - lipH * 0.38, cx + lipW * 0.16, lipY - lipH * 0.76);
    ctx.quadraticCurveTo(cx + lipW * 0.42, lipY - lipH * 0.92, cx + lipW, lipY);
    ctx.quadraticCurveTo(cx, lipY + 2, cx - lipW, lipY);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx - lipW * 0.92, lipY);
    ctx.quadraticCurveTo(cx, lipY + lipH * 1.55, cx + lipW * 0.92, lipY);
    ctx.quadraticCurveTo(cx, lipY + 1.2, cx - lipW * 0.92, lipY);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(48, 18, 26, 0.44)';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(cx - lipW * 0.85, lipY);
    ctx.quadraticCurveTo(cx, lipY + 2.2, cx + lipW * 0.85, lipY);
    ctx.stroke();

    ctx.fillStyle = lookInfo.gender === 'male' ? 'rgba(255, 242, 246, 0.14)' : 'rgba(255, 242, 246, 0.48)';
    ctx.beginPath();
    ctx.ellipse(cx, lipY + lipH * 0.56, lipW * 0.36, lipH * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();

    // Masculine Groomed Facial Hair (Mustache, Goatee, Stubble, Full Beard)
    if (lookInfo.facialHair && lookInfo.facialHair !== 'none') {
      const fhCol = lookInfo.hairRootHex || '#241714';
      if (lookInfo.facialHair === 'light-stubble' || lookInfo.facialHair === 'trimmed-beard') {
        const isFull = lookInfo.facialHair === 'trimmed-beard';
        ctx.fillStyle = hexToRgba(fhCol, isFull ? 0.72 : 0.25);
        ctx.beginPath();
        ctx.moveTo(cx - 88, vSize * 0.58);
        ctx.bezierCurveTo(cx - 82, vSize * 0.82, cx - 42, vSize * 0.92, cx, vSize * 0.94);
        ctx.bezierCurveTo(cx + 42, vSize * 0.92, cx + 82, vSize * 0.82, cx + 88, vSize * 0.58);
        ctx.quadraticCurveTo(cx + 38, vSize * 0.67, cx, vSize * 0.65);
        ctx.quadraticCurveTo(cx - 38, vSize * 0.67, cx - 88, vSize * 0.58);
        ctx.closePath();
        ctx.fill();
      }
      if (lookInfo.facialHair === 'goatee-stache' || lookInfo.facialHair === 'trimmed-beard') {
        ctx.strokeStyle = hexToRgba(fhCol, 0.92);
        ctx.lineWidth = 6.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - lipW * 1.15, lipY - 2);
        ctx.quadraticCurveTo(cx - lipW * 0.42, lipY - lipH * 1.55, cx, lipY - lipH * 1.25);
        ctx.quadraticCurveTo(cx + lipW * 0.42, lipY - lipH * 1.55, cx + lipW * 1.15, lipY - 2);
        ctx.stroke();

        // Chin goatee + soul patch
        ctx.fillStyle = hexToRgba(fhCol, 0.88);
        ctx.beginPath();
        ctx.moveTo(cx - 12, lipY + lipH * 1.38);
        ctx.lineTo(cx + 12, lipY + lipH * 1.38);
        ctx.lineTo(cx + 24, vSize * 0.88);
        ctx.quadraticCurveTo(cx, vSize * 0.93, cx - 24, vSize * 0.88);
        ctx.closePath();
        ctx.fill();
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * 512x512 (player) / 256x256 (NPC) tailored haute-couture bodice, bra/panties, or gown fabric texture.
   */
  function createCoutureFabricTexture(primaryHex, goldHex, trimHex, outfitId, role, skinHex, texSize, accentHex) {
    const THREE = window.THREE;
    const size = texSize || 512;
    const s = size / 512;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (s !== 1) ctx.scale(s, s);
    const vSize = 512;
    const skin = skinHex || '#f0cbb4';
    const accent = accentHex || trimHex || '#ffffff';

    function finishTex(repeat) {
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      if (repeat) {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
      }
      tex.needsUpdate = true;
      return tex;
    }

    if (role === 'royal' && outfitId === 'foundation-slip') {
      ctx.fillStyle = skin;
      ctx.fillRect(0, 0, vSize, vSize);
      const braTop = vSize * 0.22;
      const braBot = vSize * 0.4;
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, braTop, vSize, braBot - braTop);
      ctx.strokeStyle = goldHex;
      ctx.lineWidth = 4;
      ctx.strokeRect(0, braTop, vSize, braBot - braTop);
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, vSize * 0.8, vSize, vSize * 0.2);
      ctx.strokeStyle = goldHex;
      ctx.strokeRect(0, vSize * 0.8, vSize, vSize * 0.2);
      return finishTex(false);
    }

    // Two-piece outfits & detailed street fashion on Torso UV (theta=0/+Z at x=0 & x=512, theta=PI/-Z at x=256; wait: sin(theta)=x, cos(theta)=z, so FRONT is u=0..0.15 and u=0.85..1.0! And u=0.5 is BACK! Keep center panels wrapped nicely around front u=0/1 & sides u=0.25/0.75!)
    if ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') && outfitId === 'boho-ivory-maxi') {
      ctx.fillStyle = skin;
      ctx.fillRect(0, 0, vSize, vSize);
      // Cream cowl halter crop top (top chest -> mid ribcage)
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, vSize * 0.22, vSize, vSize * 0.26);
      // Black waistband & ivory tiered skirt top on hips
      ctx.fillStyle = '#1b181d';
      ctx.fillRect(0, vSize * 0.72, vSize, vSize * 0.08);
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, vSize * 0.80, vSize, vSize * 0.20);
      return finishTex(true);
    }

    if ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') && outfitId === 'midnight-butterfly-flares') {
      ctx.fillStyle = skin;
      ctx.fillRect(0, 0, vSize, vSize);
      // Black cowl halter crop top
      ctx.fillStyle = '#1b181f';
      ctx.fillRect(0, vSize * 0.22, vSize, vSize * 0.26);
      // Low-rise black trousers waist with silver butterfly clasp on right front hip
      ctx.fillStyle = '#17151c';
      ctx.fillRect(0, vSize * 0.72, vSize, vSize * 0.28);
      ctx.strokeStyle = '#e0e6f2';
      ctx.lineWidth = 4;
      ctx.strokeRect(vSize * 0.14, vSize * 0.76, 18, 12);
      return finishTex(true);
    }

    if ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') && outfitId === 'shearling-flare-jeans') {
      // Pastel pink shearling jacket over patterned cream knit turtleneck + indigo jeans waist
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, 0, vSize, vSize * 0.74);
      // Cream turtleneck V-opening along front centerline (theta=0 is u=0 and u=1)
      ctx.fillStyle = accent;
      ctx.fillRect(0, 0, vSize * 0.14, vSize * 0.74);
      ctx.fillRect(vSize * 0.86, 0, vSize * 0.14, vSize * 0.74);
      // Cream shearling collar band along collarbone
      ctx.fillStyle = trimHex;
      ctx.fillRect(0, 0, vSize, vSize * 0.22);
      // Dark indigo flare jeans pelvis
      ctx.fillStyle = goldHex;
      ctx.fillRect(0, vSize * 0.74, vSize, vSize * 0.26);
      return finishTex(true);
    }

    if ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') && outfitId === 'argyle-mini-bolero') {
      ctx.fillStyle = skin;
      ctx.fillRect(0, 0, vSize, vSize * 0.20);
      ctx.fillStyle = goldHex;
      ctx.fillRect(0, vSize * 0.20, vSize, vSize * 0.80);
      // Argyle diamonds
      ctx.fillStyle = '#ffffff';
      for (let gx = 24; gx < vSize; gx += 64) {
        for (let gy = 135; gy < vSize - 20; gy += 72) {
          ctx.beginPath();
          ctx.moveTo(gx, gy - 26);
          ctx.lineTo(gx + 22, gy);
          ctx.lineTo(gx, gy + 26);
          ctx.lineTo(gx - 22, gy);
          ctx.closePath();
          ctx.fill();
        }
      }
      return finishTex(true);
    }

    if ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') && outfitId === 'grunge-stripe-shorts') {
      ctx.fillStyle = skin;
      ctx.fillRect(0, 0, vSize, vSize * 0.20);
      // Charcoal & grey horizontal striped off-shoulder knit
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, vSize * 0.20, vSize, vSize * 0.50);
      ctx.fillStyle = accent;
      for (let sy = vSize * 0.24; sy < vSize * 0.68; sy += 34) {
        ctx.fillRect(0, sy, vSize, 10);
      }
      // Studded low-rise black micro-shorts
      ctx.fillStyle = '#151419';
      ctx.fillRect(0, vSize * 0.70, vSize, vSize * 0.30);
      ctx.fillStyle = '#d4d9e2';
      for (let sx = 18; sx < vSize; sx += 36) {
        ctx.beginPath();
        ctx.arc(sx, vSize * 0.74, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      return finishTex(true);
    }

    if ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') && outfitId === 'cobalt-floral-sundress') {
      ctx.fillStyle = skin;
      ctx.fillRect(0, 0, vSize, vSize * 0.18);
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, vSize * 0.18, vSize, vSize * 0.82);
      // Vivid cobalt blue floral print
      for (let fx = 28; fx < vSize; fx += 72) {
        for (let fy = 128; fy < vSize - 24; fy += 78) {
          ctx.fillStyle = goldHex;
          ctx.beginPath();
          ctx.ellipse(fx, fy, 20, 14, (fx + fy) * 0.02, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = accent;
          ctx.beginPath();
          ctx.ellipse(fx + 14, fy + 16, 12, 9, -0.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      return finishTex(true);
    }

    if ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') && outfitId === 'plaid-tiecrop-widejeans') {
      ctx.fillStyle = skin;
      ctx.fillRect(0, 0, vSize, vSize);
      // Navy tartan plaid short crop top
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, vSize * 0.16, vSize, vSize * 0.34);
      ctx.strokeStyle = 'rgba(235, 240, 250, 0.52)';
      ctx.lineWidth = 4;
      for (let px = 0; px < vSize; px += 44) {
        ctx.beginPath();
        ctx.moveTo(px, vSize * 0.16);
        ctx.lineTo(px, vSize * 0.50);
        ctx.stroke();
      }
      for (let py = vSize * 0.20; py < vSize * 0.48; py += 36) {
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(vSize, py);
        ctx.stroke();
      }
      // Dark waistband + light-wash jeans pelvis
      ctx.fillStyle = trimHex;
      ctx.fillRect(0, vSize * 0.72, vSize, vSize * 0.07);
      ctx.fillStyle = goldHex;
      ctx.fillRect(0, vSize * 0.79, vSize, vSize * 0.21);
      return finishTex(true);
    }

    if ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') && outfitId === 'chore-jacket-widejeans') {
      // Dark espresso utility chore jacket over black crew tee + grey wide denim waist
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, 0, vSize, vSize * 0.76);
      // Black crew neck & front tee gap
      ctx.fillStyle = '#19181d';
      ctx.fillRect(0, 0, vSize * 0.13, vSize * 0.76);
      ctx.fillRect(vSize * 0.87, 0, vSize * 0.13, vSize * 0.76);
      // Jacket collar & chest pocket seam
      ctx.strokeStyle = trimHex;
      ctx.lineWidth = 4;
      ctx.strokeRect(vSize * 0.17, vSize * 0.26, 48, 54);
      ctx.strokeRect(vSize * 0.74, vSize * 0.26, 48, 54);
      // Washed slate charcoal jeans waist
      ctx.fillStyle = goldHex;
      ctx.fillRect(0, vSize * 0.76, vSize, vSize * 0.24);
      return finishTex(true);
    }

    const baseGrad = ctx.createLinearGradient(0, 0, 0, vSize);
    baseGrad.addColorStop(0, primaryHex);
    baseGrad.addColorStop(0.55, primaryHex);
    baseGrad.addColorStop(1, hexToRgba(primaryHex, 1));
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, vSize, vSize);

    // Subtle silk satin weave & vertical couture princess seams
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 2.5;
    for (let x = 16; x < vSize; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 8, vSize);
      ctx.stroke();
    }

    if (role === 'royal' && outfitId !== 'cobalt-floral-sundress') {
      ctx.strokeStyle = hexToRgba(goldHex, 0.52);
      ctx.lineWidth = 2.4;
      for (let gx = 48; gx < vSize; gx += 96) {
        for (let gy = 56; gy < vSize - 64; gy += 96) {
          ctx.beginPath();
          ctx.ellipse(gx, gy, 16, 26, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(gx, gy, 6, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.fillStyle = hexToRgba(goldHex, 0.88);
      ctx.fillRect(0, vSize - 42, vSize, 14);
      ctx.fillStyle = trimHex;
      ctx.fillRect(0, vSize - 22, vSize, 8);
    }

    return finishTex(true);
  }

  function createLowerOutfitTexture(kind, primaryHex, secondaryHex, accentHex, skinHex, texSize) {
    const THREE = window.THREE;
    const size = texSize || 256;
    const s = size / 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (s !== 1) ctx.scale(s, s);
    const v = 256;

    if (kind === 'fishnet') {
      ctx.fillStyle = skinHex || '#f7dfd5';
      ctx.fillRect(0, 0, v, v);
      ctx.strokeStyle = 'rgba(22, 20, 26, 0.58)';
      ctx.lineWidth = 2.2;
      for (let i = -v; i < v * 2; i += 20) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + v, v);
        ctx.moveTo(i + v, 0);
        ctx.lineTo(i, v);
        ctx.stroke();
      }
    } else if (kind === 'floral-skirt') {
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, 0, v, v);
      for (let fx = 18; fx < v; fx += 44) {
        for (let fy = 18; fy < v; fy += 48) {
          ctx.fillStyle = secondaryHex;
          ctx.beginPath();
          ctx.ellipse(fx, fy, 13, 9, (fx + fy) * 0.03, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = accentHex || '#4e88e6';
          ctx.beginPath();
          ctx.ellipse(fx + 10, fy + 10, 8, 6, -0.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (kind === 'argyle-skirt') {
      ctx.fillStyle = secondaryHex;
      ctx.fillRect(0, 0, v, v);
      ctx.fillStyle = '#ffffff';
      for (let gx = 16; gx < v; gx += 40) {
        for (let gy = 20; gy < v; gy += 48) {
          ctx.beginPath();
          ctx.moveTo(gx, gy - 16);
          ctx.lineTo(gx + 14, gy);
          ctx.lineTo(gx, gy + 16);
          ctx.lineTo(gx - 14, gy);
          ctx.closePath();
          ctx.fill();
        }
      }
    } else if (kind === 'boho-skirt') {
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, 0, v, v);
      ctx.fillStyle = '#1b181d';
      ctx.fillRect(0, 0, v, 18);
      ctx.fillStyle = 'rgba(195, 182, 165, 0.35)';
      ctx.fillRect(0, v * 0.35, v, 5);
      ctx.fillRect(0, v * 0.68, v, 5);
    } else {
      // Denim / Trousers weave
      ctx.fillStyle = secondaryHex || primaryHex;
      ctx.fillRect(0, 0, v, v);
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 2;
      for (let d = -v; d < v * 2; d += 12) {
        ctx.beginPath();
        ctx.moveTo(d, 0);
        ctx.lineTo(d + v, v);
        ctx.stroke();
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * Realistic Sims-style fitted swimwear over bare sculpted skin (halter bikini / one-piece or swim trunks).
   */
  function createSwimwearTexture(primaryHex, goldHex, skinHex, isMasculine, texSize) {
    const THREE = window.THREE;
    const size = texSize || 256;
    const s = size / 512;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (s !== 1) ctx.scale(s, s);
    const vSize = 512;

    const baseSkin = skinHex || '#efc8af';
    ctx.fillStyle = baseSkin;
    ctx.fillRect(0, 0, vSize, vSize);

    // Soft Sims Mobile anatomical collarbone & ribcage tone
    const midShade = ctx.createLinearGradient(0, vSize * 0.12, 0, vSize * 0.85);
    midShade.addColorStop(0, 'rgba(255,255,255,0.12)');
    midShade.addColorStop(0.5, 'rgba(0,0,0,0.0)');
    midShade.addColorStop(1, 'rgba(0,0,0,0.08)');
    ctx.fillStyle = midShade;
    ctx.fillRect(0, 0, vSize, vSize);

    const suitColor = primaryHex && primaryHex !== '#faf7f2' && primaryHex !== '#f4f8fc' ? primaryHex : '#1b7a8c';
    const trimColor = goldHex || '#f2d388';

    if (isMasculine) {
      // Tailored Riviera swim trunks covering lower hips & waist
      ctx.fillStyle = suitColor;
      ctx.fillRect(0, vSize * 0.72, vSize, vSize * 0.28);
      ctx.fillStyle = trimColor;
      ctx.fillRect(0, vSize * 0.72, vSize, 14);
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.fillRect(vSize * 0.24, vSize * 0.75, 10, vSize * 0.25);
      ctx.fillRect(vSize * 0.74, vSize * 0.75, 10, vSize * 0.25);
    } else {
      // Chic Riviera two-piece resort swimsuit with metallic clasp & halter straps
      const topY0 = vSize * 0.21;
      const topY1 = vSize * 0.40;
      const gradTop = ctx.createLinearGradient(0, topY0, 0, topY1);
      gradTop.addColorStop(0, suitColor);
      gradTop.addColorStop(1, hexToRgba(suitColor, 0.92));
      ctx.fillStyle = gradTop;
      ctx.fillRect(0, topY0, vSize, topY1 - topY0);
      // Halter neck straps
      ctx.strokeStyle = suitColor;
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(vSize * 0.14, topY0);
      ctx.lineTo(vSize * 0.18, vSize * 0.04);
      ctx.moveTo(vSize * 0.86, topY0);
      ctx.lineTo(vSize * 0.82, vSize * 0.04);
      ctx.stroke();
      // Gold trim edge
      ctx.fillStyle = trimColor;
      ctx.fillRect(0, topY0, vSize, 7);
      ctx.fillRect(0, topY1 - 6, vSize, 6);

      // High-waisted Riviera swim briefs
      ctx.fillStyle = suitColor;
      ctx.fillRect(0, vSize * 0.76, vSize, vSize * 0.24);
      ctx.fillStyle = trimColor;
      ctx.fillRect(0, vSize * 0.76, vSize, 10);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * Feathered Alpha-Card Silky Hair Strand Texture (replaces Play-Doh Tubes completely!)
   */
  function createHairStrandTexture(rootHex, tipHex, highlightHex) {
    const THREE = window.THREE;
    const size = 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');

    ctx.clearRect(0, 0, size, size);

    // Rich strand silhouette (rounded feathered tips along bottom!)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(size, 0);
    ctx.lineTo(size, size * 0.78);
    for (let x = size; x >= 0; x -= 16) {
      const tipY = size * (0.82 + 0.16 * Math.abs(Math.sin(x * 0.08)));
      ctx.lineTo(x, tipY);
    }
    ctx.closePath();
    ctx.clip();

    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, rootHex);
    grad.addColorStop(0.38, tipHex);
    grad.addColorStop(1, tipHex);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Crisp silk hair strands & subtle specular highlights (matte-natural, zero glare)
    for (let x = 2; x < size; x += 5) {
      ctx.strokeStyle = x % 15 === 0 ? hexToRgba(highlightHex, 0.22) : 'rgba(20, 12, 16, 0.20)';
      ctx.lineWidth = x % 15 === 0 ? 1.8 : 1.1;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.bezierCurveTo(x - 4, size * 0.35, x + 5, size * 0.7, x, size);
      ctx.stroke();
    }
    ctx.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * Builds a seamless sculpted anatomical head with delicate cheekbone/chin heart-taper,
   * soft integrated nasal bridge & nose tip vertices (zero cone primitives!),
   * and planar front-hemisphere UVs so every facial detail renders razor sharp.
   */
  function buildSculptedHeadGeometry(isMale) {
    const THREE = window.THREE;
    const latSegs = 24;
    const lonSegs = 36;
    const positions = [];
    const uvs = [];
    const indices = [];

    for (let iy = 0; iy <= latSegs; iy++) {
      const vFrac = iy / latSegs; // 0 = chin base (-0.122), 1 = crown (+0.126)
      const phi = vFrac * Math.PI;
      const yBase = -Math.cos(phi) * 0.124;

      // Feminine heart-tapered vs sculpted masculine jawline
      const jawTaper = isMale ? -0.004 * (1 - vFrac / 0.35) : -0.016 * (1 - vFrac / 0.35);
      const ringR = Math.sin(phi) * (0.095 + (vFrac < 0.35 ? jawTaper : 0.008));

      for (let ix = 0; ix <= lonSegs; ix++) {
        const uFrac = ix / lonSegs;
        const theta = (uFrac - 0.5) * Math.PI * 2; // 0 is front +Z
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);

        let x = sinT * ringR * (isMale ? 0.96 : 0.92);
        let y = yBase;
        let z = cosT * ringR * 1.02;

        // Soft integrated sculptural nose bridge & tip between y=-0.025..+0.02, |x| < 0.022, z > 0
        if (cosT > 0.72) {
          const centerAlign = Math.max(0, 1 - Math.abs(sinT) / 0.24);
          const noseBand = Math.max(0, 1 - Math.abs(vFrac - 0.44) / 0.14);
          const noseLift = centerAlign * noseBand * 0.014;
          z += noseLift;

          // Subtle sculpted lips mound below nose
          const mouthBand = Math.max(0, 1 - Math.abs(vFrac - 0.28) / 0.075);
          const lipAlign = Math.max(0, 1 - Math.abs(sinT) / 0.3);
          z += mouthBand * lipAlign * 0.008;
        }

        let u;
        let v;
        if (cosT > 0.08) {
          u = THREE.MathUtils.clamp(0.5 + (x / 0.105) * 0.34, 0.14, 0.86);
          v = THREE.MathUtils.clamp((y + 0.124) / 0.248, 0.04, 0.96);
        } else {
          u = 0.04;
          v = 0.5;
        }

        positions.push(x, y, z);
        uvs.push(u, v);
      }
    }

    const row = lonSegs + 1;
    for (let iy = 0; iy < latSegs; iy++) {
      for (let ix = 0; ix < lonSegs; ix++) {
        const a = iy * row + ix;
        const b = a + 1;
        const c = a + row;
        const d = c + 1;
        indices.push(a, b, c);
        indices.push(b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  /**
   * Builds a curved layered feathered hair-card shell draping seamlessly over cranium/back/shoulders.
   */
  function buildHairRibbonShell(opts) {
    const THREE = window.THREE;
    const rows = opts.rows || 10;
    const cols = opts.cols || 16;
    const startAngle = opts.startAngle;
    const endAngle = opts.endAngle;
    const topY = opts.topY;
    const botY = opts.botY;
    const topR = opts.topR;
    const botR = opts.botR;
    const zShiftBot = opts.zShiftBot || -0.02;
    const waveAmp = opts.waveAmp || 0.014;

    const positions = [];
    const uvs = [];
    const indices = [];

    for (let r = 0; r <= rows; r++) {
      const vt = r / rows; // 0=top, 1=bottom tip
      const y = topY + (botY - topY) * vt;
      const rad = topR + (botR - topR) * Math.pow(vt, 0.75) + Math.sin(vt * Math.PI * 2.5) * waveAmp;
      const zOff = zShiftBot * vt;

      for (let c = 0; c <= cols; c++) {
        const ut = c / cols;
        const ang = startAngle + (endAngle - startAngle) * ut;
        const x = Math.sin(ang) * rad * 0.96;
        const z = Math.cos(ang) * rad + zOff;
        positions.push(x, y, z);
        uvs.push(ut, 1 - vt);
      }
    }

    const stride = cols + 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const a = r * stride + c;
        const b = a + 1;
        const cc = a + stride;
        const d = cc + 1;
        indices.push(a, cc, b);
        indices.push(b, cc, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  /**
   * Builds continuous seamless anatomical torso-to-collarbone lofted BufferGeometry
   * driven directly by CAS body ratios (hourglass, pear, apple, rectangle, etc.).
   */
  function buildAnatomicalTorsoGeometry(scales, isMale) {
    const THREE = window.THREE;
    const radialSegs = 28;
    const sh = scales.shoulders;
    const bu = scales.bust;
    const wa = scales.waist;
    const hh = scales.highHip;
    const hi = scales.hips;
    const chestScale = isMale ? 0.0 : 1.0;

    const rings = [
      [ -0.035, 0.128 * hi, 0.094 * hi, 0.0 ],
      [ 0.040, 0.150 * hi, 0.104 * hi, -0.005 ],
      [ 0.115, 0.138 * hh, 0.098 * hh, -0.003 ],
      [ 0.195, 0.114 * wa, 0.084 * wa, 0.002 ],
      [ 0.265, 0.116 * wa, 0.084 * wa, 0.004 ],
      [ 0.345, 0.138 * bu, 0.098 * bu, 0.012 ],
      [ 0.425, 0.146 * bu, 0.106 * bu, 0.018 ],
      [ 0.500, 0.146 * sh, 0.088, 0.004 ],
      [ 0.560, 0.104 * sh, 0.070, 0.0 ],
      [ 0.600, 0.048, 0.048, 0.0 ],
    ];

    const positions = [];
    const uvs = [];
    const indices = [];

    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r];
      const y = ring[0];
      const rx = ring[1];
      const rz = ring[2];
      const zOff = ring[3];
      const v = r / (rings.length - 1);

      for (let s = 0; s <= radialSegs; s++) {
        const u = s / radialSegs;
        const theta = u * Math.PI * 2;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);

        let bustLift = 0;
        if ((r === 5 || r === 6) && chestScale > 0) {
          const frontFactor = Math.max(0, cosT);
          const dualCurve = 0.72 + 0.28 * Math.sin(Math.abs(sinT) * Math.PI);
          bustLift = frontFactor * dualCurve * 0.042 * bu * chestScale;
        } else if ((r === 5 || r === 6) && isMale) {
          bustLift = Math.max(0, cosT) * 0.012;
        }
        let hipLift = 0;
        if (r === 1 || r === 2) {
          const backFactor = Math.max(0, -cosT);
          hipLift = -backFactor * 0.018 * hi * (isMale ? 0.45 : 1.0);
        }

        positions.push(sinT * rx, y, cosT * rz + zOff + bustLift + hipLift);
        uvs.push(u, v);
      }
    }

    const rowStride = radialSegs + 1;
    for (let r = 0; r < rings.length - 1; r++) {
      for (let s = 0; s < radialSegs; s++) {
        const a = r * rowStride + s;
        const b = a + 1;
        const c = a + rowStride;
        const d = c + 1;
        indices.push(a, c, b);
        indices.push(b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  /**
   * Builds a pleated billowing couture ballgown skirt with soft sinusoidal vertical silk folds & slight back royal sweep.
   */
  function buildPleatedSkirtGeometry(waistW, hipW, lengthY, topY, numPleats) {
    const THREE = window.THREE;
    const rings = 9;
    const segs = 36;
    const positions = [];
    const uvs = [];
    const indices = [];

    for (let r = 0; r <= rings; r++) {
      const vt = r / rings; // 0 = waist, 1 = floor hem
      const y = topY - vt * lengthY;
      const baseR = waistW + (hipW - waistW) * Math.pow(vt, 0.78);
      const backTrain = vt * 0.085;

      for (let s = 0; s <= segs; s++) {
        const ut = s / segs;
        const theta = ut * Math.PI * 2;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const pleat = Math.sin(theta * (numPleats || 14)) * 0.024 * vt;
        const rad = baseR + pleat;
        const x = sinT * rad * 1.03;
        const z = cosT * rad * 0.94 - Math.max(0, -cosT) * backTrain;
        positions.push(x, y, z);
        uvs.push(ut * 2, 1 - vt);
      }
    }

    const stride = segs + 1;
    for (let r = 0; r < rings; r++) {
      for (let s = 0; s < segs; s++) {
        const a = r * stride + s;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        indices.push(a, c, b);
        indices.push(b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  /**
   * Seamless continuous lofted arm + flexed elbow + slender forearm + delicate hand (zero shoulder balls!)
   */
  function buildContinuousArmGeometry(side, armR) {
    const THREE = window.THREE;
    const segs = 12;
    // [xCenter, yCenter, zCenter, rx, rz] from shoulder socket down to fingertips
    const rings = [
      [0.0, 0.015, 0.0, armR * 0.72, armR * 0.72],
      [side * 0.012, -0.04, 0.0, armR * 0.92, armR * 0.88],
      [side * 0.025, -0.14, -0.004, armR * 0.82, armR * 0.8],
      [side * 0.036, -0.25, 0.006, armR * 0.72, armR * 0.72], // subtle flexed elbow
      [side * 0.044, -0.37, 0.028, armR * 0.64, armR * 0.6], // tapered forearm
      [side * 0.048, -0.47, 0.046, armR * 0.46, armR * 0.4], // delicate wrist
      [side * 0.05, -0.525, 0.058, armR * 0.56, armR * 0.34], // graceful flat palm
      [side * 0.049, -0.585, 0.068, armR * 0.34, armR * 0.16], // tapered fingertips
      [side * 0.048, -0.60, 0.07, armR * 0.1, armR * 0.06],
    ];

    const positions = [];
    const uvs = [];
    const indices = [];

    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r];
      for (let s = 0; s <= segs; s++) {
        const theta = (s / segs) * Math.PI * 2;
        positions.push(
          ring[0] + Math.sin(theta) * ring[3],
          ring[1],
          ring[2] + Math.cos(theta) * ring[4]
        );
        uvs.push(s / segs, r / (rings.length - 1));
      }
    }

    const stride = segs + 1;
    for (let r = 0; r < rings.length - 1; r++) {
      for (let s = 0; s < segs; s++) {
        const a = r * stride + s;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        indices.push(a, c, b);
        indices.push(b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  function buildSculptedThighGeometry(thighR, thighLen) {
    const THREE = window.THREE;
    const pts = [
      new THREE.Vector2(thighR * 0.56, -thighLen - 0.025),
      new THREE.Vector2(thighR * 0.62, -thighLen * 0.85),
      new THREE.Vector2(thighR * 0.84, -thighLen * 0.46),
      new THREE.Vector2(thighR * 1.02, -thighLen * 0.14),
      new THREE.Vector2(thighR * 0.94, 0.026),
    ];
    return new THREE.LatheGeometry(pts, 16);
  }

  function buildSculptedShinGeometry(thighR, shinLen, flareStyle) {
    const THREE = window.THREE;
    if (flareStyle === 'flare') {
      const pts = [
        new THREE.Vector2(thighR * 1.15, -shinLen + 0.025),
        new THREE.Vector2(thighR * 0.92, -shinLen * 0.65),
        new THREE.Vector2(thighR * 0.64, -shinLen * 0.28),
        new THREE.Vector2(thighR * 0.58, -shinLen * 0.04),
        new THREE.Vector2(thighR * 0.56, 0.032),
      ];
      return new THREE.LatheGeometry(pts, 16);
    }
    if (flareStyle === 'wide') {
      const pts = [
        new THREE.Vector2(thighR * 1.24, -shinLen + 0.025),
        new THREE.Vector2(thighR * 1.16, -shinLen * 0.68),
        new THREE.Vector2(thighR * 1.05, -shinLen * 0.34),
        new THREE.Vector2(thighR * 0.92, -shinLen * 0.04),
        new THREE.Vector2(thighR * 0.86, 0.032),
      ];
      return new THREE.LatheGeometry(pts, 16);
    }
    const pts = [
      new THREE.Vector2(thighR * 0.36, -shinLen + 0.068),
      new THREE.Vector2(thighR * 0.42, -shinLen * 0.72),
      new THREE.Vector2(thighR * 0.66, -shinLen * 0.36),
      new THREE.Vector2(thighR * 0.56, -shinLen * 0.06),
      new THREE.Vector2(thighR * 0.52, 0.032),
    ];
    return new THREE.LatheGeometry(pts, 16);
  }

  /**
   * True ExtrudeGeometry Stiletto Court Pump (sleek arched heel, pointed toe, zero pancake spheres!)
   */
  function buildCouturePumpMesh(shoeMat, isBoot, shinLen) {
    const THREE = window.THREE;
    const footGroup = new THREE.Group();

    const shape = new THREE.Shape();
    shape.moveTo(-0.042, 0.004);
    shape.lineTo(-0.042, 0.072);
    shape.lineTo(-0.022, 0.072);
    shape.lineTo(-0.016, 0.026); // sleek stiletto stem
    shape.quadraticCurveTo(0.022, 0.045, 0.068, 0.022); // graceful instep arch
    shape.lineTo(0.118, 0.008);
    shape.quadraticCurveTo(0.128, 0.002, 0.116, 0.0); // pointed court toe
    shape.lineTo(0.056, 0.0);
    shape.quadraticCurveTo(0.015, 0.032, -0.02, 0.004);
    shape.closePath();

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.052,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.005,
      bevelSegments: 2,
    });
    // Orient Shape's X -> +Z forward, Y -> +Y up, depth -> X width centered
    extrudeGeo.rotateY(-Math.PI / 2);
    extrudeGeo.translate(0.026, -shinLen, 0.0);

    const pumpMesh = new THREE.Mesh(extrudeGeo, shoeMat);
    pumpMesh.castShadow = false;
    footGroup.add(pumpMesh);

    if (isBoot) {
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.041, shinLen * 0.78, 14), shoeMat);
      cuff.position.set(0, -shinLen * 0.56, 0.004);
      cuff.castShadow = false;
      footGroup.add(cuff);
    }

    return footGroup;
  }

  function buildRoyalCharacterMesh(character, options) {
    const THREE = window.THREE;
    if (!THREE) return null;
    const opts = options || {};
    const role = opts.role || 'royal';
    const isTailoredCoat =
      role === 'guard' ||
      role === 'butler' ||
      role === 'chauffeur' ||
      role === 'chef' ||
      role === 'doctor' ||
      role === 'er_doctor' ||
      role === 'surgeon' ||
      role === 'anesthesiologist';
    const B = window.CrownBodies;
    const A = window.CrownAccessories;
    const char = character || {};
    const body = (char.body && char.body.sliders) || (B ? B.createDefaultBody('hourglass').sliders : {});
    const lookInfo = resolveLookData(char.look);
    const acc = A ? A.clampAccessories(char.accessories || A.createDefaultAccessories()) : char.accessories || {};
    const outfitPal = resolveOutfitPalette(char.wardrobe);

    const ageGroup = opts.ageGroup || 'adult';
    const ageScale = ageGroup === 'toddler' ? 0.50 : ageGroup === 'child' ? 0.74 : 1.0;
    const isYouth = ageGroup === 'toddler' || ageGroup === 'child';
    const castCharShadow = opts.showPlumbob === true || opts.name === 'princess';

    const root = new THREE.Group();
    root.name = opts.name || 'royal-character';
    if (ageScale !== 1.0) {
      root.scale.setScalar(ageScale);
    }

    const heightScale = body.height || 1.0;
    const legScale = body.legLength || 1.0;
    const shoulderScale = body.shoulders || (isTailoredCoat ? 1.06 : 0.92);
    const bustScale = body.bust || (isTailoredCoat ? 0.94 : 1.05);
    const waistScale = body.waist || (isTailoredCoat ? 0.9 : 0.78);
    const highHipScale = body.highHip || (isTailoredCoat ? 0.94 : 1.04);
    const hipScale = Math.max(body.hips || (isTailoredCoat ? 0.94 : 1.12), highHipScale);
    const armScale = body.arms || 0.9;

    const defaultRoleDress =
      role === 'maid'
        ? '#242129'
        : role === 'guard'
          ? '#911d2c'
          : role === 'butler'
            ? '#1b1d26'
            : role === 'chauffeur'
              ? '#1e2738'
              : role === 'chef'
                ? '#faf7f2'
                : role === 'surgeon'
                  ? '#1e6e8c'
                  : role === 'anesthesiologist'
                    ? '#235a6e'
                    : role === 'patient'
                      ? '#cce4ee'
                      : role === 'doctor' || role === 'er_doctor' || role === 'nurse'
                        ? '#f4f8fc'
                        : outfitPal.primary;
    const defaultRoleGold =
      role === 'maid' || role === 'chef' || role === 'nurse' || role === 'doctor' || role === 'er_doctor' || role === 'surgeon' || role === 'anesthesiologist' || role === 'patient'
        ? '#faf6f0'
        : role === 'guard' || role === 'butler' || role === 'chauffeur'
          ? '#d9b04e'
          : outfitPal.secondary;

    const dressHex = opts.dressHex || defaultRoleDress;
    const goldHex = opts.trimHex || defaultRoleGold;
    const accentHex = outfitPal.accent || '#ffffff';
    const trimHex =
      role === 'maid' || role === 'guard' || role === 'butler' || role === 'chef' || role === 'chauffeur' || role === 'doctor' || role === 'er_doctor' || role === 'surgeon' || role === 'anesthesiologist' || role === 'nurse'
        ? '#faf6f0'
        : outfitPal.trim || '#fffaf2';

    const skinColor = new THREE.Color(lookInfo.skinHex);
    const dressPrimary = new THREE.Color(dressHex);
    const dressGold = new THREE.Color(goldHex);
    const dressTrim = new THREE.Color(trimHex);
    const isMaleChar = isTailoredCoat || opts.gender === 'male' || lookInfo.gender === 'male' || (char.body && char.body.bodyType === 'tailored-masc');

    const textures = [];
    function keepTex(t) {
      if (t && (!t.userData || !t.userData._sharedCache)) textures.push(t);
      return t;
    }

    const isNPC = !opts.showPlumbob;
    let faceTex;
    let fabricTex;
    let hairTex;

    if (isNPC) {
      const faceKey =
        'f256|' +
        lookInfo.skinHex + '|' + lookInfo.eyeHex + '|' + lookInfo.lipHex + '|' +
        lookInfo.hairRootHex + '|' + lookInfo.eyeShape + '|' + lookInfo.browStyle + '|' +
        lookInfo.eyeliner + '|' + lookInfo.shadowHex + '|' + lookInfo.pupilShape + '|' +
        lookInfo.facialHair + '|' + lookInfo.freckles + '|' + lookInfo.mole + '|' +
        lookInfo.blushHex + '|' + (isMaleChar ? 'm' : 'f');
      faceTex = _sharedTexCache[faceKey] || (_sharedTexCache[faceKey] = markShared(createRoyalFaceTexture(lookInfo, 256)));
      const fabKey = 'fab256|' + dressHex + '|' + goldHex + '|' + trimHex + '|' + accentHex + '|' + outfitPal.outfitId + '|' + role + '|' + lookInfo.skinHex;
      fabricTex = _sharedTexCache[fabKey] || (_sharedTexCache[fabKey] = markShared(createCoutureFabricTexture(dressHex, goldHex, trimHex, outfitPal.outfitId, role, lookInfo.skinHex, 256, accentHex)));
    } else {
      faceTex = keepTex(createRoyalFaceTexture(lookInfo, 512));
      fabricTex = keepTex(createCoutureFabricTexture(dressHex, goldHex, trimHex, outfitPal.outfitId, role, lookInfo.skinHex, 512, accentHex));
    }
    const isMasculineSwim = isMaleChar;
    const swimColor = role === 'royal' ? (dressHex === '#ece7e1' || dressHex === '#ece8e2' ? '#2c7ea6' : dressHex) : dressHex;
    const swimKey = 'swim|' + swimColor + '|' + goldHex + '|' + lookInfo.skinHex + '|' + (isMasculineSwim ? 'm' : 'f');
    const swimTex = _sharedTexCache[swimKey] || (_sharedTexCache[swimKey] = markShared(createSwimwearTexture(swimColor, goldHex, lookInfo.skinHex, isMasculineSwim, 256)));
    const hairKey = 'hair|' + lookInfo.hairRootHex + '|' + lookInfo.hairTipHex + '|' + lookInfo.hairHighlightHex;
    hairTex = _sharedTexCache[hairKey] || (_sharedTexCache[hairKey] = markShared(createHairStrandTexture(lookInfo.hairRootHex, lookInfo.hairTipHex, lookInfo.hairHighlightHex)));

    const skinMat = isNPC
      ? getCachedStdMat('skin|' + lookInfo.skinHex, { color: skinColor, roughness: 0.48, metalness: 0.01 })
      : new THREE.MeshPhysicalMaterial({
          color: skinColor,
          roughness: 0.44,
          metalness: 0.01,
          sheen: 0.42,
          sheenRoughness: 0.45,
          sheenColor: new THREE.Color(lookInfo.skinHighlightHex),
          clearcoat: 0.14,
          clearcoatRoughness: 0.56,
        });

    const headFaceMat = isNPC
      ? getCachedStdMat('hface|' + (faceTex.uuid || lookInfo.skinHex), { map: faceTex, roughness: 0.44, metalness: 0.01 })
      : new THREE.MeshPhysicalMaterial({
          map: faceTex,
          roughness: 0.4,
          metalness: 0.01,
          sheen: 0.32,
          sheenColor: new THREE.Color(lookInfo.skinHighlightHex),
          clearcoat: 0.18,
          clearcoatRoughness: 0.52,
        });

    const isGownFab = role === 'royal' && outfitPal.category === 'gowns' && outfitPal.outfitId !== 'midnight-opera-slip';
    const fabricMat = isNPC
      ? getCachedStdMat('fab|' + (fabricTex.uuid || dressHex), { map: fabricTex, roughness: 0.74, metalness: 0.03, envMapIntensity: 0.24, side: THREE.DoubleSide })
      : isGownFab
        ? new THREE.MeshPhysicalMaterial({
            map: fabricTex,
            roughness: 0.44,
            metalness: 0.06,
            sheen: 0.28,
            sheenRoughness: 0.52,
            sheenColor: dressGold,
            envMapIntensity: 0.35,
            side: THREE.DoubleSide,
          })
        : getCachedStdMat('pFab|' + (fabricTex.uuid || dressHex), {
            map: fabricTex,
            roughness: 0.76,
            metalness: 0.03,
            envMapIntensity: 0.24,
            side: THREE.DoubleSide,
          });

    // Dedicated Lower Garment & Skirt Material (keeps denim/fishnet/floral skirts independent of jackets!)
    let lowerKind = null;
    if (outfitPal.outfitId === 'grunge-stripe-shorts') lowerKind = 'fishnet';
    else if (outfitPal.outfitId === 'cobalt-floral-sundress') lowerKind = 'floral-skirt';
    else if (outfitPal.outfitId === 'argyle-mini-bolero') lowerKind = 'argyle-skirt';
    else if (outfitPal.outfitId === 'boho-ivory-maxi') lowerKind = 'boho-skirt';
    else if (
      outfitPal.outfitId === 'shearling-flare-jeans' ||
      outfitPal.outfitId === 'midnight-butterfly-flares' ||
      outfitPal.outfitId === 'plaid-tiecrop-widejeans' ||
      outfitPal.outfitId === 'chore-jacket-widejeans'
    ) lowerKind = 'denim';

    let lowerGarmentMat = fabricMat;
    if (lowerKind) {
      const lKey = 'low|' + lowerKind + '|' + dressHex + '|' + goldHex + '|' + accentHex + '|' + lookInfo.skinHex;
      const lTex = _sharedTexCache[lKey] || (_sharedTexCache[lKey] = markShared(createLowerOutfitTexture(lowerKind, dressHex, outfitPal.outfitId === 'midnight-butterfly-flares' ? '#17151c' : goldHex, accentHex, lookInfo.skinHex, 256)));
      lowerGarmentMat = getCachedStdMat('lowMat|' + (lTex.uuid || lKey), { map: lTex, roughness: 0.74, metalness: 0.02, envMapIntensity: 0.22, side: THREE.DoubleSide });
    }

    const swimFabricMat = getCachedStdMat('swimMat|' + (swimTex.uuid || swimKey), {
      map: swimTex,
      roughness: 0.46,
      metalness: 0.04,
      envMapIntensity: 0.28,
      side: THREE.DoubleSide,
    });

    const trimMat = getCachedStdMat('trim|' + trimHex, {
      color: dressTrim,
      roughness: 0.42,
      metalness: 0.06,
      envMapIntensity: 0.28,
    });

    const goldMat = getCachedStdMat('gold|' + goldHex, {
      color: dressGold,
      roughness: 0.24,
      metalness: 0.84,
    });

    const jewelryGoldMat = getCachedStdMat('jGold', {
      color: 0xdfc178,
      roughness: 0.22,
      metalness: 0.86,
    });

    const hairCardMat = getCachedStdMat('hcard|' + (hairTex.uuid || lookInfo.hairRootHex), {
      map: hairTex,
      roughness: 0.78,
      metalness: 0.02,
      envMapIntensity: 0.18,
      alphaTest: 0.28,
      side: THREE.DoubleSide,
    });

    const hairSolidMat = getCachedStdMat('hsolid|' + lookInfo.hairRootHex, {
      color: new THREE.Color(lookInfo.hairRootHex),
      roughness: 0.78,
      metalness: 0.02,
      envMapIntensity: 0.18,
    });

    const gloveMat =
      role === 'guard'
        ? trimMat
        : acc.gloves === 'noir-satin'
          ? getCachedStdMat('glove|noir', { color: 0x221d24, roughness: 0.36 })
          : acc.gloves === 'ivory-opera'
            ? getCachedStdMat('glove|ivory', { color: 0xf7f1e8, roughness: 0.36 })
            : acc.gloves === 'lace-mittens'
              ? goldMat
              : skinMat;

    const shoeColor =
      role === 'guard' || role === 'maid' || role === 'butler' || role === 'chauffeur' || role === 'chef'
        ? new THREE.Color('#1d191e')
        : role === 'doctor' || role === 'er_doctor' || role === 'surgeon' || role === 'anesthesiologist' || role === 'nurse'
          ? new THREE.Color('#eef3f8')
          : acc.shoes === 'barefoot'
            ? skinColor
            : acc.shoes === 'white-lace-boots'
              ? new THREE.Color('#f3f1ed')
              : acc.shoes === 'thigh-boots'
                ? new THREE.Color('#19181d')
                : acc.shoes === 'chunky-sneakers'
                  ? new THREE.Color('#ece9e4')
                  : acc.shoes === 'riding-boots'
                    ? new THREE.Color('#2a1e1a')
                    : dressGold.clone().lerp(new THREE.Color('#23181d'), 0.34);

    const isBarefootRoyal = acc.shoes === 'barefoot' && role === 'royal';
    const shoeMat = getCachedStdMat('shoe|' + shoeColor.getHexString() + '|' + (isBarefootRoyal ? 'b' : 's'), {
      color: shoeColor,
      roughness: isBarefootRoyal ? 0.58 : acc.shoes === 'chunky-sneakers' ? 0.46 : 0.24,
      metalness: isBarefootRoyal ? 0.02 : acc.shoes === 'chunky-sneakers' ? 0.06 : 0.32,
    });

    // Ground Contact Shadow (shared unit disc scaled per hipScale)
    const shadowGeo = getCachedGeo('contactShadow', function () {
      const g = new THREE.CircleGeometry(0.45, 16);
      g.rotateX(-Math.PI / 2);
      return g;
    });
    const shadowMat = _sharedMatCache['contactShadowMat'] || (_sharedMatCache['contactShadowMat'] = markShared(
      new THREE.MeshBasicMaterial({ color: 0x1e1318, transparent: true, opacity: 0.32, depthWrite: false })
    ));
    const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
    contactShadow.scale.set(hipScale, 1, hipScale);
    contactShadow.position.y = 0.026;
    root.add(contactShadow);

    const rig = new THREE.Group();
    rig.scale.set(1, heightScale, 1);
    root.add(rig);

    // 7.5-Head Couture Fashion Proportions
    const legLen = 0.94 * legScale;
    const pelvisY = legLen;

    // 1. Articulated Sculpted Thigh + Knee Joint + Calf + ExtrudeGeometry Court Pumps / Boots / Sneakers
    const thighR = 0.062 * Math.min(1.24, Math.max(0.84, body.thighs || hipScale));
    const thighLen = legLen * 0.48;
    const shinLen = legLen - thighLen;
    const isTrousers =
      isTailoredCoat ||
      outfitPal.outfitId === 'parisian-trench-chic' ||
      outfitPal.outfitId === 'equestrian-tailored' ||
      outfitPal.outfitId === 'shearling-flare-jeans' ||
      outfitPal.outfitId === 'midnight-butterfly-flares' ||
      outfitPal.outfitId === 'plaid-tiecrop-widejeans' ||
      outfitPal.outfitId === 'chore-jacket-widejeans';
    const shinFlareStyle =
      outfitPal.outfitId === 'plaid-tiecrop-widejeans' || outfitPal.outfitId === 'chore-jacket-widejeans'
        ? 'wide'
        : outfitPal.outfitId === 'shearling-flare-jeans' || outfitPal.outfitId === 'midnight-butterfly-flares'
          ? 'flare'
          : 'std';
    const isBoot = role === 'guard' || role === 'chauffeur' || acc.shoes === 'riding-boots' || acc.shoes === 'white-lace-boots' || acc.shoes === 'thigh-boots';
    const isThighBoot = acc.shoes === 'thigh-boots';
    const isFishnet = outfitPal.outfitId === 'grunge-stripe-shorts';

    const thighKey = 'thigh|' + thighR.toFixed(3) + '|' + thighLen.toFixed(3);
    const shinKey = 'shin|' + thighR.toFixed(3) + '|' + shinLen.toFixed(3) + '|' + shinFlareStyle;
    const thighGeo = getCachedGeo(thighKey, function () { return buildSculptedThighGeometry(thighR, thighLen); });
    const shinGeo = getCachedGeo(shinKey, function () { return buildSculptedShinGeometry(thighR, shinLen, shinFlareStyle); });

    const isFlatShoe = acc.shoes === 'chunky-sneakers' || acc.shoes === 'white-lace-boots' || acc.shoes === 'ivory-slippers';
    const pumpExtrudeKey = 'pump|' + shinLen.toFixed(3) + (isFlatShoe ? '|flat' : '');
    const sharedPumpGeo = getCachedGeo(pumpExtrudeKey, function () {
      const shape = new THREE.Shape();
      if (isFlatShoe) {
        shape.moveTo(-0.044, 0.002);
        shape.lineTo(-0.044, 0.056);
        shape.lineTo(0.03, 0.052);
        shape.lineTo(0.118, 0.028);
        shape.lineTo(0.122, 0.002);
        shape.closePath();
      } else {
        shape.moveTo(-0.042, 0.004);
        shape.lineTo(-0.042, 0.072);
        shape.lineTo(-0.022, 0.072);
        shape.lineTo(-0.016, 0.026);
        shape.quadraticCurveTo(0.022, 0.045, 0.068, 0.022);
        shape.lineTo(0.118, 0.008);
        shape.quadraticCurveTo(0.128, 0.002, 0.116, 0.0);
        shape.lineTo(0.056, 0.0);
        shape.quadraticCurveTo(0.015, 0.032, -0.02, 0.004);
        shape.closePath();
      }
      const eg = new THREE.ExtrudeGeometry(shape, {
        depth: isFlatShoe ? 0.064 : 0.052,
        bevelEnabled: true,
        bevelThickness: 0.006,
        bevelSize: 0.005,
        bevelSegments: 1,
      });
      eg.rotateY(-Math.PI / 2);
      eg.translate(isFlatShoe ? 0.032 : 0.026, -shinLen, 0.0);
      return eg;
    });
    const sharedBootCuffGeo = isBoot ? getCachedGeo('bootcuff|' + shinLen.toFixed(3) + (isThighBoot ? '|th' : ''), function () {
      return new THREE.CylinderGeometry(isThighBoot ? 0.056 : 0.052, 0.042, isThighBoot ? shinLen * 0.94 : shinLen * 0.78, 12);
    }) : null;
    const thighBootGeo = isThighBoot ? getCachedGeo('tbootTop|' + thighR.toFixed(3) + '|' + thighLen.toFixed(3), function () {
      return new THREE.CylinderGeometry(thighR * 0.84, thighR * 0.64, thighLen * 0.48, 12);
    }) : null;

    const swimHideMeshes = [];
    const swimLegMeshes = [];
    const swimArmMeshes = [];
    const swimFootMeshes = [];

    function makeLeg(side) {
      const hipPivot = new THREE.Group();
      hipPivot.position.set(side * 0.082 * (0.62 + hipScale * 0.38), pelvisY, 0);

      const legMat =
        role === 'guard'
          ? trimMat
          : isTrousers || isFishnet
            ? lowerGarmentMat
            : skinMat;
      const thighMesh = new THREE.Mesh(thighGeo, legMat);
      hipPivot.add(thighMesh);

      if (isThighBoot && thighBootGeo) {
        const tbMesh = new THREE.Mesh(thighBootGeo, shoeMat);
        tbMesh.position.y = -thighLen * 0.76;
        hipPivot.add(tbMesh);
        swimHideMeshes.push(tbMesh);
      }

      const kneePivot = new THREE.Group();
      kneePivot.position.set(0, -thighLen, 0);
      hipPivot.add(kneePivot);

      const shinMesh = new THREE.Mesh(shinGeo, legMat);
      kneePivot.add(shinMesh);
      swimLegMeshes.push({ mesh: thighMesh, origMat: legMat }, { mesh: shinMesh, origMat: legMat });

      const footGroup = new THREE.Group();
      const pumpMesh = new THREE.Mesh(sharedPumpGeo, shoeMat);
      footGroup.add(pumpMesh);
      swimFootMeshes.push({ mesh: pumpMesh, origMat: shoeMat });
      if (isBoot && sharedBootCuffGeo) {
        const cuff = new THREE.Mesh(sharedBootCuffGeo, shoeMat);
        cuff.position.set(0, isThighBoot ? -shinLen * 0.48 : -shinLen * 0.56, 0.004);
        footGroup.add(cuff);
        swimHideMeshes.push(cuff);
      }
      kneePivot.add(footGroup);
      return { hip: hipPivot, knee: kneePivot };
    }

    const leftLegObj = makeLeg(-1);
    const rightLegObj = makeLeg(1);
    const leftLeg = leftLegObj.hip;
    const rightLeg = rightLegObj.hip;
    const leftKnee = leftLegObj.knee;
    const rightKnee = rightLegObj.knee;
    rig.add(leftLeg);
    rig.add(rightLeg);

    // 2. Sculpted Seamless Anatomical Torso + Pleated Couture Gown
    const bodyGroup = new THREE.Group();
    bodyGroup.position.y = pelvisY;
    rig.add(bodyGroup);

    const isLingerie = role === 'royal' && outfitPal.outfitId === 'foundation-slip';
    const torsoKey = 'torso|' + (isMaleChar ? 'm|' : 'f|') + shoulderScale.toFixed(2) + '|' + bustScale.toFixed(2) + '|' + waistScale.toFixed(2) + '|' + highHipScale.toFixed(2) + '|' + hipScale.toFixed(2);
    const torsoGeo = getCachedGeo(torsoKey, function () {
      return buildAnatomicalTorsoGeometry({
        shoulders: shoulderScale,
        bust: bustScale,
        waist: waistScale,
        highHip: highHipScale,
        hips: hipScale,
      }, isMaleChar);
    });
    const torsoMesh = new THREE.Mesh(torsoGeo, fabricMat);
    torsoMesh.castShadow = castCharShadow;
    torsoMesh.receiveShadow = true;
    bodyGroup.add(torsoMesh);

    const isBallgown =
      role === 'royal' &&
      outfitPal.category === 'gowns' &&
      outfitPal.outfitId !== 'midnight-opera-slip';
    const isCasualSkirt =
      role === 'maid' ||
      role === 'nurse' ||
      ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') &&
        (outfitPal.outfitId === 'riviera-resort-midi' ||
          outfitPal.outfitId === 'riviera-crop-skirt' ||
          outfitPal.outfitId === 'lace-nightgown' ||
          outfitPal.outfitId === 'velvet-morning-robe' ||
          outfitPal.outfitId === 'boho-ivory-maxi' ||
          outfitPal.outfitId === 'argyle-mini-bolero' ||
          outfitPal.outfitId === 'cobalt-floral-sundress'));

    let skirtMesh = null;
    if (isBallgown) {
      const skirtKey = 'bskirt|' + waistScale.toFixed(2) + '|' + hipScale.toFixed(2) + '|' + legLen.toFixed(2);
      const skirtGeo = getCachedGeo(skirtKey, function () {
        return buildPleatedSkirtGeometry(0.132 * waistScale, 0.52 * hipScale, legLen + 0.1, 0.19, 14);
      });
      skirtMesh = new THREE.Mesh(skirtGeo, fabricMat);
      skirtMesh.castShadow = castCharShadow;
      skirtMesh.receiveShadow = true;
      bodyGroup.add(skirtMesh);

      const pepKey = 'peplum|' + waistScale.toFixed(2) + '|' + hipScale.toFixed(2);
      const peplumGeo = getCachedGeo(pepKey, function () {
        const peplumPts = [
          new THREE.Vector2(0.25 * hipScale, -0.18),
          new THREE.Vector2(0.23 * hipScale, 0.02),
          new THREE.Vector2(0.134 * waistScale, 0.195),
        ];
        return new THREE.LatheGeometry(peplumPts, 18, -0.2, Math.PI + 0.4);
      });
      const peplum = new THREE.Mesh(peplumGeo, goldMat);
      peplum.rotation.y = Math.PI * 0.5;
      peplum.scale.set(1.04, 1, 0.94);
      bodyGroup.add(peplum);
      swimHideMeshes.push(skirtMesh, peplum);
    } else if (isCasualSkirt || (role === 'royal' && outfitPal.outfitId === 'midnight-opera-slip')) {
      const skirtLen =
        role === 'maid' || role === 'nurse'
          ? legLen * 0.64
          : outfitPal.outfitId === 'midnight-opera-slip'
            ? legLen * 0.94
            : outfitPal.outfitId === 'boho-ivory-maxi'
              ? legLen * 0.84
              : outfitPal.outfitId === 'argyle-mini-bolero'
                ? legLen * 0.34
                : outfitPal.outfitId === 'cobalt-floral-sundress'
                  ? legLen * 0.54
                  : legLen * 0.58;
      const flare =
        outfitPal.outfitId === 'midnight-opera-slip'
          ? 0.24 * hipScale
          : outfitPal.outfitId === 'argyle-mini-bolero'
            ? 0.25 * hipScale
            : outfitPal.outfitId === 'boho-ivory-maxi'
              ? 0.36 * hipScale
              : 0.32 * hipScale;
      const skirtTopY = outfitPal.outfitId === 'boho-ivory-maxi' ? 0.14 : 0.19;
      const cSkirtKey = 'cskirt|' + waistScale.toFixed(2) + '|' + flare.toFixed(2) + '|' + skirtLen.toFixed(2) + '|' + skirtTopY.toFixed(2);
      const skirtGeo = getCachedGeo(cSkirtKey, function () {
        return buildPleatedSkirtGeometry(0.132 * waistScale, flare, skirtLen, skirtTopY, 12);
      });
      const skirtMat = (lowerKind && lowerKind.indexOf('skirt') !== -1) ? lowerGarmentMat : fabricMat;
      skirtMesh = new THREE.Mesh(skirtGeo, skirtMat);
      skirtMesh.castShadow = castCharShadow;
      bodyGroup.add(skirtMesh);
      swimHideMeshes.push(skirtMesh);

      if (role === 'maid') {
        const apron = new THREE.Mesh(
          getCachedGeo('maidApron|' + waistScale.toFixed(2) + '|' + hipScale.toFixed(2) + '|' + skirtLen.toFixed(2), function () {
            return new THREE.CylinderGeometry(0.135 * waistScale, 0.28 * hipScale, skirtLen * 0.82, 12, 1, false, -0.7, 1.4);
          }),
          trimMat
        );
        apron.position.y = 0.17 - skirtLen * 0.42;
        bodyGroup.add(apron);

        const bib = new THREE.Mesh(getCachedGeo('maidBib', function () { return new THREE.BoxGeometry(0.15, 0.22, 0.03); }), trimMat);
        bib.position.set(0, 0.36, 0.11);
        bodyGroup.add(bib);

        const collarRing = new THREE.Mesh(getCachedGeo('maidCollar', function () { return new THREE.TorusGeometry(0.068, 0.015, 6, 14); }), trimMat);
        collarRing.rotation.x = Math.PI * 0.46;
        collarRing.position.set(0, 0.56, 0.014);
        bodyGroup.add(collarRing);

        const bowBack = new THREE.Mesh(getCachedGeo('maidBow', function () { return new THREE.BoxGeometry(0.16, 0.08, 0.04); }), trimMat);
        bowBack.position.set(0, 0.19, -0.14);
        bodyGroup.add(bowBack);
        swimHideMeshes.push(apron, bib, collarRing, bowBack);
      }
    }

    if (
      (isBallgown || outfitPal.outfitId === 'parisian-trench-chic') &&
      !isLingerie &&
      role !== 'guard' &&
      role !== 'doctor' &&
      role !== 'er_doctor' &&
      role !== 'surgeon' &&
      role !== 'anesthesiologist' &&
      role !== 'nurse'
    ) {
      const belt = new THREE.Mesh(
        getCachedGeo('belt|' + waistScale.toFixed(2), function () { return new THREE.TorusGeometry(0.122 * waistScale, 0.011, 8, 18); }),
        jewelryGoldMat
      );
      belt.rotation.x = Math.PI / 2;
      belt.scale.set(1.02, 0.78, 1);
      belt.position.set(0, 0.2, 0.004);
      bodyGroup.add(belt);
      swimHideMeshes.push(belt);
    }

    if (role === 'guard') {
      const sash = new THREE.Mesh(
        getCachedGeo('guardSash', function () { return new THREE.CylinderGeometry(0.14, 0.14, 0.42, 10, 1, true, -0.35, 0.7); }),
        trimMat
      );
      sash.position.set(0, 0.34, 0.015);
      sash.rotation.z = 0.42;
      bodyGroup.add(sash);
      swimHideMeshes.push(sash);
    }

    // Distinct 3D Role Uniform Details (Butlers, Chauffeurs, Chefs, Doctors & Nurses)
    const medicalRedMat = getCachedStdMat('medicalRed', { color: 0xc82b3f, roughness: 0.35 });
    const ebonyMat = getCachedStdMat('ebony', { color: 0x181920, roughness: 0.45 });
    if (role === 'butler' || role === 'chauffeur') {
      const shirtBib = new THREE.Mesh(getCachedGeo('shirtBib', function () { return new THREE.BoxGeometry(0.105, 0.26, 0.04); }), trimMat);
      shirtBib.position.set(0, 0.41, 0.095);
      bodyGroup.add(shirtBib);
      swimHideMeshes.push(shirtBib);

      if (role === 'butler') {
        const tieGeo = getCachedGeo('bowtie', function () { return new THREE.ConeGeometry(0.022, 0.048, 6); });
        const tailGeo = getCachedGeo('tailcoat', function () { return new THREE.BoxGeometry(0.11, 0.36, 0.025); });
        const tieLeft = new THREE.Mesh(tieGeo, ebonyMat);
        tieLeft.rotation.z = -Math.PI * 0.5;
        tieLeft.position.set(-0.024, 0.545, 0.085);
        bodyGroup.add(tieLeft);
        const tieRight = new THREE.Mesh(tieGeo, ebonyMat);
        tieRight.rotation.z = Math.PI * 0.5;
        tieRight.position.set(0.024, 0.545, 0.085);
        bodyGroup.add(tieRight);
        const tailCoatL = new THREE.Mesh(tailGeo, fabricMat);
        tailCoatL.position.set(-0.068, 0.02, -0.108);
        tailCoatL.rotation.x = 0.08;
        bodyGroup.add(tailCoatL);
        const tailCoatR = new THREE.Mesh(tailGeo, fabricMat);
        tailCoatR.position.set(0.068, 0.02, -0.108);
        tailCoatR.rotation.x = 0.08;
        bodyGroup.add(tailCoatR);
        swimHideMeshes.push(tieLeft, tieRight, tailCoatL, tailCoatR);
      } else {
        const tie = new THREE.Mesh(getCachedGeo('chTie', function () { return new THREE.BoxGeometry(0.032, 0.22, 0.02); }), ebonyMat);
        tie.position.set(0, 0.42, 0.116);
        bodyGroup.add(tie);
        swimHideMeshes.push(tie);
      }

      const btnGeo = getCachedGeo('btnSphere', function () { return new THREE.SphereGeometry(0.011, 6, 5); });
      [-1, 1].forEach(function (side) {
        for (let bi = 0; bi < 3; bi++) {
          const btn = new THREE.Mesh(btnGeo, goldMat);
          btn.position.set(side * 0.042, 0.25 + bi * 0.075, 0.114);
          bodyGroup.add(btn);
          swimHideMeshes.push(btn);
        }
      });
    } else if (role === 'chef') {
      const kerchief = new THREE.Mesh(getCachedGeo('kerchief', function () { return new THREE.TorusGeometry(0.062, 0.014, 6, 14); }), medicalRedMat);
      kerchief.rotation.x = Math.PI * 0.46;
      kerchief.position.set(0, 0.555, 0.014);
      bodyGroup.add(kerchief);
      swimHideMeshes.push(kerchief);
      const btnGeo = getCachedGeo('btnSphere', function () { return new THREE.SphereGeometry(0.011, 6, 5); });
      [-1, 1].forEach(function (side) {
        for (let bi = 0; bi < 3; bi++) {
          const btn = new THREE.Mesh(btnGeo, ebonyMat);
          btn.position.set(side * 0.048, 0.27 + bi * 0.075, 0.112);
          bodyGroup.add(btn);
          swimHideMeshes.push(btn);
        }
      });
      const waistApron = new THREE.Mesh(
        getCachedGeo('chefApron|' + waistScale.toFixed(2) + '|' + hipScale.toFixed(2), function () {
          return new THREE.CylinderGeometry(0.138 * waistScale, 0.185 * hipScale, 0.42, 12, 1, false, -0.68, 1.36);
        }),
        trimMat
      );
      waistApron.position.set(0, -0.02, 0.018);
      bodyGroup.add(waistApron);
      swimHideMeshes.push(waistApron);
    } else if (role === 'doctor' || role === 'er_doctor' || role === 'surgeon' || role === 'anesthesiologist' || role === 'nurse') {
      const crossV = new THREE.Mesh(getCachedGeo('medCV', function () { return new THREE.BoxGeometry(0.018, 0.056, 0.016); }), medicalRedMat);
      crossV.position.set(-0.078, 0.44, 0.118);
      bodyGroup.add(crossV);
      const crossH = new THREE.Mesh(getCachedGeo('medCH', function () { return new THREE.BoxGeometry(0.056, 0.018, 0.016); }), medicalRedMat);
      crossH.position.set(-0.078, 0.44, 0.118);
      bodyGroup.add(crossH);
      swimHideMeshes.push(crossV, crossH);

      if (role === 'surgeon' || role === 'anesthesiologist') {
        const pocketHex = role === 'surgeon' ? 0x16536a : 0x184252;
        const pocketMat = getCachedStdMat('pocket|' + pocketHex, { color: pocketHex, roughness: 0.45 });
        const pocket = new THREE.Mesh(getCachedGeo('medPocket', function () { return new THREE.BoxGeometry(0.08, 0.085, 0.02); }), pocketMat);
        pocket.position.set(0.072, 0.42, 0.112);
        bodyGroup.add(pocket);
        swimHideMeshes.push(pocket);
      }

      const stethMat = getCachedStdMat('stethMat', { color: 0x26313d, roughness: 0.35, metalness: 0.25 });
      const stethTubeGeo = getCachedGeo('stethTube', function () {
        const stethCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.068, 0.42, 0.102),
          new THREE.Vector3(-0.066, 0.555, 0.04),
          new THREE.Vector3(0, 0.575, -0.055),
          new THREE.Vector3(0.066, 0.555, 0.04),
          new THREE.Vector3(0.062, 0.39, 0.108),
        ]);
        return new THREE.TubeGeometry(stethCurve, 14, 0.008, 6, false);
      });
      const stethTube = new THREE.Mesh(stethTubeGeo, stethMat);
      bodyGroup.add(stethTube);
      const stethBell = new THREE.Mesh(
        getCachedGeo('stethBell', function () { return new THREE.CylinderGeometry(0.018, 0.018, 0.012, 10); }),
        getCachedStdMat('stethBellMat', { color: 0xd0d6de, roughness: 0.18, metalness: 0.85 })
      );
      stethBell.rotation.x = Math.PI * 0.5;
      stethBell.position.set(0.062, 0.375, 0.114);
      bodyGroup.add(stethBell);
      swimHideMeshes.push(stethTube, stethBell);
    }

    // Slender Sculpted Neck & Collarbone Necklace
    const neckGeo = getCachedGeo('neckGeo', function () {
      const neckPts = [
        new THREE.Vector2(0.052, 0.565),
        new THREE.Vector2(0.039, 0.64),
        new THREE.Vector2(0.041, 0.705),
      ];
      return new THREE.LatheGeometry(neckPts, 12);
    });
    bodyGroup.add(new THREE.Mesh(neckGeo, skinMat));

    if (role === 'royal' && acc.necklace && acc.necklace !== 'none') {
      const nId = acc.necklace;
      const isBlackChoker = nId === 'black-choker';
      const isPearlNeck = nId === 'pearl-choker' || nId === 'layered-pearls';
      const neckAccMat = isBlackChoker
        ? getCachedStdMat('neck|blackChoker', { color: 0x16141a, roughness: 0.34, metalness: 0.12 })
        : isPearlNeck
          ? getCachedStdMat('neck|pearl', { color: 0xfaf4eb, roughness: 0.18, metalness: 0.15 })
          : jewelryGoldMat;
      const isChokerHigh = isBlackChoker || nId === 'pearl-choker';
      const collar = new THREE.Mesh(
        getCachedGeo(isChokerHigh ? 'necklaceChokerHigh' : 'necklaceCollar', function () {
          return new THREE.TorusGeometry(isChokerHigh ? 0.045 : 0.056, isChokerHigh ? 0.008 : 0.009, 6, 16);
        }),
        neckAccMat
      );
      collar.rotation.x = Math.PI * 0.44;
      collar.position.set(0, isChokerHigh ? 0.622 : 0.585, 0.012);
      bodyGroup.add(collar);
      swimHideMeshes.push(collar);

      if (nId === 'layered-pearls') {
        const collar2 = new THREE.Mesh(
          getCachedGeo('necklaceCollarLow', function () { return new THREE.TorusGeometry(0.066, 0.0075, 6, 16); }),
          neckAccMat
        );
        collar2.rotation.x = Math.PI * 0.42;
        collar2.position.set(0, 0.556, 0.02);
        bodyGroup.add(collar2);
        swimHideMeshes.push(collar2);
      } else if (nId === 'gold-charm-pendant' || nId === 'emerald-pendant' || nId === 'sapphire-tiara-set') {
        const pendMat = nId === 'emerald-pendant'
          ? getCachedStdMat('pend|em', { color: 0x1c9c6b, roughness: 0.14, metalness: 0.35 })
          : nId === 'sapphire-tiara-set'
            ? getCachedStdMat('pend|sap', { color: 0x2659c7, roughness: 0.14, metalness: 0.35 })
            : jewelryGoldMat;
        const charm = new THREE.Mesh(
          getCachedGeo('neckCharm', function () { return new THREE.OctahedronGeometry(0.014, 1); }),
          pendMat
        );
        charm.scale.set(0.95, 1.35, 0.55);
        charm.position.set(0, 0.532, 0.072);
        bodyGroup.add(charm);
        swimHideMeshes.push(charm);
      }
    }

    // 3. Continuous Seamless Arms + Hands (zero spherical joint seams!)
    const shoulderSpan = 0.130 * shoulderScale;
    const armR = 0.032 * armScale;
    const oIdArm = outfitPal.outfitId;
    const isCasualLongSleeve =
      oIdArm === 'shearling-flare-jeans' ||
      oIdArm === 'argyle-mini-bolero' ||
      oIdArm === 'grunge-stripe-shorts' ||
      oIdArm === 'chore-jacket-widejeans';
    const isCasualShortSleeve = oIdArm === 'plaid-tiecrop-widejeans';
    const hasUniformSleeves =
      role === 'guard' ||
      role === 'maid' ||
      role === 'butler' ||
      role === 'chef' ||
      role === 'chauffeur' ||
      role === 'doctor' ||
      role === 'er_doctor' ||
      role === 'surgeon' ||
      role === 'anesthesiologist' ||
      role === 'nurse' ||
      oIdArm === 'riviera-sky-gown' ||
      oIdArm === 'parisian-trench-chic' ||
      oIdArm === 'equestrian-tailored';

    const jacketArmMat =
      oIdArm === 'shearling-flare-jeans'
        ? getCachedStdMat('jArm|shearling|' + dressHex, { color: new THREE.Color(dressHex), roughness: 0.62 })
        : oIdArm === 'argyle-mini-bolero'
          ? getCachedStdMat('jArm|bolero|' + dressHex, { color: new THREE.Color(dressHex), roughness: 0.35, transparent: true, opacity: 0.84 })
          : oIdArm === 'grunge-stripe-shorts'
            ? getCachedStdMat('jArm|grunge|' + dressHex, { color: new THREE.Color(dressHex), roughness: 0.58 })
            : oIdArm === 'chore-jacket-widejeans'
              ? getCachedStdMat('jArm|chore|' + dressHex, { color: new THREE.Color(dressHex), roughness: 0.68 })
              : oIdArm === 'plaid-tiecrop-widejeans'
                ? getCachedStdMat('jArm|plaid|' + dressHex, { color: new THREE.Color(dressHex), roughness: 0.52 })
                : fabricMat;

    function buildSleeveShellGeo(side, rArm, shortCap) {
      const segs = 10;
      const sleeveRings = shortCap
        ? [
            [0.0, 0.022, 0.0, rArm * 0.94, rArm * 0.94],
            [side * 0.012, -0.04, 0.0, rArm * 1.18, rArm * 1.14],
            [side * 0.025, -0.145, -0.004, rArm * 1.12, rArm * 1.08],
            [side * 0.028, -0.175, -0.002, rArm * 0.98, rArm * 0.96],
          ]
        : [
            [0.0, 0.022, 0.0, rArm * 0.92, rArm * 0.92],
            [side * 0.012, -0.04, 0.0, rArm * 1.16, rArm * 1.12],
            [side * 0.025, -0.14, -0.004, rArm * 1.06, rArm * 1.04],
            [side * 0.036, -0.25, 0.006, rArm * 0.98, rArm * 0.96],
            [side * 0.044, -0.37, 0.028, rArm * 0.9, rArm * 0.86],
            [side * 0.047, -0.455, 0.043, rArm * 0.78, rArm * 0.74],
          ];
      const pos = [];
      const idx = [];
      for (let r = 0; r < sleeveRings.length; r++) {
        const ring = sleeveRings[r];
        for (let s = 0; s <= segs; s++) {
          const th = (s / segs) * Math.PI * 2;
          pos.push(ring[0] + Math.sin(th) * ring[3], ring[1], ring[2] + Math.cos(th) * ring[4]);
        }
      }
      const stride = segs + 1;
      for (let r = 0; r < sleeveRings.length - 1; r++) {
        for (let s = 0; s < segs; s++) {
          const a = r * stride + s;
          const b = a + 1;
          const c = a + stride;
          const d = c + 1;
          idx.push(a, c, b);
          idx.push(b, c, d);
        }
      }
      const gSleeve = new THREE.BufferGeometry();
      gSleeve.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      gSleeve.setIndex(idx);
      gSleeve.computeVertexNormals();
      return gSleeve;
    }

    function makeArm(side) {
      const armPivot = new THREE.Group();
      armPivot.position.set(side * shoulderSpan, 0.515, 0.004);

      const armMat =
        role === 'guard' || hasUniformSleeves
          ? fabricMat
          : !isCasualLongSleeve && (acc.gloves === 'ivory-opera' || acc.gloves === 'noir-satin')
            ? gloveMat
            : skinMat;

      const armMesh = new THREE.Mesh(
        getCachedGeo('arm|' + side + '|' + armR.toFixed(3), function () { return buildContinuousArmGeometry(side, armR); }),
        armMat
      );
      armPivot.add(armMesh);
      swimArmMeshes.push({ mesh: armMesh, origMat: armMat });

      if (isCasualLongSleeve || isCasualShortSleeve) {
        const sleeveMesh = new THREE.Mesh(
          getCachedGeo('slv|' + side + '|' + armR.toFixed(3) + '|' + (isCasualShortSleeve ? 's' : 'l'), function () {
            return buildSleeveShellGeo(side, armR, isCasualShortSleeve);
          }),
          jacketArmMat
        );
        armPivot.add(sleeveMesh);
        swimHideMeshes.push(sleeveMesh);

        if (oIdArm === 'shearling-flare-jeans') {
          const shearCuff = new THREE.Mesh(
            getCachedGeo('shearCuff|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 0.78, 0.011, 6, 12); }),
            trimMat
          );
          shearCuff.rotation.x = Math.PI * 0.52;
          shearCuff.position.set(side * 0.047, -0.448, 0.041);
          armPivot.add(shearCuff);
          swimHideMeshes.push(shearCuff);
        }
      }

      if (role === 'royal' && acc.bracelets && acc.bracelets !== 'none' && !isCasualLongSleeve) {
        const bId = acc.bracelets;
        if (bId === 'gold-bangles') {
          for (let bi = 0; bi < 3; bi++) {
            const bMesh = new THREE.Mesh(
              getCachedGeo('bangle|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 0.64, 0.0045, 5, 12); }),
              jewelryGoldMat
            );
            bMesh.rotation.x = Math.PI * 0.52;
            bMesh.position.set(side * (0.046 + bi * 0.001), -0.415 - bi * 0.018, 0.036 + bi * 0.003);
            armPivot.add(bMesh);
            swimHideMeshes.push(bMesh);
          }
        } else if (bId === 'cobalt-silver-cuffs') {
          const cobMat = getCachedStdMat('brac|cobalt', { color: 0x26489a, roughness: 0.25, metalness: 0.4 });
          const silMat = getCachedStdMat('brac|silver', { color: 0xd8dde8, roughness: 0.2, metalness: 0.85 });
          for (let bi = 0; bi < 2; bi++) {
            const bMesh = new THREE.Mesh(
              getCachedGeo('cuffBand|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 0.65, 0.0065, 5, 12); }),
              bi === 0 ? cobMat : silMat
            );
            bMesh.rotation.x = Math.PI * 0.52;
            bMesh.position.set(side * 0.047, -0.425 - bi * 0.024, 0.038 + bi * 0.004);
            armPivot.add(bMesh);
            swimHideMeshes.push(bMesh);
          }
        } else if (bId === 'layered-pearl-cuffs') {
          const pWristMat = getCachedStdMat('brac|pearl', { color: 0xfbf6ee, roughness: 0.18, metalness: 0.15 });
          for (let bi = 0; bi < 2; bi++) {
            const bMesh = new THREE.Mesh(
              getCachedGeo('pearlBand|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 0.65, 0.006, 5, 12); }),
              pWristMat
            );
            bMesh.rotation.x = Math.PI * 0.52;
            bMesh.position.set(side * 0.047, -0.425 - bi * 0.022, 0.038 + bi * 0.004);
            armPivot.add(bMesh);
            swimHideMeshes.push(bMesh);
          }
        }
      }

      if (role === 'butler' || role === 'chauffeur' || role === 'surgeon' || role === 'anesthesiologist') {
        const handGloveMat = role === 'butler'
          ? trimMat
          : role === 'chauffeur'
            ? ebonyMat
            : getCachedStdMat('surgGlove', { color: 0xccebf7, roughness: 0.34 });
        const gloveHand = new THREE.Mesh(
          getCachedGeo('gloveH|' + armR.toFixed(3), function () { return new THREE.SphereGeometry(armR * 0.72, 8, 6); }),
          handGloveMat
        );
        gloveHand.scale.set(0.85, 1.55, 0.65);
        gloveHand.position.set(side * 0.049, -0.545, 0.061);
        armPivot.add(gloveHand);
        swimHideMeshes.push(gloveHand);
      } else if (role === 'maid') {
        const cuffLace = new THREE.Mesh(
          getCachedGeo('maidCuff|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 0.92, 0.012, 6, 12); }),
          trimMat
        );
        cuffLace.rotation.x = Math.PI / 2;
        cuffLace.position.set(side * 0.014, -0.045, 0);
        armPivot.add(cuffLace);
        swimHideMeshes.push(cuffLace);
      }

      if (role === 'royal' && outfitPal.outfitId === 'versailles-ivory-gown') {
        const cuff = new THREE.Mesh(
          getCachedGeo('royCuff|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 1.15, 0.013, 6, 14); }),
          trimMat
        );
        cuff.rotation.x = Math.PI / 2;
        cuff.position.set(side * 0.015, -0.055, 0);
        armPivot.add(cuff);
        swimHideMeshes.push(cuff);
      }

      if (role === 'guard' && side === 1) {
        const staff = new THREE.Mesh(getCachedGeo('guardStaff', function () { return new THREE.CylinderGeometry(0.015, 0.015, 1.85, 6); }), goldMat);
        staff.position.set(0.055, -0.1, 0.075);
        armPivot.add(staff);
        const spearHead = new THREE.Mesh(getCachedGeo('guardSpear', function () { return new THREE.ConeGeometry(0.048, 0.2, 6); }), goldMat);
        spearHead.position.set(0.055, 0.9, 0.075);
        armPivot.add(spearHead);
        swimHideMeshes.push(staff, spearHead);
      }

      return armPivot;
    }

    const leftArm = makeArm(-1);
    const rightArm = makeArm(1);
    bodyGroup.add(leftArm);
    bodyGroup.add(rightArm);

    // 3B. Handheld Interactive 3D Props (toggled dynamically per pose in anim.js, all shared geo/mat/tex!)
    const heldProps = {};

    // Open Leather-Bound Gilded Royal Book (held between both hands during 'read' / 'sit_read')
    const bookGroup = new THREE.Group();
    bookGroup.name = 'held-book';
    bookGroup.visible = false;
    bookGroup.position.set(0, 0.25, 0.34);
    bookGroup.rotation.set(-0.68, 0, 0);

    const pageTex = _sharedTexCache['bookPage'] || (_sharedTexCache['bookPage'] = markShared((function () {
      const pageCanvas = document.createElement('canvas');
      pageCanvas.width = 128;
      pageCanvas.height = 128;
      const pCtx = pageCanvas.getContext('2d');
      pCtx.fillStyle = '#fbf3df';
      pCtx.fillRect(0, 0, 128, 128);
      pCtx.strokeStyle = '#c5993b';
      pCtx.lineWidth = 4;
      pCtx.strokeRect(8, 8, 112, 112);
      pCtx.fillStyle = '#9e2b3e';
      pCtx.fillRect(18, 18, 26, 26);
      pCtx.fillStyle = '#3c2e28';
      for (let ln = 0; ln < 9; ln++) {
        const yLn = 22 + ln * 10;
        const xStart = ln < 3 ? 50 : 18;
        pCtx.fillRect(xStart, yLn, 110 - xStart - ((ln % 3) * 8), 3);
      }
      const pt = new THREE.CanvasTexture(pageCanvas);
      pt.colorSpace = THREE.SRGBColorSpace;
      return pt;
    })()));

    const bookCoverMat = getCachedStdMat('bookCover', { color: 0x7b1f32, roughness: 0.45, metalness: 0.12 });
    const bookPageMat = getCachedStdMat('bookPageMat', { map: pageTex, roughness: 0.84 });
    const bookSpine = new THREE.Mesh(getCachedGeo('bookSpine', function () { return new THREE.BoxGeometry(0.032, 0.24, 0.025); }), goldMat);
    bookGroup.add(bookSpine);
    const bookCoverGeo = getCachedGeo('bookCoverG', function () { return new THREE.BoxGeometry(0.15, 0.245, 0.012); });
    const bookPageGeo = getCachedGeo('bookPageG', function () { return new THREE.BoxGeometry(0.138, 0.228, 0.016); });
    [-1, 1].forEach(function (side) {
      const leaf = new THREE.Group();
      leaf.position.set(side * 0.012, 0, 0);
      leaf.rotation.y = side * -0.34;
      const cover = new THREE.Mesh(bookCoverGeo, bookCoverMat);
      cover.position.set(side * 0.075, 0, -0.008);
      leaf.add(cover);
      const pageBlock = new THREE.Mesh(bookPageGeo, bookPageMat);
      pageBlock.position.set(side * 0.072, 0, 0.004);
      leaf.add(pageBlock);
      bookGroup.add(leaf);
    });
    const ribbon = new THREE.Mesh(getCachedGeo('bookRib', function () { return new THREE.BoxGeometry(0.012, 0.27, 0.005); }), goldMat);
    ribbon.position.set(0.01, -0.02, 0.012);
    ribbon.rotation.z = 0.08;
    bookGroup.add(ribbon);
    bodyGroup.add(bookGroup);
    heldProps.book = bookGroup;

    // Porcelain Teacup & Saucer (attached to right hand during 'eat' / tea poses)
    const teacupGroup = new THREE.Group();
    teacupGroup.name = 'held-teacup';
    teacupGroup.visible = false;
    teacupGroup.position.set(0.048, -0.535, 0.068);
    teacupGroup.rotation.x = Math.PI * 0.44;
    const chinaMat = getCachedStdMat('teaChina', { color: 0xfefaf5, roughness: 0.16, metalness: 0.05 });
    const saucer = new THREE.Mesh(getCachedGeo('teaSaucer', function () { return new THREE.CylinderGeometry(0.068, 0.035, 0.014, 12); }), chinaMat);
    teacupGroup.add(saucer);
    const cup = new THREE.Mesh(getCachedGeo('teaCup', function () { return new THREE.CylinderGeometry(0.036, 0.024, 0.048, 10); }), chinaMat);
    cup.position.y = 0.028;
    teacupGroup.add(cup);
    const cupRim = new THREE.Mesh(getCachedGeo('teaRim', function () { return new THREE.TorusGeometry(0.036, 0.003, 5, 12); }), goldMat);
    cupRim.rotation.x = Math.PI * 0.5;
    cupRim.position.y = 0.052;
    teacupGroup.add(cupRim);
    const teaFill = new THREE.Mesh(
      getCachedGeo('teaFill', function () { return new THREE.CircleGeometry(0.032, 10); }),
      getCachedStdMat('teaFillMat', { color: 0x9b4d2b, roughness: 0.2 })
    );
    teaFill.rotation.x = -Math.PI * 0.5;
    teaFill.position.y = 0.046;
    teacupGroup.add(teaFill);
    rightArm.add(teacupGroup);
    heldProps.teacup = teacupGroup;

    // Artist Paintbrush (right hand) & Palette (left hand) for 'paint'
    const brushGroup = new THREE.Group();
    brushGroup.visible = false;
    brushGroup.position.set(0.048, -0.545, 0.072);
    brushGroup.rotation.x = Math.PI * 0.45;
    const brushHandle = new THREE.Mesh(
      getCachedGeo('brushH', function () { return new THREE.CylinderGeometry(0.005, 0.008, 0.26, 6); }),
      getCachedStdMat('brushHMat', { color: 0x5c2f1c, roughness: 0.5 })
    );
    brushHandle.position.y = 0.06;
    brushGroup.add(brushHandle);
    const brushTip = new THREE.Mesh(
      getCachedGeo('brushT', function () { return new THREE.ConeGeometry(0.009, 0.034, 6); }),
      getCachedStdMat('brushTMat', { color: 0xc84b6b, roughness: 0.6 })
    );
    brushTip.position.y = 0.205;
    brushGroup.add(brushTip);
    rightArm.add(brushGroup);
    heldProps.brush = brushGroup;

    const paletteGroup = new THREE.Group();
    paletteGroup.visible = false;
    paletteGroup.position.set(-0.048, -0.53, 0.075);
    paletteGroup.rotation.set(Math.PI * 0.46, 0, -0.15);
    const board = new THREE.Mesh(
      getCachedGeo('palBoard', function () { return new THREE.CylinderGeometry(0.11, 0.11, 0.012, 12); }),
      getCachedStdMat('palBoardMat', { color: 0xa47449, roughness: 0.65 })
    );
    board.scale.set(1.18, 1, 0.88);
    paletteGroup.add(board);
    const dabGeo = getCachedGeo('palDab', function () { return new THREE.SphereGeometry(0.016, 6, 5); });
    [0xc93b52, 0xe8b948, 0x3f6ba8, 0x4b8f5c].forEach(function (hex, pi) {
      const dab = new THREE.Mesh(dabGeo, getCachedStdMat('palDabMat|' + hex, { color: hex, roughness: 0.35 }));
      const a = -0.9 + pi * 0.58;
      dab.scale.set(1, 0.45, 1);
      dab.position.set(Math.cos(a) * 0.068, 0.008, Math.sin(a) * 0.052);
      paletteGroup.add(dab);
    });
    leftArm.add(paletteGroup);
    heldProps.palette = paletteGroup;

    // Brass & Oak Kitchen Stirring Spoon ('cook')
    const ladleGroup = new THREE.Group();
    ladleGroup.visible = false;
    ladleGroup.position.set(0.048, -0.545, 0.07);
    ladleGroup.rotation.x = Math.PI * 0.48;
    const ladleShaft = new THREE.Mesh(
      getCachedGeo('ladleS', function () { return new THREE.CylinderGeometry(0.007, 0.008, 0.34, 6); }),
      getCachedStdMat('ladleSMat', { color: 0x7c4e2d, roughness: 0.6 })
    );
    ladleShaft.position.y = 0.1;
    ladleGroup.add(ladleShaft);
    const ladleBowl = new THREE.Mesh(getCachedGeo('ladleB', function () { return new THREE.SphereGeometry(0.032, 8, 6); }), goldMat);
    ladleBowl.scale.set(1, 0.55, 1.15);
    ladleBowl.position.y = 0.27;
    ladleGroup.add(ladleBowl);
    rightArm.add(ladleGroup);
    heldProps.ladle = ladleGroup;

    // Royal Silver Breakfast-in-Bed & Meal Serving Platter ('serve')
    const platterGroup = new THREE.Group();
    platterGroup.name = 'held-platter';
    platterGroup.visible = false;
    platterGroup.position.set(0.06, -0.52, 0.20);
    platterGroup.rotation.x = Math.PI * 0.46;
    const silverTrayMat = getCachedStdMat('silverTrayMat', { color: 0xeaf0f5, roughness: 0.16, metalness: 0.85 });
    const trayDisc = new THREE.Mesh(
      getCachedGeo('trayDisc', function () { return new THREE.CylinderGeometry(0.24, 0.21, 0.02, 16); }),
      silverTrayMat
    );
    trayDisc.scale.set(1.22, 1, 0.92);
    platterGroup.add(trayDisc);
    const clocheDome = new THREE.Mesh(
      getCachedGeo('trayCloche', function () { return new THREE.SphereGeometry(0.115, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5); }),
      silverTrayMat
    );
    clocheDome.position.set(-0.06, 0.012, 0);
    platterGroup.add(clocheDome);
    const clocheKnob = new THREE.Mesh(getCachedGeo('trayKnob', function () { return new THREE.SphereGeometry(0.018, 6, 5); }), goldMat);
    clocheKnob.position.set(-0.06, 0.132, 0);
    platterGroup.add(clocheKnob);
    const potBody = new THREE.Mesh(getCachedGeo('trayPot', function () { return new THREE.CylinderGeometry(0.042, 0.048, 0.095, 10); }), chinaMat);
    potBody.position.set(0.12, 0.058, -0.04);
    platterGroup.add(potBody);
    const cupMini = new THREE.Mesh(getCachedGeo('trayCup', function () { return new THREE.CylinderGeometry(0.028, 0.02, 0.042, 8); }), chinaMat);
    cupMini.position.set(0.11, 0.032, 0.07);
    platterGroup.add(cupMini);
    const pastryBerry = new THREE.Mesh(
      getCachedGeo('trayBerry', function () { return new THREE.SphereGeometry(0.024, 6, 5); }),
      getCachedStdMat('trayBerryMat', { color: 0xc82644, roughness: 0.35 })
    );
    pastryBerry.position.set(0.02, 0.03, 0.10);
    platterGroup.add(pastryBerry);
    rightArm.add(platterGroup);
    heldProps.platter = platterGroup;

    // Medical Clipboard Chart ('work_examine', 'work_station') held on left forearm
    const chartGroup = new THREE.Group();
    chartGroup.name = 'held-chart';
    chartGroup.visible = false;
    chartGroup.position.set(-0.04, -0.50, 0.14);
    chartGroup.rotation.set(Math.PI * 0.42, 0.12, 0);
    const chartBoard = new THREE.Mesh(
      getCachedGeo('medChartBoard', function () { return new THREE.BoxGeometry(0.18, 0.24, 0.016); }),
      getCachedStdMat('medChartMat', { color: 0x3f593b, roughness: 0.5 })
    );
    const chartPaper = new THREE.Mesh(
      getCachedGeo('medChartPaper', function () { return new THREE.BoxGeometry(0.15, 0.20, 0.018); }),
      chinaMat
    );
    chartPaper.position.y = -0.01;
    const chartClip = new THREE.Mesh(
      getCachedGeo('medChartClip', function () { return new THREE.BoxGeometry(0.06, 0.025, 0.024); }),
      silverTrayMat
    );
    chartClip.position.y = 0.105;
    chartGroup.add(chartBoard, chartPaper, chartClip);
    leftArm.add(chartGroup);
    heldProps.chart = chartGroup;

    // Medical Instrument / Surgical Probe ('work_operate', 'work_examine') held in right hand
    const instGroup = new THREE.Group();
    instGroup.name = 'held-instrument';
    instGroup.visible = false;
    instGroup.position.set(0.02, -0.53, 0.08);
    instGroup.rotation.x = Math.PI * 0.48;
    const instStem = new THREE.Mesh(
      getCachedGeo('medInstStem', function () { return new THREE.CylinderGeometry(0.008, 0.008, 0.22, 6); }),
      silverTrayMat
    );
    instStem.position.y = 0.10;
    const instTip = new THREE.Mesh(
      getCachedGeo('medInstTip', function () { return new THREE.SphereGeometry(0.018, 6, 5); }),
      getCachedStdMat('medInstTipMat', { color: 0x3b8ea5, roughness: 0.25, metalness: 0.45 })
    );
    instTip.position.y = 0.21;
    instGroup.add(instStem, instTip);
    rightArm.add(instGroup);
    heldProps.instrument = instGroup;

    // 4. Sculpted Planar-UV Royal Head + Feathered Layered Hair Cards
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.775, 0.008);
    if (ageGroup === 'toddler') {
      headGroup.scale.setScalar(1.22);
    } else if (ageGroup === 'child') {
      headGroup.scale.setScalar(1.08);
    }
    bodyGroup.add(headGroup);

    const headMesh = new THREE.Mesh(
      getCachedGeo(isMaleChar ? 'sculptedHeadMale' : 'sculptedHead', function () { return buildSculptedHeadGeometry(isMaleChar); }),
      headFaceMat
    );
    headMesh.castShadow = castCharShadow;
    headGroup.add(headMesh);

    // Delicate Sculpted Ears + 3D Earrings (gold hoops, drops, pearl studs)
    const earGeo = getCachedGeo('earGeo', function () { return new THREE.SphereGeometry(0.018, 6, 5); });
    const earHoopGeo = getCachedGeo('earHoop', function () { return new THREE.TorusGeometry(0.016, 0.0026, 6, 14); });
    const earDropGeo = getCachedGeo('earDrop', function () { return new THREE.SphereGeometry(0.008, 6, 5); });
    [-1, 1].forEach(function (side) {
      const ear = new THREE.Mesh(earGeo, skinMat);
      ear.scale.set(0.42, 1.28, 0.72);
      ear.position.set(side * 0.088, -0.004, -0.004);
      headGroup.add(ear);

      if (role === 'royal' && acc.earrings && acc.earrings !== 'none') {
        if (acc.earrings === 'gold-hoops' || acc.earrings === 'diamond-hoops') {
          const hoop = new THREE.Mesh(earHoopGeo, acc.earrings === 'gold-hoops' ? jewelryGoldMat : trimMat);
          hoop.rotation.y = Math.PI * 0.5;
          hoop.position.set(side * 0.092, -0.032, -0.002);
          headGroup.add(hoop);
        } else if (acc.earrings === 'gold-drops' || acc.earrings === 'sapphire-drops' || acc.earrings === 'gold-chandelier') {
          const drop = new THREE.Mesh(earDropGeo, jewelryGoldMat);
          drop.scale.set(0.75, 1.65, 0.75);
          drop.position.set(side * 0.092, -0.03, -0.002);
          headGroup.add(drop);
        } else if (acc.earrings === 'pearl-studs') {
          const stud = new THREE.Mesh(earDropGeo, trimMat);
          stud.scale.set(0.7, 0.7, 0.7);
          stud.position.set(side * 0.09, -0.016, 0.002);
          headGroup.add(stud);
        }
      }
    });

    // Natural 3D Blinking Eyelid Caps (positioned cleanly forward of eye sockets to avoid z-clipping)
    const lidGeo = getCachedGeo('eyelidGeo', function () { return new THREE.SphereGeometry(0.019, 8, 5); });
    const leftLid = new THREE.Mesh(lidGeo, skinMat);
    leftLid.position.set(-0.032, 0.014, 0.095);
    leftLid.scale.set(1.12, 0.14, 0.42);
    leftLid.visible = false;
    headGroup.add(leftLid);
    const rightLid = new THREE.Mesh(lidGeo, skinMat);
    rightLid.position.set(0.032, 0.014, 0.095);
    rightLid.scale.set(1.12, 0.14, 0.42);
    rightLid.visible = false;
    headGroup.add(rightLid);

    if (role === 'royal' && acc.eyewear && acc.eyewear !== 'none') {
      const lensMat = _sharedMatCache['eyewearLens'] || (_sharedMatCache['eyewearLens'] = markShared(
        new THREE.MeshPhysicalMaterial({ color: 0x1e1928, transparent: true, opacity: 0.68, clearcoat: 1 })
      ));
      const rimGeo = getCachedGeo('eyeRim', function () { return new THREE.TorusGeometry(0.021, 0.0028, 5, 14); });
      const lensGeo = getCachedGeo('eyeLens', function () { return new THREE.CircleGeometry(0.02, 12); });
      [-1, 1].forEach(function (side) {
        const rim = new THREE.Mesh(rimGeo, goldMat);
        rim.position.set(side * 0.032, 0.01, 0.098);
        headGroup.add(rim);
        const lens = new THREE.Mesh(lensGeo, lensMat);
        lens.position.set(side * 0.032, 0.01, 0.098);
        headGroup.add(lens);
      });
    }

    // Hair Crown Skull Cap + Sweeping Parted Bangs + Feathered Hair-Card Tresses (Zero Play-Doh Tubes!)
    const hairCap = new THREE.Mesh(
      getCachedGeo('hairCap', function () { return new THREE.SphereGeometry(0.108, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58); }),
      hairSolidMat
    );
    hairCap.scale.set(0.95, 1.06, 1.04);
    hairCap.position.set(0, 0.018, -0.008);
    headGroup.add(hairCap);

    const isMaleFringe = lookInfo.hairStyle === 'male-curl-fringe';
    const isShortNoBangs = isMaleFringe || lookInfo.hairStyle === 'slick-gala' || role === 'guard';

    if (isMaleFringe) {
      // Sculpted wavy masculine top volume + forehead curls
      const curlGeo = getCachedGeo('maleCurlPuff', function () { return new THREE.SphereGeometry(0.028, 7, 6); });
      for (let c = -2; c <= 2; c++) {
        const puff = new THREE.Mesh(curlGeo, hairSolidMat);
        puff.scale.set(1.25, 0.85, 1.15);
        puff.position.set(c * 0.03, 0.092 - Math.abs(c) * 0.008, 0.072 - Math.abs(c) * 0.014);
        headGroup.add(puff);
      }
      const crownVolume = new THREE.Mesh(
        getCachedGeo('maleCrownVol', function () { return new THREE.SphereGeometry(0.098, 12, 8); }),
        hairSolidMat
      );
      crownVolume.scale.set(0.96, 0.65, 1.02);
      crownVolume.position.set(0, 0.072, -0.005);
      headGroup.add(crownVolume);
    } else if (!isShortNoBangs) {
      // Soft feathered front-temple curtain bangs hugging face sides cleanly
      [-1, 1].forEach(function (side) {
        const a0 = side < 0 ? -Math.PI * 0.22 : Math.PI * 0.22;
        const a1 = side < 0 ? -Math.PI * 0.65 : Math.PI * 0.65;
        const bangGeo = getCachedGeo('bang|' + side, function () {
          return buildHairRibbonShell({
            rows: 6,
            cols: 6,
            startAngle: Math.min(a0, a1),
            endAngle: Math.max(a0, a1),
            topY: 0.11,
            botY: -0.14,
            topR: 0.104,
            botR: 0.112,
            zShiftBot: -0.012,
            waveAmp: 0.008,
          });
        });
        const bang = new THREE.Mesh(bangGeo, hairCardMat);
        headGroup.add(bang);
      });
    }

    const isTwinBuns = lookInfo.hairStyle === 'twin-buns-curled';
    const isMessyHalf = lookInfo.hairStyle === 'messy-high-halfbun';
    const isUpdo =
      role === 'maid' ||
      lookInfo.hairStyle === 'marie-updo' ||
      lookInfo.hairStyle === 'braided-crown' ||
      lookInfo.hairStyle === 'sleek-ponytail' ||
      lookInfo.hairStyle === 'romantic-bun' ||
      lookInfo.hairStyle === 'milkmaid-braids';
    const isShort =
      role === 'guard' ||
      lookInfo.hairStyle === 'riviera-bob' ||
      lookInfo.hairStyle === 'couture-lob' ||
      lookInfo.hairStyle === 'wavy-curtain-shag' ||
      lookInfo.hairStyle === 'pixie-coiffure' ||
      lookInfo.hairStyle === 'slick-gala' ||
      lookInfo.hairStyle === 'sleek-tucked-bob' ||
      lookInfo.hairStyle === 'honey-curtain-shag' ||
      lookInfo.hairStyle === 'male-curl-fringe';

    if (isTwinBuns) {
      const bunGeo = getCachedGeo('twinBun', function () { return new THREE.SphereGeometry(0.056, 12, 9); });
      [-1, 1].forEach(function (side) {
        const bun = new THREE.Mesh(bunGeo, hairSolidMat);
        bun.position.set(side * 0.088, 0.115, -0.018);
        headGroup.add(bun);
      });
      const halfBack = new THREE.Mesh(
        getCachedGeo('twinBunBack', function () {
          return buildHairRibbonShell({
            rows: 7,
            cols: 12,
            startAngle: Math.PI * 0.45,
            endAngle: Math.PI * 1.55,
            topY: 0.09,
            botY: -0.25,
            topR: 0.106,
            botR: 0.138,
            zShiftBot: -0.032,
            waveAmp: 0.016,
          });
        }),
        hairCardMat
      );
      headGroup.add(halfBack);
    } else if (isMessyHalf) {
      const topKnot = new THREE.Mesh(getCachedGeo('topKnot', function () { return new THREE.SphereGeometry(0.062, 12, 9); }), hairSolidMat);
      topKnot.scale.set(1.06, 0.88, 1.0);
      topKnot.position.set(0, 0.135, -0.025);
      headGroup.add(topKnot);
      const backSleek = new THREE.Mesh(
        getCachedGeo('halfBunBack', function () {
          return buildHairRibbonShell({
            rows: 7,
            cols: 12,
            startAngle: Math.PI * 0.46,
            endAngle: Math.PI * 1.54,
            topY: 0.095,
            botY: -0.29,
            topR: 0.105,
            botR: 0.132,
            zShiftBot: -0.035,
            waveAmp: 0.01,
          });
        }),
        hairCardMat
      );
      headGroup.add(backSleek);
    } else if (isUpdo) {
      const chignon = new THREE.Mesh(getCachedGeo('chignon', function () { return new THREE.SphereGeometry(0.072, 12, 9); }), hairSolidMat);
      chignon.scale.set(1.05, 0.9, 0.85);
      chignon.position.set(0, 0.068, -0.102);
      headGroup.add(chignon);

      const napeWisps = new THREE.Mesh(
        getCachedGeo('napeWisps', function () {
          return buildHairRibbonShell({
            rows: 5,
            cols: 10,
            startAngle: Math.PI * 0.55,
            endAngle: Math.PI * 1.45,
            topY: 0.06,
            botY: -0.12,
            topR: 0.106,
            botR: 0.095,
            zShiftBot: -0.01,
            waveAmp: 0.005,
          });
        }),
        hairCardMat
      );
      headGroup.add(napeWisps);
    } else if (isShort) {
      const shortBotY = isMaleFringe ? -0.065 : lookInfo.hairStyle === 'honey-curtain-shag' ? -0.20 : -0.15;
      const bobShell = new THREE.Mesh(
        getCachedGeo('bobShell|' + shortBotY.toFixed(2), function () {
          return buildHairRibbonShell({
            rows: 6,
            cols: 12,
            startAngle: Math.PI * 0.42,
            endAngle: Math.PI * 1.58,
            topY: 0.09,
            botY: shortBotY,
            topR: 0.106,
            botR: isMaleFringe ? 0.102 : 0.126,
            zShiftBot: isMaleFringe ? -0.005 : -0.015,
            waveAmp: isMaleFringe ? 0.004 : 0.01,
          });
        }),
        hairCardMat
      );
      headGroup.add(bobShell);
    } else {
      // Multi-layered flowing feathered silk hair-card cape draping down upper back
      const innerLayer = new THREE.Mesh(
        getCachedGeo('hairInner', function () {
          return buildHairRibbonShell({
            rows: 8,
            cols: 12,
            startAngle: Math.PI * 0.46,
            endAngle: Math.PI * 1.54,
            topY: 0.095,
            botY: -0.34,
            topR: 0.105,
            botR: 0.145,
            zShiftBot: -0.04,
            waveAmp: 0.016,
          });
        }),
        hairCardMat
      );
      headGroup.add(innerLayer);

      const outerLayer = new THREE.Mesh(
        getCachedGeo('hairOuter', function () {
          return buildHairRibbonShell({
            rows: 8,
            cols: 10,
            startAngle: Math.PI * 0.58,
            endAngle: Math.PI * 1.42,
            topY: 0.09,
            botY: -0.39,
            topR: 0.114,
            botR: 0.16,
            zShiftBot: -0.055,
            waveAmp: 0.022,
          });
        }),
        hairCardMat
      );
      headGroup.add(outerLayer);
    }

    // Headgear: Guards (Shako), Maids (Lace Cap), Chefs (Toque), Chauffeurs (Visor Cap), Nurses (Cross Cap), Royals (Tiara ONLY!)
    if (role === 'guard') {
      const shako = new THREE.Mesh(
        getCachedGeo('guardShako', function () { return new THREE.CylinderGeometry(0.1, 0.11, 0.21, 12); }),
        getCachedStdMat('shakoMat', { color: 0x1b1921, roughness: 0.75 })
      );
      shako.position.set(0, 0.17, 0);
      headGroup.add(shako);
      const plume = new THREE.Mesh(getCachedGeo('guardPlume', function () { return new THREE.ConeGeometry(0.03, 0.12, 6); }), goldMat);
      plume.position.set(0, 0.31, 0.025);
      headGroup.add(plume);
      swimHideMeshes.push(shako, plume);
    } else if (role === 'maid') {
      const cap = new THREE.Mesh(getCachedGeo('maidCap', function () { return new THREE.SphereGeometry(0.104, 12, 8); }), trimMat);
      cap.scale.set(1.04, 0.44, 0.92);
      cap.position.set(0, 0.118, -0.01);
      headGroup.add(cap);
      const frill = new THREE.Mesh(getCachedGeo('maidFrill', function () { return new THREE.TorusGeometry(0.088, 0.011, 5, 14); }), trimMat);
      frill.rotation.x = Math.PI * 0.48;
      frill.position.set(0, 0.118, -0.006);
      headGroup.add(frill);
      swimHideMeshes.push(cap, frill);
    } else if (role === 'chef') {
      const band = new THREE.Mesh(getCachedGeo('chefBand', function () { return new THREE.CylinderGeometry(0.095, 0.092, 0.085, 12); }), trimMat);
      band.position.set(0, 0.135, -0.005);
      headGroup.add(band);
      const puff = new THREE.Mesh(getCachedGeo('chefPuff', function () { return new THREE.SphereGeometry(0.115, 12, 8); }), trimMat);
      puff.scale.set(1.06, 0.78, 1.06);
      puff.position.set(0, 0.215, -0.008);
      headGroup.add(puff);
      swimHideMeshes.push(band, puff);
    } else if (role === 'chauffeur') {
      const navyCapMat = getCachedStdMat('chaufCap', { color: 0x1a2233, roughness: 0.45 });
      const capCrown = new THREE.Mesh(getCachedGeo('chCrown', function () { return new THREE.CylinderGeometry(0.106, 0.096, 0.075, 12); }), navyCapMat);
      capCrown.position.set(0, 0.128, -0.006);
      headGroup.add(capCrown);
      const capBand = new THREE.Mesh(getCachedGeo('chBand', function () { return new THREE.CylinderGeometry(0.098, 0.098, 0.018, 12); }), goldMat);
      capBand.position.set(0, 0.1, -0.006);
      headGroup.add(capBand);
      const visor = new THREE.Mesh(
        getCachedGeo('chVisor', function () { return new THREE.CylinderGeometry(0.095, 0.1, 0.014, 10, 1, false, -0.95, 1.9); }),
        getCachedStdMat('chVisorMat', { color: 0x101218, roughness: 0.2 })
      );
      visor.rotation.x = 0.28;
      visor.position.set(0, 0.088, 0.056);
      headGroup.add(visor);
      swimHideMeshes.push(capCrown, capBand, visor);
    } else if (role === 'surgeon' || role === 'anesthesiologist') {
      const capHex = role === 'surgeon' ? 0x2682a4 : 0x2c6e82;
      const capMat = getCachedStdMat('scrubCap|' + capHex, { color: capHex, roughness: 0.62 });
      const scrubCap = new THREE.Mesh(getCachedGeo('scrubCapG', function () { return new THREE.SphereGeometry(0.108, 12, 8); }), capMat);
      scrubCap.scale.set(1.06, 0.62, 1.08);
      scrubCap.position.set(0, 0.088, -0.005);
      headGroup.add(scrubCap);
      const maskMat = getCachedStdMat('medMaskMat', { color: 0xbde6f5, roughness: 0.72 });
      const mask = new THREE.Mesh(getCachedGeo('medMaskG', function () { return new THREE.BoxGeometry(0.112, 0.058, 0.036); }), maskMat);
      mask.position.set(0, -0.048, 0.095);
      headGroup.add(mask);
      swimHideMeshes.push(scrubCap, mask);
    } else if (role === 'nurse') {
      const nurseCap = new THREE.Mesh(getCachedGeo('nurseCapG', function () { return new THREE.BoxGeometry(0.16, 0.072, 0.085); }), trimMat);
      nurseCap.position.set(0, 0.132, -0.01);
      headGroup.add(nurseCap);
      const cV = new THREE.Mesh(getCachedGeo('nurseCV', function () { return new THREE.BoxGeometry(0.012, 0.036, 0.014); }), medicalRedMat);
      cV.position.set(0, 0.132, 0.034);
      headGroup.add(cV);
      const cH = new THREE.Mesh(getCachedGeo('nurseCH', function () { return new THREE.BoxGeometry(0.036, 0.012, 0.014); }), medicalRedMat);
      cH.position.set(0, 0.132, 0.034);
      headGroup.add(cH);
      swimHideMeshes.push(nurseCap, cV, cH);
    } else if (role === 'royal' && !isYouth && acc.crown && acc.crown !== 'none') {
      const tiaraGroup = new THREE.Group();
      tiaraGroup.position.set(0, 0.116, 0.012);
      const band = new THREE.Mesh(getCachedGeo('tiaraBand', function () { return new THREE.TorusGeometry(0.078, 0.008, 6, 16); }), jewelryGoldMat);
      band.rotation.x = Math.PI * 0.48;
      tiaraGroup.add(band);
      for (let i = -2; i <= 2; i++) {
        const ang = i * 0.32;
        const hPeak = i === 0 ? 0.058 : Math.abs(i) === 1 ? 0.038 : 0.024;
        const spire = new THREE.Mesh(getCachedGeo('tiaraSpire|' + hPeak, function () { return new THREE.ConeGeometry(0.009, hPeak, 5); }), jewelryGoldMat);
        spire.position.set(Math.sin(ang) * 0.074, hPeak * 0.5, Math.cos(ang) * 0.074);
        tiaraGroup.add(spire);
      }
      const gemMat = getCachedStdMat('tiaraGem|' + dressHex, { color: dressPrimary, roughness: 0.12, metalness: 0.25 });
      const gem = new THREE.Mesh(
        getCachedGeo('tiaraGemG', function () { return new THREE.OctahedronGeometry(0.014, 0); }),
        gemMat
      );
      gem.position.set(0, 0.034, 0.078);
      tiaraGroup.add(gem);
      headGroup.add(tiaraGroup);
    }

    // Active Player Plumbob
    let plumbob = null;
    if (opts.showPlumbob) {
      const pbMat = new THREE.MeshPhysicalMaterial({
        color: 0x3ad17a,
        emissive: 0x1e8f4e,
        emissiveIntensity: 0.42,
        roughness: 0.12,
        metalness: 0.22,
        clearcoat: 1.0,
      });
      const pbGeo = new THREE.OctahedronGeometry(0.095, 0);
      pbGeo.scale(0.75, 1.55, 0.75);
      plumbob = new THREE.Mesh(pbGeo, pbMat);
      plumbob.position.set(0, pelvisY + 1.24, 0);
      rig.add(plumbob);
    }

    // Pool Swimming Water Ripple Ring
    const swimRipple = new THREE.Mesh(
      getCachedGeo('swimRipple', function () { return new THREE.RingGeometry(0.28, 0.48, 16); }),
      _sharedMatCache['swimRippleMat'] || (_sharedMatCache['swimRippleMat'] = markShared(
        new THREE.MeshBasicMaterial({ color: 0xe6fbff, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false })
      ))
    );
    swimRipple.rotation.x = -Math.PI / 2;
    swimRipple.position.y = 0.22;
    swimRipple.visible = false;
    root.add(swimRipple);

    let inSwimwear = false;
    function setSwimwear(enabled) {
      const next = Boolean(enabled);
      if (inSwimwear === next) return;
      inSwimwear = next;
      for (let i = 0; i < swimHideMeshes.length; i++) {
        if (swimHideMeshes[i]) swimHideMeshes[i].visible = !next;
      }
      torsoMesh.material = next ? swimFabricMat : fabricMat;
      for (let i = 0; i < swimLegMeshes.length; i++) {
        const lm = swimLegMeshes[i];
        lm.mesh.material = next ? skinMat : lm.origMat;
      }
      for (let i = 0; i < swimArmMeshes.length; i++) {
        const am = swimArmMeshes[i];
        am.mesh.material = next ? skinMat : am.origMat;
      }
      for (let i = 0; i < swimFootMeshes.length; i++) {
        const fm = swimFootMeshes[i];
        fm.mesh.material = next ? skinMat : fm.origMat;
        fm.mesh.scale.set(next ? 0.95 : 1, next ? 0.34 : 1, next ? 0.9 : 1);
      }
    }

    return {
      root: root,
      rig: rig,
      leftLeg: leftLeg,
      rightLeg: rightLeg,
      leftKnee: leftKnee,
      rightKnee: rightKnee,
      leftArm: leftArm,
      rightArm: rightArm,
      bodyGroup: bodyGroup,
      headGroup: headGroup,
      leftLid: leftLid,
      rightLid: rightLid,
      swimRipple: swimRipple,
      skirtMesh: skirtMesh,
      heldProps: heldProps,
      contactShadow: contactShadow,
      plumbob: plumbob,
      baseLeg: pelvisY,
      ageGroup: ageGroup,
      ageScale: ageScale,
      setSwimwear: setSwimwear,
      isInSwimwear: function () { return inSwimwear; },
      dispose: function () {
        textures.forEach(function (t) {
          if (t && (!t.userData || !t.userData._sharedCache)) t.dispose();
        });
        root.traverse(function (obj) {
          if (obj.geometry && (!obj.geometry.userData || !obj.geometry.userData._sharedCache)) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) {
              obj.material.forEach(function (m) {
                if (m && (!m.userData || !m.userData._sharedCache)) m.dispose();
              });
            } else if (!obj.material.userData || !obj.material.userData._sharedCache) {
              obj.material.dispose();
            }
          }
        });
      },
    };
  }

  function buildRoyalHorseMesh(options) {
    const THREE = window.THREE;
    if (!THREE) return null;
    const opts = options || {};
    const coatHex = opts.coatHex || '#f5f1ea';
    const maneHex = opts.maneHex || '#d8d2c6';
    const blanketHex = opts.blanketHex || '#911d2c';

    const root = new THREE.Group();
    const coatMat = new THREE.MeshStandardMaterial({ color: coatHex, roughness: 0.52, metalness: 0.05 });
    const maneMat = new THREE.MeshStandardMaterial({ color: maneHex, roughness: 0.65 });
    const hoofMat = new THREE.MeshStandardMaterial({ color: 0x1c181a, roughness: 0.4 });
    const saddleMat = new THREE.MeshStandardMaterial({ color: 0x4b2a19, roughness: 0.45 });
    const blanketMat = new THREE.MeshStandardMaterial({ color: blanketHex, roughness: 0.55 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd9b04e, roughness: 0.22, metalness: 0.85 });

    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.95, 16),
      new THREE.MeshBasicMaterial({ color: 0x1e1318, transparent: true, opacity: 0.28, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.03;
    root.add(shadow);

    const barrelPts = [
      new THREE.Vector2(0.01, -0.82),
      new THREE.Vector2(0.36, -0.58),
      new THREE.Vector2(0.34, 0),
      new THREE.Vector2(0.38, 0.55),
      new THREE.Vector2(0.01, 0.82),
    ];
    const barrel = new THREE.Mesh(new THREE.LatheGeometry(barrelPts, 16), coatMat);
    barrel.rotation.x = Math.PI / 2;
    barrel.scale.set(0.84, 1, 1.05);
    barrel.position.set(0, 1.15, 0);
    barrel.castShadow = true;
    root.add(barrel);

    const blanket = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.37, 0.65, 16, 1, false, -1.2, 2.4), blanketMat);
    blanket.rotation.z = Math.PI / 2;
    blanket.rotation.y = Math.PI / 2;
    blanket.position.set(0, 1.18, -0.02);
    root.add(blanket);

    const saddle = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 8), saddleMat);
    saddle.scale.set(1.05, 0.45, 1.3);
    saddle.position.set(0, 1.48, -0.02);
    root.add(saddle);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.28, 0.68);
    root.add(headGroup);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.24, 0.78, 12), coatMat);
    neck.position.set(0, 0.34, 0.18);
    neck.rotation.x = 0.52;
    neck.castShadow = true;
    headGroup.add(neck);

    const maneCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.08, -0.04),
      new THREE.Vector3(0, 0.42, 0.14),
      new THREE.Vector3(0, 0.72, 0.32),
    ]);
    const mane = new THREE.Mesh(new THREE.TubeGeometry(maneCurve, 10, 0.065, 8, false), maneMat);
    headGroup.add(mane);

    const headPts = [
      new THREE.Vector2(0.06, -0.26),
      new THREE.Vector2(0.11, 0.0),
      new THREE.Vector2(0.13, 0.24),
    ];
    const head = new THREE.Mesh(new THREE.LatheGeometry(headPts, 12), coatMat);
    head.position.set(0, 0.64, 0.44);
    head.rotation.x = -Math.PI * 0.35;
    head.castShadow = true;
    headGroup.add(head);

    [-1, 1].forEach(function (side) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.14, 6), coatMat);
      ear.position.set(side * 0.075, 0.82, 0.32);
      headGroup.add(ear);
    });

    const tailCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.25, -0.82),
      new THREE.Vector3(0, 0.95, -1.04),
      new THREE.Vector3(0, 0.52, -1.1),
    ]);
    const tail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 10, 0.075, 8, false), maneMat);
    root.add(tail);

    const legs = [];
    [
      [-0.19, 0.56],
      [0.19, 0.56],
      [-0.19, -0.56],
      [0.19, -0.56],
    ].forEach(function (pt) {
      const legPivot = new THREE.Group();
      legPivot.position.set(pt[0], 0.98, pt[1]);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.048, 0.92, 10), coatMat);
      leg.position.y = -0.46;
      leg.castShadow = true;
      legPivot.add(leg);
      const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.064, 0.08, 10), hoofMat);
      hoof.position.y = -0.94;
      legPivot.add(hoof);
      root.add(legPivot);
      legs.push(legPivot);
    });

    return {
      root: root,
      legs: legs,
      headGroup: headGroup,
      tail: tail,
      goldMat: goldMat,
      dispose: function () {
        root.traverse(function (obj) {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) obj.material.dispose();
        });
      },
    };
  }

  function createPlayerController(scene, worldApi, character, initialWorldState) {
    const THREE = window.THREE;
    if (!THREE) return null;

    const actor = buildRoyalCharacterMesh(character, {
      name: 'player-princess',
      showPlumbob: true,
    });

    const startPos = (initialWorldState && initialWorldState.playerPos) || { x: 2.8, y: 0, z: 18 };
    const sx = typeof startPos.x === 'number' ? startPos.x : 2.8;
    const sz = typeof startPos.z === 'number' ? startPos.z : 18;
    let sy = worldApi.groundHeightAt(sx, sz, typeof startPos.y === 'number' ? startPos.y : 0);
    if (sz >= 59.2 && worldApi.isInPool && worldApi.isInPool({ x: sx, y: 0, z: sz })) {
      sy = -0.35;
    }
    actor.root.position.set(sx, sy, sz);
    actor.root.rotation.y =
      typeof (initialWorldState && initialWorldState.playerYaw) === 'number'
        ? initialWorldState.playerYaw
        : Math.PI;
    scene.add(actor.root);

    const keys = {};
    const joyVec = { x: 0, y: 0, active: false };
    let walkPhase = 0;
    let speedMag = 0;
    let lastManualInputMs = performance.now();
    const autonomySteer = { active: false, x: 0, z: 0 };

    function markManualInput() {
      lastManualInputMs = performance.now();
      autonomySteer.active = false;
    }
    function getIdleDurationSec() {
      return Math.max(0, (performance.now() - lastManualInputMs) * 0.001);
    }
    function setAutonomySteer(wx, wz, active) {
      autonomySteer.active = Boolean(active);
      autonomySteer.x = Number(wx) || 0;
      autonomySteer.z = Number(wz) || 0;
    }

    function onKeyDown(ev) {
      keys[ev.code] = true;
      if (ev && !ev.repeat) markManualInput();
    }
    function onKeyUp(ev) {
      keys[ev.code] = false;
    }
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    function setJoystick(nx, ny, isActive) {
      joyVec.x = THREE.MathUtils.clamp(nx || 0, -1, 1);
      joyVec.y = THREE.MathUtils.clamp(ny || 0, -1, 1);
      joyVec.active = Boolean(isActive);
      if (isActive) markManualInput();
    }

    const _moveDir = new THREE.Vector3();
    const _seatOff = new THREE.Vector3();
    const _colOpts = { prevX: 0, prevZ: 0 };
    const _drivePoseOpts = { steer: 0, rigOffsetY: 0 };
    const _swimPoseOpts = { rigOffsetY: 0 };
    let currentActivity = null; // { pose, x, y, z, yaw, floorY, rigOffsetY, onCancel }
    let transport = null; // { kind: 'car'|'horse'|'boat', entity, speed, steer, ... }
    let inWater = false;
    let swimwearPreferred = false;
    let swimPhase = 0;
    let swimMode = 'swim'; // 'swim' | 'snorkel' | 'dive'
    let swimStyle = 'freestyle'; // 'freestyle' | 'backstroke' | 'butterfly'
    let transportListener = null;
    let movementLocked = false;

    function syncSwimwearState(pos, nowInWater) {
      if (nowInWater) {
        swimwearPreferred = true;
      } else {
        const onBoat = Boolean(transport && transport.kind === 'boat');
        const nearWater = Boolean(onBoat || (worldApi && typeof worldApi.isNearWaterZone === 'function' && worldApi.isNearWaterZone(pos)));
        if (!nearWater) swimwearPreferred = false;
      }
      const wantSwim = Boolean(nowInWater || swimwearPreferred);
      if (typeof actor.setSwimwear === 'function') actor.setSwimwear(wantSwim);
      return wantSwim;
    }

    function setSwimwearPreferred(enabled) {
      swimwearPreferred = Boolean(enabled);
      const want = Boolean(inWater || swimwearPreferred);
      if (typeof actor.setSwimwear === 'function') actor.setSwimwear(want);
      return want;
    }

    function setMovementLocked(locked) {
      movementLocked = Boolean(locked);
      if (movementLocked) speedMag = 0;
    }

    function notifyTransport(eventInfo) {
      if (typeof transportListener === 'function') {
        transportListener(transport, eventInfo || null);
      }
    }

    function setTransportListener(fn) {
      transportListener = fn;
    }

    function updateLivingSkin(act, elapsedSec, needsObj, isSwim, spd, isSleep) {
      const t = elapsedSec || 0;
      if (act.leftLid && act.rightLid) {
        if (isSleep) {
          act.leftLid.visible = true;
          act.rightLid.visible = true;
          act.leftLid.scale.set(1.18, 0.96, 0.52);
          act.rightLid.scale.set(1.18, 0.96, 0.52);
        } else {
          const cycle = (t * 0.28 + (act.root.id || 0) * 0.37) % 1;
          const blink = cycle > 0.945 ? Math.sin(((cycle - 0.945) / 0.055) * Math.PI) : 0;
          const openBlink = blink > 0.06;
          act.leftLid.visible = openBlink;
          act.rightLid.visible = openBlink;
          if (openBlink) {
            const sy = 0.14 + blink * 0.72;
            act.leftLid.scale.set(1.15, sy, 0.45);
            act.rightLid.scale.set(1.15, sy, 0.45);
          }
        }
      }
      if (act.swimRipple) {
        act.swimRipple.visible = Boolean(isSwim);
        if (isSwim) {
          const pulse = 0.85 + Math.sin(t * 4.5) * 0.18 + Math.min(0.35, (spd || 0) * 0.08);
          act.swimRipple.scale.set(pulse, pulse, 1);
          act.swimRipple.material.opacity = 0.55 + Math.sin(t * 4.5) * 0.2;
        }
      }
      if (act.plumbob && act.plumbob.material && needsObj) {
        const minNeed = Math.min(
          needsObj.energy ?? 100,
          needsObj.hunger ?? 100,
          needsObj.hygiene ?? 100,
          needsObj.fun ?? 100,
          needsObj.composure ?? 100
        );
        if (minNeed < 25) {
          act.plumbob.material.color.setHex(0xeb5a5a);
          act.plumbob.material.emissive.setHex(0x8c2222);
        } else if (minNeed < 50) {
          act.plumbob.material.color.setHex(0xe8bf48);
          act.plumbob.material.emissive.setHex(0x8e6a15);
        } else {
          act.plumbob.material.color.setHex(0x3ad17a);
          act.plumbob.material.emissive.setHex(0x1e8f4e);
        }
      }
    }

    function setActivityPose(spec) {
      if (transport) exitTransport();
      if (!spec) {
        clearActivityPose();
        return;
      }
      currentActivity = Object.assign({}, spec);
      speedMag = 0;
      if (typeof spec.x === 'number' && typeof spec.z === 'number') {
        const yPos = typeof spec.y === 'number' ? spec.y : worldApi.groundHeightAt(spec.x, spec.z, actor.root.position.y);
        actor.root.position.set(spec.x, yPos, spec.z);
      }
      if (typeof spec.yaw === 'number') {
        actor.root.rotation.y = spec.yaw;
      }
    }

    function clearActivityPose(restoreStandPos) {
      if (!currentActivity) return;
      const prev = currentActivity;
      currentActivity = null;
      if (restoreStandPos !== false) {
        const floorRef = typeof prev.floorY === 'number' ? prev.floorY : actor.root.position.y;
        const rawX = typeof prev.exitX === 'number' ? prev.exitX : actor.root.position.x;
        const rawZ = typeof prev.exitZ === 'number' ? prev.exitZ : actor.root.position.z;
        const safe = worldApi.resolveCollision ? worldApi.resolveCollision(rawX, rawZ, 0.48, floorRef) : { x: rawX, z: rawZ };
        const sy = worldApi.groundHeightAt(safe.x, safe.z, floorRef);
        actor.root.position.set(safe.x, sy, safe.z);
        if (typeof prev.exitYaw === 'number') {
          actor.root.rotation.y = prev.exitYaw;
        }
      }
      if (actor.contactShadow) {
        actor.contactShadow.visible = true;
      }
    }

    function getActivity() {
      return currentActivity;
    }

    function enterCar(carDef, carOpts) {
      if (!carDef || !carDef.group) return;
      if (currentActivity) clearActivityPose(false);
      const sameCar = Boolean(transport && transport.kind === 'car' && transport.entity && transport.entity.id === carDef.id);
      const keepPassengers = carOpts && Array.isArray(carOpts.passengers) ? carOpts.passengers.slice() : (sameCar && Array.isArray(transport.passengers) ? transport.passengers.slice() : []);
      if (transport) exitTransport({ switchingToKind: 'car', switchingToId: carDef.id });
      const cd = carDef.group.userData && carDef.group.userData.carDoors;
      if (cd) {
        cd.doorBurstTimer = 1.25;
        cd.manualOpen = false;
      }
      transport = {
        kind: 'car',
        entity: carDef,
        speed: 0,
        steer: 0,
        wheelAngle: 0,
        passengers: keepPassengers,
        chauffeur: (carOpts && carOpts.chauffeur) || null,
        chauffeurRoute: (carOpts && carOpts.chauffeurRoute) || null,
      };
      inWater = false;
      speedMag = 0;
      notifyTransport({ action: 'enter', kind: 'car', entity: carDef, sameEntity: sameCar });
    }

    function setChauffeurRide(carDef, chauffeurNpc, waypoints, destTitle, onArrive) {
      if (!carDef || !carDef.group) return false;
      const existingPass = transport && transport.kind === 'car' && Array.isArray(transport.passengers)
        ? transport.passengers.filter(function (p) { return p && (!chauffeurNpc || p.id !== chauffeurNpc.id); })
        : [];
      if (existingPass.length > 2) existingPass.length = 2;
      if (existingPass[0]) existingPass[0].seatKey = 'rearRight';
      if (existingPass[1]) existingPass[1].seatKey = 'rearLeft';
      enterCar(carDef, {
        passengers: existingPass,
        chauffeur: chauffeurNpc || null,
        chauffeurRoute: {
          active: true,
          waypoints: Array.isArray(waypoints) ? waypoints.slice() : [],
          idx: 0,
          destTitle: destTitle || 'Destination',
          onArrive: onArrive || null,
        },
      });
      return true;
    }

    function addPassenger(passengerDef) {
      if (!transport || transport.kind !== 'car' || !passengerDef) return false;
      if (!Array.isArray(transport.passengers)) transport.passengers = [];
      const existing = transport.passengers.find(function (p) { return p.id === passengerDef.id; });
      if (existing) return true;
      const usedSeats = {};
      if (transport.chauffeur) {
        usedSeats.driver = true;
        usedSeats.frontPass = true;
      } else {
        usedSeats.driver = true;
      }
      for (let i = 0; i < transport.passengers.length; i++) {
        usedSeats[transport.passengers[i].seatKey] = true;
      }
      const seatOrder = transport.chauffeur
        ? [
            'rearRight', 'rearLeft',
            'convoy1_frontPass', 'convoy1_rearRight', 'convoy1_rearLeft', 'convoy1_driver',
            'convoy2_frontPass', 'convoy2_rearRight', 'convoy2_rearLeft', 'convoy2_driver',
            'convoy3_frontPass', 'convoy3_rearRight', 'convoy3_rearLeft', 'convoy3_driver',
          ]
        : [
            'frontPass', 'rearRight', 'rearLeft',
            'convoy1_frontPass', 'convoy1_rearRight', 'convoy1_rearLeft', 'convoy1_driver',
            'convoy2_frontPass', 'convoy2_rearRight', 'convoy2_rearLeft', 'convoy2_driver',
            'convoy3_frontPass', 'convoy3_rearRight', 'convoy3_rearLeft', 'convoy3_driver',
          ];
      let chosenSeat = null;
      for (let i = 0; i < seatOrder.length; i++) {
        if (!usedSeats[seatOrder[i]]) {
          chosenSeat = seatOrder[i];
          break;
        }
      }
      if (!chosenSeat) return false;
      transport.passengers.push({
        id: passengerDef.id,
        name: passengerDef.name,
        actor: passengerDef.actor,
        seatKey: chosenSeat,
        npcRef: passengerDef,
      });
      const cd = transport.entity && transport.entity.group && transport.entity.group.userData && transport.entity.group.userData.carDoors;
      if (cd) cd.doorBurstTimer = 1.25;
      notifyTransport();
      return true;
    }

    function removePassenger(id) {
      if (!transport || transport.kind !== 'car' || !Array.isArray(transport.passengers)) return false;
      const idx = transport.passengers.findIndex(function (p) { return p.id === id; });
      if (idx === -1) return false;
      transport.passengers.splice(idx, 1);
      notifyTransport();
      return true;
    }

    function getPassengers() {
      return transport && transport.kind === 'car' && Array.isArray(transport.passengers)
        ? transport.passengers
        : [];
    }

    function clearPassengers() {
      if (!transport || transport.kind !== 'car') return;
      transport.passengers = [];
      notifyTransport();
    }

    function toggleCarDoors(carDef) {
      const target = carDef || (transport && transport.kind === 'car' ? transport.entity : null);
      if (!target || !target.group || !target.group.userData || !target.group.userData.carDoors) return false;
      const cd = target.group.userData.carDoors;
      cd.manualOpen = !cd.manualOpen;
      cd.doorBurstTimer = cd.manualOpen ? 0 : 0;
      return cd.manualOpen;
    }

    function enterBoat(boatDef, boatOpts) {
      if (!boatDef || !boatDef.group) return;
      if (currentActivity) clearActivityPose(false);
      const sameBoat = Boolean(transport && transport.kind === 'boat' && transport.entity && transport.entity.id === boatDef.id);
      const keepPassengers = boatOpts && Array.isArray(boatOpts.passengers)
        ? boatOpts.passengers.slice()
        : (sameBoat && Array.isArray(transport.passengers) ? transport.passengers.slice() : []);
      if (transport) exitTransport({ switchingToKind: 'boat', switchingToId: boatDef.id });
      transport = {
        kind: 'boat',
        entity: boatDef,
        speed: 0,
        steer: 0,
        rowPhase: 0,
        reverseGear: false,
        passengers: keepPassengers,
        captain: (boatOpts && boatOpts.captain) || null,
        captainRoute: (boatOpts && boatOpts.captainRoute) || null,
      };
      inWater = false;
      swimMode = 'swim';
      speedMag = 0;
      syncSwimwearState(boatDef.group.position, false);
      notifyTransport({ action: 'enter', kind: 'boat', entity: boatDef, sameEntity: sameBoat });
    }

    function setYachtCaptainCruise(boatDef, captainNpc, waypoints, destTitle, onArrive) {
      if (!boatDef || !boatDef.group) return false;
      const existingPass = transport && transport.kind === 'boat' && Array.isArray(transport.passengers)
        ? transport.passengers.filter(function (p) { return p && (!captainNpc || p.id !== captainNpc.id); })
        : [];
      enterBoat(boatDef, {
        passengers: existingPass,
        captain: captainNpc || null,
        captainRoute: {
          active: true,
          waypoints: Array.isArray(waypoints) ? waypoints.slice() : [],
          idx: 0,
          destTitle: destTitle || 'Horizon Bay',
          onArrive: onArrive || null,
        },
      });
      return true;
    }

    function takeBoatControl() {
      if (!transport || transport.kind !== 'boat') return false;
      if (transport.captainRoute) transport.captainRoute.active = false;
      transport.captain = null;
      notifyTransport();
      return true;
    }

    function setBoatReverse(on) {
      if (!transport || transport.kind !== 'boat') return false;
      transport.reverseGear = typeof on === 'boolean' ? on : !transport.reverseGear;
      notifyTransport();
      return transport.reverseGear;
    }

    function addBoatPassenger(passengerDef) {
      if (!transport || transport.kind !== 'boat' || !passengerDef) return false;
      if (!Array.isArray(transport.passengers)) transport.passengers = [];
      if (transport.passengers.some(function (p) { return p.id === passengerDef.id; })) return true;
      const isYacht = Boolean(transport.entity && transport.entity.isYacht);
      const seatOrder = isYacht
        ? [
            'sunbedL', 'sunbedR', 'alfrescoL1', 'alfrescoR1', 'alfrescoL2', 'alfrescoR2',
            'salon1', 'salon2', 'salon3', 'bar1', 'bar2', 'bar3',
            'banquet1', 'banquet2', 'banquet3', 'banquet4', 'upperSun1', 'upperSun2',
          ]
        : ['stern', 'bow'];
      const usedSeats = {};
      if (transport.captain) {
        usedSeats.captain = true;
      }
      for (let i = 0; i < transport.passengers.length; i++) {
        usedSeats[transport.passengers[i].seatKey] = true;
      }
      let chosenSeat = null;
      for (let i = 0; i < seatOrder.length; i++) {
        if (!usedSeats[seatOrder[i]]) {
          chosenSeat = seatOrder[i];
          break;
        }
      }
      if (!chosenSeat) return false;
      transport.passengers.push({
        id: passengerDef.id,
        name: passengerDef.name,
        actor: passengerDef.actor,
        seatKey: chosenSeat,
        npcRef: passengerDef,
      });
      notifyTransport();
      return true;
    }

    function removeBoatPassenger(id) {
      if (!transport || transport.kind !== 'boat' || !Array.isArray(transport.passengers)) return false;
      const idx = transport.passengers.findIndex(function (p) { return p.id === id; });
      if (idx === -1) return false;
      transport.passengers.splice(idx, 1);
      notifyTransport();
      return true;
    }

    function getBoatPassengers() {
      return transport && transport.kind === 'boat' && Array.isArray(transport.passengers)
        ? transport.passengers
        : [];
    }

    function enterJet(jetDef) {
      if (!jetDef || !jetDef.group) return;
      if (currentActivity) clearActivityPose(false);
      if (transport) exitTransport({ switchingToKind: 'jet' });
      transport = {
        kind: 'jet',
        entity: jetDef,
        speed: 0,
        vSpeed: 0,
        steer: 0,
        roll: 0,
        pitch: 0,
        fanRot: 0,
        airborne: false,
        verticalHold: 0,
        passengers: [],
        captain: null,
        captainRoute: null,
      };
      inWater = false;
      speedMag = 0;
      if (actor.contactShadow) actor.contactShadow.visible = false;
      notifyTransport({ action: 'enter', transport: transport });
    }

    function setJetVertical(dir) {
      if (!transport || transport.kind !== 'jet') return 0;
      transport.verticalHold = dir > 0 ? 1 : (dir < 0 ? -1 : 0);
      if (transport.verticalHold !== 0 && transport.captainRoute && transport.captainRoute.active) {
        transport.captainRoute.active = false;
        transport.captain = null;
      }
      notifyTransport();
      return transport.verticalHold;
    }

    function setJetCaptainFlight(jetDef, captainActor, waypoints, destTitle, onArrive) {
      if (!jetDef || !jetDef.group) return;
      if (!transport || transport.kind !== 'jet' || transport.entity !== jetDef) {
        enterJet(jetDef);
      }
      transport.verticalHold = 0;
      transport.captain = captainActor || null;
      transport.captainRoute = {
        active: true,
        waypoints: Array.isArray(waypoints) ? waypoints : [],
        idx: 0,
        destTitle: destTitle || 'Scenic Tour',
        onArrive: onArrive || null,
      };
      notifyTransport();
    }

    function takeJetControl() {
      if (!transport || transport.kind !== 'jet') return false;
      if (transport.captainRoute) transport.captainRoute.active = false;
      transport.captain = null;
      transport.verticalHold = 0;
      notifyTransport();
      return true;
    }

    function addJetPassenger(guest) {
      if (!transport || transport.kind !== 'jet' || !guest) return false;
      if (!Array.isArray(transport.passengers)) transport.passengers = [];
      for (let i = 0; i < transport.passengers.length; i++) {
        if (transport.passengers[i].id === guest.id) return true;
      }
      const seatOrder = [
        'vip2', 'vip3', 'vip4', 'vip5', 'vip6', 'vip7', 'vip8',
        'vip9', 'vip10', 'vip11', 'vip12', 'vip13', 'vip14', 'vip1',
      ];
      if (transport.passengers.length >= seatOrder.length) return false;
      const used = {};
      for (let j = 0; j < transport.passengers.length; j++) used[transport.passengers[j].seatKey] = true;
      let chosenSeat = seatOrder[transport.passengers.length];
      for (let k = 0; k < seatOrder.length; k++) {
        if (!used[seatOrder[k]]) {
          chosenSeat = seatOrder[k];
          break;
        }
      }
      transport.passengers.push({
        id: guest.id,
        name: guest.name || 'VIP Guest',
        actor: guest.actor || null,
        npcRef: guest.npcRef || null,
        seatKey: chosenSeat,
      });
      if (guest.actor && guest.actor.contactShadow) guest.actor.contactShadow.visible = false;
      notifyTransport();
      return true;
    }

    function removeJetPassenger(guestId) {
      if (!transport || transport.kind !== 'jet' || !Array.isArray(transport.passengers)) return false;
      for (let i = 0; i < transport.passengers.length; i++) {
        if (transport.passengers[i].id === guestId) {
          const rm = transport.passengers.splice(i, 1)[0];
          if (rm && rm.actor && rm.actor.contactShadow) rm.actor.contactShadow.visible = true;
          notifyTransport();
          return true;
        }
      }
      return false;
    }

    function getJetPassengers() {
      return transport && transport.kind === 'jet' && Array.isArray(transport.passengers)
        ? transport.passengers
        : [];
    }

    function mountHorse(horseDef) {
      if (!horseDef || !horseDef.group) return;
      if (currentActivity) clearActivityPose(false);
      if (transport) exitTransport();
      transport = {
        kind: 'horse',
        entity: horseDef,
        speed: 0,
        steer: 0,
        gallopPhase: 0,
        boost: false,
      };
      inWater = false;
      speedMag = 0;
      notifyTransport();
    }

    function resolveNearestBoatDock(gx, gz) {
      const docks = [
        { name: 'Royal Riviera Marina', x: -13.5, z: 65.5, y: 0.26, yaw: Math.PI, axis: 'z' },
        { name: 'Riviera Yacht Pier', x: 0.0, z: 75.5, y: 0.26, yaw: Math.PI * 0.5, axis: 'z' },
        { name: 'Île d’Or Private Island Dock', x: 62.0, z: 152.5, y: 0.37, yaw: 0, axis: 'z' },
        { name: 'Sapphire Lighthouse Pier', x: -62.5, z: 145.0, y: 0.37, yaw: -Math.PI * 0.5, axis: 'x' },
        { name: 'Cove d’Azur Coral Pier', x: 122.0, z: 64.5, y: 0.27, yaw: Math.PI, axis: 'z' },
        { name: 'Paloma Beach Club Shore', x: -35.0, z: 57.6, y: 0.21, yaw: Math.PI, axis: 'shore' },
      ];
      let best = { name: 'Riviera Sandy Beach', x: THREE.MathUtils.clamp(gx, -162, 162), z: 57.6, y: 0.03, yaw: Math.PI, axis: 'shore' };
      let bestDist = Math.hypot(gx - best.x, gz - best.z);
      for (let i = 0; i < docks.length; i++) {
        const d = Math.hypot(gx - docks[i].x, gz - docks[i].z);
        if (d < bestDist + 6.0 && d < 28.0) {
          bestDist = d;
          best = docks[i];
        }
      }
      return best;
    }

    function walkOnYachtDeck(optionalPassengers) {
      const sy = worldApi && worldApi.superyacht;
      if (!sy || typeof sy.localToWorld !== 'function') return false;
      const deckYaw = sy.group && sy.group.rotation ? (sy.group.rotation.y || 0) : 0;
      const aftPt = sy.localToWorld(0, 1.94, -6.5);
      inWater = false;
      swimMode = 'swim';
      if (currentActivity) clearActivityPose(false);
      actor.root.position.set(aftPt.x, aftPt.y, aftPt.z);
      actor.root.rotation.y = deckYaw;
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const deckSlots = [
        [-2.4, 1.94, -7.2], [2.4, 1.94, -7.2], [-2.4, 1.94, -5.6], [2.4, 1.94, -5.6],
        [2.2, 1.98, -2.1], [-1.7, 1.98, 1.8], [1.7, 1.98, 1.8], [-1.6, 1.98, 5.2],
        [1.6, 1.98, 5.2], [-1.5, 2.02, 14.8], [1.5, 2.02, 14.8], [-2.5, 1.44, -12.5],
        [2.5, 1.44, -12.5], [-2.0, 4.77, -6.8], [2.0, 4.77, -6.8], [0.0, 2.16, 9.2],
      ];
      if (Array.isArray(optionalPassengers)) {
        for (let pi = 0; pi < optionalPassengers.length; pi++) {
          const ps = optionalPassengers[pi];
          if (ps && ps.actor && ps.actor.root) {
            const ds = deckSlots[pi % deckSlots.length];
            const dp = sy.localToWorld(ds[0], ds[1], ds[2]);
            ps.actor.root.position.set(dp.x, dp.y, dp.z);
            ps.actor.root.rotation.y = deckYaw;
            if (ps.actor.contactShadow) ps.actor.contactShadow.visible = true;
          }
        }
      }
      return true;
    }

    function exitTransport(exitOpts) {
      if (!transport) return;
      const ent = transport.entity;
      const wasKind = transport.kind;
      const oldPassengers = Array.isArray(transport.passengers) ? transport.passengers.slice() : [];
      const oldChauffeur = transport.chauffeur || null;
      const oldCaptain = transport.captain || null;
      transport = null;
      speedMag = 0;
      if (wasKind === 'car' && ent && ent.group && ent.group.userData && ent.group.userData.carDoors) {
        ent.group.userData.carDoors.manualOpen = false;
        ent.group.userData.carDoors.doorBurstTimer = 1.45;
      }
      const grpPos = ent && ent.group ? ent.group.position : actor.root.position;
      const yaw = ent && ent.group ? ent.group.rotation.y : actor.root.rotation.y;
      if (wasKind === 'boat') {
        if (ent && ent.spot && !ent.isYacht) {
          ent.spot.x = grpPos.x;
          ent.spot.z = grpPos.z;
          ent.spot.y = 0.2;
        }
        const ontoYachtDeck = Boolean(
          ent && ent.isYacht && (
            (exitOpts && exitOpts.ontoDeck) ||
            (Math.hypot(grpPos.x - 24.5, grpPos.z - 76.0) > 14.0 && !(exitOpts && exitOpts.forceShore))
          )
        );
        if (ontoYachtDeck && walkOnYachtDeck(oldPassengers)) {
          if (oldCaptain && oldCaptain.mesh && oldCaptain.mesh.root && worldApi.superyacht) {
            const cp = worldApi.superyacht.localToWorld(0, 4.77, 0.18);
            oldCaptain.mesh.root.position.set(cp.x, cp.y, cp.z);
            if (oldCaptain.mesh.contactShadow) oldCaptain.mesh.contactShadow.visible = true;
          }
          notifyTransport({
            action: 'exit',
            wasKind: wasKind,
            ontoDeck: true,
            entity: ent,
            passengers: oldPassengers,
            chauffeur: oldChauffeur,
            captain: oldCaptain,
            switchingToKind: exitOpts && exitOpts.switchingToKind,
          });
          return;
        }
        const dockPt = resolveNearestBoatDock(grpPos.x, grpPos.z);
        const by = worldApi.groundHeightAt(dockPt.x, dockPt.z, dockPt.y + 0.2);
        actor.root.position.set(dockPt.x, by, dockPt.z);
        actor.root.rotation.y = dockPt.yaw;
        for (let pi = 0; pi < oldPassengers.length; pi++) {
          const ps = oldPassengers[pi];
          if (ps && ps.actor && ps.actor.root) {
            let ox = dockPt.x;
            let oz = dockPt.z;
            if (dockPt.axis === 'z') {
              ox = dockPt.x + (pi % 2 === 0 ? 0.55 : -0.55);
              oz = dockPt.z - 0.95 - Math.floor(pi / 2) * 0.95;
            } else if (dockPt.axis === 'x') {
              ox = dockPt.x - 0.95 - Math.floor(pi / 2) * 0.95;
              oz = dockPt.z + (pi % 2 === 0 ? 0.55 : -0.55);
            } else {
              ox = dockPt.x + ((pi % 2 === 0 ? 1 : -1) * (1.1 + Math.floor(pi / 2) * 0.9));
              oz = dockPt.z - 0.8 - pi * 0.45;
            }
            ps.actor.root.position.set(ox, worldApi.groundHeightAt(ox, oz, dockPt.y + 0.2), oz);
            if (ps.actor.contactShadow) ps.actor.contactShadow.visible = true;
          }
        }
        if (oldCaptain && oldCaptain.mesh && oldCaptain.mesh.root) {
          const cx = dockPt.axis === 'z' ? dockPt.x - 0.65 : dockPt.x - 1.35;
          const cz = dockPt.axis === 'z' ? dockPt.z - 1.45 : dockPt.z;
          oldCaptain.mesh.root.position.set(cx, worldApi.groundHeightAt(cx, cz, dockPt.y + 0.2), cz);
          if (oldCaptain.mesh.contactShadow) oldCaptain.mesh.contactShadow.visible = true;
        }
        if (ent && ent.group && ent.group.userData) {
          if (ent.group.userData.oarL) ent.group.userData.oarL.rotation.set(0, 0, 0);
          if (ent.group.userData.oarR) ent.group.userData.oarR.rotation.set(0, 0, 0);
        }
        if (actor.contactShadow) actor.contactShadow.visible = true;
        notifyTransport({
          action: 'exit',
          wasKind: wasKind,
          entity: ent,
          passengers: oldPassengers,
          chauffeur: oldChauffeur,
          captain: oldCaptain,
          switchingToKind: exitOpts && exitOpts.switchingToKind,
        });
        return;
      }
      if (wasKind === 'jet') {
        const homeX = ent && typeof ent.homeX === 'number' ? ent.homeX : 278.0;
        const homeY = ent && typeof ent.homeY === 'number' ? ent.homeY : 0.04;
        const homeZ = ent && typeof ent.homeZ === 'number' ? ent.homeZ : 34.0;
        const homeYaw = ent && typeof ent.homeYaw === 'number' ? ent.homeYaw : Math.PI;
        if (ent && ent.group) {
          ent.group.position.set(homeX, homeY, homeZ);
          ent.group.rotation.set(0, homeYaw, 0);
          if (ent.group.userData) {
            if (ent.group.userData.airstair) ent.group.userData.airstair.visible = true;
            if (ent.group.userData.landingGear) ent.group.userData.landingGear.visible = true;
          }
          ent.x = homeX;
          ent.y = homeY;
          ent.z = homeZ;
          ent.yaw = homeYaw;
        }
        if (ent && ent.spot) {
          ent.spot.x = homeX;
          ent.spot.y = homeY;
          ent.spot.z = homeZ;
        }
        const disembarkX = 274.6;
        const disembarkZ = 29.0;
        actor.root.position.set(disembarkX, worldApi.groundHeightAt(disembarkX, disembarkZ, 0.2), disembarkZ);
        actor.root.rotation.set(0, -Math.PI * 0.5, 0);
        for (let pi = 0; pi < oldPassengers.length; pi++) {
          const ps = oldPassengers[pi];
          if (ps && ps.actor && ps.actor.root) {
            const ox = disembarkX - 0.85 - Math.floor(pi / 2) * 0.85;
            const oz = disembarkZ + (pi % 2 === 0 ? -1.1 : 1.1);
            ps.actor.root.position.set(ox, worldApi.groundHeightAt(ox, oz, 0.2), oz);
            ps.actor.root.rotation.set(0, -Math.PI * 0.5, 0);
            if (ps.actor.contactShadow) ps.actor.contactShadow.visible = true;
          }
        }
        if (oldCaptain && oldCaptain.mesh && oldCaptain.mesh.root) {
          oldCaptain.mesh.root.position.set(274.2, worldApi.groundHeightAt(274.2, 30.2, 0.2), 30.2);
          if (oldCaptain.mesh.contactShadow) oldCaptain.mesh.contactShadow.visible = true;
        }
        if (actor.contactShadow) actor.contactShadow.visible = true;
        notifyTransport({
          action: 'exit',
          wasKind: wasKind,
          entity: ent,
          passengers: oldPassengers,
          chauffeur: oldChauffeur,
          captain: oldCaptain,
          switchingToKind: exitOpts && exitOpts.switchingToKind,
        });
        return;
      }
      const sideOff = wasKind === 'car' ? (oldChauffeur ? 1.65 : -1.65) : -1.25;
      const rawX = grpPos.x + Math.cos(yaw) * sideOff;
      const rawZ = grpPos.z - Math.sin(yaw) * sideOff;
      const safe = worldApi.resolveCollision ? worldApi.resolveCollision(rawX, rawZ, 0.52, 0) : { x: rawX, z: rawZ };
      const sy = worldApi.groundHeightAt(safe.x, safe.z, 0);
      actor.root.position.set(safe.x, sy, safe.z);
      actor.root.rotation.y = yaw;
      for (let pi = 0; pi < oldPassengers.length; pi++) {
        const ps = oldPassengers[pi];
        if (ps && ps.actor && ps.actor.root) {
          const pOff = (pi % 2 === 0 ? 1.85 : -1.85);
          const pzOff = -0.8 - pi * 0.55;
          const prx = grpPos.x + Math.cos(yaw) * pOff + Math.sin(yaw) * pzOff;
          const prz = grpPos.z - Math.sin(yaw) * pOff + Math.cos(yaw) * pzOff;
          const psafe = worldApi.resolveCollision ? worldApi.resolveCollision(prx, prz, 0.45, 0) : { x: prx, z: prz };
          ps.actor.root.position.set(psafe.x, worldApi.groundHeightAt(psafe.x, psafe.z, 0), psafe.z);
          if (ps.actor.contactShadow) ps.actor.contactShadow.visible = true;
        }
      }
      if (oldChauffeur && oldChauffeur.mesh && oldChauffeur.mesh.root) {
        const crx = grpPos.x - Math.cos(yaw) * 1.55;
        const crz = grpPos.z + Math.sin(yaw) * 1.55;
        const csafe = worldApi.resolveCollision ? worldApi.resolveCollision(crx, crz, 0.45, 0) : { x: crx, z: crz };
        oldChauffeur.mesh.root.position.set(csafe.x, worldApi.groundHeightAt(csafe.x, csafe.z, 0), csafe.z);
        if (oldChauffeur.mesh.contactShadow) oldChauffeur.mesh.contactShadow.visible = true;
      }
      if (ent && ent.group && ent.group.userData && ent.group.userData.rig && wasKind === 'horse') {
        const legs = ent.group.userData.rig.legs || [];
        for (let i = 0; i < legs.length; i++) legs[i].rotation.x = 0;
        ent.group.position.y = ent.baseY || 0.03;
      }
      if (actor.contactShadow) actor.contactShadow.visible = true;
      notifyTransport({
        action: 'exit',
        wasKind: wasKind,
        entity: ent,
        passengers: oldPassengers,
        chauffeur: oldChauffeur,
        captain: oldCaptain,
        switchingToKind: exitOpts && exitOpts.switchingToKind,
      });
    }

    function setCanterBoost(val) {
      if (transport && transport.kind === 'horse') {
        transport.boost = Boolean(val);
      }
    }

    function setSwimMode(nextMode) {
      swimMode = nextMode || 'swim';
      return swimMode;
    }

    function getSwimMode() {
      return swimMode;
    }

    function setSwimStyle(nextStyle) {
      swimStyle = nextStyle === 'backstroke' || nextStyle === 'butterfly' ? nextStyle : 'freestyle';
      swimMode = 'swim';
      return swimStyle;
    }

    function getSwimStyle() {
      return swimStyle;
    }

    function exitPool() {
      if (currentActivity && (currentActivity.pose === 'swim' || currentActivity.pose === 'swim_float' || currentActivity.pose === 'swim_splash' || currentActivity.pose === 'swim_dive' || currentActivity.pose === 'snorkel')) {
        clearActivityPose(true);
        swimMode = 'swim';
        syncSwimwearState(actor.root.position, false);
        return true;
      }
      if (!inWater) return false;
      inWater = false;
      swimMode = 'swim';
      const px = actor.root.position.x;
      const pz = actor.root.position.z;
      const py = actor.root.position.y;
      if (typeof worldApi.triggerWaterSplash === 'function') {
        worldApi.triggerWaterSplash(px, pz, 1.15);
      }
      let ex = px;
      let ez = pz + 4.6;
      if (pz >= 57.5) {
        const dockPt = resolveNearestBoatDock(px, pz);
        if (Math.hypot(px - dockPt.x, pz - dockPt.z) < 28) {
          ex = dockPt.x;
          ez = dockPt.z;
        } else {
          ex = THREE.MathUtils.clamp(px, -162, 162);
          ez = 57.4;
        }
      } else if (Math.abs(px - 79.6) < 12 && pz > 19 && pz < 36) {
        ex = 75.2;
        ez = 33.4;
      } else if (py > 10) {
        ex = -21.5;
        ez = -29.2;
      }
      const sy = worldApi.groundHeightAt(ex, ez, Math.max(0, py));
      actor.root.position.set(ex, sy, ez);
      syncSwimwearState(actor.root.position, false);
      if (actor.contactShadow) actor.contactShadow.visible = true;
      return true;
    }

    function update(delta, cameraYaw, elapsedSec) {
      const dt = Math.min(Math.max(delta || 0.016, 0.001), 0.1);
      const tNow = elapsedSec || 0;

      let inputX = 0;
      let inputZ = 0;
      if (keys.KeyA || keys.ArrowLeft) inputX -= 1;
      if (keys.KeyD || keys.ArrowRight) inputX += 1;
      if (keys.KeyW || keys.ArrowUp) inputZ -= 1;
      if (keys.KeyS || keys.ArrowDown) inputZ += 1;

      if (joyVec.active) {
        inputX += joyVec.x;
        inputZ += joyVec.y;
      }

      const rawManualLen = movementLocked ? 0 : Math.hypot(inputX, inputZ);
      if (rawManualLen > 0.05) {
        markManualInput();
      }
      let useWorldSteer = false;
      let len = rawManualLen;
      if (rawManualLen <= 0.05 && !movementLocked && !transport && !currentActivity && autonomySteer.active) {
        const adx = autonomySteer.x - actor.root.position.x;
        const adz = autonomySteer.z - actor.root.position.z;
        const adist = Math.hypot(adx, adz);
        if (adist > 0.15) {
          useWorldSteer = true;
          _moveDir.set(adx / adist, 0, adz / adist);
          len = Math.min(0.68, Math.max(0.45, adist * 0.35));
        }
      }
      if (currentActivity && !movementLocked && rawManualLen > 0.2) {
        const onCancel = currentActivity.onCancel;
        clearActivityPose(true);
        if (typeof onCancel === 'function') {
          onCancel();
        }
      }

      const baseLeg =
        actor.baseLeg ||
        0.94 * ((character && character.body && character.body.sliders && character.body.sliders.legLength) || 1);

      if (transport && transport.kind === 'car' && transport.entity && transport.entity.group) {
        const car = transport.entity;
        const grp = car.group;
        const route = transport.chauffeurRoute;
        const hasAutoDrive = Boolean(route && route.active && route.waypoints && route.waypoints.length);
        const maxCarSpeed = (keys.ShiftLeft || keys.ShiftRight || len > 0.88) ? 16.0 : 12.2;

        if (len > 0.42 && hasAutoDrive) {
          route.active = false;
          notifyTransport();
        }

        if (hasAutoDrive && route.active) {
          const wp = route.waypoints[route.idx];
          if (wp) {
            const dx = wp.x - grp.position.x;
            const dz = wp.z - grp.position.z;
            const distWp = Math.hypot(dx, dz);
            const isFinal = route.idx >= route.waypoints.length - 1;
            const reachRad = isFinal ? 2.4 : 3.4;
            if (distWp <= reachRad) {
              if (!isFinal) {
                route.idx++;
              } else {
                route.active = false;
                transport.speed = 0;
                transport.steer = 0;
                if (typeof wp.yaw === 'number') grp.rotation.y = wp.yaw;
                const cdArr = grp.userData && grp.userData.carDoors;
                if (cdArr) cdArr.doorBurstTimer = 1.9;
                if (typeof route.onArrive === 'function') route.onArrive(route.destTitle);
                notifyTransport();
              }
            } else {
              const targetYaw = Math.atan2(dx, dz);
              let angDiff = targetYaw - grp.rotation.y;
              while (angDiff > Math.PI) angDiff -= Math.PI * 2;
              while (angDiff < -Math.PI) angDiff += Math.PI * 2;
              transport.steer += (THREE.MathUtils.clamp(angDiff, -0.7, 0.7) - transport.steer) * (1 - Math.exp(-10 * dt));
              grp.rotation.y += angDiff * (1 - Math.exp(-5.0 * dt));
              const cruiseSpd = isFinal && distWp < 6.5 ? Math.max(3.6, distWp * 1.45) : 13.8;
              const targetSpd = cruiseSpd * Math.max(0.28, Math.cos(Math.min(1.25, Math.abs(angDiff))));
              transport.speed += (targetSpd - transport.speed) * (1 - Math.exp(-5.0 * dt));
            }
          }
        } else if (len > 0.08) {
          const clamped = Math.min(1, len);
          const nx = inputX / len;
          const nz = inputZ / len;
          const sinY = Math.sin(cameraYaw);
          const cosY = Math.cos(cameraYaw);
          _moveDir.set(nx * cosY + nz * sinY, 0, -nx * sinY + nz * cosY).normalize();

          const targetYaw = Math.atan2(_moveDir.x, _moveDir.z);
          let angDiff = targetYaw - grp.rotation.y;
          while (angDiff > Math.PI) angDiff -= Math.PI * 2;
          while (angDiff < -Math.PI) angDiff += Math.PI * 2;

          transport.steer += (THREE.MathUtils.clamp(angDiff, -0.7, 0.7) - transport.steer) * (1 - Math.exp(-10 * dt));
          grp.rotation.y += angDiff * (1 - Math.exp(-5.4 * dt));
          const targetSpd = maxCarSpeed * clamped * Math.max(0.25, Math.cos(Math.min(1.3, Math.abs(angDiff))));
          transport.speed += (targetSpd - transport.speed) * (1 - Math.exp(-5.5 * dt));
        } else {
          transport.steer += (0 - transport.steer) * (1 - Math.exp(-8 * dt));
          transport.speed += (0 - transport.speed) * (1 - Math.exp(-7 * dt));
        }

        const fwdX = Math.sin(grp.rotation.y);
        const fwdZ = Math.cos(grp.rotation.y);
        const curX = grp.position.x;
        const curZ = grp.position.z;
        const nextX = THREE.MathUtils.clamp(curX + fwdX * transport.speed * dt, -242, 266);
        const nextZ = THREE.MathUtils.clamp(curZ + fwdZ * transport.speed * dt, -176.0, 50.2);
        let resolved = worldApi.resolveCollision(nextX, nextZ, 1.35, grp.position.y, {
          prevX: curX,
          prevZ: curZ,
          ignoreEntityId: car.id,
          excludePools: true,
        });
        if (typeof worldApi.isDrivableSurface === 'function') {
          const checkRoad = function (px, pz) {
            return worldApi.isDrivableSurface(px, pz, 0.35);
          };
          if (!checkRoad(resolved.x, resolved.z)) {
            const curOnRoad = checkRoad(curX, curZ);
            if (curOnRoad) {
              const rxOnly = worldApi.resolveCollision(nextX, curZ, 1.35, grp.position.y, {
                prevX: curX, prevZ: curZ, ignoreEntityId: car.id, excludePools: true,
              });
              const rzOnly = worldApi.resolveCollision(curX, nextZ, 1.35, grp.position.y, {
                prevX: curX, prevZ: curZ, ignoreEntityId: car.id, excludePools: true,
              });
              if (checkRoad(rxOnly.x, curZ)) {
                resolved = { x: rxOnly.x, z: curZ };
              } else if (checkRoad(curX, rzOnly.z)) {
                resolved = { x: curX, z: rzOnly.z };
              } else {
                resolved = { x: curX, z: curZ };
                transport.speed *= 0.82;
              }
            } else if (typeof worldApi.snapToDrivableSurface === 'function') {
              // If edge-starting off-road, only allow steering closer to nearest road/driveway
              const snap = worldApi.snapToDrivableSurface(curX, curZ);
              const dCur = Math.hypot(curX - snap.x, curZ - snap.z);
              const dNext = Math.hypot(resolved.x - snap.x, resolved.z - snap.z);
              if (dNext > dCur) {
                resolved = { x: curX, z: curZ };
                transport.speed *= 0.82;
              }
            }
          }
        }
        grp.position.x = resolved.x;
        grp.position.z = resolved.z;
        let carY = 0.02;
        if (typeof worldApi.groundHeightAt === 'function') {
          const gh = worldApi.groundHeightAt(resolved.x, resolved.z, grp.position.y);
          if (gh < -0.1 || (grp.position.y < -0.1 && Math.abs(gh - grp.position.y) < 1.8)) {
            carY = gh;
          }
        }
        grp.position.y = carY;
        car.x = resolved.x;
        car.z = resolved.z;
        car.yaw = grp.rotation.y;

        transport.wheelAngle += transport.speed * dt * 3.1;
        const ud = grp.userData || {};
        if (Array.isArray(ud.wheels)) {
          for (let w = 0; w < ud.wheels.length; w++) ud.wheels[w].rotation.x = transport.wheelAngle;
        }
        if (Array.isArray(ud.frontSteer)) {
          for (let fs = 0; fs < ud.frontSteer.length; fs++) ud.frontSteer[fs].rotation.y = transport.steer * 0.45;
        }

        const cosRot = Math.cos(grp.rotation.y);
        const sinRot = Math.sin(grp.rotation.y);
        const seats = ud.seats || {
          driver: { x: ud.seatX || -0.35, y: ud.seatY || 0.44, z: ud.seatZ || -0.14 },
          frontPass: { x: 0.35, y: ud.seatY || 0.44, z: ud.seatZ || -0.14 },
        };
        const playerSeat = transport.chauffeur ? seats.frontPass : seats.driver;
        actor.root.position.set(
          grp.position.x + playerSeat.x * cosRot + playerSeat.z * sinRot,
          grp.position.y + playerSeat.y - 0.28,
          grp.position.z - playerSeat.x * sinRot + playerSeat.z * cosRot
        );
        actor.root.rotation.y = grp.rotation.y;
        speedMag = transport.speed;

        if (window.CrownAnim) {
          window.CrownAnim.applyPose(
            actor,
            transport.chauffeur ? 'drive_passenger' : 'drive',
            dt,
            tNow,
            { steer: transport.steer, rigOffsetY: -baseLeg * 0.62 }
          );
        }
        updateLivingSkin(actor, tNow, window.CrownGame && window.CrownGame.needs, false, speedMag);
      } else if (transport && transport.kind === 'horse' && transport.entity && transport.entity.group) {
        const hr = transport.entity;
        const grp = hr.group;
        const isFast = transport.boost || Boolean(keys.ShiftLeft || keys.ShiftRight || len > 0.88);
        const maxHorseSpd = isFast ? 12.2 : 8.2;

        if (len > 0.08) {
          const clamped = Math.min(1, len);
          const nx = inputX / len;
          const nz = inputZ / len;
          const sinY = Math.sin(cameraYaw);
          const cosY = Math.cos(cameraYaw);
          _moveDir.set(nx * cosY + nz * sinY, 0, -nx * sinY + nz * cosY).normalize();

          const targetYaw = Math.atan2(_moveDir.x, _moveDir.z);
          let angDiff = targetYaw - grp.rotation.y;
          while (angDiff > Math.PI) angDiff -= Math.PI * 2;
          while (angDiff < -Math.PI) angDiff += Math.PI * 2;

          grp.rotation.y += angDiff * (1 - Math.exp(-7.5 * dt));
          transport.speed += (maxHorseSpd * clamped - transport.speed) * (1 - Math.exp(-7.0 * dt));
          transport.gallopPhase += dt * (transport.speed * 1.85 + 2.5);
        } else {
          transport.speed += (0 - transport.speed) * (1 - Math.exp(-8.5 * dt));
        }

        const fwdX = Math.sin(grp.rotation.y);
        const fwdZ = Math.cos(grp.rotation.y);
        const nextX = THREE.MathUtils.clamp(grp.position.x + fwdX * transport.speed * dt, -246, 266);
        const nextZ = THREE.MathUtils.clamp(grp.position.z + fwdZ * transport.speed * dt, -176.0, 50.2);
        const resolved = worldApi.resolveCollision(nextX, nextZ, 0.72, 0, {
          prevX: grp.position.x,
          prevZ: grp.position.z,
          ignoreEntityId: hr.id,
        });
        const baseY = worldApi.groundHeightAt(resolved.x, resolved.z, 0);
        const bob = transport.speed > 0.35 ? Math.abs(Math.sin(transport.gallopPhase)) * 0.05 : 0;
        grp.position.set(resolved.x, baseY + bob, resolved.z);
        hr.x = resolved.x;
        hr.z = resolved.z;
        hr.yaw = grp.rotation.y;

        const rig = grp.userData && grp.userData.rig;
        if (rig && rig.legs && rig.legs.length >= 4) {
          const swingAmp = Math.min(1, transport.speed / 5.5) * 0.68;
          const gp = transport.gallopPhase;
          rig.legs[0].rotation.x = Math.sin(gp) * swingAmp;
          rig.legs[3].rotation.x = Math.sin(gp + 0.35) * swingAmp;
          rig.legs[1].rotation.x = -Math.sin(gp) * swingAmp;
          rig.legs[2].rotation.x = -Math.sin(gp + 0.35) * swingAmp;
          if (rig.headPivot) {
            rig.headPivot.rotation.x = transport.speed > 0.35 ? Math.sin(gp * 2) * 0.09 + 0.06 : Math.sin(tNow * 1.6) * 0.04;
          }
          if (rig.tailPivot) {
            rig.tailPivot.rotation.x = transport.speed > 0.35 ? -0.34 + Math.sin(gp) * 0.14 : Math.sin(tNow * 2.2) * 0.06;
          }
        }

        actor.root.position.set(grp.position.x, grp.position.y + 1.48, grp.position.z);
        actor.root.rotation.y = grp.rotation.y;
        speedMag = transport.speed;

        if (window.CrownAnim) {
          window.CrownAnim.applyPose(actor, 'ride_horse', dt, tNow, {
            gallopPhase: transport.gallopPhase,
            horseSpeed: transport.speed,
            rigOffsetY: -baseLeg * 0.34,
          });
        }
        updateLivingSkin(actor, tNow, window.CrownGame && window.CrownGame.needs, false, speedMag);
      } else if (transport && transport.kind === 'boat' && transport.entity && transport.entity.group) {
        const bt = transport.entity;
        const grp = bt.group;
        const ud = grp.userData || {};
        const isYacht = Boolean(ud.isYacht || bt.isYacht);
        const capRoute = transport.captainRoute;
        const hasAutoSail = Boolean(capRoute && capRoute.active && capRoute.waypoints && capRoute.waypoints.length);
        const maxBoatSpd = isYacht ? (keys.ShiftLeft || keys.ShiftRight || len > 0.88 ? 14.5 : 11.2) : (keys.ShiftLeft || keys.ShiftRight || len > 0.88 ? 7.2 : 4.8);

        if (len > 0.42 && hasAutoSail) {
          capRoute.active = false;
          transport.captain = null;
          notifyTransport();
        }

        if (hasAutoSail && capRoute.active) {
          const wp = capRoute.waypoints[capRoute.idx];
          if (wp) {
            const dx = wp.x - grp.position.x;
            const dz = wp.z - grp.position.z;
            const distWp = Math.hypot(dx, dz);
            const isFinal = capRoute.idx >= capRoute.waypoints.length - 1;
            const reachRad = isFinal ? 3.2 : 5.5;
            if (distWp <= reachRad) {
              if (!isFinal) {
                capRoute.idx++;
              } else {
                capRoute.active = false;
                transport.speed = 0;
                transport.steer = 0;
                if (typeof wp.yaw === 'number') grp.rotation.y = wp.yaw;
                if (typeof capRoute.onArrive === 'function') capRoute.onArrive(capRoute.destTitle);
                notifyTransport();
              }
            } else {
              const targetYaw = Math.atan2(dx, dz);
              let angDiff = targetYaw - grp.rotation.y;
              while (angDiff > Math.PI) angDiff -= Math.PI * 2;
              while (angDiff < -Math.PI) angDiff += Math.PI * 2;
              transport.steer += (THREE.MathUtils.clamp(angDiff, -0.75, 0.75) - transport.steer) * (1 - Math.exp(-7 * dt));
              grp.rotation.y += angDiff * (1 - Math.exp(-2.6 * dt));
              const cruiseSpd = isFinal && distWp < 12.0 ? Math.max(3.2, distWp * 0.85) : 12.2;
              const targetSpd = cruiseSpd * Math.max(0.3, Math.cos(Math.min(1.25, Math.abs(angDiff))));
              transport.speed += (targetSpd - transport.speed) * (1 - Math.exp(-3.8 * dt));
            }
          }
        } else if (len > 0.08) {
          const clamped = Math.min(1, len);
          const nx = inputX / len;
          const nz = inputZ / len;
          const sinY = Math.sin(cameraYaw);
          const cosY = Math.cos(cameraYaw);
          _moveDir.set(nx * cosY + nz * sinY, 0, -nx * sinY + nz * cosY).normalize();

          const targetYaw = Math.atan2(_moveDir.x, _moveDir.z);
          let angDiff = targetYaw - grp.rotation.y;
          while (angDiff > Math.PI) angDiff -= Math.PI * 2;
          while (angDiff < -Math.PI) angDiff += Math.PI * 2;

          if (transport.reverseGear) {
            // Reverse gear backs smoothly while turning rudder opposite
            let revDiff = (targetYaw + Math.PI) - grp.rotation.y;
            while (revDiff > Math.PI) revDiff -= Math.PI * 2;
            while (revDiff < -Math.PI) revDiff += Math.PI * 2;
            transport.steer += (THREE.MathUtils.clamp(-revDiff, -0.75, 0.75) - transport.steer) * (1 - Math.exp(-8 * dt));
            grp.rotation.y += revDiff * (1 - Math.exp((isYacht ? -2.2 : -3.8) * dt));
            const targetRevSpd = -4.6 * clamped;
            transport.speed += (targetRevSpd - transport.speed) * (1 - Math.exp(-4.0 * dt));
          } else {
            transport.steer += (THREE.MathUtils.clamp(angDiff, -0.75, 0.75) - transport.steer) * (1 - Math.exp(-8 * dt));
            grp.rotation.y += angDiff * (1 - Math.exp((isYacht ? -2.9 : -4.6) * dt));
            const targetSpd = maxBoatSpd * clamped * Math.max(0.28, Math.cos(Math.min(1.3, Math.abs(angDiff))));
            transport.speed += (targetSpd - transport.speed) * (1 - Math.exp(-4.2 * dt));
          }
          transport.rowPhase += dt * (Math.abs(transport.speed) * 1.15 + 1.8);
        } else {
          transport.steer += (0 - transport.steer) * (1 - Math.exp(-6.5 * dt));
          transport.speed += (0 - transport.speed) * (1 - Math.exp(-3.4 * dt));
        }

        const fwdX = Math.sin(grp.rotation.y);
        const fwdZ = Math.cos(grp.rotation.y);
        const minZWater = isYacht ? 71.0 : 59.8;
        let nextX = THREE.MathUtils.clamp(grp.position.x + fwdX * transport.speed * dt, -188, 188);
        let nextZ = THREE.MathUtils.clamp(grp.position.z + fwdZ * transport.speed * dt, minZWater, 234);
        // Keep boats clear of the extended central Yacht Pier
        const pierHalfW = isYacht ? 7.2 : 3.2;
        const pierMaxZ = isYacht ? 82.0 : 79.5;
        if (Math.abs(nextX) < pierHalfW && nextZ < pierMaxZ) {
          if (Math.abs(grp.position.x) >= pierHalfW) {
            nextX = grp.position.x >= 0 ? pierHalfW : -pierHalfW;
          } else {
            nextZ = pierMaxZ;
          }
        }
        if (typeof worldApi.resolveOceanBoat === 'function') {
          const bRes = worldApi.resolveOceanBoat(nextX, nextZ, isYacht ? 4.8 : 0.95);
          nextX = bRes.x;
          nextZ = bRes.z;
        }
        // Sample 3D ocean waves at bow, stern, port, starboard for authentic pitch & roll buoyancy
        const wFn = typeof worldApi.getWaveHeight === 'function' ? worldApi.getWaveHeight : null;
        const wCenter = wFn ? wFn(nextX, nextZ, tNow) : Math.sin(tNow * 2.1 + (bt.phase || 0)) * 0.055;
        const span = isYacht ? 6.4 : 1.3;
        const wBow = wFn ? wFn(nextX + fwdX * span, nextZ + fwdZ * span, tNow) : wCenter;
        const wStern = wFn ? wFn(nextX - fwdX * span, nextZ - fwdZ * span, tNow) : wCenter;
        const wPort = wFn ? wFn(nextX - fwdZ * 1.4, nextZ + fwdX * 1.4, tNow) : wCenter;
        const wStbd = wFn ? wFn(nextX + fwdZ * 1.4, nextZ - fwdX * 1.4, tNow) : wCenter;
        const wavePitch = Math.atan2(wStern - wBow, span * 2) * 0.72;
        const waveRoll = Math.atan2(wPort - wStbd, 2.8) * 0.65;

        grp.position.set(nextX, (bt.baseWaterY || -0.40) + wCenter * 0.82, nextZ);
        grp.rotation.z = -transport.steer * 0.085 + waveRoll;
        grp.rotation.x = wavePitch - THREE.MathUtils.clamp(transport.speed * 0.006, -0.05, 0.08);
        bt.x = nextX;
        bt.z = nextZ;
        bt.yaw = grp.rotation.y;
        if (bt.spot) {
          bt.spot.x = nextX;
          bt.spot.z = nextZ;
          bt.spot.y = 0.2;
        }

        if (ud.helmWheel) {
          ud.helmWheel.rotation.z = -transport.steer * 1.65;
        }
        if (!isYacht && (ud.oarL || ud.oarR)) {
          const isRowingNow = Math.abs(transport.speed) > 0.25 || len > 0.1;
          const sweep = isRowingNow ? Math.sin(transport.rowPhase) * 0.42 * (transport.reverseGear ? -1 : 1) : 0;
          const dip = isRowingNow ? Math.cos(transport.rowPhase) * 0.22 : 0;
          if (ud.oarL) {
            ud.oarL.rotation.y = sweep;
            ud.oarL.rotation.z = dip;
          }
          if (ud.oarR) {
            ud.oarR.rotation.y = -sweep;
            ud.oarR.rotation.z = -dip;
          }
        }

        const seatsMap = ud.seats || {};
        const captainOnBridge = Boolean(transport.captain && hasAutoSail && capRoute.active);
        const sp = captainOnBridge && seatsMap.sunbedR ? seatsMap.sunbedR : (seatsMap.helm || ud.seatPos || { x: 0, y: 0.44, z: -0.06 });
        const cosRot = Math.cos(grp.rotation.y);
        const sinRot = Math.sin(grp.rotation.y);
        actor.root.position.set(
          grp.position.x + sp.x * cosRot + sp.z * sinRot,
          grp.position.y + sp.y - 0.16,
          grp.position.z - sp.x * sinRot + sp.z * cosRot
        );
        actor.root.rotation.y = grp.rotation.y;
        speedMag = Math.abs(transport.speed);

        if (window.CrownAnim) {
          const playerBoatPose = captainOnBridge ? 'sofa' : (isYacht ? 'drive' : 'row_boat');
          window.CrownAnim.applyPose(actor, playerBoatPose, dt, tNow, {
            steer: transport.steer,
            rowPhase: transport.rowPhase,
            rowing: Math.abs(transport.speed) > 0.25 || len > 0.1,
            rigOffsetY: -baseLeg * 0.56,
          });
        }
        syncSwimwearState(actor.root.position, false);
        updateLivingSkin(actor, tNow, window.CrownGame && window.CrownGame.needs, false, speedMag);
      } else if (transport && transport.kind === 'jet' && transport.entity && transport.entity.group) {
        const jt = transport.entity;
        const grp = jt.group;
        const ud = grp.userData || {};
        const capRoute = transport.captainRoute;
        const hasAutoFlight = Boolean(capRoute && capRoute.active && capRoute.waypoints && capRoute.waypoints.length);

        if (len > 0.45 && hasAutoFlight) {
          capRoute.active = false;
          transport.captain = null;
          notifyTransport();
        }

        if (hasAutoFlight && capRoute.active) {
          const wp = capRoute.waypoints[capRoute.idx];
          if (wp) {
            const dx = wp.x - grp.position.x;
            const dy = (typeof wp.y === 'number' ? wp.y : grp.position.y) - grp.position.y;
            const dz = wp.z - grp.position.z;
            const distHz = Math.hypot(dx, dz);
            const dist3d = Math.hypot(dx, dy, dz);
            const isFinal = capRoute.idx >= capRoute.waypoints.length - 1;
            const reachRad = isFinal ? 2.6 : 7.5;
            if (dist3d <= reachRad) {
              if (!isFinal) {
                capRoute.idx++;
              } else {
                capRoute.active = false;
                transport.speed = 0;
                transport.vSpeed = 0;
                transport.steer = 0;
                transport.pitch = 0;
                transport.roll = 0;
                grp.position.set(jt.homeX || 278.0, jt.homeY || 0.04, jt.homeZ || 34.0);
                grp.rotation.set(0, typeof wp.yaw === 'number' ? wp.yaw : (jt.homeYaw || Math.PI), 0);
                if (typeof capRoute.onArrive === 'function') capRoute.onArrive(capRoute.destTitle);
                notifyTransport();
              }
            } else {
              const targetYaw = Math.atan2(dx, dz);
              let angDiff = targetYaw - grp.rotation.y;
              while (angDiff > Math.PI) angDiff -= Math.PI * 2;
              while (angDiff < -Math.PI) angDiff += Math.PI * 2;
              transport.steer += (THREE.MathUtils.clamp(angDiff, -0.8, 0.8) - transport.steer) * (1 - Math.exp(-6 * dt));
              grp.rotation.y += angDiff * (1 - Math.exp(-3.2 * dt));
              const goalSpd = wp.y > 2.5 ? 36.0 : (isFinal && distHz < 12 ? Math.max(5.0, distHz * 0.8) : 14.0);
              transport.speed += (goalSpd - transport.speed) * (1 - Math.exp(-2.8 * dt));
              const fwdX = Math.sin(grp.rotation.y);
              const fwdZ = Math.cos(grp.rotation.y);
              grp.position.x += fwdX * transport.speed * dt;
              grp.position.z += fwdZ * transport.speed * dt;
              const vFactor = Math.min(1, dt * 2.2);
              const prevY = grp.position.y;
              grp.position.y = Math.max(0.04, grp.position.y + dy * vFactor);
              const climbPitch = THREE.MathUtils.clamp(-(grp.position.y - prevY) / Math.max(0.05, transport.speed * dt) * 1.4, -0.26, 0.24);
              transport.pitch += (climbPitch - transport.pitch) * (1 - Math.exp(-5 * dt));
              const targetRoll = grp.position.y > 1.2 ? -transport.steer * 0.42 : 0;
              transport.roll += (targetRoll - transport.roll) * (1 - Math.exp(-5 * dt));
            }
          }
        } else {
          // Manual 3D Jet Piloting (WASD/stick taxis & steers; Space/Climb spools thrust & lifts off even from standstill!)
          const climbBtn = transport.verticalHold > 0;
          const descendBtn = transport.verticalHold < 0;
          const wantAscend = Boolean(keys.Space || climbBtn || (keys.KeyW && transport.speed > 13.5) || (joyVec.active && joyVec.y < -0.55 && transport.speed > 13.5));
          const wantDescend = Boolean(keys.KeyC || keys.ControlLeft || descendBtn || (keys.KeyS && grp.position.y > 0.2));
          const onGroundJet = grp.position.y <= 0.15;
          if (len > 0.08) {
            const clamped = Math.min(1, len);
            const nx = inputX / len;
            const nz = inputZ / len;
            const sinY = Math.sin(cameraYaw);
            const cosY = Math.cos(cameraYaw);
            _moveDir.set(nx * cosY + nz * sinY, 0, -nx * sinY + nz * cosY).normalize();
            const targetYaw = Math.atan2(_moveDir.x, _moveDir.z);
            let angDiff = targetYaw - grp.rotation.y;
            while (angDiff > Math.PI) angDiff -= Math.PI * 2;
            while (angDiff < -Math.PI) angDiff += Math.PI * 2;
            transport.steer += (THREE.MathUtils.clamp(angDiff, -0.8, 0.8) - transport.steer) * (1 - Math.exp(-7 * dt));
            grp.rotation.y += angDiff * (1 - Math.exp(-(onGroundJet ? 4.2 : 2.8) * dt));
            const maxJetSpd = (keys.ShiftLeft || keys.ShiftRight || len > 0.88) ? 48.0 : 32.0;
            const targetSpd = Math.max((keys.Space || climbBtn) ? 26.0 : 0, maxJetSpd * clamped * Math.max(0.35, Math.cos(Math.min(1.2, Math.abs(angDiff)))));
            transport.speed += (targetSpd - transport.speed) * (1 - Math.exp(-2.8 * dt));
          } else {
            transport.steer += (0 - transport.steer) * (1 - Math.exp(-5 * dt));
            const coastTarget = (keys.Space || climbBtn) ? 26.0 : (grp.position.y > 0.6 ? 18.0 : 0);
            transport.speed += (coastTarget - transport.speed) * (1 - Math.exp(-((keys.Space || climbBtn) ? 3.2 : 1.8) * dt));
          }

          if (wantAscend && (transport.speed > 8.5 || keys.Space || climbBtn)) {
            transport.vSpeed += (9.8 - transport.vSpeed) * (1 - Math.exp(-4.2 * dt));
          } else if (wantDescend || (grp.position.y > 0.1 && transport.speed < 11.0)) {
            transport.vSpeed += (-7.5 - transport.vSpeed) * (1 - Math.exp(-4.0 * dt));
          } else {
            transport.vSpeed += (0 - transport.vSpeed) * (1 - Math.exp(-5.0 * dt));
          }

          const fwdX = Math.sin(grp.rotation.y);
          const fwdZ = Math.cos(grp.rotation.y);
          let nextX = grp.position.x + fwdX * transport.speed * dt;
          let nextZ = grp.position.z + fwdZ * transport.speed * dt;
          let nextY = grp.position.y + transport.vSpeed * dt;
          if (nextY <= 0.04) {
            nextY = 0.04;
            transport.vSpeed = 0;
            if (transport.verticalHold < 0) transport.verticalHold = 0;
            // On ground allow taxiing freely across Apron & Runway clear of Terminal/Tower buildings
            nextX = THREE.MathUtils.clamp(nextX, 267.5, 304.0);
            nextZ = THREE.MathUtils.clamp(nextZ, -48.0, 46.0);
            if (nextX < 268.5 && nextZ > 18.5 && nextZ < 39.5) nextX = 268.5;
            if (nextX < 271.5 && nextZ > -9.2 && nextZ < 3.2) nextX = 271.5;
          } else {
            nextY = THREE.MathUtils.clamp(nextY, 0.04, 44.0);
            nextX = THREE.MathUtils.clamp(nextX, -295.0, 315.0);
            nextZ = THREE.MathUtils.clamp(nextZ, -115.0, 236.0);
          }
          grp.position.set(nextX, nextY, nextZ);
          const targetPitch = nextY > 0.25 ? THREE.MathUtils.clamp(-transport.vSpeed * 0.025, -0.26, 0.26) : 0;
          const targetRoll = nextY > 0.6 ? -transport.steer * 0.42 : 0;
          transport.pitch += (targetPitch - transport.pitch) * (1 - Math.exp(-5 * dt));
          transport.roll += (targetRoll - transport.roll) * (1 - Math.exp(-5 * dt));
        }

        transport.airborne = grp.position.y > 0.45;
        grp.rotation.x = transport.pitch;
        grp.rotation.z = transport.roll;
        jt.x = grp.position.x;
        jt.y = grp.position.y;
        jt.z = grp.position.z;
        jt.yaw = grp.rotation.y;

        if (ud.airstair) ud.airstair.visible = grp.position.y < 0.8;
        if (ud.landingGear) ud.landingGear.visible = grp.position.y < 3.5;
        transport.fanRot += dt * (4.0 + Math.abs(transport.speed) * 0.9);
        if (Array.isArray(ud.fanRotors)) {
          for (let fi = 0; fi < ud.fanRotors.length; fi++) ud.fanRotors[fi].rotation.z = transport.fanRot;
        }

        const seatsMap = ud.seats || {};
        const capFlying = Boolean(transport.captain && hasAutoFlight && capRoute.active);
        const sp = capFlying && seatsMap.vip1 ? seatsMap.vip1 : (seatsMap.cockpit || { x: -0.44, y: 1.06, z: 5.95, yawOffset: 0 });
        const cosRot = Math.cos(grp.rotation.y);
        const sinRot = Math.sin(grp.rotation.y);
        actor.root.position.set(
          grp.position.x + sp.x * cosRot + sp.z * sinRot,
          grp.position.y + sp.y - 0.14,
          grp.position.z - sp.x * sinRot + sp.z * cosRot
        );
        actor.root.rotation.y = grp.rotation.y + (sp.yawOffset || 0);
        speedMag = Math.abs(transport.speed);
        if (window.CrownAnim) {
          _drivePoseOpts.steer = transport.steer;
          _drivePoseOpts.rigOffsetY = -baseLeg * 0.60;
          window.CrownAnim.applyPose(actor, capFlying ? 'sofa' : 'drive', dt, tNow, _drivePoseOpts);
        }
        updateLivingSkin(actor, tNow, window.CrownGame && window.CrownGame.needs, false, speedMag);
      } else if (currentActivity && window.CrownAnim) {
        const isSwimAct = currentActivity.pose === 'swim' || currentActivity.pose === 'swim_float' || currentActivity.pose === 'swim_splash' || currentActivity.pose === 'swim_dive' || currentActivity.pose === 'snorkel';
        syncSwimwearState(actor.root.position, isSwimAct);
        window.CrownAnim.applyPose(actor, currentActivity.pose, dt, tNow, currentActivity);
        updateLivingSkin(
          actor,
          tNow,
          window.CrownGame && window.CrownGame.needs,
          isSwimAct,
          0,
          currentActivity.pose === 'sleep' || currentActivity.pose === 'nap'
        );
      } else {
        const wasWater = inWater;
        inWater = Boolean(worldApi.isInPool && worldApi.isInPool(actor.root.position));
        const isSprinting = Boolean(keys.ShiftLeft || keys.ShiftRight || len > 0.88);
        const maxSpeed = inWater ? (swimMode === 'dive' ? 4.2 : swimStyle === 'butterfly' ? 4.0 : 3.6) : isSprinting ? 7.6 : 4.8;

        if (len > 0.08) {
          const clampedLen = Math.min(1, len);
          if (!useWorldSteer) {
            const nx = inputX / len;
            const nz = inputZ / len;
            const sinY = Math.sin(cameraYaw);
            const cosY = Math.cos(cameraYaw);
            _moveDir.set(nx * cosY + nz * sinY, 0, -nx * sinY + nz * cosY).normalize();
          }

          const targetSpeed = maxSpeed * clampedLen;
          speedMag += (targetSpeed - speedMag) * (1 - Math.exp(-12 * dt));

          let nextX = actor.root.position.x + _moveDir.x * speedMag * dt;
          let nextZ = actor.root.position.z + _moveDir.z * speedMag * dt;
          _colOpts.prevX = actor.root.position.x;
          _colOpts.prevZ = actor.root.position.z;
          let resolved = worldApi.resolveCollision(nextX, nextZ, 0.52, actor.root.position.y, _colOpts);
          if (useWorldSteer) {
            const stepLen = speedMag * dt;
            let movedDist = Math.hypot(resolved.x - actor.root.position.x, resolved.z - actor.root.position.z);
            if (movedDist < stepLen * 0.35) {
              const baseSteerAng = Math.atan2(_moveDir.x, _moveDir.z);
              const steerAngles = [0.72, -0.72, 1.32, -1.32];
              for (let sa = 0; sa < steerAngles.length; sa++) {
                const ang = baseSteerAng + steerAngles[sa];
                const tx = actor.root.position.x + Math.sin(ang) * stepLen;
                const tz = actor.root.position.z + Math.cos(ang) * stepLen;
                const sr = worldApi.resolveCollision(tx, tz, 0.52, actor.root.position.y, _colOpts);
                const md = Math.hypot(sr.x - actor.root.position.x, sr.z - actor.root.position.z);
                if (md > movedDist + 0.002) {
                  movedDist = md;
                  resolved = sr;
                  _moveDir.set(Math.sin(ang), 0, Math.cos(ang));
                }
              }
            }
          }

          actor.root.position.x = resolved.x;
          actor.root.position.z = resolved.z;

          const targetYaw = Math.atan2(_moveDir.x, _moveDir.z);
          let diff = targetYaw - actor.root.rotation.y;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          actor.root.rotation.y += diff * (1 - Math.exp(-14 * dt));

          walkPhase += dt * (speedMag * 2.15);
          swimPhase += dt * (speedMag * 2.5 + 1.4);
        } else {
          speedMag += (0 - speedMag) * (1 - Math.exp(-10 * dt));
        }

        const waterSurfY = typeof worldApi.getWaterSurfaceY === 'function'
          ? worldApi.getWaterSurfaceY(actor.root.position, tNow)
          : null;
        inWater = Boolean(worldApi.isInPool && worldApi.isInPool(actor.root.position));
        if (inWater && typeof waterSurfY === 'number') {
          if (swimMode === 'dive') {
            const floorOrBedY = worldApi.groundHeightAt(actor.root.position.x, actor.root.position.z, actor.root.position.y);
            const inOceanDive = actor.root.position.z >= 59.2 && !(worldApi.superyacht && worldApi.superyacht.isInYachtPool && worldApi.superyacht.isInYachtPool(actor.root.position));
            const diveDepth = inOceanDive ? 0.52 : 0.36;
            actor.root.position.y = Math.max(floorOrBedY + 0.22, waterSurfY - diveDepth);
          } else {
            actor.root.position.y = waterSurfY;
          }
        } else {
          const groundIfDry = worldApi.groundHeightAt(actor.root.position.x, actor.root.position.z, Math.max(actor.root.position.y, 0.35));
          actor.root.position.y = worldApi.groundHeightAt(
            actor.root.position.x,
            actor.root.position.z,
            groundIfDry > 0.12 ? Math.max(actor.root.position.y, groundIfDry) : actor.root.position.y
          );
        }

        inWater = Boolean(worldApi.isInPool && worldApi.isInPool(actor.root.position));
        if (!inWater) swimMode = 'swim';
        syncSwimwearState(actor.root.position, inWater);
        if (inWater !== wasWater && typeof worldApi.triggerWaterSplash === 'function') {
          worldApi.triggerWaterSplash(actor.root.position.x, actor.root.position.z, 1.25);
        }
        if (inWater && !wasWater && window.CrownNeeds) {
          window.CrownNeeds.applyBoost({ fun: 4, hygiene: 4 });
        }

        const moveWeight = Math.min(1, speedMag / (inWater ? 2.4 : 4.2));
        if (inWater && (swimMode === 'dive' || swimMode === 'snorkel') && window.CrownAnim) {
          _swimPoseOpts.rigOffsetY = swimMode === 'dive' ? -0.14 : -0.20;
          window.CrownAnim.applyPose(actor, swimMode === 'dive' ? 'swim_dive' : 'snorkel', dt, tNow, _swimPoseOpts);
        } else if (inWater && window.CrownAnim && typeof window.CrownAnim.applySwimLocomotion === 'function') {
          window.CrownAnim.applySwimLocomotion(actor, dt, tNow, swimPhase, moveWeight, baseLeg, swimStyle);
        } else if (window.CrownAnim) {
          window.CrownAnim.applyLocomotion(actor, dt, tNow, walkPhase, moveWeight, baseLeg);
        }
        updateLivingSkin(actor, tNow, window.CrownGame && window.CrownGame.needs, inWater, speedMag);
      }

      if (actor.plumbob) {
        actor.plumbob.rotation.y = tNow * 1.4;
        actor.plumbob.position.y = baseLeg + 1.24 + Math.sin(tNow * 2.2) * 0.035;
      }

      if (window.CrownGame && window.CrownGame.world) {
        if (!window.CrownGame.world.playerPos) window.CrownGame.world.playerPos = {};
        window.CrownGame.world.playerPos.x = Math.round(actor.root.position.x * 100) * 0.01;
        window.CrownGame.world.playerPos.y = Math.round(actor.root.position.y * 100) * 0.01;
        window.CrownGame.world.playerPos.z = Math.round(actor.root.position.z * 100) * 0.01;
        window.CrownGame.world.playerYaw = Math.round(actor.root.rotation.y * 1000) * 0.001;
      }

      return {
        position: actor.root.position,
        yaw: actor.root.rotation.y,
        speed: speedMag,
        activity: currentActivity,
        transport: transport,
        inWater: inWater,
      };
    }

    function teleport(x, z, yaw, floorY) {
      if (transport) exitTransport();
      if (currentActivity) {
        clearActivityPose(false);
      }
      inWater = false;
      const targetY = worldApi.groundHeightAt(x, z, typeof floorY === 'number' ? floorY : actor.root.position.y);
      actor.root.position.set(x, targetY, z);
      if (typeof yaw === 'number') actor.root.rotation.y = yaw;
    }

    function dispose() {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      scene.remove(actor.root);
      actor.dispose();
    }

    return {
      actor: actor,
      setJoystick: setJoystick,
      setActivityPose: setActivityPose,
      clearActivityPose: clearActivityPose,
      getActivity: getActivity,
      enterCar: enterCar,
      setChauffeurRide: setChauffeurRide,
      addPassenger: addPassenger,
      removePassenger: removePassenger,
      getPassengers: getPassengers,
      clearPassengers: clearPassengers,
      toggleCarDoors: toggleCarDoors,
      enterBoat: enterBoat,
      setYachtCaptainCruise: setYachtCaptainCruise,
      takeBoatControl: takeBoatControl,
      setBoatReverse: setBoatReverse,
      addBoatPassenger: addBoatPassenger,
      removeBoatPassenger: removeBoatPassenger,
      getBoatPassengers: getBoatPassengers,
      enterJet: enterJet,
      setJetVertical: setJetVertical,
      setJetCaptainFlight: setJetCaptainFlight,
      takeJetControl: takeJetControl,
      addJetPassenger: addJetPassenger,
      removeJetPassenger: removeJetPassenger,
      getJetPassengers: getJetPassengers,
      mountHorse: mountHorse,
      walkOnYachtDeck: walkOnYachtDeck,
      exitTransport: exitTransport,
      getTransport: function () { return transport; },
      setTransportListener: setTransportListener,
      setCanterBoost: setCanterBoost,
      setSwimMode: setSwimMode,
      getSwimMode: getSwimMode,
      setSwimStyle: setSwimStyle,
      getSwimStyle: getSwimStyle,
      setSwimwearPreferred: setSwimwearPreferred,
      isInSwimwear: function () {
        return typeof actor.isInSwimwear === 'function' ? actor.isInSwimwear() : false;
      },
      isSwimming: function () {
        const p = currentActivity && currentActivity.pose;
        return inWater || p === 'swim' || p === 'swim_float' || p === 'swim_splash' || p === 'swim_dive' || p === 'snorkel';
      },
      isUnderwater: function () {
        const p = currentActivity && currentActivity.pose;
        return (inWater && swimMode === 'dive') || p === 'swim_dive';
      },
      markManualInput: markManualInput,
      getIdleDurationSec: getIdleDurationSec,
      setAutonomySteer: setAutonomySteer,
      setMovementLocked: setMovementLocked,
      exitPool: exitPool,
      updateLivingSkin: updateLivingSkin,
      update: update,
      teleport: teleport,
      dispose: dispose,
    };
  }

  window.CrownPlayer = {
    buildRoyalCharacterMesh: buildRoyalCharacterMesh,
    buildRoyalHorseMesh: buildRoyalHorseMesh,
    createController: createPlayerController,
    clearSharedCaches: clearSharedCaches,
  };
})();
