(function () {
  'use strict';

  window.CrownGame = window.CrownGame || {};

  function resolveOutfitPalette(wardrobe) {
    const W = window.CrownWardrobe;
    if (!W) {
      return {
        mode: 'fullbody',
        activeCategory: 'everyday',
        primary: '#ece8e2',
        secondary: '#cfa74e',
        accent: '#2b5ea8',
        trim: '#fffaf2',
        category: 'gowns',
        outfitId: 'versailles-ivory-gown',
        topId: 'corset-bodice',
        bottomId: 'tailored-trousers',
        topColor: '#efe9e0',
        bottomColor: '#2b3f63',
        topObj: null,
        bottomObj: null,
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
    const isSeparates = cfg.mode === 'separates';
    const topObj = (W.TOP_ITEMS || []).find(function (t) { return t.id === cfg.topId; }) || (W.TOP_ITEMS && W.TOP_ITEMS[0]) || null;
    const bottomObj = (W.BOTTOM_ITEMS || []).find(function (b) { return b.id === cfg.bottomId; }) || (W.BOTTOM_ITEMS && W.BOTTOM_ITEMS[0]) || null;
    return {
      mode: isSeparates ? 'separates' : 'fullbody',
      activeCategory: cfg.activeCategory || 'everyday',
      primary: isSeparates ? cfg.topColor : theme.primary,
      secondary: isSeparates ? cfg.bottomColor : theme.secondary,
      accent: isSeparates ? '#d4af55' : theme.accent,
      trim: isSeparates ? '#fffaf2' : (theme.trim || '#fffaf2'),
      category: isSeparates ? 'separates' : outfit.category,
      outfitId: isSeparates ? ('sep|' + cfg.topId + '|' + cfg.bottomId) : outfit.id,
      topId: cfg.topId,
      bottomId: cfg.bottomId,
      topColor: cfg.topColor,
      bottomColor: cfg.bottomColor,
      topObj: topObj,
      bottomObj: bottomObj,
      outfitObj: outfit,
    };
  }

  function resolveLookData(look) {
    const L = window.CrownLooks;
    const cfg = L ? L.clampLook(look || L.createDefaultLook()) : look || {};
    const skinPal = L && typeof L.getSkinPalette === 'function' ? L.getSkinPalette(cfg) : null;

    let lipHex = (skinPal && skinPal.lipNatural) || '#cc7b86';
    const isNaturalLip = !cfg.lipstick || cfg.lipstick === 'natural';
    if (!isNaturalLip && L && Array.isArray(L.LIPSTICK_SHADES)) {
      const foundLip = L.LIPSTICK_SHADES.find(function (item) {
        return item.id === cfg.lipstick;
      });
      if (foundLip) lipHex = foundLip.hex;
    } else if (skinPal) {
      lipHex = blendHexColors(skinPal.base, skinPal.lipNatural, cfg.gender === 'male' ? 0.58 : 0.80);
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

    let highlighterHex = '#fff4f6';
    let highlighterAlpha = 0.42;
    if (L && Array.isArray(L.HIGHLIGHTERS)) {
      const foundHl = L.HIGHLIGHTERS.find(function (item) {
        return item.id === cfg.highlighter;
      });
      if (foundHl) {
        highlighterHex = foundHl.hex;
        highlighterAlpha = foundHl.alpha;
      }
    }

    const fs = cfg.faceSliders || {};
    return {
      cfg: cfg,
      gender: cfg.gender || 'female',
      facialHair: cfg.facialHair || 'none',
      jawShape: cfg.jawShape || 'heart-taper',
      jawWidth: typeof fs.jawWidth === 'number' ? fs.jawWidth : 1.0,
      chinLength: typeof fs.chinLength === 'number' ? fs.chinLength : 1.0,
      cheekbones: typeof fs.cheekbones === 'number' ? fs.cheekbones : 1.0,
      foreheadHeight: typeof fs.foreheadHeight === 'number' ? fs.foreheadHeight : 1.0,
      noseShape: cfg.noseShape || 'classic',
      noseLength: typeof fs.noseLength === 'number' ? fs.noseLength : 1.0,
      bridgeWidth: typeof fs.bridgeWidth === 'number' ? fs.bridgeWidth : 1.0,
      noseWidth: typeof fs.noseWidth === 'number' ? fs.noseWidth : 1.0,
      noseBridge: typeof fs.noseBridge === 'number' ? fs.noseBridge : 1.0,
      noseTipSize: typeof fs.noseTipSize === 'number' ? fs.noseTipSize : 1.0,
      noseTipLift: typeof fs.noseTipLift === 'number' ? fs.noseTipLift : 0.0,
      lipShape: cfg.lipShape || 'cupid-bow',
      lipWidth: typeof fs.lipWidth === 'number' ? fs.lipWidth : 1.0,
      cupidsBow: typeof fs.cupidsBow === 'number' ? fs.cupidsBow : 1.0,
      smileLift: typeof fs.smileLift === 'number' ? fs.smileLift : 0.02,
      skinHex: (skinPal && skinPal.base) || '#f0cbb4',
      skinShadowHex: (skinPal && skinPal.shadow) || '#ca987b',
      skinHighlightHex: (skinPal && skinPal.highlight) || '#fde5d5',
      skinBlushTint: (skinPal && skinPal.blushTint) || '#df8b82',
      skinFinish: cfg.skinFinish || 'satin',
      blushId: cfg.blush || 'soft-rose',
      blushPlacement: cfg.blushPlacement || 'draped',
      blushHex: blushHex,
      blushIntensity: typeof cfg.blushIntensity === 'number' ? cfg.blushIntensity : 0.45,
      contourStyle: cfg.contourStyle || 'soft-sculpt',
      contourIntensity: typeof cfg.contourIntensity === 'number' ? cfg.contourIntensity : 0.42,
      highlighterId: cfg.highlighter || 'pearl-glow',
      highlighterHex: highlighterHex,
      highlighterAlpha: highlighterAlpha,
      highlightIntensity: typeof cfg.highlightIntensity === 'number' ? cfg.highlightIntensity : 0.56,
      hairRootHex: cfg.hairRootHex || '#a9854c',
      hairTipHex: cfg.hairTipHex || '#e9d39c',
      hairHighlightHex: cfg.hairHighlightHex || '#fff2cf',
      hairBlend: typeof cfg.hairBlend === 'number' ? cfg.hairBlend : 0.55,
      hairHighlightStrength: typeof cfg.hairHighlightStrength === 'number' ? cfg.hairHighlightStrength : 0.65,
      laidEdges: cfg.laidEdges || 'soft-baby-hairs',
      browColorHex: cfg.browColorHex || cfg.hairRootHex || '#a9854c',
      browThickness: typeof fs.browThickness === 'number' ? fs.browThickness : 1.0,
      browHeight: typeof fs.browHeight === 'number' ? fs.browHeight : 1.0,
      browArch: typeof fs.browArch === 'number' ? fs.browArch : 1.0,
      browSpacing: typeof fs.browSpacing === 'number' ? fs.browSpacing : 1.0,
      browTilt: typeof fs.browTilt === 'number' ? fs.browTilt : 0.0,
      eyeHex: eyeHex,
      eyeShape: cfg.eyeShape || 'almond',
      eyeSize: typeof fs.eyeSize === 'number' ? fs.eyeSize : 1.0,
      eyeSpacing: typeof fs.eyeSpacing === 'number' ? fs.eyeSpacing : 1.0,
      eyeTilt: typeof fs.eyeTilt === 'number' ? fs.eyeTilt : 0.0,
      eyeDepth: typeof cfg.eyeDepth === 'number' ? cfg.eyeDepth : 0.55,
      pupilShape: cfg.pupilShape || 'round',
      eyeliner: cfg.eyeliner || 'classic-wing',
      shadowHex: shadowHex,
      shadowAlpha: shadowAlpha,
      lipHex: lipHex,
      lipFinish: cfg.lipFinish || 'gloss',
      lipFullness: typeof fs.lipFullness === 'number' ? fs.lipFullness : 1.0,
      browStyle: cfg.browStyle || 'arched',
      freckles: cfg.freckles || 'none',
      mole: cfg.mole || 'none',
      scar: cfg.scar || 'none',
      skinDetail: cfg.skinDetail || 'smooth',
      bodyGlow: cfg.bodyGlow || 'none',
      bodyFreckles: cfg.bodyFreckles || 'none',
      bodyScar: cfg.bodyScar || 'none',
      bodyVitiligo: cfg.bodyVitiligo || 'none',
      tattoo: cfg.tattoo || 'none',
      earShape: cfg.earShape || 'classic',
      earSize: typeof fs.earSize === 'number' ? fs.earSize : 1.0,
      teethStyle: cfg.teethStyle || 'classic',
      lashStyle: cfg.lashStyle || 'wispy-mink',
      mascaraLevel: cfg.mascaraLevel || 'lush',
      walkStyle: cfg.walkStyle || (cfg.gender === 'male' ? 'masculine' : 'classic'),
      chestHair: cfg.chestHair || 'none',
      armHair: cfg.armHair || 'none',
      legHair: cfg.legHair || 'none',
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

  function blendHexColors(hexA, hexB, t) {
    const parse = function (h) {
      let clean = String(h || '#888888').replace('#', '');
      if (clean.length === 3) clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
      return [
        parseInt(clean.slice(0, 2), 16) || 0,
        parseInt(clean.slice(2, 4), 16) || 0,
        parseInt(clean.slice(4, 6), 16) || 0,
      ];
    };
    const a = parse(hexA);
    const b = parse(hexB);
    const k = Math.max(0, Math.min(1, Number(t) || 0));
    const toHex = function (v) {
      return Math.round(v).toString(16).padStart(2, '0');
    };
    return '#' + toHex(a[0] + (b[0] - a[0]) * k) + toHex(a[1] + (b[1] - a[1]) * k) + toHex(a[2] + (b[2] - a[2]) * k);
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
   * 1024x1024 (hero) / 256x256 (NPC) Sims 4 Alpha CC planar-projected face texture.
   * Front face vertices map cleanly into x=[0.14..0.86], y=[0.04..0.96]; coordinates exactly match 3D sculpt.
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
    const cx = vSize * 0.5;
    const isMale = lookInfo.gender === 'male';

    ctx.fillStyle = lookInfo.skinHex;
    ctx.fillRect(0, 0, vSize, vSize);

    // Alpha CC Volumetric Skin Luminance + Subsurface Hemoglobin Warmth (never chalky whitewash)
    const sFinish = lookInfo.skinFinish || 'satin';
    const faceGlow = ctx.createRadialGradient(cx, vSize * 0.48, vSize * 0.06, cx, vSize * 0.50, vSize * 0.39);
    faceGlow.addColorStop(0, hexToRgba(lookInfo.skinHighlightHex, sFinish === 'dewy' ? 0.22 : sFinish === 'velvet' ? 0.10 : 0.16));
    faceGlow.addColorStop(0.58, hexToRgba(lookInfo.skinHex, 0));
    faceGlow.addColorStop(1, hexToRgba(lookInfo.skinShadowHex, 0.36));
    ctx.fillStyle = faceGlow;
    ctx.fillRect(vSize * 0.08, 0, vSize * 0.84, vSize);

    // Living midface subsurface warmth (subtle peach-rose hemoglobin radiance across cheeks & bridge)
    const subWarmth = ctx.createRadialGradient(cx, vSize * 0.56, vSize * 0.04, cx, vSize * 0.56, vSize * 0.30);
    subWarmth.addColorStop(0, hexToRgba(lookInfo.skinBlushTint || lookInfo.blushHex, 0.12));
    subWarmth.addColorStop(0.65, hexToRgba(lookInfo.skinBlushTint || lookInfo.blushHex, 0.04));
    subWarmth.addColorStop(1, hexToRgba(lookInfo.skinHex, 0));
    ctx.fillStyle = subWarmth;
    ctx.beginPath();
    ctx.ellipse(cx, vSize * 0.56, vSize * 0.28, vSize * 0.20, 0, 0, Math.PI * 2);
    ctx.fill();

    // T-Zone forehead radiance + soft hairline perimeter shading
    const foreGlowA = sFinish === 'dewy' ? 0.24 : sFinish === 'velvet' ? 0.07 : 0.14;
    const foreGlow = ctx.createRadialGradient(cx, vSize * 0.26, 4, cx, vSize * 0.26, 68);
    foreGlow.addColorStop(0, hexToRgba(lookInfo.skinHighlightHex, foreGlowA));
    foreGlow.addColorStop(1, hexToRgba(lookInfo.skinHighlightHex, 0));
    ctx.fillStyle = foreGlow;
    ctx.beginPath();
    ctx.ellipse(cx, vSize * 0.26, 64, 34, 0, 0, Math.PI * 2);
    ctx.fill();

    // Organic fine dual-tone Alpha CC skin pore micro-grain on hero resolution (no boxy squares!)
    if (size >= 512) {
      for (let gi = 0; gi < 260; gi++) {
        const s1 = Math.sin(gi * 12.9898 + 0.5);
        const s2 = Math.cos(gi * 78.233 + 1.1);
        const gx = cx + s1 * 112;
        const gy = vSize * 0.50 + s2 * 132;
        const pr = 0.55 + (gi % 3) * 0.22;
        ctx.fillStyle = gi % 2 === 0
          ? hexToRgba(lookInfo.skinHighlightHex, sFinish === 'dewy' ? 0.055 : 0.036)
          : hexToRgba(lookInfo.skinShadowHex, 0.032);
        ctx.beginPath();
        ctx.arc(gx, gy, pr, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Exact UV-aligned anchors matching buildSculptedHeadGeometry
    const eyeY = vSize * 0.456;
    const eyeSep = vSize * 0.098 * lookInfo.eyeSpacing;
    const eyeScale = 0.96 + (lookInfo.eyeSize - 0.85) * 0.56;
    const rx = 27.5 * eyeScale;
    const ry = (lookInfo.eyeShape === 'doe' ? 18.8 : lookInfo.eyeShape === 'hooded' ? 13.5 : lookInfo.eyeShape === 'royal-wide' ? 17.8 : 16.5) * eyeScale;

    // Alpha CC Radiant Under-Eye Brightening + UV-Locked Cheek Hollow, Temple & V-Jawline Contour
    [-1, 1].forEach(function (side) {
      const ueGrad = ctx.createRadialGradient(cx + side * eyeSep, eyeY + ry * 1.45, 2, cx + side * eyeSep, eyeY + ry * 1.55, rx * 1.15);
      ueGrad.addColorStop(0, hexToRgba(lookInfo.skinHighlightHex, 0.24));
      ueGrad.addColorStop(0.65, hexToRgba(lookInfo.skinHighlightHex, 0.08));
      ueGrad.addColorStop(1, hexToRgba(lookInfo.skinHighlightHex, 0));
      ctx.fillStyle = ueGrad;
      ctx.beginPath();
      ctx.ellipse(cx + side * eyeSep * 0.96, eyeY + ry * 1.50, rx * 1.10, ry * 0.92, side * -0.15, 0, Math.PI * 2);
      ctx.fill();
    });

    const cStyle = lookInfo.contourStyle || 'soft-sculpt';
    const cInt = typeof lookInfo.contourIntensity === 'number' ? lookInfo.contourIntensity : 0.46;
    if (cStyle !== 'none' && cInt > 0.02) {
      const chA = cInt * (cStyle === 'chiseled-glam' ? 0.38 : 0.26);
      const contourShade = blendHexColors(lookInfo.skinShadowHex, '#3b1c15', 0.18);
      [-1, 1].forEach(function (side) {
        // Cheek hollow aligned with 3D hollowMask (vFrac=0.385, sinT=0.58 -> dx~83, y~0.665)
        const hollowGrad = ctx.createRadialGradient(cx + side * 86, vSize * 0.662, 5, cx + side * 82, vSize * 0.662, 50);
        hollowGrad.addColorStop(0, hexToRgba(contourShade, chA * 0.66));
        hollowGrad.addColorStop(0.65, hexToRgba(contourShade, chA * 0.24));
        hollowGrad.addColorStop(1, hexToRgba(contourShade, 0));
        ctx.fillStyle = hollowGrad;
        ctx.beginPath();
        ctx.ellipse(cx + side * 82, vSize * 0.662, 48, 20, side * -0.40, 0, Math.PI * 2);
        ctx.fill();

        const templeGrad = ctx.createRadialGradient(cx + side * 102, vSize * 0.305, 4, cx + side * 102, vSize * 0.305, 46);
        templeGrad.addColorStop(0, hexToRgba(contourShade, chA * 0.72));
        templeGrad.addColorStop(1, hexToRgba(contourShade, 0));
        ctx.fillStyle = templeGrad;
        ctx.beginPath();
        ctx.arc(cx + side * 102, vSize * 0.305, 46, 0, Math.PI * 2);
        ctx.fill();

        // Soft feathered V-line perimeter shadow sweeping along jaw outer edge
        const jawLineGrad = ctx.createLinearGradient(cx + side * 92, vSize * 0.77, cx + side * 36, vSize * 0.90);
        jawLineGrad.addColorStop(0, hexToRgba(lookInfo.skinShadowHex, chA * 0.78));
        jawLineGrad.addColorStop(1, hexToRgba(lookInfo.skinShadowHex, 0));
        ctx.fillStyle = jawLineGrad;
        ctx.beginPath();
        ctx.ellipse(cx + side * 66, vSize * 0.845, 44, 18, side * -0.44, 0, Math.PI * 2);
        ctx.fill();
      });

      const chinHl = ctx.createRadialGradient(cx, vSize * 0.868, 2, cx, vSize * 0.868, 20);
      chinHl.addColorStop(0, hexToRgba(lookInfo.skinHighlightHex, sFinish === 'dewy' ? 0.30 : 0.22));
      chinHl.addColorStop(1, hexToRgba(lookInfo.skinHighlightHex, 0));
      ctx.fillStyle = chinHl;
      ctx.beginPath();
      ctx.ellipse(cx, vSize * 0.868, 18, 11, 0, 0, Math.PI * 2);
      ctx.fill();

      const jawShadow = ctx.createLinearGradient(cx, vSize * 0.895, cx, vSize * 0.975);
      jawShadow.addColorStop(0, hexToRgba(lookInfo.skinShadowHex, 0));
      jawShadow.addColorStop(1, hexToRgba(lookInfo.skinShadowHex, chA * 1.15));
      ctx.fillStyle = jawShadow;
      ctx.fillRect(cx - 108, vSize * 0.895, 216, vSize * 0.08);
    }

    // Airbrushed Cheekbone Blush (Draped / Soft Apples / Sun-Kissed W / High Editorial)
    const bPlace = lookInfo.blushPlacement || 'draped';
    const rosyExtra = lookInfo.skinDetail === 'rosy-flushed' ? 0.26 : 0;
    const effectiveBlushInt = lookInfo.blushId === 'none'
      ? rosyExtra
      : Math.min(1, (lookInfo.blushIntensity || 0) + rosyExtra * 0.5);
    if (effectiveBlushInt > 0.02) {
      const rawBlushHex = lookInfo.blushId === 'none' ? (lookInfo.skinBlushTint || lookInfo.blushHex) : lookInfo.blushHex;
      const adaptiveBlushHex = blendHexColors(rawBlushHex, lookInfo.skinShadowHex, 0.14);
      const bAlpha = Math.min(0.68, effectiveBlushInt * 0.58);
      [-1, 1].forEach(function (side) {
        const bx = cx + side * vSize * (bPlace === 'high-editorial' ? 0.156 : bPlace === 'apples' ? 0.122 : 0.140);
        const by = vSize * (bPlace === 'high-editorial' ? 0.538 : bPlace === 'apples' ? 0.576 : 0.564);
        const brx = bPlace === 'draped' ? 48 : bPlace === 'high-editorial' ? 40 : 40;
        const bry = bPlace === 'draped' ? 24 : bPlace === 'high-editorial' ? 21 : 32;
        const bRot = bPlace === 'draped' ? side * -0.34 : bPlace === 'high-editorial' ? side * -0.46 : side * -0.14;
        const bg = ctx.createRadialGradient(bx, by, 3, bx, by, brx);
        bg.addColorStop(0, hexToRgba(adaptiveBlushHex, bAlpha));
        bg.addColorStop(0.62, hexToRgba(adaptiveBlushHex, bAlpha * 0.40));
        bg.addColorStop(1, hexToRgba(adaptiveBlushHex, 0));
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.ellipse(bx, by, brx, bry, bRot, 0, Math.PI * 2);
        ctx.fill();
      });
      if (bPlace === 'sun-kissed' || lookInfo.skinDetail === 'rosy-flushed') {
        const noseBlush = ctx.createRadialGradient(cx, vSize * 0.586, 2, cx, vSize * 0.586, 28);
        noseBlush.addColorStop(0, hexToRgba(adaptiveBlushHex, Math.min(0.42, bAlpha * 0.72)));
        noseBlush.addColorStop(1, hexToRgba(adaptiveBlushHex, 0));
        ctx.fillStyle = noseBlush;
        ctx.beginPath();
        ctx.ellipse(cx, vSize * 0.586, 28, 13, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Cheekbone Ridge & Inner Eye Tear-Duct Alpha CC Highlighter
    const hlStr = (lookInfo.highlighterAlpha || 0) * (lookInfo.highlightIntensity !== undefined ? lookInfo.highlightIntensity : 0.56) * 1.45 * (sFinish === 'dewy' ? 1.18 : 1.0);
    if (hlStr > 0.02) {
      const hlCol = lookInfo.highlighterHex || lookInfo.skinHighlightHex;
      [-1, 1].forEach(function (side) {
        const hx = cx + side * vSize * 0.145;
        const hy = vSize * 0.536;
        const hg = ctx.createRadialGradient(hx, hy, 2, hx, hy, 28);
        hg.addColorStop(0, hexToRgba(hlCol, Math.min(0.72, hlStr)));
        hg.addColorStop(0.55, hexToRgba(hlCol, Math.min(0.28, hlStr * 0.40)));
        hg.addColorStop(1, hexToRgba(hlCol, 0));
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.ellipse(hx, hy, 28, 11.5, side * -0.32, 0, Math.PI * 2);
        ctx.fill();

        // Subtle inner eye tear-duct shimmer
        const ix = cx + side * (eyeSep - rx * 0.92);
        const iy = eyeY + 1.5;
        const ig = ctx.createRadialGradient(ix, iy, 0.5, ix, iy, 8.5);
        ig.addColorStop(0, hexToRgba(hlCol, Math.min(0.58, hlStr * 0.72)));
        ig.addColorStop(1, hexToRgba(hlCol, 0));
        ctx.fillStyle = ig;
        ctx.beginPath();
        ctx.arc(ix, iy, 8.5, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Sculpted UV-exact Alpha CC nose bridge contour, exclamation highlight, tip glow, columella shadow & nostrils
    const nLen = lookInfo.noseLength || 1.0;
    const bw = lookInfo.bridgeWidth || 1.0;
    const nw = lookInfo.noseWidth || 1.0;
    const nTipSz = lookInfo.noseTipSize || 1.0;
    const nTipLift = lookInfo.noseTipLift || 0.0;
    const nShape = lookInfo.noseShape || 'classic';
    const noseShapeW = nShape === 'delicate' ? 0.86 : nShape === 'button' ? 1.08 : nShape === 'upturned-pixie' ? 0.90 : 1.0;
    const noseTipVFrac = 0.436 - (nLen - 1.0) * 0.056 + nTipLift * 0.045;
    const tipY3d = -Math.cos(noseTipVFrac * Math.PI) * 0.114;
    const noseTipY = (1 - (tipY3d + 0.120) / 0.240) * vSize;
    const radixVFrac = 0.524;
    const radixY3d = -Math.cos(radixVFrac * Math.PI) * 0.114;
    const noseRadixY = (1 - (radixY3d + 0.120) / 0.240) * vSize;
    const nostrilVFrac = noseTipVFrac - 0.011;
    const nostrilY3d = -Math.cos(nostrilVFrac * Math.PI) * 0.114;
    const nostrilY = (1 - (nostrilY3d + 0.120) / 0.240) * vSize;

    // Soft airbrushed lateral bridge shading + alar crease curve aligned cleanly with 3D wings
    const noseSideBase = (cStyle !== 'none' && cInt > 0.02) ? cInt * (cStyle === 'nose-cheek-blend' ? 0.46 : 0.30) : 0.16;
    [-1, 1].forEach(function (side) {
      ctx.strokeStyle = hexToRgba(lookInfo.skinShadowHex, noseSideBase);
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx + side * (11.2 * bw * noseShapeW), noseRadixY + 2);
      ctx.quadraticCurveTo(cx + side * (8.4 * bw * noseShapeW), (noseRadixY + noseTipY) * 0.52, cx + side * (9.2 * bw * noseShapeW), noseTipY - 4);
      ctx.stroke();

      // Alar-facial groove outside each 3D nostril wing (dx ~ 17.5px)
      ctx.strokeStyle = hexToRgba(lookInfo.skinShadowHex, Math.max(0.24, noseSideBase * 1.15));
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(cx + side * (14.5 * nw * noseShapeW), nostrilY - 2, 5.8 * nw, side > 0 ? -0.65 : Math.PI - 0.65, side > 0 ? 0.95 : Math.PI + 0.95);
      ctx.stroke();
    });

    // Alpha CC "exclamation point" bridge line + supratip break + luminous rounded tip highlight
    const noseBridgeW = (nShape === 'delicate' ? 3.2 : 4.2) * bw * noseShapeW;
    const noseBridge = ctx.createLinearGradient(cx, noseRadixY + 2, cx, noseTipY - 6);
    noseBridge.addColorStop(0, hexToRgba(lookInfo.skinHighlightHex, 0.16));
    noseBridge.addColorStop(0.55, hexToRgba(lookInfo.skinHighlightHex, 0.56));
    noseBridge.addColorStop(1, hexToRgba(lookInfo.skinHighlightHex, 0.12));
    ctx.strokeStyle = noseBridge;
    ctx.lineWidth = noseBridgeW;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, noseRadixY + 4);
    ctx.lineTo(cx, noseTipY - 8);
    ctx.stroke();

    ctx.fillStyle = hexToRgba(lookInfo.highlighterHex || lookInfo.skinHighlightHex, Math.max(0.46, Math.min(0.76, 0.42 + hlStr * 0.44)));
    ctx.beginPath();
    ctx.ellipse(cx, noseTipY, 5.2 * nTipSz * noseShapeW, 3.8 * nTipSz, 0, 0, Math.PI * 2);
    ctx.fill();

    // Soft columella / subnasale under-shadow + tucked anatomical nostrils
    const colShadow = ctx.createRadialGradient(cx, nostrilY + 2.5, 2, cx, nostrilY + 2.5, 19 * nw);
    colShadow.addColorStop(0, hexToRgba(lookInfo.skinShadowHex, 0.36));
    colShadow.addColorStop(1, hexToRgba(lookInfo.skinShadowHex, 0));
    ctx.fillStyle = colShadow;
    ctx.beginPath();
    ctx.ellipse(cx, nostrilY + 2.5, 18.5 * nw * noseShapeW, 6.2, 0, 0, Math.PI * 2);
    ctx.fill();

    const nostrilDarkHex = blendHexColors(lookInfo.skinShadowHex, '#1c0b09', 0.42);
    ctx.fillStyle = hexToRgba(nostrilDarkHex, 0.72);
    [-1, 1].forEach(function (sd) {
      ctx.beginPath();
      ctx.ellipse(cx + sd * 9.4 * nw * noseShapeW, nostrilY + 2.2, 3.6 * nw, 1.85, sd * 0.32, 0, Math.PI * 2);
      ctx.fill();
    });

    // Skin Details: Artistic Vitiligo, Cheek Dimples, Smile Lines, Under-Eye Depth, Mature Creases
    if (lookInfo.skinDetail === 'vitiligo') {
      const vitCol = blendHexColors(lookInfo.skinHighlightHex, '#fff9f4', 0.68);
      const vitEdge = blendHexColors(lookInfo.skinShadowHex, lookInfo.skinHex, 0.42);
      [
        [cx - 64, vSize * 0.55, 34, 24, 0.32],
        [cx - 82, vSize * 0.61, 19, 15, -0.22],
        [cx + 46, vSize * 0.34, 26, 16, -0.25],
        [cx + 18, vSize * 0.80, 20, 13, 0.16],
      ].forEach(function (vp) {
        const vg = ctx.createRadialGradient(vp[0], vp[1], 5, vp[0], vp[1], vp[2]);
        vg.addColorStop(0, hexToRgba(vitCol, 0.82));
        vg.addColorStop(0.74, hexToRgba(vitCol, 0.60));
        vg.addColorStop(0.92, hexToRgba(vitEdge, 0.22));
        vg.addColorStop(1, hexToRgba(vitCol, 0));
        ctx.fillStyle = vg;
        ctx.beginPath();
        ctx.ellipse(vp[0], vp[1], vp[2], vp[3], vp[4], 0, Math.PI * 2);
        ctx.fill();
      });
    }
    if (lookInfo.skinDetail === 'cheek-dimples' || lookInfo.skinDetail === 'smile-lines') {
      [-1, 1].forEach(function (sd) {
        const dx = cx + sd * 45;
        const dy = vSize * 0.685;
        ctx.strokeStyle = hexToRgba(lookInfo.skinShadowHex, 0.42);
        ctx.lineWidth = 2.0;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(dx, dy, 6.2, sd > 0 ? -0.9 : Math.PI - 0.9, sd > 0 ? 0.9 : Math.PI + 0.9);
        ctx.stroke();
      });
    }
    if (lookInfo.skinDetail === 'smile-lines' || lookInfo.skinDetail === 'mature-creases') {
      const isMature = lookInfo.skinDetail === 'mature-creases';
      [-1, 1].forEach(function (sd) {
        ctx.strokeStyle = hexToRgba(lookInfo.skinShadowHex, isMature ? 0.54 : 0.34);
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx + sd * 18, noseTipY + 4);
        ctx.quadraticCurveTo(cx + sd * 39, vSize * 0.67, cx + sd * 34, vSize * 0.75);
        ctx.stroke();
        ctx.strokeStyle = hexToRgba(lookInfo.skinHighlightHex, isMature ? 0.26 : 0.16);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(cx + sd * 20, noseTipY + 4);
        ctx.quadraticCurveTo(cx + sd * 41, vSize * 0.67, cx + sd * 36, vSize * 0.75);
        ctx.stroke();

        if (isMature) {
          ctx.strokeStyle = hexToRgba(lookInfo.skinShadowHex, 0.36);
          ctx.lineWidth = 1.4;
          [-4, 4].forEach(function (dyOff) {
            ctx.beginPath();
            ctx.moveTo(cx + sd * (eyeSep + rx * 0.88), eyeY + 2);
            ctx.lineTo(cx + sd * (eyeSep + rx * 1.24), eyeY + dyOff);
            ctx.stroke();
          });
        }
      });
      if (isMature) {
        ctx.strokeStyle = hexToRgba(lookInfo.skinShadowHex, 0.32);
        ctx.lineWidth = 1.6;
        for (let fi = 0; fi < 2; fi++) {
          ctx.beginPath();
          ctx.moveTo(cx - 48, vSize * (0.28 + fi * 0.04));
          ctx.quadraticCurveTo(cx, vSize * (0.27 + fi * 0.04), cx + 48, vSize * (0.28 + fi * 0.04));
          ctx.stroke();
        }
      }
    }
    if (lookInfo.skinDetail === 'eye-bags' || lookInfo.skinDetail === 'mature-creases') {
      ctx.strokeStyle = hexToRgba(blendHexColors(lookInfo.skinShadowHex, '#59333e', 0.24), 0.42);
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      [-1, 1].forEach(function (sd) {
        ctx.beginPath();
        ctx.moveTo(cx + sd * (eyeSep - rx * 0.75), eyeY + ry * 1.15);
        ctx.quadraticCurveTo(cx + sd * eyeSep, eyeY + ry * 1.55, cx + sd * (eyeSep + rx * 0.75), eyeY + ry * 1.05);
        ctx.stroke();
      });
    }

    // Layered Healing Tissue Scars (Brow Nick / Cheek Line / Nose Bridge / Lip Scar)
    if (lookInfo.scar && lookInfo.scar !== 'none') {
      const drawFaceScar = function (x0, y0, x1, y1) {
        ctx.lineCap = 'round';
        ctx.strokeStyle = hexToRgba(blendHexColors(lookInfo.skinShadowHex, '#753c42', 0.35), 0.52);
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();

        ctx.strokeStyle = hexToRgba(blendHexColors(lookInfo.skinHighlightHex, '#f8deda', 0.48), 0.80);
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };
      if (lookInfo.scar === 'brow-nick') {
        drawFaceScar(cx + eyeSep - 4, eyeY - ry * 2.2, cx + eyeSep + 8, eyeY - ry * 0.9);
      } else if (lookInfo.scar === 'cheek-line') {
        drawFaceScar(cx - 66, vSize * 0.54, cx - 44, vSize * 0.66);
      } else if (lookInfo.scar === 'nose-bridge') {
        drawFaceScar(cx - 10, (noseRadixY + noseTipY) * 0.50 - 3, cx + 11, (noseRadixY + noseTipY) * 0.50 + 5);
      }
    }

    // Organic Multi-Tone Golden-Cinnamon Freckles
    if (lookInfo.freckles && lookInfo.freckles !== 'none') {
      const fHexA = blendHexColors(lookInfo.skinShadowHex, '#7a4120', 0.48);
      const fHexB = blendHexColors(lookInfo.skinShadowHex, '#9d6237', 0.36);
      const count =
        lookInfo.freckles === 'light-nose' ? 14 : lookInfo.freckles === 'faux-freckles' ? 22 : lookInfo.freckles === 'sun-kissed' ? 32 : 48;
      const spreadX = lookInfo.freckles === 'light-nose' ? 24 : lookInfo.freckles === 'faux-freckles' ? 54 : 74;
      const spreadY = lookInfo.freckles === 'full-cheek' ? 20 : 12;
      const baseFreckleY = (noseRadixY + noseTipY) * 0.58;
      for (let i = 0; i < count; i++) {
        const s1 = Math.sin(i * 17.3 + 1.2);
        const s2 = Math.cos(i * 9.7 + 0.6);
        const fx = cx + s1 * spreadX;
        const fy = baseFreckleY + s2 * spreadY + Math.abs(s1) * 10;
        const fr = 1.05 + (i % 3) * 0.45;
        ctx.fillStyle = hexToRgba(i % 2 === 0 ? fHexA : fHexB, 0.36 + (i % 4) * 0.08);
        ctx.beginPath();
        ctx.arc(fx, fy, fr, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Soft Pigmented Beauty Marks / Moles
    if (lookInfo.mole && lookInfo.mole !== 'none') {
      const paintMole = function (mx, my, rad) {
        const mg = ctx.createRadialGradient(mx, my, rad * 0.25, mx, my, rad * 1.4);
        mg.addColorStop(0, '#281410');
        mg.addColorStop(0.65, '#47271e');
        mg.addColorStop(1, 'rgba(71, 39, 30, 0)');
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(mx, my, rad * 1.4, 0, Math.PI * 2);
        ctx.fill();
      };
      if (lookInfo.mole === 'cheek-left') {
        paintMole(cx - 46, vSize * 0.556, 2.5);
      } else if (lookInfo.mole === 'lip-corner') {
        paintMole(cx + 35, vSize * 0.680, 2.5);
      } else if (lookInfo.mole === 'brow-arch') {
        paintMole(cx + 56, eyeY - 32, 2.5);
      } else if (lookInfo.mole === 'under-eye') {
        paintMole(cx - 52, eyeY + 14, 2.3);
      } else if (lookInfo.mole === 'dual-signature') {
        paintMole(cx - 46, vSize * 0.556, 2.4);
        paintMole(cx + 35, vSize * 0.680, 2.1);
      }
    }

    // High-Definition Living Eyes & Alpha CC Brow-Bone Highlight + Layered Eyeshadow
    const depth = typeof lookInfo.eyeDepth === 'number' ? lookInfo.eyeDepth : 0.55;
    const baseTilt = lookInfo.eyeShape === 'cat-eye' ? -0.14 : lookInfo.eyeShape === 'doe' ? 0.03 : -0.05;
    const tiltAngle = baseTilt + (lookInfo.eyeTilt || 0);
    const browHeightShift = ((lookInfo.browHeight || 1.0) - 1.0) * 18;
    const isCutCrease = lookInfo.cfg && lookInfo.cfg.eyeshadow === 'cut-crease-glam';

    [-1, 1].forEach(function (side) {
      const ex = cx + side * eyeSep;
      ctx.save();
      ctx.translate(ex, eyeY);
      ctx.rotate(side * tiltAngle);

      // Soft brow-bone concealer/highlight glow right under the 3D microbladed brow (no flat painted double-brow!)
      const browBone = ctx.createRadialGradient(side * rx * 0.16, -ry * 1.46 - browHeightShift, 2, side * rx * 0.16, -ry * 1.46 - browHeightShift, rx * 1.05);
      browBone.addColorStop(0, hexToRgba(lookInfo.highlighterHex || lookInfo.skinHighlightHex, Math.max(0.26, hlStr * 0.64)));
      browBone.addColorStop(0.65, hexToRgba(lookInfo.skinHighlightHex, 0.10));
      browBone.addColorStop(1, hexToRgba(lookInfo.skinHighlightHex, 0));
      ctx.fillStyle = browBone;
      ctx.beginPath();
      ctx.ellipse(side * rx * 0.16, -ry * 1.46 - browHeightShift, rx * 1.02, ry * 0.54, 0, 0, Math.PI * 2);
      ctx.fill();

      // Subtle warm brow-ridge shadow softly grounding the 3D microbladed eyebrow hairs
      const browBed = ctx.createLinearGradient(-side * rx * 0.72, -ry * 2.15 - browHeightShift, side * rx * 0.92, -ry * 2.02 - browHeightShift);
      browBed.addColorStop(0, hexToRgba(lookInfo.skinShadowHex, 0));
      browBed.addColorStop(0.32, hexToRgba(lookInfo.skinShadowHex, 0.12));
      browBed.addColorStop(0.75, hexToRgba(lookInfo.skinShadowHex, 0.14));
      browBed.addColorStop(1, hexToRgba(lookInfo.skinShadowHex, 0));
      ctx.fillStyle = browBed;
      ctx.beginPath();
      ctx.ellipse(side * rx * 0.08, -ry * 2.08 - browHeightShift, rx * 0.88, ry * 0.28, 0, 0, Math.PI * 2);
      ctx.fill();

      // Rich Alpha CC orbital socket shadow + outer-V shading & inner-lid shimmer
      const sock = ctx.createRadialGradient(side * rx * 0.22, -3, rx * 0.24, 0, -2, rx * 1.62);
      sock.addColorStop(0, hexToRgba(lookInfo.shadowHex, Math.max(0.28 + depth * 0.28, lookInfo.shadowAlpha * 1.15)));
      sock.addColorStop(0.60, hexToRgba(lookInfo.shadowHex, Math.max(0.12, lookInfo.shadowAlpha * 0.52)));
      sock.addColorStop(1, hexToRgba(lookInfo.skinHex, 0));
      ctx.fillStyle = sock;
      ctx.beginPath();
      ctx.ellipse(0, -2, rx * 1.56, ry * 1.58, 0, 0, Math.PI * 2);
      ctx.fill();

      if (isCutCrease) {
        ctx.fillStyle = hexToRgba(lookInfo.skinHighlightHex, 0.48);
        ctx.beginPath();
        ctx.ellipse(-side * rx * 0.12, -ry * 0.35, rx * 0.84, ry * 0.64, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (!isMale) {
        const lidSheen = ctx.createRadialGradient(-side * rx * 0.14, -ry * 0.25, 2, -side * rx * 0.14, -ry * 0.25, rx * 0.72);
        lidSheen.addColorStop(0, hexToRgba(lookInfo.highlighterHex || lookInfo.skinHighlightHex, 0.28));
        lidSheen.addColorStop(1, hexToRgba(lookInfo.skinHighlightHex, 0));
        ctx.fillStyle = lidSheen;
        ctx.beginPath();
        ctx.ellipse(-side * rx * 0.14, -ry * 0.25, rx * 0.72, ry * 0.50, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crease shadow arc
      ctx.strokeStyle = hexToRgba(lookInfo.skinShadowHex, 0.44 + depth * 0.30);
      ctx.lineWidth = isCutCrease ? 2.8 : 2.2;
      ctx.beginPath();
      ctx.moveTo(-rx * 0.94, -ry * 0.76);
      ctx.quadraticCurveTo(0, -ry * 1.62, rx * 1.0, -ry * 0.68);
      ctx.stroke();

      // Orbital aperture background + tear duct corner + inner-corner highlight gleam
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(-rx, 1);
      ctx.bezierCurveTo(-rx * 0.48, -ry * 1.06, rx * 0.48, -ry * 1.06, rx, 0);
      ctx.bezierCurveTo(rx * 0.46, ry * 0.94, -rx * 0.46, ry * 0.94, -rx, 1);
      ctx.closePath();

      const socketCup = ctx.createRadialGradient(0, 0, rx * 0.14, 0, 0, rx * 1.02);
      socketCup.addColorStop(0, hexToRgba(lookInfo.skinShadowHex, 0.16));
      socketCup.addColorStop(0.75, hexToRgba(lookInfo.skinShadowHex, 0.12));
      socketCup.addColorStop(1, hexToRgba(lookInfo.skinHex, 0.04));
      ctx.fillStyle = socketCup;
      ctx.fill();
      ctx.clip();

      ctx.fillStyle = 'rgba(218, 134, 144, 0.64)';
      ctx.beginPath();
      ctx.arc(-side * rx * 0.86, 0.5, rx * 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (hlStr > 0.08 && !isMale) {
        ctx.fillStyle = hexToRgba(lookInfo.highlighterHex || '#fff4f6', Math.min(0.62, hlStr * 0.72));
        ctx.beginPath();
        ctx.arc(-side * rx * 0.94, 0.5, rx * 0.14, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crisp soft upper lash-socket shading (3D openUpperLid & upperLiner render the razor-sharp lashline in front)
      const elStyle = lookInfo.eyeliner || 'classic-wing';
      ctx.strokeStyle = elStyle === 'tightline-soft' ? 'rgba(28, 18, 22, 0.30)' : 'rgba(18, 10, 14, 0.42)';
      ctx.lineWidth = elStyle === 'none' ? 1.6 : elStyle === 'smoky-kohl' ? 3.8 : 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-rx * 0.90, 1);
      ctx.bezierCurveTo(-rx * 0.45, -ry * 1.04, rx * 0.45, -ry * 1.04, rx * 0.94, 0);
      if (elStyle === 'classic-wing') {
        ctx.lineTo(rx + side * 8.5, -6.5);
      } else if (elStyle === 'editorial-flick') {
        ctx.lineTo(rx + side * 12, -10);
      }
      ctx.stroke();

      // Lower Lash Soft Shadow
      ctx.strokeStyle = elStyle === 'smoky-kohl' ? 'rgba(28, 18, 22, 0.46)' : 'rgba(42, 26, 30, 0.24)';
      ctx.lineWidth = elStyle === 'smoky-kohl' ? 2.4 : 1.5;
      ctx.beginPath();
      ctx.moveTo(-rx * 0.72, ry * 0.45);
      ctx.quadraticCurveTo(0, ry * 0.95, rx * 0.76, ry * 0.38);
      ctx.stroke();

      ctx.restore();
    });

    // UV-Exact Sculpted Alpha CC Cupid's Bow Ombré Lips, Oral Commissures & Finish
    const lipCreaseVFrac = 0.362;
    const lipCreaseY3d = -Math.cos(lipCreaseVFrac * Math.PI) * 0.114;
    const lipY = (1 - (lipCreaseY3d + 0.120) / 0.240) * vSize; // exact 358.15px on 512 grid
    const lShape = lookInfo.lipShape || 'cupid-bow';
    const smileLift = typeof lookInfo.smileLift === 'number' ? lookInfo.smileLift : 0.02;
    const cupidsBow = typeof lookInfo.cupidsBow === 'number' ? lookInfo.cupidsBow : 1.0;
    const lipWMult =
      (lShape === 'rosebud' ? 0.86 : lShape === 'wide-smile' ? 1.12 : lShape === 'full-plush' ? 1.06 : lShape === 'heart-pout' ? 0.92 : 0.99) *
      (lookInfo.lipWidth || 1.0) *
      (1 + Math.max(0, smileLift) * 0.16);
    const lipShapeArch =
      lShape === 'heart-pout' ? 1.24 : lShape === 'cupid-bow' ? 1.16 : lShape === 'sculpted-matte' ? 1.10 : lShape === 'wide-smile' ? 0.88 : 0.98;
    const bowArch = lipShapeArch * cupidsBow;
    const lipW = 30.2 * lipWMult;
    const lipH = 12.6 * (lShape === 'full-plush' || lShape === 'heart-pout' ? 1.14 : 1.0) * (0.85 + lookInfo.lipFullness * 0.22);
    const cornerDy = -(smileLift + (lShape === 'wide-smile' ? 0.028 : 0)) * 14.5;

    const lipUpperHex = blendHexColors(lookInfo.lipHex, '#2c0b14', 0.24);
    const lipPillowHex = blendHexColors(lookInfo.lipHex, '#fff0f3', 0.22);
    const lipLinerHex = blendHexColors(lookInfo.lipHex, '#380d18', 0.38);
    const lFin = lookInfo.lipFinish || 'gloss';

    // Mentolabial under-lip chin shadow for 3D pillow depth
    const underLipShadow = ctx.createRadialGradient(cx, lipY + lipH * 1.62, 2, cx, lipY + lipH * 1.62, lipW * 0.82);
    underLipShadow.addColorStop(0, hexToRgba(lookInfo.skinShadowHex, 0.44));
    underLipShadow.addColorStop(1, hexToRgba(lookInfo.skinShadowHex, 0));
    ctx.fillStyle = underLipShadow;
    ctx.beginPath();
    ctx.ellipse(cx, lipY + lipH * 1.62, lipW * 0.78, lipH * 0.68, 0, 0, Math.PI * 2);
    ctx.fill();

    // Soft oral commissure corner dimple pockets + subtle corner cheek bounce
    [-1, 1].forEach(function (side) {
      const comX = cx + side * (lipW * 1.01);
      const comY = lipY + cornerDy;
      const comShadow = ctx.createRadialGradient(comX, comY, 0.5, comX, comY, 6.8);
      comShadow.addColorStop(0, hexToRgba(lookInfo.skinShadowHex, 0.48));
      comShadow.addColorStop(1, hexToRgba(lookInfo.skinShadowHex, 0));
      ctx.fillStyle = comShadow;
      ctx.beginPath();
      ctx.arc(comX, comY, 6.8, 0, Math.PI * 2);
      ctx.fill();
    });

    // Upper lip vermilion with defined Cupid's bow peaks, central V-dip & tapered wings
    const upperGrad = ctx.createLinearGradient(0, lipY - lipH * bowArch, 0, lipY + 2);
    upperGrad.addColorStop(0, hexToRgba(lipUpperHex, 0.84));
    upperGrad.addColorStop(0.55, hexToRgba(lipUpperHex, 0.96));
    upperGrad.addColorStop(1, hexToRgba(blendHexColors(lookInfo.lipHex, '#260810', 0.36), 0.98));
    ctx.fillStyle = upperGrad;
    ctx.beginPath();
    ctx.moveTo(cx - lipW, lipY + cornerDy);
    ctx.quadraticCurveTo(cx - lipW * 0.44, lipY - lipH * bowArch * 0.95 + cornerDy * 0.25, cx - lipW * 0.16, lipY - lipH * bowArch * 0.78);
    ctx.quadraticCurveTo(cx, lipY - lipH * (0.36 / Math.max(0.75, Math.sqrt(cupidsBow))), cx + lipW * 0.16, lipY - lipH * bowArch * 0.78);
    ctx.quadraticCurveTo(cx + lipW * 0.44, lipY - lipH * bowArch * 0.95 + cornerDy * 0.25, cx + lipW, lipY + cornerDy);
    ctx.quadraticCurveTo(cx, lipY + 1.8, cx - lipW, lipY + cornerDy);
    ctx.closePath();
    ctx.fill();

    // Lower lip plush pillow gradient (soft berry center -> luminous pillow crest -> contoured lower edge)
    const lowerGrad = ctx.createLinearGradient(0, lipY, 0, lipY + lipH * 1.62);
    lowerGrad.addColorStop(0, hexToRgba(blendHexColors(lookInfo.lipHex, '#2b0912', 0.22), 0.98));
    lowerGrad.addColorStop(0.46, hexToRgba(lipPillowHex, 0.96));
    lowerGrad.addColorStop(0.84, hexToRgba(lookInfo.lipHex, 0.92));
    lowerGrad.addColorStop(1, hexToRgba(lipUpperHex, 0.78));
    ctx.fillStyle = lowerGrad;
    ctx.beginPath();
    ctx.moveTo(cx - lipW * 0.94, lipY + cornerDy);
    ctx.bezierCurveTo(cx - lipW * 0.46, lipY + lipH * 1.66, cx + lipW * 0.46, lipY + lipH * 1.66, cx + lipW * 0.94, lipY + cornerDy);
    ctx.quadraticCurveTo(cx, lipY + 1.4, cx - lipW * 0.94, lipY + cornerDy);
    ctx.closePath();
    ctx.fill();

    // Inner oral ombré berry tint + fine Alpha CC vertical micro-lip creases
    const innerTint = ctx.createRadialGradient(cx, lipY + 0.8, 1.5, cx, lipY + 1.2, lipW * 0.64);
    innerTint.addColorStop(0, 'rgba(58, 10, 22, 0.36)');
    innerTint.addColorStop(1, 'rgba(58, 10, 22, 0)');
    ctx.fillStyle = innerTint;
    ctx.beginPath();
    ctx.ellipse(cx, lipY + 1.0, lipW * 0.62, lipH * 0.60, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = lFin === 'gloss' ? 'rgba(42, 14, 20, 0.11)' : 'rgba(42, 14, 20, 0.20)';
    ctx.lineWidth = 0.82;
    for (let li = -5; li <= 5; li++) {
      const lx = cx + li * (lipW * 0.13);
      const tCur = Math.abs(li) / 5;
      const creaseLen = lipH * (1.06 - tCur * 0.48);
      ctx.beginPath();
      ctx.moveTo(lx, lipY + 1.2 + cornerDy * tCur * 0.6);
      ctx.quadraticCurveTo(lx + li * 0.35, lipY + creaseLen * 0.55, lx + li * 0.2, lipY + creaseLen);
      ctx.stroke();
    }

    // Feathered soft lip liner border & sculpted oral parting line
    ctx.strokeStyle = hexToRgba(lipLinerHex, isMale ? 0.26 : 0.46);
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - lipW, lipY + cornerDy);
    ctx.quadraticCurveTo(cx - lipW * 0.44, lipY - lipH * bowArch * 0.95 + cornerDy * 0.25, cx - lipW * 0.16, lipY - lipH * bowArch * 0.78);
    ctx.quadraticCurveTo(cx, lipY - lipH * (0.36 / Math.max(0.75, Math.sqrt(cupidsBow))), cx + lipW * 0.16, lipY - lipH * bowArch * 0.78);
    ctx.quadraticCurveTo(cx + lipW * 0.44, lipY - lipH * bowArch * 0.95 + cornerDy * 0.25, cx + lipW, lipY + cornerDy);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(34, 9, 15, 0.64)';
    ctx.lineWidth = 1.95;
    ctx.beginPath();
    ctx.moveTo(cx - lipW * 0.92, lipY + cornerDy);
    ctx.quadraticCurveTo(cx, lipY + 1.6, cx + lipW * 0.92, lipY + cornerDy);
    ctx.stroke();

    // Alpha CC Lip Finish (glass specular catchlights / velvet satin / plush matte)
    if (!isMale && lFin === 'gloss') {
      ctx.fillStyle = 'rgba(255, 248, 250, 0.84)';
      ctx.beginPath();
      ctx.ellipse(cx - lipW * 0.16, lipY + lipH * 0.58, lipW * 0.15, lipH * 0.14, -0.06, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
      ctx.beginPath();
      ctx.ellipse(cx + lipW * 0.20, lipY + lipH * 0.50, lipW * 0.065, lipH * 0.095, 0.15, 0, Math.PI * 2);
      ctx.fill();
      // Upper tubercle micro gloss dot
      ctx.fillStyle = 'rgba(255, 248, 250, 0.62)';
      ctx.beginPath();
      ctx.ellipse(cx, lipY - lipH * 0.24, lipW * 0.07, lipH * 0.06, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (lFin === 'velvet-satin') {
      ctx.fillStyle = isMale ? 'rgba(255, 242, 246, 0.14)' : 'rgba(255, 242, 246, 0.34)';
      ctx.beginPath();
      ctx.ellipse(cx, lipY + lipH * 0.58, lipW * 0.25, lipH * 0.17, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Defined philtrum hollow + twin philtral column gleam + Cupid's bow rim highlight
    const philHollow = ctx.createRadialGradient(cx, lipY - lipH * 1.18, 1, cx, lipY - lipH * 1.18, 8.5);
    philHollow.addColorStop(0, hexToRgba(lookInfo.skinShadowHex, 0.28));
    philHollow.addColorStop(1, hexToRgba(lookInfo.skinShadowHex, 0));
    ctx.fillStyle = philHollow;
    ctx.beginPath();
    ctx.ellipse(cx, lipY - lipH * 1.18, 5.4, 9.8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = hexToRgba(lookInfo.skinHighlightHex, 0.34);
    ctx.lineWidth = 1.6;
    [-1, 1].forEach(function (side) {
      ctx.beginPath();
      ctx.moveTo(cx + side * 4.5, lipY - lipH * 1.75);
      ctx.lineTo(cx + side * (lipW * 0.16), lipY - lipH * bowArch * 0.84);
      ctx.stroke();
    });

    ctx.strokeStyle = hexToRgba(lookInfo.highlighterHex || lookInfo.skinHighlightHex, isMale ? 0.22 : 0.58);
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx - lipW * 0.22, lipY - lipH * bowArch * 0.80);
    ctx.quadraticCurveTo(cx, lipY - lipH * (0.36 / Math.max(0.75, Math.sqrt(cupidsBow))) - 1.2, cx + lipW * 0.22, lipY - lipH * bowArch * 0.80);
    ctx.stroke();

    if (lookInfo.scar === 'lip-scar') {
      ctx.lineCap = 'round';
      ctx.strokeStyle = hexToRgba(blendHexColors(lookInfo.skinShadowHex, '#753c42', 0.35), 0.54);
      ctx.lineWidth = 4.0;
      ctx.beginPath();
      ctx.moveTo(cx - 14, vSize * 0.676);
      ctx.lineTo(cx - 17, vSize * 0.732);
      ctx.stroke();
      ctx.strokeStyle = hexToRgba(blendHexColors(lookInfo.skinHighlightHex, '#f8deda', 0.48), 0.84);
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(cx - 14, vSize * 0.676);
      ctx.lineTo(cx - 17, vSize * 0.732);
      ctx.stroke();
    }

    // Laid Edges / Baby Hairs along hairline & temples
    const edgeStyle = lookInfo.laidEdges || 'soft-baby-hairs';
    if (edgeStyle !== 'none') {
      const edgeHex = lookInfo.hairRootHex || '#2a1b16';
      ctx.strokeStyle = hexToRgba(edgeHex, edgeStyle === 'swirl-edges' ? 0.62 : 0.38);
      ctx.lineCap = 'round';
      if (edgeStyle === 'swirl-edges') {
        ctx.lineWidth = 2.2;
        [-1, 1].forEach(function (side) {
          for (let ei = 0; ei < 3; ei++) {
            const ex0 = cx + side * (28 + ei * 28);
            const ey0 = vSize * (0.13 + ei * 0.032);
            ctx.beginPath();
            ctx.moveTo(ex0, ey0);
            ctx.bezierCurveTo(ex0 - side * 12, ey0 + 14, ex0 + side * 14, ey0 + 22, ex0 - side * 6, ey0 + 26);
            ctx.stroke();
          }
        });
      } else if (edgeStyle === 'temple-curls') {
        ctx.lineWidth = 2.0;
        [-1, 1].forEach(function (side) {
          ctx.beginPath();
          ctx.moveTo(cx + side * 86, vSize * 0.21);
          ctx.bezierCurveTo(cx + side * 72, vSize * 0.26, cx + side * 88, vSize * 0.31, cx + side * 74, vSize * 0.34);
          ctx.stroke();
        });
      } else {
        ctx.lineWidth = 1.5;
        for (let hw = -6; hw <= 6; hw++) {
          const hwx = cx + hw * 15;
          ctx.beginPath();
          ctx.moveTo(hwx, vSize * 0.115);
          ctx.quadraticCurveTo(hwx + hw * 2.0, vSize * 0.165, hwx + hw * 3.8, vSize * 0.205);
          ctx.stroke();
        }
      }
    }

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
   * 64x128 seamless neck skin texture with soft velvety under-jaw ambient occlusion
   * at the top (v=1 / canvas y=0) so the sculpted V-jawline and chin pop crisply.
   */
  /**
   * 512x512 (hero) / 256x256 (NPC) Sims 4 Alpha CC Neck, SCM Tendons, Throat Hollow, Collarbone & Nape Texture.
   * UV layout: u = 0.5 is exact FRONT center (+Z), u = 0.25/0.75 are sides, u = 0 & 1 wrap cleanly at BACK nape (-Z).
   */
  function createNeckSkinTexture(lookInfo, neckMorphs, texSize) {
    const THREE = window.THREE;
    const size = texSize || 512;
    const s = size / 512;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (s !== 1) ctx.scale(s, s);
    const v = 512;

    const nm = neckMorphs || {};
    const isMale = lookInfo.gender === 'male';
    const clavDef = typeof nm.clavicleDef === 'number' ? nm.clavicleDef : 0.62;
    const skinBase = lookInfo.skinHex || '#efc8af';
    const skinShad = lookInfo.skinShadowHex || '#c58f70';
    const skinHl = lookInfo.skinHighlightHex || '#fae0ce';
    const hlHex = lookInfo.highlighterHex || skinHl;
    const hlAmt = typeof lookInfo.highlightIntensity === 'number' ? lookInfo.highlightIntensity : 0.56;
    const dewyMult = lookInfo.skinFinish === 'dewy' ? 1.18 : lookInfo.skinFinish === 'velvet' ? 0.82 : 1.0;

    ctx.fillStyle = skinBase;
    ctx.fillRect(0, 0, v, v);

    // Subtle pore micro-grain matching createRoyalFaceTexture
    if (size >= 512) {
      ctx.fillStyle = hexToRgba(skinShad, 0.04);
      for (let pi = 0; pi < 360; pi++) {
        const px = ((pi * 173 + (pi % 11) * 29) % (v - 8)) + 4;
        const py = ((pi * 241 + (pi % 9) * 37) % (v - 8)) + 4;
        ctx.beginPath();
        ctx.arc(px, py, 0.7 + (pi % 2) * 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Subsurface warm hemoglobin tone along sides of neck & upper chest
    const warmSide = blendHexColors(skinBase, lookInfo.skinBlushTint || '#df8b82', 0.24);
    [v * 0.28, v * 0.72].forEach(function (sx) {
      const sg = ctx.createRadialGradient(sx, v * 0.58, 8, sx, v * 0.58, 128);
      sg.addColorStop(0, hexToRgba(warmSide, 0.24));
      sg.addColorStop(1, hexToRgba(warmSide, 0));
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.ellipse(sx, v * 0.58, 124, 155, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Multi-stop curved jaw-cast & under-chin shadow at top front (u = 0.5)
    const chinShadow = ctx.createRadialGradient(v * 0.5, 16, 12, v * 0.5, 42, 185);
    chinShadow.addColorStop(0, hexToRgba(skinShad, 0.74));
    chinShadow.addColorStop(0.45, hexToRgba(skinShad, 0.36));
    chinShadow.addColorStop(0.82, hexToRgba(skinShad, 0.10));
    chinShadow.addColorStop(1, hexToRgba(skinShad, 0));
    ctx.fillStyle = chinShadow;
    ctx.beginPath();
    ctx.ellipse(v * 0.5, 42, 195, 145, 0, 0, Math.PI * 2);
    ctx.fill();

    // Central anterior throat highlight column
    const throatCol = ctx.createRadialGradient(v * 0.5, v * 0.48, 8, v * 0.5, v * 0.48, 92);
    throatCol.addColorStop(0, hexToRgba(skinHl, 0.24 * dewyMult));
    throatCol.addColorStop(1, hexToRgba(skinHl, 0));
    ctx.fillStyle = throatCol;
    ctx.beginPath();
    ctx.ellipse(v * 0.5, v * 0.48, 52, 118, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sternocleidomastoid (SCM) diagonal V-tendons converging toward suprasternal throat notch
    [-1, 1].forEach(function (side) {
      const topX = v * (0.5 + side * 0.22);
      const topY = v * 0.16;
      const midX = v * (0.5 + side * 0.11);
      const midY = v * 0.52;
      const botX = v * (0.5 + side * 0.042);
      const botY = v * 0.78;

      ctx.lineCap = 'round';
      // Lateral neck hollow shadow behind SCM muscle cord
      const hollow = ctx.createRadialGradient(v * (0.5 + side * 0.18), v * 0.56, 6, v * (0.5 + side * 0.18), v * 0.56, 78);
      hollow.addColorStop(0, hexToRgba(skinShad, 0.26 + clavDef * 0.12));
      hollow.addColorStop(1, hexToRgba(skinShad, 0));
      ctx.fillStyle = hollow;
      ctx.beginPath();
      ctx.ellipse(v * (0.5 + side * 0.18), v * 0.56, 56, 108, side * 0.22, 0, Math.PI * 2);
      ctx.fill();

      // SCM outer shadow trough
      ctx.strokeStyle = hexToRgba(skinShad, 0.20 + clavDef * 0.22);
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.moveTo(topX, topY);
      ctx.quadraticCurveTo(midX + side * 10, midY, botX + side * 4, botY);
      ctx.stroke();

      // SCM sunlit tendon crest
      ctx.strokeStyle = hexToRgba(skinHl, (0.18 + clavDef * 0.20) * dewyMult);
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(topX - side * 8, topY + 12);
      ctx.quadraticCurveTo(midX - side * 2, midY, botX - side * 2, botY - 4);
      ctx.stroke();
    });

    // Suprasternal (jugular) throat hollow at front base (u = 0.5, v ≈ 0.20 -> canvasY ≈ 0.80)
    const pitX = v * 0.5;
    const pitY = v * 0.79;
    const pit = ctx.createRadialGradient(pitX, pitY, 2, pitX, pitY, 34);
    pit.addColorStop(0, hexToRgba(skinShad, 0.36 + clavDef * 0.34));
    pit.addColorStop(0.55, hexToRgba(skinShad, 0.18 + clavDef * 0.16));
    pit.addColorStop(1, hexToRgba(skinShad, 0));
    ctx.fillStyle = pit;
    ctx.beginPath();
    ctx.ellipse(pitX, pitY, 28, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // Inner Clavicle Collarbone Heads + Supraclavicular Fossa around neck base (y 0.82..0.98)
    [-1, 1].forEach(function (side) {
      const c0X = v * (0.5 + side * 0.048);
      const c0Y = v * 0.84;
      const c1X = v * (0.5 + side * 0.21);
      const c1Y = v * 0.90;

      // Supraclavicular fossa hollow above inner bone
      const supra = ctx.createRadialGradient(v * (0.5 + side * 0.13), v * 0.81, 3, v * (0.5 + side * 0.13), v * 0.81, 42);
      supra.addColorStop(0, hexToRgba(skinShad, 0.22 + clavDef * 0.26));
      supra.addColorStop(1, hexToRgba(skinShad, 0));
      ctx.fillStyle = supra;
      ctx.beginPath();
      ctx.ellipse(v * (0.5 + side * 0.13), v * 0.81, 38, 16, side * -0.14, 0, Math.PI * 2);
      ctx.fill();

      // Inner clavicle head glow
      ctx.strokeStyle = hexToRgba(hlHex, (0.28 + hlAmt * 0.30 + clavDef * 0.26) * dewyMult);
      ctx.lineWidth = 6.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(c0X, c0Y);
      ctx.quadraticCurveTo(v * (0.5 + side * 0.12), v * 0.86, c1X, c1Y);
      ctx.stroke();

      // Soft lower clavicle crease
      ctx.strokeStyle = hexToRgba(skinShad, 0.18 + clavDef * 0.24);
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(c0X, c0Y + 7);
      ctx.quadraticCurveTo(v * (0.5 + side * 0.12), v * 0.86 + 7, c1X, c1Y + 7);
      ctx.stroke();
    });

    // Posterior Nape Hollow, C7 Vertebra Contour & Trapezius Slope at Back Seam (x = 0 and x = v)
    [0, v].forEach(function (bx) {
      // Nape groove & upper hairline shadow
      const napeGrad = ctx.createLinearGradient(0, 0, 0, v * 0.92);
      napeGrad.addColorStop(0, hexToRgba(skinShad, 0.36));
      napeGrad.addColorStop(0.35, hexToRgba(skinShad, 0.16));
      napeGrad.addColorStop(0.75, hexToRgba(skinShad, 0.10));
      napeGrad.addColorStop(1, hexToRgba(skinShad, 0.04));
      ctx.fillStyle = napeGrad;
      ctx.beginPath();
      ctx.ellipse(bx, v * 0.44, 54, v * 0.44, 0, 0, Math.PI * 2);
      ctx.fill();

      // Twin posterior cervical tendon ridges framing centerline nape dimple
      [-1, 1].forEach(function (side) {
        ctx.strokeStyle = hexToRgba(skinHl, 0.14 * dewyMult);
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(bx + side * 14, v * 0.14);
        ctx.quadraticCurveTo(bx + side * 20, v * 0.52, bx + side * 38, v * 0.92);
        ctx.stroke();
      });

      // Subtle C7 vertebra highlight dot near back base (y ≈ 0.80)
      const c7 = ctx.createRadialGradient(bx, v * 0.81, 1, bx, v * 0.81, 20);
      c7.addColorStop(0, hexToRgba(hlHex, (0.20 + clavDef * 0.22) * dewyMult));
      c7.addColorStop(1, hexToRgba(hlHex, 0));
      ctx.fillStyle = c7;
      ctx.beginPath();
      ctx.arc(bx, v * 0.81, 20, 0, Math.PI * 2);
      ctx.fill();

      // Delicate wispy nape baby hairs along back upper hairline (y = 0..0.18)
      if ((lookInfo.laidEdges || 'soft-baby-hairs') !== 'none') {
        ctx.strokeStyle = hexToRgba(lookInfo.hairRootHex || '#2a1b16', 0.24);
        ctx.lineWidth = 1.6;
        for (let nh = -3; nh <= 3; nh++) {
          ctx.beginPath();
          ctx.moveTo(bx + nh * 11, 2);
          ctx.quadraticCurveTo(bx + nh * 8, 22, bx + nh * 5, 42 - Math.abs(nh) * 4);
          ctx.stroke();
        }
      }
    });

    paintBodyOverlayDetails(ctx, 'neck', v, lookInfo, skinBase);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * 256x256 Alpha CC Living Eyeball Texture with equirectangular 0.5x U compensation
   * so iris renders as a true 48-degree front-facing circle surrounded by bright pearly sclera.
   */
  function createEyeTexture(eyeHex, pupilShape) {
    const THREE = window.THREE;
    const size = 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    const cx = size * 0.5;
    const cy = size * 0.5;

    const scl = ctx.createRadialGradient(cx, cy, size * 0.14, cx, cy, size * 0.52);
    scl.addColorStop(0, '#ffffff');
    scl.addColorStop(0.75, '#fbf5f2');
    scl.addColorStop(1, '#ded0cc');
    ctx.fillStyle = scl;
    ctx.fillRect(0, 0, size, size);

    ctx.save();
    ctx.translate(cx, cy);
    // SphereGeometry wraps U over 360deg and V over 180deg (2:1 UV ratio at equator!)
    ctx.scale(0.5, 1.0);

    const irisR = 50;
    const ig = ctx.createRadialGradient(0, 2, 4, 0, 0, irisR);
    ig.addColorStop(0, eyeHex || '#3b6ca8');
    ig.addColorStop(0.62, eyeHex || '#3b6ca8');
    ig.addColorStop(0.84, '#140d1b');
    ig.addColorStop(1, '#050308');
    ctx.fillStyle = ig;
    ctx.beginPath();
    ctx.arc(0, 0, irisR, 0, Math.PI * 2);
    ctx.fill();

    // Inner amber/gold collarette glow + 52 crisp trabeculae fibers
    ctx.strokeStyle = 'rgba(255, 224, 175, 0.36)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, irisR * 0.45, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 52; i++) {
      const a = (i / 52) * Math.PI * 2;
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(255,255,255,0.44)' : i % 3 === 1 ? 'rgba(10,6,14,0.36)' : 'rgba(235,244,255,0.24)';
      ctx.lineWidth = i % 2 === 0 ? 1.35 : 0.9;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (irisR * 0.32), Math.sin(a) * (irisR * 0.32));
      ctx.lineTo(Math.cos(a) * (irisR * 0.90), Math.sin(a) * (irisR * 0.90));
      ctx.stroke();
    }

    // Crisp pupil
    ctx.fillStyle = '#070408';
    ctx.beginPath();
    if (pupilShape === 'feline-slit') {
      ctx.ellipse(0, 0, irisR * 0.23, irisR * 0.70, 0, 0, Math.PI * 2);
    } else if (pupilShape === 'almond-soft') {
      ctx.ellipse(0, 0, irisR * 0.32, irisR * 0.54, 0, 0, Math.PI * 2);
    } else if (pupilShape === 'dilated') {
      ctx.arc(0, 0, irisR * 0.56, 0, Math.PI * 2);
    } else if (pupilShape === 'pinpoint') {
      ctx.arc(0, 0, irisR * 0.26, 0, Math.PI * 2);
    } else if (pupilShape === 'starlight') {
      for (let si = 0; si < 8; si++) {
        const ang = (si / 8) * Math.PI * 2;
        const r = si % 2 === 0 ? irisR * 0.54 : irisR * 0.27;
        const sx = Math.cos(ang) * r;
        const sy = Math.sin(ang) * r;
        if (si === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
    } else {
      ctx.arc(0, 0, irisR * 0.40, 0, Math.PI * 2);
    }
    ctx.fill();

    // Soft upper lid ambient shadow band
    const lidShadow = ctx.createLinearGradient(0, -irisR * 1.15, 0, -irisR * 0.04);
    lidShadow.addColorStop(0, 'rgba(18, 10, 18, 0.34)');
    lidShadow.addColorStop(0.65, 'rgba(18, 10, 18, 0.08)');
    lidShadow.addColorStop(1, 'rgba(18, 10, 18, 0)');
    ctx.fillStyle = lidShadow;
    ctx.beginPath();
    ctx.arc(0, 0, irisR * 1.15, 0, Math.PI * 2);
    ctx.fill();

    // Crisp dual living corneal catchlights
    ctx.fillStyle = 'rgba(255,255,255,0.98)';
    ctx.beginPath();
    ctx.arc(-irisR * 0.34, -irisR * 0.28, irisR * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.84)';
    ctx.beginPath();
    ctx.arc(irisR * 0.28, irisR * 0.26, irisR * 0.11, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * 128x128 Alpha CC Upper/Lower 3D Eyelid Texture with eyeshadow blend, shimmer, and waterline/tightline edge
   */
  function createEyelidTexture(skinHex, skinShadowHex, skinHighlightHex, shadowHex, shadowAlpha, isCutCrease, isLower, eyeliner) {
    const THREE = window.THREE;
    const w = 128;
    const h = isLower ? 64 : 128;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');

    if (isLower) {
      // Top edge (y=0) is lower waterline rim; bottom (y=h) blends into under-eye skin
      const lg = ctx.createLinearGradient(0, 0, 0, h);
      lg.addColorStop(0, '#dba9a5');
      lg.addColorStop(0.16, eyeliner === 'smoky-kohl' ? '#4a3034' : (skinShadowHex || '#c9937b'));
      lg.addColorStop(0.45, skinHex || '#f0cbb4');
      lg.addColorStop(1, skinHex || '#f0cbb4');
      ctx.fillStyle = lg;
      ctx.fillRect(0, 0, w, h);
    } else {
      // Top edge (y=0) tucks into orbital crease; bottom (y=h) meets upper lashline
      const ug = ctx.createLinearGradient(0, 0, 0, h);
      ug.addColorStop(0, skinShadowHex || '#c9937b');
      ug.addColorStop(0.28, skinHex || '#f0cbb4');
      ug.addColorStop(0.92, skinHex || '#f0cbb4');
      ug.addColorStop(1, '#26141a');
      ctx.fillStyle = ug;
      ctx.fillRect(0, 0, w, h);

      // Blended eyeshadow wash across the mobile lid
      const sA = Math.max(0.20, Math.min(0.85, (shadowAlpha || 0.25) * 1.15));
      const esGrad = ctx.createRadialGradient(w * 0.56, h * 0.72, 6, w * 0.54, h * 0.65, w * 0.54);
      esGrad.addColorStop(0, hexToRgba(shadowHex || '#b68674', sA));
      esGrad.addColorStop(0.7, hexToRgba(shadowHex || '#b68674', sA * 0.42));
      esGrad.addColorStop(1, hexToRgba(shadowHex || '#b68674', 0));
      ctx.fillStyle = esGrad;
      ctx.fillRect(0, 0, w, h);

      // Cut-crease or soft lid shimmer near inner/center lid
      const hlGrad = ctx.createRadialGradient(w * 0.36, h * 0.74, 2, w * 0.36, h * 0.74, w * 0.34);
      hlGrad.addColorStop(0, hexToRgba(skinHighlightHex || '#fff4ea', isCutCrease ? 0.56 : 0.26));
      hlGrad.addColorStop(1, hexToRgba(skinHighlightHex || '#fff4ea', 0));
      ctx.fillStyle = hlGrad;
      ctx.fillRect(0, 0, w, h);

      // Crisp upper tightline border along the bottom lid margin
      ctx.fillStyle = 'rgba(20, 10, 14, 0.88)';
      ctx.fillRect(0, h - 6, w, 6);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * 512x256 Alpha-Cutout Wispy Mink 3D Eyelash Texture (crisp multi-length fanned spikes)
   */
  function createLashTexture(mascaraLevel) {
    const THREE = window.THREE;
    const w = 512;
    const h = 256;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, w, h);

    const thickMult = mascaraLevel === 'doll-drama' ? 1.24 : mascaraLevel === 'light' ? 0.76 : 1.0;

    // Fine tapered invisible-band root line so lashes seat cleanly on 3D eyeliner
    ctx.strokeStyle = '#12080d';
    ctx.lineWidth = 8 * thickMult;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(22, h - 10);
    ctx.quadraticCurveTo(w * 0.5, h - 16, w - 22, h - 10);
    ctx.stroke();

    // Wispy variable-length Alpha CC mink lash clusters + delicate cross-criss fibers
    for (let i = 0; i < 46; i++) {
      const t = i / 45;
      const bx = 26 + t * (w - 52);
      const by = h - 12 - Math.sin(t * Math.PI) * 6;
      const clusterWave = (i % 4 === 0 ? 1.22 : i % 4 === 2 ? 0.96 : 0.74);
      const len = (62 + t * 88 + Math.sin(t * Math.PI) * 34) * clusterWave;
      const lean = (t - 0.24) * 76 + (i % 2 === 0 ? -8 : 10);
      const midX = bx + lean * 0.36;
      const midY = by - len * 0.58;
      const tipX = bx + lean;
      const tipY = by - len;

      ctx.strokeStyle = i % 3 === 0 ? '#1c1016' : '#0b0509';
      ctx.lineWidth = 4.6 * thickMult;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(midX, midY);
      ctx.stroke();

      ctx.lineWidth = 2.2 * thickMult;
      ctx.beginPath();
      ctx.moveTo(midX, midY);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * 512x160 Layered Microbladed Alpha CC 3D Eyebrow Texture (translucent ombré inner fade + 128 multi-tonal tapered hairs)
   */
  function createBrowTexture(browHex, browStyle) {
    const THREE = window.THREE;
    const w = 512;
    const h = 160;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, w, h);

    const col = browHex || '#3d2419';
    const deepCol = blendHexColors(col, '#110806', 0.36);
    const softCol = blendHexColors(col, '#d8bfa9', 0.22);
    const isFeathered = browStyle === 'feathered';
    const isSleek = browStyle === 'sleek';
    const isRegal = browStyle === 'high-regal';
    const isSiren = browStyle === 'siren-lift';

    // 1. Soft translucent ombré powder spine (zero blunt inner box; delicate feathered edges)
    const startX = 24;
    const spanX = 460;
    for (let s = 0; s < 32; s++) {
      const t0 = s / 32;
      const t1 = (s + 1) / 32;
      const tm = (t0 + t1) * 0.5;
      const x0 = startX + t0 * spanX;
      const x1 = startX + t1 * spanX;
      const cy = 84 - Math.sin(Math.pow(tm, 0.85) * Math.PI) * (isSleek ? 5 : 7);
      const halfSpan = (isFeathered ? 28 : isSleek ? 18 : 23) * (0.68 + 0.42 * Math.sin(tm * Math.PI * 0.82)) * Math.pow(Math.max(0.06, 1 - tm * 0.84), 0.72);
      // Inner bulb fade: virtually no solid tint at t=0..0.14 so individual strands show skin clearly
      const innerFade = Math.min(1, Math.max(0, (tm - 0.04) / 0.30));
      const tailFade = tm > 0.72 ? Math.max(0.12, 1 - (tm - 0.72) / 0.30) : 1.0;
      const spineAlpha = (isFeathered ? 0.22 : isSleek ? 0.42 : 0.32) * innerFade * tailFade;
      if (spineAlpha > 0.01) {
        const vGrad = ctx.createLinearGradient(x0, cy - halfSpan, x0, cy + halfSpan);
        vGrad.addColorStop(0, hexToRgba(col, 0));
        vGrad.addColorStop(0.28, hexToRgba(col, spineAlpha * 0.65));
        vGrad.addColorStop(0.55, hexToRgba(deepCol, spineAlpha));
        vGrad.addColorStop(0.84, hexToRgba(col, spineAlpha * 0.58));
        vGrad.addColorStop(1, hexToRgba(col, 0));
        ctx.fillStyle = vGrad;
        ctx.fillRect(x0 - 1, cy - halfSpan, (x1 - x0) + 2, halfSpan * 2);
      }
    }

    // 2. Microbladed multi-tonal layered hair strands (upright feathered bulb -> crisscrossing body -> tapered tail)
    const hairCount = 128;
    for (let i = 0; i < hairCount; i++) {
      const t = i / (hairCount - 1);
      const jitter = Math.sin(i * 19.37) * 0.5 + 0.5;
      const jitter2 = Math.cos(i * 11.73);
      const bx = 18 + t * 462 + jitter2 * 2.2;
      const cy = 84 - Math.sin(Math.pow(t, 0.85) * Math.PI) * (isSleek ? 5 : 7);

      // Taper thickness & length cleanly toward outer tail
      const taper = Math.pow(Math.max(0.12, 1 - t * 0.80), 0.62);
      const bulbFeather = t < 0.16 ? 0.55 + (t / 0.16) * 0.45 : 1.0;
      const hLen = (isFeathered ? 52 : isSleek ? 32 : 42) * (0.48 + 0.52 * taper) * (0.85 + jitter * 0.28);

      // Upper/lower strand layering for authentic microbladed spine
      const isUpperHair = (i % 3 !== 2) || t < 0.22;
      const angleFactor = t < 0.18 ? (0.14 + t * 1.1) : (0.34 + t * 1.25);
      const tiltX = hLen * angleFactor * (isUpperHair ? 0.92 : 1.18);
      const startY = isUpperHair
        ? cy + hLen * (0.38 + jitter * 0.14)
        : cy + hLen * (0.50 - t * 0.14);
      const endY = isUpperHair
        ? cy - hLen * (0.58 + (isFeathered ? 0.20 : 0.04) + jitter * 0.12)
        : cy - hLen * (0.18 - t * 0.08);

      const strokeCol = i % 5 === 0 ? softCol : (i % 2 === 0 ? deepCol : col);
      const strokeA = (0.58 + 0.36 * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.85)) * bulbFeather * (t > 0.85 ? (1 - (t - 0.85) / 0.20) : 1);
      ctx.strokeStyle = hexToRgba(strokeCol, Math.max(0.18, Math.min(0.95, strokeA)));
      ctx.lineWidth = (isSleek ? 2.4 : isFeathered ? 3.2 : 2.8) * (0.42 + 0.58 * taper) * (0.85 + jitter * 0.25);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bx, startY);
      ctx.quadraticCurveTo(bx + tiltX * 0.42, (startY + endY) * 0.5 - (isRegal || isSiren ? 2.5 : 1.5), bx + tiltX, endY);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * 256x256 Linear-Space Fine Alpha CC Micro Skin Pore & Silky Grain Bump Texture
   */
  function createSkinGrainBumpTexture() {
    const THREE = window.THREE;
    const size = 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 640; i++) {
      const x = ((Math.sin(i * 19.3) * 0.5 + 0.5) * size) % size;
      const y = ((Math.cos(i * 31.7) * 0.5 + 0.5) * size) % size;
      const r = i % 3 === 0 ? 1.4 : 0.9;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(138, 138, 138, 0.45)' : 'rgba(116, 116, 116, 0.45)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * 128x128 Linear-Space Silk Hair Strand Bump Texture (default NoColorSpace)
   */
  function createHairBumpTexture() {
    const THREE = window.THREE;
    const size = 128;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    for (let x = 0; x < size; x += 2) {
      ctx.fillStyle = x % 6 === 0 ? '#bdbdbd' : x % 4 === 0 ? '#5e5e5e' : '#969696';
      ctx.fillRect(x, 0, 1.5, size);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 2);
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * 512x512 Alpha CC Parted Scalp & Crown Cap Texture
   * U = 0.5 maps cleanly to front-center forehead part, sweeping parted silk tresses left & right!
   */
  function createHairCapTexture(rootHex, tipHex, highlightHex, skinHex) {
    const THREE = window.THREE;
    const size = 512;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, rootHex);
    grad.addColorStop(0.55, rootHex);
    grad.addColorStop(1, tipHex);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Sweeping parted strand groups radiating out from crown part (u=0.5) + back wrap
    for (let x = 2; x < size; x += 2.6) {
      const distPart = (x - size * 0.5) / (size * 0.5); // -1..+1
      const sweepDir = Math.abs(distPart) < 0.48 ? (distPart < 0 ? -24 : 24) : 0;
      const isHl = Math.round(x) % 10 === 0;
      const isDeep = Math.round(x) % 7 === 0;
      ctx.strokeStyle = isHl
        ? hexToRgba(highlightHex, 0.36)
        : isDeep
          ? 'rgba(12, 6, 10, 0.34)'
          : 'rgba(16, 10, 14, 0.22)';
      ctx.lineWidth = isHl ? 2.1 : 1.25;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.bezierCurveTo(x + sweepDir * 0.5, size * 0.35, x + sweepDir, size * 0.68, x + sweepDir * 0.85, size);
      ctx.stroke();
    }

    // Soft natural scalp part line at front-center crown (u = 0.5, upper 62%)
    const px = size * 0.5;
    const partShadow = ctx.createLinearGradient(px - 18, 0, px + 18, 0);
    partShadow.addColorStop(0, 'rgba(10, 5, 8, 0)');
    partShadow.addColorStop(0.40, 'rgba(10, 5, 8, 0.48)');
    partShadow.addColorStop(0.50, hexToRgba(skinHex || '#e5bba4', 0.72));
    partShadow.addColorStop(0.60, 'rgba(10, 5, 8, 0.48)');
    partShadow.addColorStop(1, 'rgba(10, 5, 8, 0)');
    ctx.fillStyle = partShadow;
    ctx.fillRect(px - 18, size * 0.14, 36, size * 0.72);

    // Subtle specular crown halo sheen band
    const halo = ctx.createLinearGradient(0, size * 0.24, 0, size * 0.54);
    halo.addColorStop(0, 'rgba(255,255,255,0)');
    halo.addColorStop(0.5, hexToRgba(highlightHex, 0.24));
    halo.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, size * 0.24, size, size * 0.30);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * 256x96 Wispy Alpha CC Forehead Baby Hairs & Laid-Edge Swirls Texture
   */
  function createBabyHairTexture(rootHex, laidEdges) {
    const THREE = window.THREE;
    const w = 256;
    const h = 96;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, w, h);

    if (laidEdges === 'none') {
      const texNone = new THREE.CanvasTexture(c);
      texNone.colorSpace = THREE.SRGBColorSpace;
      texNone.needsUpdate = true;
      return texNone;
    }

    const col = rootHex || '#2a1b16';
    const isSwirl = laidEdges === 'swirl-edges';

    // Top soft feathered hairline transition
    const rootFade = ctx.createLinearGradient(0, 0, 0, 26);
    rootFade.addColorStop(0, hexToRgba(col, 0.88));
    rootFade.addColorStop(0.55, hexToRgba(col, 0.42));
    rootFade.addColorStop(1, hexToRgba(col, 0));
    ctx.fillStyle = rootFade;
    ctx.fillRect(0, 0, w, 26);

    // Delicate wispy baby-hair curves radiating outward left & right from center forehead part
    ctx.lineCap = 'round';
    for (let i = 0; i < 42; i++) {
      const t = i / 41; // 0..1
      const side = t < 0.5 ? -1 : 1;
      const edgeProx = Math.abs(t - 0.5) * 2;
      const sx = 10 + t * (w - 20);
      const sy = 10;
      const sweep = side * (10 + edgeProx * (isSwirl ? 24 : 16));
      const drop = (isSwirl ? 48 : 34) * (0.55 + edgeProx * 0.45);
      ctx.strokeStyle = hexToRgba(col, 0.72 + (i % 3) * 0.08);
      ctx.lineWidth = i % 3 === 0 ? 2.1 : 1.3;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.bezierCurveTo(
        sx + sweep * 0.25,
        sy + drop * 0.45,
        sx + sweep * (isSwirl ? 1.15 : 0.72),
        sy + drop * 0.85,
        sx + sweep * (isSwirl ? 0.55 : 1.0),
        sy + drop
      );
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * 128x128 Linear-Space Procedural Fabric Bump Texture (ribbed knit, denim twill, brocade, lace)
   * Note: Keeps default NoColorSpace (linear data), never SRGBColorSpace!
   */
  function createFabricBumpTexture(kind) {
    const THREE = window.THREE;
    const size = 128;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);

    if (kind === 'ribbed') {
      for (let x = 0; x < size; x += 6) {
        ctx.fillStyle = '#d8d8d8';
        ctx.fillRect(x, 0, 3, size);
        ctx.fillStyle = '#363636';
        ctx.fillRect(x + 3, 0, 3, size);
      }
    } else if (kind === 'denim') {
      ctx.strokeStyle = '#bcbcbc';
      ctx.lineWidth = 2;
      for (let i = -size; i < size * 2; i += 6) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + size, size);
        ctx.stroke();
      }
    } else if (kind === 'lace') {
      ctx.strokeStyle = '#efefef';
      ctx.lineWidth = 3;
      for (let x = 16; x < size; x += 32) {
        for (let y = 16; y < size; y += 32) {
          ctx.beginPath();
          ctx.arc(x, y, 11, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    } else if (kind === 'leather') {
      for (let y = 0; y < size; y += 8) {
        for (let x = 0; x < size; x += 8) {
          const grain = 122 + ((x * 17 + y * 31) % 18);
          ctx.fillStyle = 'rgb(' + grain + ',' + grain + ',' + grain + ')';
          ctx.fillRect(x, y, 8, 8);
        }
      }
      ctx.strokeStyle = '#9a9a9a';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, 12);
      ctx.lineTo(size, 12);
      ctx.stroke();
    } else if (kind === 'puffer') {
      for (let py = 0; py < size; py += 32) {
        const pg = ctx.createLinearGradient(0, py, 0, py + 32);
        pg.addColorStop(0, '#444444');
        pg.addColorStop(0.5, '#e8e8e8');
        pg.addColorStop(1, '#444444');
        ctx.fillStyle = pg;
        ctx.fillRect(0, py, size, 32);
      }
    } else if (kind === 'knit' || kind === 'tweed') {
      ctx.strokeStyle = '#c4c4c4';
      ctx.lineWidth = 2;
      for (let y = 4; y < size; y += 8) {
        for (let x = 0; x < size; x += 12) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + 6, y + 4);
          ctx.lineTo(x + 12, y);
          ctx.stroke();
        }
      }
    } else {
      // Royal brocade embossed medallions
      ctx.strokeStyle = '#d4d4d4';
      ctx.lineWidth = 3;
      for (let x = 32; x < size; x += 64) {
        for (let y = 32; y < size; y += 64) {
          ctx.beginPath();
          ctx.ellipse(x, y, 14, 22, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    if (kind === 'ribbed') tex.repeat.set(4, 2);
    else if (kind === 'denim' || kind === 'knit' || kind === 'tweed') tex.repeat.set(6, 6);
    else if (kind === 'puffer') tex.repeat.set(1, 2);
    else tex.repeat.set(3, 3);
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * Paints Sims 4 Alpha CC neck-base, sternal notch, S-curve collarbones, shoulder caps, upper sternum,
   * upper chest contour & upper-back scapulae/thoracic spine onto upper-torso skin
   * (u = 0 & 1 is FRONT sternum +Z, u = 0.25/0.75 are shoulders, u = 0.5 is BACK spine -Z).
   */
  function drawTorsoNeckCollarboneSkin(ctx, vSize, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw) {
    if (!lookInfo) return;
    const clavDef = typeof clavicleDef === 'number' ? clavicleDef : 0.62;
    const tDef = typeof torsoDef === 'number' ? torsoDef : 0.56;
    const mAmt = typeof muscleRaw === 'number' ? muscleRaw : 0.18;
    const skinBase = lookInfo.skinHex || '#efc8af';
    const skinShad = lookInfo.skinShadowHex || '#c58f70';
    const skinHl = lookInfo.skinHighlightHex || '#fae0ce';
    const hlHex = lookInfo.highlighterHex || skinHl;
    const hlAmt = typeof lookInfo.highlightIntensity === 'number' ? lookInfo.highlightIntensity : 0.56;
    const dewyMult = lookInfo.skinFinish === 'dewy' ? 1.18 : lookInfo.skinFinish === 'velvet' ? 0.82 : 1.0;

    // Warm upper-chest & shoulder blush undertone
    const warmTone = blendHexColors(skinBase, lookInfo.skinBlushTint || '#df8b82', 0.20);
    const topGlow = ctx.createLinearGradient(0, 0, 0, vSize * 0.34);
    topGlow.addColorStop(0, hexToRgba(warmTone, 0.22));
    topGlow.addColorStop(0.55, hexToRgba(skinHl, 0.14 * dewyMult));
    topGlow.addColorStop(1, hexToRgba(skinBase, 0));
    ctx.fillStyle = topGlow;
    ctx.fillRect(0, 0, vSize, vSize * 0.34);

    // Front Center Suprasternal / Jugular Notch, Upper Sternum & Inter-Pec / Cleavage Trough (x = 0 & vSize)
    [0, vSize].forEach(function (fx) {
      const notch = ctx.createRadialGradient(fx, vSize * 0.088, 2, fx, vSize * 0.088, 34);
      notch.addColorStop(0, hexToRgba(skinShad, 0.34 + clavDef * 0.32));
      notch.addColorStop(0.60, hexToRgba(skinShad, 0.14 + clavDef * 0.14));
      notch.addColorStop(1, hexToRgba(skinShad, 0));
      ctx.fillStyle = notch;
      ctx.beginPath();
      ctx.ellipse(fx, vSize * 0.088, 28, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      // Manubrium specular gleam below jugular notch
      const manubHl = ctx.createRadialGradient(fx, vSize * 0.165, 2, fx, vSize * 0.165, 26);
      manubHl.addColorStop(0, hexToRgba(hlHex, (0.20 + hlAmt * 0.24 + tDef * 0.18) * dewyMult));
      manubHl.addColorStop(1, hexToRgba(hlHex, 0));
      ctx.fillStyle = manubHl;
      ctx.beginPath();
      ctx.ellipse(fx, vSize * 0.165, 22, 24, 0, 0, Math.PI * 2);
      ctx.fill();

      // Upper sternum & décolletage / inter-pectoral contour trough
      const stern = ctx.createLinearGradient(0, vSize * 0.12, 0, vSize * 0.38);
      stern.addColorStop(0, hexToRgba(skinShad, 0.10 + clavDef * 0.12));
      stern.addColorStop(0.55, hexToRgba(skinShad, (isMale ? 0.16 : 0.22) + tDef * 0.18));
      stern.addColorStop(1, hexToRgba(skinShad, 0));
      ctx.fillStyle = stern;
      ctx.beginPath();
      ctx.ellipse(fx, vSize * 0.25, isMale ? 15 : 13, vSize * 0.13, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Upper Chest / Pectoral Swell Highlights (u = 0.085 & u = 0.915, y = 0.24..0.34)
    [vSize * 0.085, vSize * 0.915].forEach(function (px) {
      const pecGlow = ctx.createRadialGradient(px, vSize * 0.27, 4, px, vSize * 0.27, 44);
      pecGlow.addColorStop(0, hexToRgba(hlHex, (0.20 + hlAmt * 0.24 + tDef * 0.14) * dewyMult));
      pecGlow.addColorStop(0.65, hexToRgba(skinHl, 0.10));
      pecGlow.addColorStop(1, hexToRgba(skinHl, 0));
      ctx.fillStyle = pecGlow;
      ctx.beginPath();
      ctx.ellipse(px, vSize * 0.27, 42, 28, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Front Left & Right Collarbones (Clavicles) on u = 0.03..0.19 and u = 0.81..0.97
    [
      { x0: vSize * 0.028, x1: vSize * 0.185, dir: 1 },
      { x0: vSize * 0.972, x1: vSize * 0.815, dir: -1 },
    ].forEach(function (cl) {
      const midX = (cl.x0 + cl.x1) * 0.5;
      const y0 = vSize * 0.095;
      const yMid = vSize * 0.116;
      const y1 = vSize * 0.152;

      // Supraclavicular fossa (hollow shadow right above collarbone)
      const fossa = ctx.createRadialGradient(midX, yMid - 12, 3, midX, yMid - 12, 42);
      fossa.addColorStop(0, hexToRgba(skinShad, 0.20 + clavDef * 0.28));
      fossa.addColorStop(1, hexToRgba(skinShad, 0));
      ctx.fillStyle = fossa;
      ctx.beginPath();
      ctx.ellipse(midX, yMid - 11, 40, 14, cl.dir * 0.18, 0, Math.PI * 2);
      ctx.fill();

      // Lower clavicle shadow ribbon
      ctx.lineCap = 'round';
      ctx.strokeStyle = hexToRgba(skinShad, 0.24 + clavDef * 0.34);
      ctx.lineWidth = 6.2 + clavDef * 2.5;
      ctx.beginPath();
      ctx.moveTo(cl.x0, y0 + 5);
      ctx.bezierCurveTo(cl.x0 + cl.dir * 26, y0 + 8, midX + cl.dir * 18, yMid + 12, cl.x1, y1 + 5);
      ctx.stroke();

      // Specular Alpha CC collarbone ridge highlight
      ctx.strokeStyle = hexToRgba(hlHex, (0.30 + hlAmt * 0.34 + clavDef * 0.28) * dewyMult);
      ctx.lineWidth = 4.2 + clavDef * 1.8;
      ctx.beginPath();
      ctx.moveTo(cl.x0 + cl.dir * 4, y0);
      ctx.bezierCurveTo(cl.x0 + cl.dir * 26, y0 + 3, midX + cl.dir * 18, yMid + 6, cl.x1 - cl.dir * 4, y1);
      ctx.stroke();

      // Anterior axillary crease blending chest smoothly toward arm socket
      ctx.strokeStyle = hexToRgba(skinShad, 0.22);
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(cl.x1 - cl.dir * 6, y1 + 8);
      ctx.quadraticCurveTo(cl.x1 + cl.dir * 10, vSize * 0.21, cl.x1 + cl.dir * 4, vSize * 0.265);
      ctx.stroke();
    });

    // Deltoid / Acromion Shoulder Cap Highlights at u = 0.25 and u = 0.75
    [vSize * 0.24, vSize * 0.76].forEach(function (sx) {
      const shHl = ctx.createRadialGradient(sx, vSize * 0.18, 4, sx, vSize * 0.18, 44);
      shHl.addColorStop(0, hexToRgba(hlHex, (0.24 + hlAmt * 0.32) * dewyMult));
      shHl.addColorStop(0.65, hexToRgba(skinHl, 0.12));
      shHl.addColorStop(1, hexToRgba(skinHl, 0));
      ctx.fillStyle = shHl;
      ctx.beginPath();
      ctx.ellipse(sx, vSize * 0.18, 42, 26, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Upper Back Trapezius Shading, Sculpted Scapulae & Thoracic Spine Furrow (u = 0.50 -> x = vSize * 0.5)
    const backX = vSize * 0.5;
    const spineGrad = ctx.createLinearGradient(0, vSize * 0.02, 0, vSize * 0.42);
    spineGrad.addColorStop(0, hexToRgba(skinShad, 0.28 + tDef * 0.12));
    spineGrad.addColorStop(0.45, hexToRgba(skinShad, 0.18 + Math.max(clavDef, tDef) * 0.18));
    spineGrad.addColorStop(1, hexToRgba(skinShad, 0));
    ctx.fillStyle = spineGrad;
    ctx.beginPath();
    ctx.ellipse(backX, vSize * 0.20, 15, vSize * 0.18, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle upper thoracic spinous process highlights along C7-T4
    for (let vi = 0; vi < 4; vi++) {
      const vy = vSize * (0.065 + vi * 0.042);
      const vDot = ctx.createRadialGradient(backX, vy, 0.5, backX, vy, 7);
      vDot.addColorStop(0, hexToRgba(hlHex, (0.16 + tDef * 0.18) * dewyMult));
      vDot.addColorStop(1, hexToRgba(hlHex, 0));
      ctx.fillStyle = vDot;
      ctx.beginPath();
      ctx.arc(backX, vy, 7, 0, Math.PI * 2);
      ctx.fill();
    }

    [-1, 1].forEach(function (side) {
      // Shoulder-blade (scapula) crest highlight & medial/inferior border shadow
      const scapX = backX + side * 54;
      const scapHl = ctx.createRadialGradient(scapX, vSize * 0.22, 4, scapX, vSize * 0.22, 40);
      scapHl.addColorStop(0, hexToRgba(hlHex, (0.20 + hlAmt * 0.22 + tDef * 0.14) * dewyMult));
      scapHl.addColorStop(1, hexToRgba(skinHl, 0));
      ctx.fillStyle = scapHl;
      ctx.beginPath();
      ctx.ellipse(scapX, vSize * 0.22, 32, 28, side * -0.22, 0, Math.PI * 2);
      ctx.fill();

      // Upper trapezius border arc
      ctx.strokeStyle = hexToRgba(skinShad, 0.18 + clavDef * 0.14);
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.moveTo(backX + side * 22, vSize * 0.06);
      ctx.quadraticCurveTo(backX + side * 58, vSize * 0.12, backX + side * 94, vSize * 0.17);
      ctx.stroke();

      // Scapular medial & inferior wing contour shadow
      ctx.strokeStyle = hexToRgba(skinShad, 0.16 + tDef * 0.24 + mAmt * 0.10);
      ctx.lineWidth = 4.0 + tDef * 1.4;
      ctx.beginPath();
      ctx.moveTo(backX + side * 34, vSize * 0.15);
      ctx.quadraticCurveTo(backX + side * 38, vSize * 0.27, backX + side * 66, vSize * 0.34);
      ctx.quadraticCurveTo(backX + side * 86, vSize * 0.28, backX + side * 88, vSize * 0.20);
      ctx.stroke();
    });

    paintBodyOverlayDetails(ctx, 'torso-upper', vSize, lookInfo, skinBase);
  }

  /**
   * Paints Sims 4 Alpha CC mid-torso, ribcage, costal arch, oblique/abs, navel, and full-back spinal furrow/dimples
   * across exposed torso UV (v=1 is canvasY=0 top, v=0 is canvasY=vSize bottom pelvis; u=0/1 front, u=0.5 back).
   */
  function drawTorsoMidAndBackSkin(ctx, vSize, lookInfo, torsoDef, muscleRaw, isMale) {
    if (!lookInfo) return;
    const tDef = typeof torsoDef === 'number' ? torsoDef : 0.56;
    const mAmt = typeof muscleRaw === 'number' ? muscleRaw : 0.18;
    const skinBase = lookInfo.skinHex || '#efc8af';
    const skinShad = lookInfo.skinShadowHex || '#c58f70';
    const skinHl = lookInfo.skinHighlightHex || '#fae0ce';
    const hlHex = lookInfo.highlighterHex || skinHl;
    const hlAmt = typeof lookInfo.highlightIntensity === 'number' ? lookInfo.highlightIntensity : 0.56;
    const dewyMult = lookInfo.skinFinish === 'dewy' ? 1.18 : lookInfo.skinFinish === 'velvet' ? 0.82 : 1.0;

    // Subtle pore micro-grain & subsurface torso warmth
    const flankWarm = blendHexColors(skinBase, lookInfo.skinBlushTint || '#df8b82', 0.18);
    for (let gi = 0; gi < 90; gi++) {
      const gx = ((gi * 97) % 509);
      const gy = vSize * 0.16 + ((gi * 137) % Math.round(vSize * 0.72));
      ctx.fillStyle = gi % 2 === 0 ? hexToRgba(skinShad, 0.04) : hexToRgba(skinHl, 0.04);
      ctx.fillRect(gx, gy, 2, 2);
    }

    // 1. Front Under-Chest, Costal Arch, Linea Alba, Obliques & Sculpted Navel (wrapped across x = 0 & x = vSize)
    [0, vSize].forEach(function (fx) {
      // Epigastrium / Solar Plexus Hollow & Linea Alba Vertical Channel
      const solar = ctx.createRadialGradient(fx, vSize * 0.43, 2, fx, vSize * 0.43, 26);
      solar.addColorStop(0, hexToRgba(skinShad, 0.16 + tDef * 0.22));
      solar.addColorStop(1, hexToRgba(skinShad, 0));
      ctx.fillStyle = solar;
      ctx.beginPath();
      ctx.ellipse(fx, vSize * 0.43, 20, 26, 0, 0, Math.PI * 2);
      ctx.fill();

      const albaGrad = ctx.createLinearGradient(0, vSize * 0.42, 0, vSize * 0.65);
      albaGrad.addColorStop(0, hexToRgba(skinShad, 0.14 + tDef * 0.20 + mAmt * 0.12));
      albaGrad.addColorStop(0.85, hexToRgba(skinShad, 0.10 + tDef * 0.14));
      albaGrad.addColorStop(1, hexToRgba(skinShad, 0));
      ctx.fillStyle = albaGrad;
      ctx.fillRect(fx - 4.5, vSize * 0.42, 9, vSize * 0.23);

      // Sculpted Navel (hood shadow + pit + bottom specular rim) at y = 0.65 (natural waist)
      const navY = vSize * 0.652;
      const navAura = ctx.createRadialGradient(fx, navY, 1, fx, navY, 14);
      navAura.addColorStop(0, hexToRgba(skinShad, 0.22 + tDef * 0.16));
      navAura.addColorStop(1, hexToRgba(skinShad, 0));
      ctx.fillStyle = navAura;
      ctx.beginPath();
      ctx.ellipse(fx, navY, 13, 14, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = hexToRgba(skinShad, 0.56);
      ctx.beginPath();
      ctx.ellipse(fx, navY, 5.2, 7.2, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = hexToRgba(hlHex, 0.42 * dewyMult);
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(fx, navY + 1.5, 6.4, 0.18 * Math.PI, 0.82 * Math.PI);
      ctx.stroke();
    });

    // Symmetrical Left & Right Front Chest Shelf, Costal Arch, Serratus & Obliques
    [1, -1].forEach(function (dir) {
      const xBase = dir > 0 ? 0 : vSize;

      // Under-bust / Lower Pectoral Arc Shadow
      ctx.lineCap = 'round';
      ctx.strokeStyle = hexToRgba(skinShad, (isMale ? 0.24 : 0.22) + tDef * 0.24);
      ctx.lineWidth = 5.0 + tDef * 2.2;
      ctx.beginPath();
      ctx.moveTo(xBase + dir * 10, vSize * 0.375);
      ctx.quadraticCurveTo(xBase + dir * vSize * 0.085, vSize * (isMale ? 0.41 : 0.425), xBase + dir * vSize * 0.155, vSize * 0.36);
      ctx.stroke();

      // Costal Arch (Ribcage Border) Shadow & Subtle Rib Specular Highlight
      ctx.strokeStyle = hexToRgba(skinShad, 0.12 + tDef * 0.22);
      ctx.lineWidth = 4.2 + tDef * 1.4;
      ctx.beginPath();
      ctx.moveTo(xBase + dir * 12, vSize * 0.42);
      ctx.quadraticCurveTo(xBase + dir * vSize * 0.08, vSize * 0.48, xBase + dir * vSize * 0.17, vSize * 0.54);
      ctx.stroke();

      ctx.strokeStyle = hexToRgba(hlHex, (0.14 + hlAmt * 0.18 + tDef * 0.14) * dewyMult);
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.moveTo(xBase + dir * 14, vSize * 0.405);
      ctx.quadraticCurveTo(xBase + dir * vSize * 0.08, vSize * 0.465, xBase + dir * vSize * 0.165, vSize * 0.525);
      ctx.stroke();

      // Rectus Abdominis Glow + Linea Semilunaris Oblique Border
      const abHl = ctx.createRadialGradient(xBase + dir * vSize * 0.042, vSize * 0.56, 3, xBase + dir * vSize * 0.042, vSize * 0.56, 46);
      abHl.addColorStop(0, hexToRgba(hlHex, (0.16 + hlAmt * 0.16 + mAmt * 0.16) * dewyMult));
      abHl.addColorStop(1, hexToRgba(hlHex, 0));
      ctx.fillStyle = abHl;
      ctx.beginPath();
      ctx.ellipse(xBase + dir * vSize * 0.042, vSize * 0.56, 22, 54, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = hexToRgba(skinShad, 0.12 + tDef * 0.20 + mAmt * 0.18);
      ctx.lineWidth = 4.0 + mAmt * 1.6;
      ctx.beginPath();
      ctx.moveTo(xBase + dir * vSize * 0.068, vSize * 0.47);
      ctx.quadraticCurveTo(xBase + dir * vSize * 0.086, vSize * 0.60, xBase + dir * vSize * 0.060, vSize * 0.74);
      ctx.stroke();

      // Lateral Serratus & Flank Waist Contour (u ≈ 0.25 & 0.75)
      const flankX = dir > 0 ? vSize * 0.245 : vSize * 0.755;
      const flankGrad = ctx.createRadialGradient(flankX, vSize * 0.58, 6, flankX, vSize * 0.58, 64);
      flankGrad.addColorStop(0, hexToRgba(skinShad, 0.18 + tDef * 0.14));
      flankGrad.addColorStop(0.55, hexToRgba(flankWarm, 0.10));
      flankGrad.addColorStop(1, hexToRgba(skinShad, 0));
      ctx.fillStyle = flankGrad;
      ctx.beginPath();
      ctx.ellipse(flankX, vSize * 0.58, 42, vSize * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();

      if (tDef + mAmt > 0.55) {
        for (let si = 0; si < 3; si++) {
          ctx.strokeStyle = hexToRgba(skinShad, 0.10 + (tDef + mAmt) * 0.08);
          ctx.lineWidth = 3.0;
          ctx.beginPath();
          ctx.moveTo(xBase + dir * vSize * 0.15, vSize * (0.40 + si * 0.042));
          ctx.quadraticCurveTo(xBase + dir * vSize * 0.195, vSize * (0.415 + si * 0.042), xBase + dir * vSize * 0.23, vSize * (0.44 + si * 0.042));
          ctx.stroke();
        }
      }
    });

    // 2. Full Back Anatomy: Continuous Lumbar Spine Furrow, Erector Spinae Columns & Dimples of Venus (x = vSize * 0.5)
    const backX = vSize * 0.5;
    const lumbarFurrow = ctx.createLinearGradient(0, vSize * 0.30, 0, vSize * 0.78);
    lumbarFurrow.addColorStop(0, hexToRgba(skinShad, 0.18 + tDef * 0.18));
    lumbarFurrow.addColorStop(0.55, hexToRgba(skinShad, 0.24 + tDef * 0.24));
    lumbarFurrow.addColorStop(1, hexToRgba(skinShad, 0.10));
    ctx.fillStyle = lumbarFurrow;
    ctx.beginPath();
    ctx.ellipse(backX, vSize * 0.55, 13, vSize * 0.23, 0, 0, Math.PI * 2);
    ctx.fill();

    [-1, 1].forEach(function (side) {
      // Erector spinae rounded back-muscle highlights flanking spine furrow
      const erectorHl = ctx.createRadialGradient(backX + side * 24, vSize * 0.52, 4, backX + side * 24, vSize * 0.52, 54);
      erectorHl.addColorStop(0, hexToRgba(hlHex, (0.18 + hlAmt * 0.20 + tDef * 0.16) * dewyMult));
      erectorHl.addColorStop(1, hexToRgba(hlHex, 0));
      ctx.fillStyle = erectorHl;
      ctx.beginPath();
      ctx.ellipse(backX + side * 24, vSize * 0.52, 20, vSize * 0.19, 0, 0, Math.PI * 2);
      ctx.fill();

      // Latissimus dorsi V-taper lower back contour shadow
      ctx.strokeStyle = hexToRgba(skinShad, 0.14 + tDef * 0.18);
      ctx.lineWidth = 4.6;
      ctx.beginPath();
      ctx.moveTo(backX + side * 86, vSize * 0.36);
      ctx.quadraticCurveTo(backX + side * 58, vSize * 0.52, backX + side * 26, vSize * 0.66);
      ctx.stroke();

      // Sacral / Venus Dimples at lower lumbar back (y = 0.73)
      const dimpX = backX + side * 32;
      const dimpY = vSize * 0.735;
      const dimpGrad = ctx.createRadialGradient(dimpX, dimpY, 1, dimpX, dimpY, 13);
      dimpGrad.addColorStop(0, hexToRgba(skinShad, 0.24 + tDef * 0.24));
      dimpGrad.addColorStop(0.65, hexToRgba(skinShad, 0.08));
      dimpGrad.addColorStop(1, hexToRgba(skinShad, 0));
      ctx.fillStyle = dimpGrad;
      ctx.beginPath();
      ctx.ellipse(dimpX, dimpY, 11, 9, side * 0.22, 0, Math.PI * 2);
      ctx.fill();
    });

    paintBodyOverlayDetails(ctx, 'torso-mid', vSize, lookInfo, skinBase);
  }

  /**
   * Step 5 Alpha CC Body Skin Overlay & Details:
   * Paints body glow / oil highlights, body freckles, healing body scars, and organic vitiligo patches
   * seamlessly across 3D neck, upper/mid torso, arms, hands, thighs, shins, and feet.
   */
  function paintBodyOverlayDetails(ctx, zone, vSize, lookInfo, skinHex) {
    if (!lookInfo) return;
    const baseHex = skinHex || lookInfo.skinHex || '#efc8af';
    const shHex = lookInfo.skinShadowHex || '#c58f70';
    const hlHex = lookInfo.highlighterHex || lookInfo.skinHighlightHex || '#fae0ce';
    const sc = vSize / 512;

    const bGlow = lookInfo.bodyGlow || 'none';
    const oilStrength = bGlow === 'riviera-gloss' ? 1.0 : bGlow === 'satin-oil' ? 0.65 : bGlow === 'soft-lotion' ? 0.30 : 0.0;
    const vitMode = (lookInfo.bodyVitiligo && lookInfo.bodyVitiligo !== 'none')
      ? lookInfo.bodyVitiligo
      : (lookInfo.skinDetail === 'vitiligo' ? 'editorial-bi-tone' : 'none');
    const bFreckles = lookInfo.bodyFreckles || 'none';
    const bScar = (lookInfo.bodyScar && lookInfo.bodyScar !== 'none')
      ? lookInfo.bodyScar
      : (lookInfo.scar === 'collar-mark' ? 'collar-mark' : 'none');

    function drawVitCloud(x, y, rx, ry, rot, wrapSeam) {
      const vitCol = blendHexColors(lookInfo.skinHighlightHex || hlHex, '#fff8f2', 0.72);
      const vitRim = blendHexColors(shHex, baseHex, 0.44);
      const xs = wrapSeam ? [x - vSize, x, x + vSize] : [x];
      xs.forEach(function (px) {
        if (px + Math.max(rx, ry) < 0 || px - Math.max(rx, ry) > vSize) return;
        const vg = ctx.createRadialGradient(px, y, Math.min(rx, ry) * 0.12, px, y, Math.max(rx, ry));
        vg.addColorStop(0, hexToRgba(vitCol, 0.82));
        vg.addColorStop(0.72, hexToRgba(vitCol, 0.58));
        vg.addColorStop(0.90, hexToRgba(vitRim, 0.22));
        vg.addColorStop(1, hexToRgba(vitCol, 0));
        ctx.fillStyle = vg;
        ctx.beginPath();
        ctx.ellipse(px, y, rx, ry, rot || 0, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function drawScarLine(x0, y0, cx1, cy1, x1, y1, lw) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = hexToRgba(blendHexColors(shHex, '#7c454a', 0.38), 0.50);
      ctx.lineWidth = lw * 1.9;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cx1, cy1, x1, y1);
      ctx.stroke();

      ctx.strokeStyle = hexToRgba(blendHexColors(hlHex, '#f9e3df', 0.52), 0.82);
      ctx.lineWidth = lw * 0.92;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cx1, cy1, x1, y1);
      ctx.stroke();
      ctx.restore();
    }

    function scatterFreckles(count, seedOff, xStart, xSpan, yStart, ySpan) {
      const fA = blendHexColors(shHex, '#7a4120', 0.48);
      const fB = blendHexColors(shHex, '#9d6237', 0.36);
      for (let i = 0; i < count; i++) {
        const s1 = ((Math.sin((i + seedOff) * 19.7) + 1) * 0.5);
        const s2 = ((Math.cos((i + seedOff) * 13.3) + 1) * 0.5);
        const fx = ((xStart + s1 * xSpan) % vSize + vSize) % vSize;
        const fy = yStart + s2 * ySpan;
        const fr = (1.1 + (i % 3) * 0.45) * Math.max(0.65, sc);
        ctx.fillStyle = hexToRgba(i % 2 === 0 ? fA : fB, 0.34 + (i % 4) * 0.08);
        ctx.beginPath();
        ctx.arc(fx, fy, fr, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 1) Vitiligo Patches
    if (vitMode !== 'none') {
      if (zone === 'neck' && (vitMode === 'gentle-patches' || vitMode === 'editorial-bi-tone')) {
        drawVitCloud(vSize * 0.38, vSize * 0.54, vSize * 0.11, vSize * 0.16, 0.22, false);
        if (vitMode === 'editorial-bi-tone') {
          drawVitCloud(vSize * 0.64, vSize * 0.72, vSize * 0.09, vSize * 0.12, -0.18, false);
        }
      } else if (zone === 'torso-upper') {
        if (vitMode === 'gentle-patches' || vitMode === 'editorial-bi-tone') {
          drawVitCloud(vSize * 0.10, vSize * 0.14, vSize * 0.08, vSize * 0.06, -0.22, true);
          drawVitCloud(vSize * 0.76, vSize * 0.18, vSize * 0.09, vSize * 0.07, 0.25, true);
        }
        if (vitMode === 'editorial-bi-tone') {
          drawVitCloud(vSize * 0.90, vSize * 0.28, vSize * 0.09, vSize * 0.08, 0.14, true);
          drawVitCloud(vSize * 0.44, vSize * 0.22, vSize * 0.10, vSize * 0.08, -0.18, false);
        }
      } else if (zone === 'torso-mid') {
        if (vitMode === 'gentle-patches' || vitMode === 'editorial-bi-tone') {
          drawVitCloud(vSize * 0.06, vSize * 0.56, vSize * 0.07, vSize * 0.09, 0.18, true);
          drawVitCloud(vSize * 0.54, vSize * 0.62, vSize * 0.09, vSize * 0.11, -0.22, false);
        }
        if (vitMode === 'editorial-bi-tone') {
          drawVitCloud(vSize * 0.88, vSize * 0.46, vSize * 0.08, vSize * 0.10, -0.14, true);
        }
      } else if (zone === 'arm') {
        drawVitCloud(vSize * 0.50, vSize * 0.49, vSize * 0.14, vSize * 0.10, 0.12, false);
        if (vitMode === 'editorial-bi-tone') {
          drawVitCloud(vSize * 0.18, vSize * 0.76, vSize * 0.16, vSize * 0.13, -0.2, true);
          drawVitCloud(vSize * 0.74, vSize * 0.26, vSize * 0.14, vSize * 0.15, 0.16, true);
        }
      } else if (zone === 'hand') {
        drawVitCloud(vSize * 0.25, vSize * 0.28, vSize * 0.18, vSize * 0.15, 0, false);
        drawVitCloud(vSize * 0.75, vSize * 0.46, vSize * 0.14, vSize * 0.14, 0.2, false);
      } else if (zone === 'thigh' && vitMode === 'editorial-bi-tone') {
        drawVitCloud(vSize * 0.05, vSize * 0.44, vSize * 0.15, vSize * 0.22, -0.1, true);
        drawVitCloud(vSize * 0.46, vSize * 0.66, vSize * 0.13, vSize * 0.16, 0.2, false);
      } else if (zone === 'shin') {
        drawVitCloud(vSize * 0.02, vSize * 0.12, vSize * 0.14, vSize * 0.10, 0.12, true);
        if (vitMode === 'editorial-bi-tone') {
          drawVitCloud(vSize * 0.56, vSize * 0.46, vSize * 0.14, vSize * 0.18, -0.18, false);
        }
      } else if (zone === 'foot') {
        drawVitCloud(vSize * 0.25, vSize * 0.26, vSize * 0.16, vSize * 0.14, 0, false);
      }
    }

    // 2) Body Freckles
    if (bFreckles !== 'none') {
      if (zone === 'neck') {
        scatterFreckles(bFreckles === 'full-body' ? 28 : 18, 11, vSize * 0.18, vSize * 0.64, vSize * 0.48, vSize * 0.46);
      } else if (zone === 'torso-upper') {
        scatterFreckles(bFreckles === 'shoulders-chest' ? 38 : 54, 29, 0, vSize, vSize * 0.04, vSize * 0.30);
      } else if (zone === 'torso-mid' && (bFreckles === 'sun-dusted' || bFreckles === 'full-body')) {
        scatterFreckles(bFreckles === 'full-body' ? 46 : 30, 53, 0, vSize, vSize * 0.34, vSize * 0.44);
      } else if (zone === 'arm' && (bFreckles === 'sun-dusted' || bFreckles === 'full-body')) {
        scatterFreckles(34, 71, vSize * 0.12, vSize * 0.76, vSize * 0.08, vSize * 0.84);
      } else if (zone === 'hand' && bFreckles === 'full-body') {
        scatterFreckles(14, 83, vSize * 0.10, vSize * 0.32, vSize * 0.16, vSize * 0.62);
      } else if ((zone === 'thigh' || zone === 'shin') && bFreckles === 'full-body') {
        scatterFreckles(30, zone === 'thigh' ? 97 : 113, 0, vSize, vSize * 0.08, vSize * 0.84);
      } else if (zone === 'foot' && bFreckles === 'full-body') {
        scatterFreckles(12, 131, vSize * 0.10, vSize * 0.32, vSize * 0.14, vSize * 0.56);
      }
    }

    // 3) Healing Body Scars
    if (bScar !== 'none') {
      if (bScar === 'collar-mark' && zone === 'torso-upper') {
        drawScarLine(vSize * 0.075, vSize * 0.115, vSize * 0.125, vSize * 0.145, vSize * 0.165, vSize * 0.175, 2.8 * sc);
      } else if (bScar === 'shoulder-blade' && zone === 'torso-upper') {
        drawScarLine(vSize * 0.56, vSize * 0.16, vSize * 0.61, vSize * 0.24, vSize * 0.65, vSize * 0.32, 3.0 * sc);
      } else if (bScar === 'rib-crescent' && zone === 'torso-mid') {
        drawScarLine(vSize * 0.84, vSize * 0.46, vSize * 0.89, vSize * 0.54, vSize * 0.94, vSize * 0.60, 2.8 * sc);
      } else if (bScar === 'forearm-duel' && zone === 'arm') {
        drawScarLine(vSize * 0.18, vSize * 0.24, vSize * 0.28, vSize * 0.30, vSize * 0.38, vSize * 0.37, 2.6 * sc);
      } else if (bScar === 'knee-scrape' && zone === 'shin') {
        drawScarLine(vSize * 0.94, vSize * 0.09, vSize * 0.01, vSize * 0.12, vSize * 0.07, vSize * 0.15, 2.6 * sc);
        drawScarLine(vSize * 0.01, vSize * 0.08, vSize * 0.05, vSize * 0.11, vSize * 0.09, vSize * 0.14, 2.4 * sc);
      }
    }

    // 4) Luminous Alpha CC Body Glow / Oil Highlights
    if (oilStrength > 0.05) {
      const oilCol = blendHexColors(hlHex, '#ffffff', 0.45);
      if (zone === 'torso-upper') {
        [vSize * 0.24, vSize * 0.76].forEach(function (sx) {
          const shOil = ctx.createRadialGradient(sx, vSize * 0.17, 2, sx, vSize * 0.17, vSize * 0.09);
          shOil.addColorStop(0, hexToRgba(oilCol, 0.30 * oilStrength));
          shOil.addColorStop(1, hexToRgba(oilCol, 0));
          ctx.fillStyle = shOil;
          ctx.beginPath();
          ctx.ellipse(sx, vSize * 0.17, vSize * 0.08, vSize * 0.045, 0, 0, Math.PI * 2);
          ctx.fill();
        });
        [0, vSize].forEach(function (fx) {
          const chestOil = ctx.createRadialGradient(fx, vSize * 0.17, 2, fx, vSize * 0.17, vSize * 0.07);
          chestOil.addColorStop(0, hexToRgba(oilCol, 0.28 * oilStrength));
          chestOil.addColorStop(1, hexToRgba(oilCol, 0));
          ctx.fillStyle = chestOil;
          ctx.beginPath();
          ctx.ellipse(fx, vSize * 0.17, vSize * 0.06, vSize * 0.05, 0, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (zone === 'arm') {
        [0, vSize].forEach(function (fx) {
          const armOil = ctx.createLinearGradient(0, vSize * 0.15, 0, vSize * 0.85);
          armOil.addColorStop(0, hexToRgba(oilCol, 0));
          armOil.addColorStop(0.5, hexToRgba(oilCol, 0.24 * oilStrength));
          armOil.addColorStop(1, hexToRgba(oilCol, 0));
          ctx.fillStyle = armOil;
          ctx.beginPath();
          ctx.ellipse(fx, vSize * 0.56, vSize * 0.08, vSize * 0.32, 0, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (zone === 'thigh' || zone === 'shin') {
        [0, vSize].forEach(function (fx) {
          const legOil = ctx.createLinearGradient(0, vSize * 0.12, 0, vSize * 0.86);
          legOil.addColorStop(0, hexToRgba(oilCol, 0));
          legOil.addColorStop(0.5, hexToRgba(oilCol, 0.28 * oilStrength));
          legOil.addColorStop(1, hexToRgba(oilCol, 0));
          ctx.fillStyle = legOil;
          ctx.beginPath();
          ctx.ellipse(fx, vSize * 0.48, vSize * 0.075, vSize * 0.34, 0, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (zone === 'hand' || zone === 'foot') {
        const dOil = ctx.createRadialGradient(vSize * 0.25, vSize * 0.38, 2, vSize * 0.25, vSize * 0.38, vSize * 0.14);
        dOil.addColorStop(0, hexToRgba(oilCol, 0.24 * oilStrength));
        dOil.addColorStop(1, hexToRgba(oilCol, 0));
        ctx.fillStyle = dOil;
        ctx.beginPath();
        ctx.ellipse(vSize * 0.25, vSize * 0.38, vSize * 0.11, vSize * 0.16, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawTorsoTattooAndScar(ctx, vSize, hairRootHex, tattoo, scar) {
    if (!tattoo || tattoo === 'none') return;
    const ink = hexToRgba('#1b242c', 0.76);
    const accentInk = hexToRgba('#2d4a43', 0.62);
    ctx.save();
    ctx.strokeStyle = ink;
    ctx.fillStyle = ink;
    if (tattoo === 'minimalist-script') {
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(vSize * 0.06, vSize * 0.165);
      ctx.bezierCurveTo(vSize * 0.09, vSize * 0.145, vSize * 0.12, vSize * 0.18, vSize * 0.16, vSize * 0.16);
      ctx.stroke();
      for (let di = 0; di < 4; di++) {
        ctx.beginPath();
        ctx.arc(vSize * (0.07 + di * 0.024), vSize * (0.155 + (di % 2) * 0.012), 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (tattoo === 'chest-crest') {
      [0, vSize].forEach(function (fx) {
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(fx, vSize * 0.25, 22, 16, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = accentInk;
        ctx.beginPath();
        ctx.moveTo(fx - 26, vSize * 0.21);
        ctx.quadraticCurveTo(fx, vSize * 0.16, fx + 26, vSize * 0.21);
        ctx.stroke();
        ctx.strokeStyle = ink;
      });
    } else if (tattoo === 'back-wings') {
      const bx = vSize * 0.5;
      [-1, 1].forEach(function (side) {
        ctx.lineWidth = 2.8;
        for (let fi = 0; fi < 5; fi++) {
          ctx.beginPath();
          ctx.moveTo(bx + side * 10, vSize * (0.20 + fi * 0.04));
          ctx.quadraticCurveTo(bx + side * (56 - fi * 5), vSize * (0.12 + fi * 0.055), bx + side * (86 - fi * 10), vSize * (0.24 + fi * 0.06));
          ctx.stroke();
        }
      });
    }
    ctx.restore();
  }

  function createLimbSkinTexture(skinHex, hairMode, hairRootHex, tattooKind, isLeg, texSize, lookInfo, armDef) {
    const THREE = window.THREE;
    const size = texSize || 256;
    const s = size / 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (s !== 1) ctx.scale(s, s);
    const v = 256;

    ctx.fillStyle = skinHex || '#f0cbb4';
    ctx.fillRect(0, 0, v, v);

    // Sims 4 Alpha CC arm & leg anatomical shading
    // Leg UV convention (mirrored per side): v=0 bottom -> canvasY=v; v=1 top -> canvasY=0;
    // u=0/1 (+Z anterior), u=0.25 (lateral outer), u=0.5 (-Z posterior), u=0.75 (medial inner)
    const legMode = isLeg === true ? 'shin' : isLeg;
    if (!legMode && lookInfo) {
      const aDef = typeof armDef === 'number' ? armDef : 0.56;
      const shCol = lookInfo.skinShadowHex || '#c58f70';
      const hlCol = lookInfo.highlighterHex || lookInfo.skinHighlightHex || '#fae0ce';
      const blushCol = lookInfo.skinBlushTint || '#df8b82';
      const hlAmt = typeof lookInfo.highlightIntensity === 'number' ? lookInfo.highlightIntensity : 0.56;
      const dewyM = lookInfo.skinFinish === 'dewy' ? 1.18 : lookInfo.skinFinish === 'velvet' ? 0.80 : 1.0;

      // Subtle skin pore micro-grain
      for (let gi = 0; gi < 48; gi++) {
        const gx = (gi * 67) % 251;
        const gy = (gi * 89) % 251;
        ctx.fillStyle = gi % 2 === 0 ? hexToRgba(shCol, 0.04) : hexToRgba(hlCol, 0.04);
        ctx.fillRect(gx, gy, 1.5, 1.5);
      }

      // Top shoulder deltoid cap warmth & specular highlight (canvasY = 0.72..1.00)
      const deltCap = ctx.createRadialGradient(v * 0.5, v * 0.84, 4, v * 0.5, v * 0.84, 78);
      deltCap.addColorStop(0, hexToRgba(hlCol, (0.24 + hlAmt * 0.22 + aDef * 0.14) * dewyM));
      deltCap.addColorStop(0.55, hexToRgba(blendHexColors(skinHex || '#f0cbb4', blushCol, 0.18), 0.12));
      deltCap.addColorStop(1, hexToRgba(hlCol, 0));
      ctx.fillStyle = deltCap;
      ctx.fillRect(0, v * 0.62, v, v * 0.38);

      // Gentle axillary / inner bicep seam shadow
      const innerShadow = ctx.createLinearGradient(0, v * 0.48, 0, v * 0.96);
      innerShadow.addColorStop(0, hexToRgba(shCol, 0));
      innerShadow.addColorStop(0.65, hexToRgba(shCol, 0.14 + aDef * 0.10));
      innerShadow.addColorStop(1, hexToRgba(shCol, 0.22 + aDef * 0.12));
      ctx.fillStyle = innerShadow;
      ctx.fillRect(0, v * 0.48, v * 0.20, v * 0.48);
      ctx.fillRect(v * 0.80, v * 0.48, v * 0.20, v * 0.48);

      // Bicep anterior highlight (u=0/1, canvasY=0.58..0.80) & Tricep horseshoe contour (u=0.5, canvasY=0.58..0.82)
      [0, v].forEach(function (fx) {
        const bicHl = ctx.createRadialGradient(fx, v * 0.68, 3, fx, v * 0.68, 42);
        bicHl.addColorStop(0, hexToRgba(hlCol, (0.16 + hlAmt * 0.18 + aDef * 0.14) * dewyM));
        bicHl.addColorStop(1, hexToRgba(hlCol, 0));
        ctx.fillStyle = bicHl;
        ctx.beginPath();
        ctx.ellipse(fx, v * 0.68, 28, 34, 0, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.strokeStyle = hexToRgba(shCol, 0.12 + aDef * 0.18);
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(v * 0.5, v * 0.72, 24, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();

      // Antecubital inner-elbow crease + warm blush (u=0/1, canvasY ≈ 0.47..0.52)
      const elbowShade = ctx.createLinearGradient(0, v * 0.45, 0, v * 0.56);
      elbowShade.addColorStop(0, hexToRgba(shCol, 0));
      elbowShade.addColorStop(0.5, hexToRgba(blendHexColors(shCol, blushCol, 0.28), 0.12 + aDef * 0.14));
      elbowShade.addColorStop(1, hexToRgba(shCol, 0));
      ctx.fillStyle = elbowShade;
      ctx.fillRect(0, v * 0.45, v, v * 0.11);

      [0, v].forEach(function (fx) {
        ctx.strokeStyle = hexToRgba(shCol, 0.20 + aDef * 0.24);
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(fx - 26, v * 0.495);
        ctx.quadraticCurveTo(fx, v * 0.515, fx + 26, v * 0.495);
        ctx.stroke();
      });

      // Posterior elbow (olecranon) warm blush ring & highlight (u=0.5, canvasY ≈ 0.49)
      const olecBlush = ctx.createRadialGradient(v * 0.5, v * 0.49, 2, v * 0.5, v * 0.49, 26);
      olecBlush.addColorStop(0, hexToRgba(blendHexColors(shCol, blushCol, 0.36), 0.22 + aDef * 0.18));
      olecBlush.addColorStop(0.65, hexToRgba(shCol, 0.10));
      olecBlush.addColorStop(1, hexToRgba(shCol, 0));
      ctx.fillStyle = olecBlush;
      ctx.beginPath();
      ctx.ellipse(v * 0.5, v * 0.49, 24, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      const olecHl = ctx.createRadialGradient(v * 0.5, v * 0.485, 1, v * 0.5, v * 0.485, 10);
      olecHl.addColorStop(0, hexToRgba(hlCol, (0.20 + aDef * 0.20) * dewyM));
      olecHl.addColorStop(1, hexToRgba(hlCol, 0));
      ctx.fillStyle = olecHl;
      ctx.beginPath();
      ctx.arc(v * 0.5, v * 0.485, 10, 0, Math.PI * 2);
      ctx.fill();

      // Forearm brachioradialis highlight streaks + anterior wrist carpal crease + ulnar styloid bone gleam (canvasY = 0.04..0.38)
      [v * 0.25, v * 0.75].forEach(function (lx) {
        const foreHl = ctx.createLinearGradient(0, v * 0.12, 0, v * 0.44);
        foreHl.addColorStop(0, hexToRgba(hlCol, 0));
        foreHl.addColorStop(0.55, hexToRgba(hlCol, (0.16 + aDef * 0.16) * dewyM));
        foreHl.addColorStop(1, hexToRgba(hlCol, 0));
        ctx.fillStyle = foreHl;
        ctx.beginPath();
        ctx.ellipse(lx, v * 0.29, 18, 36, 0, 0, Math.PI * 2);
        ctx.fill();
      });

      // Inner wrist flexor crease & subtle tendon lines (canvasY ≈ 0.05..0.14, x = 0 & v)
      [0, v].forEach(function (fx) {
        ctx.strokeStyle = hexToRgba(shCol, 0.18 + aDef * 0.22);
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(fx - 24, v * 0.068);
        ctx.quadraticCurveTo(fx, v * 0.082, fx + 24, v * 0.068);
        ctx.stroke();

        ctx.strokeStyle = hexToRgba(hlCol, (0.14 + aDef * 0.14) * dewyM);
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(fx - 7, v * 0.075);
        ctx.lineTo(fx - 5, v * 0.22);
        ctx.moveTo(fx + 7, v * 0.075);
        ctx.lineTo(fx + 5, v * 0.22);
        ctx.stroke();
      });

      // Dorsal wrist bone (ulnar styloid) highlight
      const wristBone = ctx.createRadialGradient(v * 0.42, v * 0.085, 1, v * 0.42, v * 0.085, 12);
      wristBone.addColorStop(0, hexToRgba(hlCol, (0.24 + aDef * 0.24) * dewyM));
      wristBone.addColorStop(1, hexToRgba(hlCol, 0));
      ctx.fillStyle = wristBone;
      ctx.beginPath();
      ctx.arc(v * 0.42, v * 0.085, 12, 0, Math.PI * 2);
      ctx.fill();
    } else if (legMode === 'thigh' && lookInfo) {
      const lDef = typeof armDef === 'number' ? armDef : 0.56;
      const shCol = lookInfo.skinShadowHex || '#c58f70';
      const hlCol = lookInfo.highlighterHex || lookInfo.skinHighlightHex || '#fae0ce';
      const blushCol = lookInfo.skinBlushTint || '#df8b82';
      const hlAmt = typeof lookInfo.highlightIntensity === 'number' ? lookInfo.highlightIntensity : 0.56;
      const dewyM = lookInfo.skinFinish === 'dewy' ? 1.18 : lookInfo.skinFinish === 'velvet' ? 0.80 : 1.0;

      for (let gi = 0; gi < 48; gi++) {
        const gx = (gi * 71) % 251;
        const gy = (gi * 97) % 251;
        ctx.fillStyle = gi % 2 === 0 ? hexToRgba(shCol, 0.04) : hexToRgba(hlCol, 0.04);
        ctx.fillRect(gx, gy, 1.5, 1.5);
      }

      // Front quadriceps & vastus lateralis specular ribbon (x = 0 & v front, x = 0.25 outer)
      [0, v].forEach(function (fx) {
        const quadHl = ctx.createLinearGradient(0, v * 0.10, 0, v * 0.84);
        quadHl.addColorStop(0, hexToRgba(hlCol, 0));
        quadHl.addColorStop(0.45, hexToRgba(hlCol, (0.20 + hlAmt * 0.18 + lDef * 0.16) * dewyM));
        quadHl.addColorStop(1, hexToRgba(hlCol, 0));
        ctx.fillStyle = quadHl;
        ctx.beginPath();
        ctx.ellipse(fx, v * 0.46, 36, 86, 0, 0, Math.PI * 2);
        ctx.fill();

        // Lower VMO teardrop highlight just above knee
        const vmoHl = ctx.createRadialGradient(fx + (fx === 0 ? -16 : 16), v * 0.82, 2, fx + (fx === 0 ? -16 : 16), v * 0.82, 24);
        vmoHl.addColorStop(0, hexToRgba(hlCol, (0.16 + lDef * 0.16) * dewyM));
        vmoHl.addColorStop(1, hexToRgba(hlCol, 0));
        ctx.fillStyle = vmoHl;
        ctx.beginPath();
        ctx.arc(fx + (fx === 0 ? -16 : 16), v * 0.82, 24, 0, Math.PI * 2);
        ctx.fill();
      });

      // Lateral IT-band sleek sheen (u = 0.25)
      const itHl = ctx.createLinearGradient(0, v * 0.12, 0, v * 0.88);
      itHl.addColorStop(0, hexToRgba(hlCol, 0));
      itHl.addColorStop(0.5, hexToRgba(hlCol, (0.16 + lDef * 0.14) * dewyM));
      itHl.addColorStop(1, hexToRgba(hlCol, 0));
      ctx.fillStyle = itHl;
      ctx.beginPath();
      ctx.ellipse(v * 0.25, v * 0.50, 18, 86, 0, 0, Math.PI * 2);
      ctx.fill();

      // Medial inner thigh warm adductor shadow (u = 0.75)
      const innSh = ctx.createRadialGradient(v * 0.75, v * 0.42, 4, v * 0.75, v * 0.42, 56);
      innSh.addColorStop(0, hexToRgba(blendHexColors(shCol, blushCol, 0.22), 0.18 + lDef * 0.14));
      innSh.addColorStop(1, hexToRgba(shCol, 0));
      ctx.fillStyle = innSh;
      ctx.beginPath();
      ctx.ellipse(v * 0.75, v * 0.42, 36, 78, 0, 0, Math.PI * 2);
      ctx.fill();

      // Posterior sub-gluteal under-cheek warmth & hamstring shadow groove (u = 0.5)
      const gluteFold = ctx.createLinearGradient(0, v * 0.04, 0, v * 0.24);
      gluteFold.addColorStop(0, hexToRgba(shCol, 0.26 + lDef * 0.16));
      gluteFold.addColorStop(0.55, hexToRgba(blendHexColors(shCol, blushCol, 0.30), 0.12));
      gluteFold.addColorStop(1, hexToRgba(shCol, 0));
      ctx.fillStyle = gluteFold;
      ctx.fillRect(v * 0.30, v * 0.02, v * 0.40, v * 0.22);

      ctx.strokeStyle = hexToRgba(shCol, 0.12 + lDef * 0.14);
      ctx.lineWidth = 4.0;
      ctx.beginPath();
      ctx.moveTo(v * 0.50, v * 0.22);
      ctx.lineTo(v * 0.50, v * 0.86);
      ctx.stroke();

      // Warm knee-approach blush & supra-patellar shadow near bottom (canvasY = 0.88..1.00)
      [0, v].forEach(function (fx) {
        const topKneeBlush = ctx.createRadialGradient(fx, v * 0.96, 2, fx, v * 0.96, 30);
        topKneeBlush.addColorStop(0, hexToRgba(blushCol, 0.14 + lDef * 0.12));
        topKneeBlush.addColorStop(1, hexToRgba(blushCol, 0));
        ctx.fillStyle = topKneeBlush;
        ctx.fillRect(Math.max(0, fx - 32), v * 0.84, 64, v * 0.16);
      });
    } else if (legMode === 'shin' && lookInfo) {
      const lDef = typeof armDef === 'number' ? armDef : 0.56;
      const shCol = lookInfo.skinShadowHex || '#c58f70';
      const hlCol = lookInfo.highlighterHex || lookInfo.skinHighlightHex || '#fae0ce';
      const blushCol = lookInfo.skinBlushTint || '#df8b82';
      const hlAmt = typeof lookInfo.highlightIntensity === 'number' ? lookInfo.highlightIntensity : 0.56;
      const dewyM = lookInfo.skinFinish === 'dewy' ? 1.18 : lookInfo.skinFinish === 'velvet' ? 0.80 : 1.0;

      for (let gi = 0; gi < 48; gi++) {
        const gx = (gi * 73) % 251;
        const gy = (gi * 83) % 251;
        ctx.fillStyle = gi % 2 === 0 ? hexToRgba(shCol, 0.04) : hexToRgba(hlCol, 0.04);
        ctx.fillRect(gx, gy, 1.5, 1.5);
      }

      // 1) Patella (Kneecap) front knee blush, patellar shadow arc & glossy kneecap crest (canvasY = 0.03..0.22, x = 0 & v)
      [0, v].forEach(function (fx) {
        const kneeBlush = ctx.createRadialGradient(fx, v * 0.11, 2, fx, v * 0.11, 34);
        kneeBlush.addColorStop(0, hexToRgba(blendHexColors(skinHex || '#f0cbb4', blushCol, 0.40), 0.22 + lDef * 0.16));
        kneeBlush.addColorStop(1, hexToRgba(blushCol, 0));
        ctx.fillStyle = kneeBlush;
        ctx.beginPath();
        ctx.ellipse(fx, v * 0.11, 30, 22, 0, 0, Math.PI * 2);
        ctx.fill();

        const patHl = ctx.createRadialGradient(fx, v * 0.105, 1, fx, v * 0.105, 18);
        patHl.addColorStop(0, hexToRgba(hlCol, (0.28 + hlAmt * 0.22 + lDef * 0.20) * dewyM));
        patHl.addColorStop(1, hexToRgba(hlCol, 0));
        ctx.fillStyle = patHl;
        ctx.beginPath();
        ctx.ellipse(fx, v * 0.105, 16, 13, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = hexToRgba(shCol, 0.20 + lDef * 0.22);
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(fx - 20, v * 0.155);
        ctx.quadraticCurveTo(fx, v * 0.175, fx + 20, v * 0.155);
        ctx.stroke();
      });

      // 2) Posterior Knee (Popliteal Fossa) crease & twin tendon ridges (u = 0.5, canvasY = 0.06..0.18)
      const popBlush = ctx.createRadialGradient(v * 0.5, v * 0.11, 2, v * 0.5, v * 0.11, 28);
      popBlush.addColorStop(0, hexToRgba(blendHexColors(shCol, blushCol, 0.28), 0.22 + lDef * 0.16));
      popBlush.addColorStop(1, hexToRgba(shCol, 0));
      ctx.fillStyle = popBlush;
      ctx.beginPath();
      ctx.ellipse(v * 0.5, v * 0.11, 28, 14, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = hexToRgba(shCol, 0.22 + lDef * 0.24);
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(v * 0.38, v * 0.112);
      ctx.quadraticCurveTo(v * 0.50, v * 0.125, v * 0.62, v * 0.112);
      ctx.stroke();

      // 3) Anterior Tibia (Shinbone) vertical highlight ribbon (x = 0 & v, canvasY = 0.22..0.82)
      [0, v].forEach(function (fx) {
        const shinHl = ctx.createLinearGradient(0, v * 0.22, 0, v * 0.84);
        shinHl.addColorStop(0, hexToRgba(hlCol, 0));
        shinHl.addColorStop(0.45, hexToRgba(hlCol, (0.22 + hlAmt * 0.18 + lDef * 0.18) * dewyM));
        shinHl.addColorStop(1, hexToRgba(hlCol, 0));
        ctx.fillStyle = shinHl;
        ctx.beginPath();
        ctx.ellipse(fx, v * 0.52, 16, 74, 0, 0, Math.PI * 2);
        ctx.fill();
      });

      // 4) Gastrocnemius Calf Twin Bellies (lateral u=0.38 higher, medial u=0.62 lower) + central V-cleft + Achilles tendon
      const latCalf = ctx.createRadialGradient(v * 0.38, v * 0.34, 2, v * 0.38, v * 0.34, 30);
      latCalf.addColorStop(0, hexToRgba(hlCol, (0.18 + lDef * 0.18) * dewyM));
      latCalf.addColorStop(1, hexToRgba(hlCol, 0));
      ctx.fillStyle = latCalf;
      ctx.beginPath();
      ctx.ellipse(v * 0.38, v * 0.34, 20, 34, -0.08, 0, Math.PI * 2);
      ctx.fill();

      const medCalf = ctx.createRadialGradient(v * 0.62, v * 0.38, 2, v * 0.62, v * 0.38, 32);
      medCalf.addColorStop(0, hexToRgba(hlCol, (0.20 + lDef * 0.18) * dewyM));
      medCalf.addColorStop(1, hexToRgba(hlCol, 0));
      ctx.fillStyle = medCalf;
      ctx.beginPath();
      ctx.ellipse(v * 0.62, v * 0.38, 22, 36, 0.08, 0, Math.PI * 2);
      ctx.fill();

      // Inter-gastroc shadow cleft & lower gastroc horseshoe
      ctx.strokeStyle = hexToRgba(shCol, 0.16 + lDef * 0.22);
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(v * 0.50, v * 0.26);
      ctx.lineTo(v * 0.50, v * 0.48);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(v * 0.50, v * 0.44, 24, 0.18 * Math.PI, 0.82 * Math.PI);
      ctx.stroke();

      // Achilles tendon cord (u = 0.5, canvasY = 0.56..0.96) + flanking retromalleolar ankle shadows
      ctx.strokeStyle = hexToRgba(hlCol, (0.20 + lDef * 0.20) * dewyM);
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.moveTo(v * 0.50, v * 0.56);
      ctx.lineTo(v * 0.50, v * 0.95);
      ctx.stroke();

      [v * 0.41, v * 0.59].forEach(function (ax) {
        const achSh = ctx.createLinearGradient(0, v * 0.62, 0, v * 0.96);
        achSh.addColorStop(0, hexToRgba(shCol, 0));
        achSh.addColorStop(0.55, hexToRgba(shCol, 0.18 + lDef * 0.16));
        achSh.addColorStop(1, hexToRgba(shCol, 0.06));
        ctx.fillStyle = achSh;
        ctx.beginPath();
        ctx.ellipse(ax, v * 0.80, 9, 34, 0, 0, Math.PI * 2);
        ctx.fill();
      });

      // Lateral (u=0.25, slightly lower) & Medial (u=0.75, slightly higher) ankle malleolus bone highlights + anterior crease
      [
        [v * 0.25, v * 0.905],
        [v * 0.75, v * 0.865],
      ].forEach(function (mp) {
        const mal = ctx.createRadialGradient(mp[0], mp[1], 1, mp[0], mp[1], 12);
        mal.addColorStop(0, hexToRgba(hlCol, (0.26 + lDef * 0.24) * dewyM));
        mal.addColorStop(1, hexToRgba(hlCol, 0));
        ctx.fillStyle = mal;
        ctx.beginPath();
        ctx.arc(mp[0], mp[1], 12, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    paintBodyOverlayDetails(ctx, !legMode ? 'arm' : legMode === 'thigh' ? 'thigh' : 'shin', v, lookInfo, skinHex);

    if (hairMode && hairMode !== 'none') {
      const dense = hairMode === 'full-chest';
      ctx.strokeStyle = hexToRgba(hairRootHex || '#2c1e19', dense ? 0.42 : 0.22);
      ctx.lineWidth = dense ? 1.5 : 1.0;
      const step = dense ? 10 : 18;
      for (let x = 8; x < v; x += step) {
        for (let y = 18; y < v - 22; y += step) {
          const jx = x + Math.sin(y * 1.7 + x) * 4;
          ctx.beginPath();
          ctx.moveTo(jx, y);
          ctx.lineTo(jx + 2, y + 6);
          ctx.stroke();
        }
      }
    }

    if ((tattooKind === 'sleeve-floral' && !legMode) || (tattooKind === 'leg-vine' && Boolean(legMode))) {
      ctx.strokeStyle = hexToRgba('#1b262c', 0.78);
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(v * 0.28, v * 0.14);
      ctx.bezierCurveTo(v * 0.68, v * 0.34, v * 0.18, v * 0.62, v * 0.56, v * 0.84);
      ctx.stroke();

      const petals = [
        [v * 0.42, v * 0.28, 12],
        [v * 0.36, v * 0.50, 14],
        [v * 0.50, v * 0.70, 11],
      ];
      petals.forEach(function (p) {
        ctx.fillStyle = hexToRgba('#7a2638', 0.65);
        ctx.beginPath();
        ctx.arc(p[0], p[1], p[2], 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = hexToRgba('#1b262c', 0.75);
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.fillStyle = hexToRgba('#234c3a', 0.62);
        ctx.beginPath();
        ctx.ellipse(p[0] + p[2] * 1.1, p[1] + 4, 8, 4, 0.5, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * 256x256 Sims 4 Alpha CC Foot & Sole Skin Texture:
   * u = 0.25 is Dorsal (instep tendons, ankle bridge, warm toe-knuckle blush)
   * u = 0.75 is Plantar (warm rosy heel pad, arch shadow & ball-of-foot pad)
   */
  function createFootSkinTexture(skinHex, legDef, lookInfo, texSize) {
    const THREE = window.THREE;
    const size = texSize || 256;
    const s = size / 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (s !== 1) ctx.scale(s, s);
    const v = 256;

    const baseSkin = skinHex || '#f0cbb4';
    ctx.fillStyle = baseSkin;
    ctx.fillRect(0, 0, v, v);

    if (lookInfo) {
      const lDef = typeof legDef === 'number' ? legDef : 0.56;
      const shCol = lookInfo.skinShadowHex || '#c58f70';
      const hlCol = lookInfo.highlighterHex || lookInfo.skinHighlightHex || '#fae0ce';
      const blushCol = lookInfo.skinBlushTint || '#df8b82';
      const dewyM = lookInfo.skinFinish === 'dewy' ? 1.18 : lookInfo.skinFinish === 'velvet' ? 0.80 : 1.0;

      // Dorsal instep (u = 0.25): toe-knuckle warmth + 4 dorsal tendon rays + instep gleam
      const dorsX = v * 0.25;
      const toeBlush = ctx.createRadialGradient(dorsX, v * 0.16, 4, dorsX, v * 0.16, 48);
      toeBlush.addColorStop(0, hexToRgba(blushCol, 0.22 + lDef * 0.14));
      toeBlush.addColorStop(1, hexToRgba(blushCol, 0));
      ctx.fillStyle = toeBlush;
      ctx.beginPath();
      ctx.ellipse(dorsX, v * 0.16, 44, 26, 0, 0, Math.PI * 2);
      ctx.fill();

      [-22, -7, 8, 22].forEach(function (tx) {
        ctx.strokeStyle = hexToRgba(hlCol, (0.18 + lDef * 0.18) * dewyM);
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(dorsX + tx * 0.45, v * 0.72);
        ctx.lineTo(dorsX + tx, v * 0.16);
        ctx.stroke();
      });

      const instepHl = ctx.createRadialGradient(dorsX, v * 0.44, 2, dorsX, v * 0.44, 34);
      instepHl.addColorStop(0, hexToRgba(hlCol, (0.20 + lDef * 0.18) * dewyM));
      instepHl.addColorStop(1, hexToRgba(hlCol, 0));
      ctx.fillStyle = instepHl;
      ctx.beginPath();
      ctx.ellipse(dorsX, v * 0.44, 26, 36, 0, 0, Math.PI * 2);
      ctx.fill();

      // Plantar sole (u = 0.75): rosy ball-of-foot pad (top), shadowed arch (mid), rosy heel pad (bottom)
      const soleX = v * 0.75;
      [v * 0.22, v * 0.78].forEach(function (sy, idx) {
        const pad = ctx.createRadialGradient(soleX, sy, 3, soleX, sy, 38);
        pad.addColorStop(0, hexToRgba(blendHexColors(baseSkin, blushCol, 0.56), idx === 0 ? 0.34 : 0.30));
        pad.addColorStop(1, hexToRgba(blushCol, 0));
        ctx.fillStyle = pad;
        ctx.beginPath();
        ctx.ellipse(soleX, sy, 34, 28, 0, 0, Math.PI * 2);
        ctx.fill();
      });

      const archSh = ctx.createRadialGradient(soleX, v * 0.50, 2, soleX, v * 0.50, 32);
      archSh.addColorStop(0, hexToRgba(shCol, 0.18 + lDef * 0.14));
      archSh.addColorStop(1, hexToRgba(shCol, 0));
      ctx.fillStyle = archSh;
      ctx.beginPath();
      ctx.ellipse(soleX, v * 0.50, 28, 30, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    paintBodyOverlayDetails(ctx, 'foot', v, lookInfo, baseSkin);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * 256x256 Sims 4 Alpha CC Hand & Palm Skin Texture:
   * u = 0.25 is Dorsal (back of hand: metacarpal tendons, knuckle blush & highlights)
   * u = 0.75 is Palmar (inner palm: warm rosy palm flush, thenar eminence & palmar creases)
   */
  function createHandSkinTexture(skinHex, armDef, lookInfo, texSize) {
    const THREE = window.THREE;
    const size = texSize || 256;
    const s = size / 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (s !== 1) ctx.scale(s, s);
    const v = 256;

    const baseSkin = skinHex || '#f0cbb4';
    ctx.fillStyle = baseSkin;
    ctx.fillRect(0, 0, v, v);

    if (lookInfo) {
      const aDef = typeof armDef === 'number' ? armDef : 0.56;
      const shCol = lookInfo.skinShadowHex || '#c58f70';
      const hlCol = lookInfo.highlighterHex || lookInfo.skinHighlightHex || '#fae0ce';
      const blushCol = lookInfo.skinBlushTint || '#df8b82';
      const dewyM = lookInfo.skinFinish === 'dewy' ? 1.18 : lookInfo.skinFinish === 'velvet' ? 0.80 : 1.0;

      // Dorsal Back of Hand (x = v * 0.25): soft knuckle warmth + 4 dorsal extensor tendon highlights + knuckle crests
      const dorsX = v * 0.25;
      const dorsWarm = ctx.createRadialGradient(dorsX, v * 0.24, 4, dorsX, v * 0.24, 52);
      dorsWarm.addColorStop(0, hexToRgba(blushCol, 0.20 + aDef * 0.14));
      dorsWarm.addColorStop(1, hexToRgba(blushCol, 0));
      ctx.fillStyle = dorsWarm;
      ctx.beginPath();
      ctx.ellipse(dorsX, v * 0.24, 44, 28, 0, 0, Math.PI * 2);
      ctx.fill();

      [-26, -9, 9, 26].forEach(function (kx) {
        ctx.strokeStyle = hexToRgba(hlCol, (0.16 + aDef * 0.18) * dewyM);
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(dorsX + kx * 0.72, v * 0.82);
        ctx.lineTo(dorsX + kx, v * 0.22);
        ctx.stroke();

        const knHl = ctx.createRadialGradient(dorsX + kx, v * 0.18, 0.5, dorsX + kx, v * 0.18, 8);
        knHl.addColorStop(0, hexToRgba(hlCol, (0.28 + aDef * 0.24) * dewyM));
        knHl.addColorStop(1, hexToRgba(hlCol, 0));
        ctx.fillStyle = knHl;
        ctx.beginPath();
        ctx.arc(dorsX + kx, v * 0.18, 8, 0, Math.PI * 2);
        ctx.fill();
      });

      // Inner Palm (x = v * 0.75): rosy palmar blush, sunken center hollow & delicate palmar crease lines
      const palmX = v * 0.75;
      const palmFlush = ctx.createRadialGradient(palmX, v * 0.52, 6, palmX, v * 0.52, 60);
      palmFlush.addColorStop(0, hexToRgba(blendHexColors(baseSkin, blushCol, 0.34), 0.24));
      palmFlush.addColorStop(0.65, hexToRgba(shCol, 0.14 + aDef * 0.10));
      palmFlush.addColorStop(1, hexToRgba(shCol, 0));
      ctx.fillStyle = palmFlush;
      ctx.beginPath();
      ctx.ellipse(palmX, v * 0.52, 46, 56, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = hexToRgba(shCol, 0.22 + aDef * 0.18);
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(palmX - 28, v * 0.34);
      ctx.quadraticCurveTo(palmX + 4, v * 0.38, palmX + 26, v * 0.44);
      ctx.moveTo(palmX - 18, v * 0.46);
      ctx.quadraticCurveTo(palmX + 6, v * 0.62, palmX - 6, v * 0.80);
      ctx.stroke();
    }

    paintBodyOverlayDetails(ctx, 'hand', v, lookInfo, baseSkin);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * 512x512 / 256x256 pure anatomical torso skin underneath elevated 3D worn garment shells
   * (or lace foundation lingerie when outfitId === 'foundation-slip').
   */
  function createTorsoBareSkinTexture(outfitId, primaryHex, goldHex, skinHex, texSize, chestHair, hairRootHex, tattoo, scar, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw) {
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

    ctx.fillStyle = skin;
    ctx.fillRect(0, 0, vSize, vSize);
    drawTorsoNeckCollarboneSkin(ctx, vSize, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw);
    drawTorsoMidAndBackSkin(ctx, vSize, lookInfo, torsoDef, muscleRaw, isMale);

    if (chestHair && chestHair !== 'none') {
      ctx.strokeStyle = hexToRgba(hairRootHex || '#2c1e19', chestHair === 'full-chest' ? 0.50 : 0.26);
      ctx.lineWidth = chestHair === 'full-chest' ? 2.0 : 1.4;
      const count = chestHair === 'full-chest' ? 80 : 38;
      for (let hi = 0; hi < count; hi++) {
        const sideU = (hi % 2 === 0 ? 0.06 : 0.94) + Math.sin(hi * 3.7) * 0.09;
        const hx = ((sideU + 1) % 1) * vSize;
        const hy = vSize * (0.20 + (hi / count) * 0.38);
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(hx + Math.cos(hi) * 5, hy + 6);
        ctx.stroke();
      }
    }

    drawTorsoTattooAndScar(ctx, vSize, hairRootHex, tattoo, scar);

    if (outfitId === 'foundation-slip') {
      const braTop = vSize * 0.22;
      const braBot = vSize * 0.40;
      ctx.fillStyle = primaryHex || '#ece7e1';
      ctx.fillRect(0, braTop, vSize, braBot - braTop);
      ctx.strokeStyle = goldHex || '#d4af55';
      ctx.lineWidth = 4;
      ctx.strokeRect(0, braTop, vSize, braBot - braTop);
      ctx.fillStyle = primaryHex || '#ece7e1';
      ctx.fillRect(0, vSize * 0.80, vSize, vSize * 0.20);
      ctx.strokeRect(0, vSize * 0.80, vSize, vSize * 0.20);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * 512x512 / 256x256 Sims 4 Alpha CC woven/leather/knit/puffer/brocade fabric texture
   * for elevated 3D worn garment shells (topShell, jacketShell, pelvisBottomShell).
   * UV layout: u=0/1 = front center, u=0.25/0.75 = side seams, u=0.5 = back, v=1 = top, v=0 = bottom.
   */
  function createShellGarmentTexture(pattern, primaryHex, secondaryHex, accentHex, trimHex, texSize) {
    const THREE = window.THREE;
    const size = texSize || 256;
    const s = size / 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (s !== 1) ctx.scale(s, s);
    const v = 256;
    const base = primaryHex || '#2c2732';
    const sec = secondaryHex || '#d4af55';
    const acc = accentHex || '#ffffff';
    const trim = trimHex || '#fffaf2';

    const baseGrad = ctx.createLinearGradient(0, 0, v, 0);
    baseGrad.addColorStop(0, base);
    baseGrad.addColorStop(0.25, blendHexColors(base, '#000000', 0.08));
    baseGrad.addColorStop(0.5, base);
    baseGrad.addColorStop(0.75, blendHexColors(base, '#000000', 0.08));
    baseGrad.addColorStop(1, base);
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, v, v);

    if (pattern === 'ribbed') {
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.14)';
      ctx.lineWidth = 2;
      for (let x = 2; x < v; x += 6) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, v);
        ctx.stroke();
      }
    } else if (pattern === 'plaid') {
      ctx.strokeStyle = hexToRgba(acc, 0.42);
      ctx.lineWidth = 3;
      for (let px = 0; px < v; px += 28) {
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, v);
        ctx.stroke();
      }
      for (let py = 0; py < v; py += 26) {
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(v, py);
        ctx.stroke();
      }
      ctx.strokeStyle = hexToRgba(sec, 0.28);
      ctx.lineWidth = 1.5;
      for (let px = 14; px < v; px += 28) {
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, v);
        ctx.stroke();
      }
    } else if (pattern === 'argyle') {
      ctx.fillStyle = hexToRgba(acc, 0.85);
      for (let gx = 16; gx < v; gx += 40) {
        for (let gy = 18; gy < v; gy += 44) {
          ctx.beginPath();
          ctx.moveTo(gx, gy - 16);
          ctx.lineTo(gx + 14, gy);
          ctx.lineTo(gx, gy + 16);
          ctx.lineTo(gx - 14, gy);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.strokeStyle = hexToRgba(sec, 0.45);
      ctx.lineWidth = 1.5;
      for (let x = 0; x < v; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + 40, v);
        ctx.stroke();
      }
    } else if (pattern === 'stripe') {
      ctx.fillStyle = acc;
      for (let sy = 14; sy < v; sy += 26) {
        ctx.fillRect(0, sy, v, 8);
      }
    } else if (pattern === 'floral') {
      for (let fx = 18; fx < v; fx += 44) {
        for (let fy = 22; fy < v - 12; fy += 48) {
          ctx.fillStyle = sec;
          ctx.beginPath();
          ctx.ellipse(fx, fy, 11, 8, (fx + fy) * 0.03, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = acc;
          ctx.beginPath();
          ctx.ellipse(fx + 8, fy + 8, 7, 5, -0.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (pattern === 'lace') {
      ctx.strokeStyle = hexToRgba(trim, 0.65);
      ctx.lineWidth = 1.6;
      for (let lx = 14; lx < v; lx += 28) {
        for (let ly = 14; ly < v; ly += 28) {
          ctx.beginPath();
          ctx.arc(lx, ly, 9, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(lx, ly, 3, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    } else if (pattern === 'brocade') {
      ctx.strokeStyle = hexToRgba(sec, 0.56);
      ctx.lineWidth = 2;
      for (let gx = 24; gx < v; gx += 48) {
        for (let gy = 28; gy < v - 18; gy += 48) {
          ctx.beginPath();
          ctx.ellipse(gx, gy, 10, 16, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(gx, gy, 4, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    } else if (pattern === 'leather') {
      const lGrad = ctx.createLinearGradient(0, 0, v, v);
      lGrad.addColorStop(0, blendHexColors(base, '#ffffff', 0.14));
      lGrad.addColorStop(0.5, base);
      lGrad.addColorStop(1, blendHexColors(base, '#000000', 0.18));
      ctx.fillStyle = lGrad;
      ctx.fillRect(0, 0, v, v);
      // Tailored leather panel stitch seams along princess lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.4;
      [v * 0.12, v * 0.25, v * 0.75, v * 0.88].forEach(function (sx) {
        ctx.beginPath();
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, v);
        ctx.stroke();
      });
      ctx.setLineDash([]);
    } else if (pattern === 'puffer') {
      for (let py = 0; py < v; py += 42) {
        const bg = ctx.createLinearGradient(0, py, 0, py + 42);
        bg.addColorStop(0, blendHexColors(base, '#000000', 0.22));
        bg.addColorStop(0.45, blendHexColors(base, '#ffffff', 0.12));
        bg.addColorStop(1, blendHexColors(base, '#000000', 0.24));
        ctx.fillStyle = bg;
        ctx.fillRect(0, py, v, 42);
      }
    } else if (pattern === 'denim' || pattern === 'daisy') {
      ctx.strokeStyle = 'rgba(255,255,255,0.10)';
      ctx.lineWidth = 1.6;
      for (let d = -v; d < v * 2; d += 10) {
        ctx.beginPath();
        ctx.moveTo(d, 0);
        ctx.lineTo(d + v, v);
        ctx.stroke();
      }
      // Denim gold topstitching along side seams & hem
      ctx.strokeStyle = 'rgba(224, 178, 92, 0.55)';
      ctx.setLineDash([5, 3]);
      ctx.lineWidth = 1.8;
      [v * 0.25, v * 0.75].forEach(function (sx) {
        ctx.beginPath();
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, v);
        ctx.stroke();
      });
      ctx.strokeRect(0, 6, v, 8);
      ctx.setLineDash([]);
    } else if (pattern === 'bunny') {
      ctx.fillStyle = '#fff9fc';
      [0, v].forEach(function (bx) {
        ctx.beginPath();
        ctx.arc(bx, v * 0.44, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(bx - 8, v * 0.26, 5, 14, -0.15, 0, Math.PI * 2);
        ctx.ellipse(bx + 8, v * 0.26, 5, 14, 0.15, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (pattern === 'apron') {
      ctx.fillStyle = trim;
      ctx.fillRect(0, v * 0.14, v * 0.24, v * 0.86);
      ctx.fillRect(v * 0.76, v * 0.14, v * 0.24, v * 0.86);
      ctx.strokeStyle = sec;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(10, v * 0.54, 40, 38);
      ctx.strokeRect(v - 50, v * 0.54, 40, 38);
    } else if (pattern === 'pinstripe' || pattern === 'tailored') {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1.6;
      for (let x = 10; x < v; x += 22) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, v);
        ctx.stroke();
      }
    } else if (pattern === 'satin') {
      const sg = ctx.createLinearGradient(0, 0, v, v * 0.75);
      sg.addColorStop(0, blendHexColors(base, '#ffffff', 0.18));
      sg.addColorStop(0.5, base);
      sg.addColorStop(1, blendHexColors(base, '#000000', 0.14));
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, v, v);
    } else if (pattern === 'taupe-ruched') {
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, v, v);
      // Draped diagonal waist ruches converging toward front-left hip (u ~ 0.14 => x ~ 36)
      ctx.strokeStyle = 'rgba(24, 16, 12, 0.28)';
      ctx.lineWidth = 3.2;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(0, 125 + i * 18);
        ctx.quadraticCurveTo(60, 155 + i * 10, 118, 178);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(v, 125 + i * 18);
        ctx.quadraticCurveTo(v - 60, 155 + i * 10, v - 118, 178);
        ctx.stroke();
      }
      ctx.fillStyle = blendHexColors(base, '#ffffff', 0.12);
      ctx.fillRect(0, 0, v, 36);
    } else if (pattern === 'vert-stripe') {
      const stripeCols = ['#ebe5db', '#1c1b20', '#96887c', '#ebe5db', '#272429', '#c8beb2'];
      const sw = 12;
      for (let x = 0, si = 0; x < v; x += sw, si++) {
        ctx.fillStyle = stripeCols[si % stripeCols.length];
        ctx.fillRect(x, 0, sw + 1, v);
      }
    } else if (pattern === 'rose-toile') {
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, v, v);
      for (let rx = 18; rx < v; rx += 42) {
        for (let ry = 18; ry < v; ry += 44) {
          ctx.fillStyle = sec;
          ctx.beginPath();
          ctx.arc(rx + ((ry % 88 === 18) ? 0 : 14), ry, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = hexToRgba(acc, 0.65);
          ctx.beginPath();
          ctx.arc(rx + ((ry % 88 === 18) ? 5 : 19), ry + 6, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (pattern === 'butter-hibiscus') {
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, v, v);
      for (let lx = 16; lx < v; lx += 32) {
        for (let ly = 20; ly < v; ly += 32) {
          ctx.fillStyle = hexToRgba(acc, 0.52);
          ctx.beginPath();
          ctx.arc(lx + (ly % 64 === 20 ? 0 : 12), ly, 5.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      for (let fx = 28; fx < v; fx += 64) {
        ctx.fillStyle = sec;
        ctx.beginPath();
        ctx.arc(fx, v - 36, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f6b13c';
        ctx.beginPath();
        ctx.arc(fx, v - 36, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pattern === 'marigold-satin') {
      const mg = ctx.createLinearGradient(0, 0, v, v);
      mg.addColorStop(0, blendHexColors(base, '#fff3b8', 0.25));
      mg.addColorStop(0.5, base);
      mg.addColorStop(1, blendHexColors(base, '#8e5a08', 0.24));
      ctx.fillStyle = mg;
      ctx.fillRect(0, 0, v, v);
      ctx.strokeStyle = 'rgba(130, 82, 10, 0.26)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, v * 0.44);
      ctx.lineTo(v, v * 0.44);
      ctx.stroke();
    } else if (pattern === 'leopard') {
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, v, v);
      for (let lx = 14; lx < v; lx += 28) {
        for (let ly = 14; ly < v; ly += 28) {
          const ox = (ly % 56 === 14) ? 0 : 11;
          ctx.fillStyle = blendHexColors(base, '#5e3214', 0.46);
          ctx.beginPath();
          ctx.arc(lx + ox, ly, 7.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = acc;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(lx + ox, ly, 7.5, 0.3, Math.PI * 1.65);
          ctx.stroke();
        }
      }
    } else if (pattern === 'red-gingham') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, v, v);
      const step = 22;
      ctx.fillStyle = hexToRgba(base, 0.56);
      for (let x = 0; x < v; x += step * 2) ctx.fillRect(x, 0, step, v);
      for (let y = 0; y < v; y += step * 2) ctx.fillRect(0, y, v, step);
    } else if (pattern === 'sunset-hibiscus') {
      const hg = ctx.createLinearGradient(0, 0, 0, v);
      hg.addColorStop(0, base);
      hg.addColorStop(0.55, acc);
      hg.addColorStop(1, trim);
      ctx.fillStyle = hg;
      ctx.fillRect(0, 0, v, v);
      for (let fx = 22; fx < v; fx += 48) {
        for (let fy = 26; fy < v; fy += 54) {
          ctx.fillStyle = 'rgba(255, 240, 210, 0.52)';
          ctx.beginPath();
          ctx.arc(fx, fy, 12, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#9c2046';
          ctx.beginPath();
          ctx.arc(fx, fy, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (pattern === 'champagne-cowl') {
      const cg = ctx.createLinearGradient(0, 0, v, 0);
      cg.addColorStop(0, blendHexColors(base, '#fff6df', 0.32));
      cg.addColorStop(0.25, base);
      cg.addColorStop(0.5, blendHexColors(base, '#8b6a38', 0.16));
      cg.addColorStop(0.75, base);
      cg.addColorStop(1, blendHexColors(base, '#fff6df', 0.32));
      ctx.fillStyle = cg;
      ctx.fillRect(0, 0, v, v);
      ctx.strokeStyle = 'rgba(255, 248, 224, 0.42)';
      ctx.lineWidth = 2.4;
      for (let dy = 26; dy < 140; dy += 26) {
        ctx.beginPath();
        ctx.moveTo(0, dy);
        ctx.quadraticCurveTo(32, dy + 14, 68, dy);
        ctx.moveTo(v - 68, dy);
        ctx.quadraticCurveTo(v - 32, dy + 14, v, dy);
        ctx.stroke();
      }
    } else if (pattern === 'honolulu-beaded') {
      const hg = ctx.createLinearGradient(0, 0, v, v);
      hg.addColorStop(0, blendHexColors(base, '#ffffff', 0.10));
      hg.addColorStop(0.5, base);
      hg.addColorStop(1, blendHexColors(base, '#000000', 0.22));
      ctx.fillStyle = hg;
      ctx.fillRect(0, 0, v, v);
      ctx.fillStyle = hexToRgba(trim, 0.56);
      for (let bx = 20; bx < v; bx += 42) {
        for (let by = 28; by < v; by += 46) {
          ctx.beginPath();
          ctx.arc(bx, by, 4.5, 0, Math.PI * 2);
          ctx.arc(bx + 10, by + 9, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Crisp tailoring princess seams, side-seam depth & stitched top/bottom hems
    ctx.strokeStyle = 'rgba(20, 14, 18, 0.16)';
    ctx.lineWidth = 2;
    [v * 0.25, v * 0.75].forEach(function (sx) {
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx, v);
      ctx.stroke();
    });
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, 3);
    ctx.lineTo(v, 3);
    ctx.moveTo(0, v - 3);
    ctx.lineTo(v, v - 3);
    ctx.stroke();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.needsUpdate = true;
    return tex;
  }

  function createSeparatesTorsoTexture(outfitPal, skinHex, texSize, chestHair, hairRootHex, tattoo, scar, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw) {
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
    const topCol = (outfitPal && outfitPal.topColor) || '#efe9e0';
    const botCol = (outfitPal && outfitPal.bottomColor) || '#2b3f63';
    const topId = (outfitPal && outfitPal.topId) || 'corset-bodice';
    const botId = (outfitPal && outfitPal.bottomId) || 'tailored-trousers';

    ctx.fillStyle = skin;
    ctx.fillRect(0, 0, vSize, vSize);
    drawTorsoNeckCollarboneSkin(ctx, vSize, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw);
    drawTorsoMidAndBackSkin(ctx, vSize, lookInfo, torsoDef, muscleRaw, isMale);

    if (chestHair && chestHair !== 'none') {
      ctx.strokeStyle = hexToRgba(hairRootHex || '#2c1e19', chestHair === 'full-chest' ? 0.50 : 0.26);
      ctx.lineWidth = chestHair === 'full-chest' ? 2.0 : 1.4;
      const count = chestHair === 'full-chest' ? 80 : 38;
      for (let hi = 0; hi < count; hi++) {
        const sideU = (hi % 2 === 0 ? 0.06 : 0.94) + Math.sin(hi * 3.7) * 0.09;
        const hx = ((sideU + 1) % 1) * vSize;
        const hy = vSize * (0.20 + (hi / count) * 0.38);
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(hx + Math.cos(hi) * 5, hy + 6);
        ctx.stroke();
      }
    }

    drawTorsoTattooAndScar(ctx, vSize, hairRootHex, tattoo, scar);

    // Render separates top garment
    const isCrop = topId === 'cowl-halter' || topId === 'tie-front-crop' || topId === 'athletic-crop' || topId === 'cropped-moto' || topId === 'puff-milkmaid';
    const topStartY = (topId === 'ribbed-button' || topId === 'tailored-blazer' || topId === 'shearling-jacket' || topId === 'zip-hoodie' || topId === 'cardigan-knit' || topId === 'cashmere-turtleneck' || topId === 'puffer-vest' || topId === 'tailored-waistcoat')
      ? 0
      : topId === 'relaxed-tee'
        ? vSize * 0.07
        : topId === 'tie-front-crop'
          ? vSize * 0.14
          : vSize * 0.20;
    const topEndY = isCrop ? vSize * 0.49 : vSize * 0.74;

    ctx.fillStyle = topCol;
    ctx.fillRect(0, topStartY, vSize, topEndY - topStartY);

    if (topId === 'corset-bodice') {
      ctx.strokeStyle = 'rgba(255, 250, 240, 0.36)';
      ctx.lineWidth = 3;
      for (let bx = 28; bx < vSize; bx += 64) {
        ctx.beginPath();
        ctx.moveTo(bx, topStartY + 12);
        ctx.lineTo(bx, topEndY - 8);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(214, 178, 92, 0.85)';
      ctx.fillRect(0, topStartY, vSize, 8);
    } else if (topId === 'ribbed-button' || topId === 'cashmere-turtleneck' || topId === 'cardigan-knit') {
      ctx.strokeStyle = 'rgba(110, 100, 92, 0.22)';
      ctx.lineWidth = 3;
      for (let rx = 4; rx < vSize; rx += 10) {
        ctx.beginPath();
        ctx.moveTo(rx, 0);
        ctx.lineTo(rx, topEndY);
        ctx.stroke();
      }
      if (topId === 'ribbed-button' || topId === 'cardigan-knit') {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(vSize * 0.11, 0);
        ctx.lineTo(0, vSize * 0.22);
        ctx.closePath();
        ctx.moveTo(vSize, 0);
        ctx.lineTo(vSize * 0.89, 0);
        ctx.lineTo(vSize, vSize * 0.22);
        ctx.closePath();
        ctx.fillStyle = skin;
        ctx.fill();
        ctx.clip();
        drawTorsoNeckCollarboneSkin(ctx, vSize, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw);
        ctx.restore();
      }
    } else if (topId === 'silk-camisole' || topId === 'draped-bodysuit') {
      ctx.strokeStyle = topCol;
      ctx.lineWidth = 10;
      [0.14, 0.86, 0.36, 0.64].forEach(function (sx) {
        ctx.beginPath();
        ctx.moveTo(vSize * sx, 0);
        ctx.lineTo(vSize * sx, topStartY + 6);
        ctx.stroke();
      });
    } else if (topId === 'cowl-halter' || topId === 'athletic-crop') {
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, topStartY + 26);
      ctx.quadraticCurveTo(vSize * 0.15, topStartY + 42, vSize * 0.26, topStartY + 12);
      ctx.moveTo(vSize, topStartY + 26);
      ctx.quadraticCurveTo(vSize * 0.85, topStartY + 42, vSize * 0.74, topStartY + 12);
      ctx.stroke();
      ctx.fillStyle = topCol;
      ctx.fillRect(0, vSize * 0.04, vSize * 0.12, vSize * 0.16);
      ctx.fillRect(vSize * 0.88, vSize * 0.04, vSize * 0.12, vSize * 0.16);
    } else if (topId === 'cozy-knit') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
      for (let sy = topStartY + 18; sy < topEndY - 10; sy += 32) {
        ctx.fillRect(0, sy, vSize, 9);
      }
    } else if (topId === 'tailored-blazer' || topId === 'shearling-jacket' || topId === 'cropped-moto' || topId === 'puffer-vest' || topId === 'zip-hoodie') {
      ctx.fillStyle = topId === 'shearling-jacket' ? '#f7eee8' : topId === 'cropped-moto' ? '#efe9e3' : '#faf6ef';
      ctx.fillRect(0, 0, vSize * 0.13, topEndY);
      ctx.fillRect(vSize * 0.87, 0, vSize * 0.13, topEndY);
      ctx.strokeStyle = 'rgba(25, 20, 26, 0.28)';
      ctx.lineWidth = 4;
      ctx.strokeRect(vSize * 0.16, vSize * 0.28, 46, 52);
      ctx.strokeRect(vSize * 0.75, vSize * 0.28, 46, 52);
      if (topId === 'shearling-jacket') {
        ctx.fillStyle = '#fff7f2';
        ctx.fillRect(0, 0, vSize, vSize * 0.20);
      }
    } else if (topId === 'tie-front-crop') {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = 4;
      for (let px = 0; px < vSize; px += 44) {
        ctx.beginPath();
        ctx.moveTo(px, topStartY);
        ctx.lineTo(px, topEndY);
        ctx.stroke();
      }
      for (let py = topStartY + 16; py < topEndY; py += 34) {
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(vSize, py);
        ctx.stroke();
      }
    }

    // Separates bottom pelvis / waistband
    const isHighWaist = botId === 'tailored-trousers' || botId === 'pleated-mini' || botId === 'biker-shorts' || botId === 'pencil-skirt' || botId === 'tailored-pleated-bermuda' || botId === 'wide-palazzo' || botId === 'leather-slit-midi';
    const waistTop = isHighWaist ? vSize * 0.69 : vSize * 0.74;
    ctx.fillStyle = botCol;
    ctx.fillRect(0, waistTop, vSize, vSize - waistTop);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
    ctx.fillRect(0, waistTop, vSize, 7);
    if (botId === 'tailored-trousers' || botId === 'tailored-pleated-bermuda' || botId === 'wide-palazzo') {
      ctx.fillStyle = '#d8b45c';
      ctx.fillRect(0, waistTop + 2, vSize, 8);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * 512x512 (player) / 256x256 (NPC) tailored haute-couture bodice, bra/panties, or gown fabric texture.
   */
  function createCoutureFabricTexture(primaryHex, goldHex, trimHex, outfitId, role, skinHex, texSize, accentHex, chestHair, hairRootHex, tattoo, scar, outfitPal, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw) {
    const THREE = window.THREE;
    if (outfitPal && outfitPal.mode === 'separates' && (role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff')) {
      return createSeparatesTorsoTexture(outfitPal, skinHex, texSize, chestHair, hairRootHex, tattoo, scar, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw);
    }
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
      drawTorsoNeckCollarboneSkin(ctx, vSize, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw);
      drawTorsoMidAndBackSkin(ctx, vSize, lookInfo, torsoDef, muscleRaw, isMale);
      drawTorsoTattooAndScar(ctx, vSize, hairRootHex, tattoo, scar);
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
      drawTorsoNeckCollarboneSkin(ctx, vSize, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw);
      drawTorsoMidAndBackSkin(ctx, vSize, lookInfo, torsoDef, muscleRaw, isMale);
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
      drawTorsoNeckCollarboneSkin(ctx, vSize, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw);
      drawTorsoMidAndBackSkin(ctx, vSize, lookInfo, torsoDef, muscleRaw, isMale);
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
      drawTorsoNeckCollarboneSkin(ctx, vSize, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw);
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
      drawTorsoNeckCollarboneSkin(ctx, vSize, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw);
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
      drawTorsoNeckCollarboneSkin(ctx, vSize, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw);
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
      drawTorsoNeckCollarboneSkin(ctx, vSize, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw);
      drawTorsoMidAndBackSkin(ctx, vSize, lookInfo, torsoDef, muscleRaw, isMale);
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

    if ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') && outfitId === 'athleisure-shrug-set') {
      ctx.fillStyle = skin;
      ctx.fillRect(0, 0, vSize, vSize);
      drawTorsoNeckCollarboneSkin(ctx, vSize, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw);
      drawTorsoMidAndBackSkin(ctx, vSize, lookInfo, torsoDef, muscleRaw, isMale);
      // Fitted sporty halter crop tank + subtle mesh shrug border
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, vSize * 0.20, vSize, vSize * 0.28);
      ctx.fillStyle = accent;
      ctx.fillRect(0, vSize * 0.08, vSize, vSize * 0.08);
      // High-waisted athletic leggings waistband
      ctx.fillStyle = goldHex;
      ctx.fillRect(0, vSize * 0.72, vSize, vSize * 0.28);
      ctx.fillStyle = trimHex;
      ctx.fillRect(0, vSize * 0.72, vSize, 8);
      return finishTex(true);
    }

    if ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') && outfitId === 'seamstress-linen-apron') {
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, 0, vSize, vSize);
      // Linen blouse + artisan pinafore apron bib wrapped cleanly at front u=0..0.24 & u=0.76..1.0
      ctx.fillStyle = trimHex;
      ctx.fillRect(0, vSize * 0.18, vSize * 0.24, vSize * 0.82);
      ctx.fillRect(vSize * 0.76, vSize * 0.18, vSize * 0.24, vSize * 0.82);
      ctx.fillStyle = goldHex;
      ctx.fillRect(0, vSize * 0.74, vSize, 14);
      // Utility pocket trim & brass buttons
      ctx.strokeStyle = goldHex;
      ctx.lineWidth = 4;
      ctx.strokeRect(18, vSize * 0.56, 72, 62);
      ctx.strokeRect(vSize - 90, vSize * 0.56, 72, 62);
      return finishTex(true);
    }

    if ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') && outfitId === 'bridal-lace-gown') {
      ctx.fillStyle = skin;
      ctx.fillRect(0, 0, vSize, vSize * 0.18);
      drawTorsoNeckCollarboneSkin(ctx, vSize, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw);
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, vSize * 0.18, vSize, vSize * 0.82);
      // Chantilly lace floral overlay & pearl corset boning
      ctx.strokeStyle = hexToRgba(trimHex, 0.65);
      ctx.lineWidth = 2.4;
      for (let lx = 24; lx < vSize; lx += 54) {
        for (let ly = vSize * 0.24; ly < vSize - 24; ly += 54) {
          ctx.beginPath();
          ctx.arc(lx, ly, 15, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(lx, ly, 5, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.fillStyle = trimHex;
      ctx.fillRect(0, vSize * 0.17, vSize, 10);
      return finishTex(true);
    }

    if ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') && outfitId === 'royal-court-baroque') {
      // 18th-century embroidered court coat with ivory jabot cravat at front
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, 0, vSize, vSize);
      ctx.fillStyle = trimHex;
      ctx.fillRect(0, 0, vSize * 0.14, vSize * 0.56);
      ctx.fillRect(vSize * 0.86, 0, vSize * 0.14, vSize * 0.56);
      // Gold brocade frog closures & pocket trim
      ctx.fillStyle = goldHex;
      for (let by = vSize * 0.18; by <= vSize * 0.68; by += 56) {
        ctx.fillRect(vSize * 0.13, by, 42, 10);
        ctx.fillRect(vSize * 0.87 - 42, by, 42, 10);
      }
      ctx.fillRect(0, vSize * 0.72, vSize, 12);
      return finishTex(true);
    }

    if ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') && outfitId === 'ribbed-button-shirt') {
      // Tailored cream ribbed knit button-up shirt w/ V-neck front opening & denim waist
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, 0, vSize, vSize * 0.74);
      // Vertical ribbed knit texture
      ctx.strokeStyle = 'rgba(130, 118, 106, 0.24)';
      ctx.lineWidth = 3;
      for (let rx = 4; rx < vSize; rx += 10) {
        ctx.beginPath();
        ctx.moveTo(rx, 0);
        ctx.lineTo(rx, vSize * 0.74);
        ctx.stroke();
      }
      // Subtle front V-neck collar opening (theta=0 is u=0..0.11 and u=0.89..1.0)
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(vSize * 0.11, 0);
      ctx.lineTo(0, vSize * 0.22);
      ctx.closePath();
      ctx.moveTo(vSize, 0);
      ctx.lineTo(vSize * 0.89, 0);
      ctx.lineTo(vSize, vSize * 0.22);
      ctx.closePath();
      ctx.fillStyle = skin;
      ctx.fill();
      ctx.clip();
      drawTorsoNeckCollarboneSkin(ctx, vSize, lookInfo, clavicleDef, isMale, torsoDef, muscleRaw);
      ctx.restore();
      // Denim trousers waistband
      ctx.fillStyle = goldHex;
      ctx.fillRect(0, vSize * 0.74, vSize, vSize * 0.26);
      return finishTex(true);
    }

    if ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') && outfitId === 'daisy-denim-kid') {
      ctx.fillStyle = skin;
      ctx.fillRect(0, 0, vSize, vSize * 0.08);
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, vSize * 0.08, vSize, vSize * 0.64);
      // Light-wash jeans waistband
      ctx.fillStyle = goldHex;
      ctx.fillRect(0, vSize * 0.72, vSize, vSize * 0.28);
      return finishTex(true);
    }

    if ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') && outfitId === 'bunny-pajama-socks') {
      ctx.fillStyle = skin;
      ctx.fillRect(0, 0, vSize, vSize * 0.08);
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, vSize * 0.08, vSize, vSize * 0.66);
      // Cute bunny graphic motif centered on chest front (u=0 and u=1)
      ctx.fillStyle = '#fff9fc';
      [0, vSize].forEach(function (bx) {
        ctx.beginPath();
        ctx.arc(bx, vSize * 0.36, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(bx - 12, vSize * 0.24, 8, 22, -0.15, 0, Math.PI * 2);
        ctx.ellipse(bx + 12, vSize * 0.24, 8, 22, 0.15, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = goldHex;
      ctx.fillRect(0, vSize * 0.74, vSize, vSize * 0.26);
      return finishTex(true);
    }

    if ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') && outfitId === 'kid-chef-apron') {
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, 0, vSize, vSize * 0.72);
      // Cream bear pinafore bib wrapped cleanly at front u=0..0.22 & u=0.78..1.0
      ctx.fillStyle = trimHex;
      ctx.fillRect(0, vSize * 0.16, vSize * 0.22, vSize * 0.84);
      ctx.fillRect(vSize * 0.78, vSize * 0.16, vSize * 0.22, vSize * 0.84);
      ctx.fillStyle = '#c88d65';
      [0, vSize].forEach(function (ax) {
        ctx.beginPath();
        ctx.arc(ax, vSize * 0.68, 24, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = goldHex;
      ctx.fillRect(0, vSize * 0.74, vSize, 12);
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
      // Soft vertical cloth drapery folds + subtle chiffon tier seams (prevents flat white polygons)
      for (let fx = 0; fx < v; fx += 18) {
        const fg = ctx.createLinearGradient(fx, 0, fx + 18, 0);
        fg.addColorStop(0, 'rgba(110, 102, 95, 0.09)');
        fg.addColorStop(0.45, 'rgba(255, 255, 255, 0.06)');
        fg.addColorStop(1, 'rgba(110, 102, 95, 0.09)');
        ctx.fillStyle = fg;
        ctx.fillRect(fx, 18, 18, v - 18);
      }
      ctx.fillStyle = '#1b181d';
      ctx.fillRect(0, 0, v, 18);
      ctx.fillStyle = 'rgba(180, 168, 154, 0.30)';
      ctx.fillRect(0, v * 0.35, v, 4);
      ctx.fillRect(0, v * 0.68, v, 4);
    } else if (kind === 'daisy-denim') {
      ctx.fillStyle = secondaryHex || '#789ec8';
      ctx.fillRect(0, 0, v, v);
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 2;
      for (let d = -v; d < v * 2; d += 12) {
        ctx.beginPath();
        ctx.moveTo(d, 0);
        ctx.lineTo(d + v, v);
        ctx.stroke();
      }
      // Painted daisies on denim
      for (let fx = 36; fx < v; fx += 78) {
        for (let fy = 40; fy < v - 36; fy += 86) {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(fx, fy, 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#f2cc54';
          ctx.beginPath();
          ctx.arc(fx, fy, 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // Rolled denim cuff along bottom hem
      ctx.fillStyle = '#eef4fb';
      ctx.fillRect(0, v - 26, v, 26);
    } else if (kind === 'sheer-tights') {
      ctx.fillStyle = skinHex || '#f0cbb4';
      ctx.fillRect(0, 0, v, v);
      ctx.fillStyle = 'rgba(24, 18, 26, 0.44)';
      ctx.fillRect(0, 0, v, v);
    } else if (kind === 'tailored') {
      ctx.fillStyle = secondaryHex || primaryHex;
      ctx.fillRect(0, 0, v, v);
      ctx.strokeStyle = 'rgba(255,255,255,0.09)';
      ctx.lineWidth = 2;
      for (let sx = 12; sx < v; sx += 22) {
        ctx.beginPath();
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, v);
        ctx.stroke();
      }
    } else if (kind === 'pleat') {
      ctx.fillStyle = secondaryHex || primaryHex;
      ctx.fillRect(0, 0, v, v);
      for (let px = 0; px < v; px += 24) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
        ctx.fillRect(px, 0, 8, v);
      }
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.fillRect(0, v - 22, v, 7);
    } else if (kind === 'tiered') {
      ctx.fillStyle = secondaryHex || primaryHex;
      ctx.fillRect(0, 0, v, v);
      for (let fx = 0; fx < v; fx += 20) {
        const fg = ctx.createLinearGradient(fx, 0, fx + 20, 0);
        fg.addColorStop(0, 'rgba(20, 16, 20, 0.08)');
        fg.addColorStop(0.5, 'rgba(255, 255, 255, 0.05)');
        fg.addColorStop(1, 'rgba(20, 16, 20, 0.08)');
        ctx.fillStyle = fg;
        ctx.fillRect(fx, 0, 20, v);
      }
      ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
      ctx.fillRect(0, v * 0.34, v, 5);
      ctx.fillRect(0, v * 0.67, v, 5);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.fillRect(0, v * 0.34 + 5, v, 4);
      ctx.fillRect(0, v * 0.67 + 5, v, 4);
    } else if (kind === 'satin') {
      const sg = ctx.createLinearGradient(0, 0, v, 0);
      sg.addColorStop(0, secondaryHex || primaryHex);
      sg.addColorStop(0.35, accentHex || secondaryHex || primaryHex);
      sg.addColorStop(1, secondaryHex || primaryHex);
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, v, v);
    } else if (kind === 'leather') {
      const baseL = secondaryHex || primaryHex || '#1e1b22';
      const lg = ctx.createLinearGradient(0, 0, v, v);
      lg.addColorStop(0, blendHexColors(baseL, '#ffffff', 0.14));
      lg.addColorStop(0.45, baseL);
      lg.addColorStop(1, blendHexColors(baseL, '#000000', 0.18));
      ctx.fillStyle = lg;
      ctx.fillRect(0, 0, v, v);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.setLineDash([5, 3]);
      ctx.lineWidth = 1.6;
      ctx.strokeRect(10, 4, v - 20, v - 8);
      ctx.setLineDash([]);
    } else if (kind === 'cargo') {
      const baseC = secondaryHex || primaryHex || '#7c8266';
      ctx.fillStyle = baseC;
      ctx.fillRect(0, 0, v, v);
      ctx.strokeStyle = 'rgba(20, 16, 12, 0.22)';
      ctx.lineWidth = 2;
      ctx.strokeRect(20, v * 0.24, 58, 72);
      ctx.strokeRect(v - 78, v * 0.24, 58, 72);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
      ctx.fillRect(20, v * 0.24, 58, 16);
      ctx.fillRect(v - 78, v * 0.24, 58, 16);
    } else if (kind === 'plaid' || kind === 'check') {
      ctx.fillStyle = secondaryHex || primaryHex;
      ctx.fillRect(0, 0, v, v);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
      ctx.lineWidth = 3;
      for (let px = 0; px < v; px += 28) {
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, v);
        ctx.stroke();
      }
      for (let py = 0; py < v; py += 26) {
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(v, py);
        ctx.stroke();
      }
    } else if (kind === 'fleece' || kind === 'ribbed') {
      ctx.fillStyle = secondaryHex || primaryHex;
      ctx.fillRect(0, 0, v, v);
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.12)';
      ctx.lineWidth = 2;
      for (let rx = 3; rx < v; rx += 7) {
        ctx.beginPath();
        ctx.moveTo(rx, 0);
        ctx.lineTo(rx, v);
        ctx.stroke();
      }
    } else if (kind === 'solid') {
      ctx.fillStyle = secondaryHex || primaryHex;
      ctx.fillRect(0, 0, v, v);
      for (let fx = 0; fx < v; fx += 22) {
        const fg = ctx.createLinearGradient(fx, 0, fx + 22, 0);
        fg.addColorStop(0, 'rgba(20, 16, 20, 0.06)');
        fg.addColorStop(0.5, 'rgba(255, 255, 255, 0.04)');
        fg.addColorStop(1, 'rgba(20, 16, 20, 0.06)');
        ctx.fillStyle = fg;
        ctx.fillRect(fx, 0, 22, v);
      }
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(0, 0, v, 14);
    } else if (kind === 'charcoal-cargo-denim') {
      const baseD = secondaryHex || '#333b46';
      ctx.fillStyle = baseD;
      ctx.fillRect(0, 0, v, v);
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 2;
      for (let d = -v; d < v * 2; d += 12) {
        ctx.beginPath();
        ctx.moveTo(d, 0);
        ctx.lineTo(d + v, v);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(220, 226, 236, 0.10)';
      ctx.fillRect(0, 44, v, 86);
      ctx.strokeStyle = 'rgba(18, 22, 28, 0.42)';
      ctx.lineWidth = 2.4;
      ctx.strokeRect(42, 62, 54, 74);
      ctx.strokeRect(v - 96, 62, 54, 74);
    } else if (kind === 'cross-flare-denim') {
      const baseD = secondaryHex || '#22365e';
      ctx.fillStyle = baseD;
      ctx.fillRect(0, 0, v, v);
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 2;
      for (let d = -v; d < v * 2; d += 12) {
        ctx.beginPath();
        ctx.moveTo(d, 0);
        ctx.lineTo(d + v, v);
        ctx.stroke();
      }
      // Subtle whisker highlights + white gothic cross pocket embroidery at back (x ~ 92..164)
      ctx.fillStyle = 'rgba(180, 206, 240, 0.12)';
      ctx.fillRect(0, 56, v, 70);
      ctx.strokeStyle = 'rgba(244, 246, 252, 0.85)';
      ctx.lineWidth = 3.2;
      [104, 152].forEach(function (cxCross) {
        ctx.beginPath();
        ctx.moveTo(cxCross, 26);
        ctx.lineTo(cxCross, 74);
        ctx.moveTo(cxCross - 16, 44);
        ctx.lineTo(cxCross + 16, 44);
        ctx.stroke();
      });
    } else if (kind === 'leopard-pink-lace') {
      ctx.fillStyle = primaryHex || '#b57b45';
      ctx.fillRect(0, 0, v, v);
      for (let lx = 14; lx < v; lx += 26) {
        for (let ly = 14; ly < v; ly += 26) {
          ctx.fillStyle = '#5e3214';
          ctx.beginPath();
          ctx.arc(lx + (ly % 52 === 14 ? 0 : 10), ly, 6.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#24160e';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(lx + (ly % 52 === 14 ? 0 : 10), ly, 6.5, 0.2, Math.PI * 1.65);
          ctx.stroke();
        }
      }
      // Sheer pastel pink lace sarong band wrapped across upper skirt
      ctx.fillStyle = 'rgba(255, 142, 187, 0.82)';
      ctx.fillRect(0, 0, v, 88);
      ctx.strokeStyle = 'rgba(255, 224, 240, 0.72)';
      ctx.lineWidth = 1.6;
      for (let sx = 12; sx < v; sx += 22) {
        ctx.beginPath();
        ctx.arc(sx, 86, 10, 0, Math.PI);
        ctx.stroke();
      }
    } else if (kind === 'rose-toile') {
      ctx.fillStyle = primaryHex || '#f6dbe3';
      ctx.fillRect(0, 0, v, v);
      for (let rx = 18; rx < v; rx += 42) {
        for (let ry = 18; ry < v; ry += 42) {
          ctx.fillStyle = secondaryHex || '#d93878';
          ctx.beginPath();
          ctx.arc(rx, ry, 10, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.strokeStyle = secondaryHex || '#d93878';
      ctx.lineWidth = 4;
      [62, 128, 194].forEach(function (ry) {
        ctx.beginPath();
        ctx.moveTo(0, ry);
        ctx.quadraticCurveTo(v * 0.5, ry + 26, v, ry + 42);
        ctx.stroke();
      });
    } else if (kind === 'butter-hibiscus') {
      ctx.fillStyle = primaryHex || '#f4e58b';
      ctx.fillRect(0, 0, v, v);
      [0, v - 82].forEach(function (yOff) {
        for (let lx = 14; lx < v; lx += 28) {
          ctx.fillStyle = 'rgba(130, 82, 32, 0.52)';
          ctx.beginPath();
          ctx.arc(lx, yOff + 26, 5.5, 0, Math.PI * 2);
          ctx.arc(lx + 12, yOff + 54, 5.5, 0, Math.PI * 2);
          ctx.fill();
        }
        for (let fx = 28; fx < v; fx += 64) {
          ctx.fillStyle = secondaryHex || '#ef762e';
          ctx.beginPath();
          ctx.arc(fx, yOff + 42, 14, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    } else if (kind === 'honolulu-beaded') {
      const hg = ctx.createLinearGradient(0, 0, v, 0);
      hg.addColorStop(0, blendHexColors(primaryHex || '#5a341b', '#000000', 0.16));
      hg.addColorStop(0.5, primaryHex || '#5a341b');
      hg.addColorStop(1, blendHexColors(primaryHex || '#5a341b', '#000000', 0.16));
      ctx.fillStyle = hg;
      ctx.fillRect(0, 0, v, v);
      ctx.fillStyle = 'rgba(230, 201, 153, 0.52)';
      for (let bx = 22; bx < v; bx += 42) {
        for (let by = 24; by < v; by += 46) {
          ctx.beginPath();
          ctx.arc(bx, by, 4.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else {
      // Denim / Trousers weave (including fur-trim-denim base wash)
      ctx.fillStyle = kind === 'fur-trim-denim' ? (secondaryHex || '#4b6c9e') : (secondaryHex || primaryHex);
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
  function createSwimwearTexture(primaryHex, goldHex, skinHex, isMasculine, texSize, chestHair, hairRootHex, tattoo, scar, lookInfo, clavicleDef, torsoDef, muscleRaw) {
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

    drawTorsoNeckCollarboneSkin(ctx, vSize, lookInfo, clavicleDef, isMasculine, torsoDef, muscleRaw);
    drawTorsoMidAndBackSkin(ctx, vSize, lookInfo, torsoDef, muscleRaw, isMasculine);
    drawTorsoTattooAndScar(ctx, vSize, hairRootHex, tattoo, scar);

    if (isMasculine && chestHair && chestHair !== 'none') {
      const chHex = hairRootHex || '#2c1e19';
      ctx.strokeStyle = hexToRgba(chHex, chestHair === 'full-chest' ? 0.55 : 0.30);
      ctx.lineWidth = chestHair === 'full-chest' ? 2.2 : 1.4;
      const count = chestHair === 'full-chest' ? 95 : 45;
      for (let hi = 0; hi < count; hi++) {
        const sideU = (hi % 2 === 0 ? 0.06 : 0.94) + Math.sin(hi * 3.7) * 0.09;
        const hx = ((sideU + 1) % 1) * vSize;
        const hy = vSize * (0.22 + (hi / count) * (chestHair === 'full-chest' ? 0.42 : 0.24));
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(hx + Math.cos(hi) * 6, hy + 7);
        ctx.stroke();
      }
    }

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
   * 512x512 Alpha-Card Silky Hair Strand Texture with 36% deeply separated tapered wispy Alpha CC tips
   */
  function createHairStrandTexture(rootHex, tipHex, highlightHex) {
    const THREE = window.THREE;
    const size = 512;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');

    ctx.clearRect(0, 0, size, size);

    // Draw overlapping tapered Alpha CC lock bundles so bottom 36% breaks into delicate V-tips & wisps!
    const numLocks = 18;
    const lockW = size / numLocks;
    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, rootHex);
    grad.addColorStop(0.42, tipHex);
    grad.addColorStop(1, tipHex);

    for (let li = -1; li <= numLocks; li++) {
      const cxLock = (li + 0.5) * lockW;
      const halfW = lockW * (0.72 + ((li * 7) % 3) * 0.12);
      const splitY = size * (0.58 + Math.sin(li * 1.9) * 0.06);
      const tipY = size * (0.88 + Math.cos(li * 2.3) * 0.08);
      const tipDrift = Math.sin(li * 2.7) * 14;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cxLock - halfW, 0);
      ctx.lineTo(cxLock + halfW, 0);
      ctx.quadraticCurveTo(cxLock + halfW * 0.85, splitY, cxLock + tipDrift, tipY);
      ctx.quadraticCurveTo(cxLock - halfW * 0.85, splitY, cxLock - halfW, 0);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.clip();

      // Dark separation crevice shadows along lock edges
      const sideAO = ctx.createLinearGradient(cxLock - halfW, 0, cxLock + halfW, 0);
      sideAO.addColorStop(0, 'rgba(10, 5, 8, 0.34)');
      sideAO.addColorStop(0.28, 'rgba(10, 5, 8, 0)');
      sideAO.addColorStop(0.72, 'rgba(10, 5, 8, 0)');
      sideAO.addColorStop(1, 'rgba(10, 5, 8, 0.34)');
      ctx.fillStyle = sideAO;
      ctx.fillRect(cxLock - halfW, 0, halfW * 2, size);

      // Rich silk strands & center highlight sheen inside each lock
      for (let si = -5; si <= 5; si++) {
        const sx = cxLock + (si / 5) * halfW * 0.88;
        const isHl = Math.abs(si) <= 1;
        ctx.strokeStyle = isHl ? hexToRgba(highlightHex, 0.36) : 'rgba(14, 7, 10, 0.24)';
        ctx.lineWidth = isHl ? 2.0 : 1.1;
        ctx.beginPath();
        ctx.moveTo(sx, 0);
        ctx.bezierCurveTo(
          sx - 4 + tipDrift * 0.2,
          size * 0.35,
          sx + 4 + tipDrift * 0.6,
          size * 0.68,
          cxLock + tipDrift * 0.92 + si * 1.1,
          tipY + 4
        );
        ctx.stroke();
      }
      ctx.restore();
    }

    // Fine stray wispy tips extending into soft air at bottom
    ctx.lineCap = 'round';
    for (let wi = 0; wi < 44; wi++) {
      const wx = (wi / 43) * size;
      const wStart = size * (0.64 + (wi % 4) * 0.04);
      const wEnd = size * (0.84 + Math.sin(wi * 1.7) * 0.12);
      ctx.strokeStyle = wi % 4 === 0 ? hexToRgba(highlightHex, 0.55) : hexToRgba(tipHex, 0.85);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(wx, wStart);
      ctx.quadraticCurveTo(wx + Math.sin(wi) * 8, (wStart + wEnd) * 0.5, wx + Math.cos(wi * 2) * 10, wEnd);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  function sstep01(t) {
    const x = Math.max(0, Math.min(1, t));
    return x * x * (3 - 2 * x);
  }

  /**
   * Builds a seamless sculpted Alpha CC head with exact UV-aligned facial planes,
   * sculpted alar nostrils, defined cupid's bow & lower pillow, and clean orbital sockets.
   */
  function buildSculptedHeadGeometry(isMale, isChild, morphs, isHero) {
    const THREE = window.THREE;
    const m = morphs || {};
    const jawShape = m.jawShape || 'oval-soft';
    const jawWidth = m.jawWidth || 1.0;
    const chinLength = m.chinLength || 1.0;
    const cheekbones = m.cheekbones || 1.0;
    const foreheadHeight = m.foreheadHeight || 1.0;
    const noseShape = m.noseShape || 'classic';
    const noseLength = m.noseLength || 1.0;
    const bridgeWidth = m.bridgeWidth || 1.0;
    const noseWidth = m.noseWidth || 1.0;
    const noseBridge = m.noseBridge || 1.0;
    const noseTipSize = m.noseTipSize || 1.0;
    const noseTipLift = m.noseTipLift || 0.0;
    const lipShape = m.lipShape || 'cupid-bow';
    const lipFullness = m.lipFullness || 1.0;
    const lipWidth = m.lipWidth || 1.0;
    const cupidsBow = m.cupidsBow || 1.0;
    const smileLift = typeof m.smileLift === 'number' ? m.smileLift : 0.02;
    const eyeDepth = m.eyeDepth || 1.0;

    const latSegs = isHero ? 56 : 38;
    const lonSegs = isHero ? 76 : 52;
    const positions = [];
    const uvs = [];
    const indices = [];

    for (let iy = 0; iy <= latSegs; iy++) {
      const vFrac = iy / latSegs; // 0 = submental base/neck join, 1 = crown
      const phi = vFrac * Math.PI;
      const chinDrop = sstep01(1 - Math.abs(vFrac - 0.19) / 0.14) * (chinLength - 1.0) * 0.009;
      const crownLift = sstep01((vFrac - 0.65) / 0.35) * (foreheadHeight - 1.0) * 0.012;
      const ySphere = -Math.cos(phi) * (isChild ? 0.109 : 0.114) - chinDrop + crownLift;

      // Balanced Alpha CC heart-oval envelope: fuller high cheekbones -> clean jaw angle -> smoothly rounded V-chin
      const jawFrac = sstep01((0.40 - vFrac) / 0.24);
      const lowerSubmental = sstep01(1 - vFrac / 0.17);
      let jawTaper = isChild
        ? -0.006 * jawFrac
        : isMale
          ? -0.005 * jawFrac
          : -0.011 * Math.pow(jawFrac, 1.04);
      if (jawShape === 'heart-taper') {
        jawTaper = -0.013 * Math.pow(jawFrac, 1.06);
      } else if (jawShape === 'sculpted-square') {
        jawTaper = -0.004 * jawFrac;
      } else if (jawShape === 'diamond-high') {
        jawTaper = -0.013 * Math.pow(jawFrac, 1.06);
      }
      const cheekRound = (isChild ? 0.011 : isMale ? 0.008 : 0.0095) + (jawShape === 'diamond-high' ? 0.0045 : 0);
      const cheekBlend = sstep01((vFrac - 0.24) / 0.28);
      const ringR = Math.sin(phi) * (0.094 + jawTaper * (1 - cheekBlend * 0.45) + cheekRound * cheekBlend);

      for (let ix = 0; ix <= lonSegs; ix++) {
        const uFrac = ix / lonSegs;
        const rawTheta = (uFrac - 0.5) * Math.PI * 2; // 0 is front +Z
        // Focus ~39% extra angular resolution onto the front facial features while keeping +/-PI welded!
        const theta = rawTheta - 0.28 * Math.sin(rawTheta);
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const absSin = Math.abs(sinT);

        // Width silhouette: soft temples, prominent rounded cheekbones, defined jaw angle & smooth V-line chin
        let jawXScale = 1.0 + jawFrac * (jawWidth - 1.0) * 0.40;
        const gonionBand = sstep01(1 - Math.abs(vFrac - 0.305) / 0.075) * sstep01(1 - Math.abs(absSin - 0.72) / 0.28);
        const vChinTaper = sstep01((0.30 - vFrac) / 0.16);
        if (jawShape === 'sculpted-square') {
          jawXScale += (jawFrac * (sinT * sinT) * 0.09 + gonionBand * 0.11);
        } else if (jawShape === 'oval-soft') {
          jawXScale += gonionBand * 0.075 - vChinTaper * 0.035 * (1 - 0.35 * absSin);
        } else if (jawShape === 'heart-taper') {
          jawXScale += gonionBand * 0.072 - vChinTaper * (0.068 - 0.028 * absSin);
        } else if (jawShape === 'diamond-high') {
          jawXScale += gonionBand * 0.056 - vChinTaper * (0.065 - 0.025 * absSin);
        }
        if (isMale) jawXScale += gonionBand * 0.082;

        // Subtle temple taper above cheekbones + ultra-smooth youthful cheek plane
        const templeMask = sstep01(1 - Math.abs(vFrac - 0.63) / 0.11) * sstep01(1 - Math.abs(absSin - 0.74) / 0.26) * sstep01((cosT + 0.15) / 0.45);
        const hollowMask = sstep01(1 - Math.abs(vFrac - 0.365) / 0.065) * sstep01(1 - Math.abs(absSin - 0.62) / 0.24) * sstep01((cosT - 0.12) / 0.40);
        const hollowStrength = isChild ? 0.12 : (jawShape === 'diamond-high' || jawShape === 'heart-taper') ? 0.68 : isMale ? 0.80 : 0.56;

        let x = sinT * ringR * (isChild ? 0.98 : isMale ? 0.96 : 0.94) * jawXScale;
        x -= sinT * (templeMask * 0.0038 + hollowMask * 0.0016 * hollowStrength);

        // Lift submental base cleanly above chin level (vFrac < 0.195) so nothing droops behind/below the chin!
        const poleEase = sstep01(vFrac / 0.08);
        const poleLift = sstep01((0.195 - vFrac) / 0.195) * (0.032 + sstep01((-cosT + 0.30) / 0.70) * poleEase * 0.012);
        let y = ySphere + poleLift;

        let z = cosT * ringR * 0.96;

        // Forward anatomical jaw-to-chin carriage
        const jawCarryMask = sstep01(1 - Math.abs(vFrac - 0.195) / 0.15) * sstep01((cosT + 0.18) / 0.55);
        z += jawCarryMask * (isChild ? 0.012 : 0.021);
        // Submental chin-to-neck underside bridge (fades smoothly to neck center at vFrac=0 pole)
        if (lowerSubmental > 0.01 && poleEase > 0.001) {
          z += lowerSubmental * poleEase * sstep01((cosT + 0.35) / 0.7) * 0.022 * (1 - absSin * 0.55);
        }

        // Gently flatten upper forehead dome in profile for sleeker adult Alpha CC proportions
        if (vFrac > 0.64 && cosT > 0.55) {
          const fhFlat = sstep01((vFrac - 0.64) / 0.18) * sstep01(1 - Math.abs(vFrac - 0.74) / 0.16) * sstep01((cosT - 0.55) / 0.35);
          z -= fhFlat * 0.0040;
        }

        // Plump high-set Alpha CC zygomatic cheekbone curve wrapping cleanly across front & 3/4 angles
        const malarBand = sstep01(1 - Math.abs(vFrac - (isChild ? 0.44 : 0.478 + (absSin - 0.42) * 0.025)) / 0.095);
        const malarAlign = sstep01(1 - Math.abs(absSin - 0.54) / 0.34) * sstep01((cosT + 0.12) / 0.45);
        const cheekMult = 0.50 + cheekbones * 0.50;
        x += sinT * malarBand * malarAlign * ((isChild ? 0.0042 : 0.0078) * cheekMult + (cheekbones - 1.0) * 0.009);
        z += cosT * malarBand * malarAlign * (isChild ? 0.006 : 0.0080) * cheekMult;

        if (cosT > 0.45) {
          const frontWeight = sstep01((cosT - 0.45) / 0.25);

          // Wide, recessed orbital eye sockets so 3D eyelids & eyeballs sit naturally inside the socket
          const eyeBand = sstep01(1 - Math.abs(vFrac - 0.526) / 0.076);
          const eyeAlign = sstep01(1 - Math.abs(absSin - 0.312) / 0.275);
          z -= frontWeight * eyeBand * eyeAlign * (0.0172 * (0.65 + 0.35 * eyeDepth));

          const upperCrease = sstep01(1 - Math.abs(vFrac - 0.568) / 0.022) * eyeAlign;
          z += frontWeight * upperCrease * 0.0022;

          // Sculpted Alpha CC nose: radix dip -> narrow dorsal bridge -> apex tip + subnasale undercut + alar nostrils
          const noseTipCenter = 0.436 - (noseLength - 1.0) * 0.056 + noseTipLift * 0.045;
          const radixDip = sstep01(1 - Math.abs(vFrac - 0.528) / 0.026) * sstep01(1 - absSin / 0.14);
          z -= frontWeight * radixDip * (isMale ? 0.0012 : 0.0022);

          const bridgeSpan = (noseShape === 'delicate' ? 0.088 : noseShape === 'button' ? 0.108 : noseShape === 'upturned-pixie' ? 0.090 : 0.098) * bridgeWidth;
          const bridgeAlign = sstep01(1 - absSin / bridgeSpan);
          const bridgeSpanSoft = sstep01(1 - absSin / (bridgeSpan * 1.52));
          const bridgeProfile = sstep01((0.532 - vFrac) / 0.036) * sstep01((vFrac - (noseTipCenter - 0.018)) / 0.026);
          const dorsalT = THREE.MathUtils.clamp((0.524 - vFrac) / Math.max(0.04, 0.524 - noseTipCenter), 0, 1);
          const bridgeCurveOffset = (noseBridge - 1.0) * 0.0085;
          const aquilineBump = (noseShape === 'aquiline' ? 0.0038 : noseShape === 'sculpted' ? 0.0015 : 0) * sstep01(1 - Math.abs(dorsalT - 0.46) / 0.34);
          const skiScoop = (noseShape === 'upturned-pixie' || noseShape === 'button' ? -0.0016 : 0) * Math.sin(dorsalT * Math.PI);
          const bridgeHeight = (0.0038 + dorsalT * 0.0102) * (isChild ? 0.72 : 1.0) + Math.sin(dorsalT * Math.PI) * bridgeCurveOffset + aquilineBump + skiScoop;
          z += frontWeight * bridgeProfile * (bridgeAlign * bridgeHeight * 0.74 + bridgeSpanSoft * bridgeHeight * 0.26);

          // Defined nose tip apex + clean subnasale undercut above philtrum
          const tipWidthSpan = (noseShape === 'delicate' ? 0.086 : noseShape === 'button' ? 0.116 : noseShape === 'upturned-pixie' ? 0.090 : 0.102) * noseTipSize;
          const tipAlign = sstep01(1 - absSin / tipWidthSpan);
          const tipBand = sstep01(1 - Math.abs(vFrac - noseTipCenter) / 0.044);
          const tipShapeBoost = (noseShape === 'button' ? 0.0018 : noseShape === 'upturned-pixie' ? 0.0022 : noseShape === 'sculpted' ? 0.0016 : 0) + noseTipLift * 0.006;
          z += frontWeight * tipAlign * tipBand * ((isChild ? 0.0042 : 0.0062) * (0.75 + 0.25 * noseTipSize) + tipShapeBoost);

          const underTipCut = sstep01(1 - Math.abs(vFrac - (noseTipCenter - 0.025)) / 0.018) * sstep01(1 - absSin / (0.125 * noseWidth));
          z -= frontWeight * underTipCut * 0.0028;

          // Alar nostril wing flares + outer alar crease + subtle under-nostril recess
          const nostrilY = noseTipCenter - 0.011;
          const nostrilBand = sstep01(1 - Math.abs(vFrac - nostrilY) / 0.022);
          const nostrilWingAlign = sstep01(1 - Math.abs(absSin - 0.098 * noseWidth) / (0.048 * noseWidth));
          z += frontWeight * nostrilBand * nostrilWingAlign * 0.0050;

          const alarCreaseBand = sstep01(1 - Math.abs(vFrac - (nostrilY + 0.005)) / 0.024);
          const alarCreaseAlign = sstep01(1 - Math.abs(absSin - 0.156 * noseWidth) / (0.040 * noseWidth));
          z -= frontWeight * alarCreaseBand * alarCreaseAlign * 0.0018;

          const nostrilHollowBand = sstep01(1 - Math.abs(vFrac - (nostrilY - 0.014)) / 0.011);
          const nostrilHollowAlign = sstep01(1 - Math.abs(absSin - 0.068 * noseWidth) / (0.032 * noseWidth));
          z -= frontWeight * nostrilHollowBand * nostrilHollowAlign * 0.0014;

          // Sculpted philtrum hollow & raised twin philtral columns (vFrac=0.396)
          const philBand = sstep01(1 - Math.abs(vFrac - 0.396) / 0.026);
          const philAlign = sstep01(1 - absSin / 0.056);
          const philColAlign = sstep01(1 - Math.abs(absSin - 0.052 * lipWidth) / 0.026);
          z += frontWeight * philBand * (-philAlign * 0.0024 + philColAlign * 0.0014);

          // Front malar cheek apple fullness + soft lower cheek contour
          const cheekBand = sstep01(1 - Math.abs(vFrac - (isChild ? 0.44 : 0.472)) / 0.095);
          const cheekAlign = sstep01(1 - Math.abs(absSin - 0.39) / 0.24);
          z += frontWeight * cheekBand * cheekAlign * (isChild ? 0.0080 : 0.0076) * cheekMult;
          z -= frontWeight * hollowMask * 0.0014 * hollowStrength;

          // Soft smooth brow ridge above sockets
          const browBand = sstep01(1 - Math.abs(vFrac - 0.590) / 0.042);
          z += frontWeight * browBand * (isMale ? 0.0048 : isChild ? 0.0015 : 0.0028);

          // Anatomical 3D Cupid's bow upper lip + central tubercle, oral commissure smile lift, & dual lower-lip pillows
          const lipShapeW = lipShape === 'rosebud' ? 0.88 : lipShape === 'wide-smile' ? 1.10 : lipShape === 'full-plush' ? 1.05 : lipShape === 'heart-pout' ? 0.93 : 1.0;
          const lipShapeBow = lipShape === 'heart-pout' ? 1.24 : lipShape === 'cupid-bow' ? 1.16 : lipShape === 'sculpted-matte' ? 1.10 : lipShape === 'wide-smile' ? 0.88 : 0.98;
          const lipSpan = 0.228 * lipShapeW * lipWidth * (1 + Math.max(0, smileLift) * 0.16);
          const cornerT = Math.min(1, absSin / lipSpan);
          const lipAlign = sstep01(1 - cornerT);
          const smileArc = sstep01(cornerT) * cornerT;
          const creaseV = 0.362 + (smileLift + (lipShape === 'wide-smile' ? 0.025 : 0)) * 0.042 * smileArc;

          const bowArchEff = lipShapeBow * cupidsBow;
          const bowWave = Math.exp(-Math.pow((cornerT - 0.26) / 0.19, 2));
          const centerDip = Math.exp(-Math.pow(cornerT / 0.14, 2));
          const fullScale = (0.85 + lipFullness * 0.18) * (lipShape === 'full-plush' || lipShape === 'heart-pout' ? 1.10 : 1.0);
          const upperCenterV = creaseV + (0.011 + bowWave * 0.0052 * bowArchEff - centerDip * 0.0022) * fullScale;
          const upperHalfSpan = (0.015 + bowWave * 0.0050 * bowArchEff) * fullScale;
          const upperLipBand = sstep01(1 - Math.abs(vFrac - upperCenterV) / upperHalfSpan);
          const tubercle = 0.84 + 0.30 * Math.exp(-Math.pow(cornerT / 0.26, 2));

          const lowerPillow = 0.90 + 0.16 * Math.exp(-Math.pow((cornerT - 0.22) / 0.28, 2)) - 0.05 * Math.exp(-Math.pow(cornerT / 0.12, 2));
          const lowerCenterV = creaseV - 0.0165 * (0.85 + lipFullness * 0.22);
          const lowerHalfSpan = 0.024 * (0.85 + lipFullness * 0.22);
          const lowerLipBand = sstep01(1 - Math.abs(vFrac - lowerCenterV) / lowerHalfSpan);
          const lipCreaseDip = sstep01(1 - Math.abs(vFrac - creaseV) / 0.012);
          const lipProj = 0.0114 * (0.65 + lipFullness * 0.35);

          // Tucked oral commissure corner dimples at mouth edges
          const commBand = sstep01(1 - Math.abs(vFrac - creaseV) / 0.018);
          const commAlign = sstep01(1 - Math.abs(absSin - lipSpan * 0.96) / 0.036);

          z += frontWeight * (lipAlign * ((upperLipBand * 0.86 * tubercle + lowerLipBand * lowerPillow) * lipProj - lipCreaseDip * 0.0036) - commBand * commAlign * 0.0022);

          // Soft mentolabial chin dip (vFrac=0.292) & smooth rounded chin pad (vFrac=0.195) — zero pointy nub!
          const chinDip = sstep01(1 - Math.abs(vFrac - 0.292) / 0.034) * sstep01(1 - absSin / 0.22);
          z -= frontWeight * chinDip * 0.0034;
          const chinWidthSpan = jawShape === 'sculpted-square' ? 0.34 : jawShape === 'heart-taper' ? 0.26 : 0.29;
          const chinTip = sstep01(1 - Math.abs(vFrac - 0.195) / 0.056) * sstep01(1 - absSin / chinWidthSpan);
          z += frontWeight * chinTip * ((isMale ? 0.0068 : 0.0048) + (chinLength - 1.0) * 0.0048);
        }

        let u;
        let v;
        if (cosT > 0.08) {
          u = THREE.MathUtils.clamp(0.5 + (x / 0.105) * 0.34, 0.14, 0.86);
          v = THREE.MathUtils.clamp((y + 0.120) / 0.240, 0.04, 0.96);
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
    // Weld seam normals at back-center (ix = 0 and ix = lonSegs)
    const nAttr = geo.getAttribute('normal');
    for (let iy = 0; iy <= latSegs; iy++) {
      const i0 = iy * row;
      const i1 = iy * row + lonSegs;
      const nx = (nAttr.getX(i0) + nAttr.getX(i1)) * 0.5;
      const ny = (nAttr.getY(i0) + nAttr.getY(i1)) * 0.5;
      const nz = (nAttr.getZ(i0) + nAttr.getZ(i1)) * 0.5;
      const nl = Math.hypot(nx, ny, nz) || 1;
      nAttr.setXYZ(i0, nx / nl, ny / nl, nz / nl);
      nAttr.setXYZ(i1, nx / nl, ny / nl, nz / nl);
    }
    nAttr.needsUpdate = true;
    return geo;
  }

  /**
   * Builds a curved almond oral cavity mesh conforming to the facial curvature at y = -0.0479.
   */
  function buildMouthCavityGeometry(smileLift) {
    const THREE = window.THREE;
    const cols = 14;
    const rows = 6;
    const positions = [];
    const uvs = [];
    const indices = [];
    const smile = typeof smileLift === 'number' ? smileLift : 0.02;

    for (let iy = 0; iy <= rows; iy++) {
      const v = iy / rows; // 0 = bottom inner lip, 1 = top inner lip
      const vy = (v - 0.5) * 2; // -1 .. +1
      for (let ix = 0; ix <= cols; ix++) {
        const u = ix / cols;
        const ux = (u - 0.5) * 2; // -1 .. +1
        const almondH = Math.sqrt(Math.max(0.001, 1 - ux * ux));
        const x = ux * 0.0146;
        const cornerCurve = smile * 0.009 * (ux * ux);
        const y = vy * 0.0046 * almondH + cornerCurve;
        const depthBow = (1 - ux * ux * 0.85) * (1 - vy * vy * 0.7) * -0.0008;
        const z = -ux * ux * 0.0052 + depthBow;
        positions.push(x, y, z);
        uvs.push(u, v);
      }
    }

    const row = cols + 1;
    for (let iy = 0; iy < rows; iy++) {
      for (let ix = 0; ix < cols; ix++) {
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

  function createMouthCavityTexture(lipHex) {
    const THREE = window.THREE;
    const w = 128;
    const h = 64;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, w, h);

    // Rich oral cavity gradient: shadowed throat interior -> soft tongue pink lower edge -> soft inner lip rim
    const rimCol = blendHexColors(lipHex || '#a85360', '#2b0811', 0.45);
    const g = ctx.createRadialGradient(w * 0.5, h * 0.42, 4, w * 0.5, h * 0.5, w * 0.52);
    g.addColorStop(0, '#1e050b');
    g.addColorStop(0.65, '#3b0c16');
    g.addColorStop(0.90, rimCol);
    g.addColorStop(1, 'rgba(30, 5, 11, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.5, w * 0.49, h * 0.48, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle warm tongue glow at bottom center
    const tg = ctx.createRadialGradient(w * 0.5, h * 0.82, 2, w * 0.5, h * 0.82, w * 0.24);
    tg.addColorStop(0, 'rgba(148, 62, 76, 0.55)');
    tg.addColorStop(1, 'rgba(148, 62, 76, 0)');
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.80, w * 0.24, h * 0.18, 0, 0, Math.PI * 2);
    ctx.fill();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * Builds a curved upper dental arch ribbon matching facial curvature inside the oral aperture.
   */
  function buildTeethArchGeometry(teethStyle, smileLift) {
    const THREE = window.THREE;
    const cols = 12;
    const rows = 2;
    const positions = [];
    const uvs = [];
    const indices = [];
    const smile = typeof smileLift === 'number' ? smileLift : 0.02;
    const spanX = teethStyle === 'hollywood-bright' ? 0.0118 : 0.0106;

    for (let iy = 0; iy <= rows; iy++) {
      const v = iy / rows; // 0 = biting edge, 1 = upper gumline
      for (let ix = 0; ix <= cols; ix++) {
        const u = ix / cols;
        const ux = (u - 0.5) * 2; // -1 .. +1
        const x = ux * spanX;
        const cornerCurve = smile * 0.0068 * (ux * ux);
        const biteArc = (1 - ux * ux) * -0.0005;
        const y = (v - 0.32) * 0.0046 + cornerCurve + biteArc;
        const z = -ux * ux * 0.0048;
        positions.push(x, y, z);
        uvs.push(u, v);
      }
    }

    const row = cols + 1;
    for (let iy = 0; iy < rows; iy++) {
      for (let ix = 0; ix < cols; ix++) {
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

  function createTeethTexture(teethStyle) {
    const THREE = window.THREE;
    const w = 160;
    const h = 56;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, w, h);

    const style = teethStyle || 'classic';
    const isBright = style === 'hollywood-bright';
    const enamelTop = isBright ? '#fffef9' : '#f7f3eb';
    const enamelTip = isBright ? '#f3efe6' : '#e4ddd0';
    const numTeeth = 6;
    const padX = 8;
    const tWidth = (w - padX * 2) / numTeeth;

    for (let i = 0; i < numTeeth; i++) {
      const tx = padX + i * tWidth;
      const isCenterLeft = i === 2;
      const isCenterRight = i === 3;
      const isGap = style === 'tooth-gap' && (isCenterLeft || isCenterRight);
      const isFang = style === 'royal-fangs' && (i === 0 || i === 5);
      const insetLeft = isGap && isCenterRight ? 4.2 : 1.3;
      const insetRight = isGap && isCenterLeft ? 4.2 : 1.3;
      const curX = tx + insetLeft;
      const curW = tWidth - insetLeft - insetRight;
      const toothH = isFang ? h * 0.88 : (isCenterLeft || isCenterRight ? h * 0.78 : h * 0.72);
      const topY = 4;

      const grad = ctx.createLinearGradient(0, topY, 0, topY + toothH);
      grad.addColorStop(0, '#e3d8cb');
      grad.addColorStop(0.18, enamelTop);
      grad.addColorStop(0.82, enamelTop);
      grad.addColorStop(1, enamelTip);

      ctx.fillStyle = grad;
      ctx.beginPath();
      if (isFang) {
        ctx.moveTo(curX, topY);
        ctx.lineTo(curX + curW, topY);
        ctx.quadraticCurveTo(curX + curW * 0.82, topY + toothH * 0.55, curX + curW * 0.52, topY + toothH);
        ctx.quadraticCurveTo(curX + curW * 0.18, topY + toothH * 0.55, curX, topY);
      } else {
        ctx.roundRect(curX, topY, curW, toothH, [3, 3, 4.5, 4.5]);
      }
      ctx.fill();

      ctx.strokeStyle = 'rgba(72, 34, 42, 0.34)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      if (style === 'braces') {
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(curX + curW * 0.30, topY + toothH * 0.34, curW * 0.40, toothH * 0.24);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(curX + curW * 0.38, topY + toothH * 0.38, curW * 0.24, toothH * 0.16);
      }
    }

    if (style === 'braces') {
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.94)';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(padX, h * 0.40);
      ctx.quadraticCurveTo(w * 0.5, h * 0.46, w - padX, h * 0.40);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * Builds a custom fitted Alpha CC parted hair cap with realistic crown lift + center-part dip.
   * UV u=0.5 aligns directly with front-center forehead part!
   */
  function buildFittedHairCapGeometry(isMale, isChild, isWearingHat, foreheadHeight) {
    const THREE = window.THREE;
    const latSegs = 18;
    const lonSegs = 36;
    const positions = [];
    const uvs = [];
    const indices = [];
    const scalpOff = isWearingHat ? 0.0022 : 0.0046;
    const xBaseScale = (isChild ? 0.98 : isMale ? 0.96 : 0.94) * (isWearingHat ? 0.98 : 1.0);
    const fLift = ((foreheadHeight || 1.0) - 1.0) * 0.012;

    for (let r = 0; r <= latSegs; r++) {
      const vt = r / latSegs; // 0 = crown apex, 1 = hairline edge
      for (let c = 0; c <= lonSegs; c++) {
        const ut = c / lonSegs;
        const theta = (ut - 0.5) * Math.PI * 2; // 0 = center forehead, +/-PI = nape
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const frontBackFactor = (1 - cosT) * 0.5;
        const templeDrop = Math.pow(Math.abs(sinT), 2.2) * 0.11;
        const bottomPhi = Math.PI * (0.695 - templeDrop - frontBackFactor * 0.36);
        const phi = Math.PI - vt * (Math.PI - bottomPhi);

        // Alpha CC crown root lift flanking the center part with subtle center-part trough!
        const partProximity = cosT > 0.2 ? Math.exp(-Math.pow(sinT / 0.14, 2)) : 0;
        const volumeSide = cosT > -0.2 ? Math.exp(-Math.pow((Math.abs(sinT) - 0.34) / 0.28, 2)) : 0.35;
        const crownVolumeLift = isWearingHat ? 0 : (0.0072 * volumeSide - 0.0036 * partProximity) * sstep01(1 - Math.abs(vt - 0.45) / 0.55);

        const headR = Math.sin(phi) * 0.1035 + scalpOff + crownVolumeLift * 0.42;
        const crownPush = (1 - vt * 0.4) * fLift + crownVolumeLift;
        const y = -Math.cos(phi) * (isChild ? 0.110 : 0.114) + scalpOff * (0.4 + 0.6 * (1 - vt)) + crownPush;
        const x = sinT * headR * xBaseScale;
        const z = cosT * headR * 0.965;
        positions.push(x, y, z);
        uvs.push(ut, 1 - vt);
      }
    }

    const row = lonSegs + 1;
    for (let r = 0; r < latSegs; r++) {
      for (let c = 0; c < lonSegs; c++) {
        const a = r * row + c;
        const b = a + 1;
        const cc = a + row;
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
   * Curved hairline baby-hair / laid-edges halo hugging forehead skin cleanly along hair cap rim.
   */
  function buildHairlineBabyHairGeometry(isMale, isChild, foreheadHeight) {
    const THREE = window.THREE;
    const cols = 18;
    const rows = 3;
    const positions = [];
    const uvs = [];
    const indices = [];
    const xBaseScale = isChild ? 0.98 : isMale ? 0.96 : 0.94;
    const fLift = ((foreheadHeight || 1.0) - 1.0) * 0.012;

    for (let r = 0; r <= rows; r++) {
      const vt = r / rows; // 0 = hair root seam, 1 = delicate forehead edge
      for (let c = 0; c <= cols; c++) {
        const ut = c / cols;
        const theta = (ut - 0.5) * Math.PI * 0.68; // sweeps temple to temple
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const templeDrop = Math.pow(Math.abs(sinT), 2.2) * 0.11;
        const startPhi = Math.PI * (0.71 - templeDrop);
        const endPhi = Math.PI * (0.625 - templeDrop * 0.85);
        const phi = startPhi + (endPhi - startPhi) * vt;
        const rad = Math.sin(phi) * 0.1035 + 0.0024 - vt * 0.0010;
        const y = -Math.cos(phi) * (isChild ? 0.110 : 0.114) + 0.002 + fLift * (1 - vt * 0.3);
        const x = sinT * rad * xBaseScale;
        const z = cosT * rad * 0.962 + 0.0014;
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
        indices.push(a, cc, b, b, cc, d);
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
   * Curved feathered Alpha CC 3D eyebrow ribbon conforming tightly to the sculpted brow-bone surface.
   */
  function buildCurvedBrowRibbonGeometry(side, thicknessScale, browStyle, opts) {
    const THREE = window.THREE;
    const o = opts || {};
    const s = side < 0 ? -1 : 1;
    const cols = 14;
    const rows = 4;
    const positions = [];
    const uvs = [];
    const indices = [];

    const eyePosX = typeof o.eyePosX === 'number' ? o.eyePosX : 0.030;
    const browBaseY = typeof o.browBaseY === 'number' ? o.browBaseY : 0.0272;
    const browArchMult = typeof o.browArch === 'number' ? o.browArch : 1.0;
    const browSpacing = typeof o.browSpacing === 'number' ? o.browSpacing : 1.0;
    const browTiltSlider = typeof o.browTilt === 'number' ? o.browTilt : 0.0;
    const eyeDepth = typeof o.eyeDepth === 'number' ? o.eyeDepth : 0.55;
    const isMale = Boolean(o.isMale);
    const isChild = Boolean(o.isChild);
    const jawShape = o.jawShape || 'oval-soft';

    const halfH = (browStyle === 'feathered' ? 0.0066 : browStyle === 'sleek' ? 0.0046 : 0.0056) * (thicknessScale || 1.0);
    const archPeakBase =
      browStyle === 'soft-straight'
        ? 0.0018
        : browStyle === 'high-regal'
          ? 0.0052
          : browStyle === 'siren-lift'
            ? 0.0028
            : 0.0036;
    const archPeak = archPeakBase * browArchMult;
    const tailDrop = browStyle === 'siren-lift' ? -0.0014 : browStyle === 'high-regal' ? 0.0024 : 0.0018;

    const innerSpan = 0.0156 / browSpacing;
    const outerSpan = 0.0205;
    const yRadius = isChild ? 0.109 : 0.114;
    const cheekRound = (isChild ? 0.011 : isMale ? 0.008 : 0.0095) + (jawShape === 'diamond-high' ? 0.0045 : 0);
    const xBaseScale = isChild ? 0.98 : isMale ? 0.96 : 0.94;

    for (let r = 0; r <= rows; r++) {
      const vt = r / rows; // 0 = top, 1 = bottom
      for (let c = 0; c <= cols; c++) {
        const ut = c / cols; // 0 = inner head, 1 = outer tail
        // Mesh origin sits at (s * eyePosX, browBaseY, 0) in headGroup space
        const x = s * (-innerSpan + ut * (innerSpan + outerSpan));
        // Asymmetric brow arch peaking around ut ~ 0.62 for authentic Alpha CC silhouette
        const archShape = Math.sin(Math.pow(ut, 0.84) * Math.PI);
        const archY = archShape * archPeak - Math.pow(ut, 1.75) * tailDrop + ut * browTiltSlider * 0.022;
        const y = archY + (0.5 - vt) * 2 * halfH;

        // Evaluate exact head-space brow-ridge skin surface Z at (xh, yh) so brow hugs skin cleanly (~1.3mm)
        const xh = s * eyePosX + x;
        const yh = browBaseY + y;
        const cosPhi = THREE.MathUtils.clamp(-yh / yRadius, -0.98, 0.98);
        const vFrac = Math.acos(cosPhi) / Math.PI;
        const sinPhi = Math.sqrt(Math.max(0, 1 - cosPhi * cosPhi));
        const cheekBlend = sstep01((vFrac - 0.24) / 0.28);
        const ringR = sinPhi * (0.094 + cheekRound * cheekBlend);
        let sinT = THREE.MathUtils.clamp(xh / Math.max(0.01, ringR * xBaseScale), -0.92, 0.92);
        let cosT = Math.sqrt(Math.max(0.05, 1 - sinT * sinT));
        // Refine sinT for temple taper & cheekbone fullness
        const templeMask = sstep01(1 - Math.abs(vFrac - 0.63) / 0.11) * sstep01(1 - Math.abs(Math.abs(sinT) - 0.74) / 0.26) * sstep01((cosT + 0.15) / 0.45);
        sinT = THREE.MathUtils.clamp(xh / Math.max(0.01, ringR * xBaseScale - templeMask * 0.0038), -0.92, 0.92);
        cosT = Math.sqrt(Math.max(0.05, 1 - sinT * sinT));
        const absSin = Math.abs(sinT);

        let zSkin = cosT * ringR * 0.96;
        const malarBand = sstep01(1 - Math.abs(vFrac - (isChild ? 0.44 : 0.478 + (absSin - 0.42) * 0.025)) / 0.095);
        const malarAlign = sstep01(1 - Math.abs(absSin - 0.54) / 0.34) * sstep01((cosT + 0.12) / 0.45);
        zSkin += cosT * malarBand * malarAlign * (isChild ? 0.006 : 0.0080);

        if (cosT > 0.45) {
          const fw = sstep01((cosT - 0.45) / 0.25);
          const eyeBand = sstep01(1 - Math.abs(vFrac - 0.526) / 0.076);
          const eyeAlign = sstep01(1 - Math.abs(absSin - 0.312) / 0.275);
          zSkin -= fw * eyeBand * eyeAlign * (0.0172 * (0.65 + 0.35 * eyeDepth));
          const upperCrease = sstep01(1 - Math.abs(vFrac - 0.568) / 0.022) * eyeAlign;
          zSkin += fw * upperCrease * 0.0022;
          const browBand = sstep01(1 - Math.abs(vFrac - 0.590) / 0.042);
          zSkin += fw * browBand * (isMale ? 0.0048 : isChild ? 0.0015 : 0.0028);
        }

        // Hug brow bone closely (~1.35mm at spine, tapering to ~0.95mm along top/bottom rim so zero air gap!)
        const spineEdgeCurve = 1 - Math.abs(vt - 0.5) * 0.65;
        const z = zSkin + 0.00095 + 0.00045 * spineEdgeCurve;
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
        if (s > 0) {
          indices.push(a, cc, b, b, cc, d);
        } else {
          indices.push(a, b, cc, b, d, cc);
        }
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
   * Shared almond/cat-eye/doe/hooded 3D eye aperture margin profile on eyeball sphere.
   * t in [-1..+1]: -1 = inner tear duct corner, +1 = outer temple corner.
   */
  function getEyeRimProfile(eyeShape, t) {
    const u01 = (t + 1) * 0.5;
    const phiMax = eyeShape === 'royal-wide' ? 0.90 : eyeShape === 'doe' ? 0.84 : 0.86;
    const innerAlpha = -0.05;
    const outerLift =
      eyeShape === 'cat-eye'
        ? 0.13
        : eyeShape === 'doe'
          ? 0.02
          : eyeShape === 'royal-wide'
            ? 0.05
            : eyeShape === 'hooded'
              ? 0.03
              : 0.06;
    const alphaCenterUpper =
      eyeShape === 'doe'
        ? 0.39
        : eyeShape === 'royal-wide'
          ? 0.38
          : eyeShape === 'hooded'
            ? 0.28
            : eyeShape === 'cat-eye'
              ? 0.33
              : 0.35;
    const arch = Math.pow(Math.max(0, 1 - Math.pow((t - 0.04) / 1.04, 2)), 0.72);
    const alphaUpper = innerAlpha * (1 - u01) + outerLift * u01 + alphaCenterUpper * arch;
    const lowerDrop = eyeShape === 'doe' ? -0.37 : eyeShape === 'cat-eye' ? -0.32 : -0.35;
    const lowCurve = Math.pow(Math.max(0, 1 - t * t), 0.78);
    const alphaLower = innerAlpha * (1 - u01) + outerLift * u01 + lowerDrop * lowCurve;
    return {
      phiMax: phiMax,
      alphaUpper: alphaUpper,
      alphaLower: alphaLower,
    };
  }

  /**
   * Sculpted 3D Upper or Lower Eyelid Shell hugging the glossy eyeball sphere seamlessly.
   */
  function buildEyelidShellGeometry(side, isUpper, eyeShape) {
    const THREE = window.THREE;
    const s = side < 0 ? -1 : 1;
    const cols = 14;
    const rows = 4;
    const positions = [];
    const uvs = [];
    const indices = [];

    for (let r = 0; r <= rows; r++) {
      const vt = r / rows; // upper: 0 = socket crease -> 1 = lash margin; lower: 0 = waterline -> 1 = under-eye socket
      for (let c = 0; c <= cols; c++) {
        const ut = c / cols; // 0 = inner tear duct, 1 = outer corner
        const t = ut * 2 - 1;
        const prof = getEyeRimProfile(eyeShape, t);
        const phi = s * t * prof.phiMax;
        let alpha;
        let rad;
        if (isUpper) {
          const alphaTop = prof.alphaUpper + 0.64;
          alpha = alphaTop * (1 - vt) + prof.alphaUpper * vt;
          rad = 0.0155 - 0.0030 * Math.pow(1 - vt, 1.35);
        } else {
          const alphaBot = prof.alphaLower - 0.48;
          alpha = prof.alphaLower * (1 - vt) + alphaBot * vt;
          rad = 0.0154 - 0.0028 * Math.pow(vt, 1.35);
        }
        const x = Math.sin(phi) * Math.cos(alpha) * rad;
        const y = Math.sin(alpha) * rad;
        const z = Math.cos(phi) * Math.cos(alpha) * rad;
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
        if (s > 0) {
          indices.push(a, cc, b, b, cc, d);
        } else {
          indices.push(a, b, cc, b, d, cc);
        }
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
   * Sleek 3D Curved Eyeliner Ribbon + Optional Winged Flick hugging the exact upper lid margin.
   */
  function buildEyelinerRibbonGeometry(side, eyeShape, eyelinerStyle) {
    const THREE = window.THREE;
    const s = side < 0 ? -1 : 1;
    const cols = 14;
    const positions = [];
    const uvs = [];
    const indices = [];
    const hasWing = eyelinerStyle === 'classic-wing' || eyelinerStyle === 'editorial-flick';
    const wingLen = eyelinerStyle === 'editorial-flick' ? 0.0046 : eyelinerStyle === 'classic-wing' ? 0.0032 : 0;
    const baseThick = eyelinerStyle === 'smoky-kohl' ? 0.0017 : eyelinerStyle === 'tightline-soft' ? 0.00085 : 0.00125;

    for (let r = 0; r <= 1; r++) {
      const vt = r; // 0 = upper liner edge, 1 = lower waterline root
      for (let c = 0; c <= cols; c++) {
        const ut = c / cols;
        const t = Math.min(1, ut * 2 - 1);
        const prof = getEyeRimProfile(eyeShape, t);
        const phi = s * t * prof.phiMax;
        const taper = 0.35 + 0.95 * Math.pow(ut, 0.85);
        const thick = baseThick * taper;
        const alpha = prof.alphaUpper + (1 - vt) * (thick / 0.0158);
        const rad = 0.01585;
        let x = Math.sin(phi) * Math.cos(alpha) * rad;
        let y = Math.sin(alpha) * rad;
        let z = Math.cos(phi) * Math.cos(alpha) * rad;
        if (hasWing && ut > 0.88) {
          const wt = (ut - 0.88) / 0.12;
          x += s * wingLen * wt;
          y += wingLen * 0.58 * wt * (1 - vt * 0.45);
          z -= wingLen * 0.42 * wt;
        }
        positions.push(x, y, z);
        uvs.push(ut, 1 - vt);
      }
    }

    const stride = cols + 1;
    for (let c = 0; c < cols; c++) {
      const a = c;
      const b = c + 1;
      const cc = stride + c;
      const d = cc + 1;
      if (s > 0) {
        indices.push(a, cc, b, b, cc, d);
      } else {
        indices.push(a, b, cc, b, d, cc);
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
   * Curved 12x2 eyelid-margin lash ribbon arc matching getEyeRimProfile so lashes root seamlessly into the 3D lid.
   */
  function buildCurvedLashGeometry(side, isLower, eyeShape) {
    const THREE = window.THREE;
    const s = side < 0 ? -1 : 1;
    const cols = 12;
    const rows = 2;
    const positions = [];
    const uvs = [];
    const indices = [];
    const lashLenBase = isLower ? 0.0046 : 0.0112;

    for (let r = 0; r <= rows; r++) {
      const vt = r / rows; // 0 = lash tip, 1 = root anchored on lid margin
      for (let c = 0; c <= cols; c++) {
        const ut = c / cols; // 0 = inner corner, 1 = outer corner
        const t = ut * 2 - 1;
        const prof = getEyeRimProfile(eyeShape || 'almond', t);
        const phi = s * t * prof.phiMax;
        const alphaBase = isLower ? prof.alphaLower : prof.alphaUpper;
        const rad = 0.01595;
        const bx = Math.sin(phi) * Math.cos(alphaBase) * rad;
        const by = Math.sin(alphaBase) * rad;
        const bz = Math.cos(phi) * Math.cos(alphaBase) * rad;

        const tipFactor = 1 - vt;
        const outerLenBoost = 0.72 + 0.52 * ut;
        const len = lashLenBase * outerLenBoost * tipFactor;
        const x = bx + s * len * 0.24 * ut;
        const y = by + (isLower ? -len * 0.78 : len * 0.82);
        const z = bz + len * (isLower ? 0.42 : 0.68);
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
        if (s > 0) {
          indices.push(a, cc, b, b, cc, d);
        } else {
          indices.push(a, b, cc, b, d, cc);
        }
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
   * Builds a curved layered feathered hair-card shell draping seamlessly over cranium/back/shoulders
   * with optional tip tapering and sweeping angle shift so face-framing locks tuck gracefully back!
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
    const waveFreq = opts.waveFreq || 2.0;
    const wavePhase = opts.wavePhase || 0.0;
    const tipTaper = opts.tipTaper || 0.0; // 0..0.75 narrows width toward bottom tip
    const angShiftBot = opts.angShiftBot || 0.0; // sweeps framing locks smoothly backward toward ears/shoulders
    const domeLock = opts.domeLock !== false;

    const positions = [];
    const uvs = [];
    const indices = [];
    const midAngle0 = (startAngle + endAngle) * 0.5;
    const halfSpan0 = (endAngle - startAngle) * 0.5;

    for (let r = 0; r <= rows; r++) {
      const vt = r / rows; // 0=top, 1=bottom tip
      const y = topY + (botY - topY) * vt;
      let rad = topR + (botR - topR) * Math.pow(vt, 0.85) + Math.sin(vt * Math.PI * waveFreq + wavePhase) * waveAmp * Math.min(1, vt * 2.4);
      if (domeLock && y > -0.015) {
        const yClamped = Math.min(0.122, y);
        const skullR = Math.sqrt(Math.max(0.03, 1 - Math.pow(yClamped / 0.126, 2))) * 0.106;
        const lockW = sstep01(1 - vt / 0.44);
        rad = rad * (1 - lockW) + (skullR + 0.0075) * lockW;
      }
      const zOff = zShiftBot * Math.pow(vt, 1.25);
      const midA = midAngle0 + angShiftBot * Math.pow(vt, 1.15);
      const halfSpan = halfSpan0 * (1 - tipTaper * Math.pow(vt, 1.3));

      for (let c = 0; c <= cols; c++) {
        const ut = c / cols;
        const ang = midA + (ut * 2 - 1) * halfSpan;
        const x = Math.sin(ang) * rad * 0.96;
        const z = Math.cos(ang) * rad * 1.03 + zOff;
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
   * Builds 3D anatomical sculpted neck-to-clavicle geometry (28 radial segs x 10 height rings).
   * UV seam sits at BACK nape (u = 0 & 1 -> theta = ±PI), so FRONT throat/clavicles (u = 0.5 -> theta = 0) have ZERO seam.
   */
  function buildSculptedNeckAndCollarGeometry(scales, isMale, isChild) {
    const THREE = window.THREE;
    const radialSegs = 28;
    const neckW = scales.neckWidth || 1.0;
    const neckLen = scales.neckLength || 1.0;
    const sh = scales.shoulders || 1.0;
    const shSlope = typeof scales.shoulderSlope === 'number' ? scales.shoulderSlope : 0.0;
    const clavDef = typeof scales.clavicleDef === 'number' ? scales.clavicleDef : 0.62;
    const musc = scales.muscle || 1.0;

    const ringDefs = [
      // [yBase, rx, rz, zOffset]
      [0.542, 0.068 * sh, 0.054, -0.002],
      [0.558, 0.054 * (0.45 + 0.55 * neckW), 0.047 * neckW, 0.0],
      [0.576, 0.044 * neckW, 0.042 * neckW, 0.001],
      [0.596, 0.0385 * neckW, 0.039 * neckW, 0.002],
      [0.618, 0.0355 * neckW, 0.0375 * neckW, 0.003],
      [0.640, 0.0342 * neckW, 0.037 * neckW, 0.004],
      [0.664, 0.0338 * neckW, 0.0365 * neckW, 0.0045],
      [0.688, 0.0342 * neckW, 0.0368 * neckW, 0.0045],
      [0.710, 0.0352 * neckW, 0.0372 * neckW, 0.004],
      [0.728, 0.0365 * neckW, 0.0378 * neckW, 0.003],
    ];

    const positions = [];
    const uvs = [];
    const indices = [];

    for (let r = 0; r < ringDefs.length; r++) {
      const def = ringDefs[r];
      const v = r / (ringDefs.length - 1);
      const yBase = def[0];
      const y = yBase <= 0.558 ? yBase : 0.558 + (yBase - 0.558) * neckLen;
      const rx = def[1];
      const rz = def[2];
      const zOff = def[3];

      for (let s = 0; s <= radialSegs; s++) {
        const u = s / radialSegs;
        const theta = (u - 0.5) * Math.PI * 2; // u = 0.5 -> theta = 0 (+Z front throat)
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const absSin = Math.abs(sinT);

        // Anterior suprasternal throat pit at base front (cosT > 0.65, r = 1..3)
        let pitDepth = 0;
        if (r >= 1 && r <= 3 && cosT > 0.62) {
          const pitR = r === 2 ? 1.0 : 0.55;
          const pitC = (cosT - 0.62) / 0.38;
          pitDepth = -pitR * pitC * pitC * (0.0022 + clavDef * 0.0020);
        }

        // Subtle male Adam's apple laryngeal prominence (r = 5, front center)
        let larynx = 0;
        if (isMale && !isChild && (r === 5 || r === 6) && cosT > 0.78) {
          larynx = (r === 5 ? 1.0 : 0.55) * ((cosT - 0.78) / 0.22) * 0.0024;
        }

        // Diagonal Sternocleidomastoid (SCM) muscle V-cords sweeping from under-jaw sides toward throat pit
        const targetSin = 0.14 + v * 0.56;
        const scmBell = Math.exp(-Math.pow((absSin - targetSin) / 0.22, 2));
        const scmActive = cosT > -0.15 ? sstep01(Math.max(0, 1 - Math.abs(v - 0.52) * 1.9)) : 0;
        const scmRelief = scmBell * scmActive * (0.0011 + (musc - 1.0) * 0.0015 + clavDef * 0.0009);

        // Inner Clavicle Collar Ridge (r = 1) + Supraclavicular hollow (r = 2, front-side)
        let clavRelief = 0;
        if (r === 1 && cosT > 0.18 && absSin > 0.24) {
          clavRelief = (0.0014 + clavDef * 0.0018) * sstep01((cosT - 0.18) / 0.6);
        } else if (r === 2 && cosT > 0.15 && absSin > 0.30) {
          clavRelief = -(0.0010 + clavDef * 0.0014) * sstep01((cosT - 0.15) / 0.6);
        }

        // Posterior Nape Furrow + Trapezius Muscle Flare toward Back-Side (cosT < 0)
        let backFurrow = 0;
        if (cosT < -0.78 && r >= 2 && r <= 7) {
          backFurrow = ((cosT + 0.78) / -0.22) * 0.0016; // gentle cervical groove
        }
        const trapFlare = (r <= 2 && cosT < 0.25) ? (1 - r / 2.6) * absSin * (0.0038 * musc) : 0;
        const yMod = y - (r <= 1 ? sinT * sinT * shSlope * 0.06 : 0);

        const radX = rx + scmRelief * 0.7 + trapFlare;
        const radZ = rz + scmRelief * 0.5;
        positions.push(
          sinT * radX,
          yMod,
          cosT * radZ + zOff + pitDepth + larynx + clavRelief + backFurrow
        );
        uvs.push(u, v);
      }
    }

    const rowStride = radialSegs + 1;
    for (let r = 0; r < ringDefs.length - 1; r++) {
      for (let s = 0; s < radialSegs; s++) {
        const a = r * rowStride + s;
        const b = a + 1;
        const c = a + rowStride;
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
    // Weld seam normals at s = 0 and s = radialSegs (back nape)
    const nAttr = geo.getAttribute('normal');
    for (let r = 0; r < ringDefs.length; r++) {
      const i0 = r * rowStride;
      const i1 = r * rowStride + radialSegs;
      const nx = (nAttr.getX(i0) + nAttr.getX(i1)) * 0.5;
      const ny = (nAttr.getY(i0) + nAttr.getY(i1)) * 0.5;
      const nz = (nAttr.getZ(i0) + nAttr.getZ(i1)) * 0.5;
      const nl = Math.hypot(nx, ny, nz) || 1;
      nAttr.setXYZ(i0, nx / nl, ny / nl, nz / nl);
      nAttr.setXYZ(i1, nx / nl, ny / nl, nz / nl);
    }
    nAttr.needsUpdate = true;
    return geo;
  }

  /**
   * Builds continuous seamless anatomical torso-to-collarbone lofted BufferGeometry
   * with C-infinity smooth sternum shading (zero polygon crease) and welded seam normals.
   */
  function getTorsoProfileParams(scales, isMale, isChild) {
    const sh = scales.shoulders || 1.0;
    const shSlope = typeof scales.shoulderSlope === 'number' ? scales.shoulderSlope : 0.0;
    const neckW = scales.neckWidth || 1.0;
    const clavDef = typeof scales.clavicleDef === 'number' ? scales.clavicleDef : 0.62;
    const rib = scales.ribcage || 1.0;
    const torsoDef = typeof scales.torsoDef === 'number' ? scales.torsoDef : 0.56;
    const bu = scales.bust || 1.0;
    const wa = scales.waist || 1.0;
    const belly = scales.belly || 1.0;
    const hh = scales.highHip || 1.0;
    const hi = scales.hips || 1.0;
    const glutes = scales.glutes || 1.0;
    const muscle = scales.muscle || 1.0;
    const fat = scales.fat || 1.0;
    const posture = typeof scales.posture === 'number' ? scales.posture : 1.0;
    const pregnancy = typeof scales.pregnancy === 'number' ? scales.pregnancy : 0.0;

    const fatMult = 1.0 + (fat - 1.0) * 0.18;
    const muscChest = 1.0 + (muscle - 1.0) * 0.22;
    const ribMult = 1.0 + (rib - 1.0) * 0.56;
    const ribUpper = 1.0 + (rib - 1.0) * 0.36;
    const chestScale = (isMale || isChild) ? 0.0 : 1.0;
    const toneFactor = isChild ? 0.0 : Math.max(0.16, torsoDef * (1.22 - fat * 0.24) + (muscle - 0.96) * 0.45);
    const postureDelta = posture - 1.0;
    const waClean = Math.min(1.02, wa);
    const hhClean = Math.min(hh, waClean * 0.42 + hi * 0.58, 0.99);

    const rings = isChild
      ? [
          [-0.035, 0.116 * hi * fatMult, 0.080 * (0.72 + hi * 0.28), -0.002],
          [0.040, 0.123 * hi * fatMult, 0.082 * (0.72 + hi * 0.28), -0.004],
          [0.115, 0.116 * hhClean * fatMult, 0.077 * (0.76 + waClean * 0.24), -0.003],
          [0.195, 0.110 * waClean * fatMult, 0.074 * (0.76 + waClean * 0.24), -0.001],
          [0.265, 0.115 * waClean * ribMult * fatMult, 0.079 * ribMult, 0.001],
          [0.345, 0.126 * ribMult * muscChest, 0.086 * ribMult * muscChest, 0.004],
          [0.425, 0.130 * ribUpper * muscChest, 0.089 * ribUpper * muscChest, 0.005],
          [0.500, 0.134 * sh * muscChest, 0.084 * muscChest, 0.003],
          [0.556, 0.094 * sh, 0.068, 0.0],
          [0.572, 0.036 * neckW, 0.036 * neckW, 0.001],
        ]
      : [
          [-0.035, 0.121 * hi * fatMult, 0.082 * (0.68 + hi * 0.32), -0.005],
          [0.042, 0.138 * hi * fatMult, 0.085 * (0.64 + hi * 0.36), -0.010],
          [0.118, 0.123 * (hhClean * 0.56 + waClean * 0.22 + hi * 0.22) * fatMult, 0.077 * (0.74 + waClean * 0.26), -0.006],
          [0.195, 0.108 * (waClean * 0.90 + 0.10) * fatMult, 0.074 * (0.72 + waClean * 0.28), -0.003],
          [0.270, 0.117 * (waClean * 0.40 + 0.60) * ribMult * fatMult, 0.081 * ribMult, 0.002],
          [0.348, 0.138 * ribMult * muscChest * (isMale ? 1.0 : (1.0 + (bu - 1.0) * 0.10)), 0.091 * ribMult * muscChest, 0.005],
          [0.425, 0.148 * ribUpper * muscChest * (isMale ? 1.0 : (1.0 + (bu - 1.0) * 0.06)), 0.095 * ribUpper * muscChest, 0.007],
          [0.502, 0.154 * sh * muscChest, 0.090 * muscChest, 0.003],
          [0.556, 0.096 * sh, 0.068, 0.0],
          [0.574, 0.037 * neckW, 0.036 * neckW, 0.001],
        ];

    return {
      sh, shSlope, neckW, clavDef, rib, torsoDef, bu, wa: waClean, belly: Math.min(1.0, belly), hh: hhClean, hi, glutes, muscle, fat, posture, pregnancy,
      fatMult, muscChest, chestScale, toneFactor, postureDelta, rings, isMale, isChild,
    };
  }

  function evalTorsoRingXYZ(p, r, theta) {
    const ring = p.rings[r];
    const y = ring[0];
    const rx = ring[1];
    const rz = ring[2];
    const zOff = ring[3];
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const absSin = Math.abs(sinT);

    let bustLift = 0;
    let bustYDrop = 0;
    if ((r === 4 || r === 5 || r === 6) && p.chestScale > 0) {
      const frontFactor = sstep01(Math.max(0, cosT));
      const lobeDist = (absSin - 0.42) / 0.29;
      const dualMound = Math.exp(-lobeDist * lobeDist) * sstep01((0.92 - absSin) / 0.24);
      const centerBridge = sstep01(1 - absSin / 0.22) * 0.08;
      const cupProfile = Math.min(1.0, dualMound + centerBridge);
      const buNorm = Math.max(0.76, Math.min(1.28, p.bu));
      const cupDepth = (0.041 + (buNorm - 0.88) * 0.046) * p.chestScale;
      const cleftF = sstep01((cosT - 0.72) / 0.28) * sstep01(1 - absSin / 0.19);
      const sternumCleft = p.bu > 0.86 ? -cleftF * (0.0046 + p.toneFactor * 0.0028) : 0;

      if (r === 4) {
        // Subtle inframammary crease grounding lower breast pole cleanly
        bustLift = -frontFactor * dualMound * 0.0028 * p.chestScale;
      } else if (r === 5) {
        // Fullest anatomical lower-mid breast apex with soft teardrop gravity drape
        bustLift = frontFactor * cupProfile * cupDepth * 1.02 + sternumCleft;
        bustYDrop = -frontFactor * dualMound * (0.003 + Math.max(0, buNorm - 0.88) * 0.011) * p.chestScale;
      } else if (r === 6) {
        // Smooth sloped upper pole blending naturally into upper chest
        bustLift = frontFactor * cupProfile * cupDepth * 0.60 + sternumCleft * 0.75;
      }
    } else if ((r === 5 || r === 6) && p.isMale) {
      const frontFactor = Math.max(0, cosT);
      const pecPlate = frontFactor * Math.sin(Math.min(1, absSin / 0.88) * Math.PI * 0.5 + 0.35);
      const pecCleft = -sstep01((cosT - 0.76) / 0.24) * sstep01(1 - absSin / 0.20) * (0.0028 + p.toneFactor * 0.0025);
      bustLift = pecPlate * (r === 5 ? 0.015 : 0.014) * p.muscChest + pecCleft;
    }

    let bellyLift = 0;
    if (r === 1 || r === 2 || r === 3) {
      // Sculpt sleek flat lower abdomen (zero potbelly pouch)
      const frontFlat = sstep01(Math.max(0, cosT));
      const flatDepth = r === 1 ? 0.0048 : r === 2 ? 0.0056 : 0.0034;
      bellyLift = -frontFlat * flatDepth;
    }
    if (p.pregnancy > 0.01 && r >= 1 && r <= 4 && cosT > -0.12) {
      const pregFront = sstep01((cosT + 0.12) / 1.12);
      const pregVert = r === 1 ? 0.52 : r === 2 ? 0.96 : r === 3 ? 1.02 : 0.44;
      const lateralW = Math.cos(Math.min(1, absSin) * Math.PI * 0.46);
      bellyLift += pregFront * pregVert * lateralW * p.pregnancy * 0.094;
    }

    let flankTaper = 0;
    if ((r === 2 || r === 3) && absSin > 0.62) {
      // Taper lateral iliac/oblique flanks to eliminate love-handle shelves
      flankTaper = -sstep01((absSin - 0.62) / 0.38) * (r === 2 ? 0.0052 : 0.0038);
    }

    let torsoFrontSculpt = 0;
    if (!p.isChild && cosT > 0.35 && (r === 3 || r === 4 || r === 5)) {
      const frontEase = sstep01((cosT - 0.35) / 0.45);
      if (r === 4 || r === 5) {
        torsoFrontSculpt -= frontEase * sstep01(1 - absSin / 0.24) * (r === 4 ? 0.0024 : 0.0018) * p.toneFactor;
        torsoFrontSculpt += frontEase * Math.sin(Math.min(1, Math.max(0, (absSin - 0.28) / 0.36)) * Math.PI) * 0.0014 * p.toneFactor;
      }
      if (r === 3 || r === 4) {
        torsoFrontSculpt -= frontEase * Math.sin(Math.min(1, Math.max(0, (absSin - 0.26) / 0.28)) * Math.PI) * 0.0015 * p.toneFactor;
        if (r === 3) {
          torsoFrontSculpt -= sstep01((cosT - 0.94) / 0.06) * 0.0012;
        }
      }
    }

    let hipLift = 0;
    let gluteYLift = 0;
    if (r >= 0 && r <= 3) {
      const backFactor = sstep01(Math.max(0, -cosT));
      const cheekDist = (absSin - 0.40) / 0.34;
      const cheekDome = Math.exp(-cheekDist * cheekDist) * sstep01((0.96 - absSin) / 0.22);
      const gluteScaleFactor = (0.45 + p.hi * 0.55) * p.glutes * (p.isChild ? 0.36 : p.isMale ? 0.52 : 1.0);
      const centerFold = !p.isChild
        ? sstep01((-cosT - 0.52) / 0.48) * sstep01(1 - absSin / 0.17) * (r === 0 ? 0.0065 : r === 1 ? 0.0095 : r === 2 ? 0.0050 : 0.0015)
        : 0;
      const projW =
        r === 0 ? (0.004 + 0.018 * cheekDome)
          : r === 1 ? (0.007 + 0.028 * cheekDome)
            : r === 2 ? (0.003 + 0.013 * cheekDome)
              : 0.0022;
      hipLift = -backFactor * projW * gluteScaleFactor + centerFold;
      if (r === 0 && !p.isChild) {
        // Subtle sub-gluteal lift defining clean lower curve above back of thighs
        gluteYLift = backFactor * cheekDome * 0.0055 * (p.isMale ? 0.5 : 1.0);
      }
    }

    let clavSculpt = 0;
    if (r === 8) {
      clavSculpt -= sstep01((cosT - 0.76) / 0.24) * (0.0018 + p.clavDef * 0.0020);
      clavSculpt += sstep01((cosT - 0.25) / 0.55) * Math.sin(Math.min(1, Math.max(0, (absSin - 0.28) / 0.62)) * Math.PI) * (0.0014 + p.clavDef * 0.0022);
      clavSculpt -= sstep01((-cosT - 0.58) / 0.42) * 0.0020;
    }

    let backSculpt = 0;
    if (!p.isChild && cosT < -0.18 && r >= 1 && r <= 7) {
      const backW = sstep01((-cosT - 0.18) / 0.78);
      const lumbarArch = (r === 2 || r === 3)
        ? backW * (r === 3 ? 0.0040 : 0.0028) * (1.0 - p.postureDelta * 1.1)
        : (r === 6 || r === 7 ? -backW * 0.0024 * (1.0 + p.postureDelta * 0.8) : 0);
      const centerW = sstep01((-cosT - 0.48) / 0.52);
      const spineGroove = centerW * (
        sstep01(1 - absSin / 0.20) * (0.0018 + p.toneFactor * 0.0018) -
        Math.sin(Math.min(1, Math.max(0, (absSin - 0.18) / 0.28)) * Math.PI) * (0.0016 + p.toneFactor * 0.0015)
      );
      const scapLift = (r === 6 || r === 7)
        ? -backW * Math.sin(Math.min(1, Math.max(0, (absSin - 0.26) / 0.52)) * Math.PI) * (0.0022 + p.toneFactor * 0.0022)
        : 0;
      const venusDimple = (r === 1 || r === 2)
        ? sstep01((-cosT - 0.56) / 0.44) * Math.sin(Math.min(1, Math.max(0, (absSin - 0.18) / 0.26)) * Math.PI) * 0.0014 * p.toneFactor
        : 0;
      backSculpt = lumbarArch + spineGroove + scapLift + venusDimple;
    }

    let yMod = y + bustYDrop + gluteYLift;
    if (r === 7 || r === 8) {
      const slopeWeight = r === 7 ? 1.0 : 0.58;
      yMod -= (sinT * sinT) * p.shSlope * 0.14 * slopeWeight;
    }

    return [
      sinT * (rx + flankTaper),
      yMod,
      cosT * rz + zOff + bustLift + torsoFrontSculpt + bellyLift + hipLift + clavSculpt + backSculpt,
    ];
  }

  function evalTorsoContinuousPoint(p, rFloat, theta, radialOffset) {
    const maxR = p.rings.length - 1;
    const rc = Math.max(0, Math.min(maxR, rFloat));
    const r0 = Math.floor(rc);
    const r1 = Math.min(maxR, r0 + 1);
    const t = rc - r0;
    const p0 = evalTorsoRingXYZ(p, r0, theta);
    const p1 = r1 === r0 ? p0 : evalTorsoRingXYZ(p, r1, theta);
    let x = p0[0] + (p1[0] - p0[0]) * t;
    let y = p0[1] + (p1[1] - p0[1]) * t;
    let z = p0[2] + (p1[2] - p0[2]) * t;
    if (radialOffset) {
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);
      x += sinT * radialOffset;
      z += cosT * radialOffset;
    }
    return [x, y, z];
  }

  /**
   * Builds continuous seamless anatomical torso-to-collarbone lofted BufferGeometry
   * with C-infinity smooth sternum shading (zero polygon crease) and welded seam normals.
   */
  function buildAnatomicalTorsoGeometry(scales, isMale, isChild) {
    const THREE = window.THREE;
    const radialSegs = 40;
    const p = getTorsoProfileParams(scales, isMale, isChild);

    const positions = [];
    const uvs = [];
    const indices = [];

    for (let r = 0; r < p.rings.length; r++) {
      const v = r / (p.rings.length - 1);
      for (let s = 0; s <= radialSegs; s++) {
        const u = s / radialSegs;
        const theta = u * Math.PI * 2;
        const pt = evalTorsoRingXYZ(p, r, theta);
        positions.push(pt[0], pt[1], pt[2]);
        uvs.push(u, v);
      }
    }

    const rowStride = radialSegs + 1;
    for (let r = 0; r < p.rings.length - 1; r++) {
      for (let s = 0; s < radialSegs; s++) {
        const a = r * rowStride + s;
        const b = a + 1;
        const c = a + rowStride;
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
    const nAttr = geo.getAttribute('normal');
    for (let r = 0; r < p.rings.length; r++) {
      const i0 = r * rowStride;
      const i1 = r * rowStride + radialSegs;
      const nx = (nAttr.getX(i0) + nAttr.getX(i1)) * 0.5;
      const ny = (nAttr.getY(i0) + nAttr.getY(i1)) * 0.5;
      const nz = (nAttr.getZ(i0) + nAttr.getZ(i1)) * 0.5;
      const nl = Math.hypot(nx, ny, nz) || 1;
      nAttr.setXYZ(i0, nx / nl, ny / nl, nz / nl);
      nAttr.setXYZ(i1, nx / nl, ny / nl, nz / nl);
    }
    nAttr.needsUpdate = true;
    return geo;
  }

  /**
   * Builds an elevated 3D worn garment shell (top, bodice, cropped jacket, open blazer/cardigan/puffer,
   * turtleneck, or high/low-waist bottom pelvis) floating radially off the anatomical torso with
   * true 3D neckline cutouts, open front lapels, puffer quilting baffles, and inward tucked cloth hem lips.
   */
  function buildGarmentTorsoShellGeometry(scales, isMale, isChild, spec) {
    const THREE = window.THREE;
    const p = getTorsoProfileParams(scales, isMale, isChild);
    const sp = spec || {};
    const rMin = typeof sp.rMin === 'number' ? sp.rMin : 3.2;
    const rMax = typeof sp.rMax === 'number' ? sp.rMax : 8.4;
    const rawThick = typeof sp.thickness === 'number' ? sp.thickness : 0.009;
    const thickness = Math.max(rawThick, 0.0112);
    const openFront = typeof sp.openFront === 'number' ? sp.openFront : 0.0;
    const neckCut = sp.neckCut || 'crew';
    const hemFlare = typeof sp.hemFlare === 'number' ? sp.hemFlare : 0.0;
    const isPuffer = Boolean(sp.puffer);
    const vSteps = isPuffer ? 20 : 18;
    const radialSegs = 44;
    const thetaStart = openFront > 0.01 ? openFront : 0;
    const thetaEnd = openFront > 0.01 ? (Math.PI * 2 - openFront) : Math.PI * 2;
    const isClosedLoop = openFront <= 0.01;
    const maxSafeTuck = -(thickness - 0.0040);
    const rawTopPinch = typeof sp.topLipTuck === 'number' ? sp.topLipTuck : -thickness * 0.45;
    const rawBotPinch = typeof sp.botLipTuck === 'number' ? sp.botLipTuck : -thickness * 0.45;
    const topPinch = Math.max(maxSafeTuck, rawTopPinch);
    const botPinch = Math.max(maxSafeTuck, rawBotPinch);

    // Strictly monotonic t rows with tucked inner cloth hems that never reverse triangle winding or sink into torso skin
    const rowsData = [];
    if (sp.hemLip !== false) {
      rowsData.push({ t: 0.0, lip: botPinch, yShift: 0.0024 });
    }
    for (let ri = 0; ri <= vSteps; ri++) {
      rowsData.push({ t: ri / vSteps, lip: 0, yShift: 0 });
    }
    if (sp.hemLip !== false) {
      rowsData.push({ t: 1.0, lip: topPinch, yShift: -0.0024 });
    }

    const positions = [];
    const uvs = [];
    const indices = [];

    for (let ri = 0; ri < rowsData.length; ri++) {
      const vt = rowsData[ri].t;
      const lipShift = rowsData[ri].lip;
      const yBias = rowsData[ri].yShift || 0;
      for (let s = 0; s <= radialSegs; s++) {
        const uFrac = s / radialSegs;
        const theta = thetaStart + uFrac * (thetaEnd - thetaStart);
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const absSin = Math.abs(sinT);

        // Compute smooth neckline contour rTop(theta) using sstep01 curves (zero jagged stairs)
        let rTop = rMax;
        if (neckCut === 'sweetheart') {
          if (cosT > 0.05) {
            const cSmooth = sstep01((cosT - 0.05) / 0.95);
            const bustDome = Math.sin(Math.min(1, absSin / 0.54) * Math.PI) * 0.40 * cSmooth;
            const heartDip = absSin < 0.25 ? sstep01(1 - absSin / 0.25) * 1.05 * cSmooth : 0;
            rTop = Math.max(rMin + 0.5, rMax - 0.55 + bustDome - heartDip);
          } else {
            rTop = Math.max(rMin + 0.5, rMax - 1.28 * sstep01(Math.min(1, (-cosT + 0.08) / 0.88)));
          }
        } else if (neckCut === 'strapless' || neckCut === 'corset') {
          rTop = Math.max(rMin + 0.5, rMax - (cosT < 0 ? 0.46 * sstep01(-cosT) : 0.20 * sstep01(cosT)));
        } else if (neckCut === 'halter') {
          if (cosT > 0.15 && absSin < 0.36) {
            rTop = Math.min(8.82, rMax + sstep01(1 - absSin / 0.36) * sstep01((cosT - 0.15) / 0.85) * 0.92);
          } else {
            rTop = Math.max(rMin + 0.6, rMax - 1.38 * sstep01(Math.min(1, Math.max(0, 1 - cosT * 0.78))));
          }
        } else if (neckCut === 'vneck') {
          if (cosT > 0.25 && absSin < 0.48) {
            const vArch = sstep01(1 - absSin / 0.48) * sstep01((cosT - 0.25) / 0.75);
            rTop = Math.max(rMin + 0.6, rMax - vArch * 2.05);
          }
        } else if (neckCut === 'scoop' || neckCut === 'cowl') {
          if (cosT > 0.15) {
            rTop = Math.max(rMin + 0.6, rMax - sstep01((cosT - 0.15) / 0.85) * 1.42);
          } else if (cosT < -0.32) {
            rTop = Math.max(rMin + 0.6, rMax - sstep01((-cosT - 0.32) / 0.68) * 0.72);
          }
        } else if (neckCut === 'offshoulder') {
          rTop = Math.max(rMin + 0.6, rMax - 0.12);
        }

        const rFloat = rMin + vt * (rTop - rMin);
        const puffBump = isPuffer ? Math.sin(vt * Math.PI * 5) * 0.0085 + 0.006 : 0;
        const flareAmt = hemFlare * Math.pow(1 - vt, 1.4);
        const midCrownRelief = Math.sin(vt * Math.PI) * 0.0022;
        const frontEdgeBoost = openFront > 0.01 && (uFrac < 0.14 || uFrac > 0.86) ? 0.003 : 0;
        const totalOff = thickness + puffBump + flareAmt + midCrownRelief + frontEdgeBoost + lipShift;

        let pt;
        if (neckCut === 'turtleneck' && rFloat > 8.65 && vt > 0.84) {
          const baseNeck = evalTorsoContinuousPoint(p, 8.85, theta, totalOff);
          const neckRise = ((vt - 0.84) / 0.16) * 0.048;
          pt = [baseNeck[0] * 0.94, baseNeck[1] + neckRise, baseNeck[2] * 0.94];
        } else {
          pt = evalTorsoContinuousPoint(p, rFloat, theta, totalOff);
        }

        positions.push(pt[0], pt[1] + yBias, pt[2]);
        uvs.push(theta / (Math.PI * 2), vt);
      }
    }

    const rowStride = radialSegs + 1;
    for (let ri = 0; ri < rowsData.length - 1; ri++) {
      for (let s = 0; s < radialSegs; s++) {
        const a = ri * rowStride + s;
        const b = a + 1;
        const c = a + rowStride;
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
    if (isClosedLoop) {
      const nAttr = geo.getAttribute('normal');
      for (let ri = 0; ri < rowsData.length; ri++) {
        const i0 = ri * rowStride;
        const i1 = ri * rowStride + radialSegs;
        const nx = (nAttr.getX(i0) + nAttr.getX(i1)) * 0.5;
        const ny = (nAttr.getY(i0) + nAttr.getY(i1)) * 0.5;
        const nz = (nAttr.getZ(i0) + nAttr.getZ(i1)) * 0.5;
        const nl = Math.hypot(nx, ny, nz) || 1;
        nAttr.setXYZ(i0, nx / nl, ny / nl, nz / nl);
        nAttr.setXYZ(i1, nx / nl, ny / nl, nz / nl);
      }
      nAttr.needsUpdate = true;
    }
    return geo;
  }

  /**
   * Builds a pleated billowing couture ballgown, casual skirt, or slit midi/maxi shell.
   */
  function buildPleatedSkirtGeometry(waistW, hipW, lengthY, topY, numPleats, slitDepth) {
    const THREE = window.THREE;
    const rings = 16;
    const segs = 40;
    const positions = [];
    const uvs = [];
    const indices = [];
    const hasSlit = typeof slitDepth === 'number' && slitDepth > 0.05;

    for (let r = 0; r <= rings; r++) {
      const vt = r / rings; // 0 = waist, 1 = hem
      const y = topY - vt * lengthY;
      const hipEase = vt < 0.25 ? sstep01(vt / 0.25) * 0.34 : Math.pow(vt, 0.78);
      const baseR = waistW + (hipW - waistW) * Math.max(hipEase, Math.pow(vt, 0.78)) + 0.012 * sstep01(vt / 0.16) * (1 - vt);
      const backTrain = vt * 0.085;

      for (let s = 0; s <= segs; s++) {
        const ut = s / segs;
        const theta = ut * Math.PI * 2;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const pleat = Math.sin(theta * (numPleats || 14)) * 0.022 * vt;
        const rad = baseR + pleat;
        const x = sinT * rad * 1.03;
        const z = cosT * rad * 0.94 - Math.max(0, -cosT) * backTrain;
        positions.push(x, y, z);
        uvs.push(ut * 2, 1 - vt);
      }
    }

    const stride = segs + 1;
    for (let r = 0; r < rings; r++) {
      const vtMid = (r + 0.5) / rings;
      for (let s = 0; s < segs; s++) {
        if (hasSlit && vtMid > 1.0 - slitDepth) {
          const thetaMid = ((s + 0.5) / segs) * Math.PI * 2;
          // Carve crisp thigh slit on front-left side (theta ~ 0.44 rad)
          if (Math.abs(thetaMid - 0.44) < 0.21) continue;
        }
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
   * Closed anatomical pelvis/crotch inseam saddle closing the bottom of pelvis shorts/pants
   * so camera angles from above or below never see hollow garment interiors.
   */
  function buildPelvisCrotchBridgeGeometry(scales, hipScale, thighR, isMale, isChild) {
    const THREE = window.THREE;
    const p = getTorsoProfileParams(scales, isMale, isChild);
    const hipX = 0.082 * (0.62 + hipScale * 0.38);
    const halfW = hipX + thighR * 0.56;
    const xSegs = 12;
    const zSegs = 12;
    const pos = [];
    const uvs = [];
    const idx = [];
    const r0 = p.rings[0];
    const rzBase = (r0 ? r0[2] : 0.092) + 0.010;

    for (let xi = 0; xi <= xSegs; xi++) {
      const u = xi / xSegs;
      const xNorm = u * 2 - 1; // -1 .. +1
      const x = xNorm * halfW;
      // Gently rise toward outer hip sockets while cradling center inseam at y = -0.046
      const centerDip = Math.max(0, 1 - Math.abs(xNorm) * 1.15);
      const yBase = -0.022 - centerDip * 0.026;
      const zSpan = rzBase * (0.58 + 0.42 * (1 - xNorm * xNorm * 0.65));
      for (let zi = 0; zi <= zSegs; zi++) {
        const v = zi / zSegs;
        const zNorm = v * 2 - 1; // -1 back .. +1 front
        const z = zNorm * zSpan - 0.004;
        const cup = (1 - zNorm * zNorm) * centerDip * 0.006;
        pos.push(x, yBase - cup, z);
        uvs.push(u, v);
      }
    }
    const stride = zSegs + 1;
    for (let xi = 0; xi < xSegs; xi++) {
      for (let zi = 0; zi < zSegs; zi++) {
        const a = xi * stride + zi;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        // Outward downward-facing winding ((c-a) cross (b-a) = +X cross +Z = -Y outward)
        idx.push(a, c, b);
        idx.push(b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }

  /**
   * Body-contoured waist/hip belt/sash/obi strip hugging the exact anatomical torso curve.
   */
  function buildContouredBeltGeometry(scales, isMale, isChild, rCenter, radialOut, halfHeight) {
    const THREE = window.THREE;
    const p = getTorsoProfileParams(scales, isMale, isChild);
    const radSegs = 40;
    const rStep = Math.min(0.32, Math.max(0.055, halfHeight * 5.2));
    const rows = [
      { r: Math.max(0.1, rCenter - rStep), off: radialOut - 0.0012 },
      { r: Math.max(0.1, rCenter - rStep * 0.45), off: radialOut },
      { r: Math.min(8.6, rCenter + rStep * 0.45), off: radialOut },
      { r: Math.min(8.6, rCenter + rStep), off: radialOut - 0.0012 },
    ];
    const pos = [];
    const uvs = [];
    const idx = [];
    for (let ri = 0; ri < rows.length; ri++) {
      const vt = ri / (rows.length - 1);
      for (let s = 0; s <= radSegs; s++) {
        const u = s / radSegs;
        const theta = u * Math.PI * 2;
        const pt = evalTorsoContinuousPoint(p, rows[ri].r, theta, rows[ri].off);
        pos.push(pt[0], pt[1], pt[2]);
        uvs.push(u, vt);
      }
    }
    const stride = radSegs + 1;
    for (let ri = 0; ri < rows.length - 1; ri++) {
      for (let s = 0; s < radSegs; s++) {
        const a = ri * stride + s;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        idx.push(a, b, c);
        idx.push(b, d, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const nAttr = geo.getAttribute('normal');
    for (let ri = 0; ri < rows.length; ri++) {
      const i0 = ri * stride;
      const i1 = ri * stride + radSegs;
      const nx = (nAttr.getX(i0) + nAttr.getX(i1)) * 0.5;
      const ny = (nAttr.getY(i0) + nAttr.getY(i1)) * 0.5;
      const nz = (nAttr.getZ(i0) + nAttr.getZ(i1)) * 0.5;
      const nl = Math.hypot(nx, ny, nz) || 1;
      nAttr.setXYZ(i0, nx / nl, ny / nl, nz / nl);
      nAttr.setXYZ(i1, nx / nl, ny / nl, nz / nl);
    }
    nAttr.needsUpdate = true;
    return geo;
  }

  /**
   * Calf-contoured boot shaft geometry hugging ankle & calf with folded collar lip.
   */
  function buildBootShaftGeometry(side, thighR, shinLen, calfScale, style) {
    const THREE = window.THREE;
    const radSegs = 22;
    const cSc = typeof calfScale === 'number' ? calfScale : 0.96;
    const isAnkle = style === 'ankle';
    const isThigh = style === 'thigh';
    const cMid = 0.72 + cSc * 0.28;
    const rings = isAnkle
      ? [
          [-shinLen + 0.016, thighR * 0.52, thighR * 0.54, 0.0],
          [-shinLen * 0.76, thighR * 0.54, thighR * 0.56, -0.001],
          [-shinLen * 0.58, thighR * 0.62 * cMid, thighR * 0.64 * cMid, -0.003],
          [-shinLen * 0.60, thighR * 0.50 * cMid, thighR * 0.52 * cMid, -0.003],
        ]
      : [
          [-shinLen + 0.016, thighR * 0.52, thighR * 0.54, 0.0],
          [-shinLen * 0.74, thighR * 0.56 * cMid, thighR * 0.58 * cMid, -0.002],
          [-shinLen * 0.42, thighR * 0.76 * cMid, thighR * 0.78 * cMid, -0.007],
          [-shinLen * (isThigh ? 0.02 : 0.16), thighR * (isThigh ? 0.72 : 0.69 * cMid), thighR * (isThigh ? 0.73 : 0.70 * cMid), isThigh ? 0.002 : -0.001],
          [-shinLen * (isThigh ? 0.04 : 0.18), thighR * (isThigh ? 0.60 : 0.57 * cMid), thighR * (isThigh ? 0.61 : 0.58 * cMid), isThigh ? 0.002 : -0.001],
        ];
    const pos = [];
    const uvs = [];
    const idx = [];
    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r];
      const v = r / (rings.length - 1);
      for (let s = 0; s <= radSegs; s++) {
        const rawU = s / radSegs;
        const uTex = side > 0 ? rawU : 1.0 - rawU;
        const th = rawU * Math.PI * 2;
        pos.push(Math.sin(th) * ring[1], ring[0], Math.cos(th) * ring[2] + ring[3]);
        uvs.push(uTex, v);
      }
    }
    const stride = radSegs + 1;
    for (let r = 0; r < rings.length - 1; r++) {
      for (let s = 0; s < radSegs; s++) {
        const a = r * stride + s;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        idx.push(a, b, c);
        idx.push(b, d, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }

  /**
   * Elevated 3D outer thigh trouser/shorts shell worn over bare thigh skin with folded cloth hem cuff.
   */
  function buildTrouserThighShellGeometry(side, thighR, thighLen, style, muscScale) {
    const THREE = window.THREE;
    const radSegs = 24;
    const mSc = typeof muscScale === 'number' ? muscScale : 1.0;
    const mExtra = Math.max(0, mSc - 1.0) * 0.005;
    const isShort = style === 'shorts';
    const isBermuda = style === 'bermuda';
    const isWide = style === 'wide' || style === 'cargo';
    const isSkinny = style === 'skinny';
    const addTop = (isWide ? 0.019 : isSkinny ? 0.0095 : 0.0125) + mExtra;
    const addKnee = (isWide ? 0.025 : isSkinny ? 0.0085 : style === 'flare' ? 0.0105 : 0.0135) + mExtra;

    const rings = isShort
      ? [
          [-thighLen * 0.40 + 0.012, thighR * 0.90, thighR * 0.88, 0.002],
          [-thighLen * 0.42, thighR * 0.98 + addTop * 0.90, thighR * 0.94 + addTop * 0.90, 0.002],
          [-thighLen * 0.27, thighR * 1.02 + addTop * 0.85, thighR * 0.97 + addTop * 0.85, 0.002],
          [-thighLen * 0.12, thighR * 1.04 + addTop * 0.72, thighR * 0.99 + addTop * 0.72, 0.0],
          [0.038, thighR * 0.98 + addTop * 0.45, thighR * 0.95 + addTop * 0.45, -0.002],
        ]
      : isBermuda
        ? [
            [-thighLen * 0.90 + 0.014, thighR * 0.68, thighR * 0.67, 0.004],
            [-thighLen * 0.92, thighR * 0.75 + addKnee, thighR * 0.73 + addKnee, 0.004],
            [-thighLen * 0.64, thighR * 0.87 + addTop, thighR * 0.84 + addTop, 0.005],
            [-thighLen * 0.34, thighR * 0.99 + addTop * 0.90, thighR * 0.95 + addTop * 0.90, 0.002],
            [-thighLen * 0.12, thighR * 1.04 + addTop * 0.72, thighR * 0.99 + addTop * 0.72, 0.0],
            [0.038, thighR * 0.98 + addTop * 0.45, thighR * 0.95 + addTop * 0.45, -0.002],
          ]
        : [
            [-thighLen - 0.022, thighR * 0.63 + addKnee, thighR * 0.62 + addKnee, 0.002],
            [-thighLen * 0.74, thighR * 0.76 + (addTop + addKnee) * 0.55, thighR * 0.74 + (addTop + addKnee) * 0.55, 0.005],
            [-thighLen * 0.42, thighR * 0.95 + addTop * 0.90, thighR * 0.92 + addTop * 0.90, 0.004],
            [-thighLen * 0.14, thighR * 1.04 + addTop * 0.72, thighR * 0.99 + addTop * 0.72, 0.0],
            [0.038, thighR * 0.98 + addTop * 0.45, thighR * 0.95 + addTop * 0.45, -0.002],
          ];

    const pos = [];
    const uvs = [];
    const idx = [];
    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r];
      const v = r / (rings.length - 1);
      const isTopJoin = r >= rings.length - 2;
      for (let s = 0; s <= radSegs; s++) {
        const rawU = s / radSegs;
        const uTex = side > 0 ? rawU : 1.0 - rawU;
        const th = rawU * Math.PI * 2;
        const sinT = Math.sin(th);
        const medial = Math.max(0, -sinT * side);
        const xInseamShift = isTopJoin ? (-side * thighR * 0.12 * medial) : 0;
        pos.push(sinT * ring[1] + xInseamShift, ring[0], Math.cos(th) * ring[2] + ring[3]);
        uvs.push(uTex, v);
      }
    }
    const stride = radSegs + 1;
    for (let r = 0; r < rings.length - 1; r++) {
      for (let s = 0; s < radSegs; s++) {
        const a = r * stride + s;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        idx.push(a, b, c);
        idx.push(b, d, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }

  /**
   * Elevated 3D outer lower-leg trouser / flare / wide / cargo / leg-warmer shell over shin skin.
   */
  function buildTrouserShinShellGeometry(side, thighR, shinLen, style, calfScale, muscScale) {
    const THREE = window.THREE;
    const radSegs = 24;
    const cSc = typeof calfScale === 'number' ? calfScale : 0.96;
    const mSc = Math.max(1.0, typeof muscScale === 'number' ? muscScale : 1.0);
    const isLegWarmer = style === 'legwarmer';
    let rings;

    if (isLegWarmer) {
      rings = [
        [-shinLen + 0.036, thighR * 0.44, thighR * 0.45, 0.002],
        [-shinLen + 0.022, thighR * 0.58, thighR * 0.59, 0.002],
        [-shinLen * 0.84, thighR * 0.64, thighR * 0.65, 0.0],
        [-shinLen * 0.72, thighR * 0.70, thighR * 0.71, -0.002],
        [-shinLen * 0.60, thighR * 0.69 * mSc, thighR * 0.70 * mSc, -0.003],
        [-shinLen * 0.48, thighR * 0.72 * (0.72 + cSc * 0.28) * mSc, thighR * 0.73 * (0.72 + cSc * 0.28) * mSc, -0.004],
      ];
    } else if (style === 'flare') {
      rings = [
        [-shinLen + 0.036, thighR * 0.88, thighR * 0.88, 0.0],
        [-shinLen + 0.022, thighR * 1.18, thighR * 1.18, 0.0],
        [-shinLen * 0.65, thighR * 0.96, thighR * 0.96, 0.0],
        [-shinLen * 0.28, thighR * 0.74 * (0.68 + cSc * 0.32) * mSc, thighR * 0.75 * (0.68 + cSc * 0.32) * mSc, -0.002],
        [-shinLen * 0.04, thighR * 0.68, thighR * 0.69, 0.002],
        [0.036, thighR * 0.68, thighR * 0.69, 0.001],
      ];
    } else if (style === 'wide' || style === 'cargo') {
      const anklePinch = style === 'cargo' ? 0.92 : 1.24;
      rings = [
        [-shinLen + 0.038, thighR * (anklePinch * 0.78), thighR * (anklePinch * 0.78), 0.0],
        [-shinLen + 0.024, thighR * anklePinch, thighR * anklePinch, 0.0],
        [-shinLen * 0.68, thighR * 1.18, thighR * 1.18, 0.0],
        [-shinLen * 0.34, thighR * 1.09 * Math.max(1.0, mSc * 0.94), thighR * 1.09 * Math.max(1.0, mSc * 0.94), 0.0],
        [-shinLen * 0.04, thighR * 0.96, thighR * 0.96, 0.0],
        [0.036, thighR * 0.90, thighR * 0.90, 0.0],
      ];
    } else if (style === 'skinny') {
      rings = [
        [-shinLen + 0.036, thighR * 0.41, thighR * 0.43, 0.0],
        [-shinLen + 0.028, thighR * 0.48, thighR * 0.50, 0.0],
        [-shinLen * 0.72, thighR * 0.55 * (0.75 + cSc * 0.25) * mSc, thighR * 0.57 * (0.75 + cSc * 0.25) * mSc, -0.003],
        [-shinLen * 0.39, thighR * 0.76 * (0.62 + cSc * 0.38) * mSc, thighR * 0.79 * (0.62 + cSc * 0.38) * mSc, -0.008],
        [-shinLen * 0.08, thighR * 0.67, thighR * 0.69, 0.003],
        [0.036, thighR * 0.66, thighR * 0.67, 0.002],
      ];
    } else {
      // tailored straight trouser leg with folded inward ankle cuff
      rings = [
        [-shinLen + 0.038, thighR * 0.60, thighR * 0.60, 0.0],
        [-shinLen + 0.024, thighR * 0.76, thighR * 0.76, 0.0],
        [-shinLen * 0.66, thighR * 0.79, thighR * 0.79, -0.002],
        [-shinLen * 0.34, thighR * 0.83 * (0.72 + cSc * 0.28) * mSc, thighR * 0.84 * (0.72 + cSc * 0.28) * mSc, -0.004],
        [-shinLen * 0.04, thighR * 0.75, thighR * 0.75, 0.002],
        [0.036, thighR * 0.73, thighR * 0.73, 0.002],
      ];
    }

    const pos = [];
    const uvs = [];
    const idx = [];
    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r];
      const v = r / (rings.length - 1);
      for (let s = 0; s <= radSegs; s++) {
        const rawU = s / radSegs;
        const uTex = side > 0 ? rawU : 1.0 - rawU;
        const th = rawU * Math.PI * 2;
        pos.push(Math.sin(th) * ring[1], ring[0], Math.cos(th) * ring[2] + ring[3]);
        uvs.push(uTex, v);
      }
    }
    const stride = radSegs + 1;
    for (let r = 0; r < rings.length - 1; r++) {
      for (let s = 0; s < radSegs; s++) {
        const a = r * stride + s;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        idx.push(a, b, c);
        idx.push(b, d, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }

  /**
   * Seamless continuous lofted arm with sculpted deltoid shoulder cap, bicep/tricep swell,
   * antecubital elbow crease / olecranon contour, brachioradialis forearm, wrist bone & welded seam normals.
   */
  function buildArmSegmentGeometries(side, armR, muscScale, armLenScale, armDef) {
    const THREE = window.THREE;
    const segs = 20;
    const armLen = typeof armLenScale === 'number' ? armLenScale : 1.0;
    const aDef = typeof armDef === 'number' ? armDef : 0.56;
    const muscCap = 0.98 + ((typeof muscScale === 'number' ? muscScale : 1.0) - 1.0) * 0.22;
    const muscSwell = 1.0 + ((typeof muscScale === 'number' ? muscScale : 1.0) - 1.0) * 0.16;
    const elbX = side * 0.036;
    const elbY = -0.254 * armLen;
    const elbZ = 0.006;

    function buildMeshFromRings(rings, sculptElbowIdx, sculptWristIdx, vOffset, vSpan) {
      const positions = [];
      const uvs = [];
      const indices = [];
      for (let r = 0; r < rings.length; r++) {
        const ring = rings[r];
        for (let s = 0; s <= segs; s++) {
          const u = s / segs;
          const theta = u * Math.PI * 2;
          const sinT = Math.sin(theta);
          const cosT = Math.cos(theta);
          let zSculpt = 0;
          let xSculpt = 0;
          if (r === sculptElbowIdx) {
            if (cosT > 0.35) zSculpt -= ((cosT - 0.35) / 0.65) * armR * (0.04 + aDef * 0.04);
            else if (cosT < -0.55) zSculpt -= ((-cosT - 0.55) / 0.45) * armR * (0.05 + aDef * 0.05);
          }
          if (r === sculptWristIdx && sinT * side > 0.4 && cosT < 0.2) {
            xSculpt += side * armR * (0.035 + aDef * 0.035);
          }
          positions.push(ring[0] + sinT * ring[3] + xSculpt, ring[1], ring[2] + cosT * ring[4] + zSculpt);
          uvs.push(u, vOffset + (r / Math.max(1, rings.length - 1)) * vSpan);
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
      const nAttr = geo.getAttribute('normal');
      for (let r = 0; r < rings.length; r++) {
        const i0 = r * stride;
        const i1 = r * stride + segs;
        const nx = (nAttr.getX(i0) + nAttr.getX(i1)) * 0.5;
        const ny = (nAttr.getY(i0) + nAttr.getY(i1)) * 0.5;
        const nz = (nAttr.getZ(i0) + nAttr.getZ(i1)) * 0.5;
        const nl = Math.hypot(nx, ny, nz) || 1;
        nAttr.setXYZ(i0, nx / nl, ny / nl, nz / nl);
        nAttr.setXYZ(i1, nx / nl, ny / nl, nz / nl);
      }
      nAttr.needsUpdate = true;
      return geo;
    }

    const upperRings = [
      [-side * 0.028, 0.022, 0.0, armR * 0.96, armR * 0.92],
      [side * 0.011, -0.028 * armLen, -0.001, armR * 1.05 * muscCap, armR * 0.98 * muscCap],
      [side * 0.018, -0.095 * armLen, -0.003, armR * 0.93 * muscSwell, armR * 0.92 * muscSwell],
      [side * 0.026, -0.168 * armLen, -0.003, armR * 0.85 * muscSwell, armR * 0.85 * muscSwell],
      [side * 0.033, -0.226 * armLen, 0.003, armR * 0.75, armR * 0.74],
      [elbX, elbY, elbZ, armR * 0.76, armR * 0.74],
      [elbX, elbY - 0.020 * armLen, elbZ, armR * 0.58, armR * 0.56],
    ];
    const forearmRings = [
      [0, 0.022 * armLen, 0, armR * 0.58, armR * 0.56],
      [0, 0, 0, armR * 0.76, armR * 0.74],
      [side * 0.041 - elbX, -0.320 * armLen - elbY, 0.017 - elbZ, armR * 0.75 * muscSwell, armR * 0.72 * muscSwell],
      [side * 0.045 - elbX, -0.395 * armLen - elbY, 0.030 - elbZ, armR * 0.62, armR * 0.55],
      [side * 0.047 - elbX, -0.468 * armLen - elbY, 0.042 - elbZ, armR * 0.54, armR * 0.40],
      [side * 0.047 - elbX, -0.486 * armLen - elbY, 0.044 - elbZ, armR * 0.46, armR * 0.35],
    ];

    return {
      upperGeo: buildMeshFromRings(upperRings, 5, -1, 0, 0.55),
      forearmGeo: buildMeshFromRings(forearmRings, 1, 4, 0.52, 0.48),
    };
  }

  /**
   * Sculpted anatomical palm BufferGeometry with metacarpal flare, concave inner palm hollow,
   * dorsal knuckle ridge bumps, and consistent UV orientation (u=0.25 dorsal, u=0.75 palm).
   */
  function buildAnatomicalPalmGeometry(side, armR) {
    const THREE = window.THREE;
    const segs = 16;
    const rings = [
      [0.008, armR * 0.42, armR * 0.34],
      [-0.012, armR * 0.43, armR * 0.50],
      [-0.034, armR * 0.41, armR * 0.60],
      [-0.052, armR * 0.37, armR * 0.62],
      [-0.059, armR * 0.24, armR * 0.46],
    ];
    const positions = [];
    const uvs = [];
    const indices = [];

    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r];
      const y = ring[0];
      const rx = ring[1];
      const rz = ring[2];
      const v = r / (rings.length - 1);
      for (let s = 0; s <= segs; s++) {
        const u = s / segs;
        const theta = u * Math.PI * 2;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        // Inner palm concavity (-side * X) & dorsal knuckle bumps (+side * X) on metacarpal ridge
        const isInnerPalm = sinT * side < -0.15;
        const isDorsal = sinT * side > 0.25;
        let xMod = sinT * rx;
        if (isInnerPalm && (r === 1 || r === 2)) {
          xMod += side * armR * 0.075 * Math.abs(sinT);
        } else if (isDorsal && r === 3) {
          xMod += side * armR * 0.042 * (0.65 + 0.35 * Math.cos(cosT * Math.PI * 3));
        }
        positions.push(xMod, y, cosT * rz);
        const uvU = side > 0 ? u : (u + 0.5) % 1.0;
        uvs.push(uvU, 1 - v);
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

  function buildSculptedThighGeometry(side, thighR, thighLen, legDef, muscScale) {
    const THREE = window.THREE;
    const radSegs = 24;
    const lDef = typeof legDef === 'number' ? legDef : 0.56;
    const mSc = typeof muscScale === 'number' ? muscScale : 1.0;
    const rings = [
      [-thighLen - 0.025, thighR * 0.56, thighR * 0.55, 0.002],
      [-thighLen * 0.88, thighR * 0.63, thighR * 0.62, 0.004],
      [-thighLen * 0.72, thighR * 0.72, thighR * 0.70, 0.005],
      [-thighLen * 0.56, thighR * 0.83, thighR * 0.80, 0.005],
      [-thighLen * 0.40, thighR * 0.92, thighR * 0.88, 0.004],
      [-thighLen * 0.24, thighR * 1.00, thighR * 0.95, 0.002],
      [-thighLen * 0.12, thighR * 1.04, thighR * 0.98, 0.0],
      [-thighLen * 0.03, thighR * 1.01, thighR * 0.95, -0.002],
      [0.026, thighR * 0.96, thighR * 0.92, -0.002],
    ];
    const pos = [];
    const uvs = [];
    const idx = [];
    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r];
      const y = ring[0];
      const rx = ring[1];
      const rz = ring[2];
      const zOff = ring[3];
      const v = r / (rings.length - 1);
      for (let s = 0; s <= radSegs; s++) {
        const rawU = s / radSegs;
        const uTex = side > 0 ? rawU : 1.0 - rawU;
        const th = rawU * Math.PI * 2;
        const sinT = Math.sin(th);
        const cosT = Math.cos(th);
        const lat = sinT * side; // +1 outer lateral, -1 inner medial
        const quadFront = cosT > 0.25 ? Math.pow((cosT - 0.25) / 0.75, 1.4) : 0;
        const quadBulb = quadFront * Math.sin(v * Math.PI) * (0.0022 + lDef * 0.0024) * mSc;
        const vmoBulb = (r >= 1 && r <= 3 && cosT > 0.1 && lat < -0.15)
          ? Math.abs(lat) * cosT * (0.0020 + lDef * 0.0022) * mSc
          : 0;
        const itFlat = (lat > 0.75 && r >= 2 && r <= 6) ? -(lat - 0.75) * (0.0018 + lDef * 0.0015) : 0;
        const hamCurve = (cosT < -0.35 && r >= 2 && r <= 8) ? Math.abs(cosT + 0.35) * (r >= 7 ? 0.0044 : 0.0028) : 0;

        pos.push(
          sinT * (rx + itFlat) + side * (r <= 1 ? 0.001 : 0.0),
          y,
          cosT * rz + zOff + quadBulb + vmoBulb - hamCurve
        );
        uvs.push(uTex, v);
      }
    }
    const stride = radSegs + 1;
    for (let r = 0; r < rings.length - 1; r++) {
      for (let s = 0; s < radSegs; s++) {
        const a = r * stride + s;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        idx.push(a, b, c);
        idx.push(b, d, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const nAttr = geo.getAttribute('normal');
    for (let r = 0; r < rings.length; r++) {
      const i0 = r * stride;
      const i1 = r * stride + radSegs;
      const nx = (nAttr.getX(i0) + nAttr.getX(i1)) * 0.5;
      const ny = (nAttr.getY(i0) + nAttr.getY(i1)) * 0.5;
      const nz = (nAttr.getZ(i0) + nAttr.getZ(i1)) * 0.5;
      const nl = Math.hypot(nx, ny, nz) || 1;
      nAttr.setXYZ(i0, nx / nl, ny / nl, nz / nl);
      nAttr.setXYZ(i1, nx / nl, ny / nl, nz / nl);
    }
    nAttr.needsUpdate = true;
    return geo;
  }

  function buildSculptedShinGeometry(side, thighR, shinLen, flareStyle, calfScale, legDef, muscScale) {
    const THREE = window.THREE;
    const radSegs = 28;
    const cSc = typeof calfScale === 'number' ? calfScale : 0.96;
    const lDef = typeof legDef === 'number' ? legDef : 0.56;
    const mSc = typeof muscScale === 'number' ? muscScale : 1.0;
    const isPant = flareStyle === 'flare' || flareStyle === 'wide';

    let rings;
    if (flareStyle === 'flare') {
      rings = [
        [-shinLen + 0.025, thighR * 1.15, thighR * 1.15, 0.0],
        [-shinLen * 0.65, thighR * 0.92, thighR * 0.92, 0.0],
        [-shinLen * 0.28, thighR * 0.64 * (0.65 + cSc * 0.35), thighR * 0.64 * (0.65 + cSc * 0.35), 0.0],
        [-shinLen * 0.04, thighR * 0.58, thighR * 0.58, 0.0],
        [0.032, thighR * 0.58, thighR * 0.58, 0.0],
      ];
    } else if (flareStyle === 'wide') {
      rings = [
        [-shinLen + 0.025, thighR * 1.24, thighR * 1.24, 0.0],
        [-shinLen * 0.68, thighR * 1.16, thighR * 1.16, 0.0],
        [-shinLen * 0.34, thighR * 1.05, thighR * 1.05, 0.0],
        [-shinLen * 0.04, thighR * 0.92, thighR * 0.92, 0.0],
        [0.032, thighR * 0.86, thighR * 0.86, 0.0],
      ];
    } else {
      const cBulge = 0.62 + (cSc - 0.96) * 0.52;
      rings = [
        [-shinLen + 0.014, thighR * 0.37, thighR * 0.39, 0.0],
        [-shinLen + 0.046, thighR * 0.40, thighR * 0.42, -0.001],
        [-shinLen * 0.78, thighR * (0.43 * (0.75 + cSc * 0.25)), thighR * (0.45 * (0.75 + cSc * 0.25)), -0.003],
        [-shinLen * 0.58, thighR * (0.55 * (0.55 + cSc * 0.45)), thighR * (0.58 * (0.55 + cSc * 0.45)), -0.006],
        [-shinLen * 0.39, thighR * (0.68 * cBulge * mSc), thighR * (0.72 * cBulge * mSc), -0.009],
        [-shinLen * 0.25, thighR * (0.66 * (0.62 + cSc * 0.38)), thighR * (0.70 * (0.62 + cSc * 0.38)), -0.007],
        [-shinLen * 0.11, thighR * 0.57, thighR * 0.58, 0.001],
        [-shinLen * 0.02, thighR * 0.57, thighR * 0.59, 0.004],
        [0.014, thighR * 0.57, thighR * 0.60, 0.005],
        [0.032, thighR * 0.55, thighR * 0.56, 0.002],
      ];
    }

    const pos = [];
    const uvs = [];
    const idx = [];
    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r];
      const y = ring[0];
      const rx = ring[1];
      const rz = ring[2];
      const zOff = ring[3];
      const v = r / (rings.length - 1);
      for (let s = 0; s <= radSegs; s++) {
        const rawU = s / radSegs;
        const uTex = side > 0 ? rawU : 1.0 - rawU;
        const th = rawU * Math.PI * 2;
        const sinT = Math.sin(th);
        const cosT = Math.cos(th);
        const lat = sinT * side; // +1 outer lateral, -1 inner medial

        let dx = 0;
        let dz = 0;
        if (!isPant) {
          // Smooth C1 anatomical leg contours (zero vertical highlight creases)
          if (r >= 7 && r <= 8) {
            const kneeW = sstep01((cosT - 0.28) / 0.72);
            dz += kneeW * (r === 8 ? 0.0016 : 0.0010);
          }
          if (r === 8) {
            const fossaW = sstep01((-cosT - 0.38) / 0.62);
            dz += fossaW * 0.0016;
          }
          if (r >= 3 && r <= 5) {
            const backW = sstep01((-cosT - 0.06) / 0.94);
            const medGain = (r <= 4) ? sstep01((-lat - 0.10) / 0.85) * 0.0018 * cSc * mSc : 0;
            const latGain = (r >= 4) ? sstep01((lat - 0.10) / 0.85) * 0.0015 * cSc * mSc : 0;
            const centerCleft = (r === 4) ? -sstep01(1 - Math.abs(sinT) / 0.26) * (0.0007 + lDef * 0.0007) : 0;
            dz -= backW * (0.0020 * cSc + medGain + latGain + centerCleft);
            dx += backW * (medGain - latGain) * side * 0.32;
          }
          if (r >= 2 && r <= 6) {
            const shinW = sstep01((cosT - 0.60) / 0.40);
            dz += shinW * (0.0008 + lDef * 0.0008);
          }
          if (r >= 1 && r <= 2) {
            const achillesW = sstep01((-cosT - 0.56) / 0.44);
            dz -= achillesW * (0.0011 + lDef * 0.0010);
          }
          if (r === 0) {
            dx += sstep01((lat - 0.55) / 0.45) * side * 0.0014;
          } else if (r === 1) {
            dx -= sstep01((-lat - 0.55) / 0.45) * side * 0.0014;
          }
        }

        pos.push(sinT * rx + dx, y, cosT * rz + zOff + dz);
        uvs.push(uTex, v);
      }
    }
    const stride = radSegs + 1;
    for (let r = 0; r < rings.length - 1; r++) {
      for (let s = 0; s < radSegs; s++) {
        const a = r * stride + s;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        idx.push(a, b, c);
        idx.push(b, d, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const nAttr = geo.getAttribute('normal');
    for (let r = 0; r < rings.length; r++) {
      const i0 = r * stride;
      const i1 = r * stride + radSegs;
      const nx = (nAttr.getX(i0) + nAttr.getX(i1)) * 0.5;
      const ny = (nAttr.getY(i0) + nAttr.getY(i1)) * 0.5;
      const nz = (nAttr.getZ(i0) + nAttr.getZ(i1)) * 0.5;
      const nl = Math.hypot(nx, ny, nz) || 1;
      nAttr.setXYZ(i0, nx / nl, ny / nl, nz / nl);
      nAttr.setXYZ(i1, nx / nl, ny / nl, nz / nl);
    }
    nAttr.needsUpdate = true;
    return geo;
  }

  /**
   * Smooth anatomical lofted 3D foot or Sims 4-style sculpted shoe upper.
   * Bottom rests cleanly at -heelLift (world y = 0) regardless of heel/platform/sole height!
   */
  function buildSculptedFootGeometry(side, footStyle, heelLift) {
    const THREE = window.THREE;
    const radSegs = 22;
    const sgn = side === -1 ? -1 : 1;
    const style = footStyle === true ? 'barefoot' : footStyle === false ? 'heel' : (footStyle || 'flat');
    const hl = typeof heelLift === 'number' ? heelLift : (style === 'heel' || style === 'sandalFootbed' ? 0.048 : style === 'platform' ? 0.056 : style === 'barefoot' ? 0.0 : 0.018);

    // [zCenter, yMid, rxWidth, ryHeight, flatBottomY, xCenterOff]
    let sections;
    if (style === 'barefoot') {
      sections = [
        [-0.032, 0.018, 0.008, 0.012, 0.004, 0.0],
        [-0.018, 0.020, 0.023, 0.020, 0.0, 0.0],
        [0.002, 0.022, 0.025, 0.022, 0.0015, -sgn * 0.001],
        [0.028, 0.019, 0.024, 0.016, 0.0045, -sgn * 0.0015],
        [0.058, 0.013, 0.027, 0.012, 0.0005, 0.0],
        [0.084, 0.009, 0.026, 0.009, 0.0, 0.0],
        [0.098, 0.007, 0.019, 0.007, 0.0005, -sgn * 0.001],
      ];
    } else if (style === 'sandalFootbed') {
      const fDrop = Math.max(0.006, hl - 0.010);
      sections = [
        [-0.030, 0.024, 0.009, 0.012, 0.006, 0.0],
        [-0.016, 0.024, 0.023, 0.020, 0.004, 0.0],
        [0.004, 0.020, 0.024, 0.020, -fDrop * 0.10, -sgn * 0.001],
        [0.032, 0.008 - fDrop * 0.38, 0.023, 0.015, -fDrop * 0.42, -sgn * 0.001],
        [0.064, -fDrop + 0.012, 0.026, 0.011, -fDrop, 0.0],
        [0.088, -fDrop + 0.009, 0.025, 0.009, -fDrop, 0.0],
        [0.100, -fDrop + 0.007, 0.018, 0.007, -fDrop + 0.001, -sgn * 0.001],
      ];
    } else if (style === 'heel') {
      const toeY = -hl;
      sections = [
        [-0.033, 0.034, 0.009, 0.017, 0.006, 0.0],
        [-0.016, 0.032, 0.025, 0.026, 0.002, 0.0],
        [0.006, 0.025, 0.026, 0.021, toeY * 0.16, 0.0],
        [0.038, 0.006 + toeY * 0.52, 0.025, 0.015, toeY * 0.56, 0.0],
        [0.074, toeY + 0.014, 0.027, 0.013, toeY, 0.0],
        [0.104, toeY + 0.010, 0.019, 0.009, toeY, 0.0],
        [0.122, toeY + 0.006, 0.007, 0.005, toeY + 0.001, 0.0],
      ];
    } else if (style === 'platform') {
      const toeY = -hl + 0.018; // sits cleanly atop contoured 18mm platform sole extending down to -hl
      sections = [
        [-0.033, 0.034, 0.010, 0.017, 0.006, 0.0],
        [-0.016, 0.032, 0.026, 0.026, 0.003, 0.0],
        [0.008, 0.026, 0.026, 0.021, toeY * 0.15, 0.0],
        [0.040, 0.008 + toeY * 0.55, 0.026, 0.016, toeY * 0.58, 0.0],
        [0.074, toeY + 0.014, 0.028, 0.013, toeY, 0.0],
        [0.104, toeY + 0.010, 0.022, 0.010, toeY, 0.0],
        [0.118, toeY + 0.007, 0.010, 0.006, toeY + 0.001, 0.0],
      ];
    } else if (style === 'sneaker') {
      const sOff = -hl + 0.010;
      sections = [
        [-0.038, 0.022 + sOff * 0.4, 0.011, 0.018, -hl + 0.006, 0.0],
        [-0.022, 0.022 + sOff * 0.5, 0.030, 0.027, -hl + 0.004, 0.0],
        [0.004, 0.022 + sOff * 0.6, 0.032, 0.027, -hl + 0.004, 0.0],
        [0.038, 0.017 + sOff * 0.7, 0.031, 0.021, -hl + 0.004, 0.0],
        [0.074, 0.011 + sOff * 0.8, 0.032, 0.016, -hl + 0.004, 0.0],
        [0.104, 0.007 + sOff * 0.9, 0.026, 0.011, -hl + 0.005, 0.0],
        [0.118, 0.004 + sOff * 0.9, 0.013, 0.007, -hl + 0.006, 0.0],
      ];
    } else {
      // flat / loafer / mary-jane / ballet flat
      const base = -hl;
      sections = [
        [-0.036, 0.020 + base * 0.3, 0.010, 0.016, base + 0.004, 0.0],
        [-0.020, 0.020 + base * 0.4, 0.028, 0.024, base + 0.002, 0.0],
        [0.004, 0.020 + base * 0.5, 0.030, 0.024, base + 0.002, 0.0],
        [0.036, 0.015 + base * 0.6, 0.029, 0.018, base + 0.002, 0.0],
        [0.072, 0.009 + base * 0.8, 0.030, 0.014, base + 0.002, 0.0],
        [0.102, 0.005 + base * 0.9, 0.023, 0.010, base + 0.002, 0.0],
        [0.116, 0.003 + base * 0.9, 0.010, 0.006, base + 0.003, 0.0],
      ];
    }

    const pos = [];
    const uvs = [];
    const idx = [];
    const isBareMesh = style === 'barefoot' || style === 'sandalFootbed';
    for (let r = 0; r < sections.length; r++) {
      const sec = sections[r];
      const zc = sec[0];
      const ym = sec[1];
      const rx = sec[2];
      const ry = sec[3];
      const flatY = sec[4];
      const xOff = sec[5] || 0;
      const v = r / (sections.length - 1);
      for (let s = 0; s <= radSegs; s++) {
        const u = s / radSegs;
        const th = u * Math.PI * 2;
        const cosT = Math.cos(th);
        const sinT = Math.sin(th);
        const x = xOff + cosT * rx;
        const medialArchLift = (isBareMesh && (r === 2 || r === 3) && cosT * (-sgn) > 0.15)
          ? (cosT * (-sgn) - 0.15) * 0.0045
          : 0;
        const rawY = ym + sinT * ry;
        const y = Math.max(flatY + medialArchLift, rawY);
        pos.push(x, y, zc);
        uvs.push(u, v);
      }
    }

    const stride = radSegs + 1;
    for (let r = 0; r < sections.length - 1; r++) {
      for (let s = 0; s < radSegs; s++) {
        const a = r * stride + s;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        idx.push(a, b, c);
        idx.push(b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const nAttr = geo.getAttribute('normal');
    for (let r = 0; r < sections.length; r++) {
      const i0 = r * stride;
      const i1 = r * stride + radSegs;
      const nx = (nAttr.getX(i0) + nAttr.getX(i1)) * 0.5;
      const ny = (nAttr.getY(i0) + nAttr.getY(i1)) * 0.5;
      const nz = (nAttr.getZ(i0) + nAttr.getZ(i1)) * 0.5;
      const nl = Math.hypot(nx, ny, nz) || 1;
      nAttr.setXYZ(i0, nx / nl, ny / nl, nz / nl);
      nAttr.setXYZ(i1, nx / nl, ny / nl, nz / nl);
    }
    nAttr.needsUpdate = true;
    return geo;
  }

  /**
   * Contoured extruded/lofted 3D outsole, sneaker midsole, chunky lug sole, wedge, or platform base.
   * Replaces boxy flat rectangles that poked through shoes.
   */
  function buildContouredShoeSoleGeometry(kind, heelLift) {
    const THREE = window.THREE;
    const hl = typeof heelLift === 'number' ? heelLift : 0.018;
    const radSegs = 20;
    let rings;
    if (kind === 'platform') {
      const topY = -hl + 0.020;
      const botY = -hl;
      rings = [
        [0.056, botY, topY, 0.026, 0.002],
        [0.076, botY, topY, 0.030, 0.002],
        [0.104, botY, topY, 0.024, 0.002],
        [0.118, botY + 0.002, topY - 0.001, 0.012, 0.001],
      ];
    } else if (kind === 'wedge') {
      const fDrop = Math.max(0.006, hl - 0.010);
      rings = [
        [-0.032, -hl, 0.005, 0.021, 0.002],
        [-0.008, -hl, 0.002, 0.024, 0.002],
        [0.032, -hl, -fDrop * 0.40, 0.024, 0.002],
        [0.072, -hl, -fDrop, 0.028, 0.002],
        [0.102, -hl + 0.001, -fDrop, 0.025, 0.002],
        [0.114, -hl + 0.002, -fDrop + 0.001, 0.016, 0.001],
      ];
    } else if (kind === 'sandal') {
      const fDrop = Math.max(0.006, hl - 0.010);
      rings = [
        [-0.032, 0.001, 0.008, 0.022, 0.001],
        [-0.008, -0.004, 0.003, 0.024, 0.001],
        [0.032, -fDrop * 0.45 - 0.005, -fDrop * 0.42, 0.024, 0.001],
        [0.072, -hl, -fDrop, 0.028, 0.001],
        [0.102, -hl, -fDrop, 0.025, 0.001],
        [0.114, -hl + 0.001, -fDrop + 0.001, 0.016, 0.001],
      ];
    } else {
      // 'sneaker' or 'loafer' contoured curved midsole/lug-sole
      const isSneak = kind === 'sneaker';
      const topOff = isSneak ? 0.008 : 0.004;
      const wScale = isSneak ? 1.04 : 0.98;
      rings = [
        [-0.038, -hl + 0.003, -hl + topOff + 0.005, 0.015 * wScale, 0.002],
        [-0.020, -hl, -hl + topOff + 0.004, 0.032 * wScale, 0.002],
        [0.006, -hl + 0.001, -hl + topOff + 0.003, 0.033 * wScale, 0.002],
        [0.038, -hl + 0.001, -hl + topOff + 0.003, 0.032 * wScale, 0.002],
        [0.074, -hl, -hl + topOff + 0.002, 0.033 * wScale, 0.002],
        [0.104, -hl + 0.001, -hl + topOff + 0.002, 0.026 * wScale, 0.002],
        [0.118, -hl + 0.003, -hl + topOff + 0.003, 0.013 * wScale, 0.001],
      ];
    }

    const pos = [];
    const uvs = [];
    const idx = [];
    for (let r = 0; r < rings.length; r++) {
      const sec = rings[r];
      const zc = sec[0];
      const yBot = sec[1];
      const yTop = Math.max(yBot + 0.003, sec[2]);
      const ym = (yBot + yTop) * 0.5;
      const ry = (yTop - yBot) * 0.5;
      const rx = sec[3];
      const v = r / (rings.length - 1);
      for (let s = 0; s <= radSegs; s++) {
        const u = s / radSegs;
        const th = u * Math.PI * 2;
        const cosT = Math.cos(th);
        const sinT = Math.sin(th);
        // Squircle cross-section for crisp sole sidewall bevel
        const yRaw = ym + Math.sign(sinT) * Math.pow(Math.abs(sinT), 0.55) * ry;
        pos.push(cosT * rx, Math.max(yBot, Math.min(yTop, yRaw)), zc);
        uvs.push(u, v);
      }
    }
    const stride = radSegs + 1;
    for (let r = 0; r < rings.length - 1; r++) {
      for (let s = 0; s < radSegs; s++) {
        const a = r * stride + s;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        idx.push(a, b, c);
        idx.push(b, d, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }

  /**
   * True Sculpted Stiletto Court Pump Helper (sleek arched heel, pointed toe).
   */
  function buildCouturePumpMesh(shoeMat, isBoot, shinLen) {
    const THREE = window.THREE;
    const footGroup = new THREE.Group();
    const pumpGeo = buildSculptedFootGeometry(1, 'heel', 0.044);
    const pumpMesh = new THREE.Mesh(pumpGeo, shoeMat);
    pumpMesh.position.y = -shinLen;
    pumpMesh.castShadow = false;
    footGroup.add(pumpMesh);

    const heelStem = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0032, 0.046, 10), shoeMat);
    heelStem.position.set(0, -shinLen - 0.021, -0.022);
    heelStem.castShadow = false;
    footGroup.add(heelStem);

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
    const hasSurgicalPpe = role === 'surgeon' || role === 'anesthesiologist' || Boolean(opts.scrubPpe);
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

    const bodyAge = (char.body && char.body.ageLook) || 'young-adult';
    const ageGroup = opts.ageGroup || (bodyAge === 'child' ? 'child' : 'adult');
    const isChild = ageGroup === 'child';
    const isTeen = bodyAge === 'teen';
    const isElder = bodyAge === 'elder';
    const ageScale = ageGroup === 'toddler' ? 0.50 : isChild ? 0.78 : isTeen ? 0.93 : 1.0;
    const isYouth = ageGroup === 'toddler' || isChild;
    const castCharShadow = opts.showPlumbob === true || opts.name === 'princess';

    const root = new THREE.Group();
    root.name = opts.name || 'royal-character';
    if (ageScale !== 1.0) {
      root.scale.setScalar(ageScale);
    }

    const heightScale = body.height || 1.0;
    const legScale = body.legLength || 1.0;
    const shoulderScale = body.shoulders || (isTailoredCoat ? 1.06 : 0.92);
    const shoulderSlope = typeof body.shoulderSlope === 'number' ? body.shoulderSlope : 0.0;
    const neckLengthScale = typeof body.neckLength === 'number' ? body.neckLength : 1.0;
    const neckWidthScale = body.neckWidth || 1.0;
    const clavicleDef = typeof body.collarboneDef === 'number' ? body.collarboneDef : 0.62;
    const ribcageScale = typeof body.ribcage === 'number' ? body.ribcage : 1.0;
    const torsoDef = typeof body.torsoDef === 'number' ? body.torsoDef : 0.56;
    const bustScale = isChild ? 0.88 : (body.bust || (isTailoredCoat ? 0.94 : 1.05));
    const waistScale = isChild ? 0.92 : Math.min(1.02, body.waist || (isTailoredCoat ? 0.88 : 0.78));
    const bellyScale = isChild ? 0.90 : Math.min(0.95, body.belly || 0.90);
    const highHipScale = isChild ? 0.92 : Math.min(1.00, body.highHip || (isTailoredCoat ? 0.90 : 0.95));
    const hipScale = isChild ? 0.94 : Math.max(body.hips || (isTailoredCoat ? 0.94 : 1.12), highHipScale);
    const gluteScale = isChild ? 0.94 : (body.glutes || 1.0);
    const muscleRaw = typeof body.muscle === 'number' ? body.muscle : 0.18;
    const fatRaw = typeof body.fat === 'number' ? body.fat : 0.12;
    const muscleScale = 0.96 + muscleRaw * 0.28;
    const fatScale = 0.95 + Math.min(fatRaw, 0.45) * 0.20;
    const postureScale = 1.0 + (typeof body.posture === 'number' ? body.posture : (isElder ? 0.12 : 0.0));
    const armScale = body.arms || 0.9;
    const armLenScale = typeof body.armLength === 'number' ? body.armLength : 1.0;
    const armDef = typeof body.armDef === 'number' ? body.armDef : 0.56;
    const calfScale = typeof body.calves === 'number' ? body.calves : 0.96;
    const legDef = typeof body.legDef === 'number' ? body.legDef : 0.56;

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
    const isMaleChar = opts.gender === 'female'
      ? false
      : (opts.gender === 'male' || lookInfo.gender === 'male' || (char.body && char.body.bodyType === 'tailored-masc') || (isTailoredCoat && !opts.preserveAppearance));

    const textures = [];
    function keepTex(t) {
      if (t && (!t.userData || !t.userData._sharedCache)) textures.push(t);
      return t;
    }

    const isNPC = !opts.showPlumbob;
    const isMobileGpu = typeof window !== 'undefined' && Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    const useSimpleSkinShader = isNPC || isMobileGpu;
    let faceTex;
    let fabricTex;
    let hairTex;

    const bodyOverlayKey =
      (lookInfo.bodyGlow || 'none') + '|' +
      (lookInfo.bodyFreckles || 'none') + '|' +
      (lookInfo.bodyScar || 'none') + '|' +
      (lookInfo.bodyVitiligo || 'none');
    const hasBodyOverlay =
      lookInfo.bodyGlow !== 'none' ||
      lookInfo.bodyFreckles !== 'none' ||
      lookInfo.bodyScar !== 'none' ||
      lookInfo.bodyVitiligo !== 'none' ||
      lookInfo.skinDetail === 'vitiligo';

    if (isNPC) {
      const qSmileTex = (Math.round((lookInfo.smileLift || 0.02) * 20) / 20).toFixed(2);
      const qBowTex = (Math.round((lookInfo.cupidsBow || 1.0) * 10) / 10).toFixed(1);
      const faceKey =
        'f256v11|' +
        lookInfo.skinHex + '|' + lookInfo.skinFinish + '|' + lookInfo.eyeHex + '|' + lookInfo.lipHex + '|' + lookInfo.lipFinish + '|' +
        lookInfo.hairRootHex + '|' + lookInfo.browColorHex + '|' + lookInfo.eyeShape + '|' + lookInfo.browStyle + '|' +
        lookInfo.eyeliner + '|' + lookInfo.shadowHex + '|' + lookInfo.pupilShape + '|' +
        lookInfo.contourStyle + '|' + lookInfo.highlighterId + '|' + lookInfo.laidEdges + '|' +
        lookInfo.facialHair + '|' + lookInfo.freckles + '|' + lookInfo.mole + '|' +
        lookInfo.scar + '|' + lookInfo.skinDetail + '|' + lookInfo.noseShape + '|' + lookInfo.lipShape + '|' +
        qSmileTex + '|' + qBowTex + '|' + lookInfo.blushPlacement + '|' + lookInfo.blushId + '|' + lookInfo.blushHex + '|' + (isMaleChar ? 'm' : 'f');
      faceTex = _sharedTexCache[faceKey] || (_sharedTexCache[faceKey] = markShared(createRoyalFaceTexture(lookInfo, 256)));
      const qClavTex = (Math.round(clavicleDef * 10) / 10).toFixed(1);
      const qTorsoTex = (Math.round(torsoDef * 10) / 10).toFixed(1);
      const fabKey = 'fab256v4|' + dressHex + '|' + goldHex + '|' + trimHex + '|' + accentHex + '|' + outfitPal.outfitId + '|' + outfitPal.topColor + '|' + outfitPal.bottomColor + '|' + role + '|' + lookInfo.skinHex + '|' + lookInfo.skinFinish + '|' + lookInfo.highlighterId + '|' + qClavTex + '|' + qTorsoTex + '|' + lookInfo.chestHair + '|' + lookInfo.hairRootHex + '|' + lookInfo.tattoo + '|' + lookInfo.scar + '|' + bodyOverlayKey + '|' + (isMaleChar ? 'm' : 'f');
      fabricTex = _sharedTexCache[fabKey] || (_sharedTexCache[fabKey] = markShared(createCoutureFabricTexture(dressHex, goldHex, trimHex, outfitPal.outfitId, role, lookInfo.skinHex, 256, accentHex, lookInfo.chestHair, lookInfo.hairRootHex, lookInfo.tattoo, lookInfo.scar, outfitPal, lookInfo, clavicleDef, isMaleChar, torsoDef, muscleRaw)));
    } else {
      faceTex = keepTex(createRoyalFaceTexture(lookInfo, isMobileGpu ? 512 : 1024));
      fabricTex = keepTex(createCoutureFabricTexture(dressHex, goldHex, trimHex, outfitPal.outfitId, role, lookInfo.skinHex, 512, accentHex, lookInfo.chestHair, lookInfo.hairRootHex, lookInfo.tattoo, lookInfo.scar, outfitPal, lookInfo, clavicleDef, isMaleChar, torsoDef, muscleRaw));
    }
    const isMasculineSwim = isMaleChar;
    const swimColor = role === 'royal' ? (dressHex === '#ece7e1' || dressHex === '#ece8e2' ? '#2c7ea6' : dressHex) : dressHex;
    const swimKey = 'swimV5|' + (isNPC ? '256|' : '512|') + swimColor + '|' + goldHex + '|' + lookInfo.skinHex + '|' + lookInfo.skinFinish + '|' + lookInfo.highlighterId + '|' + (Math.round(clavicleDef * 10) / 10).toFixed(1) + '|' + (Math.round(torsoDef * 10) / 10).toFixed(1) + '|' + (isMasculineSwim ? 'm' : 'f') + '|' + (isMasculineSwim ? lookInfo.chestHair : '') + '|' + lookInfo.tattoo + '|' + lookInfo.scar + '|' + bodyOverlayKey;
    const swimTex = isNPC
      ? (_sharedTexCache[swimKey] || (_sharedTexCache[swimKey] = markShared(createSwimwearTexture(swimColor, goldHex, lookInfo.skinHex, isMasculineSwim, 256, lookInfo.chestHair, lookInfo.hairRootHex, lookInfo.tattoo, lookInfo.scar, lookInfo, clavicleDef, torsoDef, muscleRaw))))
      : keepTex(createSwimwearTexture(swimColor, goldHex, lookInfo.skinHex, isMasculineSwim, 512, lookInfo.chestHair, lookInfo.hairRootHex, lookInfo.tattoo, lookInfo.scar, lookInfo, clavicleDef, torsoDef, muscleRaw));
    const hairKey = 'hair512V3|' + lookInfo.hairRootHex + '|' + lookInfo.hairTipHex + '|' + lookInfo.hairHighlightHex;
    hairTex = _sharedTexCache[hairKey] || (_sharedTexCache[hairKey] = markShared(createHairStrandTexture(lookInfo.hairRootHex, lookInfo.hairTipHex, lookInfo.hairHighlightHex)));
    const hairCapKey = 'hairCap512V3|' + lookInfo.hairRootHex + '|' + lookInfo.hairTipHex + '|' + lookInfo.hairHighlightHex + '|' + lookInfo.skinHex;
    const hairCapTex = _sharedTexCache[hairCapKey] || (_sharedTexCache[hairCapKey] = markShared(createHairCapTexture(lookInfo.hairRootHex, lookInfo.hairTipHex, lookInfo.hairHighlightHex, lookInfo.skinHex)));
    const babyHairKey = 'babyHairV1|' + lookInfo.hairRootHex + '|' + (lookInfo.laidEdges || 'soft-baby-hairs');
    const babyHairTex = _sharedTexCache[babyHairKey] || (_sharedTexCache[babyHairKey] = markShared(createBabyHairTexture(lookInfo.hairRootHex, lookInfo.laidEdges)));
    const hairBumpTex = _sharedTexCache['hairBumpV1'] || (_sharedTexCache['hairBumpV1'] = markShared(createHairBumpTexture()));
    const skinGrainBumpTex = !useSimpleSkinShader
      ? (_sharedTexCache['skinGrainBumpV2'] || (_sharedTexCache['skinGrainBumpV2'] = markShared(createSkinGrainBumpTexture())))
      : null;

    const isDewySkin = lookInfo.skinFinish === 'dewy';
    const isVelvetSkin = lookInfo.skinFinish === 'velvet';
    const skinRough = isDewySkin ? 0.45 : isVelvetSkin ? 0.65 : 0.55;
    const skinClear = isDewySkin ? 0.08 : isVelvetSkin ? 0.0 : 0.02;
    const skinEnv = isDewySkin ? 0.22 : isVelvetSkin ? 0.12 : 0.16;
    const bodyGlowFactor = lookInfo.bodyGlow === 'riviera-gloss' ? 1.0 : lookInfo.bodyGlow === 'satin-oil' ? 0.65 : lookInfo.bodyGlow === 'soft-lotion' ? 0.30 : 0.0;
    const bodyRough = Math.max(0.24, skinRough - bodyGlowFactor * 0.19);
    const bodyClear = Math.min(0.65, skinClear + bodyGlowFactor * 0.38);
    const bodyClearRough = Math.max(0.14, (isDewySkin ? 0.42 : 0.72) - bodyGlowFactor * 0.34);
    const bodySheen = Math.min(0.24, 0.06 + bodyGlowFactor * 0.14);
    const bodyEnv = Math.min(0.45, skinEnv + bodyGlowFactor * 0.18);

    const skinMat = useSimpleSkinShader
      ? getCachedStdMat('skinV5|' + lookInfo.skinHex + '|' + lookInfo.bodyGlow, { color: skinColor, roughness: bodyRough, metalness: 0.01 + bodyGlowFactor * 0.02, envMapIntensity: bodyEnv })
      : new THREE.MeshPhysicalMaterial({
          color: skinColor,
          bumpMap: skinGrainBumpTex,
          bumpScale: 0.0014,
          roughness: bodyRough,
          metalness: 0.01,
          sheen: bodySheen,
          sheenRoughness: Math.max(0.32, 0.65 - bodyGlowFactor * 0.22),
          sheenColor: new THREE.Color(lookInfo.skinHighlightHex),
          clearcoat: bodyClear,
          clearcoatRoughness: bodyClearRough,
          envMapIntensity: bodyEnv,
        });

    const hasArmDetail = !isNPC || hasBodyOverlay || lookInfo.armHair !== 'none' || lookInfo.tattoo === 'sleeve-floral';
    let armSkinMat = skinMat;
    let handSkinMat = skinMat;
    if (hasArmDetail) {
      const qArmDef = (Math.round(armDef * 10) / 10).toFixed(1);
      const aSkinKey = 'armSkinV4|' + (useSimpleSkinShader ? '256|' : '512|') + lookInfo.skinHex + '|' + lookInfo.skinFinish + '|' + lookInfo.highlighterId + '|' + qArmDef + '|' + lookInfo.armHair + '|' + lookInfo.hairRootHex + '|' + (lookInfo.tattoo === 'sleeve-floral' ? 'tat' : '') + '|' + bodyOverlayKey;
      const aSkinTex = isNPC
        ? (_sharedTexCache[aSkinKey] || (_sharedTexCache[aSkinKey] = markShared(createLimbSkinTexture(lookInfo.skinHex, lookInfo.armHair, lookInfo.hairRootHex, lookInfo.tattoo, false, 256, lookInfo, armDef))))
        : keepTex(createLimbSkinTexture(lookInfo.skinHex, lookInfo.armHair, lookInfo.hairRootHex, lookInfo.tattoo, false, isMobileGpu ? 256 : 512, lookInfo, armDef));
      armSkinMat = useSimpleSkinShader
        ? (isNPC
            ? getCachedStdMat('armSkinMatV6|' + aSkinKey, { map: aSkinTex, roughness: bodyRough, metalness: 0.01, envMapIntensity: bodyEnv })
            : new THREE.MeshStandardMaterial({ map: aSkinTex, roughness: bodyRough, metalness: 0.01, envMapIntensity: bodyEnv }))
        : new THREE.MeshPhysicalMaterial({
            map: aSkinTex,
            bumpMap: skinGrainBumpTex,
            bumpScale: 0.0014,
            roughness: bodyRough,
            metalness: 0.01,
            sheen: bodySheen,
            sheenRoughness: Math.max(0.32, 0.65 - bodyGlowFactor * 0.22),
            sheenColor: new THREE.Color(lookInfo.skinHighlightHex),
            clearcoat: bodyClear,
            clearcoatRoughness: bodyClearRough,
            envMapIntensity: bodyEnv,
          });
    }
    if (!isNPC) {
      const hSkinTex = keepTex(createHandSkinTexture(lookInfo.skinHex, armDef, lookInfo, 256));
      handSkinMat = useSimpleSkinShader
        ? new THREE.MeshStandardMaterial({ map: hSkinTex, roughness: bodyRough, metalness: 0.01, envMapIntensity: bodyEnv })
        : new THREE.MeshPhysicalMaterial({
            map: hSkinTex,
            bumpMap: skinGrainBumpTex,
            bumpScale: 0.0012,
            roughness: bodyRough,
            metalness: 0.01,
            sheen: bodySheen,
            sheenRoughness: Math.max(0.32, 0.65 - bodyGlowFactor * 0.22),
            sheenColor: new THREE.Color(lookInfo.skinHighlightHex),
            clearcoat: bodyClear,
            clearcoatRoughness: bodyClearRough,
            envMapIntensity: bodyEnv,
          });
    }

    const hasLegDetail = !isNPC || hasBodyOverlay || lookInfo.legHair !== 'none' || lookInfo.tattoo === 'leg-vine';
    let thighSkinMat = skinMat;
    let shinSkinMat = skinMat;
    let footSkinMat = skinMat;
    if (hasLegDetail) {
      const qLegDef = (Math.round(legDef * 10) / 10).toFixed(1);
      const tSkinKey = 'thighSkinV2|' + (useSimpleSkinShader ? '256|' : '512|') + lookInfo.skinHex + '|' + lookInfo.skinFinish + '|' + lookInfo.highlighterId + '|' + qLegDef + '|' + lookInfo.legHair + '|' + lookInfo.hairRootHex + '|' + bodyOverlayKey;
      const tSkinTex = isNPC
        ? (_sharedTexCache[tSkinKey] || (_sharedTexCache[tSkinKey] = markShared(createLimbSkinTexture(lookInfo.skinHex, lookInfo.legHair, lookInfo.hairRootHex, null, 'thigh', 256, lookInfo, legDef))))
        : keepTex(createLimbSkinTexture(lookInfo.skinHex, lookInfo.legHair, lookInfo.hairRootHex, null, 'thigh', isMobileGpu ? 256 : 512, lookInfo, legDef));
      thighSkinMat = useSimpleSkinShader
        ? (isNPC
            ? getCachedStdMat('thighSkinMatV2|' + tSkinKey, { map: tSkinTex, roughness: bodyRough, metalness: 0.01, envMapIntensity: bodyEnv })
            : new THREE.MeshStandardMaterial({ map: tSkinTex, roughness: bodyRough, metalness: 0.01, envMapIntensity: bodyEnv }))
        : new THREE.MeshPhysicalMaterial({
            map: tSkinTex,
            bumpMap: skinGrainBumpTex,
            bumpScale: 0.0014,
            roughness: bodyRough,
            metalness: 0.01,
            sheen: bodySheen,
            sheenRoughness: Math.max(0.32, 0.65 - bodyGlowFactor * 0.22),
            sheenColor: new THREE.Color(lookInfo.skinHighlightHex),
            clearcoat: bodyClear,
            clearcoatRoughness: bodyClearRough,
            envMapIntensity: bodyEnv,
          });

      const sSkinKey = 'shinSkinV2|' + (useSimpleSkinShader ? '256|' : '512|') + lookInfo.skinHex + '|' + lookInfo.skinFinish + '|' + lookInfo.highlighterId + '|' + qLegDef + '|' + lookInfo.legHair + '|' + lookInfo.hairRootHex + '|' + (lookInfo.tattoo === 'leg-vine' ? 'tat' : '') + '|' + bodyOverlayKey;
      const sSkinTex = isNPC
        ? (_sharedTexCache[sSkinKey] || (_sharedTexCache[sSkinKey] = markShared(createLimbSkinTexture(lookInfo.skinHex, lookInfo.legHair, lookInfo.hairRootHex, lookInfo.tattoo, 'shin', 256, lookInfo, legDef))))
        : keepTex(createLimbSkinTexture(lookInfo.skinHex, lookInfo.legHair, lookInfo.hairRootHex, lookInfo.tattoo, 'shin', isMobileGpu ? 256 : 512, lookInfo, legDef));
      shinSkinMat = useSimpleSkinShader
        ? (isNPC
            ? getCachedStdMat('shinSkinMatV2|' + sSkinKey, { map: sSkinTex, roughness: bodyRough, metalness: 0.01, envMapIntensity: bodyEnv })
            : new THREE.MeshStandardMaterial({ map: sSkinTex, roughness: bodyRough, metalness: 0.01, envMapIntensity: bodyEnv }))
        : new THREE.MeshPhysicalMaterial({
            map: sSkinTex,
            bumpMap: skinGrainBumpTex,
            bumpScale: 0.0014,
            roughness: bodyRough,
            metalness: 0.01,
            sheen: bodySheen,
            sheenRoughness: Math.max(0.32, 0.65 - bodyGlowFactor * 0.22),
            sheenColor: new THREE.Color(lookInfo.skinHighlightHex),
            clearcoat: bodyClear,
            clearcoatRoughness: bodyClearRough,
            envMapIntensity: bodyEnv,
          });
    }
    if (!isNPC) {
      const fSkinTex = keepTex(createFootSkinTexture(lookInfo.skinHex, legDef, lookInfo, 256));
      footSkinMat = useSimpleSkinShader
        ? new THREE.MeshStandardMaterial({ map: fSkinTex, roughness: bodyRough, metalness: 0.01, envMapIntensity: bodyEnv })
        : new THREE.MeshPhysicalMaterial({
            map: fSkinTex,
            bumpMap: skinGrainBumpTex,
            bumpScale: 0.0012,
            roughness: bodyRough,
            metalness: 0.01,
            sheen: bodySheen,
            sheenRoughness: Math.max(0.32, 0.65 - bodyGlowFactor * 0.22),
            sheenColor: new THREE.Color(lookInfo.skinHighlightHex),
            clearcoat: bodyClear,
            clearcoatRoughness: bodyClearRough,
            envMapIntensity: bodyEnv,
          });
    }
    const legSkinMat = shinSkinMat;

    const headFaceMat = useSimpleSkinShader
      ? (isNPC
          ? getCachedStdMat('hfaceV4|' + (faceTex.uuid || lookInfo.skinHex), { map: faceTex, roughness: 0.55, metalness: 0.01, envMapIntensity: 0.16 })
          : new THREE.MeshStandardMaterial({ map: faceTex, roughness: skinRough - 0.01, metalness: 0.01, envMapIntensity: skinEnv }))
      : new THREE.MeshPhysicalMaterial({
          map: faceTex,
          bumpMap: skinGrainBumpTex,
          bumpScale: 0.0016,
          roughness: skinRough - 0.01,
          metalness: 0.01,
          sheen: 0.06,
          sheenRoughness: 0.65,
          sheenColor: new THREE.Color(lookInfo.skinHighlightHex),
          clearcoat: skinClear,
          clearcoatRoughness: isDewySkin ? 0.42 : 0.72,
          envMapIntensity: skinEnv,
        });

    const isSeparatesRoyal = outfitPal.mode === 'separates' && (role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff');
    const sepTop = outfitPal.topObj;
    const sepBot = outfitPal.bottomObj;
    const isWearableRoyalOutfit = (role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') && outfitPal.outfitId !== 'foundation-slip';

    const isGownFab = role === 'royal' && outfitPal.category === 'gowns' && outfitPal.outfitId !== 'midnight-opera-slip' && outfitPal.outfitId !== 'tailored-double-suit';
    let fabBumpKind = null;
    if (isSeparatesRoyal && sepTop) {
      if (sepTop.pattern === 'ribbed') fabBumpKind = 'ribbed';
      else if (sepTop.pattern === 'brocade') fabBumpKind = 'brocade';
      else if (sepTop.pattern === 'leather') fabBumpKind = 'leather';
      else if (sepTop.pattern === 'quilted') fabBumpKind = 'puffer';
      else if (sepTop.pattern === 'striped' || sepTop.pattern === 'fleece') fabBumpKind = 'knit';
    } else {
      if (outfitPal.outfitId === 'ribbed-button-shirt' || outfitPal.outfitId === 'turtleneck-leather-midi') fabBumpKind = 'ribbed';
      else if (outfitPal.outfitId === 'bridal-lace-gown' || outfitPal.outfitId === 'lace-nightgown') fabBumpKind = 'lace';
      else if (outfitPal.outfitId === 'slip-moto-jacket') fabBumpKind = 'leather';
      else if (outfitPal.outfitId === 'parachute-cargo-puffer') fabBumpKind = 'puffer';
      else if (isGownFab || outfitPal.outfitId === 'royal-court-baroque') fabBumpKind = 'brocade';
    }
    const fabBumpTex = fabBumpKind
      ? (_sharedTexCache['bump|' + fabBumpKind] || (_sharedTexCache['bump|' + fabBumpKind] = markShared(createFabricBumpTexture(fabBumpKind))))
      : null;

    const fabricMat = useSimpleSkinShader
      ? getCachedStdMat('fab|' + (fabricTex.uuid || dressHex) + '|' + (fabBumpKind || 'none'), {
          map: fabricTex,
          bumpMap: fabBumpTex || null,
          bumpScale: fabBumpKind === 'ribbed' ? 0.015 : 0.01,
          roughness: isGownFab ? 0.46 : 0.74,
          metalness: isGownFab ? 0.06 : 0.03,
          envMapIntensity: isGownFab ? 0.34 : 0.24,
          side: THREE.DoubleSide,
        })
      : isGownFab
        ? new THREE.MeshPhysicalMaterial({
            map: fabricTex,
            bumpMap: fabBumpTex || null,
            bumpScale: 0.01,
            roughness: 0.44,
            metalness: 0.06,
            sheen: 0.28,
            sheenRoughness: 0.52,
            sheenColor: dressGold,
            envMapIntensity: 0.35,
            side: THREE.DoubleSide,
          })
        : getCachedStdMat('pFab|' + (fabricTex.uuid || dressHex) + '|' + (fabBumpKind || 'none'), {
            map: fabricTex,
            bumpMap: fabBumpTex || null,
            bumpScale: fabBumpKind === 'ribbed' ? 0.015 : 0.01,
            roughness: 0.76,
            metalness: 0.03,
            envMapIntensity: 0.24,
            side: THREE.DoubleSide,
          });

    // Anatomical bare-skin torso material under elevated 3D garments (cleavage, collarbone, midriff, open-front jackets)
    let torsoBareSkinMat = skinMat;
    if (isWearableRoyalOutfit) {
      const qClavT = (Math.round(clavicleDef * 10) / 10).toFixed(1);
      const qTorsoT = (Math.round(torsoDef * 10) / 10).toFixed(1);
      const bareKey =
        'bareTorsoV1|' + (useSimpleSkinShader ? '256|' : '512|') + outfitPal.outfitId + '|' +
        lookInfo.skinHex + '|' + lookInfo.skinFinish + '|' + lookInfo.highlighterId + '|' +
        qClavT + '|' + qTorsoT + '|' + (isMaleChar ? 'm' : 'f') + '|' +
        lookInfo.chestHair + '|' + lookInfo.hairRootHex + '|' + lookInfo.tattoo + '|' + lookInfo.scar + '|' + bodyOverlayKey;
      const bareTex = isNPC
        ? (_sharedTexCache[bareKey] || (_sharedTexCache[bareKey] = markShared(createTorsoBareSkinTexture(outfitPal.outfitId, dressHex, goldHex, lookInfo.skinHex, 256, lookInfo.chestHair, lookInfo.hairRootHex, lookInfo.tattoo, lookInfo.scar, lookInfo, clavicleDef, isMaleChar, torsoDef, muscleRaw))))
        : keepTex(createTorsoBareSkinTexture(outfitPal.outfitId, dressHex, goldHex, lookInfo.skinHex, isMobileGpu ? 256 : 512, lookInfo.chestHair, lookInfo.hairRootHex, lookInfo.tattoo, lookInfo.scar, lookInfo, clavicleDef, isMaleChar, torsoDef, muscleRaw));
      torsoBareSkinMat = useSimpleSkinShader
        ? (isNPC
            ? getCachedStdMat('bareTorsoMatV1|' + bareKey, { map: bareTex, roughness: bodyRough, metalness: 0.01, envMapIntensity: bodyEnv })
            : new THREE.MeshStandardMaterial({ map: bareTex, roughness: bodyRough, metalness: 0.01, envMapIntensity: bodyEnv }))
        : new THREE.MeshPhysicalMaterial({
            map: bareTex,
            bumpMap: skinGrainBumpTex,
            bumpScale: 0.0014,
            roughness: bodyRough,
            metalness: 0.01,
            sheen: bodySheen,
            sheenRoughness: Math.max(0.32, 0.65 - bodyGlowFactor * 0.22),
            sheenColor: new THREE.Color(lookInfo.skinHighlightHex),
            clearcoat: bodyClear,
            clearcoatRoughness: bodyClearRough,
            envMapIntensity: bodyEnv,
          });
    }

    function createShellMaterial(pattern, pHex, sHex, aHex, tHex, isTranslucent, opVal, useDoubleSide) {
      const pat = pattern || 'solid';
      const shKey = 'shTexV2|' + (isNPC ? '128|' : '256|') + pat + '|' + (pHex || '') + '|' + (sHex || '') + '|' + (aHex || '') + '|' + (tHex || '');
      const shTex = _sharedTexCache[shKey] || (_sharedTexCache[shKey] = markShared(createShellGarmentTexture(pat, pHex, sHex, aHex, tHex, isNPC ? 128 : 256)));
      let bKind = null;
      if (pat === 'ribbed') bKind = 'ribbed';
      else if (pat === 'denim' || pat === 'daisy') bKind = 'denim';
      else if (pat === 'leather') bKind = 'leather';
      else if (pat === 'puffer' || pat === 'quilted') bKind = 'puffer';
      else if (pat === 'lace') bKind = 'lace';
      else if (pat === 'brocade' || pat === 'argyle') bKind = 'brocade';
      else if (pat === 'fleece' || pat === 'plaid' || pat === 'stripe' || pat === 'shearling') bKind = 'knit';
      const bTex = bKind ? (_sharedTexCache['bump|' + bKind] || (_sharedTexCache['bump|' + bKind] = markShared(createFabricBumpTexture(bKind)))) : null;
      const isLeather = pat === 'leather';
      const isSatin = pat === 'satin' || pat === 'brocade' || pat === 'velvet';
      const matSide = useDoubleSide ? THREE.DoubleSide : THREE.FrontSide;
      if (useSimpleSkinShader || isTranslucent) {
        return getCachedStdMat('shStdV2|' + shKey + (isTranslucent ? '|tr' : '') + (useDoubleSide ? '|ds' : '|fs'), {
          map: shTex,
          bumpMap: bTex,
          bumpScale: bKind === 'puffer' ? 0.018 : bKind === 'ribbed' ? 0.014 : 0.009,
          roughness: isLeather ? 0.30 : isSatin ? 0.40 : 0.72,
          metalness: isLeather ? 0.14 : isSatin ? 0.06 : 0.02,
          transparent: Boolean(isTranslucent),
          opacity: isTranslucent ? (opVal || 0.72) : 1.0,
          envMapIntensity: isLeather ? 0.42 : 0.24,
          side: matSide,
        });
      }
      return new THREE.MeshPhysicalMaterial({
        map: shTex,
        bumpMap: bTex,
        bumpScale: bKind === 'puffer' ? 0.020 : bKind === 'ribbed' ? 0.015 : 0.010,
        roughness: isLeather ? 0.28 : isSatin ? 0.38 : pat === 'puffer' ? 0.46 : 0.72,
        metalness: isLeather ? 0.12 : isSatin ? 0.05 : 0.02,
        sheen: isSatin || pat === 'fleece' || pat === 'plaid' ? 0.34 : pat === 'ribbed' ? 0.14 : 0.0,
        sheenRoughness: isSatin ? 0.44 : 0.65,
        sheenColor: new THREE.Color(blendHexColors(pHex || '#ffffff', '#ffffff', 0.45)),
        clearcoat: isLeather ? 0.48 : pat === 'puffer' ? 0.18 : 0.0,
        clearcoatRoughness: isLeather ? 0.26 : 0.45,
        envMapIntensity: isLeather ? 0.45 : isSatin ? 0.34 : 0.22,
        side: matSide,
      });
    }

    function resolveWornOutfitSpec() {
      if (!isWearableRoyalOutfit) {
        return {
          innerTop: null,
          outerJacket: null,
          pelvisBottom: null,
          trouserStyle: null,
          isShorts: false,
          isBermuda: false,
          isCargo: false,
          rolledCuff: false,
          skirtSlit: 0,
          sleeveMode: 'none',
          sleevePuffer: false,
          sleeveSheer: false,
          sleeveColor: dressHex,
          sleevePattern: 'solid',
        };
      }
      if (isSeparatesRoyal && sepTop && sepBot) {
        const tc = outfitPal.topColor || dressHex;
        const bc = outfitPal.bottomColor || goldHex;
        const isCrop = Boolean(sepTop.crop);
        const rMinInner = isCrop ? 4.15 : 2.35;
        let innerTop = {
          rMin: rMinInner,
          rMax: sepTop.neck === 'offshoulder' ? 7.10 : 8.35,
          neckCut: sepTop.neck === 'sweetheart' ? 'sweetheart'
            : sepTop.neck === 'halter' ? 'halter'
            : sepTop.neck === 'offshoulder' ? 'offshoulder'
            : sepTop.neck === 'turtleneck' ? 'turtleneck'
            : sepTop.neck === 'vneck' ? 'vneck'
            : sepTop.neck === 'scoop' ? 'scoop'
            : 'crew',
          thickness: 0.0116,
          hemFlare: 0.0,
          pattern: sepTop.pattern || 'solid',
          color: tc,
          secondary: bc,
          accent: accentHex,
          trim: trimHex,
        };
        let outerJacket = null;
        if (sepTop.id === 'corset-bodice' || sepTop.id === 'puff-milkmaid') {
          innerTop.rMax = 7.05;
          innerTop.thickness = 0.0072;
        } else if (sepTop.id === 'silk-camisole') {
          innerTop.rMax = 7.15;
          innerTop.neckCut = 'sweetheart';
        } else if (sepTop.id === 'cowl-halter') {
          innerTop.rMax = 7.55;
        } else if (sepTop.id === 'draped-bodysuit') {
          innerTop.rMax = 7.15;
          innerTop.neckCut = 'offshoulder';
          innerTop.rMin = 1.9;
        } else if (sepTop.id === 'tailored-blazer' || sepTop.id === 'shearling-jacket' || sepTop.id === 'cropped-moto' || sepTop.id === 'zip-hoodie' || sepTop.id === 'cardigan-knit' || sepTop.id === 'puffer-vest' || sepTop.id === 'tailored-waistcoat') {
          const isCropJkt = sepTop.id === 'cropped-moto' || sepTop.id === 'puffer-vest' || sepTop.id === 'shearling-jacket';
          innerTop = {
            rMin: 2.35,
            rMax: sepTop.id === 'cardigan-knit' || sepTop.id === 'tailored-waistcoat' ? 8.35 : 7.35,
            neckCut: sepTop.id === 'cardigan-knit' ? 'vneck' : 'scoop',
            thickness: 0.0052,
            hemFlare: 0.0,
            pattern: sepTop.id === 'cardigan-knit' ? 'solid' : 'ribbed',
            color: sepTop.id === 'cropped-moto' ? '#1c1820' : '#f7f2eb',
            secondary: tc,
            accent: accentHex,
            trim: trimHex,
          };
          outerJacket = {
            rMin: isCropJkt ? 3.85 : 2.15,
            rMax: sepTop.id === 'puffer-vest' ? 8.65 : 8.40,
            neckCut: sepTop.id === 'puffer-vest' ? 'turtleneck' : 'vneck',
            openFront: sepTop.id === 'puffer-vest' ? 0.14 : sepTop.id === 'tailored-waistcoat' ? 0.24 : 0.34,
            thickness: sepTop.id === 'puffer-vest' ? 0.017 : 0.0125,
            hemFlare: sepTop.id === 'tailored-blazer' ? 0.010 : 0.004,
            puffer: sepTop.id === 'puffer-vest',
            shearlingCollar: sepTop.id === 'shearling-jacket',
            lapels: sepTop.id === 'tailored-blazer' || sepTop.id === 'cropped-moto' || sepTop.id === 'tailored-waistcoat',
            zipTrack: sepTop.id === 'cropped-moto' || sepTop.id === 'zip-hoodie' || sepTop.id === 'puffer-vest',
            buttons: sepTop.id === 'tailored-blazer' || sepTop.id === 'cardigan-knit' || sepTop.id === 'tailored-waistcoat',
            hoodieHood: sepTop.id === 'zip-hoodie',
            pattern: sepTop.id === 'puffer-vest' ? 'puffer' : sepTop.id === 'cropped-moto' ? 'leather' : (sepTop.pattern || 'tailored'),
            color: tc,
            secondary: bc,
            accent: accentHex,
            trim: trimHex,
          };
        } else if (sepTop.id === 'cashmere-turtleneck') {
          innerTop.rMax = 8.85;
          innerTop.neckCut = 'turtleneck';
        }

        const isHiWaist = sepBot.id === 'tailored-trousers' || sepBot.id === 'pleated-mini' || sepBot.id === 'biker-shorts' || sepBot.id === 'pencil-skirt' || sepBot.id === 'tailored-pleated-bermuda' || sepBot.id === 'wide-palazzo' || sepBot.id === 'leather-slit-midi' || sepBot.id === 'ruffle-micro-mini';
        const pelvisBottom = {
          rMin: 0.0,
          rMax: isHiWaist ? 3.25 : 2.38,
          thickness: 0.0082,
          beltColor: sepBot.id === 'tailored-trousers' || sepBot.id === 'wide-palazzo' ? '#d8b45c' : null,
          buckle: sepBot.id === 'tailored-trousers',
          cargoBelt: Boolean(sepBot.cargo),
          pattern: sepBot.pattern || 'solid',
          color: bc,
          secondary: tc,
          accent: accentHex,
          trim: trimHex,
        };
        const isPants = sepBot.kind === 'pants';
        const isSh = sepBot.kind === 'shorts';
        const isBerm = sepBot.id === 'tailored-pleated-bermuda';
        const trStyle = isSh
          ? (isBerm ? 'bermuda' : 'shorts')
          : isPants
            ? (sepBot.cargo ? 'cargo' : sepBot.skinny ? 'skinny' : sepBot.flare ? (sepBot.id === 'wide-cargo' || sepBot.id === 'wide-palazzo' ? 'wide' : 'flare') : 'tailored')
            : null;
        return {
          innerTop: innerTop,
          outerJacket: outerJacket,
          pelvisBottom: pelvisBottom,
          trouserStyle: trStyle,
          isShorts: isSh && !isBerm,
          isBermuda: isBerm,
          isCargo: Boolean(sepBot.cargo),
          rolledCuff: sepBot.id === 'studded-shorts',
          skirtSlit: sepBot.slit ? 0.56 : 0,
          sleeveMode: sepTop.sleeve || 'none',
          sleevePuffer: sepTop.id === 'puffer-vest',
          sleeveSheer: sepTop.id === 'athletic-crop',
          sleeveColor: tc,
          sleevePattern: outerJacket ? outerJacket.pattern : innerTop.pattern,
        };
      }

      const oId = outfitPal.outfitId;
      // Full-body Sims 4 Alpha CC layered outfits
      if (oId === 'slip-moto-jacket') {
        return {
          innerTop: { rMin: 1.8, rMax: 7.15, neckCut: 'cowl', thickness: 0.0056, hemFlare: 0.012, pattern: 'satin', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          outerJacket: { rMin: 3.9, rMax: 8.35, neckCut: 'vneck', openFront: 0.36, thickness: 0.013, hemFlare: 0.004, lapels: true, zipTrack: true, pattern: 'leather', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          pelvisBottom: { rMin: 0.0, rMax: 2.35, thickness: 0.007, pattern: 'satin', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: null, isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0.54,
          sleeveMode: 'long', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'leather',
        };
      }
      if (oId === 'coquette-corset-mini') {
        return {
          innerTop: { rMin: 2.6, rMax: 7.10, neckCut: 'sweetheart', thickness: 0.0078, hemFlare: 0.016, pattern: 'satin', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.95, thickness: 0.0085, pattern: 'satin', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          trouserStyle: null, isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'puff', sleevePuffer: false, sleeveSheer: false, sleeveColor: trimHex, sleevePattern: 'satin',
        };
      }
      if (oId === 'oversized-hoodie-biker') {
        return {
          innerTop: { rMin: 3.6, rMax: 7.45, neckCut: 'scoop', thickness: 0.0052, hemFlare: 0.0, pattern: 'ribbed', color: '#f7f3ee', secondary: dressHex, accent: accentHex, trim: trimHex },
          outerJacket: { rMin: 3.55, rMax: 8.40, neckCut: 'vneck', openFront: 0.28, thickness: 0.0155, hemFlare: 0.008, zipTrack: true, hoodieHood: true, pattern: 'fleece', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          pelvisBottom: { rMin: 0.0, rMax: 3.15, thickness: 0.0075, pattern: 'solid', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'shorts', isShorts: true, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'long', sleevePuffer: true, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'fleece',
        };
      }
      if (oId === 'turtleneck-leather-midi') {
        return {
          innerTop: { rMin: 2.3, rMax: 8.85, neckCut: 'turtleneck', thickness: 0.0068, hemFlare: 0.0, pattern: 'ribbed', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 3.25, thickness: 0.0085, beltColor: accentHex, buckle: true, pattern: 'leather', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: null, isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0.58,
          sleeveMode: 'long', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'ribbed',
        };
      }
      if (oId === 'tailored-double-suit') {
        return {
          innerTop: { rMin: 2.2, rMax: 7.35, neckCut: 'scoop', thickness: 0.0052, hemFlare: 0.0, pattern: 'satin', color: trimHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          outerJacket: { rMin: 1.9, rMax: 8.45, neckCut: 'vneck', openFront: 0.26, thickness: 0.0125, hemFlare: 0.010, lapels: true, buttons: true, pattern: 'tailored', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          pelvisBottom: { rMin: 0.0, rMax: 3.15, thickness: 0.0085, beltColor: goldHex, buckle: true, pattern: 'tailored', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'tailored', isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'long', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'tailored',
        };
      }
      if (oId === 'preppy-cardigan-tennis') {
        return {
          innerTop: { rMin: 3.2, rMax: 8.20, neckCut: 'scoop', thickness: 0.0052, hemFlare: 0.0, pattern: 'solid', color: trimHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          outerJacket: { rMin: 3.1, rMax: 8.35, neckCut: 'vneck', openFront: 0.26, thickness: 0.0105, hemFlare: 0.004, buttons: true, pattern: 'ribbed', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          pelvisBottom: { rMin: 0.0, rMax: 3.20, thickness: 0.0082, pattern: 'plaid', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          trouserStyle: null, isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'long', sleevePuffer: false, sleeveSheer: false, sleeveColor: goldHex, sleevePattern: 'ribbed',
        };
      }
      if (oId === 'parachute-cargo-puffer') {
        return {
          innerTop: { rMin: 4.1, rMax: 7.40, neckCut: 'scoop', thickness: 0.0052, hemFlare: 0.0, pattern: 'ribbed', color: '#1b1820', secondary: dressHex, accent: accentHex, trim: trimHex },
          outerJacket: { rMin: 3.75, rMax: 8.70, neckCut: 'turtleneck', openFront: 0.16, thickness: 0.018, hemFlare: 0.005, puffer: true, zipTrack: true, pattern: 'puffer', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          pelvisBottom: { rMin: 0.0, rMax: 2.38, thickness: 0.009, cargoBelt: true, pattern: 'cargo', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'cargo', isShorts: false, isBermuda: false, isCargo: true, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'long', sleevePuffer: true, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'puffer',
        };
      }
      if (oId === 'satin-drape-slit-gown') {
        return {
          innerTop: { rMin: 1.6, rMax: 7.55, neckCut: 'halter', thickness: 0.0068, hemFlare: 0.008, pattern: 'satin', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.45, thickness: 0.007, pattern: 'satin', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          trouserStyle: null, isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0.62,
          sleeveMode: 'none', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'satin',
        };
      }
      if (oId === 'shearling-flare-jeans') {
        return {
          innerTop: { rMin: 2.5, rMax: 8.75, neckCut: 'turtleneck', thickness: 0.0056, hemFlare: 0.0, pattern: 'ribbed', color: accentHex, secondary: dressHex, accent: goldHex, trim: trimHex },
          outerJacket: { rMin: 2.3, rMax: 8.35, neckCut: 'vneck', openFront: 0.30, thickness: 0.0135, hemFlare: 0.006, shearlingCollar: true, zipTrack: true, pattern: 'leather', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          pelvisBottom: { rMin: 0.0, rMax: 2.38, thickness: 0.0085, pattern: 'denim', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'flare', isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'long', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'leather',
        };
      }
      if (oId === 'chore-jacket-widejeans') {
        return {
          innerTop: { rMin: 2.4, rMax: 8.15, neckCut: 'crew', thickness: 0.0052, hemFlare: 0.0, pattern: 'solid', color: accentHex, secondary: dressHex, accent: goldHex, trim: trimHex },
          outerJacket: { rMin: 1.9, rMax: 8.38, neckCut: 'vneck', openFront: 0.34, thickness: 0.013, hemFlare: 0.008, lapels: true, buttons: true, pattern: 'tailored', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          pelvisBottom: { rMin: 0.0, rMax: 2.45, thickness: 0.0088, cargoBelt: true, pattern: 'denim', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'wide', isShorts: false, isBermuda: false, isCargo: true, rolledCuff: true, skirtSlit: 0,
          sleeveMode: 'long', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'tailored',
        };
      }
      if (oId === 'parisian-trench-chic') {
        return {
          innerTop: { rMin: 2.3, rMax: 7.20, neckCut: 'scoop', thickness: 0.0052, hemFlare: 0.0, pattern: 'satin', color: trimHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          outerJacket: { rMin: 1.4, rMax: 8.42, neckCut: 'vneck', openFront: 0.28, thickness: 0.012, hemFlare: 0.016, lapels: true, buttons: true, pattern: 'tailored', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          pelvisBottom: { rMin: 0.0, rMax: 3.20, thickness: 0.0085, beltColor: goldHex, buckle: true, pattern: 'tailored', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'tailored', isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'long', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'tailored',
        };
      }
      if (oId === 'plaid-tiecrop-widejeans') {
        return {
          innerTop: { rMin: 4.15, rMax: 8.30, neckCut: 'vneck', thickness: 0.0066, hemFlare: 0.0, pattern: 'plaid', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.40, thickness: 0.0085, cargoBelt: true, pattern: 'denim', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'wide', isShorts: false, isBermuda: false, isCargo: true, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'short', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'plaid',
        };
      }
      if (oId === 'midnight-butterfly-flares') {
        return {
          innerTop: { rMin: 4.15, rMax: 7.55, neckCut: 'halter', thickness: 0.0064, hemFlare: 0.0, pattern: 'satin', color: '#1b181f', secondary: dressHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.38, thickness: 0.0082, buckle: true, beltColor: '#e0e6f2', pattern: 'leather', color: '#17151c', secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'flare', isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'none', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'satin',
        };
      }
      if (oId === 'boho-ivory-maxi') {
        return {
          innerTop: { rMin: 4.15, rMax: 7.55, neckCut: 'halter', thickness: 0.0065, hemFlare: 0.0, pattern: 'satin', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.40, thickness: 0.008, beltColor: '#1b181d', pattern: 'satin', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          trouserStyle: null, isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'none', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'satin',
        };
      }
      if (oId === 'argyle-mini-bolero') {
        return {
          innerTop: { rMin: 2.3, rMax: 7.40, neckCut: 'halter', thickness: 0.0065, hemFlare: 0.0, pattern: 'argyle', color: goldHex, secondary: dressHex, accent: '#ffffff', trim: trimHex },
          outerJacket: { rMin: 4.9, rMax: 8.35, neckCut: 'vneck', openFront: 0.42, thickness: 0.010, hemFlare: 0.0, pattern: 'satin', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          pelvisBottom: { rMin: 0.0, rMax: 2.45, thickness: 0.008, pattern: 'argyle', color: goldHex, secondary: dressHex, accent: '#ffffff', trim: trimHex },
          trouserStyle: null, isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'long', sleevePuffer: false, sleeveSheer: true, sleeveColor: dressHex, sleevePattern: 'satin',
        };
      }
      if (oId === 'grunge-stripe-shorts') {
        return {
          innerTop: { rMin: 2.95, rMax: 7.35, neckCut: 'offshoulder', thickness: 0.0118, hemFlare: 0.0, pattern: 'stripe', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.68, thickness: 0.0115, beltColor: '#8c909c', pattern: 'denim', color: '#1b1a1f', secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'shorts', isShorts: true, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'offshoulder', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'stripe',
        };
      }
      if (oId === 'athleisure-shrug-set') {
        return {
          innerTop: { rMin: 4.35, rMax: 7.25, neckCut: 'scoop', thickness: 0.0062, hemFlare: 0.0, pattern: 'solid', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: { rMin: 6.3, rMax: 8.30, neckCut: 'offshoulder', openFront: 0.45, thickness: 0.0085, hemFlare: 0.0, pattern: 'satin', color: accentHex, secondary: dressHex, accent: goldHex, trim: trimHex },
          pelvisBottom: { rMin: 0.0, rMax: 3.25, thickness: 0.0078, pattern: 'solid', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'shorts', isShorts: true, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'long', sleevePuffer: false, sleeveSheer: true, sleeveColor: accentHex, sleevePattern: 'satin',
        };
      }
      if (oId === 'ribbed-button-shirt') {
        return {
          innerTop: { rMin: 2.35, rMax: 8.35, neckCut: 'vneck', thickness: 0.0068, hemFlare: 0.0, pattern: 'ribbed', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.55, thickness: 0.0085, pattern: 'denim', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'tailored', isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'long', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'ribbed',
        };
      }
      if (oId === 'equestrian-tailored') {
        return {
          innerTop: { rMin: 2.35, rMax: 8.20, neckCut: 'vneck', thickness: 0.0052, hemFlare: 0.0, pattern: 'solid', color: '#faf6ef', secondary: dressHex, accent: accentHex, trim: trimHex },
          outerJacket: { rMin: 1.5, rMax: 8.40, neckCut: 'vneck', openFront: 0.22, thickness: 0.012, hemFlare: 0.014, lapels: true, buttons: true, pattern: 'tailored', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          pelvisBottom: { rMin: 0.0, rMax: 2.75, thickness: 0.0075, beltColor: goldHex, pattern: 'solid', color: '#f3ede3', secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'skinny', isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'long', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'tailored',
        };
      }
      if (oId === 'royal-court-baroque') {
        return {
          innerTop: { rMin: 2.2, rMax: 8.35, neckCut: 'vneck', thickness: 0.0056, hemFlare: 0.0, pattern: 'satin', color: trimHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          outerJacket: { rMin: 1.2, rMax: 8.45, neckCut: 'vneck', openFront: 0.26, thickness: 0.013, hemFlare: 0.022, lapels: true, buttons: true, pattern: 'brocade', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          pelvisBottom: { rMin: 0.0, rMax: 2.75, thickness: 0.0082, pattern: 'brocade', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'tailored', isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'bell', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'brocade',
        };
      }
      if (oId === 'daisy-denim-kid') {
        return {
          innerTop: { rMin: 2.5, rMax: 8.20, neckCut: 'crew', thickness: 0.0062, hemFlare: 0.0, pattern: 'solid', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.65, thickness: 0.0085, pattern: 'denim', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'wide', isShorts: false, isBermuda: false, isCargo: false, rolledCuff: true, skirtSlit: 0,
          sleeveMode: 'short', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'solid',
        };
      }
      if (oId === 'bunny-pajama-socks' || oId === 'silk-robe-pajamas') {
        const isBun = oId === 'bunny-pajama-socks';
        return {
          innerTop: { rMin: 2.5, rMax: isBun ? 8.15 : 7.15, neckCut: isBun ? 'crew' : 'sweetheart', thickness: 0.0060, hemFlare: 0.0, pattern: isBun ? 'bunny' : 'satin', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.65, thickness: 0.0075, pattern: 'satin', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'shorts', isShorts: true, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: isBun ? 'short' : 'none', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'solid',
        };
      }
      if (oId === 'kid-chef-apron' || oId === 'seamstress-linen-apron') {
        return {
          innerTop: { rMin: 2.2, rMax: 8.20, neckCut: 'scoop', thickness: 0.0066, hemFlare: 0.010, pattern: 'apron', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.65, thickness: 0.008, pattern: 'solid', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: oId === 'kid-chef-apron' ? 'shorts' : null,
          isShorts: oId === 'kid-chef-apron', isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'puff', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'solid',
        };
      }
      if (oId === 'cobalt-floral-sundress' || oId === 'riviera-resort-midi' || oId === 'riviera-crop-skirt' || oId === 'lace-nightgown' || oId === 'velvet-morning-robe') {
        const isCropR = oId === 'riviera-crop-skirt';
        return {
          innerTop: {
            rMin: isCropR ? 4.1 : 2.1,
            rMax: oId === 'riviera-crop-skirt' ? 7.8 : 7.1,
            neckCut: oId === 'lace-nightgown' ? 'sweetheart' : oId === 'velvet-morning-robe' ? 'vneck' : 'scoop',
            thickness: 0.0066,
            hemFlare: 0.0,
            pattern: oId === 'cobalt-floral-sundress' ? 'floral' : oId === 'lace-nightgown' ? 'lace' : 'satin',
            color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex,
          },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.85, thickness: 0.008, beltColor: oId === 'riviera-resort-midi' || oId === 'velvet-morning-robe' ? goldHex : null, pattern: 'satin', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          trouserStyle: null, isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: oId === 'velvet-morning-robe' ? 'long' : 'none',
          sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'satin',
        };
      }

      if (oId === 'mocha-tunic-slouch-boots') {
        return {
          innerTop: { rMin: 1.4, rMax: 7.12, neckCut: 'offshoulder', thickness: 0.0118, hemFlare: 0.010, pattern: 'taupe-ruched', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.38, thickness: 0.0124, pattern: 'taupe-ruched', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          trouserStyle: null, isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'offshoulder', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'taupe-ruched',
        };
      }
      if (oId === 'striped-shirt-cargo-mini') {
        return {
          innerTop: { rMin: 2.8, rMax: 8.35, neckCut: 'vneck', thickness: 0.0085, hemFlare: 0.004, pattern: 'vert-stripe', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.65, thickness: 0.0095, cargoBelt: true, pattern: 'denim', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: null, isShorts: false, isBermuda: false, isCargo: true, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'long', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'vert-stripe',
        };
      }
      if (oId === 'rose-toile-ruffle-gown') {
        return {
          innerTop: { rMin: 2.2, rMax: 7.12, neckCut: 'sweetheart', thickness: 0.0078, hemFlare: 0.010, pattern: 'rose-toile', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.55, thickness: 0.0084, pattern: 'rose-toile', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          trouserStyle: null, isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'none', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'rose-toile',
        };
      }
      if (oId === 'butter-leopard-hibiscus-set') {
        return {
          innerTop: { rMin: 4.45, rMax: 7.14, neckCut: 'sweetheart', thickness: 0.0075, hemFlare: 0.0, pattern: 'butter-hibiscus', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.45, thickness: 0.0085, pattern: 'butter-hibiscus', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          trouserStyle: null, isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0.56,
          sleeveMode: 'none', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'butter-hibiscus',
        };
      }
      if (oId === 'marigold-satin-cross-flares') {
        return {
          innerTop: { rMin: 3.9, rMax: 7.55, neckCut: 'halter', thickness: 0.0072, hemFlare: 0.016, pattern: 'marigold-satin', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.38, thickness: 0.0088, pattern: 'denim', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'flare', isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'none', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'marigold-satin',
        };
      }
      if (oId === 'leopard-pink-lace-maxi') {
        return {
          innerTop: { rMin: 2.2, rMax: 7.45, neckCut: 'halter', thickness: 0.0072, hemFlare: 0.0, pattern: 'leopard', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.50, thickness: 0.0085, beltColor: goldHex, pattern: 'leopard', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          trouserStyle: null, isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'none', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'leopard',
        };
      }
      if (oId === 'red-gingham-peplum-flares') {
        return {
          innerTop: { rMin: 2.9, rMax: 7.55, neckCut: 'halter', thickness: 0.0076, hemFlare: 0.044, pattern: 'red-gingham', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.75, thickness: 0.0088, pattern: 'denim', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'flare', isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'none', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'red-gingham',
        };
      }
      if (oId === 'sunset-hibiscus-oring-skirt') {
        return {
          innerTop: { rMin: 3.85, rMax: 7.50, neckCut: 'halter', thickness: 0.0072, hemFlare: 0.012, pattern: 'sunset-hibiscus', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.45, thickness: 0.0092, cargoBelt: true, pattern: 'denim', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: null, isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'none', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'sunset-hibiscus',
        };
      }
      if (oId === 'champagne-cowl-fur-shorts') {
        return {
          innerTop: { rMin: 3.1, rMax: 7.45, neckCut: 'cowl', thickness: 0.0074, hemFlare: 0.0, pattern: 'champagne-cowl', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.42, thickness: 0.0090, beltColor: goldHex, pattern: 'denim', color: goldHex, secondary: dressHex, accent: accentHex, trim: trimHex },
          trouserStyle: 'shorts', isShorts: true, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'none', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'champagne-cowl',
        };
      }
      if (oId === 'chocolate-beaded-honolulu-gown') {
        return {
          innerTop: { rMin: 2.2, rMax: 7.35, neckCut: 'halter', thickness: 0.0074, hemFlare: 0.0, pattern: 'honolulu-beaded', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          outerJacket: null,
          pelvisBottom: { rMin: 0.0, rMax: 2.55, thickness: 0.0085, pattern: 'honolulu-beaded', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
          trouserStyle: null, isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false, skirtSlit: 0,
          sleeveMode: 'none', sleevePuffer: false, sleeveSheer: false, sleeveColor: dressHex, sleevePattern: 'honolulu-beaded',
        };
      }

      // Royal Couture Ballgowns & Bridal Gown (elevated sculpted corset bodice over neck/collarbone skin!)
      const isOffSh = oId === 'versailles-ivory-gown' || oId === 'bridal-lace-gown';
      return {
        innerTop: {
          rMin: 2.2,
          rMax: isOffSh || oId === 'rose-velvet-gala' ? 7.10 : oId === 'imperial-gold-crimson' ? 7.95 : 7.25,
          neckCut: oId === 'midnight-opera-slip' ? 'cowl' : isOffSh ? 'sweetheart' : 'sweetheart',
          thickness: 0.0075,
          hemFlare: 0.012,
          pattern: oId === 'bridal-lace-gown' ? 'lace' : (oId === 'midnight-opera-slip' ? 'satin' : 'brocade'),
          color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex,
        },
        outerJacket: null,
        pelvisBottom: { rMin: 0.0, rMax: 2.65, thickness: 0.008, pattern: 'satin', color: dressHex, secondary: goldHex, accent: accentHex, trim: trimHex },
        trouserStyle: null, isShorts: false, isBermuda: false, isCargo: false, rolledCuff: false,
        skirtSlit: oId === 'imperial-gold-crimson' ? 0.56 : 0,
        sleeveMode: isOffSh ? 'offshoulder' : oId === 'riviera-sky-gown' ? 'long' : oId === 'imperial-gold-crimson' ? 'bell' : 'none',
        sleevePuffer: false, sleeveSheer: oId === 'bridal-lace-gown',
        sleeveColor: oId === 'bridal-lace-gown' ? trimHex : dressHex,
        sleevePattern: oId === 'bridal-lace-gown' ? 'lace' : 'brocade',
      };
    }

    function normalizeSpecLayers(spec) {
      if (!spec) return spec;
      const it = spec.innerTop;
      const pb = spec.pelvisBottom;
      const oj = spec.outerJacket;
      if (it && pb && it.rMin < pb.rMax) {
        if (pb.rMax >= 2.85) {
          it.thickness = Math.max(it.thickness || 0.0114, 0.0114);
          pb.thickness = Math.max(pb.thickness || 0.0148, it.thickness + 0.0034);
        } else {
          pb.thickness = Math.max(pb.thickness || 0.0114, 0.0114);
          it.thickness = Math.max(it.thickness || 0.0148, pb.thickness + 0.0034);
        }
      } else {
        if (it) it.thickness = Math.max(it.thickness || 0.0122, 0.0122);
        if (pb) pb.thickness = Math.max(pb.thickness || 0.0124, 0.0124);
      }
      if (oj) {
        const baseMax = Math.max(it ? it.thickness : 0.012, pb ? pb.thickness : 0.012);
        oj.thickness = Math.max(oj.thickness || 0.0185, baseMax + 0.0042, oj.puffer ? 0.022 : 0.0185);
      }
      return spec;
    }

    const wornSpec = normalizeSpecLayers(resolveWornOutfitSpec());

    // Dedicated Lower Garment & Skirt Material (keeps denim/fishnet/floral skirts & separates bottoms independent!)
    let lowerKind = null;
    if (isSeparatesRoyal && sepBot) {
      lowerKind = sepBot.pattern || 'solid';
    } else if (outfitPal.outfitId === 'grunge-stripe-shorts') lowerKind = 'fishnet';
    else if (outfitPal.outfitId === 'cobalt-floral-sundress') lowerKind = 'floral-skirt';
    else if (outfitPal.outfitId === 'argyle-mini-bolero') lowerKind = 'argyle-skirt';
    else if (outfitPal.outfitId === 'boho-ivory-maxi') lowerKind = 'boho-skirt';
    else if (outfitPal.outfitId === 'daisy-denim-kid') lowerKind = 'daisy-denim';
    else if (outfitPal.outfitId === 'turtleneck-leather-midi') lowerKind = 'leather';
    else if (outfitPal.outfitId === 'parachute-cargo-puffer') lowerKind = 'cargo';
    else if (outfitPal.outfitId === 'preppy-cardigan-tennis') lowerKind = 'pleat';
    else if (outfitPal.outfitId === 'coquette-corset-mini' || outfitPal.outfitId === 'slip-moto-jacket' || outfitPal.outfitId === 'satin-drape-slit-gown' || outfitPal.outfitId === 'oversized-hoodie-biker') lowerKind = 'satin';
    else if (outfitPal.outfitId === 'tailored-double-suit') lowerKind = 'tailored';
    else if (outfitPal.outfitId === 'striped-shirt-cargo-mini') lowerKind = 'charcoal-cargo-denim';
    else if (outfitPal.outfitId === 'marigold-satin-cross-flares') lowerKind = 'cross-flare-denim';
    else if (outfitPal.outfitId === 'leopard-pink-lace-maxi') lowerKind = 'leopard-pink-lace';
    else if (outfitPal.outfitId === 'rose-toile-ruffle-gown') lowerKind = 'rose-toile';
    else if (outfitPal.outfitId === 'butter-leopard-hibiscus-set') lowerKind = 'butter-hibiscus';
    else if (outfitPal.outfitId === 'chocolate-beaded-honolulu-gown') lowerKind = 'honolulu-beaded';
    else if (outfitPal.outfitId === 'champagne-cowl-fur-shorts') lowerKind = 'fur-trim-denim';
    else if (outfitPal.outfitId === 'mocha-tunic-slouch-boots') lowerKind = 'solid';
    else if (
      outfitPal.outfitId === 'shearling-flare-jeans' ||
      outfitPal.outfitId === 'midnight-butterfly-flares' ||
      outfitPal.outfitId === 'plaid-tiecrop-widejeans' ||
      outfitPal.outfitId === 'chore-jacket-widejeans' ||
      outfitPal.outfitId === 'ribbed-button-shirt' ||
      outfitPal.outfitId === 'bunny-pajama-socks' ||
      outfitPal.outfitId === 'kid-chef-apron' ||
      outfitPal.outfitId === 'red-gingham-peplum-flares' ||
      outfitPal.outfitId === 'sunset-hibiscus-oring-skirt'
    ) lowerKind = 'denim';

    let lowerGarmentMat = fabricMat;
    if (lowerKind) {
      const lowPrimary = isSeparatesRoyal ? outfitPal.topColor : dressHex;
      const lowSecondary = isSeparatesRoyal
        ? outfitPal.bottomColor
        : (outfitPal.outfitId === 'midnight-butterfly-flares' ? '#17151c' : outfitPal.outfitId === 'satin-drape-slit-gown' || outfitPal.outfitId === 'mocha-tunic-slouch-boots' ? dressHex : goldHex);
      const lKey = 'lowV3|' + lowerKind + '|' + lowPrimary + '|' + lowSecondary + '|' + accentHex + '|' + lookInfo.skinHex;
      const lTex = _sharedTexCache[lKey] || (_sharedTexCache[lKey] = markShared(createLowerOutfitTexture(lowerKind, lowPrimary, lowSecondary, accentHex, lookInfo.skinHex, 256)));
      const useDenimBump = lowerKind === 'denim' || lowerKind === 'daisy-denim';
      const useLeatherBump = lowerKind === 'leather';
      const lowerBumpTex = useDenimBump
        ? (_sharedTexCache['bump|denim'] || (_sharedTexCache['bump|denim'] = markShared(createFabricBumpTexture('denim'))))
        : useLeatherBump
          ? (_sharedTexCache['bump|leather'] || (_sharedTexCache['bump|leather'] = markShared(createFabricBumpTexture('leather'))))
          : null;
      const isWideLowerOpening =
        wornSpec.trouserStyle === 'flare' ||
        wornSpec.trouserStyle === 'wide' ||
        wornSpec.isShorts ||
        wornSpec.isBermuda ||
        Boolean(sepBot && (sepBot.flare || sepBot.kind === 'shorts'));
      const useSkirtLowerSide = !(isWearableRoyalOutfit && !isSeparatesRoyal && lowerKind !== 'floral-skirt' && lowerKind !== 'argyle-skirt' && lowerKind !== 'boho-skirt' && lowerKind !== 'pleat')
        || Boolean(sepBot && sepBot.kind === 'skirt')
        || isWideLowerOpening
        || lowerKind === 'floral-skirt' || lowerKind === 'argyle-skirt' || lowerKind === 'boho-skirt' || lowerKind === 'pleat';
      const lowerSide = useSkirtLowerSide ? THREE.DoubleSide : THREE.FrontSide;
      lowerGarmentMat = (!isNPC && (useLeatherBump || lowerKind === 'satin'))
        ? new THREE.MeshPhysicalMaterial({
            map: lTex,
            bumpMap: lowerBumpTex || null,
            bumpScale: useLeatherBump ? 0.011 : 0,
            roughness: useLeatherBump ? 0.28 : 0.36,
            metalness: useLeatherBump ? 0.12 : 0.06,
            sheen: lowerKind === 'satin' ? 0.36 : 0.0,
            sheenRoughness: 0.45,
            sheenColor: new THREE.Color(blendHexColors(lowSecondary, '#ffffff', 0.4)),
            clearcoat: useLeatherBump ? 0.48 : 0.0,
            clearcoatRoughness: 0.26,
            envMapIntensity: useLeatherBump ? 0.45 : 0.32,
            side: lowerSide,
          })
        : getCachedStdMat('lowMatV3|' + (lTex.uuid || lKey) + (useDenimBump ? '|db' : useLeatherBump ? '|lb' : '') + (lowerSide === THREE.DoubleSide ? '|ds' : '|fs'), {
            map: lTex,
            bumpMap: lowerBumpTex || null,
            bumpScale: useDenimBump || useLeatherBump ? 0.011 : 0,
            roughness: useLeatherBump ? 0.30 : lowerKind === 'satin' ? 0.40 : 0.74,
            metalness: useLeatherBump ? 0.12 : lowerKind === 'satin' ? 0.06 : 0.02,
            envMapIntensity: useLeatherBump ? 0.38 : 0.22,
            side: lowerSide,
          });
    }

    let hosieryMat = null;
    if (role === 'royal' && (acc.socks === 'sheer-tights' || acc.socks === 'fishnet-tights')) {
      const hKind = acc.socks === 'fishnet-tights' ? 'fishnet' : 'sheer-tights';
      const hKey = 'hosiery|' + hKind + '|' + lookInfo.skinHex;
      const hTex = _sharedTexCache[hKey] || (_sharedTexCache[hKey] = markShared(createLowerOutfitTexture(hKind, dressHex, goldHex, accentHex, lookInfo.skinHex, 256)));
      hosieryMat = getCachedStdMat('hosieryMat|' + hKey, {
        map: hTex,
        roughness: 0.48,
        metalness: 0.02,
      });
    }

    const nailColorObj = (A && Array.isArray(A.NAIL_COLORS) && A.NAIL_COLORS.find(function (nc) { return nc.id === acc.nailColor; })) || null;
    const nailHex = (nailColorObj && nailColorObj.hex) || '#f4d9cf';
    const isFrenchTipNail = acc.nailColor === 'french-tip' || acc.nailColor === 'tortoise-french';
    const nailMat = getCachedStdMat('nailMat|' + acc.nailColor + '|' + nailHex, {
      color: new THREE.Color(acc.nailColor === 'french-tip' ? '#f2c6ce' : acc.nailColor === 'tortoise-french' ? '#f2d5c4' : nailHex),
      roughness: 0.14,
      metalness: acc.nailColor === 'champagne-gold' ? 0.68 : 0.08,
    });
    const frenchTipMat = isFrenchTipNail
      ? getCachedStdMat('nailTip|' + acc.nailColor, {
          color: acc.nailColor === 'tortoise-french' ? 0x643214 : 0xfff8f4,
          roughness: 0.14,
          metalness: 0.05,
        })
      : null;

    const swimFabricMat = getCachedStdMat('swimMatV2|' + (swimTex.uuid || swimKey) + '|' + lookInfo.bodyGlow, {
      map: swimTex,
      roughness: Math.max(0.24, 0.46 - bodyGlowFactor * 0.18),
      metalness: 0.04,
      envMapIntensity: 0.28 + bodyGlowFactor * 0.16,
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

    const hairCardMat = isNPC
      ? getCachedStdMat('hcardV3|' + (hairTex.uuid || lookInfo.hairRootHex), {
          map: hairTex,
          bumpMap: hairBumpTex,
          bumpScale: 0.008,
          roughness: 0.58,
          metalness: 0.02,
          envMapIntensity: 0.18,
          alphaTest: 0.28,
          side: THREE.DoubleSide,
        })
      : new THREE.MeshPhysicalMaterial({
          map: hairTex,
          bumpMap: hairBumpTex,
          bumpScale: 0.011,
          roughness: 0.54,
          metalness: 0.02,
          sheen: 0.28,
          sheenRoughness: 0.50,
          sheenColor: new THREE.Color(lookInfo.hairHighlightHex),
          envMapIntensity: 0.18,
          alphaTest: 0.28,
          side: THREE.DoubleSide,
        });

    const hairCapMat = isNPC
      ? getCachedStdMat('hcapV3|' + (hairCapTex.uuid || lookInfo.hairRootHex), {
          map: hairCapTex,
          bumpMap: hairBumpTex,
          bumpScale: 0.008,
          roughness: 0.58,
          metalness: 0.02,
          envMapIntensity: 0.16,
        })
      : new THREE.MeshPhysicalMaterial({
          map: hairCapTex,
          bumpMap: hairBumpTex,
          bumpScale: 0.010,
          roughness: 0.54,
          metalness: 0.02,
          sheen: 0.26,
          sheenRoughness: 0.52,
          sheenColor: new THREE.Color(lookInfo.hairHighlightHex),
          envMapIntensity: 0.18,
        });

    const babyHairMat = getCachedStdMat('babyMatV1|' + (babyHairTex.uuid || babyHairKey), {
      map: babyHairTex,
      roughness: 0.58,
      metalness: 0.02,
      envMapIntensity: 0.16,
      alphaTest: 0.14,
      side: THREE.DoubleSide,
    });

    const hairSolidMat = hairCapMat;

    const gloveMat =
      role === 'guard'
        ? trimMat
        : acc.gloves === 'noir-satin'
          ? getCachedStdMat('glove|noir', { color: 0x221d24, roughness: 0.36 })
          : acc.gloves === 'ivory-opera'
            ? getCachedStdMat('glove|ivory', { color: 0xf7f1e8, roughness: 0.36 })
            : acc.gloves === 'leather-moto'
              ? getCachedStdMat('glove|moto', { color: 0x1a171d, roughness: 0.28, metalness: 0.14 })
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
            : acc.shoes === 'polka-socks'
              ? new THREE.Color('#fff5f9')
              : acc.shoes === 'rain-boots'
                ? new THREE.Color('#f4c430')
                : acc.shoes === 'white-lace-boots' || acc.shoes === 'white-chunky-platforms'
                  ? new THREE.Color('#f6f4f0')
                  : acc.shoes === 'mocha-slouch-boots'
                    ? new THREE.Color('#7c6555')
                    : acc.shoes === 'pink-orchid-heels'
                      ? new THREE.Color('#f04c98')
                      : acc.shoes === 'yellow-orchid-mules'
                        ? new THREE.Color('#f2d65e')
                        : acc.shoes === 'leopard-shell-heels'
                          ? new THREE.Color('#f792bc')
                          : acc.shoes === 'red-bow-heels'
                            ? new THREE.Color('#c81e2c')
                            : acc.shoes === 'coral-feather-heels'
                              ? new THREE.Color('#eb4a38')
                              : acc.shoes === 'cream-yeti-boots'
                                ? new THREE.Color('#f2eadc')
                                : acc.shoes === 'gold-gladiator-heels'
                                  ? new THREE.Color('#dfc06e')
                                  : acc.shoes === 'thigh-boots' || acc.shoes === 'platform-heels' || acc.shoes === 'chelsea-boots'
                                    ? new THREE.Color('#19181d')
                                    : acc.shoes === 'mary-janes' || acc.shoes === 'chunky-loafers'
                                      ? new THREE.Color('#211920')
                                      : acc.shoes === 'chunky-sneakers'
                                        ? new THREE.Color('#ece9e4')
                                        : acc.shoes === 'retro-runners'
                                          ? new THREE.Color('#d8cfc4')
                                          : acc.shoes === 'riding-boots'
                                            ? new THREE.Color('#2a1e1a')
                                            : acc.shoes === 'satin-mules'
                                              ? new THREE.Color(dressHex || '#f2e4da')
                                              : dressGold.clone().lerp(new THREE.Color('#23181d'), 0.34);

    const isBarefootRoyal = acc.shoes === 'barefoot' && role === 'royal';
    const isPatentShoe = acc.shoes === 'mary-janes' || acc.shoes === 'chunky-loafers' || acc.shoes === 'thigh-boots' || acc.shoes === 'rain-boots' || acc.shoes === 'red-bow-heels';
    const isMatteSuedeBoot = acc.shoes === 'mocha-slouch-boots' || acc.shoes === 'cream-yeti-boots';
    const shoeMat = getCachedStdMat('shoeV3|' + shoeColor.getHexString() + '|' + (isBarefootRoyal ? 'b' : acc.shoes === 'polka-socks' ? 'sk' : isMatteSuedeBoot ? 'sd' : acc.shoes === 'gold-gladiator-heels' ? 'gd' : isPatentShoe ? 'pt' : 's'), {
      color: shoeColor,
      roughness: isBarefootRoyal ? 0.58 : acc.shoes === 'polka-socks' ? 0.85 : isMatteSuedeBoot ? 0.90 : acc.shoes === 'gold-gladiator-heels' ? 0.22 : acc.shoes === 'chunky-sneakers' || acc.shoes === 'retro-runners' ? 0.48 : acc.shoes === 'platform-heels' || acc.shoes === 'white-chunky-platforms' ? 0.44 : isPatentShoe ? 0.16 : 0.26,
      metalness: isBarefootRoyal || acc.shoes === 'polka-socks' || isMatteSuedeBoot ? 0.02 : acc.shoes === 'gold-gladiator-heels' ? 0.84 : acc.shoes === 'chunky-sneakers' || acc.shoes === 'retro-runners' ? 0.06 : isPatentShoe ? 0.18 : 0.28,
    });

    // Soft Feathered Radial Ground Contact Shadow (replaces solid hard grey circle)
    const shadowGeo = getCachedGeo('contactShadowSoft', function () {
      const g = new THREE.CircleGeometry(0.30, 20);
      g.rotateX(-Math.PI / 2);
      return g;
    });
    const shadowTex = _sharedTexCache['contactShadowTex'] || (_sharedTexCache['contactShadowTex'] = markShared((function () {
      const sc = document.createElement('canvas');
      sc.width = 128;
      sc.height = 128;
      const sctx = sc.getContext('2d');
      const sg = sctx.createRadialGradient(64, 64, 4, 64, 64, 62);
      sg.addColorStop(0, 'rgba(18, 12, 16, 0.44)');
      sg.addColorStop(0.52, 'rgba(18, 12, 16, 0.20)');
      sg.addColorStop(1, 'rgba(18, 12, 16, 0.0)');
      sctx.fillStyle = sg;
      sctx.fillRect(0, 0, 128, 128);
      const st = new THREE.CanvasTexture(sc);
      st.needsUpdate = true;
      return st;
    })()));
    const shadowMat = _sharedMatCache['contactShadowSoftMat'] || (_sharedMatCache['contactShadowSoftMat'] = markShared(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    ));
    const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
    contactShadow.scale.set(hipScale * 0.85, 1, hipScale * 0.92);
    contactShadow.position.y = 0.004;
    root.add(contactShadow);

    const rig = new THREE.Group();
    rig.scale.set(1, heightScale, 1);
    root.add(rig);

    // 7.5-Head Adult Couture vs 5.5-Head Child Proportions + True Heel Elevation Grounding
    const legLen = (isChild ? 0.82 : 0.94) * legScale;
    const isFlatShoe =
      acc.shoes === 'chunky-sneakers' ||
      acc.shoes === 'retro-runners' ||
      acc.shoes === 'white-lace-boots' ||
      acc.shoes === 'chelsea-boots' ||
      acc.shoes === 'chunky-loafers' ||
      acc.shoes === 'mary-janes' ||
      acc.shoes === 'ivory-slippers' ||
      acc.shoes === 'polka-socks' ||
      acc.shoes === 'rain-boots' ||
      ((isMaleChar || isTailoredCoat || role === 'nurse' || role === 'maid' || isChild) &&
        acc.shoes !== 'strappy-heels' &&
        acc.shoes !== 'platform-heels' &&
        acc.shoes !== 'white-chunky-platforms' &&
        acc.shoes !== 'thigh-boots' &&
        acc.shoes !== 'mocha-slouch-boots');
    const isOpenToeSandal = role === 'royal' && acc.shoes !== 'barefoot' && (
      acc.shoes === 'riviera-sandals' ||
      acc.shoes === 'strappy-heels' ||
      acc.shoes === 'white-chunky-platforms' ||
      acc.shoes === 'pink-orchid-heels' ||
      acc.shoes === 'yellow-orchid-mules' ||
      acc.shoes === 'leopard-shell-heels' ||
      acc.shoes === 'red-bow-heels' ||
      acc.shoes === 'coral-feather-heels' ||
      acc.shoes === 'gold-gladiator-heels'
    );
    const isBoot =
      role === 'guard' ||
      role === 'chauffeur' ||
      acc.shoes === 'riding-boots' ||
      acc.shoes === 'chelsea-boots' ||
      acc.shoes === 'white-lace-boots' ||
      acc.shoes === 'thigh-boots' ||
      acc.shoes === 'mocha-slouch-boots' ||
      acc.shoes === 'cream-yeti-boots' ||
      acc.shoes === 'rain-boots';
    const isThighBoot = acc.shoes === 'thigh-boots' || acc.shoes === 'mocha-slouch-boots';
    const isAnkleBoot = acc.shoes === 'chelsea-boots' || acc.shoes === 'white-lace-boots';
    const shoeHeelLift =
      (isBarefootRoyal || acc.shoes === 'polka-socks') ? 0.0
        : acc.shoes === 'ivory-slippers' ? 0.006
          : isFlatShoe ? ((isMaleChar || isTailoredCoat || role === 'nurse' || role === 'maid' || isChild) ? 0.012 : 0.018)
            : acc.shoes === 'satin-mules' || acc.shoes === 'yellow-orchid-mules' || acc.shoes === 'leopard-shell-heels' ? 0.034
              : acc.shoes === 'riviera-sandals' || acc.shoes === 'cream-yeti-boots' ? 0.040
                : acc.shoes === 'platform-heels' || acc.shoes === 'white-chunky-platforms' ? 0.056
                  : 0.048;
    const pelvisY = legLen + shoeHeelLift;

    // 1. Articulated Sculpted Thigh + Knee Joint + Calf + Lofted 3D Anatomical Feet & Shoes
    const thighR = 0.065 * Math.min(1.24, Math.max(0.84, body.thighs || hipScale));
    const thighLen = legLen * 0.48;
    const shinLen = legLen - thighLen;
    const isTrousers =
      isTailoredCoat ||
      Boolean(wornSpec.trouserStyle && !wornSpec.isShorts && !wornSpec.isBermuda) ||
      (isSeparatesRoyal && sepBot && sepBot.kind === 'pants') ||
      outfitPal.outfitId === 'parisian-trench-chic' ||
      outfitPal.outfitId === 'equestrian-tailored' ||
      outfitPal.outfitId === 'shearling-flare-jeans' ||
      outfitPal.outfitId === 'midnight-butterfly-flares' ||
      outfitPal.outfitId === 'marigold-satin-cross-flares' ||
      outfitPal.outfitId === 'red-gingham-peplum-flares' ||
      outfitPal.outfitId === 'plaid-tiecrop-widejeans' ||
      outfitPal.outfitId === 'chore-jacket-widejeans' ||
      outfitPal.outfitId === 'athleisure-shrug-set' ||
      outfitPal.outfitId === 'royal-court-baroque' ||
      outfitPal.outfitId === 'ribbed-button-shirt' ||
      outfitPal.outfitId === 'daisy-denim-kid' ||
      outfitPal.outfitId === 'tailored-double-suit' ||
      outfitPal.outfitId === 'parachute-cargo-puffer';
    const isShorts = wornSpec.isShorts || (isSeparatesRoyal && sepBot && sepBot.kind === 'shorts' && sepBot.id !== 'tailored-pleated-bermuda');
    const isBermuda = wornSpec.isBermuda || (isSeparatesRoyal && sepBot && sepBot.id === 'tailored-pleated-bermuda');
    const trouserShellStyle =
      wornSpec.trouserStyle ||
      (outfitPal.outfitId === 'plaid-tiecrop-widejeans' || outfitPal.outfitId === 'chore-jacket-widejeans' || outfitPal.outfitId === 'daisy-denim-kid'
        ? 'wide'
        : outfitPal.outfitId === 'shearling-flare-jeans' || outfitPal.outfitId === 'midnight-butterfly-flares' || outfitPal.outfitId === 'marigold-satin-cross-flares' || outfitPal.outfitId === 'red-gingham-peplum-flares'
          ? 'flare'
          : isBermuda
            ? 'bermuda'
            : isShorts
              ? 'shorts'
              : 'tailored');
    const shinFlareStyle = trouserShellStyle === 'wide' || trouserShellStyle === 'cargo'
      ? 'wide'
      : trouserShellStyle === 'flare'
        ? 'flare'
        : 'std';
    const isFishnet = outfitPal.outfitId === 'grunge-stripe-shorts';

    const shoeStyleName = isBarefootRoyal
      ? 'barefoot'
      : isOpenToeSandal
        ? 'sandalFootbed'
        : acc.shoes === 'platform-heels' || acc.shoes === 'white-chunky-platforms'
          ? 'platform'
          : !isFlatShoe
            ? 'heel'
            : (acc.shoes === 'chunky-sneakers' || acc.shoes === 'retro-runners' || acc.shoes === 'white-lace-boots' || acc.shoes === 'chelsea-boots' || acc.shoes === 'rain-boots' || acc.shoes === 'riding-boots')
              ? 'sneaker'
              : 'flat';
    const sharedPumpGeo = getCachedGeo('pumpV5|' + shoeStyleName + '|' + shoeHeelLift.toFixed(3), function () {
      return buildSculptedFootGeometry(1, shoeStyleName, shoeHeelLift);
    });
    const thighBootGeo = isThighBoot ? getCachedGeo('tbootTopV2|' + thighR.toFixed(3) + '|' + thighLen.toFixed(3), function () {
      return new THREE.CylinderGeometry(thighR * 0.85, thighR * 0.68, thighLen * 0.44, 16);
    }) : null;

    const naturalToenailMat = getCachedStdMat('natToenail|' + lookInfo.skinHex, {
      color: new THREE.Color(blendHexColors(lookInfo.skinHex || '#f0cbb4', '#f7e5de', 0.48)),
      roughness: 0.22,
      metalness: 0.04,
    });
    const activeToenailMat = (acc.nailColor && acc.nailColor !== 'bare') ? nailMat : naturalToenailMat;

    const swimHideMeshes = [];
    const swimLegMeshes = [];
    const swimArmMeshes = [];
    const swimFootMeshes = [];

    function makeLeg(side) {
      const hipPivot = new THREE.Group();
      hipPivot.position.set(side * 0.082 * (0.62 + hipScale * 0.38), pelvisY, 0);

      const thighGeo = getCachedGeo('thighV3|' + side + '|' + thighR.toFixed(3) + '|' + thighLen.toFixed(3) + '|' + legDef.toFixed(2) + '|' + muscleScale.toFixed(2), function () {
        return buildSculptedThighGeometry(side, thighR, thighLen, legDef, muscleScale);
      });
      const shinGeo = getCachedGeo('shinV3|' + side + '|' + thighR.toFixed(3) + '|' + shinLen.toFixed(3) + '|' + (isWearableRoyalOutfit ? 'std' : shinFlareStyle) + '|' + calfScale.toFixed(2) + '|' + legDef.toFixed(2) + '|' + muscleScale.toFixed(2), function () {
        return buildSculptedShinGeometry(side, thighR, shinLen, isWearableRoyalOutfit ? 'std' : shinFlareStyle, calfScale, legDef, muscleScale);
      });
      const barefootGeo = getCachedGeo('barefootGeoV5|' + side + (isOpenToeSandal ? '|sd|' + shoeHeelLift.toFixed(3) : ''), function () {
        return buildSculptedFootGeometry(side, isOpenToeSandal ? 'sandalFootbed' : 'barefoot', isOpenToeSandal ? shoeHeelLift : 0.0);
      });
      const activeFootGeo = isBarefootRoyal ? barefootGeo : sharedPumpGeo;

      const useLegTrouserSkin = !isWearableRoyalOutfit && (isTrousers || isFishnet);
      const thighBaseMat =
        role === 'guard'
          ? trimMat
          : (isFishnet && isWearableRoyalOutfit) || useLegTrouserSkin
            ? lowerGarmentMat
            : (role === 'royal' && hosieryMat)
              ? hosieryMat
              : thighSkinMat;
      const shinBaseMat =
        role === 'guard'
          ? trimMat
          : (isFishnet && isWearableRoyalOutfit) || useLegTrouserSkin
            ? lowerGarmentMat
            : (role === 'royal' && hosieryMat)
              ? hosieryMat
              : shinSkinMat;
      const thighMesh = new THREE.Mesh(thighGeo, thighBaseMat);
      hipPivot.add(thighMesh);

      const useWornTrouserShells = isWearableRoyalOutfit && (isTrousers || isShorts || isBermuda);
      if (useWornTrouserShells) {
        const shThStyle = isBermuda ? 'bermuda' : isShorts ? 'shorts' : trouserShellStyle;
        const tThighGeo = getCachedGeo('trThighV3|' + side + '|' + thighR.toFixed(3) + '|' + thighLen.toFixed(3) + '|' + shThStyle + '|' + muscleScale.toFixed(2), function () {
          return buildTrouserThighShellGeometry(side, thighR, thighLen, shThStyle, muscleScale);
        });
        const trouserThighMesh = new THREE.Mesh(tThighGeo, lowerGarmentMat);
        trouserThighMesh.castShadow = castCharShadow;
        trouserThighMesh.receiveShadow = true;
        hipPivot.add(trouserThighMesh);
        swimHideMeshes.push(trouserThighMesh);

        if (wornSpec.isCargo) {
          const pocketGeo = getCachedGeo('cargoPocketG|' + thighR.toFixed(3), function () {
            return new THREE.BoxGeometry(0.024, thighLen * 0.30, thighR * 1.15);
          });
          const pocket = new THREE.Mesh(pocketGeo, lowerGarmentMat);
          pocket.castShadow = false;
          pocket.position.set(side * (thighR + 0.020), -thighLen * 0.48, 0.004);
          hipPivot.add(pocket);
          swimHideMeshes.push(pocket);
        }
        if (outfitPal.outfitId === 'champagne-cowl-fur-shorts') {
          const furCuffMat = getCachedStdMat('furShortCuffMat', { color: 0xe6d2b5, roughness: 0.96 });
          const furRing = new THREE.Mesh(
            getCachedGeo('shortsFurCuffG|' + thighR.toFixed(3), function () { return new THREE.TorusGeometry(thighR * 1.02, 0.015, 7, 16); }),
            furCuffMat
          );
          furRing.castShadow = false;
          furRing.rotation.x = Math.PI * 0.5;
          furRing.position.set(0, -thighLen * 0.43, 0.002);
          hipPivot.add(furRing);
          swimHideMeshes.push(furRing);
        }
      } else if (isShorts) {
        const shortsLegMesh = new THREE.Mesh(
          getCachedGeo('shortsLeg|' + thighR.toFixed(3) + '|' + thighLen.toFixed(3), function () {
            return new THREE.CylinderGeometry(thighR * 1.04, thighR * 0.90, thighLen * 0.44, 12);
          }),
          lowerGarmentMat
        );
        shortsLegMesh.castShadow = false;
        shortsLegMesh.position.y = -thighLen * 0.22;
        hipPivot.add(shortsLegMesh);
        swimHideMeshes.push(shortsLegMesh);
      }

      if (isThighBoot && thighBootGeo) {
        const tbMesh = new THREE.Mesh(thighBootGeo, shoeMat);
        tbMesh.position.y = -thighLen * 0.76;
        hipPivot.add(tbMesh);
        swimHideMeshes.push(tbMesh);
      }

      const kneePivot = new THREE.Group();
      kneePivot.position.set(0, -thighLen, 0);
      hipPivot.add(kneePivot);

      const shinMesh = new THREE.Mesh(shinGeo, shinBaseMat);
      kneePivot.add(shinMesh);
      swimLegMeshes.push(
        { mesh: thighMesh, origMat: thighBaseMat, skinSwimMat: thighSkinMat },
        { mesh: shinMesh, origMat: shinBaseMat, skinSwimMat: shinSkinMat }
      );

      if (useWornTrouserShells && isTrousers && !isShorts && !isBermuda) {
        const tShinGeo = getCachedGeo('trShinV3|' + side + '|' + thighR.toFixed(3) + '|' + shinLen.toFixed(3) + '|' + trouserShellStyle + '|' + calfScale.toFixed(2) + '|' + muscleScale.toFixed(2), function () {
          return buildTrouserShinShellGeometry(side, thighR, shinLen, trouserShellStyle, calfScale, muscleScale);
        });
        const trouserShinMesh = new THREE.Mesh(tShinGeo, lowerGarmentMat);
        trouserShinMesh.castShadow = castCharShadow;
        trouserShinMesh.receiveShadow = true;
        kneePivot.add(trouserShinMesh);
        swimHideMeshes.push(trouserShinMesh);

        if (wornSpec.isCargo) {
          const shinPocketGeo = getCachedGeo('cargoShinPocket|' + thighR.toFixed(3), function () {
            return new THREE.BoxGeometry(0.020, shinLen * 0.24, thighR * 0.92);
          });
          const sPocket = new THREE.Mesh(shinPocketGeo, lowerGarmentMat);
          sPocket.castShadow = false;
          sPocket.position.set(side * (thighR * 0.95 + 0.016), -shinLen * 0.36, 0.004);
          kneePivot.add(sPocket);
          swimHideMeshes.push(sPocket);
        }
        if (wornSpec.rolledCuff) {
          const cuffMat = getCachedStdMat('rolledDenimCuff', { color: 0xecf2fa, roughness: 0.78 });
          const rolled = new THREE.Mesh(
            getCachedGeo('rolledCuffG|' + thighR.toFixed(3), function () { return new THREE.TorusGeometry(thighR * 0.88, 0.010, 6, 16); }),
            cuffMat
          );
          rolled.castShadow = false;
          rolled.rotation.x = Math.PI * 0.5;
          rolled.position.set(0, -shinLen + 0.032, 0);
          kneePivot.add(rolled);
          swimHideMeshes.push(rolled);
        }
      }

      // 3D Socks, Lace Ruffles & Knit Leg Warmers
      if (role === 'royal' && !isTrousers && (!isBoot || isAnkleBoot) && acc.shoes !== 'barefoot' && acc.shoes !== 'polka-socks' && acc.socks && acc.socks !== 'none' && acc.socks !== 'sheer-tights' && acc.socks !== 'fishnet-tights') {
        if (acc.socks === 'leg-warmers') {
          const lwMat = getCachedStdMat('sock|legwarmer', { color: 0xf4efe8, roughness: 0.88 });
          const lwMesh = new THREE.Mesh(
            getCachedGeo('legWarmerV2|' + side + '|' + thighR.toFixed(3) + '|' + shinLen.toFixed(3) + '|' + calfScale.toFixed(2) + '|' + muscleScale.toFixed(2), function () {
              return buildTrouserShinShellGeometry(side, thighR, shinLen, 'legwarmer', calfScale, muscleScale);
            }),
            lwMat
          );
          lwMesh.castShadow = false;
          kneePivot.add(lwMesh);
          swimHideMeshes.push(lwMesh);
        } else if (acc.socks === 'knee-high') {
          const khMat = getCachedStdMat('sock|kneehigh', { color: 0x201d26, roughness: 0.72 });
          const khMesh = new THREE.Mesh(
            getCachedGeo('sockKH|' + thighR.toFixed(3) + '|' + shinLen.toFixed(3) + '|' + calfScale.toFixed(2), function () {
              return new THREE.CylinderGeometry(thighR * (0.64 * (0.72 + calfScale * 0.28)), thighR * 0.39, shinLen * 0.86, 12);
            }),
            khMat
          );
          khMesh.castShadow = false;
          khMesh.position.y = -shinLen * 0.53;
          kneePivot.add(khMesh);
          swimHideMeshes.push(khMesh);
        } else {
          const isPolkaSockAcc = acc.socks === 'polka-socks';
          const isLaceRuffle = acc.socks === 'lace-ruffle';
          const sockBaseMat = getCachedStdMat('sock|' + acc.socks, { color: isPolkaSockAcc ? 0xfff5f9 : 0xf8f6f2, roughness: 0.84 });
          const crewMesh = new THREE.Mesh(
            getCachedGeo('sockCrewV2|' + thighR.toFixed(3) + '|' + shinLen.toFixed(3) + (isLaceRuffle ? '|lr' : ''), function () {
              return new THREE.CylinderGeometry(thighR * 0.50, thighR * 0.38, shinLen * (isLaceRuffle ? 0.26 : 0.40), 12);
            }),
            sockBaseMat
          );
          crewMesh.castShadow = false;
          crewMesh.position.y = -shinLen * (isLaceRuffle ? 0.83 : 0.76);
          kneePivot.add(crewMesh);
          swimHideMeshes.push(crewMesh);
          if (isLaceRuffle) {
            const laceRuffle = new THREE.Mesh(
              getCachedGeo('sockLaceRuffle|' + thighR.toFixed(3), function () { return new THREE.TorusGeometry(thighR * 0.52, 0.0085, 6, 14); }),
              sockBaseMat
            );
            laceRuffle.castShadow = false;
            laceRuffle.rotation.x = Math.PI * 0.5;
            laceRuffle.position.y = -shinLen * 0.70;
            kneePivot.add(laceRuffle);
            swimHideMeshes.push(laceRuffle);
          } else if (acc.socks === 'striped-sport') {
            const stripeMat = getCachedStdMat('sockSportStripe', { color: 0x223b7a, roughness: 0.65 });
            for (let si = 0; si < 2; si++) {
              const stripe = new THREE.Mesh(
                getCachedGeo('sockStripe|' + thighR.toFixed(3), function () { return new THREE.TorusGeometry(thighR * 0.49, 0.0038, 5, 12); }),
                stripeMat
              );
              stripe.castShadow = false;
              stripe.rotation.x = Math.PI * 0.5;
              stripe.position.y = -shinLen * (0.58 + si * 0.035);
              kneePivot.add(stripe);
              swimHideMeshes.push(stripe);
            }
          } else if (isPolkaSockAcc) {
            const pDotMat = getCachedStdMat('sockDot', { color: 0xe684a8, roughness: 0.55 });
            const pDotGeo = getCachedGeo('sockDotGeo', function () { return new THREE.SphereGeometry(0.0052, 5, 4); });
            [[0.025, -shinLen * 0.68, 0.015], [-0.024, -shinLen * 0.76, 0.018], [0.014, -shinLen * 0.82, 0.025]].forEach(function (dp) {
              const d = new THREE.Mesh(pDotGeo, pDotMat);
              d.castShadow = false;
              d.position.set(dp[0], dp[1], dp[2]);
              kneePivot.add(d);
              swimHideMeshes.push(d);
            });
          }
        }
      }

      const footGroup = new THREE.Group();
      footGroup.position.set(0, -shinLen, 0);
      const footBaseGeo = isOpenToeSandal ? barefootGeo : activeFootGeo;
      const footBaseMat = isBarefootRoyal ? footSkinMat : isOpenToeSandal ? footSkinMat : shoeMat;
      const pumpMesh = new THREE.Mesh(footBaseGeo, footBaseMat);
      footGroup.add(pumpMesh);

      if (!isBarefootRoyal && !isOpenToeSandal && !isFlatShoe && (!isBoot || isThighBoot)) {
        const isBlockPlatform = acc.shoes === 'platform-heels';
        const heelStemH = shoeHeelLift + 0.008;
        const pumpHeelStem = new THREE.Mesh(
          getCachedGeo('pumpHeelStemV3|' + (isBlockPlatform ? 'blk|' : 'st|') + shoeHeelLift.toFixed(3), function () {
            return isBlockPlatform
              ? new THREE.CylinderGeometry(0.014, 0.018, heelStemH, 10)
              : new THREE.CylinderGeometry(0.0052, 0.0028, heelStemH, 10);
          }),
          shoeMat
        );
        pumpHeelStem.castShadow = false;
        pumpHeelStem.position.set(0, -shoeHeelLift + heelStemH * 0.5, -0.022);
        footGroup.add(pumpHeelStem);
        swimHideMeshes.push(pumpHeelStem);
        if (isBlockPlatform) {
          const platFront = new THREE.Mesh(
            getCachedGeo('platFrontConc|' + shoeHeelLift.toFixed(3), function () {
              return buildContouredShoeSoleGeometry('platform', shoeHeelLift);
            }),
            shoeMat
          );
          platFront.castShadow = false;
          footGroup.add(platFront);
          const platAnkle = new THREE.Mesh(
            getCachedGeo('platAnkleStrapV2', function () { return new THREE.TorusGeometry(0.032, 0.0038, 6, 16); }),
            shoeMat
          );
          platAnkle.castShadow = false;
          platAnkle.rotation.x = Math.PI * 0.5;
          platAnkle.position.set(0, 0.046, 0.002);
          footGroup.add(platAnkle);
          swimHideMeshes.push(platFront, platAnkle);
        }
      }

      if (!isBarefootRoyal && (acc.shoes === 'ivory-slippers' || acc.shoes === 'satin-mules')) {
        const bowMat = acc.shoes === 'ivory-slippers' ? getCachedStdMat('balletBow', { color: 0xf4c2d0, roughness: 0.36 }) : jewelryGoldMat;
        const shoeBow = new THREE.Mesh(
          getCachedGeo('shoeVampBow', function () { return new THREE.BoxGeometry(0.024, 0.007, 0.011); }),
          bowMat
        );
        shoeBow.castShadow = false;
        shoeBow.position.set(0, -shoeHeelLift + (acc.shoes === 'satin-mules' ? 0.024 : 0.020), 0.072);
        footGroup.add(shoeBow);
        swimHideMeshes.push(shoeBow);
      } else if (!isBarefootRoyal && (acc.shoes === 'mary-janes' || acc.shoes === 'chunky-loafers')) {
        const lugSoleMat = getCachedStdMat('lugSoleMat', { color: 0x111014, roughness: 0.58 });
        const lugSole = new THREE.Mesh(
          getCachedGeo('lugSoleCont|' + shoeHeelLift.toFixed(3), function () {
            return buildContouredShoeSoleGeometry('loafer', shoeHeelLift);
          }),
          lugSoleMat
        );
        lugSole.castShadow = false;
        footGroup.add(lugSole);
        if (acc.shoes === 'mary-janes') {
          const mjStrap = new THREE.Mesh(
            getCachedGeo('mjStrapGeo', function () { return new THREE.TorusGeometry(0.028, 0.0040, 6, 14, Math.PI); }),
            shoeMat
          );
          mjStrap.castShadow = false;
          mjStrap.position.set(0, -shoeHeelLift + 0.020, 0.028);
          footGroup.add(mjStrap);
          const mjBuckle = new THREE.Mesh(
            getCachedGeo('mjBuckleG', function () { return new THREE.BoxGeometry(0.007, 0.008, 0.008); }),
            jewelryGoldMat
          );
          mjBuckle.castShadow = false;
          mjBuckle.position.set(side * 0.025, -shoeHeelLift + 0.030, 0.028);
          footGroup.add(mjBuckle);
          swimHideMeshes.push(mjStrap, mjBuckle);
        } else {
          const snaffle = new THREE.Mesh(
            getCachedGeo('loaferSnaffle', function () { return new THREE.BoxGeometry(0.030, 0.006, 0.009); }),
            jewelryGoldMat
          );
          snaffle.castShadow = false;
          snaffle.position.set(0, -shoeHeelLift + 0.026, 0.056);
          footGroup.add(snaffle);
          swimHideMeshes.push(snaffle);
        }
        swimHideMeshes.push(lugSole);
      }

      if (isOpenToeSandal) {
        const isWedge = acc.shoes === 'riviera-sandals' || acc.shoes === 'white-chunky-platforms';
        const isChunkyBlk = acc.shoes === 'white-chunky-platforms';
        const isMule = acc.shoes === 'yellow-orchid-mules' || acc.shoes === 'leopard-shell-heels';
        const soleSandalMat = isChunkyBlk
          ? shoeMat
          : (acc.shoes === 'pink-orchid-heels' || acc.shoes === 'yellow-orchid-mules' || acc.shoes === 'leopard-shell-heels' || acc.shoes === 'red-bow-heels' || acc.shoes === 'coral-feather-heels' || acc.shoes === 'gold-gladiator-heels')
            ? shoeMat
            : getCachedStdMat('sandalSole|' + acc.shoes, { color: isWedge ? 0xc29864 : 0x3a261c, roughness: 0.44 });
        const strapMat = isChunkyBlk
          ? shoeMat
          : isWedge
            ? getCachedStdMat('sandalStrapW', { color: 0xe8c996, roughness: 0.34 })
            : (acc.shoes === 'pink-orchid-heels' || acc.shoes === 'yellow-orchid-mules' || acc.shoes === 'leopard-shell-heels' || acc.shoes === 'red-bow-heels' || acc.shoes === 'coral-feather-heels' || acc.shoes === 'gold-gladiator-heels')
              ? shoeMat
              : jewelryGoldMat;
        const sandalSole = new THREE.Mesh(
          getCachedGeo('sandalCont|' + (isChunkyBlk ? 'p|' : isWedge ? 'w|' : 's|') + shoeHeelLift.toFixed(3), function () {
            return buildContouredShoeSoleGeometry(isChunkyBlk ? 'platform' : isWedge ? 'wedge' : 'sandal', shoeHeelLift);
          }),
          soleSandalMat
        );
        sandalSole.castShadow = false;
        footGroup.add(sandalSole);
        if (!isWedge || isChunkyBlk) {
          const sHeelH = shoeHeelLift + 0.008;
          const heelStem = new THREE.Mesh(
            getCachedGeo('sandalHeelV3|' + (isChunkyBlk ? 'blk|' : isMule ? 'ml|' : 'st|') + shoeHeelLift.toFixed(3), function () {
              return isChunkyBlk
                ? new THREE.CylinderGeometry(0.015, 0.018, sHeelH, 10)
                : new THREE.CylinderGeometry(isMule ? 0.0068 : 0.0052, isMule ? 0.0046 : 0.0028, sHeelH, 10);
            }),
            soleSandalMat
          );
          heelStem.castShadow = false;
          heelStem.position.set(0, -shoeHeelLift + sHeelH * 0.5, -0.022);
          footGroup.add(heelStem);
          swimHideMeshes.push(heelStem);
        }
        const fDrop = Math.max(0.006, shoeHeelLift - 0.010);
        const toeStrap = new THREE.Mesh(
          getCachedGeo('sandalToeStrapV2', function () { return new THREE.TorusGeometry(0.025, 0.0038, 6, 14, Math.PI); }),
          strapMat
        );
        toeStrap.castShadow = false;
        toeStrap.position.set(0, -fDrop + 0.006, 0.072);
        footGroup.add(toeStrap);
        if (!isMule) {
          const ankleStrap = new THREE.Mesh(
            getCachedGeo('sandalAnkStrapV2', function () { return new THREE.TorusGeometry(0.030, 0.0034, 6, 16); }),
            strapMat
          );
          ankleStrap.castShadow = false;
          ankleStrap.rotation.x = Math.PI * 0.5;
          ankleStrap.position.set(0, 0.044, 0.002);
          footGroup.add(ankleStrap);
          swimHideMeshes.push(ankleStrap);
        }
        // Signature floral / bow / feather / cage embellishments
        if (acc.shoes === 'pink-orchid-heels' || acc.shoes === 'yellow-orchid-mules' || acc.shoes === 'coral-feather-heels' || acc.shoes === 'leopard-shell-heels') {
          const flCol = acc.shoes === 'pink-orchid-heels' ? 0xd92678 : acc.shoes === 'yellow-orchid-mules' ? 0xfffaf0 : acc.shoes === 'coral-feather-heels' ? 0xe63628 : 0xffe6f0;
          const flMat = getCachedStdMat('shoeFlower|' + flCol.toString(16), { color: flCol, roughness: 0.36 });
          const flGeo = getCachedGeo('shoeFlowerG', function () { return new THREE.SphereGeometry(0.011, 7, 5); });
          for (let pi = 0; pi < 3; pi++) {
            const fl = new THREE.Mesh(flGeo, flMat);
            fl.castShadow = false;
            fl.scale.set(1.2, 0.52, 1.15);
            fl.position.set((pi - 1) * 0.009, -fDrop + 0.012, 0.074 + (pi === 1 ? 0.005 : 0));
            footGroup.add(fl);
            swimHideMeshes.push(fl);
          }
        } else if (acc.shoes === 'red-bow-heels') {
          const rBowGeo = getCachedGeo('redShoeBowG', function () { return new THREE.BoxGeometry(0.026, 0.008, 0.012); });
          const rBow = new THREE.Mesh(rBowGeo, shoeMat);
          rBow.castShadow = false;
          rBow.position.set(0, -fDrop + 0.012, 0.074);
          footGroup.add(rBow);
          swimHideMeshes.push(rBow);
        } else if (acc.shoes === 'gold-gladiator-heels') {
          for (let gi = 0; gi < 5; gi++) {
            const glRing = new THREE.Mesh(
              getCachedGeo('gladRingG', function () { return new THREE.TorusGeometry(0.036, 0.0026, 5, 16); }),
              jewelryGoldMat
            );
            glRing.castShadow = false;
            glRing.rotation.x = Math.PI * 0.5 + (gi % 2 === 0 ? 0.14 : -0.14);
            glRing.position.set(0, -shinLen + 0.036 + gi * 0.026, 0.004);
            kneePivot.add(glRing);
            swimHideMeshes.push(glRing);
          }
        }
        swimHideMeshes.push(sandalSole, toeStrap);
      }

      let toeGroup = null;
      if (isBarefootRoyal || isOpenToeSandal || opts.showPlumbob) {
        toeGroup = new THREE.Group();
        if (isOpenToeSandal) {
          const fDrop = Math.max(0.006, shoeHeelLift - 0.010);
          toeGroup.position.set(0, -fDrop + 0.0015, 0.003);
          toeGroup.scale.set(0.92, 0.90, 0.92);
        }
        const toeProxGeo = getCachedGeo('toeProxV3', function () { return new THREE.CapsuleGeometry(0.0036, 0.0052, 4, 6); });
        const toePadGeo = getCachedGeo('toeTipGeoV3', function () { return new THREE.SphereGeometry(0.0046, 6, 5); });
        const toeNailGeo = getCachedGeo('toeNailGeoV3', function () { return new THREE.BoxGeometry(0.0056, 0.0018, 0.0062); });
        // Anatomical mirrored toe order from medial hallux (big toe) to lateral pinky
        const toeScales = [
          [1.14, 0.78, 1.38],
          [0.86, 0.72, 1.28],
          [0.80, 0.70, 1.16],
          [0.74, 0.68, 1.04],
          [0.66, 0.64, 0.88],
        ];
        for (let tIdx = 0; tIdx < 5; tIdx++) {
          const tx = -side * (0.0142 - tIdx * 0.0072);
          const tz = 0.0975 - tIdx * 0.0022;
          const sc = toeScales[tIdx];
          const toeBase = new THREE.Mesh(toeProxGeo, footSkinMat);
          toeBase.castShadow = false;
          toeBase.rotation.x = Math.PI * 0.46;
          toeBase.scale.set(sc[0], sc[2] * 0.88, sc[1]);
          toeBase.position.set(tx, 0.0062, tz - 0.0022);
          toeGroup.add(toeBase);

          const toePad = new THREE.Mesh(toePadGeo, footSkinMat);
          toePad.castShadow = false;
          toePad.scale.set(sc[0] * 1.04, sc[1], sc[2] * 0.94);
          toePad.position.set(tx, 0.0052, tz + 0.0042 * sc[2]);
          toeGroup.add(toePad);

          if (role === 'royal' || (acc.nailColor && acc.nailColor !== 'bare')) {
            const tNail = new THREE.Mesh(toeNailGeo, activeToenailMat);
            tNail.castShadow = false;
            tNail.scale.set(sc[0] * 0.92, 1.0, sc[2] * 0.78);
            tNail.position.set(tx, 0.0086, tz + 0.0046 * sc[2]);
            toeGroup.add(tNail);
          }
        }
        toeGroup.visible = isBarefootRoyal || isOpenToeSandal;
        footGroup.add(toeGroup);
      }
      swimFootMeshes.push({
        mesh: pumpMesh,
        origMat: footBaseMat,
        origGeo: footBaseGeo,
        barefootGeo: barefootGeo,
        skinSwimMat: footSkinMat,
        toeGroup: toeGroup,
        origToeVis: isBarefootRoyal || isOpenToeSandal,
      });

      if (!isBarefootRoyal && acc.shoes === 'polka-socks') {
        const sockCuff = new THREE.Mesh(
          getCachedGeo('sockCuff|' + shinLen.toFixed(3), function () { return new THREE.CylinderGeometry(0.041, 0.038, shinLen * 0.42, 12); }),
          shoeMat
        );
        sockCuff.castShadow = false;
        sockCuff.position.set(0, shinLen * 0.23, 0.004);
        footGroup.add(sockCuff);
        swimHideMeshes.push(sockCuff);

        const dotMat = getCachedStdMat('sockDot', { color: 0xe684a8, roughness: 0.55 });
        const dotGeo = getCachedGeo('sockDotGeo', function () { return new THREE.SphereGeometry(0.0055, 5, 4); });
        const dotOffsets = [
          [0.034, shinLen * 0.32, 0.018],
          [-0.032, shinLen * 0.25, 0.022],
          [0.018, shinLen * 0.18, 0.036],
          [-0.022, shinLen * 0.14, -0.026],
        ];
        dotOffsets.forEach(function (dPos) {
          const dot = new THREE.Mesh(dotGeo, dotMat);
          dot.castShadow = false;
          dot.position.set(dPos[0], dPos[1], dPos[2]);
          footGroup.add(dot);
          swimHideMeshes.push(dot);
        });
      } else if (!isBarefootRoyal && (acc.shoes === 'chunky-sneakers' || acc.shoes === 'retro-runners' || acc.shoes === 'white-lace-boots')) {
        const sneakerSoleMat = getCachedStdMat('sneakSole|' + acc.shoes, { color: acc.shoes === 'retro-runners' ? 0xc2935b : 0xfaf7f2, roughness: 0.58 });
        const midSole = new THREE.Mesh(
          getCachedGeo('sneakSoleCont|' + shoeHeelLift.toFixed(3), function () {
            return buildContouredShoeSoleGeometry('sneaker', shoeHeelLift);
          }),
          sneakerSoleMat
        );
        midSole.castShadow = false;
        footGroup.add(midSole);
        swimHideMeshes.push(midSole);

        const laceBarGeo = getCachedGeo('sneakerLace', function () { return new THREE.BoxGeometry(0.028, 0.005, 0.007); });
        for (let lIdx = 0; lIdx < 3; lIdx++) {
          const lace = new THREE.Mesh(laceBarGeo, trimMat);
          lace.castShadow = false;
          lace.position.set(0, -shoeHeelLift + 0.036 - lIdx * 0.005, 0.036 + lIdx * 0.02);
          footGroup.add(lace);
          swimHideMeshes.push(lace);
        }
      }
      if (!isBarefootRoyal && isBoot) {
        const bootShaftStyle = isThighBoot ? 'thigh' : isAnkleBoot ? 'ankle' : 'tall';
        const bootShaftGeo = getCachedGeo('bootShaftV4|' + side + '|' + thighR.toFixed(3) + '|' + shinLen.toFixed(3) + '|' + calfScale.toFixed(2) + '|' + bootShaftStyle, function () {
          return buildBootShaftGeometry(side, thighR, shinLen, calfScale, bootShaftStyle);
        });
        const cuff = new THREE.Mesh(bootShaftGeo, shoeMat);
        cuff.castShadow = false;
        kneePivot.add(cuff);
        swimHideMeshes.push(cuff);

        if (acc.shoes === 'mocha-slouch-boots') {
          for (let ri = 0; ri < 4; ri++) {
            const slouchRing = new THREE.Mesh(
              getCachedGeo('mochaSlouchRing|' + thighR.toFixed(3), function () { return new THREE.TorusGeometry(thighR * 0.72, 0.011, 6, 16); }),
              shoeMat
            );
            slouchRing.castShadow = false;
            slouchRing.rotation.x = Math.PI * 0.5 + (ri % 2 === 0 ? 0.08 : -0.06);
            slouchRing.position.set(0, -shinLen * (0.20 + ri * 0.17), 0.002);
            kneePivot.add(slouchRing);
            swimHideMeshes.push(slouchRing);
          }
        } else if (acc.shoes === 'cream-yeti-boots') {
          const furShaft = new THREE.Mesh(
            getCachedGeo('yetiFurShaft|' + thighR.toFixed(3) + '|' + shinLen.toFixed(3), function () {
              return new THREE.CylinderGeometry(thighR * 1.15, thighR * 1.32, shinLen * 0.72, 14);
            }),
            shoeMat
          );
          furShaft.castShadow = false;
          furShaft.position.set(0, -shinLen * 0.58, 0.005);
          kneePivot.add(furShaft);
          const yetiCollar = new THREE.Mesh(
            getCachedGeo('yetiCollarG|' + thighR.toFixed(3), function () { return new THREE.TorusGeometry(thighR * 1.06, 0.010, 6, 16); }),
            getCachedStdMat('yetiCollarMat', { color: 0xe6dac4, roughness: 0.48 })
          );
          yetiCollar.castShadow = false;
          yetiCollar.rotation.x = Math.PI * 0.5;
          yetiCollar.position.set(0, -shinLen * 0.23, 0.004);
          kneePivot.add(yetiCollar);
          const yetiBuckle = new THREE.Mesh(
            getCachedGeo('yetiBuckleG', function () { return new THREE.BoxGeometry(0.014, 0.014, 0.008); }),
            jewelryGoldMat
          );
          yetiBuckle.castShadow = false;
          yetiBuckle.position.set(side * (thighR * 1.08), -shinLen * 0.23, 0.012);
          kneePivot.add(yetiBuckle);
          swimHideMeshes.push(furShaft, yetiCollar, yetiBuckle);
        }

        if (acc.shoes === 'rain-boots' || acc.shoes === 'chelsea-boots' || acc.shoes === 'riding-boots') {
          const soleMat = getCachedStdMat('rainBootSole', { color: 0x16171e, roughness: 0.56 });
          const sole = new THREE.Mesh(
            getCachedGeo('bootSoleCont|' + shoeHeelLift.toFixed(3), function () {
              return buildContouredShoeSoleGeometry('loafer', shoeHeelLift);
            }),
            soleMat
          );
          sole.castShadow = false;
          footGroup.add(sole);
          swimHideMeshes.push(sole);
          if (acc.shoes === 'rain-boots') {
            const bootCollar = new THREE.Mesh(
              getCachedGeo('rainBootCollarGeo|' + calfScale.toFixed(2), function () { return new THREE.TorusGeometry(0.050 * (0.72 + calfScale * 0.28), 0.0055, 5, 14); }),
              soleMat
            );
            bootCollar.castShadow = false;
            bootCollar.rotation.x = Math.PI * 0.5;
            bootCollar.position.set(0, -shinLen * 0.17, 0.0);
            kneePivot.add(bootCollar);
            swimHideMeshes.push(bootCollar);
          }
        }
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

    // 2. Sculpted Seamless Anatomical Torso + Elevated 3D Worn Garment Shells
    const bodyGroup = new THREE.Group();
    bodyGroup.position.y = pelvisY;
    if (Math.abs(postureScale - 1.0) > 0.01) {
      bodyGroup.rotation.x = (postureScale - 1.0) * 0.14;
    }
    rig.add(bodyGroup);

    const isLingerie = role === 'royal' && outfitPal.outfitId === 'foundation-slip';
    const isPregnant = Boolean((opts.isPregnant || (body && body.isPregnant)) && !isMaleChar && !isChild);
    const pregnancyScale = isPregnant ? (typeof body.pregnancyScale === 'number' ? body.pregnancyScale : 1.0) : 0.0;
    const torsoScales = {
      shoulders: shoulderScale,
      shoulderSlope: shoulderSlope,
      neckWidth: neckWidthScale,
      clavicleDef: clavicleDef,
      ribcage: ribcageScale,
      torsoDef: torsoDef,
      bust: bustScale,
      waist: waistScale,
      belly: bellyScale,
      highHip: highHipScale,
      hips: hipScale,
      glutes: gluteScale,
      muscle: muscleScale,
      fat: fatScale,
      posture: postureScale,
      pregnancy: pregnancyScale,
    };
    const torsoKey =
      'torsoV5|' +
      (isChild ? 'c|' : isMaleChar ? 'm|' : 'f|') +
      (pregnancyScale > 0.01 ? 'preg' + pregnancyScale.toFixed(1) + '|' : '') +
      shoulderScale.toFixed(2) + '|' + shoulderSlope.toFixed(2) + '|' + neckWidthScale.toFixed(2) + '|' + clavicleDef.toFixed(2) + '|' +
      ribcageScale.toFixed(2) + '|' + torsoDef.toFixed(2) + '|' +
      bustScale.toFixed(2) + '|' + waistScale.toFixed(2) + '|' + bellyScale.toFixed(2) + '|' +
      highHipScale.toFixed(2) + '|' + hipScale.toFixed(2) + '|' + gluteScale.toFixed(2) + '|' +
      muscleScale.toFixed(2) + '|' + fatScale.toFixed(2) + '|' + postureScale.toFixed(2);
    const torsoGeo = getCachedGeo(torsoKey, function () {
      return buildAnatomicalTorsoGeometry(torsoScales, isMaleChar, isChild);
    });
    const origTorsoMat = isWearableRoyalOutfit ? torsoBareSkinMat : fabricMat;
    const torsoMesh = new THREE.Mesh(torsoGeo, origTorsoMat);
    torsoMesh.castShadow = castCharShadow;
    torsoMesh.receiveShadow = true;
    bodyGroup.add(torsoMesh);

    if (isWearableRoyalOutfit) {
      if (wornSpec.pelvisBottom) {
        const pb = wornSpec.pelvisBottom;
        const pbKey = 'pelvShV4|' + torsoKey + '|' + pb.rMax.toFixed(2) + '|' + pb.thickness.toFixed(4);
        const pbGeo = getCachedGeo(pbKey, function () {
          return buildGarmentTorsoShellGeometry(torsoScales, isMaleChar, isChild, {
            rMin: pb.rMin,
            rMax: pb.rMax,
            thickness: pb.thickness,
            neckCut: 'strapless',
            hemLip: true,
          });
        });
        const pbMat = createShellMaterial(pb.pattern, pb.color, pb.secondary, pb.accent, pb.trim, false, 1.0, false);
        const pelvMesh = new THREE.Mesh(pbGeo, pbMat);
        pelvMesh.castShadow = castCharShadow;
        pelvMesh.receiveShadow = true;
        bodyGroup.add(pelvMesh);
        swimHideMeshes.push(pelvMesh);

        // Closed anatomical pelvis crotch saddle eliminating any underside/back gap transparency
        const crotchGeo = getCachedGeo('pelvCrotchV3|' + torsoKey + '|' + thighR.toFixed(3), function () {
          return buildPelvisCrotchBridgeGeometry(torsoScales, hipScale, thighR, isMaleChar, isChild);
        });
        const crotchMesh = new THREE.Mesh(crotchGeo, pbMat);
        crotchMesh.castShadow = false;
        bodyGroup.add(crotchMesh);
        swimHideMeshes.push(crotchMesh);

        // Body-contoured waistband trim strip + buckle (never floating circular torus!)
        if (pb.beltColor || pb.buckle || pb.cargoBelt) {
          const wbRFloat = Math.min(3.15, Math.max(1.85, pb.rMax - 0.14));
          const wbOff = Math.max(pb.thickness, 0.0112) + 0.0018;
          const wbMat = getCachedStdMat('wbTrim|' + (pb.beltColor || '#201c22'), { color: new THREE.Color(pb.beltColor || '#201c22'), roughness: 0.44, metalness: 0.16 });
          const wbRing = new THREE.Mesh(
            getCachedGeo('wbContV4|' + torsoKey + '|' + wbRFloat.toFixed(2) + '|' + wbOff.toFixed(4), function () {
              return buildContouredBeltGeometry(torsoScales, isMaleChar, isChild, wbRFloat, wbOff, 0.014);
            }),
            wbMat
          );
          wbRing.castShadow = false;
          bodyGroup.add(wbRing);
          swimHideMeshes.push(wbRing);

          if (pb.buckle) {
            const pBeltProf = getTorsoProfileParams(torsoScales, isMaleChar, isChild);
            const fPt = evalTorsoContinuousPoint(pBeltProf, wbRFloat, 0, wbOff + 0.004);
            const bklMesh = new THREE.Mesh(
              getCachedGeo('wbBuckleG', function () { return new THREE.BoxGeometry(0.032, 0.020, 0.010); }),
              jewelryGoldMat
            );
            bklMesh.castShadow = false;
            bklMesh.position.set(0, fPt[1], fPt[2]);
            bodyGroup.add(bklMesh);
            swimHideMeshes.push(bklMesh);
          }
        }
      }

      if (wornSpec.innerTop) {
        const it = wornSpec.innerTop;
        const itKey = 'topShV4|' + torsoKey + '|' + it.rMin.toFixed(2) + '|' + it.rMax.toFixed(2) + '|' + it.neckCut + '|' + it.thickness.toFixed(4) + '|' + (it.hemFlare || 0).toFixed(3);
        const itGeo = getCachedGeo(itKey, function () {
          return buildGarmentTorsoShellGeometry(torsoScales, isMaleChar, isChild, {
            rMin: it.rMin,
            rMax: it.rMax,
            thickness: it.thickness,
            neckCut: it.neckCut,
            hemFlare: it.hemFlare || 0,
            hemLip: true,
          });
        });
        const itMat = createShellMaterial(it.pattern, it.color, it.secondary, it.accent, it.trim, false, 1.0, false);
        const innerTopMesh = new THREE.Mesh(itGeo, itMat);
        innerTopMesh.castShadow = castCharShadow;
        innerTopMesh.receiveShadow = true;
        bodyGroup.add(innerTopMesh);
        swimHideMeshes.push(innerTopMesh);
      }

      if (wornSpec.outerJacket) {
        const oj = wornSpec.outerJacket;
        const ojKey = 'jktShV4|' + torsoKey + '|' + oj.rMin.toFixed(2) + '|' + oj.rMax.toFixed(2) + '|' + oj.neckCut + '|' + oj.openFront.toFixed(2) + '|' + oj.thickness.toFixed(4) + '|' + (oj.hemFlare || 0).toFixed(3) + (oj.puffer ? '|pf' : '');
        const ojGeo = getCachedGeo(ojKey, function () {
          return buildGarmentTorsoShellGeometry(torsoScales, isMaleChar, isChild, {
            rMin: oj.rMin,
            rMax: oj.rMax,
            thickness: oj.thickness,
            openFront: oj.openFront,
            neckCut: oj.neckCut,
            hemFlare: oj.hemFlare || 0,
            puffer: Boolean(oj.puffer),
            hemLip: true,
          });
        });
        const ojMat = createShellMaterial(oj.pattern, oj.color, oj.secondary, oj.accent, oj.trim, false, 1.0, oj.openFront > 0.01);
        const outerJacketMesh = new THREE.Mesh(ojGeo, ojMat);
        outerJacketMesh.castShadow = castCharShadow;
        outerJacketMesh.receiveShadow = true;
        bodyGroup.add(outerJacketMesh);
        swimHideMeshes.push(outerJacketMesh);

        // Structured 3D Outerwear Hardware: Lapels, Shearling Collar, Metallic Zip Track, Brass Buttons, Draped Hoodie Hood
        if (oj.lapels) {
          const lapelGeo = getCachedGeo('jktLapelGeo', function () { return new THREE.BoxGeometry(0.038, 0.145, 0.012); });
          [-1, 1].forEach(function (side) {
            const lp = new THREE.Mesh(lapelGeo, ojMat);
            lp.castShadow = false;
            lp.position.set(side * 0.044, 0.455, 0.098);
            lp.rotation.set(-0.22, side * 0.25, side * -0.30);
            bodyGroup.add(lp);
            swimHideMeshes.push(lp);
          });
        }
        if (oj.shearlingCollar) {
          const shMat = getCachedStdMat('shearlingFleece', { color: 0xf7eee8, roughness: 0.92 });
          const shCollar = new THREE.Mesh(
            getCachedGeo('shearCollarGeo|' + neckWidthScale.toFixed(2), function () { return new THREE.TorusGeometry(0.068 * neckWidthScale, 0.022, 8, 18, Math.PI * 1.45); }),
            shMat
          );
          shCollar.castShadow = false;
          shCollar.rotation.set(Math.PI * 0.46, 0, Math.PI * 0.78);
          shCollar.position.set(0, 0.562, 0.008);
          bodyGroup.add(shCollar);
          swimHideMeshes.push(shCollar);
        }
        if (oj.zipTrack) {
          const zipMat = getCachedStdMat('silverZipMat', { color: 0xd5dce6, roughness: 0.18, metalness: 0.88 });
          [-1, 1].forEach(function (side) {
            const zTrack = new THREE.Mesh(
              getCachedGeo('jktZipTrack', function () { return new THREE.BoxGeometry(0.007, 0.22, 0.008); }),
              zipMat
            );
            zTrack.castShadow = false;
            zTrack.position.set(side * 0.028, 0.36, 0.106);
            bodyGroup.add(zTrack);
            swimHideMeshes.push(zTrack);
          });
        }
        if (oj.buttons) {
          const btnMat = getCachedStdMat('jktGoldBtn', { color: 0xdfc178, roughness: 0.22, metalness: 0.85 });
          const btnGeo = getCachedGeo('jktBtnG', function () { return new THREE.SphereGeometry(0.0068, 6, 5); });
          [-1, 1].forEach(function (side) {
            for (let bi = 0; bi < 3; bi++) {
              const jb = new THREE.Mesh(btnGeo, btnMat);
              jb.castShadow = false;
              jb.position.set(side * 0.038, 0.38 - bi * 0.056, 0.106);
              bodyGroup.add(jb);
              swimHideMeshes.push(jb);
            }
          });
        }
        if (oj.hoodieHood) {
          const hoodMesh = new THREE.Mesh(
            getCachedGeo('hoodieHoodBack', function () { return new THREE.TorusGeometry(0.088, 0.036, 8, 18, Math.PI * 1.18); }),
            ojMat
          );
          hoodMesh.castShadow = false;
          hoodMesh.rotation.set(-0.35, 0, -Math.PI * 0.09);
          hoodMesh.position.set(0, 0.545, -0.048);
          bodyGroup.add(hoodMesh);
          swimHideMeshes.push(hoodMesh);
        }
      }
    }

    // Wearable 3D Student Backpack (straps wrap over shoulders + sculpted main pack, front pocket & water bottle)
    const backpackGroup = new THREE.Group();
    backpackGroup.name = 'wearable-school-backpack';
    const bpInitHex = opts.backpackHex || '#2c4f7c';
    const bpMainMat = getCachedStdMat('bpMain|' + bpInitHex, { color: bpInitHex, roughness: 0.72, metalness: 0.04 });
    const bpTrimHex = opts.backpackTrimHex || '#f1d592';
    const bpTrimMat = getCachedStdMat('bpTrim|' + bpTrimHex, { color: bpTrimHex, roughness: 0.62, metalness: 0.08 });
    const bpStrapMat = getCachedStdMat('bpStrapDark', { color: '#272c36', roughness: 0.78 });
    const bpMetalMat = getCachedStdMat('bpZipBrass', { color: '#dfb95e', roughness: 0.25, metalness: 0.82 });
    const bpBottleMat = getCachedStdMat('bpBottleSky', { color: '#7cc9eb', roughness: 0.2, metalness: 0.1 });

    const bpBody = new THREE.Mesh(
      getCachedGeo('bpBodyG', function () { return new THREE.BoxGeometry(0.22, 0.28, 0.115); }),
      bpMainMat
    );
    bpBody.position.set(0, 0, -0.064);
    bpBody.castShadow = castCharShadow;
    backpackGroup.add(bpBody);

    const bpTopDome = new THREE.Mesh(
      getCachedGeo('bpTopDomeG', function () { return new THREE.CylinderGeometry(0.056, 0.056, 0.215, 10); }),
      bpMainMat
    );
    bpTopDome.rotation.z = Math.PI * 0.5;
    bpTopDome.position.set(0, 0.14, -0.064);
    bpTopDome.castShadow = false;
    backpackGroup.add(bpTopDome);

    const bpPocket = new THREE.Mesh(
      getCachedGeo('bpPocketG', function () { return new THREE.BoxGeometry(0.17, 0.135, 0.042); }),
      bpTrimMat
    );
    bpPocket.position.set(0, -0.058, -0.134);
    bpPocket.castShadow = false;
    backpackGroup.add(bpPocket);

    const bpZipBar = new THREE.Mesh(
      getCachedGeo('bpZipBarG', function () { return new THREE.BoxGeometry(0.155, 0.012, 0.014); }),
      bpMetalMat
    );
    bpZipBar.position.set(0, 0.008, -0.145);
    bpZipBar.castShadow = false;
    backpackGroup.add(bpZipBar);

    const bpBadge = new THREE.Mesh(
      getCachedGeo('bpBadgeG', function () { return new THREE.BoxGeometry(0.052, 0.028, 0.010); }),
      bpMetalMat
    );
    bpBadge.position.set(0, 0.065, -0.125);
    bpBadge.castShadow = false;
    backpackGroup.add(bpBadge);

    const bpHandle = new THREE.Mesh(
      getCachedGeo('bpHandleG', function () { return new THREE.TorusGeometry(0.032, 0.008, 6, 12, Math.PI); }),
      bpStrapMat
    );
    bpHandle.position.set(0, 0.188, -0.048);
    bpHandle.castShadow = false;
    backpackGroup.add(bpHandle);

    const bpSidePouch = new THREE.Mesh(
      getCachedGeo('bpSidePouchG', function () { return new THREE.CylinderGeometry(0.028, 0.024, 0.095, 8); }),
      bpStrapMat
    );
    bpSidePouch.position.set(0.122, -0.065, -0.062);
    bpSidePouch.castShadow = false;
    backpackGroup.add(bpSidePouch);

    const bpBottle = new THREE.Mesh(
      getCachedGeo('bpBottleG', function () { return new THREE.CylinderGeometry(0.022, 0.022, 0.13, 8); }),
      bpBottleMat
    );
    bpBottle.position.set(0.122, -0.022, -0.062);
    bpBottle.castShadow = false;
    backpackGroup.add(bpBottle);

    // Shoulder straps wrapping cleanly over shoulders
    [-1, 1].forEach(function (side) {
      const strapTop = new THREE.Mesh(
        getCachedGeo('bpStrapTopG', function () { return new THREE.TorusGeometry(0.072, 0.013, 6, 12, Math.PI * 0.78); }),
        bpStrapMat
      );
      strapTop.rotation.y = Math.PI * 0.5;
      strapTop.rotation.z = 0.25;
      strapTop.position.set(side * 0.086 * shoulderScale, 0.128, 0.034);
      strapTop.castShadow = false;
      backpackGroup.add(strapTop);

      const strapFront = new THREE.Mesh(
        getCachedGeo('bpStrapFrontG', function () { return new THREE.BoxGeometry(0.026, 0.165, 0.014); }),
        bpStrapMat
      );
      strapFront.rotation.x = 0.12;
      strapFront.position.set(side * 0.086 * shoulderScale, 0.02, 0.106);
      strapFront.castShadow = false;
      backpackGroup.add(strapFront);
    });

    const bpScaleMult = isChild ? 1.08 : 0.96;
    backpackGroup.scale.set(
      bpScaleMult * Math.max(0.88, Math.min(1.16, ribcageScale)),
      bpScaleMult,
      bpScaleMult
    );
    backpackGroup.position.set(0, 0.348, -0.088 * (isMaleChar ? 1.06 : 1.0));
    backpackGroup.rotation.x = -0.04;
    let backpackPreferred = Boolean(opts.hasBackpack);
    backpackGroup.visible = backpackPreferred;
    bodyGroup.add(backpackGroup);

    function setBackpack(enabled, hexOverride) {
      backpackPreferred = Boolean(enabled);
      if (hexOverride) {
        const nextMat = getCachedStdMat('bpMain|' + hexOverride, { color: hexOverride, roughness: 0.72, metalness: 0.04 });
        bpBody.material = nextMat;
        bpTopDome.material = nextMat;
      }
      applyDressMode();
    }

    const isBallgown =
      role === 'royal' &&
      !isSeparatesRoyal &&
      (outfitPal.category === 'gowns' || outfitPal.outfitId === 'bridal-lace-gown') &&
      outfitPal.outfitId !== 'midnight-opera-slip' &&
      outfitPal.outfitId !== 'tailored-double-suit' &&
      outfitPal.outfitId !== 'satin-drape-slit-gown' &&
      outfitPal.outfitId !== 'rose-toile-ruffle-gown' &&
      outfitPal.outfitId !== 'chocolate-beaded-honolulu-gown';
    const isCasualSkirt =
      role === 'maid' ||
      role === 'nurse' ||
      (isSeparatesRoyal && sepBot && sepBot.kind === 'skirt') ||
      ((role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff') &&
        (outfitPal.outfitId === 'riviera-resort-midi' ||
          outfitPal.outfitId === 'riviera-crop-skirt' ||
          outfitPal.outfitId === 'lace-nightgown' ||
          outfitPal.outfitId === 'velvet-morning-robe' ||
          outfitPal.outfitId === 'boho-ivory-maxi' ||
          outfitPal.outfitId === 'argyle-mini-bolero' ||
          outfitPal.outfitId === 'cobalt-floral-sundress' ||
          outfitPal.outfitId === 'seamstress-linen-apron' ||
          outfitPal.outfitId === 'slip-moto-jacket' ||
          outfitPal.outfitId === 'coquette-corset-mini' ||
          outfitPal.outfitId === 'turtleneck-leather-midi' ||
          outfitPal.outfitId === 'preppy-cardigan-tennis' ||
          outfitPal.outfitId === 'satin-drape-slit-gown' ||
          outfitPal.outfitId === 'mocha-tunic-slouch-boots' ||
          outfitPal.outfitId === 'striped-shirt-cargo-mini' ||
          outfitPal.outfitId === 'rose-toile-ruffle-gown' ||
          outfitPal.outfitId === 'butter-leopard-hibiscus-set' ||
          outfitPal.outfitId === 'leopard-pink-lace-maxi' ||
          outfitPal.outfitId === 'sunset-hibiscus-oring-skirt' ||
          outfitPal.outfitId === 'chocolate-beaded-honolulu-gown'));

    const skirtFatMult = 1.0 + (fatScale - 1.0) * 0.38;
    const skirtTopW = Math.max(0.132 * waistScale, 0.148 * highHipScale) * skirtFatMult + 0.012;
    let skirtMesh = null;
    if (isBallgown) {
      const skirtKey = 'bskirt|' + skirtTopW.toFixed(3) + '|' + hipScale.toFixed(2) + '|' + legLen.toFixed(2) + '|' + (wornSpec.skirtSlit || 0).toFixed(2);
      const skirtGeo = getCachedGeo(skirtKey, function () {
        return buildPleatedSkirtGeometry(skirtTopW, 0.52 * hipScale, legLen + 0.1, 0.19, 14, wornSpec.skirtSlit || 0);
      });
      const ballSkirtMat = isWearableRoyalOutfit
        ? createShellMaterial(wornSpec.innerTop ? wornSpec.innerTop.pattern : 'brocade', dressHex, goldHex, accentHex, trimHex, false, 1.0, true)
        : fabricMat;
      skirtMesh = new THREE.Mesh(skirtGeo, ballSkirtMat);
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

      // Royal 3D diagonal satin sash + gold embroidered hem trim
      const royalSash = new THREE.Mesh(
        getCachedGeo('royalSashGeo', function () { return new THREE.CylinderGeometry(0.132, 0.132, 0.44, 12, 1, true, -0.35, 0.7); }),
        goldMat
      );
      royalSash.castShadow = false;
      royalSash.position.set(0, 0.36, 0.015);
      royalSash.rotation.z = 0.48;
      bodyGroup.add(royalSash);

      const hemTrim = new THREE.Mesh(
        getCachedGeo('hemTrim|' + hipScale.toFixed(2), function () { return new THREE.TorusGeometry(0.515 * hipScale, 0.014, 6, 28); }),
        jewelryGoldMat
      );
      hemTrim.castShadow = false;
      hemTrim.rotation.x = Math.PI * 0.5;
      hemTrim.scale.set(1.03, 0.94, 1);
      hemTrim.position.set(0, 0.19 - (legLen + 0.1), -0.025);
      bodyGroup.add(hemTrim);
      swimHideMeshes.push(skirtMesh, peplum, royalSash, hemTrim);

      if (outfitPal.outfitId === 'riviera-sky-gown' || outfitPal.outfitId === 'versailles-ivory-gown') {
        [-1, 1].forEach(function (side) {
          const drape = new THREE.Mesh(
            getCachedGeo('overskirtDrape|' + hipScale.toFixed(2), function () {
              return new THREE.CylinderGeometry(0.15 * hipScale, 0.36 * hipScale, legLen * 0.72, 10, 1, true, -0.5, 1.0);
            }),
            goldMat
          );
          drape.castShadow = false;
          drape.position.set(side * 0.045, 0.18 - legLen * 0.36, -0.01);
          drape.rotation.y = side * 1.15;
          bodyGroup.add(drape);
          swimHideMeshes.push(drape);
        });
      }
    } else if (isCasualSkirt || (role === 'royal' && outfitPal.outfitId === 'midnight-opera-slip')) {
      const skirtLen =
        role === 'maid' || role === 'nurse'
          ? legLen * 0.64
          : isSeparatesRoyal && sepBot
            ? (sepBot.id === 'pleated-mini' || sepBot.id === 'ruffle-micro-mini' ? legLen * 0.34 : sepBot.id === 'tiered-maxi' ? legLen * 0.88 : sepBot.id === 'pencil-skirt' || sepBot.id === 'leather-slit-midi' ? legLen * 0.56 : legLen * 0.62)
            : outfitPal.outfitId === 'midnight-opera-slip' || outfitPal.outfitId === 'satin-drape-slit-gown' || outfitPal.outfitId === 'rose-toile-ruffle-gown' || outfitPal.outfitId === 'chocolate-beaded-honolulu-gown'
              ? legLen * 0.94
              : outfitPal.outfitId === 'boho-ivory-maxi' || outfitPal.outfitId === 'butter-leopard-hibiscus-set' || outfitPal.outfitId === 'leopard-pink-lace-maxi'
                ? legLen * 0.86
                : outfitPal.outfitId === 'sunset-hibiscus-oring-skirt'
                  ? legLen * 0.25
                  : outfitPal.outfitId === 'striped-shirt-cargo-mini' || outfitPal.outfitId === 'mocha-tunic-slouch-boots'
                    ? legLen * 0.30
                    : outfitPal.outfitId === 'argyle-mini-bolero' || outfitPal.outfitId === 'coquette-corset-mini' || outfitPal.outfitId === 'preppy-cardigan-tennis'
                      ? legLen * 0.34
                      : outfitPal.outfitId === 'cobalt-floral-sundress' || outfitPal.outfitId === 'slip-moto-jacket' || outfitPal.outfitId === 'turtleneck-leather-midi'
                        ? legLen * 0.56
                        : legLen * 0.58;
      const flare =
        isSeparatesRoyal && sepBot
          ? (sepBot.id === 'pencil-skirt' || sepBot.id === 'leather-slit-midi' ? Math.max(skirtTopW + 0.024, 0.175 * hipScale) : sepBot.id === 'tiered-maxi' ? 0.39 * hipScale : sepBot.id === 'pleated-mini' || sepBot.id === 'ruffle-micro-mini' ? 0.27 * hipScale : 0.34 * hipScale)
          : outfitPal.outfitId === 'rose-toile-ruffle-gown' || outfitPal.outfitId === 'chocolate-beaded-honolulu-gown'
            ? 0.42 * hipScale
            : outfitPal.outfitId === 'butter-leopard-hibiscus-set' || outfitPal.outfitId === 'leopard-pink-lace-maxi'
              ? 0.23 * hipScale
              : outfitPal.outfitId === 'sunset-hibiscus-oring-skirt' || outfitPal.outfitId === 'striped-shirt-cargo-mini' || outfitPal.outfitId === 'mocha-tunic-slouch-boots'
                ? 0.21 * hipScale
                : outfitPal.outfitId === 'midnight-opera-slip' || outfitPal.outfitId === 'satin-drape-slit-gown' || outfitPal.outfitId === 'slip-moto-jacket'
                  ? 0.25 * hipScale
                  : outfitPal.outfitId === 'turtleneck-leather-midi'
                    ? Math.max(skirtTopW + 0.022, 0.175 * hipScale)
                    : outfitPal.outfitId === 'argyle-mini-bolero' || outfitPal.outfitId === 'coquette-corset-mini' || outfitPal.outfitId === 'preppy-cardigan-tennis'
                      ? 0.27 * hipScale
                      : outfitPal.outfitId === 'boho-ivory-maxi'
                        ? 0.36 * hipScale
                        : 0.32 * hipScale;
      const skirtTopY = (outfitPal.outfitId === 'boho-ivory-maxi' || outfitPal.outfitId === 'butter-leopard-hibiscus-set' || outfitPal.outfitId === 'sunset-hibiscus-oring-skirt' || (isSeparatesRoyal && sepBot && sepBot.id === 'tiered-maxi')) ? 0.14 : 0.19;
      const skirtPleats = (outfitPal.outfitId === 'turtleneck-leather-midi' || outfitPal.outfitId === 'mocha-tunic-slouch-boots' || outfitPal.outfitId === 'striped-shirt-cargo-mini' || outfitPal.outfitId === 'butter-leopard-hibiscus-set' || outfitPal.outfitId === 'leopard-pink-lace-maxi' || outfitPal.outfitId === 'sunset-hibiscus-oring-skirt' || (isSeparatesRoyal && sepBot && (sepBot.id === 'pencil-skirt' || sepBot.id === 'leather-slit-midi'))) ? 0 : (outfitPal.outfitId === 'preppy-cardigan-tennis' ? 16 : 10);
      const slitD = wornSpec.skirtSlit || 0;
      const cSkirtKey = 'cskirtV2|' + skirtTopW.toFixed(3) + '|' + flare.toFixed(2) + '|' + skirtLen.toFixed(2) + '|' + skirtTopY.toFixed(2) + '|' + skirtPleats + '|' + slitD.toFixed(2);
      const skirtGeo = getCachedGeo(cSkirtKey, function () {
        return buildPleatedSkirtGeometry(skirtTopW, flare, skirtLen, skirtTopY, skirtPleats, slitD);
      });
      const skirtMat = (isSeparatesRoyal || (lowerKind && lowerKind !== 'solid') || outfitPal.outfitId === 'mocha-tunic-slouch-boots') ? lowerGarmentMat : createShellMaterial('satin', dressHex, goldHex, accentHex, trimHex, false, 1.0, true);
      skirtMesh = new THREE.Mesh(skirtGeo, skirtMat);
      skirtMesh.castShadow = castCharShadow;
      bodyGroup.add(skirtMesh);
      swimHideMeshes.push(skirtMesh);

      if (outfitPal.outfitId === 'coquette-corset-mini' || (isSeparatesRoyal && sepBot && sepBot.id === 'ruffle-micro-mini')) {
        const rufRing = new THREE.Mesh(
          getCachedGeo('coqRuf|' + flare.toFixed(2), function () { return new THREE.CylinderGeometry(flare * 0.72, flare * 1.12, 0.095, 22, 1, true); }),
          skirtMat
        );
        rufRing.castShadow = false;
        rufRing.position.set(0, skirtTopY - skirtLen * 0.78, 0);
        bodyGroup.add(rufRing);
        swimHideMeshes.push(rufRing);
      } else if (outfitPal.outfitId === 'rose-toile-ruffle-gown') {
        const rRufMat = getCachedStdMat('roseToileRufMat', { color: 0xd93878, roughness: 0.42, side: THREE.DoubleSide });
        for (let ri = 0; ri < 3; ri++) {
          const rY = 0.04 - ri * 0.22;
          const rRad = (0.19 + ri * 0.065) * hipScale;
          const rufBand = new THREE.Mesh(
            getCachedGeo('roseRufBand|' + ri + '|' + hipScale.toFixed(2), function () { return new THREE.CylinderGeometry(rRad * 0.94, rRad * 1.06, 0.045, 22, 1, true); }),
            rRufMat
          );
          rufBand.castShadow = false;
          rufBand.position.set(0, rY, 0);
          rufBand.rotation.z = 0.24;
          bodyGroup.add(rufBand);
          swimHideMeshes.push(rufBand);
        }
      }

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

    // 3D Contoured Waist Belts & Chain Sashes (hugs exact garment waistband with zero floating gaps)
    if (role === 'royal' && acc.belt && acc.belt !== 'none' && !isLingerie) {
      const bId = acc.belt;
      const bRFloat = wornSpec.pelvisBottom ? Math.min(3.15, Math.max(1.85, wornSpec.pelvisBottom.rMax - 0.14)) : 2.95;
      const underThick = (wornSpec.pelvisBottom && bRFloat <= wornSpec.pelvisBottom.rMax)
        ? Math.max(wornSpec.pelvisBottom.thickness, 0.0112)
        : (wornSpec.innerTop ? Math.max(wornSpec.innerTop.thickness, 0.0112) : 0.0112);
      const bBaseOff = underThick + 0.0020;
      const bProf = getTorsoProfileParams(torsoScales, isMaleChar, isChild);
      const bFrontPt = evalTorsoContinuousPoint(bProf, bRFloat, 0, bBaseOff + 0.003);
      const bFrontZ = bFrontPt[2];
      const bY = bFrontPt[1];
      if (bId === 'obi-corset') {
        const obiMat = getCachedStdMat('belt|obi', { color: 0x1b1720, roughness: 0.34, metalness: 0.06 });
        const obiMesh = new THREE.Mesh(
          getCachedGeo('beltObiV4|' + torsoKey + '|' + bBaseOff.toFixed(4), function () {
            return buildContouredBeltGeometry(torsoScales, isMaleChar, isChild, 3.05, bBaseOff + 0.0015, 0.056);
          }),
          obiMat
        );
        obiMesh.castShadow = false;
        bodyGroup.add(obiMesh);
        swimHideMeshes.push(obiMesh);
      } else if (bId === 'pearl-waist-chain') {
        const wcBand = new THREE.Mesh(
          getCachedGeo('beltChainV4|' + torsoKey + '|' + bRFloat.toFixed(2) + '|' + bBaseOff.toFixed(4), function () {
            return buildContouredBeltGeometry(torsoScales, isMaleChar, isChild, bRFloat, bBaseOff, 0.007);
          }),
          jewelryGoldMat
        );
        bodyGroup.add(wcBand);
        const pDropMat = getCachedStdMat('beltPearlMat', { color: 0xfbf5ec, roughness: 0.16, metalness: 0.12 });
        const pDropGeo = getCachedGeo('beltPearlG', function () { return new THREE.SphereGeometry(0.0056, 6, 5); });
        for (let pi = -2; pi <= 2; pi++) {
          const dPt = evalTorsoContinuousPoint(bProf, bRFloat - 0.05, pi * 0.20, bBaseOff + 0.0016);
          const pDrop = new THREE.Mesh(pDropGeo, pDropMat);
          pDrop.castShadow = false;
          pDrop.position.set(dPt[0], dPt[1] - (2 - Math.abs(pi)) * 0.0032, dPt[2]);
          bodyGroup.add(pDrop);
          swimHideMeshes.push(pDrop);
        }
        swimHideMeshes.push(wcBand);
      } else if (bId === 'ribbon-sash') {
        const ribMat = getCachedStdMat('belt|ribbon|' + dressHex, { color: dressPrimary, roughness: 0.34, metalness: 0.06 });
        const sRing = new THREE.Mesh(
          getCachedGeo('beltRibV4|' + torsoKey + '|' + bRFloat.toFixed(2) + '|' + bBaseOff.toFixed(4), function () {
            return buildContouredBeltGeometry(torsoScales, isMaleChar, isChild, bRFloat, bBaseOff + 0.0008, 0.015);
          }),
          ribMat
        );
        bodyGroup.add(sRing);
        const bowW = new THREE.Mesh(
          getCachedGeo('beltBowWing', function () { return new THREE.BoxGeometry(0.044, 0.020, 0.011); }),
          ribMat
        );
        bowW.position.set(-0.040, bY, bFrontZ - 0.004);
        bowW.rotation.z = 0.24;
        bodyGroup.add(bowW);
        const tail = new THREE.Mesh(
          getCachedGeo('beltBowTail', function () { return new THREE.BoxGeometry(0.014, 0.11, 0.006); }),
          ribMat
        );
        tail.position.set(-0.042, bY - 0.060, bFrontZ - 0.004);
        tail.rotation.z = -0.14;
        bodyGroup.add(tail);
        swimHideMeshes.push(sRing, bowW, tail);
      } else if (bId === 'gold-coin-belt') {
        const coinBand = new THREE.Mesh(
          getCachedGeo('beltCoinBand|' + torsoKey + '|' + bRFloat.toFixed(2), function () {
            return buildContouredBeltGeometry(torsoScales, isMaleChar, isChild, bRFloat, bBaseOff + 0.001, 0.009);
          }),
          jewelryGoldMat
        );
        coinBand.castShadow = false;
        bodyGroup.add(coinBand);
        const coinGeo = getCachedGeo('beltCoinDiscG', function () { return new THREE.CylinderGeometry(0.011, 0.011, 0.003, 12); });
        for (let ci = -3; ci <= 3; ci++) {
          const cPt = evalTorsoContinuousPoint(bProf, bRFloat - 0.14, ci * 0.36, bBaseOff + 0.003);
          const coin = new THREE.Mesh(coinGeo, jewelryGoldMat);
          coin.castShadow = false;
          coin.rotation.x = Math.PI * 0.5;
          coin.rotation.y = ci * 0.36;
          coin.position.set(cPt[0], cPt[1], cPt[2]);
          bodyGroup.add(coin);
          swimHideMeshes.push(coin);
        }
        swimHideMeshes.push(coinBand);
      } else {
        const isStudded = bId === 'studded-grommet' || bId === 'big-silver-buckle';
        const isBigSilv = bId === 'big-silver-buckle';
        const lMat = getCachedStdMat(isBigSilv ? 'belt|bigSilv' : isStudded ? 'belt|stud' : 'belt|calf', { color: isBigSilv ? 0x3b414c : isStudded ? 0x16151a : 0x3a241b, roughness: 0.42, metalness: 0.08 });
        const bStrap = new THREE.Mesh(
          getCachedGeo('beltStrapV5|' + (isBigSilv ? 'w|' : '') + torsoKey + '|' + bRFloat.toFixed(2) + '|' + bBaseOff.toFixed(4), function () {
            return buildContouredBeltGeometry(torsoScales, isMaleChar, isChild, bRFloat, bBaseOff + 0.0008, isBigSilv ? 0.022 : 0.015);
          }),
          lMat
        );
        bodyGroup.add(bStrap);
        const buckleMat = isStudded ? getCachedStdMat('beltSilvBkl', { color: 0xd5dce6, roughness: 0.18, metalness: 0.88 }) : jewelryGoldMat;
        const bkl = new THREE.Mesh(
          getCachedGeo(isBigSilv ? 'beltBigBklG' : 'beltBklG', function () { return new THREE.BoxGeometry(isBigSilv ? 0.056 : 0.034, isBigSilv ? 0.036 : 0.022, 0.011); }),
          buckleMat
        );
        bkl.position.set(0, bY, bFrontZ);
        bodyGroup.add(bkl);
        swimHideMeshes.push(bStrap, bkl);
      }
    } else if (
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
        getCachedGeo('beltGownV3|' + torsoKey, function () {
          return buildContouredBeltGeometry(torsoScales, isMaleChar, isChild, 3.0, 0.013, 0.014);
        }),
        jewelryGoldMat
      );
      bodyGroup.add(belt);
      swimHideMeshes.push(belt);
    }

    // Bespoke 3D Garment Hardware for Pinterest Collage Outfits
    if (isWearableRoyalOutfit) {
      const oIdHw = outfitPal.outfitId;
      if (oIdHw === 'mocha-tunic-slouch-boots') {
        const foldBand = new THREE.Mesh(
          getCachedGeo('mochaFoldBand|' + torsoKey, function () { return buildContouredBeltGeometry(torsoScales, isMaleChar, isChild, 6.72, 0.018, 0.026); }),
          getCachedStdMat('mochaBandM', { color: 0x856d5c, roughness: 0.72 })
        );
        foldBand.castShadow = false;
        bodyGroup.add(foldBand);
        const hProf = getTorsoProfileParams(torsoScales, isMaleChar, isChild);
        const brPt = evalTorsoContinuousPoint(hProf, 1.95, 0.62, 0.019);
        const brooch = new THREE.Mesh(getCachedGeo('mochaBroochG', function () { return new THREE.CylinderGeometry(0.020, 0.020, 0.006, 14); }), jewelryGoldMat);
        brooch.castShadow = false;
        brooch.rotation.set(Math.PI * 0.5, 0, -0.4);
        brooch.position.set(brPt[0], brPt[1], brPt[2]);
        bodyGroup.add(brooch);
        const tieTail = new THREE.Mesh(getCachedGeo('mochaTieTailG', function () { return new THREE.BoxGeometry(0.028, 0.16, 0.010); }), getCachedStdMat('mochaTailM', { color: 0x6b5546, roughness: 0.76 }));
        tieTail.castShadow = false;
        tieTail.position.set(brPt[0] + 0.008, brPt[1] - 0.088, brPt[2] - 0.002);
        tieTail.rotation.z = 0.08;
        bodyGroup.add(tieTail);
        swimHideMeshes.push(foldBand, brooch, tieTail);
      } else if (oIdHw === 'striped-shirt-cargo-mini') {
        // Folded striped collar + dark sunglasses tucked into neckline + dangling charcoal denim strap
        const shMat = createShellMaterial('vert-stripe', dressHex, goldHex, accentHex, trimHex, false, 1.0, false);
        const colWingGeo = getCachedGeo('ribbedCollarWing', function () { return new THREE.BoxGeometry(0.048, 0.092, 0.014); });
        [-1, 1].forEach(function (side) {
          const lp = new THREE.Mesh(colWingGeo, shMat);
          lp.castShadow = false;
          lp.position.set(side * 0.036, 0.525, 0.072);
          lp.rotation.set(-0.24, side * 0.28, side * -0.44);
          bodyGroup.add(lp);
          swimHideMeshes.push(lp);
        });
        const tuckedGlass = new THREE.Mesh(getCachedGeo('tuckedShadesG', function () { return new THREE.BoxGeometry(0.034, 0.072, 0.012); }), getCachedStdMat('tuckedShadesM', { color: 0x111116, roughness: 0.12, metalness: 0.35 }));
        tuckedGlass.castShadow = false;
        tuckedGlass.position.set(0.006, 0.445, 0.116);
        tuckedGlass.rotation.z = -0.18;
        bodyGroup.add(tuckedGlass);
        const dStrap = new THREE.Mesh(getCachedGeo('cargoHangStrapG', function () { return new THREE.BoxGeometry(0.018, 0.24, 0.008); }), lowerGarmentMat);
        dStrap.castShadow = false;
        dStrap.position.set(0.118 * hipScale, 0.02, 0.088);
        bodyGroup.add(dStrap);
        swimHideMeshes.push(tuckedGlass, dStrap);
      } else if (oIdHw === 'butter-leopard-hibiscus-set' || oIdHw === 'chocolate-beaded-honolulu-gown') {
        const knotMat = getCachedStdMat('bustKnot|' + dressHex, { color: new THREE.Color(dressHex), roughness: 0.42 });
        const bKnot = new THREE.Mesh(getCachedGeo('bustTwistKnotG', function () { return new THREE.SphereGeometry(0.022, 8, 6); }), knotMat);
        bKnot.castShadow = false;
        bKnot.scale.set(1.25, 0.78, 0.85);
        bKnot.position.set(0, 0.442, 0.122 * (body.chest || 1.0));
        bodyGroup.add(bKnot);
        swimHideMeshes.push(bKnot);
      } else if (oIdHw === 'marigold-satin-cross-flares' || oIdHw === 'sunset-hibiscus-oring-skirt') {
        const pMat = createShellMaterial(wornSpec.innerTop.pattern, dressHex, goldHex, accentHex, trimHex, false, 1.0, true);
        [-1, 1].forEach(function (side) {
          const flapPanel = new THREE.Mesh(getCachedGeo('splitTunicFlapG', function () { return new THREE.BoxGeometry(0.105, 0.22, 0.014); }), pMat);
          flapPanel.castShadow = false;
          flapPanel.position.set(side * 0.082, 0.145, 0.098);
          flapPanel.rotation.set(-0.18, side * 0.36, side * 0.14);
          bodyGroup.add(flapPanel);
          swimHideMeshes.push(flapPanel);
        });
        if (oIdHw === 'sunset-hibiscus-oring-skirt') {
          const oRing = new THREE.Mesh(getCachedGeo('tunicORingG', function () { return new THREE.TorusGeometry(0.017, 0.0042, 6, 16); }), jewelryGoldMat);
          oRing.castShadow = false;
          oRing.position.set(0, 0.412, 0.122 * (body.chest || 1.0));
          bodyGroup.add(oRing);
          swimHideMeshes.push(oRing);
        }
      } else if (oIdHw === 'leopard-pink-lace-maxi') {
        const pinkLaceMat = _sharedMatCache['pinkSarongMat'] || (_sharedMatCache['pinkSarongMat'] = markShared(
          new THREE.MeshStandardMaterial({ color: 0xff8ebb, roughness: 0.46, transparent: true, opacity: 0.86, side: THREE.DoubleSide })
        ));
        const sarongWrap = new THREE.Mesh(
          getCachedGeo('pinkSarongWrapG|' + torsoKey, function () { return buildContouredBeltGeometry(torsoScales, isMaleChar, isChild, 2.05, 0.018, 0.068); }),
          pinkLaceMat
        );
        sarongWrap.castShadow = false;
        bodyGroup.add(sarongWrap);
        const sarongTail = new THREE.Mesh(getCachedGeo('pinkSarongTailG', function () { return new THREE.BoxGeometry(0.055, 0.30, 0.014); }), pinkLaceMat);
        sarongTail.castShadow = false;
        sarongTail.position.set(0.155 * hipScale, -0.04, 0.052);
        sarongTail.rotation.z = 0.08;
        bodyGroup.add(sarongTail);
        swimHideMeshes.push(sarongWrap, sarongTail);
      } else if (oIdHw === 'red-gingham-peplum-flares') {
        const gMat = createShellMaterial('red-gingham', dressHex, goldHex, accentHex, trimHex, false, 1.0, false);
        const bProfG = getTorsoProfileParams(torsoScales, isMaleChar, isChild);
        const wPt = evalTorsoContinuousPoint(bProfG, 3.05, 0, 0.018);
        [-1, 1].forEach(function (side) {
          const bWing = new THREE.Mesh(getCachedGeo('ginghamBowWingG', function () { return new THREE.BoxGeometry(0.044, 0.024, 0.012); }), gMat);
          bWing.castShadow = false;
          bWing.position.set(side * 0.026, wPt[1], wPt[2] + 0.004);
          bWing.rotation.z = side * 0.24;
          bodyGroup.add(bWing);
          const bTail = new THREE.Mesh(getCachedGeo('ginghamBowTailG', function () { return new THREE.BoxGeometry(0.016, 0.085, 0.008); }), gMat);
          bTail.castShadow = false;
          bTail.position.set(side * 0.016, wPt[1] - 0.045, wPt[2] + 0.002);
          bTail.rotation.z = side * -0.18;
          bodyGroup.add(bTail);
          swimHideMeshes.push(bWing, bTail);
        });
      }
    }

    // Tailored 3D Folded Shirt Collar, Placket & Pearl Buttons for Sims 4-inspired Ribbed Button-Up Shirt
    if ((outfitPal.outfitId === 'ribbed-button-shirt' || (isSeparatesRoyal && sepTop && sepTop.id === 'ribbed-button')) && (role === 'royal' || role === 'friend' || role === 'citizen' || role === 'staff')) {
      const collarShirtMat = isWearableRoyalOutfit ? createShellMaterial('ribbed', isSeparatesRoyal ? outfitPal.topColor : dressHex, goldHex, accentHex, trimHex) : fabricMat;
      const collarWingGeo = getCachedGeo('ribbedCollarWing', function () { return new THREE.BoxGeometry(0.048, 0.092, 0.014); });
      [-1, 1].forEach(function (side) {
        const lapel = new THREE.Mesh(collarWingGeo, collarShirtMat);
        lapel.castShadow = false;
        lapel.position.set(side * 0.036, 0.525, 0.072);
        lapel.rotation.set(-0.24, side * 0.28, side * -0.44);
        bodyGroup.add(lapel);
        swimHideMeshes.push(lapel);
      });

      const placket = new THREE.Mesh(
        getCachedGeo('ribbedPlacket', function () { return new THREE.BoxGeometry(0.022, 0.34, 0.010); }),
        collarShirtMat
      );
      placket.castShadow = false;
      placket.position.set(0, 0.31, 0.112);
      bodyGroup.add(placket);
      swimHideMeshes.push(placket);

      const pearlBtnMat = getCachedStdMat('pearlBtnMat', { color: 0xf7f2ea, roughness: 0.18, metalness: 0.15 });
      const pearlBtnGeo = getCachedGeo('pearlBtnGeo', function () { return new THREE.SphereGeometry(0.0065, 6, 5); });
      for (let bi = 0; bi < 5; bi++) {
        const btn = new THREE.Mesh(pearlBtnGeo, pearlBtnMat);
        btn.castShadow = false;
        btn.position.set(0, 0.44 - bi * 0.065, 0.118);
        bodyGroup.add(btn);
        swimHideMeshes.push(btn);
      }
    }

    if (role === 'guard' || outfitPal.outfitId === 'royal-court-baroque') {
      const sashGeo = getCachedGeo('guardSash', function () { return new THREE.CylinderGeometry(0.14, 0.14, 0.42, 10, 1, true, -0.35, 0.7); });
      const sash1 = new THREE.Mesh(sashGeo, role === 'guard' ? trimMat : goldMat);
      sash1.castShadow = false;
      sash1.position.set(0, 0.34, 0.015);
      sash1.rotation.z = 0.42;
      bodyGroup.add(sash1);
      const sash2 = new THREE.Mesh(sashGeo, goldMat);
      sash2.castShadow = false;
      sash2.position.set(0, 0.34, 0.016);
      sash2.rotation.z = -0.44;
      bodyGroup.add(sash2);
      swimHideMeshes.push(sash1, sash2);

      const epauletGeo = getCachedGeo('brassEpaulet', function () { return new THREE.BoxGeometry(0.074, 0.018, 0.046); });
      [-1, 1].forEach(function (side) {
        const ep = new THREE.Mesh(epauletGeo, jewelryGoldMat);
        ep.castShadow = false;
        ep.position.set(side * 0.135 * shoulderScale, 0.545, 0.005);
        ep.rotation.z = side * -0.14;
        bodyGroup.add(ep);
        swimHideMeshes.push(ep);
      });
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

      if (role === 'surgeon' || role === 'anesthesiologist' || hasSurgicalPpe) {
        const pocketHex = role === 'anesthesiologist' ? 0x184252 : 0x4fb89b;
        const pocketMat = getCachedStdMat('pocket|' + pocketHex, { color: pocketHex, roughness: 0.45 });
        const pocket = new THREE.Mesh(getCachedGeo('medPocket', function () { return new THREE.BoxGeometry(0.08, 0.085, 0.02); }), pocketMat);
        pocket.position.set(0.072, 0.42, 0.112);
        bodyGroup.add(pocket);
        swimHideMeshes.push(pocket);

        // Mint scrub V-neck inner shirt bib + crisp white open doctor-coat lapels
        const scrubMat = getCachedStdMat('surgScrubBib|' + pocketHex, { color: pocketHex, roughness: 0.56 });
        const scrubBib = new THREE.Mesh(
          getCachedGeo('surgScrubBibG', function () { return new THREE.BoxGeometry(0.115, 0.17, 0.024); }),
          scrubMat
        );
        scrubBib.castShadow = false;
        scrubBib.position.set(0, 0.465, 0.104);
        bodyGroup.add(scrubBib);
        swimHideMeshes.push(scrubBib);
        [-1, 1].forEach(function (ls) {
          const coatLapel = new THREE.Mesh(
            getCachedGeo('surgCoatLapelG', function () { return new THREE.BoxGeometry(0.036, 0.18, 0.018); }),
            fabricMat
          );
          coatLapel.castShadow = false;
          coatLapel.position.set(ls * 0.044, 0.465, 0.114);
          coatLapel.rotation.z = ls * -0.14;
          bodyGroup.add(coatLapel);
          swimHideMeshes.push(coatLapel);
        });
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

    // Sculpted Anatomical Neck, SCM Tendons, Throat Notch, Collarbones & Nape Join
    const qClavNeck = (Math.round(clavicleDef * 10) / 10).toFixed(1);
    const neckGeoKey =
      'neckGeoV7|' +
      (isChild ? 'c|' : isMaleChar ? 'm|' : 'f|') +
      neckWidthScale.toFixed(2) + '|' + neckLengthScale.toFixed(2) + '|' +
      shoulderScale.toFixed(2) + '|' + shoulderSlope.toFixed(2) + '|' + qClavNeck + '|' + muscleScale.toFixed(2);
    const neckGeo = getCachedGeo(neckGeoKey, function () {
      return buildSculptedNeckAndCollarGeometry({
        neckWidth: neckWidthScale,
        neckLength: neckLengthScale,
        shoulders: shoulderScale,
        shoulderSlope: shoulderSlope,
        clavicleDef: clavicleDef,
        muscle: muscleScale,
      }, isMaleChar, isChild);
    });
    const neckTexKey =
      'neckTexV4|' +
      lookInfo.skinHex + '|' + lookInfo.skinShadowHex + '|' + lookInfo.skinHighlightHex + '|' +
      lookInfo.skinFinish + '|' + lookInfo.highlighterId + '|' + qClavNeck + '|' +
      lookInfo.laidEdges + '|' + lookInfo.hairRootHex + '|' + bodyOverlayKey + '|' + (isMaleChar ? 'm' : 'f');
    const neckTex = isNPC
      ? (_sharedTexCache[neckTexKey] || (_sharedTexCache[neckTexKey] = markShared(createNeckSkinTexture(lookInfo, { clavicleDef: clavicleDef }, 256))))
      : keepTex(createNeckSkinTexture(lookInfo, { clavicleDef: clavicleDef }, 512));
    const neckMat = isNPC
      ? getCachedStdMat('neckMatV4|' + neckTexKey, {
          map: neckTex,
          roughness: bodyRough,
          metalness: 0.01,
          envMapIntensity: bodyEnv,
        })
      : new THREE.MeshPhysicalMaterial({
          map: neckTex,
          bumpMap: skinGrainBumpTex,
          bumpScale: 0.0014,
          roughness: bodyRough,
          metalness: 0.01,
          sheen: bodySheen,
          sheenRoughness: Math.max(0.32, 0.65 - bodyGlowFactor * 0.22),
          sheenColor: new THREE.Color(lookInfo.skinHighlightHex),
          clearcoat: bodyClear,
          clearcoatRoughness: bodyClearRough,
          envMapIntensity: bodyEnv,
        });
    const neckMesh = new THREE.Mesh(neckGeo, neckMat);
    bodyGroup.add(neckMesh);

    const neckLenShiftY = (neckLengthScale - 1.0) * 0.052;
    if (role === 'royal' && acc.necklace && acc.necklace !== 'none') {
      const nId = acc.necklace;
      const isBlackChoker = nId === 'black-choker' || nId === 'heart-cord-pendant';
      const isPinkCord = nId === 'orchid-choker';
      const isPearlNeck = nId === 'pearl-choker' || nId === 'layered-pearls' || nId === 'pink-scallop-shell';
      const isCrystalChoker = nId === 'diamond-choker' || nId === 'tennis-choker';
      const isCubanLink = nId === 'cuban-link';
      const neckAccMat = isBlackChoker
        ? getCachedStdMat('neck|blackChoker', { color: 0x16141a, roughness: 0.34, metalness: 0.12 })
        : isPinkCord
          ? getCachedStdMat('neck|orchidCord', { color: 0xf05298, roughness: 0.42 })
          : isPearlNeck
            ? getCachedStdMat('neck|pearl', { color: 0xfaf4eb, roughness: 0.18, metalness: 0.15 })
            : isCrystalChoker
              ? getCachedStdMat('neck|silver', { color: 0xe6edf6, roughness: 0.14, metalness: 0.88 })
              : jewelryGoldMat;
      const isChokerHigh = isBlackChoker || isPinkCord || nId === 'pearl-choker' || nId === 'diamond-choker' || nId === 'tennis-choker';
      const collar = new THREE.Mesh(
        getCachedGeo((isChokerHigh ? 'necklaceChokerHighV4' : isCubanLink ? 'necklaceCubanV2' : 'necklaceCollarV3') + '|' + neckWidthScale.toFixed(2), function () {
          return new THREE.TorusGeometry((isChokerHigh ? 0.0348 : isCubanLink ? 0.049 : 0.047) * neckWidthScale, isCubanLink ? 0.0078 : isChokerHigh ? 0.0032 : 0.0062, 7, 22);
        }),
        neckAccMat
      );
      collar.rotation.x = Math.PI * (isChokerHigh ? 0.49 : 0.46);
      if (isChokerHigh) collar.scale.set(0.95, 1.04, 1.0);
      collar.position.set(0, (isChokerHigh ? 0.628 + neckLenShiftY * 0.55 : 0.598 + neckLenShiftY * 0.32), isChokerHigh ? 0.0040 : 0.007);
      bodyGroup.add(collar);
      swimHideMeshes.push(collar);

      if (isCrystalChoker) {
        const diaGemMat = getCachedStdMat('neck|diaGem', { color: 0xf4f9ff, roughness: 0.06, metalness: 0.25 });
        const diaGeo = getCachedGeo('neckDiaGemG', function () { return new THREE.OctahedronGeometry(0.0042, 0); });
        const count = nId === 'tennis-choker' ? 9 : 7;
        for (let di = 0; di < count; di++) {
          const ang = (di - (count - 1) * 0.5) * 0.24;
          const gem = new THREE.Mesh(diaGeo, diaGemMat);
          gem.castShadow = false;
          gem.position.set(Math.sin(ang) * 0.0355 * neckWidthScale, 0.627 + neckLenShiftY * 0.55, 0.0042 + Math.cos(ang) * 0.0365 * neckWidthScale);
          bodyGroup.add(gem);
          swimHideMeshes.push(gem);
        }
      } else if (nId === 'layered-pearls' || nId === 'layered-shell-coins' || nId === 'cross-gold-layered') {
        const collar2 = new THREE.Mesh(
          getCachedGeo('necklaceCollarLowV2|' + neckWidthScale.toFixed(2), function () { return new THREE.TorusGeometry(0.072 * neckWidthScale, 0.0052, 6, 18); }),
          jewelryGoldMat
        );
        collar2.rotation.x = Math.PI * 0.40;
        collar2.position.set(0, 0.562, 0.022);
        bodyGroup.add(collar2);
        swimHideMeshes.push(collar2);
        if (nId === 'cross-gold-layered') {
          const crV = new THREE.Mesh(getCachedGeo('neckCrossV', function () { return new THREE.BoxGeometry(0.005, 0.028, 0.004); }), jewelryGoldMat);
          const crH = new THREE.Mesh(getCachedGeo('neckCrossH', function () { return new THREE.BoxGeometry(0.018, 0.005, 0.004); }), jewelryGoldMat);
          crV.position.set(0, 0.525 + neckLenShiftY * 0.16, 0.076);
          crH.position.set(0, 0.531 + neckLenShiftY * 0.16, 0.076);
          bodyGroup.add(crV, crH);
          swimHideMeshes.push(crV, crH);
        } else if (nId === 'layered-shell-coins') {
          const coinP = new THREE.Mesh(getCachedGeo('neckMedallionG', function () { return new THREE.CylinderGeometry(0.015, 0.015, 0.005, 14); }), jewelryGoldMat);
          coinP.rotation.x = Math.PI * 0.5;
          coinP.position.set(0, 0.528 + neckLenShiftY * 0.16, 0.076);
          bodyGroup.add(coinP);
          swimHideMeshes.push(coinP);
        }
      } else if (nId === 'orchid-choker') {
        const orchidP = new THREE.Mesh(getCachedGeo('neckOrchidG', function () { return new THREE.SphereGeometry(0.014, 7, 5); }), getCachedStdMat('neck|orchid', { color: 0xe63682, roughness: 0.34 }));
        orchidP.scale.set(1.25, 1.0, 0.55);
        orchidP.position.set(0, 0.625 + neckLenShiftY * 0.55, 0.042);
        bodyGroup.add(orchidP);
        swimHideMeshes.push(orchidP);
      } else if (nId === 'spiral-gold-oval') {
        const spOval = new THREE.Mesh(getCachedGeo('neckSpiralOvalG', function () { return new THREE.TorusGeometry(0.014, 0.0038, 6, 14); }), jewelryGoldMat);
        spOval.scale.set(0.88, 1.25, 1.0);
        spOval.position.set(0, 0.495 + neckLenShiftY * 0.15, 0.088);
        bodyGroup.add(spOval);
        swimHideMeshes.push(spOval);
      } else if (nId === 'pink-scallop-shell') {
        const shellP = new THREE.Mesh(getCachedGeo('neckShellG', function () { return new THREE.CylinderGeometry(0.016, 0.007, 0.018, 8); }), getCachedStdMat('neck|shellPink', { color: 0xf7a4c2, roughness: 0.28 }));
        shellP.scale.set(1.1, 1.0, 0.55);
        shellP.position.set(0, 0.532 + neckLenShiftY * 0.18, 0.075);
        bodyGroup.add(shellP);
        swimHideMeshes.push(shellP);
      } else if (nId === 'heart-cord-pendant' || nId === 'gold-charm-pendant' || nId === 'sapphire-pendant' || nId === 'gold-medallion' || nId === 'emerald-pendant' || nId === 'sapphire-tiara-set') {
        const isMedallion = nId === 'gold-medallion';
        const pendMat = nId === 'emerald-pendant'
          ? getCachedStdMat('pend|em', { color: 0x1c9c6b, roughness: 0.14, metalness: 0.35 })
          : (nId === 'sapphire-pendant' || nId === 'sapphire-tiara-set')
            ? getCachedStdMat('pend|sap', { color: 0x2659c7, roughness: 0.14, metalness: 0.35 })
            : jewelryGoldMat;
        const charm = new THREE.Mesh(
          getCachedGeo(isMedallion ? 'neckMedallionG' : 'neckCharm', function () {
            return isMedallion ? new THREE.CylinderGeometry(0.015, 0.015, 0.005, 14) : new THREE.OctahedronGeometry(0.014, 1);
          }),
          pendMat
        );
        if (isMedallion) {
          charm.rotation.x = Math.PI * 0.5;
        } else {
          charm.scale.set(0.95, 1.35, 0.55);
        }
        charm.position.set(0, 0.532 + neckLenShiftY * 0.18, 0.074);
        bodyGroup.add(charm);
        swimHideMeshes.push(charm);
      }
    }

    // 3. Continuous Seamless Arms + Elevated Tailored Worn Sleeves + Connected Hands + Nails
    const shoulderSpan = 0.128 * shoulderScale;
    const armR = 0.039 * armScale;
    const oIdArm = outfitPal.outfitId;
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
      role === 'nurse';

    const wornSleeveMode = isWearableRoyalOutfit ? (wornSpec.sleeveMode || 'none') : 'none';
    const hasShellSleeves = isWearableRoyalOutfit && wornSleeveMode !== 'none';
    const isLongShellSleeve = hasShellSleeves && (wornSleeveMode === 'long' || wornSleeveMode === 'bell' || wornSleeveMode === 'offshoulder');

    const jacketArmMat = hasShellSleeves
      ? createShellMaterial(
          wornSpec.sleevePattern || 'solid',
          wornSpec.sleeveColor || dressHex,
          goldHex,
          accentHex,
          trimHex,
          Boolean(wornSpec.sleeveSheer),
          wornSpec.sleeveSheer ? (wornSpec.sleevePattern === 'lace' ? 0.72 : 0.48) : 1.0,
          Boolean(wornSpec.sleeveSheer || wornSleeveMode === 'bell')
        )
      : fabricMat;

    function buildSleeveShellPair(side, rArm, mode, armL, isPuffer, muscScale) {
      const segs = 16;
      const aL = typeof armL === 'number' ? armL : 1.0;
      const puf = isPuffer ? 1.18 : 1.0;
      const mSc = typeof muscScale === 'number' ? muscScale : 1.0;
      const muscCap = 0.98 + (mSc - 1.0) * 0.22;
      const muscSwell = 1.0 + (mSc - 1.0) * 0.16;
      const mPad = 0.0055;
      const elbX = side * 0.036;
      const elbY = -0.254 * aL;
      const elbZ = 0.006;

      function ringsToGeo(ringArr) {
        const pos = [];
        const slvUv = [];
        const idx = [];
        for (let r = 0; r < ringArr.length; r++) {
          const ring = ringArr[r];
          const vCoord = r / Math.max(1, ringArr.length - 1);
          for (let s = 0; s <= segs; s++) {
            const th = (s / segs) * Math.PI * 2;
            pos.push(ring[0] + Math.sin(th) * ring[3], ring[1], ring[2] + Math.cos(th) * ring[4]);
            slvUv.push(s / segs, vCoord);
          }
        }
        const stride = segs + 1;
        for (let r = 0; r < ringArr.length - 1; r++) {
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
        gSleeve.setAttribute('uv', new THREE.Float32BufferAttribute(slvUv, 2));
        gSleeve.setIndex(idx);
        gSleeve.computeVertexNormals();
        return gSleeve;
      }

      if (mode === 'short') {
        return {
          upperGeo: ringsToGeo([
            [-side * 0.026, 0.022, 0.0, rArm * 0.98 + mPad, rArm * 0.94 + mPad],
            [side * 0.011, -0.028 * aL, -0.001, rArm * 1.12 * muscCap + mPad, rArm * 1.06 * muscCap + mPad],
            [side * 0.018, -0.095 * aL, -0.003, rArm * 1.04 * muscSwell + mPad, rArm * 1.02 * muscSwell + mPad],
            [side * 0.025, -0.155 * aL, -0.003, rArm * 0.98 * muscSwell + mPad, rArm * 0.97 * muscSwell + mPad],
            [side * 0.025, -0.151 * aL, -0.003, rArm * 0.87, rArm * 0.86],
          ]),
          forearmGeo: null,
        };
      } else if (mode === 'puff') {
        return {
          upperGeo: ringsToGeo([
            [-side * 0.024, 0.020, 0.0, rArm * 1.00 + mPad, rArm * 0.96 + mPad],
            [side * 0.014, -0.044 * aL, 0.0, rArm * 1.38 * muscCap + mPad, rArm * 1.34 * muscCap + mPad],
            [side * 0.022, -0.105 * aL, -0.002, rArm * 1.32 * muscSwell + mPad, rArm * 1.28 * muscSwell + mPad],
            [side * 0.026, -0.165 * aL, -0.003, rArm * 1.00 * muscSwell + mPad, rArm * 0.98 * muscSwell + mPad],
            [side * 0.026, -0.162 * aL, -0.003, rArm * 0.86, rArm * 0.85],
          ]),
          forearmGeo: null,
        };
      } else if (mode === 'offshoulder') {
        return {
          upperGeo: ringsToGeo([
            [side * 0.014, -0.052 * aL, -0.001, rArm * 0.92 * muscSwell, rArm * 0.89 * muscSwell],
            [side * 0.014, -0.048 * aL, -0.001, rArm * 1.12 * muscSwell + mPad, rArm * 1.08 * muscSwell + mPad],
            [side * 0.018, -0.095 * aL, -0.003, rArm * 1.04 * muscSwell + mPad, rArm * 1.02 * muscSwell + mPad],
            [side * 0.026, -0.168 * aL, -0.003, rArm * 0.96 * muscSwell + mPad, rArm * 0.95 * muscSwell + mPad],
            [elbX, elbY, elbZ, rArm * 0.88 + mPad, rArm * 0.86 + mPad],
            [elbX, elbY - 0.014 * aL, elbZ, rArm * 0.72, rArm * 0.70],
          ]),
          forearmGeo: ringsToGeo([
            [0, 0.014 * aL, 0, rArm * 0.72, rArm * 0.70],
            [0, 0, 0, rArm * 0.88 + mPad, rArm * 0.86 + mPad],
            [side * 0.041 - elbX, -0.320 * aL - elbY, 0.017 - elbZ, rArm * 0.86 * muscSwell + mPad, rArm * 0.83 * muscSwell + mPad],
            [side * 0.045 - elbX, -0.395 * aL - elbY, 0.030 - elbZ, rArm * 0.74 + mPad, rArm * 0.68 + mPad],
            [side * 0.047 - elbX, -0.456 * aL - elbY, 0.041 - elbZ, rArm * 0.66 + mPad * 0.7, rArm * 0.56 + mPad * 0.7],
            [side * 0.047 - elbX, -0.452 * aL - elbY, 0.041 - elbZ, rArm * 0.56, rArm * 0.46],
          ]),
        };
      } else if (mode === 'bell') {
        return {
          upperGeo: ringsToGeo([
            [-side * 0.026, 0.022, 0.0, rArm * 0.98 + mPad, rArm * 0.94 + mPad],
            [side * 0.011, -0.028 * aL, -0.001, rArm * 1.12 * muscCap + mPad, rArm * 1.06 * muscCap + mPad],
            [side * 0.022, -0.145 * aL, -0.003, rArm * 1.01 * muscSwell + mPad, rArm * 0.99 * muscSwell + mPad],
            [elbX, elbY, elbZ, rArm * 0.96 + mPad, rArm * 0.94 + mPad],
            [elbX, elbY - 0.014 * aL, elbZ, rArm * 0.80, rArm * 0.78],
          ]),
          forearmGeo: ringsToGeo([
            [0, 0.014 * aL, 0, rArm * 0.80, rArm * 0.78],
            [0, 0, 0, rArm * 0.96 + mPad, rArm * 0.94 + mPad],
            [side * 0.044 - elbX, -0.365 * aL - elbY, 0.028 - elbZ, rArm * 1.28 * muscSwell + mPad, rArm * 1.24 * muscSwell + mPad],
            [side * 0.047 - elbX, -0.460 * aL - elbY, 0.043 - elbZ, rArm * 1.60 + mPad, rArm * 1.56 + mPad],
          ]),
        };
      }
      return {
        upperGeo: ringsToGeo([
          [-side * 0.026, 0.022, 0.0, rArm * 0.98 * puf + mPad, rArm * 0.94 * puf + mPad],
          [side * 0.011, -0.028 * aL, -0.001, rArm * 1.12 * muscCap * puf + mPad, rArm * 1.06 * muscCap * puf + mPad],
          [side * 0.022, -0.140 * aL, -0.003, rArm * 1.03 * muscSwell * puf + mPad, rArm * 1.01 * muscSwell * puf + mPad],
          [elbX, elbY, elbZ, rArm * 0.91 * puf + mPad, rArm * 0.89 * puf + mPad],
          [elbX, elbY - 0.014 * aL, elbZ, rArm * 0.75 * puf, rArm * 0.73 * puf],
        ]),
        forearmGeo: ringsToGeo([
          [0, 0.014 * aL, 0, rArm * 0.75 * puf, rArm * 0.73 * puf],
          [0, 0, 0, rArm * 0.91 * puf + mPad, rArm * 0.89 * puf + mPad],
          [side * 0.041 - elbX, -0.320 * aL - elbY, 0.017 - elbZ, rArm * 0.88 * muscSwell * puf + mPad, rArm * 0.85 * muscSwell * puf + mPad],
          [side * 0.045 - elbX, -0.395 * aL - elbY, 0.030 - elbZ, rArm * 0.77 * puf + mPad, rArm * 0.70 * puf + mPad],
          [side * 0.047 - elbX, -0.456 * aL - elbY, 0.041 - elbZ, rArm * 0.69 * (isPuffer ? 1.05 : 1.0) + mPad * 0.7, rArm * 0.59 * (isPuffer ? 1.05 : 1.0) + mPad * 0.7],
          [side * 0.047 - elbX, -0.452 * aL - elbY, 0.041 - elbZ, rArm * 0.56, rArm * 0.46],
        ]),
      };
    }

    function makeArm(side) {
      const armPivot = new THREE.Group();
      armPivot.position.set(side * shoulderSpan, 0.500 - shoulderSlope * 0.14, 0.002);

      const elbX = side * 0.036;
      const elbY = -0.254 * armLenScale;
      const elbZ = 0.006;
      const elbowPivot = new THREE.Group();
      elbowPivot.position.set(elbX, elbY, elbZ);
      armPivot.add(elbowPivot);

      const isFullGlove = !isLongShellSleeve && (acc.gloves === 'ivory-opera' || acc.gloves === 'noir-satin');
      const isMotoGlove = role === 'royal' && acc.gloves === 'leather-moto';
      const isNitrileGlove = hasSurgicalPpe;
      const nitrileMat = isNitrileGlove
        ? getCachedStdMat('surgGloveNitrile', { color: 0x95d4ef, roughness: 0.34, metalness: 0.02 })
        : null;
      const armMat =
        role === 'guard' || hasUniformSleeves
          ? fabricMat
          : isFullGlove
            ? gloveMat
            : armSkinMat;

      const armGeoKey = 'armSegV5|' + side + '|' + armR.toFixed(3) + '|' + muscleScale.toFixed(2) + '|' + armLenScale.toFixed(2) + '|' + armDef.toFixed(2);
      const upperArmGeo = getCachedGeo(armGeoKey + '|up', function () {
        return buildArmSegmentGeometries(side, armR, muscleScale, armLenScale, armDef).upperGeo;
      });
      const forearmGeo = getCachedGeo(armGeoKey + '|lo', function () {
        return buildArmSegmentGeometries(side, armR, muscleScale, armLenScale, armDef).forearmGeo;
      });
      const armMesh = new THREE.Mesh(upperArmGeo, armMat);
      armPivot.add(armMesh);
      swimArmMeshes.push({ mesh: armMesh, origMat: armMat, skinSwimMat: armSkinMat });

      const forearmMesh = new THREE.Mesh(forearmGeo, armMat);
      elbowPivot.add(forearmMesh);
      swimArmMeshes.push({ mesh: forearmMesh, origMat: armMat, skinSwimMat: armSkinMat });

      // Connected Hand Group on elbowPivot overlapping forearm wrist seamlessly
      const handGroup = new THREE.Group();
      handGroup.position.set(side * 0.047 - elbX, -0.468 * armLenScale - elbY, 0.042 - elbZ);
      elbowPivot.add(handGroup);

      const handMat = isNitrileGlove ? nitrileMat : isFullGlove ? gloveMat : handSkinMat;
      const palmMesh = new THREE.Mesh(
        getCachedGeo('palmGeoV3|' + side + '|' + armR.toFixed(3), function () { return buildAnatomicalPalmGeometry(side, armR); }),
        handMat
      );
      palmMesh.castShadow = false;
      handGroup.add(palmMesh);
      swimArmMeshes.push({ mesh: palmMesh, origMat: handMat, skinSwimMat: handSkinMat });

      // Elevated 3D Fingerless Leather Moto Glove cuff & palm wrap (leaves fingers & nails bare!)
      if (isMotoGlove) {
        const motoWrap = new THREE.Mesh(
          getCachedGeo('motoGlovePalm|' + side + '|' + armR.toFixed(3), function () { return new THREE.CylinderGeometry(armR * 0.68, armR * 0.72, 0.056, 12); }),
          gloveMat
        );
        motoWrap.castShadow = false;
        motoWrap.scale.set(0.76, 1.0, 1.15);
        motoWrap.position.set(side * -0.002, -0.022, 0.001);
        handGroup.add(motoWrap);
        const motoWrist = new THREE.Mesh(
          getCachedGeo('motoGloveWrist|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 0.56, 0.0055, 5, 12); }),
          gloveMat
        );
        motoWrist.castShadow = false;
        motoWrist.rotation.x = Math.PI * 0.5;
        motoWrist.position.set(0, 0.006, 0.001);
        handGroup.add(motoWrist);
        swimHideMeshes.push(motoWrap, motoWrist);
      } else if (role === 'royal' && acc.gloves === 'lace-mittens') {
        const laceCuff = new THREE.Mesh(
          getCachedGeo('laceMittenCuff|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 0.60, 0.0075, 5, 14); }),
          gloveMat
        );
        laceCuff.castShadow = false;
        laceCuff.rotation.x = Math.PI * 0.5;
        laceCuff.position.set(0, -0.004, 0.001);
        handGroup.add(laceCuff);
        swimHideMeshes.push(laceCuff);
      }

      // Nail proportions based on NAIL_SHAPES
      const nShape = acc.nailShape || 'short-round';
      const nScaleX = nShape === 'stiletto' ? 0.76 : nShape === 'long-coffin' ? 0.88 : nShape === 'medium-almond' ? 0.94 : 1.04;
      const nScaleY = nShape === 'stiletto' ? 2.05 : nShape === 'long-coffin' ? 1.85 : nShape === 'medium-almond' ? 1.45 : nShape === 'short-round' ? 1.06 : 0.85;
      const showNails = !isFullGlove && role === 'royal';
      const nailPlateGeo = getCachedGeo('fNailPlateV2|' + armR.toFixed(3), function () {
        return new THREE.BoxGeometry(armR * 0.14, armR * 0.32, armR * 0.22);
      });
      const nailTipGeo = isFrenchTipNail
        ? getCachedGeo('fNailTipV2|' + armR.toFixed(3), function () { return new THREE.BoxGeometry(armR * 0.13, armR * 0.14, armR * 0.21); })
        : null;

      const fingerPivots = [];
      const proxGeo = getCachedGeo('fProxV3|' + armR.toFixed(3), function () {
        return new THREE.CapsuleGeometry(armR * 0.144, armR * 0.36, 4, 7);
      });
      const distGeo = getCachedGeo('fDistV3|' + armR.toFixed(3), function () {
        return new THREE.CapsuleGeometry(armR * 0.118, armR * 0.30, 4, 7);
      });
      const fingerLens = [0.94, 1.06, 0.98, 0.82];
      for (let fi = 0; fi < 4; fi++) {
        const fPivot = new THREE.Group();
        fPivot.position.set(side * (fi - 1.5) * 0.0014, -0.052, 0.0115 - fi * 0.0078);
        fPivot.rotation.set(-0.05 + fi * 0.036, 0, -side * (0.12 + fi * 0.034));
        const fScale = fingerLens[fi];

        const prox = new THREE.Mesh(proxGeo, handMat);
        prox.castShadow = false;
        prox.scale.set(0.96, fScale, 0.98);
        prox.position.set(0, -armR * 0.22 * fScale, 0);
        fPivot.add(prox);
        swimArmMeshes.push({ mesh: prox, origMat: handMat, skinSwimMat: handSkinMat });

        const dist = new THREE.Mesh(distGeo, handMat);
        dist.castShadow = false;
        dist.scale.set(0.92, fScale, 0.94);
        dist.position.set(-side * armR * 0.045, -armR * 0.52 * fScale, 0.002);
        dist.rotation.set(0.14, 0, -side * 0.18);
        fPivot.add(dist);
        swimArmMeshes.push({ mesh: dist, origMat: handMat, skinSwimMat: handSkinMat });

        if (showNails) {
          const nail = new THREE.Mesh(nailPlateGeo, nailMat);
          nail.castShadow = false;
          nail.scale.set(nScaleX, nScaleY, 1.0);
          nail.position.set(side * armR * 0.042, -armR * (0.60 * fScale + 0.08 * nScaleY), 0.0025);
          nail.rotation.z = -side * 0.16;
          fPivot.add(nail);
          if (isFrenchTipNail && nailTipGeo && frenchTipMat) {
            const fTip = new THREE.Mesh(nailTipGeo, frenchTipMat);
            fTip.castShadow = false;
            fTip.scale.set(nScaleX * 0.96, nScaleY * 0.72, 0.98);
            fTip.position.set(side * armR * 0.046, -armR * (0.60 * fScale + 0.24 * nScaleY), 0.0025);
            fTip.rotation.z = -side * 0.16;
            fPivot.add(fTip);
          }
        }

        // 3D Rings on Ring/Index finger (left hand or both for stacked)
        if (role === 'royal' && !isFullGlove && acc.rings && acc.rings !== 'none') {
          const isRingTarget = (side === -1 && fi === 2) || (acc.rings === 'stacked-silver' && side === 1 && fi === 0);
          if (isRingTarget) {
            const rMat = acc.rings === 'stacked-silver'
              ? getCachedStdMat('ring|silver', { color: 0xe2e8f0, roughness: 0.18, metalness: 0.88 })
              : jewelryGoldMat;
            const ringBand = new THREE.Mesh(
              getCachedGeo('ringBandV2|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 0.165, armR * 0.036, 5, 10); }),
              rMat
            );
            ringBand.castShadow = false;
            ringBand.rotation.x = Math.PI * 0.5;
            ringBand.position.set(0, -armR * 0.20 * fScale, 0);
            fPivot.add(ringBand);
            swimHideMeshes.push(ringBand);

            if (acc.rings === 'diamond-solitaire' || acc.rings === 'pearl-cluster' || acc.rings === 'signet-gold') {
              const rGemMat = acc.rings === 'diamond-solitaire'
                ? getCachedStdMat('ringGem|dia', { color: 0xf8fbff, roughness: 0.06, metalness: 0.25 })
                : acc.rings === 'pearl-cluster'
                  ? getCachedStdMat('ringGem|pearl', { color: 0xfcf6ee, roughness: 0.16, metalness: 0.12 })
                  : jewelryGoldMat;
              const rGem = new THREE.Mesh(
                getCachedGeo('ringGemG', function () { return new THREE.OctahedronGeometry(0.0042, 0); }),
                rGemMat
              );
              rGem.castShadow = false;
              rGem.scale.set(0.85, 0.85, 1.15);
              rGem.position.set(side * armR * 0.17, -armR * 0.20 * fScale, 0.002);
              fPivot.add(rGem);
              swimHideMeshes.push(rGem);
            }
          }
        }

        handGroup.add(fPivot);
        fingerPivots.push(fPivot);
      }

      // Articulated 2-segment Thumb + Thumbnail (opposing index & middle fingers)
      const thumbPivot = new THREE.Group();
      thumbPivot.position.set(side * -0.006, -0.020, 0.0175);
      thumbPivot.rotation.set(-0.20, side * 0.22, side * -0.34);
      const thumbProx = new THREE.Mesh(proxGeo, handMat);
      thumbProx.castShadow = false;
      thumbProx.scale.set(1.06, 0.62, 1.06);
      thumbProx.position.set(0, -armR * 0.16, 0);
      thumbPivot.add(thumbProx);
      swimArmMeshes.push({ mesh: thumbProx, origMat: handMat, skinSwimMat: handSkinMat });

      const thumbDist = new THREE.Mesh(distGeo, handMat);
      thumbDist.castShadow = false;
      thumbDist.scale.set(1.02, 0.56, 1.02);
      thumbDist.position.set(-side * armR * 0.03, -armR * 0.34, 0.003);
      thumbDist.rotation.set(0.18, 0, -side * 0.16);
      thumbPivot.add(thumbDist);
      swimArmMeshes.push({ mesh: thumbDist, origMat: handMat, skinSwimMat: handSkinMat });

      if (showNails) {
        const tNail = new THREE.Mesh(nailPlateGeo, nailMat);
        tNail.castShadow = false;
        tNail.scale.set(nScaleX * 1.06, nScaleY * 0.85, 1.05);
        tNail.position.set(side * armR * 0.048, -armR * 0.42, 0.003);
        tNail.rotation.z = -side * 0.16;
        thumbPivot.add(tNail);
      }
      handGroup.add(thumbPivot);

      // 3D Wristwatch on left wrist (when sleeve doesn't cover wrist)
      if (role === 'royal' && side === -1 && acc.watch && acc.watch !== 'none' && !isLongShellSleeve) {
        const wId = acc.watch;
        const wStrapMat = wId === 'gold-tank'
          ? jewelryGoldMat
          : wId === 'leather-chrono'
            ? getCachedStdMat('watch|leather', { color: 0x4b2e1e, roughness: 0.56 })
            : getCachedStdMat('watch|sport', { color: 0x1c1e24, roughness: 0.42 });
        const wFaceMat = wId === 'smart-sport'
          ? getCachedStdMat('watchFace|smart', { color: 0x1e293b, emissive: 0x38bdf8, emissiveIntensity: 0.32, roughness: 0.15 })
          : getCachedStdMat('watchFace|classic', { color: 0xf8f5ee, roughness: 0.2 });
        const wBand = new THREE.Mesh(
          getCachedGeo('watchBandV2|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 0.50, 0.0046, 5, 14); }),
          wStrapMat
        );
        wBand.castShadow = false;
        wBand.rotation.x = Math.PI * 0.5;
        wBand.position.set(0, 0.002, 0.001);
        handGroup.add(wBand);
        const wDial = new THREE.Mesh(
          getCachedGeo('watchDial', function () { return new THREE.BoxGeometry(0.006, 0.016, 0.014); }),
          wFaceMat
        );
        wDial.castShadow = false;
        wDial.position.set(-armR * 0.50, 0.002, 0.003);
        handGroup.add(wDial);
        swimHideMeshes.push(wBand, wDial);
      }

      if (hasShellSleeves) {
        const slvKey = 'slvSegV5|' + side + '|' + armR.toFixed(3) + '|' + armLenScale.toFixed(2) + '|' + wornSleeveMode + '|' + (wornSpec.sleevePuffer ? 1 : 0) + '|' + muscleScale.toFixed(2);
        const upperSlvGeo = getCachedGeo(slvKey + '|up', function () {
          return buildSleeveShellPair(side, armR, wornSleeveMode, armLenScale, wornSpec.sleevePuffer, muscleScale).upperGeo;
        });
        const sleeveMesh = new THREE.Mesh(upperSlvGeo, jacketArmMat);
        armPivot.add(sleeveMesh);
        swimHideMeshes.push(sleeveMesh);

        if (isLongShellSleeve) {
          const foreSlvGeo = getCachedGeo(slvKey + '|lo', function () {
            return buildSleeveShellPair(side, armR, wornSleeveMode, armLenScale, wornSpec.sleevePuffer, muscleScale).forearmGeo;
          });
          if (foreSlvGeo) {
            const foreSleeveMesh = new THREE.Mesh(foreSlvGeo, jacketArmMat);
            elbowPivot.add(foreSleeveMesh);
            swimHideMeshes.push(foreSleeveMesh);
          }
        }

        if (wornSpec.outerJacket && wornSpec.outerJacket.shearlingCollar) {
          const shearCuff = new THREE.Mesh(
            getCachedGeo('shearCuff|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 0.80, 0.011, 6, 12); }),
            trimMat
          );
          shearCuff.rotation.x = Math.PI * 0.52;
          shearCuff.position.set(side * 0.047 - elbX, -0.448 * armLenScale - elbY, 0.041 - elbZ);
          elbowPivot.add(shearCuff);
          swimHideMeshes.push(shearCuff);
        }
      }

      if (role === 'royal' && acc.bracelets && acc.bracelets !== 'none' && !isLongShellSleeve) {
        const bId = acc.bracelets;
        if (bId === 'gold-bangles') {
          for (let bi = 0; bi < 3; bi++) {
            const bMesh = new THREE.Mesh(
              getCachedGeo('bangle|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 0.64, 0.0045, 5, 12); }),
              jewelryGoldMat
            );
            bMesh.rotation.x = Math.PI * 0.52;
            bMesh.position.set(side * (0.046 + bi * 0.001) - elbX, -0.415 * armLenScale - bi * 0.018 - elbY, 0.036 + bi * 0.003 - elbZ);
            elbowPivot.add(bMesh);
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
            bMesh.position.set(side * 0.047 - elbX, -0.425 * armLenScale - bi * 0.024 - elbY, 0.038 + bi * 0.004 - elbZ);
            elbowPivot.add(bMesh);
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
            bMesh.position.set(side * 0.047 - elbX, -0.425 * armLenScale - bi * 0.022 - elbY, 0.038 + bi * 0.004 - elbZ);
            elbowPivot.add(bMesh);
            swimHideMeshes.push(bMesh);
          }
        } else if (bId === 'floral-arm-cuff') {
          const armFlowerMat = getCachedStdMat('brac|floralArm', { color: 0xf47eb2, roughness: 0.32 });
          const band = new THREE.Mesh(getCachedGeo('bangle|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 0.64, 0.0045, 5, 12); }), jewelryGoldMat);
          band.rotation.x = Math.PI * 0.52;
          band.position.set(side * 0.047 - elbX, -0.415 * armLenScale - elbY, 0.036 - elbZ);
          elbowPivot.add(band);
          const flNode = new THREE.Mesh(getCachedGeo('bracFlowerG', function () { return new THREE.SphereGeometry(0.009, 7, 5); }), armFlowerMat);
          flNode.position.set(side * (0.047 + armR * 0.68) - elbX, -0.415 * armLenScale - elbY, 0.038 - elbZ);
          elbowPivot.add(flNode);
          swimHideMeshes.push(band, flNode);
        } else if (bId === 'tortoise-bangles') {
          const tortMat = getCachedStdMat('brac|tortoise', { color: 0x7c451c, roughness: 0.22, metalness: 0.12 });
          for (let bi = 0; bi < 3; bi++) {
            const bMesh = new THREE.Mesh(
              getCachedGeo('tortBangle|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 0.66, 0.0075, 5, 12); }),
              bi === 1 ? jewelryGoldMat : tortMat
            );
            bMesh.rotation.x = Math.PI * 0.52;
            bMesh.position.set(side * (0.046 + bi * 0.001) - elbX, -0.412 * armLenScale - bi * 0.020 - elbY, 0.036 + bi * 0.003 - elbZ);
            elbowPivot.add(bMesh);
            swimHideMeshes.push(bMesh);
          }
        } else if (bId === 'clover-bracelet') {
          const chainRing = new THREE.Mesh(
            getCachedGeo('cloverBand|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 0.64, 0.0038, 5, 14); }),
            jewelryGoldMat
          );
          chainRing.rotation.x = Math.PI * 0.52;
          chainRing.position.set(side * 0.047 - elbX, -0.428 * armLenScale - elbY, 0.039 - elbZ);
          elbowPivot.add(chainRing);
          swimHideMeshes.push(chainRing);

          const onyxMat = getCachedStdMat('brac|onyx', { color: 0x16141b, roughness: 0.16, metalness: 0.2 });
          const motifGeo = getCachedGeo('cloverMotifG', function () { return new THREE.BoxGeometry(0.011, 0.011, 0.005); });
          for (let ci = 0; ci < 3; ci++) {
            const ang = (ci - 1) * 0.72 + (side > 0 ? 0.35 : -0.35);
            const clv = new THREE.Mesh(motifGeo, onyxMat);
            clv.castShadow = false;
            clv.rotation.z = Math.PI * 0.25;
            clv.position.set(
              side * 0.047 + Math.sin(ang) * armR * 0.66 - elbX,
              -0.428 * armLenScale - elbY,
              0.039 + Math.cos(ang) * armR * 0.66 - elbZ
            );
            elbowPivot.add(clv);
            swimHideMeshes.push(clv);
          }
        }
      }

      // 3D Sculpted Handbag carried on right hand/forearm
      if (role === 'royal' && side === 1 && acc.bag && acc.bag !== 'none') {
        const bId = acc.bag;
        const bagGrp = new THREE.Group();
        const isBlackBag = bId === 'quilted-chain';
        const isTanBag = bId === 'mini-kelly' || bId === 'atelier-tote' || bId === 'tan-croc-bag' || bId === 'caramel-bowling-bag';
        const isCrystalBag = bId === 'crystal-clutch';
        const bagColorMap = {
          'beaded-crescent': 0xd8cdb8,
          'tan-croc-bag': 0xc29e70,
          'orchid-handbag': 0xf05c9e,
          'yellow-floral-basket': 0xf2de72,
          'caramel-bowling-bag': 0xc8843e,
          'leopard-pink-saddle': 0xff8ebb,
          'denim-buckle-bag': 0x5276aa,
          'pink-tiedye-saddle': 0xf07cb8,
          'ivory-beaded-purse': 0xf6ede0,
        };
        const bagMat = bagColorMap[bId]
          ? getCachedStdMat('bag|custom|' + bId, { color: bagColorMap[bId], roughness: 0.42, metalness: 0.06 })
          : isCrystalBag
            ? getCachedStdMat('bag|crystal', { color: 0xebf2fa, roughness: 0.12, metalness: 0.78 })
            : isBlackBag
              ? getCachedStdMat('bag|quilted', { color: 0x18161d, roughness: 0.32, metalness: 0.12 })
              : isTanBag
                ? getCachedStdMat('bag|tan', { color: bId === 'atelier-tote' ? 0x6b4530 : 0xc69464, roughness: 0.42, metalness: 0.08 })
                : getCachedStdMat('bag|crescent', { color: 0x4b1d2e, roughness: 0.28, metalness: 0.14 });

        if (bId === 'crystal-clutch' || bId === 'ivory-beaded-purse') {
          bagGrp.position.set(0.016, -0.056, 0.012);
          const clutch = new THREE.Mesh(getCachedGeo('bagClutchG', function () { return new THREE.BoxGeometry(0.032, 0.095, 0.165); }), bagMat);
          clutch.castShadow = castCharShadow;
          bagGrp.add(clutch);
          const clasp = new THREE.Mesh(getCachedGeo('bagClaspG', function () { return new THREE.SphereGeometry(0.010, 6, 5); }), jewelryGoldMat);
          clasp.position.set(0.016, 0.048, 0.0);
          bagGrp.add(clasp);
          if (bId === 'ivory-beaded-purse') {
            const ivStrap = new THREE.Mesh(getCachedGeo('bagIvStrapG', function () { return new THREE.TorusGeometry(0.042, 0.0045, 5, 14, Math.PI); }), bagMat);
            ivStrap.position.set(0, 0.048, 0);
            ivStrap.rotation.y = Math.PI * 0.5;
            bagGrp.add(ivStrap);
          }
        } else if (bId === 'atelier-tote' || bId === 'yellow-floral-basket' || bId === 'caramel-bowling-bag') {
          bagGrp.position.set(0.024, -0.138, 0.015);
          const toteGeo = getCachedGeo('bagToteTrapG', function () {
            const sh = new THREE.Shape();
            sh.moveTo(-0.088, -0.098);
            sh.lineTo(0.088, -0.098);
            sh.lineTo(0.114, 0.098);
            sh.lineTo(-0.114, 0.098);
            sh.closePath();
            const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.056, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.007, bevelSegments: 2, curveSegments: 6 });
            eg.rotateY(Math.PI * 0.5);
            eg.center();
            return eg;
          });
          const tote = new THREE.Mesh(toteGeo, bagMat);
          tote.castShadow = castCharShadow;
          bagGrp.add(tote);
          const cuffGeo = getCachedGeo('bagToteCuffG', function () { return new THREE.BoxGeometry(0.072, 0.020, 0.232); });
          const toteBelt = new THREE.Mesh(cuffGeo, jewelryGoldMat);
          toteBelt.position.set(0, 0.058, 0);
          bagGrp.add(toteBelt);
          const toteLock = new THREE.Mesh(getCachedGeo('bagLockG', function () { return new THREE.BoxGeometry(0.012, 0.024, 0.026); }), jewelryGoldMat);
          toteLock.position.set(0.036, 0.056, 0);
          bagGrp.add(toteLock);
          [-0.024, 0.024].forEach(function (hx) {
            const handle = new THREE.Mesh(getCachedGeo('bagToteHdl', function () { return new THREE.TorusGeometry(0.056, 0.006, 6, 14, Math.PI); }), bagMat);
            handle.position.set(hx, 0.098, 0);
            handle.rotation.y = Math.PI * 0.5;
            bagGrp.add(handle);
          });
        } else if (bId === 'crescent-shoulder' || bId === 'beaded-crescent' || bId === 'leopard-pink-saddle' || bId === 'pink-tiedye-saddle') {
          bagGrp.position.set(0.022, -0.105, 0.010);
          const crescBodyGeo = getCachedGeo('bagCrescSculptG', function () {
            const sh = new THREE.Shape();
            sh.moveTo(-0.105, 0.025);
            sh.quadraticCurveTo(0, -0.095, 0.105, 0.025);
            sh.quadraticCurveTo(0, -0.015, -0.105, 0.025);
            sh.closePath();
            const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.044, bevelEnabled: true, bevelThickness: 0.010, bevelSize: 0.008, bevelSegments: 2, curveSegments: 10 });
            eg.rotateY(Math.PI * 0.5);
            eg.center();
            return eg;
          });
          const cresc = new THREE.Mesh(crescBodyGeo, bagMat);
          cresc.castShadow = castCharShadow;
          bagGrp.add(cresc);
          const crescStrap = new THREE.Mesh(getCachedGeo('bagCrescStrapG', function () { return new THREE.TorusGeometry(0.072, 0.0065, 6, 16, Math.PI); }), bagMat);
          crescStrap.position.set(0, 0.032, 0);
          crescStrap.rotation.y = Math.PI * 0.5;
          bagGrp.add(crescStrap);
          const zipBuckle = new THREE.Mesh(getCachedGeo('bagBuckleG', function () { return new THREE.TorusGeometry(0.011, 0.003, 5, 10); }), jewelryGoldMat);
          zipBuckle.position.set(0.024, 0.026, 0.088);
          bagGrp.add(zipBuckle);
        } else {
          // 'quilted-chain', 'mini-kelly', 'tan-croc-bag', 'orchid-handbag', 'denim-buckle-bag' structured flap handbag
          bagGrp.position.set(0.022, -0.118, 0.012);
          const hbBodyGeo = getCachedGeo(isBlackBag ? 'bagQuiltTrapG' : 'bagKellyTrapG', function () {
            const bwB = isBlackBag ? 0.095 : 0.092;
            const bwT = isBlackBag ? 0.090 : 0.078;
            const bh = isBlackBag ? 0.066 : 0.072;
            const sh = new THREE.Shape();
            sh.moveTo(-bwB, -bh);
            sh.lineTo(bwB, -bh);
            sh.lineTo(bwT, bh);
            sh.lineTo(-bwT, bh);
            sh.closePath();
            const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.042, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.007, bevelSegments: 2, curveSegments: 6 });
            eg.rotateY(Math.PI * 0.5);
            eg.center();
            return eg;
          });
          const box = new THREE.Mesh(hbBodyGeo, bagMat);
          box.castShadow = castCharShadow;
          bagGrp.add(box);
          const flapGeo = getCachedGeo('bagEnvFlapG', function () {
            const sh = new THREE.Shape();
            sh.moveTo(-0.082, 0.042);
            sh.lineTo(0.082, 0.042);
            sh.lineTo(0.076, -0.018);
            sh.quadraticCurveTo(0, -0.042, -0.076, -0.018);
            sh.closePath();
            const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.014, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 1, curveSegments: 6 });
            eg.rotateY(Math.PI * 0.5);
            eg.center();
            return eg;
          });
          const flap = new THREE.Mesh(flapGeo, bagMat);
          flap.position.set(0.025, 0.024, 0);
          bagGrp.add(flap);
          const clasp = new THREE.Mesh(getCachedGeo('bagLockG', function () { return new THREE.BoxGeometry(0.012, 0.022, 0.024); }), bId === 'denim-buckle-bag' ? getCachedStdMat('bagSilvLock', { color: 0xd8dee8, roughness: 0.2, metalness: 0.85 }) : jewelryGoldMat);
          clasp.position.set(0.036, 0.002, 0);
          bagGrp.add(clasp);
          const strap = new THREE.Mesh(
            getCachedGeo('bagStrapG', function () { return new THREE.TorusGeometry(0.046, 0.0055, 6, 16, Math.PI); }),
            isBlackBag ? jewelryGoldMat : bagMat
          );
          strap.position.set(0, 0.070, 0);
          strap.rotation.y = Math.PI * 0.5;
          bagGrp.add(strap);
          const studGeo = getCachedGeo('bagStudG', function () { return new THREE.SphereGeometry(0.005, 5, 4); });
          [-0.062, 0.062].forEach(function (sz) {
            const stud = new THREE.Mesh(studGeo, jewelryGoldMat);
            stud.position.set(0, -0.076, sz);
            bagGrp.add(stud);
          });
        }
        handGroup.add(bagGrp);
        swimHideMeshes.push(bagGrp);
      }

      if (role === 'butler' || role === 'chauffeur') {
        const handGloveMat = role === 'butler' ? trimMat : ebonyMat;
        const gloveHand = new THREE.Mesh(
          getCachedGeo('gloveH|' + armR.toFixed(3), function () { return new THREE.SphereGeometry(armR * 0.62, 8, 6); }),
          handGloveMat
        );
        gloveHand.scale.set(0.74, 1.38, 0.72);
        gloveHand.position.set(0, -0.036, 0.002);
        handGroup.add(gloveHand);
        swimHideMeshes.push(gloveHand);
      } else if (isNitrileGlove && nitrileMat) {
        const gloveCuff = new THREE.Mesh(
          getCachedGeo('surgGloveCuff|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 0.60, 0.0055, 5, 14); }),
          nitrileMat
        );
        gloveCuff.castShadow = false;
        gloveCuff.rotation.x = Math.PI * 0.5;
        gloveCuff.position.set(0, 0.008, 0.001);
        handGroup.add(gloveCuff);
        swimHideMeshes.push(gloveCuff);
      } else if (opts.hasPatientIv && side === 1) {
        // Hospital Wrist ID Band + Dorsal Hand IV Cannula Dressing & Port
        const wristBand = new THREE.Mesh(
          getCachedGeo('patIdBand|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 0.56, 0.0045, 5, 14); }),
          getCachedStdMat('patIdBandMat', { color: 0xf8fafc, roughness: 0.4 })
        );
        wristBand.castShadow = false;
        wristBand.rotation.x = Math.PI * 0.5;
        wristBand.position.set(0, 0.010, 0.001);
        handGroup.add(wristBand);
        const ivPatch = new THREE.Mesh(
          getCachedGeo('patIvPatch', function () { return new THREE.BoxGeometry(0.022, 0.026, 0.006); }),
          getCachedStdMat('patIvPatchMat', { color: 0xf1f5f9, roughness: 0.35 })
        );
        ivPatch.castShadow = false;
        ivPatch.position.set(0.008, -0.022, 0.006);
        handGroup.add(ivPatch);
        const ivHub = new THREE.Mesh(
          getCachedGeo('patIvHub', function () { return new THREE.CylinderGeometry(0.004, 0.004, 0.014, 7); }),
          getCachedStdMat('patIvHubMat', { color: 0x38bdf8, roughness: 0.28 })
        );
        ivHub.castShadow = false;
        ivHub.position.set(0.008, -0.016, 0.010);
        handGroup.add(ivHub);
        swimHideMeshes.push(wristBand, ivPatch, ivHub);
      } else if (role === 'maid') {
        const cuffLace = new THREE.Mesh(
          getCachedGeo('maidCuff|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 0.92, 0.012, 6, 12); }),
          trimMat
        );
        cuffLace.rotation.x = Math.PI / 2;
        cuffLace.position.set(side * 0.014, -0.045 * armLenScale, 0);
        armPivot.add(cuffLace);
        swimHideMeshes.push(cuffLace);
      }

      if (role === 'royal' && outfitPal.outfitId === 'versailles-ivory-gown') {
        const cuff = new THREE.Mesh(
          getCachedGeo('royCuff|' + armR.toFixed(3), function () { return new THREE.TorusGeometry(armR * 1.15, 0.013, 6, 14); }),
          trimMat
        );
        cuff.rotation.x = Math.PI / 2;
        cuff.position.set(side * 0.015, -0.055 * armLenScale, 0);
        armPivot.add(cuff);
        swimHideMeshes.push(cuff);
      }

      if (role === 'guard' && side === 1) {
        const staff = new THREE.Mesh(getCachedGeo('guardStaff', function () { return new THREE.CylinderGeometry(0.015, 0.015, 1.85, 6); }), goldMat);
        staff.position.set(0.055 - elbX, -0.1 - elbY, 0.075 - elbZ);
        elbowPivot.add(staff);
        const spearHead = new THREE.Mesh(getCachedGeo('guardSpear', function () { return new THREE.ConeGeometry(0.048, 0.2, 6); }), goldMat);
        spearHead.position.set(0.055 - elbX, 0.9 - elbY, 0.075 - elbZ);
        elbowPivot.add(spearHead);
        swimHideMeshes.push(staff, spearHead);
      }

      return { arm: armPivot, elbow: elbowPivot, hand: handGroup, fingers: fingerPivots };
    }

    const leftArmObj = makeArm(-1);
    const rightArmObj = makeArm(1);
    const leftArm = leftArmObj.arm;
    const rightArm = rightArmObj.arm;
    const leftElbow = leftArmObj.elbow;
    const rightElbow = rightArmObj.elbow;
    const leftHand = leftArmObj.hand;
    const rightHand = rightArmObj.hand;
    const leftFingers = leftArmObj.fingers;
    const rightFingers = rightArmObj.fingers;
    bodyGroup.add(leftArm);
    bodyGroup.add(rightArm);

    // 3B. Handheld Interactive 3D Props (toggled dynamically per pose in anim.js, all shared geo/mat/tex!)
    const heldProps = {};

    // Open Leather-Bound Gilded Royal Book (held between both hands during 'read' / 'sit_read')
    const bookGroup = new THREE.Group();
    bookGroup.name = 'held-book';
    bookGroup.visible = false;
    bookGroup.position.set(0, 0.305 * armLenScale, 0.285 * armLenScale);
    bookGroup.rotation.set(-0.52, 0, 0);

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

    // Porcelain Teacup & Saucer (attached to rightHand palm grip)
    const teacupGroup = new THREE.Group();
    teacupGroup.name = 'held-teacup';
    teacupGroup.visible = false;
    teacupGroup.position.set(-0.012, -0.044, 0.018);
    teacupGroup.rotation.set(Math.PI * 0.44, 0, 0);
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
    rightHand.add(teacupGroup);
    heldProps.teacup = teacupGroup;

    // Artist Paintbrush (rightHand) & Palette (leftHand) for 'paint'
    const brushGroup = new THREE.Group();
    brushGroup.visible = false;
    brushGroup.position.set(-0.011, -0.044, 0.014);
    brushGroup.rotation.x = Math.PI * 0.45;
    const brushHandle = new THREE.Mesh(
      getCachedGeo('brushH', function () { return new THREE.CylinderGeometry(0.005, 0.008, 0.26, 6); }),
      getCachedStdMat('brushHMat', { color: 0x5c2f1c, roughness: 0.5 })
    );
    brushHandle.position.y = 0.05;
    brushGroup.add(brushHandle);
    const brushTip = new THREE.Mesh(
      getCachedGeo('brushT', function () { return new THREE.ConeGeometry(0.009, 0.034, 6); }),
      getCachedStdMat('brushTMat', { color: 0xc84b6b, roughness: 0.6 })
    );
    brushTip.position.y = 0.195;
    brushGroup.add(brushTip);
    rightHand.add(brushGroup);
    heldProps.brush = brushGroup;

    const paletteGroup = new THREE.Group();
    paletteGroup.visible = false;
    paletteGroup.position.set(0.016, -0.042, 0.032);
    paletteGroup.rotation.set(Math.PI * 0.46, 0, -0.12);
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
    leftHand.add(paletteGroup);
    heldProps.palette = paletteGroup;

    // Brass & Oak Kitchen Stirring Spoon ('cook')
    const ladleGroup = new THREE.Group();
    ladleGroup.visible = false;
    ladleGroup.position.set(-0.012, -0.046, 0.012);
    ladleGroup.rotation.x = Math.PI * 0.48;
    const ladleShaft = new THREE.Mesh(
      getCachedGeo('ladleS', function () { return new THREE.CylinderGeometry(0.007, 0.008, 0.34, 6); }),
      getCachedStdMat('ladleSMat', { color: 0x7c4e2d, roughness: 0.6 })
    );
    ladleShaft.position.y = 0.09;
    ladleGroup.add(ladleShaft);
    const ladleBowl = new THREE.Mesh(getCachedGeo('ladleB', function () { return new THREE.SphereGeometry(0.032, 8, 6); }), goldMat);
    ladleBowl.scale.set(1, 0.55, 1.15);
    ladleBowl.position.y = 0.26;
    ladleGroup.add(ladleBowl);
    rightHand.add(ladleGroup);
    heldProps.ladle = ladleGroup;

    // Royal Silver Breakfast-in-Bed & Meal Serving Platter ('serve')
    const platterGroup = new THREE.Group();
    platterGroup.name = 'held-platter';
    platterGroup.visible = false;
    platterGroup.position.set(-0.018, -0.044, 0.068);
    platterGroup.rotation.x = Math.PI * 0.50;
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
    rightHand.add(platterGroup);
    heldProps.platter = platterGroup;

    // Medical Clipboard Chart ('work_examine', 'work_station') held in leftHand
    const chartGroup = new THREE.Group();
    chartGroup.name = 'held-chart';
    chartGroup.visible = false;
    chartGroup.position.set(0.014, -0.040, 0.064);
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
    leftHand.add(chartGroup);
    heldProps.chart = chartGroup;

    // Medical Instrument / Surgical Probe ('work_operate', 'work_examine') held in rightHand
    const instGroup = new THREE.Group();
    instGroup.name = 'held-instrument';
    instGroup.visible = false;
    instGroup.position.set(-0.012, -0.044, 0.014);
    instGroup.rotation.x = Math.PI * 0.48;
    const instStem = new THREE.Mesh(
      getCachedGeo('medInstStem', function () { return new THREE.CylinderGeometry(0.008, 0.008, 0.22, 6); }),
      silverTrayMat
    );
    instStem.position.y = 0.08;
    const instTip = new THREE.Mesh(
      getCachedGeo('medInstTip', function () { return new THREE.SphereGeometry(0.018, 6, 5); }),
      getCachedStdMat('medInstTipMat', { color: 0x3b8ea5, roughness: 0.25, metalness: 0.45 })
    );
    instTip.position.y = 0.19;
    instGroup.add(instStem, instTip);
    rightHand.add(instGroup);
    heldProps.instrument = instGroup;

    // 3D Authentic Korean Hospital Sikpan Tray ('mealTray' while walking, resting on tabletop in 'eat_meal')
    const mealTrayGroup = new THREE.Group();
    mealTrayGroup.name = 'held-meal-tray';
    mealTrayGroup.visible = false;
    mealTrayGroup.position.set(0, 0.242, 0.335);
    const sikpanMat = getCachedStdMat('mealSikpanSteel', { color: 0xdbe2ea, roughness: 0.24, metalness: 0.72 });
    const trayRimMat = getCachedStdMat('mealTraySlate', { color: 0x94a3b8, roughness: 0.34, metalness: 0.55 });
    const traySlab = new THREE.Mesh(
      getCachedGeo('mealSikpanRoundedSlab', function () {
        const hw = 0.21;
        const hd = 0.15;
        const r = 0.032;
        const sh = new THREE.Shape();
        sh.moveTo(-hw + r, -hd);
        sh.lineTo(hw - r, -hd);
        sh.quadraticCurveTo(hw, -hd, hw, -hd + r);
        sh.lineTo(hw, hd - r);
        sh.quadraticCurveTo(hw, hd, hw - r, hd);
        sh.lineTo(-hw + r, hd);
        sh.quadraticCurveTo(-hw, hd, -hw, hd - r);
        sh.lineTo(-hw, -hd + r);
        sh.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
        const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.005, bevelSize: 0.006, bevelSegments: 2, curveSegments: 8 });
        eg.rotateX(-Math.PI * 0.5);
        return eg;
      }),
      sikpanMat
    );
    traySlab.position.y = -0.006;
    mealTrayGroup.add(traySlab);

    // 3 sculpted banchan (side-dish) wells + stainless rim dividers on back row
    const banchanWellGeo = getCachedGeo('mealBanchanWell', function () { return new THREE.CylinderGeometry(0.046, 0.040, 0.014, 14); });
    const banchanColors = [0xdc2626, 0x16a34a, 0xf59e0b]; // kimchi, spinach namul, rolled omelette
    [-0.132, -0.018, 0.096].forEach(function (bx, bIdx) {
      const wellRim = new THREE.Mesh(banchanWellGeo, trayRimMat);
      wellRim.position.set(bx, 0.010, -0.084);
      const bFood = new THREE.Mesh(
        getCachedGeo('mealBanchanFood', function () { return new THREE.SphereGeometry(0.034, 9, 6, 0, Math.PI * 2, 0, Math.PI * 0.55); }),
        getCachedStdMat('mealBanchanFood|' + bIdx, { color: banchanColors[bIdx], roughness: 0.52 })
      );
      bFood.scale.set(1.0, 0.45, 0.92);
      bFood.position.set(bx, 0.014, -0.084);
      mealTrayGroup.add(wellRim, bFood);
    });

    // Steamed Rice Bowl ('bap') on front-left
    const dinnerPlate = new THREE.Mesh(
      getCachedGeo('mealKorRiceBowl', function () { return new THREE.CylinderGeometry(0.072, 0.048, 0.038, 16); }),
      chinaMat
    );
    dinnerPlate.position.set(-0.088, 0.025, 0.050);
    mealTrayGroup.add(dinnerPlate);

    const entreeBaseMat = getCachedStdMat('mealFood|0xf8fafc', { color: 0xf8fafc, roughness: 0.65 });
    const mealMainMound = new THREE.Mesh(
      getCachedGeo('mealMainMound', function () { return new THREE.SphereGeometry(0.062, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.62); }),
      entreeBaseMat
    );
    mealMainMound.scale.set(1.02, 0.60, 0.96);
    mealMainMound.position.set(-0.088, 0.036, 0.050);
    mealTrayGroup.add(mealMainMound);

    const mealGarnish1 = new THREE.Mesh(
      getCachedGeo('mealGarnish', function () { return new THREE.SphereGeometry(0.024, 7, 5); }),
      getCachedStdMat('mealHerbGreen', { color: 0x2f855a, roughness: 0.55 })
    );
    mealGarnish1.position.set(-0.018, 0.024, -0.082);
    const mealGarnish2 = new THREE.Mesh(
      getCachedGeo('mealGarnish', function () { return new THREE.SphereGeometry(0.024, 7, 5); }),
      getCachedStdMat('mealRiceCream', { color: 0xd97706, roughness: 0.58 })
    );
    mealGarnish2.scale.set(1.25, 0.55, 1.15);
    mealGarnish2.position.set(-0.132, 0.022, -0.082);
    mealTrayGroup.add(mealGarnish1, mealGarnish2);

    // Hot Korean Guk/Soup Bowl on front-center-right
    const sideBowl = new THREE.Mesh(
      getCachedGeo('mealKorSoupBowl', function () { return new THREE.CylinderGeometry(0.064, 0.042, 0.044, 16); }),
      chinaMat
    );
    sideBowl.position.set(0.056, 0.028, 0.048);
    mealTrayGroup.add(sideBowl);
    const mealSoupFill = new THREE.Mesh(
      getCachedGeo('mealSoupFill', function () { return new THREE.CircleGeometry(0.058, 14); }),
      getCachedStdMat('mealSoup|0xb45309', { color: 0xb45309, roughness: 0.25 })
    );
    mealSoupFill.rotation.x = -Math.PI * 0.5;
    mealSoupFill.position.set(0.056, 0.048, 0.048);
    mealTrayGroup.add(mealSoupFill);

    // Flat Metal Korean Spoon & Chopsticks (Sujeo) along right edge
    const sujeoGeo = getCachedGeo('mealSujeoRod', function () { return new THREE.CapsuleGeometry(0.004, 0.145, 4, 6); });
    const spoonHead = new THREE.Mesh(getCachedGeo('mealKorSpoon', function () { return new THREE.SphereGeometry(0.014, 7, 5); }), sikpanMat);
    spoonHead.scale.set(0.85, 0.28, 1.35);
    spoonHead.position.set(0.168, 0.015, -0.008);
    const chopstickA = new THREE.Mesh(sujeoGeo, sikpanMat);
    chopstickA.rotation.x = Math.PI * 0.5;
    chopstickA.position.set(0.184, 0.013, 0.015);
    const chopstickB = new THREE.Mesh(sujeoGeo, sikpanMat);
    chopstickB.rotation.x = Math.PI * 0.5;
    chopstickB.position.set(0.194, 0.013, 0.015);
    mealTrayGroup.add(spoonHead, chopstickA, chopstickB);

    const drinkGlassMat = getCachedStdMat('mealDrinkGlass', {
      color: 0xe6f4fe, roughness: 0.14, metalness: 0.08, transparent: true, opacity: 0.56,
    });
    const drinkCup = new THREE.Mesh(
      getCachedGeo('mealDrinkCupOuter', function () { return new THREE.CylinderGeometry(0.030, 0.023, 0.086, 12, 1, true); }),
      drinkGlassMat
    );
    drinkCup.position.set(0.165, 0.051, -0.095);
    mealTrayGroup.add(drinkCup);
    const drinkLiquidFill = new THREE.Mesh(
      getCachedGeo('mealDrinkLiquidFill', function () { return new THREE.CylinderGeometry(0.026, 0.020, 0.072, 10); }),
      getCachedStdMat('mealDrink|0x92400e', { color: 0x92400e, roughness: 0.22 })
    );
    drinkLiquidFill.position.set(0, -0.004, 0);
    drinkCup.add(drinkLiquidFill);
    bodyGroup.add(mealTrayGroup);
    heldProps.mealTray = mealTrayGroup;

    // Eating Utensil (Fork/Spoon in rightHand during 'eat_meal')
    const utensilGroup = new THREE.Group();
    utensilGroup.name = 'held-utensil';
    utensilGroup.visible = false;
    utensilGroup.position.set(-0.011, -0.044, 0.014);
    utensilGroup.rotation.x = Math.PI * 0.46;
    const utensilStem = new THREE.Mesh(
      getCachedGeo('utensilStem', function () { return new THREE.CylinderGeometry(0.005, 0.006, 0.19, 6); }),
      silverTrayMat
    );
    utensilStem.position.y = 0.055;
    const utensilBowl = new THREE.Mesh(
      getCachedGeo('utensilBowl', function () { return new THREE.SphereGeometry(0.018, 6, 5); }),
      silverTrayMat
    );
    utensilBowl.scale.set(0.85, 1.35, 0.35);
    utensilBowl.position.y = 0.155;
    utensilGroup.add(utensilStem, utensilBowl);
    rightHand.add(utensilGroup);
    heldProps.utensil = utensilGroup;

    // Outpatient Prescription Paper Pharmacy Bag ('pharmacyBag') hanging cleanly from curled rightHand fingers
    const pharmacyBagGroup = new THREE.Group();
    pharmacyBagGroup.name = 'held-pharmacy-bag';
    pharmacyBagGroup.visible = false;
    pharmacyBagGroup.position.set(-0.010, -0.108, 0.006);
    pharmacyBagGroup.rotation.set(0.18, 0, -0.04);
    const rxBagMat = getCachedStdMat('rxBagPaperMat', { color: 0xf8fafc, roughness: 0.78 });
    const rxGreenMat = getCachedStdMat('rxBagGreenMat', { color: 0x16a34a, roughness: 0.42 });
    const rxAmberMat = getCachedStdMat('rxBagAmberMat', { color: 0xd97706, roughness: 0.24 });
    const rxBagBody = new THREE.Mesh(
      getCachedGeo('rxBagBody', function () { return new THREE.BoxGeometry(0.16, 0.22, 0.085); }),
      rxBagMat
    );
    rxBagBody.position.y = -0.06;
    const rxBagStripe = new THREE.Mesh(
      getCachedGeo('rxBagStripe', function () { return new THREE.BoxGeometry(0.164, 0.032, 0.088); }),
      rxGreenMat
    );
    rxBagStripe.position.y = -0.11;
    const rxCrossH = new THREE.Mesh(
      getCachedGeo('rxCrossH', function () { return new THREE.BoxGeometry(0.052, 0.016, 0.09); }),
      rxGreenMat
    );
    rxCrossH.position.y = -0.03;
    const rxCrossV = new THREE.Mesh(
      getCachedGeo('rxCrossV', function () { return new THREE.BoxGeometry(0.016, 0.052, 0.09); }),
      rxGreenMat
    );
    rxCrossV.position.y = -0.03;
    const rxHandle = new THREE.Mesh(
      getCachedGeo('rxBagHandle', function () { return new THREE.TorusGeometry(0.036, 0.0055, 5, 10, Math.PI); }),
      rxGreenMat
    );
    rxHandle.position.y = 0.045;
    const rxBottle = new THREE.Mesh(
      getCachedGeo('rxPillBottle', function () { return new THREE.CylinderGeometry(0.022, 0.022, 0.065, 8); }),
      rxAmberMat
    );
    rxBottle.position.set(0.032, 0.052, 0);
    const rxBottleCap = new THREE.Mesh(
      getCachedGeo('rxPillCap', function () { return new THREE.CylinderGeometry(0.025, 0.025, 0.018, 8); }),
      chinaMat
    );
    rxBottleCap.position.set(0.032, 0.088, 0);
    pharmacyBagGroup.add(rxBagBody, rxBagStripe, rxCrossH, rxCrossV, rxHandle, rxBottle, rxBottleCap);
    rightHand.add(pharmacyBagGroup);
    heldProps.pharmacyBag = pharmacyBagGroup;

    // Sterile Medical Nitrile Gloves Box ('gloveBox') gripped by rightHand
    const gloveBoxGroup = new THREE.Group();
    gloveBoxGroup.name = 'held-glove-box';
    gloveBoxGroup.visible = false;
    gloveBoxGroup.position.set(-0.012, -0.044, 0.058);
    gloveBoxGroup.rotation.set(Math.PI * 0.44, 0.08, 0);
    const gloveBoxMat = getCachedStdMat('gloveBoxBlueMat', { color: 0x2563eb, roughness: 0.46 });
    const gloveNitrileMat = getCachedStdMat('gloveNitrileMat', { color: 0x93c5fd, roughness: 0.52 });
    const gloveBoxBody = new THREE.Mesh(
      getCachedGeo('gloveBoxBody', function () { return new THREE.BoxGeometry(0.22, 0.09, 0.12); }),
      gloveBoxMat
    );
    const gloveBoxSlot = new THREE.Mesh(
      getCachedGeo('gloveBoxSlot', function () { return new THREE.BoxGeometry(0.11, 0.014, 0.046); }),
      chinaMat
    );
    gloveBoxSlot.position.y = 0.046;
    const glovePeek = new THREE.Mesh(
      getCachedGeo('gloveBoxPeek', function () { return new THREE.BoxGeometry(0.068, 0.028, 0.03); }),
      gloveNitrileMat
    );
    glovePeek.position.set(0.01, 0.058, 0);
    gloveBoxGroup.add(gloveBoxBody, gloveBoxSlot, glovePeek);
    rightHand.add(gloveBoxGroup);
    heldProps.gloveBox = gloveBoxGroup;

    // Medical Syringe ('give_shot') gripped in rightHand
    const syringeGroup = new THREE.Group();
    syringeGroup.name = 'held-syringe';
    syringeGroup.visible = false;
    syringeGroup.position.set(-0.012, -0.046, 0.014);
    syringeGroup.rotation.x = Math.PI * 0.48;
    const syrBarrel = new THREE.Mesh(
      getCachedGeo('syrBarrel', function () { return new THREE.CylinderGeometry(0.012, 0.012, 0.13, 8); }),
      getCachedStdMat('syrGlassMat', { color: 0xe0f2fe, roughness: 0.18, transparent: true, opacity: 0.85 })
    );
    syrBarrel.position.y = 0.055;
    const syrPlunger = new THREE.Mesh(
      getCachedGeo('syrPlunger', function () { return new THREE.CylinderGeometry(0.006, 0.006, 0.08, 6); }),
      getCachedStdMat('syrBlueMat', { color: 0x0284c7, roughness: 0.32 })
    );
    syrPlunger.position.y = -0.015;
    const syrNeedle = new THREE.Mesh(
      getCachedGeo('syrNeedle', function () { return new THREE.CylinderGeometry(0.0022, 0.0025, 0.065, 5); }),
      silverTrayMat
    );
    syrNeedle.position.y = 0.145;
    syringeGroup.add(syrBarrel, syrPlunger, syrNeedle);
    rightHand.add(syringeGroup);
    heldProps.syringe = syringeGroup;

    // Oral Medication Cup & Pill Saucer ('give_meds' / carried medicine) held in rightHand
    const medCupGroup = new THREE.Group();
    medCupGroup.name = 'held-med-cup';
    medCupGroup.visible = false;
    medCupGroup.position.set(-0.012, -0.044, 0.024);
    medCupGroup.rotation.x = Math.PI * 0.48;
    const medSaucer = new THREE.Mesh(
      getCachedGeo('medCupSaucer', function () { return new THREE.CylinderGeometry(0.056, 0.048, 0.01, 10); }),
      silverTrayMat
    );
    const medCupMesh = new THREE.Mesh(
      getCachedGeo('medCupBody', function () { return new THREE.CylinderGeometry(0.026, 0.020, 0.044, 9); }),
      getCachedStdMat('medCupMat', { color: 0xeff6ff, roughness: 0.25, transparent: true, opacity: 0.9 })
    );
    medCupMesh.position.y = 0.025;
    const medPillDot = new THREE.Mesh(
      getCachedGeo('medPillDot', function () { return new THREE.SphereGeometry(0.011, 6, 5); }),
      getCachedStdMat('medPillMat', { color: 0x38bdf8, roughness: 0.3 })
    );
    medPillDot.position.set(0.028, 0.012, 0.01);
    medCupGroup.add(medSaucer, medCupMesh, medPillDot);
    rightHand.add(medCupGroup);
    heldProps.medicineCup = medCupGroup;

    // 3D Stainless Nurse Medication & Injection Tray ('medicalTray') carried two-handed from Pharmacy to Wards
    const medicalTrayGroup = new THREE.Group();
    medicalTrayGroup.name = 'held-medical-tray';
    medicalTrayGroup.visible = false;
    medicalTrayGroup.position.set(0, 0.272 * armLenScale, 0.338 * armLenScale);
    const medTrayDeck = new THREE.Mesh(
      getCachedGeo('medTrayDeckGeo', function () {
        const hw = 0.19;
        const hd = 0.135;
        const r = 0.036;
        const sh = new THREE.Shape();
        sh.moveTo(-hw + r, -hd);
        sh.lineTo(hw - r, -hd);
        sh.quadraticCurveTo(hw, -hd, hw, -hd + r);
        sh.lineTo(hw, hd - r);
        sh.quadraticCurveTo(hw, hd, hw - r, hd);
        sh.lineTo(-hw + r, hd);
        sh.quadraticCurveTo(-hw, hd, -hw, hd - r);
        sh.lineTo(-hw, -hd + r);
        sh.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
        const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.014, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 2, curveSegments: 8 });
        eg.rotateX(-Math.PI * 0.5);
        return eg;
      }),
      sikpanMat
    );
    medTrayDeck.position.y = -0.006;
    const medTrayLiner = new THREE.Mesh(
      getCachedGeo('medTrayLiner', function () { return new THREE.CylinderGeometry(0.115, 0.115, 0.004, 14); }),
      getCachedStdMat('medTrayBluePadMat', { color: 0xbae6fd, roughness: 0.72 })
    );
    medTrayLiner.scale.set(1.38, 1.0, 0.96);
    medTrayLiner.position.y = 0.011;
    // Two pre-loaded syringes resting cleanly on tray pad
    const mtSyrGeo = getCachedGeo('medTraySyr', function () { return new THREE.CylinderGeometry(0.009, 0.009, 0.125, 8); });
    const mtSyrCapGeo = getCachedGeo('medTraySyrCap', function () { return new THREE.CylinderGeometry(0.004, 0.004, 0.044, 6); });
    const mtSyrGlassMat = getCachedStdMat('syrGlassMat', { color: 0xe0f2fe, roughness: 0.18, transparent: true, opacity: 0.85 });
    const mtCapBlueMat = getCachedStdMat('syrBlueMat', { color: 0x0284c7, roughness: 0.32 });
    [-0.032, 0.012].forEach(function (sz) {
      const sb = new THREE.Mesh(mtSyrGeo, mtSyrGlassMat);
      sb.rotation.z = Math.PI * 0.5;
      sb.position.set(-0.045, 0.022, sz);
      const sc = new THREE.Mesh(mtSyrCapGeo, mtCapBlueMat);
      sc.rotation.z = Math.PI * 0.5;
      sc.position.set(0.035, 0.022, sz);
      medicalTrayGroup.add(sb, sc);
    });
    // Two amber glass medication vials + oral pill cup + alcohol swabs
    const mtVialGeo = getCachedGeo('medTrayVial', function () { return new THREE.CylinderGeometry(0.018, 0.018, 0.054, 10); });
    const mtVialCapGeo = getCachedGeo('medTrayVialCap', function () { return new THREE.CylinderGeometry(0.013, 0.013, 0.012, 8); });
    [-0.055, -0.012].forEach(function (vx, vi) {
      const vial = new THREE.Mesh(mtVialGeo, rxAmberMat);
      vial.position.set(0.115, 0.038, vx);
      const vCap = new THREE.Mesh(mtVialCapGeo, vi === 0 ? rxGreenMat : mtCapBlueMat);
      vCap.position.set(0.115, 0.068, vx);
      medicalTrayGroup.add(vial, vCap);
    });
    const mtCup = new THREE.Mesh(
      getCachedGeo('medCupBody', function () { return new THREE.CylinderGeometry(0.026, 0.020, 0.044, 9); }),
      getCachedStdMat('medCupMat', { color: 0xeff6ff, roughness: 0.25, transparent: true, opacity: 0.9 })
    );
    mtCup.position.set(0.095, 0.034, 0.055);
    const mtSwab = new THREE.Mesh(
      getCachedGeo('medTraySwab', function () { return new THREE.CapsuleGeometry(0.012, 0.028, 4, 6); }),
      chinaMat
    );
    mtSwab.rotation.z = Math.PI * 0.5;
    mtSwab.position.set(-0.085, 0.020, 0.062);
    medicalTrayGroup.add(medTrayDeck, medTrayLiner, mtCup, mtSwab);
    bodyGroup.add(medicalTrayGroup);
    heldProps.medicalTray = medicalTrayGroup;

    // 3D Blood Bank IV Pack Pouch ('bloodPack') gripped in rightHand
    const bloodPackGroup = new THREE.Group();
    bloodPackGroup.name = 'held-blood-pack';
    bloodPackGroup.visible = false;
    bloodPackGroup.position.set(-0.012, -0.052, 0.018);
    bloodPackGroup.rotation.set(Math.PI * 0.45, 0.1, 0);
    const bloodBagBody = new THREE.Mesh(
      getCachedGeo('bloodBagBody', function () { return new THREE.BoxGeometry(0.11, 0.16, 0.038); }),
      getCachedStdMat('bloodBagCrimsonMat', { color: 0x991b1b, roughness: 0.25, transparent: true, opacity: 0.92 })
    );
    const bloodBagLabel = new THREE.Mesh(
      getCachedGeo('bloodBagLabel', function () { return new THREE.BoxGeometry(0.082, 0.068, 0.041); }),
      chinaMat
    );
    bloodBagLabel.position.y = -0.01;
    const bloodBagTube = new THREE.Mesh(
      getCachedGeo('bloodBagTube', function () { return new THREE.CylinderGeometry(0.005, 0.005, 0.16, 5); }),
      getCachedStdMat('bloodTubeMat', { color: 0xdbeafe, roughness: 0.25 })
    );
    bloodBagTube.position.set(-0.025, -0.14, 0);
    bloodPackGroup.add(bloodBagBody, bloodBagLabel, bloodBagTube);
    rightHand.add(bloodPackGroup);
    heldProps.bloodPack = bloodPackGroup;

    // 3D CSSD Sterile Surgical Instrument Cassette Tray ('sterileTray') carried two-handed
    const sterileTrayGroup = new THREE.Group();
    sterileTrayGroup.name = 'held-sterile-tray';
    sterileTrayGroup.visible = false;
    sterileTrayGroup.position.set(0, 0.272 * armLenScale, 0.338 * armLenScale);
    const sterileBase = new THREE.Mesh(
      getCachedGeo('sterileTrayBase', function () { return new THREE.BoxGeometry(0.38, 0.026, 0.26); }),
      silverTrayMat
    );
    const sterileDrape = new THREE.Mesh(
      getCachedGeo('sterileTrayDrape', function () { return new THREE.BoxGeometry(0.34, 0.024, 0.22); }),
      getCachedStdMat('sterileWrapBlueMat', { color: 0x1d6ea3, roughness: 0.55 })
    );
    sterileDrape.position.y = 0.024;
    const sterileInstA = new THREE.Mesh(
      getCachedGeo('sterileTrayInst', function () { return new THREE.CylinderGeometry(0.007, 0.007, 0.18, 6); }),
      silverTrayMat
    );
    sterileInstA.rotation.z = Math.PI * 0.5;
    sterileInstA.position.set(0, 0.042, -0.03);
    const sterileInstB = new THREE.Mesh(
      getCachedGeo('sterileTrayInst', function () { return new THREE.CylinderGeometry(0.007, 0.007, 0.18, 6); }),
      silverTrayMat
    );
    sterileInstB.rotation.z = Math.PI * 0.5;
    sterileInstB.position.set(0, 0.042, 0.03);
    sterileTrayGroup.add(sterileBase, sterileDrape, sterileInstA, sterileInstB);
    bodyGroup.add(sterileTrayGroup);
    heldProps.sterileTray = sterileTrayGroup;

    // 3D Hospital Sanitization Mop ('mop') gripped by rightHand
    const mopGroup = new THREE.Group();
    mopGroup.name = 'held-mop';
    mopGroup.visible = false;
    mopGroup.position.set(-0.012, -0.046, 0.012);
    mopGroup.rotation.set(Math.PI * 0.34, 0, -0.08);
    const mopPole = new THREE.Mesh(
      getCachedGeo('mopPoleGeo', function () { return new THREE.CylinderGeometry(0.011, 0.011, 1.18, 6); }),
      silverTrayMat
    );
    mopPole.position.y = 0.08;
    const mopHead = new THREE.Mesh(
      getCachedGeo('mopHeadGeo', function () { return new THREE.BoxGeometry(0.32, 0.042, 0.13); }),
      getCachedStdMat('mopMicrofiberMat', { color: 0x38bdf8, roughness: 0.85 })
    );
    mopHead.position.y = -0.52;
    mopGroup.add(mopPole, mopHead);
    rightHand.add(mopGroup);
    heldProps.mop = mopGroup;

    // 3D Swaddled Newborn Bundle ('babyBundle') cradled in 9F Maternity Nursery
    const babyBundleGroup = new THREE.Group();
    babyBundleGroup.name = 'held-baby-bundle';
    babyBundleGroup.visible = false;
    babyBundleGroup.position.set(0, 0.285, 0.315);
    babyBundleGroup.rotation.set(0.14, 0, -0.18);
    const swaddleMesh = new THREE.Mesh(
      getCachedGeo('babySwaddleGeo', function () { return new THREE.CapsuleGeometry(0.078, 0.22, 6, 10); }),
      getCachedStdMat('babySwaddleMat', { color: 0xfde2e4, roughness: 0.78 })
    );
    swaddleMesh.rotation.z = Math.PI * 0.5;
    const babyHead = new THREE.Mesh(
      getCachedGeo('babyHeadGeo', function () { return new THREE.SphereGeometry(0.062, 10, 8); }),
      getCachedStdMat('babySkinMat', { color: 0xf6d3be, roughness: 0.5 })
    );
    babyHead.position.set(0.145, 0.025, 0.01);
    const babyCap = new THREE.Mesh(
      getCachedGeo('babyCapGeo', function () { return new THREE.SphereGeometry(0.065, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.56); }),
      getCachedStdMat('babyCapMat', { color: 0xf9bec7, roughness: 0.76 })
    );
    babyCap.position.set(0.148, 0.032, 0.008);
    babyCap.rotation.z = -0.28;
    babyBundleGroup.add(swaddleMesh, babyHead, babyCap);
    bodyGroup.add(babyBundleGroup);
    heldProps.babyBundle = babyBundleGroup;

    // 3D Feather Quill ('quill') + Open Parchment Scroll ('scroll') for 'write_quill'
    const quillGroup = new THREE.Group();
    quillGroup.visible = false;
    quillGroup.position.set(-0.010, -0.045, 0.014);
    quillGroup.rotation.set(Math.PI * 0.42, 0, -0.18);
    const quillShaft = new THREE.Mesh(
      getCachedGeo('quillShaft', function () { return new THREE.ConeGeometry(0.014, 0.24, 5); }),
      chinaMat
    );
    quillShaft.position.y = 0.10;
    quillGroup.add(quillShaft);
    rightHand.add(quillGroup);
    heldProps.quill = quillGroup;

    const scrollGroup = new THREE.Group();
    scrollGroup.visible = false;
    scrollGroup.position.set(0.014, -0.042, 0.045);
    scrollGroup.rotation.set(-0.35, 0, 0);
    const scrollSheet = new THREE.Mesh(
      getCachedGeo('scrollSheet', function () { return new THREE.BoxGeometry(0.22, 0.012, 0.17); }),
      getCachedStdMat('parchmentMat', { color: 0xf4e8c8, roughness: 0.78 })
    );
    scrollGroup.add(scrollSheet);
    leftHand.add(scrollGroup);
    heldProps.scroll = scrollGroup;

    // 3D Toothbrush ('brush_teeth') gripped in rightHand
    const toothbrushGroup = new THREE.Group();
    toothbrushGroup.visible = false;
    toothbrushGroup.position.set(-0.012, -0.044, 0.014);
    toothbrushGroup.rotation.set(Math.PI * 0.48, 0, 0);
    const tbStem = new THREE.Mesh(
      getCachedGeo('tbStem', function () { return new THREE.BoxGeometry(0.012, 0.16, 0.008); }),
      getCachedStdMat('tbSkyMat', { color: 0x38bdf8, roughness: 0.3 })
    );
    tbStem.position.y = 0.05;
    const tbBristles = new THREE.Mesh(
      getCachedGeo('tbBristle', function () { return new THREE.BoxGeometry(0.012, 0.032, 0.016); }),
      chinaMat
    );
    tbBristles.position.set(0, 0.122, 0.008);
    toothbrushGroup.add(tbStem, tbBristles);
    rightHand.add(toothbrushGroup);
    heldProps.toothbrush = toothbrushGroup;

    // 3D Smartphone ('phone_bed' & 'selfie') cradled in rightHand palm
    const phoneGroup = new THREE.Group();
    phoneGroup.visible = false;
    phoneGroup.position.set(-0.014, -0.044, 0.016);
    phoneGroup.rotation.set(Math.PI * 0.40, 0.08, -0.06);
    const phoneBody = new THREE.Mesh(
      getCachedGeo('phoneBody', function () { return new THREE.BoxGeometry(0.062, 0.12, 0.009); }),
      ebonyMat
    );
    const phoneScreen = new THREE.Mesh(
      getCachedGeo('phoneScr', function () { return new THREE.BoxGeometry(0.052, 0.105, 0.011); }),
      getCachedStdMat('phoneScrMat', { color: 0x7dd3fc, emissive: 0x38bdf8, emissiveIntensity: 0.55, roughness: 0.15 })
    );
    phoneGroup.add(phoneBody, phoneScreen);
    rightHand.add(phoneGroup);
    heldProps.smartphone = phoneGroup;

    // 3D Linen Laundry Bundle ('operate_washer')
    const laundryBagGroup = new THREE.Group();
    laundryBagGroup.visible = false;
    laundryBagGroup.position.set(0, 0.285 * armLenScale, 0.335 * armLenScale);
    const lBagMesh = new THREE.Mesh(
      getCachedGeo('laundryBagG', function () { return new THREE.SphereGeometry(0.16, 10, 8); }),
      getCachedStdMat('laundryBagMat', { color: 0xf1e8dc, roughness: 0.85 })
    );
    lBagMesh.scale.set(1.15, 0.85, 0.92);
    laundryBagGroup.add(lBagMesh);
    bodyGroup.add(laundryBagGroup);
    heldProps.laundryBag = laundryBagGroup;

    // 3D Gym Barbell ('barbell_squat')
    const barbellGroup = new THREE.Group();
    barbellGroup.visible = false;
    barbellGroup.position.set(0, 0.62, -0.08);
    const barShaft = new THREE.Mesh(
      getCachedGeo('gymBarShaft', function () { return new THREE.CylinderGeometry(0.014, 0.014, 1.38, 8); }),
      silverTrayMat
    );
    barShaft.rotation.z = Math.PI * 0.5;
    barbellGroup.add(barShaft);
    const plateGeo = getCachedGeo('gymPlate', function () { return new THREE.CylinderGeometry(0.145, 0.145, 0.036, 12); });
    [-0.58, -0.52, 0.52, 0.58].forEach(function (px) {
      const pl = new THREE.Mesh(plateGeo, ebonyMat);
      pl.rotation.z = Math.PI * 0.5;
      pl.position.x = px;
      barbellGroup.add(pl);
    });
    bodyGroup.add(barbellGroup);
    heldProps.barbell = barbellGroup;

    // 3D Boxing Gloves ('box_bag') fitted snugly over leftHand & rightHand
    const gloveRedMat = getCachedStdMat('boxGloveRed', { color: 0xb91c1c, roughness: 0.35 });
    const boxGloveGeo = getCachedGeo('boxGloveG', function () { return new THREE.SphereGeometry(0.068, 9, 7); });
    const boxGloveL = new THREE.Mesh(boxGloveGeo, gloveRedMat);
    boxGloveL.visible = false;
    boxGloveL.scale.set(0.92, 1.15, 1.08);
    boxGloveL.position.set(0.004, -0.044, 0.010);
    leftHand.add(boxGloveL);
    heldProps.boxGloveL = boxGloveL;

    const boxGloveR = new THREE.Mesh(boxGloveGeo, gloveRedMat);
    boxGloveR.visible = false;
    boxGloveR.scale.set(0.92, 1.15, 1.08);
    boxGloveR.position.set(-0.004, -0.044, 0.010);
    rightHand.add(boxGloveR);
    heldProps.boxGloveR = boxGloveR;

    // 3D Seamstress Needle & Silk Thread ('sew_hand' / 'sew_machine')
    const needleGroup = new THREE.Group();
    needleGroup.visible = false;
    needleGroup.position.set(-0.011, -0.046, 0.014);
    needleGroup.rotation.x = Math.PI * 0.44;
    const needlePin = new THREE.Mesh(
      getCachedGeo('sewNeedleG', function () { return new THREE.CylinderGeometry(0.0025, 0.001, 0.11, 5); }),
      silverTrayMat
    );
    needlePin.position.y = 0.048;
    needleGroup.add(needlePin);
    rightHand.add(needleGroup);
    heldProps.needleThread = needleGroup;

    // 3D Crystal Champagne Flute ('champagneFlute') gripped by stem in rightHand
    const glassRimMat = getCachedStdMat('glassCrystalMat', { color: 0xf4faff, roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.72 });
    const bubblyMat = getCachedStdMat('champagneGoldMat', { color: 0xf7db7c, emissive: 0x6b4e12, emissiveIntensity: 0.16, roughness: 0.14 });
    const fluteGroup = new THREE.Group();
    fluteGroup.name = 'held-champagne-flute';
    fluteGroup.visible = false;
    fluteGroup.position.set(-0.012, -0.045, 0.014);
    fluteGroup.rotation.set(Math.PI * 0.46, 0, -0.06);
    const fluteBase = new THREE.Mesh(getCachedGeo('fluteBaseG', function () { return new THREE.CylinderGeometry(0.024, 0.028, 0.008, 10); }), glassRimMat);
    fluteBase.position.y = -0.045;
    const fluteStem = new THREE.Mesh(getCachedGeo('fluteStemG', function () { return new THREE.CylinderGeometry(0.004, 0.004, 0.085, 6); }), glassRimMat);
    const fluteBowl = new THREE.Mesh(getCachedGeo('fluteBowlG', function () { return new THREE.CylinderGeometry(0.025, 0.009, 0.105, 10); }), glassRimMat);
    fluteBowl.position.y = 0.092;
    const fluteChampagne = new THREE.Mesh(getCachedGeo('fluteLiquidG', function () { return new THREE.CylinderGeometry(0.021, 0.009, 0.072, 10); }), bubblyMat);
    fluteChampagne.position.y = 0.078;
    fluteGroup.add(fluteBase, fluteStem, fluteBowl, fluteChampagne);
    rightHand.add(fluteGroup);
    heldProps.champagneFlute = fluteGroup;

    // 3D Yacht & Poolside Tropical Cocktail Coupe ('cocktailGlass') gripped by stem in rightHand
    const cocktailGroup = new THREE.Group();
    cocktailGroup.name = 'held-cocktail-glass';
    cocktailGroup.visible = false;
    cocktailGroup.position.set(-0.012, -0.045, 0.014);
    cocktailGroup.rotation.set(Math.PI * 0.46, 0, -0.05);
    const cktBase = new THREE.Mesh(getCachedGeo('fluteBaseG', function () { return new THREE.CylinderGeometry(0.024, 0.028, 0.008, 10); }), glassRimMat);
    cktBase.position.y = -0.04;
    const cktStem = new THREE.Mesh(getCachedGeo('cktStemG', function () { return new THREE.CylinderGeometry(0.0045, 0.0045, 0.07, 6); }), glassRimMat);
    const cktCoupe = new THREE.Mesh(getCachedGeo('cktCoupeG', function () { return new THREE.CylinderGeometry(0.044, 0.012, 0.062, 12); }), glassRimMat);
    cktCoupe.position.y = 0.065;
    const cktLiq = new THREE.Mesh(
      getCachedGeo('cktLiqG', function () { return new THREE.CylinderGeometry(0.039, 0.013, 0.042, 12); }),
      getCachedStdMat('cocktailLagoonMat', { color: 0x2dd4bf, emissive: 0x0f766e, emissiveIntensity: 0.18, roughness: 0.16 })
    );
    cktLiq.position.y = 0.058;
    const cktStraw = new THREE.Mesh(
      getCachedGeo('cktStrawG', function () { return new THREE.CylinderGeometry(0.003, 0.003, 0.095, 5); }),
      getCachedStdMat('strawCoralMat', { color: 0xf43f5e, roughness: 0.35 })
    );
    cktStraw.position.set(0.014, 0.095, 0.006);
    cktStraw.rotation.z = -0.32;
    cocktailGroup.add(cktBase, cktStem, cktCoupe, cktLiq, cktStraw);
    rightHand.add(cocktailGroup);
    heldProps.cocktailGlass = cocktailGroup;

    // 3D Satin-Wrapped Present Box with Ribbon & Bow ('giftBox')
    const giftBoxGroup = new THREE.Group();
    giftBoxGroup.name = 'held-gift-box';
    giftBoxGroup.visible = false;
    giftBoxGroup.position.set(0, 0.268 * armLenScale, 0.335 * armLenScale);
    const giftWrapMat = getCachedStdMat('heldGiftWrap|' + (dressHex || '#d946ef'), { color: isNPC ? (new THREE.Color().setHSL(((opts.seed || 7) * 0.17) % 1, 0.68, 0.56)) : 0xec4899, roughness: 0.42 });
    const giftRibbonMat = getCachedStdMat('heldGiftRibbonGold', { color: 0xf3cd69, roughness: 0.24, metalness: 0.72 });
    const giftCrate = new THREE.Mesh(getCachedGeo('giftCrateG', function () { return new THREE.BoxGeometry(0.24, 0.17, 0.20); }), giftWrapMat);
    const giftLid = new THREE.Mesh(getCachedGeo('giftLidG', function () { return new THREE.BoxGeometry(0.255, 0.038, 0.215); }), giftWrapMat);
    giftLid.position.y = 0.088;
    const giftRibA = new THREE.Mesh(getCachedGeo('giftRibAG', function () { return new THREE.BoxGeometry(0.262, 0.205, 0.032); }), giftRibbonMat);
    giftRibA.position.y = 0.006;
    const giftRibB = new THREE.Mesh(getCachedGeo('giftRibBG', function () { return new THREE.BoxGeometry(0.032, 0.205, 0.222); }), giftRibbonMat);
    giftRibB.position.y = 0.006;
    const giftBowL = new THREE.Mesh(getCachedGeo('giftBowLoop', function () { return new THREE.TorusGeometry(0.032, 0.009, 6, 12); }), giftRibbonMat);
    giftBowL.position.set(-0.025, 0.122, 0);
    giftBowL.rotation.y = 0.4;
    const giftBowR = new THREE.Mesh(getCachedGeo('giftBowLoop', function () { return new THREE.TorusGeometry(0.032, 0.009, 6, 12); }), giftRibbonMat);
    giftBowR.position.set(0.025, 0.122, 0);
    giftBowR.rotation.y = -0.4;
    giftBoxGroup.add(giftCrate, giftLid, giftRibA, giftRibB, giftBowL, giftBowR);
    bodyGroup.add(giftBoxGroup);
    heldProps.giftBox = giftBoxGroup;

    // 3D Porcelain Cake Slice Plate ('cakePlate') balanced on leftHand
    const cakePlateGroup = new THREE.Group();
    cakePlateGroup.name = 'held-cake-plate';
    cakePlateGroup.visible = false;
    cakePlateGroup.position.set(0.014, -0.044, 0.044);
    cakePlateGroup.rotation.set(Math.PI * 0.46, 0, 0.05);
    const cpDish = new THREE.Mesh(getCachedGeo('cakeDishG', function () { return new THREE.CylinderGeometry(0.092, 0.068, 0.014, 14); }), chinaMat);
    const cpSlice = new THREE.Mesh(
      getCachedGeo('cakeSliceG', function () { return new THREE.BoxGeometry(0.078, 0.052, 0.064); }),
      getCachedStdMat('cakeSpongePinkMat', { color: 0xffe4ec, roughness: 0.58 })
    );
    cpSlice.position.set(0, 0.032, 0);
    const cpFrost = new THREE.Mesh(
      getCachedGeo('cakeFrostG', function () { return new THREE.BoxGeometry(0.082, 0.016, 0.068); }),
      getCachedStdMat('cakeFrostCreamMat', { color: 0xf472b6, roughness: 0.36 })
    );
    cpFrost.position.set(0, 0.058, 0);
    const cpBerry = new THREE.Mesh(
      getCachedGeo('cakeBerryG', function () { return new THREE.SphereGeometry(0.013, 7, 6); }),
      getCachedStdMat('cakeBerryRedMat', { color: 0xdc2626, roughness: 0.32 })
    );
    cpBerry.position.set(0, 0.072, 0.01);
    cakePlateGroup.add(cpDish, cpSlice, cpFrost, cpBerry);
    leftHand.add(cakePlateGroup);
    heldProps.cakePlate = cakePlateGroup;

    // 3D Plush Sleepover Pillow ('pillow') gripped in rightHand
    const pillowGroup = new THREE.Group();
    pillowGroup.name = 'held-sleepover-pillow';
    pillowGroup.visible = false;
    pillowGroup.position.set(-0.012, -0.046, 0.044);
    pillowGroup.rotation.set(Math.PI * 0.45, 0.18, 0);
    const pillowMat = getCachedStdMat('sleepPillowPastelMat', { color: 0xfdf2f8, roughness: 0.82 });
    const pillowPipingMat = getCachedStdMat('sleepPillowPipingMat', { color: 0xf472b6, roughness: 0.65 });
    const pillowBody = new THREE.Mesh(getCachedGeo('pillowBodyG', function () { return new THREE.BoxGeometry(0.32, 0.095, 0.24); }), pillowMat);
    const pillowTrim = new THREE.Mesh(getCachedGeo('pillowTrimG', function () { return new THREE.BoxGeometry(0.332, 0.022, 0.252); }), pillowPipingMat);
    pillowGroup.add(pillowBody, pillowTrim);
    rightHand.add(pillowGroup);
    heldProps.pillow = pillowGroup;

    // 3D Cozy Hot Cocoa Mug with Whipped Cream ('cocoaMug') gripped in rightHand
    const cocoaGroup = new THREE.Group();
    cocoaGroup.name = 'held-cocoa-mug';
    cocoaGroup.visible = false;
    cocoaGroup.position.set(-0.016, -0.044, 0.018);
    cocoaGroup.rotation.set(Math.PI * 0.48, 0.30, -0.05);
    const cocoaBody = new THREE.Mesh(
      getCachedGeo('cocoaBodyG', function () { return new THREE.CylinderGeometry(0.042, 0.036, 0.088, 12); }),
      getCachedStdMat('cocoaMugCeramicMat', { color: 0xf472b6, roughness: 0.26 })
    );
    cocoaBody.position.y = 0.036;
    const cocoaFoam = new THREE.Mesh(
      getCachedGeo('cocoaFoamG', function () { return new THREE.CylinderGeometry(0.038, 0.038, 0.014, 10); }),
      chinaMat
    );
    cocoaFoam.position.y = 0.080;
    const cocoaHandle = new THREE.Mesh(
      getCachedGeo('cocoaHandleG', function () { return new THREE.TorusGeometry(0.024, 0.006, 6, 10, Math.PI); }),
      getCachedStdMat('cocoaMugCeramicMat', { color: 0xf472b6, roughness: 0.26 })
    );
    cocoaHandle.rotation.z = -Math.PI * 0.5;
    cocoaHandle.position.set(0.042, 0.036, 0);
    cocoaGroup.add(cocoaBody, cocoaFoam, cocoaHandle);
    rightHand.add(cocoaGroup);
    heldProps.cocoaMug = cocoaGroup;

    // 3D Luxury Boutique & Store-Branded Shopping Tote Bags ('shoppingBag' on left, 'shoppingBagR' on right when carrying 2+)
    const shopBagColor = isNPC
      ? (new THREE.Color().setHSL(((opts.seed || 3) * 0.29 + 0.88) % 1, 0.56, 0.72))
      : 0xf4a6b8;
    const shopBagMat = new THREE.MeshStandardMaterial({ color: shopBagColor, roughness: 0.44 });
    const shopBagCuffMat = new THREE.MeshStandardMaterial({ color: 0xfcf5f7, roughness: 0.48 });
    const shopBagTrimMat = new THREE.MeshStandardMaterial({ color: 0xd9b25f, roughness: 0.28, metalness: 0.68 });
    const shopBagRMat = new THREE.MeshStandardMaterial({ color: 0x0071ce, roughness: 0.44 });
    const shopBagRCuffMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.48 });
    const shopBagBodyGeo = getCachedGeo('shopBagTrapG', function () {
      const sh = new THREE.Shape();
      sh.moveTo(-0.076, -0.105);
      sh.lineTo(0.076, -0.105);
      sh.lineTo(0.098, 0.105);
      sh.lineTo(-0.098, 0.105);
      sh.closePath();
      const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.074, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 1, curveSegments: 4 });
      eg.center();
      return eg;
    });
    const shopBagCuffGeo = getCachedGeo('shopBagCuffG', function () { return new THREE.BoxGeometry(0.202, 0.024, 0.088); });
    const shopBagCrestGeo = getCachedGeo('shopBagCrestCylG', function () { return new THREE.CylinderGeometry(0.026, 0.026, 0.094, 14); });
    const tissueConeGeo = getCachedGeo('shopBagTissueConeG', function () { return new THREE.ConeGeometry(0.042, 0.092, 7, 1, false); });
    const gromGeo = getCachedGeo('shopBagGromG', function () { return new THREE.TorusGeometry(0.0065, 0.0022, 5, 10); });
    const shopBagHandleGeo = getCachedGeo('shopBagHandleG', function () { return new THREE.TorusGeometry(0.042, 0.005, 6, 14, Math.PI); });

    function makeStoreBagMesh(bMat, cMat, tMat) {
      const grp = new THREE.Group();
      const body = new THREE.Mesh(shopBagBodyGeo, bMat);
      body.position.y = -0.055;
      const cuff = new THREE.Mesh(shopBagCuffGeo, cMat);
      cuff.position.y = 0.042;
      const crest = new THREE.Mesh(shopBagCrestGeo, tMat);
      crest.rotation.x = Math.PI * 0.5;
      crest.position.y = -0.045;
      [-0.044, 0, 0.044].forEach(function (tx, ti) {
        const puff = new THREE.Mesh(tissueConeGeo, chinaMat);
        puff.position.set(tx, 0.068 + (ti === 1 ? 0.012 : 0), (ti - 1) * 0.008);
        puff.rotation.set(0, ti * 0.6, (ti - 1) * -0.28);
        puff.rotation.z += Math.PI;
        grp.add(puff);
      });
      [-0.036, 0.036].forEach(function (hz) {
        const handle = new THREE.Mesh(shopBagHandleGeo, tMat);
        handle.position.set(0, 0.052, hz);
        grp.add(handle);
        [-0.042, 0.042].forEach(function (gx) {
          const grom = new THREE.Mesh(gromGeo, tMat);
          grom.position.set(gx, 0.042, hz > 0 ? 0.046 : -0.046);
          grp.add(grom);
        });
      });
      grp.add(body, cuff, crest);
      return grp;
    }

    const shopBagGroup = makeStoreBagMesh(shopBagMat, shopBagCuffMat, shopBagTrimMat);
    shopBagGroup.name = 'held-shopping-bag';
    shopBagGroup.visible = false;
    shopBagGroup.position.set(0.010, -0.118, 0.006);
    shopBagGroup.rotation.set(0.18, 0, 0.04);
    leftHand.add(shopBagGroup);
    heldProps.shoppingBag = shopBagGroup;

    const shopBagRGroup = makeStoreBagMesh(shopBagRMat, shopBagRCuffMat, shopBagTrimMat);
    shopBagRGroup.name = 'held-shopping-bag-right';
    shopBagRGroup.visible = false;
    shopBagRGroup.position.set(-0.010, -0.118, 0.006);
    shopBagRGroup.rotation.set(0.18, 0, -0.04);
    rightHand.add(shopBagRGroup);
    heldProps.shoppingBagR = shopBagRGroup;

    // 3D Store Open-Top Handheld Shopping Basket ('shoppingBasket') hanging level from bent rightHand
    const basketGroup = new THREE.Group();
    basketGroup.name = 'held-shopping-basket';
    basketGroup.visible = false;
    basketGroup.position.set(-0.010, -0.068, 0.036);
    basketGroup.rotation.set(Math.PI * 0.36, 0, -0.04);
    const basketBodyMat = new THREE.MeshStandardMaterial({ color: 0xcc0000, roughness: 0.42 });
    const basketInsideMat = getCachedStdMat('shopBasketInsideMat', { color: 0x1e293b, roughness: 0.72 });
    const basketBottom = new THREE.Mesh(
      getCachedGeo('shopBasketFloorG', function () { return new THREE.BoxGeometry(0.228, 0.018, 0.162); }),
      basketBodyMat
    );
    basketBottom.position.y = -0.165;
    const basketInnerPad = new THREE.Mesh(
      getCachedGeo('shopBasketInnerPadG', function () { return new THREE.BoxGeometry(0.208, 0.012, 0.144); }),
      basketInsideMat
    );
    basketInnerPad.position.y = -0.153;
    const bwFrontBackGeo = getCachedGeo('shopBasketWallFBG', function () { return new THREE.BoxGeometry(0.242, 0.142, 0.016); });
    const bwSideGeo = getCachedGeo('shopBasketWallLRG', function () { return new THREE.BoxGeometry(0.016, 0.142, 0.172); });
    const bwF = new THREE.Mesh(bwFrontBackGeo, basketBodyMat);
    bwF.position.set(0, -0.098, 0.082);
    const bwB = new THREE.Mesh(bwFrontBackGeo, basketBodyMat);
    bwB.position.set(0, -0.098, -0.082);
    const bwL = new THREE.Mesh(bwSideGeo, basketBodyMat);
    bwL.position.set(-0.116, -0.098, 0);
    const bwR = new THREE.Mesh(bwSideGeo, basketBodyMat);
    bwR.position.set(0.116, -0.098, 0);
    const rimFBGeo = getCachedGeo('shopBasketRimFBG', function () { return new THREE.BoxGeometry(0.258, 0.022, 0.022); });
    const rimLRGeo = getCachedGeo('shopBasketRimLRG', function () { return new THREE.BoxGeometry(0.022, 0.022, 0.188); });
    const rF = new THREE.Mesh(rimFBGeo, basketBodyMat);
    rF.position.set(0, -0.026, 0.084);
    const rB = new THREE.Mesh(rimFBGeo, basketBodyMat);
    rB.position.set(0, -0.026, -0.084);
    const rL = new THREE.Mesh(rimLRGeo, basketBodyMat);
    rL.position.set(-0.118, -0.026, 0);
    const rR = new THREE.Mesh(rimLRGeo, basketBodyMat);
    rR.position.set(0.118, -0.026, 0);
    const basketHdlA = new THREE.Mesh(
      getCachedGeo('shopBasketHdlG', function () { return new THREE.TorusGeometry(0.068, 0.006, 6, 14, Math.PI); }),
      silverTrayMat
    );
    basketHdlA.position.set(0, -0.016, -0.048);
    const basketHdlB = new THREE.Mesh(
      getCachedGeo('shopBasketHdlG', function () { return new THREE.TorusGeometry(0.068, 0.006, 6, 14, Math.PI); }),
      silverTrayMat
    );
    basketHdlB.position.set(0, -0.016, 0.048);

    // 6 distinct items rising cleanly inside & above the open rim
    const bItemSnack = new THREE.Mesh(
      getCachedGeo('bItemSnackG', function () { return new THREE.BoxGeometry(0.066, 0.125, 0.048); }),
      getCachedStdMat('bItemSnackMat', { color: 0xf59e0b, roughness: 0.36 })
    );
    bItemSnack.position.set(-0.062, -0.032, -0.028);
    bItemSnack.rotation.z = 0.14;
    const bItemApple = new THREE.Mesh(
      getCachedGeo('bItemAppleG', function () { return new THREE.SphereGeometry(0.034, 8, 6); }),
      getCachedStdMat('bItemAppleMat', { color: 0xdc2626, roughness: 0.28 })
    );
    bItemApple.position.set(0.060, -0.006, 0.034);
    const bItemCarton = new THREE.Mesh(
      getCachedGeo('bItemCartonG', function () { return new THREE.BoxGeometry(0.056, 0.132, 0.054); }),
      getCachedStdMat('bItemCartonMat', { color: 0x38bdf8, roughness: 0.35 })
    );
    bItemCarton.position.set(0.052, -0.024, -0.028);
    const bItemBox = new THREE.Mesh(
      getCachedGeo('bItemBoxG', function () { return new THREE.BoxGeometry(0.074, 0.076, 0.062); }),
      getCachedStdMat('bItemBoxMat', { color: 0xec4899, roughness: 0.38 })
    );
    bItemBox.position.set(-0.045, -0.016, 0.034);
    const bItemBaguette = new THREE.Mesh(
      getCachedGeo('bItemBaguetteG', function () { return new THREE.CapsuleGeometry(0.022, 0.12, 4, 8); }),
      getCachedStdMat('bItemBaguetteMat', { color: 0xd99b43, roughness: 0.58 })
    );
    bItemBaguette.position.set(-0.004, 0.008, -0.018);
    bItemBaguette.rotation.set(0.32, 0.25, -0.34);
    const bItemBottle = new THREE.Mesh(
      getCachedGeo('bItemBottleG', function () { return new THREE.CylinderGeometry(0.024, 0.026, 0.115, 10); }),
      getCachedStdMat('bItemBottleMat', { color: 0x10b981, roughness: 0.22 })
    );
    bItemBottle.position.set(0.012, -0.014, 0.022);
    bItemBottle.rotation.z = -0.14;
    const basketItemMeshes = [bItemSnack, bItemApple, bItemCarton, bItemBox, bItemBaguette, bItemBottle];
    basketItemMeshes.forEach(function (bm) { bm.visible = false; basketGroup.add(bm); });
    basketGroup.add(basketBottom, basketInnerPad, bwF, bwB, bwL, bwR, rF, rB, rL, rR, basketHdlA, basketHdlB);
    rightHand.add(basketGroup);
    heldProps.shoppingBasket = basketGroup;

    // 3D Pushable Rolling Chrome Shopping Trolley ('shoppingCart') with spinning wheels & 8 visible items!
    const cartGroup = new THREE.Group();
    cartGroup.name = 'held-shopping-cart';
    cartGroup.visible = false;
    cartGroup.position.set(0, 0, 0.66 * armLenScale);
    const cartAccentMat = new THREE.MeshStandardMaterial({ color: 0xcc0000, roughness: 0.36 });
    const cartChromeMat = silverTrayMat;
    const cartWheelMat = getCachedStdMat('shopCartWheelMat', { color: 0x1f2937, roughness: 0.8 });
    const cartWheels = [];
    const cartWheelGeo = getCachedGeo('shopCartWheelG', function () { return new THREE.CylinderGeometry(0.048, 0.048, 0.028, 10); });
    const cartForkGeo = getCachedGeo('shopCartForkG', function () { return new THREE.CylinderGeometry(0.012, 0.012, 0.12, 6); });
    [[-0.21, -0.28], [0.21, -0.28], [-0.21, 0.28], [0.21, 0.28]].forEach(function (wp) {
      const wh = new THREE.Mesh(cartWheelGeo, cartWheelMat);
      wh.position.set(wp[0], 0.048, wp[1]);
      wh.rotation.z = Math.PI * 0.5;
      cartGroup.add(wh);
      cartWheels.push(wh);
      const fk = new THREE.Mesh(cartForkGeo, cartChromeMat);
      fk.position.set(wp[0], 0.12, wp[1]);
      cartGroup.add(fk);
    });
    const cartRailLowG = getCachedGeo('shopCartRailLowG', function () { return new THREE.CylinderGeometry(0.013, 0.013, 0.64, 8); });
    const cartPostG = getCachedGeo('shopCartPostG', function () { return new THREE.CylinderGeometry(0.014, 0.014, 0.80, 8); });
    [-0.21, 0.21].forEach(function (cxSide) {
      const lowRail = new THREE.Mesh(cartRailLowG, cartChromeMat);
      lowRail.position.set(cxSide, 0.18, 0);
      lowRail.rotation.x = Math.PI * 0.5;
      cartGroup.add(lowRail);
      const rearPost = new THREE.Mesh(cartPostG, cartChromeMat);
      rearPost.position.set(cxSide, 0.56, -0.31);
      rearPost.rotation.x = -0.14;
      cartGroup.add(rearPost);
    });
    const cartBaseFloor = new THREE.Mesh(
      getCachedGeo('shopCartBaseG', function () { return new THREE.BoxGeometry(0.45, 0.022, 0.62); }),
      cartChromeMat
    );
    cartBaseFloor.position.set(0, 0.45, 0.03);
    cartGroup.add(cartBaseFloor);
    const cWireFBG = getCachedGeo('shopCartWireFBG', function () { return new THREE.BoxGeometry(0.48, 0.018, 0.018); });
    const cWireLRG = getCachedGeo('shopCartWireLRG', function () { return new THREE.BoxGeometry(0.018, 0.018, 0.64); });
    [0.57, 0.70, 0.83].forEach(function (ry) {
      const wf = new THREE.Mesh(cWireFBG, cartChromeMat);
      wf.position.set(0, ry, 0.35);
      const wb = new THREE.Mesh(cWireFBG, cartChromeMat);
      wb.position.set(0, ry, -0.28);
      const wl = new THREE.Mesh(cWireLRG, cartChromeMat);
      wl.position.set(-0.23, ry, 0.035);
      const wr = new THREE.Mesh(cWireLRG, cartChromeMat);
      wr.position.set(0.23, ry, 0.035);
      cartGroup.add(wf, wb, wl, wr);
    });
    const cartSeatFlap = new THREE.Mesh(
      getCachedGeo('shopCartFlapG', function () { return new THREE.BoxGeometry(0.42, 0.22, 0.026); }),
      cartAccentMat
    );
    cartSeatFlap.position.set(0, 0.71, -0.22);
    cartSeatFlap.rotation.x = 0.22;
    const cartHandleBar = new THREE.Mesh(
      getCachedGeo('shopCartHandleG', function () { return new THREE.CylinderGeometry(0.022, 0.022, 0.50, 10); }),
      cartAccentMat
    );
    cartHandleBar.position.set(0, 0.96, -0.35);
    cartHandleBar.rotation.z = Math.PI * 0.5;
    cartGroup.add(cartSeatFlap, cartHandleBar);
    cartGroup.scale.setScalar(armLenScale);

    // 8 realistic products inside the rolling trolley basket
    const cItemSnack = new THREE.Mesh(
      getCachedGeo('cItemSnackG', function () { return new THREE.BoxGeometry(0.11, 0.19, 0.075); }),
      getCachedStdMat('bItemSnackMat', { color: 0xf59e0b, roughness: 0.36 })
    );
    cItemSnack.position.set(-0.12, 0.62, 0.14);
    cItemSnack.rotation.y = 0.22;
    const cItemApple = new THREE.Mesh(
      getCachedGeo('cItemAppleG', function () { return new THREE.SphereGeometry(0.068, 10, 8); }),
      getCachedStdMat('bItemAppleMat', { color: 0xdc2626, roughness: 0.28 })
    );
    cItemApple.position.set(0.10, 0.55, 0.19);
    const cItemCarton = new THREE.Mesh(
      getCachedGeo('cItemCartonG', function () { return new THREE.BoxGeometry(0.088, 0.19, 0.088); }),
      getCachedStdMat('bItemCartonMat', { color: 0x38bdf8, roughness: 0.35 })
    );
    cItemCarton.position.set(0.11, 0.59, -0.02);
    const cItemBox = new THREE.Mesh(
      getCachedGeo('cItemBoxG', function () { return new THREE.BoxGeometry(0.13, 0.12, 0.11); }),
      getCachedStdMat('bItemBoxMat', { color: 0xec4899, roughness: 0.38 })
    );
    cItemBox.position.set(-0.10, 0.54, -0.07);
    const cItemBaguette = new THREE.Mesh(
      getCachedGeo('cItemBagG', function () { return new THREE.CapsuleGeometry(0.038, 0.24, 4, 8); }),
      getCachedStdMat('bItemBaguetteMat', { color: 0xd99b43, roughness: 0.58 })
    );
    cItemBaguette.position.set(0.02, 0.72, -0.06);
    cItemBaguette.rotation.set(0.45, 0.18, -0.28);
    const cItemBottle = new THREE.Mesh(
      getCachedGeo('cItemBottleG', function () { return new THREE.CylinderGeometry(0.038, 0.042, 0.20, 10); }),
      getCachedStdMat('bItemBottleMat', { color: 0x10b981, roughness: 0.22 })
    );
    cItemBottle.position.set(-0.02, 0.62, 0.22);
    const cItemCandle = new THREE.Mesh(
      getCachedGeo('cItemCandleG', function () { return new THREE.CylinderGeometry(0.055, 0.050, 0.12, 10); }),
      getCachedStdMat('cItemCandleMat', { color: 0xfef08a, roughness: 0.32 })
    );
    cItemCandle.position.set(-0.11, 0.72, 0.04);
    const cItemPlush = new THREE.Mesh(
      getCachedGeo('cItemPlushG', function () { return new THREE.DodecahedronGeometry(0.072, 0); }),
      getCachedStdMat('cItemPlushMat', { color: 0xa855f7, roughness: 0.45 })
    );
    cItemPlush.position.set(0.09, 0.74, 0.08);
    const cartItemMeshes = [cItemSnack, cItemApple, cItemCarton, cItemBox, cItemBaguette, cItemBottle, cItemCandle, cItemPlush];
    cartItemMeshes.forEach(function (cm) { cm.visible = false; cartGroup.add(cm); });
    rig.add(cartGroup);
    heldProps.shoppingCart = cartGroup;

    function setShoppingBasketBrand(brandHex, itemCount) {
      if (typeof brandHex === 'number' || typeof brandHex === 'string') {
        basketBodyMat.color.set(brandHex);
      }
      const cnt = Math.max(0, Math.min(basketItemMeshes.length, Number(itemCount) || 0));
      for (let bi = 0; bi < basketItemMeshes.length; bi++) {
        basketItemMeshes[bi].visible = bi < cnt;
      }
    }

    function setShoppingCartBrand(brandHex, itemCount) {
      if (typeof brandHex === 'number' || typeof brandHex === 'string') {
        cartAccentMat.color.set(brandHex);
      }
      const cnt = Math.max(0, Math.min(cartItemMeshes.length, Number(itemCount) || 0));
      for (let ci = 0; ci < cartItemMeshes.length; ci++) {
        cartItemMeshes[ci].visible = ci < cnt;
      }
    }

    function setShoppingBags(bagsList) {
      const list = Array.isArray(bagsList) ? bagsList : [];
      actorApiRef.hasSecondBag = list.length >= 2;
      if (list.length >= 1) {
        const b0 = list[list.length - 1] || {};
        shopBagMat.color.set(b0.bagHex || 0xf4a6b8);
        shopBagCuffMat.color.set(b0.cuffHex || 0xfcf5f7);
        shopBagTrimMat.color.set(b0.trimHex || 0xd9b25f);
      }
      if (list.length >= 2) {
        const b1 = list[list.length - 2] || {};
        shopBagRMat.color.set(b1.bagHex || 0x0071ce);
        shopBagRCuffMat.color.set(b1.cuffHex || 0xffffff);
      }
    }

    // 3D Iced Latte / Frappuccino Cup with Green Straw ('icedCoffee') gripped in rightHand
    const icedCoffeeGroup = new THREE.Group();
    icedCoffeeGroup.name = 'held-iced-coffee';
    icedCoffeeGroup.visible = false;
    icedCoffeeGroup.position.set(-0.014, -0.045, 0.018);
    icedCoffeeGroup.rotation.set(Math.PI * 0.46, 0, -0.05);
    const icCup = new THREE.Mesh(
      getCachedGeo('icedCoffeeCupG', function () { return new THREE.CylinderGeometry(0.038, 0.028, 0.115, 12); }),
      getCachedStdMat('icedCoffeeLatteMat', { color: 0xd9a773, roughness: 0.26 })
    );
    icCup.position.y = 0.048;
    const icFoam = new THREE.Mesh(
      getCachedGeo('icedCoffeeFoamG', function () { return new THREE.SphereGeometry(0.037, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.55); }),
      chinaMat
    );
    icFoam.position.y = 0.102;
    const icSleeve = new THREE.Mesh(
      getCachedGeo('icedCoffeeSleeveG', function () { return new THREE.CylinderGeometry(0.036, 0.032, 0.044, 12); }),
      getCachedStdMat('icedCoffeeGreenMat', { color: 0x15803d, roughness: 0.45 })
    );
    icSleeve.position.y = 0.044;
    const icStraw = new THREE.Mesh(
      getCachedGeo('icedCoffeeStrawG', function () { return new THREE.CylinderGeometry(0.0036, 0.0036, 0.085, 6); }),
      getCachedStdMat('icedCoffeeGreenMat', { color: 0x15803d, roughness: 0.45 })
    );
    icStraw.position.set(0.008, 0.137, 0.004);
    icStraw.rotation.z = -0.22;
    icedCoffeeGroup.add(icCup, icFoam, icSleeve, icStraw);
    rightHand.add(icedCoffeeGroup);
    heldProps.icedCoffee = icedCoffeeGroup;

    // 3C. Clinical & Hospital Expansion Handheld Props (all shared geo/mat/tex)
    const clinicalTubeMat = getCachedStdMat('clinTubeMat', { color: 0x1e293b, roughness: 0.48 });
    const clinBlueMat = getCachedStdMat('clinBlueMat', { color: 0x0284c7, roughness: 0.34, metalness: 0.12 });
    const clinTealMat = getCachedStdMat('clinTealMat', { color: 0x0d9488, roughness: 0.35 });
    const clinRedMat = getCachedStdMat('clinRedMat', { color: 0xbe123c, roughness: 0.42 });

    // Stethoscope ('stethoscope') held in rightHand for auscultation
    const stethGroup = new THREE.Group();
    stethGroup.name = 'held-stethoscope';
    stethGroup.visible = false;
    stethGroup.position.set(-0.012, -0.045, 0.014);
    stethGroup.rotation.set(Math.PI * 0.45, 0, 0);
    const stethChest = new THREE.Mesh(
      getCachedGeo('stethChestG', function () { return new THREE.CylinderGeometry(0.028, 0.028, 0.016, 12); }),
      silverTrayMat
    );
    stethChest.position.set(0, 0.11, 0.02);
    const stethLoop = new THREE.Mesh(
      getCachedGeo('stethLoopG', function () { return new THREE.TorusGeometry(0.055, 0.0055, 6, 14, Math.PI * 1.15); }),
      clinicalTubeMat
    );
    stethLoop.position.set(0, 0.04, 0);
    stethLoop.rotation.set(0.4, 0, Math.PI * 0.42);
    const stethBell = new THREE.Mesh(
      getCachedGeo('stethBellG', function () { return new THREE.CylinderGeometry(0.016, 0.012, 0.018, 10); }),
      clinTealMat
    );
    stethBell.position.set(0, 0.118, 0.02);
    stethGroup.add(stethChest, stethLoop, stethBell);
    rightHand.add(stethGroup);
    heldProps.stethoscope = stethGroup;

    // Otoscope / Diagnostic Penlight ('otoscope') with warm LED lens gripped in rightHand
    const otoGroup = new THREE.Group();
    otoGroup.name = 'held-otoscope';
    otoGroup.visible = false;
    otoGroup.position.set(-0.012, -0.045, 0.014);
    otoGroup.rotation.set(Math.PI * 0.44, 0, 0);
    const otoHandle = new THREE.Mesh(
      getCachedGeo('otoHandleG', function () { return new THREE.CylinderGeometry(0.013, 0.015, 0.14, 10); }),
      silverTrayMat
    );
    otoHandle.position.y = 0.04;
    const otoHead = new THREE.Mesh(
      getCachedGeo('otoHeadG', function () { return new THREE.ConeGeometry(0.016, 0.052, 8); }),
      clinicalTubeMat
    );
    otoHead.rotation.x = Math.PI * 0.5;
    otoHead.position.set(0, 0.11, 0.022);
    const otoBulb = new THREE.Mesh(
      getCachedGeo('otoBulbG', function () { return new THREE.SphereGeometry(0.008, 6, 5); }),
      getCachedStdMat('otoGlowMat', { color: 0xfef3c7, emissive: 0xfde68a, emissiveIntensity: 0.75, roughness: 0.2 })
    );
    otoBulb.position.set(0, 0.11, 0.048);
    otoGroup.add(otoHandle, otoHead, otoBulb);
    rightHand.add(otoGroup);
    heldProps.otoscope = otoGroup;

    // Taylor Reflex Hammer ('reflexHammer') gripped in rightHand
    const reflexGroup = new THREE.Group();
    reflexGroup.name = 'held-reflex-hammer';
    reflexGroup.visible = false;
    reflexGroup.position.set(-0.012, -0.045, 0.014);
    reflexGroup.rotation.set(Math.PI * 0.46, 0, 0);
    const refShaft = new THREE.Mesh(
      getCachedGeo('refShaftG', function () { return new THREE.CylinderGeometry(0.005, 0.007, 0.21, 8); }),
      silverTrayMat
    );
    refShaft.position.y = 0.08;
    const refHead = new THREE.Mesh(
      getCachedGeo('refHeadG', function () { return new THREE.ConeGeometry(0.028, 0.088, 3); }),
      clinRedMat
    );
    refHead.rotation.x = Math.PI * 0.5;
    refHead.position.set(0, 0.185, 0.02);
    reflexGroup.add(refShaft, refHead);
    rightHand.add(reflexGroup);
    heldProps.reflexHammer = reflexGroup;

    // Blood Pressure Cuff & Aneroid Dial ('bpCuff') gripped in rightHand
    const bpGroup = new THREE.Group();
    bpGroup.name = 'held-bp-cuff';
    bpGroup.visible = false;
    bpGroup.position.set(-0.012, -0.045, 0.024);
    bpGroup.rotation.set(Math.PI * 0.44, 0, 0);
    const bpSleeve = new THREE.Mesh(
      getCachedGeo('bpSleeveG', function () { return new THREE.CylinderGeometry(0.046, 0.046, 0.11, 10, 1, true); }),
      getCachedStdMat('bpNavyMat', { color: 0x1e3a8a, roughness: 0.72 })
    );
    bpSleeve.position.set(0, 0.07, 0.02);
    const bpDial = new THREE.Mesh(
      getCachedGeo('bpDialG', function () { return new THREE.CylinderGeometry(0.024, 0.024, 0.015, 10); }),
      chinaMat
    );
    bpDial.rotation.x = Math.PI * 0.5;
    bpDial.position.set(0.038, 0.075, 0.045);
    const bpBulb = new THREE.Mesh(
      getCachedGeo('bpBulbG', function () { return new THREE.SphereGeometry(0.022, 8, 6); }),
      clinicalTubeMat
    );
    bpBulb.scale.set(0.85, 1.25, 0.85);
    bpBulb.position.set(-0.02, 0.01, 0.01);
    bpGroup.add(bpSleeve, bpDial, bpBulb);
    rightHand.add(bpGroup);
    heldProps.bpCuff = bpGroup;

    // AMBU Bag-Valve-Mask Resuscitator ('ambuBag') centered forward between hands
    const ambuGroup = new THREE.Group();
    ambuGroup.name = 'held-ambu-bag';
    ambuGroup.visible = false;
    ambuGroup.position.set(0, 0.355 * armLenScale, 0.42 * armLenScale);
    ambuGroup.rotation.set(0.32, 0, 0);
    const ambuSac = new THREE.Mesh(
      getCachedGeo('ambuSacG', function () { return new THREE.SphereGeometry(0.072, 12, 8); }),
      getCachedStdMat('ambuBlueMat', { color: 0x38bdf8, roughness: 0.26, transparent: true, opacity: 0.88 })
    );
    ambuSac.scale.set(0.85, 0.85, 1.45);
    const ambuMask = new THREE.Mesh(
      getCachedGeo('ambuMaskG', function () { return new THREE.ConeGeometry(0.048, 0.068, 10); }),
      getCachedStdMat('ambuClearMat', { color: 0xe0f2fe, roughness: 0.16, transparent: true, opacity: 0.72 })
    );
    ambuMask.rotation.x = -Math.PI * 0.5;
    ambuMask.position.z = 0.115;
    const ambuNeck = new THREE.Mesh(
      getCachedGeo('ambuNeckG', function () { return new THREE.CylinderGeometry(0.018, 0.018, 0.042, 8); }),
      chinaMat
    );
    ambuNeck.rotation.x = Math.PI * 0.5;
    ambuNeck.position.z = 0.082;
    ambuGroup.add(ambuSac, ambuNeck, ambuMask);
    bodyGroup.add(ambuGroup);
    heldProps.ambuBag = ambuGroup;

    // Twin AED Defibrillator Paddles ('defibPaddle' R + 'defibPaddleL' L) gripped in palms
    function makeDefibPaddleMesh(sideTag) {
      const dg = new THREE.Group();
      dg.name = 'held-defib-' + sideTag;
      dg.visible = false;
      const dPlate = new THREE.Mesh(
        getCachedGeo('defibPlateG', function () { return new THREE.BoxGeometry(0.086, 0.022, 0.115); }),
        silverTrayMat
      );
      const dGrip = new THREE.Mesh(
        getCachedGeo('defibGripG', function () { return new THREE.BoxGeometry(0.042, 0.056, 0.082); }),
        clinRedMat
      );
      dGrip.position.y = 0.036;
      const dBtn = new THREE.Mesh(
        getCachedGeo('defibBtnG', function () { return new THREE.SphereGeometry(0.011, 6, 5); }),
        getCachedStdMat('defibChargeGlow', { color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 0.65, roughness: 0.25 })
      );
      dBtn.position.set(0, 0.064, 0.02);
      dg.add(dPlate, dGrip, dBtn);
      return dg;
    }
    const defibR = makeDefibPaddleMesh('r');
    defibR.position.set(-0.012, -0.046, 0.026);
    defibR.rotation.set(Math.PI * 0.44, 0, 0);
    rightHand.add(defibR);
    heldProps.defibPaddle = defibR;

    const defibL = makeDefibPaddleMesh('l');
    defibL.position.set(0.012, -0.046, 0.026);
    defibL.rotation.set(Math.PI * 0.44, 0, 0);
    leftHand.add(defibL);
    heldProps.defibPaddleL = defibL;

    // Curvilinear Ultrasound Probe ('ultrasoundProbe') gripped in rightHand
    const usGroup = new THREE.Group();
    usGroup.name = 'held-ultrasound-probe';
    usGroup.visible = false;
    usGroup.position.set(-0.012, -0.045, 0.014);
    usGroup.rotation.set(Math.PI * 0.46, 0, 0);
    const usHandle = new THREE.Mesh(
      getCachedGeo('usHandleG', function () { return new THREE.CylinderGeometry(0.018, 0.014, 0.125, 10); }),
      chinaMat
    );
    usHandle.position.y = 0.05;
    const usHead = new THREE.Mesh(
      getCachedGeo('usHeadG', function () { return new THREE.BoxGeometry(0.056, 0.032, 0.022); }),
      clinTealMat
    );
    usHead.position.y = 0.122;
    usGroup.add(usHandle, usHead);
    rightHand.add(usGroup);
    heldProps.ultrasoundProbe = usGroup;

    // Phlebotomy Vacutainer Venipuncture Kit ('phlebotomyKit') gripped in rightHand
    const phlebGroup = new THREE.Group();
    phlebGroup.name = 'held-phlebotomy';
    phlebGroup.visible = false;
    phlebGroup.position.set(-0.012, -0.045, 0.016);
    phlebGroup.rotation.set(Math.PI * 0.46, 0, 0);
    const phHolder = new THREE.Mesh(
      getCachedGeo('phHolderG', function () { return new THREE.CylinderGeometry(0.015, 0.015, 0.088, 8); }),
      getCachedStdMat('phClearMat', { color: 0xf1f5f9, roughness: 0.2, transparent: true, opacity: 0.8 })
    );
    phHolder.position.y = 0.04;
    const phCap = new THREE.Mesh(
      getCachedGeo('phCapG', function () { return new THREE.CylinderGeometry(0.016, 0.016, 0.024, 8); }),
      getCachedStdMat('phVioletMat', { color: 0x7c3aed, roughness: 0.35 })
    );
    phCap.position.y = 0.0;
    const phVein = new THREE.Mesh(
      getCachedGeo('phNeedleG', function () { return new THREE.CylinderGeometry(0.0028, 0.0028, 0.055, 6); }),
      silverTrayMat
    );
    phVein.position.y = 0.105;
    phlebGroup.add(phHolder, phCap, phVein);
    rightHand.add(phlebGroup);
    heldProps.phlebotomyKit = phlebGroup;

    // Nursery Baby Feeding Bottle ('babyBottle') gripped in rightHand paired with babyBundle during 'feed_baby'
    const bBottleGroup = new THREE.Group();
    bBottleGroup.name = 'held-baby-bottle';
    bBottleGroup.visible = false;
    bBottleGroup.position.set(-0.012, -0.044, 0.016);
    bBottleGroup.rotation.set(Math.PI * 0.45, 0, -0.1);
    const bbGlass = new THREE.Mesh(
      getCachedGeo('bbGlassG', function () { return new THREE.CylinderGeometry(0.028, 0.028, 0.115, 10); }),
      getCachedStdMat('bbMilkMat', { color: 0xfefce8, roughness: 0.22 })
    );
    bbGlass.position.y = 0.04;
    const bbRing = new THREE.Mesh(
      getCachedGeo('bbRingG', function () { return new THREE.CylinderGeometry(0.026, 0.030, 0.022, 10); }),
      getCachedStdMat('bbRingPinkMat', { color: 0xf472b6, roughness: 0.4 })
    );
    bbRing.position.y = 0.105;
    const bbNipple = new THREE.Mesh(
      getCachedGeo('bbNippleG', function () { return new THREE.ConeGeometry(0.014, 0.034, 8); }),
      getCachedStdMat('bbNippleMat', { color: 0xfde68a, roughness: 0.35 })
    );
    bbNipple.position.y = 0.13;
    bBottleGroup.add(bbGlass, bbRing, bbNipple);
    rightHand.add(bBottleGroup);
    heldProps.babyBottle = bBottleGroup;

    // Clinical Digital Telemetry Tablet ('clipboardTablet') held in leftHand
    const tabGroup = new THREE.Group();
    tabGroup.name = 'held-clinical-tablet';
    tabGroup.visible = false;
    tabGroup.position.set(0.014, -0.040, 0.068);
    tabGroup.rotation.set(Math.PI * 0.42, 0.12, 0);
    const tabFrame = new THREE.Mesh(
      getCachedGeo('tabFrameG', function () { return new THREE.BoxGeometry(0.18, 0.24, 0.012); }),
      clinicalTubeMat
    );
    const tabScreen = new THREE.Mesh(
      getCachedGeo('tabScreenG', function () { return new THREE.BoxGeometry(0.16, 0.215, 0.014); }),
      getCachedStdMat('tabScreenGlowMat', { color: 0x0f172a, emissive: 0x0284c7, emissiveIntensity: 0.42, roughness: 0.18 })
    );
    const tabVitalsBar = new THREE.Mesh(
      getCachedGeo('tabVitalsG', function () { return new THREE.BoxGeometry(0.12, 0.022, 0.016); }),
      clinTealMat
    );
    tabVitalsBar.position.y = 0.055;
    tabGroup.add(tabFrame, tabScreen, tabVitalsBar);
    leftHand.add(tabGroup);
    heldProps.clipboardTablet = tabGroup;

    let activeMealMode = 'meal';
    function setMealProgress(progress, modeOverride) {
      const p = Math.max(0, Math.min(1, Number(progress) || 0));
      const mode = modeOverride || activeMealMode || 'meal';
      const isDrink = mode === 'drink';
      const isPastryOrHome = mode === 'pastry' || mode === 'home';
      if (isDrink) {
        drinkLiquidFill.visible = p < 0.98;
        const liqFrac = Math.max(0.04, 1 - p * 0.94);
        drinkLiquidFill.scale.set(1, liqFrac, 1);
        drinkLiquidFill.position.y = -0.039 + 0.035 * liqFrac;
        return;
      }
      // Discrete realistic Sims-4 bite stages on solid plates + gradual sip depletion
      mealGarnish1.visible = p < 0.24;
      mealGarnish2.visible = !isPastryOrHome && p < 0.48;
      if (p >= 0.96) {
        mealMainMound.visible = false;
        mealSoupFill.visible = false;
      } else if (p >= 0.72) {
        mealMainMound.visible = true;
        mealMainMound.scale.set(0.42, 0.26, 0.40);
        mealSoupFill.visible = !isPastryOrHome;
        mealSoupFill.scale.setScalar(0.32);
      } else if (p >= 0.48) {
        mealMainMound.visible = true;
        mealMainMound.scale.set(0.68, 0.40, 0.62);
        mealSoupFill.visible = !isPastryOrHome;
        mealSoupFill.scale.setScalar(0.62);
      } else if (p >= 0.22) {
        mealMainMound.visible = true;
        mealMainMound.scale.set(0.95, 0.52, 0.80);
        mealSoupFill.visible = !isPastryOrHome;
        mealSoupFill.scale.setScalar(0.84);
      } else {
        mealMainMound.visible = true;
        mealMainMound.scale.set(1.18, 0.62, 0.96);
        mealSoupFill.visible = !isPastryOrHome;
        mealSoupFill.scale.setScalar(1.0);
      }
      drinkLiquidFill.visible = p < 0.98;
      const cupFrac = Math.max(0.08, 1 - p * 0.88);
      drinkLiquidFill.scale.set(1, cupFrac, 1);
      drinkLiquidFill.position.y = -0.039 + 0.035 * cupFrac;
    }

    function setMealAppearance(foodSpec) {
      if (!foodSpec) return;
      const mode = foodSpec.mode || 'meal';
      activeMealMode = mode;
      const isDrink = mode === 'drink';
      const isPastryOrHome = mode === 'pastry' || mode === 'home';
      dinnerPlate.visible = !isDrink;
      mealMainMound.visible = !isDrink;
      mealGarnish1.visible = !isDrink;
      mealGarnish2.visible = !isDrink && !isPastryOrHome;
      sideBowl.visible = !isDrink && !isPastryOrHome;
      mealSoupFill.visible = !isDrink && !isPastryOrHome;
      if (isDrink) {
        drinkCup.position.set(0, 0.058, 0);
        drinkCup.scale.set(1.18, 1.12, 1.18);
        mealTrayGroup.scale.set(0.56, 1, 0.66);
      } else {
        drinkCup.position.set(0.12, 0.053, 0.072);
        drinkCup.scale.set(1, 1, 1);
        mealTrayGroup.scale.set(1, 1, 1);
      }
      if (foodSpec.plateHex) {
        mealMainMound.material = getCachedStdMat('mealFood|' + foodSpec.plateHex, { color: foodSpec.plateHex, roughness: 0.55 });
      }
      if (foodSpec.soupHex) {
        mealSoupFill.material = getCachedStdMat('mealSoup|' + foodSpec.soupHex, { color: foodSpec.soupHex, roughness: 0.25 });
      }
      if (foodSpec.drinkHex) {
        drinkLiquidFill.material = getCachedStdMat('mealDrink|' + foodSpec.drinkHex, { color: foodSpec.drinkHex, roughness: 0.22 });
      }
      setMealProgress(0, mode);
    }

    // 4. Sculpted Planar-UV Royal Head + Glossy 3D Eyeballs + Feathered Lashes & Hair Cards
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.766 + neckLenShiftY, 0.006);
    if (ageGroup === 'toddler') {
      headGroup.scale.setScalar(1.08);
    } else if (isChild) {
      headGroup.scale.setScalar(1.04);
    } else if (isTeen) {
      headGroup.scale.setScalar(0.85);
    } else {
      headGroup.scale.setScalar(isMaleChar ? 0.90 : 0.87);
    }
    bodyGroup.add(headGroup);

    const qJawW = (Math.round(lookInfo.jawWidth * 20) / 20).toFixed(2);
    const qChinL = (Math.round(lookInfo.chinLength * 20) / 20).toFixed(2);
    const qCheek = (Math.round(lookInfo.cheekbones * 20) / 20).toFixed(2);
    const qForeH = (Math.round(lookInfo.foreheadHeight * 20) / 20).toFixed(2);
    const qNoseL = (Math.round(lookInfo.noseLength * 20) / 20).toFixed(2);
    const qBridgeW = (Math.round((lookInfo.bridgeWidth || 1.0) * 20) / 20).toFixed(2);
    const qNoseW = (Math.round(lookInfo.noseWidth * 20) / 20).toFixed(2);
    const qNoseB = (Math.round(lookInfo.noseBridge * 20) / 20).toFixed(2);
    const qTipSz = (Math.round((lookInfo.noseTipSize || 1.0) * 20) / 20).toFixed(2);
    const qTipLift = (Math.round((lookInfo.noseTipLift || 0.0) * 20) / 20).toFixed(2);
    const qLipF = (Math.round(lookInfo.lipFullness * 20) / 20).toFixed(2);
    const qLipW = (Math.round(lookInfo.lipWidth * 20) / 20).toFixed(2);
    const qCupidB = (Math.round((lookInfo.cupidsBow || 1.0) * 20) / 20).toFixed(2);
    const qSmileL = (Math.round((lookInfo.smileLift || 0.02) * 20) / 20).toFixed(2);
    const qEyeD = (Math.round(lookInfo.eyeDepth * 20) / 20).toFixed(2);
    const headGeoKey =
      (isMaleChar ? 'sHeadMV9' : isChild ? 'sHeadCV9' : 'sHeadFV9') + '|' + (isNPC ? 'n' : 'h') + '|' +
      lookInfo.jawShape + '|' + qJawW + '|' + qChinL + '|' + qCheek + '|' + qForeH + '|' +
      lookInfo.noseShape + '|' + qNoseL + '|' + qBridgeW + '|' + qNoseW + '|' + qNoseB + '|' +
      qTipSz + '|' + qTipLift + '|' + lookInfo.lipShape + '|' + qLipF + '|' + qLipW + '|' +
      qCupidB + '|' + qSmileL + '|' + qEyeD;
    const headMorphParams = {
      jawShape: lookInfo.jawShape,
      jawWidth: lookInfo.jawWidth,
      chinLength: lookInfo.chinLength,
      cheekbones: lookInfo.cheekbones,
      foreheadHeight: lookInfo.foreheadHeight,
      noseShape: lookInfo.noseShape,
      noseLength: lookInfo.noseLength,
      bridgeWidth: lookInfo.bridgeWidth,
      noseWidth: lookInfo.noseWidth,
      noseBridge: lookInfo.noseBridge,
      noseTipSize: lookInfo.noseTipSize,
      noseTipLift: lookInfo.noseTipLift,
      lipShape: lookInfo.lipShape,
      lipFullness: lookInfo.lipFullness,
      lipWidth: lookInfo.lipWidth,
      cupidsBow: lookInfo.cupidsBow,
      smileLift: lookInfo.smileLift,
      eyeDepth: lookInfo.eyeDepth,
    };
    const headMesh = new THREE.Mesh(
      getCachedGeo(headGeoKey, function () { return buildSculptedHeadGeometry(isMaleChar, isChild, headMorphParams, !isNPC); }),
      headFaceMat
    );
    headMesh.castShadow = castCharShadow;
    headGroup.add(headMesh);

    // Delicate Sculpted Ears (earShape + earSize) + 3D Earrings & Facial Piercings
    const earGeo = getCachedGeo('earGeo', function () { return new THREE.SphereGeometry(0.018, 6, 5); });
    const earHoopGeo = getCachedGeo('earHoop', function () { return new THREE.TorusGeometry(0.016, 0.0026, 6, 14); });
    const earDropGeo = getCachedGeo('earDrop', function () { return new THREE.SphereGeometry(0.008, 6, 5); });
    const earTipGeo = lookInfo.earShape === 'elf-pointed'
      ? getCachedGeo('earElfTip', function () { return new THREE.ConeGeometry(0.0062, 0.024, 5); })
      : null;
    const earSz = lookInfo.earSize || 1.0;
    const isAttachedEar = lookInfo.earShape === 'attached-lobe';
    const isProminentEar = lookInfo.earShape === 'prominent';
    [-1, 1].forEach(function (side) {
      const ear = new THREE.Mesh(earGeo, skinMat);
      ear.castShadow = false;
      ear.scale.set((isProminentEar ? 0.48 : 0.42) * earSz, (isAttachedEar ? 1.12 : 1.28) * earSz, 0.72 * earSz);
      ear.position.set(side * (isProminentEar ? 0.090 : 0.085), isAttachedEar ? 0.0 : -0.004, -0.006);
      if (isProminentEar) ear.rotation.y = side * 0.26;
      headGroup.add(ear);

      if (earTipGeo) {
        const elfTip = new THREE.Mesh(earTipGeo, skinMat);
        elfTip.castShadow = false;
        elfTip.scale.setScalar(earSz);
        elfTip.position.set(side * 0.094, 0.016 * earSz, -0.012);
        elfTip.rotation.set(-0.36, 0, side * -0.62);
        headGroup.add(elfTip);
      }

      if (role === 'royal' && acc.earrings && acc.earrings !== 'none') {
        if (acc.earrings === 'gold-hoops' || acc.earrings === 'diamond-hoops' || acc.earrings === 'chunky-huggies' || acc.earrings === 'thin-gold-hoops') {
          const isHuggie = acc.earrings === 'chunky-huggies';
          const isThinBig = acc.earrings === 'thin-gold-hoops';
          const hoop = new THREE.Mesh(
            isHuggie
              ? getCachedGeo('earHuggieG', function () { return new THREE.TorusGeometry(0.012, 0.0052, 6, 14); })
              : isThinBig
                ? getCachedGeo('earThinBigG', function () { return new THREE.TorusGeometry(0.022, 0.0018, 5, 16); })
                : earHoopGeo,
            acc.earrings === 'diamond-hoops' ? getCachedStdMat('ear|dia', { color: 0xf4f9ff, roughness: 0.08, metalness: 0.85 }) : jewelryGoldMat
          );
          hoop.castShadow = false;
          hoop.rotation.y = Math.PI * 0.5;
          hoop.position.set(side * (0.092 + (earSz - 1) * 0.01), (isHuggie ? -0.022 : isThinBig ? -0.036 : -0.032) * earSz, -0.002);
          headGroup.add(hoop);
          swimHideMeshes.push(hoop);
        } else if (acc.earrings === 'heart-dangles' || acc.earrings === 'red-bow-drops') {
          const heart = new THREE.Mesh(
            getCachedGeo('earHeartG', function () { return new THREE.OctahedronGeometry(0.009, 1); }),
            acc.earrings === 'red-bow-drops' ? getCachedStdMat('ear|redBow', { color: 0xc81e2c, roughness: 0.34 }) : jewelryGoldMat
          );
          heart.castShadow = false;
          heart.scale.set(0.95, 1.25, 0.55);
          heart.position.set(side * (0.092 + (earSz - 1) * 0.01), -0.034 * earSz, 0.001);
          headGroup.add(heart);
          swimHideMeshes.push(heart);
        } else if (acc.earrings === 'gold-drops' || acc.earrings === 'sapphire-drops' || acc.earrings === 'gold-chandelier' || acc.earrings === 'pearl-chandelier' || acc.earrings === 'flower-cluster-drops') {
          const eDropMat = acc.earrings === 'sapphire-drops'
            ? getCachedStdMat('ear|sap', { color: 0x2659c7, roughness: 0.14, metalness: 0.35 })
            : acc.earrings === 'pearl-chandelier'
              ? getCachedStdMat('ear|pearlC', { color: 0xfbf6ee, roughness: 0.18, metalness: 0.18 })
              : acc.earrings === 'flower-cluster-drops'
                ? getCachedStdMat('ear|flowerC', { color: 0xf27ea8, roughness: 0.32 })
                : jewelryGoldMat;
          const drop = new THREE.Mesh(earDropGeo, eDropMat);
          drop.castShadow = false;
          drop.scale.set(0.75, (acc.earrings === 'gold-chandelier' || acc.earrings === 'pearl-chandelier') ? 2.2 : 1.65, 0.75);
          drop.position.set(side * (0.092 + (earSz - 1) * 0.01), -0.032 * earSz, -0.002);
          headGroup.add(drop);
          swimHideMeshes.push(drop);
        } else if (acc.earrings === 'pearl-studs') {
          const stud = new THREE.Mesh(earDropGeo, trimMat);
          stud.castShadow = false;
          stud.scale.set(0.7, 0.7, 0.7);
          stud.position.set(side * (0.09 + (earSz - 1) * 0.01), -0.016, 0.002);
          headGroup.add(stud);
          swimHideMeshes.push(stud);
        }
      }
    });

    // Recessed Glossy 3D Eyeballs + Sculpted Upper/Lower 3D Eyelid Hoods + Eyeliner + Wispy Mink Lashes + Feathered Brows
    const eyePosX = 0.030 * lookInfo.eyeSpacing;
    const eyeSz = 0.82 + (lookInfo.eyeSize || 1.0) * 0.25;
    const eyeDepthOffset = ((lookInfo.eyeDepth || 0.55) - 0.55) * 0.0045;
    const eyeTiltTotal = (lookInfo.eyeShape === 'cat-eye' ? -0.08 : lookInfo.eyeShape === 'doe' ? 0.02 : -0.03) + (lookInfo.eyeTilt || 0);
    const eyeKey3d = 'eye3dV5|' + lookInfo.eyeHex + '|' + lookInfo.pupilShape;
    const eyeTex3d = _sharedTexCache[eyeKey3d] || (_sharedTexCache[eyeKey3d] = markShared(createEyeTexture(lookInfo.eyeHex, lookInfo.pupilShape)));
    const eyeballMat = isNPC
      ? getCachedStdMat('eyeMatV5|' + eyeKey3d, {
          map: eyeTex3d,
          emissive: 0xffffff,
          emissiveMap: eyeTex3d,
          emissiveIntensity: 0.08,
          roughness: 0.14,
          metalness: 0.01,
        })
      : new THREE.MeshPhysicalMaterial({
          map: eyeTex3d,
          emissive: 0xffffff,
          emissiveMap: eyeTex3d,
          emissiveIntensity: 0.08,
          roughness: 0.12,
          metalness: 0.0,
          clearcoat: 0.28,
          clearcoatRoughness: 0.08,
          envMapIntensity: 0.22,
        });
    const eyeballGeo = getCachedGeo('eyeballGeo3dV4', function () { return new THREE.SphereGeometry(0.0148, 22, 16); });
    const lidGeo = getCachedGeo('eyelidBlinkGeoV4', function () { return new THREE.SphereGeometry(0.0156, 12, 8); });

    const isCutCreaseLid = lookInfo.cfg && lookInfo.cfg.eyeshadow === 'cut-crease-glam';
    const upLidTexKey = 'upLidV4|' + lookInfo.skinHex + '|' + lookInfo.shadowHex + '|' + (lookInfo.shadowAlpha || 0.25).toFixed(2) + '|' + (isCutCreaseLid ? '1' : '0');
    const upLidTex = _sharedTexCache[upLidTexKey] || (_sharedTexCache[upLidTexKey] = markShared(createEyelidTexture(lookInfo.skinHex, lookInfo.skinShadowHex, lookInfo.skinHighlightHex, lookInfo.shadowHex, lookInfo.shadowAlpha, isCutCreaseLid, false, lookInfo.eyeliner)));
    const upLidMat = getCachedStdMat('upLidMatV4|' + upLidTexKey, {
      map: upLidTex,
      roughness: 0.54,
      metalness: 0.01,
      envMapIntensity: 0.16,
      side: THREE.DoubleSide,
    });
    const lowLidTexKey = 'lowLidV4|' + lookInfo.skinHex + '|' + lookInfo.eyeliner;
    const lowLidTex = _sharedTexCache[lowLidTexKey] || (_sharedTexCache[lowLidTexKey] = markShared(createEyelidTexture(lookInfo.skinHex, lookInfo.skinShadowHex, lookInfo.skinHighlightHex, lookInfo.shadowHex, lookInfo.shadowAlpha, false, true, lookInfo.eyeliner)));
    const lowLidMat = getCachedStdMat('lowLidMatV4|' + lowLidTexKey, {
      map: lowLidTex,
      roughness: 0.54,
      metalness: 0.01,
      envMapIntensity: 0.16,
      side: THREE.DoubleSide,
    });
    const linerMat = getCachedStdMat('linerMatV4|' + (lookInfo.eyeliner || 'classic-wing'), {
      color: lookInfo.eyeliner === 'tightline-soft' ? 0x26181d : 0x0f080c,
      roughness: 0.34,
      metalness: 0.04,
      side: THREE.DoubleSide,
    });

    const mLvl = lookInfo.mascaraLevel || 'lush';
    const lashTexKey = 'lashTexV4|' + mLvl;
    const lashTex3d = _sharedTexCache[lashTexKey] || (_sharedTexCache[lashTexKey] = markShared(createLashTexture(mLvl)));
    const lashStripMat = getCachedStdMat('lashStripMatV4|' + mLvl, {
      map: lashTex3d,
      alphaTest: 0.16,
      roughness: 0.56,
      side: THREE.DoubleSide,
    });
    const mascaraMult = mLvl === 'doll-drama' ? 1.18 : mLvl === 'light' ? 0.84 : 1.0;
    const lashScaleY =
      (lookInfo.lashStyle === 'dramatic'
        ? 1.38
        : lookInfo.lashStyle === 'doll'
          ? 1.24
          : lookInfo.lashStyle === 'wispy-mink'
            ? 1.16
            : lookInfo.lashStyle === 'flutter'
              ? 1.05
              : 0.84) * mascaraMult;

    let leftLid = null;
    let rightLid = null;
    const eShape = lookInfo.eyeShape || 'almond';
    const eLiner = lookInfo.eyeliner || 'classic-wing';

    [-1, 1].forEach(function (side) {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(side * eyePosX, 0.0102, 0.0862 - eyeDepthOffset);
      eyeGroup.rotation.set(0, side * 0.08, -side * eyeTiltTotal);
      eyeGroup.scale.set(0.95 * eyeSz, 0.94 * eyeSz, 0.96 * eyeSz);
      headGroup.add(eyeGroup);

      const eyeball = new THREE.Mesh(eyeballGeo, eyeballMat);
      eyeball.castShadow = false;
      eyeball.rotation.y = -Math.PI * 0.5;
      eyeGroup.add(eyeball);

      const upLidGeo = getCachedGeo('upLidGeoV5|' + side + '|' + eShape, function () { return buildEyelidShellGeometry(side, true, eShape); });
      const openUpperLid = new THREE.Mesh(upLidGeo, upLidMat);
      openUpperLid.castShadow = false;
      eyeGroup.add(openUpperLid);

      const lowLidGeo = getCachedGeo('lowLidGeoV5|' + side + '|' + eShape, function () { return buildEyelidShellGeometry(side, false, eShape); });
      const openLowerLid = new THREE.Mesh(lowLidGeo, lowLidMat);
      openLowerLid.castShadow = false;
      eyeGroup.add(openLowerLid);

      if (eLiner !== 'none') {
        const linerGeo = getCachedGeo('linerGeoV5|' + side + '|' + eShape + '|' + eLiner, function () { return buildEyelinerRibbonGeometry(side, eShape, eLiner); });
        const upperLiner = new THREE.Mesh(linerGeo, linerMat);
        upperLiner.castShadow = false;
        eyeGroup.add(upperLiner);
      }

      const upperLashGeo = getCachedGeo('upperLashCurvedV4|' + side + '|' + eShape, function () { return buildCurvedLashGeometry(side, false, eShape); });
      const upperLash = new THREE.Mesh(upperLashGeo, lashStripMat);
      upperLash.castShadow = false;
      upperLash.scale.set(1, lashScaleY, 1);
      eyeGroup.add(upperLash);

      const lowerLashGeo = getCachedGeo('lowerLashCurvedV4|' + side + '|' + eShape, function () { return buildCurvedLashGeometry(side, true, eShape); });
      const lowerLash = new THREE.Mesh(lowerLashGeo, lashStripMat);
      lowerLash.castShadow = false;
      lowerLash.scale.set(1, Math.max(0.82, lashScaleY * 0.82), 1);
      eyeGroup.add(lowerLash);

      const blinkLid = new THREE.Mesh(lidGeo, skinMat);
      blinkLid.position.set(0, 0.002, 0.0052);
      blinkLid.scale.set(1.18, 0.18, 0.72);
      blinkLid.visible = false;
      blinkLid.castShadow = false;
      eyeGroup.add(blinkLid);
      if (side < 0) leftLid = blinkLid;
      else rightLid = blinkLid;
    });

    const browTexKey = 'browTexV5|' + lookInfo.browColorHex + '|' + lookInfo.browStyle;
    const browTex3d = _sharedTexCache[browTexKey] || (_sharedTexCache[browTexKey] = markShared(createBrowTexture(lookInfo.browColorHex || lookInfo.hairRootHex, lookInfo.browStyle)));
    const browMat3d = getCachedStdMat('browMatV5|' + browTexKey, {
      map: browTex3d,
      transparent: true,
      alphaTest: 0.02,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      roughness: 0.62,
      metalness: 0.02,
      envMapIntensity: 0.14,
      side: THREE.DoubleSide,
    });
    const browBaseY = 0.0268 + ((lookInfo.browHeight || 1.0) - 1.0) * 0.011;
    const browTiltStyle =
      lookInfo.browStyle === 'soft-straight'
        ? 0.008
        : lookInfo.browStyle === 'high-regal'
          ? -0.048
          : lookInfo.browStyle === 'siren-lift'
            ? -0.055
            : -0.028;
    const browThick = (lookInfo.browStyle === 'feathered' || isMaleChar ? 1.16 : 1.0) * (lookInfo.browThickness || 1.0);
    const browOpts = {
      eyePosX: eyePosX,
      browBaseY: browBaseY,
      browArch: lookInfo.browArch || 1.0,
      browSpacing: lookInfo.browSpacing || 1.0,
      browTilt: lookInfo.browTilt || 0.0,
      eyeDepth: lookInfo.eyeDepth,
      isMale: isMaleChar,
      isChild: isChild,
      jawShape: lookInfo.jawShape,
    };
    const browGeoKeyTail =
      browThick.toFixed(2) + '|' + lookInfo.browStyle + '|' + eyePosX.toFixed(4) + '|' +
      browBaseY.toFixed(4) + '|' + browOpts.browArch.toFixed(2) + '|' + browOpts.browSpacing.toFixed(2) + '|' +
      browOpts.browTilt.toFixed(2) + '|' + (isMaleChar ? 'm' : isChild ? 'c' : 'f') + '|' + (lookInfo.jawShape || 'oval');
    const browGeoL = getCachedGeo('browRibV5|-1|' + browGeoKeyTail, function () { return buildCurvedBrowRibbonGeometry(-1, browThick, lookInfo.browStyle, browOpts); });
    const browGeoR = getCachedGeo('browRibV5|1|' + browGeoKeyTail, function () { return buildCurvedBrowRibbonGeometry(1, browThick, lookInfo.browStyle, browOpts); });
    const browL = new THREE.Mesh(browGeoL, browMat3d);
    browL.castShadow = false;
    browL.renderOrder = 2;
    browL.position.set(-eyePosX, browBaseY, 0);
    browL.rotation.z = browTiltStyle;
    headGroup.add(browL);
    const browR = new THREE.Mesh(browGeoR, browMat3d);
    browR.castShadow = false;
    browR.renderOrder = 2;
    browR.position.set(eyePosX, browBaseY, 0);
    browR.rotation.z = -browTiltStyle;
    headGroup.add(browR);

    // 3D Facial Piercings (nose stud, septum ring, eyebrow barbell, helix hoops)
    if (role === 'royal' && acc.piercings && acc.piercings !== 'none') {
      const pSilMat = getCachedStdMat('pierceSilver', { color: 0xe2e8f0, roughness: 0.12, metalness: 0.9 });
      if (acc.piercings === 'nose-stud') {
        const nStud = new THREE.Mesh(getCachedGeo('pStudG', function () { return new THREE.SphereGeometry(0.0020, 6, 5); }), pSilMat);
        nStud.castShadow = false;
        nStud.position.set(0.0102 * (lookInfo.noseWidth || 1.0), -0.0235, 0.1045);
        headGroup.add(nStud);
        swimHideMeshes.push(nStud);
      } else if (acc.piercings === 'septum-ring') {
        const sepRing = new THREE.Mesh(getCachedGeo('pSeptG', function () { return new THREE.TorusGeometry(0.0038, 0.00095, 5, 12); }), jewelryGoldMat);
        sepRing.castShadow = false;
        sepRing.position.set(0, -0.0295, 0.1015);
        headGroup.add(sepRing);
        swimHideMeshes.push(sepRing);
      } else if (acc.piercings === 'brow-barbell') {
        const bDotGeo = getCachedGeo('pStudG', function () { return new THREE.SphereGeometry(0.0022, 5, 4); });
        [-1, 1].forEach(function (bi) {
          const bDot = new THREE.Mesh(bDotGeo, pSilMat);
          bDot.castShadow = false;
          bDot.position.set(-eyePosX - 0.011 + bi * 0.002, browBaseY - 0.0012 + bi * 0.0032, 0.0885);
          headGroup.add(bDot);
          swimHideMeshes.push(bDot);
        });
      } else if (acc.piercings === 'helix-hoops') {
        const hHoopGeo = getCachedGeo('pHelixG', function () { return new THREE.TorusGeometry(0.0055, 0.0012, 4, 10); });
        for (let hi = 0; hi < 2; hi++) {
          const hh = new THREE.Mesh(hHoopGeo, jewelryGoldMat);
          hh.castShadow = false;
          hh.rotation.y = Math.PI * 0.5;
          hh.position.set(0.088 * earSz, 0.008 + hi * 0.009, -0.008);
          headGroup.add(hh);
          swimHideMeshes.push(hh);
        }
      }
    }

    const lipWBase =
      (lookInfo.lipShape === 'rosebud' ? 0.88 : lookInfo.lipShape === 'wide-smile' ? 1.10 : lookInfo.lipShape === 'full-plush' ? 1.05 : lookInfo.lipShape === 'heart-pout' ? 0.93 : 1.0) *
      (lookInfo.lipWidth || 1.0);
    const smileGeoLift = typeof lookInfo.smileLift === 'number' ? lookInfo.smileLift : 0.02;
    const qSmileMouth = (Math.round(smileGeoLift * 20) / 20).toFixed(2);
    const mouthZBase = 0.0888 + (lookInfo.lipFullness - 1.0) * 0.0026;
    const mouthYBase = -0.0479;

    const mouthCavKey = 'mouthCavTexV2|' + lookInfo.lipHex;
    const mouthCavTex = _sharedTexCache[mouthCavKey] || (_sharedTexCache[mouthCavKey] = markShared(createMouthCavityTexture(lookInfo.lipHex)));
    const mouthCavMat = getCachedStdMat('mouthCavMatV2|' + lookInfo.lipHex, {
      map: mouthCavTex,
      transparent: true,
      alphaTest: 0.14,
      roughness: 0.62,
      side: THREE.DoubleSide,
    });
    const mouthMesh = new THREE.Mesh(
      getCachedGeo('mouthCavGeoV2|' + qSmileMouth, function () { return buildMouthCavityGeometry(smileGeoLift); }),
      mouthCavMat
    );
    mouthMesh.castShadow = false;
    mouthMesh.position.set(0, mouthYBase, mouthZBase);
    mouthMesh.scale.set(lipWBase, 0.30, 1.0);
    const baseSmileOpen = smileGeoLift >= 0.09 ? Math.min(0.68, 0.36 + (smileGeoLift - 0.09) * 2.4) : 0;
    mouthMesh.visible = baseSmileOpen > 0.34;
    if (mouthMesh.visible) {
      mouthMesh.scale.y = baseSmileOpen;
    }
    headGroup.add(mouthMesh);

    const tStyle = lookInfo.teethStyle || 'classic';
    const teethTexKey = 'teethTexV2|' + tStyle;
    const teethTex = _sharedTexCache[teethTexKey] || (_sharedTexCache[teethTexKey] = markShared(createTeethTexture(tStyle)));
    const teethMat = getCachedStdMat('mouthTeethMatV2|' + tStyle, {
      map: teethTex,
      transparent: true,
      alphaTest: 0.25,
      roughness: 0.20,
      metalness: tStyle === 'braces' ? 0.18 : 0.02,
      envMapIntensity: 0.24,
      side: THREE.DoubleSide,
    });
    const mouthTeeth = new THREE.Mesh(
      getCachedGeo('teethArchGeoV2|' + tStyle + '|' + qSmileMouth, function () { return buildTeethArchGeometry(tStyle, smileGeoLift); }),
      teethMat
    );
    mouthTeeth.castShadow = false;
    mouthTeeth.position.set(0, mouthYBase + 0.0010, mouthZBase + 0.0004);
    mouthTeeth.scale.set(lipWBase, 1.0, 1.0);
    mouthTeeth.visible = baseSmileOpen > 0.37;
    headGroup.add(mouthTeeth);

    if (role === 'royal' && acc.eyewear && acc.eyewear !== 'none') {
      const ewId = acc.eyewear;
      const isCatEye = ewId === 'cat-eye-sun';
      const isSquare = ewId === 'couture-square';
      const isRimless = ewId === 'rimless-tint';
      const isOptical = ewId === 'wire-optical';
      const isOvalSun = ewId === 'oval-tint-specs';
      const frameMat = (isCatEye || isSquare)
        ? getCachedStdMat('ewFrame|noir', { color: 0x16141a, roughness: 0.22, metalness: 0.2 })
        : jewelryGoldMat;
      const lensMat = _sharedMatCache['ewLens|' + ewId] || (_sharedMatCache['ewLens|' + ewId] = markShared(
        new THREE.MeshPhysicalMaterial({
          color: isRimless ? 0xe0899d : isOvalSun ? 0x6b4428 : isOptical ? 0xeef6ff : 0x14111c,
          transparent: true,
          opacity: isOptical ? 0.24 : isRimless ? 0.48 : isOvalSun ? 0.56 : 0.78,
          roughness: 0.08,
          clearcoat: 1,
        })
      ));
      const rimGeo = getCachedGeo(isSquare ? 'ewRimSq' : 'eyeRim', function () {
        return isSquare ? new THREE.BoxGeometry(0.044, 0.034, 0.004) : new THREE.TorusGeometry(0.021, 0.0026, 5, 14);
      });
      const lensGeo = getCachedGeo(isSquare ? 'ewLensSq' : 'eyeLens', function () {
        return isSquare ? new THREE.PlaneGeometry(0.040, 0.030) : new THREE.CircleGeometry(0.020, 12);
      });
      const bridge = new THREE.Mesh(getCachedGeo('ewBridge', function () { return new THREE.BoxGeometry(0.024, 0.0032, 0.0035); }), frameMat);
      bridge.castShadow = false;
      bridge.position.set(0, 0.013, 0.099);
      headGroup.add(bridge);
      swimHideMeshes.push(bridge);

      const armGeo = getCachedGeo('ewArm', function () { return new THREE.BoxGeometry(0.003, 0.003, 0.095); });
      [-1, 1].forEach(function (side) {
        if (!isRimless) {
          const rim = new THREE.Mesh(rimGeo, frameMat);
          rim.castShadow = false;
          rim.position.set(side * 0.032, 0.011, 0.098);
          if (isCatEye) {
            rim.scale.set(1.16, 0.82, 1.0);
            rim.rotation.z = side * 0.16;
          } else if (isOvalSun) {
            rim.scale.set(1.12, 0.72, 1.0);
          }
          headGroup.add(rim);
          swimHideMeshes.push(rim);
        }
        const lens = new THREE.Mesh(lensGeo, lensMat);
        lens.castShadow = false;
        lens.position.set(side * 0.032, 0.011, 0.099);
        if (isCatEye) {
          lens.scale.set(1.16, 0.82, 1.0);
          lens.rotation.z = side * 0.16;
        } else if (isOvalSun) {
          lens.scale.set(1.12, 0.72, 1.0);
        }
        headGroup.add(lens);
        const temple = new THREE.Mesh(armGeo, frameMat);
        temple.castShadow = false;
        temple.position.set(side * 0.056, 0.013, 0.052);
        headGroup.add(temple);
        swimHideMeshes.push(lens, temple);
      });
    }

    // Hair Crown Skull Cap (with Hat-Tuck compression & clean high-forehead hairline!)
    const isWearingHat =
      role === 'guard' ||
      role === 'maid' ||
      role === 'chef' ||
      role === 'chauffeur' ||
      role === 'surgeon' ||
      role === 'anesthesiologist' ||
      role === 'nurse' ||
      hasSurgicalPpe ||
      (role === 'royal' && (acc.crown === 'tudor-pillbox' || acc.crown === 'pink-newsboy' || acc.crown === 'french-beret' || acc.crown === 'riviera-sunhat'));

    const fitCapKey = 'fitHairCapV4|' + (isMaleChar ? 'm' : isChild ? 'c' : 'f') + '|' + (isWearingHat ? 1 : 0) + '|' + qForeH;
    const hairCap = new THREE.Mesh(
      getCachedGeo(fitCapKey, function () { return buildFittedHairCapGeometry(isMaleChar, isChild, isWearingHat, lookInfo.foreheadHeight); }),
      hairCapMat
    );
    headGroup.add(hairCap);

    // Delicate Alpha CC Baby-Hair & Laid-Edges Hairline Halo softening forehead transition
    if (!isWearingHat && lookInfo.laidEdges !== 'none') {
      const babyKey = 'babyGeoV2|' + (isMaleChar ? 'm' : isChild ? 'c' : 'f') + '|' + qForeH;
      const babyBand = new THREE.Mesh(
        getCachedGeo(babyKey, function () { return buildHairlineBabyHairGeometry(isMaleChar, isChild, lookInfo.foreheadHeight); }),
        babyHairMat
      );
      babyBand.castShadow = false;
      headGroup.add(babyBand);
    }

    const isMaleFringe = lookInfo.hairStyle === 'male-curl-fringe';
    const isUndercutFade = lookInfo.hairStyle === 'undercut-fade';
    const isBoxBraids = lookInfo.hairStyle === 'box-braids';
    const isFrenchTwist = lookInfo.hairStyle === 'french-twist';
    const isAfroPuffs = lookInfo.hairStyle === 'afro-puffs';
    const isShortNoBangs = isMaleFringe || isUndercutFade || lookInfo.hairStyle === 'slick-gala' || role === 'guard';

    const hairSwayMeshes = [];

    if (isMaleFringe || isUndercutFade) {
      // Sculpted wavy masculine top volume + forehead curls / undercut fade crest
      const curlGeo = getCachedGeo('maleCurlPuff', function () { return new THREE.SphereGeometry(0.028, 7, 6); });
      const puffCount = isUndercutFade ? 1 : 2;
      for (let c = -puffCount; c <= puffCount; c++) {
        const puff = new THREE.Mesh(curlGeo, hairSolidMat);
        puff.castShadow = false;
        puff.scale.set(isUndercutFade ? 1.15 : 1.25, isWearingHat ? 0.52 : 0.85, 1.15);
        puff.position.set(c * 0.03, (isWearingHat ? 0.072 : 0.092) - Math.abs(c) * 0.008, 0.072 - Math.abs(c) * 0.014);
        headGroup.add(puff);
      }
      const crownVolume = new THREE.Mesh(
        getCachedGeo('maleCrownVol', function () { return new THREE.SphereGeometry(0.098, 12, 8); }),
        hairSolidMat
      );
      crownVolume.castShadow = false;
      crownVolume.scale.set(isUndercutFade ? 0.86 : 0.96, isWearingHat ? 0.42 : 0.65, 1.02);
      crownVolume.position.set(0, isWearingHat ? 0.058 : 0.072, -0.005);
      headGroup.add(crownVolume);
    } else if (!isShortNoBangs) {
      // Alpha CC Crown Volume Pillows flanking center part + Curved tapered S-wave face-framing locks
      if (!isWearingHat) {
        const crownSideGeo = getCachedGeo('crownPillowSideGeo', function () { return new THREE.SphereGeometry(0.044, 10, 7); });
        [-1, 1].forEach(function (side) {
          const crownSide = new THREE.Mesh(crownSideGeo, hairSolidMat);
          crownSide.castShadow = false;
          crownSide.scale.set(1.06, 0.56, 1.48);
          crownSide.position.set(side * 0.038, 0.104, -0.006);
          crownSide.rotation.z = side * -0.22;
          headGroup.add(crownSide);
        });
      }

      // Sweeping tapered face-framing side locks (keep eyebrows 100% open & tuck smoothly back!)
      [-1, 1].forEach(function (side) {
        const a0 = side < 0 ? -Math.PI * 0.28 : Math.PI * 0.28;
        const a1 = side < 0 ? -Math.PI * 0.54 : Math.PI * 0.54;
        const bangGeo = getCachedGeo('faceFrameV4|' + side, function () {
          return buildHairRibbonShell({
            rows: 9,
            cols: 8,
            startAngle: Math.min(a0, a1),
            endAngle: Math.max(a0, a1),
            topY: 0.094,
            botY: -0.145,
            topR: 0.098,
            botR: 0.114,
            zShiftBot: -0.026,
            waveAmp: 0.008,
            waveFreq: 2.2,
            tipTaper: 0.42,
            angShiftBot: side * 0.22,
            domeLock: true,
          });
        });
        const bang = new THREE.Mesh(bangGeo, hairCardMat);
        bang.castShadow = false;
        headGroup.add(bang);
        hairSwayMeshes.push(bang);
      });
    }

    const isTwinBuns = lookInfo.hairStyle === 'twin-buns-curled';
    const isBraidedPigtails = lookInfo.hairStyle === 'braided-pigtails';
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
      isUndercutFade ||
      lookInfo.hairStyle === 'riviera-bob' ||
      lookInfo.hairStyle === 'couture-lob' ||
      lookInfo.hairStyle === 'wavy-curtain-shag' ||
      lookInfo.hairStyle === 'pixie-coiffure' ||
      lookInfo.hairStyle === 'slick-gala' ||
      lookInfo.hairStyle === 'sleek-tucked-bob' ||
      lookInfo.hairStyle === 'honey-curtain-shag' ||
      lookInfo.hairStyle === 'male-curl-fringe';

    if (isAfroPuffs) {
      const puffGeo = getCachedGeo('afroPuffGeo', function () { return new THREE.SphereGeometry(0.068, 12, 9); });
      [-1, 1].forEach(function (side) {
        const puff = new THREE.Mesh(puffGeo, hairSolidMat);
        puff.castShadow = false;
        puff.scale.setScalar(isWearingHat ? 0.68 : 1.12);
        puff.position.set(side * 0.094, isWearingHat ? 0.072 : 0.118, -0.016);
        headGroup.add(puff);
      });
      const puffBack = new THREE.Mesh(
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
      puffBack.castShadow = false;
      headGroup.add(puffBack);
    } else if (isBoxBraids) {
      const braidStrGeo = getCachedGeo('boxBraidStrand', function () { return new THREE.CylinderGeometry(0.011, 0.008, 0.38, 6); });
      const cuffGoldGeo = getCachedGeo('boxBraidCuff', function () { return new THREE.TorusGeometry(0.011, 0.0025, 4, 8); });
      for (let bi = 0; bi < 9; bi++) {
        const ang = Math.PI * (0.48 + (bi / 8) * 1.04);
        const strandGroup = new THREE.Group();
        strandGroup.position.set(Math.sin(ang) * 0.102, 0.055, Math.cos(ang) * 0.102);
        const strand = new THREE.Mesh(braidStrGeo, hairSolidMat);
        strand.castShadow = false;
        strand.position.set(Math.sin(ang) * 0.014, -0.18, Math.cos(ang) * 0.014);
        strand.rotation.x = Math.cos(ang) * 0.12;
        strand.rotation.z = -Math.sin(ang) * 0.10;
        strandGroup.add(strand);
        if (bi % 2 === 0) {
          const cuff = new THREE.Mesh(cuffGoldGeo, jewelryGoldMat);
          cuff.castShadow = false;
          cuff.rotation.x = Math.PI * 0.5;
          cuff.position.set(Math.sin(ang) * 0.018, -0.26, Math.cos(ang) * 0.018);
          strandGroup.add(cuff);
        }
        headGroup.add(strandGroup);
        hairSwayMeshes.push(strandGroup);
      }
    } else if (isFrenchTwist) {
      const twistRoll = new THREE.Mesh(
        getCachedGeo('frenchTwistRoll', function () { return new THREE.CapsuleGeometry(0.036, 0.095, 5, 10); }),
        hairSolidMat
      );
      twistRoll.castShadow = false;
      twistRoll.position.set(0, 0.048, -0.096);
      twistRoll.rotation.x = 0.22;
      headGroup.add(twistRoll);
      const pinMesh = new THREE.Mesh(
        getCachedGeo('frenchPin', function () { return new THREE.CylinderGeometry(0.0028, 0.0022, 0.092, 5); }),
        jewelryGoldMat
      );
      pinMesh.castShadow = false;
      pinMesh.position.set(0.012, 0.068, -0.118);
      pinMesh.rotation.z = 0.35;
      headGroup.add(pinMesh);
    } else if (isBraidedPigtails) {
      const napePigtailBack = new THREE.Mesh(
        getCachedGeo('pigtailNapeBack', function () {
          return buildHairRibbonShell({
            rows: 5,
            cols: 10,
            startAngle: Math.PI * 0.52,
            endAngle: Math.PI * 1.48,
            topY: 0.08,
            botY: -0.10,
            topR: 0.106,
            botR: 0.102,
            zShiftBot: -0.01,
            waveAmp: 0.005,
          });
        }),
        hairCardMat
      );
      napePigtailBack.castShadow = false;
      headGroup.add(napePigtailBack);

      const braidBeadGeo = getCachedGeo('braidBeadGeo', function () { return new THREE.SphereGeometry(0.019, 8, 6); });
      const bowWingGeo = getCachedGeo('pigtailBowWing', function () { return new THREE.BoxGeometry(0.024, 0.014, 0.010); });
      const bowMat = getCachedStdMat('pigtailBow|' + goldHex, { color: dressGold, roughness: 0.35 });

      [-1, 1].forEach(function (side) {
        const braidGroup = new THREE.Group();
        braidGroup.position.set(side * 0.092, -0.012, -0.024);
        braidGroup.rotation.z = side * 0.09;
        for (let bi = 0; bi < 5; bi++) {
          const bead = new THREE.Mesh(braidBeadGeo, hairSolidMat);
          bead.castShadow = false;
          const sc = 1.0 - bi * 0.11;
          bead.scale.set(0.95 * sc, 1.32 * sc, 0.92 * sc);
          bead.position.set(Math.sin(bi * 1.6) * 0.003 * side, -0.025 - bi * 0.036, 0.004 * bi);
          braidGroup.add(bead);
        }
        const bowL = new THREE.Mesh(bowWingGeo, bowMat);
        bowL.castShadow = false;
        bowL.position.set(-0.012, -0.012, 0.016);
        bowL.rotation.z = 0.25;
        braidGroup.add(bowL);
        const bowR = new THREE.Mesh(bowWingGeo, bowMat);
        bowR.castShadow = false;
        bowR.position.set(0.012, -0.012, 0.016);
        bowR.rotation.z = -0.25;
        braidGroup.add(bowR);

        headGroup.add(braidGroup);
        hairSwayMeshes.push(braidGroup);
      });
    } else if (isTwinBuns) {
      const bunGeo = getCachedGeo('twinBun', function () { return new THREE.SphereGeometry(0.056, 12, 9); });
      [-1, 1].forEach(function (side) {
        const bun = new THREE.Mesh(bunGeo, hairSolidMat);
        bun.castShadow = false;
        bun.scale.setScalar(isWearingHat ? 0.65 : 1.0);
        bun.position.set(side * 0.088, isWearingHat ? 0.072 : 0.115, -0.018);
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
      halfBack.castShadow = false;
      headGroup.add(halfBack);
      hairSwayMeshes.push(halfBack);
    } else if (isMessyHalf) {
      const topKnot = new THREE.Mesh(getCachedGeo('topKnot', function () { return new THREE.SphereGeometry(0.062, 12, 9); }), hairSolidMat);
      topKnot.castShadow = false;
      topKnot.scale.set(isWearingHat ? 0.85 : 1.06, isWearingHat ? 0.48 : 0.88, 1.0);
      topKnot.position.set(0, isWearingHat ? 0.082 : 0.135, -0.025);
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
      backSleek.castShadow = false;
      headGroup.add(backSleek);
      hairSwayMeshes.push(backSleek);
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
      napeWisps.castShadow = false;
      headGroup.add(napeWisps);
      hairSwayMeshes.push(napeWisps);
    } else if (isShort) {
      const shortBotY = (isMaleFringe || isUndercutFade) ? -0.065 : lookInfo.hairStyle === 'honey-curtain-shag' ? -0.20 : -0.15;
      const bobShell = new THREE.Mesh(
        getCachedGeo('bobShellV3|' + shortBotY.toFixed(2), function () {
          return buildHairRibbonShell({
            rows: 7,
            cols: 14,
            startAngle: Math.PI * 0.42,
            endAngle: Math.PI * 1.58,
            topY: 0.092,
            botY: shortBotY,
            topR: 0.108,
            botR: (isMaleFringe || isUndercutFade) ? 0.102 : 0.128,
            zShiftBot: (isMaleFringe || isUndercutFade) ? -0.005 : -0.018,
            waveAmp: (isMaleFringe || isUndercutFade) ? 0.004 : 0.012,
            tipTaper: (isMaleFringe || isUndercutFade) ? 0.0 : 0.16,
          });
        }),
        hairCardMat
      );
      bobShell.castShadow = false;
      headGroup.add(bobShell);
      hairSwayMeshes.push(bobShell);
    } else {
      // Staggered 3-layer Alpha CC wavy/layered flowing tresses (soft silhouette instead of stiff cone!)
      const innerLayer = new THREE.Mesh(
        getCachedGeo('hairInnerV5', function () {
          return buildHairRibbonShell({
            rows: 10,
            cols: 14,
            startAngle: Math.PI * 0.44,
            endAngle: Math.PI * 1.56,
            topY: 0.088,
            botY: -0.28,
            topR: 0.098,
            botR: 0.130,
            zShiftBot: -0.044,
            waveAmp: 0.012,
            waveFreq: 2.0,
            tipTaper: 0.10,
            domeLock: true,
          });
        }),
        hairCardMat
      );
      innerLayer.castShadow = false;
      headGroup.add(innerLayer);

      const midLayer = new THREE.Mesh(
        getCachedGeo('hairMidV5', function () {
          return buildHairRibbonShell({
            rows: 10,
            cols: 12,
            startAngle: Math.PI * 0.52,
            endAngle: Math.PI * 1.48,
            topY: 0.088,
            botY: -0.35,
            topR: 0.104,
            botR: 0.142,
            zShiftBot: -0.058,
            waveAmp: 0.018,
            waveFreq: 2.6,
            wavePhase: 0.9,
            tipTaper: 0.18,
            domeLock: true,
          });
        }),
        hairCardMat
      );
      midLayer.castShadow = false;
      headGroup.add(midLayer);

      const outerLayer = new THREE.Mesh(
        getCachedGeo('hairOuterV5', function () {
          return buildHairRibbonShell({
            rows: 10,
            cols: 10,
            startAngle: Math.PI * 0.64,
            endAngle: Math.PI * 1.36,
            topY: 0.086,
            botY: -0.41,
            topR: 0.108,
            botR: 0.150,
            zShiftBot: -0.072,
            waveAmp: 0.020,
            waveFreq: 3.0,
            wavePhase: 1.8,
            tipTaper: 0.28,
            domeLock: true,
          });
        }),
        hairCardMat
      );
      outerLayer.castShadow = false;
      headGroup.add(outerLayer);
      hairSwayMeshes.push(innerLayer, midLayer, outerLayer);

      // Front-shoulder S-wave framing hair locks curving softly forward over collarbone
      const hasShoulderTresses =
        !isShortNoBangs &&
        (lookInfo.hairStyle === 'regal-waves' ||
          lookInfo.hairStyle === 'silk-straight' ||
          lookInfo.hairStyle === 'mermaid-curls' ||
          lookInfo.hairStyle === 'boho-half-tendrils' ||
          lookInfo.hairStyle === 'glossy-spiral-curls' ||
          lookInfo.hairStyle === 'side-swept-curls' ||
          lookInfo.hairStyle === 'hollywood-blowout' ||
          lookInfo.hairStyle === 'half-up-ribbon');
      if (hasShoulderTresses) {
        [-1, 1].forEach(function (side) {
          const sa0 = side < 0 ? -Math.PI * 0.48 : Math.PI * 0.30;
          const sa1 = side < 0 ? -Math.PI * 0.30 : Math.PI * 0.48;
          const shoulderTress = new THREE.Mesh(
            getCachedGeo('hairShoulderV4|' + side, function () {
              return buildHairRibbonShell({
                rows: 10,
                cols: 7,
                startAngle: Math.min(sa0, sa1),
                endAngle: Math.max(sa0, sa1),
                topY: 0.090,
                botY: -0.34,
                topR: 0.098,
                botR: 0.124,
                zShiftBot: 0.048,
                waveAmp: 0.015,
                waveFreq: 2.8,
                tipTaper: 0.44,
                angShiftBot: side * 0.10,
                domeLock: true,
              });
            }),
            hairCardMat
          );
          shoulderTress.castShadow = false;
          headGroup.add(shoulderTress);
          hairSwayMeshes.push(shoulderTress);
        });
      }
    }

    // Headgear: Guards (Shako), Maids (Lace Cap), Chefs (Toque), Chauffeurs (Visor Cap), Nurses (Cross Cap), Royals (Tiaras & Casual/Child Hats)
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
    } else if (role === 'surgeon' || role === 'anesthesiologist' || hasSurgicalPpe) {
      // Ruffled Seafoam-Mint Bouffant Surgical Cap + Elastic Forehead Rim
      const capHex = role === 'anesthesiologist' ? 0x2c6e82 : 0x56c6a7;
      const bandHex = role === 'anesthesiologist' ? 0x205566 : 0x3ea88b;
      const capMat = getCachedStdMat('scrubCap|' + capHex, { color: capHex, roughness: 0.68 });
      const bandMat = getCachedStdMat('scrubBand|' + bandHex, { color: bandHex, roughness: 0.58 });
      const scrubCap = new THREE.Mesh(getCachedGeo('scrubCapBouffV2', function () { return new THREE.SphereGeometry(0.114, 14, 10); }), capMat);
      scrubCap.castShadow = false;
      scrubCap.scale.set(1.06, 0.72, 1.12);
      scrubCap.position.set(0, 0.088, -0.010);
      headGroup.add(scrubCap);
      const capElastic = new THREE.Mesh(
        getCachedGeo('scrubCapRimV2', function () { return new THREE.TorusGeometry(0.104, 0.011, 6, 18); }),
        bandMat
      );
      capElastic.castShadow = false;
      capElastic.rotation.set(Math.PI * 0.5 + 0.14, 0, 0);
      capElastic.scale.set(0.98, 1.06, 1.0);
      capElastic.position.set(0, 0.056, -0.006);
      headGroup.add(capElastic);
      swimHideMeshes.push(scrubCap, capElastic);

      // Pleated Surgical Mask + Nose Bridge Strip + Elastic Ear Straps
      const maskMat = getCachedStdMat('medMaskTealV2', { color: 0x32b597, roughness: 0.68 });
      const maskNoseMat = getCachedStdMat('medMaskNoseV2', { color: 0x219178, roughness: 0.58 });
      const strapMat = getCachedStdMat('medMaskStrapV2', { color: 0xf4f8fc, roughness: 0.45 });
      const mask = new THREE.Mesh(getCachedGeo('medMaskPleatV2', function () { return new THREE.CylinderGeometry(0.066, 0.056, 0.072, 12, 1, false, -Math.PI * 0.36, Math.PI * 0.72); }), maskMat);
      mask.castShadow = false;
      mask.position.set(0, -0.052, 0.044);
      headGroup.add(mask);
      const maskNose = new THREE.Mesh(getCachedGeo('medMaskNoseG', function () { return new THREE.BoxGeometry(0.074, 0.012, 0.024); }), maskNoseMat);
      maskNose.castShadow = false;
      maskNose.position.set(0, -0.018, 0.098);
      headGroup.add(maskNose);
      swimHideMeshes.push(mask, maskNose);
      [-1, 1].forEach(function (side) {
        const earStrap = new THREE.Mesh(getCachedGeo('medMaskEarStrap', function () { return new THREE.BoxGeometry(0.004, 0.004, 0.078); }), strapMat);
        earStrap.castShadow = false;
        earStrap.position.set(side * 0.062, -0.036, 0.036);
        earStrap.rotation.y = side * -0.18;
        headGroup.add(earStrap);
        swimHideMeshes.push(earStrap);
      });

      // Clear Wrap-Around Protective Surgical Safety Goggles (Transparent Lens Shield + White Frame)
      const gogFrameMat = getCachedStdMat('surgGogFrame', { color: 0xf8fafc, roughness: 0.25, metalness: 0.08 });
      const gogLensMat = _sharedMatCache['surgGogLens'] || (_sharedMatCache['surgGogLens'] = markShared(
        new THREE.MeshPhysicalMaterial({ color: 0xe6f6ff, transparent: true, opacity: 0.28, roughness: 0.06, clearcoat: 1 })
      ));
      const gogBrow = new THREE.Mesh(getCachedGeo('surgGogBrow', function () { return new THREE.BoxGeometry(0.118, 0.007, 0.014); }), gogFrameMat);
      gogBrow.castShadow = false;
      gogBrow.position.set(0, 0.029, 0.099);
      headGroup.add(gogBrow);
      const gogVisor = new THREE.Mesh(getCachedGeo('surgGogVisor', function () { return new THREE.BoxGeometry(0.116, 0.036, 0.006); }), gogLensMat);
      gogVisor.castShadow = false;
      gogVisor.position.set(0, 0.012, 0.102);
      headGroup.add(gogVisor);
      const gogBottom = new THREE.Mesh(getCachedGeo('surgGogBottom', function () { return new THREE.BoxGeometry(0.112, 0.005, 0.008); }), gogFrameMat);
      gogBottom.castShadow = false;
      gogBottom.position.set(0, -0.005, 0.100);
      headGroup.add(gogBottom);
      [-1, 1].forEach(function (side) {
        const gTemple = new THREE.Mesh(getCachedGeo('surgGogTemple', function () { return new THREE.BoxGeometry(0.005, 0.007, 0.086); }), gogFrameMat);
        gTemple.castShadow = false;
        gTemple.position.set(side * 0.060, 0.017, 0.056);
        headGroup.add(gTemple);
        swimHideMeshes.push(gTemple);
      });
      swimHideMeshes.push(gogBrow, gogVisor, gogBottom);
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
    } else if (role === 'royal' && acc.crown && acc.crown !== 'none' && (!isYouth || acc.crown === 'pink-newsboy' || acc.crown === 'ribbon-barrettes' || acc.crown === 'french-beret' || acc.crown === 'pearl-headband' || acc.crown === 'plumeria-clip-pink' || acc.crown === 'plumeria-clip-yellow' || acc.crown === 'red-velvet-bow')) {
      if (acc.crown === 'plumeria-clip-pink' || acc.crown === 'plumeria-clip-yellow') {
        const isPinkPlum = acc.crown === 'plumeria-clip-pink';
        const plumMat = getCachedStdMat('plumClip|' + acc.crown, { color: isPinkPlum ? 0xf67fb2 : 0xf4df66, roughness: 0.36 });
        const plumGrp = new THREE.Group();
        plumGrp.position.set(0.088, 0.048, 0.028);
        plumGrp.rotation.y = 0.65;
        const pGeo = getCachedGeo('plumPetalG', function () { return new THREE.SphereGeometry(0.014, 7, 5); });
        for (let pi = 0; pi < 5; pi++) {
          const ang = (pi / 5) * Math.PI * 2;
          const pet = new THREE.Mesh(pGeo, plumMat);
          pet.castShadow = false;
          pet.scale.set(1.15, 0.85, 0.42);
          pet.position.set(Math.cos(ang) * 0.013, Math.sin(ang) * 0.013, 0);
          plumGrp.add(pet);
        }
        const ctr = new THREE.Mesh(getCachedGeo('plumCtrG', function () { return new THREE.SphereGeometry(0.008, 6, 5); }), getCachedStdMat('plumCtrM', { color: 0xf6a622, roughness: 0.3 }));
        ctr.position.set(0, 0, 0.005);
        plumGrp.add(ctr);
        headGroup.add(plumGrp);
        swimHideMeshes.push(plumGrp);
      } else if (acc.crown === 'red-velvet-bow') {
        const rVelMat = getCachedStdMat('redVelBowMat', { color: 0xc81e2c, roughness: 0.56 });
        const bowGrp = new THREE.Group();
        bowGrp.position.set(0, 0.095, -0.088);
        const bwGeo = getCachedGeo('redHairBowWingG', function () { return new THREE.BoxGeometry(0.042, 0.024, 0.014); });
        [-1, 1].forEach(function (side) {
          const wing = new THREE.Mesh(bwGeo, rVelMat);
          wing.castShadow = false;
          wing.position.set(side * 0.024, 0, 0);
          wing.rotation.z = side * 0.24;
          bowGrp.add(wing);
        });
        headGroup.add(bowGrp);
        swimHideMeshes.push(bowGrp);
      } else if (acc.crown === 'tudor-pillbox') {
        const pillMat = getCachedStdMat('tudorPillMat', { color: 0x3b1322, roughness: 0.65 });
        const pillCrown = new THREE.Mesh(
          getCachedGeo('tudorPillGeo', function () { return new THREE.CylinderGeometry(0.088, 0.096, 0.068, 16); }),
          pillMat
        );
        pillCrown.castShadow = false;
        pillCrown.position.set(0, 0.118, -0.008);
        headGroup.add(pillCrown);
        const pillRim = new THREE.Mesh(
          getCachedGeo('tudorPillRim', function () { return new THREE.TorusGeometry(0.094, 0.006, 6, 18); }),
          jewelryGoldMat
        );
        pillRim.castShadow = false;
        pillRim.rotation.x = Math.PI * 0.48;
        pillRim.position.set(0, 0.092, -0.004);
        headGroup.add(pillRim);
        const pillGem = new THREE.Mesh(
          getCachedGeo('tudorPillGem', function () { return new THREE.OctahedronGeometry(0.012, 0); }),
          getCachedStdMat('tudorRubyMat', { color: 0xb81d38, roughness: 0.14, metalness: 0.25 })
        );
        pillGem.castShadow = false;
        pillGem.position.set(0.045, 0.112, 0.074);
        headGroup.add(pillGem);
        swimHideMeshes.push(pillCrown, pillRim, pillGem);
      } else if (acc.crown === 'french-beret') {
        const beretMat = getCachedStdMat('frenchBeretMat', { color: 0x242029, roughness: 0.78 });
        const beretDisc = new THREE.Mesh(
          getCachedGeo('frenchBeretGeo', function () { return new THREE.CylinderGeometry(0.128, 0.104, 0.048, 18); }),
          beretMat
        );
        beretDisc.castShadow = false;
        beretDisc.position.set(0.022, 0.112, -0.010);
        beretDisc.rotation.z = -0.22;
        beretDisc.rotation.x = -0.10;
        headGroup.add(beretDisc);
        const beretStem = new THREE.Mesh(
          getCachedGeo('beretStemG', function () { return new THREE.CylinderGeometry(0.004, 0.005, 0.018, 6); }),
          beretMat
        );
        beretStem.position.set(0.026, 0.140, -0.012);
        beretStem.rotation.z = -0.22;
        headGroup.add(beretStem);
        swimHideMeshes.push(beretDisc, beretStem);
      } else if (acc.crown === 'riviera-sunhat') {
        const strawMat = getCachedStdMat('rivSunhatMat', { color: 0xe6cda0, roughness: 0.76 });
        const brim = new THREE.Mesh(
          getCachedGeo('rivSunhatBrim', function () { return new THREE.CylinderGeometry(0.245, 0.265, 0.012, 24); }),
          strawMat
        );
        brim.castShadow = castCharShadow;
        brim.position.set(0, 0.094, -0.008);
        brim.rotation.x = -0.08;
        headGroup.add(brim);
        const hatCrown = new THREE.Mesh(
          getCachedGeo('rivSunhatCrown', function () { return new THREE.CylinderGeometry(0.098, 0.112, 0.078, 18); }),
          strawMat
        );
        hatCrown.position.set(0, 0.132, -0.012);
        hatCrown.rotation.x = -0.08;
        headGroup.add(hatCrown);
        const ribbon = new THREE.Mesh(
          getCachedGeo('rivSunhatRib', function () { return new THREE.TorusGeometry(0.110, 0.008, 6, 20); }),
          getCachedStdMat('rivSunhatRibMat', { color: 0x1a171c, roughness: 0.35 })
        );
        ribbon.rotation.x = Math.PI * 0.47;
        ribbon.position.set(0, 0.102, -0.008);
        headGroup.add(ribbon);
        swimHideMeshes.push(brim, hatCrown, ribbon);
      } else if (acc.crown === 'pearl-headband') {
        const hbMat = getCachedStdMat('pearlHbMat', { color: 0xf7efe4, roughness: 0.24, metalness: 0.12 });
        const hb = new THREE.Mesh(
          getCachedGeo('pearlHbGeo', function () { return new THREE.TorusGeometry(0.098, 0.011, 6, 18, Math.PI * 1.05); }),
          hbMat
        );
        hb.castShadow = false;
        hb.rotation.z = -Math.PI * 0.025;
        hb.position.set(0, 0.028, 0.020);
        headGroup.add(hb);
        const pDotGeo = getCachedGeo('hbPearlDot', function () { return new THREE.SphereGeometry(0.007, 6, 5); });
        for (let pi = -2; pi <= 2; pi++) {
          const ang = Math.PI * 0.5 + pi * 0.32;
          const pDot = new THREE.Mesh(pDotGeo, hbMat);
          pDot.position.set(Math.cos(ang) * 0.103, 0.028 + Math.sin(ang) * 0.103, 0.024);
          headGroup.add(pDot);
          swimHideMeshes.push(pDot);
        }
        swimHideMeshes.push(hb);
      } else if (acc.crown === 'pink-newsboy') {
        const newsMat = getCachedStdMat('pinkNewsMat', { color: 0xf4a8c2, roughness: 0.72 });
        const newsCrown = new THREE.Mesh(
          getCachedGeo('pinkNewsCrown', function () { return new THREE.SphereGeometry(0.112, 14, 10); }),
          newsMat
        );
        newsCrown.castShadow = false;
        newsCrown.scale.set(1.06, 0.62, 1.08);
        newsCrown.position.set(0, 0.105, -0.012);
        headGroup.add(newsCrown);
        const newsVisor = new THREE.Mesh(
          getCachedGeo('chVisor', function () { return new THREE.CylinderGeometry(0.095, 0.1, 0.014, 10, 1, false, -0.95, 1.9); }),
          newsMat
        );
        newsVisor.castShadow = false;
        newsVisor.rotation.x = 0.24;
        newsVisor.position.set(0, 0.072, 0.058);
        headGroup.add(newsVisor);
        swimHideMeshes.push(newsCrown, newsVisor);
      } else if (acc.crown === 'ribbon-barrettes') {
        const barMat = getCachedStdMat('ribbonBarMat', { color: 0xf48fb1, roughness: 0.42 });
        const barWingGeo = getCachedGeo('ribbonBarWing', function () { return new THREE.BoxGeometry(0.022, 0.012, 0.008); });
        [-1, 1].forEach(function (side) {
          const clipGroup = new THREE.Group();
          clipGroup.position.set(side * 0.088, 0.055, 0.032);
          clipGroup.rotation.y = side * 0.55;
          const w1 = new THREE.Mesh(barWingGeo, barMat);
          w1.castShadow = false;
          w1.position.x = -0.01;
          w1.rotation.z = 0.22;
          const w2 = new THREE.Mesh(barWingGeo, barMat);
          w2.castShadow = false;
          w2.position.x = 0.01;
          w2.rotation.z = -0.22;
          clipGroup.add(w1, w2);
          headGroup.add(clipGroup);
          swimHideMeshes.push(clipGroup);
        });
      } else {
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
        swimHideMeshes.push(tiaraGroup);
      }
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

    const pjPalHex = lookInfo.gender === 'male' ? '#334e73' : '#f3c6d8';
    const pjTrimHex = lookInfo.gender === 'male' ? '#cbd5e1' : '#fff5f8';
    const pajamaTopMat = getCachedStdMat('pjTopMat|' + pjPalHex, { color: new THREE.Color(pjPalHex), roughness: 0.68, metalness: 0.04, side: THREE.DoubleSide });
    const pajamaLegMat = getCachedStdMat('pjLegMat|' + pjPalHex, { color: new THREE.Color(pjPalHex).lerp(new THREE.Color(pjTrimHex), 0.16), roughness: 0.72, metalness: 0.02, side: THREE.DoubleSide });
    const pajamaSockMat = getCachedStdMat('pjSockMat|' + pjTrimHex, { color: new THREE.Color(pjTrimHex), roughness: 0.84 });

    const towelTerryMat = getCachedStdMat('spaTowelTerryMat', {
      color: 0xf8fafc,
      roughness: 0.92,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
    const towelTrimMat = getCachedStdMat('spaTowelTrimMat', {
      color: 0xe2e8f0,
      roughness: 0.88,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
    const towelWrapGroup = new THREE.Group();
    towelWrapGroup.name = 'spa-towel-wrap';
    towelWrapGroup.visible = false;
    const tRMax = isMaleChar ? 2.45 : 5.25;
    const towelTopShell = new THREE.Mesh(
      getCachedGeo('towelShell|' + torsoKey + '|' + tRMax.toFixed(2), function () {
        return buildGarmentTorsoShellGeometry(torsoScales, isMaleChar, isChild, {
          rMin: 0.05,
          rMax: tRMax,
          thickness: 0.013,
          neckCut: 'strapless',
          hemLip: true,
        });
      }),
      towelTerryMat
    );
    towelTopShell.castShadow = castCharShadow;
    towelWrapGroup.add(towelTopShell);
    const towelHemR = (isMaleChar ? 0.145 * highHipScale : 0.135 * ribcageScale) * (1.0 + (fatScale - 1.0) * 0.36);
    const towelFoldRing = new THREE.Mesh(
      getCachedGeo('towelFold|' + towelHemR.toFixed(3), function () { return new THREE.TorusGeometry(towelHemR, 0.015, 6, 22); }),
      towelTrimMat
    );
    towelFoldRing.rotation.x = Math.PI * 0.5;
    towelFoldRing.scale.set(1.03, 0.80, 1);
    towelFoldRing.position.set(0, isMaleChar ? 0.155 : 0.365, 0.004);
    towelWrapGroup.add(towelFoldRing);
    const towelSkirtH = isMaleChar ? 0.38 : 0.35;
    const towelSkirt = new THREE.Mesh(
      getCachedGeo('towelSkirt|' + highHipScale.toFixed(2) + '|' + hipScale.toFixed(2) + '|' + towelSkirtH.toFixed(2), function () {
        return buildPleatedSkirtGeometry(0.148 * highHipScale, 0.215 * hipScale, towelSkirtH, 0.13, 0, 0.09);
      }),
      towelTerryMat
    );
    towelSkirt.castShadow = castCharShadow;
    towelWrapGroup.add(towelSkirt);
    bodyGroup.add(towelWrapGroup);

    let inSwimwear = false;
    let inPajamas = false;
    let inTowelWrap = false;
    function applyDressMode() {
      const hideOuter = Boolean(inSwimwear || inPajamas || inTowelWrap);
      for (let i = 0; i < swimHideMeshes.length; i++) {
        if (swimHideMeshes[i]) swimHideMeshes[i].visible = !hideOuter;
      }
      if (backpackGroup) {
        backpackGroup.visible = Boolean(backpackPreferred && !hideOuter);
      }
      towelWrapGroup.visible = inTowelWrap;
      if (inTowelWrap) {
        torsoMesh.material = torsoBareSkinMat;
        for (let i = 0; i < swimLegMeshes.length; i++) {
          const lm = swimLegMeshes[i];
          lm.mesh.material = lm.skinSwimMat || legSkinMat;
        }
        for (let i = 0; i < swimArmMeshes.length; i++) {
          const am = swimArmMeshes[i];
          am.mesh.material = am.skinSwimMat || skinMat;
        }
        for (let i = 0; i < swimFootMeshes.length; i++) {
          const fm = swimFootMeshes[i];
          fm.mesh.geometry = fm.barefootGeo;
          fm.mesh.material = fm.skinSwimMat || skinMat;
          fm.mesh.scale.set(1, 1, 1);
          if (fm.toeGroup) fm.toeGroup.visible = true;
        }
      } else if (inSwimwear) {
        torsoMesh.material = swimFabricMat;
        for (let i = 0; i < swimLegMeshes.length; i++) {
          const lm = swimLegMeshes[i];
          lm.mesh.material = lm.skinSwimMat || legSkinMat;
        }
        for (let i = 0; i < swimArmMeshes.length; i++) {
          const am = swimArmMeshes[i];
          am.mesh.material = am.skinSwimMat || skinMat;
        }
        for (let i = 0; i < swimFootMeshes.length; i++) {
          const fm = swimFootMeshes[i];
          fm.mesh.geometry = fm.barefootGeo;
          fm.mesh.material = fm.skinSwimMat || skinMat;
          fm.mesh.scale.set(1, 1, 1);
          if (fm.toeGroup) fm.toeGroup.visible = true;
        }
      } else if (inPajamas) {
        torsoMesh.material = pajamaTopMat;
        for (let i = 0; i < swimLegMeshes.length; i++) {
          const lm = swimLegMeshes[i];
          lm.mesh.material = pajamaLegMat;
        }
        for (let i = 0; i < swimArmMeshes.length; i++) {
          const am = swimArmMeshes[i];
          am.mesh.material = pajamaTopMat;
        }
        for (let i = 0; i < swimFootMeshes.length; i++) {
          const fm = swimFootMeshes[i];
          fm.mesh.geometry = fm.barefootGeo;
          fm.mesh.material = pajamaSockMat;
          fm.mesh.scale.set(1.03, 1.03, 1.03);
          if (fm.toeGroup) fm.toeGroup.visible = false;
        }
      } else {
        torsoMesh.material = origTorsoMat;
        for (let i = 0; i < swimLegMeshes.length; i++) {
          const lm = swimLegMeshes[i];
          lm.mesh.material = lm.origMat;
        }
        for (let i = 0; i < swimArmMeshes.length; i++) {
          const am = swimArmMeshes[i];
          am.mesh.material = am.origMat;
        }
        for (let i = 0; i < swimFootMeshes.length; i++) {
          const fm = swimFootMeshes[i];
          fm.mesh.geometry = fm.origGeo;
          fm.mesh.material = fm.origMat;
          fm.mesh.scale.set(1, 1, 1);
          if (fm.toeGroup) fm.toeGroup.visible = fm.origToeVis;
        }
      }
    }

    function setSwimwear(enabled) {
      const next = Boolean(enabled);
      if (inSwimwear === next) return;
      inSwimwear = next;
      if (next) {
        inPajamas = false;
        inTowelWrap = false;
      }
      applyDressMode();
    }

    function setPajamas(enabled) {
      const next = Boolean(enabled);
      if (inPajamas === next) return;
      inPajamas = next;
      if (next) {
        inSwimwear = false;
        inTowelWrap = false;
      }
      applyDressMode();
    }

    function setTowelWrap(enabled) {
      const next = Boolean(enabled);
      if (inTowelWrap === next) return;
      inTowelWrap = next;
      if (next) {
        inSwimwear = false;
        inPajamas = false;
      }
      applyDressMode();
    }

    const actorApiRef = {
      root: root,
      rig: rig,
      leftLeg: leftLeg,
      rightLeg: rightLeg,
      leftKnee: leftKnee,
      rightKnee: rightKnee,
      leftArm: leftArm,
      rightArm: rightArm,
      leftElbow: leftElbow,
      rightElbow: rightElbow,
      leftHand: leftHand,
      rightHand: rightHand,
      leftFingers: leftFingers,
      rightFingers: rightFingers,
      bodyGroup: bodyGroup,
      headGroup: headGroup,
      leftLid: leftLid,
      rightLid: rightLid,
      browL: browL,
      browR: browR,
      browBaseRotZ: browTiltStyle,
      browBaseY: browBaseY,
      mouthMesh: mouthMesh,
      mouthTeeth: mouthTeeth,
      mouthBaseScaleX: lipWBase,
      mouthBaseOpen: baseSmileOpen,
      hairSwayMeshes: hairSwayMeshes,
      swimRipple: swimRipple,
      skirtMesh: skirtMesh,
      heldProps: heldProps,
      carryingFood: false,
      mealMode: 'meal',
      carriedItem: null,
      carriedProp: null,
      hasSecondBag: false,
      setMealAppearance: setMealAppearance,
      setMealProgress: setMealProgress,
      setShoppingBasketBrand: setShoppingBasketBrand,
      setShoppingCartBrand: setShoppingCartBrand,
      setShoppingBags: setShoppingBags,
      cartWheels: cartWheels,
      contactShadow: contactShadow,
      plumbob: plumbob,
      baseLeg: pelvisY,
      ageGroup: ageGroup,
      ageScale: ageScale,
      ageLook: bodyAge,
      walkStyle: lookInfo.walkStyle,
      postureTilt: (postureScale - 1.0) * 0.14,
      setSwimwear: setSwimwear,
      isInSwimwear: function () { return inSwimwear; },
      setPajamas: setPajamas,
      isInPajamas: function () { return inPajamas; },
      setTowelWrap: setTowelWrap,
      isInTowelWrap: function () { return inTowelWrap; },
      setBackpack: setBackpack,
      hasBackpack: function () { return backpackPreferred; },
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
    return actorApiRef;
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

  function buildHospitalWheelchairMesh(options) {
    const THREE = window.THREE;
    if (!THREE) return null;
    const opts = options || {};
    const accentHex = opts.accentHex || 0x1d4ed8;
    const root = new THREE.Group();
    root.name = opts.name || 'hospital-wheelchair';

    const chromeMat = getCachedStdMat('wcChromeMat', { color: 0xdbe2ea, roughness: 0.22, metalness: 0.85 });
    const slateMat = getCachedStdMat('wcSlateMat', { color: 0x1e293b, roughness: 0.55, metalness: 0.2 });
    const tireMat = getCachedStdMat('wcTireMat', { color: 0x111827, roughness: 0.78 });
    const padMat = getCachedStdMat('wcPadMat|' + accentHex, { color: accentHex, roughness: 0.62 });

    const shadow = new THREE.Mesh(
      getCachedGeo('wcShadowG', function () { return new THREE.CircleGeometry(0.56, 16); }),
      _sharedMatCache['wcShadowM'] || (_sharedMatCache['wcShadowM'] = markShared(
        new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.24, depthWrite: false })
      ))
    );
    shadow.rotation.x = -Math.PI * 0.5;
    shadow.position.y = 0.02;
    root.add(shadow);

    // Seat & ergonomic padded backrest (center height ~0.46m)
    const seatPad = new THREE.Mesh(
      getCachedGeo('wcSeatG', function () { return new THREE.BoxGeometry(0.48, 0.065, 0.44); }),
      padMat
    );
    seatPad.position.set(0, 0.45, 0.02);
    const backPad = new THREE.Mesh(
      getCachedGeo('wcBackG', function () { return new THREE.BoxGeometry(0.48, 0.46, 0.058); }),
      padMat
    );
    backPad.position.set(0, 0.72, -0.20);
    backPad.rotation.x = -0.10;
    root.add(seatPad, backPad);

    // Tubular frame rails, armrests, rear push handles, footrests
    const sideRailGeo = getCachedGeo('wcSideRailG', function () { return new THREE.CylinderGeometry(0.015, 0.015, 0.48, 8); });
    const postGeo = getCachedGeo('wcPostG', function () { return new THREE.CylinderGeometry(0.015, 0.015, 0.68, 8); });
    const pushStemGeo = getCachedGeo('wcPushStemG', function () { return new THREE.CylinderGeometry(0.014, 0.014, 0.22, 8); });
    const gripGeo = getCachedGeo('wcGripG', function () { return new THREE.CylinderGeometry(0.019, 0.019, 0.13, 8); });
    const armPadGeo = getCachedGeo('wcArmPadG', function () { return new THREE.BoxGeometry(0.048, 0.032, 0.34); });
    const footPlateGeo = getCachedGeo('wcFootPlateG', function () { return new THREE.BoxGeometry(0.16, 0.018, 0.16); });

    const rearWheels = [];
    const frontWheels = [];
    [-1, 1].forEach(function (side) {
      const sx = side * 0.265;
      const underBar = new THREE.Mesh(sideRailGeo, chromeMat);
      underBar.rotation.x = Math.PI * 0.5;
      underBar.position.set(sx, 0.40, 0.02);
      const vPost = new THREE.Mesh(postGeo, chromeMat);
      vPost.position.set(sx, 0.58, -0.20);
      const pushStem = new THREE.Mesh(pushStemGeo, chromeMat);
      pushStem.rotation.x = -Math.PI * 0.42;
      pushStem.position.set(sx, 0.94, -0.28);
      const grip = new THREE.Mesh(gripGeo, slateMat);
      grip.rotation.x = Math.PI * 0.48;
      grip.position.set(sx, 0.96, -0.38);
      const armPad = new THREE.Mesh(armPadGeo, slateMat);
      armPad.position.set(sx, 0.66, 0.01);
      const armPost = new THREE.Mesh(
        getCachedGeo('wcArmPostG', function () { return new THREE.CylinderGeometry(0.012, 0.012, 0.24, 6); }),
        chromeMat
      );
      armPost.position.set(sx, 0.53, 0.16);
      const footLeg = new THREE.Mesh(
        getCachedGeo('wcFootLegG', function () { return new THREE.CylinderGeometry(0.013, 0.013, 0.34, 6); }),
        chromeMat
      );
      footLeg.rotation.x = 0.25;
      footLeg.position.set(side * 0.17, 0.26, 0.29);
      const footPlate = new THREE.Mesh(footPlateGeo, slateMat);
      footPlate.position.set(side * 0.12, 0.11, 0.36);
      root.add(underBar, vPost, pushStem, grip, armPad, armPost, footLeg, footPlate);

      // Rear large spoked wheel + handrim
      const rWheel = new THREE.Group();
      rWheel.position.set(side * 0.315, 0.295, -0.10);
      const tire = new THREE.Mesh(
        getCachedGeo('wcRearTireG', function () { return new THREE.TorusGeometry(0.28, 0.024, 8, 22); }),
        tireMat
      );
      tire.rotation.y = Math.PI * 0.5;
      const rim = new THREE.Mesh(
        getCachedGeo('wcHandRimG', function () { return new THREE.TorusGeometry(0.235, 0.010, 6, 20); }),
        chromeMat
      );
      rim.rotation.y = Math.PI * 0.5;
      rim.position.x = side * 0.026;
      const hub = new THREE.Mesh(
        getCachedGeo('wcHubG', function () { return new THREE.CylinderGeometry(0.032, 0.032, 0.055, 10); }),
        chromeMat
      );
      hub.rotation.z = Math.PI * 0.5;
      rWheel.add(tire, rim, hub);
      for (let sp = 0; sp < 4; sp++) {
        const spoke = new THREE.Mesh(
          getCachedGeo('wcSpokeG', function () { return new THREE.CylinderGeometry(0.005, 0.005, 0.52, 5); }),
          chromeMat
        );
        spoke.rotation.x = (sp / 4) * Math.PI;
        rWheel.add(spoke);
      }
      root.add(rWheel);
      rearWheels.push(rWheel);

      // Front swiveling caster wheel
      const fWheel = new THREE.Group();
      fWheel.position.set(side * 0.245, 0.10, 0.24);
      const cTire = new THREE.Mesh(
        getCachedGeo('wcFrontTireG', function () { return new THREE.TorusGeometry(0.088, 0.018, 6, 14); }),
        tireMat
      );
      cTire.rotation.y = Math.PI * 0.5;
      const cHub = new THREE.Mesh(
        getCachedGeo('wcFrontHubG', function () { return new THREE.CylinderGeometry(0.022, 0.022, 0.04, 8); }),
        chromeMat
      );
      cHub.rotation.z = Math.PI * 0.5;
      fWheel.add(cTire, cHub);
      root.add(fWheel);
      frontWheels.push(fWheel);
    });

    // Under-seat cross-brace X
    const braceA = new THREE.Mesh(
      getCachedGeo('wcBraceG', function () { return new THREE.CylinderGeometry(0.012, 0.012, 0.58, 6); }),
      chromeMat
    );
    braceA.rotation.z = 0.85;
    braceA.position.set(0, 0.28, 0.02);
    const braceB = new THREE.Mesh(
      getCachedGeo('wcBraceG', function () { return new THREE.CylinderGeometry(0.012, 0.012, 0.58, 6); }),
      chromeMat
    );
    braceB.rotation.z = -0.85;
    braceB.position.set(0, 0.28, 0.02);
    root.add(braceA, braceB);

    return {
      root: root,
      group: root,
      rearWheels: rearWheels,
      frontWheels: frontWheels,
      seatY: 0.46,
      pushDist: 0.66,
    };
  }

  function createPlayerController(scene, worldApi, character, initialWorldState) {
    const THREE = window.THREE;
    if (!THREE) return null;

    let actor = buildRoyalCharacterMesh(character, {
      name: 'player-princess',
      showPlumbob: true,
    });
    let controllerApi = null;
    let currentUniformTrack = null;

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
    let animSpeed = 0;
    let lastManualInputMs = performance.now();
    const autonomySteer = { active: false, x: 0, z: 0, avoidSide: 1, avoidAngle: 0, avoidTimer: 0 };

    function markManualInput() {
      lastManualInputMs = performance.now();
      autonomySteer.active = false;
      autonomySteer.avoidAngle = 0;
      autonomySteer.avoidTimer = 0;
    }
    function getIdleDurationSec() {
      return Math.max(0, (performance.now() - lastManualInputMs) * 0.001);
    }
    function setAutonomySteer(wx, wz, active) {
      autonomySteer.active = Boolean(active);
      autonomySteer.x = Number(wx) || 0;
      autonomySteer.z = Number(wz) || 0;
      if (!active) {
        autonomySteer.avoidAngle = 0;
        autonomySteer.avoidTimer = 0;
      }
    }

    function onKeyDown(ev) {
      const tag = ev && ev.target && ev.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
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
      if (enabled && typeof actor.setPajamas === 'function') actor.setPajamas(false);
      const want = Boolean(inWater || swimwearPreferred);
      if (typeof actor.setSwimwear === 'function') actor.setSwimwear(want);
      return want;
    }

    function setPajamasPreferred(enabled) {
      const want = Boolean(enabled);
      if (want) swimwearPreferred = false;
      if (typeof actor.setPajamas === 'function') actor.setPajamas(want);
      return want;
    }

    function setTowelWrapPreferred(enabled) {
      const want = Boolean(enabled);
      if (want) swimwearPreferred = false;
      if (typeof actor.setTowelWrap === 'function') actor.setTowelWrap(want);
      return want;
    }

    function setMealProgress(progress, modeOverride) {
      if (typeof actor.setMealProgress === 'function') actor.setMealProgress(progress, modeOverride);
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
          act.leftLid.scale.set(1.18, 0.96, 0.72);
          act.rightLid.scale.set(1.18, 0.96, 0.72);
        } else {
          const cycle = (t * 0.28 + (act.root.id || 0) * 0.37) % 1;
          const blink = cycle > 0.945 ? Math.sin(((cycle - 0.945) / 0.055) * Math.PI) : 0;
          const openBlink = blink > 0.06;
          act.leftLid.visible = openBlink;
          act.rightLid.visible = openBlink;
          if (openBlink) {
            const sy = 0.16 + blink * 0.80;
            act.leftLid.scale.set(1.15, sy, 0.68);
            act.rightLid.scale.set(1.15, sy, 0.68);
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

    function setCarryingFood(foodSpec) {
      const next = foodSpec && typeof foodSpec === 'object' ? Object.assign({}, foodSpec) : null;
      actor.carryingFood = Boolean(next);
      actor.mealMode = next && next.mode ? next.mode : 'meal';
      if (next && typeof actor.setMealAppearance === 'function') {
        actor.setMealAppearance(next);
      }
      if (window.CrownGame) {
        window.CrownGame.carriedFood = next;
      }
    }

    function getCarryingFood() {
      return (window.CrownGame && window.CrownGame.carriedFood) || null;
    }

    function setCarriedItem(itemSpec) {
      const next = itemSpec && typeof itemSpec === 'object' ? Object.assign({}, itemSpec) : (typeof itemSpec === 'string' ? { prop: itemSpec, label: itemSpec } : null);
      actor.carriedItem = next && next.prop ? next.prop : null;
      if (window.CrownGame) {
        window.CrownGame.carriedItem = next;
      }
    }

    function getCarriedItem() {
      return (window.CrownGame && window.CrownGame.carriedItem) || null;
    }

    const WORK_UNIFORM_SPECS = {
      monarch: { role: 'royal', dressHex: '#4f122a', trimHex: '#f3cd69', outfitId: 'royal-court-baroque' },
      physician: { role: 'doctor', dressHex: '#f4f8fc', trimHex: '#1b6d8a', outfitId: 'equestrian-tailored' },
      surgeon: { role: 'surgeon', dressHex: '#f6fafc', trimHex: '#52c4a8', outfitId: 'equestrian-tailored' },
      nurse: { role: 'nurse', dressHex: '#cfe8f6', trimHex: '#1c5d78', outfitId: 'equestrian-tailored' },
      researcher: { role: 'doctor', dressHex: '#f4f8fc', trimHex: '#2f7d58', outfitId: 'equestrian-tailored' },
      paramedic: { role: 'er_doctor', dressHex: '#a6202e', trimHex: '#ffd452', outfitId: 'equestrian-tailored' },
      pharmacist: { role: 'doctor', dressHex: '#eef8f3', trimHex: '#236b4b', outfitId: 'equestrian-tailored' },
      patron: { role: 'doctor', dressHex: '#faf7f0', trimHex: '#d4af55', outfitId: 'equestrian-tailored' },
      police: { role: 'chauffeur', dressHex: '#102242', trimHex: '#facc15', outfitId: 'equestrian-tailored' },
      magistrate: { role: 'royal', dressHex: '#231618', trimHex: '#d4af55', outfitId: 'equestrian-tailored' },
      royal_ball: { role: 'royal', dressHex: '#f6efe4', trimHex: '#d4af55', outfitId: 'versailles-ivory-gown', maleOutfitId: 'tailored-double-suit', maleDressHex: '#181828', maleTrimHex: '#d4af55' },
    };

    function setWorkUniform(trackId) {
      const nextTrack = trackId && WORK_UNIFORM_SPECS[trackId] ? trackId : null;
      if (nextTrack === currentUniformTrack) return false;
      const spec = nextTrack ? WORK_UNIFORM_SPECS[nextTrack] : null;
      const prevPos = actor.root.position.clone();
      const prevYaw = actor.root.rotation.y;
      const prevFood = getCarryingFood();
      const prevItem = getCarriedItem();
      const wasSwim = typeof actor.isInSwimwear === 'function' ? actor.isInSwimwear() : false;
      const playerGender = (character && character.look && character.look.gender) || 'female';
      const chosenSpecOutfit = spec && playerGender === 'male' && spec.maleOutfitId ? spec.maleOutfitId : (spec ? spec.outfitId : null);
      const chosenSpecDress = spec && playerGender === 'male' && spec.maleDressHex ? spec.maleDressHex : (spec ? spec.dressHex : undefined);
      const chosenSpecTrim = spec && playerGender === 'male' && spec.maleTrimHex ? spec.maleTrimHex : (spec ? spec.trimHex : undefined);

      const charSpec = spec
        ? Object.assign({}, character, {
            wardrobe: Object.assign({}, (character && character.wardrobe) || {}, { outfitId: chosenSpecOutfit }),
          })
        : character;
      const buildOpts = spec
        ? {
            name: 'player-princess',
            showPlumbob: true,
            role: spec.role,
            dressHex: chosenSpecDress,
            trimHex: chosenSpecTrim,
            gender: playerGender,
            preserveAppearance: true,
          }
        : {
            name: 'player-princess',
            showPlumbob: true,
          };

      const nextActor = buildRoyalCharacterMesh(charSpec, buildOpts);
      if (!nextActor) return false;

      scene.remove(actor.root);
      if (typeof actor.dispose === 'function') actor.dispose();
      actor = nextActor;
      if (controllerApi) controllerApi.actor = actor;

      actor.root.position.copy(prevPos);
      actor.root.rotation.y = prevYaw;
      scene.add(actor.root);

      if (prevFood) setCarryingFood(prevFood);
      if (prevItem) setCarriedItem(prevItem);
      if (window.CrownShopping && typeof window.CrownShopping.syncPlayerProps === 'function') {
        window.CrownShopping.syncPlayerProps();
      }
      if (wasSwim && typeof actor.setSwimwear === 'function') actor.setSwimwear(true);
      currentUniformTrack = nextTrack;
      return true;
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

    function setCarHeadlights(carDef, on) {
      const target = carDef || (transport && transport.kind === 'car' ? transport.entity : null);
      if (!target || !target.group || !target.group.userData) return false;
      const ud = target.group.userData;
      ud.headlightsOn = Boolean(on);
      if (ud.headlightBeams) ud.headlightBeams.visible = ud.headlightsOn;
      if (ud.headMat && ud.headMat.color) ud.headMat.color.setHex(ud.headlightsOn ? 0xfff8dc : 0xe6dec8);
      if (transport && transport.kind === 'car' && transport.entity && transport.entity.id === target.id) {
        transport.headlightsOn = ud.headlightsOn;
        notifyTransport();
      }
      return ud.headlightsOn;
    }

    function toggleCarHeadlights(carDef) {
      const target = carDef || (transport && transport.kind === 'car' ? transport.entity : null);
      if (!target || !target.group || !target.group.userData) return false;
      return setCarHeadlights(target, !target.group.userData.headlightsOn);
    }

    function parkCarInBay(bay) {
      if (!transport || transport.kind !== 'car' || !transport.entity || !transport.entity.group || !bay) return false;
      const car = transport.entity;
      const grp = car.group;
      grp.position.set(bay.x, 0.02, bay.z);
      grp.rotation.y = typeof bay.yaw === 'number' ? bay.yaw : grp.rotation.y;
      car.x = bay.x;
      car.z = bay.z;
      car.yaw = grp.rotation.y;
      if (car.spot) {
        car.spot.x = bay.x;
        car.spot.z = bay.z;
      }
      transport.speed = 0;
      transport.steer = 0;
      if (transport.chauffeurRoute) transport.chauffeurRoute.active = false;
      const cd = grp.userData && grp.userData.carDoors;
      if (cd) cd.doorBurstTimer = 1.4;
      notifyTransport();
      return true;
    }

    function enterBoat(boatDef, boatOpts) {
      if (!boatDef || !boatDef.group) return;
      if (currentActivity) clearActivityPose(false);
      const sameBoat = Boolean(transport && transport.kind === 'boat' && transport.entity && transport.entity.id === boatDef.id);
      const keepPassengers = boatOpts && Array.isArray(boatOpts.passengers)
        ? boatOpts.passengers.slice()
        : (sameBoat && Array.isArray(transport.passengers) ? transport.passengers.slice() : []);
      const keepCaptain = (boatOpts && boatOpts.captain !== undefined)
        ? boatOpts.captain
        : (sameBoat ? transport.captain : null);
      const keepRoute = (boatOpts && boatOpts.captainRoute !== undefined)
        ? boatOpts.captainRoute
        : (sameBoat ? transport.captainRoute : null);
      if (transport) exitTransport({ switchingToKind: 'boat', switchingToId: boatDef.id });
      const isPassOnly = Boolean(boatOpts && boatOpts.passengerOnly);
      transport = {
        kind: 'boat',
        entity: boatDef,
        speed: 0,
        steer: 0,
        rowPhase: 0,
        reverseGear: false,
        passengers: keepPassengers,
        captain: keepCaptain || null,
        captainRoute: keepRoute || null,
        passengerOnly: isPassOnly,
        passengerSeatKey: (boatOpts && boatOpts.passengerSeatKey) || (boatDef.isYacht ? 'sunbedR' : 'stern'),
        passengerPose: (boatOpts && boatOpts.passengerPose) || 'sofa',
        passengerMealMode: (boatOpts && boatOpts.passengerMealMode) || 'drink',
      };
      inWater = false;
      swimMode = 'swim';
      speedMag = 0;
      syncSwimwearState(boatDef.group.position, false);
      notifyTransport({ action: 'enter', kind: 'boat', entity: boatDef, sameEntity: sameBoat });
    }

    function setBoatPassengerSeat(boatDef, seatKey, poseName, optMealMode) {
      const targetBoat = boatDef || (transport && transport.kind === 'boat' ? transport.entity : null);
      if (!targetBoat || !targetBoat.group) return false;
      if (!transport || transport.kind !== 'boat' || transport.entity.id !== targetBoat.id) {
        enterBoat(targetBoat, {
          passengerOnly: true,
          passengerSeatKey: seatKey || (targetBoat.isYacht ? 'sunbedR' : 'stern'),
          passengerPose: poseName || 'sofa',
          passengerMealMode: optMealMode || 'drink',
        });
        return true;
      }
      transport.passengerOnly = true;
      if (seatKey) transport.passengerSeatKey = seatKey;
      if (poseName) transport.passengerPose = poseName;
      if (optMealMode) transport.passengerMealMode = optMealMode;
      notifyTransport();
      return true;
    }

    function setYachtCaptainCruise(boatDef, captainNpc, waypoints, destTitle, onArrive) {
      if (!boatDef || !boatDef.group) return false;
      const sameBoat = Boolean(transport && transport.kind === 'boat' && transport.entity && transport.entity.id === boatDef.id);
      const existingPass = sameBoat && Array.isArray(transport.passengers)
        ? transport.passengers.filter(function (p) { return p && (!captainNpc || p.id !== captainNpc.id); })
        : [];
      const curSeat = sameBoat && transport.passengerOnly && transport.passengerSeatKey
        ? transport.passengerSeatKey
        : (boatDef.isYacht ? 'sunbedR' : 'stern');
      const curPose = sameBoat && transport.passengerOnly && transport.passengerPose
        ? transport.passengerPose
        : 'sofa';
      enterBoat(boatDef, {
        passengers: existingPass,
        captain: captainNpc || null,
        passengerOnly: true,
        passengerSeatKey: curSeat,
        passengerPose: curPose,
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
      transport.passengerOnly = false;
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

    function enterJet(jetDef, jetOpts) {
      if (!jetDef || !jetDef.group) return;
      if (currentActivity) clearActivityPose(false);
      const sameJet = Boolean(transport && transport.kind === 'jet' && transport.entity && transport.entity.id === jetDef.id);
      const keepPass = jetOpts && Array.isArray(jetOpts.passengers)
        ? jetOpts.passengers.slice()
        : (sameJet && Array.isArray(transport.passengers) ? transport.passengers.slice() : []);
      const keepCap = (jetOpts && jetOpts.captain !== undefined)
        ? jetOpts.captain
        : (sameJet ? transport.captain : null);
      const keepRoute = (jetOpts && jetOpts.captainRoute !== undefined)
        ? jetOpts.captainRoute
        : (sameJet ? transport.captainRoute : null);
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
        passengers: keepPass,
        captain: keepCap || null,
        captainRoute: keepRoute || null,
        passengerOnly: Boolean(jetOpts && jetOpts.passengerOnly),
        passengerSeatKey: (jetOpts && jetOpts.passengerSeatKey) || 'vip1',
        passengerPose: (jetOpts && jetOpts.passengerPose) || 'sofa',
        passengerMealMode: (jetOpts && jetOpts.passengerMealMode) || 'drink',
      };
      inWater = false;
      speedMag = 0;
      if (actor.contactShadow) actor.contactShadow.visible = false;
      notifyTransport({ action: 'enter', transport: transport });
    }

    function setJetPassengerSeat(jetDef, seatKey, poseName, optMealMode) {
      if (!jetDef || !jetDef.group) return false;
      if (!transport || transport.kind !== 'jet' || transport.entity.id !== jetDef.id) {
        enterJet(jetDef, {
          passengerOnly: true,
          passengerSeatKey: seatKey || 'vip1',
          passengerPose: poseName || 'sofa',
          passengerMealMode: optMealMode || 'drink',
        });
        return true;
      }
      transport.passengerOnly = true;
      transport.verticalHold = 0;
      if (seatKey) transport.passengerSeatKey = seatKey;
      if (poseName) transport.passengerPose = poseName;
      if (optMealMode) transport.passengerMealMode = optMealMode;
      notifyTransport();
      return true;
    }

    function setJetVertical(dir) {
      if (!transport || transport.kind !== 'jet') return 0;
      if (transport.passengerOnly || (transport.captainRoute && transport.captainRoute.active)) {
        return 0;
      }
      transport.verticalHold = dir > 0 ? 1 : (dir < 0 ? -1 : 0);
      notifyTransport();
      return transport.verticalHold;
    }

    function setJetCaptainFlight(jetDef, captainActor, waypoints, destTitle, onArrive) {
      if (!jetDef || !jetDef.group) return;
      const sameJet = Boolean(transport && transport.kind === 'jet' && transport.entity === jetDef);
      if (!sameJet) {
        enterJet(jetDef, {
          passengerOnly: true,
          passengerSeatKey: 'vip1',
          passengerPose: 'sofa',
        });
      }
      transport.passengerOnly = true;
      if (!transport.passengerSeatKey) transport.passengerSeatKey = 'vip1';
      if (!transport.passengerPose) transport.passengerPose = 'sofa';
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
      transport.passengerOnly = false;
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

    function enterWheelchair(wcDef, wcOpts) {
      if (!wcDef || !wcDef.group) return false;
      if (currentActivity) clearActivityPose(false);
      if (transport) exitTransport({ switchingToKind: 'wheelchair', switchingToId: wcDef.id });
      const opts = wcOpts || {};
      const mode = opts.mode === 'push' ? 'push' : 'self';
      transport = {
        kind: 'wheelchair',
        entity: wcDef,
        mode: mode,
        occupantNpc: opts.occupantNpc || wcDef.occupantNpc || null,
        speed: 0,
        wheelAngle: 0,
        pushPhase: 0,
        onExit: opts.onExit || null,
      };
      inWater = false;
      speedMag = 0;
      notifyTransport({ action: 'enter', kind: 'wheelchair', entity: wcDef, mode: mode });
      return true;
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
      const wasPassengerOnly = Boolean(transport.passengerOnly);
      const oldPassengers = Array.isArray(transport.passengers) ? transport.passengers.slice() : [];
      const oldChauffeur = transport.chauffeur || null;
      const oldCaptain = transport.captain || null;
      const oldOccNpc = transport.occupantNpc || null;
      const oldMode = transport.mode || null;
      const oldOnExit = transport.onExit || null;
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
          ent && ent.isYacht && !(exitOpts && exitOpts.forceShore) && (
            (exitOpts && exitOpts.ontoDeck) ||
            wasPassengerOnly ||
            Math.hypot(grpPos.x - 24.5, grpPos.z - 76.0) > 14.0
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
        if (wasPassengerOnly && grpPos.y < 0.8 && !(exitOpts && exitOpts.forceShore)) {
          const jCosStand = Math.cos(homeYaw);
          const jSinStand = Math.sin(homeYaw);
          actor.root.position.set(homeX + 0.0 * jCosStand + 2.2 * jSinStand, homeY + 1.05, homeZ - 0.0 * jSinStand + 2.2 * jCosStand);
          actor.root.rotation.set(0, homeYaw, 0);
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
      if (wasKind === 'wheelchair') {
        const wGrp = ent && ent.group ? ent.group : null;
        const wYaw = wGrp ? wGrp.rotation.y : actor.root.rotation.y;
        const wx = wGrp ? wGrp.position.x : actor.root.position.x;
        const wz = wGrp ? wGrp.position.z : actor.root.position.z;
        const wy = wGrp ? wGrp.position.y : actor.root.position.y;
        const sideW = oldMode === 'push' ? -0.95 : -0.92;
        const rawWx = wx + Math.cos(wYaw) * sideW;
        const rawWz = wz - Math.sin(wYaw) * sideW;
        const safeW = worldApi.resolveCollision ? worldApi.resolveCollision(rawWx, rawWz, 0.34, wy) : { x: rawWx, z: rawWz };
        actor.root.position.set(safeW.x, worldApi.groundHeightAt(safeW.x, safeW.z, wy), safeW.z);
        actor.root.rotation.y = wYaw;
        if (actor.contactShadow) actor.contactShadow.visible = true;
        if (typeof oldOnExit === 'function') oldOnExit({ entity: ent, occupantNpc: oldOccNpc, mode: oldMode });
        notifyTransport({ action: 'exit', wasKind: wasKind, entity: ent, mode: oldMode, switchingToKind: exitOpts && exitOpts.switchingToKind });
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

          transport.steer += (THREE.MathUtils.clamp(angDiff, -0.78, 0.78) - transport.steer) * (1 - Math.exp(-12 * dt));
          grp.rotation.y += angDiff * (1 - Math.exp(-7.2 * dt));
          const targetSpd = maxCarSpeed * clamped * Math.max(0.28, Math.cos(Math.min(1.25, Math.abs(angDiff))));
          transport.speed += (targetSpd - transport.speed) * (1 - Math.exp(-6.8 * dt));
        } else {
          transport.steer += (0 - transport.steer) * (1 - Math.exp(-8 * dt));
          transport.speed += (0 - transport.speed) * (1 - Math.exp(-7 * dt));
        }

        const fwdX = Math.sin(grp.rotation.y);
        const fwdZ = Math.cos(grp.rotation.y);
        const curX = grp.position.x;
        const curZ = grp.position.z;
        const nextX = THREE.MathUtils.clamp(curX + fwdX * transport.speed * dt, -298.5, 304.0);
        const nextZ = THREE.MathUtils.clamp(curZ + fwdZ * transport.speed * dt, -178.0, 50.2);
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
        const nextX = THREE.MathUtils.clamp(grp.position.x + fwdX * transport.speed * dt, -298.5, 304.0);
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
        } else if (transport.passengerOnly) {
          transport.steer += (0 - transport.steer) * (1 - Math.exp(-6.5 * dt));
          transport.speed += (0 - transport.speed) * (1 - Math.exp(-3.4 * dt));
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
        const isBoatPass = Boolean(transport.passengerOnly || captainOnBridge);
        const boatSeatKey = isBoatPass ? (transport.passengerSeatKey || (isYacht ? 'sunbedR' : 'stern')) : 'helm';
        const sp = isBoatPass && seatsMap[boatSeatKey]
          ? seatsMap[boatSeatKey]
          : (captainOnBridge && seatsMap.sunbedR ? seatsMap.sunbedR : (seatsMap.helm || ud.seatPos || { x: 0, y: 0.44, z: -0.06 }));
        const cosRot = Math.cos(grp.rotation.y);
        const sinRot = Math.sin(grp.rotation.y);
        const isBoatBed = isBoatPass && (transport.passengerPose === 'sleep' || transport.passengerPose === 'nap');
        actor.root.position.set(
          grp.position.x + sp.x * cosRot + sp.z * sinRot,
          grp.position.y + sp.y - (isBoatBed ? 0.0 : 0.16),
          grp.position.z - sp.x * sinRot + sp.z * cosRot
        );
        actor.root.rotation.y = grp.rotation.y + (sp.yawOffset || 0);
        speedMag = Math.abs(transport.speed);

        if (window.CrownAnim) {
          const playerBoatPose = isBoatPass ? (transport.passengerPose || 'sofa') : (isYacht ? 'drive' : 'row_boat');
          window.CrownAnim.applyPose(actor, playerBoatPose, dt, tNow, {
            steer: transport.steer,
            rowPhase: transport.rowPhase,
            rowing: !isBoatPass && (Math.abs(transport.speed) > 0.25 || len > 0.1),
            mealMode: transport.passengerMealMode || 'drink',
            rigOffsetY: isBoatBed ? -0.015 : (boatSeatKey.indexOf('bar') === 0 ? -baseLeg * 0.40 : -baseLeg * 0.56),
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
        } else if (transport.passengerOnly) {
          transport.steer += (0 - transport.steer) * (1 - Math.exp(-6 * dt));
          transport.speed += (0 - transport.speed) * (1 - Math.exp(-3.5 * dt));
          transport.vSpeed += (0 - transport.vSpeed) * (1 - Math.exp(-5 * dt));
          transport.pitch += (0 - transport.pitch) * (1 - Math.exp(-5 * dt));
          transport.roll += (0 - transport.roll) * (1 - Math.exp(-5 * dt));
          if (grp.position.y > 0.15) {
            grp.position.y = Math.max(0.04, grp.position.y - 4.0 * dt);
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
        const isJetCabin = Boolean(transport.passengerOnly || capFlying);
        const jetSeatKey = isJetCabin ? (transport.passengerSeatKey || 'vip1') : 'cockpit';
        const sp = isJetCabin
          ? (seatsMap[jetSeatKey] || seatsMap.vip1 || { x: -0.82, y: 1.14, z: 3.12, yawOffset: Math.PI })
          : (seatsMap.cockpit || { x: -0.44, y: 1.06, z: 5.95, yawOffset: 0 });
        const cosRot = Math.cos(grp.rotation.y);
        const sinRot = Math.sin(grp.rotation.y);
        const jetPose = isJetCabin ? (transport.passengerPose || 'sofa') : 'drive';
        const isJetBedLay = isJetCabin && (jetPose === 'sleep' || jetPose === 'nap');
        const isJetBedSit = isJetCabin && (jetPose === 'eat_in_bed' || jetPose === 'phone_bed' || jetPose === 'daydream');
        const seatLocalY = isJetBedLay ? 1.45 : (isJetBedSit ? 1.46 : (sp.y - 0.14));
        const seatLocalZ = (jetSeatKey === 'vip12' || jetSeatKey === 'vip13') && isJetBedLay ? -3.88 : sp.z;
        const seatYawOff = (jetSeatKey === 'vip12' || jetSeatKey === 'vip13') ? 0 : (sp.yawOffset || 0);
        actor.root.position.set(
          grp.position.x + sp.x * cosRot + seatLocalZ * sinRot,
          grp.position.y + seatLocalY,
          grp.position.z - sp.x * sinRot + seatLocalZ * cosRot
        );
        actor.root.rotation.y = grp.rotation.y + seatYawOff;
        speedMag = Math.abs(transport.speed);
        if (window.CrownAnim) {
          _drivePoseOpts.steer = transport.steer;
          _drivePoseOpts.mealMode = transport.passengerMealMode || 'drink';
          _drivePoseOpts.rigOffsetY = isJetBedLay ? -0.015 : (isJetBedSit ? 0.044 : -baseLeg * 0.60);
          window.CrownAnim.applyPose(actor, jetPose, dt, tNow, _drivePoseOpts);
        }
        updateLivingSkin(actor, tNow, window.CrownGame && window.CrownGame.needs, false, speedMag);
      } else if (transport && transport.kind === 'wheelchair' && transport.entity && transport.entity.group) {
        const wc = transport.entity;
        const grp = wc.group;
        const isPush = transport.mode === 'push';
        const maxWcSpeed = isPush ? ((keys.ShiftLeft || keys.ShiftRight || len > 0.88) ? 4.4 : 3.2) : ((keys.ShiftLeft || keys.ShiftRight || len > 0.88) ? 4.2 : 2.9);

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
          grp.rotation.y += angDiff * (1 - Math.exp(-8.5 * dt));
          const targetSpd = maxWcSpeed * clamped * Math.max(0.25, Math.cos(Math.min(1.25, Math.abs(angDiff))));
          transport.speed += (targetSpd - transport.speed) * (1 - Math.exp(-10 * dt));
        } else {
          transport.speed += (0 - transport.speed) * (1 - Math.exp(-10 * dt));
        }

        const fwdX = Math.sin(grp.rotation.y);
        const fwdZ = Math.cos(grp.rotation.y);
        const nextX = grp.position.x + fwdX * transport.speed * dt;
        const nextZ = grp.position.z + fwdZ * transport.speed * dt;
        const resolved = worldApi.resolveCollision
          ? worldApi.resolveCollision(nextX, nextZ, 0.42, grp.position.y, { prevX: grp.position.x, prevZ: grp.position.z, ignoreEntityId: wc.id })
          : { x: nextX, z: nextZ };
        const wcY = worldApi.groundHeightAt(resolved.x, resolved.z, grp.position.y);
        grp.position.set(resolved.x, wcY, resolved.z);
        wc.x = resolved.x;
        wc.z = resolved.z;
        wc.y = wcY;
        wc.yaw = grp.rotation.y;
        if (wc.spot) {
          wc.spot.x = resolved.x;
          wc.spot.y = wcY;
          wc.spot.z = resolved.z;
        }

        const wheelStep = transport.speed * dt * 3.4;
        transport.wheelAngle += wheelStep;
        transport.pushPhase += dt * (transport.speed * 2.25);
        if (Array.isArray(wc.rearWheels)) {
          for (let rw = 0; rw < wc.rearWheels.length; rw++) wc.rearWheels[rw].rotation.x = transport.wheelAngle;
        }
        if (Array.isArray(wc.frontWheels)) {
          for (let fw = 0; fw < wc.frontWheels.length; fw++) wc.frontWheels[fw].rotation.x = wheelStep ? transport.wheelAngle * 2.6 : wc.frontWheels[fw].rotation.x;
        }

        const sinRot = Math.sin(grp.rotation.y);
        const cosRot = Math.cos(grp.rotation.y);
        if (isPush) {
          const pushDist = typeof wc.pushDist === 'number' ? wc.pushDist : 0.66;
          actor.root.position.set(resolved.x - sinRot * pushDist, wcY, resolved.z - cosRot * pushDist);
          actor.root.rotation.y = grp.rotation.y;
          speedMag = transport.speed;
          if (window.CrownAnim) {
            window.CrownAnim.applyPose(actor, 'wheelchair_push', dt, tNow, {
              pushPhase: transport.pushPhase,
              moveWeight: Math.min(1, transport.speed / 2.2),
            });
          }
          if (transport.occupantNpc && transport.occupantNpc.mesh && transport.occupantNpc.mesh.root) {
            const occRoot = transport.occupantNpc.mesh.root;
            const occLeg = transport.occupantNpc.mesh.baseLeg || 0.94;
            occRoot.position.set(resolved.x + sinRot * 0.03, wcY + 0.04, resolved.z + cosRot * 0.03);
            occRoot.rotation.y = grp.rotation.y;
            if (window.CrownAnim) {
              window.CrownAnim.applyPose(transport.occupantNpc.mesh, 'wheelchair_sit', dt, tNow, {
                rigOffsetY: -occLeg * 0.56,
                wheelMoveWeight: 0,
              });
            }
          }
        } else {
          actor.root.position.set(resolved.x + sinRot * 0.03, wcY + 0.04, resolved.z + cosRot * 0.03);
          actor.root.rotation.y = grp.rotation.y;
          speedMag = transport.speed;
          const cfWc = window.CrownGame ? window.CrownGame.carriedFood : null;
          if (Boolean(cfWc) !== Boolean(actor.carryingFood) || (cfWc && cfWc.mode && cfWc.mode !== actor.mealMode)) {
            setCarryingFood(cfWc);
          }
          const ciWc = window.CrownGame ? window.CrownGame.carriedItem : null;
          const nextItemWc = ciWc && ciWc.prop ? ciWc.prop : null;
          if (nextItemWc !== actor.carriedItem) {
            actor.carriedItem = nextItemWc;
          }
          if (window.CrownAnim) {
            window.CrownAnim.applyPose(actor, 'wheelchair_sit', dt, tNow, {
              rigOffsetY: -baseLeg * 0.56,
              wheelPhase: transport.wheelAngle,
              wheelMoveWeight: Math.min(1, transport.speed / 2.0),
            });
          }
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
        const posMoved = len > 0.08;
        const isSprinting = Boolean(keys.ShiftLeft || keys.ShiftRight || len > 0.88);
        const maxSpeed = inWater ? (swimMode === 'dive' ? 4.2 : swimStyle === 'butterfly' ? 4.0 : 3.6) : isSprinting ? 7.6 : 4.8;

        if (autonomySteer.avoidTimer > 0) {
          autonomySteer.avoidTimer = Math.max(0, autonomySteer.avoidTimer - dt);
        }

        if (posMoved) {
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

          const prevX = actor.root.position.x;
          const prevZ = actor.root.position.z;
          _colOpts.prevX = prevX;
          _colOpts.prevZ = prevZ;
          const stepLen = speedMag * dt;

          if (useWorldSteer && autonomySteer.avoidTimer > 0 && autonomySteer.avoidAngle !== 0) {
            const directBlocked = typeof worldApi.hasBlockedSegment === 'function'
              ? worldApi.hasBlockedSegment(prevX, prevZ, prevX + _moveDir.x * 1.15, prevZ + _moveDir.z * 1.15, 0.52, actor.root.position.y, false)
              : false;
            if (!directBlocked) {
              autonomySteer.avoidAngle = 0;
              autonomySteer.avoidTimer = 0;
            } else {
              const curYawGoal = Math.atan2(_moveDir.x, _moveDir.z) + autonomySteer.avoidAngle;
              _moveDir.set(Math.sin(curYawGoal), 0, Math.cos(curYawGoal));
            }
          }

          let nextX = prevX + _moveDir.x * stepLen;
          let nextZ = prevZ + _moveDir.z * stepLen;
          let resolved = worldApi.resolveCollision(nextX, nextZ, 0.52, actor.root.position.y, _colOpts);
          let movedDist = Math.hypot(resolved.x - prevX, resolved.z - prevZ);

          if (useWorldSteer && stepLen > 0.002 && movedDist < stepLen * 0.45) {
            const baseSteerAng = Math.atan2(autonomySteer.x - prevX, autonomySteer.z - prevZ);
            const side = autonomySteer.avoidSide || 1;
            const steerAngles = [0.65 * side, 1.15 * side, 1.65 * side, 2.15 * side, -0.85 * side, -1.55 * side];
            let bestOffset = 0;
            for (let sa = 0; sa < steerAngles.length; sa++) {
              const ang = baseSteerAng + steerAngles[sa];
              const sdx = Math.sin(ang);
              const sdz = Math.cos(ang);
              const sr = worldApi.resolveCollision(prevX + sdx * stepLen, prevZ + sdz * stepLen, 0.52, actor.root.position.y, _colOpts);
              const md = Math.hypot(sr.x - prevX, sr.z - prevZ);
              const clearA = typeof worldApi.hasBlockedSegment === 'function'
                ? !worldApi.hasBlockedSegment(prevX, prevZ, prevX + sdx * 1.15, prevZ + sdz * 1.15, 0.52, actor.root.position.y, false)
                : md > movedDist + 0.002;
              if (md > movedDist + 0.002 || (clearA && md >= stepLen * 0.45)) {
                movedDist = md;
                resolved = sr;
                bestOffset = steerAngles[sa];
                _moveDir.set(sdx, 0, sdz);
                if (clearA) break;
              }
            }
            if (bestOffset !== 0) {
              autonomySteer.avoidSide = bestOffset >= 0 ? 1 : -1;
              autonomySteer.avoidAngle = bestOffset;
              autonomySteer.avoidTimer = 0.85;
            }
          }

          actor.root.position.x = resolved.x;
          actor.root.position.z = resolved.z;

          const actualMoveSpeed = dt > 0.0001 ? Math.min(speedMag, movedDist / dt) : 0;
          animSpeed += (actualMoveSpeed - animSpeed) * (1 - Math.exp(-14 * dt));

          const targetYaw = Math.atan2(_moveDir.x, _moveDir.z);
          let diff = targetYaw - actor.root.rotation.y;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          actor.root.rotation.y += diff * (1 - Math.exp(-14 * dt));

          walkPhase += dt * (animSpeed * 2.15);
          swimPhase += dt * (animSpeed * 2.5 + 1.4);
        } else {
          speedMag += (0 - speedMag) * (1 - Math.exp(-10 * dt));
          animSpeed += (0 - animSpeed) * (1 - Math.exp(-12 * dt));
        }

        inWater = Boolean(worldApi.isInPool && worldApi.isInPool(actor.root.position));
        if (inWater) {
          const waterSurfY = typeof worldApi.getWaterSurfaceY === 'function'
            ? worldApi.getWaterSurfaceY(actor.root.position, tNow)
            : null;
          if (typeof waterSurfY === 'number') {
            if (swimMode === 'dive') {
              const floorOrBedY = worldApi.groundHeightAt(actor.root.position.x, actor.root.position.z, actor.root.position.y);
              const inOceanDive = actor.root.position.z >= 59.2 && !(worldApi.superyacht && worldApi.superyacht.isInYachtPool && worldApi.superyacht.isInYachtPool(actor.root.position));
              const diveDepth = inOceanDive ? 0.52 : 0.36;
              actor.root.position.y = Math.max(floorOrBedY + 0.22, waterSurfY - diveDepth);
            } else {
              actor.root.position.y = waterSurfY;
            }
          } else {
            inWater = false;
          }
        }
        if (!inWater) {
          const curY = actor.root.position.y;
          const groundCheckY = curY < -0.15 ? curY : Math.max(curY, 0.35);
          const groundIfDry = worldApi.groundHeightAt(actor.root.position.x, actor.root.position.z, groundCheckY);
          if (groundIfDry <= 0.12 && groundCheckY !== curY) {
            actor.root.position.y = worldApi.groundHeightAt(actor.root.position.x, actor.root.position.z, curY);
          } else {
            actor.root.position.y = groundIfDry;
          }
          swimMode = 'swim';
        }

        syncSwimwearState(actor.root.position, inWater);
        if (inWater !== wasWater && typeof worldApi.triggerWaterSplash === 'function') {
          worldApi.triggerWaterSplash(actor.root.position.x, actor.root.position.z, 1.25);
        }
        if (inWater && !wasWater && window.CrownNeeds) {
          window.CrownNeeds.applyBoost({ fun: 4, hygiene: 4 });
        }

        const moveWeight = Math.min(1, animSpeed / (inWater ? 2.2 : 3.0));
        if (inWater && (swimMode === 'dive' || swimMode === 'snorkel') && window.CrownAnim) {
          _swimPoseOpts.rigOffsetY = swimMode === 'dive' ? -0.14 : -0.20;
          window.CrownAnim.applyPose(actor, swimMode === 'dive' ? 'swim_dive' : 'snorkel', dt, tNow, _swimPoseOpts);
        } else if (inWater && window.CrownAnim && typeof window.CrownAnim.applySwimLocomotion === 'function') {
          window.CrownAnim.applySwimLocomotion(actor, dt, tNow, swimPhase, moveWeight, baseLeg, swimStyle);
        } else if (window.CrownAnim) {
          const cf = window.CrownGame ? window.CrownGame.carriedFood : null;
          if (Boolean(cf) !== Boolean(actor.carryingFood) || (cf && cf.mode && cf.mode !== actor.mealMode)) {
            setCarryingFood(cf);
          }
          const ci = window.CrownGame ? window.CrownGame.carriedItem : null;
          const nextItemProp = ci && ci.prop ? ci.prop : null;
          if (nextItemProp !== actor.carriedItem) {
            actor.carriedItem = nextItemProp;
          }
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

    controllerApi = {
      actor: actor,
      setJoystick: setJoystick,
      setActivityPose: setActivityPose,
      clearActivityPose: clearActivityPose,
      getActivity: getActivity,
      setCarryingFood: setCarryingFood,
      getCarryingFood: getCarryingFood,
      setCarriedItem: setCarriedItem,
      getCarriedItem: getCarriedItem,
      setWorkUniform: setWorkUniform,
      getWorkUniform: function () { return currentUniformTrack; },
      setBallAttire: function (enabled) {
        if (enabled) return setWorkUniform('royal_ball');
        return currentUniformTrack === 'royal_ball' ? setWorkUniform(null) : false;
      },
      isInBallAttire: function () { return currentUniformTrack === 'royal_ball'; },
      enterCar: enterCar,
      setChauffeurRide: setChauffeurRide,
      addPassenger: addPassenger,
      removePassenger: removePassenger,
      getPassengers: getPassengers,
      clearPassengers: clearPassengers,
      toggleCarDoors: toggleCarDoors,
      setCarHeadlights: setCarHeadlights,
      toggleCarHeadlights: toggleCarHeadlights,
      parkCarInBay: parkCarInBay,
      enterBoat: enterBoat,
      setBoatPassengerSeat: setBoatPassengerSeat,
      setYachtCaptainCruise: setYachtCaptainCruise,
      takeBoatControl: takeBoatControl,
      setBoatReverse: setBoatReverse,
      addBoatPassenger: addBoatPassenger,
      removeBoatPassenger: removeBoatPassenger,
      getBoatPassengers: getBoatPassengers,
      enterJet: enterJet,
      setJetPassengerSeat: setJetPassengerSeat,
      setJetVertical: setJetVertical,
      setJetCaptainFlight: setJetCaptainFlight,
      takeJetControl: takeJetControl,
      addJetPassenger: addJetPassenger,
      removeJetPassenger: removeJetPassenger,
      getJetPassengers: getJetPassengers,
      mountHorse: mountHorse,
      enterWheelchair: enterWheelchair,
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
      setPajamasPreferred: setPajamasPreferred,
      isInPajamas: function () {
        return typeof actor.isInPajamas === 'function' ? actor.isInPajamas() : false;
      },
      setTowelWrapPreferred: setTowelWrapPreferred,
      isInTowelWrap: function () {
        return typeof actor.isInTowelWrap === 'function' ? actor.isInTowelWrap() : false;
      },
      setMealProgress: setMealProgress,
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
    return controllerApi;
  }

  window.CrownPlayer = {
    buildRoyalCharacterMesh: buildRoyalCharacterMesh,
    buildRoyalHorseMesh: buildRoyalHorseMesh,
    buildHospitalWheelchairMesh: buildHospitalWheelchairMesh,
    createController: createPlayerController,
    clearSharedCaches: clearSharedCaches,
  };
})();
