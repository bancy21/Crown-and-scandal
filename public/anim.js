(function () {
  'use strict';

  function damp(cur, target, speed, dt) {
    return cur + (target - cur) * (1 - Math.exp(-speed * dt));
  }

  function dampAngle(cur, target, speed, dt) {
    let diff = (target - cur) % (Math.PI * 2);
    if (diff > Math.PI) diff -= Math.PI * 2;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return cur + diff * (1 - Math.exp(-speed * dt));
  }

  function setHeldProp(actor, activeKey) {
    if (!actor || !actor.heldProps) return;
    const keys = Object.keys(actor.heldProps);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (actor.heldProps[k]) {
        if (activeKey === 'paint' && (k === 'brush' || k === 'palette')) {
          actor.heldProps[k].visible = true;
        } else if (activeKey === 'work_examine' && (k === 'chart' || k === 'instrument')) {
          actor.heldProps[k].visible = true;
        } else {
          actor.heldProps[k].visible = (k === activeKey);
        }
      }
    }
  }

  function applyLocomotion(actor, dt, elapsedSec, walkPhase, moveWeight, baseLeg) {
    if (!actor) return;
    const t = elapsedSec || 0;
    const s = 12;

    setHeldProp(actor, null);

    if (actor.contactShadow) {
      actor.contactShadow.visible = true;
    }

    if (actor.rig.rotation.order !== 'YXZ') actor.rig.rotation.order = 'YXZ';
    actor.rig.position.x = damp(actor.rig.position.x, 0, s, dt);
    actor.rig.position.y = damp(actor.rig.position.y, 0, s, dt);
    actor.rig.position.z = damp(actor.rig.position.z, 0, s, dt);
    actor.rig.rotation.x = dampAngle(actor.rig.rotation.x, 0, s, dt);
    actor.rig.rotation.y = dampAngle(actor.rig.rotation.y, 0, s, dt);
    actor.rig.rotation.z = dampAngle(actor.rig.rotation.z, 0, s, dt);

    const swing = Math.sin(walkPhase) * 0.5 * moveWeight;
    const kneeBendL = Math.max(0, Math.sin(walkPhase + 0.45)) * 0.48 * moveWeight;
    const kneeBendR = Math.max(0, Math.sin(-walkPhase + 0.45)) * 0.48 * moveWeight;

    actor.leftLeg.rotation.x = dampAngle(actor.leftLeg.rotation.x, swing, 16, dt);
    actor.leftLeg.rotation.z = damp(actor.leftLeg.rotation.z, 0, s, dt);
    actor.rightLeg.rotation.x = dampAngle(actor.rightLeg.rotation.x, -swing, 16, dt);
    actor.rightLeg.rotation.z = damp(actor.rightLeg.rotation.z, 0, s, dt);

    if (actor.leftKnee) actor.leftKnee.rotation.x = damp(actor.leftKnee.rotation.x, kneeBendL, 16, dt);
    if (actor.rightKnee) actor.rightKnee.rotation.x = damp(actor.rightKnee.rotation.x, kneeBendR, 16, dt);

    actor.leftArm.rotation.x = dampAngle(actor.leftArm.rotation.x, -swing * 0.6, 16, dt);
    actor.leftArm.rotation.y = damp(actor.leftArm.rotation.y, 0, 14, dt);
    actor.leftArm.rotation.z = damp(actor.leftArm.rotation.z, -0.05 * (1 - moveWeight), s, dt);
    actor.rightArm.rotation.x = dampAngle(actor.rightArm.rotation.x, swing * 0.6, 16, dt);
    actor.rightArm.rotation.y = damp(actor.rightArm.rotation.y, 0, 14, dt);
    actor.rightArm.rotation.z = damp(actor.rightArm.rotation.z, 0.05 * (1 - moveWeight), s, dt);

    const targetBodyY =
      baseLeg +
      Math.abs(Math.sin(walkPhase * 2)) * 0.02 * moveWeight +
      Math.sin(t * 2.1) * 0.008 * (1 - moveWeight);
    actor.bodyGroup.position.y = damp(actor.bodyGroup.position.y, targetBodyY, 16, dt);
    actor.bodyGroup.rotation.x = damp(actor.bodyGroup.rotation.x, Math.sin(t * 1.9) * 0.015 * (1 - moveWeight), s, dt);
    actor.bodyGroup.rotation.z = damp(actor.bodyGroup.rotation.z, Math.sin(walkPhase) * 0.028 * moveWeight, 14, dt);

    actor.headGroup.rotation.x = damp(actor.headGroup.rotation.x, Math.sin(t * 1.1) * 0.025 * (1 - moveWeight), s, dt);
    actor.headGroup.rotation.y = damp(actor.headGroup.rotation.y, Math.sin(t * 0.85) * 0.08 * (1 - moveWeight), 10, dt);

    if (actor.skirtMesh) {
      actor.skirtMesh.rotation.x = damp(actor.skirtMesh.rotation.x, 0, 12, dt);
      actor.skirtMesh.rotation.z = damp(actor.skirtMesh.rotation.z, Math.sin(walkPhase) * 0.032 * moveWeight, 14, dt);
      actor.skirtMesh.scale.x = damp(actor.skirtMesh.scale.x, 1, 12, dt);
      actor.skirtMesh.scale.z = damp(actor.skirtMesh.scale.z, 1, 12, dt);
    }
  }

  function applySwimLocomotion(actor, dt, elapsedSec, swimPhase, moveWeight, baseLeg, swimStyle) {
    if (!actor) return;
    const t = elapsedSec || 0;
    const s = 10;
    setHeldProp(actor, null);
    if (actor.contactShadow) {
      actor.contactShadow.visible = false;
    }

    if (actor.rig.rotation.order !== 'YXZ') actor.rig.rotation.order = 'YXZ';
    const style = swimStyle || 'freestyle';
    const mv = Math.min(1, Math.max(0, moveWeight || 0));
    const isMoving = mv > 0.14;
    const tread = t * 3.1;
    const stroke = swimPhase * 0.85;
    const legC = baseLeg || 0.94;
    const treadRigY = -legC * 1.18 + Math.sin(t * 2.1) * 0.025;

    // Prone forward crawl/butterfly: rigRotX = +0.42*PI, rigRotY = 0 -> head leads +Z, chest down, back & head visible on surface
    let rigRotX = Math.PI * 0.42 * mv + 0.08 * (1 - mv);
    let rigRotY = 0;
    let rigY = treadRigY * (1 - mv) + (-0.20 + Math.sin(stroke * 2.0) * 0.02) * mv;
    let kickL = isMoving ? Math.sin(stroke * 2.6) * 0.26 * mv : Math.sin(tread) * 0.22;
    let kickR = -kickL;
    let kneeL = isMoving ? 0.14 + Math.max(0, -Math.cos(stroke * 2.6)) * 0.24 * mv : 0.28 + Math.max(0, Math.cos(tread)) * 0.22;
    let kneeR = isMoving ? 0.14 + Math.max(0, Math.cos(stroke * 2.6)) * 0.24 * mv : 0.28 + Math.max(0, -Math.cos(tread)) * 0.22;
    let armLX = -0.86 + Math.sin(tread) * 0.16;
    let armRX = -0.86 - Math.sin(tread) * 0.16;
    let armLY = 0;
    let armRY = 0;
    let armSpreadL = 0.48 + Math.cos(tread) * 0.18;
    let armSpreadR = 0.48 - Math.cos(tread) * 0.18;
    let bodyRoll = 0;
    let bodyPitch = 0;
    let headPitch = -0.06;
    let headYaw = Math.sin(t * 0.85) * 0.12;

    if (style === 'backstroke') {
      // Supine backstroke: rigRotY = PI, rigRotX = -0.44*PI -> head leads +Z, face looks UP (+Y), overhead windmill arms
      rigRotY = Math.PI;
      rigRotX = -Math.PI * (0.44 * mv + 0.42 * (1 - mv));
      rigY = -0.24 + Math.sin(stroke * 1.5 + t * 1.2) * 0.02;
      kickL = isMoving ? Math.sin(stroke * 2.6) * 0.24 : Math.sin(tread) * 0.14;
      kickR = -kickL;
      kneeL = isMoving ? 0.12 + Math.max(0, Math.cos(stroke * 2.6)) * 0.20 : 0.18;
      kneeR = isMoving ? 0.12 + Math.max(0, -Math.cos(stroke * 2.6)) * 0.20 : 0.18;
      if (isMoving) {
        const bL = -stroke;
        const bR = -stroke - Math.PI;
        armLX = bL;
        armRX = bR;
        armSpreadL = 0.18 + Math.max(0, -Math.sin(bL)) * 0.28;
        armSpreadR = 0.18 + Math.max(0, -Math.sin(bR)) * 0.28;
        armLY = -Math.max(0, -Math.sin(bL)) * 0.24;
        armRY = Math.max(0, -Math.sin(bR)) * 0.24;
        bodyRoll = Math.sin(stroke) * 0.30 * mv;
      } else {
        // Buoyant back-float sculling
        armLX = -0.42 + Math.sin(t * 1.7) * 0.14;
        armRX = -0.42 + Math.sin(t * 1.7) * 0.14;
        armSpreadL = 0.56 + Math.cos(t * 1.7) * 0.16;
        armSpreadR = armSpreadL;
        bodyRoll = Math.sin(t * 0.9) * 0.06;
      }
      headPitch = 0.24;
      headYaw = Math.sin(t * 0.7) * 0.06;
    } else if (style === 'butterfly') {
      // Symmetrical twin-arm butterfly sweep + dolphin kick + S-wave breath lift
      if (isMoving) {
        const bf = stroke * 0.92;
        const recoverAir = Math.max(0, Math.sin(bf));
        const breathLift = Math.max(0, Math.sin(bf - 0.35));
        rigRotX = Math.PI * 0.42 - Math.cos(bf) * 0.14 * mv;
        rigY = -0.22 + breathLift * 0.11 * mv;
        const dolphin = Math.sin(bf * 2.0) * 0.34 * mv;
        kickL = dolphin;
        kickR = dolphin;
        const dKnee = 0.14 + Math.max(0, -Math.cos(bf * 2.0)) * 0.32 * mv;
        kneeL = dKnee;
        kneeR = dKnee;
        armLX = bf;
        armRX = bf;
        armSpreadL = 0.24 + recoverAir * 0.48;
        armSpreadR = armSpreadL;
        armLY = recoverAir * 0.32;
        armRY = -recoverAir * 0.32;
        bodyRoll = 0;
        bodyPitch = -Math.sin(bf) * 0.14 * mv;
        headPitch = -0.78 - breathLift * 0.38;
        headYaw = 0;
      } else {
        rigRotX = 0.08;
        rigY = treadRigY;
      }
    } else if (isMoving) {
      // Natural human freestyle / front crawl: over-water arm recovery arc, shoulder roll & bilateral breath
      const pL = stroke;
      const pR = stroke + Math.PI;
      const recL = Math.max(0, Math.sin(pL));
      const recR = Math.max(0, Math.sin(pR));
      armLX = pL;
      armRX = pR;
      armSpreadL = 0.18 + recL * 0.46;
      armSpreadR = 0.18 + recR * 0.46;
      armLY = recL * 0.30;
      armRY = -recR * 0.30;
      bodyRoll = Math.sin(stroke) * 0.34 * mv;
      bodyPitch = -0.04 * mv;
      const breathSide = Math.sin(stroke * 0.5);
      const breathTurn = Math.pow(Math.max(0, Math.abs(breathSide) - 0.52) / 0.48, 1.35) * Math.sign(breathSide);
      headPitch = (-0.72 - Math.abs(breathTurn) * 0.24) * mv - 0.06 * (1 - mv);
      headYaw = breathTurn * 0.48 * mv;
    }

    actor.rig.position.x = damp(actor.rig.position.x, 0, s, dt);
    actor.rig.position.y = damp(actor.rig.position.y, rigY, s, dt);
    actor.rig.position.z = damp(actor.rig.position.z, 0, s, dt);
    actor.rig.rotation.x = dampAngle(actor.rig.rotation.x, rigRotX, s, dt);
    actor.rig.rotation.y = dampAngle(actor.rig.rotation.y, rigRotY, s, dt);
    actor.rig.rotation.z = dampAngle(actor.rig.rotation.z, 0, s, dt);

    actor.leftLeg.rotation.x = dampAngle(actor.leftLeg.rotation.x, kickL, 14, dt);
    actor.leftLeg.rotation.z = damp(actor.leftLeg.rotation.z, -0.05, s, dt);
    actor.rightLeg.rotation.x = dampAngle(actor.rightLeg.rotation.x, kickR, 14, dt);
    actor.rightLeg.rotation.z = damp(actor.rightLeg.rotation.z, 0.05, s, dt);

    if (actor.leftKnee) actor.leftKnee.rotation.x = damp(actor.leftKnee.rotation.x, kneeL, 12, dt);
    if (actor.rightKnee) actor.rightKnee.rotation.x = damp(actor.rightKnee.rotation.x, kneeR, 12, dt);

    actor.leftArm.rotation.x = dampAngle(actor.leftArm.rotation.x, armLX, 13, dt);
    actor.leftArm.rotation.y = damp(actor.leftArm.rotation.y, armLY, 12, dt);
    actor.leftArm.rotation.z = damp(actor.leftArm.rotation.z, -armSpreadL, 12, dt);
    actor.rightArm.rotation.x = dampAngle(actor.rightArm.rotation.x, armRX, 13, dt);
    actor.rightArm.rotation.y = damp(actor.rightArm.rotation.y, armRY, 12, dt);
    actor.rightArm.rotation.z = damp(actor.rightArm.rotation.z, armSpreadR, 12, dt);

    actor.bodyGroup.position.y = damp(actor.bodyGroup.position.y, legC, 12, dt);
    actor.bodyGroup.rotation.x = damp(actor.bodyGroup.rotation.x, bodyPitch, s, dt);
    actor.bodyGroup.rotation.z = damp(actor.bodyGroup.rotation.z, bodyRoll, s, dt);

    actor.headGroup.rotation.x = damp(actor.headGroup.rotation.x, headPitch, s, dt);
    actor.headGroup.rotation.y = damp(actor.headGroup.rotation.y, headYaw, s, dt);

    if (actor.skirtMesh) {
      actor.skirtMesh.rotation.x = damp(actor.skirtMesh.rotation.x, 0.08, s, dt);
      actor.skirtMesh.rotation.z = damp(actor.skirtMesh.rotation.z, 0, s, dt);
      actor.skirtMesh.scale.x = damp(actor.skirtMesh.scale.x, 0.86, s, dt);
      actor.skirtMesh.scale.z = damp(actor.skirtMesh.scale.z, 0.52, s, dt);
    }
  }

  function applyPose(actor, poseName, dt, elapsedSec, spec) {
    if (!actor) return;
    const t = elapsedSec || 0;
    const baseLeg = actor.baseLeg || 0.94;
    const cfg = spec || {};

    let activeProp = null;
    if (poseName === 'read' || poseName === 'sit_read') activeProp = 'book';
    else if (poseName === 'eat' || poseName === 'eat_in_bed') activeProp = 'teacup';
    else if (poseName === 'paint') activeProp = 'paint';
    else if (poseName === 'cook') activeProp = 'ladle';
    else if (poseName === 'serve') activeProp = 'platter';
    else if (poseName === 'work_operate') activeProp = 'instrument';
    else if (poseName === 'work_examine') activeProp = 'work_examine';
    else if (poseName === 'work_station') activeProp = 'chart';
    setHeldProp(actor, activeProp);

    let rigX = 0;
    let rigY = 0;
    let rigZ = 0;
    let rigRotX = 0;
    let rigRotY = 0;
    let rigRotZ = 0;

    let hipLX = 0;
    let hipRX = 0;
    let hipLZ = 0;
    let hipRZ = 0;
    let kneeLX = 0;
    let kneeRX = 0;

    let armLX = 0;
    let armRX = 0;
    let armLY = 0;
    let armRY = 0;
    let armLZ = -0.06;
    let armRZ = 0.06;

    let bodyY = baseLeg;
    let bodyRotX = 0;
    let bodyRotZ = 0;
    let headRotX = 0;
    let headRotY = 0;
    let skirtRotX = 0;
    let skirtRotZ = 0;
    let skirtScaleX = 1.0;
    let skirtScaleZ = 1.0;

    if (poseName === 'sleep' || poseName === 'nap' || poseName === 'daydream' || poseName === 'eat_in_bed') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      rigRotX = -Math.PI * 0.5;
      rigY = typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : 0.09;
      const breath = Math.sin(t * (poseName === 'daydream' ? 2.2 : 1.35));
      hipLX = -0.04 + breath * 0.01;
      hipRX = -0.08 - breath * 0.01;
      kneeLX = 0.06;
      kneeRX = 0.1;
      if (poseName === 'daydream') {
        rigRotX = -Math.PI * 0.36;
        rigY = typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : 0.34;
        headRotX = 0.22;
        armLX = -0.44 + breath * 0.03;
        armRX = -0.52 - breath * 0.03;
        armLZ = -0.10;
        armRZ = 0.10;
        skirtScaleX = 0.88;
        skirtScaleZ = 0.52;
        skirtRotX = 0.04;
      } else if (poseName === 'eat_in_bed') {
        // Propped up comfortably against the headboard pillows tucked inside the blankets enjoying teacup & breakfast
        const sip = Math.max(0, Math.sin(t * 2.1));
        rigRotX = -Math.PI * 0.29;
        rigY = typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY + 0.06 : 0.15;
        hipLX = -0.52;
        hipRX = -0.50;
        kneeLX = 0.18;
        kneeRX = 0.18;
        armLX = -0.55;
        armLZ = 0.12;
        armRX = -0.95 - sip * 0.58;
        armRZ = -0.08;
        headRotX = 0.24 - sip * 0.06;
        headRotY = Math.sin(t * 0.75) * 0.1;
        skirtScaleX = 0.72;
        skirtScaleZ = 0.28;
        skirtRotX = -0.35;
      } else {
        // Arms relaxed gently along waist/collar cuff inside hollow blanket dome; head propped on pillow
        armLX = -0.26 + breath * 0.018;
        armRX = -0.28 - breath * 0.018;
        armLZ = 0.14;
        armRZ = -0.14;
        headRotX = 0.14;
        headRotY = poseName === 'sleep' ? 0.14 : 0.06;
        skirtScaleX = 0.68;
        skirtScaleZ = 0.22;
        skirtRotX = 0.02;
      }
      bodyRotZ = breath * 0.015;
    } else if (poseName === 'serve') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const sway = Math.sin(t * 1.4) * 0.025;
      bodyRotX = 0.04;
      armLX = -0.18;
      armLZ = 0.12;
      armRX = -1.32 + sway;
      armRZ = -0.05;
      headRotX = 0.04;
      headRotY = Math.sin(t * 0.9) * 0.08;
    } else if (poseName === 'work_operate') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const fine = Math.sin(t * 4.6) * 0.07;
      const micro = Math.cos(t * 3.8) * 0.05;
      bodyRotX = 0.14;
      armLX = -1.06 + micro;
      armLZ = 0.14;
      armRX = -1.16 + fine;
      armRZ = -0.14;
      headRotX = 0.28;
      headRotY = Math.sin(t * 1.1) * 0.08;
    } else if (poseName === 'work_examine') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const check = Math.sin(t * 2.8) * 0.14;
      bodyRotX = 0.10;
      armLX = -0.78;
      armLZ = 0.16;
      armRX = -1.02 + check;
      armRZ = -0.08;
      headRotX = 0.18;
      headRotY = Math.sin(t * 1.3) * 0.14;
    } else if (poseName === 'work_station') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const typeL = Math.sin(t * 7.2) * 0.09;
      const typeR = Math.cos(t * 7.8) * 0.09;
      bodyRotX = 0.06;
      armLX = -0.92 + typeL;
      armLZ = 0.12;
      armRX = -0.98 + typeR;
      armRZ = -0.12;
      headRotX = 0.08;
      headRotY = Math.sin(t * 1.1) * 0.20;
    } else if (poseName === 'bath') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const rScaleY = (actor.rig && actor.rig.scale ? actor.rig.scale.y : 1) || 1;
      if (typeof cfg.rigOffsetY === 'number') {
        rigY = cfg.rigOffsetY >= -0.82 ? ((0.94 + cfg.rigOffsetY) / rScaleY) - baseLeg : cfg.rigOffsetY;
      } else {
        rigY = -baseLeg * 0.56;
      }
      hipLX = -1.32;
      hipRX = -1.28;
      hipLZ = -0.06;
      hipRZ = 0.06;
      kneeLX = 1.05;
      kneeRX = 1.02;
      bodyRotX = -0.24;
      const sway = Math.sin(t * 1.6);
      armLX = -0.7 + sway * 0.08;
      armRX = -0.75 - sway * 0.08;
      armLZ = -0.36;
      armRZ = 0.36;
      headRotX = -0.08;
      headRotY = Math.sin(t * 0.7) * 0.18;
      skirtRotX = -0.9;
      skirtScaleX = 0.85;
      skirtScaleZ = 0.65;
    } else if (poseName === 'shower') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const scrub = Math.sin(t * 5.2);
      hipLX = -0.05;
      hipRX = 0.05;
      kneeLX = 0.08;
      kneeRX = 0.08;
      armLX = -1.85 + scrub * 0.22;
      armRX = -1.85 - scrub * 0.22;
      armLZ = -0.32;
      armRZ = 0.32;
      headRotX = -0.18 + Math.sin(t * 2.5) * 0.06;
      bodyRotZ = Math.sin(t * 2.4) * 0.03;
    } else if (
      poseName === 'sit' ||
      poseName === 'eat' ||
      poseName === 'toilet' ||
      poseName === 'sofa' ||
      poseName === 'piano' ||
      poseName === 'chess' ||
      poseName === 'powder' ||
      poseName === 'sit_read'
    ) {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const rScaleY = (actor.rig && actor.rig.scale ? actor.rig.scale.y : 1) || 1;
      if (typeof cfg.rigOffsetY === 'number') {
        rigY = cfg.rigOffsetY >= -0.82 ? ((0.94 + cfg.rigOffsetY) / rScaleY) - baseLeg : cfg.rigOffsetY;
      } else {
        rigY = ((0.94 - 0.46) / rScaleY) - baseLeg;
      }
      hipLX = -1.48;
      hipRX = -1.48;
      hipLZ = poseName === 'sofa' ? -0.08 : -0.03;
      hipRZ = poseName === 'sofa' ? 0.08 : 0.03;
      kneeLX = poseName === 'sofa' ? 1.25 : 1.42;
      kneeRX = poseName === 'sofa' ? 1.25 : 1.42;
      skirtRotX = -1.16;
      skirtScaleX = 0.92;
      skirtScaleZ = 0.72;
      if (poseName === 'sit_read') {
        const glance = Math.sin(t * 1.4) * 0.04;
        armLX = -0.84 + glance;
        armRX = -0.84 - glance;
        armLZ = 0.16;
        armRZ = -0.16;
        bodyRotX = 0.04;
        headRotX = 0.24;
        headRotY = Math.sin(t * 0.75) * 0.08;
      } else if (poseName === 'eat') {
        const sip = Math.max(0, Math.sin(t * 2.4));
        armLX = -0.68;
        armLZ = -0.1;
        armRX = -0.88 - sip * 0.72;
        armRZ = -0.08;
        bodyRotX = 0.06;
        headRotX = 0.1 - sip * 0.08;
      } else if (poseName === 'piano') {
        const lPlay = Math.sin(t * 6.5) * 0.18;
        const rPlay = Math.cos(t * 7.2) * 0.18;
        armLX = -1.08 + lPlay;
        armRX = -1.08 + rPlay;
        armLZ = -0.14;
        armRZ = 0.14;
        bodyRotX = 0.08;
        bodyRotZ = Math.sin(t * 1.8) * 0.04;
        headRotX = 0.14;
        headRotY = Math.sin(t * 1.4) * 0.12;
      } else if (poseName === 'chess') {
        const reach = Math.max(0, Math.sin(t * 1.9));
        armLX = -0.45;
        armLZ = -0.16;
        armRX = -0.65 - reach * 0.65;
        armRZ = 0.08;
        bodyRotX = 0.12 + reach * 0.08;
        headRotX = 0.24;
        headRotY = Math.sin(t * 0.85) * 0.14;
      } else if (poseName === 'powder') {
        const dab = Math.sin(t * 4.2) * 0.14;
        armLX = -1.25;
        armLZ = -0.18;
        armRX = -1.78 + dab;
        armRZ = 0.22;
        headRotX = -0.05;
        headRotY = Math.sin(t * 1.3) * 0.18;
      } else if (poseName === 'toilet') {
        armLX = -0.45;
        armRX = -0.45;
        armLZ = -0.1;
        armRZ = 0.1;
        bodyRotX = 0.05;
        headRotY = Math.sin(t * 0.6) * 0.1;
      } else if (poseName === 'sofa') {
        armLX = -0.52;
        armRX = -0.52;
        armLZ = -0.32;
        armRZ = 0.32;
        bodyRotX = -0.12;
        headRotY = Math.sin(t * 0.7) * 0.16;
      } else {
        armLX = -0.58;
        armRX = -0.58;
        armLZ = -0.18;
        armRZ = 0.18;
        bodyRotX = -0.04;
        headRotY = Math.sin(t * 0.65) * 0.14;
      }
    } else if (poseName === 'paint') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const stroke = Math.sin(t * 3.8);
      armLX = -0.82;
      armLZ = -0.18;
      armRX = -1.42 + stroke * 0.24;
      armRZ = 0.12 + Math.cos(t * 3.2) * 0.1;
      bodyRotX = 0.04;
      headRotX = -0.04;
      headRotY = stroke * 0.08;
    } else if (poseName === 'wash') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const rub = Math.sin(t * 6.0);
      bodyRotX = 0.14;
      armLX = -1.05 + rub * 0.12;
      armRX = -1.05 - rub * 0.12;
      armLZ = -0.04;
      armRZ = 0.04;
      headRotX = 0.22;
    } else if (poseName === 'cook') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const stir = Math.sin(t * 4.4);
      bodyRotX = 0.08;
      armLX = -0.62;
      armLZ = -0.16;
      armRX = -1.08 + stir * 0.18;
      armRZ = 0.08 + Math.cos(t * 4.4) * 0.08;
      headRotX = 0.18;
      headRotY = Math.sin(t * 1.2) * 0.08;
    } else if (poseName === 'read') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const sway = Math.sin(t * 1.5) * 0.035;
      armLX = -0.85 + sway;
      armRX = -0.85 - sway;
      armLZ = 0.16;
      armRZ = -0.16;
      headRotX = 0.22;
      headRotY = Math.sin(t * 0.8) * 0.08;
    } else if (poseName === 'warm') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const sway = Math.sin(t * 2.0) * 0.05;
      armLX = -0.92 + sway;
      armRX = -0.92 - sway;
      armLZ = -0.16;
      armRZ = 0.16;
      headRotX = -0.04;
      headRotY = Math.sin(t * 0.8) * 0.1;
    } else if (poseName === 'dance') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const waltz = t * 2.8;
      rigRotY = Math.sin(t * 0.9) * 0.32;
      rigY = Math.abs(Math.sin(waltz)) * 0.045;
      hipLX = Math.sin(waltz) * 0.28;
      hipRX = -Math.sin(waltz) * 0.28;
      kneeLX = Math.max(0, Math.cos(waltz)) * 0.28;
      kneeRX = Math.max(0, -Math.cos(waltz)) * 0.28;
      armLX = -0.56 + Math.sin(waltz) * 0.22;
      armRX = -0.68 - Math.sin(waltz) * 0.22;
      armLZ = -0.16 - Math.abs(Math.cos(waltz)) * 0.08;
      armRZ = 0.16 + Math.abs(Math.cos(waltz)) * 0.08;
      bodyRotZ = Math.sin(waltz * 0.5) * 0.05;
      headRotY = Math.sin(waltz * 0.5) * 0.12;
      skirtRotZ = Math.sin(waltz) * 0.10;
    } else if (poseName === 'curtsy') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const dip = 0.5 + 0.5 * Math.sin(t * 2.1);
      rigY = -0.16 * dip;
      hipLX = -0.42 * dip;
      kneeLX = 0.72 * dip;
      hipRX = 0.24 * dip;
      kneeRX = 0.45 * dip;
      armLX = -0.28;
      armRX = -0.28;
      armLZ = -0.52 * dip - 0.12;
      armRZ = 0.52 * dip + 0.12;
      bodyRotX = 0.18 * dip;
      headRotX = 0.16 * dip;
      skirtRotX = -0.18 * dip;
    } else if (poseName === 'wish') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const toss = Math.sin(t * 3.0);
      armRX = -1.35 + toss * 0.55;
      armRZ = 0.25;
      armLX = -0.35;
      headRotX = -0.1;
      headRotY = Math.sin(t * 1.1) * 0.1;
    } else if (poseName === 'swim') {
      applySwimLocomotion(actor, dt, t, t * 3.0, 0.86, baseLeg, cfg.swimStyle || 'freestyle');
      return;
    } else if (poseName === 'swim_float') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const drift = t * 1.55;
      rigRotY = Math.PI;
      rigRotX = -Math.PI * 0.43;
      rigY = (typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : -0.22) + Math.sin(drift) * 0.025;
      hipLX = 0.10 + Math.sin(drift * 1.1) * 0.07;
      hipRX = 0.10 - Math.sin(drift * 1.1) * 0.07;
      hipLZ = -0.10;
      hipRZ = 0.10;
      kneeLX = 0.16;
      kneeRX = 0.16;
      armLX = -0.45 + Math.sin(drift) * 0.14;
      armRX = -0.45 + Math.sin(drift) * 0.14;
      armLZ = -0.68 - Math.cos(drift) * 0.14;
      armRZ = 0.68 + Math.cos(drift) * 0.14;
      headRotX = 0.24 + Math.sin(drift * 0.7) * 0.04;
      headRotY = Math.sin(t * 0.6) * 0.12;
      skirtScaleX = 0.85;
      skirtScaleZ = 0.45;
    } else if (poseName === 'swim_splash') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const sp = t * 4.2;
      rigRotX = 0.06;
      rigY = (typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : -baseLeg * 1.05) + Math.sin(sp) * 0.035;
      hipLX = Math.sin(sp * 1.4) * 0.30;
      hipRX = -Math.sin(sp * 1.4) * 0.30;
      kneeLX = 0.32;
      kneeRX = 0.32;
      armLX = -1.25 + Math.sin(sp) * 0.64;
      armRX = -1.25 - Math.sin(sp) * 0.64;
      armLZ = -0.44 - Math.abs(Math.cos(sp)) * 0.34;
      armRZ = 0.44 + Math.abs(Math.cos(sp)) * 0.34;
      bodyRotZ = Math.sin(sp * 0.5) * 0.07;
      headRotX = -0.10;
      headRotY = Math.sin(sp * 0.7) * 0.20;
    } else if (poseName === 'snorkel') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const glide = t * 2.9;
      const sw = 0.5 + 0.5 * Math.sin(glide);
      rigRotX = Math.PI * 0.42;
      rigY = (typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : -0.20) + Math.sin(glide * 0.8) * 0.024;
      hipLX = Math.sin(glide * 1.9) * 0.24;
      hipRX = -Math.sin(glide * 1.9) * 0.24;
      kneeLX = 0.16 + Math.max(0, Math.cos(glide * 1.9)) * 0.22;
      kneeRX = 0.16 + Math.max(0, -Math.cos(glide * 1.9)) * 0.22;
      armLX = Math.PI * 0.92 + Math.cos(glide) * 0.42;
      armRX = Math.PI * 0.92 + Math.cos(glide) * 0.42;
      armLY = sw * 0.28;
      armRY = -sw * 0.28;
      armLZ = -0.24 - sw * 0.48;
      armRZ = 0.24 + sw * 0.48;
      headRotX = -0.62;
      headRotY = Math.sin(t * 1.1) * 0.16;
      skirtScaleX = 0.84;
      skirtScaleZ = 0.44;
    } else if (poseName === 'swim_dive') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const glide = t * 3.1;
      const sw = 0.5 + 0.5 * Math.sin(glide);
      rigRotX = Math.PI * 0.46;
      rigY = (typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : -0.14) + Math.sin(glide * 0.8) * 0.03;
      hipLX = Math.sin(glide * 2.0) * 0.26;
      hipRX = -Math.sin(glide * 2.0) * 0.26;
      kneeLX = 0.16 + Math.max(0, Math.cos(glide * 2.0)) * 0.24;
      kneeRX = 0.16 + Math.max(0, -Math.cos(glide * 2.0)) * 0.24;
      armLX = Math.PI * 0.96 + Math.cos(glide) * 0.45;
      armRX = Math.PI * 0.96 + Math.cos(glide) * 0.45;
      armLY = sw * 0.30;
      armRY = -sw * 0.30;
      armLZ = -0.22 - sw * 0.52;
      armRZ = 0.22 + sw * 0.52;
      headRotX = -0.58;
      headRotY = Math.sin(t * 1.1) * 0.14;
      skirtScaleX = 0.84;
      skirtScaleZ = 0.44;
    } else if (poseName === 'fish') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const tug = Math.sin(t * 2.1);
      const reel = Math.max(0, Math.sin(t * 1.25));
      bodyRotX = 0.06 - reel * 0.12;
      hipLX = -0.08;
      hipRX = 0.08;
      kneeLX = 0.1;
      kneeRX = 0.12;
      armLX = -0.95 + tug * 0.08;
      armRX = -1.28 - reel * 0.36 + tug * 0.08;
      armLZ = 0.06;
      armRZ = -0.06;
      headRotX = 0.14 - reel * 0.1;
      headRotY = Math.sin(t * 0.7) * 0.12;
    } else if (poseName === 'row_boat') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const rp = cfg.rowPhase || t * 2.6;
      const isRow = Boolean(cfg.rowing);
      const pull = isRow ? Math.sin(rp) : 0;
      const lift = isRow ? Math.max(0, Math.cos(rp)) * 0.24 : 0;
      rigY = typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : -baseLeg * 0.56;
      hipLX = -1.36;
      hipRX = -1.36;
      hipLZ = -0.08;
      hipRZ = 0.08;
      kneeLX = 1.24;
      kneeRX = 1.24;
      bodyRotX = isRow ? (0.14 - pull * 0.28) : 0.04;
      armLX = isRow ? (-0.98 - pull * 0.44 - lift) : -0.78;
      armRX = isRow ? (-0.98 - pull * 0.44 - lift) : -0.78;
      armLZ = -0.34;
      armRZ = 0.34;
      headRotX = isRow ? (-0.06 + pull * 0.14) : 0.02;
      headRotY = Math.sin(t * 0.7) * 0.12;
      skirtRotX = -1.16;
      skirtScaleX = 0.88;
      skirtScaleZ = 0.62;
    } else if (poseName === 'club_dance') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const beat = t * 5.6;
      rigY = Math.abs(Math.sin(beat)) * 0.08;
      rigRotY = Math.sin(t * 1.1) * 0.35;
      hipLX = Math.sin(beat) * 0.26;
      hipRX = -Math.sin(beat) * 0.26;
      kneeLX = Math.max(0, Math.cos(beat)) * 0.34;
      kneeRX = Math.max(0, -Math.cos(beat)) * 0.34;
      armLX = -2.1 + Math.sin(beat * 0.5) * 0.35;
      armRX = -1.9 - Math.sin(beat * 0.5) * 0.35;
      armLZ = -0.38;
      armRZ = 0.38;
      bodyRotZ = Math.sin(beat * 0.5) * 0.09;
      headRotY = Math.sin(beat * 0.5) * 0.16;
      skirtRotZ = Math.sin(beat * 0.5) * 0.14;
    } else if (poseName === 'pet_horse') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const pet = Math.sin(t * 3.2);
      bodyRotX = 0.12;
      armRX = -1.35 + pet * 0.22;
      armRZ = 0.14;
      armLX = -0.45;
      headRotX = -0.14;
      headRotY = Math.sin(t * 1.1) * 0.08;
    } else if (poseName === 'drive') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const steer = cfg.steer || 0;
      rigY = typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : -baseLeg * 0.62;
      hipLX = -1.42;
      hipRX = -1.42;
      hipLZ = -0.04;
      hipRZ = 0.04;
      kneeLX = 1.25;
      kneeRX = 1.25;
      armLX = -1.06 - steer * 0.24;
      armRX = -1.06 + steer * 0.24;
      armLZ = -0.14;
      armRZ = 0.14;
      bodyRotX = 0.03;
      headRotY = -steer * 0.28;
      skirtRotX = -1.16;
      skirtScaleX = 0.84;
      skirtScaleZ = 0.58;
    } else if (poseName === 'drive_passenger') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      rigY = typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : -baseLeg * 0.62;
      hipLX = -1.42;
      hipRX = -1.42;
      hipLZ = -0.04;
      hipRZ = 0.04;
      kneeLX = 1.24;
      kneeRX = 1.24;
      armLX = -0.78 + Math.sin(t * 1.1) * 0.04;
      armRX = -0.72 - Math.sin(t * 1.1) * 0.04;
      armLZ = -0.10;
      armRZ = 0.10;
      bodyRotX = 0.05;
      headRotY = Math.sin(t * 0.75) * 0.26;
      headRotX = -0.03 + Math.sin(t * 1.3) * 0.03;
      skirtRotX = -1.16;
      skirtScaleX = 0.84;
      skirtScaleZ = 0.58;
    } else if (poseName === 'play_kid') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const bounce = Math.abs(Math.sin(t * 4.6));
      rigY = bounce * 0.14;
      rigRotY = Math.sin(t * 1.4) * 0.28;
      hipLX = Math.sin(t * 4.6) * 0.45;
      hipRX = -Math.sin(t * 4.6) * 0.45;
      kneeLX = bounce * 0.42;
      kneeRX = (1 - bounce) * 0.42;
      armLX = -1.85 + Math.sin(t * 5.2) * 0.55;
      armRX = -1.85 - Math.sin(t * 5.2) * 0.55;
      armLZ = -0.45;
      armRZ = 0.45;
      headRotY = Math.sin(t * 2.1) * 0.22;
      headRotX = -0.08;
    } else if (poseName === 'toddler_play') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const clap = Math.sin(t * 5.8);
      rigY = Math.abs(Math.sin(t * 3.4)) * 0.05;
      hipLX = -0.14;
      hipRX = -0.14;
      hipLZ = -0.10;
      hipRZ = 0.10;
      kneeLX = 0.24;
      kneeRX = 0.24;
      armLX = -1.15 + clap * 0.16;
      armRX = -1.15 - clap * 0.16;
      armLZ = -0.28 + clap * 0.18;
      armRZ = 0.28 - clap * 0.18;
      bodyRotZ = Math.sin(t * 2.8) * 0.08;
      headRotX = -0.12 + Math.sin(t * 3.2) * 0.06;
      headRotY = Math.sin(t * 1.9) * 0.22;
    } else if (poseName === 'toddler_watch') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const pat = Math.sin(t * 4.2);
      rigY = -0.14;
      hipLX = -0.26;
      hipRX = -0.26;
      kneeLX = 0.36;
      kneeRX = 0.36;
      bodyRotX = 0.24;
      armLX = -0.92 + pat * 0.12;
      armRX = -0.92 - pat * 0.12;
      armLZ = -0.16 + Math.max(0, pat) * 0.12;
      armRZ = 0.16 - Math.max(0, pat) * 0.12;
      headRotX = 0.22 + Math.sin(t * 2.1) * 0.05;
      headRotY = Math.sin(t * 1.2) * 0.14;
    } else if (poseName === 'ride_horse') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const gp = cfg.gallopPhase || 0;
      const hSpd = cfg.horseSpeed || 0;
      const bob = hSpd > 0.25 ? Math.abs(Math.sin(gp)) * 0.045 : Math.sin(t * 2.1) * 0.01;
      rigY = (typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : -baseLeg * 0.34) + bob;
      hipLX = -0.58;
      hipRX = -0.58;
      hipLZ = -0.34;
      hipRZ = 0.34;
      kneeLX = 1.05;
      kneeRX = 1.05;
      armLX = -0.86 - Math.sin(gp) * 0.04 * (hSpd > 0.2 ? 1 : 0);
      armRX = -0.86 + Math.sin(gp) * 0.04 * (hSpd > 0.2 ? 1 : 0);
      armLZ = -0.18;
      armRZ = 0.18;
      bodyRotX = hSpd > 1.5 ? 0.14 : 0.04;
      headRotX = hSpd > 1.5 ? -0.05 : 0;
      skirtRotX = -0.95;
      skirtScaleX = 1.08;
      skirtScaleZ = 0.72;
    } else if (poseName === 'stargaze') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      bodyRotX = -0.04;
      armLX = -0.14;
      armRX = -0.44 + Math.sin(t * 1.2) * 0.05;
      armLZ = -0.07;
      armRZ = 0.09;
      headRotX = -0.20 + Math.sin(t * 0.9) * 0.04;
      headRotY = Math.sin(t * 0.55) * 0.12;
    } else if (poseName === 'converse') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const gWave = Math.sin(t * 2.6);
      const nod = Math.sin(t * 2.1) * 0.06;
      bodyRotX = 0.02;
      bodyRotZ = Math.sin(t * 1.1) * 0.02;
      armLX = -0.24 + Math.max(0, -gWave) * 0.22;
      armRX = -0.34 + Math.max(0, gWave) * 0.26;
      armLZ = -0.08 - Math.abs(Math.sin(t * 1.6)) * 0.04;
      armRZ = 0.08 + Math.abs(Math.cos(t * 1.8)) * 0.04;
      headRotX = nod;
      headRotY = Math.sin(t * 1.25) * 0.10;
    } else if (poseName === 'workout') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const run = t * 6.8;
      rigY = Math.abs(Math.sin(run)) * 0.06;
      hipLX = Math.sin(run) * 0.62;
      hipRX = -Math.sin(run) * 0.62;
      kneeLX = Math.max(0, Math.cos(run)) * 0.65;
      kneeRX = Math.max(0, -Math.cos(run)) * 0.65;
      armLX = -1.25 - Math.sin(run) * 0.48;
      armRX = -1.25 + Math.sin(run) * 0.48;
      armLZ = -0.14;
      armRZ = 0.14;
      bodyRotX = 0.1;
      headRotX = 0.06;
    }

    const s = 10;
    if (actor.rig.rotation.order !== 'YXZ') actor.rig.rotation.order = 'YXZ';
    actor.rig.position.x = damp(actor.rig.position.x, rigX, s, dt);
    actor.rig.position.y = damp(actor.rig.position.y, rigY, s, dt);
    actor.rig.position.z = damp(actor.rig.position.z, rigZ, s, dt);
    actor.rig.rotation.x = dampAngle(actor.rig.rotation.x, rigRotX, s, dt);
    actor.rig.rotation.y = dampAngle(actor.rig.rotation.y, rigRotY, s, dt);
    actor.rig.rotation.z = dampAngle(actor.rig.rotation.z, rigRotZ, s, dt);

    actor.leftLeg.rotation.x = dampAngle(actor.leftLeg.rotation.x, hipLX, s, dt);
    actor.leftLeg.rotation.z = damp(actor.leftLeg.rotation.z, hipLZ, s, dt);
    actor.rightLeg.rotation.x = dampAngle(actor.rightLeg.rotation.x, hipRX, s, dt);
    actor.rightLeg.rotation.z = damp(actor.rightLeg.rotation.z, hipRZ, s, dt);

    if (actor.leftKnee) actor.leftKnee.rotation.x = damp(actor.leftKnee.rotation.x, kneeLX, s, dt);
    if (actor.rightKnee) actor.rightKnee.rotation.x = damp(actor.rightKnee.rotation.x, kneeRX, s, dt);

    actor.leftArm.rotation.x = dampAngle(actor.leftArm.rotation.x, armLX, s, dt);
    actor.leftArm.rotation.y = damp(actor.leftArm.rotation.y, armLY, s, dt);
    actor.leftArm.rotation.z = damp(actor.leftArm.rotation.z, armLZ, s, dt);
    actor.rightArm.rotation.x = dampAngle(actor.rightArm.rotation.x, armRX, s, dt);
    actor.rightArm.rotation.y = damp(actor.rightArm.rotation.y, armRY, s, dt);
    actor.rightArm.rotation.z = damp(actor.rightArm.rotation.z, armRZ, s, dt);

    actor.bodyGroup.position.y = damp(actor.bodyGroup.position.y, bodyY, s, dt);
    actor.bodyGroup.rotation.x = damp(actor.bodyGroup.rotation.x, bodyRotX, s, dt);
    actor.bodyGroup.rotation.z = damp(actor.bodyGroup.rotation.z, bodyRotZ, s, dt);

    actor.headGroup.rotation.x = damp(actor.headGroup.rotation.x, headRotX, s, dt);
    actor.headGroup.rotation.y = damp(actor.headGroup.rotation.y, headRotY, s, dt);

    if (actor.skirtMesh) {
      actor.skirtMesh.rotation.x = damp(actor.skirtMesh.rotation.x, skirtRotX, s, dt);
      actor.skirtMesh.rotation.z = damp(actor.skirtMesh.rotation.z, skirtRotZ, s, dt);
      actor.skirtMesh.scale.x = damp(actor.skirtMesh.scale.x, skirtScaleX, s, dt);
      actor.skirtMesh.scale.z = damp(actor.skirtMesh.scale.z, skirtScaleZ, s, dt);
    }
  }

  window.CrownAnim = {
    applyLocomotion: applyLocomotion,
    applySwimLocomotion: applySwimLocomotion,
    applyPose: applyPose,
  };
})();
