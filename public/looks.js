(function () {
  'use strict';

  window.CrownGame = window.CrownGame || {};

  const SKIN_TONES = [
    { id: 'moonlit-cool', label: 'Moonlit Porcelain', undertone: 'cool', base: '#fbe9e3', shadow: '#dbb8b0', highlight: '#fff8f5', blush: '#eba4b2' },
    { id: 'porcelain', label: 'Porcelain', undertone: 'cool', base: '#f7dfd5', shadow: '#d7ada0', highlight: '#fff4ee', blush: '#e69aa6' },
    { id: 'alabaster', label: 'Alabaster', undertone: 'neutral', base: '#f3d4c3', shadow: '#ce9f89', highlight: '#fdede3', blush: '#df9596' },
    { id: 'ivory-rose', label: 'Ivory Rose', undertone: 'cool', base: '#f2cfc4', shadow: '#c7978c', highlight: '#fdebe5', blush: '#e38fa0' },
    { id: 'peach-ivory', label: 'Peach Ivory', undertone: 'warm', base: '#f0cbb4', shadow: '#ca987b', highlight: '#fde5d5', blush: '#df8b82' },
    { id: 'champagne-beige', label: 'Champagne Beige', undertone: 'neutral', base: '#ebc2a2', shadow: '#bf8e6d', highlight: '#fbe0c9', blush: '#d9897c' },
    { id: 'warm-nude', label: 'Warm Sand', undertone: 'warm', base: '#e5b892', shadow: '#b8865d', highlight: '#f7d8b8', blush: '#d68274' },
    { id: 'golden-honey', label: 'Golden Honey', undertone: 'warm', base: '#e2b28b', shadow: '#b98057', highlight: '#f6d4b0', blush: '#d47c70' },
    { id: 'warm-olive', label: 'Riviera Olive', undertone: 'olive', base: '#d5a882', shadow: '#a87852', highlight: '#ebc8a8', blush: '#c77a72' },
    { id: 'sunlit-olive', label: 'Med Olive', undertone: 'olive', base: '#c99c72', shadow: '#9a6d47', highlight: '#e3bb93', blush: '#bf7068' },
    { id: 'caramel', label: 'Caramel Amber', undertone: 'warm', base: '#c48d63', shadow: '#966039', highlight: '#dfb088', blush: '#b96460' },
    { id: 'honey-toffee', label: 'Spiced Toffee', undertone: 'neutral', base: '#b57b52', shadow: '#87512e', highlight: '#d39b74', blush: '#b05d5a' },
    { id: 'sienna', label: 'Bronze Sienna', undertone: 'neutral', base: '#a66d48', shadow: '#794728', highlight: '#c48f6a', blush: '#a75658' },
    { id: 'cinnamon-umber', label: 'Cinnamon Umber', undertone: 'warm', base: '#935b3a', shadow: '#68381d', highlight: '#b57b58', blush: '#9b4f52' },
    { id: 'chestnut', label: 'Deep Chestnut', undertone: 'warm', base: '#7d4d32', shadow: '#542f1b', highlight: '#9e6b4d', blush: '#8f474d' },
    { id: 'cocoa-mahogany', label: 'Cocoa Mahogany', undertone: 'cool', base: '#6b3e2b', shadow: '#462316', highlight: '#8c5a44', blush: '#844048' },
    { id: 'espresso', label: 'Espresso Velvet', undertone: 'cool', base: '#593424', shadow: '#381e13', highlight: '#7a4f3b', blush: '#7b3c46' },
    { id: 'obsidian-plum', label: 'Deep Ebony', undertone: 'cool', base: '#41261e', shadow: '#26130e', highlight: '#613c31', blush: '#6f3441' },
  ];

  const UNDERTONES = [
    { id: 'cool', label: 'Cool Rose', shiftHex: '#f5b8c8', weight: 0.08 },
    { id: 'neutral', label: 'Neutral Ivory', shiftHex: '#f2decb', weight: 0.04 },
    { id: 'warm', label: 'Warm Gold', shiftHex: '#f2c37e', weight: 0.09 },
    { id: 'olive', label: 'Sunlit Olive', shiftHex: '#cfc78b', weight: 0.08 },
  ];

  const FRECKLE_STYLES = [
    { id: 'none', label: 'None' },
    { id: 'light-nose', label: 'Bridge Kiss' },
    { id: 'faux-freckles', label: 'Beauty Dust' },
    { id: 'sun-kissed', label: 'Riviera Sun-Kissed' },
    { id: 'full-cheek', label: 'Full Cheek Dusting' },
  ];

  const MOLE_STYLES = [
    { id: 'none', label: 'None' },
    { id: 'cheek-left', label: 'Left Cheekbone' },
    { id: 'lip-corner', label: 'Lip Corner' },
    { id: 'brow-arch', label: 'Brow Arch' },
    { id: 'under-eye', label: 'Under-Eye Mark' },
    { id: 'dual-signature', label: 'Twin Beauty Marks' },
  ];

  const BLUSH_STYLES = [
    { id: 'none', label: 'None', hex: '#e69aa6' },
    { id: 'soft-rose', label: 'Soft Rose', hex: '#e0899a' },
    { id: 'peach-glow', label: 'Riviera Peach', hex: '#e39074' },
    { id: 'royal-berry', label: 'Royal Berry', hex: '#b6546f' },
    { id: 'terracotta-sun', label: 'Sunburnt Terracotta', hex: '#c76856' },
  ];

  const BLUSH_PLACEMENTS = [
    { id: 'draped', label: 'Draped Cheek' },
    { id: 'apples', label: 'Soft Apples' },
    { id: 'sun-kissed', label: 'Sun-Kissed W' },
    { id: 'high-editorial', label: 'High Editorial' },
  ];

  const SKIN_FINISHES = [
    { id: 'satin', label: 'Natural Satin' },
    { id: 'dewy', label: 'Dewy Glass' },
    { id: 'velvet', label: 'Soft Velvet' },
  ];

  const BODY_GLOW_STYLES = [
    { id: 'none', label: 'Natural Matte', sheen: 0.0, clearcoat: 0.0 },
    { id: 'soft-lotion', label: 'Soft Lotion Sheen', sheen: 0.35, clearcoat: 0.10 },
    { id: 'satin-oil', label: 'Satin Body Oil', sheen: 0.68, clearcoat: 0.24 },
    { id: 'riviera-gloss', label: 'Riviera Glass Oil', sheen: 1.0, clearcoat: 0.42 },
  ];

  const BODY_FRECKLE_STYLES = [
    { id: 'none', label: 'None' },
    { id: 'shoulders-chest', label: 'Shoulders & Clavicles' },
    { id: 'sun-dusted', label: 'Chest, Back & Arms' },
    { id: 'full-body', label: 'Full Body Dusting' },
  ];

  const BODY_SCAR_STYLES = [
    { id: 'none', label: 'None' },
    { id: 'collar-mark', label: 'Collarbone Slash' },
    { id: 'shoulder-blade', label: 'Shoulder Blade Mark' },
    { id: 'rib-crescent', label: 'Ribcage Crescent' },
    { id: 'forearm-duel', label: 'Forearm Duel Scar' },
    { id: 'knee-scrape', label: 'Knee & Shin Mark' },
  ];

  const BODY_VITILIGO_STYLES = [
    { id: 'none', label: 'None' },
    { id: 'gentle-patches', label: 'Delicate Patches' },
    { id: 'editorial-bi-tone', label: 'Artistic Bi-Tone' },
    { id: 'symmetric-limbs', label: 'Symmetric Limbs' },
  ];

  const SCAR_STYLES = [
    { id: 'none', label: 'None' },
    { id: 'brow-nick', label: 'Subtle Brow Nick' },
    { id: 'cheek-line', label: 'Fencing Cheek Mark' },
    { id: 'nose-bridge', label: 'Bridge Mark' },
    { id: 'lip-scar', label: 'Lip Edge Mark' },
    { id: 'collar-mark', label: 'Collarbone Scar' },
  ];

  const SKIN_DETAILS = [
    { id: 'smooth', label: 'Smooth Youthful' },
    { id: 'cheek-dimples', label: 'Sweet Cheek Dimples' },
    { id: 'rosy-flushed', label: 'Warm Natural Flush' },
    { id: 'smile-lines', label: 'Smile Lines & Dimples' },
    { id: 'eye-bags', label: 'Soft Under-Eye Depth' },
    { id: 'mature-creases', label: 'Distinguished Lines' },
    { id: 'vitiligo', label: 'Artistic Vitiligo' },
  ];

  const TATTOOS = [
    { id: 'none', label: 'No Tattoos' },
    { id: 'sleeve-floral', label: 'Botanical Arm Sleeve' },
    { id: 'chest-crest', label: 'Royal Filigree Crest' },
    { id: 'back-wings', label: 'Celestial Back Wings' },
    { id: 'leg-vine', label: 'Rose & Vine Leg' },
    { id: 'minimalist-script', label: 'Collarbone Script' },
  ];

  const EAR_SHAPES = [
    { id: 'classic', label: 'Classic Sculpted', size: 1.0, flare: 0.0, pointed: 0 },
    { id: 'attached-lobe', label: 'Soft Attached', size: 0.9, flare: -0.02, pointed: 0 },
    { id: 'prominent', label: 'Expressive Flare', size: 1.08, flare: 0.25, pointed: 0 },
    { id: 'elf-pointed', label: 'Fae / Elf Pointed', size: 1.15, flare: 0.18, pointed: 1 },
  ];

  const TEETH_STYLES = [
    { id: 'classic', label: 'Pearl Straight' },
    { id: 'hollywood-bright', label: 'Radiant Smile' },
    { id: 'tooth-gap', label: 'Signature Gap' },
    { id: 'braces', label: 'Crystal Braces' },
    { id: 'royal-fangs', label: 'Fae / Canine Fangs' },
  ];

  const LASH_STYLES = [
    { id: 'natural', label: 'Soft Natural' },
    { id: 'flutter', label: 'Feathered Flutter' },
    { id: 'wispy-mink', label: 'Wispy Mink CC' },
    { id: 'doll', label: 'Full Doll Volume' },
    { id: 'dramatic', label: 'Catwalk Winged' },
  ];

  const MASCARA_LEVELS = [
    { id: 'light', label: 'Soft Coat', mult: 0.78 },
    { id: 'lush', label: 'Lush Length', mult: 1.05 },
    { id: 'doll-drama', label: 'Doll Drama', mult: 1.28 },
  ];

  const CONTOUR_STYLES = [
    { id: 'none', label: 'None' },
    { id: 'soft-sculpt', label: 'Soft Cheek Sculpt' },
    { id: 'chiseled-glam', label: 'Chiseled Alpha Glam' },
    { id: 'nose-cheek-blend', label: 'Nose & Cheek Blend' },
  ];

  const LIP_FINISHES = [
    { id: 'gloss', label: 'Glass Gloss' },
    { id: 'velvet-satin', label: 'Velvet Satin' },
    { id: 'matte', label: 'Plush Matte' },
  ];

  const LAID_EDGE_STYLES = [
    { id: 'none', label: 'Clean Hairline' },
    { id: 'soft-baby-hairs', label: 'Soft Baby Hairs' },
    { id: 'swirl-edges', label: 'Laid Edge Swirls' },
    { id: 'temple-curls', label: 'Wispy Temple Curls' },
  ];

  const WALK_STYLES = [
    { id: 'classic', label: 'Royal Poised', desc: 'Balanced regal stride & graceful posture' },
    { id: 'feminine', label: 'Runway Feminine', desc: 'Fluid hip sway & softened arm glide' },
    { id: 'masculine', label: 'Tailored Confident', desc: 'Grounded shoulder lead & wide stride' },
    { id: 'swagger', label: 'Riviera Swagger', desc: 'Cool relaxed shoulder roll & slow beat' },
    { id: 'energetic', label: 'Bouncy Energetic', desc: 'Upbeat springy step & lively arms' },
    { id: 'snob', label: 'Aristocratic Haughty', desc: 'Lifted chin & crisp tucked arms' },
    { id: 'goofy', label: 'Playful Whimsical', desc: 'Cheerful jaunty bounce & tilt' },
  ];

  const EYE_SHAPES = [
    { id: 'almond', label: 'Almond', heightRatio: 0.54, tilt: -0.08 },
    { id: 'doe', label: 'Doe Round', heightRatio: 0.68, tilt: 0.02 },
    { id: 'cat-eye', label: 'Feline Uplift', heightRatio: 0.5, tilt: -0.16 },
    { id: 'hooded', label: 'Sultry Hooded', heightRatio: 0.45, tilt: -0.05 },
    { id: 'royal-wide', label: 'Grand Wide', heightRatio: 0.62, tilt: -0.04 },
  ];

  const EYE_COLORS = [
    { id: 'sapphire', label: 'Sapphire Blue', hex: '#3b6ca8' },
    { id: 'emerald', label: 'Court Emerald', hex: '#347a5e' },
    { id: 'hazel', label: 'Hazel Gold', hex: '#866e3a' },
    { id: 'amber', label: 'Warm Amber', hex: '#a86426' },
    { id: 'espresso', label: 'Dark Espresso', hex: '#43291d' },
    { id: 'violet', label: 'Twilight Violet', hex: '#634c91' },
    { id: 'slate', label: 'Silver Slate', hex: '#637687' },
    { id: 'ice', label: 'Glacier Blue', hex: '#71aad1' },
    { id: 'garnet', label: 'Royal Garnet', hex: '#8f293b' },
    { id: 'jade', label: 'Riviera Jade', hex: '#4b9182' },
  ];

  const PUPIL_SHAPES = [
    { id: 'round', label: 'Classic Round', desc: 'Balanced royal gaze' },
    { id: 'feline-slit', label: 'Feline Slit', desc: 'Sharp vertical intrigue' },
    { id: 'almond-soft', label: 'Soft Oval', desc: 'Elongated velvet focus' },
    { id: 'dilated', label: 'Captivating Wide', desc: 'Enlarged romantic depth' },
    { id: 'pinpoint', label: 'Sharp Pinpoint', desc: 'Piercing iris clarity' },
    { id: 'starlight', label: 'Royal Starburst', desc: 'Faceted jewel silhouette' },
  ];

  const EYE_DEPTH_PRESETS = [
    { id: 'shallow', label: 'Luminous Shallow', value: 0.22, desc: 'Forward-set bright lid' },
    { id: 'balanced', label: 'Classic Sculpted', value: 0.55, desc: 'Natural orbital contour' },
    { id: 'deep-set', label: 'Deep-Set Intrigue', value: 0.9, desc: 'Dramatic socket shadow' },
  ];

  const BROW_STYLES = [
    { id: 'arched', label: 'Classic Royal Arch' },
    { id: 'soft-straight', label: 'Soft Parisian' },
    { id: 'feathered', label: 'Feathered Full' },
    { id: 'high-regal', label: 'High Dramatic' },
    { id: 'sleek', label: 'Sleek Tapered' },
    { id: 'siren-lift', label: 'Siren Fox Lift' },
  ];

  const BROW_COLOR_PRESETS = [
    { id: 'espresso', label: 'Espresso', hex: '#281812' },
    { id: 'dark-roast', label: 'Dark Roast', hex: '#3e2519' },
    { id: 'warm-chestnut', label: 'Chestnut', hex: '#5c3724' },
    { id: 'soft-taupe', label: 'Soft Taupe', hex: '#7c634f' },
    { id: 'ash-blonde', label: 'Ash Blonde', hex: '#8b765b' },
    { id: 'honey-blonde', label: 'Honey', hex: '#a6824e' },
    { id: 'auburn-copper', label: 'Auburn', hex: '#783823' },
    { id: 'raven-black', label: 'Raven Black', hex: '#151214' },
  ];

  const NOSE_SHAPES = [
    { id: 'delicate', label: 'Delicate Straight', width: 0.85, tipLift: 0.05 },
    { id: 'classic', label: 'Classic Aristocrat', width: 1.0, tipLift: 0.0 },
    { id: 'aquiline', label: 'Sculpted Aquiline', width: 0.94, tipLift: -0.05 },
    { id: 'button', label: 'Soft Button', width: 1.0, tipLift: 0.1 },
    { id: 'sculpted', label: 'Chiseled Bridge', width: 0.9, tipLift: 0.02 },
    { id: 'upturned-pixie', label: 'Refined Ski-Slope', width: 0.88, tipLift: 0.14 },
  ];

  const LIP_SHAPES = [
    { id: 'cupid-bow', label: 'Defined Cupid Bow', arch: 1.18, width: 0.96 },
    { id: 'full-plush', label: 'Plush Velvet', arch: 0.96, width: 1.04 },
    { id: 'rosebud', label: 'Petite Rosebud', arch: 1.08, width: 0.86 },
    { id: 'wide-smile', label: 'Radiant Wide', arch: 0.88, width: 1.10 },
    { id: 'sculpted-matte', label: 'Sculpted Couture', arch: 1.12, width: 1.0 },
    { id: 'heart-pout', label: 'Heart Doll Pout', arch: 1.26, width: 0.92 },
  ];

  const JAW_SHAPES = [
    { id: 'oval-soft', label: 'Soft Oval', chinRatio: 0.52, jawFlare: 0.82 },
    { id: 'heart-taper', label: 'Heart Taper', chinRatio: 0.4, jawFlare: 0.85 },
    { id: 'sculpted-square', label: 'Regal Square', chinRatio: 0.62, jawFlare: 0.9 },
    { id: 'diamond-high', label: 'High Cheekbone', chinRatio: 0.45, jawFlare: 0.78 },
  ];

  const EYELINER_STYLES = [
    { id: 'none', label: 'Bare Lash' },
    { id: 'tightline-soft', label: 'Soft Tightline' },
    { id: 'classic-wing', label: 'Parisian Wing' },
    { id: 'smoky-kohl', label: 'Smoky Kohl' },
    { id: 'editorial-flick', label: 'Gala Graphic Flick' },
  ];

  const EYESHADOW_PALETTES = [
    { id: 'none', label: 'Bare Lid', hex: '#d7b4a0', alpha: 0 },
    { id: 'champagne', label: 'Champagne Gold', hex: '#d8b57d', alpha: 0.44 },
    { id: 'rose-gold', label: 'Rose Silk', hex: '#c87e8d', alpha: 0.46 },
    { id: 'soft-mauve', label: 'Soft Mauve Dust', hex: '#b68492', alpha: 0.46 },
    { id: 'cut-crease-glam', label: 'Cut-Crease Glam', hex: '#8e624c', alpha: 0.56 },
    { id: 'bronze-smoke', label: 'Bronze Smoke', hex: '#7a5241', alpha: 0.52 },
    { id: 'plum-velvet', label: 'Plum Intrigue', hex: '#6c3b5c', alpha: 0.52 },
    { id: 'midnight', label: 'Riviera Midnight', hex: '#344163', alpha: 0.52 },
  ];

  const LIPSTICK_SHADES = [
    { id: 'natural', label: 'Natural Tint', hex: '#cc7b7e', gloss: 0.25 },
    { id: 'bare-rose', label: 'Bare Satin Rose', hex: '#cc7b86', gloss: 0.38 },
    { id: 'petal-pink', label: 'Versailles Petal', hex: '#d46f89', gloss: 0.48 },
    { id: 'berry-crush', label: 'Plush Berry Crush', hex: '#9e334e', gloss: 0.42 },
    { id: 'terracotta-rose', label: 'Warm Terracotta', hex: '#b85c50', gloss: 0.36 },
    { id: 'crimson-velvet', label: 'Royal Crimson', hex: '#a62639', gloss: 0.28 },
    { id: 'burgundy-wine', label: 'Scandal Wine', hex: '#6e1c30', gloss: 0.24 },
    { id: 'mocha-satin', label: 'Chai Cashmere', hex: '#965c52', gloss: 0.34 },
    { id: 'coral-riviera', label: 'Riviera Coral', hex: '#cf5a52', gloss: 0.5 },
    { id: 'plum-noir', label: 'Plum Noir', hex: '#4a1524', gloss: 0.34 },
    { id: 'chocolate-nude', label: 'Chocolate Satin', hex: '#7a453c', gloss: 0.45 },
  ];

  const HIGHLIGHTERS = [
    { id: 'none', label: 'Natural Matte', hex: '#fff7ea', alpha: 0 },
    { id: 'pearl-glow', label: 'Pearl Glow', hex: '#fff4f6', alpha: 0.42 },
    { id: 'champagne-beam', label: 'Champagne Beam', hex: '#fff0d6', alpha: 0.48 },
    { id: 'rose-quartz', label: 'Rose Quartz Gleam', hex: '#ffe3ec', alpha: 0.44 },
    { id: 'gold-leaf', label: 'Gold Leaf', hex: '#ffe3a8', alpha: 0.48 },
  ];

  const FACIAL_HAIR_STYLES = [
    { id: 'none', label: 'Clean Shaven' },
    { id: 'goatee-stache', label: 'Mustache & Goatee' },
    { id: 'light-stubble', label: 'Designer Stubble' },
    { id: 'trimmed-beard', label: 'Sculpted Full Beard' },
  ];

  const BODY_HAIR_STYLES = [
    { id: 'none', label: 'Smooth Skin' },
    { id: 'light-chest', label: 'Light Hair' },
    { id: 'full-chest', label: 'Full Natural' },
  ];

  const HAIR_STYLES = [
    { id: 'regal-waves', category: 'long', label: 'Versailles Waves', desc: 'Cascading royal curls past the shoulders' },
    { id: 'silk-straight', category: 'long', label: 'Long Silk Part', desc: 'Sleek waist-grazing middle part' },
    { id: 'mermaid-curls', category: 'long', label: 'Riviera Waterfall', desc: 'Voluminous billowing princess curls' },
    { id: 'side-swept-curls', category: 'long', label: 'Gala Side Curls', desc: 'Lush volume swept over one shoulder' },
    { id: 'half-up-ribbon', category: 'long', label: 'Half-Up Royal', desc: 'Lifted half-crown with flowing waves' },
    { id: 'hollywood-blowout', category: 'long', label: 'Couture Blowout', desc: 'Bouncy layered salon waves' },
    { id: 'boho-half-tendrils', category: 'long', label: 'Boho Half-Up Waves', desc: 'Long waves with wispy face-framing tendrils' },
    { id: 'glossy-spiral-curls', category: 'long', label: 'Glossy Spiral Curls', desc: 'Rich spiral ringlets with swoop bang' },
    { id: 'box-braids', category: 'long', label: 'Long Box Braids', desc: 'Layered waist-length sculpted braids' },
    { id: 'marie-updo', category: 'updo', label: 'Court Chignon', desc: 'Sculpted royal updo with framing tendrils' },
    { id: 'braided-crown', category: 'updo', label: 'Imperial Plaits', desc: 'Woven royal halo braid & twin plaits' },
    { id: 'sleek-ponytail', category: 'updo', label: 'Runway High Pony', desc: 'Lifted crown tail with sculpted waves' },
    { id: 'romantic-bun', category: 'updo', label: 'Château Low Bun', desc: 'Soft parted chignon with loose wisps' },
    { id: 'milkmaid-braids', category: 'updo', label: 'Double Woven Crown', desc: 'Twinned braided crest around the head' },
    { id: 'twin-buns-curled', category: 'updo', label: 'Curled Twin Puffs', desc: 'Playful half-up space buns with bouncy curls' },
    { id: 'messy-high-halfbun', category: 'updo', label: 'Messy High Half-Bun', desc: 'Edgy top-knot with sleek long side tendrils' },
    { id: 'braided-pigtails', category: 'updo', label: 'Braided Pigtails', desc: 'Twin low braided pigtails with pastel satin ribbons' },
    { id: 'french-twist', category: 'updo', label: 'Classic French Twist', desc: 'Sleek sculpted updo with rolled vertical seam' },
    { id: 'afro-puffs', category: 'updo', label: 'Coiled Crown Afro', desc: 'Voluminous sculpted natural curl crown' },
    { id: 'riviera-bob', category: 'short', label: 'Riviera French Bob', desc: 'Chic textured collar-length waves' },
    { id: 'couture-lob', category: 'short', label: 'Collarbone Lob', desc: 'Sleek angled long bob' },
    { id: 'wavy-curtain-shag', category: 'short', label: 'Curtain Layers', desc: 'Feathered shoulder-length layers' },
    { id: 'pixie-coiffure', category: 'short', label: 'Gamine Pixie', desc: 'Soft feathered crop framing cheekbones' },
    { id: 'slick-gala', category: 'short', label: 'Slicked-Back Gala', desc: 'Sleek editorial swept-back coiffure' },
    { id: 'sleek-tucked-bob', category: 'short', label: 'Tucked Chin Bob', desc: 'Glossy chin-length bob tucked behind ears' },
    { id: 'honey-curtain-shag', category: 'short', label: 'Curly Curtain Shag', desc: 'Voluminous layered curls with curtain fringe' },
    { id: 'male-curl-fringe', category: 'short', label: 'Textured Curl Fringe', desc: 'Tapered crop with wavy curls falling forward' },
    { id: 'undercut-fade', category: 'short', label: 'Tailored Undercut', desc: 'Clean tapered sides with sculpted top wave' },
  ];

  const HAIR_COLOR_PRESETS = [
    { id: 'champagne-blonde', label: 'Champagne Blonde', root: '#a9854c', tip: '#e9d39c', highlight: '#fff2cf' },
    { id: 'golden-blonde', label: 'Honey Gold', root: '#9c7838', tip: '#e3bd72', highlight: '#fff0be' },
    { id: 'honey-caramel', label: 'Honey Balayage', root: '#6c482c', tip: '#cfa069', highlight: '#f2cb97' },
    { id: 'chestnut', label: 'Chestnut Silk', root: '#4a2b1c', tip: '#7a4d34', highlight: '#aa7755' },
    { id: 'espresso-dark', label: 'Deep Espresso', root: '#241714', tip: '#3d2822', highlight: '#6b4d42' },
    { id: 'raven-noir', label: 'Raven Noir', root: '#19151c', tip: '#2f2836', highlight: '#5d536b' },
    { id: 'auburn-copper', label: 'Royal Auburn', root: '#6f291b', tip: '#ba5231', highlight: '#e68857' },
    { id: 'ginger-copper', label: 'Vivid Ginger', root: '#7c2e16', tip: '#c4572c', highlight: '#eb8f5e' },
    { id: 'strawb-blonde', label: 'Strawberry Rose', root: '#a26346', tip: '#e2a386', highlight: '#ffd5bf' },
    { id: 'platinum-ice', label: 'Nordic Platinum', root: '#c4bfb8', tip: '#f3efe6', highlight: '#ffffff' },
    { id: 'silver-platinum', label: 'Silver Platinum', root: '#93919b', tip: '#e5e3eb', highlight: '#ffffff' },
    { id: 'salt-pepper', label: 'Salt & Pepper', root: '#38363c', tip: '#a6a4ad', highlight: '#e6e4ec' },
    { id: 'rosewood', label: 'Blush Rosewood', root: '#693c4a', tip: '#be7c8e', highlight: '#e7b1bf' },
    { id: 'burgundy', label: 'Velvet Burgundy', root: '#3c1622', tip: '#822741', highlight: '#b84c6a' },
    { id: 'pastel-pink', label: 'Cotton Candy', root: '#c77c9a', tip: '#f4b5cd', highlight: '#ffe1ed' },
    { id: 'lavender-mist', label: 'Lavender Haze', root: '#6a588a', tip: '#b39ddb', highlight: '#e3d5ff' },
    { id: 'midnight-blue', label: 'Sapphire Ink', root: '#182442', tip: '#315496', highlight: '#7da8f0' },
    { id: 'emerald-mermaid', label: 'Riviera Emerald', root: '#153b36', tip: '#2e7d6c', highlight: '#7fd1bc' },
  ];

  const FACE_SLIDER_LIMITS = {
    eyeSize: { label: 'Eye Size', min: 0.85, max: 1.18, step: 0.01, default: 1.0 },
    eyeSpacing: { label: 'Eye Spacing', min: 0.88, max: 1.14, step: 0.01, default: 1.0 },
    eyeTilt: { label: 'Eye Tilt', min: -0.18, max: 0.18, step: 0.01, default: 0.0 },
    foreheadHeight: { label: 'Forehead Height', min: 0.88, max: 1.14, step: 0.01, default: 1.0 },
    noseLength: { label: 'Nose Length', min: 0.85, max: 1.15, step: 0.01, default: 1.0 },
    bridgeWidth: { label: 'Bridge Width', min: 0.78, max: 1.24, step: 0.01, default: 1.0 },
    noseBridge: { label: 'Nose Bridge Curve', min: 0.84, max: 1.18, step: 0.01, default: 1.0 },
    noseTipSize: { label: 'Nose Tip Size', min: 0.78, max: 1.25, step: 0.01, default: 1.0 },
    noseTipLift: { label: 'Nose Tip Lift', min: -0.14, max: 0.16, step: 0.01, default: 0.0 },
    noseWidth: { label: 'Nostril Width', min: 0.80, max: 1.20, step: 0.01, default: 1.0 },
    lipFullness: { label: 'Lip Fullness', min: 0.84, max: 1.24, step: 0.01, default: 1.0 },
    lipWidth: { label: 'Lip Width', min: 0.84, max: 1.18, step: 0.01, default: 1.0 },
    cupidsBow: { label: "Cupid's Bow", min: 0.72, max: 1.38, step: 0.02, default: 1.0 },
    smileLift: { label: 'Smile Lift', min: -0.10, max: 0.22, step: 0.01, default: 0.02 },
    jawWidth: { label: 'Jaw Width', min: 0.86, max: 1.14, step: 0.01, default: 1.0 },
    chinLength: { label: 'Chin Length', min: 0.86, max: 1.16, step: 0.01, default: 1.0 },
    cheekbones: { label: 'Cheekbones', min: 0.86, max: 1.16, step: 0.01, default: 1.0 },
    earSize: { label: 'Ear Scale', min: 0.85, max: 1.20, step: 0.01, default: 1.0 },
    browThickness: { label: 'Brow Thickness', min: 0.72, max: 1.42, step: 0.02, default: 1.0 },
    browHeight: { label: 'Brow Height', min: 0.85, max: 1.18, step: 0.01, default: 1.0 },
    browArch: { label: 'Brow Arch', min: 0.70, max: 1.40, step: 0.02, default: 1.0 },
    browSpacing: { label: 'Inner Brow Gap', min: 0.85, max: 1.18, step: 0.01, default: 1.0 },
    browTilt: { label: 'Brow Tilt', min: -0.14, max: 0.14, step: 0.01, default: 0.0 },
  };

  function clamp(val, min, max) {
    const n = Number(val);
    if (!Number.isFinite(n)) return min;
    return Math.max(min, Math.min(max, n));
  }

  function normalizeHex(hex, fallback) {
    const raw = String(hex || '').trim();
    if (/^#[0-9a-fA-F]{6}$/.test(raw)) return raw.toLowerCase();
    if (/^#[0-9a-fA-F]{3}$/.test(raw)) {
      return ('#' + raw[1] + raw[1] + raw[2] + raw[2] + raw[3] + raw[3]).toLowerCase();
    }
    return (fallback || '#b88938').toLowerCase();
  }

  function hexToRgb(hex) {
    const clean = normalizeHex(hex, '#000000').slice(1);
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }

  function rgbToHex(r, g, b) {
    function part(v) {
      return Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0');
    }
    return '#' + part(r) + part(g) + part(b);
  }

  function mixHex(hexA, hexB, t) {
    const ratio = clamp(t, 0, 1);
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    return rgbToHex(
      a.r + (b.r - a.r) * ratio,
      a.g + (b.g - a.g) * ratio,
      a.b + (b.b - a.b) * ratio
    );
  }

  function rgba(hex, alpha) {
    const c = hexToRgb(hex);
    return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + clamp(alpha, 0, 1).toFixed(3) + ')';
  }

  function hslToHex(h, s, l) {
    const hue = ((Number(h) % 360) + 360) % 360;
    const sat = clamp(s, 0, 100) / 100;
    const lig = clamp(l, 0, 100) / 100;
    const k = function (n) {
      return (n + hue / 30) % 12;
    };
    const a = sat * Math.min(lig, 1 - lig);
    const f = function (n) {
      return lig - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    };
    return rgbToHex(f(0) * 255, f(8) * 255, f(4) * 255);
  }

  function hexToHsl(hex) {
    const rgb = hexToRgb(hex);
    const r = rgb.r / 255;
    const g = rgb.g / 255;
    const b = rgb.b / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
    }
    return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
  }

  function findById(list, id, fallbackIdx) {
    return (
      list.find(function (item) {
        return item.id === id;
      }) || list[fallbackIdx || 0]
    );
  }

  function clampLook(raw) {
    const src = raw || {};
    const skinObj = findById(SKIN_TONES, src.skinToneId, 2);
    const undertoneObj = findById(UNDERTONES, src.undertone || skinObj.undertone, 1);
    const hairPreset = findById(HAIR_COLOR_PRESETS, src.hairPresetId, 0);

    const rawSliders = src.faceSliders || {};
    const faceSliders = {};
    Object.keys(FACE_SLIDER_LIMITS).forEach(function (key) {
      const lim = FACE_SLIDER_LIMITS[key];
      const def = lim.default !== undefined ? lim.default : 1.0;
      const val = rawSliders[key] !== undefined ? rawSliders[key] : def;
      faceSliders[key] = Number(clamp(val, lim.min, lim.max).toFixed(2));
    });

    const isMale = src.gender === 'male';
    const hairRoot = normalizeHex(src.hairRootHex, hairPreset.root);
    const hairTip = normalizeHex(src.hairTipHex, hairPreset.tip);
    const hairHighlight = normalizeHex(src.hairHighlightHex, hairPreset.highlight);
    const browColorHex = normalizeHex(src.browColorHex, hairRoot);
    const eyeObj = findById(EYE_COLORS, src.eyeColorId, 0);

    const resolvedSkinDetail = findById(SKIN_DETAILS, src.skinDetail, 0).id;
    const resolvedScar = findById(SCAR_STYLES, src.scar, 0).id;
    const rawBodyScar = src.bodyScar !== undefined ? src.bodyScar : (resolvedScar === 'collar-mark' ? 'collar-mark' : 'none');
    const rawBodyVitiligo = src.bodyVitiligo !== undefined ? src.bodyVitiligo : (resolvedSkinDetail === 'vitiligo' ? 'editorial-bi-tone' : 'none');

    return {
      gender: isMale ? 'male' : 'female',
      skinToneId: skinObj.id,
      undertone: undertoneObj.id,
      skinFinish: findById(SKIN_FINISHES, src.skinFinish, 0).id,
      bodyGlow: findById(BODY_GLOW_STYLES, src.bodyGlow, 0).id,
      bodyFreckles: findById(BODY_FRECKLE_STYLES, src.bodyFreckles, 0).id,
      bodyScar: findById(BODY_SCAR_STYLES, rawBodyScar, 0).id,
      bodyVitiligo: findById(BODY_VITILIGO_STYLES, rawBodyVitiligo, 0).id,
      freckles: findById(FRECKLE_STYLES, src.freckles, 0).id,
      mole: findById(MOLE_STYLES, src.mole, 0).id,
      blush: findById(BLUSH_STYLES, src.blush, 1).id,
      blushPlacement: findById(BLUSH_PLACEMENTS, src.blushPlacement, 0).id,
      blushIntensity: Number(clamp(src.blushIntensity !== undefined ? src.blushIntensity : (isMale ? 0.22 : 0.45), 0, 1).toFixed(2)),
      contourStyle: findById(CONTOUR_STYLES, src.contourStyle, isMale ? 1 : 2).id,
      contourIntensity: Number(clamp(src.contourIntensity !== undefined ? src.contourIntensity : (isMale ? 0.28 : 0.42), 0, 1).toFixed(2)),
      scar: resolvedScar,
      skinDetail: resolvedSkinDetail,
      tattoo: findById(TATTOOS, src.tattoo, 0).id,
      facialHair: findById(FACIAL_HAIR_STYLES, src.facialHair, 0).id,
      chestHair: findById(BODY_HAIR_STYLES, src.chestHair, 0).id,
      armHair: findById(BODY_HAIR_STYLES, src.armHair, 0).id,
      legHair: findById(BODY_HAIR_STYLES, src.legHair, 0).id,
      earShape: findById(EAR_SHAPES, src.earShape, 0).id,
      teethStyle: findById(TEETH_STYLES, src.teethStyle, 0).id,
      lashStyle: findById(LASH_STYLES, src.lashStyle, isMale ? 0 : 2).id,
      mascaraLevel: findById(MASCARA_LEVELS, src.mascaraLevel, isMale ? 0 : 1).id,
      walkStyle: findById(WALK_STYLES, src.walkStyle, isMale ? 2 : 0).id,
      eyeShape: findById(EYE_SHAPES, src.eyeShape, 0).id,
      eyeColorId: eyeObj.id,
      eyeColorHex: normalizeHex(src.eyeColorHex, eyeObj.hex),
      pupilShape: findById(PUPIL_SHAPES, src.pupilShape, 0).id,
      eyeDepth: Number(clamp(src.eyeDepth !== undefined ? src.eyeDepth : 0.55, 0, 1).toFixed(2)),
      browStyle: findById(BROW_STYLES, src.browStyle, 0).id,
      browColorHex: browColorHex,
      noseShape: findById(NOSE_SHAPES, src.noseShape, 1).id,
      lipShape: findById(LIP_SHAPES, src.lipShape, 0).id,
      jawShape: findById(JAW_SHAPES, src.jawShape, 0).id,
      eyeliner: findById(EYELINER_STYLES, src.eyeliner, isMale ? 0 : 2).id,
      eyeshadow: findById(EYESHADOW_PALETTES, src.eyeshadow, isMale ? 0 : 1).id,
      lipstick: findById(LIPSTICK_SHADES, src.lipstick, isMale ? 0 : 1).id,
      lipFinish: findById(LIP_FINISHES, src.lipFinish, isMale ? 2 : 0).id,
      highlighter: findById(HIGHLIGHTERS, src.highlighter, 1).id,
      highlightIntensity: Number(clamp(src.highlightIntensity !== undefined ? src.highlightIntensity : (isMale ? 0.24 : 0.56), 0, 1).toFixed(2)),
      laidEdges: findById(LAID_EDGE_STYLES, src.laidEdges, isMale ? 0 : 1).id,
      hairStyle: findById(HAIR_STYLES, src.hairStyle, 0).id,
      hairPresetId: hairPreset.id,
      hairRootHex: hairRoot,
      hairTipHex: hairTip,
      hairHighlightHex: hairHighlight,
      hairBlend: Number(clamp(src.hairBlend !== undefined ? src.hairBlend : 0.55, 0, 1).toFixed(2)),
      hairHighlightStrength: Number(
        clamp(src.hairHighlightStrength !== undefined ? src.hairHighlightStrength : 0.65, 0, 1).toFixed(2)
      ),
      faceSliders: faceSliders,
    };
  }

  function createDefaultLook() {
    return clampLook({
      skinToneId: 'peach-ivory',
      undertone: 'warm',
      skinFinish: 'satin',
      bodyGlow: 'soft-lotion',
      bodyFreckles: 'none',
      bodyScar: 'none',
      bodyVitiligo: 'none',
      freckles: 'none',
      mole: 'none',
      blush: 'soft-rose',
      blushPlacement: 'draped',
      blushIntensity: 0.48,
      contourStyle: 'soft-sculpt',
      contourIntensity: 0.42,
      scar: 'none',
      eyeShape: 'almond',
      eyeColorId: 'sapphire',
      eyeColorHex: '#3b6ca8',
      pupilShape: 'round',
      eyeDepth: 0.55,
      lashStyle: 'wispy-mink',
      mascaraLevel: 'lush',
      browStyle: 'arched',
      noseShape: 'classic',
      lipShape: 'cupid-bow',
      lipFinish: 'gloss',
      jawShape: 'heart-taper',
      eyeliner: 'classic-wing',
      eyeshadow: 'champagne',
      lipstick: 'bare-rose',
      highlighter: 'pearl-glow',
      highlightIntensity: 0.56,
      laidEdges: 'soft-baby-hairs',
      hairStyle: 'regal-waves',
      hairPresetId: 'champagne-blonde',
      hairRootHex: '#a9854c',
      hairTipHex: '#e9d39c',
      hairHighlightHex: '#fff2cf',
      hairBlend: 0.52,
      hairHighlightStrength: 0.68,
      faceSliders: {
        eyeSize: 1.04,
        eyeSpacing: 1.0,
        eyeTilt: -0.02,
        foreheadHeight: 1.0,
        noseLength: 0.98,
        noseWidth: 0.96,
        noseBridge: 1.0,
        lipFullness: 1.05,
        lipWidth: 1.0,
        cupidsBow: 1.06,
        smileLift: 0.03,
        jawWidth: 0.96,
        chinLength: 1.0,
        cheekbones: 1.05,
      },
    });
  }

  function getSkinPalette(lookConfig) {
    const cfg = clampLook(lookConfig);
    const tone = findById(SKIN_TONES, cfg.skinToneId, 2);
    const under = findById(UNDERTONES, cfg.undertone, 1);
    const highObj = findById(HIGHLIGHTERS, cfg.highlighter, 0);

    return {
      isMale: cfg.gender === 'male',
      base: mixHex(tone.base, under.shiftHex, under.weight),
      shadow: mixHex(tone.shadow, under.shiftHex, under.weight * 0.6),
      highlight: mixHex(tone.highlight, under.shiftHex, under.weight * 0.5),
      blushTint: tone.blush,
      lipNatural: mixHex(tone.shadow, '#bc5d66', 0.48),
      highlighterHex: (highObj && highObj.alpha > 0 ? highObj.hex : tone.highlight),
      highlightIntensity: cfg.highlightIntensity !== undefined ? cfg.highlightIntensity : 0.56,
      skinFinish: cfg.skinFinish || 'satin',
      skinDetail: cfg.skinDetail || 'smooth',
      bodyGlow: cfg.bodyGlow || 'none',
      bodyFreckles: cfg.bodyFreckles || 'none',
      bodyScar: cfg.bodyScar || 'none',
      bodyVitiligo: cfg.bodyVitiligo || 'none',
    };
  }

  function makeHairGradient(ctx, look, topY, botY) {
    const grad = ctx.createLinearGradient(0, topY, 0, botY);
    const blend = clamp(look.hairBlend, 0.08, 0.92);
    const mid = mixHex(look.hairRootHex, look.hairTipHex, 0.54);
    grad.addColorStop(0, look.hairRootHex);
    grad.addColorStop(clamp(blend * 0.58, 0.05, 0.7), look.hairRootHex);
    grad.addColorStop(clamp(blend + (1 - blend) * 0.35, 0.25, 0.9), mid);
    grad.addColorStop(1, look.hairTipHex);
    return grad;
  }

  /**
   * Paints a flowing sculpted S-wave hair lock with shadow, gradient body & silk highlight.
   */
  function drawWaveLock(ctx, x0, y0, cx1, cy1, cx2, cy2, x1, y1, widthStart, widthEnd, grad, deepShadow, highlightHex, hlStrength) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Under-shadow depth
    ctx.strokeStyle = rgba(deepShadow, 0.42);
    ctx.lineWidth = widthStart * 1.14;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.bezierCurveTo(cx1, cy1, cx2, cy2, x1, y1);
    ctx.stroke();

    // Main lock gradient body (tapered by drawing outer + tip stroke)
    ctx.strokeStyle = grad;
    ctx.lineWidth = (widthStart + widthEnd) * 0.5;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.bezierCurveTo(cx1, cy1, cx2, cy2, x1, y1);
    ctx.stroke();

    // Fine internal strand contour
    ctx.strokeStyle = rgba(deepShadow, 0.26);
    ctx.lineWidth = Math.max(1, widthEnd * 0.24);
    ctx.beginPath();
    ctx.moveTo(x0 + widthStart * 0.14, y0);
    ctx.bezierCurveTo(cx1 + widthStart * 0.16, cy1, cx2 - widthEnd * 0.16, cy2, x1, y1);
    ctx.stroke();

    // Specular silk highlight ribbon
    if (hlStrength > 0.04) {
      ctx.strokeStyle = rgba(highlightHex, hlStrength * 0.56);
      ctx.lineWidth = Math.max(1.2, widthStart * 0.22);
      ctx.beginPath();
      ctx.moveTo(x0 - widthStart * 0.1, y0 + 2);
      ctx.bezierCurveTo(cx1 - widthStart * 0.14, cy1, cx2 + widthEnd * 0.1, cy2, x1 - widthEnd * 0.1, y1 - 3);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawHairBack(ctx, rig, lookConfig) {
    const look = clampLook(lookConfig);
    const hc = rig.joints.headCenter;
    const hr = rig.headR;
    const j = rig.joints;
    const f = rig.fit;

    const deepShadow = mixHex(look.hairRootHex, '#120a0d', 0.55);
    const style = look.hairStyle;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const topY = hc.y - hr * 1.3;
    const farBot = j.waistL.y + hr * 1.4;
    const grad = makeHairGradient(ctx, look, topY, farBot);

    if (style === 'regal-waves') {
      const botY = j.bustY + hr * 2.7;
      const spread = Math.max(hr * 1.9, f.shoulderHalf * 1.04);

      // Deep shaded under-curtain behind shoulders
      ctx.fillStyle = deepShadow;
      ctx.beginPath();
      ctx.moveTo(hc.x - hr * 1.24, hc.y - hr * 0.15);
      ctx.bezierCurveTo(hc.x - spread * 1.06, j.shoulderL.y - hr * 0.1, hc.x - spread * 0.98, botY - hr * 0.6, hc.x - spread * 0.8, botY);
      ctx.quadraticCurveTo(hc.x, botY + hr * 0.45, hc.x + spread * 0.8, botY);
      ctx.bezierCurveTo(hc.x + spread * 0.98, botY - hr * 0.6, hc.x + spread * 1.06, j.shoulderR.y - hr * 0.1, hc.x + hr * 1.24, hc.y - hr * 0.15);
      ctx.closePath();
      ctx.fill();

      // Cascading golden S-curl layers on both sides
      [-1, 1].forEach(function (side) {
        drawWaveLock(
          ctx,
          hc.x + side * hr * 0.95,
          hc.y - hr * 0.25,
          hc.x + side * spread * 0.98,
          j.neckBase.y + hr * 0.4,
          hc.x + side * spread * 0.68,
          j.bustY + hr * 0.6,
          hc.x + side * spread * 0.84,
          botY - hr * 0.2,
          hr * 0.58,
          hr * 0.34,
          grad,
          deepShadow,
          look.hairHighlightHex,
          look.hairHighlightStrength
        );
        drawWaveLock(
          ctx,
          hc.x + side * hr * 1.08,
          hc.y + hr * 0.1,
          hc.x + side * spread * 1.12,
          j.shoulderL.y + hr * 0.6,
          hc.x + side * spread * 0.88,
          j.bustY + hr * 1.2,
          hc.x + side * spread * 0.56,
          botY - hr * 0.45,
          hr * 0.46,
          hr * 0.24,
          grad,
          deepShadow,
          look.hairHighlightHex,
          look.hairHighlightStrength
        );
      });
    } else if (style === 'silk-straight') {
      const botY = j.waistL.y + hr * 0.65;
      const w = Math.max(hr * 1.48, f.shoulderHalf * 0.86);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(hc.x - hr * 1.15, hc.y - hr * 0.28);
      ctx.bezierCurveTo(hc.x - w * 1.02, j.shoulderL.y, hc.x - w * 1.04, botY * 0.7, hc.x - w * 0.92, botY);
      ctx.quadraticCurveTo(hc.x, botY + hr * 0.25, hc.x + w * 0.92, botY);
      ctx.bezierCurveTo(hc.x + w * 1.04, botY * 0.7, hc.x + w * 1.02, j.shoulderR.y, hc.x + hr * 1.15, hc.y - hr * 0.28);
      ctx.closePath();
      ctx.fill();

      // Sleek vertical silk sheen ribbons
      if (look.hairHighlightStrength > 0.04) {
        ctx.strokeStyle = rgba(look.hairHighlightHex, look.hairHighlightStrength * 0.44);
        ctx.lineWidth = hr * 0.14;
        [-0.78, -0.45, 0.45, 0.78].forEach(function (rx) {
          ctx.beginPath();
          ctx.moveTo(hc.x + rx * hr * 1.25, hc.y + hr * 0.2);
          ctx.lineTo(hc.x + rx * w * 0.82, botY - hr * 0.4);
          ctx.stroke();
        });
      }
    } else if (style === 'marie-updo') {
      // High voluminous Versailles chignon crown
      ctx.fillStyle = deepShadow;
      ctx.beginPath();
      ctx.ellipse(hc.x, hc.y - hr * 1.14, hr * 1.06, hr * 0.82, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(hc.x, hc.y - hr * 1.18, hr * 0.98, hr * 0.74, 0, 0, Math.PI * 2);
      ctx.fill();

      // Delicate ringlet tendrils behind shoulders
      [-1, 1].forEach(function (side) {
        drawWaveLock(
          ctx,
          hc.x + side * hr * 0.86,
          hc.y + hr * 0.2,
          hc.x + side * hr * 1.18,
          j.neckBase.y + hr * 0.2,
          hc.x + side * hr * 0.74,
          j.shoulderL.y + hr * 0.25,
          hc.x + side * hr * 0.96,
          j.shoulderL.y + hr * 1.05,
          hr * 0.24,
          hr * 0.11,
          grad,
          deepShadow,
          look.hairHighlightHex,
          look.hairHighlightStrength
        );
      });
    } else if (style === 'riviera-bob') {
      const botY = j.neckBase.y + hr * 0.92;
      [-1, 1].forEach(function (side) {
        drawWaveLock(
          ctx,
          hc.x + side * hr * 0.96,
          hc.y - hr * 0.2,
          hc.x + side * hr * 1.48,
          hc.y + hr * 0.55,
          hc.x + side * hr * 1.38,
          botY - hr * 0.35,
          hc.x + side * hr * 0.88,
          botY,
          hr * 0.52,
          hr * 0.32,
          grad,
          deepShadow,
          look.hairHighlightHex,
          look.hairHighlightStrength
        );
      });
    } else if (style === 'braided-crown') {
      // Sculpted braided updo + symmetrical woven shoulder plaits (like Screenshot 4!)
      ctx.fillStyle = deepShadow;
      ctx.beginPath();
      ctx.ellipse(hc.x, hc.y - hr * 0.35, hr * 1.15, hr * 1.05, 0, 0, Math.PI * 2);
      ctx.fill();

      const botY = j.bustY + hr * 1.45;
      [-1, 1].forEach(function (side) {
        for (let i = 0; i < 6; i++) {
          const t = i / 5;
          const bx = hc.x + side * (hr * 0.92 + t * hr * 0.36);
          const by = j.chin.y + t * (botY - j.chin.y);
          const r = hr * (0.24 - t * 0.06);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(bx, by, r * 1.12, r * 0.82, side * 0.32, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = rgba(deepShadow, 0.45);
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });
    } else if (style === 'side-swept-curls') {
      const botY = j.bustY + hr * 2.55;
      drawWaveLock(
        ctx,
        hc.x - hr * 0.92,
        hc.y - hr * 0.1,
        hc.x - hr * 1.68,
        j.shoulderL.y + hr * 0.2,
        hc.x - hr * 1.44,
        j.bustY + hr * 0.8,
        hc.x - hr * 0.82,
        botY,
        hr * 0.72,
        hr * 0.36,
        grad,
        deepShadow,
        look.hairHighlightHex,
        look.hairHighlightStrength
      );
      drawWaveLock(
        ctx,
        hc.x - hr * 0.55,
        hc.y + hr * 0.45,
        hc.x - hr * 1.18,
        j.shoulderL.y + hr * 0.65,
        hc.x - hr * 1.02,
        j.bustY + hr * 1.25,
        hc.x - hr * 0.48,
        botY - hr * 0.3,
        hr * 0.54,
        hr * 0.28,
        grad,
        deepShadow,
        look.hairHighlightHex,
        look.hairHighlightStrength
      );
    } else if (style === 'sleek-ponytail') {
      const tailBot = j.bustY + hr * 1.9;
      drawWaveLock(
        ctx,
        hc.x + hr * 0.15,
        hc.y - hr * 1.05,
        hc.x + hr * 1.75,
        hc.y - hr * 0.3,
        hc.x + hr * 1.95,
        j.shoulderR.y + hr * 0.7,
        hc.x + hr * 1.12,
        tailBot,
        hr * 0.58,
        hr * 0.26,
        grad,
        deepShadow,
        look.hairHighlightHex,
        look.hairHighlightStrength
      );
    } else if (style === 'mermaid-curls' || style === 'half-up-ribbon' || style === 'hollywood-blowout') {
      const botY = j.waistL.y + (style === 'mermaid-curls' ? hr * 1.1 : hr * 0.4);
      const spread = Math.max(hr * 2.05, f.shoulderHalf * 1.12);
      ctx.fillStyle = deepShadow;
      ctx.beginPath();
      ctx.moveTo(hc.x - hr * 1.25, hc.y - hr * 0.15);
      ctx.bezierCurveTo(hc.x - spread * 1.08, j.shoulderL.y, hc.x - spread * 1.05, botY * 0.72, hc.x - spread * 0.82, botY);
      ctx.quadraticCurveTo(hc.x, botY + hr * 0.55, hc.x + spread * 0.82, botY);
      ctx.bezierCurveTo(hc.x + spread * 1.05, botY * 0.72, hc.x + spread * 1.08, j.shoulderR.y, hc.x + hr * 1.25, hc.y - hr * 0.15);
      ctx.closePath();
      ctx.fill();

      [-1, 1].forEach(function (side) {
        drawWaveLock(
          ctx,
          hc.x + side * hr * 0.92,
          hc.y - hr * 0.25,
          hc.x + side * spread * 1.04,
          j.shoulderL.y + hr * 0.2,
          hc.x + side * spread * 0.72,
          j.bustY + hr * 0.9,
          hc.x + side * spread * 0.88,
          botY - hr * 0.15,
          hr * 0.62,
          hr * 0.34,
          grad,
          deepShadow,
          look.hairHighlightHex,
          look.hairHighlightStrength
        );
        drawWaveLock(
          ctx,
          hc.x + side * hr * 0.65,
          hc.y + hr * 0.45,
          hc.x + side * spread * 0.88,
          j.bustY + hr * 0.3,
          hc.x + side * spread * 0.96,
          j.waistL.y,
          hc.x + side * spread * 0.55,
          botY - hr * 0.3,
          hr * 0.5,
          hr * 0.28,
          grad,
          deepShadow,
          look.hairHighlightHex,
          look.hairHighlightStrength
        );
      });

      if (style === 'half-up-ribbon') {
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(hc.x, hc.y - hr * 1.08, hr * 0.82, hr * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (style === 'romantic-bun' || style === 'milkmaid-braids') {
      // Soft low chignon at nape + wisps
      ctx.fillStyle = deepShadow;
      ctx.beginPath();
      ctx.ellipse(hc.x, j.neck.y + hr * 0.05, hr * 0.95, hr * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(hc.x, j.neck.y, hr * 0.86, hr * 0.54, 0, 0, Math.PI * 2);
      ctx.fill();
      [-1, 1].forEach(function (side) {
        drawWaveLock(
          ctx,
          hc.x + side * hr * 0.85,
          hc.y + hr * 0.15,
          hc.x + side * hr * 1.1,
          j.neckBase.y + hr * 0.15,
          hc.x + side * hr * 0.88,
          j.shoulderL.y + hr * 0.1,
          hc.x + side * hr * 0.96,
          j.shoulderL.y + hr * 0.65,
          hr * 0.2,
          hr * 0.09,
          grad,
          deepShadow,
          look.hairHighlightHex,
          look.hairHighlightStrength
        );
      });
    } else if (style === 'couture-lob' || style === 'wavy-curtain-shag') {
      const botY = j.shoulderL.y + hr * 0.58;
      [-1, 1].forEach(function (side) {
        drawWaveLock(
          ctx,
          hc.x + side * hr * 0.96,
          hc.y - hr * 0.2,
          hc.x + side * hr * 1.54,
          hc.y + hr * 0.65,
          hc.x + side * hr * 1.48,
          botY - hr * 0.25,
          hc.x + side * hr * 0.96,
          botY,
          hr * 0.56,
          hr * 0.3,
          grad,
          deepShadow,
          look.hairHighlightHex,
          look.hairHighlightStrength
        );
      });
    } else if (style === 'pixie-coiffure' || style === 'slick-gala' || style === 'male-curl-fringe') {
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(hc.x, hc.y - hr * 0.12, hr * 1.14, hr * 1.08, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (style === 'boho-half-tendrils' || style === 'glossy-spiral-curls') {
      const botY = j.bustY + hr * (style === 'glossy-spiral-curls' ? 2.85 : 2.65);
      const spread = Math.max(hr * 2.02, f.shoulderHalf * 1.08);
      ctx.fillStyle = deepShadow;
      ctx.beginPath();
      ctx.moveTo(hc.x - hr * 1.24, hc.y - hr * 0.15);
      ctx.bezierCurveTo(hc.x - spread * 1.08, j.shoulderL.y, hc.x - spread * 1.02, botY - hr * 0.55, hc.x - spread * 0.82, botY);
      ctx.quadraticCurveTo(hc.x, botY + hr * 0.5, hc.x + spread * 0.82, botY);
      ctx.bezierCurveTo(hc.x + spread * 1.02, botY - hr * 0.55, hc.x + spread * 1.08, j.shoulderR.y, hc.x + hr * 1.24, hc.y - hr * 0.15);
      ctx.closePath();
      ctx.fill();

      [-1, 1].forEach(function (side) {
        drawWaveLock(
          ctx,
          hc.x + side * hr * 0.94,
          hc.y - hr * 0.18,
          hc.x + side * spread * 1.06,
          j.shoulderL.y + hr * 0.2,
          hc.x + side * spread * 0.68,
          j.bustY + hr * 0.85,
          hc.x + side * spread * 0.86,
          botY - hr * 0.12,
          hr * 0.6,
          hr * 0.34,
          grad,
          deepShadow,
          look.hairHighlightHex,
          look.hairHighlightStrength
        );
        if (style === 'glossy-spiral-curls') {
          drawWaveLock(
            ctx,
            hc.x + side * hr * 0.66,
            hc.y + hr * 0.42,
            hc.x + side * spread * 0.96,
            j.bustY + hr * 0.45,
            hc.x + side * spread * 1.02,
            j.waistL.y,
            hc.x + side * spread * 0.52,
            botY - hr * 0.3,
            hr * 0.52,
            hr * 0.28,
            grad,
            deepShadow,
            look.hairHighlightHex,
            look.hairHighlightStrength
          );
        }
      });
    } else if (style === 'twin-buns-curled') {
      // Half-up playful space buns on top + bouncy mid-length curled curtain behind
      [-1, 1].forEach(function (side) {
        const bx = hc.x + side * hr * 0.84;
        const by = hc.y - hr * 1.04;
        ctx.fillStyle = deepShadow;
        ctx.beginPath();
        ctx.arc(bx, by + hr * 0.04, hr * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(bx, by, hr * 0.44, 0, Math.PI * 2);
        ctx.fill();
      });
      const botY = j.bustY + hr * 1.15;
      [-1, 1].forEach(function (side) {
        drawWaveLock(
          ctx,
          hc.x + side * hr * 0.96,
          hc.y - hr * 0.15,
          hc.x + side * hr * 1.56,
          j.neckBase.y + hr * 0.25,
          hc.x + side * hr * 1.48,
          botY - hr * 0.35,
          hc.x + side * hr * 0.98,
          botY,
          hr * 0.52,
          hr * 0.3,
          grad,
          deepShadow,
          look.hairHighlightHex,
          look.hairHighlightStrength
        );
      });
    } else if (style === 'messy-high-halfbun') {
      // High edgy messy top-knot + sleek dark curtain behind shoulders
      ctx.fillStyle = deepShadow;
      ctx.beginPath();
      ctx.ellipse(hc.x, hc.y - hr * 1.18, hr * 0.62, hr * 0.48, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(hc.x - hr * 0.04, hc.y - hr * 1.2, hr * 0.56, hr * 0.42, 0.08, 0, Math.PI * 2);
      ctx.fill();
      const botY = j.bustY + hr * 1.6;
      const w = Math.max(hr * 1.44, f.shoulderHalf * 0.84);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(hc.x - hr * 1.08, hc.y - hr * 0.2);
      ctx.bezierCurveTo(hc.x - w * 0.98, j.shoulderL.y, hc.x - w * 0.96, botY * 0.72, hc.x - w * 0.84, botY);
      ctx.quadraticCurveTo(hc.x, botY + hr * 0.22, hc.x + w * 0.84, botY);
      ctx.bezierCurveTo(hc.x + w * 0.96, botY * 0.72, hc.x + w * 0.98, j.shoulderR.y, hc.x + hr * 1.08, hc.y - hr * 0.2);
      ctx.closePath();
      ctx.fill();
    } else if (style === 'sleek-tucked-bob') {
      const botY = j.chin.y + hr * 0.38;
      [-1, 1].forEach(function (side) {
        drawWaveLock(
          ctx,
          hc.x + side * hr * 0.94,
          hc.y - hr * 0.28,
          hc.x + side * hr * 1.32,
          hc.y + hr * 0.38,
          hc.x + side * hr * 1.24,
          botY - hr * 0.22,
          hc.x + side * hr * 0.82,
          botY,
          hr * 0.42,
          hr * 0.22,
          grad,
          deepShadow,
          look.hairHighlightHex,
          look.hairHighlightStrength
        );
      });
    } else if (style === 'honey-curtain-shag') {
      const botY = j.shoulderL.y + hr * 0.85;
      [-1, 1].forEach(function (side) {
        drawWaveLock(
          ctx,
          hc.x + side * hr * 0.98,
          hc.y - hr * 0.2,
          hc.x + side * hr * 1.66,
          hc.y + hr * 0.55,
          hc.x + side * hr * 1.62,
          botY - hr * 0.3,
          hc.x + side * hr * 1.02,
          botY,
          hr * 0.62,
          hr * 0.34,
          grad,
          deepShadow,
          look.hairHighlightHex,
          look.hairHighlightStrength
        );
      });
    } else if (style === 'braided-pigtails') {
      const botY = j.bustY + hr * 0.92;
      ctx.fillStyle = deepShadow;
      ctx.beginPath();
      ctx.ellipse(hc.x, hc.y - hr * 0.2, hr * 1.08, hr * 0.92, 0, 0, Math.PI * 2);
      ctx.fill();
      [-1, 1].forEach(function (side) {
        const tieX = hc.x + side * hr * 0.94;
        const tieY = j.chin.y - hr * 0.14;
        // Pastel satin ribbon bow at top tie
        ctx.fillStyle = '#f5b8cd';
        ctx.beginPath();
        ctx.ellipse(tieX - hr * 0.14, tieY, hr * 0.18, hr * 0.1, -0.3, 0, Math.PI * 2);
        ctx.ellipse(tieX + hr * 0.14, tieY, hr * 0.18, hr * 0.1, 0.3, 0, Math.PI * 2);
        ctx.fill();
        // Woven pigtail braid segments
        for (let i = 0; i < 6; i++) {
          const t = i / 5;
          const bx = tieX + side * (t * hr * 0.32 + Math.sin(i * 1.6) * hr * 0.04);
          const by = tieY + hr * 0.14 + t * (botY - tieY);
          const r = hr * (0.21 - t * 0.06);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(bx, by, r * 1.05, r * 0.78, side * 0.24, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = rgba(deepShadow, 0.42);
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        // Bottom hair tie & fluffy tail tip
        const endX = tieX + side * hr * 0.32;
        const endY = botY + hr * 0.18;
        ctx.fillStyle = '#f5b8cd';
        ctx.beginPath();
        ctx.arc(endX, endY - hr * 0.08, hr * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(endX, endY + hr * 0.08, hr * 0.13, hr * 0.2, side * 0.12, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    ctx.restore();
  }

  function drawHeadAndFace(ctx, rig, lookConfig, options) {
    const look = clampLook(lookConfig);
    const skin = getSkinPalette(look);
    const fs = look.faceSliders;
    const age = rig.age || { jawSoftness: 1.0, cheekDepth: 0.15 };
    const jawObj = findById(JAW_SHAPES, look.jawShape, 0);
    const eyeObj = findById(EYE_SHAPES, look.eyeShape, 0);
    const noseObj = findById(NOSE_SHAPES, look.noseShape, 1);
    const lipObj = findById(LIP_SHAPES, look.lipShape, 0);
    const blushObj = findById(BLUSH_STYLES, look.blush, 1);
    const shadowObj = findById(EYESHADOW_PALETTES, look.eyeshadow, 1);
    const lipstickObj = findById(LIPSTICK_SHADES, look.lipstick, 1);
    const highObj = findById(HIGHLIGHTERS, look.highlighter, 1);

    const hc = rig.joints.headCenter;
    const hr = rig.headR;
    const opts = options || {};
    const blink = Boolean(opts.blink);

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // 1. Delicate Ears with Inner Shading
    [-1, 1].forEach(function (side) {
      const ex = hc.x + side * hr * 0.96;
      const ey = hc.y + hr * 0.08;
      ctx.fillStyle = skin.shadow;
      ctx.beginPath();
      ctx.ellipse(ex, ey, hr * 0.15, hr * 0.26, side * 0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = skin.base;
      ctx.beginPath();
      ctx.ellipse(ex - side * hr * 0.02, ey, hr * 0.11, hr * 0.21, side * 0.14, 0, Math.PI * 2);
      ctx.fill();
    });

    // 2. Sculpted Face Contour with Volumetric 3D-style Lighting (honoring foreheadHeight & chinLength)
    const cheekW = hr * (0.93 + (fs.cheekbones - 1) * 0.28);
    const jawW = hr * jawObj.jawFlare * fs.jawWidth * (0.94 + age.jawSoftness * 0.06);
    const chinW = hr * jawObj.chinRatio * fs.jawWidth * 0.42;
    const foreH = fs.foreheadHeight || 1.0;
    const chinL = fs.chinLength || 1.0;
    const topY = hc.y - hr * (1.04 * foreH);
    const chinY = hc.y + hr * (1.02 * chinL);

    const faceGrad = ctx.createRadialGradient(
      hc.x - hr * 0.22,
      hc.y - hr * 0.25,
      hr * 0.12,
      hc.x,
      hc.y + hr * 0.12,
      hr * 1.25
    );
    faceGrad.addColorStop(0, skin.highlight);
    faceGrad.addColorStop(0.58, skin.base);
    faceGrad.addColorStop(1, skin.shadow);

    ctx.fillStyle = faceGrad;
    ctx.beginPath();
    ctx.moveTo(hc.x, topY);
    ctx.bezierCurveTo(hc.x + hr * 0.78, topY, hc.x + cheekW, hc.y - hr * 0.24, hc.x + cheekW, hc.y + hr * 0.08);
    ctx.bezierCurveTo(hc.x + cheekW * 0.95, hc.y + hr * 0.45, hc.x + jawW, hc.y + hr * 0.74, hc.x + chinW, chinY - hr * 0.05);
    ctx.quadraticCurveTo(hc.x, chinY + hr * 0.05, hc.x - chinW, chinY - hr * 0.05);
    ctx.bezierCurveTo(hc.x - jawW, hc.y + hr * 0.74, hc.x - cheekW * 0.95, hc.y + hr * 0.45, hc.x - cheekW, hc.y + hr * 0.08);
    ctx.bezierCurveTo(hc.x - cheekW, hc.y - hr * 0.24, hc.x - hr * 0.78, topY, hc.x, topY);
    ctx.closePath();
    ctx.fill();

    // Soft jawline shadow edge (no harsh dark line)
    ctx.strokeStyle = rgba(skin.shadow, 0.45);
    ctx.lineWidth = Math.max(0.8, hr * 0.025);
    ctx.stroke();

    // Warm subsurface midface radiance + forehead/chin finish sheen
    const subWarmth = ctx.createRadialGradient(hc.x, hc.y + hr * 0.14, hr * 0.06, hc.x, hc.y + hr * 0.14, hr * 0.72);
    subWarmth.addColorStop(0, rgba(skin.blushTint, 0.14));
    subWarmth.addColorStop(0.65, rgba(skin.blushTint, 0.05));
    subWarmth.addColorStop(1, rgba(skin.blushTint, 0));
    ctx.fillStyle = subWarmth;
    ctx.beginPath();
    ctx.ellipse(hc.x, hc.y + hr * 0.14, hr * 0.68, hr * 0.56, 0, 0, Math.PI * 2);
    ctx.fill();

    const sFinish = look.skinFinish || 'satin';
    if (sFinish !== 'velvet') {
      const dewyA = sFinish === 'dewy' ? 0.28 : 0.14;
      const tZoneGlow = ctx.createRadialGradient(hc.x, hc.y - hr * 0.36, 1, hc.x, hc.y - hr * 0.36, hr * 0.34);
      tZoneGlow.addColorStop(0, rgba(skin.highlight, dewyA));
      tZoneGlow.addColorStop(1, rgba(skin.highlight, 0));
      ctx.fillStyle = tZoneGlow;
      ctx.beginPath();
      ctx.ellipse(hc.x, hc.y - hr * 0.38, hr * 0.30, hr * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Alpha CC Cheekbone Hollow, Temple & Jawline Contour
    const contourStyle = look.contourStyle || 'soft-sculpt';
    const cInt = look.contourIntensity !== undefined ? look.contourIntensity : 0.42;
    const glamBoost = contourStyle === 'chiseled-glam' ? 1.38 : contourStyle === 'none' ? 0.35 : 1.0;
    const contourAlpha = clamp((age.cheekDepth * 0.28 + (fs.cheekbones - 0.85) * 0.24 + (contourStyle === 'none' ? 0 : cInt * 0.46)) * glamBoost, 0.06, 0.42);
    if (contourStyle !== 'none' || age.cheekDepth > 0.12 || fs.cheekbones > 1.01) {
      [-1, 1].forEach(function (side) {
        const cxC = hc.x + side * cheekW * 0.62;
        const cyC = hc.y + hr * 0.33;
        const cg = ctx.createRadialGradient(cxC, cyC, 1, cxC, cyC, hr * 0.34);
        cg.addColorStop(0, rgba(mixHex(skin.shadow, '#4a261d', 0.25), contourAlpha));
        cg.addColorStop(1, rgba(skin.shadow, 0));
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.ellipse(cxC, cyC, hr * 0.34, hr * 0.13, side * -0.46, 0, Math.PI * 2);
        ctx.fill();

        if (contourStyle !== 'none' && cInt > 0.08) {
          const templeG = ctx.createRadialGradient(hc.x + side * hr * 0.68, hc.y - hr * 0.56, 1, hc.x + side * hr * 0.68, hc.y - hr * 0.56, hr * 0.28);
          templeG.addColorStop(0, rgba(skin.shadow, contourAlpha * 0.52));
          templeG.addColorStop(1, rgba(skin.shadow, 0));
          ctx.fillStyle = templeG;
          ctx.beginPath();
          ctx.ellipse(hc.x + side * hr * 0.68, hc.y - hr * 0.56, hr * 0.28, hr * 0.16, side * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }

    // 3. Soft Airbrushed Blush (honoring blushPlacement: draped / apples / sun-kissed / high-editorial)
    const bPlace = look.blushPlacement || 'draped';
    const rosyExtra = look.skinDetail === 'rosy-flushed' ? 0.24 : 0;
    const effectiveBlushInt = look.blush === 'none' ? rosyExtra : clamp((look.blushIntensity || 0.45) + rosyExtra * 0.5, 0, 1);
    if (effectiveBlushInt > 0.02) {
      const rawBlush = look.blush === 'none' ? skin.blushTint : mixHex(skin.blushTint, blushObj.hex, 0.72);
      const blushColor = mixHex(rawBlush, skin.shadow, 0.12);
      const blushAlpha = clamp(effectiveBlushInt * 0.48, 0.04, 0.52);
      [-1, 1].forEach(function (side) {
        const bx = hc.x + side * hr * (bPlace === 'high-editorial' ? 0.58 : bPlace === 'apples' ? 0.44 : 0.52);
        const by = hc.y + hr * (bPlace === 'high-editorial' ? 0.12 : bPlace === 'apples' ? 0.21 : 0.19);
        const brx = hr * (bPlace === 'draped' ? 0.34 : bPlace === 'high-editorial' ? 0.28 : 0.27);
        const bry = hr * (bPlace === 'draped' ? 0.16 : bPlace === 'apples' ? 0.22 : 0.17);
        const bRot = bPlace === 'draped' ? side * -0.34 : bPlace === 'high-editorial' ? side * -0.46 : side * -0.15;
        const grad = ctx.createRadialGradient(bx, by, 1, bx, by, brx);
        grad.addColorStop(0, rgba(blushColor, blushAlpha));
        grad.addColorStop(0.65, rgba(blushColor, blushAlpha * 0.38));
        grad.addColorStop(1, rgba(blushColor, 0));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(bx, by, brx, bry, bRot, 0, Math.PI * 2);
        ctx.fill();
      });
      if (bPlace === 'sun-kissed' || look.skinDetail === 'rosy-flushed') {
        const noseBlushG = ctx.createRadialGradient(hc.x, hc.y + hr * 0.17, 1, hc.x, hc.y + hr * 0.17, hr * 0.24);
        noseBlushG.addColorStop(0, rgba(blushColor, blushAlpha * 0.72));
        noseBlushG.addColorStop(1, rgba(blushColor, 0));
        ctx.fillStyle = noseBlushG;
        ctx.beginPath();
        ctx.ellipse(hc.x, hc.y + hr * 0.17, hr * 0.23, hr * 0.10, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 4. Cheekbone, Forehead & Inner Eye Highlighter
    const hlStrength = look.highlightIntensity !== undefined ? look.highlightIntensity : 0.56;
    if (highObj.alpha > 0 && hlStrength > 0.02) {
      const hAlpha = clamp(highObj.alpha * (0.45 + hlStrength * 0.95) * (sFinish === 'dewy' ? 1.18 : 1.0), 0, 0.78);
      [-1, 1].forEach(function (side) {
        const hx = hc.x + side * hr * 0.52;
        const hy = hc.y + hr * 0.095;
        const hg = ctx.createRadialGradient(hx, hy, 1, hx, hy, hr * 0.23);
        hg.addColorStop(0, rgba(highObj.hex, hAlpha * 0.88));
        hg.addColorStop(1, rgba(highObj.hex, 0));
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.ellipse(hx, hy, hr * 0.22, hr * 0.075, side * -0.32, 0, Math.PI * 2);
        ctx.fill();

        // Subtle inner eye tear-duct shimmer
        const ix = hc.x + side * hr * 0.21;
        const iy = hc.y - hr * 0.05;
        const ig = ctx.createRadialGradient(ix, iy, 0.5, ix, iy, hr * 0.07);
        ig.addColorStop(0, rgba(highObj.hex, hAlpha * 0.60));
        ig.addColorStop(1, rgba(highObj.hex, 0));
        ctx.fillStyle = ig;
        ctx.beginPath();
        ctx.arc(ix, iy, hr * 0.07, 0, Math.PI * 2);
        ctx.fill();
      });
      const browCenterHl = ctx.createRadialGradient(hc.x, hc.y - hr * 0.38, 1, hc.x, hc.y - hr * 0.38, hr * 0.26);
      browCenterHl.addColorStop(0, rgba(highObj.hex, hAlpha * 0.35));
      browCenterHl.addColorStop(1, rgba(highObj.hex, 0));
      ctx.fillStyle = browCenterHl;
      ctx.beginPath();
      ctx.arc(hc.x, hc.y - hr * 0.38, hr * 0.26, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4b. Skin Details (Vitiligo, Cheek Dimples, Smile Lines, Under-Eye Depth, Mature Creases)
    const sDetail = look.skinDetail || 'smooth';
    if (sDetail === 'vitiligo') {
      const vitColor = mixHex(skin.highlight, '#fff8f2', 0.65);
      const vitRim = mixHex(skin.shadow, skin.base, 0.42);
      [
        [-0.46, 0.14, 0.28, 0.20, 0.28],
        [-0.58, 0.25, 0.16, 0.13, -0.2],
        [0.36, -0.34, 0.24, 0.15, -0.24],
        [0.14, 0.68, 0.18, 0.12, 0.15],
      ].forEach(function (vp) {
        const vx = hc.x + vp[0] * hr;
        const vy = hc.y + vp[1] * hr;
        const vg = ctx.createRadialGradient(vx, vy, hr * 0.04, vx, vy, hr * vp[2]);
        vg.addColorStop(0, rgba(vitColor, 0.78));
        vg.addColorStop(0.75, rgba(vitColor, 0.56));
        vg.addColorStop(0.92, rgba(vitRim, 0.18));
        vg.addColorStop(1, rgba(vitColor, 0));
        ctx.fillStyle = vg;
        ctx.beginPath();
        ctx.ellipse(vx, vy, hr * vp[2], hr * vp[3], vp[4], 0, Math.PI * 2);
        ctx.fill();
      });
    }
    if (sDetail === 'cheek-dimples' || sDetail === 'smile-lines') {
      [-1, 1].forEach(function (sd) {
        const dx = hc.x + sd * hr * 0.42;
        const dy = hc.y + hr * 0.47;
        ctx.strokeStyle = rgba(skin.shadow, 0.38);
        ctx.lineWidth = Math.max(0.8, hr * 0.020);
        ctx.beginPath();
        ctx.arc(dx, dy, hr * 0.048, sd > 0 ? -0.9 : Math.PI - 0.9, sd > 0 ? 0.9 : Math.PI + 0.9);
        ctx.stroke();
      });
    }
    if (sDetail === 'smile-lines' || sDetail === 'mature-creases') {
      const creaseA = sDetail === 'mature-creases' ? 0.48 : 0.30;
      [-1, 1].forEach(function (sd) {
        ctx.strokeStyle = rgba(skin.shadow, creaseA);
        ctx.lineWidth = Math.max(0.8, hr * 0.022);
        ctx.beginPath();
        ctx.moveTo(hc.x + sd * hr * 0.18, hc.y + hr * 0.25);
        ctx.quadraticCurveTo(hc.x + sd * hr * 0.34, hc.y + hr * 0.44, hc.x + sd * hr * 0.31, hc.y + hr * 0.58);
        ctx.stroke();
        if (sDetail === 'mature-creases') {
          ctx.strokeStyle = rgba(skin.shadow, 0.30);
          ctx.lineWidth = Math.max(0.6, hr * 0.014);
          [-0.08, 0.04].forEach(function (ang) {
            ctx.beginPath();
            ctx.moveTo(hc.x + sd * hr * 0.62, hc.y - hr * 0.04);
            ctx.lineTo(hc.x + sd * hr * 0.72, hc.y - hr * (0.04 + ang));
            ctx.stroke();
          });
        }
      });
      if (sDetail === 'mature-creases') {
        ctx.strokeStyle = rgba(skin.shadow, 0.26);
        ctx.lineWidth = Math.max(0.6, hr * 0.015);
        for (let fi = 0; fi < 2; fi++) {
          ctx.beginPath();
          ctx.moveTo(hc.x - hr * 0.34, hc.y - hr * (0.58 - fi * 0.09));
          ctx.quadraticCurveTo(hc.x, hc.y - hr * (0.60 - fi * 0.09), hc.x + hr * 0.34, hc.y - hr * (0.58 - fi * 0.09));
          ctx.stroke();
        }
      }
    }
    if (sDetail === 'eye-bags' || sDetail === 'mature-creases') {
      ctx.strokeStyle = rgba(mixHex(skin.shadow, '#5a3842', 0.22), 0.36);
      ctx.lineWidth = Math.max(0.8, hr * 0.022);
      [-1, 1].forEach(function (sd) {
        ctx.beginPath();
        ctx.moveTo(hc.x + sd * hr * 0.22, hc.y + hr * 0.06);
        ctx.quadraticCurveTo(hc.x + sd * hr * 0.39, hc.y + hr * 0.13, hc.x + sd * hr * 0.56, hc.y + hr * 0.04);
        ctx.stroke();
      });
    }

    // 5. Organic Multi-Tone Freckles
    if (look.freckles && look.freckles !== 'none') {
      const fColA = mixHex(skin.shadow, '#7c4423', 0.48);
      const fColB = mixHex(skin.shadow, '#9c6239', 0.36);
      const fCount =
        look.freckles === 'light-nose' ? 12 : look.freckles === 'faux-freckles' ? 18 : look.freckles === 'sun-kissed' ? 28 : 44;
      for (let fi = 0; fi < fCount; fi++) {
        const s1 = Math.sin(fi * 17.3 + 1.2);
        const s2 = Math.cos(fi * 9.7 + 0.6);
        const spreadX = look.freckles === 'light-nose' ? 0.16 : look.freckles === 'faux-freckles' ? 0.44 : 0.62;
        const spreadY = look.freckles === 'full-cheek' ? 0.14 : 0.08;
        const fx = hc.x + s1 * hr * spreadX;
        const fy = hc.y + hr * (0.16 + s2 * spreadY + Math.abs(s1) * 0.06);
        const fr = hr * (0.011 + (fi % 3) * 0.0045);
        ctx.fillStyle = rgba(fi % 2 === 0 ? fColA : fColB, 0.36 + (fi % 4) * 0.07);
        ctx.beginPath();
        ctx.arc(fx, fy, Math.max(0.55, fr), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 6. Shaded Beauty Marks / Moles
    if (look.mole && look.mole !== 'none') {
      const drawBeautyMark = function (mx, my, rad) {
        const mg = ctx.createRadialGradient(mx, my, rad * 0.2, mx, my, rad * 1.35);
        mg.addColorStop(0, '#2a1612');
        mg.addColorStop(0.65, '#472820');
        mg.addColorStop(1, rgba('#472820', 0));
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(mx, my, rad * 1.35, 0, Math.PI * 2);
        ctx.fill();
      };
      const mRad = Math.max(1.0, hr * 0.024);
      if (look.mole === 'cheek-left') {
        drawBeautyMark(hc.x - hr * 0.42, hc.y + hr * 0.20, mRad);
      } else if (look.mole === 'lip-corner') {
        drawBeautyMark(hc.x + hr * 0.31, hc.y + hr * 0.46, mRad);
      } else if (look.mole === 'brow-arch') {
        drawBeautyMark(hc.x + hr * 0.48, hc.y - hr * 0.30, mRad);
      } else if (look.mole === 'under-eye') {
        drawBeautyMark(hc.x - hr * 0.44, hc.y + hr * 0.08, mRad * 0.92);
      } else if (look.mole === 'dual-signature') {
        drawBeautyMark(hc.x - hr * 0.42, hc.y + hr * 0.20, mRad * 0.95);
        drawBeautyMark(hc.x + hr * 0.31, hc.y + hr * 0.46, mRad * 0.85);
      }
    }

    // 7. Layered Healing Tissue Scars
    if (look.scar && look.scar !== 'none') {
      const drawScarStroke = function (x0, y0, x1, y1) {
        ctx.strokeStyle = rgba(mixHex(skin.shadow, '#7c454a', 0.35), 0.48);
        ctx.lineWidth = Math.max(1.3, hr * 0.036);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();

        ctx.strokeStyle = rgba(mixHex(skin.highlight, '#f6dcd8', 0.45), 0.72);
        ctx.lineWidth = Math.max(0.7, hr * 0.018);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };
      if (look.scar === 'brow-nick') {
        drawScarStroke(hc.x + hr * 0.36, hc.y - hr * 0.34, hc.x + hr * 0.43, hc.y - hr * 0.14);
      } else if (look.scar === 'cheek-line') {
        drawScarStroke(hc.x - hr * 0.56, hc.y + hr * 0.15, hc.x - hr * 0.40, hc.y + hr * 0.31);
      } else if (look.scar === 'nose-bridge') {
        drawScarStroke(hc.x - hr * 0.09, hc.y + hr * 0.03, hc.x + hr * 0.10, hc.y + hr * 0.09);
      }
    }

    // 8. Luminous Semi-Realistic Alpha CC Eyes with 3D Orbital Depth, Cut-Crease & Wispy Lashes
    const eyeY = hc.y - hr * 0.06;
    const eyeDx = hr * 0.39 * fs.eyeSpacing;
    const eyeRx = hr * 0.22 * fs.eyeSize;
    const eyeRy = eyeRx * (eyeObj.heightRatio * 1.26);
    const depth = clamp(look.eyeDepth, 0, 1);
    const mascObj = findById(MASCARA_LEVELS, look.mascaraLevel, 1);
    const lashDensity = (look.lashStyle === 'dramatic' ? 1.28 : look.lashStyle === 'doll' ? 1.2 : look.lashStyle === 'wispy-mink' ? 1.15 : look.lashStyle === 'flutter' ? 1.04 : 0.85) * mascObj.mult;
    const userTilt = fs.eyeTilt || 0;

    [-1, 1].forEach(function (side) {
      const ex = hc.x + side * eyeDx;
      const tilt = (eyeObj.tilt + userTilt) * side;

      ctx.save();
      ctx.translate(ex, eyeY);
      ctx.rotate(tilt);

      // 8a. Orbital Socket Recess Shadow
      const socketAlpha = 0.14 + depth * 0.44;
      const socketGrad = ctx.createRadialGradient(
        -side * eyeRx * 0.12,
        -eyeRy * 0.42,
        eyeRx * 0.28,
        0,
        -eyeRy * 0.12,
        eyeRx * 1.65
      );
      socketGrad.addColorStop(0, rgba(mixHex(skin.shadow, '#2e161b', 0.25), socketAlpha));
      socketGrad.addColorStop(0.55, rgba(skin.shadow, socketAlpha * 0.58));
      socketGrad.addColorStop(1, rgba(skin.shadow, 0));
      ctx.fillStyle = socketGrad;
      ctx.beginPath();
      ctx.ellipse(0, -eyeRy * 0.15, eyeRx * 1.55, eyeRy * 1.85, 0, 0, Math.PI * 2);
      ctx.fill();

      // Brow-bone highlight
      const browBoneGrad = ctx.createRadialGradient(0, -eyeRy * 1.72, 1, 0, -eyeRy * 1.72, eyeRx * 1.1);
      browBoneGrad.addColorStop(0, rgba(highObj.alpha > 0 ? highObj.hex : skin.highlight, 0.22 + depth * 0.32));
      browBoneGrad.addColorStop(1, rgba(skin.highlight, 0));
      ctx.fillStyle = browBoneGrad;
      ctx.beginPath();
      ctx.ellipse(0, -eyeRy * 1.66, eyeRx * 1.1, eyeRy * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();

      // Upper eyelid crease depth
      const creaseLift = eyeRy * (1.76 - depth * 0.24);
      ctx.strokeStyle = rgba(mixHex(skin.shadow, '#3a1b20', 0.32), 0.35 + depth * 0.5);
      ctx.lineWidth = Math.max(0.8, hr * (0.02 + depth * 0.025));
      ctx.beginPath();
      ctx.moveTo(-eyeRx * 0.96, -eyeRy * (0.64 - depth * 0.14));
      ctx.quadraticCurveTo(0, -creaseLift, eyeRx * 0.98, -eyeRy * (0.58 - depth * 0.14));
      ctx.stroke();

      if (depth > 0.15) {
        ctx.strokeStyle = rgba(skin.shadow, 0.12 + depth * 0.26);
        ctx.lineWidth = Math.max(0.9, hr * 0.032);
        ctx.beginPath();
        ctx.moveTo(-eyeRx * 0.78, eyeRy * 1.24);
        ctx.quadraticCurveTo(0, eyeRy * (1.65 + depth * 0.2), eyeRx * 0.8, eyeRy * 1.22);
        ctx.stroke();
      }

      // Blended Eyeshadow + Alpha CC Cut-Crease Shimmer
      if (shadowObj.alpha > 0) {
        const sg = ctx.createRadialGradient(0, -eyeRy * 0.38, eyeRx * 0.15, 0, -eyeRy * 0.38, eyeRx * 1.42);
        sg.addColorStop(0, rgba(shadowObj.hex, shadowObj.alpha));
        sg.addColorStop(1, rgba(shadowObj.hex, 0));
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.ellipse(0, -eyeRy * 0.38, eyeRx * 1.38, eyeRy * 1.45, 0, Math.PI, Math.PI * 2);
        ctx.fill();

        if (look.eyeshadow === 'cut-crease-glam') {
          ctx.fillStyle = rgba(highObj.alpha > 0 ? highObj.hex : '#ffe8cf', 0.45);
          ctx.beginPath();
          ctx.ellipse(-side * eyeRx * 0.22, -eyeRy * 0.36, eyeRx * 0.72, eyeRy * 0.65, 0, Math.PI, Math.PI * 2);
          ctx.fill();
        }
      }

      if (blink) {
        ctx.strokeStyle = '#28171c';
        ctx.lineWidth = Math.max(1.4, hr * 0.048);
        ctx.beginPath();
        ctx.moveTo(-eyeRx, 0);
        ctx.quadraticCurveTo(0, eyeRy * 0.55, eyeRx, 0);
        ctx.stroke();
      } else {
        const scleraVert = ctx.createLinearGradient(0, -eyeRy * 1.1, 0, eyeRy * 0.95);
        scleraVert.addColorStop(0, mixHex('#dcd2d0', '#8f7d7f', depth * 0.55));
        scleraVert.addColorStop(0.22 + depth * 0.18, '#f8f3f0');
        scleraVert.addColorStop(0.68, '#fffdfb');
        scleraVert.addColorStop(1, '#ebe2df');
        ctx.fillStyle = scleraVert;

        ctx.beginPath();
        ctx.moveTo(-eyeRx, 0);
        ctx.quadraticCurveTo(0, -eyeRy * 1.88, eyeRx, 0);
        ctx.quadraticCurveTo(0, eyeRy * 1.56, -eyeRx, 0);
        ctx.closePath();
        ctx.fill();

        ctx.save();
        ctx.clip();

        ctx.fillStyle = rgba('#d47f86', 0.48);
        ctx.beginPath();
        ctx.arc(-side * eyeRx * 0.88, 0, eyeRx * 0.12, 0, Math.PI * 2);
        ctx.fill();

        const scleraSide = ctx.createRadialGradient(0, 0, eyeRx * 0.45, 0, 0, eyeRx * 1.08);
        scleraSide.addColorStop(0, 'rgba(0,0,0,0)');
        scleraSide.addColorStop(1, rgba('#6d565c', 0.16 + depth * 0.16));
        ctx.fillStyle = scleraSide;
        ctx.fillRect(-eyeRx * 1.2, -eyeRy * 1.6, eyeRx * 2.4, eyeRy * 3.2);

        const irisR = Math.min(eyeRx * 0.56, eyeRy * 0.9);
        const irisCy = -eyeRy * 0.04;
        const irisDark = mixHex(look.eyeColorHex, '#08050a', 0.58);
        const irisMid = look.eyeColorHex;
        const irisBright = mixHex(look.eyeColorHex, '#ffffff', 0.48);
        const collaretteHex = mixHex(look.eyeColorHex, '#f5d484', 0.42);

        const irisGrad = ctx.createRadialGradient(0, irisCy + irisR * 0.2, irisR * 0.08, 0, irisCy, irisR);
        irisGrad.addColorStop(0, irisBright);
        irisGrad.addColorStop(0.55, irisMid);
        irisGrad.addColorStop(0.86, irisDark);
        irisGrad.addColorStop(1, mixHex(irisDark, '#040305', 0.48));

        ctx.fillStyle = irisGrad;
        ctx.beginPath();
        ctx.arc(0, irisCy, irisR, 0, Math.PI * 2);
        ctx.fill();

        const colGrad = ctx.createRadialGradient(0, irisCy, irisR * 0.22, 0, irisCy, irisR * 0.72);
        colGrad.addColorStop(0, rgba(collaretteHex, 0.55));
        colGrad.addColorStop(0.65, rgba(collaretteHex, 0.2));
        colGrad.addColorStop(1, rgba(collaretteHex, 0));
        ctx.fillStyle = colGrad;
        ctx.beginPath();
        ctx.arc(0, irisCy, irisR * 0.72, 0, Math.PI * 2);
        ctx.fill();

        const fiberCount = 24;
        for (let fi = 0; fi < fiberCount; fi++) {
          const ang = (fi / fiberCount) * Math.PI * 2;
          const isLight = fi % 2 === 0;
          ctx.strokeStyle = isLight ? rgba(irisBright, 0.36) : rgba(irisDark, 0.38);
          ctx.lineWidth = Math.max(0.6, irisR * 0.054);
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * irisR * 0.34, irisCy + Math.sin(ang) * irisR * 0.34);
          ctx.lineTo(Math.cos(ang) * irisR * 0.88, irisCy + Math.sin(ang) * irisR * 0.88);
          ctx.stroke();
        }

        const irisLidShadow = ctx.createLinearGradient(0, irisCy - irisR, 0, irisCy + irisR * 0.16);
        irisLidShadow.addColorStop(0, rgba('#0c060a', 0.22 + depth * 0.36));
        irisLidShadow.addColorStop(0.55, rgba('#0c060a', 0.04 + depth * 0.12));
        irisLidShadow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = irisLidShadow;
        ctx.beginPath();
        ctx.arc(0, irisCy, irisR, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = rgba(irisDark, 0.94);
        ctx.lineWidth = Math.max(1.1, irisR * 0.16);
        ctx.beginPath();
        ctx.arc(0, irisCy, irisR * 0.94, 0, Math.PI * 2);
        ctx.stroke();

        const pType = look.pupilShape || 'round';
        ctx.fillStyle = '#080407';
        ctx.beginPath();
        if (pType === 'feline-slit') {
          const slitH = irisR * 0.78;
          const slitW = irisR * 0.26;
          ctx.moveTo(0, irisCy - slitH);
          ctx.quadraticCurveTo(slitW, irisCy, 0, irisCy + slitH);
          ctx.quadraticCurveTo(-slitW, irisCy, 0, irisCy - slitH);
          ctx.closePath();
        } else if (pType === 'almond-soft') {
          ctx.ellipse(0, irisCy, irisR * 0.31, irisR * 0.56, 0, 0, Math.PI * 2);
        } else if (pType === 'dilated') {
          ctx.arc(0, irisCy, irisR * 0.62, 0, Math.PI * 2);
        } else if (pType === 'pinpoint') {
          ctx.arc(0, irisCy, irisR * 0.25, 0, Math.PI * 2);
        } else if (pType === 'starlight') {
          const outerR = irisR * 0.56;
          const innerR = irisR * 0.24;
          for (let sp = 0; sp < 8; sp++) {
            const rad = sp % 2 === 0 ? outerR : innerR;
            const sAng = (sp * Math.PI) / 4 - Math.PI / 2;
            const sx = Math.cos(sAng) * rad;
            const sy = irisCy + Math.sin(sAng) * rad;
            if (sp === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          }
          ctx.closePath();
        } else {
          ctx.arc(0, irisCy, irisR * 0.45, 0, Math.PI * 2);
        }
        ctx.fill();

        const hlAlpha = 0.95 - depth * 0.12;
        ctx.fillStyle = 'rgba(255, 255, 255, ' + hlAlpha.toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(-irisR * 0.44, irisCy - irisR * 0.38, Math.max(0.75, irisR * 0.15), 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.beginPath();
        ctx.arc(irisR * 0.36, irisCy + irisR * 0.32, Math.max(0.45, irisR * 0.085), 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        ctx.strokeStyle = rgba(skin.shadow, 0.45);
        ctx.lineWidth = Math.max(0.7, hr * 0.02);
        ctx.beginPath();
        ctx.moveTo(-eyeRx * 0.85, 0);
        ctx.quadraticCurveTo(0, eyeRy * 1.54, eyeRx * 0.85, 0);
        ctx.stroke();

        // Crisp upper lash line + wispy multi-cluster lashes driven by lashStyle + mascaraLevel
        ctx.strokeStyle = '#180d12';
        ctx.lineWidth = Math.max(1.4, hr * 0.048 * Math.min(1.25, lashDensity));
        ctx.beginPath();
        ctx.moveTo(-eyeRx * 1.02, 0);
        ctx.quadraticCurveTo(0, -eyeRy * 1.9, eyeRx * 1.04, 0);
        ctx.stroke();

        const lashCount = look.gender === 'male' ? 4 : 8;
        for (let k = 0; k < lashCount; k++) {
          const lt = k / Math.max(1, lashCount - 1);
          const lx = -side * eyeRx * 0.45 + side * eyeRx * 1.38 * lt;
          const ly = -eyeRy * (0.94 - Math.abs(lt - 0.45) * 0.65);
          const lLen = eyeRy * (0.34 + lt * 0.45) * lashDensity;
          ctx.lineWidth = Math.max(0.7, hr * 0.021 * Math.min(1.3, lashDensity));
          ctx.beginPath();
          ctx.moveTo(lx, ly);
          ctx.quadraticCurveTo(lx + side * eyeRx * 0.12, ly - lLen * 0.56, lx + side * eyeRx * (0.14 + lt * 0.18), ly - lLen);
          ctx.stroke();
        }
        if (look.gender !== 'male') {
          ctx.strokeStyle = 'rgba(34, 18, 22, 0.58)';
          ctx.lineWidth = Math.max(0.6, hr * 0.017);
          for (let lk = 0; lk < 5; lk++) {
            const llx = -eyeRx * 0.5 + lk * eyeRx * 0.26;
            const lly = eyeRy * (0.98 - Math.abs(lk - 2) * 0.1);
            ctx.beginPath();
            ctx.moveTo(llx, lly);
            ctx.lineTo(llx + side * eyeRx * 0.06, lly + eyeRy * 0.34 * Math.min(1.2, lashDensity));
            ctx.stroke();
          }
        }

        // Luminous inner-corner tear-duct highlight dot
        ctx.fillStyle = 'rgba(255, 248, 242, 0.65)';
        ctx.beginPath();
        ctx.arc(-side * eyeRx * 0.92, eyeRy * 0.06, Math.max(0.75, hr * 0.024), 0, Math.PI * 2);
        ctx.fill();

        if (look.eyeliner !== 'none') {
          const outerX = side * eyeRx * 1.02;
          ctx.strokeStyle = '#180e13';
          ctx.lineWidth = look.eyeliner === 'smoky-kohl' ? Math.max(2.0, hr * 0.07) : look.eyeliner === 'tightline-soft' ? Math.max(1.2, hr * 0.038) : Math.max(1.4, hr * 0.048);
          ctx.beginPath();
          ctx.moveTo(outerX, 0);
          if (look.eyeliner === 'classic-wing') {
            ctx.quadraticCurveTo(outerX + side * eyeRx * 0.18, -eyeRy * 0.15, outerX + side * eyeRx * 0.34, -eyeRy * 0.62);
          } else if (look.eyeliner === 'editorial-flick') {
            ctx.quadraticCurveTo(outerX + side * eyeRx * 0.24, -eyeRy * 0.25, outerX + side * eyeRx * 0.5, -eyeRy * 0.92);
          } else if (look.eyeliner === 'smoky-kohl') {
            ctx.lineTo(outerX + side * eyeRx * 0.22, -eyeRy * 0.35);
          } else if (look.eyeliner === 'tightline-soft') {
            ctx.lineTo(outerX + side * eyeRx * 0.12, -eyeRy * 0.14);
          }
          ctx.stroke();
        }
      }

      ctx.restore();

      // 9. Alpha CC Individual Microbladed Eyebrows
      const browColor = look.browColorHex || mixHex(look.hairRootHex, '#231512', 0.48);
      const browDeep = mixHex(browColor, '#120908', 0.34);
      const bHSlider = fs.browHeight !== undefined ? fs.browHeight : 1.0;
      const bASlider = fs.browArch !== undefined ? fs.browArch : 1.0;
      const bSSlider = fs.browSpacing !== undefined ? fs.browSpacing : 1.0;
      const bTiltSlider = fs.browTilt !== undefined ? fs.browTilt : 0.0;
      const browY = eyeY - eyeRy * 1.48 - hr * (0.075 + (bHSlider - 1.0) * 0.18);
      const innerX = ex - side * eyeRx * (0.96 / bSSlider);
      const outerBrowX = ex + side * eyeRx * 1.12;
      let baseArch = hr * 0.095;
      let outerDrop = hr * 0.026;
      if (look.browStyle === 'soft-straight') {
        baseArch = hr * 0.028;
        outerDrop = hr * 0.010;
      } else if (look.browStyle === 'high-regal') {
        baseArch = hr * 0.155;
        outerDrop = hr * 0.036;
      } else if (look.browStyle === 'siren-lift') {
        baseArch = hr * 0.055;
        outerDrop = -hr * 0.038;
      }
      const peakY = browY - baseArch * bASlider - bTiltSlider * hr * 0.08;
      const outerY = browY + outerDrop - bTiltSlider * hr * 0.24;

      const bThSlider = fs.browThickness !== undefined ? fs.browThickness : 1.0;
      const browThickBase =
        (look.browStyle === 'feathered'
          ? hr * 0.056
          : look.browStyle === 'sleek'
          ? hr * 0.032
          : hr * 0.044) * bThSlider;
      const browThick = look.gender === 'male' ? browThickBase * 1.22 : browThickBase;

      // Soft ombré spine tint (feathered inner bulb fading softly out to tail)
      const spineGrad = ctx.createLinearGradient(innerX, browY, outerBrowX, outerY);
      spineGrad.addColorStop(0, rgba(browColor, 0.08));
      spineGrad.addColorStop(0.28, rgba(browColor, look.gender === 'male' ? 0.56 : 0.44));
      spineGrad.addColorStop(0.72, rgba(browDeep, look.gender === 'male' ? 0.62 : 0.50));
      spineGrad.addColorStop(1, rgba(browDeep, 0.14));
      ctx.fillStyle = spineGrad;
      ctx.beginPath();
      ctx.moveTo(innerX, browY + browThick * 0.45);
      ctx.quadraticCurveTo(ex + side * eyeRx * 0.28, peakY - browThick * 0.62, outerBrowX, outerY);
      ctx.quadraticCurveTo(ex + side * eyeRx * 0.28, peakY + browThick * 0.36, innerX, browY + browThick * 1.05);
      ctx.closePath();
      ctx.fill();

      // Layered individual feathered microbladed strokes
      const strandCount = 16;
      for (let bi = 0; bi < strandCount; bi++) {
        const bt = bi / (strandCount - 1);
        const bx0 = innerX + (outerBrowX - innerX) * bt;
        const by0 = (1 - bt) * (1 - bt) * (browY + browThick * 0.80) + 2 * (1 - bt) * bt * peakY + bt * bt * outerY;
        const hairAlpha = (0.48 + Math.sin(bt * Math.PI) * 0.38) * (bt < 0.15 ? 0.80 : 1.0);
        ctx.strokeStyle = rgba(bi % 3 === 0 ? browDeep : browColor, hairAlpha);
        ctx.lineWidth = Math.max(0.55, hr * (0.015 - bt * 0.006));
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(bx0, by0 + browThick * (0.38 - bt * 0.25));
        ctx.lineTo(bx0 + side * browThick * (0.28 + bt * 1.15), by0 - browThick * (0.72 - bt * 0.45));
        ctx.stroke();
      }
    });

    // 10. Sculpted Alpha CC Nose (radix, tapered bridge, luminous tip, alar wings & nostrils)
    const noseTopY = eyeY + hr * 0.04;
    const nLengthS = fs.noseLength || 1.0;
    const nBridgeW = fs.bridgeWidth || 1.0;
    const nBridgeS = fs.noseBridge || 1.0;
    const nTipSize = fs.noseTipSize || 1.0;
    const nTipLift = fs.noseTipLift || 0.0;
    const nWidthS = fs.noseWidth || 1.0;
    const noseBotY = noseTopY + hr * (0.28 * nLengthS) - nTipLift * hr * 0.14;
    const noseW = hr * 0.112 * noseObj.width * nWidthS;
    const bridgeHalf = hr * 0.052 * noseObj.width * nBridgeW;

    // Tapered nasal bridge & alar wing contour
    if (contourStyle !== 'none' && cInt > 0.05) {
      [-1, 1].forEach(function (side) {
        ctx.strokeStyle = rgba(skin.shadow, contourAlpha * 0.56);
        ctx.lineWidth = Math.max(1.0, hr * 0.036);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(hc.x + side * bridgeHalf * 1.15, noseTopY + hr * 0.03);
        ctx.quadraticCurveTo(hc.x + side * bridgeHalf * 0.88 * nBridgeS, (noseTopY + noseBotY) * 0.5, hc.x + side * bridgeHalf * 0.92, noseBotY - hr * 0.035);
        ctx.stroke();

        // Subtle alar crease arc outside nostril wings
        ctx.strokeStyle = rgba(skin.shadow, contourAlpha * 0.48);
        ctx.lineWidth = Math.max(0.8, hr * 0.022);
        ctx.beginPath();
        ctx.arc(hc.x + side * noseW * 0.72, noseBotY - hr * 0.004, noseW * 0.36, side > 0 ? -0.6 : Math.PI - 0.6, side > 0 ? 0.9 : Math.PI + 0.9);
        ctx.stroke();
      });
    }

    // Alpha CC exclamation-mark bridge highlight + supratip break + dewy tip
    const bridgeGrad = ctx.createLinearGradient(hc.x, noseTopY + hr * 0.02, hc.x, noseBotY - hr * 0.06);
    bridgeGrad.addColorStop(0, rgba(skin.highlight, 0.12));
    bridgeGrad.addColorStop(0.45, rgba(skin.highlight, 0.60 * Math.min(1.25, nBridgeS)));
    bridgeGrad.addColorStop(0.85, rgba(skin.highlight, 0.34));
    bridgeGrad.addColorStop(1, rgba(skin.highlight, 0.0));
    ctx.strokeStyle = bridgeGrad;
    ctx.lineWidth = Math.max(1.2, hr * 0.042 * nBridgeW);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hc.x, noseTopY + hr * 0.03);
    ctx.lineTo(hc.x, noseBotY - hr * 0.065);
    ctx.stroke();

    ctx.fillStyle = rgba(highObj.alpha > 0 ? highObj.hex : skin.highlight, 0.78);
    ctx.beginPath();
    ctx.ellipse(hc.x, noseBotY - hr * 0.028, hr * 0.040 * nTipSize, hr * 0.028 * nTipSize, 0, 0, Math.PI * 2);
    ctx.fill();

    // Soft columella under-shadow + tucked nostrils
    ctx.strokeStyle = rgba(skin.shadow, 0.54);
    ctx.lineWidth = Math.max(0.9, hr * 0.022);
    ctx.beginPath();
    ctx.moveTo(hc.x - noseW * 0.92, noseBotY + hr * 0.005);
    ctx.quadraticCurveTo(hc.x, noseBotY + hr * (0.036 - (noseObj.tipLift + nTipLift * 0.5) * 0.12), hc.x + noseW * 0.92, noseBotY + hr * 0.005);
    ctx.stroke();

    ctx.fillStyle = rgba(mixHex(skin.shadow, '#1f0d0a', 0.38), 0.68);
    [-1, 1].forEach(function (side) {
      ctx.beginPath();
      ctx.ellipse(hc.x + side * noseW * 0.44, noseBotY + hr * 0.012, hr * 0.020 * nWidthS, hr * 0.011, side * 0.28, 0, Math.PI * 2);
      ctx.fill();
    });

    // Soft laid edges / baby hairs along hairline & temples
    const edgeStyle = look.laidEdges || 'soft-baby-hairs';
    if (edgeStyle !== 'none') {
      ctx.strokeStyle = rgba(mixHex(look.hairRootHex, '#18100d', 0.35), 0.36);
      ctx.lineWidth = Math.max(0.6, hr * 0.016);
      const edgeN = edgeStyle === 'swirl-edges' ? 6 : 4;
      for (let bw = -edgeN; bw <= edgeN; bw++) {
        if (bw === 0 && edgeStyle === 'temple-curls') continue;
        const bwx = hc.x + bw * hr * (0.82 / edgeN);
        const bwy = topY + hr * (0.14 + Math.abs(bw / edgeN) * 0.24);
        const sDir = bw < 0 ? -1 : 1;
        ctx.beginPath();
        ctx.moveTo(bwx, bwy - hr * 0.04);
        if (edgeStyle === 'swirl-edges' || edgeStyle === 'temple-curls') {
          ctx.bezierCurveTo(bwx + sDir * hr * 0.04, bwy + hr * 0.04, bwx - sDir * hr * 0.03, bwy + hr * 0.09, bwx + sDir * hr * 0.06, bwy + hr * 0.11);
        } else {
          ctx.quadraticCurveTo(bwx + sDir * hr * 0.02, bwy + hr * 0.03, bwx + sDir * hr * 0.04, bwy + hr * 0.08);
        }
        ctx.stroke();
      }
    }

    // 11. Plush Dimensional Alpha CC Lips, Cupid's Bow, Smile Lift, Teeth & Finish
    const smileLift = fs.smileLift !== undefined ? fs.smileLift : 0.02;
    const cupidsBow = fs.cupidsBow !== undefined ? fs.cupidsBow : 1.0;
    const mouthY = hc.y + hr * 0.55;
    const mouthW = hr * 0.255 * lipObj.width * (fs.lipWidth || 1.0) * (1 + Math.max(0, smileLift) * 0.28);
    const lipH = hr * 0.088 * (look.lipShape === 'full-plush' || look.lipShape === 'heart-pout' ? 1.12 : 1.0) * fs.lipFullness;
    const bowArch = lipObj.arch * cupidsBow;
    const cornerDy = -(smileLift + (look.lipShape === 'wide-smile' ? 0.035 : 0)) * hr * 0.24;
    const partedGap = smileLift >= 0.09 ? clamp((smileLift - 0.09) / 0.13, 0, 1) * lipH * 0.58 : 0;

    const lipColor =
      look.lipstick === 'natural'
        ? mixHex(skin.base, skin.lipNatural, skin.isMale ? 0.56 : 0.78)
        : mixHex(skin.lipNatural, lipstickObj.hex, 0.88);
    const upperLipColor = mixHex(lipColor, '#260c13', 0.24);
    const lowerLipHighlight = mixHex(lipColor, '#ffffff', 0.28);
    const lipLinerHex = mixHex(lipColor, '#361019', 0.36);

    // Subtle philtrum dimple & twin column glow above Cupid's bow
    const philGrad = ctx.createRadialGradient(hc.x, mouthY - lipH * 1.15, 0.5, hc.x, mouthY - lipH * 1.15, mouthW * 0.24);
    philGrad.addColorStop(0, rgba(skin.shadow, 0.26));
    philGrad.addColorStop(1, rgba(skin.shadow, 0));
    ctx.fillStyle = philGrad;
    ctx.beginPath();
    ctx.ellipse(hc.x, mouthY - lipH * 1.15, mouthW * 0.16, lipH * 0.65, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mentolabial under-lip chin hollow shadow
    const chinLipShadow = ctx.createRadialGradient(hc.x, mouthY + lipH * 1.55 + partedGap * 0.6, 1, hc.x, mouthY + lipH * 1.55 + partedGap * 0.6, mouthW * 0.78);
    chinLipShadow.addColorStop(0, rgba(skin.shadow, 0.48));
    chinLipShadow.addColorStop(1, rgba(skin.shadow, 0));
    ctx.fillStyle = chinLipShadow;
    ctx.beginPath();
    ctx.ellipse(hc.x, mouthY + lipH * 1.55 + partedGap * 0.6, mouthW * 0.72, lipH * 0.62, 0, 0, Math.PI * 2);
    ctx.fill();

    // Soft oral commissure corner shadows (anchor mouth corners into cheeks)
    [-1, 1].forEach(function (side) {
      const comX = hc.x + side * mouthW * 1.02;
      const comY = mouthY + cornerDy;
      const comGrad = ctx.createRadialGradient(comX, comY, 0.5, comX, comY, hr * 0.055);
      comGrad.addColorStop(0, rgba(skin.shadow, 0.42));
      comGrad.addColorStop(1, rgba(skin.shadow, 0));
      ctx.fillStyle = comGrad;
      ctx.beginPath();
      ctx.arc(comX, comY, hr * 0.055, 0, Math.PI * 2);
      ctx.fill();
    });

    // Upper lip (defined Cupid's bow + central tubercle dip + corner smile sweep)
    ctx.fillStyle = upperLipColor;
    ctx.beginPath();
    ctx.moveTo(hc.x - mouthW, mouthY + cornerDy);
    ctx.quadraticCurveTo(hc.x - mouthW * 0.44, mouthY - lipH * bowArch * 0.92 + cornerDy * 0.25, hc.x - mouthW * 0.15, mouthY - lipH * bowArch * 0.72);
    ctx.quadraticCurveTo(hc.x, mouthY - lipH * (0.34 / Math.max(0.75, Math.sqrt(cupidsBow))), hc.x + mouthW * 0.15, mouthY - lipH * bowArch * 0.72);
    ctx.quadraticCurveTo(hc.x + mouthW * 0.44, mouthY - lipH * bowArch * 0.92 + cornerDy * 0.25, hc.x + mouthW, mouthY + cornerDy);
    ctx.quadraticCurveTo(hc.x, mouthY + lipH * 0.14 - partedGap * 0.45, hc.x - mouthW, mouthY + cornerDy);
    ctx.closePath();
    ctx.fill();

    // Lower lip (plush dual-pillow cushion shifted slightly when smiling)
    const lowerTopY = mouthY + partedGap * 0.72;
    const lowerBotY = mouthY + lipH * 1.48 + partedGap * 0.85;
    const lowerGrad = ctx.createLinearGradient(0, lowerTopY, 0, lowerBotY);
    lowerGrad.addColorStop(0, mixHex(lipColor, '#360d18', 0.14));
    lowerGrad.addColorStop(0.48, lowerLipHighlight);
    lowerGrad.addColorStop(0.84, lipColor);
    lowerGrad.addColorStop(1, upperLipColor);
    ctx.fillStyle = lowerGrad;
    ctx.beginPath();
    ctx.moveTo(hc.x - mouthW * 0.95, mouthY + cornerDy);
    ctx.bezierCurveTo(hc.x - mouthW * 0.46, lowerBotY, hc.x + mouthW * 0.46, lowerBotY, hc.x + mouthW * 0.95, mouthY + cornerDy);
    ctx.quadraticCurveTo(hc.x, lowerTopY + lipH * 0.12, hc.x - mouthW * 0.95, mouthY + cornerDy);
    ctx.closePath();
    ctx.fill();

    // Feathered soft lip liner & delicate vertical micro-creases
    ctx.strokeStyle = rgba(lipLinerHex, 0.34);
    ctx.lineWidth = Math.max(0.7, hr * 0.016);
    ctx.beginPath();
    ctx.moveTo(hc.x - mouthW, mouthY + cornerDy);
    ctx.quadraticCurveTo(hc.x - mouthW * 0.44, mouthY - lipH * bowArch * 0.92 + cornerDy * 0.25, hc.x - mouthW * 0.15, mouthY - lipH * bowArch * 0.72);
    ctx.quadraticCurveTo(hc.x, mouthY - lipH * (0.34 / Math.max(0.75, Math.sqrt(cupidsBow))), hc.x + mouthW * 0.15, mouthY - lipH * bowArch * 0.72);
    ctx.quadraticCurveTo(hc.x + mouthW * 0.44, mouthY - lipH * bowArch * 0.92 + cornerDy * 0.25, hc.x + mouthW, mouthY + cornerDy);
    ctx.stroke();

    // Oral cavity & visible upper teeth arch when gently smiling (smileLift >= 0.09)
    if (partedGap > hr * 0.008) {
      const openW = mouthW * 0.74;
      const openTopY = mouthY - partedGap * 0.28 + cornerDy * 0.18;
      const openBotY = mouthY + partedGap * 0.85 + cornerDy * 0.18;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(hc.x - openW, mouthY + cornerDy * 0.55);
      ctx.quadraticCurveTo(hc.x, openTopY, hc.x + openW, mouthY + cornerDy * 0.55);
      ctx.quadraticCurveTo(hc.x, openBotY, hc.x - openW, mouthY + cornerDy * 0.55);
      ctx.closePath();
      ctx.fillStyle = '#330d15';
      ctx.fill();
      ctx.clip();

      const tStyle = look.teethStyle || 'classic';
      const toothTone = tStyle === 'hollywood-bright' ? '#fcfbf8' : '#f4efe6';
      const toothShadow = '#d6ccbe';
      const tSpan = openW * (tStyle === 'hollywood-bright' ? 0.92 : 0.82);
      const tCount = 6;
      const tWidth = (tSpan * 2) / tCount;
      for (let ti = 0; ti < tCount; ti++) {
        const tx = hc.x - tSpan + ti * tWidth;
        const isGapCenter = tStyle === 'tooth-gap' && (ti === 2 || ti === 3);
        const gapInset = isGapCenter ? tWidth * 0.16 : tWidth * 0.05;
        const isCanine = tStyle === 'royal-fangs' && (ti === 0 || ti === 5);
        const toothH = partedGap * (isCanine ? 1.15 : 0.82);
        const curW = tWidth - gapInset * 2;
        const curX = tx + (ti === 3 && tStyle === 'tooth-gap' ? gapInset * 1.5 : gapInset * 0.5);
        ctx.fillStyle = toothTone;
        ctx.beginPath();
        if (isCanine) {
          ctx.moveTo(curX, openTopY);
          ctx.lineTo(curX + curW, openTopY);
          ctx.lineTo(curX + curW * 0.5, openTopY + toothH);
        } else {
          ctx.roundRect(curX, openTopY - 1, Math.max(0.8, curW), Math.max(1.0, toothH), 0.9);
        }
        ctx.fill();
        ctx.strokeStyle = rgba(toothShadow, 0.55);
        ctx.lineWidth = Math.max(0.4, hr * 0.008);
        ctx.stroke();

        if (tStyle === 'braces') {
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(curX + curW * 0.34, openTopY + toothH * 0.36, Math.max(0.8, curW * 0.32), Math.max(0.8, toothH * 0.28));
        }
      }
      if (tStyle === 'braces') {
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.88)';
        ctx.lineWidth = Math.max(0.5, hr * 0.01);
        ctx.beginPath();
        ctx.moveTo(hc.x - tSpan, openTopY + partedGap * 0.38);
        ctx.quadraticCurveTo(hc.x, openTopY + partedGap * 0.44, hc.x + tSpan, openTopY + partedGap * 0.38);
        ctx.stroke();
      }
      ctx.restore();
    } else {
      // Soft curved oral parting line & inner berry ombré tint when closed
      ctx.strokeStyle = rgba(mixHex(lipColor, '#1f070c', 0.72), 0.82);
      ctx.lineWidth = Math.max(0.9, hr * 0.024);
      ctx.beginPath();
      ctx.moveTo(hc.x - mouthW * 0.96, mouthY + cornerDy);
      ctx.quadraticCurveTo(hc.x, mouthY + lipH * 0.14, hc.x + mouthW * 0.96, mouthY + cornerDy);
      ctx.stroke();
    }

    // Cupid's bow crisp highlighter rim
    if (!skin.isMale) {
      ctx.strokeStyle = rgba(highObj.hex || skin.highlight, 0.48);
      ctx.lineWidth = Math.max(0.7, hr * 0.015);
      ctx.beginPath();
      ctx.moveTo(hc.x - mouthW * 0.22, mouthY - lipH * bowArch * 0.76);
      ctx.quadraticCurveTo(hc.x, mouthY - lipH * (0.34 / Math.max(0.75, Math.sqrt(cupidsBow))) - hr * 0.008, hc.x + mouthW * 0.22, mouthY - lipH * bowArch * 0.76);
      ctx.stroke();
    }

    // Lip Finish Specular Sheen
    const lipFinish = look.lipFinish || 'gloss';
    const glossAlpha = lipFinish === 'matte' ? 0.07 : lipFinish === 'velvet-satin' ? 0.32 : (skin.isMale ? 0.38 : 0.76);
    const lowerMidY = mouthY + lipH * 0.56 + partedGap * 0.72;
    ctx.fillStyle = rgba('#ffffff', glossAlpha);
    ctx.beginPath();
    ctx.ellipse(hc.x, lowerMidY, mouthW * 0.32, lipH * (lipFinish === 'gloss' ? 0.22 : 0.16), 0, 0, Math.PI * 2);
    ctx.fill();
    if (lipFinish === 'gloss' && !skin.isMale) {
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.beginPath();
      ctx.ellipse(hc.x - mouthW * 0.14, lowerMidY - lipH * 0.10, mouthW * 0.10, lipH * 0.10, -0.08, 0, Math.PI * 2);
      ctx.ellipse(hc.x + mouthW * 0.17, lowerMidY - lipH * 0.06, mouthW * 0.055, lipH * 0.07, 0.14, 0, Math.PI * 2);
      ctx.fill();
    }

    if (look.scar === 'lip-scar') {
      ctx.lineCap = 'round';
      ctx.strokeStyle = rgba(mixHex(skin.shadow, '#7c454a', 0.35), 0.52);
      ctx.lineWidth = Math.max(1.3, hr * 0.036);
      ctx.beginPath();
      ctx.moveTo(hc.x - hr * 0.16, hc.y + hr * 0.52);
      ctx.lineTo(hc.x - hr * 0.19, hc.y + hr * 0.67);
      ctx.stroke();

      ctx.strokeStyle = rgba(mixHex(skin.highlight, '#f6dcd8', 0.45), 0.78);
      ctx.lineWidth = Math.max(0.7, hr * 0.018);
      ctx.beginPath();
      ctx.moveTo(hc.x - hr * 0.16, hc.y + hr * 0.52);
      ctx.lineTo(hc.x - hr * 0.19, hc.y + hr * 0.67);
      ctx.stroke();
    }

    // 12. Masculine Facial Hair (Mustache, Goatee, Stubble, Sculpted Beard)
    if (look.facialHair && look.facialHair !== 'none') {
      const fhColor = mixHex(look.hairRootHex, '#18100d', 0.46);
      if (look.facialHair === 'light-stubble' || look.facialHair === 'trimmed-beard') {
        const isFull = look.facialHair === 'trimmed-beard';
        ctx.fillStyle = rgba(fhColor, isFull ? 0.72 : 0.26);
        ctx.beginPath();
        ctx.moveTo(hc.x - cheekW * 0.88, hc.y + hr * 0.24);
        ctx.bezierCurveTo(hc.x - jawW * 0.96, hc.y + hr * 0.72, hc.x - chinW * 1.05, chinY + hr * 0.02, hc.x, chinY + hr * 0.06);
        ctx.bezierCurveTo(hc.x + chinW * 1.05, chinY + hr * 0.02, hc.x + jawW * 0.96, hc.y + hr * 0.72, hc.x + cheekW * 0.88, hc.y + hr * 0.24);
        ctx.quadraticCurveTo(hc.x + mouthW * 1.15, mouthY - hr * 0.05, hc.x, mouthY - hr * 0.14);
        ctx.quadraticCurveTo(hc.x - mouthW * 1.15, mouthY - hr * 0.05, hc.x - cheekW * 0.88, hc.y + hr * 0.24);
        ctx.closePath();
        ctx.fill();
      }
      if (look.facialHair === 'goatee-stache' || look.facialHair === 'trimmed-beard') {
        // Crisp groomed mustache above upper lip
        ctx.strokeStyle = rgba(fhColor, 0.88);
        ctx.lineWidth = Math.max(1.8, hr * 0.062);
        ctx.beginPath();
        ctx.moveTo(hc.x - mouthW * 1.02, mouthY + hr * 0.02);
        ctx.quadraticCurveTo(hc.x - mouthW * 0.42, mouthY - lipH * 1.48, hc.x, mouthY - lipH * 1.16);
        ctx.quadraticCurveTo(hc.x + mouthW * 0.42, mouthY - lipH * 1.48, hc.x + mouthW * 1.02, mouthY + hr * 0.02);
        ctx.stroke();

        // Soul-patch + clean chin goatee
        ctx.fillStyle = rgba(fhColor, 0.84);
        ctx.beginPath();
        ctx.moveTo(hc.x - mouthW * 0.36, mouthY + lipH * 1.45);
        ctx.quadraticCurveTo(hc.x, mouthY + lipH * 1.85, hc.x + mouthW * 0.36, mouthY + lipH * 1.45);
        ctx.lineTo(hc.x + mouthW * 0.62, chinY - hr * 0.02);
        ctx.quadraticCurveTo(hc.x, chinY + hr * 0.06, hc.x - mouthW * 0.62, chinY - hr * 0.02);
        ctx.closePath();
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function drawHairFront(ctx, rig, lookConfig) {
    const look = clampLook(lookConfig);
    const hc = rig.joints.headCenter;
    const hr = rig.headR;
    const j = rig.joints;
    const style = look.hairStyle;
    const deepShadow = mixHex(look.hairRootHex, '#140b0e', 0.52);

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const grad = makeHairGradient(ctx, look, hc.y - hr * 1.25, hc.y + hr * 2.2);

    if (style === 'braided-crown' || style === 'milkmaid-braids') {
      // Soft middle-part crown + woven halo braid
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(hc.x - hr * 1.04, hc.y - hr * 0.06);
      ctx.bezierCurveTo(hc.x - hr * 1.04, hc.y - hr * 1.18, hc.x + hr * 1.04, hc.y - hr * 1.18, hc.x + hr * 1.04, hc.y - hr * 0.06);
      ctx.quadraticCurveTo(hc.x + hr * 0.52, hc.y - hr * 0.76, hc.x, hc.y - hr * 0.74);
      ctx.quadraticCurveTo(hc.x - hr * 0.52, hc.y - hr * 0.76, hc.x - hr * 1.04, hc.y - hr * 0.06);
      ctx.closePath();
      ctx.fill();

      const rows = style === 'milkmaid-braids' ? 2 : 1;
      for (let row = 0; row < rows; row++) {
        const yOff = row * -hr * 0.2;
        for (let i = -4; i <= 4; i++) {
          const angle = (i / 5) * 0.92;
          const bx = hc.x + Math.sin(angle) * hr * 0.94;
          const by = hc.y - Math.cos(angle) * hr * 0.96 + yOff;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(bx, by, hr * 0.24, hr * 0.15, angle, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = rgba(deepShadow, 0.45);
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    } else if (style === 'pixie-coiffure') {
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(hc.x - hr * 1.04, hc.y - hr * 0.12);
      ctx.bezierCurveTo(hc.x - hr * 1.04, hc.y - hr * 1.18, hc.x + hr * 0.98, hc.y - hr * 1.24, hc.x + hr * 1.05, hc.y - hr * 0.08);
      ctx.quadraticCurveTo(hc.x + hr * 0.54, hc.y - hr * 0.62, hc.x - hr * 0.16, hc.y - hr * 0.48);
      ctx.quadraticCurveTo(hc.x - hr * 0.72, hc.y - hr * 0.38, hc.x - hr * 1.04, hc.y - hr * 0.12);
      ctx.closePath();
      ctx.fill();
    } else if (style === 'marie-updo' || style === 'sleek-ponytail' || style === 'romantic-bun' || style === 'slick-gala') {
      // Swept-back royal crown with soft volume
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(hc.x - hr * 1.04, hc.y - hr * 0.06);
      ctx.bezierCurveTo(hc.x - hr * 1.02, hc.y - hr * 1.2, hc.x + hr * 1.02, hc.y - hr * 1.2, hc.x + hr * 1.04, hc.y - hr * 0.06);
      ctx.quadraticCurveTo(hc.x + hr * 0.54, hc.y - hr * 0.78, hc.x, hc.y - hr * 0.75);
      ctx.quadraticCurveTo(hc.x - hr * 0.54, hc.y - hr * 0.78, hc.x - hr * 1.04, hc.y - hr * 0.06);
      ctx.closePath();
      ctx.fill();
    } else if (style === 'male-curl-fringe') {
      // Sculpted wavy top volume + organic curls across forehead
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(hc.x - hr * 1.02, hc.y - hr * 0.08);
      ctx.bezierCurveTo(hc.x - hr * 1.08, hc.y - hr * 1.32, hc.x + hr * 1.08, hc.y - hr * 1.32, hc.x + hr * 1.02, hc.y - hr * 0.08);
      ctx.quadraticCurveTo(hc.x + hr * 0.58, hc.y - hr * 0.54, hc.x, hc.y - hr * 0.44);
      ctx.quadraticCurveTo(hc.x - hr * 0.58, hc.y - hr * 0.54, hc.x - hr * 1.02, hc.y - hr * 0.08);
      ctx.closePath();
      ctx.fill();
      for (let c = -3; c <= 3; c++) {
        const cxC = hc.x + c * hr * 0.26;
        const cyC = hc.y - hr * (0.58 - Math.abs(c) * 0.04);
        ctx.fillStyle = c % 2 === 0 ? grad : deepShadow;
        ctx.beginPath();
        ctx.ellipse(cxC, cyC, hr * 0.18, hr * 0.22, c * 0.14, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (style === 'sleek-tucked-bob') {
      // Glossy blonde bob swept neatly behind ears (Look #2)
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(hc.x - hr * 1.06, hc.y - hr * 0.02);
      ctx.bezierCurveTo(hc.x - hr * 1.1, hc.y - hr * 1.24, hc.x + hr * 1.1, hc.y - hr * 1.24, hc.x + hr * 1.06, hc.y - hr * 0.02);
      ctx.quadraticCurveTo(hc.x + hr * 0.58, hc.y - hr * 0.72, hc.x + hr * 0.18, hc.y - hr * 0.8);
      ctx.quadraticCurveTo(hc.x - hr * 0.58, hc.y - hr * 0.68, hc.x - hr * 1.06, hc.y - hr * 0.02);
      ctx.closePath();
      ctx.fill();
    } else {
      // Full voluminous parted crown + graceful face-framing waves / tendrils
      const partShift = style === 'side-swept-curls' || style === 'couture-lob' || style === 'glossy-spiral-curls' ? hr * 0.28 : 0;

      // Crown roots dome
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(hc.x - hr * 1.06, hc.y - hr * 0.02);
      ctx.bezierCurveTo(hc.x - hr * 1.12, hc.y - hr * 1.24, hc.x + hr * 1.12, hc.y - hr * 1.24, hc.x + hr * 1.06, hc.y - hr * 0.02);
      ctx.quadraticCurveTo(hc.x + hr * 0.68, hc.y - hr * 0.68, hc.x + partShift, hc.y - hr * 0.78);
      ctx.quadraticCurveTo(hc.x - hr * 0.68, hc.y - hr * 0.68, hc.x - hr * 1.06, hc.y - hr * 0.02);
      ctx.closePath();
      ctx.fill();

      // Soft tapered face-framing ribbons curving cleanly along temples & sweeping behind ears to collarbone
      const isLong =
        style === 'regal-waves' ||
        style === 'silk-straight' ||
        style === 'side-swept-curls' ||
        style === 'mermaid-curls' ||
        style === 'half-up-ribbon' ||
        style === 'hollywood-blowout' ||
        style === 'boho-half-tendrils' ||
        style === 'glossy-spiral-curls' ||
        style === 'messy-high-halfbun';
      const isCurtain = style === 'honey-curtain-shag' || style === 'wavy-curtain-shag';
      const frameEndY = isLong ? j.clavicleY + hr * 0.88 : isCurtain ? hc.y + hr * 1.25 : hc.y + hr * 0.92;

      [-1, 1].forEach(function (side) {
        const rootX = hc.x + partShift + side * hr * 0.06;
        const rootY = hc.y - hr * 0.94;
        const tipX = hc.x + side * hr * (isLong ? 1.18 : 1.02);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(rootX, rootY);
        ctx.bezierCurveTo(
          hc.x + side * hr * 1.12,
          hc.y - hr * 0.84,
          hc.x + side * hr * 1.28,
          hc.y + hr * 0.18,
          tipX,
          frameEndY
        );
        ctx.bezierCurveTo(
          hc.x + side * hr * 0.98,
          frameEndY - hr * 0.55,
          hc.x + side * hr * 0.98,
          hc.y + hr * 0.05,
          hc.x + side * hr * 0.86,
          hc.y - hr * 0.42
        );
        ctx.quadraticCurveTo(hc.x + side * hr * 0.48, hc.y - hr * 0.72, rootX, rootY);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = rgba(deepShadow, 0.32);
        ctx.lineWidth = Math.max(0.8, hr * 0.025);
        ctx.stroke();

        if (look.hairHighlightStrength > 0.05) {
          ctx.strokeStyle = rgba(look.hairHighlightHex, look.hairHighlightStrength * 0.48);
          ctx.lineWidth = Math.max(1.0, hr * 0.055);
          ctx.beginPath();
          ctx.moveTo(hc.x + side * hr * 0.44, hc.y - hr * 0.78);
          ctx.bezierCurveTo(
            hc.x + side * hr * 1.08,
            hc.y - hr * 0.52,
            hc.x + side * hr * 1.16,
            hc.y + hr * 0.25,
            tipX - side * hr * 0.08,
            frameEndY - hr * 0.25
          );
          ctx.stroke();
        }
      });
    }

    // Crown Halo Specular Sheen
    if (look.hairHighlightStrength > 0.05) {
      ctx.strokeStyle = rgba(look.hairHighlightHex, look.hairHighlightStrength * 0.52);
      ctx.lineWidth = Math.max(1.6, hr * 0.12);
      ctx.beginPath();
      ctx.arc(hc.x, hc.y - hr * 0.2, hr * 0.82, -Math.PI * 0.76, -Math.PI * 0.24);
      ctx.stroke();
    }

    ctx.restore();
  }

  window.CrownLooks = {
    SKIN_TONES: SKIN_TONES,
    UNDERTONES: UNDERTONES,
    FRECKLE_STYLES: FRECKLE_STYLES,
    MOLE_STYLES: MOLE_STYLES,
    BLUSH_STYLES: BLUSH_STYLES,
    BLUSH_PLACEMENTS: BLUSH_PLACEMENTS,
    SKIN_FINISHES: SKIN_FINISHES,
    BODY_GLOW_STYLES: BODY_GLOW_STYLES,
    BODY_FRECKLE_STYLES: BODY_FRECKLE_STYLES,
    BODY_SCAR_STYLES: BODY_SCAR_STYLES,
    BODY_VITILIGO_STYLES: BODY_VITILIGO_STYLES,
    CONTOUR_STYLES: CONTOUR_STYLES,
    SCAR_STYLES: SCAR_STYLES,
    SKIN_DETAILS: SKIN_DETAILS,
    TATTOOS: TATTOOS,
    EAR_SHAPES: EAR_SHAPES,
    TEETH_STYLES: TEETH_STYLES,
    LASH_STYLES: LASH_STYLES,
    MASCARA_LEVELS: MASCARA_LEVELS,
    WALK_STYLES: WALK_STYLES,
    EYE_SHAPES: EYE_SHAPES,
    EYE_COLORS: EYE_COLORS,
    PUPIL_SHAPES: PUPIL_SHAPES,
    EYE_DEPTH_PRESETS: EYE_DEPTH_PRESETS,
    BROW_STYLES: BROW_STYLES,
    BROW_COLOR_PRESETS: BROW_COLOR_PRESETS,
    NOSE_SHAPES: NOSE_SHAPES,
    LIP_SHAPES: LIP_SHAPES,
    LIP_FINISHES: LIP_FINISHES,
    JAW_SHAPES: JAW_SHAPES,
    EYELINER_STYLES: EYELINER_STYLES,
    EYESHADOW_PALETTES: EYESHADOW_PALETTES,
    LIPSTICK_SHADES: LIPSTICK_SHADES,
    HIGHLIGHTERS: HIGHLIGHTERS,
    LAID_EDGE_STYLES: LAID_EDGE_STYLES,
    FACIAL_HAIR_STYLES: FACIAL_HAIR_STYLES,
    BODY_HAIR_STYLES: BODY_HAIR_STYLES,
    HAIR_STYLES: HAIR_STYLES,
    HAIR_COLOR_PRESETS: HAIR_COLOR_PRESETS,
    FACE_SLIDER_LIMITS: FACE_SLIDER_LIMITS,
    createDefaultLook: createDefaultLook,
    clampLook: clampLook,
    getSkinPalette: getSkinPalette,
    drawHairBack: drawHairBack,
    drawHeadAndFace: drawHeadAndFace,
    drawHairFront: drawHairFront,
    colorUtils: {
      normalizeHex: normalizeHex,
      mixHex: mixHex,
      rgba: rgba,
      hslToHex: hslToHex,
      hexToHsl: hexToHsl,
    },
  };
})();
