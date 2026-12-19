(function () {
  'use strict';

  window.CrownGame = window.CrownGame || {};

  // Grounded in Sims 4 Alpha CC & anthropometric WHR & Shoulder/Bust/High-Hip/Lower-Hip ratios
  const BODY_TYPES = [
    {
      id: 'hourglass',
      label: 'Hourglass',
      desc: 'Balanced sculpted shoulders, full bust & hips with a defined waist',
      sliders: {
        height: 1.0,
        legLength: 1.01,
        shoulders: 1.08,
        bust: 1.13,
        waist: 0.78,
        belly: 0.88,
        highHip: 0.93,
        hips: 1.10,
        glutes: 1.08,
        thighs: 1.03,
        calves: 0.97,
        arms: 0.98,
      },
    },
    {
      id: 'pear',
      label: 'Pear (Triangle)',
      desc: 'Delicate shoulders & bust tapering smoothly into fuller hips & thighs',
      sliders: {
        height: 0.99,
        legLength: 0.99,
        shoulders: 0.94,
        bust: 0.92,
        waist: 0.81,
        belly: 0.88,
        highHip: 0.96,
        hips: 1.11,
        glutes: 1.14,
        thighs: 1.08,
        calves: 1.02,
        arms: 0.94,
      },
    },
    {
      id: 'spoon',
      label: 'Spoon',
      desc: 'Defined waist with smooth tapered upper-hip curve',
      sliders: {
        height: 0.99,
        legLength: 0.98,
        shoulders: 0.95,
        bust: 0.93,
        waist: 0.82,
        belly: 0.88,
        highHip: 0.97,
        hips: 1.11,
        glutes: 1.10,
        thighs: 1.08,
        calves: 1.02,
        arms: 0.94,
      },
    },
    {
      id: 'apple',
      label: 'Apple (Poised)',
      desc: 'Fuller chest & balanced athletic waist with slender legs',
      sliders: {
        height: 0.99,
        legLength: 1.02,
        shoulders: 1.06,
        bust: 1.13,
        waist: 0.94,
        belly: 0.91,
        highHip: 0.94,
        hips: 0.96,
        glutes: 0.98,
        thighs: 0.89,
        calves: 0.91,
        arms: 1.02,
      },
    },
    {
      id: 'rectangle',
      label: 'Rectangle',
      desc: 'Straight balanced shoulder-waist-hip silhouette',
      sliders: {
        height: 1.01,
        legLength: 1.03,
        shoulders: 1.01,
        bust: 0.95,
        waist: 0.91,
        belly: 0.89,
        highHip: 0.92,
        hips: 0.97,
        glutes: 0.99,
        thighs: 0.95,
        calves: 0.95,
        arms: 0.96,
      },
    },
    {
      id: 'inverted-triangle',
      label: 'Inverted Triangle',
      desc: 'Broad sculpted shoulders tapering to slim hips',
      sliders: {
        height: 1.02,
        legLength: 1.04,
        shoulders: 1.16,
        bust: 1.10,
        waist: 0.84,
        belly: 0.88,
        highHip: 0.87,
        hips: 0.89,
        glutes: 0.95,
        thighs: 0.88,
        calves: 0.92,
        arms: 1.03,
      },
    },
    {
      id: 'petite',
      label: 'Petite',
      desc: 'Compact delicate frame & shorter stature',
      sliders: {
        height: 0.91,
        legLength: 0.93,
        shoulders: 0.94,
        bust: 0.91,
        waist: 0.82,
        belly: 0.88,
        highHip: 0.89,
        hips: 0.94,
        glutes: 1.00,
        thighs: 0.90,
        calves: 0.90,
        arms: 0.90,
      },
    },
    {
      id: 'plus-size',
      label: 'Curvy Sovereign',
      desc: 'Voluptuous regal curves across bust & hips with a smooth sculpted waist',
      sliders: {
        height: 1.0,
        legLength: 0.97,
        shoulders: 1.09,
        bust: 1.18,
        waist: 0.96,
        belly: 0.92,
        highHip: 1.04,
        hips: 1.20,
        glutes: 1.18,
        thighs: 1.16,
        calves: 1.08,
        arms: 1.10,
      },
    },
    {
      id: 'tall',
      label: 'Tall Runway',
      desc: 'Statuesque height with elongated legs',
      sliders: {
        height: 1.09,
        legLength: 1.09,
        shoulders: 1.03,
        bust: 0.98,
        waist: 0.82,
        belly: 0.88,
        highHip: 0.91,
        hips: 0.98,
        glutes: 1.03,
        thighs: 0.94,
        calves: 0.95,
        arms: 0.95,
      },
    },
    {
      id: 'tailored-masc',
      label: 'Tailored Masculine',
      desc: 'Broad sculpted shoulders with straight athletic torso & stride',
      sliders: {
        height: 1.04,
        legLength: 1.01,
        shoulders: 1.15,
        bust: 0.88,
        waist: 0.89,
        belly: 0.88,
        highHip: 0.87,
        hips: 0.90,
        glutes: 0.96,
        thighs: 0.95,
        calves: 1.02,
        arms: 1.04,
      },
    },
  ];

  const AGE_LOOKS = [
    { id: 'child', label: 'Child', posture: 0, jawSoftness: 1.15, cheekDepth: 0.05 },
    { id: 'teen', label: 'Teen', posture: -0.01, jawSoftness: 1.04, cheekDepth: 0.12 },
    { id: 'young-adult', label: 'Young Adult', posture: 0, jawSoftness: 1.0, cheekDepth: 0.16 },
    { id: 'adult', label: 'Adult', posture: 0.01, jawSoftness: 0.86, cheekDepth: 0.3 },
    { id: 'mature', label: 'Mature', posture: 0.02, jawSoftness: 0.74, cheekDepth: 0.44 },
    { id: 'elder', label: 'Elder', posture: 0.045, jawSoftness: 0.68, cheekDepth: 0.58 },
  ];

  const SLIDER_LIMITS = {
    height: { label: 'Height', min: 0.88, max: 1.12, step: 0.01, def: 1.0 },
    legLength: { label: 'Leg Length', min: 0.88, max: 1.12, step: 0.01, def: 1.0 },
    shoulders: { label: 'Shoulders', min: 0.84, max: 1.18, step: 0.01, def: 1.02 },
    shoulderSlope: { label: 'Shoulder Slope', min: -0.12, max: 0.12, step: 0.01, def: 0.0 },
    neckLength: { label: 'Neck Length', min: 0.9, max: 1.14, step: 0.01, def: 1.0 },
    neckWidth: { label: 'Neck Width', min: 0.85, max: 1.18, step: 0.01, def: 1.0 },
    collarboneDef: { label: 'Collarbone Definition', min: 0.0, max: 1.0, step: 0.02, def: 0.62 },
    ribcage: { label: 'Ribcage Width', min: 0.86, max: 1.16, step: 0.01, def: 1.0 },
    torsoDef: { label: 'Chest & Back Definition', min: 0.0, max: 1.0, step: 0.02, def: 0.56 },
    bust: { label: 'Bust & Chest', min: 0.8, max: 1.24, step: 0.01, def: 1.0 },
    waist: { label: 'Waist', min: 0.72, max: 1.06, step: 0.01, def: 0.84 },
    belly: { label: 'Abdominal Tone', min: 0.84, max: 1.0, step: 0.01, def: 0.9 },
    highHip: { label: 'Upper Hip Taper', min: 0.82, max: 1.06, step: 0.01, def: 0.93 },
    hips: { label: 'Lower Hips', min: 0.82, max: 1.24, step: 0.01, def: 1.0 },
    glutes: { label: 'Glutes Lift', min: 0.85, max: 1.30, step: 0.01, def: 1.04 },
    thighs: { label: 'Thighs', min: 0.8, max: 1.24, step: 0.01, def: 1.0 },
    calves: { label: 'Calves', min: 0.8, max: 1.24, step: 0.01, def: 0.96 },
    legDef: { label: 'Knee & Leg Definition', min: 0.0, max: 1.0, step: 0.02, def: 0.56 },
    armLength: { label: 'Arm Length', min: 0.9, max: 1.12, step: 0.01, def: 1.0 },
    arms: { label: 'Arm Thickness', min: 0.8, max: 1.18, step: 0.01, def: 0.98 },
    armDef: { label: 'Arm & Hand Definition', min: 0.0, max: 1.0, step: 0.02, def: 0.56 },
    muscle: { label: 'Muscle Definition', min: 0.0, max: 1.0, step: 0.02, def: 0.18 },
    fat: { label: 'Body Softness', min: 0.0, max: 0.65, step: 0.02, def: 0.10 },
    posture: { label: 'Spine Posture', min: -0.1, max: 0.1, step: 0.01, def: 0.0 },
  };

  function clamp(val, min, max) {
    const n = Number(val);
    if (!Number.isFinite(n)) return min;
    return Math.max(min, Math.min(max, n));
  }

  function clampBody(raw) {
    const base = raw || {};
    const typeObj =
      BODY_TYPES.find(function (t) {
        return t.id === base.bodyType;
      }) || BODY_TYPES[0];

    const src = base.sliders || typeObj.sliders;
    const out = {};
    Object.keys(SLIDER_LIMITS).forEach(function (key) {
      const lim = SLIDER_LIMITS[key];
      const presetFallback = typeObj.sliders[key] !== undefined ? typeObj.sliders[key] : (lim.def !== undefined ? lim.def : 1.0);
      const val = src[key] !== undefined ? src[key] : presetFallback;
      out[key] = Number(clamp(val, lim.min, lim.max).toFixed(2));
    });

    const ageObj =
      AGE_LOOKS.find(function (a) {
        return a.id === base.ageLook;
      }) || AGE_LOOKS[2];

    return {
      bodyType: typeObj.id,
      ageLook: ageObj.id,
      sliders: out,
    };
  }

  function createDefaultBody(presetId) {
    const preset =
      BODY_TYPES.find(function (t) {
        return t.id === presetId;
      }) || BODY_TYPES[0];
    return clampBody({
      bodyType: preset.id,
      ageLook: 'young-adult',
      sliders: Object.assign({}, preset.sliders),
    });
  }

  function parseHex(hex, fallback) {
    const clean = String(hex || fallback || '#e5b89b').replace('#', '');
    if (clean.length !== 6) return { r: 229, g: 184, b: 155 };
    return {
      r: parseInt(clean.slice(0, 2), 16) || 0,
      g: parseInt(clean.slice(2, 4), 16) || 0,
      b: parseInt(clean.slice(4, 6), 16) || 0,
    };
  }

  function rgba(hex, alpha) {
    const c = parseHex(hex);
    return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + alpha + ')';
  }

  function mixHex(hexA, hexB, t) {
    const ratio = clamp(t, 0, 1);
    const a = parseHex(hexA);
    const b = parseHex(hexB);
    const toHex = function (v) {
      return Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0');
    };
    return '#' + toHex(a.r + (b.r - a.r) * ratio) + toHex(a.g + (b.g - a.g) * ratio) + toHex(a.b + (b.b - a.b) * ratio);
  }

  /**
   * Computes anatomically accurate joints & multi-station fit metrics
   * (neck -> trapezius -> deltoid -> ribcage -> natural waist -> high-hip shelf -> lower hip -> thigh -> calf -> ankle).
   */
  function computeRig(bodyConfig, cx, baseY, unitScale) {
    const cfg = clampBody(bodyConfig);
    const s = cfg.sliders;
    const age =
      AGE_LOOKS.find(function (a) {
        return a.id === cfg.ageLook;
      }) || AGE_LOOKS[2];

    const isChild = age.id === 'child';
    const isTeen = age.id === 'teen';
    const fatBoost = 1 + (s.fat || 0) * 0.07;
    const muscBoost = 1 + (s.muscle || 0) * 0.08;
    const ageMult = isChild ? 0.78 : isTeen ? 0.94 : 1.0;
    const H = (unitScale || 260) * s.height * ageMult;
    const legH = H * (isChild ? 0.44 : 0.47) * s.legLength;
    const torsoH = H * 0.345;
    const headR = (unitScale || 260) * (isChild ? 0.072 : isTeen ? 0.070 : 0.068);

    const ankleY = baseY - H * 0.03;
    const calfY = ankleY - legH * 0.32;
    const kneeY = ankleY - legH * 0.5;
    const hipY = ankleY - legH;
    const highHipY = hipY - torsoH * 0.16;
    const waistY = hipY - torsoH * 0.38;
    const bustY = hipY - torsoH * 0.68;
    const shoulderY = hipY - torsoH;

    const neckLen = s.neckLength !== undefined ? s.neckLength : 1.0;
    const neckWidth = s.neckWidth !== undefined ? s.neckWidth : 1.0;
    const clavicleDef = s.collarboneDef !== undefined ? s.collarboneDef : 0.62;
    const ribcageScale = s.ribcage !== undefined ? s.ribcage : 1.0;
    const torsoDef = s.torsoDef !== undefined ? s.torsoDef : 0.56;
    const neckBaseY = shoulderY - headR * 0.08;
    const neckY = shoulderY - headR * (0.54 * neckLen);
    const headCy = neckY - headR * 0.96;

    const shoulderHalf = headR * (isChild ? 1.66 : 2.08) * s.shoulders * muscBoost;
    const ribcageHalf = headR * (isChild ? 1.32 : 1.50) * ribcageScale * (1 + (s.fat || 0) * 0.05);
    const bustHalf = isChild
      ? headR * 1.36 * (s.shoulders * 0.38 + ribcageScale * 0.24 + s.waist * 0.38)
      : headR * 1.66 * (s.bust * 0.64 + ribcageScale * 0.14 + s.shoulders * 0.14 + s.waist * 0.08) * (1 + (s.fat || 0) * 0.05);
    const waistHalf = headR * (isChild ? 1.18 : 1.10) * Math.min(1.06, s.waist) * fatBoost;
    const hipHalf = headR * (isChild ? 1.42 : 1.90) * s.hips * (0.90 + (s.glutes || 1.0) * 0.10) * fatBoost;
    const smoothHighHipMax = waistHalf + (hipHalf - waistHalf) * 0.58;
    const highHipHalf = Math.min(
      smoothHighHipMax,
      headR * (isChild ? 1.28 : 1.50) * (s.highHip * 0.52 + s.hips * 0.28 + s.waist * 0.20) * fatBoost
    );
    const armThickness = headR * (isChild ? 0.3 : 0.34) * s.arms * (1 + (s.muscle || 0) * 0.1 + (s.fat || 0) * 0.08);
    const thighHalf = headR * (isChild ? 0.72 : 0.88) * (0.35 + s.thighs * 0.65) * (1 + (s.muscle || 0) * 0.07 + (s.fat || 0) * 0.08);

    const armLen = s.armLength !== undefined ? s.armLength : 1.0;
    const armDef = s.armDef !== undefined ? s.armDef : 0.56;
    const calvesScale = s.calves !== undefined ? s.calves : 0.96;
    const legDef = s.legDef !== undefined ? s.legDef : 0.56;
    const shoulderDropY = shoulderY + headR * (0.36 + (s.shoulderSlope || 0) * 0.7);
    const deltoidY = shoulderDropY + headR * 0.46;
    const elbowY = shoulderDropY + torsoH * 0.48 * armLen;
    const wristY = elbowY + (hipY + legH * 0.04 - elbowY) * armLen;

    const deltoidX = shoulderHalf + armThickness * 0.22;
    const maxBodyHalf = Math.max(shoulderHalf, hipHalf, waistHalf);
    const elbowX = maxBodyHalf + armThickness * 0.58;
    const wristX = Math.max(hipHalf, waistHalf * 0.95) + armThickness * 0.72;

    const stanceX = Math.max(hipHalf * 0.44, thighHalf * 0.92);

    return {
      config: cfg,
      age: age,
      cx: cx,
      baseY: baseY,
      H: H,
      headR: headR,
      joints: {
        headTop: { x: cx, y: headCy - headR },
        headCenter: { x: cx, y: headCy },
        chin: { x: cx, y: headCy + headR * 0.98 },
        neck: { x: cx, y: neckY },
        neckBase: { x: cx, y: neckBaseY },
        shoulderL: { x: cx - shoulderHalf, y: shoulderDropY },
        shoulderR: { x: cx + shoulderHalf, y: shoulderDropY },
        deltoidL: { x: cx - deltoidX, y: deltoidY },
        deltoidR: { x: cx + deltoidX, y: deltoidY },
        clavicleY: neckBaseY + headR * 0.24,
        bustY: bustY,
        waistL: { x: cx - waistHalf, y: waistY },
        waistR: { x: cx + waistHalf, y: waistY },
        highHipL: { x: cx - highHipHalf, y: highHipY },
        highHipR: { x: cx + highHipHalf, y: highHipY },
        hipL: { x: cx - hipHalf, y: hipY },
        hipR: { x: cx + hipHalf, y: hipY },
        elbowL: { x: cx - elbowX, y: elbowY },
        elbowR: { x: cx + elbowX, y: elbowY },
        wristL: { x: cx - wristX, y: wristY },
        wristR: { x: cx + wristX, y: wristY },
        kneeL: { x: cx - stanceX * 0.88, y: kneeY },
        kneeR: { x: cx + stanceX * 0.88, y: kneeY },
        calfL: { x: cx - stanceX * 0.82, y: calfY },
        calfR: { x: cx + stanceX * 0.82, y: calfY },
        ankleL: { x: cx - stanceX * 0.72, y: ankleY },
        ankleR: { x: cx + stanceX * 0.72, y: ankleY },
      },
      fit: {
        neckHalf: headR * 0.34 * neckWidth,
        neckLength: neckLen,
        collarboneDef: clavicleDef,
        ribcage: ribcageScale,
        ribcageHalf: ribcageHalf,
        torsoDef: torsoDef,
        shoulderHalf: shoulderHalf,
        bustHalf: bustHalf,
        waistHalf: waistHalf,
        highHipHalf: highHipHalf,
        hipHalf: hipHalf,
        armThickness: armThickness,
        thighHalf: thighHalf,
        calves: calvesScale,
        legDef: legDef,
        armLength: armLen,
        armDef: armDef,
        stanceX: stanceX,
        collarRadius: headR * 0.48 * neckWidth,
        crownWidth: headR * 1.65,
        skirtPad: armThickness * 0.65,
      },
    };
  }

  /**
   * Draws unified anatomical silhouette + sculpted two-piece satin Bra & Panties.
   */
  function drawBaseBody(ctx, rig, skinPalette) {
    const j = rig.joints;
    const f = rig.fit;
    const hr = rig.headR;
    const skin = skinPalette || { base: '#e8bca0', shadow: '#c58f70', highlight: '#fae0ce' };

    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // 1. Soft Studio Pedestal Shadow
    ctx.fillStyle = 'rgba(42, 26, 30, 0.18)';
    ctx.beginPath();
    ctx.ellipse(rig.cx, rig.baseY, f.hipHalf * 1.24, f.armThickness * 1.05, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Sculpted Anatomical Legs + Sims 4 Alpha CC Knees, Calves, Ankles & Feet
    const legHlHex = (skin && skin.highlighterHex) || skin.highlight;
    const legBlushHex = (skin && skin.blush) || '#df8b82';
    const bodyGlowMode = (skin && skin.bodyGlow) || 'none';
    const oilSheen = bodyGlowMode === 'riviera-gloss' ? 1.0 : bodyGlowMode === 'satin-oil' ? 0.65 : bodyGlowMode === 'soft-lotion' ? 0.30 : 0.0;
    const vitMode = (skin && skin.bodyVitiligo && skin.bodyVitiligo !== 'none')
      ? skin.bodyVitiligo
      : (skin && skin.skinDetail === 'vitiligo' ? 'editorial-bi-tone' : 'none');
    const vitLightHex = mixHex(skin.highlight, '#fff8f2', 0.72);
    const vitRimHex = mixHex(skin.shadow, skin.base, 0.45);
    const bFreckleMode = (skin && skin.bodyFreckles) || 'none';
    const bScarMode = (skin && skin.bodyScar) || 'none';
    const isChildLeg = rig.age && rig.age.id === 'child';
    const legDefVal = clamp((f.legDef !== undefined ? f.legDef : 0.56) * (1 - (rig.config.sliders.fat || 0) * 0.34) * (isChildLeg ? 0.38 : 1.0), 0.08, 1.0);
    const legMuscVal = clamp((rig.config.sliders.muscle || 0.18) * (1 - (rig.config.sliders.fat || 0) * 0.36), 0, 1);

    function drawVitPatch2D(vx, vy, rx, ry, rot) {
      const vg = ctx.createRadialGradient(vx, vy, Math.min(rx, ry) * 0.12, vx, vy, Math.max(rx, ry));
      vg.addColorStop(0, rgba(vitLightHex, 0.80));
      vg.addColorStop(0.72, rgba(vitLightHex, 0.56));
      vg.addColorStop(0.90, rgba(vitRimHex, 0.22));
      vg.addColorStop(1, rgba(vitLightHex, 0));
      ctx.fillStyle = vg;
      ctx.beginPath();
      ctx.ellipse(vx, vy, rx, ry, rot || 0, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawBodyScar2D(x0, y0, cx1, cy1, x1, y1, lw) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = rgba(mixHex(skin.shadow, '#7c454a', 0.36), 0.48);
      ctx.lineWidth = Math.max(1.4, lw * 1.9);
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cx1, cy1, x1, y1);
      ctx.stroke();
      ctx.strokeStyle = rgba(mixHex(skin.highlight, '#f9e3df', 0.52), 0.78);
      ctx.lineWidth = Math.max(0.7, lw * 0.9);
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cx1, cy1, x1, y1);
      ctx.stroke();
      ctx.restore();
    }

    function drawLeg(side) {
      const thighCenter = rig.cx + side * f.stanceX;
      const knee = side < 0 ? j.kneeL : j.kneeR;
      const calf = side < 0 ? j.calfL : j.calfR;
      const ankle = side < 0 ? j.ankleL : j.ankleR;
      const calfScale = f.calves !== undefined ? f.calves : 0.96;
      const calfHalf = f.armThickness * (0.96 * calfScale + (f.thighHalf / Math.max(1, hr * 0.88) - 1) * 0.20) * (1 + legMuscVal * 0.08);
      const ankleHalf = f.armThickness * 0.54;
      const footLen = f.armThickness * 1.48;

      const legGrad = ctx.createLinearGradient(thighCenter - f.thighHalf, j.hipL.y, thighCenter + f.thighHalf, ankle.y + footLen);
      legGrad.addColorStop(0, skin.base);
      legGrad.addColorStop(0.45, skin.highlight);
      legGrad.addColorStop(1, skin.shadow);

      ctx.fillStyle = legGrad;
      ctx.beginPath();
      const outerTopX = rig.cx + side * f.hipHalf * 0.96;
      const innerTopX = rig.cx + side * Math.max(hr * 0.08, f.stanceX - f.thighHalf * 0.66);

      if (side < 0) {
        ctx.moveTo(outerTopX, j.hipL.y);
        // Outer thigh vastus lateralis sweep to knee
        ctx.bezierCurveTo(
          outerTopX - f.thighHalf * 0.16,
          j.hipL.y + hr * 0.88,
          knee.x - f.thighHalf * 0.52,
          knee.y - hr * 0.36,
          knee.x - f.armThickness * 0.90,
          knee.y
        );
        // Outer gastrocnemius calf -> outer ankle malleolus bump -> ankle
        ctx.bezierCurveTo(
          calf.x - calfHalf * 1.18,
          calf.y - hr * 0.26,
          ankle.x - ankleHalf * 1.18,
          ankle.y - hr * 0.32,
          ankle.x - ankleHalf,
          ankle.y - hr * 0.06
        );
        // Lateral ankle malleolus & contoured bare foot -> 5-toe forefoot
        ctx.quadraticCurveTo(ankle.x - ankleHalf * 1.16, ankle.y + hr * 0.02, ankle.x - ankleHalf * 0.96, ankle.y + footLen * 0.35);
        ctx.quadraticCurveTo(ankle.x - ankleHalf * 1.24, ankle.y + footLen * 0.86, ankle.x - ankleHalf * 0.86, ankle.y + footLen * 0.98);
        ctx.quadraticCurveTo(ankle.x, ankle.y + footLen * 1.16, ankle.x + ankleHalf * 0.84, ankle.y + footLen * 1.04);
        ctx.quadraticCurveTo(ankle.x + ankleHalf * 1.12, ankle.y + footLen * 0.84, ankle.x + ankleHalf * 0.92, ankle.y + footLen * 0.36);
        // Medial ankle malleolus -> inner Achilles -> medial calf (slightly lower belly) -> inner knee
        ctx.quadraticCurveTo(ankle.x + ankleHalf * 1.14, ankle.y, ankle.x + ankleHalf, ankle.y - hr * 0.06);
        ctx.bezierCurveTo(
          ankle.x + ankleHalf * 1.14,
          ankle.y - hr * 0.32,
          calf.x + calfHalf * 1.08,
          calf.y - hr * 0.16,
          knee.x + f.armThickness * 0.88,
          knee.y
        );
        ctx.bezierCurveTo(
          knee.x + f.thighHalf * 0.44,
          knee.y - hr * 0.36,
          innerTopX - f.thighHalf * 0.08,
          j.hipL.y + hr * 0.9,
          innerTopX,
          j.hipL.y + f.thighHalf * 0.32
        );
      } else {
        ctx.moveTo(innerTopX, j.hipR.y + f.thighHalf * 0.32);
        ctx.bezierCurveTo(
          innerTopX + f.thighHalf * 0.08,
          j.hipR.y + hr * 0.9,
          knee.x - f.thighHalf * 0.44,
          knee.y - hr * 0.36,
          knee.x - f.armThickness * 0.88,
          knee.y
        );
        ctx.bezierCurveTo(
          calf.x - calfHalf * 1.08,
          calf.y - hr * 0.16,
          ankle.x - ankleHalf * 1.14,
          ankle.y - hr * 0.32,
          ankle.x - ankleHalf,
          ankle.y - hr * 0.06
        );
        ctx.quadraticCurveTo(ankle.x - ankleHalf * 1.14, ankle.y, ankle.x - ankleHalf * 0.92, ankle.y + footLen * 0.36);
        ctx.quadraticCurveTo(ankle.x - ankleHalf * 1.12, ankle.y + footLen * 0.84, ankle.x - ankleHalf * 0.84, ankle.y + footLen * 1.04);
        ctx.quadraticCurveTo(ankle.x, ankle.y + footLen * 1.16, ankle.x + ankleHalf * 0.86, ankle.y + footLen * 0.98);
        ctx.quadraticCurveTo(ankle.x + ankleHalf * 1.24, ankle.y + footLen * 0.86, ankle.x + ankleHalf * 0.96, ankle.y + footLen * 0.35);
        ctx.quadraticCurveTo(ankle.x + ankleHalf * 1.16, ankle.y + hr * 0.02, ankle.x + ankleHalf, ankle.y - hr * 0.06);
        ctx.bezierCurveTo(
          ankle.x + ankleHalf * 1.18,
          ankle.y - hr * 0.32,
          calf.x + calfHalf * 1.18,
          calf.y - hr * 0.26,
          knee.x + f.armThickness * 0.90,
          knee.y
        );
        ctx.bezierCurveTo(
          knee.x + f.thighHalf * 0.52,
          knee.y - hr * 0.36,
          outerTopX + f.thighHalf * 0.16,
          j.hipR.y + hr * 0.88,
          outerTopX,
          j.hipR.y
        );
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = rgba(skin.shadow, 0.42);
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Sims 4 Alpha CC Leg, Knee, Calf, Ankle & Foot Shading
      // 1) Quadriceps front-outer thigh specular sheen & inner-thigh contour shadow
      const quadX = (thighCenter + knee.x) * 0.5 + side * f.thighHalf * 0.14;
      const quadY = (j.hipL.y + knee.y) * 0.52;
      const quadGrad = ctx.createRadialGradient(quadX, quadY, 2, quadX, quadY, f.thighHalf * 1.18);
      quadGrad.addColorStop(0, rgba(legHlHex, 0.22 + legDefVal * 0.20));
      quadGrad.addColorStop(0.65, rgba(skin.highlight, 0.10));
      quadGrad.addColorStop(1, rgba(skin.highlight, 0));
      ctx.fillStyle = quadGrad;
      ctx.beginPath();
      ctx.ellipse(quadX, quadY, f.thighHalf * 0.46, (knee.y - j.hipL.y) * 0.36, side * -0.08, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = rgba(skin.shadow, 0.12 + legDefVal * 0.18 + legMuscVal * 0.14);
      ctx.lineWidth = Math.max(0.8, hr * 0.022);
      ctx.beginPath();
      ctx.moveTo(innerTopX - side * f.thighHalf * 0.14, j.hipL.y + hr * 0.42);
      ctx.quadraticCurveTo(knee.x - side * f.armThickness * 0.38, knee.y - hr * 0.48, knee.x - side * f.armThickness * 0.28, knee.y - hr * 0.18);
      ctx.stroke();

      // 2) Patella (kneecap) warm rosy blush, top/bottom patellar creases & specular crest dot
      const kneeBlush = ctx.createRadialGradient(knee.x, knee.y, 1, knee.x, knee.y, f.armThickness * 0.95);
      kneeBlush.addColorStop(0, rgba(legBlushHex, 0.16 + legDefVal * 0.14));
      kneeBlush.addColorStop(1, rgba(skin.shadow, 0));
      ctx.fillStyle = kneeBlush;
      ctx.beginPath();
      ctx.ellipse(knee.x, knee.y, f.armThickness * 0.72, hr * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = rgba(skin.shadow, 0.18 + legDefVal * 0.24);
      ctx.lineWidth = Math.max(0.7, hr * 0.017);
      ctx.beginPath();
      ctx.arc(knee.x, knee.y - hr * 0.04, f.armThickness * 0.48, Math.PI * 1.18, Math.PI * 1.82);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(knee.x, knee.y + hr * 0.05, f.armThickness * 0.50, Math.PI * 0.16, Math.PI * 0.84);
      ctx.stroke();

      const patellaHl = ctx.createRadialGradient(knee.x, knee.y - hr * 0.02, 1, knee.x, knee.y - hr * 0.02, f.armThickness * 0.46);
      patellaHl.addColorStop(0, rgba(legHlHex, 0.30 + legDefVal * 0.24));
      patellaHl.addColorStop(1, rgba(legHlHex, 0));
      ctx.fillStyle = patellaHl;
      ctx.beginPath();
      ctx.ellipse(knee.x, knee.y - hr * 0.02, f.armThickness * 0.38, hr * 0.13, 0, 0, Math.PI * 2);
      ctx.fill();

      // 3) Anterior Tibia (shinbone) gleam + gastrocnemius medial shadow + malleolus ankle bone gleam
      const shinHl = ctx.createLinearGradient(0, knee.y + hr * 0.18, 0, ankle.y - hr * 0.08);
      shinHl.addColorStop(0, rgba(legHlHex, 0));
      shinHl.addColorStop(0.45, rgba(legHlHex, 0.22 + legDefVal * 0.22));
      shinHl.addColorStop(1, rgba(legHlHex, 0));
      ctx.strokeStyle = shinHl;
      ctx.lineWidth = Math.max(1.3, f.armThickness * 0.30);
      ctx.beginPath();
      ctx.moveTo(knee.x, knee.y + hr * 0.18);
      ctx.quadraticCurveTo((knee.x + calf.x) * 0.5, calf.y, ankle.x, ankle.y - hr * 0.06);
      ctx.stroke();

      ctx.strokeStyle = rgba(skin.shadow, 0.14 + legDefVal * 0.18 + legMuscVal * 0.12);
      ctx.lineWidth = Math.max(0.75, hr * 0.018);
      ctx.beginPath();
      ctx.moveTo(calf.x - side * calfHalf * 0.48, knee.y + hr * 0.28);
      ctx.quadraticCurveTo(calf.x - side * calfHalf * 0.62, calf.y + hr * 0.06, ankle.x - side * ankleHalf * 0.35, ankle.y - hr * 0.24);
      ctx.stroke();

      // Ankle malleolus highlights & warm anterior tendon crease
      [-1, 1].forEach(function (ms) {
        ctx.fillStyle = rgba(legHlHex, 0.22 + legDefVal * 0.20);
        ctx.beginPath();
        ctx.arc(ankle.x + ms * ankleHalf * 0.72, ankle.y - (ms === side ? hr * 0.01 : hr * 0.03), Math.max(1.3, ankleHalf * 0.22), 0, Math.PI * 2);
        ctx.fill();
      });

      // 4) Dorsal foot blush, instep gleam & subtle 4 toe separation ticks
      const footBlush = ctx.createRadialGradient(ankle.x, ankle.y + footLen * 0.62, 1, ankle.x, ankle.y + footLen * 0.62, ankleHalf * 1.15);
      footBlush.addColorStop(0, rgba(legBlushHex, 0.14 + legDefVal * 0.12));
      footBlush.addColorStop(1, rgba(legBlushHex, 0));
      ctx.fillStyle = footBlush;
      ctx.beginPath();
      ctx.ellipse(ankle.x, ankle.y + footLen * 0.62, ankleHalf * 0.95, footLen * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = rgba(skin.shadow, 0.28);
      ctx.lineWidth = Math.max(0.55, hr * 0.012);
      [-0.46, -0.14, 0.18, 0.50].forEach(function (toff, ti) {
        const tx = ankle.x + side * ankleHalf * toff;
        const tyTop = ankle.y + footLen * (0.80 + ti * 0.02);
        const tyBot = ankle.y + footLen * (1.02 - ti * 0.02);
        ctx.beginPath();
        ctx.moveTo(tx, tyTop);
        ctx.lineTo(tx + side * ankleHalf * 0.04, tyBot);
        ctx.stroke();
      });

      // Step 5 overlays on legs: Body Glow / Oil sheen ribbons, Leg Vitiligo, Full-Body Freckles, Knee Scar
      if (oilSheen > 0.05) {
        const oilThigh = ctx.createLinearGradient(0, j.hipL.y + hr * 0.25, 0, knee.y - hr * 0.12);
        oilThigh.addColorStop(0, rgba('#ffffff', 0));
        oilThigh.addColorStop(0.5, rgba(legHlHex, 0.22 * oilSheen));
        oilThigh.addColorStop(1, rgba('#ffffff', 0));
        ctx.strokeStyle = oilThigh;
        ctx.lineWidth = Math.max(1.6, f.thighHalf * 0.26);
        ctx.beginPath();
        ctx.moveTo(quadX, j.hipL.y + hr * 0.36);
        ctx.quadraticCurveTo(quadX - side * f.thighHalf * 0.06, quadY, knee.x + side * f.armThickness * 0.12, knee.y - hr * 0.14);
        ctx.stroke();

        ctx.strokeStyle = rgba('#ffffff', 0.24 * oilSheen);
        ctx.lineWidth = Math.max(1.2, f.armThickness * 0.18);
        ctx.beginPath();
        ctx.moveTo(knee.x, knee.y + hr * 0.16);
        ctx.quadraticCurveTo((knee.x + calf.x) * 0.5, calf.y, ankle.x, ankle.y - hr * 0.08);
        ctx.stroke();
      }

      if (vitMode !== 'none') {
        if (vitMode === 'symmetric-limbs' || side > 0 || vitMode === 'editorial-bi-tone') {
          drawVitPatch2D(knee.x + side * f.armThickness * 0.10, knee.y + hr * 0.02, f.armThickness * 0.62, hr * 0.24, side * 0.15);
          drawVitPatch2D(ankle.x - side * ankleHalf * 0.12, ankle.y + footLen * 0.42, ankleHalf * 0.62, footLen * 0.26, 0);
        }
        if (vitMode === 'editorial-bi-tone' && side < 0) {
          drawVitPatch2D(quadX - side * f.thighHalf * 0.06, quadY - hr * 0.12, f.thighHalf * 0.46, hr * 0.42, -0.12);
          drawVitPatch2D(calf.x - side * calfHalf * 0.16, calf.y + hr * 0.18, calfHalf * 0.56, hr * 0.34, 0.18);
        }
      }

      if (bFreckleMode === 'full-body') {
        const fColA = mixHex(skin.shadow, '#7c4423', 0.48);
        const fColB = mixHex(skin.shadow, '#9c6239', 0.36);
        for (let lfi = 0; lfi < 14; lfi++) {
          const s1 = Math.sin((lfi + side * 7) * 19.1);
          const s2 = (lfi % 7) / 6;
          const fx = (quadX + knee.x) * 0.5 + s1 * f.thighHalf * 0.44;
          const fy = j.hipL.y + hr * 0.35 + s2 * (ankle.y - j.hipL.y - hr * 0.6);
          ctx.fillStyle = rgba(lfi % 2 === 0 ? fColA : fColB, 0.32 + (lfi % 3) * 0.08);
          ctx.beginPath();
          ctx.arc(fx, fy, Math.max(0.5, hr * 0.011), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (bScarMode === 'knee-scrape' && side > 0) {
        drawBodyScar2D(knee.x - f.armThickness * 0.32, knee.y - hr * 0.08, knee.x + f.armThickness * 0.05, knee.y + hr * 0.06, knee.x + f.armThickness * 0.36, knee.y + hr * 0.18, hr * 0.022);
      }
    }

    drawLeg(-1);
    drawLeg(1);

    // 3. Arms + Continuous Sloping Trapezius/Deltoid Contour, Elbow Crease, Forearm & Articulated Hand
    const armHlHex = (skin && skin.highlighterHex) || skin.highlight;
    const armDefVal = clamp((f.armDef !== undefined ? f.armDef : 0.56) * (1 - (rig.config.sliders.fat || 0) * 0.34), 0.10, 1.0);
    const armMuscVal = clamp((rig.config.sliders.muscle || 0.18) * (1 - (rig.config.sliders.fat || 0) * 0.36), 0, 1);

    function drawArmBehind(side) {
      const sh = side < 0 ? j.shoulderL : j.shoulderR;
      const delt = side < 0 ? j.deltoidL : j.deltoidR;
      const elb = side < 0 ? j.elbowL : j.elbowR;
      const wr = side < 0 ? j.wristL : j.wristR;
      const wTop = f.armThickness * 0.96;
      const wMid = f.armThickness * 0.80;
      const wBot = f.armThickness * 0.50;
      const handLen = f.armThickness * 2.18;

      const neckAttachX = rig.cx + side * f.neckHalf * 0.96;
      const neckAttachY = j.neckBase.y - hr * 0.14;

      const armGrad = ctx.createLinearGradient(neckAttachX, neckAttachY, wr.x, wr.y + handLen);
      armGrad.addColorStop(0, skin.highlight);
      armGrad.addColorStop(0.42, skin.base);
      armGrad.addColorStop(0.84, skin.base);
      armGrad.addColorStop(1, skin.shadow);

      function traceArmOuter() {
        ctx.moveTo(neckAttachX, neckAttachY);
        ctx.bezierCurveTo(
          rig.cx + side * f.shoulderHalf * 0.5,
          j.neckBase.y + hr * 0.08,
          sh.x + side * wTop * 0.08,
          sh.y - hr * 0.02,
          delt.x + side * wTop * 0.36,
          delt.y - hr * 0.06
        );
        ctx.bezierCurveTo(
          delt.x + side * wTop * 0.42,
          (delt.y + elb.y) * 0.5,
          elb.x + side * wMid * 0.94,
          elb.y - hr * 0.12,
          elb.x + side * wMid * 0.88,
          elb.y
        );
        // Subtle brachioradialis upper-forearm fullness tapering gracefully to wrist
        ctx.bezierCurveTo(
          elb.x + side * wMid * 0.92,
          elb.y + (wr.y - elb.y) * 0.32,
          wr.x + side * wBot * 0.88,
          wr.y - hr * 0.24,
          wr.x + side * wBot * 0.82,
          wr.y
        );
        // Sculpted outer hand -> pinky -> ring -> middle -> index -> tucked thumb
        ctx.quadraticCurveTo(
          wr.x + side * wBot * 1.12,
          wr.y + handLen * 0.36,
          wr.x + side * wBot * 0.88,
          wr.y + handLen * 0.72
        );
        // Pinky & ring outer taper -> middle finger apex
        ctx.quadraticCurveTo(
          wr.x + side * wBot * 0.68,
          wr.y + handLen * 0.92,
          wr.x + side * wBot * 0.24,
          wr.y + handLen * 0.98
        );
        ctx.quadraticCurveTo(
          wr.x - side * wBot * 0.12,
          wr.y + handLen * 1.04,
          wr.x - side * wBot * 0.52,
          wr.y + handLen * 0.86
        );
        // Thumb cleft & tucked inner thumb toward wrist
        ctx.quadraticCurveTo(
          wr.x - side * wBot * 0.72,
          wr.y + handLen * 0.58,
          wr.x - side * wBot * 1.06,
          wr.y + handLen * 0.52
        );
        ctx.quadraticCurveTo(
          wr.x - side * wBot * 1.12,
          wr.y + handLen * 0.26,
          wr.x - side * wBot * 0.78,
          wr.y
        );
        ctx.bezierCurveTo(
          wr.x - side * wBot * 0.76,
          (elb.y + wr.y) * 0.5,
          elb.x - side * wMid * 0.74,
          elb.y + hr * 0.08,
          elb.x - side * wMid * 0.78,
          elb.y
        );
        ctx.bezierCurveTo(
          elb.x - side * wMid * 0.68,
          (delt.y + elb.y) * 0.5,
          rig.cx + side * f.bustHalf * 0.94,
          j.bustY - hr * 0.14,
          rig.cx + side * f.bustHalf * 0.82,
          j.bustY - hr * 0.02
        );
      }

      ctx.fillStyle = armGrad;
      ctx.beginPath();
      traceArmOuter();
      ctx.lineTo(rig.cx + side * f.neckHalf * 0.4, j.neckBase.y + hr * 0.2);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = rgba(skin.shadow, 0.44);
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      traceArmOuter();
      ctx.stroke();

      // Sims 4 Alpha CC Arm, Elbow, Forearm & Hand Anatomical Shading
      // Deltoid-to-bicep separation + outer upper-arm & forearm highlight ribbon
      ctx.strokeStyle = rgba(skin.shadow, 0.12 + armDefVal * 0.18 + armMuscVal * 0.14);
      ctx.lineWidth = Math.max(0.8, hr * 0.022);
      ctx.beginPath();
      ctx.moveTo(delt.x - side * wTop * 0.10, delt.y + hr * 0.06);
      ctx.quadraticCurveTo(delt.x + side * wTop * 0.08, delt.y + hr * 0.26, delt.x - side * wTop * 0.02, (delt.y + elb.y) * 0.52);
      ctx.stroke();

      const bicepHl = ctx.createLinearGradient(delt.x, delt.y, elb.x + side * wMid * 0.4, elb.y);
      bicepHl.addColorStop(0, rgba(armHlHex, 0.24 + armDefVal * 0.18));
      bicepHl.addColorStop(0.6, rgba(skin.highlight, 0.14));
      bicepHl.addColorStop(1, rgba(skin.highlight, 0));
      ctx.strokeStyle = bicepHl;
      ctx.lineWidth = Math.max(1.4, wMid * 0.36);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(delt.x + side * wTop * 0.14, delt.y + hr * 0.04);
      ctx.quadraticCurveTo((delt.x + elb.x) * 0.5 + side * wMid * 0.24, (delt.y + elb.y) * 0.5, elb.x + side * wMid * 0.32, elb.y - hr * 0.08);
      ctx.stroke();

      // Antecubital inner elbow warmth & crease + outer elbow olecranon highlight
      const elbBlush = ctx.createRadialGradient(elb.x - side * wMid * 0.10, elb.y, 1, elb.x - side * wMid * 0.10, elb.y, wMid * 0.95);
      elbBlush.addColorStop(0, rgba(skin.blush || '#df8b82', 0.16 + armDefVal * 0.14));
      elbBlush.addColorStop(1, rgba(skin.shadow, 0));
      ctx.fillStyle = elbBlush;
      ctx.beginPath();
      ctx.ellipse(elb.x - side * wMid * 0.06, elb.y, wMid * 0.72, hr * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = rgba(skin.shadow, 0.22 + armDefVal * 0.22);
      ctx.lineWidth = Math.max(0.75, hr * 0.018);
      ctx.beginPath();
      ctx.moveTo(elb.x - side * wMid * 0.54, elb.y + hr * 0.03);
      ctx.quadraticCurveTo(elb.x - side * wMid * 0.08, elb.y - hr * 0.04, elb.x + side * wMid * 0.34, elb.y + hr * 0.04);
      ctx.stroke();

      // Brachioradialis forearm highlight + ulnar styloid wrist bone gleam & carpal crease
      ctx.strokeStyle = rgba(armHlHex, 0.18 + armDefVal * 0.20);
      ctx.lineWidth = Math.max(1.1, wBot * 0.34);
      ctx.beginPath();
      ctx.moveTo(elb.x + side * wMid * 0.44, elb.y + hr * 0.08);
      ctx.quadraticCurveTo(wr.x + side * wBot * 0.36, (elb.y + wr.y) * 0.52, wr.x + side * wBot * 0.34, wr.y - hr * 0.05);
      ctx.stroke();

      ctx.strokeStyle = rgba(skin.shadow, 0.18 + armDefVal * 0.16);
      ctx.lineWidth = Math.max(0.65, hr * 0.014);
      ctx.beginPath();
      ctx.moveTo(wr.x - side * wBot * 0.56, wr.y);
      ctx.quadraticCurveTo(wr.x, wr.y + hr * 0.022, wr.x + side * wBot * 0.56, wr.y);
      ctx.stroke();

      ctx.fillStyle = rgba(armHlHex, 0.28 + armDefVal * 0.22);
      ctx.beginPath();
      ctx.arc(wr.x + side * wBot * 0.52, wr.y - hr * 0.02, Math.max(1.4, wBot * 0.22), 0, Math.PI * 2);
      ctx.fill();

      // Subtle knuckle blush, metacarpal highlights & finger-cleft creases
      const knuckBlush = ctx.createRadialGradient(wr.x + side * wBot * 0.08, wr.y + handLen * 0.52, 1, wr.x + side * wBot * 0.08, wr.y + handLen * 0.52, wBot * 1.15);
      knuckBlush.addColorStop(0, rgba(skin.blush || '#df8b82', 0.14 + armDefVal * 0.12));
      knuckBlush.addColorStop(1, rgba(skin.shadow, 0));
      ctx.fillStyle = knuckBlush;
      ctx.beginPath();
      ctx.ellipse(wr.x + side * wBot * 0.08, wr.y + handLen * 0.52, wBot * 0.85, handLen * 0.28, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = rgba(skin.shadow, 0.26);
      ctx.lineWidth = Math.max(0.55, hr * 0.012);
      [0.42, 0.02, -0.34].forEach(function (foff, idx) {
        const fx = wr.x + side * wBot * foff;
        const fyTop = wr.y + handLen * (0.64 - idx * 0.02);
        const fyBot = wr.y + handLen * (0.90 - (idx === 0 ? 0.06 : idx === 2 ? 0.04 : 0));
        ctx.beginPath();
        ctx.moveTo(fx, fyTop);
        ctx.lineTo(fx - side * wBot * 0.08, fyBot);
        ctx.stroke();
      });

      // Step 5 overlays on arms & hands: Body Oil sheen ribbon, Arm/Hand Vitiligo, Arm Freckles, Forearm Duel Scar
      if (oilSheen > 0.05) {
        ctx.strokeStyle = rgba('#ffffff', 0.22 * oilSheen);
        ctx.lineWidth = Math.max(1.2, wMid * 0.20);
        ctx.beginPath();
        ctx.moveTo(delt.x + side * wTop * 0.18, delt.y + hr * 0.02);
        ctx.quadraticCurveTo((delt.x + elb.x) * 0.5 + side * wMid * 0.28, (delt.y + elb.y) * 0.5, elb.x + side * wMid * 0.36, elb.y - hr * 0.04);
        ctx.stroke();
      }

      if (vitMode !== 'none') {
        if (vitMode === 'symmetric-limbs' || side < 0 || vitMode === 'editorial-bi-tone') {
          drawVitPatch2D(wr.x + side * wBot * 0.06, wr.y + handLen * 0.45, wBot * 0.84, handLen * 0.32, 0);
          drawVitPatch2D(elb.x + side * wMid * 0.14, elb.y - hr * 0.04, wMid * 0.62, hr * 0.20, side * 0.18);
        }
        if (vitMode === 'editorial-bi-tone' && side > 0) {
          drawVitPatch2D(delt.x + side * wTop * 0.06, delt.y + hr * 0.16, wTop * 0.68, hr * 0.32, -0.2);
          drawVitPatch2D((elb.x + wr.x) * 0.5 + side * wBot * 0.16, (elb.y + wr.y) * 0.5, wBot * 0.64, hr * 0.36, 0.12);
        }
      }

      if (bFreckleMode === 'sun-dusted' || bFreckleMode === 'full-body') {
        const fColA = mixHex(skin.shadow, '#7c4423', 0.48);
        const fColB = mixHex(skin.shadow, '#9c6239', 0.36);
        for (let afi = 0; afi < 12; afi++) {
          const t = (afi + 0.5) / 12;
          const ax = delt.x + (wr.x - delt.x) * t + Math.sin(afi * 13.7 + side) * wMid * 0.42;
          const ay = delt.y + (wr.y - delt.y) * t + Math.cos(afi * 7.3) * hr * 0.08;
          ctx.fillStyle = rgba(afi % 2 === 0 ? fColA : fColB, 0.34 + (afi % 3) * 0.08);
          ctx.beginPath();
          ctx.arc(ax, ay, Math.max(0.5, hr * 0.011), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (bScarMode === 'forearm-duel' && side < 0) {
        const fxMid = (elb.x + wr.x) * 0.5;
        const fyMid = (elb.y + wr.y) * 0.5;
        drawBodyScar2D(fxMid - wBot * 0.45, fyMid - hr * 0.16, fxMid, fyMid, fxMid + wBot * 0.42, fyMid + hr * 0.18, hr * 0.022);
      }
    }

    drawArmBehind(-1);
    drawArmBehind(1);

    // Layer B: Multi-Station Sculpted Torso (Chest -> Ribcage -> Waist -> High Hip Shelf -> Lower Hip)
    const neckHalf = f.neckHalf;
    const bodyGrad = ctx.createRadialGradient(
      rig.cx - f.bustHalf * 0.22,
      j.clavicleY + hr * 0.35,
      hr * 0.18,
      rig.cx,
      j.waistL.y,
      Math.max(f.shoulderHalf, f.hipHalf) * 2.1
    );
    bodyGrad.addColorStop(0, skin.highlight);
    bodyGrad.addColorStop(0.55, skin.base);
    bodyGrad.addColorStop(1, skin.shadow);

    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(rig.cx - neckHalf, j.chin.y - hr * 0.28);
    ctx.bezierCurveTo(
      rig.cx - neckHalf * 0.96,
      j.neckBase.y - hr * 0.14,
      rig.cx - f.shoulderHalf * 0.68,
      j.neckBase.y + hr * 0.26,
      rig.cx - f.bustHalf * 0.96,
      j.bustY - hr * 0.12
    );
    // Bust -> natural waist
    ctx.bezierCurveTo(
      rig.cx - f.bustHalf * 0.92,
      (j.bustY + j.waistL.y) * 0.54,
      j.waistL.x,
      j.waistL.y - hr * 0.14,
      j.waistL.x,
      j.waistL.y
    );
    // Natural waist -> high hip shelf -> lower hip
    ctx.bezierCurveTo(
      j.waistL.x,
      j.waistL.y + hr * 0.18,
      j.highHipL.x,
      j.highHipL.y - hr * 0.14,
      j.highHipL.x,
      j.highHipL.y
    );
    ctx.bezierCurveTo(
      j.highHipL.x,
      j.highHipL.y + hr * 0.18,
      j.hipL.x,
      j.hipL.y - hr * 0.16,
      j.hipL.x,
      j.hipL.y + f.thighHalf * 0.32
    );
    ctx.quadraticCurveTo(rig.cx, j.hipR.y + f.thighHalf * 0.78, j.hipR.x, j.hipR.y + f.thighHalf * 0.32);
    ctx.bezierCurveTo(
      j.hipR.x,
      j.hipR.y - hr * 0.16,
      j.highHipR.x,
      j.highHipR.y + hr * 0.18,
      j.highHipR.x,
      j.highHipR.y
    );
    ctx.bezierCurveTo(
      j.highHipR.x,
      j.highHipR.y - hr * 0.14,
      j.waistR.x,
      j.waistR.y + hr * 0.18,
      j.waistR.x,
      j.waistR.y
    );
    ctx.bezierCurveTo(
      j.waistR.x,
      j.waistR.y - hr * 0.14,
      rig.cx + f.bustHalf * 0.92,
      (j.bustY + j.waistR.y) * 0.54,
      rig.cx + f.bustHalf * 0.96,
      j.bustY - hr * 0.12
    );
    ctx.bezierCurveTo(
      rig.cx + f.shoulderHalf * 0.68,
      j.neckBase.y + hr * 0.26,
      rig.cx + neckHalf * 0.96,
      j.neckBase.y - hr * 0.14,
      rig.cx + neckHalf,
      j.chin.y - hr * 0.28
    );
    ctx.closePath();
    ctx.fill();

    // Subtle torso side strokes (neck sides & ribcage-to-hip curve; zero seam across shoulders)
    ctx.strokeStyle = rgba(skin.shadow, 0.45);
    ctx.lineWidth = 0.9;
    [-1, 1].forEach(function (side) {
      ctx.beginPath();
      ctx.moveTo(rig.cx + side * neckHalf, j.chin.y - hr * 0.28);
      ctx.lineTo(rig.cx + side * neckHalf * 0.96, j.neckBase.y - hr * 0.14);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(rig.cx + side * f.bustHalf * 0.95, j.bustY - hr * 0.08);
      ctx.bezierCurveTo(
        rig.cx + side * f.bustHalf * 0.92,
        (j.bustY + j.waistL.y) * 0.54,
        rig.cx + side * f.waistHalf,
        j.waistL.y - hr * 0.14,
        rig.cx + side * f.waistHalf,
        j.waistL.y
      );
      ctx.bezierCurveTo(
        rig.cx + side * f.waistHalf,
        j.waistL.y + hr * 0.18,
        rig.cx + side * f.highHipHalf,
        j.highHipL.y - hr * 0.14,
        rig.cx + side * f.highHipHalf,
        j.highHipL.y
      );
      ctx.bezierCurveTo(
        rig.cx + side * f.highHipHalf,
        j.highHipL.y + hr * 0.18,
        rig.cx + side * f.hipHalf,
        j.hipL.y - hr * 0.16,
        rig.cx + side * f.hipHalf,
        j.hipL.y + f.thighHalf * 0.32
      );
      ctx.stroke();
    });

    // 4. Sims 4 Alpha CC Neck Tendons, Throat Notch, Collarbones & Deltoid Shoulder Caps
    const clavDef = clamp((f.collarboneDef !== undefined ? f.collarboneDef : 0.62) * (1 - (rig.config.sliders.fat || 0) * 0.34), 0.12, 1.05);
    const bodyHlHex = (skin && skin.highlighterHex) || skin.highlight;
    const bodyHlAlpha = clamp(((skin && skin.highlightIntensity !== undefined ? skin.highlightIntensity : 0.56) * 0.48 + clavDef * 0.34) * (skin && skin.skinFinish === 'dewy' ? 1.18 : 1.0) * (1 + oilSheen * 0.42), 0.12, 0.88);

    // Jaw-to-neck warm ambient cast shadow + lateral neck subsurface depth
    const chinShadow = ctx.createLinearGradient(0, j.chin.y - hr * 0.12, 0, j.neckBase.y + hr * 0.28);
    chinShadow.addColorStop(0, rgba(skin.shadow, 0.66));
    chinShadow.addColorStop(0.55, rgba(skin.shadow, 0.24));
    chinShadow.addColorStop(1, rgba(skin.shadow, 0));
    ctx.fillStyle = chinShadow;
    ctx.beginPath();
    ctx.ellipse(rig.cx, j.chin.y + hr * 0.16, neckHalf * 0.98, hr * 0.38, 0, 0, Math.PI * 2);
    ctx.fill();

    // Central throat light column & sternocleidomastoid (SCM) diagonal V-tendons
    const throatCenterY = (j.chin.y + j.neckBase.y) * 0.54;
    const throatGlow = ctx.createRadialGradient(rig.cx, throatCenterY, hr * 0.04, rig.cx, throatCenterY, neckHalf * 0.86);
    throatGlow.addColorStop(0, rgba(skin.highlight, 0.26));
    throatGlow.addColorStop(1, rgba(skin.highlight, 0));
    ctx.fillStyle = throatGlow;
    ctx.beginPath();
    ctx.ellipse(rig.cx, throatCenterY, neckHalf * 0.42, hr * 0.26, 0, 0, Math.PI * 2);
    ctx.fill();

    [-1, 1].forEach(function (side) {
      // Lateral neck hollow behind SCM muscle cord
      const sideGrad = ctx.createLinearGradient(rig.cx + side * neckHalf * 0.35, j.neck.y, rig.cx + side * neckHalf * 1.05, j.neckBase.y);
      sideGrad.addColorStop(0, rgba(skin.shadow, 0.04));
      sideGrad.addColorStop(0.5, rgba(skin.shadow, 0.26));
      sideGrad.addColorStop(1, rgba(skin.shadow, 0.06));
      ctx.fillStyle = sideGrad;
      ctx.beginPath();
      ctx.ellipse(rig.cx + side * neckHalf * 0.64, throatCenterY, neckHalf * 0.34, hr * 0.32, side * -0.18, 0, Math.PI * 2);
      ctx.fill();

      // Sternocleidomastoid (SCM) diagonal V-tendon shadow + crest highlight
      const scmTopX = rig.cx + side * neckHalf * 0.84;
      const scmTopY = j.chin.y - hr * 0.06;
      const scmBotX = rig.cx + side * hr * 0.11;
      const scmBotY = j.clavicleY + hr * 0.08;
      ctx.strokeStyle = rgba(skin.shadow, 0.18 + clavDef * 0.18);
      ctx.lineWidth = Math.max(0.9, hr * 0.032);
      ctx.beginPath();
      ctx.moveTo(scmTopX, scmTopY);
      ctx.quadraticCurveTo(rig.cx + side * neckHalf * 0.46, j.neckBase.y - hr * 0.04, scmBotX, scmBotY);
      ctx.stroke();

      ctx.strokeStyle = rgba(skin.highlight, 0.16 + clavDef * 0.16);
      ctx.lineWidth = Math.max(0.7, hr * 0.020);
      ctx.beginPath();
      ctx.moveTo(scmTopX - side * hr * 0.03, scmTopY + hr * 0.03);
      ctx.quadraticCurveTo(rig.cx + side * neckHalf * 0.39, j.neckBase.y - hr * 0.04, scmBotX - side * hr * 0.02, scmBotY);
      ctx.stroke();

      // Trapezius slope gradient + subtle shoulder cap specular gleam
      const trapShad = ctx.createRadialGradient(
        rig.cx + side * f.shoulderHalf * 0.48,
        j.neckBase.y + hr * 0.10,
        hr * 0.06,
        rig.cx + side * f.shoulderHalf * 0.48,
        j.neckBase.y + hr * 0.14,
        f.shoulderHalf * 0.42
      );
      trapShad.addColorStop(0, rgba(skin.shadow, 0.22));
      trapShad.addColorStop(1, rgba(skin.shadow, 0));
      ctx.fillStyle = trapShad;
      ctx.beginPath();
      ctx.ellipse(rig.cx + side * f.shoulderHalf * 0.46, j.neckBase.y + hr * 0.12, f.shoulderHalf * 0.34, hr * 0.14, side * 0.26, 0, Math.PI * 2);
      ctx.fill();

      const deltSpot = side < 0 ? j.deltoidL : j.deltoidR;
      const shSpot = side < 0 ? j.shoulderL : j.shoulderR;
      const capX = (shSpot.x + deltSpot.x) * 0.5;
      const capY = shSpot.y + hr * 0.14;
      const deltHl = ctx.createRadialGradient(capX, capY, 1, capX, capY, f.armThickness * 1.12);
      deltHl.addColorStop(0, rgba(bodyHlHex, bodyHlAlpha * 0.56));
      deltHl.addColorStop(0.65, rgba(skin.highlight, bodyHlAlpha * 0.24));
      deltHl.addColorStop(1, rgba(skin.highlight, 0));
      ctx.fillStyle = deltHl;
      ctx.beginPath();
      ctx.ellipse(capX, capY, f.armThickness * 0.85, f.armThickness * 1.12, side * 0.28, 0, Math.PI * 2);
      ctx.fill();

      // Anterior axillary (shoulder-to-bust) crease anchoring upper arm cleanly to torso
      ctx.strokeStyle = rgba(skin.shadow, 0.28);
      ctx.lineWidth = Math.max(0.8, hr * 0.024);
      ctx.beginPath();
      ctx.moveTo(rig.cx + side * f.shoulderHalf * 0.82, j.clavicleY + hr * 0.20);
      ctx.quadraticCurveTo(rig.cx + side * f.bustHalf * 0.90, j.bustY - hr * 0.20, rig.cx + side * f.bustHalf * 0.93, j.bustY - hr * 0.02);
      ctx.stroke();
    });

    // Suprasternal (jugular) throat hollow between inner collarbone heads
    const notchY = j.clavicleY + hr * 0.10;
    const notchGrad = ctx.createRadialGradient(rig.cx, notchY, hr * 0.01, rig.cx, notchY + hr * 0.02, hr * 0.16);
    notchGrad.addColorStop(0, rgba(skin.shadow, 0.34 + clavDef * 0.30));
    notchGrad.addColorStop(0.62, rgba(skin.shadow, 0.14 + clavDef * 0.14));
    notchGrad.addColorStop(1, rgba(skin.shadow, 0));
    ctx.fillStyle = notchGrad;
    ctx.beginPath();
    ctx.ellipse(rig.cx, notchY + hr * 0.01, hr * 0.15, hr * 0.11, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sculpted S-curve Collarbones: supraclavicular hollow shadow -> specular bone crest -> under-clavicle shadow
    [-1, 1].forEach(function (side) {
      const cX0 = rig.cx + side * hr * 0.12;
      const cY0 = j.clavicleY + hr * 0.13;
      const cMidX = rig.cx + side * f.shoulderHalf * 0.44;
      const cMidY = j.clavicleY + hr * 0.03;
      const cX1 = rig.cx + side * f.shoulderHalf * 0.78;
      const cY1 = j.clavicleY + hr * 0.11;

      // Supraclavicular fossa (hollow above bone)
      const fossaGrad = ctx.createRadialGradient(cMidX, cMidY - hr * 0.06, hr * 0.02, cMidX, cMidY - hr * 0.06, f.shoulderHalf * 0.32);
      fossaGrad.addColorStop(0, rgba(skin.shadow, 0.18 + clavDef * 0.22));
      fossaGrad.addColorStop(1, rgba(skin.shadow, 0));
      ctx.fillStyle = fossaGrad;
      ctx.beginPath();
      ctx.ellipse(cMidX, cMidY - hr * 0.05, f.shoulderHalf * 0.30, hr * 0.075, side * -0.10, 0, Math.PI * 2);
      ctx.fill();

      // Soft under-clavicle shadow arc
      ctx.strokeStyle = rgba(skin.shadow, 0.24 + clavDef * 0.32);
      ctx.lineWidth = Math.max(1.1, hr * (0.028 + clavDef * 0.018));
      ctx.beginPath();
      ctx.moveTo(cX0, cY0 + hr * 0.022);
      ctx.bezierCurveTo(cX0 + side * f.shoulderHalf * 0.18, cY0 - hr * 0.04, cMidX + side * f.shoulderHalf * 0.18, cMidY + hr * 0.01, cX1, cY1 + hr * 0.015);
      ctx.stroke();

      // Crisp specular bone highlight crest right along collarbone ridge
      ctx.strokeStyle = rgba(bodyHlHex, bodyHlAlpha * (0.62 + clavDef * 0.45));
      ctx.lineWidth = Math.max(0.8, hr * (0.018 + clavDef * 0.014));
      ctx.beginPath();
      ctx.moveTo(cX0 + side * hr * 0.02, cY0 - hr * 0.006);
      ctx.bezierCurveTo(cX0 + side * f.shoulderHalf * 0.18, cY0 - hr * 0.065, cMidX + side * f.shoulderHalf * 0.18, cMidY - hr * 0.018, cX1 - side * hr * 0.03, cY1 - hr * 0.008);
      ctx.stroke();
    });

    // 4B. Sims 4 Alpha CC Upper Chest, Sternum, Ribcage, Waist & Abdomen Shading
    const isMasc = rig.config.bodyType === 'tailored-masc' || Boolean(skin && skin.isMale);
    const isChildBody = rig.age && rig.age.id === 'child';
    const tDef = clamp(
      (f.torsoDef !== undefined ? f.torsoDef : 0.56) *
      (1 - (rig.config.sliders.fat || 0) * 0.34) *
      (isChildBody ? 0.32 : 1.0),
      0.10,
      1.05
    );
    const muscAmt = clamp((rig.config.sliders.muscle || 0.18) * (1 - (rig.config.sliders.fat || 0) * 0.38), 0, 1);

    // Upper sternum gleam & central chest trough
    const sternTopY = j.clavicleY + hr * 0.22;
    const sternBotY = j.bustY + hr * 0.36;
    const sternHl = ctx.createLinearGradient(0, sternTopY, 0, j.bustY + hr * 0.12);
    sternHl.addColorStop(0, rgba(bodyHlHex, bodyHlAlpha * 0.42));
    sternHl.addColorStop(0.55, rgba(skin.highlight, bodyHlAlpha * 0.24));
    sternHl.addColorStop(1, rgba(skin.highlight, 0));
    ctx.fillStyle = sternHl;
    ctx.beginPath();
    ctx.ellipse(rig.cx, (sternTopY + j.bustY) * 0.5, hr * 0.22, (j.bustY - sternTopY) * 0.72, 0, 0, Math.PI * 2);
    ctx.fill();

    if (!isChildBody) {
      const cleftGrad = ctx.createLinearGradient(0, j.bustY - hr * 0.14, 0, sternBotY);
      cleftGrad.addColorStop(0, rgba(skin.shadow, 0));
      cleftGrad.addColorStop(0.45, rgba(skin.shadow, (isMasc ? 0.18 : 0.24) + tDef * 0.18));
      cleftGrad.addColorStop(1, rgba(skin.shadow, 0));
      ctx.fillStyle = cleftGrad;
      ctx.beginPath();
      ctx.ellipse(rig.cx, j.bustY + hr * 0.14, hr * (isMasc ? 0.11 : 0.085), hr * 0.26, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Symmetrical upper chest / rounded teardrop bust highlights & sub-pectoral / costal arch contour
    [-1, 1].forEach(function (side) {
      const pecX = rig.cx + side * f.bustHalf * 0.46;
      const pecY = j.bustY + (isMasc || isChildBody ? -hr * 0.02 : hr * 0.03);
      const pecHl = ctx.createRadialGradient(pecX, pecY, 1, pecX, pecY, f.bustHalf * 0.46);
      pecHl.addColorStop(0, rgba(bodyHlHex, bodyHlAlpha * (isChildBody ? 0.22 : 0.46)));
      pecHl.addColorStop(0.62, rgba(skin.highlight, 0.14));
      pecHl.addColorStop(1, rgba(skin.highlight, 0));
      ctx.fillStyle = pecHl;
      ctx.beginPath();
      ctx.ellipse(pecX, pecY, f.bustHalf * 0.36, hr * (isMasc || isChildBody ? 0.20 : 0.24), side * -0.10, 0, Math.PI * 2);
      ctx.fill();

      if (!isChildBody) {
        // Under-bust / lower pectoral teardrop arc shadow
        ctx.strokeStyle = rgba(skin.shadow, (isMasc ? 0.24 : 0.22) + tDef * 0.20);
        ctx.lineWidth = Math.max(0.95, hr * (0.026 + tDef * 0.012));
        ctx.beginPath();
        ctx.moveTo(rig.cx + side * hr * 0.12, j.bustY + hr * 0.20);
        ctx.quadraticCurveTo(
          rig.cx + side * f.bustHalf * 0.54,
          j.bustY + hr * (isMasc ? 0.28 : 0.36),
          rig.cx + side * f.bustHalf * 0.85,
          j.bustY + hr * 0.07
        );
        ctx.stroke();

        // Lateral hip / upper glute curve highlight
        const hipHlX = rig.cx + side * f.hipHalf * 0.62;
        const hipHlY = j.hipL.y + hr * 0.06;
        const hipHl = ctx.createRadialGradient(hipHlX, hipHlY, 1, hipHlX, hipHlY, f.hipHalf * 0.36);
        hipHl.addColorStop(0, rgba(bodyHlHex, bodyHlAlpha * (isMasc ? 0.16 : 0.30)));
        hipHl.addColorStop(1, rgba(skin.highlight, 0));
        ctx.fillStyle = hipHl;
        ctx.beginPath();
        ctx.ellipse(hipHlX, hipHlY, f.hipHalf * 0.28, hr * 0.32, side * 0.12, 0, Math.PI * 2);
        ctx.fill();

        // Costal arch (ribcage border) & oblique / serratus flank contour
        const ribY0 = j.bustY + hr * 0.36;
        const ribY1 = j.waistL.y - hr * 0.12;
        ctx.strokeStyle = rgba(skin.shadow, 0.10 + tDef * 0.18);
        ctx.lineWidth = Math.max(0.8, hr * 0.024);
        ctx.beginPath();
        ctx.moveTo(rig.cx + side * hr * 0.08, ribY0);
        ctx.quadraticCurveTo(
          rig.cx + side * f.waistHalf * 0.54,
          (ribY0 + ribY1) * 0.5 + hr * 0.06,
          rig.cx + side * f.waistHalf * 0.84,
          ribY1
        );
        ctx.stroke();

        // Linea semilunaris (gentle vertical ab-border & waist highlight)
        if (tDef > 0.22 || muscAmt > 0.15) {
          const abAlpha = clamp(tDef * 0.18 + muscAmt * 0.22, 0.05, 0.34);
          ctx.strokeStyle = rgba(skin.shadow, abAlpha);
          ctx.lineWidth = Math.max(0.8, hr * 0.022);
          ctx.beginPath();
          ctx.moveTo(rig.cx + side * f.waistHalf * 0.38, j.bustY + hr * 0.44);
          ctx.quadraticCurveTo(
            rig.cx + side * f.waistHalf * 0.46,
            j.waistL.y,
            rig.cx + side * f.waistHalf * 0.34,
            j.highHipL.y - hr * 0.06
          );
          ctx.stroke();
        }
      }

      // Lateral rib-to-waist ambient contour shadow
      const flankX = rig.cx + side * ((f.bustHalf + f.waistHalf) * 0.46);
      const flankGrad = ctx.createLinearGradient(rig.cx + side * f.waistHalf * 0.52, j.waistL.y, rig.cx + side * f.waistHalf * 1.02, j.waistL.y);
      flankGrad.addColorStop(0, rgba(skin.shadow, 0));
      flankGrad.addColorStop(1, rgba(skin.shadow, 0.20 + tDef * 0.12));
      ctx.fillStyle = flankGrad;
      ctx.beginPath();
      ctx.ellipse(flankX, (j.bustY + j.highHipL.y) * 0.52, f.waistHalf * 0.28, hr * 0.56, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Solar plexus soft hollow + linea alba center vertical groove down to navel
    if (!isChildBody) {
      const solarY = j.bustY + hr * 0.44;
      const solarGrad = ctx.createRadialGradient(rig.cx, solarY, 1, rig.cx, solarY, hr * 0.18);
      solarGrad.addColorStop(0, rgba(skin.shadow, 0.14 + tDef * 0.16));
      solarGrad.addColorStop(1, rgba(skin.shadow, 0));
      ctx.fillStyle = solarGrad;
      ctx.beginPath();
      ctx.ellipse(rig.cx, solarY, hr * 0.14, hr * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = rgba(skin.shadow, 0.10 + tDef * 0.16);
      ctx.lineWidth = Math.max(0.75, hr * 0.018);
      ctx.beginPath();
      ctx.moveTo(rig.cx, solarY);
      ctx.lineTo(rig.cx, j.waistL.y + hr * 0.14);
      ctx.stroke();
    }

    // Center torso skin highlight (smooth toned abdomen, zero potbelly dome)
    const midGlow = ctx.createRadialGradient(
      rig.cx,
      j.waistL.y + hr * 0.10,
      hr * 0.04,
      rig.cx,
      j.waistL.y + hr * 0.14,
      f.waistHalf * 0.56
    );
    midGlow.addColorStop(0, rgba(skin.highlight, bodyHlAlpha * 0.32));
    midGlow.addColorStop(1, rgba(skin.highlight, 0));
    ctx.fillStyle = midGlow;
    ctx.beginPath();
    ctx.ellipse(rig.cx, j.waistL.y + hr * 0.12, f.waistHalf * 0.44, hr * 0.38, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sculpted Navel (hood shadow + recessed core + soft bottom rim gleam)
    const navY = j.waistL.y + hr * 0.18;
    ctx.fillStyle = rgba(skin.shadow, 0.36 + tDef * 0.16);
    ctx.beginPath();
    ctx.ellipse(rig.cx, navY, hr * 0.032, hr * 0.048, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = rgba(bodyHlHex, bodyHlAlpha * 0.46);
    ctx.lineWidth = Math.max(0.6, hr * 0.015);
    ctx.beginPath();
    ctx.arc(rig.cx, navY + hr * 0.008, hr * 0.038, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();

    // 4C. Step 5 Body Skin Overlay & Details on Torso, Chest & Neck (Oil Sheen, Vitiligo, Freckles, Scars)
    if (oilSheen > 0.05) {
      [-1, 1].forEach(function (side) {
        const clavY0 = j.clavicleY + hr * 0.11;
        ctx.strokeStyle = rgba('#ffffff', 0.30 * oilSheen);
        ctx.lineWidth = Math.max(1.0, hr * 0.034);
        ctx.beginPath();
        ctx.moveTo(rig.cx + side * hr * 0.15, clavY0 - hr * 0.01);
        ctx.quadraticCurveTo(rig.cx + side * f.shoulderHalf * 0.44, j.clavicleY + hr * 0.01, rig.cx + side * f.shoulderHalf * 0.74, clavY0 - hr * 0.01);
        ctx.stroke();

        const pecOil = ctx.createRadialGradient(rig.cx + side * f.bustHalf * 0.42, j.bustY - hr * 0.05, 1, rig.cx + side * f.bustHalf * 0.42, j.bustY - hr * 0.05, f.bustHalf * 0.36);
        pecOil.addColorStop(0, rgba('#ffffff', 0.24 * oilSheen));
        pecOil.addColorStop(1, rgba('#ffffff', 0));
        ctx.fillStyle = pecOil;
        ctx.beginPath();
        ctx.ellipse(rig.cx + side * f.bustHalf * 0.42, j.bustY - hr * 0.05, f.bustHalf * 0.30, hr * 0.14, side * -0.15, 0, Math.PI * 2);
        ctx.fill();
      });

      const sternOil = ctx.createLinearGradient(0, j.clavicleY + hr * 0.16, 0, j.bustY + hr * 0.22);
      sternOil.addColorStop(0, rgba('#ffffff', 0.24 * oilSheen));
      sternOil.addColorStop(1, rgba('#ffffff', 0));
      ctx.fillStyle = sternOil;
      ctx.beginPath();
      ctx.ellipse(rig.cx, (j.clavicleY + j.bustY) * 0.52, hr * 0.16, hr * 0.34, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    if (vitMode !== 'none') {
      if (vitMode === 'gentle-patches' || vitMode === 'editorial-bi-tone') {
        drawVitPatch2D(rig.cx - hr * 0.24, j.clavicleY + hr * 0.16, f.shoulderHalf * 0.28, hr * 0.22, -0.2);
        drawVitPatch2D(rig.cx + f.bustHalf * 0.38, j.bustY - hr * 0.16, f.bustHalf * 0.32, hr * 0.24, 0.22);
        drawVitPatch2D(rig.cx + f.waistHalf * 0.28, j.waistL.y + hr * 0.14, f.waistHalf * 0.30, hr * 0.22, -0.15);
      }
      if (vitMode === 'editorial-bi-tone') {
        drawVitPatch2D(rig.cx - neckHalf * 0.55, (j.chin.y + j.neckBase.y) * 0.56, neckHalf * 0.62, hr * 0.24, 0.18);
        drawVitPatch2D(rig.cx - f.bustHalf * 0.44, j.bustY + hr * 0.22, f.bustHalf * 0.28, hr * 0.26, -0.1);
      }
    }

    if (bFreckleMode !== 'none') {
      const fColA = mixHex(skin.shadow, '#7c4423', 0.48);
      const fColB = mixHex(skin.shadow, '#9c6239', 0.36);
      const tfCount = bFreckleMode === 'shoulders-chest' ? 24 : bFreckleMode === 'sun-dusted' ? 36 : 44;
      for (let tfi = 0; tfi < tfCount; tfi++) {
        const s1 = Math.sin(tfi * 21.7 + 0.4);
        const s2 = Math.cos(tfi * 13.3 + 0.9);
        const fx = rig.cx + s1 * f.shoulderHalf * 0.72;
        const spanBot = bFreckleMode === 'shoulders-chest' ? j.bustY + hr * 0.08 : j.waistL.y + hr * 0.16;
        const fy = j.neckBase.y + hr * 0.18 + ((s2 + 1) * 0.5) * Math.max(hr * 0.35, spanBot - j.neckBase.y);
        ctx.fillStyle = rgba(tfi % 2 === 0 ? fColA : fColB, 0.34 + (tfi % 3) * 0.07);
        ctx.beginPath();
        ctx.arc(fx, fy, Math.max(0.5, hr * 0.011 + (tfi % 2) * hr * 0.003), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (bScarMode === 'collar-mark') {
      drawBodyScar2D(rig.cx + hr * 0.24, j.clavicleY + hr * 0.08, rig.cx + f.shoulderHalf * 0.46, j.clavicleY + hr * 0.16, rig.cx + f.shoulderHalf * 0.68, j.clavicleY + hr * 0.04, hr * 0.024);
    } else if (bScarMode === 'rib-crescent') {
      drawBodyScar2D(rig.cx - f.waistHalf * 0.62, j.bustY + hr * 0.36, rig.cx - f.waistHalf * 0.36, j.bustY + hr * 0.54, rig.cx - f.waistHalf * 0.12, j.waistL.y - hr * 0.04, hr * 0.024);
    } else if (bScarMode === 'shoulder-blade') {
      drawBodyScar2D(rig.cx - f.shoulderHalf * 0.58, j.neckBase.y + hr * 0.18, rig.cx - f.shoulderHalf * 0.68, j.clavicleY + hr * 0.18, rig.cx - f.shoulderHalf * 0.48, j.bustY - hr * 0.18, hr * 0.024);
    }

    // 5. Symmetrical Undergarments (child modest tank/shorts vs masculine boxers vs satin lingerie)

    if (isChildBody) {
      const tankGrad = ctx.createLinearGradient(rig.cx - f.bustHalf, j.bustY, rig.cx + f.bustHalf, j.hipL.y);
      tankGrad.addColorStop(0, '#f7eef4');
      tankGrad.addColorStop(1, '#e8dae6');

      // Modest camisole tank top
      ctx.strokeStyle = 'rgba(210, 185, 200, 0.9)';
      ctx.lineWidth = Math.max(1.2, hr * 0.042);
      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        ctx.moveTo(rig.cx + side * f.bustHalf * 0.56, j.bustY - hr * 0.22);
        ctx.lineTo(rig.cx + side * f.shoulderHalf * 0.52, j.neckBase.y + hr * 0.14);
        ctx.stroke();
      });

      ctx.fillStyle = tankGrad;
      ctx.beginPath();
      ctx.moveTo(rig.cx - f.bustHalf * 0.95, j.bustY - hr * 0.2);
      ctx.quadraticCurveTo(rig.cx, j.bustY + hr * 0.02, rig.cx + f.bustHalf * 0.95, j.bustY - hr * 0.2);
      ctx.lineTo(rig.cx + f.waistHalf * 0.98, j.waistR.y + hr * 0.18);
      ctx.quadraticCurveTo(rig.cx, j.waistL.y + hr * 0.28, rig.cx - f.waistHalf * 0.98, j.waistL.y + hr * 0.18);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(188, 160, 178, 0.7)';
      ctx.lineWidth = Math.max(0.85, hr * 0.025);
      ctx.stroke();

      // Modest lounge shorts
      const sTopY = j.highHipL.y - hr * 0.06;
      const sBotY = j.hipL.y + f.thighHalf * 0.95;
      ctx.fillStyle = '#d9e7f4';
      ctx.beginPath();
      ctx.moveTo(rig.cx - f.highHipHalf * 0.99, sTopY);
      ctx.lineTo(rig.cx + f.highHipHalf * 0.99, sTopY);
      ctx.lineTo(rig.cx + f.hipHalf * 1.01, sBotY);
      ctx.lineTo(rig.cx + hr * 0.12, sBotY);
      ctx.lineTo(rig.cx, j.hipL.y + f.thighHalf * 0.42);
      ctx.lineTo(rig.cx - hr * 0.12, sBotY);
      ctx.lineTo(rig.cx - f.hipHalf * 1.01, sBotY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(130, 162, 196, 0.72)';
      ctx.stroke();
    } else if (isMasc) {
      // Tailored charcoal-slate boxer-briefs
      const boxTopY = j.highHipL.y - hr * 0.06;
      const boxBotY = j.hipL.y + f.thighHalf * 0.88;
      const boxTopHalf = f.highHipHalf * 0.99;
      const boxSideHalf = f.hipHalf * 0.99;
      const boxGrad = ctx.createLinearGradient(rig.cx - boxSideHalf, boxTopY, rig.cx + boxSideHalf, boxBotY);
      boxGrad.addColorStop(0, '#1e2128');
      boxGrad.addColorStop(0.5, '#2d323c');
      boxGrad.addColorStop(1, '#1a1d24');

      ctx.fillStyle = boxGrad;
      ctx.beginPath();
      ctx.moveTo(rig.cx - boxTopHalf, boxTopY);
      ctx.quadraticCurveTo(rig.cx, boxTopY + hr * 0.14, rig.cx + boxTopHalf, boxTopY);
      ctx.lineTo(rig.cx + boxSideHalf, j.hipR.y + hr * 0.24);
      ctx.lineTo(rig.cx + boxSideHalf * 0.94, boxBotY);
      ctx.lineTo(rig.cx + hr * 0.12, boxBotY - hr * 0.04);
      ctx.lineTo(rig.cx, j.hipL.y + f.thighHalf * 0.42);
      ctx.lineTo(rig.cx - hr * 0.12, boxBotY - hr * 0.04);
      ctx.lineTo(rig.cx - boxSideHalf * 0.94, boxBotY);
      ctx.lineTo(rig.cx - boxSideHalf, j.hipL.y + hr * 0.24);
      ctx.closePath();
      ctx.fill();

      // Elastic waistband trim
      ctx.strokeStyle = 'rgba(204, 210, 224, 0.52)';
      ctx.lineWidth = Math.max(1.2, hr * 0.045);
      ctx.beginPath();
      ctx.moveTo(rig.cx - boxTopHalf, boxTopY + hr * 0.02);
      ctx.quadraticCurveTo(rig.cx, boxTopY + hr * 0.16, rig.cx + boxTopHalf, boxTopY + hr * 0.02);
      ctx.stroke();
    } else {
      const lingGrad = ctx.createLinearGradient(rig.cx - f.bustHalf, j.bustY, rig.cx + f.bustHalf, j.hipL.y);
      lingGrad.addColorStop(0, '#f4e6d8');
      lingGrad.addColorStop(0.5, '#fffaf4');
      lingGrad.addColorStop(1, '#dfd0c2');

      ctx.strokeStyle = 'rgba(220, 198, 175, 0.92)';
      ctx.lineWidth = Math.max(1.1, hr * 0.032);
      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        ctx.moveTo(rig.cx + side * f.bustHalf * 0.56, j.bustY - hr * 0.24);
        ctx.lineTo(rig.cx + side * f.shoulderHalf * 0.5, j.neckBase.y + hr * 0.14);
        ctx.stroke();
      });

      const braTopY = j.bustY - hr * 0.26;
      const braBotY = j.bustY + hr * 0.38;
      const braHalf = f.bustHalf * 0.98;
      ctx.fillStyle = lingGrad;
      ctx.beginPath();
      ctx.moveTo(rig.cx - braHalf, braTopY + hr * 0.08);
      ctx.quadraticCurveTo(rig.cx - braHalf * 0.5, braTopY - hr * 0.18, rig.cx, braTopY + hr * 0.26);
      ctx.quadraticCurveTo(rig.cx + braHalf * 0.5, braTopY - hr * 0.18, rig.cx + braHalf, braTopY + hr * 0.08);
      ctx.lineTo(rig.cx + braHalf * 0.93, braBotY);
      ctx.quadraticCurveTo(rig.cx + braHalf * 0.45, braBotY + hr * 0.08, rig.cx, braBotY - hr * 0.02);
      ctx.quadraticCurveTo(rig.cx - braHalf * 0.45, braBotY + hr * 0.08, rig.cx - braHalf * 0.93, braBotY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(184, 137, 56, 0.62)';
      ctx.lineWidth = Math.max(0.9, hr * 0.028);
      ctx.stroke();

      // High-Cut Satin Panties tracking high-hip & lower-hip width
      const pantTopY = j.highHipL.y - hr * 0.04;
      const pantBotY = j.hipL.y + f.thighHalf * 0.58;
      const pantTopHalf = f.highHipHalf * 0.99;
      const pantSideHalf = f.hipHalf * 0.98;
      ctx.fillStyle = lingGrad;
      ctx.beginPath();
      ctx.moveTo(rig.cx - pantTopHalf, pantTopY);
      ctx.quadraticCurveTo(rig.cx, pantTopY + hr * 0.22, rig.cx + pantTopHalf, pantTopY);
      ctx.lineTo(rig.cx + pantSideHalf, j.hipR.y + hr * 0.08);
      ctx.quadraticCurveTo(rig.cx + pantSideHalf * 0.32, j.hipR.y + f.thighHalf * 0.25, rig.cx + hr * 0.16, pantBotY);
      ctx.lineTo(rig.cx - hr * 0.16, pantBotY);
      ctx.quadraticCurveTo(rig.cx - pantSideHalf * 0.32, j.hipL.y + f.thighHalf * 0.25, rig.cx - pantSideHalf, j.hipL.y + hr * 0.08);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(184, 137, 56, 0.62)';
      ctx.lineWidth = Math.max(0.9, hr * 0.028);
      ctx.stroke();
    }

    ctx.restore();
  }

  window.CrownBodies = {
    BODY_TYPES: BODY_TYPES,
    AGE_LOOKS: AGE_LOOKS,
    SLIDER_LIMITS: SLIDER_LIMITS,
    createDefaultBody: createDefaultBody,
    clampBody: clampBody,
    computeRig: computeRig,
    drawBaseBody: drawBaseBody,
  };
})();
