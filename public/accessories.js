(function () {
  'use strict';

  window.CrownGame = window.CrownGame || {};

  const CROWNS = [
    { id: 'none', label: 'No Crown / Hat' },
    { id: 'sapphire-sovereign', label: 'Sapphire Sovereign', desc: 'Gilded points & royal sapphire cabochon' },
    { id: 'pearl-diadem', label: 'Riviera Diadem', desc: 'Sky-blue & pearl crest tiara' },
    { id: 'imperial-filigree', label: 'Imperial Filigree', desc: 'Ornate antique gold arch tiara' },
    { id: 'diamond-halo', label: 'Diamond Halo', desc: 'Delicate platinum & crystal coronet' },
    { id: 'tudor-pillbox', label: 'Velvet Pillbox Hat', desc: 'Royal velvet pillbox hat with pearl rim' },
    { id: 'french-beret', label: 'Parisian Wool Beret', desc: 'Tilted crimson-noir wool beret' },
    { id: 'pink-newsboy', label: 'Pastel Newsboy Cap', desc: 'Textured pastel baker-boy cap' },
    { id: 'pearl-headband', label: 'Padded Pearl Headband', desc: 'Plush satin headband studded with pearls' },
    { id: 'ribbon-barrettes', label: 'Ribbon Barrettes', desc: 'Twin pastel satin ribbon hair clips' },
    { id: 'riviera-sunhat', label: 'Riviera Wide Sunhat', desc: 'Woven straw sunhat with black silk ribbon' },
    { id: 'plumeria-clip-pink', label: 'Pink Plumeria Hair Clip', desc: 'Glossy translucent pink hibiscus claw clip' },
    { id: 'plumeria-clip-yellow', label: 'Yellow Plumeria Hair Clip', desc: 'Butter-yellow tropical plumeria hair flower' },
    { id: 'red-velvet-bow', label: 'Red Satin Bow Hair Clip', desc: 'Oversized cherry-red ribbon bow clip' },
  ];

  const EARRINGS = [
    { id: 'none', label: 'None' },
    { id: 'sapphire-drops', label: 'Sapphire Teardrops' },
    { id: 'pearl-studs', label: 'Versailles Pearls' },
    { id: 'gold-chandelier', label: 'Gold Chandeliers' },
    { id: 'diamond-hoops', label: 'Diamond Drops' },
    { id: 'gold-hoops', label: 'Sculpted Gold Hoops' },
    { id: 'gold-drops', label: 'Gold Pendant Drops' },
    { id: 'chunky-huggies', label: 'Chunky Croissant Hoops' },
    { id: 'heart-dangles', label: 'Coquette Pearl Hearts' },
    { id: 'pearl-chandelier', label: 'Pearl & Gold Drop Chandeliers' },
    { id: 'flower-cluster-drops', label: 'Pink Blossom Drop Earrings' },
    { id: 'red-bow-drops', label: 'Ruby Glitter Bow Earrings' },
    { id: 'thin-gold-hoops', label: 'Oversized Thin Gold Wire Hoops' },
  ];

  const NECKLACES = [
    { id: 'none', label: 'None' },
    { id: 'sapphire-pendant', label: 'Sapphire Pendant' },
    { id: 'diamond-choker', label: 'Imperial Choker' },
    { id: 'layered-pearls', label: 'Double Pearl Strand' },
    { id: 'gold-medallion', label: 'Sunburst Locket' },
    { id: 'black-choker', label: 'Velvet Lace Choker' },
    { id: 'pearl-choker', label: 'Vivienne Pearl Choker' },
    { id: 'gold-charm-pendant', label: 'Layered Gold Chains' },
    { id: 'tennis-choker', label: 'Diamond Tennis Necklace' },
    { id: 'cuban-link', label: 'Chunky Cuban Link' },
    { id: 'spiral-gold-oval', label: 'Oval Pendant Long Gold Chain' },
    { id: 'heart-cord-pendant', label: 'Black Cord Gold Heart Pendant' },
    { id: 'orchid-choker', label: 'Silk Orchid Ribbon Choker' },
    { id: 'pink-scallop-shell', label: 'Pink Shell Gold Chain' },
    { id: 'layered-shell-coins', label: 'Layered Gold Coin Chains' },
    { id: 'cross-gold-layered', label: 'Layered Gold Cross Necklaces' },
  ];

  const BRACELETS = [
    { id: 'none', label: 'No Bracelets' },
    { id: 'gold-bangles', label: 'Stacked Gold Bangles' },
    { id: 'cobalt-silver-cuffs', label: 'Cobalt & Silver Cuffs' },
    { id: 'layered-pearl-cuffs', label: 'Silver & Pearl Cuffs' },
    { id: 'clover-bracelet', label: 'Gilded Clover Chain' },
    { id: 'floral-arm-cuff', label: 'Enamel Floral Gold Bangles' },
    { id: 'tortoise-bangles', label: 'Amber Tortoise & Gold Cuffs' },
  ];

  const GLOVES = [
    { id: 'none', label: 'Bare Hands' },
    { id: 'ivory-opera', label: 'Ivory Opera Gloves' },
    { id: 'noir-satin', label: 'Noir Gala Gloves' },
    { id: 'lace-mittens', label: 'Gold-Trimmed Wrist' },
    { id: 'leather-moto', label: 'Fingerless Leather Gloves' },
  ];

  const EYEWEAR = [
    { id: 'none', label: 'None' },
    { id: 'cat-eye-sun', label: 'Riviera Cat-Eye' },
    { id: 'gold-aviator', label: 'Yacht Club Gold' },
    { id: 'rimless-tint', label: 'Y2K Rose Tinted' },
    { id: 'couture-square', label: 'Oversized Noir Acetate' },
    { id: 'wire-optical', label: 'Thin Gold Optical' },
    { id: 'oval-tint-specs', label: 'Rimless Brown-Tint Ovals' },
  ];

  const BELTS = [
    { id: 'none', label: 'None' },
    { id: 'gold-buckle', label: 'Leather Gold-Buckle Belt', desc: 'Structured Italian calfskin belt with brass clasp' },
    { id: 'pearl-waist-chain', label: 'Pearl & Gold Waist Chain', desc: 'Draped Y2K Chanel-inspired belly chain' },
    { id: 'obi-corset', label: 'Sculpted Obi Corset Belt', desc: 'Wide waist-cinching satin corset sash' },
    { id: 'studded-grommet', label: 'Double-Grommet Y2K Belt', desc: 'Grunge silver eyelets & hanging chain' },
    { id: 'ribbon-sash', label: 'Coquette Satin Bow Sash', desc: 'Long flowing ribbon tied neatly at waist' },
    { id: 'gold-coin-belt', label: 'Gold Medallion Coin Hip Belt', desc: 'Y2K linked brass coin hip chain belt' },
    { id: 'big-silver-buckle', label: 'Distressed Big-Buckle Hip Belt', desc: 'Wide grommet belt with rectangular silver buckle' },
  ];

  const BAGS = [
    { id: 'none', label: 'No Bag' },
    { id: 'quilted-chain', label: 'Quilted Chain Flap', desc: 'Classic quilted leather shoulder purse with gold chain' },
    { id: 'mini-kelly', label: 'Structured Top-Handle', desc: 'Polished luxury mini leather tote with lock' },
    { id: 'crystal-clutch', label: 'Crystal Gala Clutch', desc: 'Sparkling faceted evening minaudiere' },
    { id: 'crescent-shoulder', label: 'Noir Crescent Baguette', desc: 'Sleek Y2K underarm baguette purse' },
    { id: 'atelier-tote', label: 'Suede Atelier Tote', desc: 'Relaxed oversized everyday shopper tote' },
    { id: 'beaded-crescent', label: 'Beaded Floral Crescent', desc: 'Taupe pearl-and-floral embroidered shoulder crescent' },
    { id: 'tan-croc-bag', label: 'Tan Croc Mini Shoulder', desc: 'Embossed camel-tan crocodile curved shoulder bag' },
    { id: 'orchid-handbag', label: 'Sculpted Pink Orchid Purse', desc: '3D petal-shaped magenta & cream orchid handbag' },
    { id: 'yellow-floral-basket', label: 'Yellow Beaded Flower Bag', desc: 'Butter-yellow 3D flower-encrusted basket tote' },
    { id: 'caramel-bowling-bag', label: 'Caramel Matelasse Bag', desc: 'Ruched cognac leather bowling top-handle bag' },
    { id: 'leopard-pink-saddle', label: 'Pink Snakeskin & Leopard Saddle', desc: 'Y2K leopard & blush-python saddle bag' },
    { id: 'denim-buckle-bag', label: 'Light Denim Buckle Bag', desc: 'Washed baby-blue denim ring-buckle shoulder crescent' },
    { id: 'pink-tiedye-saddle', label: 'Pink Tie-Dye Saddle Bag', desc: 'Sunset pink-coral marbled kidney saddle bag' },
    { id: 'ivory-beaded-purse', label: 'Ivory & Bronze Beaded Purse', desc: 'Cream mini shoulder bag with bronze floral beadwork' },
  ];

  const SHOES = [
    { id: 'royal-pumps', label: 'Pointed Stiletto Pumps', kind: 'heel' },
    { id: 'ivory-slippers', label: 'Coquette Ballet Flats', kind: 'flat' },
    { id: 'strappy-heels', label: 'Gold Lace-Up Stilettos', kind: 'sandal' },
    { id: 'platform-heels', label: 'Noir Velvet Platforms', kind: 'platform' },
    { id: 'mary-janes', label: 'Patent Platform Mary Janes', kind: 'maryjane' },
    { id: 'riviera-sandals', label: 'Riviera Wedge Sandals', kind: 'wedge' },
    { id: 'satin-mules', label: 'Silk Bow Mules', kind: 'mule' },
    { id: 'chunky-loafers', label: 'Lug-Sole Gold Loafers', kind: 'loafer' },
    { id: 'riding-boots', label: 'Equestrian Knee Boots', kind: 'boot' },
    { id: 'chelsea-boots', label: 'Lugged Chelsea Boots', kind: 'boot' },
    { id: 'white-lace-boots', label: 'White Lace-Up Boots', kind: 'boot' },
    { id: 'thigh-boots', label: 'Noir Thigh-High Boots', kind: 'thighboot' },
    { id: 'mocha-slouch-boots', label: 'Mocha Slouchy Thigh Boots', kind: 'thighboot' },
    { id: 'white-chunky-platforms', label: 'White Chunky Platform Heels', kind: 'platform' },
    { id: 'pink-orchid-heels', label: 'Pink Orchid Stiletto Sandals', kind: 'sandal' },
    { id: 'yellow-orchid-mules', label: 'Yellow Orchid Heel Mules', kind: 'mule' },
    { id: 'leopard-shell-heels', label: 'Pink Leopard Seashell Heels', kind: 'sandal' },
    { id: 'red-bow-heels', label: 'Red Satin Bow Stilettos', kind: 'sandal' },
    { id: 'coral-feather-heels', label: 'Coral Feather Tie Stilettos', kind: 'sandal' },
    { id: 'cream-yeti-boots', label: 'Cream Shaggy Yeti Boots', kind: 'boot' },
    { id: 'gold-gladiator-heels', label: 'Gold Crystal Gladiator Heels', kind: 'sandal' },
    { id: 'chunky-sneakers', label: 'Chunky Street Sneakers', kind: 'sneaker' },
    { id: 'retro-runners', label: 'Retro Suede Trainers', kind: 'sneaker' },
    { id: 'polka-socks', label: 'Cozy Lounge Socks', kind: 'sock' },
    { id: 'rain-boots', label: 'Glossy Wellington Boots', kind: 'boot' },
    { id: 'barefoot', label: 'Barefoot', kind: 'bare' },
  ];

  const SOCKS = [
    { id: 'none', label: 'None / Bare Leg' },
    { id: 'crew-white', label: 'Ribbed Crew Socks' },
    { id: 'lace-ruffle', label: 'Coquette Lace Ankle Socks' },
    { id: 'striped-sport', label: 'Sport Stripe Socks' },
    { id: 'polka-socks', label: 'Polka Dot Socks' },
    { id: 'leg-warmers', label: 'Slouchy Knit Leg Warmers' },
    { id: 'sheer-tights', label: 'Sheer Silk Tights' },
    { id: 'fishnet-tights', label: 'Diamond Fishnets' },
    { id: 'knee-high', label: 'Knee-High Stockings' },
  ];

  const NAIL_SHAPES = [
    { id: 'natural', label: 'Natural Short' },
    { id: 'short-round', label: 'Soft Round' },
    { id: 'medium-almond', label: 'Almond Couture' },
    { id: 'long-coffin', label: 'Long Coffin' },
    { id: 'stiletto', label: 'Royal Stiletto' },
  ];

  const NAIL_COLORS = [
    { id: 'bare', label: 'Natural Buff', hex: '#f4d9cf' },
    { id: 'french-tip', label: 'French Tip', hex: '#fff7f4' },
    { id: 'tortoise-french', label: 'Tortoise Floral Tip', hex: '#7c4625' },
    { id: 'blush-pink', label: 'Ballet Blush', hex: '#eeaec0' },
    { id: 'crimson-red', label: 'Imperial Crimson', hex: '#a61c2c' },
    { id: 'obsidian-noir', label: 'Glossy Noir', hex: '#1c1820' },
    { id: 'champagne-gold', label: 'Gilded Gold', hex: '#d8b45c' },
    { id: 'sapphire-blue', label: 'Royal Sapphire', hex: '#2858a8' },
    { id: 'emerald-jade', label: 'Court Emerald', hex: '#226950' },
    { id: 'lavender-lilac', label: 'Lilac Glaze', hex: '#bea8dc' },
  ];

  const RINGS = [
    { id: 'none', label: 'No Rings' },
    { id: 'signet-gold', label: 'Royal Gold Signet' },
    { id: 'diamond-solitaire', label: 'Diamond Solitaire' },
    { id: 'stacked-silver', label: 'Stacked Silver Bands' },
    { id: 'pearl-cluster', label: 'Baroque Pearl Ring' },
  ];

  const PIERCINGS = [
    { id: 'none', label: 'No Piercings' },
    { id: 'nose-stud', label: 'Diamond Nose Stud' },
    { id: 'septum-ring', label: 'Gold Septum Ring' },
    { id: 'brow-barbell', label: 'Eyebrow Barbell' },
    { id: 'helix-hoops', label: 'Double Helix Hoops' },
  ];

  const WATCHES = [
    { id: 'none', label: 'No Watch' },
    { id: 'gold-tank', label: 'Gold Cartier Tank' },
    { id: 'leather-chrono', label: 'Leather Chronograph' },
    { id: 'smart-sport', label: 'Sleek Sport Watch' },
  ];

  function findById(list, id, fallbackIdx) {
    return (
      list.find(function (item) {
        return item.id === id;
      }) || list[fallbackIdx || 0]
    );
  }

  function clampAccessories(raw) {
    const src = raw || {};
    return {
      crown: findById(CROWNS, src.crown, 1).id,
      earrings: findById(EARRINGS, src.earrings, 1).id,
      piercings: findById(PIERCINGS, src.piercings, 0).id,
      necklace: findById(NECKLACES, src.necklace, 1).id,
      bracelets: findById(BRACELETS, src.bracelets, 0).id,
      watch: findById(WATCHES, src.watch, 0).id,
      rings: findById(RINGS, src.rings, 0).id,
      nailShape: findById(NAIL_SHAPES, src.nailShape, 0).id,
      nailColor: findById(NAIL_COLORS, src.nailColor, 0).id,
      gloves: findById(GLOVES, src.gloves, 0).id,
      eyewear: findById(EYEWEAR, src.eyewear, 0).id,
      belt: findById(BELTS, src.belt, 0).id,
      bag: findById(BAGS, src.bag, 0).id,
      socks: findById(SOCKS, src.socks, 0).id,
      shoes: findById(SHOES, src.shoes, 0).id,
    };
  }

  function createDefaultAccessories() {
    return clampAccessories({
      crown: 'sapphire-sovereign',
      earrings: 'sapphire-drops',
      piercings: 'none',
      necklace: 'sapphire-pendant',
      bracelets: 'none',
      watch: 'none',
      rings: 'none',
      nailShape: 'short-round',
      nailColor: 'bare',
      gloves: 'none',
      eyewear: 'none',
      belt: 'none',
      bag: 'none',
      socks: 'none',
      shoes: 'royal-pumps',
    });
  }

  function drawAccessories(ctx, rig, accConfig) {
    const acc = clampAccessories(accConfig);
    const j = rig.joints;
    const f = rig.fit;
    const hr = rig.headR;
    const hc = rig.joints.headCenter;
    const cx = rig.cx;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // 0. Layered Hosiery & Socks behind Shoes (anchored neatly along ankle/calf/knee)
    if (acc.socks !== 'none') {
      [-1, 1].forEach(function (side) {
        const hip = side < 0 ? j.hipL : j.hipR;
        const knee = side < 0 ? j.kneeL : j.kneeR;
        const calf = side < 0 ? j.calfL : j.calfR;
        const ank = side < 0 ? j.ankleL : j.ankleR;
        const wAnk = f.armThickness * 0.66;
        const wKnee = f.armThickness * 0.96;

        if (acc.socks === 'sheer-tights' || acc.socks === 'fishnet-tights') {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(cx + side * f.hipHalf * 0.92, hip.y - hr * 0.1);
          ctx.quadraticCurveTo(knee.x + side * wKnee, knee.y, ank.x + side * wAnk, ank.y + f.armThickness * 0.7);
          ctx.lineTo(ank.x - side * wAnk, ank.y + f.armThickness * 0.7);
          ctx.quadraticCurveTo(knee.x - side * wKnee * 0.85, knee.y, cx, hip.y + f.thighHalf * 0.45);
          ctx.closePath();
          if (acc.socks === 'sheer-tights') {
            ctx.fillStyle = 'rgba(24, 18, 28, 0.34)';
            ctx.fill();
          } else {
            ctx.clip();
            ctx.strokeStyle = 'rgba(22, 18, 26, 0.48)';
            ctx.lineWidth = 0.8;
            for (let k = -2; k < 14; k++) {
              const y0 = hip.y + k * hr * 0.34;
              ctx.beginPath();
              ctx.moveTo(cx - f.hipHalf, y0);
              ctx.lineTo(cx + f.hipHalf, y0 + hr * 0.68);
              ctx.moveTo(cx + f.hipHalf, y0);
              ctx.lineTo(cx - f.hipHalf, y0 + hr * 0.68);
              ctx.stroke();
            }
          }
          ctx.restore();
        } else if (acc.socks === 'knee-high') {
          const topY = knee.y + (calf.y - knee.y) * 0.25;
          ctx.fillStyle = '#1f1c25';
          ctx.beginPath();
          ctx.moveTo(calf.x - wKnee * 0.86, topY);
          ctx.lineTo(ank.x - wAnk, ank.y + f.armThickness * 0.72);
          ctx.lineTo(ank.x + wAnk, ank.y + f.armThickness * 0.72);
          ctx.lineTo(calf.x + wKnee * 0.86, topY);
          ctx.closePath();
          ctx.fill();
        } else if (acc.socks === 'leg-warmers') {
          const topY = calf.y - hr * 0.16;
          ctx.fillStyle = '#f3ece4';
          ctx.beginPath();
          ctx.moveTo(calf.x - wKnee * 0.98, topY);
          ctx.quadraticCurveTo(calf.x - wKnee * 1.15, (topY + ank.y) * 0.5, ank.x - wAnk * 1.28, ank.y + f.armThickness * 0.55);
          ctx.lineTo(ank.x + wAnk * 1.28, ank.y + f.armThickness * 0.55);
          ctx.quadraticCurveTo(calf.x + wKnee * 1.15, (topY + ank.y) * 0.5, calf.x + wKnee * 0.98, topY);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(165, 148, 134, 0.48)';
          ctx.lineWidth = Math.max(0.8, hr * 0.024);
          for (let ri = 0; ri < 4; ri++) {
            const ry = topY + (ank.y - topY) * (0.2 + ri * 0.22);
            ctx.beginPath();
            ctx.moveTo(ank.x - wAnk * 1.14, ry);
            ctx.quadraticCurveTo(ank.x, ry + hr * 0.06, ank.x + wAnk * 1.14, ry);
            ctx.stroke();
          }
        } else {
          const topY = ank.y - f.armThickness * 1.4;
          ctx.fillStyle = acc.socks === 'polka-socks' ? '#fff4f8' : '#f7f7fa';
          ctx.beginPath();
          ctx.moveTo(ank.x - wAnk * 0.96, topY);
          ctx.lineTo(ank.x - wAnk * 0.92, ank.y + f.armThickness * 0.72);
          ctx.lineTo(ank.x + wAnk * 0.92, ank.y + f.armThickness * 0.72);
          ctx.lineTo(ank.x + wAnk * 0.96, topY);
          ctx.closePath();
          ctx.fill();
          if (acc.socks === 'striped-sport') {
            ctx.strokeStyle = '#254488';
            ctx.lineWidth = Math.max(1.1, hr * 0.036);
            ctx.beginPath();
            ctx.moveTo(ank.x - wAnk * 0.95, topY + hr * 0.08);
            ctx.lineTo(ank.x + wAnk * 0.95, topY + hr * 0.08);
            ctx.moveTo(ank.x - wAnk * 0.95, topY + hr * 0.16);
            ctx.lineTo(ank.x + wAnk * 0.95, topY + hr * 0.16);
            ctx.stroke();
          } else if (acc.socks === 'lace-ruffle') {
            ctx.strokeStyle = '#e7dbe4';
            ctx.lineWidth = Math.max(1.6, hr * 0.05);
            ctx.beginPath();
            ctx.moveTo(ank.x - wAnk * 1.06, topY);
            ctx.quadraticCurveTo(ank.x, topY + hr * 0.08, ank.x + wAnk * 1.06, topY);
            ctx.stroke();
          }
        }
      });
    }

    // 1. Sculpted Footwear (anchored strictly to anatomical ankle, calf & knee widths)
    if (acc.shoes !== 'none' && acc.shoes !== 'barefoot') {
      [-1, 1].forEach(function (side) {
        const knee = side < 0 ? j.kneeL : j.kneeR;
        const calf = side < 0 ? j.calfL : j.calfR;
        const ank = side < 0 ? j.ankleL : j.ankleR;
        const calW = f.armThickness * (0.72 + (f.calves || 0.96) * 0.24);
        const w = f.armThickness * 0.72;
        const footBot = ank.y + f.armThickness * 1.48;

        if (acc.shoes === 'riding-boots' || acc.shoes === 'chelsea-boots' || acc.shoes === 'rain-boots' || acc.shoes === 'white-lace-boots') {
          const isChelsea = acc.shoes === 'chelsea-boots';
          const isWhite = acc.shoes === 'white-lace-boots';
          const isRain = acc.shoes === 'rain-boots';
          const bootTopY = isChelsea ? ank.y - f.armThickness * 1.65 : knee.y + (calf.y - knee.y) * (isRain ? 0.55 : 0.28);
          const topX = isChelsea ? ank.x : knee.x + (calf.x - knee.x) * 0.3;
          const topHalfW = isChelsea ? w * 1.08 : Math.max(calW * 0.94, w * 1.18);

          ctx.fillStyle = isWhite ? '#f3f1ed' : isRain ? '#f3cb4e' : isChelsea ? '#1e1b22' : '#2b1c17';
          ctx.beginPath();
          ctx.moveTo(topX - topHalfW, bootTopY);
          ctx.bezierCurveTo(calf.x - calW * 0.95, (bootTopY + ank.y) * 0.5, ank.x - w * 1.02, ank.y, ank.x - w * 1.06, ank.y + f.armThickness * 0.96);
          ctx.quadraticCurveTo(ank.x, footBot, ank.x + w * 1.06, ank.y + f.armThickness * 0.96);
          ctx.bezierCurveTo(ank.x + w * 1.02, ank.y, calf.x + calW * 0.95, (bootTopY + ank.y) * 0.5, topX + topHalfW, bootTopY);
          ctx.closePath();
          ctx.fill();

          // Thick lugged sole for Chelsea/lace-up/rain boots
          ctx.fillStyle = isRain ? '#262936' : '#18161b';
          ctx.fillRect(ank.x - w * 1.08, ank.y + f.armThickness * 0.96, w * 2.16, f.armThickness * 0.28);

          if (isWhite) {
            ctx.strokeStyle = '#8b8691';
            ctx.lineWidth = Math.max(0.85, hr * 0.024);
            for (let li = 0; li < 4; li++) {
              const ly = bootTopY + (ank.y - bootTopY) * (0.22 + li * 0.18);
              ctx.beginPath();
              ctx.moveTo(ank.x - w * 0.42, ly);
              ctx.lineTo(ank.x + w * 0.42, ly + hr * 0.05);
              ctx.moveTo(ank.x + w * 0.42, ly);
              ctx.lineTo(ank.x - w * 0.42, ly + hr * 0.05);
              ctx.stroke();
            }
          } else if (isChelsea) {
            ctx.fillStyle = '#33303a';
            ctx.fillRect(ank.x + side * w * 0.28 - w * 0.22, bootTopY + hr * 0.08, w * 0.44, hr * 0.26);
          } else if (acc.shoes === 'riding-boots') {
            ctx.strokeStyle = '#d4af55';
            ctx.lineWidth = Math.max(1.2, hr * 0.038);
            ctx.beginPath();
            ctx.moveTo(topX - topHalfW * 0.96, bootTopY + hr * 0.05);
            ctx.lineTo(topX + topHalfW * 0.96, bootTopY + hr * 0.05);
            ctx.stroke();
          }
        } else if (acc.shoes === 'thigh-boots' || acc.shoes === 'mocha-slouch-boots') {
          const isMochaSlouch = acc.shoes === 'mocha-slouch-boots';
          const hip = side < 0 ? j.hipL : j.hipR;
          const bootTopY = hip.y + (knee.y - hip.y) * 0.56;
          ctx.fillStyle = isMochaSlouch ? '#755c4b' : '#18161c';
          ctx.beginPath();
          ctx.moveTo(knee.x - f.thighHalf * 0.76, bootTopY);
          ctx.quadraticCurveTo(knee.x - w * 1.18, knee.y, ank.x - w, ank.y + f.armThickness * 0.94);
          ctx.quadraticCurveTo(ank.x, footBot, ank.x + w, ank.y + f.armThickness * 0.94);
          ctx.quadraticCurveTo(knee.x + w * 1.18, knee.y, knee.x + f.thighHalf * 0.76, bootTopY);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = isMochaSlouch ? '#4f3a2e' : '#3b3742';
          ctx.lineWidth = Math.max(0.9, hr * 0.028);
          ctx.stroke();
          if (isMochaSlouch) {
            ctx.strokeStyle = 'rgba(232, 206, 184, 0.36)';
            for (let si = 0; si < 5; si++) {
              const sy = knee.y + (ank.y - knee.y) * (0.08 + si * 0.17);
              ctx.beginPath();
              ctx.moveTo(ank.x - w * 0.88, sy);
              ctx.quadraticCurveTo(ank.x, sy + hr * 0.09, ank.x + w * 0.88, sy);
              ctx.stroke();
            }
          }
        } else if (acc.shoes === 'cream-yeti-boots') {
          const bootTopY = knee.y + (calf.y - knee.y) * 0.32;
          const topX = knee.x + (calf.x - knee.x) * 0.28;
          ctx.fillStyle = '#f2eadc';
          ctx.beginPath();
          ctx.moveTo(topX - calW * 1.14, bootTopY);
          ctx.quadraticCurveTo(calf.x - calW * 1.38, (bootTopY + ank.y) * 0.54, ank.x - w * 1.48, ank.y + f.armThickness * 1.04);
          ctx.quadraticCurveTo(ank.x, footBot + hr * 0.04, ank.x + w * 1.48, ank.y + f.armThickness * 1.04);
          ctx.quadraticCurveTo(calf.x + calW * 1.38, (bootTopY + ank.y) * 0.54, topX + calW * 1.14, bootTopY);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#d4c3a8';
          ctx.lineWidth = Math.max(0.9, hr * 0.026);
          ctx.stroke();
          // Cream leather top buckle cuff
          ctx.fillStyle = '#e7dbc6';
          ctx.fillRect(topX - calW * 1.08, bootTopY, calW * 2.16, hr * 0.22);
          ctx.fillStyle = '#cfa346';
          ctx.fillRect(topX - hr * 0.07, bootTopY + hr * 0.05, hr * 0.14, hr * 0.12);
        } else if (
          acc.shoes === 'strappy-heels' ||
          acc.shoes === 'riviera-sandals' ||
          acc.shoes === 'platform-heels' ||
          acc.shoes === 'white-chunky-platforms' ||
          acc.shoes === 'pink-orchid-heels' ||
          acc.shoes === 'leopard-shell-heels' ||
          acc.shoes === 'red-bow-heels' ||
          acc.shoes === 'coral-feather-heels' ||
          acc.shoes === 'gold-gladiator-heels'
        ) {
          const isPlat = acc.shoes === 'platform-heels' || acc.shoes === 'white-chunky-platforms';
          const isWhitePlat = acc.shoes === 'white-chunky-platforms';
          const isWedge = acc.shoes === 'riviera-sandals';
          const isGlad = acc.shoes === 'gold-gladiator-heels';
          const strapCol = isWhitePlat
            ? '#ffffff'
            : isPlat
              ? '#1b1820'
              : isWedge
                ? '#e6c99b'
                : acc.shoes === 'pink-orchid-heels'
                  ? '#d81e78'
                  : acc.shoes === 'leopard-shell-heels'
                    ? '#efb2c8'
                    : acc.shoes === 'red-bow-heels'
                      ? '#cc1c28'
                      : acc.shoes === 'coral-feather-heels'
                        ? '#e63946'
                        : '#d4af55';
          const soleCol = isWhitePlat ? '#f2f0ec' : isPlat ? '#121016' : isWedge ? '#b88f5c' : strapCol;
          ctx.fillStyle = soleCol;
          ctx.beginPath();
          ctx.roundRect(ank.x - w * 0.94, ank.y + f.armThickness * (isPlat ? 0.68 : 0.76), w * 1.88, f.armThickness * (isPlat ? 0.72 : 0.44), 4);
          ctx.fill();
          ctx.strokeStyle = strapCol;
          ctx.lineWidth = Math.max(1.5, hr * 0.044);
          ctx.beginPath();
          ctx.moveTo(ank.x - w * 0.84, ank.y + f.armThickness * 0.14);
          ctx.lineTo(ank.x + w * 0.84, ank.y + f.armThickness * 0.14);
          ctx.moveTo(ank.x - w * 0.86, ank.y + f.armThickness * 0.64);
          ctx.quadraticCurveTo(ank.x, ank.y + f.armThickness * 0.48, ank.x + w * 0.86, ank.y + f.armThickness * 0.64);
          ctx.stroke();
          if (acc.shoes === 'pink-orchid-heels' || acc.shoes === 'coral-feather-heels' || acc.shoes === 'red-bow-heels') {
            ctx.fillStyle = acc.shoes === 'pink-orchid-heels' ? '#f72585' : acc.shoes === 'coral-feather-heels' ? '#f25c54' : '#e02430';
            ctx.beginPath();
            ctx.ellipse(ank.x - w * 0.28, ank.y + f.armThickness * 0.56, hr * 0.09, hr * 0.06, -0.3, 0, Math.PI * 2);
            ctx.ellipse(ank.x + w * 0.28, ank.y + f.armThickness * 0.56, hr * 0.09, hr * 0.06, 0.3, 0, Math.PI * 2);
            ctx.fill();
          } else if (isGlad) {
            ctx.strokeStyle = '#e5be58';
            ctx.lineWidth = Math.max(0.85, hr * 0.025);
            for (let gi = 0; gi < 4; gi++) {
              const gy = knee.y + (ank.y - knee.y) * (0.28 + gi * 0.18);
              ctx.beginPath();
              ctx.moveTo(ank.x - w * 0.92, gy);
              ctx.lineTo(ank.x + w * 0.92, gy + hr * 0.09);
              ctx.moveTo(ank.x + w * 0.92, gy);
              ctx.lineTo(ank.x - w * 0.92, gy + hr * 0.09);
              ctx.stroke();
            }
          }
        } else if (acc.shoes === 'chunky-loafers' || acc.shoes === 'mary-janes') {
          const isLoafer = acc.shoes === 'chunky-loafers';
          ctx.fillStyle = isLoafer ? '#221d24' : '#18161b';
          ctx.beginPath();
          ctx.moveTo(ank.x - w * 0.88, ank.y + f.armThickness * 0.34);
          ctx.quadraticCurveTo(ank.x, ank.y + f.armThickness * 0.56, ank.x + w * 0.88, ank.y + f.armThickness * 0.34);
          ctx.lineTo(ank.x + w * 1.06, ank.y + f.armThickness * 0.94);
          ctx.quadraticCurveTo(ank.x, footBot, ank.x - w * 1.06, ank.y + f.armThickness * 0.94);
          ctx.closePath();
          ctx.fill();
          // Lugged platform outsole
          ctx.fillStyle = '#0e0c10';
          ctx.fillRect(ank.x - w * 1.08, ank.y + f.armThickness * 0.92, w * 2.16, f.armThickness * 0.34);
          // Gold snaffle bit (loafer) or instep buckle strap (Mary Jane)
          ctx.strokeStyle = isLoafer ? '#d4af55' : '#2a2630';
          ctx.lineWidth = Math.max(1.4, hr * 0.042);
          ctx.beginPath();
          ctx.moveTo(ank.x - w * 0.72, ank.y + f.armThickness * (isLoafer ? 0.64 : 0.22));
          ctx.lineTo(ank.x + w * 0.72, ank.y + f.armThickness * (isLoafer ? 0.64 : 0.22));
          ctx.stroke();
        } else if (acc.shoes === 'chunky-sneakers' || acc.shoes === 'retro-runners') {
          const isRetro = acc.shoes === 'retro-runners';
          ctx.fillStyle = isRetro ? '#e6dfd5' : '#ece9e4';
          ctx.beginPath();
          ctx.moveTo(ank.x - w * 0.94, ank.y + f.armThickness * 0.22);
          ctx.quadraticCurveTo(ank.x, ank.y + f.armThickness * 0.38, ank.x + w * 0.94, ank.y + f.armThickness * 0.22);
          ctx.lineTo(ank.x + w * 1.14, ank.y + f.armThickness * 0.86);
          ctx.lineTo(ank.x - w * 1.14, ank.y + f.armThickness * 0.86);
          ctx.closePath();
          ctx.fill();
          // Sculpted chunky midsole + gum/dark tread
          ctx.fillStyle = isRetro ? '#c28f5c' : '#ffffff';
          ctx.fillRect(ank.x - w * 1.16, ank.y + f.armThickness * 0.84, w * 2.32, f.armThickness * 0.38);
          ctx.strokeStyle = isRetro ? '#3b5278' : '#b4b1aa';
          ctx.lineWidth = Math.max(1.0, hr * 0.03);
          ctx.strokeRect(ank.x - w * 1.16, ank.y + f.armThickness * 0.84, w * 2.32, f.armThickness * 0.38);
        } else if (acc.shoes === 'satin-mules' || acc.shoes === 'yellow-orchid-mules') {
          const isYel = acc.shoes === 'yellow-orchid-mules';
          ctx.fillStyle = isYel ? '#f4e37a' : '#e8b6c2';
          ctx.beginPath();
          ctx.ellipse(ank.x, ank.y + f.armThickness * 0.85, w * 1.02, f.armThickness * 0.58, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = isYel ? '#fff8ec' : '#fff5f7';
          ctx.beginPath();
          ctx.ellipse(ank.x, ank.y + f.armThickness * 0.54, w * 0.82, f.armThickness * 0.34, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (acc.shoes === 'polka-socks') {
          const sockTopY = ank.y - f.armThickness * 1.15;
          ctx.fillStyle = '#fff5f8';
          ctx.beginPath();
          ctx.moveTo(ank.x - w * 0.82, sockTopY);
          ctx.lineTo(ank.x + w * 0.82, sockTopY);
          ctx.lineTo(ank.x + w * 0.94, ank.y + f.armThickness * 0.9);
          ctx.quadraticCurveTo(ank.x, ank.y + f.armThickness * 1.38, ank.x - w * 0.94, ank.y + f.armThickness * 0.9);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#eb84a6';
          [[-0.3, -0.45], [0.28, -0.15], [-0.22, 0.25], [0.32, 0.58]].forEach(function (pt) {
            ctx.beginPath();
            ctx.arc(ank.x + pt[0] * w, ank.y + pt[1] * f.armThickness, Math.max(1.1, hr * 0.032), 0, Math.PI * 2);
            ctx.fill();
          });
        } else {
          // Pointed royal stiletto pumps / ballet flats
          ctx.fillStyle = acc.shoes === 'ivory-slippers' ? '#f4ece2' : '#253966';
          ctx.beginPath();
          ctx.moveTo(ank.x - w * 0.84, ank.y + f.armThickness * 0.35);
          ctx.quadraticCurveTo(ank.x, ank.y + f.armThickness * 0.65, ank.x + w * 0.84, ank.y + f.armThickness * 0.35);
          ctx.lineTo(ank.x + w * 0.98, ank.y + f.armThickness * 0.95);
          ctx.quadraticCurveTo(ank.x, footBot, ank.x - w * 0.98, ank.y + f.armThickness * 0.95);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#c89e47';
          ctx.lineWidth = Math.max(0.9, hr * 0.028);
          ctx.stroke();
        }
      });
    }

    // 2. Gloves (opera, wrist, or fingerless moto)
    if (acc.gloves !== 'none') {
      const gloveColor = acc.gloves === 'noir-satin' || acc.gloves === 'leather-moto' ? '#201922' : '#f8f2ea';
      const gloveBorder = acc.gloves === 'noir-satin' || acc.gloves === 'leather-moto' ? '#3d3042' : '#d8c5b2';
      const startFromElbow = acc.gloves === 'ivory-opera' || acc.gloves === 'noir-satin';

      [-1, 1].forEach(function (side) {
        const elb = side < 0 ? j.elbowL : j.elbowR;
        const wr = side < 0 ? j.wristL : j.wristR;
        const topX = startFromElbow ? elb.x : elb.x + (wr.x - elb.x) * 0.72;
        const topY = startFromElbow ? elb.y + hr * 0.06 : elb.y + (wr.y - elb.y) * 0.72;
        const topHalf = startFromElbow ? f.armThickness * 0.82 : f.armThickness * 0.64;
        const wrHalf = f.armThickness * 0.56;
        const handTip = acc.gloves === 'leather-moto' ? f.armThickness * 1.15 : f.armThickness * 2.05;

        ctx.fillStyle = gloveColor;
        ctx.beginPath();
        ctx.moveTo(topX + side * topHalf, topY);
        ctx.lineTo(wr.x + side * wrHalf, wr.y);
        ctx.quadraticCurveTo(wr.x + side * wrHalf * 0.7, wr.y + handTip, wr.x - side * wrHalf * 0.14, wr.y + handTip);
        ctx.quadraticCurveTo(wr.x - side * wrHalf * 0.9, wr.y + handTip * 0.65, wr.x - side * wrHalf, wr.y);
        ctx.lineTo(topX - side * topHalf, topY);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = gloveBorder;
        ctx.lineWidth = Math.max(0.9, hr * 0.028);
        ctx.stroke();

        if (acc.gloves === 'lace-mittens') {
          ctx.strokeStyle = '#d4af55';
          ctx.lineWidth = Math.max(1.2, hr * 0.04);
          ctx.beginPath();
          ctx.moveTo(topX - side * topHalf, topY);
          ctx.lineTo(topX + side * topHalf, topY);
          ctx.stroke();
        }
      });
    }

    // 2b. Belts & Waist Chains (hugging natural waistL/R & highHip)
    if (acc.belt && acc.belt !== 'none') {
      const wHalf = f.waistHalf + Math.max(1.6, hr * 0.048);
      const wy = j.waistL.y;
      if (acc.belt === 'gold-buckle') {
        ctx.fillStyle = '#241c1a';
        ctx.fillRect(cx - wHalf, wy - hr * 0.09, wHalf * 2, hr * 0.18);
        ctx.strokeStyle = '#d8b256';
        ctx.lineWidth = Math.max(1.4, hr * 0.044);
        ctx.strokeRect(cx - hr * 0.16, wy - hr * 0.11, hr * 0.32, hr * 0.22);
      } else if (acc.belt === 'pearl-waist-chain') {
        ctx.strokeStyle = '#e6c66e';
        ctx.lineWidth = Math.max(1.0, hr * 0.03);
        ctx.beginPath();
        ctx.moveTo(cx - wHalf, wy - hr * 0.04);
        ctx.quadraticCurveTo(cx, wy + hr * 0.24, cx + wHalf, wy - hr * 0.04);
        ctx.stroke();
        for (let i = -3; i <= 3; i++) {
          ctx.fillStyle = '#fff9f2';
          ctx.beginPath();
          ctx.arc(cx + i * wHalf * 0.26, wy + hr * 0.1 - Math.abs(i) * hr * 0.03, Math.max(1.4, hr * 0.044), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (acc.belt === 'obi-corset') {
        ctx.fillStyle = '#1d171f';
        ctx.beginPath();
        ctx.moveTo(cx - wHalf, wy - hr * 0.22);
        ctx.quadraticCurveTo(cx, wy - hr * 0.32, cx + wHalf, wy - hr * 0.22);
        ctx.lineTo(cx + wHalf * 1.03, wy + hr * 0.22);
        ctx.quadraticCurveTo(cx, wy + hr * 0.34, cx - wHalf * 1.03, wy + hr * 0.22);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#d4af55';
        ctx.lineWidth = Math.max(1.0, hr * 0.03);
        ctx.stroke();
      } else if (acc.belt === 'studded-grommet') {
        ctx.fillStyle = '#18171c';
        ctx.fillRect(cx - wHalf, wy - hr * 0.09, wHalf * 2, hr * 0.18);
        ctx.fillStyle = '#dce2ec';
        for (let si = -3; si <= 3; si++) {
          ctx.beginPath();
          ctx.arc(cx + si * wHalf * 0.26, wy, Math.max(1.4, hr * 0.044), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (acc.belt === 'ribbon-sash') {
        ctx.fillStyle = '#eab4c6';
        ctx.fillRect(cx - wHalf, wy - hr * 0.08, wHalf * 2, hr * 0.16);
        ctx.beginPath();
        ctx.ellipse(cx - hr * 0.18, wy, hr * 0.16, hr * 0.09, -0.22, 0, Math.PI * 2);
        ctx.ellipse(cx + hr * 0.18, wy, hr * 0.16, hr * 0.09, 0.22, 0, Math.PI * 2);
        ctx.fill();
      } else if (acc.belt === 'gold-coin-belt') {
        const yHip = j.highHipL.y;
        ctx.strokeStyle = '#d4af55';
        ctx.lineWidth = Math.max(1.2, hr * 0.036);
        ctx.beginPath();
        ctx.moveTo(cx - f.highHipHalf, yHip - hr * 0.04);
        ctx.quadraticCurveTo(cx, yHip + hr * 0.12, cx + f.highHipHalf, yHip - hr * 0.04);
        ctx.stroke();
        ctx.fillStyle = '#e7c56b';
        for (let ci = -3; ci <= 3; ci++) {
          ctx.beginPath();
          ctx.arc(cx + ci * f.highHipHalf * 0.28, yHip + hr * 0.04 - Math.abs(ci) * hr * 0.02, Math.max(2.0, hr * 0.068), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (acc.belt === 'big-silver-buckle') {
        const yHip = j.highHipL.y;
        ctx.fillStyle = '#25262c';
        ctx.fillRect(cx - f.highHipHalf, yHip - hr * 0.08, f.highHipHalf * 2, hr * 0.17);
        ctx.strokeStyle = '#dce2ec';
        ctx.lineWidth = Math.max(1.8, hr * 0.056);
        ctx.strokeRect(cx - hr * 0.18, yHip - hr * 0.14, hr * 0.36, hr * 0.28);
      }
    }

    // 2c. Handbags & Purses (carried neatly at right wrist or shoulder)
    if (acc.bag && acc.bag !== 'none') {
      const wr = j.wristR;
      const elb = j.elbowR;
      const bagX = wr.x + f.armThickness * 0.68;
      const bagY = wr.y + f.armThickness * 1.25;
      const bagW = hr * (acc.bag === 'atelier-tote' ? 0.62 : acc.bag === 'caramel-bowling-bag' ? 0.52 : acc.bag === 'crystal-clutch' ? 0.36 : 0.44);
      const bagH = hr * (acc.bag === 'atelier-tote' ? 0.56 : acc.bag === 'crystal-clutch' ? 0.22 : 0.34);

      if (acc.bag !== 'crystal-clutch') {
        ctx.strokeStyle = acc.bag === 'quilted-chain' ? '#d4af55' : acc.bag === 'denim-buckle-bag' ? '#85a9d0' : '#4a3529';
        ctx.lineWidth = Math.max(1.2, hr * 0.036);
        ctx.beginPath();
        ctx.moveTo(bagX - bagW * 0.28, bagY - bagH * 0.42);
        ctx.quadraticCurveTo(elb.x + f.armThickness * 0.4, elb.y + hr * 0.15, wr.x, wr.y);
        ctx.stroke();
      }

      ctx.fillStyle =
        acc.bag === 'atelier-tote'
          ? '#8c5f42'
          : acc.bag === 'crystal-clutch'
            ? '#eef3fb'
            : acc.bag === 'mini-kelly'
              ? '#5a202d'
              : acc.bag === 'beaded-crescent'
                ? '#d7c8b4'
                : acc.bag === 'tan-croc-bag'
                  ? '#b88e60'
                  : acc.bag === 'orchid-handbag'
                    ? '#e83d84'
                    : acc.bag === 'yellow-floral-basket'
                      ? '#f2dd7e'
                      : acc.bag === 'caramel-bowling-bag'
                        ? '#a67648'
                        : acc.bag === 'leopard-pink-saddle'
                          ? '#f29bc0'
                          : acc.bag === 'denim-buckle-bag'
                            ? '#82a7d2'
                            : acc.bag === 'pink-tiedye-saddle'
                              ? '#ec7478'
                              : acc.bag === 'ivory-beaded-purse'
                                ? '#ede3cd'
                                : '#1e1a21';
      ctx.beginPath();
      ctx.roundRect(bagX - bagW * 0.5, bagY - bagH * 0.5, bagW, bagH, 4);
      ctx.fill();
      ctx.strokeStyle = acc.bag === 'crystal-clutch' || acc.bag === 'denim-buckle-bag' ? '#cbd5e8' : '#d4af55';
      ctx.lineWidth = Math.max(1.0, hr * 0.032);
      ctx.stroke();
      ctx.fillStyle = acc.bag === 'pink-tiedye-saddle' ? '#d4af55' : '#e2be64';
      ctx.beginPath();
      ctx.arc(bagX, bagY - bagH * 0.05, Math.max(1.5, hr * 0.048), 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Necklaces (anchored cleanly around neckBase & clavicleY)
    if (acc.necklace !== 'none') {
      const neckW = f.neckHalf * 1.06;
      const topNeckY = j.neck.y + hr * 0.12;
      const dropY = j.clavicleY + hr * 0.28;

      if (acc.necklace === 'diamond-choker' || acc.necklace === 'tennis-choker') {
        const isTennis = acc.necklace === 'tennis-choker';
        const chokerH = hr * (isTennis ? 0.12 : 0.24);
        ctx.fillStyle = '#f2eef7';
        ctx.beginPath();
        ctx.moveTo(cx - neckW, topNeckY);
        ctx.quadraticCurveTo(cx, topNeckY + hr * 0.12, cx + neckW, topNeckY);
        ctx.lineTo(cx + neckW * 1.08, topNeckY + chokerH);
        ctx.quadraticCurveTo(cx, topNeckY + chokerH + hr * 0.14, cx - neckW * 1.08, topNeckY + chokerH);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#c9b896';
        ctx.lineWidth = Math.max(0.9, hr * 0.028);
        ctx.stroke();
        for (let d = -2; d <= 2; d++) {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(cx + d * neckW * 0.36, topNeckY + chokerH * 0.56, Math.max(1.2, hr * 0.036), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (acc.necklace === 'cuban-link') {
        ctx.strokeStyle = '#dfba5a';
        ctx.lineWidth = Math.max(2.6, hr * 0.085);
        ctx.beginPath();
        ctx.moveTo(cx - neckW * 1.08, j.neckBase.y - hr * 0.04);
        ctx.quadraticCurveTo(cx, j.clavicleY + hr * 0.2, cx + neckW * 1.08, j.neckBase.y - hr * 0.04);
        ctx.stroke();
      } else if (acc.necklace === 'layered-pearls') {
        [0, hr * 0.16].forEach(function (off, idx) {
          const count = idx === 0 ? 7 : 9;
          for (let i = 0; i < count; i++) {
            const t = i / (count - 1);
            const ang = (t - 0.5) * Math.PI * 0.85;
            const px = cx + Math.sin(ang) * f.neckHalf * (1.28 + idx * 0.22);
            const py = j.neckBase.y + Math.cos(ang) * hr * (0.28 + idx * 0.12) + off;
            ctx.fillStyle = '#fff9f0';
            ctx.beginPath();
            ctx.arc(px, py, Math.max(1.5, hr * 0.052), 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = 'rgba(184, 155, 118, 0.55)';
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        });
      } else if (acc.necklace === 'black-choker' || acc.necklace === 'orchid-choker') {
        const isOrc = acc.necklace === 'orchid-choker';
        const chokerH = hr * 0.14;
        ctx.fillStyle = isOrc ? '#f3dce6' : '#18151b';
        ctx.beginPath();
        ctx.moveTo(cx - neckW * 1.02, topNeckY + hr * 0.06);
        ctx.quadraticCurveTo(cx, topNeckY + hr * 0.16, cx + neckW * 1.02, topNeckY + hr * 0.06);
        ctx.lineTo(cx + neckW * 1.06, topNeckY + chokerH + hr * 0.06);
        ctx.quadraticCurveTo(cx, topNeckY + chokerH + hr * 0.16, cx - neckW * 1.06, topNeckY + chokerH + hr * 0.06);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = isOrc ? '#f06ba6' : '#cfd4de';
        ctx.beginPath();
        ctx.arc(cx, topNeckY + chokerH * 0.72 + hr * 0.08, Math.max(1.8, hr * (isOrc ? 0.11 : 0.05)), 0, Math.PI * 2);
        ctx.fill();
      } else if (acc.necklace === 'pearl-choker') {
        const count = 8;
        for (let i = 0; i < count; i++) {
          const t = i / (count - 1);
          const ang = (t - 0.5) * Math.PI * 0.78;
          const px = cx + Math.sin(ang) * neckW * 1.06;
          const py = topNeckY + hr * 0.14 + Math.cos(ang) * hr * 0.12;
          ctx.fillStyle = '#fff9f2';
          ctx.beginPath();
          ctx.arc(px, py, Math.max(1.8, hr * 0.058), 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(176, 152, 128, 0.52)';
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      } else {
        ctx.strokeStyle = acc.necklace === 'heart-cord-pendant' ? '#1c181d' : '#d4af55';
        ctx.lineWidth = Math.max(1.1, hr * 0.032);
        ctx.beginPath();
        ctx.moveTo(cx - neckW * 1.02, j.neckBase.y - hr * 0.02);
        ctx.quadraticCurveTo(cx, dropY + hr * (acc.necklace === 'spiral-gold-oval' ? 0.34 : 0.12), cx + neckW * 1.02, j.neckBase.y - hr * 0.02);
        ctx.stroke();

        const py = dropY + hr * (acc.necklace === 'spiral-gold-oval' ? 0.32 : 0.16);
        ctx.fillStyle = acc.necklace === 'pink-scallop-shell' ? '#f598b4' : '#d4af55';
        if (acc.necklace === 'gold-charm-pendant' || acc.necklace === 'layered-shell-coins') {
          ctx.beginPath();
          ctx.arc(cx, py, hr * 0.095, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fff6d1';
          ctx.beginPath();
          ctx.arc(cx, py, hr * 0.05, 0, Math.PI * 2);
          ctx.fill();
        } else if (acc.necklace === 'cross-gold-layered') {
          ctx.fillRect(cx - hr * 0.02, py - hr * 0.10, hr * 0.04, hr * 0.22);
          ctx.fillRect(cx - hr * 0.08, py - hr * 0.03, hr * 0.16, hr * 0.04);
        } else {
          ctx.beginPath();
          ctx.ellipse(cx, py, hr * 0.11, hr * 0.14, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = acc.necklace === 'sapphire-pendant' ? '#2c61b0' : acc.necklace === 'pink-scallop-shell' ? '#ffd6e4' : '#f7dc88';
          ctx.beginPath();
          ctx.ellipse(cx, py, hr * 0.068, hr * 0.095, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // 4. Earrings
    if (acc.earrings !== 'none') {
      [-1, 1].forEach(function (side) {
        const ex = hc.x + side * hr * 0.99;
        const ey = hc.y + hr * 0.28;
        ctx.fillStyle = '#d4af55';
        ctx.beginPath();
        ctx.arc(ex, ey, Math.max(1.3, hr * 0.044), 0, Math.PI * 2);
        ctx.fill();

        if (acc.earrings === 'gold-hoops' || acc.earrings === 'chunky-huggies' || acc.earrings === 'thin-gold-hoops') {
          const isBigThin = acc.earrings === 'thin-gold-hoops';
          ctx.strokeStyle = '#e0b956';
          ctx.lineWidth = Math.max(acc.earrings === 'chunky-huggies' ? 2.4 : isBigThin ? 1.1 : 1.4, hr * (acc.earrings === 'chunky-huggies' ? 0.068 : isBigThin ? 0.024 : 0.042));
          ctx.beginPath();
          ctx.arc(ex, ey + hr * (acc.earrings === 'chunky-huggies' ? 0.09 : isBigThin ? 0.22 : 0.14), hr * (acc.earrings === 'chunky-huggies' ? 0.1 : isBigThin ? 0.24 : 0.15), 0, Math.PI * 2);
          ctx.stroke();
        } else if (acc.earrings === 'gold-drops' || acc.earrings === 'heart-dangles' || acc.earrings === 'flower-cluster-drops' || acc.earrings === 'red-bow-drops') {
          ctx.fillStyle = acc.earrings === 'heart-dangles' ? '#fff7f2' : acc.earrings === 'flower-cluster-drops' ? '#f472a8' : acc.earrings === 'red-bow-drops' ? '#cc1c28' : '#e0b956';
          ctx.beginPath();
          ctx.ellipse(ex, ey + hr * 0.2, hr * 0.085, hr * 0.15, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (acc.earrings === 'sapphire-drops' || acc.earrings === 'diamond-drops' || acc.earrings === 'diamond-hoops') {
          const dropY = ey + hr * 0.17;
          ctx.fillStyle = '#d4af55';
          ctx.beginPath();
          ctx.ellipse(ex, dropY, hr * 0.065, hr * 0.11, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = acc.earrings === 'sapphire-drops' ? '#2e63b4' : '#f2f7ff';
          ctx.beginPath();
          ctx.ellipse(ex, dropY, hr * 0.042, hr * 0.075, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (acc.earrings === 'pearl-studs') {
          ctx.fillStyle = '#fffaf2';
          ctx.beginPath();
          ctx.arc(ex, ey, Math.max(1.8, hr * 0.062), 0, Math.PI * 2);
          ctx.fill();
        } else if (acc.earrings === 'gold-chandelier' || acc.earrings === 'pearl-chandelier') {
          ctx.strokeStyle = '#d4af55';
          ctx.lineWidth = Math.max(1.1, hr * 0.032);
          ctx.beginPath();
          ctx.moveTo(ex, ey);
          ctx.lineTo(ex - hr * 0.07, ey + hr * 0.26);
          ctx.lineTo(ex + hr * 0.07, ey + hr * 0.26);
          ctx.closePath();
          ctx.stroke();
          if (acc.earrings === 'pearl-chandelier') {
            ctx.fillStyle = '#fffaf2';
            ctx.beginPath();
            ctx.arc(ex, ey + hr * 0.26, hr * 0.05, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });
    }

    // 2d. Wrist Bracelets & Stacked Bangles
    if (acc.bracelets !== 'none') {
      [-1, 1].forEach(function (side) {
        const wr = side < 0 ? j.wristL : j.wristR;
        const elb = side < 0 ? j.elbowL : j.elbowR;
        const dx = elb.x - wr.x;
        const dy = elb.y - wr.y;
        const halfW = f.armThickness * 0.62;
        for (let b = 0; b < 4; b++) {
          const t = 0.05 + b * 0.055;
          const bx = wr.x + dx * t;
          const by = wr.y + dy * t;
          ctx.strokeStyle =
            acc.bracelets === 'gold-bangles' || acc.bracelets === 'clover-bracelet'
              ? (b % 2 === 0 ? '#dfb654' : '#c69334')
              : acc.bracelets === 'tortoise-bangles'
                ? (b % 2 === 0 ? '#a85a1c' : '#58290d')
                : acc.bracelets === 'floral-arm-cuff'
                  ? (b % 2 === 0 ? '#f49fc0' : '#dfb654')
                  : acc.bracelets === 'cobalt-silver-cuffs'
                    ? (b % 2 === 0 ? '#2458b8' : '#dde3ee')
                    : (b % 2 === 0 ? '#f8f5ef' : '#cfd5df');
          ctx.lineWidth = Math.max(1.6, hr * 0.048);
          ctx.beginPath();
          ctx.moveTo(bx - halfW, by);
          ctx.lineTo(bx + halfW, by);
          ctx.stroke();
        }
      });
    }

    // 5. Eyewear
    if (acc.eyewear !== 'none') {
      const eyeY = hc.y - hr * 0.06;
      const eyeDx = hr * 0.39;
      const isWire = acc.eyewear === 'wire-optical' || acc.eyewear === 'gold-aviator' || acc.eyewear === 'oval-tint-specs';
      ctx.strokeStyle = isWire ? '#cfa44c' : acc.eyewear === 'rimless-tint' ? '#e88ea8' : '#241a1e';
      ctx.lineWidth = Math.max(1.3, hr * 0.04);

      ctx.beginPath();
      ctx.moveTo(hc.x - eyeDx * 0.42, eyeY - hr * 0.04);
      ctx.quadraticCurveTo(hc.x, eyeY - hr * 0.12, hc.x + eyeDx * 0.42, eyeY - hr * 0.04);
      ctx.stroke();

      [-1, 1].forEach(function (side) {
        const lx = hc.x + side * eyeDx;
        ctx.fillStyle =
          acc.eyewear === 'wire-optical'
            ? 'rgba(218, 234, 248, 0.24)'
            : acc.eyewear === 'rimless-tint'
              ? 'rgba(226, 126, 160, 0.48)'
              : acc.eyewear === 'oval-tint-specs'
                ? 'rgba(138, 96, 68, 0.42)'
                : acc.eyewear === 'gold-aviator'
                  ? 'rgba(62, 42, 26, 0.56)'
                  : 'rgba(20, 16, 22, 0.78)';
        ctx.beginPath();
        if (acc.eyewear === 'couture-square') {
          ctx.roundRect(lx - hr * 0.34, eyeY - hr * 0.22, hr * 0.68, hr * 0.42, 4);
        } else if (acc.eyewear === 'oval-tint-specs') {
          ctx.ellipse(lx, eyeY, hr * 0.30, hr * 0.14, 0, 0, Math.PI * 2);
        } else {
          ctx.ellipse(lx, eyeY, hr * 0.31, hr * 0.2, side * -0.1, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.stroke();
      });
    }

    // 6. Crowns, Tiaras & Millinery Hats
    if (acc.crown !== 'none') {
      const baseY = hc.y - hr * 0.92;
      const halfW = f.crownWidth * 0.44;
      const goldGrad = ctx.createLinearGradient(hc.x - halfW, baseY - hr * 0.55, hc.x + halfW, baseY);
      goldGrad.addColorStop(0, '#a67725');
      goldGrad.addColorStop(0.5, '#f2d37c');
      goldGrad.addColorStop(1, '#a67725');

      if (acc.crown === 'sapphire-sovereign') {
        ctx.fillStyle = goldGrad;
        ctx.beginPath();
        ctx.moveTo(hc.x - halfW, baseY + hr * 0.08);
        ctx.lineTo(hc.x - halfW * 0.85, baseY - hr * 0.34);
        ctx.lineTo(hc.x - halfW * 0.52, baseY - hr * 0.12);
        ctx.lineTo(hc.x - halfW * 0.3, baseY - hr * 0.48);
        ctx.lineTo(hc.x - halfW * 0.14, baseY - hr * 0.22);
        ctx.lineTo(hc.x, baseY - hr * 0.64);
        ctx.lineTo(hc.x + halfW * 0.14, baseY - hr * 0.22);
        ctx.lineTo(hc.x + halfW * 0.3, baseY - hr * 0.48);
        ctx.lineTo(hc.x + halfW * 0.52, baseY - hr * 0.12);
        ctx.lineTo(hc.x + halfW * 0.85, baseY - hr * 0.34);
        ctx.lineTo(hc.x + halfW, baseY + hr * 0.08);
        ctx.quadraticCurveTo(hc.x, baseY - hr * 0.06, hc.x - halfW, baseY + hr * 0.08);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#7c5514';
        ctx.lineWidth = Math.max(1.0, hr * 0.032);
        ctx.stroke();
        ctx.fillStyle = '#255bb5';
        ctx.beginPath();
        ctx.ellipse(hc.x, baseY - hr * 0.26, hr * 0.095, hr * 0.13, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (acc.crown === 'pearl-diadem') {
        ctx.fillStyle = '#73b3d6';
        ctx.beginPath();
        ctx.ellipse(hc.x, baseY + hr * 0.05, halfW * 0.85, hr * 0.18, 0, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#d7effc';
        ctx.beginPath();
        ctx.moveTo(hc.x - halfW * 0.55, baseY - hr * 0.06);
        ctx.lineTo(hc.x, baseY - hr * 0.52);
        ctx.lineTo(hc.x + halfW * 0.55, baseY - hr * 0.06);
        ctx.closePath();
        ctx.fill();
      } else if (acc.crown === 'imperial-filigree') {
        ctx.fillStyle = goldGrad;
        ctx.beginPath();
        ctx.moveTo(hc.x - halfW * 0.9, baseY + hr * 0.06);
        ctx.quadraticCurveTo(hc.x - halfW * 0.45, baseY - hr * 0.48, hc.x, baseY - hr * 0.56);
        ctx.quadraticCurveTo(hc.x + halfW * 0.45, baseY - hr * 0.48, hc.x + halfW * 0.9, baseY + hr * 0.06);
        ctx.quadraticCurveTo(hc.x, baseY - hr * 0.1, hc.x - halfW * 0.9, baseY + hr * 0.06);
        ctx.closePath();
        ctx.fill();
      } else if (acc.crown === 'diamond-halo') {
        ctx.strokeStyle = '#e7edf7';
        ctx.lineWidth = Math.max(2.0, hr * 0.065);
        ctx.beginPath();
        ctx.arc(hc.x, baseY + hr * 0.25, halfW * 0.84, -Math.PI * 0.85, -Math.PI * 0.15);
        ctx.stroke();
      } else if (acc.crown === 'tudor-pillbox') {
        ctx.fillStyle = '#4f1e2e';
        ctx.beginPath();
        ctx.moveTo(hc.x - halfW * 0.92, baseY + hr * 0.06);
        ctx.lineTo(hc.x - halfW * 0.82, baseY - hr * 0.42);
        ctx.quadraticCurveTo(hc.x, baseY - hr * 0.54, hc.x + halfW * 0.82, baseY - hr * 0.42);
        ctx.lineTo(hc.x + halfW * 0.92, baseY + hr * 0.06);
        ctx.closePath();
        ctx.fill();
      } else if (acc.crown === 'french-beret') {
        ctx.fillStyle = '#8b1e33';
        ctx.beginPath();
        ctx.ellipse(hc.x - hr * 0.14, baseY - hr * 0.16, halfW * 1.24, hr * 0.4, -0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3a0a14';
        ctx.lineWidth = Math.max(1.0, hr * 0.028);
        ctx.stroke();
      } else if (acc.crown === 'pearl-headband') {
        ctx.strokeStyle = '#efe7df';
        ctx.lineWidth = Math.max(3.6, hr * 0.14);
        ctx.beginPath();
        ctx.arc(hc.x, hc.y + hr * 0.05, hr * 1.02, -Math.PI * 0.85, -Math.PI * 0.15);
        ctx.stroke();
        for (let p = -3; p <= 3; p++) {
          const ang = -Math.PI * 0.5 + p * 0.24;
          ctx.fillStyle = '#fffaf4';
          ctx.beginPath();
          ctx.arc(hc.x + Math.cos(ang) * hr * 1.04, hc.y + hr * 0.05 + Math.sin(ang) * hr * 1.04, Math.max(1.5, hr * 0.048), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (acc.crown === 'riviera-sunhat') {
        ctx.fillStyle = '#e4cfa3';
        ctx.beginPath();
        ctx.ellipse(hc.x, baseY + hr * 0.08, halfW * 1.95, hr * 0.24, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#d7be8e';
        ctx.beginPath();
        ctx.roundRect(hc.x - halfW * 0.78, baseY - hr * 0.44, halfW * 1.56, hr * 0.52, [10, 10, 0, 0]);
        ctx.fill();
        ctx.fillStyle = '#1b181d';
        ctx.fillRect(hc.x - halfW * 0.78, baseY - hr * 0.06, halfW * 1.56, hr * 0.12);
      } else if (acc.crown === 'pink-newsboy') {
        ctx.fillStyle = '#f2b8cb';
        ctx.beginPath();
        ctx.ellipse(hc.x, baseY - hr * 0.16, halfW * 1.12, hr * 0.44, 0, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#de99b0';
        ctx.beginPath();
        ctx.ellipse(hc.x, baseY + hr * 0.02, halfW * 0.96, hr * 0.16, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (acc.crown === 'ribbon-barrettes') {
        [-1, 1].forEach(function (side) {
          const rx = hc.x + side * hr * 0.78;
          const ry = hc.y - hr * 0.58;
          ctx.fillStyle = '#f5a8c4';
          ctx.beginPath();
          ctx.ellipse(rx - hr * 0.11, ry, hr * 0.14, hr * 0.08, side * 0.25, 0, Math.PI * 2);
          ctx.ellipse(rx + hr * 0.11, ry, hr * 0.14, hr * 0.08, side * -0.25, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fff5f8';
          ctx.beginPath();
          ctx.arc(rx, ry, hr * 0.045, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (acc.crown === 'plumeria-clip-pink' || acc.crown === 'plumeria-clip-yellow') {
        const fx = hc.x + hr * 0.74;
        const fy = hc.y - hr * 0.62;
        const colFlower = acc.crown === 'plumeria-clip-yellow' ? '#f5df78' : '#f78fb3';
        ctx.fillStyle = colFlower;
        for (let pi = 0; pi < 5; pi++) {
          const a = (pi / 5) * Math.PI * 2;
          ctx.beginPath();
          ctx.ellipse(fx + Math.cos(a) * hr * 0.14, fy + Math.sin(a) * hr * 0.14, hr * 0.14, hr * 0.08, a, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#ffd166';
        ctx.beginPath();
        ctx.arc(fx, fy, hr * 0.06, 0, Math.PI * 2);
        ctx.fill();
      } else if (acc.crown === 'red-velvet-bow') {
        const rx = hc.x + hr * 0.58;
        const ry = hc.y - hr * 0.72;
        ctx.fillStyle = '#b91826';
        ctx.beginPath();
        ctx.ellipse(rx - hr * 0.18, ry, hr * 0.22, hr * 0.12, 0.22, 0, Math.PI * 2);
        ctx.ellipse(rx + hr * 0.18, ry, hr * 0.22, hr * 0.12, -0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(rx - hr * 0.10, ry, hr * 0.07, hr * 0.34);
        ctx.fillRect(rx + hr * 0.03, ry, hr * 0.07, hr * 0.34);
      }
    }

    ctx.restore();
  }

  function renderSelector(container, draft, onChange) {
    draft.accessories = clampAccessories(draft.accessories);

    function addGroup(label, list, key, cols) {
      const lbl = document.createElement('span');
      lbl.className = 'crown-label';
      lbl.textContent = label;
      container.appendChild(lbl);

      const grid = document.createElement('div');
      grid.className = cols || 'cas-grid';
      list.forEach(function (item) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cas-choice' + (item.id === draft.accessories[key] ? ' active' : '');
        btn.innerHTML =
          '<span>' +
          item.label +
          '</span>' +
          (item.desc ? '<span class="cas-choice-sub">' + item.desc + '</span>' : '');
        btn.addEventListener('click', function () {
          draft.accessories[key] = item.id;
          onChange();
        });
        grid.appendChild(btn);
      });
      container.appendChild(grid);
    }

    function addSwatchGroup(label, list, key) {
      const lbl = document.createElement('span');
      lbl.className = 'crown-label';
      lbl.textContent = label;
      container.appendChild(lbl);
      const row = document.createElement('div');
      row.className = 'cas-swatch-grid';
      list.forEach(function (item) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cas-swatch' + (item.id === draft.accessories[key] ? ' active' : '');
        btn.innerHTML =
          (item.hex ? '<span class="cas-dot" style="background:' + item.hex + '"></span>' : '') +
          '<span>' +
          item.label +
          '</span>';
        btn.addEventListener('click', function () {
          draft.accessories[key] = item.id;
          onChange();
        });
        row.appendChild(btn);
      });
      container.appendChild(row);
    }

    addGroup('Crowns, Hats & Headbands', CROWNS, 'crown', 'cas-grid');
    addGroup('Handbags & Purses', BAGS, 'bag', 'cas-grid');
    addGroup('Belts & Waist Chains', BELTS, 'belt', 'cas-grid');
    addGroup('Earrings', EARRINGS, 'earrings', 'cas-grid');
    addGroup('Facial & Ear Piercings', PIERCINGS, 'piercings', 'cas-grid-3');
    addGroup('Necklaces & Chokers', NECKLACES, 'necklace', 'cas-grid');
    addGroup('Bracelets & Bangles', BRACELETS, 'bracelets', 'cas-grid');
    addGroup('Watches', WATCHES, 'watch', 'cas-grid');
    addGroup('Rings', RINGS, 'rings', 'cas-grid');
    addGroup('Fingernail & Toenail Shape', NAIL_SHAPES, 'nailShape', 'cas-grid-3');
    addSwatchGroup('Nail Polish & French Tip', NAIL_COLORS, 'nailColor');
    addGroup('Opera & Leather Gloves', GLOVES, 'gloves', 'cas-grid');
    addGroup('Eyewear', EYEWEAR, 'eyewear', 'cas-grid-3');
    addGroup('Socks & Hosiery', SOCKS, 'socks', 'cas-grid');
    addGroup('Footwear (' + SHOES.length + ')', SHOES, 'shoes', 'cas-grid');
  }

  window.CrownAccessories = {
    CROWNS: CROWNS,
    EARRINGS: EARRINGS,
    PIERCINGS: PIERCINGS,
    NECKLACES: NECKLACES,
    BRACELETS: BRACELETS,
    WATCHES: WATCHES,
    RINGS: RINGS,
    NAIL_SHAPES: NAIL_SHAPES,
    NAIL_COLORS: NAIL_COLORS,
    GLOVES: GLOVES,
    EYEWEAR: EYEWEAR,
    BELTS: BELTS,
    BAGS: BAGS,
    SOCKS: SOCKS,
    SHOES: SHOES,
    createDefaultAccessories: createDefaultAccessories,
    clampAccessories: clampAccessories,
    drawAccessories: drawAccessories,
    renderSelector: renderSelector,
  };
})();
