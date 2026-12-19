(function () {
  'use strict';

  const EVENT_VENUES = [
    { id: 'ballroom_mirror', label: 'Hall of Mirrors Crystal Ballroom (1F)', shortLabel: 'Hall of Mirrors', x: 0, y: 0.65, z: -23.0, yaw: Math.PI, isYacht: false, isOutdoor: false },
    { id: 'ballroom_east', label: 'Grand Royal Ballroom (1F East)', shortLabel: 'East Ballroom', x: 15.0, y: 0.65, z: -31.0, yaw: Math.PI, isYacht: false, isOutdoor: false },
    { id: 'dining_west', label: 'West Royal Dining Salon (1F)', shortLabel: 'Dining Salon', x: -13.0, y: 0.65, z: -24.5, yaw: Math.PI, isYacht: false, isOutdoor: false },
    { id: 'penthouse_7f', label: 'Royal 7F Penthouse & Slumber Suite', shortLabel: '7F Penthouse', x: 0, y: 30.65, z: -24.5, yaw: Math.PI, isYacht: false, isOutdoor: false },
    { id: 'chapel_6f', label: '6F Versailles Royal Chapel', shortLabel: '6F Royal Chapel', x: -0.5, y: 25.67, z: -33.2, yaw: Math.PI, isYacht: false, isOutdoor: false },
    { id: 'yacht_deck', label: '39m Riviera Royal Superyacht (Aft Pool & Crystal Bar)', shortLabel: 'Superyacht Deck', x: 18.0, y: 1.52, z: 76.0, yaw: Math.PI * 0.5, isYacht: true, isOutdoor: true },
    { id: 'villa_lagoon', label: 'Villa Azure Resort Lagoon & Cabanas', shortLabel: 'Villa Poolside', x: 79.6, y: 0.24, z: 32.0, yaw: Math.PI, isYacht: false, isOutdoor: true, eventKindHint: 'villa_pool' },
    { id: 'beach_club', label: 'Paloma Beach Club & Shore', shortLabel: 'Paloma Beach', x: -35.5, y: 0.21, z: 54.4, yaw: 0, isYacht: false, isOutdoor: true, eventKindHint: 'beach' },
    { id: 'club_prive', label: 'Club Couronne Privé', shortLabel: 'Club Couronne', x: 79.6, y: 0.14, z: 46.5, yaw: Math.PI, isYacht: false, isOutdoor: false },
    { id: 'island_pergola', label: 'Île d’Or Private Island Sunset Pergola', shortLabel: 'Île d’Or Island', x: 62.0, y: 0.37, z: 147.0, yaw: Math.PI, isYacht: false, isOutdoor: true, eventKindHint: 'beach' },
    { id: 'community_center', label: 'Kingdom Community Centre', shortLabel: 'Community Centre', x: 173.5, y: 0.12, z: 32.0, yaw: Math.PI, isYacht: false, isOutdoor: false },
    { id: 'mall_atrium', label: 'Galerie Royale Grand Mall Atrium', shortLabel: 'Galerie Royale', x: 108.6, y: 0.14, z: 40.8, yaw: Math.PI, isYacht: false, isOutdoor: false },
  ];

  const EVENT_TYPES = [
    {
      id: 'birthday_party',
      title: 'Princess Birthday Soirée',
      eventKind: 'party',
      category: 'Celebration',
      defaultVenueId: 'ballroom_mirror',
      cost: 150,
      clout: 10,
      scandal: 1,
      fun: 38,
      hunger: 20,
      composure: 20,
      drinkKind: 'champagne',
      cakeStyle: 'birthday',
      headline: 'Lit candles, champagne toasts & mountains of wrapped gifts celebrated the Princess Birthday Soirée!',
      summary: 'Guests bring gifts, raise champagne toasts, gather to sing & cut the birthday cake, and hit the dance floor.',
      goals: [
        { key: 'cake', label: 'Gather Guests & Cut Birthday Cake', target: 1 },
        { key: 'gift', label: 'Open Guest Birthday Presents', target: 1 },
        { key: 'drink', label: 'Pour Champagne & Toast Together', target: 1 },
        { key: 'dance', label: 'Dance Together With Guests', target: 1 },
      ],
    },
    {
      id: 'yacht_gala',
      title: 'Superyacht Sunset & Champagne Party',
      eventKind: 'yacht',
      category: 'VIP Yacht',
      defaultVenueId: 'yacht_deck',
      cost: 240,
      clout: 15,
      scandal: 2,
      fun: 44,
      hunger: 26,
      composure: 24,
      drinkKind: 'cocktail',
      cakeStyle: 'yacht',
      headline: 'Tropical cocktails, infinity pool splashes & deck dancing aboard the 39m Royal Superyacht stunned Riviera society!',
      summary: 'Aboard the yacht: sip cocktails/champagne on deck, cut cake by the Crystal Bar, unwrap VIP gifts & swim.',
      goals: [
        { key: 'drink', label: 'Grab Yacht Cocktails & Group Toast', target: 1 },
        { key: 'dance', label: 'Dance Together on Yacht Deck', target: 1 },
        { key: 'cake', label: 'Gather & Cut Yacht Celebration Cake', target: 1 },
        { key: 'gift', label: 'Open VIP Yacht Presents', target: 1 },
      ],
    },
    {
      id: 'sleepover_party',
      title: 'Royal Slumber & Pajama Party',
      eventKind: 'sleepover',
      category: 'Cozy Hangout',
      defaultVenueId: 'penthouse_7f',
      cost: 120,
      clout: 7,
      scandal: 0,
      fun: 42,
      hunger: 24,
      composure: 24,
      drinkKind: 'cocoa',
      cakeStyle: 'sleepover',
      isSleepover: true,
      headline: 'Silk pajamas, midnight pillow fights, hot cocoa & laughter filled the Royal Penthouse Sleepover!',
      summary: 'Slip into cozy pajamas with your inner circle, launch pillow fights, share hot cocoa & cake, and open slumber gifts.',
      goals: [
        { key: 'pajamas', label: 'Change Into Cozy Sleepover Pajamas', target: 1 },
        { key: 'pillow_fight', label: 'Start a Group Pillow Fight', target: 1 },
        { key: 'cake', label: 'Share Cocoa & Midnight Cake', target: 1 },
        { key: 'gift', label: 'Open Sleepover Party Gifts', target: 1 },
      ],
    },
    {
      id: 'royal_wedding',
      title: 'Royal Wedding & Vows Gala',
      eventKind: 'wedding',
      category: 'Ceremony',
      defaultVenueId: 'chapel_6f',
      cost: 350,
      clout: 18,
      scandal: 0,
      fun: 46,
      hunger: 25,
      composure: 34,
      drinkKind: 'champagne',
      cakeStyle: 'wedding',
      hasWeddingArch: true,
      isFormalAttire: true,
      headline: 'Bells pealed across the Kingdom as courtiers cheered the Royal Wedding vows, champagne toast & first dance!',
      summary: 'Exchange vows beneath the floral arch while dressed-up guests cheer, cut the 3-tier wedding cake, open gifts & waltz.',
      goals: [
        { key: 'vows', label: 'Exchange Vows Under Floral Arch', target: 1 },
        { key: 'cake', label: 'Cut 3-Tier Wedding Cake Together', target: 1 },
        { key: 'drink', label: 'Champagne Toast With Guests', target: 1 },
        { key: 'dance', label: 'Share First Dance Together', target: 1 },
      ],
    },
    {
      id: 'royal_banquet',
      title: 'Grand Royal Banquet',
      eventKind: 'dinner',
      category: 'Banquet',
      defaultVenueId: 'dining_west',
      cost: 220,
      clout: 12,
      scandal: 0,
      fun: 34,
      hunger: 40,
      composure: 24,
      drinkKind: 'champagne',
      cakeStyle: 'banquet',
      isFormalAttire: true,
      headline: 'Gold candelabra, formal evening attire & a towering tiered dessert crowned the Grand Royal Banquet!',
      summary: 'Host dressed-up high-society nobles for formal toasts, banquet feasting, tiered cake cutting & diplomatic gifts.',
      goals: [
        { key: 'drink', label: 'Raise Royal Champagne Toast', target: 1 },
        { key: 'cake', label: 'Cut & Serve Banquet Cake', target: 1 },
        { key: 'gift', label: 'Open Diplomatic Banquet Gifts', target: 1 },
        { key: 'mingle', label: 'Mingle & Chat With Guests', target: 2 },
      ],
    },
    {
      id: 'royal_coronation',
      title: 'Grand Royal Coronation & Crown Gala',
      eventKind: 'ball',
      category: 'Coronation',
      defaultVenueId: 'ballroom_east',
      cost: 400,
      clout: 22,
      scandal: -6,
      fun: 48,
      hunger: 28,
      composure: 38,
      drinkKind: 'champagne',
      cakeStyle: 'wedding',
      isFormalAttire: true,
      headline: 'Golden trumpets hailed the Grand Royal Coronation & Crown Gala inside the Versailles Ballroom!',
      summary: 'Celebrate your royal ascension in formal gala attire with champagne toasts, waltzes, tiered crown cake & court tribute.',
      goals: [
        { key: 'drink', label: 'Raise Sovereign Champagne Toast', target: 1 },
        { key: 'dance', label: 'Lead the Coronation Waltz', target: 1 },
        { key: 'cake', label: 'Cut the 3-Tier Crown Cake', target: 1 },
        { key: 'mingle', label: 'Receive Tribute From Courtiers', target: 2 },
      ],
    },
    {
      id: 'debutant_ball',
      title: 'Debutant Ball & Imperial Waltz',
      eventKind: 'ball',
      category: 'Ballroom',
      defaultVenueId: 'ballroom_east',
      cost: 180,
      clout: 11,
      scandal: 0,
      fun: 40,
      hunger: 18,
      composure: 28,
      drinkKind: 'champagne',
      cakeStyle: 'banquet',
      isFormalAttire: true,
      headline: 'Silk ballgowns, tailored evening suits and synchronized waltzes dazzled beneath crystal chandeliers at the Debutant Ball!',
      summary: 'Lead society waltzes on the dance floor while guests arrive in formal ballgowns & suits, sip flutes, cut cake & open gifts.',
      goals: [
        { key: 'dance', label: 'Lead Waltz / Dance With Guests', target: 1 },
        { key: 'drink', label: 'Grab Champagne & Toast', target: 1 },
        { key: 'cake', label: 'Cut Gala Cake Together', target: 1 },
        { key: 'mingle', label: 'Mingle & Chat With Guests', target: 2 },
      ],
    },
    {
      id: 'villa_pool_party',
      title: 'Villa Azure Lagoon Pool Party',
      eventKind: 'villa_pool',
      category: 'Poolside',
      defaultVenueId: 'villa_lagoon',
      cost: 160,
      clout: 10,
      scandal: 1,
      fun: 40,
      hunger: 20,
      composure: 18,
      drinkKind: 'cocktail',
      cakeStyle: 'yacht',
      headline: 'Lagoon cocktails, synchronized poolside dancing & tropical cake lit up Villa Azure Resort!',
      summary: 'Sip tropical coupes poolside, swim with friends, dance by the cabana speakers & cut the summer cake.',
      goals: [
        { key: 'drink', label: 'Grab Poolside Cocktails & Toast', target: 1 },
        { key: 'dance', label: 'Dance Poolside Together', target: 1 },
        { key: 'cake', label: 'Cut & Eat Lagoon Party Cake', target: 1 },
        { key: 'gift', label: 'Open Pool Party Presents', target: 1 },
      ],
    },
    {
      id: 'beach_party',
      title: 'Riviera Waterfront Sunset Party',
      eventKind: 'beach',
      category: 'Beach Club',
      defaultVenueId: 'beach_club',
      cost: 160,
      clout: 9,
      scandal: 2,
      fun: 38,
      hunger: 20,
      composure: 16,
      drinkKind: 'cocktail',
      cakeStyle: 'yacht',
      headline: 'Golden lanterns, beach cocktails & barefoot sunset dancing electrified Paloma Beach Club!',
      summary: 'Drink cocktails by the surf, dance barefoot on the shore, unwrap gifts & cut seaside cake.',
      goals: [
        { key: 'drink', label: 'Grab Beach Cocktails & Toast', target: 1 },
        { key: 'dance', label: 'Dance on the Beach Together', target: 1 },
        { key: 'cake', label: 'Cut Beachfront Party Cake', target: 1 },
        { key: 'mingle', label: 'Mingle & Chat With Guests', target: 2 },
      ],
    },
    {
      id: 'charity_benefit',
      title: 'Kingdom Charity Benefit Soirée',
      eventKind: 'party',
      category: 'Gala',
      defaultVenueId: 'community_center',
      cost: 140,
      clout: 13,
      scandal: -5,
      fun: 32,
      hunger: 18,
      composure: 24,
      drinkKind: 'champagne',
      cakeStyle: 'banquet',
      isFormalAttire: true,
      headline: 'Philanthropists & royals raised historic Crowns amid cheers & champagne toasts at the Charity Benefit!',
      summary: 'Celebrate generosity in gala attire with champagne toasts, cake cutting, charity gift parcels & lively dancing.',
      goals: [
        { key: 'mingle', label: 'Mingle & Chat With Guests', target: 2 },
        { key: 'gift', label: 'Open Charity Gift Parcels', target: 1 },
        { key: 'cake', label: 'Cut Charity Gala Cake', target: 1 },
        { key: 'drink', label: 'Toast With Donors & Guests', target: 1 },
      ],
    },
    {
      id: 'mall_gala',
      title: 'Galerie Royale VIP Premiere Party',
      eventKind: 'mall',
      category: 'VIP Night',
      defaultVenueId: 'mall_atrium',
      cost: 150,
      clout: 11,
      scandal: 0,
      fun: 40,
      hunger: 24,
      composure: 22,
      drinkKind: 'champagne',
      cakeStyle: 'birthday',
      isFormalAttire: true,
      headline: 'Socialites packed Galerie Royale in couture evening wear for champagne, premiere gifts & atrium dancing!',
      summary: 'VIP night inside the luxury mall atrium with champagne bar, gift bags, premiere cake & DJ floor.',
      goals: [
        { key: 'drink', label: 'Grab VIP Champagne & Toast', target: 1 },
        { key: 'gift', label: 'Open VIP Premiere Gift Bags', target: 1 },
        { key: 'dance', label: 'Dance Under Atrium Lights', target: 1 },
        { key: 'cake', label: 'Cut VIP Premiere Cake', target: 1 },
      ],
    },
  ];

  const GIFT_LOOT_TABLE = [
    { item: 'Cartier-Cut Diamond Tiara Pin', crowns: 190, clout: 4 },
    { item: 'Crystal Vintage Champagne Case', crowns: 145, clout: 3 },
    { item: 'Monogrammed Silk Cashmere Throw', crowns: 115, clout: 2 },
    { item: 'Riviera Pearl Drop Earrings', crowns: 175, clout: 4 },
    { item: 'Limited Couture Velvet Clutch', crowns: 155, clout: 3 },
    { item: 'Boxed Truffle & Rose Macaron Coffret', crowns: 95, clout: 2 },
    { item: 'Gold-Plated Vanity Perfume Atomizer', crowns: 130, clout: 3 },
    { item: 'Bespoke Portrait Miniature Brooch', crowns: 165, clout: 4 },
    { item: 'Plush Satin Monogram Robe & Slippers', crowns: 110, clout: 2 },
  ];

  function getVenueById(id) {
    return EVENT_VENUES.find(function (v) { return v.id === id; }) || EVENT_VENUES[0];
  }

  function getEventTypeById(id) {
    return EVENT_TYPES.find(function (e) { return e.id === id; }) || EVENT_TYPES[0];
  }

  function createEventRigManager(opts) {
    const THREE = window.THREE;
    const scene = opts.scene;
    const castle = opts.castle;
    const interactMgr = opts.interactMgr;
    const playerCtrl = opts.playerCtrl;
    const actors = opts.actors || [];
    const toast = opts.toast || function () {};
    const game = opts.game || window.CrownGame;
    const onGoal = opts.onGoal || function () {};
    const onSummonGuest = opts.onSummonGuest || function () {};

    let currentRig = null;

    function disposeRigObject(obj) {
      if (!obj) return;
      obj.traverse(function (node) {
        if (node.geometry) node.geometry.dispose();
        if (node.material) {
          if (Array.isArray(node.material)) {
            node.material.forEach(function (m) { if (m) m.dispose(); });
          } else {
            node.material.dispose();
          }
        }
      });
    }

    function removeRegisteredMeshes(rig) {
      if (!rig || !castle || !Array.isArray(castle.interactiveMeshes)) return;
      rig.interactiveObjects.forEach(function (obj) {
        const idx = castle.interactiveMeshes.indexOf(obj);
        if (idx !== -1) castle.interactiveMeshes.splice(idx, 1);
      });
      castle._interactiveRev = (castle._interactiveRev || 0) + 1;
    }

    function clearVenueProps() {
      if (window.CrownAudio && typeof window.CrownAudio.setMusicMode === 'function') {
        window.CrownAudio.setMusicMode('palace');
      }
      if (!currentRig) return;
      const rig = currentRig;
      currentRig = null;
      rig.spotIds.forEach(function (sid) {
        if (interactMgr && typeof interactMgr.removeDynamicSpot === 'function') {
          interactMgr.removeDynamicSpot(sid);
        } else if (castle && castle.spots && castle.spots[sid]) {
          delete castle.spots[sid];
        }
      });
      removeRegisteredMeshes(rig);
      if (rig.rootGroup && rig.rootGroup.parent) {
        rig.rootGroup.parent.remove(rig.rootGroup);
      }
      disposeRigObject(rig.rootGroup);
    }

    function tagGroup(group, interactId, rig) {
      if (!group) return;
      group.userData.interactId = interactId;
      group.traverse(function (child) {
        if (child !== group) child.userData.interactId = interactId;
      });
      if (castle && Array.isArray(castle.interactiveMeshes)) {
        castle.interactiveMeshes.push(group);
        castle._interactiveRev = (castle._interactiveRev || 0) + 1;
      }
      rig.interactiveObjects.push(group);
    }

    function toWorldCoords(rig, lx, ly, lz) {
      if (rig.isYacht && castle && castle.superyacht && typeof castle.superyacht.localToWorld === 'function') {
        return castle.superyacht.localToWorld(lx, ly, lz);
      }
      return {
        x: rig.anchorX + lx,
        y: rig.anchorY + ly,
        z: rig.anchorZ + lz,
      };
    }

    function buildTablePedestal(radius, height, clothHex, trimHex) {
      const g = new THREE.Group();
      const legMat = new THREE.MeshStandardMaterial({ color: 0xd9b252, roughness: 0.24, metalness: 0.84 });
      const clothMat = new THREE.MeshStandardMaterial({ color: clothHex, roughness: 0.62 });
      const topMat = new THREE.MeshStandardMaterial({ color: 0xfbf8f2, roughness: 0.28 });
      const trimMat = new THREE.MeshStandardMaterial({ color: trimHex || 0xe3be5e, roughness: 0.25, metalness: 0.72 });

      const base = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.52, radius * 0.62, 0.05, 16), legMat);
      base.position.y = 0.025;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, height - 0.14, 12), legMat);
      stem.position.y = (height - 0.14) * 0.5 + 0.04;
      const drape = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.96, radius * 1.06, height * 0.68, 18), clothMat);
      drape.position.y = height - height * 0.34;
      drape.castShadow = true;
      const topDisc = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 0.055, 20), topMat);
      topDisc.position.y = height - 0.025;
      topDisc.castShadow = true;
      const goldBand = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.99, 0.015, 6, 24), trimMat);
      goldBand.rotation.x = Math.PI * 0.5;
      goldBand.position.y = height - 0.05;

      g.add(base, stem, drape, topDisc, goldBand);
      return g;
    }

    function buildCelebrationCakeStation(style) {
      const grp = buildTablePedestal(0.62, 0.84, style === 'wedding' ? 0xfaf5ef : style === 'sleepover' ? 0xf5d0fe : 0xfce7f3, 0xe7c364);
      const platter = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.31, 0.035, 18),
        new THREE.MeshStandardMaterial({ color: 0xecd078, roughness: 0.22, metalness: 0.85 })
      );
      platter.position.y = 0.86;
      grp.add(platter);

      const cakeWhole = new THREE.Group();
      cakeWhole.position.y = 0.88;
      const frostColor = style === 'wedding' ? 0xfffaf6 : style === 'yacht' ? 0xe0f2fe : style === 'banquet' ? 0xfef3c7 : style === 'sleepover' ? 0xfbcfe8 : 0xffe4ec;
      const accentColor = style === 'wedding' ? 0xf9a8d4 : style === 'yacht' ? 0x38bdf8 : style === 'banquet' ? 0xd97706 : style === 'sleepover' ? 0xc084fc : 0xf43f5e;
      const frostMat = new THREE.MeshStandardMaterial({ color: frostColor, roughness: 0.42 });
      const accentMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.35 });

      const tiers = [
        { r: 0.28, h: 0.14, y: 0.07 },
        { r: 0.20, h: 0.13, y: 0.205 },
        { r: 0.13, h: 0.11, y: 0.325 },
      ];
      tiers.forEach(function (tr) {
        const tm = new THREE.Mesh(new THREE.CylinderGeometry(tr.r, tr.r, tr.h, 18), frostMat);
        tm.position.y = tr.y;
        tm.castShadow = true;
        cakeWhole.add(tm);
        const pip = new THREE.Mesh(new THREE.TorusGeometry(tr.r * 0.96, 0.014, 6, 20), accentMat);
        pip.rotation.x = Math.PI * 0.5;
        pip.position.y = tr.y - tr.h * 0.46;
        cakeWhole.add(pip);
      });

      const flames = [];
      if (style === 'birthday' || style === 'sleepover') {
        const candleMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.35 });
        const flameMat = new THREE.MeshBasicMaterial({ color: 0xffd54a });
        for (let ci = 0; ci < 5; ci++) {
          const ang = (ci / 5) * Math.PI * 2;
          const rC = ci === 0 ? 0 : 0.078;
          const cx = Math.cos(ang) * rC;
          const cz = Math.sin(ang) * rC;
          const cStick = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.095, 8), candleMat);
          cStick.position.set(cx, 0.425, cz);
          const flm = new THREE.Mesh(new THREE.ConeGeometry(0.015, 0.042, 6), flameMat);
          flm.position.set(cx, 0.492, cz);
          flames.push(flm);
          cakeWhole.add(cStick, flm);
        }
      } else if (style === 'wedding') {
        const archRing = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.011, 6, 16), new THREE.MeshStandardMaterial({ color: 0xffe4e6, roughness: 0.4 }));
        archRing.position.set(0, 0.445, 0);
        const crestTop = new THREE.Mesh(new THREE.OctahedronGeometry(0.025, 0), new THREE.MeshStandardMaterial({ color: 0xf4d06f, roughness: 0.18, metalness: 0.88 }));
        crestTop.position.set(0, 0.45, 0);
        cakeWhole.add(archRing, crestTop);
      } else {
        const topper = new THREE.Mesh(new THREE.OctahedronGeometry(0.042, 0), new THREE.MeshStandardMaterial({ color: 0xf3cd69, roughness: 0.2, metalness: 0.85 }));
        topper.position.set(0, 0.43, 0);
        cakeWhole.add(topper);
      }
      grp.add(cakeWhole);

      const cakeCutGroup = new THREE.Group();
      cakeCutGroup.position.y = 0.88;
      cakeCutGroup.visible = false;
      const baseRem = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.13, 18, 1, false, 0, Math.PI * 1.45), frostMat);
      baseRem.position.y = 0.065;
      cakeCutGroup.add(baseRem);
      for (let si = 0; si < 3; si++) {
        const angS = (si - 1) * 0.72 + Math.PI * 0.3;
        const slDish = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.065, 0.012, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 }));
        slDish.position.set(Math.cos(angS) * 0.36, 0.008, Math.sin(angS) * 0.36);
        const slPiece = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.048, 0.055), accentMat);
        slPiece.position.set(Math.cos(angS) * 0.36, 0.036, Math.sin(angS) * 0.36);
        cakeCutGroup.add(slDish, slPiece);
      }
      grp.add(cakeCutGroup);

      return { group: grp, cakeWhole: cakeWhole, cakeCutGroup: cakeCutGroup, flames: flames };
    }

    function buildDrinkBarStation(drinkKind) {
      const isCocktail = drinkKind === 'cocktail';
      const isCocoa = drinkKind === 'cocoa';
      const clothColor = isCocktail ? 0x0f766e : isCocoa ? 0x7c3aed : 0x241920;
      const grp = buildTablePedestal(0.62, 0.86, clothColor, 0xe4be58);
      const glassMat = new THREE.MeshStandardMaterial({ color: 0xe6f7ff, roughness: 0.1, metalness: 0.12, transparent: true, opacity: 0.78 });
      const liqColor = isCocktail ? 0x2dd4bf : isCocoa ? 0x6b3a24 : 0xf7db7c;
      const liqMat = new THREE.MeshStandardMaterial({ color: liqColor, roughness: 0.18, emissive: isCocktail ? 0x0d9488 : 0x3b2a09, emissiveIntensity: 0.18 });

      // Champagne / Coupe Tower on left half of bar
      for (let g = 0; g < 6; g++) {
        const ang = (g / 6) * Math.PI * 2;
        const gx = -0.14 + Math.cos(ang) * 0.14;
        const gz = Math.sin(ang) * 0.14;
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.012, 0.14, 10), glassMat);
        cup.position.set(gx, 0.94, gz);
        const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.011, 0.09, 10), liqMat);
        fill.position.set(gx, 0.95, gz);
        grp.add(cup, fill);
      }
      // Top pyramid tier of glasses
      for (let t = 0; t < 2; t++) {
        const cupT = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.012, 0.14, 10), glassMat);
        cupT.position.set(-0.14 + (t - 0.5) * 0.08, 1.08, 0);
        const fillT = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.011, 0.09, 10), liqMat);
        fillT.position.set(-0.14 + (t - 0.5) * 0.08, 1.09, 0);
        grp.add(cupT, fillT);
      }

      // Chilled Silver Ice Bucket & Vintage Bottle (or Hot Cocoa Kettle)
      const bucket = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.085, 0.18, 14),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.92 })
      );
      bucket.position.set(0.24, 0.95, 0.04);
      const bottle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.045, 0.28, 10),
        new THREE.MeshStandardMaterial({ color: isCocoa ? 0xb91c1c : 0x166534, roughness: 0.22 })
      );
      bottle.position.set(0.24, 1.08, 0.04);
      bottle.rotation.z = -0.22;
      grp.add(bucket, bottle);

      return { group: grp };
    }

    function buildGiftTableStation() {
      const grp = buildTablePedestal(0.64, 0.80, 0xfff1f2, 0xe7c364);
      const giftPileGroup = new THREE.Group();
      giftPileGroup.position.y = 0.80;
      grp.add(giftPileGroup);

      function addVisualGift(idx, wrapHex) {
        const col = wrapHex || [0xec4899, 0x8b5cf6, 0x3b82f6, 0x10b981, 0xf59e0b, 0xf43f5e][idx % 6];
        const boxW = 0.16 + (idx % 3) * 0.03;
        const boxH = 0.11 + ((idx + 1) % 2) * 0.04;
        const gUnit = new THREE.Group();
        const wrapM = new THREE.MeshStandardMaterial({ color: col, roughness: 0.4 });
        const ribM = new THREE.MeshStandardMaterial({ color: 0xf3cd69, roughness: 0.25, metalness: 0.78 });
        const crate = new THREE.Mesh(new THREE.BoxGeometry(boxW, boxH, boxW * 0.86), wrapM);
        crate.castShadow = true;
        const rA = new THREE.Mesh(new THREE.BoxGeometry(boxW + 0.01, boxH + 0.01, 0.022), ribM);
        const rB = new THREE.Mesh(new THREE.BoxGeometry(0.022, boxH + 0.01, boxW * 0.86 + 0.01), ribM);
        const bow = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.008, 6, 10), ribM);
        bow.position.y = boxH * 0.5 + 0.015;
        gUnit.add(crate, rA, rB, bow);
        const ring = idx < 5 ? 0.24 : 0.11;
        const ang = idx * 1.15;
        const stackY = idx >= 5 ? 0.14 : 0;
        gUnit.position.set(Math.cos(ang) * ring, boxH * 0.5 + stackY, Math.sin(ang) * ring);
        gUnit.rotation.y = ang * 0.7;
        giftPileGroup.add(gUnit);
      }

      // Seed 2 starter presents from the Royal Household
      addVisualGift(0, 0xec4899);
      addVisualGift(1, 0x8b5cf6);

      return {
        group: grp,
        giftPileGroup: giftPileGroup,
        addVisualGift: addVisualGift,
        clearVisualGifts: function () {
          while (giftPileGroup.children.length > 0) {
            const c = giftPileGroup.children.pop();
            disposeRigObject(c);
          }
        },
      };
    }

    function buildDanceStation() {
      const grp = new THREE.Group();
      const padMat = new THREE.MeshStandardMaterial({
        color: 0x2e1065,
        emissive: 0x6d28d9,
        emissiveIntensity: 0.38,
        roughness: 0.22,
      });
      const ringMat = new THREE.MeshStandardMaterial({
        color: 0xf3cd69,
        emissive: 0xd97706,
        emissiveIntensity: 0.45,
        roughness: 0.22,
      });
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.18, 0.024, 28), padMat);
      disc.position.y = 0.012;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.028, 6, 32), ringMat);
      rim.rotation.x = Math.PI * 0.5;
      rim.position.y = 0.024;
      grp.add(disc, rim);

      // Portable Brass & Neon Party DJ Boombox beside floor
      const spkMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.35, metalness: 0.45 });
      const spkTrimMat = new THREE.MeshStandardMaterial({ color: 0xf3cd69, roughness: 0.22, metalness: 0.85 });
      const wooferMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.65, roughness: 0.25 });
      const spkBox = new THREE.Group();
      spkBox.position.set(1.28, 0, -0.35);
      spkBox.rotation.y = -0.45;
      const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.44, 0.26), spkMat);
      cabinet.position.y = 0.22;
      cabinet.castShadow = true;
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.018, 6, 12, Math.PI), spkTrimMat);
      handle.position.set(0, 0.44, 0);
      const coneL = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 14), wooferMat);
      coneL.rotation.x = Math.PI * 0.5;
      coneL.position.set(-0.14, 0.22, 0.13);
      const coneR = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 14), wooferMat);
      coneR.rotation.x = Math.PI * 0.5;
      coneR.position.set(0.14, 0.22, 0.13);
      spkBox.add(cabinet, handle, coneL, coneR);
      grp.add(spkBox);

      return { group: grp, ringMat: ringMat, wooferMat: wooferMat };
    }

    function buildWeddingArchStation() {
      const grp = new THREE.Group();
      const whiteMat = new THREE.MeshStandardMaterial({ color: 0xfdfbf7, roughness: 0.38 });
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xe3be5e, roughness: 0.22, metalness: 0.84 });
      const blushMat = new THREE.MeshStandardMaterial({ color: 0xf9a8d4, roughness: 0.55 });
      const leafMat = new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.68 });

      [-0.95, 0.95].forEach(function (px) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 2.35, 12), whiteMat);
        col.position.set(px, 1.18, 0);
        col.castShadow = true;
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.08, 0.09, 12), goldMat);
        cap.position.set(px, 2.34, 0);
        grp.add(col, cap);
      });
      const archBow = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.068, 8, 26, Math.PI), whiteMat);
      archBow.position.set(0, 2.34, 0);
      grp.add(archBow);

      // Floral Rose Swags on Arch
      for (let fi = 0; fi < 11; fi++) {
        const a = (fi / 10) * Math.PI;
        const blossom = new THREE.Mesh(new THREE.SphereGeometry(0.095, 8, 6), fi % 3 === 0 ? leafMat : blushMat);
        blossom.position.set(Math.cos(a) * 0.96, 2.34 + Math.sin(a) * 0.96, 0.04);
        grp.add(blossom);
      }

      // Rose-petal aisle runner carpet
      const aisle = new THREE.Mesh(
        new THREE.BoxGeometry(1.35, 0.015, 2.8),
        new THREE.MeshStandardMaterial({ color: 0xfff1f2, roughness: 0.82 })
      );
      aisle.position.set(0, 0.008, 1.25);
      grp.add(aisle);
      return { group: grp };
    }

    function buildSleepoverStation() {
      const grp = new THREE.Group();
      // Cozy pastel round rug + plush floor cushions + low cocoa/popcorn tray + string lantern pole
      const rug = new THREE.Mesh(
        new THREE.CylinderGeometry(1.55, 1.55, 0.018, 24),
        new THREE.MeshStandardMaterial({ color: 0xfdf2f8, roughness: 0.92 })
      );
      rug.position.y = 0.009;
      grp.add(rug);

      const cushionColors = [0xf472b6, 0xc084fc, 0x93c5fd, 0xfda4af, 0xa7f3d0];
      for (let ci = 0; ci < 5; ci++) {
        const ang = (ci / 5) * Math.PI * 2;
        const cMesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.56, 0.14, 0.48),
          new THREE.MeshStandardMaterial({ color: cushionColors[ci], roughness: 0.82 })
        );
        cMesh.position.set(Math.cos(ang) * 0.95, 0.08, Math.sin(ang) * 0.95);
        cMesh.rotation.y = -ang + Math.PI * 0.5;
        cMesh.castShadow = true;
        grp.add(cMesh);
      }

      // Low Sleepover Tray with Popcorn Bowl + Cozy Cocoa Cups
      const lowTable = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.44, 0.24, 16),
        new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.45 })
      );
      lowTable.position.y = 0.13;
      const bowl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.09, 0.09, 12),
        new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.35 })
      );
      bowl.position.set(-0.08, 0.29, 0.04);
      const popcorn = new THREE.Mesh(
        new THREE.SphereGeometry(0.125, 10, 8),
        new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.72 })
      );
      popcorn.scale.set(1, 0.6, 1);
      popcorn.position.set(-0.08, 0.33, 0.04);
      const lantern = new THREE.Mesh(
        new THREE.SphereGeometry(0.085, 10, 8),
        new THREE.MeshStandardMaterial({ color: 0xfde68a, emissive: 0xf59e0b, emissiveIntensity: 0.95, roughness: 0.25 })
      );
      lantern.position.set(0.15, 0.34, -0.08);
      grp.add(lowTable, bowl, popcorn, lantern);
      return { group: grp, lanternMat: lantern.material };
    }

    function getMusicModeForEvent(evType, venue, explicitMode) {
      if (explicitMode) return explicitMode;
      const kind = (evType && evType.eventKind) || (venue && venue.eventKindHint) || 'party';
      if (evType && (evType.isSleepover || kind === 'sleepover')) return 'sleepover';
      if ((venue && venue.isYacht) || kind === 'yacht' || kind === 'villa_pool' || kind === 'beach') return 'yacht';
      if (kind === 'ball' || kind === 'wedding') return 'ballroom';
      return 'party';
    }

    function spawnEventVenue(config) {
      clearVenueProps();
      const evType = config.eventType || getEventTypeById(config.eventId);
      const venue = config.venue || getVenueById(evType.defaultVenueId);
      const isYacht = Boolean(venue.isYacht && castle && castle.superyacht && castle.superyacht.group);
      const isSleepover = Boolean(evType.isSleepover || evType.eventKind === 'sleepover');
      const hasWeddingArch = Boolean(evType.hasWeddingArch || evType.eventKind === 'wedding');

      const chosenMusic = getMusicModeForEvent(evType, venue, config.musicMode);
      if (window.CrownAudio && typeof window.CrownAudio.setMusicMode === 'function') {
        window.CrownAudio.setMusicMode(chosenMusic);
      }

      const rootGroup = new THREE.Group();
      rootGroup.name = 'crown-active-event-rig';

      const anchorX = isYacht ? 0 : venue.x;
      const anchorY = isYacht ? 0 : venue.y;
      const anchorZ = isYacht ? 0 : venue.z;

      if (isYacht) {
        castle.superyacht.group.add(rootGroup);
      } else {
        rootGroup.position.set(anchorX, anchorY, anchorZ);
        scene.add(rootGroup);
      }

      const rig = {
        eventType: evType,
        venue: venue,
        musicMode: chosenMusic,
        formalDress: Boolean(config.formalDress !== undefined ? config.formalDress : evType.isFormalAttire),
        isYacht: isYacht,
        anchorX: anchorX,
        anchorY: anchorY,
        anchorZ: anchorZ,
        rootGroup: rootGroup,
        spotIds: [],
        interactiveObjects: [],
        cakeCut: false,
        giftQueue: [],
        giftsOpenedTotal: 0,
        honoreeName: config.honoreeName || ((game.princess && game.princess.firstName) || 'Princess'),
        partnerActor: config.partnerActor || null,
        invitedGuests: Array.isArray(config.guests) ? config.guests.slice() : [],
        cakeRig: null,
        drinkRig: null,
        giftRig: null,
        danceRig: null,
        sleepRig: null,
        stationLocalPositions: {},
      };

      // Choose clean, collision-friendly station offsets for Land vs Yacht Aft/Lounge Deck
      const layout = isYacht
        ? {
            cake: { lx: -2.55, ly: 1.94, lz: -6.2 },
            drink: { lx: 2.45, ly: 1.94, lz: -5.8 },
            gift: { lx: -3.45, ly: 1.94, lz: -8.1 },
            dance: { lx: 0.0, ly: 1.94, lz: -7.1 },
            special: { lx: 0.0, ly: 1.94, lz: -5.1 },
          }
        : {
            cake: { lx: -2.25, ly: 0.0, lz: -1.85 },
            drink: { lx: 2.35, ly: 0.0, lz: -1.75 },
            gift: { lx: -2.65, ly: 0.0, lz: 1.05 },
            dance: { lx: 0.35, ly: 0.0, lz: 1.35 },
            special: { lx: 0.0, ly: 0.0, lz: -3.25 },
          };
      rig.stationLocalPositions = layout;

      // Helper to resolve player-safe stand spot beside each station
      function makeGetWorldPos(posSpec) {
        return function () {
          return toWorldCoords(rig, posSpec.lx, posSpec.ly, posSpec.lz);
        };
      }

      // Helper: summon party guests into a cheerful semicircle around a target world coordinate
      function gatherGuestsAround(worldPt, optsGather) {
        const gOpts = optsGather || {};
        const list = rig.invitedGuests.length ? rig.invitedGuests : actors.filter(function (a) { return a.isCompanion && a.ageGroup !== 'toddler'; }).slice(0, 12);
        list.forEach(function (guest, idx) {
          if (!guest || !guest.mesh) return;
          const ang = (idx / Math.max(1, list.length)) * Math.PI * 2;
          const rad = (gOpts.baseRadius || 1.9) + (idx % 2) * 0.75;
          let gx = worldPt.x + Math.sin(ang) * rad;
          let gz = worldPt.z + Math.cos(ang) * rad;
          if (!isYacht && castle && typeof castle.resolveCollision === 'function') {
            const r = castle.resolveCollision(gx, gz, 0.28, worldPt.y, { prevX: worldPt.x, prevZ: worldPt.z });
            gx = r.x;
            gz = r.z;
          }
          const gy = isYacht ? worldPt.y : (castle ? castle.groundHeightAt(gx, gz, worldPt.y) : worldPt.y);
          if (typeof guest.mesh.setSwimwear === 'function') guest.mesh.setSwimwear(false);
          if (isSleepover && gOpts.forcePajamas && typeof guest.mesh.setPajamas === 'function') {
            guest.pajamasPreferred = true;
            guest.swimwearPreferred = false;
            guest.mesh.setPajamas(true);
          }
          const carryItem = gOpts.prop || null;
          guest.carriedItem = carryItem;
          if (guest.mesh) guest.mesh.carriedItem = carryItem;
          guest.venuePlan = {
            x: gx,
            y: gy,
            z: gz,
            yaw: Math.atan2(worldPt.x - gx, worldPt.z - gz),
            pose: gOpts.pose || 'cheer_clap',
            prop: carryItem,
            swim: false,
            until: (game && game._lastElapsedSec ? game._lastElapsedSec : 0) + (gOpts.duration || 11),
          };
          if (guest.summon) {
            guest.summon.targetX = gx;
            guest.summon.targetY = gy;
            guest.summon.targetZ = gz;
            guest.summon.pose = gOpts.pose || 'cheer_clap';
            guest.summon.holdProp = carryItem;
            guest.summon.carryProp = carryItem;
            guest.summon.faceYaw = guest.venuePlan.yaw;
          }
        });
      }

      // 1) Celebration Cake Station
      const cakeBuilt = buildCelebrationCakeStation(evType.cakeStyle || 'birthday');
      cakeBuilt.group.position.set(layout.cake.lx, layout.cake.ly, layout.cake.lz);
      rootGroup.add(cakeBuilt.group);
      tagGroup(cakeBuilt.group, 'event_cake_station', rig);
      rig.cakeRig = cakeBuilt;

      const cakeWorld0 = toWorldCoords(rig, layout.cake.lx, layout.cake.ly, layout.cake.lz);
      const cakeSpot = {
        id: 'event_cake_station',
        title: evType.cakeStyle === 'wedding' ? '3-Tier Wedding Cake' : evType.cakeStyle === 'birthday' ? 'Birthday Cake & Candles' : 'Celebration Cake Table',
        x: cakeWorld0.x,
        y: cakeWorld0.y,
        z: cakeWorld0.z,
        radius: 2.8,
        isDynamicEventSpot: true,
        isBoatSpot: isYacht,
        getWorldPos: makeGetWorldPos(layout.cake),
        actions: [
          {
            id: 'event_cut_cake_together',
            label: 'Gather Guests & Cut Cake Together!',
            hint: 'Guests gather around cheering & clapping while you slice the cake and share cake plates!',
            instant: true,
            onInstant: function () {
              const cw = toWorldCoords(rig, layout.cake.lx, layout.cake.ly, layout.cake.lz);
              gatherGuestsAround(cw, { pose: 'cheer_clap', baseRadius: 1.75, duration: 9 });
              if (!rig.cakeCut) {
                rig.cakeCut = true;
                cakeBuilt.cakeWhole.visible = false;
                cakeBuilt.cakeCutGroup.visible = true;
              }
              if (playerCtrl && typeof playerCtrl.setCarriedItem === 'function') {
                playerCtrl.setCarriedItem({ prop: 'cakePlate', label: 'Celebration Cake Slice' });
              }
              if (interactMgr && typeof interactMgr.runAction === 'function') {
                const standW = toWorldCoords(rig, layout.cake.lx, layout.cake.ly, layout.cake.lz + 0.92);
                interactMgr.runAction({
                  id: 'event_cake_cut_pose',
                  label: 'Cutting Celebration Cake',
                  pose: 'cake_cut',
                  statusText: 'Cutting the cake with guests cheering!',
                  anchor: { x: standW.x, y: standW.y, z: standW.z, yaw: Math.atan2(cw.x - standW.x, cw.z - standW.z), floorY: standW.y },
                  rates: { hunger: 7.5, fun: 8.5, composure: 4.5 },
                });
              }
              window.setTimeout(function () {
                if (currentRig !== rig) return;
                gatherGuestsAround(cw, { pose: 'converse', prop: 'cakePlate', baseRadius: 2.1, duration: 14 });
                if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hunger: 36, fun: 26, composure: 14 });
              }, 3200);
              onGoal('cake', 1);
              if (window.CrownAudio) window.CrownAudio.playSelect();
              toast('Guests cheered as you cut the cake — everyone grabbed a slice!');
            },
          },
          {
            id: 'event_take_cake_slice',
            label: 'Grab a Fresh Cake Slice Plate',
            hint: 'Hold a porcelain dessert plate with frosted cake & berry (+28 Food, +15 Fun)',
            instant: true,
            onInstant: function () {
              if (playerCtrl && typeof playerCtrl.setCarriedItem === 'function') {
                playerCtrl.setCarriedItem({ prop: 'cakePlate', label: 'Party Cake Slice' });
              }
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hunger: 28, fun: 15, composure: 8 });
              onGoal('cake', 1);
              toast('Grabbed a fresh slice of celebration cake!');
            },
          },
        ],
      };
      rig.spotIds.push(cakeSpot.id);
      if (interactMgr && interactMgr.upsertDynamicSpot) interactMgr.upsertDynamicSpot(cakeSpot);

      // 2) Champagne & Cocktail Bar Station
      const drinkBuilt = buildDrinkBarStation(evType.drinkKind || 'champagne');
      drinkBuilt.group.position.set(layout.drink.lx, layout.drink.ly, layout.drink.lz);
      rootGroup.add(drinkBuilt.group);
      tagGroup(drinkBuilt.group, 'event_drink_station', rig);
      rig.drinkRig = drinkBuilt;

      const drinkPropMain = evType.drinkKind === 'cocktail' ? 'cocktailGlass' : evType.drinkKind === 'cocoa' ? 'cocoaMug' : 'champagneFlute';
      const drinkLabelMain = evType.drinkKind === 'cocktail' ? 'Riviera Lagoon Cocktail' : evType.drinkKind === 'cocoa' ? 'Whipped Hot Cocoa' : 'Grand Cru Champagne Flute';
      const drinkWorld0 = toWorldCoords(rig, layout.drink.lx, layout.drink.ly, layout.drink.lz);
      const drinkSpot = {
        id: 'event_drink_station',
        title: evType.drinkKind === 'cocktail' ? 'Yacht & Pool Cocktail Bar' : evType.drinkKind === 'cocoa' ? 'Cocoa & Cider Bar' : 'Champagne Tower Bar',
        x: drinkWorld0.x,
        y: drinkWorld0.y,
        z: drinkWorld0.z,
        radius: 2.8,
        isDynamicEventSpot: true,
        isBoatSpot: isYacht,
        getWorldPos: makeGetWorldPos(layout.drink),
        actions: [
          {
            id: 'event_group_toast',
            label: 'Grab ' + drinkLabelMain + ' & Group Toast!',
            hint: 'Hold a glass & gather nearby guests to raise a celebratory toast & sip together!',
            instant: true,
            onInstant: function () {
              const dw = toWorldCoords(rig, layout.drink.lx, layout.drink.ly, layout.drink.lz);
              if (playerCtrl && typeof playerCtrl.setCarriedItem === 'function') {
                playerCtrl.setCarriedItem({ prop: drinkPropMain, label: drinkLabelMain });
              }
              gatherGuestsAround(dw, { pose: 'drink_toast', prop: drinkPropMain, baseRadius: 1.95, duration: 10 });
              if (interactMgr && typeof interactMgr.runAction === 'function') {
                const standD = toWorldCoords(rig, layout.drink.lx, layout.drink.ly, layout.drink.lz + 0.9);
                interactMgr.runAction({
                  id: 'event_toast_pose',
                  label: 'Group Toast: ' + drinkLabelMain,
                  pose: 'drink_toast',
                  statusText: 'Raising a glass & sipping ' + drinkLabelMain + ' with guests...',
                  anchor: { x: standD.x, y: standD.y, z: standD.z, yaw: Math.atan2(dw.x - standD.x, dw.z - standD.z), floorY: standD.y },
                  rates: { fun: 7.2, composure: 5.0, hunger: 3.5 },
                });
              }
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 22, composure: 16, hunger: 10 });
              if (game.reputation) game.reputation.clout = Math.min(100, (game.reputation.clout || 50) + 2);
              onGoal('drink', 1);
              if (window.CrownAudio) {
                if (typeof window.CrownAudio.speakSimlish === 'function') {
                  window.CrownAudio.speakSimlish({ mood: 'toast', voice: 'female', syllables: 4 });
                } else {
                  window.CrownAudio.playSelect();
                }
              }
              toast('Vava Couron! Everyone raised glasses for a group toast!');
            },
          },
          {
            id: 'event_hold_champagne',
            label: 'Carry Champagne Flute While Mingling & Dancing',
            hint: 'Keep a chilled crystal champagne flute in hand as you walk, chat & dance!',
            instant: true,
            onInstant: function () {
              if (playerCtrl && typeof playerCtrl.setCarriedItem === 'function') {
                playerCtrl.setCarriedItem({ prop: 'champagneFlute', label: 'Champagne Flute' });
              }
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 16, composure: 10 });
              onGoal('drink', 1);
              toast('Holding chilled Champagne Flute — mingle or dance anytime!');
            },
          },
          {
            id: 'event_hold_cocktail',
            label: 'Carry Tropical Lagoon Cocktail Coupe',
            hint: 'Hold a turquoise tropical cocktail with straw while lounging or dancing!',
            instant: true,
            onInstant: function () {
              if (playerCtrl && typeof playerCtrl.setCarriedItem === 'function') {
                playerCtrl.setCarriedItem({ prop: 'cocktailGlass', label: 'Riviera Cocktail' });
              }
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 16, composure: 10 });
              onGoal('drink', 1);
              toast('Holding Tropical Lagoon Cocktail!');
            },
          },
        ],
      };
      rig.spotIds.push(drinkSpot.id);
      if (interactMgr && interactMgr.upsertDynamicSpot) interactMgr.upsertDynamicSpot(drinkSpot);

      // 3) Guest Gift Pile Table
      const giftBuilt = buildGiftTableStation();
      giftBuilt.group.position.set(layout.gift.lx, layout.gift.ly, layout.gift.lz);
      rootGroup.add(giftBuilt.group);
      tagGroup(giftBuilt.group, 'event_gift_station', rig);
      rig.giftRig = giftBuilt;

      rig.giftQueue.push(
        { from: 'Royal Treasury Concierge', item: GIFT_LOOT_TABLE[0].item, crowns: 120, clout: 2 },
        { from: 'Grand Steward Henri', item: GIFT_LOOT_TABLE[5].item, crowns: 90, clout: 2 }
      );

      const giftWorld0 = toWorldCoords(rig, layout.gift.lx, layout.gift.ly, layout.gift.lz);
      const giftSpot = {
        id: 'event_gift_station',
        title: 'Guest Presents Table',
        x: giftWorld0.x,
        y: giftWorld0.y,
        z: giftWorld0.z,
        radius: 2.8,
        isDynamicEventSpot: true,
        isBoatSpot: isYacht,
        getWorldPos: makeGetWorldPos(layout.gift),
        actions: [
          {
            id: 'event_open_presents',
            label: 'Open Guest Presents Together!',
            hint: 'Unwrap gifts guests brought to your party (+Crowns, +Clout & Luxury Keepsakes!)',
            instant: true,
            onInstant: function () {
              if (!rig.giftQueue.length) {
                toast('All current gifts are unwrapped — guests arriving soon may bring more!');
                return;
              }
              const gw = toWorldCoords(rig, layout.gift.lx, layout.gift.ly, layout.gift.lz);
              gatherGuestsAround(gw, { pose: 'cheer_clap', baseRadius: 1.8, duration: 7 });
              let totalCrowns = 0;
              let totalClout = 0;
              const highlights = [];
              while (rig.giftQueue.length > 0) {
                const gItem = rig.giftQueue.shift();
                totalCrowns += gItem.crowns || 95;
                totalClout += gItem.clout || 2;
                if (highlights.length < 3) highlights.push(gItem.item + ' (' + gItem.from + ')');
                rig.giftsOpenedTotal += 1;
              }
              giftBuilt.clearVisualGifts();
              game.money = (game.money || 0) + totalCrowns;
              if (game.reputation) game.reputation.clout = Math.min(100, (game.reputation.clout || 50) + totalClout);
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 32, composure: 18 });
              if (interactMgr && typeof interactMgr.runAction === 'function') {
                const standG = toWorldCoords(rig, layout.gift.lx, layout.gift.ly, layout.gift.lz + 0.88);
                interactMgr.runAction({
                  id: 'event_open_gift_pose',
                  label: 'Opening Guest Presents',
                  pose: 'open_gift',
                  statusText: 'Unwrapping party gifts & thanking guests...',
                  anchor: { x: standG.x, y: standG.y, z: standG.z, yaw: Math.atan2(gw.x - standG.x, gw.z - standG.z), floorY: standG.y },
                  rates: { fun: 8.5, composure: 5.0 },
                });
              }
              onGoal('gift', 1);
              if (window.CrownAudio) window.CrownAudio.playSelect();
              if (window.CrownSave) window.CrownSave.save(true);
              toast('Unwrapped presents! +₡' + totalCrowns + ', +' + totalClout + ' Clout · ' + highlights.join(', '));
            },
          },
        ],
      };
      rig.spotIds.push(giftSpot.id);
      if (interactMgr && interactMgr.upsertDynamicSpot) interactMgr.upsertDynamicSpot(giftSpot);

      // 4) Dance Floor & DJ Boombox
      const danceBuilt = buildDanceStation();
      danceBuilt.group.position.set(layout.dance.lx, layout.dance.ly, layout.dance.lz);
      rootGroup.add(danceBuilt.group);
      tagGroup(danceBuilt.group, 'event_dance_station', rig);
      rig.danceRig = danceBuilt;

      const danceWorld0 = toWorldCoords(rig, layout.dance.lx, layout.dance.ly, layout.dance.lz);
      const danceSpot = {
        id: 'event_dance_station',
        title: isYacht ? 'Yacht Deck Dance Floor & DJ' : 'Party Dance Floor & Boombox',
        x: danceWorld0.x,
        y: danceWorld0.y,
        z: danceWorld0.z,
        radius: 3.1,
        isDynamicEventSpot: true,
        isBoatSpot: isYacht,
        getWorldPos: makeGetWorldPos(layout.dance),
        actions: [
          {
            id: 'event_dance_together',
            label: 'Call Guests to Dance Together!',
            hint: 'Gather friends around the illuminated floor for synchronized party dancing (+Fun!)',
            instant: true,
            onInstant: function () {
              const df = toWorldCoords(rig, layout.dance.lx, layout.dance.ly, layout.dance.lz);
              const dPose = (evType.eventKind === 'ball' || evType.eventKind === 'wedding') ? 'dance' : 'club_dance';
              gatherGuestsAround(df, { pose: dPose, prop: null, baseRadius: 1.65, duration: 15 });
              if (interactMgr && typeof interactMgr.runAction === 'function') {
                interactMgr.runAction({
                  id: 'event_group_dance_pose',
                  label: 'Dancing Together',
                  pose: dPose,
                  statusText: 'Dancing together with party guests!',
                  anchor: { x: df.x, y: df.y, z: df.z, yaw: 0, floorY: df.y },
                  rates: { fun: 10.5, composure: 3.5 },
                });
              }
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 26, composure: 10 });
              onGoal('dance', 1);
              if (window.CrownAudio) window.CrownAudio.playSelect();
              toast('Guests hit the dance floor with you!');
            },
          },
          {
            id: 'event_slow_waltz',
            label: 'Lead a Slow Royal Waltz',
            hint: 'Elegant royal waltz step around the floor with guests watching & swaying',
            instant: true,
            onInstant: function () {
              const df = toWorldCoords(rig, layout.dance.lx, layout.dance.ly, layout.dance.lz);
              gatherGuestsAround(df, { pose: 'dance', baseRadius: 1.75, duration: 14 });
              if (interactMgr && typeof interactMgr.runAction === 'function') {
                interactMgr.runAction({
                  id: 'event_waltz_pose',
                  label: 'Royal Waltz',
                  pose: 'dance',
                  statusText: 'Waltzing with your guests...',
                  anchor: { x: df.x, y: df.y, z: df.z, yaw: 0, floorY: df.y },
                  rates: { fun: 8.5, composure: 5.5 },
                });
              }
              onGoal('dance', 1);
            },
          },
          {
            id: 'event_karaoke_serenade',
            label: 'Royal Karaoke & Group Sing-Along!',
            hint: 'Take the spotlight with your friends singing Royalesque harmonies (+Fun, +3 Clout!)',
            instant: true,
            onInstant: function () {
              const df = toWorldCoords(rig, layout.dance.lx, layout.dance.ly, layout.dance.lz);
              const guestPool = rig.invitedGuests.length ? rig.invitedGuests : actors.filter(function (a) { return a.isCompanion; }).slice(0, 10);
              guestPool.forEach(function (gAct, idx) {
                if (!gAct || !gAct.mesh) return;
                const ang = (idx / Math.max(1, guestPool.length)) * Math.PI * 2;
                const rad = 1.75 + (idx % 2) * 0.55;
                const gx = df.x + Math.sin(ang) * rad;
                const gz = df.z + Math.cos(ang) * rad;
                const gy = isYacht ? df.y : (castle ? castle.groundHeightAt(gx, gz, df.y) : df.y);
                const singOrCheer = idx % 3 === 0 ? 'sing' : 'cheer_clap';
                gAct.venuePlan = {
                  x: gx, y: gy, z: gz,
                  yaw: Math.atan2(df.x - gx, df.z - gz),
                  pose: singOrCheer,
                  prop: null,
                  until: (game && game._lastElapsedSec ? game._lastElapsedSec : 0) + 12,
                };
                if (gAct.summon) {
                  gAct.summon.targetX = gx;
                  gAct.summon.targetY = gy;
                  gAct.summon.targetZ = gz;
                  gAct.summon.pose = singOrCheer;
                  gAct.summon.faceYaw = gAct.venuePlan.yaw;
                }
              });
              if (interactMgr && typeof interactMgr.runAction === 'function') {
                interactMgr.runAction({
                  id: 'event_karaoke_pose',
                  label: 'Royal Karaoke Serenade',
                  pose: 'sing',
                  statusText: 'Singing Royalesque karaoke with your guests cheering!',
                  anchor: { x: df.x, y: df.y, z: df.z, yaw: 0, floorY: df.y },
                  rates: { fun: 12.0, composure: 6.5 },
                });
              }
              if (window.CrownAudio && typeof window.CrownAudio.speakSimlish === 'function') {
                const lyric = window.CrownAudio.speakSimlish({ mood: 'sing', voice: 'female', syllables: 6 });
                toast('Karaoke Sing-Along: "' + (lyric || 'Laa Sula Bellou!') + '" (+3 Clout)');
              } else {
                toast('Everyone joined in for a Royal Karaoke Sing-Along!');
              }
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 28, composure: 14 });
              if (game.reputation) game.reputation.clout = Math.min(100, (game.reputation.clout || 50) + 3);
              onGoal('dance', 1);
              onGoal('mingle', 1);
            },
          },
          {
            id: 'event_spin_crown',
            label: 'Play Party Game: Spin the Crown!',
            hint: 'Gather guests in a circle for Truth, Dare, Royal Toasts & cheeky surprises!',
            instant: true,
            onInstant: function () {
              const df = toWorldCoords(rig, layout.dance.lx, layout.dance.ly, layout.dance.lz);
              gatherGuestsAround(df, { pose: 'cheer_clap', prop: null, baseRadius: 1.85, duration: 10 });
              const pool = rig.invitedGuests.length ? rig.invitedGuests : actors.filter(function (a) { return a.isCompanion || a.actorCategory === 'friend'; });
              const chosenGuest = pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
              const gName = (chosenGuest && chosenGuest.name) ? chosenGuest.name.split('(')[0].trim() : 'a Court Guest';
              const outcomes = [
                { mood: 'flirt', clout: 2, scandal: 2, fun: 26, text: 'Spin the Crown landed on ' + gName + ' — bold royal blush & cheek kiss! (+2 Scandal, +2 Clout)' },
                { mood: 'funny', clout: 3, scandal: 0, fun: 32, text: 'Spin the Crown dared ' + gName + ' to imitate the Grand Steward — everyone burst out laughing! (+3 Clout)' },
                { mood: 'gossip', clout: 2, scandal: 3, fun: 28, text: gName + ' spilled a juicy Palace secret during Spin the Crown! (+3 Scandal, +26 Fun)' },
                { mood: 'toast', clout: 4, scandal: 0, fun: 30, text: gName + ' led a triple cheer to your reign — huge party energy! (+4 Clout)' },
              ];
              const pick = outcomes[Math.floor(Math.random() * outcomes.length)];
              if (interactMgr && typeof interactMgr.runAction === 'function') {
                interactMgr.runAction({
                  id: 'event_spin_crown_pose',
                  label: 'Spin the Crown Party Game',
                  pose: 'cheer_clap',
                  statusText: 'Playing Spin the Crown with friends...',
                  anchor: { x: df.x, y: df.y, z: df.z, yaw: 0, floorY: df.y },
                  rates: { fun: 11.0, composure: 5.0 },
                });
              }
              if (window.CrownAudio && typeof window.CrownAudio.speakSimlish === 'function') {
                window.CrownAudio.speakSimlish({ mood: pick.mood, voice: chosenGuest && chosenGuest.gender === 'male' ? 'male' : 'female', syllables: 5 });
              }
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: pick.fun, composure: 10 });
              if (game.reputation) {
                game.reputation.clout = Math.min(100, (game.reputation.clout || 50) + pick.clout);
                game.reputation.scandal = Math.min(100, (game.reputation.scandal || 0) + pick.scandal);
              }
              onGoal('mingle', 1);
              toast(pick.text);
            },
          },
          {
            id: 'event_group_selfie',
            label: 'Snap Group Party Selfie With Guests!',
            hint: 'Pose with your smartphone while friends gather behind you cheering (+2 Clout, +Fun)',
            instant: true,
            onInstant: function () {
              const df = toWorldCoords(rig, layout.dance.lx, layout.dance.ly, layout.dance.lz);
              gatherGuestsAround(df, { pose: 'cheer_clap', prop: null, baseRadius: 1.55, duration: 8 });
              if (playerCtrl && typeof playerCtrl.setCarriedItem === 'function') {
                playerCtrl.setCarriedItem({ prop: 'smartphone', label: 'Royal Smartphone' });
              }
              if (interactMgr && typeof interactMgr.runAction === 'function') {
                interactMgr.runAction({
                  id: 'event_group_selfie_pose',
                  label: 'Group Party Selfie',
                  pose: 'selfie',
                  statusText: 'Taking a glittering group party selfie!',
                  anchor: { x: df.x, y: df.y, z: df.z, yaw: 0, floorY: df.y },
                  rates: { fun: 9.0, composure: 6.0 },
                });
              }
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 22, composure: 12 });
              if (game.reputation) game.reputation.clout = Math.min(100, (game.reputation.clout || 50) + 2);
              onGoal('mingle', 1);
              toast('Say Sulsul! Snapped a glittering Group Party Selfie (+2 Clout)!');
            },
          },
          {
            id: 'event_cycle_music',
            label: 'Switch DJ Boombox Music Track',
            hint: 'Cycle live DJ grooves: Pop House, Royal Waltz, Yacht Lounge & Sleepover Chill',
            instant: true,
            onInstant: function () {
              if (window.CrownAudio && typeof window.CrownAudio.cyclePartyTrack === 'function') {
                const track = window.CrownAudio.cyclePartyTrack();
                rig.musicMode = track.id;
                toast('DJ Now Playing: ' + track.label + '!');
              }
            },
          },
        ],
      };
      rig.spotIds.push(danceSpot.id);
      if (interactMgr && interactMgr.upsertDynamicSpot) interactMgr.upsertDynamicSpot(danceSpot);

      // 5A) Floral Wedding Arch (when Wedding)
      if (hasWeddingArch) {
        const archBuilt = buildWeddingArchStation();
        archBuilt.group.position.set(layout.special.lx, layout.special.ly, layout.special.lz);
        rootGroup.add(archBuilt.group);
        tagGroup(archBuilt.group, 'event_wedding_arch', rig);
        const archW0 = toWorldCoords(rig, layout.special.lx, layout.special.ly, layout.special.lz);
        const archSpot = {
          id: 'event_wedding_arch',
          title: 'Floral Royal Wedding Arch',
          x: archW0.x,
          y: archW0.y,
          z: archW0.z,
          radius: 3.2,
          isDynamicEventSpot: true,
          isBoatSpot: isYacht,
          getWorldPos: makeGetWorldPos(layout.special),
          actions: [
            {
              id: 'event_exchange_vows',
              label: 'Exchange Vows & Kiss Under Arch!',
              hint: 'Partner stands opposite you beneath the rose arch while guests cheer & applaud (+12 Clout!)',
              instant: true,
              onInstant: function () {
                const aw = toWorldCoords(rig, layout.special.lx, layout.special.ly, layout.special.lz);
                const partner = rig.partnerActor || rig.invitedGuests[0] || actors.find(function (a) { return a.actorCategory === 'friend' && a.ageGroup === 'adult'; });
                if (partner && partner.mesh) {
                  const pSpot = toWorldCoords(rig, layout.special.lx + 0.45, layout.special.ly, layout.special.lz + 0.15);
                  partner.venuePlan = {
                    x: pSpot.x, y: pSpot.y, z: pSpot.z,
                    yaw: -Math.PI * 0.5,
                    pose: 'converse',
                    prop: null,
                    until: (game && game._lastElapsedSec ? game._lastElapsedSec : 0) + 16,
                  };
                  if (partner.summon) {
                    partner.summon.targetX = pSpot.x;
                    partner.summon.targetY = pSpot.y;
                    partner.summon.targetZ = pSpot.z;
                    partner.summon.pose = 'converse';
                    partner.summon.faceYaw = -Math.PI * 0.5;
                  }
                }
                gatherGuestsAround(toWorldCoords(rig, layout.special.lx, layout.special.ly, layout.special.lz + 1.45), { pose: 'cheer_clap', baseRadius: 2.15, duration: 12 });
                if (interactMgr && typeof interactMgr.runAction === 'function') {
                  const meSpot = toWorldCoords(rig, layout.special.lx - 0.45, layout.special.ly, layout.special.lz + 0.15);
                  interactMgr.runAction({
                    id: 'event_vows_pose',
                    label: 'Exchanging Royal Vows',
                    pose: 'converse',
                    statusText: 'Exchanging royal vows beneath the floral arch!',
                    anchor: { x: meSpot.x, y: meSpot.y, z: meSpot.z, yaw: Math.PI * 0.5, floorY: meSpot.y },
                    rates: { fun: 10, composure: 8 },
                  });
                }
                if (game.reputation) game.reputation.clout = Math.min(100, (game.reputation.clout || 50) + 12);
                if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 38, composure: 30 });
                onGoal('vows', 1);
                if (window.CrownAudio) window.CrownAudio.playSelect();
                toast('Royal Vows exchanged beneath the floral arch as guests cheered! (+12 Clout)');
              },
            },
          ],
        };
        rig.spotIds.push(archSpot.id);
        if (interactMgr && interactMgr.upsertDynamicSpot) interactMgr.upsertDynamicSpot(archSpot);
      }

      // 5B) Sleepover Corner (when Sleepover / Pajama Party)
      if (isSleepover) {
        const slBuilt = buildSleepoverStation();
        slBuilt.group.position.set(layout.special.lx, layout.special.ly, layout.special.lz);
        rootGroup.add(slBuilt.group);
        tagGroup(slBuilt.group, 'event_sleepover_corner', rig);
        rig.sleepRig = slBuilt;

        const slW0 = toWorldCoords(rig, layout.special.lx, layout.special.ly, layout.special.lz);
        const sleepSpot = {
          id: 'event_sleepover_corner',
          title: 'Cozy Sleepover Cushion Circle & Cocoa',
          x: slW0.x,
          y: slW0.y,
          z: slW0.z,
          radius: 3.2,
          isDynamicEventSpot: true,
          isBoatSpot: isYacht,
          getWorldPos: makeGetWorldPos(layout.special),
          actions: [
            {
              id: 'event_swap_pajamas',
              label: 'Swap Everyone Into Cozy Pajamas!',
              hint: 'You and all your sleepover friends slip into comfy pajamas & socks together!',
              instant: true,
              onInstant: function () {
                if (playerCtrl && typeof playerCtrl.setPajamasPreferred === 'function') {
                  playerCtrl.setPajamasPreferred(true);
                }
                const list = rig.invitedGuests.length ? rig.invitedGuests : actors.filter(function (a) { return a.isCompanion; });
                list.forEach(function (gAct) {
                  if (gAct && gAct.mesh && typeof gAct.mesh.setPajamas === 'function') {
                    gAct.pajamasPreferred = true;
                    gAct.swimwearPreferred = false;
                    gAct.mesh.setPajamas(true);
                  }
                });
                if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 18, fun: 16 });
                onGoal('pajamas', 1);
                if (window.CrownAudio) window.CrownAudio.playSelect();
                toast('Everyone slipped into cozy sleepover pajamas!');
              },
            },
            {
              id: 'event_pillow_fight',
              label: 'Start a Group Pillow Fight!',
              hint: 'Grab plush sleepover pillows and battle your friends across the cushion circle!',
              instant: true,
              onInstant: function () {
                const sw = toWorldCoords(rig, layout.special.lx, layout.special.ly, layout.special.lz);
                if (playerCtrl && typeof playerCtrl.setCarriedItem === 'function') {
                  playerCtrl.setCarriedItem({ prop: 'pillow', label: 'Plush Sleepover Pillow' });
                }
                gatherGuestsAround(sw, { pose: 'pillow_fight', prop: 'pillow', baseRadius: 1.65, duration: 12, forcePajamas: true });
                if (interactMgr && typeof interactMgr.runAction === 'function') {
                  const standS = toWorldCoords(rig, layout.special.lx, layout.special.ly, layout.special.lz + 0.65);
                  interactMgr.runAction({
                    id: 'event_pillow_fight_pose',
                    label: 'Group Pillow Fight!',
                    pose: 'pillow_fight',
                    statusText: 'Having an epic royal pillow fight with friends!',
                    anchor: { x: standS.x, y: standS.y, z: standS.z, yaw: Math.PI, floorY: standS.y },
                    rates: { fun: 12, energy: -1.2 },
                  });
                }
                if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 34, composure: 12 });
                onGoal('pillow_fight', 1);
                if (window.CrownAudio) window.CrownAudio.playSelect();
                toast('Pillows flying everywhere — epic Sleepover Pillow Fight!');
              },
            },
            {
              id: 'event_sleepover_cocoa',
              label: 'Share Warm Cocoa & Midnight Gossip',
              hint: 'Hold hot cocoa with marshmallows while hanging out in your pajama circle!',
              instant: true,
              onInstant: function () {
                const sw = toWorldCoords(rig, layout.special.lx, layout.special.ly, layout.special.lz);
                if (playerCtrl && typeof playerCtrl.setCarriedItem === 'function') {
                  playerCtrl.setCarriedItem({ prop: 'cocoaMug', label: 'Whipped Hot Cocoa' });
                }
                gatherGuestsAround(sw, { pose: 'drink_toast', prop: 'cocoaMug', baseRadius: 1.75, duration: 11, forcePajamas: true });
                if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hunger: 22, fun: 20, energy: 14 });
                onGoal('drink', 1);
                onGoal('mingle', 1);
                toast('Passing around mugs of hot cocoa & late-night stories!');
              },
            },
            {
              id: 'event_sleepover_nap',
              label: 'Group Sleepover Slumber',
              hint: 'Curl down on the plush floor cushions with everyone to recharge Energy (+Energy)',
              instant: true,
              onInstant: function () {
                const sw = toWorldCoords(rig, layout.special.lx, layout.special.ly, layout.special.lz);
                gatherGuestsAround(sw, { pose: 'nap', prop: null, baseRadius: 1.35, duration: 15, forcePajamas: true });
                if (interactMgr && typeof interactMgr.runAction === 'function') {
                  interactMgr.runAction({
                    id: 'event_sleepover_slumber_pose',
                    label: 'Sleepover Slumber',
                    pose: 'nap',
                    statusText: 'Napping cozily together at the sleepover...',
                    anchor: { x: sw.x, y: sw.y, z: sw.z, yaw: 0, rigOffsetY: 0.08, floorY: sw.y },
                    rates: { energy: 12, composure: 6, fun: 4 },
                  });
                }
                onGoal('mingle', 1);
                toast('Lights dimmed for cozy group slumber...');
              },
            },
          ],
        };
        rig.spotIds.push(sleepSpot.id);
        if (interactMgr && interactMgr.upsertDynamicSpot) interactMgr.upsertDynamicSpot(sleepSpot);
      }

      currentRig = rig;
      return rig;
    }

    function deliverGuestGift(guestActor) {
      if (!currentRig || !currentRig.giftRig) return null;
      const gLoot = GIFT_LOOT_TABLE[Math.floor(Math.random() * GIFT_LOOT_TABLE.length)];
      currentRig.giftQueue.push({
        from: (guestActor && guestActor.name) || 'Royal Guest',
        item: gLoot.item,
        crowns: gLoot.crowns,
        clout: gLoot.clout,
      });
      const visIdx = currentRig.giftRig.giftPileGroup.children.length;
      if (visIdx < 16) {
        currentRig.giftRig.addVisualGift(visIdx);
      }
      return gLoot;
    }

    function getStationTarget(stationKey) {
      if (!currentRig || !currentRig.stationLocalPositions) return null;
      const posSpec = currentRig.stationLocalPositions[stationKey];
      if (!posSpec) return null;
      return toWorldCoords(currentRig, posSpec.lx, posSpec.ly, posSpec.lz);
    }

    function triggerQuickGroupAction(kind) {
      if (!currentRig || !interactMgr) return;
      const spotId =
        kind === 'cake' ? 'event_cake_station' :
        kind === 'drink' ? 'event_drink_station' :
        kind === 'gift' ? 'event_gift_station' :
        (kind === 'dance' || kind === 'karaoke' || kind === 'spin_crown' || kind === 'selfie' || kind === 'music') ? 'event_dance_station' :
        kind === 'vows' ? 'event_wedding_arch' :
        (kind === 'pajamas' || kind === 'pillow_fight') ? 'event_sleepover_corner' :
        'event_drink_station';
      const target = interactMgr.getById ? interactMgr.getById(spotId) : null;
      if (!target || !Array.isArray(target.actions) || !target.actions.length) return;
      const needle = kind === 'music' ? 'cycle_music' : kind;
      const act = target.actions.find(function (a) { return a.id.indexOf(needle) !== -1; }) || target.actions[0];
      if (act) interactMgr.runAction(act);
    }

    function update(elapsedSec) {
      if (!currentRig) return;
      if (currentRig.cakeRig && currentRig.cakeRig.flames && currentRig.cakeRig.flames.length) {
        for (let i = 0; i < currentRig.cakeRig.flames.length; i++) {
          const fl = currentRig.cakeRig.flames[i];
          if (!fl) continue;
          const flick = 0.86 + Math.sin(elapsedSec * 14.0 + i * 1.7) * 0.18;
          fl.scale.set(0.95, flick, 0.95);
        }
      }
      if (currentRig.danceRig && currentRig.danceRig.ringMat) {
        currentRig.danceRig.ringMat.emissiveIntensity = 0.42 + Math.sin(elapsedSec * 6.5) * 0.25;
      }
      if (currentRig.danceRig && currentRig.danceRig.wooferMat) {
        currentRig.danceRig.wooferMat.emissiveIntensity = 0.5 + Math.max(0, Math.sin(elapsedSec * 9.0)) * 0.5;
      }
      if (currentRig.sleepRig && currentRig.sleepRig.lanternMat) {
        currentRig.sleepRig.lanternMat.emissiveIntensity = 0.8 + Math.sin(elapsedSec * 2.2) * 0.2;
      }
    }

    return {
      spawnEventVenue: spawnEventVenue,
      clearVenueProps: clearVenueProps,
      deliverGuestGift: deliverGuestGift,
      getStationTarget: getStationTarget,
      triggerQuickGroupAction: triggerQuickGroupAction,
      getActiveRig: function () { return currentRig; },
      update: update,
    };
  }

  window.CrownEvents = {
    EVENT_VENUES: EVENT_VENUES,
    EVENT_TYPES: EVENT_TYPES,
    getVenueById: getVenueById,
    getEventTypeById: getEventTypeById,
    createManager: createEventRigManager,
  };
})();
