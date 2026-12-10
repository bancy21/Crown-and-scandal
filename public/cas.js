(function () {
  'use strict';

  if (!window.CrownGame || !window.CrownScreens || !window.CrownBodies || !window.CrownLooks) {
    return;
  }

  const STORAGE_SAVE_KEY = 'crown_scandal_save_v1';

  const ROYAL_TRAITS = [
    { id: 'monarch', label: 'Monarch', desc: 'Reigning sovereign: assign court titles, set ruling style & command bows' },
    { id: 'poised', label: 'Ice Poise', desc: 'Composure drops slower under paparazzi pressure' },
    { id: 'schemer', label: 'Velvet Schemer', desc: 'Rumor & frame plots gain higher intrigue success' },
    { id: 'charmer', label: 'Salon Charmer', desc: 'Faster friendships & higher Queen Mother favour' },
    { id: 'rebel', label: 'Riviera Rebel', desc: 'Thrives on scandal & bold coastal escapes' },
    { id: 'patron', label: 'Arts Patron', desc: 'Bonus clout at galas, opera & royal balls' },
    { id: 'vigilant', label: 'Sharp-Eyed', desc: 'Easier to spot palace spies & bribed guards' },
    { id: 'cheerful', label: 'Cheerful', desc: 'Uplifts royal court & boosts Fun faster with friends' },
    { id: 'high-maintenance', label: 'High-Maintenance', desc: 'Craves pampering, spa facials & mirror admiration' },
    { id: 'romantic', label: 'Romantic', desc: 'Faster Romance affinity & dreamy daydream bonuses' },
    { id: 'overbearing', label: 'Overbearing', desc: 'Stronger Iron-Fisted authority in royal decrees' },
    { id: 'creative', label: 'Creative', desc: 'Higher painting, sewing couture & music quality' },
    { id: 'self-assured', label: 'Self-Assured', desc: 'Bonus confidence during speeches & public court' },
  ];

  const RULE_STYLES = [
    { id: 'benevolent', label: 'Benevolent Beloved Monarch' },
    { id: 'iron-fisted', label: 'Feared Iron-Fisted Ruler' },
  ];

  const VOICE_TONES = [
    { id: 'velvet', label: 'Velvet Alto' },
    { id: 'aristocrat', label: 'Crisp Soprano' },
    { id: 'warm', label: 'Warm Riviera' },
  ];

  if (!document.getElementById('crown-cas-styles')) {
    const style = document.createElement('style');
    style.id = 'crown-cas-styles';
    style.textContent = `
      .cas-shell {
        width: 100%;
        max-width: 1060px;
        height: calc(100vh - 82px);
        max-height: none;
      }

      .cas-shell .screen-panel-head {
        padding: 8px 12px;
      }

      .cas-shell .screen-panel-title {
        font-size: 20px;
      }

      .cas-body {
        padding: 0;
        gap: 0;
        flex: 1;
        min-height: 0;
        display: grid;
        grid-template-columns: 45% 55%;
        overflow: hidden;
      }

      @media (min-width: 720px) {
        .cas-body {
          grid-template-columns: 48% 52%;
        }
      }

      /* LEFT SIDE: Full-Height Sims 4 CAS Character Studio */
      .cas-stage {
        position: relative;
        width: 100%;
        height: 100%;
        min-height: 0;
        background: #d8c2aa;
        border-right: 1px solid var(--border-hairline);
        overflow: hidden;
      }

      .cas-canvas {
        width: 100%;
        height: 100%;
        display: block;
      }

      .cas-top-pill {
        position: absolute;
        top: 8px;
        left: 8px;
        right: 8px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 4px;
        pointer-events: none;
      }

      .cas-name-badge {
        pointer-events: auto;
        padding: 5px 9px;
        border-radius: 10px;
        background: rgba(36, 25, 32, 0.74);
        border: 1px solid rgba(212, 175, 85, 0.35);
        color: #fff8ee;
        font-size: 11px;
        font-weight: 600;
        max-width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        cursor: pointer;
      }

      /* Floating vertical tool rail on right edge of character stage (Sims 4 style) */
      .cas-rail {
        position: absolute;
        top: 44px;
        right: 6px;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }

      .cas-mini-btn {
        min-height: 32px;
        padding: 4px 8px;
        border-radius: 10px;
        border: 1px solid var(--border-hairline);
        background: rgba(255, 250, 246, 0.9);
        color: var(--ink-primary);
        font-family: var(--font-sans);
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 2px 8px rgba(30, 18, 22, 0.14);
      }

      .cas-mini-btn.active {
        background: var(--gold);
        border-color: #9f7328;
        color: #fffdf9;
      }

      /* Bottom-Left Household Portrait Strip */
      .cas-hh-bar {
        position: absolute;
        left: 6px;
        right: 6px;
        bottom: 6px;
        display: flex;
        align-items: center;
        gap: 5px;
        padding: 5px;
        border-radius: 14px;
        background: rgba(32, 22, 28, 0.72);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        border: 1px solid rgba(212, 175, 85, 0.35);
      }

      .cas-hh-scroll {
        display: flex;
        align-items: center;
        gap: 5px;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        flex: 1;
        min-width: 0;
      }

      .cas-hh-scroll::-webkit-scrollbar {
        display: none;
      }

      .cas-hh-slot {
        position: relative;
        width: 38px;
        height: 42px;
        border-radius: 9px;
        border: 2px solid rgba(255, 248, 236, 0.3);
        background: #efe1cf;
        padding: 0;
        overflow: hidden;
        cursor: pointer;
        flex-shrink: 0;
      }

      .cas-hh-slot.active {
        border-color: #f3cd69;
        box-shadow: 0 0 0 2px rgba(243, 205, 105, 0.35);
      }

      .cas-hh-slot canvas {
        width: 100%;
        height: 100%;
        display: block;
      }

      .cas-hh-add,
      .cas-hh-arrow {
        width: 28px;
        height: 36px;
        border-radius: 8px;
        border: 1px solid rgba(212, 175, 85, 0.45);
        background: rgba(255, 250, 244, 0.9);
        color: var(--ink-primary);
        font-size: 14px;
        font-weight: 700;
        cursor: pointer;
        flex-shrink: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0;
      }

      /* RIGHT SIDE: Category Drawer & Multi-Column Catalog */
      .cas-drawer {
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
        background: rgba(255, 251, 247, 0.9);
      }

      .cas-tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        padding: 8px 8px 6px;
        border-bottom: 1px solid rgba(184, 137, 56, 0.22);
        background: rgba(250, 242, 234, 0.85);
        flex-shrink: 0;
      }

      .cas-tab {
        min-height: 32px;
        padding: 4px 8px;
        border-radius: 9px;
        border: 1px solid var(--border-hairline);
        background: rgba(255, 255, 255, 0.85);
        color: var(--ink-primary);
        font-family: var(--font-sans);
        font-size: 11px;
        font-weight: 600;
        white-space: nowrap;
        cursor: pointer;
      }

      .cas-tab.active {
        background: var(--gold);
        border-color: #9f7328;
        color: #fffdf9;
      }

      .cas-pane {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        -webkit-overflow-scrolling: touch;
        padding: 10px 8px 14px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .cas-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 6px;
      }

      @media (min-width: 720px) {
        .cas-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
      }

      .cas-grid-3 {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 6px;
      }

      .cas-choice {
        min-height: 40px;
        padding: 6px 8px;
        border-radius: 10px;
        border: 1px solid var(--border-hairline);
        background: rgba(255, 255, 255, 0.85);
        color: var(--ink-primary);
        font-family: var(--font-sans);
        font-size: 11px;
        font-weight: 600;
        text-align: left;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 2px;
      }

      .cas-choice.active {
        background: #fff6e4;
        border-color: var(--gold);
        box-shadow: 0 2px 8px rgba(184, 137, 56, 0.18);
      }

      .cas-choice-sub {
        font-size: 10px;
        font-weight: 400;
        line-height: 1.25;
        color: var(--ink-muted);
      }

      .cas-swatch-grid {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
      }

      .cas-swatch {
        min-height: 34px;
        padding: 4px 8px;
        border-radius: 10px;
        border: 1px solid var(--border-hairline);
        background: rgba(255, 255, 255, 0.85);
        color: var(--ink-primary);
        font-family: var(--font-sans);
        font-size: 11px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        cursor: pointer;
      }

      .cas-swatch.active {
        border-color: var(--gold);
        background: #fff6e4;
      }

      .cas-dot {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        border: 1px solid rgba(0, 0, 0, 0.18);
        flex-shrink: 0;
      }

      .cas-slider-row {
        display: flex;
        flex-direction: column;
        gap: 3px;
        padding: 6px 8px;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.72);
        border: 1px solid rgba(184, 137, 56, 0.22);
      }

      .cas-slider-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 11px;
        font-weight: 600;
        color: var(--ink-primary);
        font-variant-numeric: tabular-nums;
      }

      .cas-range {
        width: 100%;
        height: 24px;
        accent-color: var(--gold);
        cursor: pointer;
      }

      .cas-color-row {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 6px;
      }

      .cas-color-box {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 6px;
        border-radius: 10px;
        border: 1px solid var(--border-hairline);
        background: rgba(255, 255, 255, 0.8);
        font-size: 10px;
        font-weight: 600;
        color: var(--ink-primary);
      }

      .cas-color-input {
        width: 100%;
        height: 28px;
        border: none;
        border-radius: 6px;
        background: transparent;
        padding: 0;
        cursor: pointer;
      }

      .cas-foot-row {
        display: flex;
        gap: 8px;
        width: 100%;
      }

      .cas-foot-back {
        width: auto;
        min-width: 80px;
        flex-shrink: 0;
      }
    `;
    document.head.appendChild(style);
  }

  function createDefaultPrincess(existing) {
    const B = window.CrownBodies;
    const L = window.CrownLooks;
    const W = window.CrownWardrobe;
    const A = window.CrownAccessories;
    const base = existing || {};
    const houseName = (window.CrownGame.household && window.CrownGame.household.houseName) || 'Valois';

    return {
      firstName: base.firstName || 'Camille',
      title: base.title || 'Crown Princess',
      fullName: (base.firstName || 'Camille') + ' of ' + houseName,
      voice: base.voice || 'velvet',
      ruleStyle: base.ruleStyle || 'benevolent',
      traits: Array.isArray(base.traits) && base.traits.length ? base.traits.slice(0, 3) : ['monarch', 'poised', 'charmer'],
      body: B.clampBody(base.body || B.createDefaultBody('hourglass')),
      look: L.clampLook(base.look || L.createDefaultLook()),
      wardrobe: W ? W.clampWardrobe(base.wardrobe || W.createDefaultWardrobe()) : base.wardrobe || null,
      accessories: A ? A.clampAccessories(base.accessories || A.createDefaultAccessories()) : base.accessories || null,
    };
  }

  function buildCharacterRoster(existingPrincess) {
    const B = window.CrownBodies;
    const L = window.CrownLooks;
    const W = window.CrownWardrobe;
    const A = window.CrownAccessories;

    const presets = [
      {
        firstName: 'Sienna',
        title: 'Lady',
        voice: 'velvet',
        traits: ['poised', 'charmer'],
        body: B.createDefaultBody('hourglass'),
        look: L.clampLook({
          gender: 'female',
          skinToneId: 'warm-olive',
          eyeColorId: 'espresso',
          eyeColorHex: '#43291d',
          pupilShape: 'round',
          browStyle: 'feathered',
          hairStyle: 'boho-half-tendrils',
          hairPresetId: 'espresso-dark',
          hairRootHex: '#241714',
          hairTipHex: '#3d2822',
          hairHighlightHex: '#6b4d42',
          eyeshadow: 'bronze-smoke',
          eyeliner: 'classic-wing',
          lipstick: 'chocolate-nude',
        }),
        wardrobe: W ? W.clampWardrobe({ outfitId: 'boho-ivory-maxi', themeId: 'ivory-gold' }) : null,
        accessories: A ? A.clampAccessories({ crown: 'none', earrings: 'gold-drops', necklace: 'none', bracelets: 'gold-bangles', shoes: 'riviera-sandals' }) : null,
      },
      {
        firstName: 'Chloe',
        title: 'Duchess',
        voice: 'warm',
        traits: ['patron', 'charmer'],
        body: B.createDefaultBody('rectangle'),
        look: L.clampLook({
          gender: 'female',
          skinToneId: 'alabaster',
          eyeColorId: 'sapphire',
          eyeColorHex: '#3b6ca8',
          pupilShape: 'round',
          browStyle: 'soft-straight',
          hairStyle: 'sleek-tucked-bob',
          hairPresetId: 'golden-blonde',
          hairRootHex: '#9c7838',
          hairTipHex: '#e3bd72',
          hairHighlightHex: '#fff0be',
          eyeshadow: 'champagne',
          eyeliner: 'classic-wing',
          lipstick: 'bare-rose',
        }),
        wardrobe: W ? W.clampWardrobe({ outfitId: 'shearling-flare-jeans', themeId: 'pastel-rose-denim' }) : null,
        accessories: A ? A.clampAccessories({ crown: 'none', earrings: 'pearl-studs', necklace: 'none', bracelets: 'none', shoes: 'ivory-slippers' }) : null,
      },
      {
        firstName: 'Freya',
        title: 'Countess',
        voice: 'warm',
        traits: ['charmer', 'rebel'],
        body: B.createDefaultBody('petite'),
        look: L.clampLook({
          gender: 'female',
          skinToneId: 'peach-ivory',
          eyeColorId: 'hazel',
          eyeColorHex: '#866e3a',
          pupilShape: 'round',
          blush: 'peach-glow',
          blushIntensity: 0.62,
          browStyle: 'arched',
          hairStyle: 'twin-buns-curled',
          hairPresetId: 'ginger-copper',
          hairRootHex: '#7c2e16',
          hairTipHex: '#c4572c',
          hairHighlightHex: '#eb8f5e',
          eyeshadow: 'rose-gold',
          eyeliner: 'classic-wing',
          lipstick: 'petal-pink',
        }),
        wardrobe: W ? W.clampWardrobe({ outfitId: 'argyle-mini-bolero', themeId: 'periwinkle-argyle' }) : null,
        accessories: A ? A.clampAccessories({ crown: 'none', earrings: 'gold-hoops', necklace: 'none', bracelets: 'none', shoes: 'white-lace-boots' }) : null,
      },
      {
        firstName: 'Raven',
        title: 'Lady',
        voice: 'velvet',
        traits: ['rebel', 'schemer'],
        body: B.createDefaultBody('hourglass'),
        look: L.clampLook({
          gender: 'female',
          skinToneId: 'porcelain',
          eyeColorId: 'slate',
          eyeColorHex: '#637687',
          pupilShape: 'feline-slit',
          eyeDepth: 0.72,
          browStyle: 'sleek',
          hairStyle: 'messy-high-halfbun',
          hairPresetId: 'raven-noir',
          hairRootHex: '#19151c',
          hairTipHex: '#2f2836',
          hairHighlightHex: '#5d536b',
          eyeshadow: 'midnight',
          eyeliner: 'editorial-flick',
          lipstick: 'plum-noir',
        }),
        wardrobe: W ? W.clampWardrobe({ outfitId: 'grunge-stripe-shorts', themeId: 'grunge-charcoal' }) : null,
        accessories: A ? A.clampAccessories({ crown: 'none', earrings: 'diamond-hoops', necklace: 'black-choker', bracelets: 'none', shoes: 'thigh-boots' }) : null,
      },
      {
        firstName: 'Zara',
        title: 'Princess',
        voice: 'aristocrat',
        traits: ['poised', 'vigilant'],
        body: B.createDefaultBody('pear'),
        look: L.clampLook({
          gender: 'female',
          skinToneId: 'espresso',
          eyeColorId: 'espresso',
          eyeColorHex: '#43291d',
          pupilShape: 'almond-soft',
          browStyle: 'high-regal',
          hairStyle: 'glossy-spiral-curls',
          hairPresetId: 'raven-noir',
          hairRootHex: '#151218',
          hairTipHex: '#2a2430',
          hairHighlightHex: '#655c72',
          eyeshadow: 'plum-velvet',
          eyeliner: 'editorial-flick',
          lipstick: 'chocolate-nude',
        }),
        wardrobe: W ? W.clampWardrobe({ outfitId: 'midnight-butterfly-flares', themeId: 'noir-satin' }) : null,
        accessories: A ? A.clampAccessories({ crown: 'none', earrings: 'diamond-hoops', necklace: 'pearl-choker', bracelets: 'layered-pearl-cuffs', shoes: 'strappy-heels' }) : null,
      },
      {
        firstName: 'Maya',
        title: 'Archduchess',
        voice: 'velvet',
        traits: ['patron', 'poised'],
        body: B.createDefaultBody('hourglass'),
        look: L.clampLook({
          gender: 'female',
          skinToneId: 'caramel',
          eyeColorId: 'amber',
          eyeColorHex: '#a86426',
          pupilShape: 'round',
          browStyle: 'arched',
          hairStyle: 'regal-waves',
          hairPresetId: 'chestnut',
          hairRootHex: '#3f2418',
          hairTipHex: '#6e422b',
          hairHighlightHex: '#a36f4e',
          eyeshadow: 'champagne',
          eyeliner: 'classic-wing',
          lipstick: 'mocha-satin',
        }),
        wardrobe: W ? W.clampWardrobe({ outfitId: 'cobalt-floral-sundress', themeId: 'cobalt-ivory' }) : null,
        accessories: A ? A.clampAccessories({ crown: 'none', earrings: 'pearl-studs', necklace: 'layered-pearls', bracelets: 'cobalt-silver-cuffs', shoes: 'ivory-slippers' }) : null,
      },
      {
        firstName: 'Piper',
        title: 'Lady',
        voice: 'warm',
        traits: ['charmer', 'patron'],
        body: B.createDefaultBody('spoon'),
        look: L.clampLook({
          gender: 'female',
          skinToneId: 'alabaster',
          eyeColorId: 'emerald',
          eyeColorHex: '#347a5e',
          pupilShape: 'dilated',
          blush: 'peach-glow',
          browStyle: 'feathered',
          hairStyle: 'honey-curtain-shag',
          hairPresetId: 'golden-blonde',
          hairRootHex: '#9c7838',
          hairTipHex: '#e3bd72',
          hairHighlightHex: '#fff0be',
          eyeshadow: 'rose-gold',
          eyeliner: 'classic-wing',
          lipstick: 'bare-rose',
        }),
        wardrobe: W ? W.clampWardrobe({ outfitId: 'plaid-tiecrop-widejeans', themeId: 'plaid-denim' }) : null,
        accessories: A ? A.clampAccessories({ crown: 'none', earrings: 'gold-hoops', necklace: 'gold-charm-pendant', bracelets: 'none', shoes: 'chunky-sneakers' }) : null,
      },
      {
        firstName: 'Mateo',
        title: 'Duke',
        voice: 'aristocrat',
        traits: ['poised', 'vigilant'],
        body: B.createDefaultBody('tailored-masc'),
        look: L.clampLook({
          gender: 'male',
          skinToneId: 'warm-olive',
          eyeColorId: 'espresso',
          eyeColorHex: '#43291d',
          pupilShape: 'round',
          browStyle: 'feathered',
          jawShape: 'sculpted-square',
          facialHair: 'goatee-stache',
          hairStyle: 'male-curl-fringe',
          hairPresetId: 'espresso-dark',
          hairRootHex: '#241714',
          hairTipHex: '#3d2822',
          hairHighlightHex: '#6b4d42',
          eyeshadow: 'none',
          eyeliner: 'none',
          lipstick: 'natural',
          highlighter: 'none',
        }),
        wardrobe: W ? W.clampWardrobe({ outfitId: 'chore-jacket-widejeans', themeId: 'espresso-slate' }) : null,
        accessories: A ? A.clampAccessories({ crown: 'none', earrings: 'none', necklace: 'none', bracelets: 'none', shoes: 'chunky-sneakers' }) : null,
      },
      {
        firstName: 'Lottie',
        title: 'Little Princess',
        voice: 'warm',
        traits: ['charmer', 'patron'],
        body: B.clampBody({
          bodyType: 'rectangle',
          ageLook: 'child',
          sliders: {
            height: 0.96,
            legLength: 0.96,
            shoulders: 0.94,
            bust: 0.84,
            waist: 0.98,
            highHip: 0.95,
            hips: 0.94,
            thighs: 0.92,
            arms: 0.92,
          },
        }),
        look: L.clampLook({
          gender: 'female',
          skinToneId: 'peach-ivory',
          eyeColorId: 'emerald',
          eyeColorHex: '#347a5e',
          pupilShape: 'dilated',
          blush: 'peach-glow',
          blushIntensity: 0.56,
          browStyle: 'soft-straight',
          jawShape: 'oval-soft',
          hairStyle: 'braided-pigtails',
          hairPresetId: 'honey-caramel',
          hairRootHex: '#6c482c',
          hairTipHex: '#cfa069',
          hairHighlightHex: '#f2cb97',
          eyeshadow: 'none',
          eyeliner: 'none',
          lipstick: 'natural',
          highlighter: 'none',
          faceSliders: {
            eyeSize: 1.12,
            eyeSpacing: 1.02,
            noseLength: 0.9,
            lipFullness: 1.0,
            jawWidth: 0.96,
            cheekbones: 1.02,
          },
        }),
        wardrobe: W ? W.clampWardrobe({ outfitId: 'daisy-denim-kid', themeId: 'pastel-daisy' }) : null,
        accessories: A ? A.clampAccessories({ crown: 'pink-newsboy', earrings: 'none', necklace: 'none', bracelets: 'none', shoes: 'polka-socks' }) : null,
      },
    ];

    const roster = presets.map(function (p) {
      return createDefaultPrincess(p);
    });

    if (existingPrincess && existingPrincess.firstName) {
      const idx = roster.findIndex(function (r) {
        return r.firstName === existingPrincess.firstName;
      });
      if (idx !== -1) {
        roster[idx] = createDefaultPrincess(existingPrincess);
      } else {
        roster.unshift(createDefaultPrincess(existingPrincess));
      }
    }
    return roster;
  }

  function persistPrincess(princess, roster) {
    try {
      const g = window.CrownGame;
      const houseName = (g.household && g.household.houseName) || 'Valois';
      princess.fullName = princess.firstName + ' of ' + houseName;
      g.princess = princess;
      if (Array.isArray(roster)) {
        g.roster = roster;
      }
      g.saveExists = true;

      if (g.dynasty && Array.isArray(g.dynasty.members)) {
        const heir = g.dynasty.members.find(function (m) {
          return m.id === 'player-heir';
        });
        if (heir) {
          heir.name = princess.title + ' ' + princess.firstName + ' of ' + houseName;
        }
      }

      if (window.CrownSave && typeof window.CrownSave.save === 'function') {
        window.CrownSave.save(true);
      } else {
        const payload = {
          version: g.version,
          household: g.household,
          princess: g.princess,
          roster: g.roster || [],
          needs: g.needs,
          money: g.money,
          reputation: g.reputation,
          dynasty: g.dynasty,
          structures: g.structures,
        };
        localStorage.setItem(STORAGE_SAVE_KEY, JSON.stringify(payload));
      }
    } catch (_) {}
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  /**
   * Renders a crisp miniature portrait thumbnail for the Sims 4–style bottom-left Household Bar.
   */
  function renderPortraitThumb(canvas, character) {
    const B = window.CrownBodies;
    const L = window.CrownLooks;
    if (!canvas || !character) return;
    const w = 76;
    const h = 84;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, w, h);

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#efe1cf');
    bg.addColorStop(1, '#c9b198');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const unitScale = h * 1.95;
    const probeRig = B.computeRig(character.body, w * 0.5, 0, unitScale);
    const baseY = h * 0.44 - probeRig.joints.headCenter.y;
    const rig = B.computeRig(character.body, w * 0.5, baseY, unitScale);
    const skinPalette = L.getSkinPalette(character.look);

    L.drawHairBack(ctx, rig, character.look);
    B.drawBaseBody(ctx, rig, skinPalette);
    if (window.CrownWardrobe && typeof window.CrownWardrobe.drawOutfit === 'function') {
      window.CrownWardrobe.drawOutfit(ctx, rig, character.wardrobe, character.look);
    }
    L.drawHeadAndFace(ctx, rig, character.look, { blink: false });
    L.drawHairFront(ctx, rig, character.look);
    if (window.CrownAccessories && typeof window.CrownAccessories.drawAccessories === 'function') {
      window.CrownAccessories.drawAccessories(ctx, rig, character.accessories);
    }
  }

  window.CrownScreens.creator = {
    render: function (_opts, createFrame) {
      const g = window.CrownGame;
      const B = window.CrownBodies;
      const L = window.CrownLooks;

      const roster =
        Array.isArray(g.roster) && g.roster.length
          ? g.roster.map(function (item) {
              return createDefaultPrincess(item);
            })
          : buildCharacterRoster(g.princess);

      let charIndex = 0;
      if (g.princess && g.princess.firstName) {
        const found = roster.findIndex(function (r) {
          return r.firstName === g.princess.firstName;
        });
        if (found !== -1) charIndex = found;
      }

      let draft = roster[charIndex];
      let activeTab = 'body';
      let hairCategory = 'all';
      let zoomMode = 'full'; // Default to Full Body standing beside the drawer like Sims 4 CAS!
      let bodyEvalUndergarments = false;

      const frame = createFrame('creator', null);
      frame.panel.classList.add('cas-shell');
      frame.body.classList.add('cas-body');

      // -----------------------------------------------------------
      // LEFT COLUMN: Full-Height Sims 4 Character Studio
      // -----------------------------------------------------------
      const stage = document.createElement('div');
      stage.className = 'cas-stage';

      const canvas = document.createElement('canvas');
      canvas.className = 'cas-canvas';
      stage.appendChild(canvas);

      const topPill = document.createElement('div');
      topPill.className = 'cas-top-pill';

      const nameBadge = document.createElement('button');
      nameBadge.type = 'button';
      nameBadge.className = 'cas-name-badge';
      topPill.appendChild(nameBadge);

      const loadPresetsBtn = document.createElement('button');
      loadPresetsBtn.type = 'button';
      loadPresetsBtn.className = 'cas-name-badge';
      loadPresetsBtn.textContent = '9 Looks';
      loadPresetsBtn.title = 'Load the 9 curated royal, street & child looks into this household';
      topPill.appendChild(loadPresetsBtn);
      stage.appendChild(topPill);

      // Floating vertical tool rail on right edge of stage
      const rail = document.createElement('div');
      rail.className = 'cas-rail';

      const btnZoomFull = document.createElement('button');
      btnZoomFull.type = 'button';
      btnZoomFull.className = 'cas-mini-btn active';
      btnZoomFull.textContent = 'Full';

      const btnZoomPortrait = document.createElement('button');
      btnZoomPortrait.type = 'button';
      btnZoomPortrait.className = 'cas-mini-btn';
      btnZoomPortrait.textContent = 'Bust';

      const btnZoomFace = document.createElement('button');
      btnZoomFace.type = 'button';
      btnZoomFace.className = 'cas-mini-btn';
      btnZoomFace.textContent = 'Face';

      const btnEvalBody = document.createElement('button');
      btnEvalBody.type = 'button';
      btnEvalBody.className = 'cas-mini-btn';
      btnEvalBody.textContent = 'Bra';
      btnEvalBody.title = 'Toggle Bra & Panties to inspect body shape';

      const btnRand = document.createElement('button');
      btnRand.type = 'button';
      btnRand.className = 'cas-mini-btn';
      btnRand.textContent = 'Rand';

      rail.appendChild(btnZoomFull);
      rail.appendChild(btnZoomPortrait);
      rail.appendChild(btnZoomFace);
      rail.appendChild(btnEvalBody);
      rail.appendChild(btnRand);
      stage.appendChild(rail);

      // Bottom-Left Household Portrait Strip (see every character in your household!)
      const hhBar = document.createElement('div');
      hhBar.className = 'cas-hh-bar';

      const btnPrevChar = document.createElement('button');
      btnPrevChar.type = 'button';
      btnPrevChar.className = 'cas-hh-arrow';
      btnPrevChar.innerHTML = '&#8249;';
      btnPrevChar.setAttribute('aria-label', 'Previous household character');

      const hhScroll = document.createElement('div');
      hhScroll.className = 'cas-hh-scroll';

      const btnNextChar = document.createElement('button');
      btnNextChar.type = 'button';
      btnNextChar.className = 'cas-hh-arrow';
      btnNextChar.innerHTML = '&#8250;';
      btnNextChar.setAttribute('aria-label', 'Next household character');

      const btnAddChar = document.createElement('button');
      btnAddChar.type = 'button';
      btnAddChar.className = 'cas-hh-add';
      btnAddChar.textContent = '+';
      btnAddChar.title = 'Add another royal character to household';

      hhBar.appendChild(btnPrevChar);
      hhBar.appendChild(hhScroll);
      hhBar.appendChild(btnNextChar);
      hhBar.appendChild(btnAddChar);
      stage.appendChild(hhBar);

      // -----------------------------------------------------------
      // RIGHT COLUMN: Single-Side Multi-Column Catalog & Sliders
      // -----------------------------------------------------------
      const drawer = document.createElement('div');
      drawer.className = 'cas-drawer';

      const tabs = [
        { id: 'body', label: 'Body' },
        { id: 'face', label: 'Face' },
        { id: 'eyes', label: 'Eyes' },
        { id: 'hair', label: 'Hair' },
        { id: 'skin', label: 'Skin' },
        { id: 'wardrobe', label: 'Clothes' },
        { id: 'accessories', label: 'Jewels' },
        { id: 'identity', label: 'Info' },
      ];

      const tabRow = document.createElement('div');
      tabRow.className = 'cas-tabs';
      const paneHost = document.createElement('div');
      paneHost.className = 'cas-pane';

      drawer.appendChild(tabRow);
      drawer.appendChild(paneHost);

      frame.body.appendChild(stage);
      frame.body.appendChild(drawer);

      function syncTopBadge() {
        const houseName = (g.household && g.household.houseName) || 'Valois';
        nameBadge.textContent = draft.firstName + ' ' + houseName + ' · ' + (charIndex + 1) + '/' + roster.length;
      }

      function renderHouseholdStrip() {
        hhScroll.innerHTML = '';
        roster.forEach(function (member, idx) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'cas-hh-slot' + (idx === charIndex ? ' active' : '');
          btn.title = member.title + ' ' + member.firstName;
          const thumb = document.createElement('canvas');
          renderPortraitThumb(thumb, member);
          btn.appendChild(thumb);
          btn.addEventListener('click', function () {
            if (idx === charIndex) return;
            roster[charIndex] = draft;
            charIndex = idx;
            draft = roster[charIndex];
            syncTopBadge();
            renderHouseholdStrip();
            renderPane();
          });
          hhScroll.appendChild(btn);
        });
      }

      let thumbRefreshTimer = 0;
      function scheduleThumbRefresh() {
        if (thumbRefreshTimer) clearTimeout(thumbRefreshTimer);
        thumbRefreshTimer = setTimeout(function () {
          const activeSlot = hhScroll.children[charIndex];
          const thumbCanvas = activeSlot && activeSlot.querySelector('canvas');
          if (thumbCanvas) renderPortraitThumb(thumbCanvas, draft);
        }, 90);
      }

      function switchCharacter(delta) {
        roster[charIndex] = draft;
        charIndex = (charIndex + delta + roster.length) % roster.length;
        draft = roster[charIndex];
        syncTopBadge();
        renderHouseholdStrip();
        renderPane();
      }

      btnPrevChar.addEventListener('click', function () {
        switchCharacter(-1);
      });

      btnNextChar.addEventListener('click', function () {
        switchCharacter(1);
      });

      btnAddChar.addEventListener('click', function () {
        if (roster.length >= 8) {
          g.toast('Household supports up to 8 members.');
          return;
        }
        roster[charIndex] = draft;
        const royalNames = ['Clarisse', 'Seraphina', 'Beatrix', 'Isolde', 'Aurelia', 'Helena', 'Juliette'];
        const chosenName = royalNames[roster.length % royalNames.length];
        const randomBody = pickRandom(B.BODY_TYPES);
        const skin = pickRandom(L.SKIN_TONES);
        const hairCol = pickRandom(L.HAIR_COLOR_PRESETS);
        const eyeCol = pickRandom(L.EYE_COLORS);

        const newMember = createDefaultPrincess({
          firstName: chosenName,
          title: 'Princess',
          body: B.createDefaultBody(randomBody.id),
          look: L.clampLook({
            skinToneId: skin.id,
            undertone: skin.undertone,
            eyeColorId: eyeCol.id,
            eyeColorHex: eyeCol.hex,
            pupilShape: pickRandom(L.PUPIL_SHAPES).id,
            hairStyle: pickRandom(L.HAIR_STYLES).id,
            hairPresetId: hairCol.id,
            hairRootHex: hairCol.root,
            hairTipHex: hairCol.tip,
            hairHighlightHex: hairCol.highlight,
          }),
        });
        roster.push(newMember);
        charIndex = roster.length - 1;
        draft = roster[charIndex];
        syncTopBadge();
        renderHouseholdStrip();
        renderPane();
        g.toast(chosenName + ' added to household!');
      });

      nameBadge.addEventListener('click', function () {
        activeTab = 'identity';
        syncTabActive();
        renderPane();
      });

      loadPresetsBtn.addEventListener('click', function () {
        const freshRoster = buildCharacterRoster(null);
        roster.length = 0;
        freshRoster.forEach(function (item) {
          roster.push(item);
        });
        charIndex = 0;
        draft = roster[0];
        zoomMode = 'full';
        syncTopBadge();
        syncZoomButtons();
        renderHouseholdStrip();
        renderPane();
        g.toast('Loaded all 9 curated looks (Sienna through Lottie)!');
      });

      function syncZoomButtons() {
        btnZoomFull.classList.toggle('active', zoomMode === 'full');
        btnZoomPortrait.classList.toggle('active', zoomMode === 'portrait');
        btnZoomFace.classList.toggle('active', zoomMode === 'face');
        btnEvalBody.classList.toggle('active', bodyEvalUndergarments);
      }

      btnZoomFull.addEventListener('click', function () {
        zoomMode = 'full';
        syncZoomButtons();
      });

      btnZoomPortrait.addEventListener('click', function () {
        zoomMode = 'portrait';
        syncZoomButtons();
      });

      btnZoomFace.addEventListener('click', function () {
        zoomMode = 'face';
        syncZoomButtons();
      });

      btnEvalBody.addEventListener('click', function () {
        bodyEvalUndergarments = !bodyEvalUndergarments;
        syncZoomButtons();
        if (activeTab === 'body') renderPane();
      });

      btnRand.addEventListener('click', function () {
        const presetBody = pickRandom(B.BODY_TYPES);
        draft.body = B.createDefaultBody(presetBody.id);
        draft.body.ageLook = pickRandom(B.AGE_LOOKS).id;

        const skin = pickRandom(L.SKIN_TONES);
        const hairCol = pickRandom(L.HAIR_COLOR_PRESETS);
        const eyeCol = pickRandom(L.EYE_COLORS);

        draft.look = L.clampLook({
          skinToneId: skin.id,
          undertone: skin.undertone,
          bodyGlow: L.BODY_GLOW_STYLES ? (Math.random() < 0.6 ? 'soft-lotion' : pickRandom(L.BODY_GLOW_STYLES).id) : 'none',
          bodyFreckles: L.BODY_FRECKLE_STYLES && Math.random() < 0.18 ? pickRandom(L.BODY_FRECKLE_STYLES).id : 'none',
          bodyScar: L.BODY_SCAR_STYLES && Math.random() < 0.10 ? pickRandom(L.BODY_SCAR_STYLES).id : 'none',
          bodyVitiligo: L.BODY_VITILIGO_STYLES && Math.random() < 0.08 ? pickRandom(L.BODY_VITILIGO_STYLES).id : 'none',
          freckles: Math.random() < 0.25 ? pickRandom(L.FRECKLE_STYLES).id : 'none',
          mole: Math.random() < 0.2 ? pickRandom(L.MOLE_STYLES).id : 'none',
          blush: 'soft-rose',
          blushIntensity: 0.46,
          scar: 'none',
          skinDetail: L.SKIN_DETAILS ? (Math.random() < 0.35 ? pickRandom(L.SKIN_DETAILS).id : 'smooth') : 'smooth',
          tattoo: L.TATTOOS ? (Math.random() < 0.18 ? pickRandom(L.TATTOOS).id : 'none') : 'none',
          earShape: L.EAR_SHAPES ? pickRandom(L.EAR_SHAPES).id : 'classic',
          teethStyle: L.TEETH_STYLES ? (Math.random() < 0.15 ? pickRandom(L.TEETH_STYLES).id : 'classic') : 'classic',
          lashStyle: L.LASH_STYLES ? pickRandom(L.LASH_STYLES).id : 'wispy-mink',
          mascaraLevel: L.MASCARA_LEVELS ? pickRandom(L.MASCARA_LEVELS).id : 'lush',
          walkStyle: L.WALK_STYLES ? pickRandom(L.WALK_STYLES).id : 'classic',
          eyeShape: pickRandom(L.EYE_SHAPES).id,
          eyeColorId: eyeCol.id,
          eyeColorHex: eyeCol.hex,
          pupilShape: pickRandom(L.PUPIL_SHAPES).id,
          eyeDepth: Number((0.2 + Math.random() * 0.72).toFixed(2)),
          browStyle: pickRandom(L.BROW_STYLES).id,
          browColorHex: hairCol.root,
          noseShape: pickRandom(L.NOSE_SHAPES).id,
          lipShape: pickRandom(L.LIP_SHAPES).id,
          lipFinish: L.LIP_FINISHES ? pickRandom(L.LIP_FINISHES).id : 'gloss',
          jawShape: pickRandom(L.JAW_SHAPES).id,
          contourStyle: L.CONTOUR_STYLES ? pickRandom(L.CONTOUR_STYLES).id : 'soft-sculpt',
          contourIntensity: Number((0.25 + Math.random() * 0.45).toFixed(2)),
          eyeliner: pickRandom(L.EYELINER_STYLES).id,
          eyeshadow: pickRandom(L.EYESHADOW_PALETTES).id,
          lipstick: pickRandom(L.LIPSTICK_SHADES).id,
          highlighter: pickRandom(L.HIGHLIGHTERS).id,
          highlightIntensity: Number((0.35 + Math.random() * 0.45).toFixed(2)),
          laidEdges: L.LAID_EDGE_STYLES ? pickRandom(L.LAID_EDGE_STYLES).id : 'soft-baby-hairs',
          hairStyle: pickRandom(L.HAIR_STYLES).id,
          hairPresetId: hairCol.id,
          hairRootHex: hairCol.root,
          hairTipHex: hairCol.tip,
          hairHighlightHex: hairCol.highlight,
          hairBlend: 0.55,
          hairHighlightStrength: 0.55,
        });

        if (window.CrownWardrobe) {
          const useSeparates = Math.random() < 0.45 && Array.isArray(window.CrownWardrobe.TOP_ITEMS) && Array.isArray(window.CrownWardrobe.BOTTOM_ITEMS);
          if (useSeparates) {
            const sw = window.CrownWardrobe.SEPARATE_SWATCHES || [];
            draft.wardrobe = window.CrownWardrobe.clampWardrobe({
              mode: 'separates',
              topId: pickRandom(window.CrownWardrobe.TOP_ITEMS).id,
              bottomId: pickRandom(window.CrownWardrobe.BOTTOM_ITEMS).id,
              topColor: sw.length ? pickRandom(sw).hex : '#f7f3ee',
              bottomColor: sw.length ? pickRandom(sw).hex : '#2a2632',
            });
          } else {
            const outfits = window.CrownWardrobe.OUTFITS.filter(function (o) {
              return o.id !== 'foundation-slip';
            });
            draft.wardrobe = window.CrownWardrobe.clampWardrobe({
              mode: 'outfit',
              outfitId: pickRandom(outfits).id,
              themeId: Math.random() < 0.5 ? 'signature' : pickRandom(window.CrownWardrobe.COLOR_THEMES).id,
            });
          }
        }
        if (window.CrownAccessories) {
          const A = window.CrownAccessories;
          draft.accessories = A.clampAccessories({
            crown: Math.random() < 0.55 ? pickRandom(A.CROWNS).id : 'none',
            earrings: pickRandom(A.EARRINGS).id,
            piercings: A.PIERCINGS && Math.random() < 0.2 ? pickRandom(A.PIERCINGS).id : 'none',
            necklace: pickRandom(A.NECKLACES).id,
            bracelets: A.BRACELETS && Math.random() < 0.45 ? pickRandom(A.BRACELETS).id : 'none',
            watch: A.WATCHES && Math.random() < 0.25 ? pickRandom(A.WATCHES).id : 'none',
            rings: A.RINGS && Math.random() < 0.45 ? pickRandom(A.RINGS).id : 'none',
            nailShape: A.NAIL_SHAPES ? pickRandom(A.NAIL_SHAPES).id : 'short-round',
            nailColor: A.NAIL_COLORS ? pickRandom(A.NAIL_COLORS).id : 'bare',
            gloves: Math.random() < 0.25 ? pickRandom(A.GLOVES).id : 'none',
            eyewear: A.EYEWEAR && Math.random() < 0.28 ? pickRandom(A.EYEWEAR).id : 'none',
            belt: A.BELTS && Math.random() < 0.4 ? pickRandom(A.BELTS).id : 'none',
            bag: A.BAGS && Math.random() < 0.45 ? pickRandom(A.BAGS).id : 'none',
            socks: A.SOCKS && Math.random() < 0.35 ? pickRandom(A.SOCKS).id : 'none',
            shoes: pickRandom(A.SHOES).id,
          });
        }

        scheduleThumbRefresh();
        renderPane();
        g.toast('New royal look styled');
      });

      function addLabel(text) {
        const el = document.createElement('span');
        el.className = 'crown-label';
        el.textContent = text;
        paneHost.appendChild(el);
      }

      function addChoiceGrid(items, currentId, colsClass, onPick) {
        const grid = document.createElement('div');
        grid.className = colsClass || 'cas-grid';
        items.forEach(function (item) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'cas-choice' + (item.id === currentId ? ' active' : '');
          btn.innerHTML =
            '<span>' +
            item.label +
            '</span>' +
            (item.desc ? '<span class="cas-choice-sub">' + item.desc + '</span>' : '');
          btn.addEventListener('click', function () {
            onPick(item);
            scheduleThumbRefresh();
            renderPane();
          });
          grid.appendChild(btn);
        });
        paneHost.appendChild(grid);
      }

      function addSwatchRow(items, currentId, getHex, onPick) {
        const row = document.createElement('div');
        row.className = 'cas-swatch-grid';
        items.forEach(function (item) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'cas-swatch' + (item.id === currentId ? ' active' : '');
          btn.innerHTML =
            '<span class="cas-dot" style="background:' +
            getHex(item) +
            '"></span><span>' +
            item.label +
            '</span>';
          btn.addEventListener('click', function () {
            onPick(item);
            scheduleThumbRefresh();
            renderPane();
          });
          row.appendChild(btn);
        });
        paneHost.appendChild(row);
      }

      function addSlider(label, value, min, max, step, onInput, formatFn) {
        const box = document.createElement('div');
        box.className = 'cas-slider-row';

        const head = document.createElement('div');
        head.className = 'cas-slider-head';
        const valSpan = document.createElement('span');
        valSpan.textContent = formatFn ? formatFn(value) : String(Math.round(value * 100)) + '%';
        head.innerHTML = '<span>' + label + '</span>';
        head.appendChild(valSpan);

        const input = document.createElement('input');
        input.type = 'range';
        input.className = 'cas-range';
        input.min = String(min);
        input.max = String(max);
        input.step = String(step);
        input.value = String(value);
        input.addEventListener('input', function () {
          const num = Number(input.value);
          valSpan.textContent = formatFn ? formatFn(num) : String(Math.round(num * 100)) + '%';
          onInput(num);
        });

        box.appendChild(head);
        box.appendChild(input);
        paneHost.appendChild(box);
      }

      function renderPane() {
        paneHost.innerHTML = '';

        if (activeTab === 'body') {
          const evalBtn = document.createElement('button');
          evalBtn.type = 'button';
          evalBtn.className = 'cas-swatch' + (bodyEvalUndergarments ? ' active' : '');
          evalBtn.textContent = bodyEvalUndergarments
            ? 'Showing Bra & Panties (Tap to restore outfit)'
            : 'Evaluate in Bra & Panties';
          evalBtn.addEventListener('click', function () {
            bodyEvalUndergarments = !bodyEvalUndergarments;
            syncZoomButtons();
            renderPane();
          });
          paneHost.appendChild(evalBtn);

          addLabel('Frame Style');
          addChoiceGrid(
            [
              { id: 'female', label: 'Feminine Frame' },
              { id: 'male', label: 'Masculine Frame' },
            ],
            draft.look.gender || 'female',
            'cas-grid',
            function (item) {
              draft.look.gender = item.id;
              if (item.id === 'male') {
                draft.body = B.createDefaultBody('tailored-masc');
              } else if (draft.body.bodyType === 'tailored-masc') {
                draft.body = B.createDefaultBody('hourglass');
              }
            }
          );

          addLabel('Body Shape Archetype');
          addChoiceGrid(B.BODY_TYPES, draft.body.bodyType, 'cas-grid', function (item) {
            draft.body.bodyType = item.id;
            draft.body.sliders = Object.assign({}, item.sliders);
            if (item.id === 'tailored-masc') draft.look.gender = 'male';
          });

          addLabel('Age Stage');
          addChoiceGrid(B.AGE_LOOKS, draft.body.ageLook, 'cas-grid-3', function (item) {
            draft.body.ageLook = item.id;
          });

          const bodySliderGroups = [
            { label: 'Neck, Collarbones & Shoulders', keys: ['neckLength', 'neckWidth', 'collarboneDef', 'shoulders', 'shoulderSlope'] },
            { label: 'Torso, Chest & Back', keys: ['height', 'ribcage', 'bust', 'waist', 'belly', 'torsoDef'] },
            { label: 'Arms, Elbows & Hands', keys: ['armLength', 'arms', 'armDef'] },
            { label: 'Hips & Glutes', keys: ['highHip', 'hips', 'glutes'] },
            { label: 'Legs, Knees, Calves & Feet', keys: ['legLength', 'thighs', 'calves', 'legDef'] },
            { label: 'Body Tone & Posture', keys: ['muscle', 'fat', 'posture'] },
          ];
          const renderedKeys = {};
          bodySliderGroups.forEach(function (grp) {
            const keysPresent = grp.keys.filter(function (k) { return Boolean(B.SLIDER_LIMITS[k]); });
            if (!keysPresent.length) return;
            addLabel(grp.label);
            keysPresent.forEach(function (key) {
              renderedKeys[key] = true;
              const lim = B.SLIDER_LIMITS[key];
              const cur = draft.body.sliders[key] !== undefined ? draft.body.sliders[key] : (lim.def !== undefined ? lim.def : 1.0);
              addSlider(lim.label, cur, lim.min, lim.max, lim.step, function (val) {
                draft.body.sliders[key] = val;
              });
            });
          });
          Object.keys(B.SLIDER_LIMITS).forEach(function (key) {
            if (renderedKeys[key]) return;
            const lim = B.SLIDER_LIMITS[key];
            const cur = draft.body.sliders[key] !== undefined ? draft.body.sliders[key] : (lim.def !== undefined ? lim.def : 1.0);
            addSlider(lim.label, cur, lim.min, lim.max, lim.step, function (val) {
              draft.body.sliders[key] = val;
            });
          });
        } else if (activeTab === 'face') {
          addLabel('Eyebrows');
          addChoiceGrid(L.BROW_STYLES, draft.look.browStyle, 'cas-grid', function (item) {
            draft.look.browStyle = item.id;
          });

          if (L.BROW_COLOR_PRESETS) {
            const curBrowHex = String(draft.look.browColorHex || draft.look.hairRootHex || '#4a2b1c').toLowerCase();
            const browPresetItems = [
              { id: 'match-hair', label: 'Match Hair', hex: draft.look.hairRootHex || '#4a2b1c', isMatch: true },
            ].concat(L.BROW_COLOR_PRESETS);
            const activeBrowPreset =
              curBrowHex === String(draft.look.hairRootHex || '').toLowerCase()
                ? 'match-hair'
                : (L.BROW_COLOR_PRESETS.find(function (p) { return p.hex.toLowerCase() === curBrowHex; }) || {}).id || '';
            addSwatchRow(
              browPresetItems,
              activeBrowPreset,
              function (item) { return item.hex; },
              function (item) {
                draft.look.browColorHex = item.isMatch ? (draft.look.hairRootHex || item.hex) : item.hex;
              }
            );
          }

          const customBrow = document.createElement('div');
          customBrow.className = 'cas-color-box';
          customBrow.innerHTML = '<span>Eyebrow Colour</span>';
          const browPicker = document.createElement('input');
          browPicker.type = 'color';
          browPicker.className = 'cas-color-input';
          browPicker.value = draft.look.browColorHex || draft.look.hairRootHex || '#4a2b1c';
          browPicker.addEventListener('input', function () {
            draft.look.browColorHex = browPicker.value;
            scheduleThumbRefresh();
          });
          customBrow.appendChild(browPicker);
          paneHost.appendChild(customBrow);

          ['browThickness', 'browHeight', 'browArch', 'browSpacing', 'browTilt'].forEach(function (bKey) {
            const bLim = L.FACE_SLIDER_LIMITS[bKey];
            if (!bLim) return;
            const def = bLim.default !== undefined ? bLim.default : 1.0;
            const cur = draft.look.faceSliders[bKey] !== undefined ? draft.look.faceSliders[bKey] : def;
            const fmtFn = bKey === 'browTilt'
              ? function (v) {
                  const pct = Math.round(v * 100);
                  return (pct > 0 ? '+' : '') + pct + '%';
                }
              : undefined;
            addSlider(bLim.label, cur, bLim.min, bLim.max, bLim.step, function (val) {
              draft.look.faceSliders[bKey] = val;
            }, fmtFn);
          });

          addLabel('Nose Shape');
          addChoiceGrid(L.NOSE_SHAPES, draft.look.noseShape, 'cas-grid', function (item) {
            draft.look.noseShape = item.id;
          });

          ['noseLength', 'bridgeWidth', 'noseBridge', 'noseTipSize', 'noseTipLift', 'noseWidth'].forEach(function (nKey) {
            const nLim = L.FACE_SLIDER_LIMITS[nKey];
            if (!nLim) return;
            const def = nLim.default !== undefined ? nLim.default : 1.0;
            const cur = draft.look.faceSliders[nKey] !== undefined ? draft.look.faceSliders[nKey] : def;
            const fmtFn = nKey === 'noseTipLift'
              ? function (v) {
                  const pct = Math.round(v * 100);
                  return (pct > 0 ? '+' : '') + pct + '%';
                }
              : undefined;
            addSlider(nLim.label, cur, nLim.min, nLim.max, nLim.step, function (val) {
              draft.look.faceSliders[nKey] = val;
            }, fmtFn);
          });

          addLabel('Lips, Mouth & Smile');
          addChoiceGrid(L.LIP_SHAPES, draft.look.lipShape, 'cas-grid', function (item) {
            draft.look.lipShape = item.id;
          });
          ['lipFullness', 'lipWidth', 'cupidsBow', 'smileLift'].forEach(function (lKey) {
            const lLim = L.FACE_SLIDER_LIMITS[lKey];
            if (!lLim) return;
            const def = lLim.default !== undefined ? lLim.default : 1.0;
            const cur = draft.look.faceSliders[lKey] !== undefined ? draft.look.faceSliders[lKey] : def;
            const fmtFn = lKey === 'smileLift'
              ? function (v) {
                  if (Math.abs(v) < 0.01) return 'Neutral';
                  return v > 0 ? '+' + Math.round(v * 100) + '% Smile' : Math.round(v * 100) + '% Pout';
                }
              : function (v) { return Math.round(v * 100) + '%'; };
            addSlider(lLim.label, cur, lLim.min, lLim.max, lLim.step, function (val) {
              draft.look.faceSliders[lKey] = val;
            }, fmtFn);
          });

          addLabel('Lipstick');
          addSwatchRow(
            L.LIPSTICK_SHADES,
            draft.look.lipstick,
            function (item) { return item.hex; },
            function (item) { draft.look.lipstick = item.id; }
          );

          if (L.LIP_FINISHES) {
            addLabel('Lip Finish');
            addChoiceGrid(L.LIP_FINISHES, draft.look.lipFinish || 'gloss', 'cas-grid-3', function (item) {
              draft.look.lipFinish = item.id;
            });
          }

          if (L.TEETH_STYLES) {
            addLabel('Teeth & Smile');
            addChoiceGrid(L.TEETH_STYLES, draft.look.teethStyle || 'classic', 'cas-grid', function (item) {
              draft.look.teethStyle = item.id;
            });
          }

          addLabel('Jaw & Cheekbone');
          addChoiceGrid(L.JAW_SHAPES, draft.look.jawShape, 'cas-grid', function (item) {
            draft.look.jawShape = item.id;
          });

          if (L.EAR_SHAPES) {
            addLabel('Ear Shape');
            addChoiceGrid(L.EAR_SHAPES, draft.look.earShape || 'classic', 'cas-grid', function (item) {
              draft.look.earShape = item.id;
            });
          }

          if (L.FACIAL_HAIR_STYLES) {
            addLabel('Facial Hair');
            addChoiceGrid(L.FACIAL_HAIR_STYLES, draft.look.facialHair || 'none', 'cas-grid', function (item) {
              draft.look.facialHair = item.id;
            });
          }

          addLabel('Eyeliner');
          addChoiceGrid(L.EYELINER_STYLES, draft.look.eyeliner, 'cas-grid', function (item) {
            draft.look.eyeliner = item.id;
          });

          addLabel('Eyeshadow');
          addSwatchRow(
            L.EYESHADOW_PALETTES,
            draft.look.eyeshadow,
            function (item) { return item.hex; },
            function (item) { draft.look.eyeshadow = item.id; }
          );

          if (L.CONTOUR_STYLES) {
            addLabel('Facial Contour & Sculpt');
            addChoiceGrid(L.CONTOUR_STYLES, draft.look.contourStyle || 'soft-sculpt', 'cas-grid', function (item) {
              draft.look.contourStyle = item.id;
            });
            addSlider(
              'Contour Intensity',
              draft.look.contourIntensity !== undefined ? draft.look.contourIntensity : 0.42,
              0,
              1,
              0.02,
              function (val) {
                draft.look.contourIntensity = val;
              }
            );
          }

          addLabel('Facial Sliders');
          [
            'foreheadHeight',
            'jawWidth',
            'chinLength',
            'cheekbones',
            'earSize',
          ].forEach(function (key) {
            const lim = L.FACE_SLIDER_LIMITS[key];
            if (!lim) return;
            const def = lim.default !== undefined ? lim.default : 1.0;
            const cur = draft.look.faceSliders[key] !== undefined ? draft.look.faceSliders[key] : def;
            addSlider(lim.label, cur, lim.min, lim.max, lim.step, function (val) {
              draft.look.faceSliders[key] = val;
            });
          });
        } else if (activeTab === 'eyes') {
          addLabel('Pupil Shape');
          addChoiceGrid(L.PUPIL_SHAPES, draft.look.pupilShape, 'cas-grid', function (item) {
            draft.look.pupilShape = item.id;
          });

          addLabel('Iris Colour');
          addSwatchRow(
            L.EYE_COLORS,
            draft.look.eyeColorId,
            function (item) { return item.hex; },
            function (item) {
              draft.look.eyeColorId = item.id;
              draft.look.eyeColorHex = item.hex;
            }
          );

          const customEye = document.createElement('div');
          customEye.className = 'cas-color-box';
          customEye.innerHTML = '<span>Custom Iris Colour Wheel</span>';
          const eyePicker = document.createElement('input');
          eyePicker.type = 'color';
          eyePicker.className = 'cas-color-input';
          eyePicker.value = draft.look.eyeColorHex;
          eyePicker.addEventListener('input', function () {
            draft.look.eyeColorHex = eyePicker.value;
            scheduleThumbRefresh();
          });
          customEye.appendChild(eyePicker);
          paneHost.appendChild(customEye);

          addLabel('Eye Depth');
          const activeDepthPreset =
            draft.look.eyeDepth <= 0.35 ? 'shallow' : draft.look.eyeDepth >= 0.72 ? 'deep-set' : 'balanced';
          addChoiceGrid(L.EYE_DEPTH_PRESETS, activeDepthPreset, 'cas-grid-3', function (item) {
            draft.look.eyeDepth = item.value;
          });

          addSlider('Depth Intensity', draft.look.eyeDepth, 0, 1, 0.02, function (val) {
            draft.look.eyeDepth = val;
          });

          addLabel('Eye Shape');
          addChoiceGrid(L.EYE_SHAPES, draft.look.eyeShape, 'cas-grid', function (item) {
            draft.look.eyeShape = item.id;
          });

          if (L.LASH_STYLES) {
            addLabel('Eyelashes');
            addChoiceGrid(L.LASH_STYLES, draft.look.lashStyle || 'wispy-mink', 'cas-grid', function (item) {
              draft.look.lashStyle = item.id;
            });
          }

          if (L.MASCARA_LEVELS) {
            addLabel('Mascara Volume');
            addChoiceGrid(L.MASCARA_LEVELS, draft.look.mascaraLevel || 'lush', 'cas-grid-3', function (item) {
              draft.look.mascaraLevel = item.id;
            });
          }

          ['eyeSize', 'eyeSpacing', 'eyeTilt'].forEach(function (key) {
            const lim = L.FACE_SLIDER_LIMITS[key];
            if (!lim) return;
            const def = lim.default !== undefined ? lim.default : 1.0;
            const cur = draft.look.faceSliders[key] !== undefined ? draft.look.faceSliders[key] : def;
            addSlider(lim.label, cur, lim.min, lim.max, lim.step, function (val) {
              draft.look.faceSliders[key] = val;
            });
          });
        } else if (activeTab === 'hair') {
          addLabel('Hairstyle Category');
          const hairCats = [
            { id: 'all', label: 'All (' + L.HAIR_STYLES.length + ')' },
            { id: 'long', label: 'Long' },
            { id: 'updo', label: 'Updos' },
            { id: 'short', label: 'Short' },
          ];
          const filterRow = document.createElement('div');
          filterRow.className = 'cas-swatch-grid';
          hairCats.forEach(function (cat) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cas-swatch' + (cat.id === hairCategory ? ' active' : '');
            btn.textContent = cat.label;
            btn.addEventListener('click', function () {
              hairCategory = cat.id;
              renderPane();
            });
            filterRow.appendChild(btn);
          });
          paneHost.appendChild(filterRow);

          const filteredHair =
            hairCategory === 'all'
              ? L.HAIR_STYLES
              : L.HAIR_STYLES.filter(function (item) {
                  return item.category === hairCategory;
                });

          addLabel('Hairstyle');
          addChoiceGrid(filteredHair, draft.look.hairStyle, 'cas-grid', function (item) {
            draft.look.hairStyle = item.id;
          });

          addLabel('Colour Presets');
          addSwatchRow(
            L.HAIR_COLOR_PRESETS,
            draft.look.hairPresetId,
            function (item) { return item.tip; },
            function (item) {
              draft.look.hairPresetId = item.id;
              draft.look.hairRootHex = item.root;
              draft.look.hairTipHex = item.tip;
              draft.look.hairHighlightHex = item.highlight;
            }
          );

          addLabel('Root, Tip & Highlights');
          const cRow = document.createElement('div');
          cRow.className = 'cas-color-row';
          [
            { label: 'Root', key: 'hairRootHex' },
            { label: 'Tip', key: 'hairTipHex' },
            { label: 'Glow', key: 'hairHighlightHex' },
          ].forEach(function (cfg) {
            const box = document.createElement('label');
            box.className = 'cas-color-box';
            box.textContent = cfg.label;
            const inp = document.createElement('input');
            inp.type = 'color';
            inp.className = 'cas-color-input';
            inp.value = draft.look[cfg.key];
            inp.addEventListener('input', function () {
              draft.look[cfg.key] = inp.value;
              scheduleThumbRefresh();
            });
            box.appendChild(inp);
            cRow.appendChild(box);
          });
          paneHost.appendChild(cRow);

          addSlider('Root-to-Tip Blend', draft.look.hairBlend, 0.05, 0.95, 0.01, function (val) {
            draft.look.hairBlend = val;
          });

          addSlider('Highlight Shimmer', draft.look.hairHighlightStrength, 0, 1, 0.02, function (val) {
            draft.look.hairHighlightStrength = val;
          });

          if (L.LAID_EDGE_STYLES) {
            addLabel('Hairline & Baby Hairs');
            addChoiceGrid(L.LAID_EDGE_STYLES, draft.look.laidEdges || 'soft-baby-hairs', 'cas-grid', function (item) {
              draft.look.laidEdges = item.id;
            });
          }
        } else if (activeTab === 'skin') {
          addLabel('Skin Tone');
          addSwatchRow(
            L.SKIN_TONES,
            draft.look.skinToneId,
            function (item) { return item.base; },
            function (item) {
              draft.look.skinToneId = item.id;
              draft.look.undertone = item.undertone;
            }
          );

          addLabel('Undertone');
          addSwatchRow(
            L.UNDERTONES,
            draft.look.undertone,
            function (item) { return item.shiftHex; },
            function (item) { draft.look.undertone = item.id; }
          );

          if (L.SKIN_FINISHES) {
            addLabel('Skin Finish');
            addChoiceGrid(L.SKIN_FINISHES, draft.look.skinFinish || 'satin', 'cas-grid-3', function (item) {
              draft.look.skinFinish = item.id;
            });
          }

          addLabel('Blush');
          addSwatchRow(
            L.BLUSH_STYLES,
            draft.look.blush,
            function (item) { return item.hex; },
            function (item) { draft.look.blush = item.id; }
          );

          if (L.BLUSH_PLACEMENTS) {
            addLabel('Blush Placement');
            addChoiceGrid(L.BLUSH_PLACEMENTS, draft.look.blushPlacement || 'draped', 'cas-grid', function (item) {
              draft.look.blushPlacement = item.id;
            });
          }

          addSlider('Blush Intensity', draft.look.blushIntensity, 0, 1, 0.02, function (val) {
            draft.look.blushIntensity = val;
          });

          addLabel('Highlighter');
          addChoiceGrid(L.HIGHLIGHTERS, draft.look.highlighter, 'cas-grid-3', function (item) {
            draft.look.highlighter = item.id;
          });

          addSlider(
            'Highlight Glow',
            draft.look.highlightIntensity !== undefined ? draft.look.highlightIntensity : 0.56,
            0,
            1,
            0.02,
            function (val) {
              draft.look.highlightIntensity = val;
            }
          );

          addLabel('Freckles');
          addChoiceGrid(L.FRECKLE_STYLES, draft.look.freckles, 'cas-grid', function (item) {
            draft.look.freckles = item.id;
          });

          addLabel('Beauty Mark');
          addChoiceGrid(L.MOLE_STYLES, draft.look.mole, 'cas-grid', function (item) {
            draft.look.mole = item.id;
          });

          addLabel('Scars');
          addChoiceGrid(L.SCAR_STYLES, draft.look.scar, 'cas-grid', function (item) {
            draft.look.scar = item.id;
          });

          if (L.SKIN_DETAILS) {
            addLabel('Skin Details & Aging');
            addChoiceGrid(L.SKIN_DETAILS, draft.look.skinDetail || 'smooth', 'cas-grid', function (item) {
              draft.look.skinDetail = item.id;
              if (item.id === 'vitiligo' && (!draft.look.bodyVitiligo || draft.look.bodyVitiligo === 'none')) {
                draft.look.bodyVitiligo = 'editorial-bi-tone';
              }
            });
          }

          if (L.BODY_GLOW_STYLES) {
            addLabel('Body Glow & Oil');
            addChoiceGrid(L.BODY_GLOW_STYLES, draft.look.bodyGlow || 'none', 'cas-grid', function (item) {
              draft.look.bodyGlow = item.id;
              if (zoomMode === 'face') {
                zoomMode = 'full';
                syncZoomButtons();
              }
            });
          }

          if (L.BODY_FRECKLE_STYLES) {
            addLabel('Body Freckles');
            addChoiceGrid(L.BODY_FRECKLE_STYLES, draft.look.bodyFreckles || 'none', 'cas-grid', function (item) {
              draft.look.bodyFreckles = item.id;
              if (zoomMode === 'face') {
                zoomMode = 'full';
                syncZoomButtons();
              }
            });
          }

          if (L.BODY_SCAR_STYLES) {
            addLabel('Body Scars');
            addChoiceGrid(L.BODY_SCAR_STYLES, draft.look.bodyScar || 'none', 'cas-grid', function (item) {
              draft.look.bodyScar = item.id;
              if (zoomMode === 'face') {
                zoomMode = 'full';
                syncZoomButtons();
              }
            });
          }

          if (L.BODY_VITILIGO_STYLES) {
            addLabel('Body Vitiligo');
            addChoiceGrid(L.BODY_VITILIGO_STYLES, draft.look.bodyVitiligo || 'none', 'cas-grid', function (item) {
              draft.look.bodyVitiligo = item.id;
              if (zoomMode === 'face') {
                zoomMode = 'full';
                syncZoomButtons();
              }
            });
          }

          if (L.TATTOOS) {
            addLabel('Tattoos');
            addChoiceGrid(L.TATTOOS, draft.look.tattoo || 'none', 'cas-grid', function (item) {
              draft.look.tattoo = item.id;
            });
          }

          if (L.BODY_HAIR_STYLES) {
            if (draft.look.gender === 'male') {
              addLabel('Chest Hair');
              addChoiceGrid(L.BODY_HAIR_STYLES, draft.look.chestHair || 'none', 'cas-grid-3', function (item) {
                draft.look.chestHair = item.id;
              });
            }
            addLabel('Arm Hair');
            addChoiceGrid(L.BODY_HAIR_STYLES, draft.look.armHair || 'none', 'cas-grid-3', function (item) {
              draft.look.armHair = item.id;
            });
            addLabel('Leg Hair');
            addChoiceGrid(L.BODY_HAIR_STYLES, draft.look.legHair || 'none', 'cas-grid-3', function (item) {
              draft.look.legHair = item.id;
            });
          }
        } else if (activeTab === 'wardrobe') {
          if (window.CrownWardrobe && typeof window.CrownWardrobe.renderSelector === 'function') {
            window.CrownWardrobe.renderSelector(paneHost, draft, function () {
              bodyEvalUndergarments = false;
              syncZoomButtons();
              scheduleThumbRefresh();
              renderPane();
            });
          }
        } else if (activeTab === 'accessories') {
          if (window.CrownAccessories && typeof window.CrownAccessories.renderSelector === 'function') {
            window.CrownAccessories.renderSelector(paneHost, draft, function () {
              scheduleThumbRefresh();
              renderPane();
            });
          }
        } else if (activeTab === 'identity') {
          const nameWrap = document.createElement('div');
          nameWrap.className = 'crown-field';
          nameWrap.innerHTML = '<label class="crown-label" for="cas-first-name">Princess Name</label>';
          const nameInput = document.createElement('input');
          nameInput.id = 'cas-first-name';
          nameInput.type = 'text';
          nameInput.maxLength = 22;
          nameInput.className = 'crown-input';
          nameInput.value = draft.firstName;
          nameInput.addEventListener('input', function () {
            draft.firstName = nameInput.value.trim() || 'Camille';
            syncTopBadge();
          });
          nameWrap.appendChild(nameInput);
          paneHost.appendChild(nameWrap);

          addLabel('Voice Tone');
          addChoiceGrid(VOICE_TONES, draft.voice, 'cas-grid-3', function (item) {
            draft.voice = item.id;
          });

          if (L.WALK_STYLES) {
            addLabel('Walk Style');
            addChoiceGrid(L.WALK_STYLES, draft.look.walkStyle || 'classic', 'cas-grid', function (item) {
              draft.look.walkStyle = item.id;
            });
          }

          addLabel('Royal Traits (Up to 3)');
          const traitGrid = document.createElement('div');
          traitGrid.className = 'cas-grid';
          ROYAL_TRAITS.forEach(function (tr) {
            const active = draft.traits.indexOf(tr.id) !== -1;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cas-choice' + (active ? ' active' : '');
            btn.innerHTML = '<span>' + tr.label + '</span><span class="cas-choice-sub">' + tr.desc + '</span>';
            btn.addEventListener('click', function () {
              const idx = draft.traits.indexOf(tr.id);
              if (idx !== -1) {
                if (draft.traits.length > 1) draft.traits.splice(idx, 1);
              } else if (draft.traits.length < 3) {
                draft.traits.push(tr.id);
              } else {
                g.toast('Choose up to 3 royal traits.');
              }
              renderPane();
            });
            traitGrid.appendChild(btn);
          });
          paneHost.appendChild(traitGrid);

          if (draft.traits.indexOf('monarch') !== -1) {
            addLabel('Monarch Ruling Reputation');
            addChoiceGrid(RULE_STYLES, draft.ruleStyle || 'benevolent', 'cas-grid', function (item) {
              draft.ruleStyle = item.id;
              if (window.CrownGame && window.CrownGame.reputation) {
                window.CrownGame.reputation.ruleStyle = item.id;
              }
            });
          }
        }
      }

      function syncTabActive() {
        tabRow.querySelectorAll('.cas-tab').forEach(function (el, idx) {
          el.classList.toggle('active', tabs[idx].id === activeTab);
        });
      }

      tabs.forEach(function (tab) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cas-tab' + (tab.id === activeTab ? ' active' : '');
        btn.textContent = tab.label;
        btn.addEventListener('click', function () {
          activeTab = tab.id;
          if ((tab.id === 'body' || tab.id === 'wardrobe') && zoomMode !== 'full') {
            zoomMode = 'full';
          } else if (tab.id === 'eyes' && zoomMode !== 'face') {
            zoomMode = 'face';
          } else if ((tab.id === 'face' || tab.id === 'hair' || tab.id === 'skin') && zoomMode === 'full') {
            zoomMode = 'portrait';
          }
          syncZoomButtons();
          syncTabActive();
          renderPane();
        });
        tabRow.appendChild(btn);
      });

      syncTopBadge();
      syncZoomButtons();
      renderHouseholdStrip();
      renderPane();

      function drawSalonBackdrop(ctx, w, h) {
        const wallGrad = ctx.createLinearGradient(0, 0, 0, h);
        wallGrad.addColorStop(0, '#efe1cf');
        wallGrad.addColorStop(0.55, '#d7c0a8');
        wallGrad.addColorStop(1, '#9e8470');
        ctx.fillStyle = wallGrad;
        ctx.fillRect(0, 0, w, h);

        [0.14, 0.86].forEach(function (rx) {
          const wx = w * rx;
          const ww = w * 0.24;
          const wy = h * 0.12;
          const wh = h * 0.62;

          const winGrad = ctx.createLinearGradient(0, wy, 0, wy + wh);
          winGrad.addColorStop(0, 'rgba(255, 250, 234, 0.92)');
          winGrad.addColorStop(0.65, 'rgba(255, 236, 198, 0.72)');
          winGrad.addColorStop(1, 'rgba(218, 190, 152, 0.35)');

          ctx.fillStyle = winGrad;
          ctx.beginPath();
          ctx.arc(wx, wy + ww * 0.5, ww * 0.5, Math.PI, 0);
          ctx.lineTo(wx + ww * 0.5, wy + wh);
          ctx.lineTo(wx - ww * 0.5, wy + wh);
          ctx.closePath();
          ctx.fill();
        });

        const halo = ctx.createRadialGradient(w * 0.5, h * 0.4, 8, w * 0.5, h * 0.4, w * 0.72);
        halo.addColorStop(0, 'rgba(255, 248, 232, 0.6)');
        halo.addColorStop(0.6, 'rgba(255, 236, 204, 0.22)');
        halo.addColorStop(1, 'rgba(42, 26, 24, 0.28)');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, w, h);

        // Floor perspective band right above the household strip
        ctx.fillStyle = 'rgba(138, 110, 86, 0.26)';
        ctx.fillRect(0, h * 0.70, w, h * 0.30);
        ctx.strokeStyle = 'rgba(184, 137, 56, 0.36)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.70);
        ctx.lineTo(w, h * 0.70);
        ctx.stroke();
      }

      let rafId = 0;
      let running = true;

      function drawPortrait(timeSec) {
        if (!running || !document.body.contains(canvas)) {
          running = false;
          return;
        }

        const rect = stage.getBoundingClientRect();
        const w = Math.max(150, Math.round(rect.width));
        const h = Math.max(240, Math.round(rect.height));
        const maxDpr = g.settings.quality === 'low' ? 1 : g.settings.quality === 'medium' ? 1.5 : 2;
        const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }

        const ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        drawSalonBackdrop(ctx, w, h);

        const swayY = Math.sin(timeSec * 1.8) * (zoomMode === 'face' ? 1.1 : 0.8);
        const cx = w < 240 ? w * 0.43 : w * 0.47; // Clear of floating right tool rail on narrow mobile
        let unitScale = Math.min(h * 0.64, w * 1.88);
        let baseY = h * 0.73 + swayY;

        if (zoomMode === 'portrait') {
          unitScale = Math.min(h * 1.25, w * 2.85);
          const probeRig = B.computeRig(draft.body, cx, 0, unitScale);
          baseY = h * 0.28 - probeRig.joints.headCenter.y + swayY;
        } else if (zoomMode === 'face') {
          unitScale = Math.min(h * 1.78, w * 3.6);
          const probeRig = B.computeRig(draft.body, cx, 0, unitScale);
          baseY = h * 0.42 - probeRig.joints.headCenter.y + swayY;
        } else {
          // Full standing body fitted cleanly between top pill and bottom household strip with shoes visible
          unitScale = Math.min(h * 0.64, w * 1.88);
          baseY = h * 0.73 + swayY;
        }

        const rig = B.computeRig(draft.body, cx, baseY, unitScale);
        const skinPalette = L.getSkinPalette(draft.look);

        const blinkCycle = timeSec % 4.4;
        const isBlink = blinkCycle > 4.22 && blinkCycle < 4.36;

        L.drawHairBack(ctx, rig, draft.look);
        B.drawBaseBody(ctx, rig, skinPalette);
        if (window.CrownWardrobe && typeof window.CrownWardrobe.drawOutfit === 'function') {
          const activeOutfit = bodyEvalUndergarments
            ? { outfitId: 'foundation-slip', themeId: 'signature' }
            : draft.wardrobe;
          window.CrownWardrobe.drawOutfit(ctx, rig, activeOutfit, draft.look);
        }
        L.drawHeadAndFace(ctx, rig, draft.look, { blink: isBlink });
        L.drawHairFront(ctx, rig, draft.look);
        if (window.CrownAccessories && typeof window.CrownAccessories.drawAccessories === 'function') {
          window.CrownAccessories.drawAccessories(ctx, rig, draft.accessories);
        }

        rafId = requestAnimationFrame(function (ts) {
          drawPortrait(ts * 0.001);
        });
      }

      rafId = requestAnimationFrame(function (ts) {
        drawPortrait(ts * 0.001);
      });

      window.addEventListener('crowngame:screenchange', function onLeave(ev) {
        if (ev.detail && ev.detail.screen !== 'creator') {
          running = false;
          if (rafId) cancelAnimationFrame(rafId);
          window.removeEventListener('crowngame:screenchange', onLeave);
        }
      });

      const footRow = document.createElement('div');
      footRow.className = 'cas-foot-row';

      const backStepBtn = document.createElement('button');
      backStepBtn.type = 'button';
      backStepBtn.className = 'btn-secondary cas-foot-back';
      backStepBtn.innerHTML = '&#8592; Back';
      backStepBtn.addEventListener('click', function () {
        if (window.CrownAudio) window.CrownAudio.playBack();
        window.CrownMenu.back();
      });

      const saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.className = 'btn-primary';
      saveBtn.innerHTML = '<span>Save Household &amp; Play</span><span aria-hidden="true">&#8594;</span>';
      saveBtn.addEventListener('click', function () {
        roster[charIndex] = draft;
        persistPrincess(draft, roster);
        if (window.CrownMenu && window.CrownMenu.refreshSummary) {
          window.CrownMenu.refreshSummary();
        }
        if (window.CrownAudio) window.CrownAudio.playSuccess();
        g.toast(draft.title + ' ' + draft.firstName + ' & household saved!');
        if (window.CrownScreens && window.CrownScreens.game && typeof window.CrownScreens.game.render === 'function') {
          window.CrownMenu.go('game');
        }
      });

      footRow.appendChild(backStepBtn);
      footRow.appendChild(saveBtn);
      frame.foot.appendChild(footRow);
      return frame.panel;
    },
  };
})();
