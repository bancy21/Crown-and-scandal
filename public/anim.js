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

  function applyFingerCurl(fingers, side, baseCurl, dt) {
    if (!fingers || !fingers.length) return;
    for (let i = 0; i < fingers.length; i++) {
      const fp = fingers[i];
      if (!fp) continue;
      const targetZ = -side * (baseCurl + i * 0.03);
      fp.rotation.z = damp(fp.rotation.z, targetZ, 14, dt);
    }
  }

  function setHeldProp(actor, activeKey) {
    if (!actor || !actor.heldProps) return;
    const isDrinkMeal = actor.mealMode === 'drink';
    const bagCarried = actor.carriedItem === 'shoppingBag' && actor.heldProps.shoppingBag;
    const basketCarried = actor.carriedItem === 'shoppingBasket' && actor.heldProps.shoppingBasket;
    const cartCarried = actor.carriedItem === 'shoppingCart' && actor.heldProps.shoppingCart;
    const keepBagToo = Boolean(
      bagCarried &&
      (activeKey === 'selfie' || activeKey === 'browse_shelf' || activeKey === 'converse' || activeKey === 'icedCoffee' || activeKey === 'teacup' || activeKey === 'powder' || activeKey === 'admire_mirror' || activeKey === 'drink_sip')
    );
    const keepBasketToo = Boolean(
      basketCarried &&
      (activeKey === 'browse_shelf' || activeKey === 'converse' || activeKey === 'selfie')
    );
    const keepCartToo = Boolean(
      cartCarried &&
      (activeKey === 'browse_shelf' || activeKey === 'converse' || activeKey === 'selfie')
    );
    const carriedKey = actor.carriedItem && actor.heldProps[actor.carriedItem] ? actor.carriedItem : null;
    const isLeftHandCarry = carriedKey === 'shoppingBag' || carriedKey === 'chart' || carriedKey === 'clipboardTablet' || carriedKey === 'cakePlate' || carriedKey === 'palette' || carriedKey === 'scroll';
    const keepCarryToo = Boolean(
      carriedKey &&
      !bagCarried && !basketCarried && !cartCarried &&
      (
        activeKey === 'converse' ||
        activeKey === 'selfie' && isLeftHandCarry ||
        activeKey === 'browse_shelf' && isLeftHandCarry ||
        activeKey === 'powder' && isLeftHandCarry ||
        activeKey === 'admire_mirror' && isLeftHandCarry
      )
    );
    const keys = Object.keys(actor.heldProps);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (actor.heldProps[k]) {
        if (k === 'shoppingBag' && (keepBagToo || activeKey === 'shoppingBag')) {
          actor.heldProps[k].visible = true;
        } else if (k === 'shoppingBagR' && (keepBagToo || activeKey === 'shoppingBag') && actor.hasSecondBag) {
          actor.heldProps[k].visible = true;
        } else if (k === 'shoppingBasket' && (keepBasketToo || activeKey === 'shoppingBasket')) {
          actor.heldProps[k].visible = true;
        } else if (k === 'shoppingCart' && (keepCartToo || activeKey === 'shoppingCart')) {
          actor.heldProps[k].visible = true;
        } else if (keepCarryToo && k === carriedKey) {
          actor.heldProps[k].visible = true;
        } else if (activeKey === 'selfie' && k === 'smartphone') {
          actor.heldProps[k].visible = true;
        } else if (activeKey === 'paint' && (k === 'brush' || k === 'palette')) {
          actor.heldProps[k].visible = true;
        } else if (activeKey === 'work_examine' && (k === 'chart' || k === 'instrument')) {
          actor.heldProps[k].visible = true;
        } else if (activeKey === 'bp_check' && (k === 'bpCuff' || k === 'clipboardTablet')) {
          actor.heldProps[k].visible = true;
        } else if (activeKey === 'ultrasound_scan' && (k === 'ultrasoundProbe' || k === 'clipboardTablet')) {
          actor.heldProps[k].visible = true;
        } else if (activeKey === 'defib_shock' && (k === 'defibPaddle' || k === 'defibPaddleL')) {
          actor.heldProps[k].visible = true;
        } else if (activeKey === 'feed_baby' && (k === 'babyBundle' || k === 'babyBottle')) {
          actor.heldProps[k].visible = true;
        } else if (activeKey === 'give_meds' && (k === 'medicineCup' || k === 'chart')) {
          actor.heldProps[k].visible = true;
        } else if (activeKey === 'carry_med_tray' && k === 'medicalTray') {
          actor.heldProps[k].visible = true;
        } else if (activeKey === 'eat_meal' && (k === 'mealTray' || (k === 'utensil' && !isDrinkMeal))) {
          actor.heldProps[k].visible = true;
        } else if (activeKey === 'mop_sanitize' && k === 'mop') {
          actor.heldProps[k].visible = true;
        } else if (activeKey === 'tend_baby' && k === 'babyBundle') {
          actor.heldProps[k].visible = true;
        } else if (activeKey === 'write_quill' && (k === 'quill' || k === 'scroll')) {
          actor.heldProps[k].visible = true;
        } else if (activeKey === 'cake_cut' && (k === 'cakePlate' || k === 'utensil')) {
          actor.heldProps[k].visible = true;
        } else if (activeKey === 'box_bag' && (k === 'boxGloveL' || k === 'boxGloveR')) {
          actor.heldProps[k].visible = true;
        } else if ((activeKey === 'sew_hand' || activeKey === 'sew_machine') && k === 'needleThread') {
          actor.heldProps[k].visible = true;
        } else {
          actor.heldProps[k].visible = (k === activeKey);
        }
      }
    }
  }

  function applyHairAndFaceFX(actor, dt, elapsedSec, moveWeight, poseName) {
    if (!actor) return;
    const t = elapsedSec || 0;
    const mv = Math.min(1, Math.max(0, moveWeight || 0));
    if (actor.hairSwayMeshes && actor.hairSwayMeshes.length) {
      const targetPitch = -0.025 - mv * 0.14 - (poseName === 'pool_edge_dive' ? 0.25 : 0);
      const swayZ = Math.sin(t * (2.6 + mv * 3.8)) * (0.014 + mv * 0.036);
      for (let i = 0; i < actor.hairSwayMeshes.length; i++) {
        const hm = actor.hairSwayMeshes[i];
        if (!hm) continue;
        hm.rotation.x = damp(hm.rotation.x, targetPitch, 10, dt);
        hm.rotation.z = damp(hm.rotation.z, swayZ * (i % 2 === 0 ? 1 : -0.7), 10, dt);
      }
    }
    if (actor.mouthMesh && actor.browL && actor.browR) {
      const baseMouthW = typeof actor.mouthBaseScaleX === 'number' ? actor.mouthBaseScaleX : 1.0;
      const baseSmileOpen = typeof actor.mouthBaseOpen === 'number' ? actor.mouthBaseOpen : 0;
      let mScaleY = baseSmileOpen > 0.34 ? baseSmileOpen : 0.28;
      let mScaleX = baseMouthW * (baseSmileOpen > 0.34 ? 1.04 : 1.0);
      let browTilt = 0;
      let browLift = 0.0265;
      if (poseName === 'converse' || poseName === 'admire_mirror' || poseName === 'sing' || poseName === 'pray_chapel') {
        mScaleY = Math.max(baseSmileOpen, 0.40) + Math.abs(Math.sin(t * 7.2)) * 0.48;
        mScaleX = baseMouthW * (0.96 + Math.sin(t * 3.4) * 0.09);
        browLift = 0.0285 + Math.max(0, Math.sin(t * 2.5)) * 0.003;
      } else if (poseName === 'eat' || poseName === 'eat_meal' || poseName === 'eat_in_bed') {
        mScaleY = 0.36 + Math.max(0, Math.sin(t * 10.5)) * 0.34;
        mScaleX = baseMouthW * 0.94;
      } else if (poseName === 'drink_sip') {
        mScaleY = 0.32 + Math.max(0, Math.sin(t * 2.0)) * 0.14;
        mScaleX = baseMouthW * 0.90;
      } else if (poseName === 'pain' || poseName === 'bed_pain' || poseName === 'patient_cough' || poseName === 'patient_shiver' || poseName === 'labor_breathe' || poseName === 'labor_push') {
        mScaleY = poseName === 'patient_cough' ? (0.48 + Math.max(0, Math.sin(t * 7.5)) * 0.24) : (poseName === 'labor_push' ? 0.62 : 0.54);
        mScaleX = baseMouthW * 0.86;
        browTilt = 0.12;
        browLift = 0.0240;
      } else if (poseName === 'relieved' || poseName === 'feed_baby' || poseName === 'labor_coach' || poseName === 'deliver_baby' || poseName === 'tend_baby') {
        mScaleX = baseMouthW * 1.10;
        mScaleY = Math.max(baseSmileOpen, 0.50);
        browLift = 0.0285;
      } else if (poseName === 'dance' || poseName === 'club_dance' || poseName === 'lift_baby' || poseName === 'curtsy' || poseName === 'jump_bed' || poseName === 'balance_beam' || poseName === 'drink_toast' || poseName === 'cake_cut' || poseName === 'open_gift' || poseName === 'pillow_fight' || poseName === 'cheer_clap' || poseName === 'selfie') {
        mScaleX = baseMouthW * 1.14;
        mScaleY = Math.max(baseSmileOpen, (poseName === 'jump_bed' || poseName === 'cheer_clap' || poseName === 'pillow_fight') ? 0.66 : 0.56);
        browLift = 0.029;
      } else if (poseName === 'box_bag' || poseName === 'barbell_squat' || poseName === 'cpr_resus' || poseName === 'manikin_cpr' || poseName === 'defib_shock') {
        browTilt = 0.09;
        browLift = 0.0245;
        mScaleY = 0.46;
        mScaleX = baseMouthW * 0.96;
      } else if (poseName === 'auscultate' || poseName === 'otoscope_exam' || poseName === 'operate_surgery' || poseName === 'surg_pass' || poseName === 'lab_microscope') {
        browTilt = 0.05;
        browLift = 0.0256;
      }
      actor.mouthMesh.visible = mScaleY > 0.34;
      actor.mouthMesh.scale.x = damp(actor.mouthMesh.scale.x, mScaleX, 14, dt);
      actor.mouthMesh.scale.y = damp(actor.mouthMesh.scale.y, mScaleY, 14, dt);
      if (actor.mouthTeeth) {
        const isIdleSmileTeeth = baseSmileOpen > 0.37 && poseName !== 'pain' && poseName !== 'bed_pain' && poseName !== 'patient_cough' && poseName !== 'patient_shiver' && poseName !== 'box_bag' && poseName !== 'barbell_squat' && poseName !== 'cpr_resus';
        const showTeeth =
          isIdleSmileTeeth ||
          poseName === 'converse' ||
          poseName === 'relieved' ||
          poseName === 'feed_baby' ||
          poseName === 'tend_baby' ||
          poseName === 'admire_mirror' ||
          poseName === 'sing' ||
          poseName === 'pray_chapel' ||
          poseName === 'dance' ||
          poseName === 'club_dance' ||
          poseName === 'drink_toast' ||
          poseName === 'cake_cut' ||
          poseName === 'open_gift' ||
          poseName === 'pillow_fight' ||
          poseName === 'cheer_clap' ||
          poseName === 'lift_baby' ||
          poseName === 'curtsy' ||
          poseName === 'jump_bed' ||
          poseName === 'balance_beam';
        actor.mouthTeeth.visible = showTeeth && mScaleY > 0.37;
        if (actor.mouthTeeth.visible) {
          actor.mouthTeeth.scale.x = damp(actor.mouthTeeth.scale.x, mScaleX * 0.96, 14, dt);
          actor.mouthTeeth.scale.y = damp(actor.mouthTeeth.scale.y, Math.min(1.05, Math.max(0.58, mScaleY * 1.25)), 14, dt);
        }
      }
      const baseBrowY = typeof actor.browBaseY === 'number' ? actor.browBaseY : 0.0265;
      const baseBrowRotZ = typeof actor.browBaseRotZ === 'number' ? actor.browBaseRotZ : Math.PI * 0.5;
      const browLiftDelta = browLift - 0.0265;
      actor.browL.position.y = damp(actor.browL.position.y, baseBrowY + browLiftDelta, 12, dt);
      actor.browR.position.y = damp(actor.browR.position.y, baseBrowY + browLiftDelta, 12, dt);
      actor.browL.rotation.z = damp(actor.browL.rotation.z, baseBrowRotZ + browTilt, 12, dt);
      actor.browR.rotation.z = damp(actor.browR.rotation.z, -baseBrowRotZ - browTilt, 12, dt);
    }
  }

  function applyLocomotion(actor, dt, elapsedSec, walkPhase, moveWeight, baseLeg) {
    if (!actor) return;
    const t = elapsedSec || 0;
    const s = 12;
    const hasMeal = Boolean(actor.carryingFood && actor.heldProps && actor.heldProps.mealTray);
    const extraProp = actor.carriedItem || actor.carriedProp || null;
    const activeCarry = hasMeal
      ? 'mealTray'
      : (extraProp && actor.heldProps && actor.heldProps[extraProp] ? extraProp : null);

    setHeldProp(actor, activeCarry);
    if (hasMeal) {
      actor.heldProps.mealTray.position.set(0, 0.242 + Math.abs(Math.sin(walkPhase * 2)) * 0.006 * moveWeight, actor.mealMode === 'drink' ? 0.305 : 0.335);
      actor.heldProps.mealTray.rotation.set(0, 0, 0);
    }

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

    const ws = actor.walkStyle || 'classic';
    const ageScaleWalk = actor.ageLook === 'elder' ? 0.78 : actor.ageLook === 'child' ? 1.08 : 1.0;
    let strideScale = 1.0;
    let armSwingScale = 1.0;
    let hipSwayScale = 1.0;
    let bounceScale = 1.0;
    let armSpreadOffset = 0.0;
    let shoulderLead = 0.0;
    let hipShiftX = 0.0;
    let headPitchOffset = 0.0;
    let torsoPitchOffset = 0.0;

    if (ws === 'feminine') {
      strideScale = 0.94;
      armSwingScale = 0.86;
      hipSwayScale = 2.05;
      hipShiftX = Math.sin(walkPhase) * 0.015 * moveWeight;
      armSpreadOffset = 0.032;
      headPitchOffset = -0.02;
    } else if (ws === 'masculine') {
      strideScale = 1.10;
      armSwingScale = 1.15;
      hipSwayScale = 0.65;
      armSpreadOffset = 0.055;
      shoulderLead = Math.cos(walkPhase) * 0.045 * moveWeight;
      torsoPitchOffset = 0.035 * moveWeight;
    } else if (ws === 'swagger') {
      strideScale = 1.05;
      armSwingScale = 1.24;
      hipSwayScale = 1.35;
      bounceScale = 1.32;
      armSpreadOffset = 0.045;
      shoulderLead = Math.sin(walkPhase) * 0.075 * moveWeight;
      headPitchOffset = -0.05;
    } else if (ws === 'energetic') {
      strideScale = 1.16;
      armSwingScale = 1.34;
      bounceScale = 1.85;
      hipSwayScale = 1.1;
      armSpreadOffset = 0.045;
      headPitchOffset = -0.03 + Math.sin(walkPhase * 2) * 0.028 * moveWeight;
    } else if (ws === 'snob') {
      strideScale = 0.88;
      armSwingScale = 0.54;
      hipSwayScale = 1.25;
      armSpreadOffset = 0.02;
      headPitchOffset = -0.10;
      torsoPitchOffset = -0.05;
    } else if (ws === 'goofy') {
      strideScale = 1.14;
      armSwingScale = 1.44;
      bounceScale = 2.1;
      hipSwayScale = 1.85;
      armSpreadOffset = 0.06;
      shoulderLead = Math.sin(walkPhase) * 0.08 * moveWeight;
      headPitchOffset = Math.sin(walkPhase) * 0.06 * moveWeight;
    }

    const swing = Math.sin(walkPhase) * 0.5 * strideScale * ageScaleWalk * moveWeight;
    const kneeBendL = Math.max(0, Math.sin(walkPhase + 0.45)) * 0.48 * strideScale * moveWeight;
    const kneeBendR = Math.max(0, Math.sin(-walkPhase + 0.45)) * 0.48 * strideScale * moveWeight;

    actor.leftLeg.rotation.x = dampAngle(actor.leftLeg.rotation.x, swing, 16, dt);
    actor.leftLeg.rotation.z = damp(actor.leftLeg.rotation.z, 0, s, dt);
    actor.rightLeg.rotation.x = dampAngle(actor.rightLeg.rotation.x, -swing, 16, dt);
    actor.rightLeg.rotation.z = damp(actor.rightLeg.rotation.z, 0, s, dt);

    if (actor.leftKnee) actor.leftKnee.rotation.x = damp(actor.leftKnee.rotation.x, kneeBendL, 16, dt);
    if (actor.rightKnee) actor.rightKnee.rotation.x = damp(actor.rightKnee.rotation.x, kneeBendR, 16, dt);

    let targetArmLX = -swing * 0.6 * armSwingScale;
    let targetArmRX = swing * 0.6 * armSwingScale;
    let targetArmLZ = -0.05 * (1 - moveWeight) - armSpreadOffset * moveWeight;
    let targetArmRZ = 0.05 * (1 - moveWeight) + armSpreadOffset * moveWeight;
    let targetElbowLX = -0.10 - Math.max(0, -swing) * 0.24 * moveWeight;
    let targetElbowRX = -0.10 - Math.max(0, swing) * 0.24 * moveWeight;
    let curlL = 0.16;
    let curlR = 0.16;

    if (hasMeal) {
      targetArmLX = -0.32 + Math.sin(walkPhase) * 0.03 * moveWeight;
      targetArmRX = -0.32 - Math.sin(walkPhase) * 0.03 * moveWeight;
      targetElbowLX = -1.06;
      targetElbowRX = -1.06;
      targetArmLZ = 0.14;
      targetArmRZ = -0.14;
      curlL = 0.72;
      curlR = 0.72;
    } else if (activeCarry === 'pharmacyBag') {
      targetArmRX = -0.14 + swing * 0.24;
      targetElbowRX = -0.22;
      targetArmRZ = 0.11;
      curlR = 0.85;
    } else if (activeCarry === 'gloveBox') {
      targetArmLX = -0.26 + Math.sin(walkPhase) * 0.03 * moveWeight;
      targetArmRX = -0.34 - Math.sin(walkPhase) * 0.03 * moveWeight;
      targetElbowLX = -0.92;
      targetElbowRX = -1.12;
      targetArmLZ = 0.14;
      targetArmRZ = -0.12;
      curlL = 0.76;
      curlR = 0.76;
    } else if (activeCarry === 'chart' || activeCarry === 'clipboardTablet' || activeCarry === 'palette' || activeCarry === 'scroll') {
      targetArmLX = -0.24 + Math.sin(walkPhase) * 0.04 * moveWeight;
      targetElbowLX = -1.04;
      targetArmLZ = 0.16;
      curlL = 0.78;
    } else if (activeCarry === 'platter') {
      targetArmRX = -0.36 + Math.sin(walkPhase) * 0.03 * moveWeight;
      targetElbowRX = -1.38;
      targetArmRZ = -0.04;
      curlR = 0.35;
    } else if (activeCarry === 'bloodPack') {
      targetArmRX = -0.28 + Math.sin(walkPhase) * 0.05 * moveWeight;
      targetElbowRX = -0.95;
      targetArmRZ = 0.08;
      curlR = 0.82;
    } else if (activeCarry === 'sterileTray' || activeCarry === 'medicalTray' || activeCarry === 'babyBundle' || activeCarry === 'book' || activeCarry === 'laundryBag' || activeCarry === 'ambuBag') {
      targetArmLX = -0.36 + Math.sin(walkPhase) * 0.03 * moveWeight;
      targetArmRX = -0.36 - Math.sin(walkPhase) * 0.03 * moveWeight;
      targetElbowLX = -1.14;
      targetElbowRX = -1.14;
      targetArmLZ = 0.22;
      targetArmRZ = -0.22;
      curlL = 0.74;
      curlR = 0.74;
    } else if (activeCarry === 'mop') {
      targetArmRX = -0.44 + swing * 0.20;
      targetElbowRX = -0.62;
      targetArmRZ = -0.10;
      curlR = 0.88;
    } else if (activeCarry === 'medicineCup' || activeCarry === 'teacup' || activeCarry === 'champagneFlute' || activeCarry === 'cocktailGlass' || activeCarry === 'cocoaMug' || activeCarry === 'icedCoffee') {
      targetArmRX = -0.28 + Math.sin(walkPhase) * 0.03 * moveWeight;
      targetElbowRX = -1.26;
      targetArmRZ = -0.08;
      curlR = 0.78;
    } else if (activeCarry === 'smartphone') {
      targetArmRX = -0.32 + Math.sin(walkPhase) * 0.04 * moveWeight;
      targetElbowRX = -1.12;
      targetArmRZ = -0.08;
      curlR = 0.78;
    } else if (
      activeCarry === 'syringe' || activeCarry === 'stethoscope' || activeCarry === 'otoscope' ||
      activeCarry === 'reflexHammer' || activeCarry === 'bpCuff' || activeCarry === 'ultrasoundProbe' ||
      activeCarry === 'phlebotomyKit' || activeCarry === 'instrument' || activeCarry === 'utensil' ||
      activeCarry === 'ladle' || activeCarry === 'toothbrush' || activeCarry === 'brush' ||
      activeCarry === 'quill' || activeCarry === 'needleThread' || activeCarry === 'babyBottle'
    ) {
      targetArmRX = -0.28 + swing * 0.22;
      targetElbowRX = -0.78;
      targetArmRZ = -0.04;
      curlR = 0.84;
    } else if (activeCarry === 'defibPaddle') {
      targetArmLX = -0.24 + swing * 0.20;
      targetArmRX = -0.24 - swing * 0.20;
      targetElbowLX = -0.78;
      targetElbowRX = -0.78;
      curlL = 0.86;
      curlR = 0.86;
    } else if (activeCarry === 'shoppingCart') {
      targetArmLX = -0.46 + Math.sin(walkPhase) * 0.02 * moveWeight;
      targetArmRX = -0.46 - Math.sin(walkPhase) * 0.02 * moveWeight;
      targetElbowLX = -0.58;
      targetElbowRX = -0.58;
      targetArmLZ = -0.05;
      targetArmRZ = 0.05;
      curlL = 0.88;
      curlR = 0.88;
      if (Array.isArray(actor.cartWheels) && moveWeight > 0.08) {
        const rollDelta = dt * 6.5 * moveWeight;
        for (let wi = 0; wi < actor.cartWheels.length; wi++) {
          if (actor.cartWheels[wi]) actor.cartWheels[wi].rotation.x += rollDelta;
        }
      }
    } else if (activeCarry === 'shoppingBasket') {
      targetArmRX = -0.14 + Math.sin(walkPhase) * 0.04 * moveWeight;
      targetElbowRX = -1.14;
      targetArmRZ = 0.09;
      curlR = 0.88;
    } else if (activeCarry === 'shoppingBag') {
      targetArmLX = -0.16 - swing * 0.22;
      targetElbowLX = -0.20;
      targetArmLZ = -0.11;
      curlL = 0.86;
      if (actor.hasSecondBag) {
        targetArmRX = -0.16 + swing * 0.22;
        targetElbowRX = -0.20;
        targetArmRZ = 0.11;
        curlR = 0.86;
      }
    } else if (activeCarry === 'giftBox') {
      targetArmLX = -0.36 + Math.sin(walkPhase) * 0.03 * moveWeight;
      targetArmRX = -0.36 - Math.sin(walkPhase) * 0.03 * moveWeight;
      targetElbowLX = -1.08;
      targetElbowRX = -1.08;
      targetArmLZ = 0.32;
      targetArmRZ = -0.32;
      curlL = 0.72;
      curlR = 0.72;
    } else if (activeCarry === 'cakePlate') {
      targetArmLX = -0.30 + Math.sin(walkPhase) * 0.04 * moveWeight;
      targetElbowLX = -1.08;
      targetArmLZ = 0.14;
      curlL = 0.65;
    } else if (activeCarry === 'pillow') {
      targetArmRX = -0.26 + swing * 0.18;
      targetElbowRX = -0.82;
      targetArmRZ = 0.12;
      curlR = 0.86;
    }

    actor.leftArm.rotation.x = dampAngle(actor.leftArm.rotation.x, targetArmLX, 16, dt);
    actor.leftArm.rotation.y = damp(actor.leftArm.rotation.y, 0, 14, dt);
    actor.leftArm.rotation.z = damp(actor.leftArm.rotation.z, targetArmLZ, s, dt);
    actor.rightArm.rotation.x = dampAngle(actor.rightArm.rotation.x, targetArmRX, 16, dt);
    actor.rightArm.rotation.y = damp(actor.rightArm.rotation.y, 0, 14, dt);
    actor.rightArm.rotation.z = damp(actor.rightArm.rotation.z, targetArmRZ, s, dt);
    if (actor.leftElbow) actor.leftElbow.rotation.x = damp(actor.leftElbow.rotation.x, targetElbowLX, 16, dt);
    if (actor.rightElbow) actor.rightElbow.rotation.x = damp(actor.rightElbow.rotation.x, targetElbowRX, 16, dt);

    applyFingerCurl(actor.leftFingers, -1, curlL, dt);
    applyFingerCurl(actor.rightFingers, 1, curlR, dt);

    const targetBodyY =
      baseLeg +
      Math.abs(Math.sin(walkPhase * 2)) * 0.02 * bounceScale * moveWeight +
      Math.sin(t * 2.1) * 0.008 * (1 - moveWeight);
    actor.bodyGroup.position.x = damp(actor.bodyGroup.position.x, hipShiftX, 14, dt);
    actor.bodyGroup.position.y = damp(actor.bodyGroup.position.y, targetBodyY, 16, dt);
    actor.bodyGroup.rotation.x = damp(actor.bodyGroup.rotation.x, (actor.postureTilt || 0) + torsoPitchOffset + Math.sin(t * 1.9) * 0.015 * (1 - moveWeight), s, dt);
    actor.bodyGroup.rotation.y = damp(actor.bodyGroup.rotation.y, shoulderLead, 14, dt);
    actor.bodyGroup.rotation.z = damp(actor.bodyGroup.rotation.z, Math.sin(walkPhase) * 0.028 * hipSwayScale * moveWeight, 14, dt);

    actor.headGroup.rotation.x = damp(actor.headGroup.rotation.x, headPitchOffset + Math.sin(t * 1.1) * 0.025 * (1 - moveWeight), s, dt);
    actor.headGroup.rotation.y = damp(actor.headGroup.rotation.y, Math.sin(t * 0.85) * 0.08 * (1 - moveWeight), 10, dt);

    if (actor.skirtMesh) {
      actor.skirtMesh.rotation.x = damp(actor.skirtMesh.rotation.x, 0, 12, dt);
      actor.skirtMesh.rotation.z = damp(actor.skirtMesh.rotation.z, Math.sin(walkPhase) * 0.032 * hipSwayScale * moveWeight, 14, dt);
      actor.skirtMesh.scale.x = damp(actor.skirtMesh.scale.x, 1, 12, dt);
      actor.skirtMesh.scale.z = damp(actor.skirtMesh.scale.z, 1, 12, dt);
    }
    applyHairAndFaceFX(actor, dt, t, moveWeight, null);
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
    if (actor.leftElbow) actor.leftElbow.rotation.x = damp(actor.leftElbow.rotation.x, isMoving ? -0.22 : -0.45, 12, dt);
    if (actor.rightElbow) actor.rightElbow.rotation.x = damp(actor.rightElbow.rotation.x, isMoving ? -0.22 : -0.45, 12, dt);

    applyFingerCurl(actor.leftFingers, -1, 0.08, dt);
    applyFingerCurl(actor.rightFingers, 1, 0.08, dt);

    actor.bodyGroup.position.x = damp(actor.bodyGroup.position.x, 0, 12, dt);
    actor.bodyGroup.position.y = damp(actor.bodyGroup.position.y, legC, 12, dt);
    actor.bodyGroup.rotation.x = damp(actor.bodyGroup.rotation.x, bodyPitch, s, dt);
    actor.bodyGroup.rotation.y = damp(actor.bodyGroup.rotation.y, 0, 12, dt);
    actor.bodyGroup.rotation.z = damp(actor.bodyGroup.rotation.z, bodyRoll, s, dt);

    actor.headGroup.rotation.x = damp(actor.headGroup.rotation.x, headPitch, s, dt);
    actor.headGroup.rotation.y = damp(actor.headGroup.rotation.y, headYaw, s, dt);

    if (actor.skirtMesh) {
      actor.skirtMesh.rotation.x = damp(actor.skirtMesh.rotation.x, 0.08, s, dt);
      actor.skirtMesh.rotation.z = damp(actor.skirtMesh.rotation.z, 0, s, dt);
      actor.skirtMesh.scale.x = damp(actor.skirtMesh.scale.x, 0.86, s, dt);
      actor.skirtMesh.scale.z = damp(actor.skirtMesh.scale.z, 0.52, s, dt);
    }
    applyHairAndFaceFX(actor, dt, t, Math.max(0.4, mv), 'swim');
  }

  function applyPose(actor, poseName, dt, elapsedSec, spec) {
    if (!actor) return;
    const t = elapsedSec || 0;
    const baseLeg = actor.baseLeg || 0.94;
    const cfg = spec || {};

    let activeProp = null;
    if (poseName === 'read' || poseName === 'sit_read') activeProp = 'book';
    else if (poseName === 'eat' || poseName === 'eat_in_bed') activeProp = 'teacup';
    else if (poseName === 'eat_meal') activeProp = 'eat_meal';
    else if (poseName === 'paint') activeProp = 'paint';
    else if (poseName === 'cook') activeProp = 'ladle';
    else if (poseName === 'serve') activeProp = 'platter';
    else if (poseName === 'work_operate' || poseName === 'operate_surgery' || poseName === 'surg_pass') activeProp = 'instrument';
    else if (poseName === 'work_examine') activeProp = 'work_examine';
    else if (poseName === 'work_station' || poseName === 'intern_observe') activeProp = 'chart';
    else if (poseName === 'auscultate') activeProp = 'stethoscope';
    else if (poseName === 'otoscope_exam') activeProp = 'otoscope';
    else if (poseName === 'reflex_tap') activeProp = 'reflexHammer';
    else if (poseName === 'bp_check') activeProp = 'bp_check';
    else if (poseName === 'iv_hang') activeProp = 'bloodPack';
    else if (poseName === 'ambu_bag') activeProp = 'ambuBag';
    else if (poseName === 'defib_shock') activeProp = 'defib_shock';
    else if (poseName === 'ultrasound_scan') activeProp = 'ultrasound_scan';
    else if (poseName === 'blood_draw') activeProp = 'phlebotomyKit';
    else if (poseName === 'rx_dispense') activeProp = 'pharmacyBag';
    else if (poseName === 'feed_baby') activeProp = 'feed_baby';
    else if (poseName === 'lab_microscope') activeProp = 'clipboardTablet';
    else if (poseName === 'give_shot') activeProp = 'syringe';
    else if (poseName === 'give_meds') activeProp = actor.carriedItem === 'medicalTray' ? 'carry_med_tray' : 'give_meds';
    else if (poseName === 'carry_med_tray') activeProp = 'carry_med_tray';
    else if (poseName === 'write_quill') activeProp = 'write_quill';
    else if (poseName === 'brush_teeth') activeProp = 'toothbrush';
    else if (poseName === 'phone_bed') activeProp = 'smartphone';
    else if (poseName === 'operate_washer') activeProp = 'laundryBag';
    else if (poseName === 'barbell_squat') activeProp = 'barbell';
    else if (poseName === 'box_bag') activeProp = 'box_bag';
    else if (poseName === 'sew_hand' || poseName === 'sew_machine') activeProp = 'needleThread';
    else if (poseName === 'lift_baby') activeProp = 'babyBundle';
    else if (poseName === 'pillow_fight') activeProp = 'pillow';
    else if (poseName === 'open_gift') activeProp = 'giftBox';
    else if (poseName === 'drink_toast') activeProp = (actor.carriedItem === 'cocktailGlass' || actor.carriedItem === 'cocoaMug' || actor.carriedItem === 'icedCoffee') ? actor.carriedItem : 'champagneFlute';
    else if (poseName === 'drink_sip') activeProp = (actor.carriedItem === 'champagneFlute' || actor.carriedItem === 'cocktailGlass' || actor.carriedItem === 'cocoaMug' || actor.carriedItem === 'icedCoffee' || actor.carriedItem === 'teacup') ? actor.carriedItem : 'icedCoffee';
    else if (poseName === 'cake_cut') activeProp = 'cake_cut';
    else if (poseName === 'selfie') activeProp = 'selfie';
    else if (poseName === 'browse_shelf') activeProp = (actor.carriedItem === 'shoppingBag' || actor.carriedItem === 'shoppingBasket' || actor.carriedItem === 'shoppingCart') ? actor.carriedItem : null;
    else if ((poseName === 'converse' || poseName === 'dance' || poseName === 'club_dance' || poseName === 'sing' || poseName === 'powder' || poseName === 'admire_mirror' || poseName === 'wheelchair_sit') && actor.carriedItem && actor.heldProps && actor.heldProps[actor.carriedItem]) activeProp = actor.carriedItem;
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
    let elbowLX = -0.10;
    let elbowRX = -0.10;

    let bodyY = baseLeg;
    let bodyRotX = 0;
    let bodyRotZ = 0;
    let headRotX = 0;
    let headRotY = 0;
    let skirtRotX = 0;
    let skirtRotZ = 0;
    let skirtScaleX = 1.0;
    let skirtScaleZ = 1.0;

    if (poseName === 'sleep' || poseName === 'nap' || poseName === 'bed_pain' || poseName === 'surgery_supine' || poseName === 'labor_breathe' || poseName === 'labor_push') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const aScale = actor.ageScale || 1;
      const isSurg = poseName === 'surgery_supine';
      const isLabor = poseName === 'labor_breathe' || poseName === 'labor_push';
      rigRotX = -Math.PI * 0.5;
      rigY = typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : (isSurg ? -0.01 : -0.015);
      if (aScale < 0.95) rigZ = -0.34;
      const breath = Math.sin(t * (poseName === 'bed_pain' || poseName === 'labor_push' ? 3.2 : 1.45));
      hipLX = isLabor ? -0.46 : (-0.04 + breath * 0.01);
      hipRX = isLabor ? -0.46 : (-0.08 - breath * 0.01);
      if (isLabor) {
        hipLZ = -0.15;
        hipRZ = 0.15;
      }
      kneeLX = isLabor ? 0.90 : (poseName === 'bed_pain' ? 0.34 : 0.06);
      kneeRX = isLabor ? 0.90 : (poseName === 'bed_pain' ? 0.28 : 0.1);
      if (poseName === 'bed_pain') {
        // Patient lying in pain clutching chest/abdomen, keeping right arm abducted if IV access requested
        armLX = -0.14 + breath * 0.04;
        elbowLX = -1.24;
        armLY = 0.24;
        armLZ = 0.14;
        if (cfg.ivArmOut) {
          armRX = -0.08;
          armRY = -0.14;
          armRZ = 0.48;
          elbowRX = -0.06;
        } else {
          armRX = -0.18 - Math.abs(breath) * 0.06;
          elbowRX = -1.38;
          armRY = -0.28;
          armRZ = -0.14;
        }
        headRotX = 0.20;
        headRotY = Math.sin(t * 2.1) * 0.22;
        bodyRotZ = breath * 0.045;
        skirtScaleX = 0.68;
        skirtScaleZ = 0.22;
        skirtRotX = 0.02;
      } else if (isLabor) {
        const pushEffort = poseName === 'labor_push' ? Math.max(0, breath) : 0;
        armLX = -0.24;
        elbowLX = -0.78;
        armLZ = 0.22;
        armRX = -0.24 - pushEffort * 0.10;
        elbowRX = -0.86;
        armRZ = -0.22;
        bodyRotX = -0.08 + pushEffort * 0.08;
        headRotX = 0.18 + pushEffort * 0.18;
        headRotY = Math.sin(t * 1.4) * 0.10;
        skirtScaleX = 0.74;
        skirtScaleZ = 0.26;
        skirtRotX = -0.14;
      } else if (isSurg || cfg.ivArmOut) {
        // Right IV arm abducted smoothly onto OR armboard or bedside IV access side
        armLX = -0.16 + breath * 0.014;
        armLZ = 0.14;
        elbowLX = -0.12;
        armRX = -0.10;
        armRY = -0.16;
        armRZ = isSurg ? 0.62 : 0.46;
        elbowRX = -0.08;
        headRotX = 0.12;
        headRotY = isSurg ? 0.02 : 0.10;
        skirtScaleX = 0.68;
        skirtScaleZ = 0.22;
        skirtRotX = 0.02;
        bodyRotZ = breath * 0.012;
      } else {
        // Arms relaxed smoothly outside torso on mattress with natural gentle elbow curve; head resting on pillow
        armLX = -0.18 + breath * 0.015;
        armRX = -0.20 - breath * 0.015;
        elbowLX = -0.32;
        elbowRX = -0.36;
        armLZ = -0.16;
        armRZ = 0.16;
        headRotX = 0.14;
        headRotY = poseName === 'sleep' ? 0.14 : 0.06;
        skirtScaleX = 0.68;
        skirtScaleZ = 0.22;
        skirtRotX = 0.02;
        bodyRotZ = breath * 0.015;
      }
    } else if (poseName === 'daydream' || poseName === 'eat_in_bed' || poseName === 'phone_bed') {
      // Grounded propped-up reclining sit directly atop mattress/lounger cushion (legs & feet resting cleanly on bed!)
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const rScaleY = (actor.rig && actor.rig.scale ? actor.rig.scale.y : 1) || 1;
      const aScale = actor.ageScale || 1;
      const seatOff = (typeof cfg.rigOffsetY === 'number' && cfg.rigOffsetY < 0.06) ? cfg.rigOffsetY : 0.044;
      rigY = (seatOff / rScaleY) - baseLeg;
      if (poseName === 'daydream') {
        rigZ = typeof cfg.rigOffsetZ === 'number' ? cfg.rigOffsetZ : 0;
      } else {
        rigZ = typeof cfg.rigOffsetZ === 'number' ? cfg.rigOffsetZ : (-1.20 / aScale);
      }
      const breath = Math.sin(t * (poseName === 'daydream' ? 2.0 : 1.4));
      hipLX = -1.565 + breath * 0.006;
      hipRX = -1.555 - breath * 0.006;
      kneeLX = 0.045;
      kneeRX = 0.055;
      skirtRotX = -0.96;
      skirtScaleX = 0.86;
      skirtScaleZ = 0.56;
      if (poseName === 'daydream') {
        bodyRotX = -0.48 + breath * 0.015;
        headRotX = 0.22;
        headRotY = Math.sin(t * 0.65) * 0.14;
        armLX = -0.44 + breath * 0.03;
        armRX = -0.52 - breath * 0.03;
        armLZ = -0.14;
        armRZ = 0.14;
      } else if (poseName === 'eat_in_bed') {
        const sip = Math.max(0, Math.sin(t * 2.1));
        bodyRotX = -0.32;
        armLX = -0.36;
        elbowLX = -0.82;
        armLZ = 0.12;
        armRX = -0.44 - sip * 0.92;
        armRY = -0.12 - sip * 0.44;
        armRZ = -0.14 - sip * 0.42;
        elbowRX = -1.04 - sip * 0.38;
        headRotX = 0.24 - sip * 0.06;
        headRotY = Math.sin(t * 0.75) * 0.1;
      } else {
        const scroll = Math.sin(t * 3.8);
        bodyRotX = -0.40;
        armLX = -0.34;
        elbowLX = -0.92;
        armLZ = 0.14;
        armRX = -0.46 + scroll * 0.03;
        armRY = -0.22;
        armRZ = -0.16;
        elbowRX = -1.36;
        headRotX = 0.36;
        headRotY = Math.sin(t * 1.1) * 0.06;
      }
      bodyRotZ = breath * 0.012;
    } else if (poseName === 'pain') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const wince = Math.sin(t * 3.4);
      bodyRotX = 0.24 + Math.abs(wince) * 0.04;
      bodyRotZ = Math.sin(t * 7.2) * 0.025;
      hipLX = -0.14;
      hipRX = -0.10;
      kneeLX = 0.24;
      kneeRX = 0.20;
      armLX = -0.46 + wince * 0.05;
      elbowLX = -1.32;
      armLZ = 0.26;
      armRX = -0.48 - wince * 0.05;
      elbowRX = -1.36;
      armRZ = -0.26;
      headRotX = 0.28 + Math.sin(t * 2.4) * 0.05;
      headRotY = Math.sin(t * 1.9) * 0.16;
    } else if (poseName === 'serve') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const sway = Math.sin(t * 1.4) * 0.025;
      bodyRotX = 0.03;
      armLX = -0.16;
      elbowLX = -0.32;
      armLZ = -0.10;
      armRX = -0.34 + sway;
      elbowRX = -1.34;
      armRZ = -0.04;
      headRotX = 0.04;
      headRotY = Math.sin(t * 0.9) * 0.08;
    } else if (poseName === 'work_operate' || poseName === 'operate_surgery') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const isSurg = poseName === 'operate_surgery';
      const fine = Math.sin(t * (isSurg ? 4.4 : 4.2)) * (isSurg ? 0.055 : 0.05);
      const micro = Math.cos(t * 3.4) * 0.04;
      bodyRotX = isSurg ? 0.20 : 0.14;
      armLX = -0.86 + micro;
      elbowLX = -0.58;
      armLZ = isSurg ? 0.16 : 0.14;
      armRX = -0.96 + fine;
      elbowRX = -0.56 - Math.abs(fine) * 0.4;
      armRY = 0.10;
      armRZ = isSurg ? -0.14 : -0.12;
      headRotX = isSurg ? 0.30 : 0.26;
      headRotY = Math.sin(t * 1.1) * 0.06;
    } else if (poseName === 'give_shot') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const press = Math.max(0, Math.sin(t * 2.5));
      const isHandSite = cfg.targetSite === 'hand';
      if (isHandSite) {
        // Clinician leans calmly beside bed/chair, steadies wrist, guides needle tip directly onto dorsal hand IV port
        bodyRotX = 0.34;
        rigY = -0.06;
        armLX = -0.78;
        elbowLX = -0.46;
        armLZ = 0.08;
        armRX = -0.84 - press * 0.10;
        elbowRX = -0.44 - press * 0.08;
        armRY = -0.16;
        armRZ = -0.12;
        headRotX = 0.34;
      } else {
        // Upper deltoid arm injection: left hand steadies shoulder, right needle presses smoothly inward into arm
        bodyRotX = 0.18;
        armLX = -0.88;
        elbowLX = -0.42;
        armLZ = 0.10;
        armRX = -1.00 - press * 0.10;
        elbowRX = -0.52 - press * 0.08;
        armRY = -0.14;
        armRZ = -0.10;
        headRotX = 0.22;
      }
      headRotY = Math.sin(t * 0.9) * 0.05;
    } else if (poseName === 'present_arm_shot' || poseName === 'present_hand_iv') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const flinch = Math.max(0, Math.sin(t * 2.5)) * 0.03;
      if (poseName === 'present_hand_iv') {
        armLX = -0.14;
        elbowLX = -0.22;
        armRX = -0.68;
        armRY = -0.12;
        armRZ = 0.26;
        elbowRX = -0.22;
        headRotX = 0.14;
        headRotY = 0.14;
      } else {
        armLX = -0.14;
        elbowLX = -0.24;
        armRX = -0.34;
        armRY = -0.18;
        armRZ = 0.28 + flinch;
        elbowRX = -0.35;
        headRotX = 0.08;
        headRotY = -0.24;
      }
    } else if (poseName === 'give_meds' || poseName === 'carry_med_tray') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const offer = Math.sin(t * 2.1);
      if (actor.carriedItem === 'medicalTray' || poseName === 'carry_med_tray') {
        bodyRotX = 0.05;
        armLX = -0.36;
        armRX = -0.36;
        elbowLX = -1.14;
        elbowRX = -1.14;
        armLZ = 0.22;
        armRZ = -0.22;
        headRotX = 0.12;
      } else {
        bodyRotX = 0.10;
        armLX = -0.78;
        elbowLX = -0.82;
        armLZ = 0.16;
        armRX = -0.96 - offer * 0.10;
        elbowRX = -0.44;
        armRZ = -0.06;
        headRotX = 0.16 + offer * 0.05;
      }
      headRotY = Math.sin(t * 1.0) * 0.08;
    } else if (poseName === 'intern_observe') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const jot = Math.sin(t * 5.4);
      bodyRotX = 0.05;
      armLX = -0.26;
      elbowLX = -1.04;
      armLZ = 0.16;
      armRX = -0.48 + jot * 0.06;
      elbowRX = -0.86;
      armRZ = -0.14;
      headRotX = 0.16 + Math.sin(t * 1.35) * 0.09;
      headRotY = Math.sin(t * 0.85) * 0.18;
    } else if (poseName === 'work_examine') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const check = Math.sin(t * 2.8) * 0.10;
      bodyRotX = 0.10;
      armLX = -0.26;
      elbowLX = -1.04;
      armLZ = 0.16;
      armRX = -0.78 + check;
      elbowRX = -0.56;
      armRZ = -0.10;
      headRotX = 0.18;
      headRotY = Math.sin(t * 1.3) * 0.14;
    } else if (poseName === 'work_station') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const typeL = Math.sin(t * 7.2) * 0.07;
      const typeR = Math.cos(t * 7.8) * 0.07;
      bodyRotX = 0.06;
      armLX = -0.46 + typeL;
      elbowLX = -0.82;
      armLZ = 0.10;
      armRX = -0.46 + typeR;
      elbowRX = -0.82;
      armRZ = -0.10;
      headRotX = 0.08;
      headRotY = Math.sin(t * 1.1) * 0.20;
    } else if (poseName === 'cpr_resus') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const compress = Math.sin(t * 9.8);
      bodyRotX = 0.24 + Math.max(0, compress) * 0.14;
      rigY = -0.06 - Math.max(0, compress) * 0.04;
      hipLX = -0.16;
      hipRX = -0.12;
      kneeLX = 0.22;
      kneeRX = 0.18;
      armLX = -1.24 - compress * 0.14;
      armRX = -1.24 - compress * 0.14;
      elbowLX = -0.16;
      elbowRX = -0.16;
      armLZ = 0.34;
      armRZ = -0.34;
      headRotX = 0.34;
      headRotY = Math.sin(t * 1.4) * 0.06;
    } else if (poseName === 'mop_sanitize') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const sweep = Math.sin(t * 3.6);
      bodyRotX = 0.14;
      bodyRotZ = sweep * 0.04;
      armLX = -0.58 + sweep * 0.14;
      elbowLX = -0.52;
      armLZ = 0.10 - sweep * 0.08;
      armRX = -0.72 - sweep * 0.18;
      elbowRX = -0.58;
      armRZ = -0.12 - sweep * 0.14;
      headRotX = 0.22;
      headRotY = sweep * 0.14;
    } else if (poseName === 'tend_baby') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const rock = Math.sin(t * 2.1);
      bodyRotX = 0.06;
      bodyRotZ = rock * 0.045;
      armLX = -0.52 + rock * 0.04;
      armRX = -0.52 - rock * 0.04;
      elbowLX = -1.16;
      elbowRX = -1.16;
      armLZ = 0.28;
      armRZ = -0.28;
      headRotX = 0.24 + Math.sin(t * 1.3) * 0.03;
      headRotY = rock * 0.12;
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
      armLX = -0.82 + scrub * 0.10;
      armRX = -0.82 - scrub * 0.10;
      elbowLX = -1.42 + scrub * 0.14;
      elbowRX = -1.42 - scrub * 0.14;
      armLZ = -0.16;
      armRZ = 0.16;
      headRotX = -0.18 + Math.sin(t * 2.5) * 0.06;
      bodyRotZ = Math.sin(t * 2.4) * 0.03;
    } else if (
      poseName === 'sit' ||
      poseName === 'eat' ||
      poseName === 'eat_meal' ||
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
        const glance = Math.sin(t * 1.4) * 0.03;
        armLX = -0.26 + glance;
        armRX = -0.26 - glance;
        elbowLX = -1.34;
        elbowRX = -1.34;
        armLZ = 0.10;
        armRZ = -0.10;
        bodyRotX = 0.04;
        headRotX = 0.24;
        headRotY = Math.sin(t * 0.75) * 0.08;
      } else if (poseName === 'eat_meal') {
        const isDrinkMode = actor.mealMode === 'drink' || cfg.mealMode === 'drink';
        if (actor.heldProps && actor.heldProps.mealTray) {
          actor.heldProps.mealTray.position.set(0, 0.278, isDrinkMode ? 0.38 : 0.42);
          actor.heldProps.mealTray.rotation.set(0, 0, 0);
        }
        if (isDrinkMode) {
          const sipWave = Math.max(0, Math.sin(t * 1.85));
          bodyRotX = 0.02;
          armLX = -0.34;
          elbowLX = -0.82;
          armLZ = 0.12;
          armRX = -0.44 - sipWave * 0.92;
          armRY = -0.12 - sipWave * 0.44;
          armRZ = -0.12 - sipWave * 0.44;
          elbowRX = -1.04 - sipWave * 0.38;
          headRotX = 0.08 - sipWave * 0.10;
          headRotY = Math.sin(t * 0.75) * 0.09;
        } else {
          const cycleDur = 3.8;
          const cycleIdx = Math.floor(t / cycleDur);
          const phase = (t % cycleDur) / cycleDur;
          const sipTurn = (cycleIdx % 4 === 3) && phase >= 0.62 && phase <= 0.94;
          if (phase < 0.28) {
            // Reach down & scoop bite cleanly from plate/bowl on tray
            bodyRotX = 0.12;
            armRX = -0.42;
            elbowRX = -1.16;
            armRY = -0.24;
            armRZ = -0.22;
            armLX = -0.32;
            elbowLX = -0.88;
            armLZ = 0.14;
            headRotX = 0.24;
            headRotY = -0.04;
          } else if (phase < 0.54) {
            // Lift spoon/fork directly to mouth
            bodyRotX = 0.05;
            armRX = -1.36;
            armRY = -0.56;
            armRZ = -0.56;
            elbowRX = -1.42;
            armLX = -0.32;
            elbowLX = -0.88;
            armLZ = 0.14;
            headRotX = 0.10;
            headRotY = 0;
          } else {
            // Lower hand to tray rim & chew naturally (or take a drink sip every 4th bite)
            bodyRotX = 0.03;
            armRX = -0.36;
            elbowRX = -1.04;
            armRY = -0.08;
            armRZ = -0.08;
            armLX = sipTurn ? -1.26 : -0.32;
            elbowLX = sipTurn ? -1.38 : -0.88;
            armLY = sipTurn ? 0.50 : 0;
            armLZ = sipTurn ? 0.50 : 0.14;
            headRotX = sipTurn ? 0.04 : (0.04 + Math.sin(t * 11.5) * 0.048);
            headRotY = sipTurn ? 0.05 : (Math.sin(t * 1.1) * 0.08);
          }
        }
      } else if (poseName === 'eat') {
        const sip = Math.max(0, Math.sin(t * 2.4));
        armLX = -0.32;
        elbowLX = -0.84;
        armLZ = 0.10;
        armRX = -0.44 - sip * 0.92;
        armRY = -0.12 - sip * 0.44;
        armRZ = -0.12 - sip * 0.44;
        elbowRX = -1.04 - sip * 0.38;
        bodyRotX = 0.06;
        headRotX = 0.10 - sip * 0.06;
      } else if (poseName === 'piano') {
        const lPlay = Math.sin(t * 6.5) * 0.14;
        const rPlay = Math.cos(t * 7.2) * 0.14;
        armLX = -0.32 + lPlay;
        armRX = -0.32 + rPlay;
        elbowLX = -1.26;
        elbowRX = -1.26;
        armLZ = -0.14;
        armRZ = 0.14;
        bodyRotX = 0.08;
        bodyRotZ = Math.sin(t * 1.8) * 0.04;
        headRotX = 0.14;
        headRotY = Math.sin(t * 1.4) * 0.12;
      } else if (poseName === 'chess') {
        const reach = Math.max(0, Math.sin(t * 1.9));
        armLX = -0.24;
        elbowLX = -0.68;
        armLZ = -0.16;
        armRX = -0.32 - reach * 0.65;
        elbowRX = -0.86 + reach * 0.36;
        armRZ = 0.08;
        bodyRotX = 0.12 + reach * 0.08;
        headRotX = 0.24;
        headRotY = Math.sin(t * 0.85) * 0.14;
      } else if (poseName === 'powder') {
        const dab = Math.sin(t * 3.8) * 0.06;
        armLX = -0.36;
        elbowLX = -0.96;
        armLZ = 0.06;
        armRX = -0.88 + dab;
        armRY = -0.30;
        armRZ = -0.18;
        elbowRX = -1.68 + dab * 0.5;
        headRotX = -0.02;
        headRotY = Math.sin(t * 1.2) * 0.14;
      } else if (poseName === 'toilet') {
        armLX = -0.32;
        armRX = -0.32;
        elbowLX = -0.64;
        elbowRX = -0.64;
        armLZ = -0.10;
        armRZ = 0.10;
        bodyRotX = 0.12;
        headRotX = 0.14;
        headRotY = Math.sin(t * 0.65) * 0.14;
      } else if (poseName === 'sofa') {
        armLX = -0.34;
        armRX = -0.34;
        elbowLX = -0.74;
        elbowRX = -0.74;
        armLZ = -0.10;
        armRZ = 0.10;
        bodyRotX = -0.12;
        headRotY = Math.sin(t * 0.7) * 0.16;
      } else {
        armLX = -0.36;
        armRX = -0.36;
        elbowLX = -0.68;
        elbowRX = -0.68;
        armLZ = -0.06;
        armRZ = 0.06;
        bodyRotX = -0.04;
        headRotY = Math.sin(t * 0.65) * 0.14;
      }
    } else if (poseName === 'paint') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const stroke = Math.sin(t * 3.8);
      armLX = -0.34;
      elbowLX = -1.08;
      armLZ = 0.12;
      armRX = -0.86 + stroke * 0.18;
      elbowRX = -0.78 - stroke * 0.14;
      armRZ = 0.08 + Math.cos(t * 3.2) * 0.08;
      bodyRotX = 0.04;
      headRotX = -0.04;
      headRotY = stroke * 0.08;
    } else if (poseName === 'wash') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const rub = Math.sin(t * 7.2);
      const splash = Math.max(0, Math.sin(t * 1.65 - 1.1));
      bodyRotX = 0.16 + splash * 0.06;
      armLX = -0.58 + rub * 0.08 - splash * 0.32;
      armRX = -0.58 - rub * 0.08 - splash * 0.32;
      elbowLX = -0.96 - splash * 0.35;
      elbowRX = -0.96 - splash * 0.35;
      armLZ = 0.12 + splash * 0.06;
      armRZ = -0.12 - splash * 0.06;
      headRotX = 0.20 - splash * 0.08;
      headRotY = Math.sin(t * 1.4) * 0.06;
    } else if (poseName === 'cook') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const stir = Math.sin(t * 4.4);
      const taste = Math.max(0, Math.sin(t * 0.9 - 1.25));
      bodyRotX = 0.08 - taste * 0.04;
      armLX = -0.38 + Math.sin(t * 2.2) * 0.03;
      elbowLX = -0.78;
      armLZ = 0.08;
      armRX = -0.56 + stir * 0.14 - taste * 0.44;
      elbowRX = -0.94 - taste * 0.42;
      armRZ = -0.06 + Math.cos(t * 4.4) * 0.10;
      headRotX = 0.18 - taste * 0.10;
      headRotY = Math.sin(t * 1.2) * 0.08;
    } else if (poseName === 'read') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const sway = Math.sin(t * 1.5) * 0.025;
      armLX = -0.26 + sway;
      armRX = -0.26 - sway;
      elbowLX = -1.34;
      elbowRX = -1.34;
      armLZ = 0.10;
      armRZ = -0.10;
      headRotX = 0.24;
      headRotY = Math.sin(t * 0.8) * 0.08;
    } else if (poseName === 'warm') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const sway = Math.sin(t * 2.0) * 0.05;
      armLX = -0.64 + sway;
      armRX = -0.64 - sway;
      elbowLX = -0.58;
      elbowRX = -0.58;
      armLZ = -0.16;
      armRZ = 0.16;
      headRotX = -0.04;
      headRotY = Math.sin(t * 0.8) * 0.1;
    } else if (poseName === 'dance') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const waltz = t * 2.8;
      const holdingDrinkR = actor.carriedItem === 'champagneFlute' || actor.carriedItem === 'cocktailGlass' || actor.carriedItem === 'cocoaMug' || actor.carriedItem === 'icedCoffee';
      const holdingCakeL = actor.carriedItem === 'cakePlate';
      rigRotY = Math.sin(t * 0.9) * 0.32;
      rigY = Math.abs(Math.sin(waltz)) * 0.045;
      hipLX = Math.sin(waltz) * 0.28;
      hipRX = -Math.sin(waltz) * 0.28;
      kneeLX = Math.max(0, Math.cos(waltz)) * 0.28;
      kneeRX = Math.max(0, -Math.cos(waltz)) * 0.28;
      armLX = holdingCakeL ? -0.34 : (-0.36 + Math.sin(waltz) * 0.18);
      armRX = holdingDrinkR ? (-0.32 + Math.sin(waltz * 0.5) * 0.06) : (-0.42 - Math.sin(waltz) * 0.18);
      elbowLX = holdingCakeL ? -1.08 : -0.48;
      elbowRX = holdingDrinkR ? -1.24 : -0.48;
      armLZ = holdingCakeL ? 0.14 : (-0.16 - Math.abs(Math.cos(waltz)) * 0.08);
      armRZ = holdingDrinkR ? -0.06 : (0.16 + Math.abs(Math.cos(waltz)) * 0.08);
      bodyRotZ = Math.sin(waltz * 0.5) * 0.05;
      headRotY = Math.sin(waltz * 0.5) * 0.12;
      skirtRotZ = Math.sin(waltz) * 0.10;
    } else if (poseName === 'drink_toast') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const cyc = (t % 3.6) / 3.6;
      const raiseToast = cyc < 0.45 ? Math.sin((cyc / 0.45) * Math.PI) : 0;
      const sipGlass = cyc >= 0.45 ? Math.sin(((cyc - 0.45) / 0.55) * Math.PI) : 0;
      bodyRotX = -0.02 * raiseToast;
      armLX = -0.22 + Math.sin(t * 1.8) * 0.05;
      elbowLX = -0.24;
      armLZ = -0.08;
      armRX = -0.44 - raiseToast * 1.10 - sipGlass * 0.92;
      armRY = -0.10 - sipGlass * 0.46;
      armRZ = -0.12 - raiseToast * 0.04 - sipGlass * 0.44;
      elbowRX = -1.04 + raiseToast * 0.52 - sipGlass * 0.38;
      headRotX = -0.08 * raiseToast + 0.04 * sipGlass;
      headRotY = Math.sin(t * 1.1) * 0.10;
    } else if (poseName === 'drink_sip') {
      const sipSeated = typeof cfg.rigOffsetY === 'number';
      if (actor.contactShadow) actor.contactShadow.visible = !sipSeated;
      if (sipSeated) {
        const rScaleY = (actor.rig && actor.rig.scale ? actor.rig.scale.y : 1) || 1;
        rigY = cfg.rigOffsetY >= -0.82 ? ((0.94 + cfg.rigOffsetY) / rScaleY) - baseLeg : cfg.rigOffsetY;
        hipLX = -1.48;
        hipRX = -1.48;
        hipLZ = -0.03;
        hipRZ = 0.03;
        kneeLX = 1.42;
        kneeRX = 1.42;
        skirtRotX = -1.16;
        skirtScaleX = 0.92;
        skirtScaleZ = 0.72;
      }
      const sipCyc = (t % 3.4) / 3.4;
      const sipLift = sipCyc >= 0.35 && sipCyc <= 0.85 ? Math.sin(((sipCyc - 0.35) / 0.50) * Math.PI) : 0;
      bodyRotX = -0.02 * sipLift;
      bodyRotZ = Math.sin(t * 0.9) * 0.02;
      armLX = sipSeated ? -0.34 : (actor.carriedItem === 'shoppingBag' ? -0.18 : -0.16);
      elbowLX = sipSeated ? -0.82 : -0.18;
      armLZ = sipSeated ? 0.14 : -0.06;
      armRX = -0.44 - sipLift * 0.92;
      armRY = -0.12 - sipLift * 0.44;
      armRZ = -0.12 - sipLift * 0.44;
      elbowRX = -1.04 - sipLift * 0.38;
      headRotX = -0.03 * sipLift;
      headRotY = Math.sin(t * 0.85) * 0.12;
    } else if (poseName === 'cake_cut') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const slice = Math.sin(t * 3.4);
      bodyRotX = 0.12;
      armLX = -0.32;
      elbowLX = -1.08;
      armLZ = 0.14;
      armRX = -0.46 + slice * 0.14;
      elbowRX = -0.96 - slice * 0.12;
      armRZ = -0.16;
      headRotX = 0.18;
      headRotY = Math.sin(t * 1.6) * 0.14;
    } else if (poseName === 'open_gift') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const joy = Math.sin(t * 5.2);
      rigY = Math.abs(Math.sin(t * 3.2)) * 0.045;
      bodyRotZ = Math.sin(t * 2.4) * 0.04;
      armLX = -0.36 + joy * 0.04;
      armRX = -0.36 - joy * 0.04;
      elbowLX = -1.08;
      elbowRX = -1.08;
      armLZ = 0.28;
      armRZ = -0.28;
      headRotX = 0.14 + Math.sin(t * 2.8) * 0.06;
      headRotY = Math.sin(t * 1.9) * 0.14;
    } else if (poseName === 'pillow_fight') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const swingP = Math.sin(t * 6.8);
      rigY = Math.abs(Math.sin(t * 4.4)) * 0.075;
      rigRotY = swingP * 0.36;
      bodyRotX = 0.12;
      bodyRotZ = swingP * 0.11;
      hipLX = -0.18 + Math.max(0, swingP) * 0.24;
      hipRX = 0.16 - Math.min(0, swingP) * 0.24;
      kneeLX = 0.26;
      kneeRX = 0.22;
      armLX = -0.48 - swingP * 0.18;
      elbowLX = -0.68;
      armLZ = -0.22;
      armRX = -1.08 + swingP * 0.64;
      elbowRX = -0.74 - Math.max(0, swingP) * 0.24;
      armRZ = -0.12 + swingP * 0.20;
      headRotX = -0.08;
      headRotY = -swingP * 0.22;
    } else if (poseName === 'cheer_clap') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const clap = Math.sin(t * 7.8);
      rigY = Math.abs(Math.sin(t * 3.9)) * 0.055;
      armLX = -0.44 + clap * 0.08;
      armRX = -0.44 - clap * 0.08;
      elbowLX = -1.16;
      elbowRX = -1.16;
      armLZ = 0.30 + Math.max(0, clap) * 0.18;
      armRZ = -0.30 - Math.max(0, clap) * 0.18;
      bodyRotZ = Math.sin(t * 2.6) * 0.045;
      headRotX = -0.08 + Math.sin(t * 3.1) * 0.05;
      headRotY = Math.sin(t * 1.6) * 0.16;
    } else if (poseName === 'curtsy') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const dip = 0.5 + 0.5 * Math.sin(t * 2.1);
      rigY = -0.16 * dip;
      hipLX = -0.42 * dip;
      kneeLX = 0.72 * dip;
      hipRX = 0.24 * dip;
      kneeRX = 0.45 * dip;
      armLX = -0.24;
      armRX = -0.24;
      elbowLX = -0.36;
      elbowRX = -0.36;
      armLZ = -0.46 * dip - 0.12;
      armRZ = 0.46 * dip + 0.12;
      bodyRotX = 0.18 * dip;
      headRotX = 0.16 * dip;
      skirtRotX = -0.18 * dip;
    } else if (poseName === 'wish') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const toss = Math.sin(t * 2.2);
      armRX = -0.48 + toss * 0.18;
      elbowRX = -0.72 + toss * 0.25;
      armRZ = -0.04;
      armLX = -0.22;
      elbowLX = -0.32;
      armLZ = -0.06;
      headRotX = -0.06;
      headRotY = Math.sin(t * 1.0) * 0.08;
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
      armLX = -0.48 + tug * 0.06;
      elbowLX = -0.78;
      armRX = -0.74 - reel * 0.28 + tug * 0.06;
      elbowRX = -0.84 - reel * 0.24;
      armLZ = 0.14;
      armRZ = -0.14;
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
      armLX = isRow ? (-0.54 - pull * 0.32 - lift) : -0.42;
      armRX = isRow ? (-0.54 - pull * 0.32 - lift) : -0.42;
      elbowLX = isRow ? (-0.72 + pull * 0.28) : -0.64;
      elbowRX = elbowLX;
      armLZ = -0.28;
      armRZ = 0.28;
      headRotX = isRow ? (-0.06 + pull * 0.14) : 0.02;
      headRotY = Math.sin(t * 0.7) * 0.12;
      skirtRotX = -1.16;
      skirtScaleX = 0.88;
      skirtScaleZ = 0.62;
    } else if (poseName === 'club_dance') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const beat = t * 5.6;
      const holdingDrinkC = actor.carriedItem === 'champagneFlute' || actor.carriedItem === 'cocktailGlass' || actor.carriedItem === 'cocoaMug' || actor.carriedItem === 'icedCoffee';
      rigY = Math.abs(Math.sin(beat)) * 0.08;
      rigRotY = Math.sin(t * 1.1) * 0.35;
      hipLX = Math.sin(beat) * 0.26;
      hipRX = -Math.sin(beat) * 0.26;
      kneeLX = Math.max(0, Math.cos(beat)) * 0.34;
      kneeRX = Math.max(0, -Math.cos(beat)) * 0.34;
      armLX = -0.78 + Math.sin(beat * 0.5) * 0.22;
      elbowLX = -0.92 - Math.cos(beat) * 0.24;
      armRX = holdingDrinkC ? (-0.34 + Math.sin(beat * 0.5) * 0.06) : (-0.78 - Math.sin(beat * 0.5) * 0.22);
      elbowRX = holdingDrinkC ? -1.24 : (-0.92 + Math.cos(beat) * 0.24);
      armLZ = -0.22;
      armRZ = holdingDrinkC ? -0.06 : 0.22;
      bodyRotZ = Math.sin(beat * 0.5) * 0.09;
      headRotY = Math.sin(beat * 0.5) * 0.16;
      skirtRotZ = Math.sin(beat * 0.5) * 0.14;
    } else if (poseName === 'sing') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const croon = Math.sin(t * 3.1);
      const swayV = Math.sin(t * 1.7);
      const holdGlassS = actor.carriedItem === 'champagneFlute' || actor.carriedItem === 'cocktailGlass' || actor.carriedItem === 'cocoaMug';
      rigY = Math.abs(Math.sin(t * 3.1)) * 0.025;
      bodyRotX = -0.04 + croon * 0.04;
      bodyRotZ = swayV * 0.045;
      armLX = -0.44 + Math.max(0, croon) * 0.24;
      elbowLX = -1.16 + Math.sin(t * 2.2) * 0.18;
      armLZ = -0.14;
      armRX = holdGlassS ? -0.34 : (-0.64 - Math.max(0, -croon) * 0.26);
      elbowRX = holdGlassS ? -1.24 : (-1.28 + Math.sin(t * 3.1) * 0.16);
      armRZ = holdGlassS ? -0.06 : (0.14 - Math.max(0, -croon) * 0.22);
      headRotX = -0.08 + Math.sin(t * 2.4) * 0.06;
      headRotY = swayV * 0.18;
    } else if (poseName === 'pet_horse') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const pet = Math.sin(t * 3.2);
      bodyRotX = 0.12;
      armRX = -0.88 + pet * 0.16;
      elbowRX = -0.56 - pet * 0.12;
      armRZ = -0.12;
      armLX = -0.28;
      elbowLX = -0.44;
      armLZ = -0.08;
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
      armLX = -0.62 - steer * 0.20;
      armRX = -0.62 + steer * 0.20;
      elbowLX = -0.72;
      elbowRX = -0.72;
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
      armLX = -0.36 + Math.sin(t * 1.1) * 0.04;
      armRX = -0.34 - Math.sin(t * 1.1) * 0.04;
      elbowLX = -0.78;
      elbowRX = -0.78;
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
      armLX = -0.62 + Math.sin(t * 4.4) * 0.24;
      armRX = -0.62 - Math.sin(t * 4.4) * 0.24;
      elbowLX = -0.58;
      elbowRX = -0.58;
      armLZ = -0.14;
      armRZ = 0.14;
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
      armLX = -0.48 + clap * 0.10;
      armRX = -0.48 - clap * 0.10;
      elbowLX = -1.08;
      elbowRX = -1.08;
      armLZ = 0.26 + Math.max(0, clap) * 0.16;
      armRZ = -0.26 - Math.max(0, clap) * 0.16;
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
      armLX = -0.48 + pat * 0.08;
      armRX = -0.48 - pat * 0.08;
      elbowLX = -0.78;
      elbowRX = -0.78;
      armLZ = 0.14;
      armRZ = -0.14;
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
      armLX = -0.44 - Math.sin(gp) * 0.04 * (hSpd > 0.2 ? 1 : 0);
      armRX = -0.44 + Math.sin(gp) * 0.04 * (hSpd > 0.2 ? 1 : 0);
      elbowLX = -0.78;
      elbowRX = -0.78;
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
      armLX = -0.16;
      elbowLX = -0.28;
      armRX = -0.34 + Math.sin(t * 1.2) * 0.04;
      elbowRX = -0.94;
      armLZ = -0.07;
      armRZ = -0.08;
      headRotX = -0.20 + Math.sin(t * 0.9) * 0.04;
      headRotY = Math.sin(t * 0.55) * 0.12;
    } else if (poseName === 'converse') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const gWave = Math.sin(t * 2.6);
      const nod = Math.sin(t * 2.1) * 0.06;
      bodyRotX = 0.02;
      bodyRotZ = Math.sin(t * 1.1) * 0.02;
      armLX = -0.20 + Math.max(0, -gWave) * 0.18;
      elbowLX = -0.34 - Math.max(0, -gWave) * 0.22;
      armLZ = 0.08 + Math.abs(Math.sin(t * 1.6)) * 0.04;
      if (actor.carriedItem === 'pharmacyBag' || actor.carriedItem === 'bloodPack') {
        armRX = actor.carriedItem === 'bloodPack' ? -0.28 : -0.16;
        elbowRX = actor.carriedItem === 'bloodPack' ? -0.95 : -0.24;
        armRZ = 0.09;
      } else if (actor.carriedItem === 'gloveBox') {
        armRX = -0.30;
        elbowRX = -0.98;
        armRZ = -0.14;
      } else if (actor.carriedItem === 'chart' || actor.carriedItem === 'clipboardTablet' || actor.carriedItem === 'palette' || actor.carriedItem === 'scroll') {
        armLX = -0.24;
        elbowLX = -1.04;
        armLZ = 0.16;
        armRX = -0.26 + Math.max(0, gWave) * 0.18;
        elbowRX = -0.40 - Math.max(0, gWave) * 0.24;
        armRZ = -0.08;
      } else if (actor.carriedItem === 'sterileTray' || actor.carriedItem === 'medicalTray' || actor.carriedItem === 'babyBundle' || actor.carriedItem === 'book' || actor.carriedItem === 'laundryBag' || actor.carriedItem === 'ambuBag') {
        armLX = -0.36;
        armRX = -0.36;
        elbowLX = -1.14;
        elbowRX = -1.14;
        armLZ = 0.22;
        armRZ = -0.22;
      } else if (actor.carriedItem === 'mop') {
        armRX = -0.44;
        elbowRX = -0.62;
        armRZ = -0.10;
      } else if (actor.carriedItem === 'medicineCup' || actor.carriedItem === 'teacup' || actor.carriedItem === 'champagneFlute' || actor.carriedItem === 'cocktailGlass' || actor.carriedItem === 'cocoaMug' || actor.carriedItem === 'icedCoffee') {
        armRX = -0.30 + Math.sin(t * 2.1) * 0.08;
        elbowRX = -1.26;
        armRZ = -0.08;
      } else if (actor.carriedItem === 'smartphone') {
        armRX = -0.34 + Math.sin(t * 2.0) * 0.05;
        elbowRX = -1.12;
        armRZ = -0.08;
      } else if (
        actor.carriedItem === 'syringe' || actor.carriedItem === 'stethoscope' || actor.carriedItem === 'otoscope' ||
        actor.carriedItem === 'reflexHammer' || actor.carriedItem === 'bpCuff' || actor.carriedItem === 'ultrasoundProbe' ||
        actor.carriedItem === 'phlebotomyKit' || actor.carriedItem === 'instrument' || actor.carriedItem === 'utensil' ||
        actor.carriedItem === 'ladle' || actor.carriedItem === 'toothbrush' || actor.carriedItem === 'brush' ||
        actor.carriedItem === 'quill' || actor.carriedItem === 'needleThread' || actor.carriedItem === 'babyBottle'
      ) {
        armRX = -0.28 + Math.sin(t * 2.0) * 0.08;
        elbowRX = -0.82;
        armRZ = -0.04;
      } else if (actor.carriedItem === 'shoppingCart') {
        armLX = -0.46;
        armRX = -0.46;
        elbowLX = -0.58;
        elbowRX = -0.58;
        armLZ = -0.05;
        armRZ = 0.05;
      } else if (actor.carriedItem === 'shoppingBasket') {
        armRX = -0.14;
        elbowRX = -1.12;
        armRZ = 0.08;
      } else if (actor.carriedItem === 'shoppingBag') {
        armLX = -0.16;
        elbowLX = -0.20;
        armLZ = -0.10;
        if (actor.hasSecondBag) {
          armRX = -0.16;
          elbowRX = -0.20;
          armRZ = 0.10;
        } else {
          armRX = -0.26 + Math.max(0, gWave) * 0.18;
          elbowRX = -0.42 - Math.max(0, gWave) * 0.26;
          armRZ = -0.08 - Math.abs(Math.cos(t * 1.8)) * 0.04;
        }
      } else if (actor.carriedItem === 'giftBox') {
        armLX = -0.36;
        armRX = -0.36;
        elbowLX = -1.08;
        elbowRX = -1.08;
        armLZ = 0.32;
        armRZ = -0.32;
      } else if (actor.carriedItem === 'cakePlate') {
        armLX = -0.30;
        elbowLX = -1.08;
        armLZ = 0.14;
        armRX = -0.26 + Math.max(0, gWave) * 0.18;
        elbowRX = -0.40;
        armRZ = -0.08;
      } else if (actor.carriedItem === 'pillow') {
        armRX = -0.28 + Math.sin(t * 2.6) * 0.12;
        elbowRX = -0.82;
        armRZ = 0.12;
      } else {
        armRX = -0.26 + Math.max(0, gWave) * 0.18;
        elbowRX = -0.40 - Math.max(0, gWave) * 0.24;
        armRZ = -0.08 - Math.abs(Math.cos(t * 1.8)) * 0.04;
      }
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
      armLX = -0.42 - Math.sin(run) * 0.34;
      armRX = -0.42 + Math.sin(run) * 0.34;
      elbowLX = -1.28;
      elbowRX = -1.28;
      armLZ = -0.10;
      armRZ = 0.10;
      bodyRotX = 0.1;
      headRotX = 0.06;
    } else if (poseName === 'write_quill') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const rScaleY = (actor.rig && actor.rig.scale ? actor.rig.scale.y : 1) || 1;
      rigY = typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : ((0.94 - 0.46) / rScaleY) - baseLeg;
      hipLX = -1.46;
      hipRX = -1.46;
      kneeLX = 1.42;
      kneeRX = 1.42;
      const scratch = Math.sin(t * 7.4) * 0.07;
      bodyRotX = 0.12;
      armLX = -0.42;
      elbowLX = -0.84;
      armLZ = 0.14;
      armRX = -0.58 + scratch;
      elbowRX = -0.92 - scratch;
      armRZ = -0.12 + Math.cos(t * 4.2) * 0.05;
      headRotX = 0.28;
      headRotY = Math.sin(t * 1.4) * 0.08;
      skirtRotX = -1.16;
      skirtScaleX = 0.9;
      skirtScaleZ = 0.7;
    } else if (poseName === 'sew_machine' || poseName === 'sew_hand') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const rScaleY = (actor.rig && actor.rig.scale ? actor.rig.scale.y : 1) || 1;
      rigY = typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : ((0.94 - 0.46) / rScaleY) - baseLeg;
      hipLX = -1.46;
      hipRX = -1.46;
      kneeLX = 1.42;
      kneeRX = 1.42;
      const stitch = Math.sin(t * (poseName === 'sew_machine' ? 8.2 : 4.2));
      bodyRotX = 0.14;
      armLX = -0.48 + stitch * 0.04;
      elbowLX = -0.88;
      armLZ = 0.14;
      armRX = poseName === 'sew_machine' ? (-0.48 - stitch * 0.04) : (-0.56 + stitch * 0.14);
      elbowRX = poseName === 'sew_machine' ? -0.88 : (-0.98 - stitch * 0.16);
      armRZ = -0.14;
      headRotX = 0.28;
      headRotY = Math.sin(t * 1.1) * 0.06;
      skirtRotX = -1.16;
      skirtScaleX = 0.9;
      skirtScaleZ = 0.7;
    } else if (poseName === 'admire_mirror') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const turn = Math.sin(t * 1.8);
      bodyRotX = -0.03;
      bodyRotZ = turn * 0.04;
      rigRotY = turn * 0.18;
      armLX = -0.22;
      elbowLX = -0.48;
      armLZ = -0.18;
      armRX = -0.46 + Math.sin(t * 2.6) * 0.08;
      elbowRX = -1.24;
      armRZ = -0.16;
      headRotX = -0.05;
      headRotY = Math.sin(t * 2.1) * 0.22;
    } else if (poseName === 'pray_chapel') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const rScaleY = (actor.rig && actor.rig.scale ? actor.rig.scale.y : 1) || 1;
      rigY = typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : ((0.94 - 0.46) / rScaleY) - baseLeg;
      hipLX = -1.48;
      hipRX = -1.48;
      kneeLX = 1.44;
      kneeRX = 1.44;
      bodyRotX = 0.10;
      armLX = -0.52;
      armRX = -0.52;
      elbowLX = -1.28;
      elbowRX = -1.28;
      armLZ = 0.28;
      armRZ = -0.28;
      headRotX = 0.22 + Math.sin(t * 1.2) * 0.04;
      skirtRotX = -1.16;
      skirtScaleX = 0.92;
      skirtScaleZ = 0.72;
    } else if (poseName === 'bow_court') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const bow = 0.65 + 0.35 * Math.sin(t * 2.0);
      bodyRotX = 0.48 * bow;
      armLX = -0.18;
      elbowLX = -0.45 * bow;
      armRX = -0.46 * bow;
      elbowRX = -0.95 * bow;
      armLZ = -0.16 * bow;
      armRZ = -0.26 * bow;
      headRotX = 0.32 * bow;
    } else if (poseName === 'brush_teeth') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const scrub = Math.sin(t * 12.0);
      bodyRotX = 0.08;
      armLX = -0.22;
      elbowLX = -0.28;
      armLZ = 0.08;
      armRX = -1.34 + scrub * 0.05;
      armRY = -0.54;
      armRZ = -0.54 + scrub * 0.04;
      elbowRX = -1.42 + scrub * 0.08;
      headRotX = 0.06;
      headRotY = Math.sin(t * 2.4) * 0.10;
    } else if (poseName === 'wake_stretch') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const rScaleY = (actor.rig && actor.rig.scale ? actor.rig.scale.y : 1) || 1;
      rigY = typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : ((0.94 - 0.46) / rScaleY) - baseLeg;
      hipLX = -1.42;
      hipRX = -1.42;
      kneeLX = 1.38;
      kneeRX = 1.38;
      const stretch = 0.5 + 0.5 * Math.sin(t * 2.0);
      bodyRotX = -0.14 * stretch;
      armLX = -2.35 * stretch - 0.3;
      armRX = -2.35 * stretch - 0.3;
      elbowLX = -0.45;
      elbowRX = -0.45;
      armLZ = -0.24;
      armRZ = 0.24;
      headRotX = -0.18 * stretch;
      skirtRotX = -1.12;
    } else if (poseName === 'operate_washer') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const load = Math.sin(t * 3.2);
      bodyRotX = 0.32 + load * 0.08;
      hipLX = -0.24;
      hipRX = -0.24;
      kneeLX = 0.48;
      kneeRX = 0.48;
      rigY = -0.16;
      armLX = -0.44 + load * 0.08;
      armRX = -0.44 - load * 0.08;
      elbowLX = -1.04;
      elbowRX = -1.04;
      armLZ = 0.22;
      armRZ = -0.22;
      headRotX = 0.26;
    } else if (poseName === 'pilates_reformer') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const slide = 0.5 + 0.5 * Math.sin(t * 2.4);
      rigRotX = -Math.PI * 0.48;
      rigY = typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : 0.18;
      rigZ = slide * 0.22;
      hipLX = -0.18 - slide * 0.65;
      hipRX = -0.18 - slide * 0.65;
      kneeLX = 0.22 + slide * 0.95;
      kneeRX = 0.22 + slide * 0.95;
      armLX = -0.45 - slide * 0.3;
      armRX = -0.45 - slide * 0.3;
      elbowLX = -0.35;
      elbowRX = -0.35;
      armLZ = -0.22;
      armRZ = 0.22;
      headRotX = 0.16;
    } else if (poseName === 'barbell_squat') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const sq = 0.5 + 0.5 * Math.sin(t * 2.6);
      rigY = -0.34 * sq;
      bodyRotX = 0.22 * sq;
      hipLX = -1.05 * sq;
      hipRX = -1.05 * sq;
      hipLZ = -0.14;
      hipRZ = 0.14;
      kneeLX = 1.68 * sq;
      kneeRX = 1.68 * sq;
      armLX = -1.35;
      armRX = -1.35;
      elbowLX = -1.82;
      elbowRX = -1.82;
      armLZ = -0.54;
      armRZ = 0.54;
      headRotX = -0.10 * sq;
    } else if (poseName === 'box_bag') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const jab = Math.sin(t * 7.8);
      const cross = Math.cos(t * 7.8);
      const jabP = Math.max(0, jab);
      const crossP = Math.max(0, cross);
      hipLX = -0.24;
      hipRX = 0.22;
      kneeLX = 0.28;
      kneeRX = 0.22;
      bodyRotX = 0.14;
      bodyRotZ = jab * 0.08;
      rigRotY = jab * 0.16;
      armLX = -0.68 - jabP * 0.84;
      elbowLX = -1.56 + jabP * 1.24;
      armRX = -0.64 - crossP * 0.88;
      elbowRX = -1.56 + crossP * 1.24;
      armLZ = 0.16;
      armRZ = -0.16;
      headRotX = 0.08;
    } else if (poseName === 'yoga_stretch') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const flow = 0.5 + 0.5 * Math.sin(t * 1.4);
      bodyRotX = 0.12 + flow * 0.42;
      hipLX = -0.42;
      hipRX = 0.38;
      kneeLX = 0.56;
      kneeRX = 0.14;
      rigY = -0.16;
      armLX = -2.42 + flow * 0.65;
      armRX = -2.42 + flow * 0.65;
      armLZ = -0.16;
      armRZ = 0.16;
      headRotX = -0.15;
    } else if (poseName === 'climb_ladder') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const step = t * 4.4;
      hipLX = Math.sin(step) * 0.45 - 0.25;
      hipRX = -Math.sin(step) * 0.45 - 0.25;
      kneeLX = 0.45 + Math.max(0, Math.sin(step)) * 0.45;
      kneeRX = 0.45 + Math.max(0, -Math.sin(step)) * 0.45;
      armLX = -1.95 + Math.cos(step) * 0.42;
      armRX = -1.95 - Math.cos(step) * 0.42;
      bodyRotX = -0.06;
    } else if (poseName === 'pool_edge_dive') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const arc = Math.min(1, (t % 2.4) / 2.4);
      rigRotX = 0.35 + arc * Math.PI * 0.48;
      rigY = Math.sin(arc * Math.PI) * 0.72 - arc * 0.35;
      armLX = -2.95;
      armRX = -2.95;
      armLZ = 0.08;
      armRZ = -0.08;
      hipLX = 0.14;
      hipRX = 0.14;
      headRotX = -0.25;
    } else if (poseName === 'lift_baby') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const bounce = Math.sin(t * 3.4);
      armLX = -2.25 - bounce * 0.18;
      armRX = -2.25 - bounce * 0.18;
      armLZ = 0.16;
      armRZ = -0.16;
      bodyRotX = -0.08;
      headRotX = -0.34;
      headRotY = Math.sin(t * 1.8) * 0.12;
      if (actor.heldProps && actor.heldProps.babyBundle) {
        actor.heldProps.babyBundle.position.set(0, 0.94 + bounce * 0.05, 0.32);
        actor.heldProps.babyBundle.rotation.set(0.08, 0, Math.sin(t * 2.2) * 0.08);
      }
    } else if (poseName === 'push_stroller') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const stride = t * 4.2;
      hipLX = Math.sin(stride) * 0.38;
      hipRX = -Math.sin(stride) * 0.38;
      kneeLX = Math.max(0, Math.sin(stride + 0.4)) * 0.38;
      kneeRX = Math.max(0, Math.sin(-stride + 0.4)) * 0.38;
      armLX = -0.56;
      armRX = -0.56;
      elbowLX = -0.62;
      elbowRX = -0.62;
      armLZ = -0.08;
      armRZ = 0.08;
      bodyRotX = 0.08;
      headRotX = 0.06;
    } else if (poseName === 'jump_bed') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const baseOff = typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : 0.42;
      const air = Math.abs(Math.sin(t * 5.2));
      const tuck = Math.pow(air, 1.3);
      rigY = baseOff + air * 0.32;
      bodyRotX = -0.06 + Math.sin(t * 5.2) * 0.05;
      hipLX = -0.35 * tuck;
      hipRX = -0.28 * tuck;
      kneeLX = 0.65 * tuck;
      kneeRX = 0.52 * tuck;
      armLX = -2.05 - air * 0.42;
      armRX = -2.05 - air * 0.42;
      elbowLX = -0.35;
      elbowRX = -0.35;
      armLZ = -0.38 - air * 0.16;
      armRZ = 0.38 + air * 0.16;
      headRotX = -0.12;
      headRotY = Math.sin(t * 2.6) * 0.14;
    } else if (poseName === 'balance_beam') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const sway = Math.sin(t * 2.8);
      bodyRotZ = sway * 0.09;
      hipLX = -0.16 + Math.max(0, sway) * 0.24;
      hipRX = 0.14 - Math.min(0, sway) * 0.24;
      kneeLX = 0.24;
      kneeRX = 0.24;
      armLX = -0.15;
      armRX = -0.15;
      elbowLX = -0.14;
      elbowRX = -0.14;
      armLZ = -1.38 - sway * 0.28;
      armRZ = 1.38 - sway * 0.28;
      headRotY = sway * 0.12;
      headRotX = 0.06;
    } else if (poseName === 'draw_chalk') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const doodle = Math.sin(t * 6.4);
      rigY = -0.36;
      hipLX = -1.28;
      hipRX = -1.24;
      kneeLX = 1.82;
      kneeRX = 1.76;
      bodyRotX = 0.48;
      armLX = -0.44;
      elbowLX = -0.58;
      armLZ = 0.14;
      armRX = -0.78 + doodle * 0.10;
      elbowRX = -0.68 - doodle * 0.10;
      armRY = Math.cos(t * 4.2) * 0.16;
      armRZ = -0.14;
      headRotX = 0.34;
      headRotY = doodle * 0.06;
    } else if (poseName === 'selfie') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const swayS = Math.sin(t * 1.9);
      bodyRotZ = -0.06 + swayS * 0.03;
      rigRotY = swayS * 0.08;
      armRX = -1.42 + Math.sin(t * 2.4) * 0.04;
      elbowRX = -0.44;
      armRZ = -0.20;
      armRY = -0.18;
      armLX = actor.carriedItem === 'shoppingBag' ? -0.18 : -0.44;
      elbowLX = actor.carriedItem === 'shoppingBag' ? -0.20 : -0.38;
      armLZ = actor.carriedItem === 'shoppingBag' ? -0.12 : -0.34;
      headRotX = -0.06;
      headRotY = 0.10 + swayS * 0.08;
    } else if (poseName === 'browse_shelf') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const scan = Math.sin(t * 1.45);
      bodyRotX = 0.06;
      if (actor.carriedItem === 'shoppingCart') {
        armLX = -0.46;
        elbowLX = -0.58;
        armLZ = -0.05;
        armRX = -0.68 + Math.max(0, Math.sin(t * 1.9)) * 0.16;
        elbowRX = -0.42;
        armRZ = -0.06 + scan * 0.06;
      } else if (actor.carriedItem === 'shoppingBasket') {
        armRX = -0.16;
        elbowRX = -1.16;
        armRZ = 0.08;
        armLX = -0.68 + Math.max(0, Math.sin(t * 1.9)) * 0.16;
        elbowLX = -0.52;
        armLZ = -0.06 - scan * 0.06;
      } else {
        armLX = actor.carriedItem === 'shoppingBag' ? -0.18 : -0.16;
        elbowLX = actor.carriedItem === 'shoppingBag' ? -0.20 : -0.18;
        armLZ = actor.carriedItem === 'shoppingBag' ? -0.12 : -0.06;
        armRX = -0.68 + Math.max(0, Math.sin(t * 1.9)) * 0.18;
        elbowRX = -0.42;
        armRZ = -0.06 + scan * 0.06;
      }
      headRotX = 0.04 + Math.sin(t * 1.2) * 0.06;
      headRotY = scan * 0.24;
    } else if (poseName === 'auscultate') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const zone = Math.sin(t * 1.9);
      bodyRotX = 0.18 + Math.abs(zone) * 0.04;
      armLX = -0.38;
      elbowLX = -0.78;
      armLZ = 0.12;
      armRX = -1.16 - Math.max(0, zone) * 0.10;
      elbowRX = -0.58 - Math.cos(t * 1.9) * 0.12;
      armRY = zone * 0.14;
      armRZ = -0.14;
      headRotX = 0.24;
      headRotY = 0.08 + Math.sin(t * 1.1) * 0.08;
    } else if (poseName === 'otoscope_exam') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const scanOto = Math.sin(t * 2.2);
      bodyRotX = 0.12;
      armLX = -0.54;
      elbowLX = -0.52;
      armLZ = 0.14;
      armRX = -1.36 + scanOto * 0.06;
      elbowRX = -0.76;
      armRY = 0.16;
      armRZ = -0.16;
      headRotX = 0.10;
      headRotY = scanOto * 0.08;
    } else if (poseName === 'reflex_tap') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const tapCyc = (t % 1.8) / 1.8;
      const tapStrike = tapCyc > 0.65 ? Math.sin(((tapCyc - 0.65) / 0.35) * Math.PI) : 0;
      rigY = -0.26;
      hipLX = -0.68;
      hipRX = -0.54;
      kneeLX = 1.04;
      kneeRX = 0.90;
      bodyRotX = 0.34;
      armLX = -0.62;
      elbowLX = -0.46;
      armLZ = 0.14;
      armRX = -0.96 - tapStrike * 0.28;
      elbowRX = -0.58 + tapStrike * 0.32;
      armRZ = -0.08;
      headRotX = 0.32;
    } else if (poseName === 'bp_check') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const squeeze = Math.sin(t * 4.8);
      bodyRotX = 0.12;
      armLX = -0.44;
      elbowLX = -1.04;
      armLZ = 0.14;
      armRX = -0.84 + squeeze * 0.05;
      elbowRX = -0.62;
      armRZ = -0.08;
      headRotX = 0.18;
      headRotY = -0.08 + Math.sin(t * 1.3) * 0.08;
    } else if (poseName === 'iv_hang') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const adj = Math.sin(t * 2.4);
      bodyRotX = -0.04;
      armLX = -1.68 + adj * 0.06;
      elbowLX = -0.34;
      armLZ = 0.10;
      armRX = -2.26 - adj * 0.08;
      elbowRX = -0.28;
      armRZ = -0.10;
      headRotX = -0.26;
      headRotY = adj * 0.08;
    } else if (poseName === 'ambu_bag') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const sqz = Math.sin(t * 4.2);
      bodyRotX = 0.24;
      armLX = -0.82 - sqz * 0.06;
      armRX = -0.82 - sqz * 0.06;
      elbowLX = -0.78;
      elbowRX = -0.78;
      armLZ = 0.36 - Math.max(0, sqz) * 0.06;
      armRZ = -0.36 + Math.max(0, sqz) * 0.06;
      headRotX = 0.28;
    } else if (poseName === 'defib_shock') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const cyc = (t % 2.8) / 2.8;
      const charging = cyc < 0.42;
      const shockPress = cyc >= 0.42 && cyc < 0.78;
      bodyRotX = shockPress ? 0.26 : 0.08;
      armLX = charging ? -1.78 : (shockPress ? -1.24 : -1.04);
      armRX = charging ? -1.78 : (shockPress ? -1.24 : -1.04);
      elbowLX = charging ? -0.42 : -0.52;
      elbowRX = charging ? -0.42 : -0.52;
      armLZ = charging ? -0.28 : 0.18;
      armRZ = charging ? 0.28 : -0.18;
      headRotX = charging ? -0.06 : 0.28;
      headRotY = Math.sin(t * 1.5) * 0.12;
    } else if (poseName === 'surg_pass') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const passWave = Math.sin(t * 2.2);
      rigRotY = passWave * 0.14;
      bodyRotX = 0.12;
      armLX = -0.86;
      elbowLX = -0.68;
      armLZ = 0.16;
      armRX = -0.98 - Math.max(0, passWave) * 0.16;
      elbowRX = -0.44 + Math.max(0, passWave) * 0.18;
      armRZ = -0.12;
      headRotX = 0.22;
      headRotY = -passWave * 0.14;
    } else if (poseName === 'ultrasound_scan') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const sweep = Math.sin(t * 2.1);
      bodyRotX = 0.18;
      armLX = -0.48;
      elbowLX = -1.02;
      armLZ = 0.14;
      armRX = -0.88 + Math.cos(t * 2.1) * 0.06;
      elbowRX = -0.58;
      armRY = sweep * 0.18;
      armRZ = -0.10;
      headRotX = 0.18;
      headRotY = -0.14 + sweep * 0.08;
    } else if (poseName === 'blood_draw') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const steady = Math.sin(t * 2.4) * 0.025;
      bodyRotX = 0.24;
      armLX = -0.78;
      elbowLX = -0.52;
      armLZ = 0.12;
      armRX = -0.86 + steady;
      elbowRX = -0.56;
      armRY = 0.10;
      armRZ = -0.08;
      headRotX = 0.30;
    } else if (poseName === 'rx_dispense') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const handoff = Math.sin(t * 2.2);
      bodyRotX = 0.04;
      armLX = -0.48;
      elbowLX = -0.78;
      armLZ = 0.12;
      armRX = -0.72 - Math.max(0, handoff) * 0.34;
      elbowRX = -0.56 + Math.max(0, handoff) * 0.26;
      armRZ = 0.08;
      headRotX = 0.08;
      headRotY = Math.sin(t * 1.1) * 0.10;
    } else if (poseName === 'labor_coach') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const breathCoach = Math.sin(t * 1.6);
      bodyRotX = 0.14;
      bodyRotZ = breathCoach * 0.03;
      armLX = -0.92;
      armRX = -0.88 - breathCoach * 0.05;
      elbowLX = -0.54;
      elbowRX = -0.58;
      armLZ = 0.18;
      armRZ = -0.18;
      headRotX = 0.16 + breathCoach * 0.04;
      headRotY = Math.sin(t * 0.9) * 0.08;
    } else if (poseName === 'deliver_baby') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const lift = 0.5 + 0.5 * Math.sin(t * 1.8);
      rigY = -0.14 + lift * 0.10;
      hipLX = -0.34;
      hipRX = -0.34;
      kneeLX = 0.58;
      kneeRX = 0.58;
      bodyRotX = 0.26 - lift * 0.12;
      armLX = -1.08 - lift * 0.18;
      armRX = -1.08 - lift * 0.18;
      elbowLX = -0.62 - lift * 0.22;
      elbowRX = -0.62 - lift * 0.22;
      armLZ = 0.22;
      armRZ = -0.22;
      headRotX = 0.22;
    } else if (poseName === 'feed_baby') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const rock = Math.sin(t * 1.9);
      bodyRotX = 0.04;
      bodyRotZ = rock * 0.04;
      armLX = -0.44;
      elbowLX = -1.16;
      armLZ = 0.24;
      armRX = -0.78 - Math.sin(t * 2.4) * 0.05;
      armRY = -0.28;
      armRZ = -0.16;
      elbowRX = -1.26;
      headRotX = 0.26;
      headRotY = 0.10 + rock * 0.08;
      if (actor.heldProps && actor.heldProps.babyBundle) {
        actor.heldProps.babyBundle.position.set(0.04, 0.27 + rock * 0.01, 0.24);
        actor.heldProps.babyBundle.rotation.set(0.14, 0, -0.18 + rock * 0.04);
      }
    } else if (poseName === 'physio_assist') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const stepP = t * 2.8;
      hipLX = Math.sin(stepP) * 0.24;
      hipRX = -Math.sin(stepP) * 0.24;
      kneeLX = Math.max(0, Math.sin(stepP + 0.4)) * 0.24;
      kneeRX = Math.max(0, Math.sin(-stepP + 0.4)) * 0.24;
      bodyRotX = 0.08;
      armLX = -0.82;
      elbowLX = -0.44;
      armLZ = -0.28;
      armRX = -0.58;
      elbowRX = -0.62;
      armRZ = 0.14;
      headRotX = 0.10;
      headRotY = -0.18 + Math.sin(t * 1.2) * 0.10;
    } else if (poseName === 'physio_patient') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const gait = t * 2.4;
      hipLX = Math.sin(gait) * 0.32;
      hipRX = -Math.sin(gait) * 0.32;
      kneeLX = Math.max(0, Math.sin(gait + 0.35)) * 0.46;
      kneeRX = Math.max(0, Math.sin(-gait + 0.35)) * 0.46;
      bodyRotX = 0.10;
      armLX = -0.78;
      armRX = -0.78;
      elbowLX = -0.52;
      elbowRX = -0.52;
      armLZ = -0.34;
      armRZ = 0.34;
      headRotX = 0.12;
    } else if (poseName === 'seated_rom_rehab') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const rScaleY = (actor.rig && actor.rig.scale ? actor.rig.scale.y : 1) || 1;
      rigY = typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : ((0.94 - 0.46) / rScaleY) - baseLeg;
      const extL = Math.max(0, Math.sin(t * 1.8));
      const extR = Math.max(0, -Math.sin(t * 1.8));
      hipLX = -1.48;
      hipRX = -1.48;
      kneeLX = 1.42 - extL * 1.24;
      kneeRX = 1.42 - extR * 1.24;
      armLX = -0.44;
      armRX = -0.44;
      armLZ = -0.18;
      armRZ = 0.18;
      bodyRotX = 0.04;
      headRotX = 0.14;
      skirtRotX = -1.16;
      skirtScaleX = 0.92;
      skirtScaleZ = 0.72;
    } else if (poseName === 'bed_edge_sit') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const rScaleY = (actor.rig && actor.rig.scale ? actor.rig.scale.y : 1) || 1;
      rigY = typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : ((0.94 - 0.46) / rScaleY) - baseLeg;
      hipLX = -1.48;
      hipRX = -1.48;
      kneeLX = 1.42;
      kneeRX = 1.42;
      armLX = -0.26;
      armRX = -0.26;
      elbowLX = -0.24;
      elbowRX = -0.24;
      armLZ = -0.18;
      armRZ = 0.18;
      bodyRotX = 0.04 + Math.sin(t * 1.4) * 0.02;
      headRotY = Math.sin(t * 0.8) * 0.14;
      skirtRotX = -1.16;
      skirtScaleX = 0.92;
      skirtScaleZ = 0.72;
    } else if (poseName === 'patient_cough') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const coughImp = Math.max(0, Math.sin(t * 5.8));
      bodyRotX = 0.16 + coughImp * 0.14;
      armLX = -0.24;
      elbowLX = -0.32;
      armRX = -0.96 - coughImp * 0.22;
      armRY = 0.24;
      armRZ = -0.24;
      elbowRX = -1.62;
      headRotX = 0.20 + coughImp * 0.12;
    } else if (poseName === 'patient_shiver') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const trem = Math.sin(t * 18.0) * 0.025;
      bodyRotX = 0.12;
      bodyRotZ = trem;
      armLX = -0.78;
      armRX = -0.78;
      elbowLX = -1.32;
      elbowRX = -1.32;
      armLZ = 0.32;
      armRZ = -0.32;
      headRotX = 0.18;
      headRotY = Math.sin(t * 12.0) * 0.04;
    } else if (poseName === 'relieved') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const sigh = Math.sin(t * 1.8);
      bodyRotX = -0.04 + sigh * 0.02;
      armLX = -0.24;
      armRX = -0.44 + sigh * 0.08;
      elbowLX = -0.38;
      elbowRX = -0.68;
      armLZ = -0.10;
      armRZ = 0.14;
      headRotX = -0.06;
      headRotY = Math.sin(t * 1.1) * 0.10;
    } else if (poseName === 'lab_microscope') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const dial = Math.sin(t * 3.8) * 0.05;
      bodyRotX = 0.22;
      armLX = -0.84;
      elbowLX = -0.64;
      armLZ = 0.12;
      armRX = -0.92 + dial;
      elbowRX = -0.68;
      armRZ = -0.10;
      headRotX = 0.34;
    } else if (poseName === 'wheelchair_sit') {
      if (actor.contactShadow) actor.contactShadow.visible = false;
      const rScaleY = (actor.rig && actor.rig.scale ? actor.rig.scale.y : 1) || 1;
      rigY = typeof cfg.rigOffsetY === 'number' ? cfg.rigOffsetY : ((0.94 - 0.52) / rScaleY) - baseLeg;
      const mw = cfg.wheelMoveWeight || 0;
      const wp = cfg.wheelPhase || 0;
      const stroke = mw > 0.04 ? Math.sin(wp) * 0.36 * mw : 0;
      hipLX = -1.46;
      hipRX = -1.46;
      kneeLX = 1.38;
      kneeRX = 1.38;
      bodyRotX = 0.02 + Math.max(0, stroke) * 0.08;
      armLX = -0.34 + stroke;
      armRX = -0.34 + stroke;
      elbowLX = -0.66 - Math.max(0, -stroke) * 0.32;
      elbowRX = -0.66 - Math.max(0, -stroke) * 0.32;
      armLZ = -0.28;
      armRZ = 0.28;
      if (actor.carriedItem === 'book' || actor.carriedItem === 'babyBundle' || actor.carriedItem === 'sterileTray' || actor.carriedItem === 'giftBox') {
        armLX = -0.36;
        armRX = -0.36;
        elbowLX = -1.16;
        elbowRX = -1.16;
        armLZ = 0.16;
        armRZ = -0.16;
      } else if (actor.carriedItem === 'chart' || actor.carriedItem === 'clipboardTablet' || actor.carriedItem === 'cakePlate' || actor.carriedItem === 'shoppingBag') {
        armLX = -0.34;
        elbowLX = -1.04;
        armLZ = 0.12;
      } else if (actor.carriedItem) {
        armRX = -0.34;
        elbowRX = -1.24;
        armRZ = -0.10;
      }
      headRotY = Math.sin(t * 0.85) * 0.10;
      skirtRotX = -1.16;
      skirtScaleX = 0.88;
      skirtScaleZ = 0.64;
    } else if (poseName === 'wheelchair_push') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const mw = typeof cfg.moveWeight === 'number' ? cfg.moveWeight : 1;
      const stride = cfg.pushPhase || t * 4.2;
      const swingP = Math.sin(stride) * 0.40 * mw;
      hipLX = swingP;
      hipRX = -swingP;
      kneeLX = Math.max(0, Math.sin(stride + 0.4)) * 0.38 * mw;
      kneeRX = Math.max(0, Math.sin(-stride + 0.4)) * 0.38 * mw;
      armLX = -0.86;
      armRX = -0.86;
      elbowLX = -0.34;
      elbowRX = -0.34;
      armLZ = -0.10;
      armRZ = 0.10;
      bodyRotX = 0.09 * mw;
      headRotX = 0.06;
    } else if (poseName === 'manikin_cpr') {
      if (actor.contactShadow) actor.contactShadow.visible = true;
      const comp = Math.sin(t * 10.0);
      rigY = -0.24 - Math.max(0, comp) * 0.04;
      hipLX = -0.78;
      hipRX = -0.78;
      kneeLX = 1.24;
      kneeRX = 1.24;
      bodyRotX = 0.34 + Math.max(0, comp) * 0.12;
      armLX = -1.24 - comp * 0.14;
      armRX = -1.24 - comp * 0.14;
      elbowLX = -0.16;
      elbowRX = -0.16;
      armLZ = 0.34;
      armRZ = -0.34;
      headRotX = 0.34;
    }

    if (poseName !== 'lift_baby' && poseName !== 'feed_baby' && actor.heldProps && actor.heldProps.babyBundle) {
      actor.heldProps.babyBundle.position.set(0, 0.285, 0.315);
      actor.heldProps.babyBundle.rotation.set(0.14, 0, -0.18);
    }

    const s = 10;
    const snapNow = Boolean(cfg.instantSnap);
    if (actor.rig.rotation.order !== 'YXZ') actor.rig.rotation.order = 'YXZ';
    if (snapNow) {
      actor.rig.position.set(rigX, rigY, rigZ);
      actor.rig.rotation.set(rigRotX, rigRotY, rigRotZ);
      actor.leftLeg.rotation.x = hipLX;
      actor.leftLeg.rotation.z = hipLZ;
      actor.rightLeg.rotation.x = hipRX;
      actor.rightLeg.rotation.z = hipRZ;
      if (actor.leftKnee) actor.leftKnee.rotation.x = kneeLX;
      if (actor.rightKnee) actor.rightKnee.rotation.x = kneeRX;
      actor.leftArm.rotation.set(armLX, armLY, armLZ);
      actor.rightArm.rotation.set(armRX, armRY, armRZ);
      if (actor.leftElbow) actor.leftElbow.rotation.x = elbowLX;
      if (actor.rightElbow) actor.rightElbow.rotation.x = elbowRX;
    } else {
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
      if (actor.leftElbow) actor.leftElbow.rotation.x = damp(actor.leftElbow.rotation.x, elbowLX, s, dt);
      if (actor.rightElbow) actor.rightElbow.rotation.x = damp(actor.rightElbow.rotation.x, elbowRX, s, dt);
    }

    let fingerCurlL = 0.18;
    let fingerCurlR = 0.18;
    if (
      poseName === 'read' || poseName === 'sit_read' ||
      poseName === 'eat_meal' || poseName === 'tend_baby' ||
      poseName === 'lift_baby' || poseName === 'feed_baby' || poseName === 'row_boat' ||
      poseName === 'drive' || poseName === 'ride_horse' ||
      poseName === 'barbell_squat' || poseName === 'box_bag' ||
      poseName === 'climb_ladder' || poseName === 'operate_washer' ||
      poseName === 'mop_sanitize' || poseName === 'ambu_bag' ||
      poseName === 'defib_shock' || poseName === 'wheelchair_sit' || poseName === 'wheelchair_push' ||
      poseName === 'physio_patient' || poseName === 'deliver_baby'
    ) {
      fingerCurlL = poseName === 'box_bag' ? 1.05 : 0.78;
      fingerCurlR = poseName === 'box_bag' ? 1.05 : 0.78;
    } else if (
      poseName === 'eat' || poseName === 'eat_in_bed' ||
      poseName === 'paint' || poseName === 'cook' ||
      poseName === 'work_operate' || poseName === 'operate_surgery' || poseName === 'surg_pass' ||
      poseName === 'give_shot' || poseName === 'give_meds' ||
      poseName === 'auscultate' || poseName === 'otoscope_exam' || poseName === 'reflex_tap' ||
      poseName === 'bp_check' || poseName === 'ultrasound_scan' || poseName === 'blood_draw' ||
      poseName === 'rx_dispense' || poseName === 'iv_hang' ||
      poseName === 'write_quill' || poseName === 'brush_teeth' ||
      poseName === 'phone_bed' || poseName === 'sew_hand' ||
      poseName === 'sew_machine' || poseName === 'fish' ||
      poseName === 'intern_observe' || poseName === 'work_examine' ||
      poseName === 'drink_toast' || poseName === 'drink_sip' || poseName === 'cake_cut' || poseName === 'pillow_fight' || poseName === 'selfie'
    ) {
      fingerCurlR = 0.84;
      if (poseName === 'paint' || poseName === 'work_operate' || poseName === 'operate_surgery' || poseName === 'surg_pass' || poseName === 'give_meds' || poseName === 'work_examine' || poseName === 'bp_check' || poseName === 'ultrasound_scan' || poseName === 'cake_cut') {
        fingerCurlL = 0.74;
      }
    } else if (poseName === 'open_gift') {
      fingerCurlL = 0.74;
      fingerCurlR = 0.74;
    } else if (poseName === 'piano' || poseName === 'work_station' || poseName === 'lab_microscope') {
      fingerCurlL = 0.42 + Math.sin(t * 7.5) * 0.14;
      fingerCurlR = 0.42 + Math.cos(t * 8.1) * 0.14;
    } else if (poseName === 'carry_med_tray' || (poseName === 'give_meds' && actor.carriedItem === 'medicalTray')) {
      fingerCurlL = 0.74;
      fingerCurlR = 0.74;
    } else if (poseName === 'sleep' || poseName === 'nap' || poseName === 'surgery_supine' || poseName === 'swim_float') {
      fingerCurlL = 0.14;
      fingerCurlR = 0.14;
    }

    if (actor.carriedItem && (poseName === 'converse' || poseName === 'dance' || poseName === 'club_dance' || poseName === 'browse_shelf' || poseName === 'admire_mirror' || poseName === 'powder')) {
      const ci = actor.carriedItem;
      if (ci === 'shoppingBag') {
        fingerCurlL = Math.max(fingerCurlL, 0.84);
        if (actor.hasSecondBag) fingerCurlR = Math.max(fingerCurlR, 0.84);
      } else if (ci === 'shoppingCart' || ci === 'sterileTray' || ci === 'medicalTray' || ci === 'babyBundle' || ci === 'giftBox' || ci === 'book' || ci === 'laundryBag' || ci === 'ambuBag') {
        fingerCurlL = Math.max(fingerCurlL, 0.78);
        fingerCurlR = Math.max(fingerCurlR, 0.78);
      } else if (ci === 'chart' || ci === 'clipboardTablet' || ci === 'cakePlate' || ci === 'palette' || ci === 'scroll') {
        fingerCurlL = Math.max(fingerCurlL, 0.76);
      } else {
        fingerCurlR = Math.max(fingerCurlR, 0.84);
      }
    }

    applyFingerCurl(actor.leftFingers, -1, fingerCurlL, snapNow ? 10 : dt);
    applyFingerCurl(actor.rightFingers, 1, fingerCurlR, snapNow ? 10 : dt);

    if (snapNow) {
      actor.bodyGroup.position.set(0, bodyY, 0);
      actor.bodyGroup.rotation.set(bodyRotX, 0, bodyRotZ);
      actor.headGroup.rotation.x = headRotX;
      actor.headGroup.rotation.y = headRotY;
      if (actor.skirtMesh) {
        actor.skirtMesh.rotation.x = skirtRotX;
        actor.skirtMesh.rotation.z = skirtRotZ;
        actor.skirtMesh.scale.x = skirtScaleX;
        actor.skirtMesh.scale.z = skirtScaleZ;
      }
    } else {
      actor.bodyGroup.position.x = damp(actor.bodyGroup.position.x, 0, s, dt);
      actor.bodyGroup.position.y = damp(actor.bodyGroup.position.y, bodyY, s, dt);
      actor.bodyGroup.rotation.x = damp(actor.bodyGroup.rotation.x, bodyRotX, s, dt);
      actor.bodyGroup.rotation.y = damp(actor.bodyGroup.rotation.y, 0, s, dt);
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
    applyHairAndFaceFX(actor, dt, t, poseName === 'push_stroller' ? 0.65 : 0.1, poseName);
  }

  window.CrownAnim = {
    applyLocomotion: applyLocomotion,
    applySwimLocomotion: applySwimLocomotion,
    applyPose: applyPose,
  };
})();
