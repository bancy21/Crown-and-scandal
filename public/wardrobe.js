(function () {
  'use strict';

  window.CrownGame = window.CrownGame || {};

  const OUTFITS = [
    {
      id: 'versailles-ivory-gown',
      category: 'gowns',
      label: 'Versailles Ivory Corset',
      desc: 'Off-shoulder gilded corset with pleated ballgown skirt',
      defaultTheme: 'ivory-gold',
    },
    {
      id: 'riviera-sky-gown',
      category: 'gowns',
      label: 'Riviera Sky Ballgown',
      desc: 'Lace-up sweetheart bodice, fitted sleeves & draped overskirt',
      defaultTheme: 'riviera-sky',
    },
    {
      id: 'imperial-gold-crimson',
      category: 'gowns',
      label: 'Imperial Brocade & Cape',
      desc: 'Sculpted metallic brocade slit gown with crimson opera sleeves',
      defaultTheme: 'imperial-crimson',
    },
    {
      id: 'rose-velvet-gala',
      category: 'gowns',
      label: 'Grand Gala Mermaid',
      desc: 'Velvet sweetheart corset with satin sash & floor train',
      defaultTheme: 'blush-rose',
    },
    {
      id: 'midnight-opera-slip',
      category: 'gowns',
      label: 'Opera Satin Column',
      desc: 'Bias-cut silk column gown with draped cowl neckline',
      defaultTheme: 'midnight-sapphire',
    },
    {
      id: 'riviera-resort-midi',
      category: 'casual',
      label: 'Riviera Promenade Midi',
      desc: 'Sunlit ruched sundress with belted waist & breezy skirt',
      defaultTheme: 'riviera-sky',
    },
    {
      id: 'parisian-trench-chic',
      category: 'casual',
      label: 'Parisian Street Chic',
      desc: 'Silk camisole tucked into tailored high-waist trousers & jacket',
      defaultTheme: 'noir-satin',
    },
    {
      id: 'riviera-crop-skirt',
      category: 'casual',
      label: 'Riviera Knit & Midi Skirt',
      desc: 'Fitted bateau knit top paired with flowing A-line skirt',
      defaultTheme: 'blush-rose',
    },
    {
      id: 'equestrian-tailored',
      category: 'casual',
      label: 'Palace Equestrian Suit',
      desc: 'Tailored riding jacket with gold buttons & fitted breeches',
      defaultTheme: 'noir-satin',
    },
    {
      id: 'boho-ivory-maxi',
      category: 'casual',
      label: 'Ivory Halter & Tiered Maxi',
      desc: 'Draped ivory cowl halter crop top with flowing tiered maxi skirt',
      defaultTheme: 'ivory-gold',
    },
    {
      id: 'shearling-flare-jeans',
      category: 'casual',
      label: 'Pastel Shearling & Flares',
      desc: 'Pastel pink shearling collared zip jacket & low-rise flare denim',
      defaultTheme: 'pastel-rose-denim',
    },
    {
      id: 'argyle-mini-bolero',
      category: 'casual',
      label: 'Argyle Mini & Bolero',
      desc: 'Blue diamond argyle halter mini dress with sheer pastel cardigan',
      defaultTheme: 'periwinkle-argyle',
    },
    {
      id: 'grunge-stripe-shorts',
      category: 'casual',
      label: 'Striped Knit & Fishnets',
      desc: 'Off-shoulder striped knit top, studded shorts & diamond tights',
      defaultTheme: 'grunge-charcoal',
    },
    {
      id: 'midnight-butterfly-flares',
      category: 'casual',
      label: 'Cowl Halter & Cutout Flares',
      desc: 'Black cowl halter crop top & low-rise silver butterfly flares',
      defaultTheme: 'noir-satin',
    },
    {
      id: 'cobalt-floral-sundress',
      category: 'casual',
      label: 'Cobalt Floral Midi Dress',
      desc: 'Fitted cream sleeveless midi sundress with vivid cobalt florals',
      defaultTheme: 'cobalt-ivory',
    },
    {
      id: 'plaid-tiecrop-widejeans',
      category: 'casual',
      label: 'Plaid Tie-Crop & Wide Denim',
      desc: 'Navy tartan tie-front crop top with light-wash pocket cargo jeans',
      defaultTheme: 'plaid-denim',
    },
    {
      id: 'chore-jacket-widejeans',
      category: 'casual',
      label: 'Utility Chore Jacket & Denim',
      desc: 'Dark espresso boxy utility jacket over black tee & baggy slate jeans',
      defaultTheme: 'espresso-slate',
    },
    {
      id: 'silk-robe-pajamas',
      category: 'pajamas',
      label: 'Silk Lounge Pajamas',
      desc: 'Satin camisole & piped royal lounge shorts',
      defaultTheme: 'blush-rose',
    },
    {
      id: 'lace-nightgown',
      category: 'pajamas',
      label: 'Satin & Lace Chemise',
      desc: 'Delicate knee-length satin nightgown with lace trim',
      defaultTheme: 'ivory-gold',
    },
    {
      id: 'velvet-morning-robe',
      category: 'pajamas',
      label: 'Belted Silk Morning Robe',
      desc: 'Draped palace robe over satin loungewear',
      defaultTheme: 'crimson-velvet',
    },
    {
      id: 'athleisure-shrug-set',
      category: 'casual',
      label: 'Pilates Shrug & Yoga Shorts',
      desc: 'Sculpted sports bra, bike shorts & sheer athleisure shrug',
      defaultTheme: 'noir-satin',
    },
    {
      id: 'seamstress-linen-apron',
      category: 'casual',
      label: 'Seamstress Linen Atelier Dress',
      desc: 'Cotton bodice, puffed sleeves & tied artisan linen apron',
      defaultTheme: 'ivory-gold',
    },
    {
      id: 'bridal-lace-gown',
      category: 'gowns',
      label: 'Chantilly Lace Bridal Gown',
      desc: 'Illusion lace sweetheart bodice with cathedral veil train',
      defaultTheme: 'ivory-gold',
    },
    {
      id: 'royal-court-baroque',
      category: 'gowns',
      label: 'Baroque Gold-Trimmed Court Coat',
      desc: '18th-century velvet swallowtail coat, cravat & gilded breeches',
      defaultTheme: 'midnight-sapphire',
    },
    {
      id: 'ribbed-button-shirt',
      category: 'casual',
      label: 'Ribbed Button Shirt & Jeans',
      desc: 'Tailored ribbed V-neck shirt with folded collar, pearl buttons & trousers',
      defaultTheme: 'cream-ribbed',
    },
    {
      id: 'daisy-denim-kid',
      category: 'casual',
      label: 'Pastel Tee & Daisy Denim',
      desc: 'Soft pastel tee paired with cuffed light-wash daisy jeans',
      defaultTheme: 'pastel-daisy',
    },
    {
      id: 'bunny-pajama-socks',
      category: 'pajamas',
      label: 'Bunny Sleep Tee & Loungewear',
      desc: 'Cozy pastel bunny sleep tee & comfy lounge shorts',
      defaultTheme: 'pastel-rose-denim',
    },
    {
      id: 'kid-chef-apron',
      category: 'casual',
      label: 'Bear Kitchen Apron Set',
      desc: 'Playful bear-pocket apron layered over pastel tee & shorts',
      defaultTheme: 'pastel-daisy',
    },
    {
      id: 'slip-moto-jacket',
      category: 'casual',
      label: 'Satin Slip & Moto Jacket',
      desc: 'Cropped leather biker jacket with silver zip over satin slip dress',
      defaultTheme: 'noir-satin',
    },
    {
      id: 'coquette-corset-mini',
      category: 'casual',
      label: 'Coquette Ruffle Corset',
      desc: 'Boned sweetheart corset, puff sleeves & double-tiered ruffle mini',
      defaultTheme: 'blush-rose',
    },
    {
      id: 'oversized-hoodie-biker',
      category: 'casual',
      label: 'Cropped Hoodie & Cycle Shorts',
      desc: 'Plush zip hoodie with cowl hood & sculpted high-waist shorts',
      defaultTheme: 'pastel-rose-denim',
    },
    {
      id: 'turtleneck-leather-midi',
      category: 'casual',
      label: 'Cashmere Knit & Leather Slit',
      desc: 'Ribbed turtleneck tucked into sculpted faux-leather slit midi',
      defaultTheme: 'mocha-cream',
    },
    {
      id: 'tailored-double-suit',
      category: 'gowns',
      label: 'Double-Breasted Couture Suit',
      desc: 'Sharp peak-lapel tailored blazer, satin shell & pressed trousers',
      defaultTheme: 'midnight-sapphire',
    },
    {
      id: 'preppy-cardigan-tennis',
      category: 'casual',
      label: 'Cardigan & Pleated Tennis',
      desc: 'Cropped knit cardigan layered over collar tee & knife-pleat mini',
      defaultTheme: 'cobalt-ivory',
    },
    {
      id: 'parachute-cargo-puffer',
      category: 'casual',
      label: 'Cropped Puffer & Parachute',
      desc: 'Quilted high-collar puffer crop over wide parachute cargo pants',
      defaultTheme: 'grunge-charcoal',
    },
    {
      id: 'satin-drape-slit-gown',
      category: 'gowns',
      label: 'Atelier Draped Slit Gown',
      desc: 'One-shoulder liquid silk gown with ruched waist & high thigh slit',
      defaultTheme: 'court-emerald',
    },
    {
      id: 'mocha-tunic-slouch-boots',
      category: 'casual',
      label: 'Mocha Draped Tunic & Boots',
      desc: 'Off-shoulder balloon-sleeve taupe tunic with spiral gold brooch & slouch suede boots',
      defaultTheme: 'mocha-taupe',
      defaultAccessories: {
        shoes: 'mocha-slouch-boots',
        bag: 'beaded-crescent',
        necklace: 'spiral-gold-oval',
        earrings: 'pearl-chandelier',
        bracelets: 'layered-pearl-cuffs',
        rings: 'signet-gold',
        eyewear: 'none',
        belt: 'none',
        crown: 'none',
        socks: 'none',
      },
    },
    {
      id: 'striped-shirt-cargo-mini',
      category: 'casual',
      label: 'Striped Plunge Shirt & Cargo Mini',
      desc: 'Vertical-striped unbuttoned shirt, tucked shades, charcoal cargo mini & white platforms',
      defaultTheme: 'noir-stripe-charcoal',
      defaultAccessories: {
        shoes: 'white-chunky-platforms',
        bag: 'tan-croc-bag',
        necklace: 'heart-cord-pendant',
        earrings: 'gold-hoops',
        bracelets: 'none',
        eyewear: 'none',
        belt: 'none',
        crown: 'none',
        socks: 'none',
      },
    },
    {
      id: 'rose-toile-ruffle-gown',
      category: 'gowns',
      label: 'Rose Toile Ruffle Mermaid',
      desc: 'Sweetheart blush & hot-pink toile gown with cascading diagonal ruffles & orchid stilettos',
      defaultTheme: 'rose-toile',
      defaultAccessories: {
        shoes: 'pink-orchid-heels',
        bag: 'orchid-handbag',
        necklace: 'orchid-choker',
        earrings: 'flower-cluster-drops',
        bracelets: 'floral-arm-cuff',
        crown: 'plumeria-clip-pink',
        rings: 'pearl-cluster',
        eyewear: 'none',
        belt: 'none',
        socks: 'none',
      },
    },
    {
      id: 'butter-leopard-hibiscus-set',
      category: 'casual',
      label: 'Butter Leopard & Hibiscus Set',
      desc: 'Twisted keyhole crop & border maxi skirt in butter yellow leopard hibiscus print',
      defaultTheme: 'butter-hibiscus',
      defaultAccessories: {
        shoes: 'yellow-orchid-mules',
        bag: 'yellow-floral-basket',
        necklace: 'pink-scallop-shell',
        earrings: 'flower-cluster-drops',
        bracelets: 'floral-arm-cuff',
        crown: 'plumeria-clip-yellow',
        rings: 'pearl-cluster',
        eyewear: 'none',
        belt: 'none',
        socks: 'none',
      },
    },
    {
      id: 'marigold-satin-cross-flares',
      category: 'casual',
      label: 'Marigold Satin & Cross Flares',
      desc: 'Split-front gold satin handkerchief halter over indigo gothic-cross flare jeans',
      defaultTheme: 'marigold-indigo',
      defaultAccessories: {
        shoes: 'yellow-orchid-mules',
        bag: 'caramel-bowling-bag',
        necklace: 'layered-shell-coins',
        eyewear: 'oval-tint-specs',
        bracelets: 'gold-bangles',
        crown: 'none',
        belt: 'none',
        socks: 'none',
      },
    },
    {
      id: 'leopard-pink-lace-maxi',
      category: 'casual',
      label: 'Leopard & Pink Lace Sarong',
      desc: 'Leopard column maxi draped with knotted pastel-pink sheer lace hip scarf',
      defaultTheme: 'leopard-pink-lace',
      defaultAccessories: {
        shoes: 'leopard-shell-heels',
        bag: 'leopard-pink-saddle',
        necklace: 'cross-gold-layered',
        bracelets: 'floral-arm-cuff',
        crown: 'plumeria-clip-pink',
        earrings: 'gold-hoops',
        eyewear: 'none',
        belt: 'none',
        socks: 'none',
      },
    },
    {
      id: 'red-gingham-peplum-flares',
      category: 'casual',
      label: 'Red Gingham Peplum & Flares',
      desc: 'Deep-V gingham halter peplum with waist bow & high-rise faded blue flare jeans',
      defaultTheme: 'red-gingham-denim',
      defaultAccessories: {
        shoes: 'red-bow-heels',
        bag: 'denim-buckle-bag',
        crown: 'red-velvet-bow',
        earrings: 'red-bow-drops',
        bracelets: 'layered-pearl-cuffs',
        necklace: 'gold-charm-pendant',
        eyewear: 'none',
        belt: 'none',
        socks: 'none',
      },
    },
    {
      id: 'sunset-hibiscus-oring-skirt',
      category: 'casual',
      label: 'Sunset Hibiscus O-Ring & Micro',
      desc: 'Tropical O-ring split halter tunic with distressed denim micro mini & silver buckle',
      defaultTheme: 'sunset-hibiscus-denim',
      defaultAccessories: {
        shoes: 'coral-feather-heels',
        bag: 'pink-tiedye-saddle',
        belt: 'big-silver-buckle',
        eyewear: 'rimless-tint',
        earrings: 'thin-gold-hoops',
        necklace: 'none',
        bracelets: 'none',
        crown: 'none',
        socks: 'none',
      },
    },
    {
      id: 'champagne-cowl-fur-shorts',
      category: 'casual',
      label: 'Champagne Cowl & Fur Shorts',
      desc: 'Metallic champagne cowl halter with faux-fur trimmed denim shorts & cream yeti boots',
      defaultTheme: 'champagne-fur-denim',
      defaultAccessories: {
        shoes: 'cream-yeti-boots',
        belt: 'gold-coin-belt',
        necklace: 'cross-gold-layered',
        bracelets: 'gold-bangles',
        bag: 'none',
        eyewear: 'none',
        crown: 'none',
        socks: 'none',
      },
    },
    {
      id: 'chocolate-beaded-honolulu-gown',
      category: 'gowns',
      label: 'Chocolate Beaded Chiffon Gown',
      desc: 'Twisted keyhole chocolate silk halter gown with tonal bronze beads & godet hem',
      defaultTheme: 'honolulu-chocolate',
      defaultAccessories: {
        shoes: 'gold-gladiator-heels',
        bag: 'ivory-beaded-purse',
        bracelets: 'tortoise-bangles',
        nailColor: 'tortoise-french',
        nailShape: 'long-coffin',
        necklace: 'none',
        earrings: 'gold-drops',
        crown: 'none',
        eyewear: 'none',
        belt: 'none',
        socks: 'none',
      },
    },
    {
      id: 'foundation-slip',
      category: 'lingerie',
      label: 'Bra & Panties (Body Check)',
      desc: 'Clean two-piece satin foundation to evaluate body curves',
      defaultTheme: 'ivory-gold',
    },
  ];

  const COLOR_THEMES = [
    { id: 'signature', label: 'Signature Couture', primary: '#ece7e1', secondary: '#c9a34c', accent: '#2e5ea8', trim: '#f8f2e6' },
    { id: 'ivory-gold', label: 'Ivory & Gold', primary: '#ece8e2', secondary: '#cfa74e', accent: '#2b5ea8', trim: '#fffaf2' },
    { id: 'riviera-sky', label: 'Riviera Sky', primary: '#63a4c9', secondary: '#d8b664', accent: '#3d7fa8', trim: '#f5ede2' },
    { id: 'imperial-crimson', label: 'Imperial Gold & Crimson', primary: '#d2ae58', secondary: '#911d2c', accent: '#b82538', trim: '#f5efe4' },
    { id: 'crimson-velvet', label: 'Crimson Velvet', primary: '#8c1d30', secondary: '#d4af55', accent: '#d99a9e', trim: '#f7ece6' },
    { id: 'court-emerald', label: 'Court Emerald', primary: '#1e634c', secondary: '#d4af55', accent: '#8ad4b5', trim: '#f4efe2' },
    { id: 'midnight-sapphire', label: 'Midnight Sapphire', primary: '#21355c', secondary: '#cfd7e8', accent: '#4d7ad1', trim: '#eaeff8' },
    { id: 'blush-rose', label: 'Versailles Rose', primary: '#c77087', secondary: '#d8b468', accent: '#f3cad5', trim: '#fff6f5' },
    { id: 'noir-satin', label: 'Noir & Champagne', primary: '#252026', secondary: '#d4af55', accent: '#9d7d43', trim: '#f4ebe1' },
    { id: 'pastel-rose-denim', label: 'Pastel Rose & Denim', primary: '#eeb4c5', secondary: '#2d3f60', accent: '#f7eee8', trim: '#fff7f4' },
    { id: 'periwinkle-argyle', label: 'Periwinkle Argyle', primary: '#a8cbe8', secondary: '#2f5f9e', accent: '#ffffff', trim: '#e6f1fa' },
    { id: 'grunge-charcoal', label: 'Grunge Charcoal', primary: '#27262c', secondary: '#141418', accent: '#8c909c', trim: '#60636e' },
    { id: 'cobalt-ivory', label: 'Cobalt & Ivory', primary: '#f3eee8', secondary: '#1c4fb8', accent: '#4e88e6', trim: '#dce8fa' },
    { id: 'plaid-denim', label: 'Navy Plaid & Wash', primary: '#274375', secondary: '#7fa1c8', accent: '#e5e9f2', trim: '#1d2d4a' },
    { id: 'espresso-slate', label: 'Espresso & Charcoal', primary: '#493125', secondary: '#4d525c', accent: '#1e1c20', trim: '#a68974' },
    { id: 'cream-ribbed', label: 'Cream & Tailored Slate', primary: '#f3eee7', secondary: '#344156', accent: '#dcd2c4', trim: '#fffcf7' },
    { id: 'pastel-daisy', label: 'Pastel Blush & Daisy', primary: '#f4b8c8', secondary: '#789ec8', accent: '#fff4c2', trim: '#fffaf4' },
    { id: 'mocha-cream', label: 'Mocha Leather & Oat', primary: '#ede3d7', secondary: '#42291f', accent: '#c59c6c', trim: '#faf5ee' },
    { id: 'cherry-noir', label: 'Cherry Lacquer & Noir', primary: '#6f1423', secondary: '#1a171c', accent: '#e7b5be', trim: '#f7edf0' },
    { id: 'mocha-taupe', label: 'Mocha Taupe & Gold', primary: '#7c6555', secondary: '#c8a654', accent: '#9e8471', trim: '#ece3d8' },
    { id: 'noir-stripe-charcoal', label: 'Stripe & Charcoal Denim', primary: '#e9e2d8', secondary: '#333b46', accent: '#1d1c20', trim: '#ffffff' },
    { id: 'rose-toile', label: 'Rose Toile & Fuchsia', primary: '#f6dbe3', secondary: '#d93878', accent: '#e75890', trim: '#fff5f8' },
    { id: 'butter-hibiscus', label: 'Butter & Hibiscus', primary: '#f4e58b', secondary: '#ef762e', accent: '#8e5a2b', trim: '#fffbe6' },
    { id: 'marigold-indigo', label: 'Marigold & Cross Indigo', primary: '#e3ac28', secondary: '#22365e', accent: '#f7d66b', trim: '#f5f5f8' },
    { id: 'leopard-pink-lace', label: 'Leopard & Pastel Pink', primary: '#b57b45', secondary: '#ff8ebb', accent: '#2c1e16', trim: '#ffd6e8' },
    { id: 'red-gingham-denim', label: 'Red Gingham & Light Denim', primary: '#c82430', secondary: '#769bc8', accent: '#ffffff', trim: '#ffe9ec' },
    { id: 'sunset-hibiscus-denim', label: 'Sunset Hibiscus & Blue Denim', primary: '#ea5a28', secondary: '#2b4f82', accent: '#e84878', trim: '#f6b13c' },
    { id: 'champagne-fur-denim', label: 'Champagne & Fur Denim', primary: '#d7b980', secondary: '#4b6c9e', accent: '#e9d7bb', trim: '#f5efe4' },
    { id: 'honolulu-chocolate', label: 'Chocolate Silk & Bronze', primary: '#5a341b', secondary: '#9a7144', accent: '#7d4a26', trim: '#e6c999' },
  ];

  const OUTFIT_CATEGORIES = [
    { id: 'everyday', label: 'Everyday', defaultOutfitId: 'versailles-ivory-gown', defaultTheme: 'signature' },
    { id: 'formal', label: 'Formal', defaultOutfitId: 'imperial-gold-crimson', defaultTheme: 'imperial-crimson' },
    { id: 'athletic', label: 'Athletic', defaultOutfitId: 'athleisure-shrug-set', defaultTheme: 'noir-satin' },
    { id: 'sleepwear', label: 'Sleep', defaultOutfitId: 'silk-robe-pajamas', defaultTheme: 'blush-rose' },
    { id: 'party', label: 'Party', defaultOutfitId: 'argyle-mini-bolero', defaultTheme: 'periwinkle-argyle' },
    { id: 'swimwear', label: 'Swim', defaultOutfitId: 'foundation-slip', defaultTheme: 'riviera-sky' },
  ];

  const TOP_ITEMS = [
    { id: 'corset-bodice', label: 'Laced Velvet Corset', desc: 'Sculpted sweetheart corset bodice', sleeve: 'offshoulder', crop: false, neck: 'sweetheart', pattern: 'brocade' },
    { id: 'ribbed-button', label: 'Ribbed Button Shirt', desc: 'Folded collar knit shirt with pearl buttons', sleeve: 'long', crop: false, neck: 'collar', pattern: 'ribbed' },
    { id: 'silk-camisole', label: 'Bias Silk Camisole', desc: 'Draped satin cami with delicate straps', sleeve: 'none', crop: false, neck: 'scoop', pattern: 'satin' },
    { id: 'cowl-halter', label: 'Cowl Halter Crop', desc: 'Soft draped neckline halter crop top', sleeve: 'none', crop: true, neck: 'halter', pattern: 'satin' },
    { id: 'cozy-knit', label: 'Striped Off-Shoulder Knit', desc: 'Relaxed slouchy knit sweater with horizontal stripes', sleeve: 'long', crop: false, neck: 'offshoulder', pattern: 'striped' },
    { id: 'tailored-blazer', label: 'Tailored Royal Blazer', desc: 'Structured double-breasted jacket over silk shell', sleeve: 'long', crop: false, neck: 'collar', pattern: 'tailored' },
    { id: 'tie-front-crop', label: 'Plaid Tie-Front Crop', desc: 'Short tartan collared tie-front crop top', sleeve: 'short', crop: true, neck: 'collar', pattern: 'plaid' },
    { id: 'relaxed-tee', label: 'Relaxed Atelier Tee', desc: 'Soft combed cotton crew-neck everyday tee', sleeve: 'short', crop: false, neck: 'scoop', pattern: 'solid' },
    { id: 'shearling-jacket', label: 'Shearling Zip Jacket', desc: 'Cropped plush-collar jacket over knit layer', sleeve: 'long', crop: false, neck: 'collar', pattern: 'jacket' },
    { id: 'athletic-crop', label: 'Sculpted Sports Crop', desc: 'Contoured fitness bralette & shrug sleeves', sleeve: 'long', crop: true, neck: 'halter', pattern: 'solid' },
    { id: 'cropped-moto', label: 'Cropped Leather Moto', desc: 'Asymmetrical biker jacket with silver zip', sleeve: 'long', crop: true, neck: 'collar', pattern: 'leather' },
    { id: 'zip-hoodie', label: 'Slouchy Zip Hoodie', desc: 'Plush drawstring hoodie layered over tee', sleeve: 'long', crop: false, neck: 'hoodie', pattern: 'fleece' },
    { id: 'puff-milkmaid', label: 'Milkmaid Puff Corset', desc: 'Gathered sweetheart bust & sculpted puff sleeves', sleeve: 'puff', crop: true, neck: 'sweetheart', pattern: 'satin' },
    { id: 'cardigan-knit', label: 'Preppy Knit Cardigan', desc: 'Buttoned V-neck cardigan over collared blouse', sleeve: 'long', crop: false, neck: 'collar', pattern: 'ribbed' },
    { id: 'cashmere-turtleneck', label: 'Cashmere Turtleneck', desc: 'Sleek fitted mock-neck knit with vertical rib', sleeve: 'long', crop: false, neck: 'turtleneck', pattern: 'ribbed' },
    { id: 'puffer-vest', label: 'Cropped Puffer Jacket', desc: 'Quilted down puffer with tall mock collar', sleeve: 'long', crop: true, neck: 'turtleneck', pattern: 'quilted' },
    { id: 'draped-bodysuit', label: 'Off-Shoulder Draped Top', desc: 'Contoured fold-over bardot neckline & bell sleeves', sleeve: 'bell', crop: false, neck: 'offshoulder', pattern: 'satin' },
    { id: 'tailored-waistcoat', label: 'Sartorial Suit Vest', desc: 'Structured V-neck button waistcoat', sleeve: 'none', crop: false, neck: 'vneck', pattern: 'tailored' },
  ];

  const BOTTOM_ITEMS = [
    { id: 'flare-denim', label: 'Low-Rise Flare Jeans', desc: 'Sculpted denim flared gracefully past the ankles', kind: 'pants', len: 'full', flare: true, pattern: 'denim' },
    { id: 'wide-cargo', label: 'Wide-Leg Cargo Denim', desc: 'Relaxed baggy jeans with twin cargo pockets', kind: 'pants', len: 'full', flare: true, cargo: true, pattern: 'denim' },
    { id: 'tailored-trousers', label: 'Tailored High Trousers', desc: 'Crisp pleated court trousers with gold belt', kind: 'pants', len: 'full', flare: false, pattern: 'tailored' },
    { id: 'pleated-mini', label: 'Pleated Mini Skirt', desc: 'Flared high-waisted pleated mini skirt', kind: 'skirt', len: 'short', flare: true, pattern: 'pleat' },
    { id: 'a-line-midi', label: 'Flowing Midi Skirt', desc: 'Breezy mid-calf A-line silk skirt', kind: 'skirt', len: 'midi', flare: true, pattern: 'satin' },
    { id: 'tiered-maxi', label: 'Tiered Maxi Skirt', desc: 'Floor-skimming bohemian tiered maxi skirt', kind: 'skirt', len: 'maxi', flare: true, pattern: 'tiered' },
    { id: 'pencil-skirt', label: 'Tailored Pencil Skirt', desc: 'Figure-hugging knee-length satin skirt', kind: 'skirt', len: 'midi', flare: false, pattern: 'satin' },
    { id: 'biker-shorts', label: 'High-Waist Pilates Shorts', desc: 'Contoured sculpted athletic shorts', kind: 'shorts', len: 'short', flare: false, pattern: 'solid' },
    { id: 'studded-shorts', label: 'Cuffed Lounge Shorts', desc: 'Tailored everyday shorts with metallic studs', kind: 'shorts', len: 'short', flare: false, pattern: 'denim' },
    { id: 'leather-slit-midi', label: 'Faux-Leather Slit Midi', desc: 'Glossy high-waist pencil skirt with thigh slit', kind: 'skirt', len: 'midi', flare: false, slit: true, pattern: 'leather' },
    { id: 'parachute-cargos', label: 'Baggy Parachute Cargos', desc: 'Wide utility trousers with cargo pockets & cinch cuff', kind: 'pants', len: 'full', flare: true, cargo: true, pattern: 'cargo' },
    { id: 'ruffle-micro-mini', label: 'Coquette Ruffle Mini', desc: 'Tiered flared satin mini skirt with bow trim', kind: 'skirt', len: 'short', flare: true, ruffle: true, pattern: 'satin' },
    { id: 'tailored-pleated-bermuda', label: 'Tailored Pleat Shorts', desc: 'Crisp A-line pleated dress shorts', kind: 'shorts', len: 'bermuda', flare: true, pattern: 'tailored' },
    { id: 'skinny-leather-pants', label: 'Glossy Moto Leggings', desc: 'Second-skin sculpted leather pants with knee seams', kind: 'pants', len: 'full', flare: false, skinny: true, pattern: 'leather' },
    { id: 'wide-palazzo', label: 'Satin Palazzo Trousers', desc: 'Floor-grazing fluid high-waist wide trousers', kind: 'pants', len: 'full', flare: true, pattern: 'satin' },
  ];

  const SEPARATE_SWATCHES = [
    { id: 'ivory', label: 'Ivory Cream', hex: '#efe9e0' },
    { id: 'noir', label: 'Midnight Noir', hex: '#221e25' },
    { id: 'cobalt', label: 'Royal Cobalt', hex: '#2856a8' },
    { id: 'rose', label: 'Versailles Rose', hex: '#c87088' },
    { id: 'blush', label: 'Pastel Blush', hex: '#eeb6c7' },
    { id: 'crimson', label: 'Crimson Velvet', hex: '#8f1e32' },
    { id: 'emerald', label: 'Court Emerald', hex: '#1e634c' },
    { id: 'gold', label: 'Champagne Gold', hex: '#cfa54c' },
    { id: 'sky', label: 'Riviera Sky', hex: '#6da8cc' },
    { id: 'light-denim', label: 'Light-Wash Denim', hex: '#789cc4' },
    { id: 'indigo-denim', label: 'Indigo Denim', hex: '#2b3f63' },
    { id: 'charcoal', label: 'Charcoal Slate', hex: '#444852' },
    { id: 'espresso', label: 'Espresso Suede', hex: '#4a3226' },
    { id: 'lavender', label: 'Lavender Mist', hex: '#b6a4d6' },
    { id: 'sage', label: 'Olive Sage', hex: '#5f7359' },
    { id: 'pearl', label: 'Pure White', hex: '#f8f6f2' },
    { id: 'burgundy', label: 'Oxblood Cherry', hex: '#6b1826' },
    { id: 'mocha', label: 'Warm Mocha', hex: '#8c644b' },
    { id: 'champagne', label: 'Oat Champagne', hex: '#e5d4be' },
    { id: 'matcha', label: 'Matcha Cream', hex: '#9ab389' },
  ];

  let activeCategory = 'all';

  function findById(list, id, fallbackIdx) {
    return (
      list.find(function (item) {
        return item.id === id;
      }) || list[fallbackIdx || 0]
    );
  }

  function hexToRgb(hex) {
    const clean = String(hex || '#d4af55').replace('#', '');
    if (clean.length !== 6) return { r: 212, g: 175, b: 85 };
    return {
      r: parseInt(clean.slice(0, 2), 16) || 0,
      g: parseInt(clean.slice(2, 4), 16) || 0,
      b: parseInt(clean.slice(4, 6), 16) || 0,
    };
  }

  function mixHex(hexA, hexB, t) {
    const ratio = Math.max(0, Math.min(1, Number(t) || 0));
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    function part(v) {
      return Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0');
    }
    return '#' + part(a.r + (b.r - a.r) * ratio) + part(a.g + (b.g - a.g) * ratio) + part(a.b + (b.b - a.b) * ratio);
  }

  function rgba(hex, alpha) {
    const c = hexToRgb(hex);
    return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + Math.max(0, Math.min(1, alpha)).toFixed(3) + ')';
  }

  function clampHex(hex, fallback) {
    return typeof hex === 'string' && /^#[0-9a-fA-F]{6}$/.test(hex) ? hex : fallback;
  }

  function clampSlotData(src, fallbackOutfitId, fallbackThemeId) {
    const s = src || {};
    const id = s.outfitId === 'foundation-lingerie' ? 'foundation-slip' : s.outfitId;
    const outfit = findById(OUTFITS, id || fallbackOutfitId, 0);
    const theme = findById(COLOR_THEMES, s.themeId || fallbackThemeId, 0);
    const top = findById(TOP_ITEMS, s.topId, 0);
    const bottom = findById(BOTTOM_ITEMS, s.bottomId, 0);
    return {
      mode: s.mode === 'separates' ? 'separates' : 'fullbody',
      outfitId: outfit.id,
      themeId: theme.id,
      topId: top.id,
      bottomId: bottom.id,
      topColor: clampHex(s.topColor, '#efe9e0'),
      bottomColor: clampHex(s.bottomColor, '#2b3f63'),
    };
  }

  function clampWardrobe(raw) {
    const src = raw || {};
    const activeCatObj = findById(OUTFIT_CATEGORIES, src.activeCategory, 0);
    const baseSlot = clampSlotData(src, activeCatObj.defaultOutfitId, activeCatObj.defaultTheme);
    const rawSlots = src.slots && typeof src.slots === 'object' ? src.slots : {};
    const slots = {};
    OUTFIT_CATEGORIES.forEach(function (cat) {
      if (rawSlots[cat.id]) {
        slots[cat.id] = clampSlotData(rawSlots[cat.id], cat.defaultOutfitId, cat.defaultTheme);
      } else if (cat.id === activeCatObj.id) {
        slots[cat.id] = Object.assign({}, baseSlot);
      } else {
        slots[cat.id] = clampSlotData(null, cat.defaultOutfitId, cat.defaultTheme);
      }
    });
    // Keep active slot synchronized with top-level properties for backwards compatibility
    if (src.outfitId || src.mode === 'separates' || src.topId || src.bottomId) {
      slots[activeCatObj.id] = Object.assign({}, baseSlot);
    }
    const activeSlot = slots[activeCatObj.id];
    return {
      activeCategory: activeCatObj.id,
      mode: activeSlot.mode,
      outfitId: activeSlot.outfitId,
      themeId: activeSlot.themeId,
      topId: activeSlot.topId,
      bottomId: activeSlot.bottomId,
      topColor: activeSlot.topColor,
      bottomColor: activeSlot.bottomColor,
      slots: slots,
    };
  }

  function createDefaultWardrobe() {
    return clampWardrobe({
      activeCategory: 'everyday',
      mode: 'fullbody',
      outfitId: 'versailles-ivory-gown',
      themeId: 'signature',
    });
  }

  function resolveColors(outfit, themeId) {
    const effectiveThemeId = themeId === 'signature' ? outfit.defaultTheme : themeId;
    const t = findById(COLOR_THEMES, effectiveThemeId, 1);
    return {
      primary: t.primary,
      primaryDark: mixHex(t.primary, '#1a1216', 0.36),
      primaryLight: mixHex(t.primary, '#ffffff', 0.38),
      secondary: t.secondary,
      secondaryDark: mixHex(t.secondary, '#2d1c08', 0.42),
      secondaryLight: mixHex(t.secondary, '#fff7dc', 0.5),
      accent: t.accent,
      trim: t.trim,
    };
  }

  /**
   * Computes body-fitted garment control coordinates directly from rig.joints & rig.fit
   * so clothes hug every slider extreme (bust, waist, highHip, hip, shoulder, calves, male/female/child).
   */
  function resolveGarmentFit(rig, lookConfig, padExtra) {
    const j = rig.joints;
    const f = rig.fit;
    const hr = rig.headR;
    const pad = Math.max(1.4, hr * 0.044) + (padExtra || 0);
    const isMale = !!(lookConfig && lookConfig.gender === 'male');
    const isChild = !!(rig.age && rig.age.id === 'child');

    const bustW = f.bustHalf + pad;
    const ribW = Math.max(f.ribcageHalf || f.waistHalf * 1.15, f.waistHalf * 1.04) + pad;
    const waistW = f.waistHalf + pad;
    const highHipW = Math.max(f.highHipHalf, f.hipHalf * 0.92) + pad;
    const lowerHipW = Math.max(f.hipHalf, f.highHipHalf * 0.94) + pad;
    const skirtHipMax = Math.max(f.hipHalf, f.highHipHalf);
    const calfScale = f.calves !== undefined ? f.calves : 0.96;
    const calfHalf = f.armThickness * (0.98 * calfScale + (f.thighHalf / Math.max(1, hr * 0.88) - 1) * 0.18) + pad * 0.55;
    const ankleHalf = f.armThickness * 0.58 + pad * 0.45;
    const ribY = j.bustY + (j.waistL.y - j.bustY) * 0.44;
    return {
      isMale: isMale,
      isChild: isChild,
      pad: pad,
      bustW: bustW,
      ribW: ribW,
      waistW: waistW,
      highHipW: highHipW,
      lowerHipW: lowerHipW,
      skirtHipMax: skirtHipMax,
      calfHalf: calfHalf,
      ankleHalf: ankleHalf,
      ribY: ribY,
      thighHalf: f.thighHalf + pad * 0.65,
      kneeHalf: f.armThickness * 0.92 + pad * 0.5,
    };
  }

  /**
   * Traces an anatomical fitted sleeve hugging shoulder slope, deltoid, elbow & wrist,
   * supporting 'standard', 'puff', 'bell', or 'offshoulder' CC sleeve shapes.
   */
  function drawFittedSleeve(ctx, rig, side, startFrac, endFrac, fillStyle, borderHex, cuffTrimHex, opts) {
    const j = rig.joints;
    const f = rig.fit;
    const hr = rig.headR;
    const o = opts || {};
    const sh = side < 0 ? j.shoulderL : j.shoulderR;
    const delt = side < 0 ? j.deltoidL : j.deltoidR;
    const elb = side < 0 ? j.elbowL : j.elbowR;
    const wr = side < 0 ? j.wristL : j.wristR;

    const wTop = f.armThickness * (o.puff ? 1.56 : 1.04);
    const wMid = f.armThickness * (o.bell ? 1.02 : 0.88);
    const wBot = f.armThickness * (o.bell ? 1.24 : 0.62);

    const topOuterX = o.offshoulder ? delt.x + side * f.armThickness * 0.42 : sh.x + side * f.armThickness * 0.16;
    const topOuterY = o.offshoulder ? delt.y + hr * 0.02 : sh.y + (delt.y - sh.y) * startFrac - hr * 0.04;
    const topInnerX = rig.cx + side * f.bustHalf * 0.95;
    const topInnerY = j.bustY - hr * 0.08;

    const endX = elb.x + (wr.x - elb.x) * endFrac;
    const endY = elb.y + (wr.y - elb.y) * endFrac;
    const endHalf = endFrac > 0.05 ? wMid + (wBot - wMid) * endFrac : wMid * (o.puff ? 0.96 : 1.0);

    ctx.save();
    ctx.fillStyle = fillStyle;
    ctx.beginPath();
    ctx.moveTo(topOuterX, topOuterY);
    if (o.puff) {
      ctx.bezierCurveTo(
        delt.x + side * wTop * 0.72,
        sh.y + hr * 0.06,
        delt.x + side * wTop * 0.88,
        delt.y + hr * 0.24,
        elb.x + side * wMid * 0.98,
        elb.y
      );
    } else {
      ctx.bezierCurveTo(
        delt.x + side * wTop * 0.44,
        (topOuterY + elb.y) * 0.5,
        elb.x + side * wMid * 0.98,
        elb.y - hr * 0.1,
        elb.x + side * wMid * 0.96,
        elb.y
      );
    }
    if (endFrac > 0.05) {
      ctx.bezierCurveTo(
        elb.x + side * wMid * 0.92,
        (elb.y + endY) * 0.5,
        endX + side * endHalf * 0.98,
        endY - hr * 0.16,
        endX + side * endHalf * 0.96,
        endY
      );
      ctx.quadraticCurveTo(endX, endY + hr * (o.bell ? 0.08 : 0.03), endX - side * endHalf * 0.92, endY);
      ctx.bezierCurveTo(
        endX - side * endHalf * 0.90,
        (elb.y + endY) * 0.5,
        elb.x - side * wMid * 0.82,
        elb.y + hr * 0.06,
        elb.x - side * wMid * 0.84,
        elb.y
      );
    } else {
      ctx.quadraticCurveTo(elb.x, elb.y + hr * 0.04, elb.x - side * wMid * 0.84, elb.y);
    }
    ctx.bezierCurveTo(
      elb.x - side * wMid * 0.72,
      (delt.y + elb.y) * 0.5,
      topInnerX,
      topInnerY + hr * 0.1,
      topInnerX,
      topInnerY
    );
    ctx.quadraticCurveTo((topOuterX + topInnerX) * 0.5, topOuterY - hr * 0.12, topOuterX, topOuterY);
    ctx.closePath();
    ctx.fill();

    // Cylindrical bicep/forearm garment highlight ribbon + elbow fold crease
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = Math.max(1.1, f.armThickness * 0.24);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(delt.x + side * f.armThickness * 0.14, topOuterY + hr * 0.12);
    ctx.quadraticCurveTo(elb.x + side * wMid * 0.24, elb.y, endX + side * endHalf * 0.2, endY - hr * 0.06);
    ctx.stroke();

    if (endFrac > 0.45) {
      ctx.strokeStyle = rgba(borderHex || '#1f181c', 0.24);
      ctx.lineWidth = Math.max(0.75, hr * 0.02);
      ctx.beginPath();
      ctx.moveTo(elb.x - side * wMid * 0.55, elb.y + hr * 0.02);
      ctx.quadraticCurveTo(elb.x, elb.y - hr * 0.04, elb.x + side * wMid * 0.45, elb.y + hr * 0.03);
      ctx.stroke();
    }

    if (borderHex) {
      ctx.strokeStyle = borderHex;
      ctx.lineWidth = Math.max(0.9, hr * 0.028);
      ctx.beginPath();
      ctx.moveTo(topOuterX, topOuterY);
      ctx.lineTo(elb.x + side * wMid * 0.96, elb.y);
      ctx.stroke();
    }

    if (cuffTrimHex) {
      ctx.strokeStyle = cuffTrimHex;
      ctx.lineWidth = Math.max(1.5, hr * 0.055);
      ctx.beginPath();
      ctx.moveTo(endX - side * endHalf * 0.92, endY);
      ctx.quadraticCurveTo(endX, endY + hr * (o.bell ? 0.07 : 0.03), endX + side * endHalf * 0.96, endY);
      ctx.stroke();
    }
    ctx.restore();
  }

  /**
   * Traces and fills sculpted body-fitted pants (skinny, tailored, flare, or parachute cargo)
   * using exact hip, thigh, knee, calf, and ankle stations.
   */
  function drawContouredPants(ctx, rig, gFit, colHex, opts) {
    const j = rig.joints;
    const f = rig.fit;
    const hr = rig.headR;
    const cx = rig.cx;
    const o = opts || {};
    const darkHex = mixHex(colHex, '#141218', 0.36);
    const lightHex = mixHex(colHex, '#ffffff', 0.26);
    const topY = o.lowRise ? j.highHipL.y - hr * 0.04 : j.waistL.y + hr * 0.06;
    const topW = o.lowRise ? gFit.highHipW : gFit.waistW;
    const pantBotY = j.ankleL.y + hr * (o.cuffed ? 0.14 : 0.26);

    [-1, 1].forEach(function (side) {
      const knee = side < 0 ? j.kneeL : j.kneeR;
      const calf = side < 0 ? j.calfL : j.calfR;
      const ank = side < 0 ? j.ankleL : j.ankleR;

      const kneeOut = knee.x + side * gFit.kneeHalf * (o.wide ? 1.38 : o.skinny ? 0.96 : 1.08);
      const kneeIn = knee.x - side * gFit.kneeHalf * (o.wide ? 1.15 : o.skinny ? 0.92 : 1.00);
      const calfOut = calf.x + side * gFit.calfHalf * (o.flare ? 1.48 : o.wide ? 1.56 : o.skinny ? 1.00 : 1.12);
      const calfIn = calf.x - side * gFit.calfHalf * (o.flare ? 1.18 : o.wide ? 1.24 : o.skinny ? 0.94 : 1.04);
      const ankOut = ank.x + side * gFit.ankleHalf * (o.flare ? 2.15 : o.wide ? 2.05 : o.skinny ? 1.04 : 1.28);
      const ankIn = ank.x - side * gFit.ankleHalf * (o.flare ? 1.65 : o.wide ? 1.55 : o.skinny ? 0.96 : 1.12);

      const outHipX = cx + side * gFit.lowerHipW * (o.wide ? 1.08 : 1.03);
      const inTopX = cx + side * hr * 0.04;
      const crotchY = j.hipL.y + f.thighHalf * 0.48;

      const legGrad = ctx.createLinearGradient(cx - side * hr * 0.3, topY, ank.x + side * gFit.ankleHalf, pantBotY);
      legGrad.addColorStop(0, colHex);
      legGrad.addColorStop(0.45, o.gloss ? lightHex : mixHex(colHex, '#ffffff', 0.12));
      legGrad.addColorStop(1, darkHex);

      ctx.fillStyle = legGrad;
      ctx.beginPath();
      ctx.moveTo(cx, topY);
      ctx.lineTo(cx + side * topW, topY);
      if (!o.lowRise) {
        ctx.bezierCurveTo(
          cx + side * topW,
          topY + hr * 0.14,
          cx + side * gFit.highHipW,
          j.highHipL.y - hr * 0.08,
          cx + side * gFit.highHipW,
          j.highHipL.y
        );
      }
      ctx.bezierCurveTo(cx + side * gFit.highHipW, j.highHipL.y + hr * 0.16, outHipX, j.hipL.y - hr * 0.14, outHipX, j.hipL.y + hr * 0.12);
      ctx.bezierCurveTo(outHipX, (j.hipL.y + knee.y) * 0.55, kneeOut, knee.y - hr * 0.32, kneeOut, knee.y);
      ctx.bezierCurveTo(calfOut, calf.y - hr * 0.18, ankOut, pantBotY - hr * 0.3, ankOut, pantBotY);
      ctx.quadraticCurveTo(ank.x, pantBotY + hr * 0.08, ankIn, pantBotY);
      ctx.bezierCurveTo(ankIn, pantBotY - hr * 0.3, calfIn, calf.y - hr * 0.18, kneeIn, knee.y);
      ctx.bezierCurveTo(kneeIn, knee.y - hr * 0.28, cx + side * hr * 0.18, crotchY + hr * 0.35, inTopX, crotchY);
      ctx.lineTo(cx, topY);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = darkHex;
      ctx.lineWidth = Math.max(0.85, hr * 0.025);
      ctx.stroke();

      // Tailored crease / moto knee seaming / glossy sheen
      if (o.gloss) {
        ctx.strokeStyle = rgba('#ffffff', 0.24);
        ctx.lineWidth = Math.max(1.4, f.armThickness * 0.26);
        ctx.beginPath();
        ctx.moveTo(cx + side * gFit.thighHalf * 0.45, j.hipL.y + hr * 0.35);
        ctx.quadraticCurveTo(knee.x, knee.y, ank.x, pantBotY - hr * 0.25);
        ctx.stroke();
      } else if (o.crease) {
        ctx.strokeStyle = rgba(lightHex, 0.32);
        ctx.lineWidth = Math.max(0.8, hr * 0.022);
        ctx.beginPath();
        ctx.moveTo(cx + side * gFit.thighHalf * 0.42, j.highHipL.y + hr * 0.3);
        ctx.lineTo(knee.x, knee.y);
        ctx.lineTo(ank.x, pantBotY - hr * 0.06);
        ctx.stroke();
      }

      // Twin Cargo Pockets
      if (o.cargo) {
        const px = knee.x + side * gFit.kneeHalf * 0.55;
        const py = (j.hipL.y + knee.y) * 0.56;
        const pw = hr * 0.30;
        const ph = hr * 0.42;
        ctx.fillStyle = mixHex(colHex, '#0e1218', 0.14);
        ctx.fillRect(px - pw * 0.5, py - ph * 0.5, pw, ph);
        ctx.strokeStyle = darkHex;
        ctx.lineWidth = Math.max(0.8, hr * 0.022);
        ctx.strokeRect(px - pw * 0.5, py - ph * 0.5, pw, ph);
        ctx.beginPath();
        ctx.moveTo(px - pw * 0.5, py - ph * 0.22);
        ctx.lineTo(px, py - ph * 0.14);
        ctx.lineTo(px + pw * 0.5, py - ph * 0.22);
        ctx.stroke();
      }

      // Rolled Denim Cuff
      if (o.cuffed) {
        ctx.fillStyle = o.cuffHex || lightHex;
        ctx.beginPath();
        ctx.moveTo(ankIn, pantBotY - hr * 0.24);
        ctx.lineTo(ankOut, pantBotY - hr * 0.24);
        ctx.lineTo(ankOut, pantBotY);
        ctx.quadraticCurveTo(ank.x, pantBotY + hr * 0.07, ankIn, pantBotY);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = darkHex;
        ctx.stroke();
      }
    });

    // Sculpted Waistband & Fly Stitch
    ctx.fillStyle = o.waistbandHex || mixHex(colHex, '#141218', 0.18);
    ctx.beginPath();
    ctx.moveTo(cx - topW, topY);
    ctx.quadraticCurveTo(cx, topY + hr * 0.07, cx + topW, topY);
    ctx.lineTo(cx + topW * 1.01, topY + hr * 0.18);
    ctx.quadraticCurveTo(cx, topY + hr * 0.24, cx - topW * 1.01, topY + hr * 0.18);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = rgba(darkHex, 0.65);
    ctx.lineWidth = Math.max(0.8, hr * 0.024);
    ctx.stroke();
  }

  /**
   * Traces contoured body-fitted shorts (athletic biker, cuffed denim, or A-line bermuda)
   * following natural waist -> highHip -> hip -> sculpted outer thigh hem.
   */
  function drawContouredShorts(ctx, rig, gFit, colHex, opts) {
    const j = rig.joints;
    const f = rig.fit;
    const hr = rig.headR;
    const cx = rig.cx;
    const o = opts || {};
    const darkHex = mixHex(colHex, '#141218', 0.36);
    const lightHex = mixHex(colHex, '#ffffff', 0.22);
    const topY = o.lowRise ? j.highHipL.y - hr * 0.04 : j.waistL.y + hr * 0.06;
    const topW = o.lowRise ? gFit.highHipW : gFit.waistW;
    const sBotY = o.len === 'bermuda' ? j.kneeL.y - hr * 0.32 : o.len === 'micro' ? j.hipL.y + f.thighHalf * 0.85 : j.hipL.y + f.thighHalf * 1.32;
    const flareMult = o.flare ? 1.14 : 1.03;

    const shGrad = ctx.createLinearGradient(cx - gFit.lowerHipW, topY, cx + gFit.lowerHipW, sBotY);
    shGrad.addColorStop(0, darkHex);
    shGrad.addColorStop(0.42, lightHex);
    shGrad.addColorStop(0.65, colHex);
    shGrad.addColorStop(1, darkHex);

    ctx.fillStyle = shGrad;
    ctx.beginPath();
    ctx.moveTo(cx - topW, topY);
    ctx.quadraticCurveTo(cx, topY + hr * 0.07, cx + topW, topY);
    if (!o.lowRise) {
      ctx.bezierCurveTo(cx + topW, topY + hr * 0.16, cx + gFit.highHipW, j.highHipR.y - hr * 0.1, cx + gFit.highHipW, j.highHipR.y);
    }
    ctx.bezierCurveTo(cx + gFit.highHipW, j.highHipR.y + hr * 0.16, cx + gFit.lowerHipW * flareMult, j.hipR.y, cx + gFit.lowerHipW * flareMult, sBotY);
    ctx.quadraticCurveTo(cx + gFit.lowerHipW * 0.55, sBotY + hr * 0.06, cx + hr * 0.13, sBotY);
    ctx.lineTo(cx, j.hipL.y + f.thighHalf * 0.48);
    ctx.lineTo(cx - hr * 0.13, sBotY);
    ctx.quadraticCurveTo(cx - gFit.lowerHipW * 0.55, sBotY + hr * 0.06, cx - gFit.lowerHipW * flareMult, sBotY);
    ctx.bezierCurveTo(cx - gFit.lowerHipW * flareMult, j.hipL.y, cx - gFit.highHipW, j.highHipL.y + hr * 0.16, cx - gFit.highHipW, j.highHipL.y);
    if (!o.lowRise) {
      ctx.bezierCurveTo(cx - gFit.highHipW, j.highHipL.y - hr * 0.1, cx - topW, topY + hr * 0.16, cx - topW, topY);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = darkHex;
    ctx.lineWidth = Math.max(0.85, hr * 0.025);
    ctx.stroke();

    // Sculpted waistband
    ctx.fillStyle = mixHex(colHex, '#141218', 0.16);
    ctx.fillRect(cx - topW, topY, topW * 2, hr * 0.16);
  }

  /**
   * Traces contoured skirt (mini, pleated tennis, coquette ruffle, midi slit leather, or maxi)
   * following natural waist -> highHip shelf -> lower hip -> silhouette hem.
   */
  function drawContouredSkirt(ctx, rig, gFit, colHex, opts) {
    const j = rig.joints;
    const hr = rig.headR;
    const cx = rig.cx;
    const o = opts || {};
    const darkHex = mixHex(colHex, '#141218', 0.38);
    const lightHex = mixHex(colHex, '#ffffff', 0.26);
    const topY = j.waistL.y + hr * 0.05;
    const hemY =
      o.len === 'short'
        ? j.hipL.y + rig.fit.thighHalf * 1.42
        : o.len === 'midi'
        ? j.kneeL.y + hr * 0.92
        : rig.baseY - hr * 0.22;
    const flareW = o.flare ? Math.max(gFit.skirtHipMax * 1.44, rig.fit.shoulderHalf * 1.18) : gFit.lowerHipW * 1.03;

    const skGrad = ctx.createLinearGradient(cx - flareW, topY, cx + flareW, hemY);
    skGrad.addColorStop(0, darkHex);
    skGrad.addColorStop(0.38, o.gloss ? lightHex : colHex);
    skGrad.addColorStop(0.65, colHex);
    skGrad.addColorStop(1, darkHex);

    ctx.fillStyle = skGrad;
    ctx.beginPath();
    ctx.moveTo(cx - gFit.waistW, topY);
    ctx.quadraticCurveTo(cx, topY + hr * 0.08, cx + gFit.waistW, topY);
    ctx.bezierCurveTo(cx + gFit.highHipW, j.waistR.y + hr * 0.18, cx + gFit.highHipW, j.highHipR.y, cx + gFit.lowerHipW, j.hipR.y);
    ctx.bezierCurveTo(cx + gFit.lowerHipW, j.hipR.y + hr * 0.35, cx + flareW, (j.hipR.y + hemY) * 0.58, cx + flareW, hemY);
    if (o.slit) {
      const slitTopY = j.hipR.y + rig.fit.thighHalf * 0.95;
      ctx.lineTo(cx + flareW * 0.56, hemY - hr * 0.06);
      ctx.lineTo(cx + flareW * 0.44, slitTopY);
      ctx.lineTo(cx + flareW * 0.32, hemY);
    }
    ctx.quadraticCurveTo(cx, hemY + hr * (o.len === 'short' ? 0.16 : 0.24), cx - flareW, hemY);
    ctx.bezierCurveTo(cx - flareW, (j.hipL.y + hemY) * 0.58, cx - gFit.lowerHipW, j.hipL.y + hr * 0.35, cx - gFit.lowerHipW, j.hipL.y);
    ctx.bezierCurveTo(cx - gFit.highHipW, j.highHipL.y, cx - gFit.highHipW, j.waistL.y + hr * 0.18, cx - gFit.waistW, topY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = darkHex;
    ctx.lineWidth = Math.max(0.95, hr * 0.028);
    ctx.stroke();

    if (o.pleat) {
      ctx.strokeStyle = rgba(darkHex, 0.36);
      ctx.lineWidth = Math.max(0.9, hr * 0.025);
      for (let p = -3; p <= 3; p++) {
        ctx.beginPath();
        ctx.moveTo(cx + (p / 3.8) * gFit.waistW, topY + hr * 0.14);
        ctx.lineTo(cx + (p / 3.4) * flareW * 0.92, hemY + hr * 0.05);
        ctx.stroke();
      }
    }
    if (o.ruffle) {
      const midTierY = (j.highHipL.y + hemY) * 0.54;
      const midW = gFit.lowerHipW * 1.18;
      ctx.strokeStyle = rgba(lightHex, 0.55);
      ctx.lineWidth = Math.max(1.2, hr * 0.042);
      ctx.beginPath();
      ctx.moveTo(cx - midW, midTierY);
      ctx.quadraticCurveTo(cx, midTierY + hr * 0.16, cx + midW, midTierY);
      ctx.stroke();
    }
    if (o.tiered) {
      ctx.strokeStyle = rgba(darkHex, 0.34);
      ctx.lineWidth = Math.max(0.9, hr * 0.028);
      [0.34, 0.68].forEach(function (frac) {
        const ty = topY + (hemY - topY) * frac;
        const tw = gFit.waistW + (flareW - gFit.waistW) * frac;
        ctx.beginPath();
        ctx.moveTo(cx - tw, ty);
        ctx.quadraticCurveTo(cx, ty + hr * 0.14, cx + tw, ty);
        ctx.stroke();
      });
    }
    // Fitted waistband
    ctx.fillStyle = mixHex(colHex, '#141218', 0.18);
    ctx.fillRect(cx - gFit.waistW, topY, gFit.waistW * 2, hr * 0.16);
  }

  /**
   * Traces and fills an anatomical contoured torso garment (bodice, tee, hoodie, jacket, corset, knit)
   * using neckBase -> shoulderSlope -> bust -> ribcage -> waist -> hip stations.
   */
  function drawContouredTop(ctx, rig, gFit, colHex, opts) {
    const j = rig.joints;
    const f = rig.fit;
    const hr = rig.headR;
    const cx = rig.cx;
    const o = opts || {};
    const darkHex = mixHex(colHex, '#141218', 0.36);
    const lightHex = mixHex(colHex, '#ffffff', 0.30);

    const botY = o.crop ? j.bustY + hr * 0.52 : o.belowWaist ? j.highHipL.y - hr * 0.02 : j.waistL.y + hr * 0.14;
    const botW = o.crop ? (gFit.ribW + gFit.waistW) * 0.52 : o.belowWaist ? gFit.highHipW : gFit.waistW;

    const topGrad = ctx.createLinearGradient(cx - gFit.bustW, j.neckBase.y, cx + gFit.bustW, botY);
    topGrad.addColorStop(0, darkHex);
    topGrad.addColorStop(0.36, lightHex);
    topGrad.addColorStop(0.65, colHex);
    topGrad.addColorStop(1, darkHex);

    const shX = f.shoulderHalf * 0.78 + gFit.pad * 0.5;
    const shY = j.shoulderL.y + hr * 0.04;
    const nkX = f.neckHalf * 1.02;
    const nkY = j.neckBase.y + hr * 0.06;

    // Straps for sleeveless/halter/cami/sweetheart corsets
    if (o.neck === 'halter') {
      ctx.strokeStyle = colHex;
      ctx.lineWidth = Math.max(1.8, hr * 0.068);
      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        ctx.moveTo(cx + side * gFit.bustW * 0.52, j.bustY - hr * 0.14);
        ctx.lineTo(cx + side * f.neckHalf * 0.94, j.neck.y + hr * 0.14);
        ctx.stroke();
      });
    } else if (o.neck === 'scoop' && o.sleeveless) {
      ctx.strokeStyle = colHex;
      ctx.lineWidth = Math.max(1.4, hr * 0.046);
      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        ctx.moveTo(cx + side * gFit.bustW * 0.62, j.bustY - hr * 0.12);
        ctx.lineTo(cx + side * f.shoulderHalf * 0.54, nkY + hr * 0.06);
        ctx.stroke();
      });
    }

    ctx.fillStyle = topGrad;
    ctx.beginPath();
    if (o.neck === 'sweetheart' || (o.sleeveless && o.neck === 'scoop')) {
      const bTopY = j.bustY - hr * 0.22;
      const dipY = o.neck === 'sweetheart' ? j.bustY + hr * 0.14 : j.bustY + hr * 0.02;
      ctx.moveTo(cx - gFit.bustW, bTopY);
      ctx.quadraticCurveTo(cx - gFit.bustW * 0.44, bTopY - hr * 0.12, cx, dipY);
      ctx.quadraticCurveTo(cx + gFit.bustW * 0.44, bTopY - hr * 0.12, cx + gFit.bustW, bTopY);
    } else if (o.neck === 'offshoulder') {
      ctx.moveTo(cx - shX * 1.06, j.deltoidL.y - hr * 0.04);
      ctx.quadraticCurveTo(cx, j.clavicleY + hr * 0.34, cx + shX * 1.06, j.deltoidR.y - hr * 0.04);
      ctx.lineTo(cx + gFit.bustW, j.bustY);
    } else {
      ctx.moveTo(cx - shX, shY);
      ctx.quadraticCurveTo(cx - (shX + nkX) * 0.5, nkY + hr * 0.06, cx - nkX, nkY);
      if (o.neck === 'collar' || o.neck === 'vneck') {
        ctx.lineTo(cx, j.bustY - hr * 0.04);
        ctx.lineTo(cx + nkX, nkY);
      } else if (o.neck === 'hoodie') {
        ctx.quadraticCurveTo(cx, j.clavicleY + hr * 0.24, cx + nkX, nkY);
      } else {
        ctx.quadraticCurveTo(cx, j.clavicleY + hr * 0.18, cx + nkX, nkY);
      }
      ctx.quadraticCurveTo(cx + (shX + nkX) * 0.5, nkY + hr * 0.06, cx + shX, shY);
      ctx.lineTo(cx + gFit.bustW, j.bustY - hr * 0.06);
    }

    // Right contoured ribcage -> waist
    ctx.bezierCurveTo(cx + gFit.bustW * 0.98, gFit.ribY - hr * 0.1, cx + gFit.ribW, gFit.ribY, cx + botW, botY);
    ctx.quadraticCurveTo(cx, botY + hr * (o.crop ? 0.08 : 0.12), cx - botW, botY);
    // Left contoured waist -> ribcage -> bust
    ctx.bezierCurveTo(cx - gFit.ribW, gFit.ribY, cx - gFit.bustW * 0.98, gFit.ribY - hr * 0.1, cx - gFit.bustW, j.bustY - hr * 0.06);
    if (o.neck === 'offshoulder') {
      ctx.lineTo(cx - shX * 1.06, j.deltoidL.y - hr * 0.04);
    }
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = darkHex;
    ctx.lineWidth = Math.max(0.9, hr * 0.026);
    ctx.stroke();

    // Turtleneck collar wrap
    if (o.neck === 'turtleneck') {
      ctx.fillStyle = mixHex(colHex, '#ffffff', 0.1);
      ctx.beginPath();
      ctx.roundRect(cx - nkX * 0.96, j.neck.y + hr * 0.02, nkX * 1.92, (nkY - j.neck.y) + hr * 0.06, hr * 0.08);
      ctx.fill();
      ctx.strokeStyle = darkHex;
      ctx.stroke();
    }

    // Anatomical underbust / pec dart contour shading so top reads curved on chest
    if (!gFit.isChild) {
      ctx.strokeStyle = rgba(darkHex, gFit.isMale ? 0.16 : 0.24);
      ctx.lineWidth = Math.max(0.9, hr * 0.028);
      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        ctx.moveTo(cx + side * gFit.bustW * 0.22, j.bustY + hr * 0.22);
        ctx.quadraticCurveTo(cx + side * gFit.bustW * 0.48, j.bustY + hr * 0.34, cx + side * gFit.ribW * 0.72, j.bustY + hr * 0.18);
        ctx.stroke();
      });
    }

    // Knit ribbing / quilting / stripes / blazer lapels / zipper / collar details
    if (o.pattern === 'ribbed') {
      ctx.strokeStyle = rgba(darkHex, 0.2);
      ctx.lineWidth = Math.max(0.65, hr * 0.018);
      for (let rx = -4; rx <= 4; rx++) {
        ctx.beginPath();
        ctx.moveTo(cx + rx * gFit.bustW * 0.18, j.clavicleY + hr * 0.22);
        ctx.lineTo(cx + rx * botW * 0.18, botY - hr * 0.04);
        ctx.stroke();
      }
    } else if (o.pattern === 'quilted') {
      ctx.strokeStyle = rgba(darkHex, 0.32);
      ctx.lineWidth = Math.max(0.9, hr * 0.026);
      [0.34, 0.64].forEach(function (frac) {
        const qy = j.clavicleY + (botY - j.clavicleY) * frac;
        ctx.beginPath();
        ctx.moveTo(cx - gFit.ribW * 0.92, qy);
        ctx.quadraticCurveTo(cx, qy + hr * 0.08, cx + gFit.ribW * 0.92, qy);
        ctx.stroke();
      });
    } else if (o.pattern === 'striped') {
      ctx.strokeStyle = 'rgba(246, 240, 232, 0.46)';
      ctx.lineWidth = Math.max(1.2, hr * 0.042);
      for (let s = 0; s < 4; s++) {
        const sy = j.bustY - hr * 0.04 + s * hr * 0.32;
        if (sy < botY - hr * 0.08) {
          ctx.beginPath();
          ctx.moveTo(cx - gFit.ribW * 0.9, sy);
          ctx.quadraticCurveTo(cx, sy + hr * 0.06, cx + gFit.ribW * 0.9, sy);
          ctx.stroke();
        }
      }
    }

    if (o.neck === 'collar') {
      [-1, 1].forEach(function (side) {
        ctx.fillStyle = mixHex(colHex, '#ffffff', 0.18);
        ctx.beginPath();
        ctx.moveTo(cx + side * nkX * 0.9, nkY);
        ctx.lineTo(cx + side * hr * 0.48, j.clavicleY + hr * 0.3);
        ctx.lineTo(cx + side * hr * 0.05, j.bustY - hr * 0.04);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = darkHex;
        ctx.stroke();
      });
    }

    if (o.zipper) {
      ctx.strokeStyle = '#d4dae6';
      ctx.lineWidth = Math.max(1.2, hr * 0.04);
      ctx.beginPath();
      ctx.moveTo(cx + (o.pattern === 'leather' ? hr * 0.18 : 0), j.clavicleY + hr * 0.12);
      ctx.lineTo(cx + (o.pattern === 'leather' ? hr * 0.08 : 0), botY);
      ctx.stroke();
    }
  }

  /**
   * Draws an anatomical 3D-shaded separates outfit fitting all body sliders and gender proportions.
   */
  function drawSeparatesOutfit(ctx, rig, cfg, lookConfig) {
    const gFit = resolveGarmentFit(rig, lookConfig, 0);
    const j = rig.joints;
    const hr = rig.headR;
    const cx = rig.cx;
    const topObj = findById(TOP_ITEMS, cfg.topId, 0);
    const botObj = findById(BOTTOM_ITEMS, cfg.bottomId, 0);
    const topCol = cfg.topColor || '#efe9e0';
    const topDark = mixHex(topCol, '#161218', 0.36);
    const botCol = cfg.bottomColor || '#2b3f63';

    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // 1. Contoured Bottom Garment
    if (botObj.kind === 'skirt') {
      drawContouredSkirt(ctx, rig, gFit, botCol, {
        len: botObj.len,
        flare: botObj.flare,
        slit: botObj.slit,
        pleat: botObj.pattern === 'pleat',
        ruffle: botObj.ruffle,
        tiered: botObj.pattern === 'tiered',
        gloss: botObj.pattern === 'leather' || botObj.pattern === 'satin',
      });
    } else if (botObj.kind === 'shorts') {
      drawContouredShorts(ctx, rig, gFit, botCol, {
        len: botObj.len,
        flare: botObj.flare,
        lowRise: botObj.id === 'studded-shorts',
      });
    } else {
      drawContouredPants(ctx, rig, gFit, botCol, {
        flare: botObj.flare,
        wide: botObj.id === 'wide-cargo' || botObj.id === 'parachute-cargos' || botObj.id === 'wide-palazzo',
        skinny: botObj.skinny,
        cargo: botObj.cargo,
        lowRise: botObj.id === 'flare-denim' || botObj.id === 'wide-cargo',
        crease: botObj.pattern === 'tailored' || botObj.pattern === 'satin',
        gloss: botObj.pattern === 'leather',
      });
    }

    // 2. Anatomical Sleeves
    const slCol = topCol;
    if (topObj.sleeve === 'long') {
      drawFittedSleeve(ctx, rig, -1, 0, 0.94, slCol, topDark, mixHex(slCol, '#ffffff', 0.25));
      drawFittedSleeve(ctx, rig, 1, 0, 0.94, slCol, topDark, mixHex(slCol, '#ffffff', 0.25));
    } else if (topObj.sleeve === 'short') {
      drawFittedSleeve(ctx, rig, -1, 0, 0.34, slCol, topDark, null);
      drawFittedSleeve(ctx, rig, 1, 0, 0.34, slCol, topDark, null);
    } else if (topObj.sleeve === 'puff') {
      drawFittedSleeve(ctx, rig, -1, 0, 0.18, slCol, topDark, null, { puff: true });
      drawFittedSleeve(ctx, rig, 1, 0, 0.18, slCol, topDark, null, { puff: true });
    } else if (topObj.sleeve === 'bell') {
      drawFittedSleeve(ctx, rig, -1, 0.18, 0.96, slCol, topDark, null, { bell: true, offshoulder: true });
      drawFittedSleeve(ctx, rig, 1, 0.18, 0.96, slCol, topDark, null, { bell: true, offshoulder: true });
    } else if (topObj.sleeve === 'offshoulder') {
      drawOffShoulderBands(ctx, rig, j.bustY - hr * 0.14, hr * 0.22, {
        primary: slCol,
        secondary: slCol,
        secondaryLight: mixHex(slCol, '#ffffff', 0.28),
        secondaryDark: topDark,
      });
    }

    // 3. Anatomical Top Bodice
    drawContouredTop(ctx, rig, gFit, topCol, {
      crop: topObj.crop,
      neck: topObj.neck,
      sleeveless: topObj.sleeve === 'none',
      pattern: topObj.pattern,
      zipper: topObj.id === 'cropped-moto' || topObj.id === 'zip-hoodie' || topObj.id === 'shearling-jacket' || topObj.id === 'puffer-vest',
    });

    // Drawstring hood collar if hoodie
    if (topObj.id === 'zip-hoodie') {
      ctx.fillStyle = mixHex(topCol, '#141218', 0.18);
      ctx.beginPath();
      ctx.ellipse(cx, j.neckBase.y + hr * 0.08, rig.fit.neckHalf * 1.48, hr * 0.22, 0, 0, Math.PI);
      ctx.fill();
      ctx.strokeStyle = '#f6f2eb';
      ctx.lineWidth = Math.max(1.1, hr * 0.032);
      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        ctx.moveTo(cx + side * hr * 0.12, j.clavicleY + hr * 0.1);
        ctx.lineTo(cx + side * hr * 0.14, j.bustY + hr * 0.22);
        ctx.stroke();
      });
    }

    ctx.restore();
  }

  /**
   * Traces the shared body-fitted corset bodice contour strictly from rig joints & fit metrics.
   */
  function traceFittedBodice(ctx, rig, topY, centerDipY, pad) {
    const j = rig.joints;
    const f = rig.fit;
    const bustW = f.bustHalf + pad;
    const ribW = Math.max(f.ribcageHalf || f.waistHalf * 1.15, f.waistHalf * 1.02) + pad;
    const waistW = f.waistHalf + pad;
    const cx = rig.cx;
    const ribY = j.bustY + (j.waistL.y - j.bustY) * 0.46;

    ctx.beginPath();
    ctx.moveTo(cx - bustW, topY);
    ctx.quadraticCurveTo(cx - bustW * 0.45, topY - rig.headR * 0.14, cx, centerDipY);
    ctx.quadraticCurveTo(cx + bustW * 0.45, topY - rig.headR * 0.14, cx + bustW, topY);
    ctx.bezierCurveTo(
      cx + bustW * 0.96,
      ribY - rig.headR * 0.1,
      cx + ribW,
      ribY,
      cx + waistW,
      j.waistR.y + pad * 0.5
    );
    ctx.quadraticCurveTo(cx + waistW * 0.45, j.waistR.y + rig.headR * 0.38, cx, j.waistR.y + rig.headR * 0.56);
    ctx.quadraticCurveTo(cx - waistW * 0.45, j.waistL.y + rig.headR * 0.38, cx - waistW, j.waistL.y + pad * 0.5);
    ctx.bezierCurveTo(
      cx - ribW,
      ribY,
      cx - bustW * 0.96,
      ribY - rig.headR * 0.1,
      cx - bustW,
      topY
    );
    ctx.closePath();
  }

  /**
   * Draws smooth downward-draped off-shoulder bands hugging the upper arm curves without pointed horns.
   */
  function drawOffShoulderBands(ctx, rig, topY, bandThickness, col) {
    const j = rig.joints;
    const f = rig.fit;
    const hr = rig.headR;

    [-1, 1].forEach(function (side) {
      const innerX = rig.cx + side * f.bustHalf * 0.95;
      const innerY = topY + hr * 0.02;
      const outerX = (side < 0 ? j.deltoidL.x : j.deltoidR.x) + side * f.armThickness * 0.34;
      const outerY = j.deltoidL.y + hr * 0.14;

      const bandGrad = ctx.createLinearGradient(innerX, innerY, outerX, outerY + bandThickness);
      bandGrad.addColorStop(0, col.secondaryLight);
      bandGrad.addColorStop(0.5, col.secondary);
      bandGrad.addColorStop(1, col.secondaryDark);

      ctx.fillStyle = bandGrad;
      ctx.beginPath();
      ctx.moveTo(innerX, innerY);
      ctx.quadraticCurveTo((innerX + outerX) * 0.5, innerY + hr * 0.08, outerX, outerY);
      ctx.quadraticCurveTo(outerX + side * f.armThickness * 0.08, outerY + bandThickness * 0.55, outerX - side * f.armThickness * 0.04, outerY + bandThickness * 0.95);
      ctx.quadraticCurveTo((innerX + outerX) * 0.5, innerY + bandThickness + hr * 0.08, innerX, innerY + bandThickness * 0.88);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = col.secondaryDark;
      ctx.lineWidth = Math.max(0.85, hr * 0.026);
      ctx.stroke();
    });
  }

  function drawOutfit(ctx, rig, wardrobeConfig, lookConfig) {
    const cfg = clampWardrobe(wardrobeConfig);
    if (cfg.mode === 'separates') {
      drawSeparatesOutfit(ctx, rig, cfg, lookConfig);
      return;
    }
    if (cfg.outfitId === 'foundation-slip') return; // Shows clean Bra & Panties from bodies.js!

    const outfit = findById(OUTFITS, cfg.outfitId, 0);
    const col = resolveColors(outfit, cfg.themeId);
    const gFit = resolveGarmentFit(rig, lookConfig, 0);
    const j = rig.joints;
    const f = rig.fit;
    const hr = rig.headR;
    const cx = rig.cx;
    const pad = Math.max(1.4, hr * 0.042);

    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const topY = j.bustY - hr * 0.24;
    const centerDipY = j.bustY + hr * 0.16;
    const highHipW = Math.max(f.highHipHalf, f.hipHalf * 0.92) + pad;
    const lowerHipW = Math.max(f.hipHalf, f.highHipHalf * 0.94) + pad;
    const skirtHipMax = Math.max(f.hipHalf, f.highHipHalf);

    // ---------------------------------------------------------
    // 1. VERSAILLES IVORY CORSETED BALLGOWN
    // ---------------------------------------------------------
    if (cfg.outfitId === 'versailles-ivory-gown') {
      [-1, 1].forEach(function (side) {
        const armOuterX = (side < 0 ? j.deltoidL.x : j.deltoidR.x) + side * f.armThickness * 0.36;
        const armOuterY = j.deltoidL.y + hr * 0.18;
        const elbX = (side < 0 ? j.elbowL.x : j.elbowR.x) + side * f.armThickness * 0.52;
        const skirtSideX = cx + side * (skirtHipMax * 1.58);
        const drapeBotY = j.kneeL.y + hr * 1.45;

        const capeGrad = ctx.createLinearGradient(armOuterX, armOuterY, skirtSideX, drapeBotY);
        capeGrad.addColorStop(0, rgba(col.primaryLight, 0.92));
        capeGrad.addColorStop(0.55, rgba(col.primary, 0.78));
        capeGrad.addColorStop(1, rgba(col.primaryDark, 0.45));

        ctx.fillStyle = capeGrad;
        ctx.beginPath();
        ctx.moveTo(cx + side * f.bustHalf * 0.95, topY + hr * 0.18);
        ctx.lineTo(armOuterX, armOuterY);
        ctx.quadraticCurveTo(elbX + side * hr * 0.52, j.waistL.y + hr * 0.6, skirtSideX, drapeBotY);
        ctx.quadraticCurveTo(cx + side * skirtHipMax * 1.15, drapeBotY + hr * 0.2, cx + side * f.waistHalf, j.waistL.y);
        ctx.closePath();
        ctx.fill();
      });

      const skirtBotY = rig.baseY - hr * 0.15;
      const skirtFlareX = Math.max(skirtHipMax * 1.85, f.shoulderHalf * 1.48);
      const skirtGrad = ctx.createLinearGradient(cx - skirtFlareX, j.waistL.y, cx + skirtFlareX, skirtBotY);
      skirtGrad.addColorStop(0, col.primaryDark);
      skirtGrad.addColorStop(0.28, col.primary);
      skirtGrad.addColorStop(0.52, col.primaryLight);
      skirtGrad.addColorStop(0.76, col.primary);
      skirtGrad.addColorStop(1, col.primaryDark);

      ctx.fillStyle = skirtGrad;
      ctx.beginPath();
      ctx.moveTo(cx - f.waistHalf - pad, j.waistL.y + pad * 0.4);
      ctx.bezierCurveTo(cx - Math.max(highHipW, skirtHipMax * 1.38), j.highHipL.y, cx - skirtFlareX * 1.02, j.kneeL.y, cx - skirtFlareX, skirtBotY);
      ctx.quadraticCurveTo(cx, skirtBotY + hr * 0.45, cx + skirtFlareX, skirtBotY);
      ctx.bezierCurveTo(cx + skirtFlareX * 1.02, j.kneeR.y, cx + Math.max(highHipW, skirtHipMax * 1.38), j.highHipR.y, cx + f.waistHalf + pad, j.waistR.y + pad * 0.4);
      ctx.quadraticCurveTo(cx, j.waistR.y + hr * 0.58, cx - f.waistHalf - pad, j.waistL.y + pad * 0.4);
      ctx.closePath();
      ctx.fill();

      for (let p = -5; p <= 5; p++) {
        if (p === 0) continue;
        const topFrac = p / 6;
        const botFrac = p / 5.4;
        ctx.strokeStyle = p % 2 === 0 ? rgba(col.primaryDark, 0.34) : rgba(col.trim, 0.35);
        ctx.lineWidth = Math.max(1.2, hr * 0.045);
        ctx.beginPath();
        ctx.moveTo(cx + topFrac * f.waistHalf * 0.92, j.waistL.y + hr * 0.42);
        ctx.quadraticCurveTo(cx + botFrac * skirtHipMax * 1.25, j.kneeL.y, cx + botFrac * skirtFlareX * 0.92, skirtBotY + hr * 0.08);
        ctx.stroke();
      }

      ctx.strokeStyle = col.secondary;
      ctx.lineWidth = Math.max(2, hr * 0.075);
      ctx.beginPath();
      ctx.moveTo(cx - skirtFlareX * 0.98, skirtBotY - hr * 0.08);
      ctx.quadraticCurveTo(cx, skirtBotY + hr * 0.36, cx + skirtFlareX * 0.98, skirtBotY - hr * 0.08);
      ctx.stroke();

      const bodiceGrad = ctx.createLinearGradient(cx - f.bustHalf, topY, cx + f.bustHalf, j.waistL.y);
      bodiceGrad.addColorStop(0, col.primary);
      bodiceGrad.addColorStop(0.45, col.primaryLight);
      bodiceGrad.addColorStop(1, col.primaryDark);
      ctx.fillStyle = bodiceGrad;
      traceFittedBodice(ctx, rig, topY, centerDipY, pad);
      ctx.fill();

      ctx.strokeStyle = col.secondary;
      ctx.lineWidth = Math.max(1.8, hr * 0.075);
      traceFittedBodice(ctx, rig, topY, centerDipY, pad);
      ctx.stroke();

      ctx.strokeStyle = rgba(col.secondary, 0.85);
      ctx.lineWidth = Math.max(1.1, hr * 0.036);
      [-0.48, 0.48].forEach(function (frac) {
        ctx.beginPath();
        ctx.moveTo(cx + frac * f.bustHalf * 0.78, topY + hr * 0.16);
        ctx.quadraticCurveTo(cx + frac * f.waistHalf * 0.75, (topY + j.waistL.y) * 0.58, cx + frac * f.waistHalf * 0.55, j.waistL.y + hr * 0.32);
        ctx.stroke();
      });

      drawOffShoulderBands(ctx, rig, topY + hr * 0.08, hr * 0.26, col);

      const broochY = topY + hr * 0.42;
      ctx.fillStyle = col.secondary;
      ctx.beginPath();
      ctx.ellipse(cx, broochY, hr * 0.16, hr * 0.22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = col.accent;
      ctx.beginPath();
      ctx.ellipse(cx, broochY, hr * 0.1, hr * 0.15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.78)';
      ctx.beginPath();
      ctx.arc(cx - hr * 0.03, broochY - hr * 0.05, hr * 0.035, 0, Math.PI * 2);
      ctx.fill();

    // ---------------------------------------------------------
    // 2. RIVIERA SKY LACE-UP BALLGOWN
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'riviera-sky-gown') {
      const skirtBotY = rig.baseY - hr * 0.1;
      const skirtFlareX = Math.max(skirtHipMax * 1.9, f.shoulderHalf * 1.54);

      const pettiGrad = ctx.createLinearGradient(cx - skirtFlareX, j.waistL.y, cx + skirtFlareX, skirtBotY);
      pettiGrad.addColorStop(0, mixHex(col.trim, '#3d2c28', 0.18));
      pettiGrad.addColorStop(0.5, col.trim);
      pettiGrad.addColorStop(1, mixHex(col.trim, '#3d2c28', 0.22));

      ctx.fillStyle = pettiGrad;
      ctx.beginPath();
      ctx.moveTo(cx - f.waistHalf - pad, j.waistL.y + pad * 0.5);
      ctx.bezierCurveTo(cx - Math.max(highHipW, skirtHipMax * 1.35), j.highHipL.y, cx - skirtFlareX, j.kneeL.y, cx - skirtFlareX * 0.96, skirtBotY);
      ctx.quadraticCurveTo(cx, skirtBotY + hr * 0.42, cx + skirtFlareX * 0.96, skirtBotY);
      ctx.bezierCurveTo(cx + skirtFlareX, j.kneeR.y, cx + Math.max(highHipW, skirtHipMax * 1.35), j.highHipR.y, cx + f.waistHalf + pad, j.waistR.y + pad * 0.5);
      ctx.closePath();
      ctx.fill();

      for (let p = -4; p <= 4; p++) {
        ctx.strokeStyle = rgba('#8c7566', 0.26);
        ctx.lineWidth = Math.max(1.0, hr * 0.035);
        ctx.beginPath();
        ctx.moveTo(cx + (p / 5) * f.waistHalf * 0.65, j.hipL.y);
        ctx.lineTo(cx + (p / 4.5) * skirtFlareX * 0.85, skirtBotY + hr * 0.08);
        ctx.stroke();
      }

      const overGrad = ctx.createLinearGradient(cx - skirtFlareX, j.waistL.y, cx + skirtFlareX, skirtBotY);
      overGrad.addColorStop(0, col.primaryDark);
      overGrad.addColorStop(0.5, col.primaryLight);
      overGrad.addColorStop(1, col.primaryDark);
      ctx.fillStyle = overGrad;

      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        ctx.moveTo(cx + side * f.waistHalf * 0.15, j.waistL.y + hr * 0.45);
        ctx.lineTo(cx + side * (f.waistHalf + pad), j.waistL.y + pad * 0.4);
        ctx.bezierCurveTo(cx + side * Math.max(highHipW, skirtHipMax * 1.48), j.highHipL.y, cx + side * skirtFlareX * 1.04, j.kneeL.y + hr * 0.3, cx + side * skirtFlareX * 1.02, skirtBotY - hr * 0.55);
        ctx.quadraticCurveTo(cx + side * skirtHipMax * 1.12, j.kneeL.y + hr * 0.65, cx + side * f.waistHalf * 0.15, j.waistL.y + hr * 0.45);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = col.secondary;
        ctx.lineWidth = Math.max(1.6, hr * 0.055);
        ctx.stroke();
      });

      const sleeveGrad = ctx.createLinearGradient(j.shoulderL.x, j.shoulderL.y, j.wristR.x, j.wristR.y);
      sleeveGrad.addColorStop(0, col.primaryLight);
      sleeveGrad.addColorStop(0.55, col.primary);
      sleeveGrad.addColorStop(1, col.primaryDark);
      drawFittedSleeve(ctx, rig, -1, 0.08, 0.94, sleeveGrad, col.primaryDark, col.secondary);
      drawFittedSleeve(ctx, rig, 1, 0.08, 0.94, sleeveGrad, col.primaryDark, col.secondary);

      const bodiceGrad = ctx.createLinearGradient(cx - f.bustHalf, topY, cx + f.bustHalf, j.waistL.y);
      bodiceGrad.addColorStop(0, col.primary);
      bodiceGrad.addColorStop(0.5, col.primaryLight);
      bodiceGrad.addColorStop(1, col.primaryDark);
      ctx.fillStyle = bodiceGrad;
      traceFittedBodice(ctx, rig, topY, centerDipY, pad);
      ctx.fill();

      ctx.strokeStyle = col.secondary;
      ctx.lineWidth = Math.max(1.6, hr * 0.06);
      traceFittedBodice(ctx, rig, topY, centerDipY, pad);
      ctx.stroke();

      ctx.strokeStyle = col.secondaryLight;
      ctx.lineWidth = Math.max(1.1, hr * 0.032);
      for (let i = 0; i < 4; i++) {
        const y0 = centerDipY + hr * 0.18 + i * hr * 0.28;
        const y1 = y0 + hr * 0.24;
        const w = hr * 0.16;
        ctx.beginPath();
        ctx.moveTo(cx - w, y0);
        ctx.lineTo(cx + w, y1);
        ctx.moveTo(cx + w, y0);
        ctx.lineTo(cx - w, y1);
        ctx.stroke();
      }

      drawOffShoulderBands(ctx, rig, topY + hr * 0.06, hr * 0.24, col);

    // ---------------------------------------------------------
    // 3. IMPERIAL GOLD BROCADE & CRIMSON CAPE GOWN
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'imperial-gold-crimson') {
      const skirtBotY = rig.baseY - hr * 0.12;
      const capeSpread = Math.max(skirtHipMax * 1.72, f.shoulderHalf * 1.42);

      [-1, 1].forEach(function (side) {
        const shX = (side < 0 ? j.shoulderL.x : j.shoulderR.x) + side * f.armThickness * 0.22;
        const shY = j.shoulderL.y + hr * 0.14;
        const outerX = cx + side * capeSpread;

        ctx.fillStyle = col.secondary;
        ctx.beginPath();
        ctx.moveTo(cx + side * f.bustHalf * 0.9, topY + hr * 0.1);
        ctx.lineTo(shX, shY);
        ctx.bezierCurveTo(outerX * 1.01, j.elbowL.y, outerX, j.kneeL.y, outerX * 0.95, skirtBotY);
        ctx.lineTo(cx + side * skirtHipMax * 0.9, skirtBotY);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = col.primary;
        ctx.lineWidth = Math.max(2, hr * 0.07);
        ctx.stroke();
      });

      ctx.fillStyle = col.trim;
      ctx.beginPath();
      ctx.moveTo(cx - skirtHipMax * 0.72, j.hipL.y);
      ctx.lineTo(cx - skirtHipMax * 1.05, skirtBotY);
      ctx.quadraticCurveTo(cx, skirtBotY + hr * 0.28, cx + skirtHipMax * 1.05, skirtBotY);
      ctx.lineTo(cx + skirtHipMax * 0.72, j.hipR.y);
      ctx.closePath();
      ctx.fill();

      const brocadeGrad = ctx.createLinearGradient(cx - skirtHipMax, topY, cx + skirtHipMax, skirtBotY);
      brocadeGrad.addColorStop(0, col.primaryDark);
      brocadeGrad.addColorStop(0.38, col.primaryLight);
      brocadeGrad.addColorStop(0.68, col.primary);
      brocadeGrad.addColorStop(1, col.primaryDark);

      ctx.fillStyle = brocadeGrad;
      ctx.beginPath();
      ctx.moveTo(cx - f.bustHalf - pad, topY);
      ctx.quadraticCurveTo(cx - f.bustHalf * 0.45, topY - hr * 0.14, cx, centerDipY);
      ctx.quadraticCurveTo(cx + f.bustHalf * 0.45, topY - hr * 0.14, cx + f.bustHalf + pad, topY);
      ctx.bezierCurveTo(cx + f.bustHalf, (topY + j.waistR.y) * 0.55, cx + f.waistHalf + pad, j.waistR.y, cx + f.waistHalf + pad, j.waistR.y);
      ctx.bezierCurveTo(cx + highHipW, j.waistR.y + hr * 0.18, cx + highHipW, j.highHipR.y, cx + lowerHipW, j.hipR.y);
      ctx.bezierCurveTo(cx + lowerHipW, j.hipR.y + hr * 0.4, cx + skirtHipMax * 1.1, j.kneeR.y, cx + skirtHipMax * 1.15, skirtBotY);
      ctx.lineTo(cx + skirtHipMax * 0.25, skirtBotY);
      ctx.quadraticCurveTo(cx + skirtHipMax * 0.58, j.kneeR.y - hr * 0.6, cx + skirtHipMax * 0.28, j.hipR.y + hr * 0.85);
      ctx.quadraticCurveTo(cx - skirtHipMax * 0.2, j.kneeL.y + hr * 0.8, cx - skirtHipMax * 1.15, skirtBotY);
      ctx.bezierCurveTo(cx - skirtHipMax * 1.1, j.kneeL.y, cx - lowerHipW, j.hipL.y + hr * 0.4, cx - lowerHipW, j.hipL.y);
      ctx.bezierCurveTo(cx - highHipW, j.highHipL.y, cx - highHipW, j.waistL.y + hr * 0.18, cx - f.waistHalf - pad, j.waistL.y);
      ctx.bezierCurveTo(cx - f.waistHalf - pad, j.waistL.y, cx - f.bustHalf, (topY + j.waistL.y) * 0.55, cx - f.bustHalf - pad, topY);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = col.primaryDark;
      ctx.lineWidth = Math.max(1.4, hr * 0.048);
      ctx.stroke();

      ctx.fillStyle = col.accent;
      ctx.beginPath();
      ctx.ellipse(cx, j.hipL.y + hr * 0.35, hr * 0.12, hr * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = col.primaryLight;
      ctx.lineWidth = Math.max(1, hr * 0.03);
      ctx.stroke();

      drawOffShoulderBands(ctx, rig, topY + hr * 0.05, hr * 0.24, col);

    // ---------------------------------------------------------
    // 4. GRAND GALA MERMAID VELVET GOWN
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'rose-velvet-gala') {
      const skirtBotY = rig.baseY - hr * 0.12;
      const flareX = skirtHipMax * 1.56;
      const gGrad = ctx.createLinearGradient(cx - flareX, topY, cx + flareX, skirtBotY);
      gGrad.addColorStop(0, col.primaryDark);
      gGrad.addColorStop(0.45, col.primary);
      gGrad.addColorStop(0.65, col.primaryLight);
      gGrad.addColorStop(1, col.primaryDark);

      ctx.fillStyle = gGrad;
      ctx.beginPath();
      ctx.moveTo(cx - f.bustHalf - pad, topY);
      ctx.quadraticCurveTo(cx - f.bustHalf * 0.4, topY - hr * 0.15, cx, centerDipY);
      ctx.quadraticCurveTo(cx + f.bustHalf * 0.4, topY - hr * 0.15, cx + f.bustHalf + pad, topY);
      ctx.lineTo(cx + f.waistHalf + pad, j.waistR.y);
      ctx.bezierCurveTo(cx + highHipW, j.waistR.y + hr * 0.18, cx + highHipW, j.highHipR.y, cx + lowerHipW, j.hipR.y);
      ctx.bezierCurveTo(cx + lowerHipW, j.hipR.y + hr * 0.3, cx + f.hipHalf * 0.88, j.kneeR.y - hr * 0.2, cx + flareX, skirtBotY);
      ctx.quadraticCurveTo(cx, skirtBotY + hr * 0.4, cx - flareX, skirtBotY);
      ctx.bezierCurveTo(cx - f.hipHalf * 0.88, j.kneeL.y - hr * 0.2, cx - lowerHipW, j.hipL.y + hr * 0.3, cx - lowerHipW, j.hipL.y);
      ctx.bezierCurveTo(cx - highHipW, j.highHipL.y, cx - highHipW, j.waistL.y + hr * 0.18, cx - f.waistHalf - pad, j.waistL.y);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = col.secondary;
      ctx.fillRect(cx - f.waistHalf - pad, j.waistL.y - hr * 0.14, (f.waistHalf + pad) * 2, hr * 0.28);

      drawOffShoulderBands(ctx, rig, topY + hr * 0.08, hr * 0.24, col);

    // ---------------------------------------------------------
    // 5. OPERA LIQUID SATIN COLUMN GOWN
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'midnight-opera-slip') {
      const skirtBotY = rig.baseY - hr * 0.14;
      const colGrad = ctx.createLinearGradient(cx - skirtHipMax, topY, cx + skirtHipMax, skirtBotY);
      colGrad.addColorStop(0, col.primaryDark);
      colGrad.addColorStop(0.42, col.primaryLight);
      colGrad.addColorStop(0.68, col.primary);
      colGrad.addColorStop(1, col.primaryDark);

      ctx.strokeStyle = col.secondary;
      ctx.lineWidth = Math.max(1.2, hr * 0.042);
      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        ctx.moveTo(cx + side * f.bustHalf * 0.62, topY + hr * 0.08);
        ctx.lineTo(cx + side * f.shoulderHalf * 0.56, j.neckBase.y + hr * 0.15);
        ctx.stroke();
      });

      ctx.fillStyle = colGrad;
      ctx.beginPath();
      ctx.moveTo(cx - f.bustHalf - pad, topY + hr * 0.06);
      ctx.quadraticCurveTo(cx, topY + hr * 0.38, cx + f.bustHalf + pad, topY + hr * 0.06);
      ctx.lineTo(cx + f.waistHalf + pad, j.waistR.y);
      ctx.bezierCurveTo(cx + highHipW, j.waistR.y + hr * 0.18, cx + highHipW, j.highHipR.y, cx + lowerHipW, j.hipR.y);
      ctx.bezierCurveTo(cx + lowerHipW, j.hipR.y + hr * 0.35, cx + skirtHipMax * 1.05, j.kneeR.y, cx + skirtHipMax * 1.12, skirtBotY);
      ctx.quadraticCurveTo(cx, skirtBotY + hr * 0.25, cx - skirtHipMax * 1.12, skirtBotY);
      ctx.bezierCurveTo(cx - skirtHipMax * 1.05, j.kneeL.y, cx - lowerHipW, j.hipL.y + hr * 0.35, cx - lowerHipW, j.hipL.y);
      ctx.bezierCurveTo(cx - highHipW, j.highHipL.y, cx - highHipW, j.waistL.y + hr * 0.18, cx - f.waistHalf - pad, j.waistL.y);
      ctx.closePath();
      ctx.fill();

    // ---------------------------------------------------------
    // 6. CASUAL: RIVIERA PROMENADE SUNDRESS MIDI
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'riviera-resort-midi') {
      const midiY = (j.kneeL.y + j.ankleL.y) * 0.52;
      const flareX = skirtHipMax * 1.48;
      const dGrad = ctx.createLinearGradient(cx - flareX, topY, cx + flareX, midiY);
      dGrad.addColorStop(0, col.primaryDark);
      dGrad.addColorStop(0.5, col.primaryLight);
      dGrad.addColorStop(1, col.primaryDark);

      ctx.strokeStyle = col.primary;
      ctx.lineWidth = Math.max(1.8, hr * 0.068);
      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        ctx.moveTo(cx + side * f.bustHalf * 0.62, topY + hr * 0.06);
        ctx.lineTo(cx + side * f.shoulderHalf * 0.54, j.neckBase.y + hr * 0.14);
        ctx.stroke();
      });

      ctx.fillStyle = dGrad;
      ctx.beginPath();
      ctx.moveTo(cx - f.bustHalf - pad, topY + hr * 0.06);
      ctx.quadraticCurveTo(cx - f.bustHalf * 0.4, topY - hr * 0.08, cx, centerDipY);
      ctx.quadraticCurveTo(cx + f.bustHalf * 0.4, topY - hr * 0.08, cx + f.bustHalf + pad, topY + hr * 0.06);
      ctx.lineTo(cx + f.waistHalf + pad, j.waistR.y);
      ctx.bezierCurveTo(cx + highHipW, j.waistR.y + hr * 0.18, cx + Math.max(highHipW * 1.05, skirtHipMax * 1.18), j.highHipR.y, cx + flareX, midiY);
      ctx.quadraticCurveTo(cx, midiY + hr * 0.28, cx - flareX, midiY);
      ctx.bezierCurveTo(cx - Math.max(highHipW * 1.05, skirtHipMax * 1.18), j.highHipL.y, cx - highHipW, j.waistL.y + hr * 0.18, cx - f.waistHalf - pad, j.waistL.y);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = col.secondary;
      ctx.fillRect(cx - f.waistHalf - pad, j.waistL.y - hr * 0.1, (f.waistHalf + pad) * 2, hr * 0.22);

    // ---------------------------------------------------------
    // 7. CASUAL: PARISIAN STREET CHIC (Silk Cami + Trousers + Cropped Jacket)
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'parisian-trench-chic') {
      // Tailored high-waisted wide trousers tracking high-hip shelf cleanly
      [-1, 1].forEach(function (side) {
        const knee = side < 0 ? j.kneeL : j.kneeR;
        const ankle = side < 0 ? j.ankleL : j.ankleR;

        ctx.fillStyle = col.primary;
        ctx.beginPath();
        ctx.moveTo(cx, j.waistL.y);
        ctx.lineTo(cx + side * (f.waistHalf + pad), j.waistL.y);
        ctx.bezierCurveTo(cx + side * highHipW, j.waistL.y + hr * 0.18, cx + side * highHipW, j.highHipL.y, cx + side * lowerHipW, j.hipL.y);
        ctx.bezierCurveTo(cx + side * lowerHipW, j.hipL.y + hr * 0.4, knee.x + side * f.armThickness * 1.24, knee.y, ankle.x + side * f.armThickness * 0.92, ankle.y - hr * 0.15);
        ctx.lineTo(ankle.x - side * f.armThickness * 0.86, ankle.y - hr * 0.15);
        ctx.lineTo(cx + side * f.armThickness * 0.12, j.hipL.y + f.thighHalf * 0.42);
        ctx.lineTo(cx, j.waistL.y);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = col.primaryDark;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      });

      // Silk camisole tucked into waist
      ctx.fillStyle = col.trim;
      ctx.beginPath();
      ctx.moveTo(cx - f.bustHalf * 0.94, topY + hr * 0.08);
      ctx.quadraticCurveTo(cx, topY + hr * 0.28, cx + f.bustHalf * 0.94, topY + hr * 0.08);
      ctx.lineTo(cx + f.waistHalf + pad, j.waistR.y);
      ctx.lineTo(cx - f.waistHalf - pad, j.waistL.y);
      ctx.closePath();
      ctx.fill();

      // Open tailored blazer sleeves + lapels
      drawFittedSleeve(ctx, rig, -1, 0, 0.9, col.primary, col.primaryDark, col.secondary);
      drawFittedSleeve(ctx, rig, 1, 0, 0.9, col.primary, col.primaryDark, col.secondary);

      [-1, 1].forEach(function (side) {
        ctx.fillStyle = col.primary;
        ctx.beginPath();
        ctx.moveTo(cx + side * f.neckHalf * 1.05, j.neckBase.y + hr * 0.08);
        ctx.bezierCurveTo(cx + side * f.shoulderHalf * 0.64, j.neckBase.y + hr * 0.25, cx + side * f.bustHalf * 1.04, j.bustY - hr * 0.2, cx + side * (f.bustHalf + pad), j.bustY);
        ctx.lineTo(cx + side * (f.waistHalf + pad), j.waistL.y + hr * 0.12);
        ctx.lineTo(cx + side * f.waistHalf * 0.36, j.waistL.y + hr * 0.12);
        ctx.lineTo(cx + side * f.neckHalf * 0.92, j.neckBase.y + hr * 0.12);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = col.secondary;
        ctx.lineWidth = Math.max(1.0, hr * 0.032);
        ctx.stroke();
      });

      // Gold belt buckle
      ctx.fillStyle = col.secondary;
      ctx.fillRect(cx - f.waistHalf - pad, j.waistL.y - hr * 0.08, (f.waistHalf + pad) * 2, hr * 0.18);

    // ---------------------------------------------------------
    // 8. CASUAL: RIVIERA KNIT TOP & PLEATED MIDI SKIRT
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'riviera-crop-skirt') {
      const midiY = (j.kneeL.y + j.ankleL.y) * 0.56;
      const flareX = skirtHipMax * 1.54;

      // Flowing pleated midi skirt
      const sGrad = ctx.createLinearGradient(cx - flareX, j.waistL.y, cx + flareX, midiY);
      sGrad.addColorStop(0, col.primaryDark);
      sGrad.addColorStop(0.5, col.primary);
      sGrad.addColorStop(1, col.primaryDark);
      ctx.fillStyle = sGrad;
      ctx.beginPath();
      ctx.moveTo(cx - f.waistHalf - pad, j.waistL.y);
      ctx.quadraticCurveTo(cx, j.waistL.y + hr * 0.12, cx + f.waistHalf + pad, j.waistR.y);
      ctx.bezierCurveTo(cx + highHipW, j.waistR.y + hr * 0.18, cx + Math.max(highHipW, skirtHipMax * 1.2), j.highHipR.y, cx + flareX, midiY);
      ctx.quadraticCurveTo(cx, midiY + hr * 0.3, cx - flareX, midiY);
      ctx.bezierCurveTo(cx - Math.max(highHipW, skirtHipMax * 1.2), j.highHipL.y, cx - highHipW, j.waistL.y + hr * 0.18, cx - f.waistHalf - pad, j.waistL.y);
      ctx.closePath();
      ctx.fill();

      // Fitted cream knit top with 3/4 sleeves
      drawFittedSleeve(ctx, rig, -1, 0, 0.52, col.trim, rgba('#7d6c64', 0.35), null);
      drawFittedSleeve(ctx, rig, 1, 0, 0.52, col.trim, rgba('#7d6c64', 0.35), null);

      ctx.fillStyle = col.trim;
      ctx.beginPath();
      ctx.moveTo(cx - f.shoulderHalf * 0.65, j.neckBase.y + hr * 0.14);
      ctx.quadraticCurveTo(cx, j.clavicleY + hr * 0.22, cx + f.shoulderHalf * 0.65, j.neckBase.y + hr * 0.14);
      ctx.lineTo(cx + f.bustHalf + pad, j.bustY);
      ctx.lineTo(cx + f.waistHalf + pad, j.waistR.y);
      ctx.lineTo(cx - f.waistHalf - pad, j.waistL.y);
      ctx.lineTo(cx - f.bustHalf - pad, j.bustY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = rgba('#7d6c64', 0.35);
      ctx.lineWidth = 0.9;
      ctx.stroke();

    // ---------------------------------------------------------
    // 9. CASUAL: PALACE EQUESTRIAN TAILORED SUIT
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'equestrian-tailored') {
      [-1, 1].forEach(function (side) {
        const hipX = cx + side * f.hipHalf * 0.42;
        const outerHipX = cx + side * Math.max(f.hipHalf, f.highHipHalf * 0.96);
        const knee = side < 0 ? j.kneeL : j.kneeR;
        const ankle = side < 0 ? j.ankleL : j.ankleR;

        ctx.fillStyle = col.trim;
        ctx.beginPath();
        ctx.moveTo(hipX - f.thighHalf * 0.76, j.hipL.y - hr * 0.16);
        ctx.bezierCurveTo(
          side < 0 ? outerHipX - pad : hipX - f.thighHalf * 0.76,
          (j.hipL.y + knee.y) * 0.5,
          knee.x - f.armThickness * 1.06,
          knee.y,
          ankle.x - f.armThickness * 0.64,
          ankle.y
        );
        ctx.lineTo(ankle.x + f.armThickness * 0.64, ankle.y);
        ctx.bezierCurveTo(
          knee.x + f.armThickness * 1.06,
          knee.y,
          side > 0 ? outerHipX + pad : hipX + f.thighHalf * 0.76,
          (j.hipL.y + knee.y) * 0.5,
          hipX + f.thighHalf * 0.76,
          j.hipL.y - hr * 0.16
        );
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = rgba('#40302a', 0.3);
        ctx.lineWidth = 0.9;
        ctx.stroke();
      });

      drawFittedSleeve(ctx, rig, -1, 0, 0.96, col.primary, col.primaryDark, col.secondary);
      drawFittedSleeve(ctx, rig, 1, 0, 0.96, col.primary, col.primaryDark, col.secondary);

      ctx.fillStyle = col.trim;
      ctx.beginPath();
      ctx.moveTo(cx - f.neckHalf * 1.15, j.neckBase.y + hr * 0.08);
      ctx.lineTo(cx + f.neckHalf * 1.15, j.neckBase.y + hr * 0.08);
      ctx.lineTo(cx + f.bustHalf * 0.55, j.bustY + hr * 0.45);
      ctx.lineTo(cx - f.bustHalf * 0.55, j.bustY + hr * 0.45);
      ctx.closePath();
      ctx.fill();

      const jGrad = ctx.createLinearGradient(cx - f.bustHalf, j.neckBase.y, cx + f.bustHalf, j.hipL.y);
      jGrad.addColorStop(0, col.primaryLight);
      jGrad.addColorStop(0.5, col.primary);
      jGrad.addColorStop(1, col.primaryDark);
      ctx.fillStyle = jGrad;
      ctx.beginPath();
      ctx.moveTo(cx - f.neckHalf * 1.15, j.neckBase.y + hr * 0.08);
      ctx.bezierCurveTo(cx - f.shoulderHalf * 0.65, j.neckBase.y + hr * 0.24, cx - f.bustHalf * 1.05, j.bustY - hr * 0.25, cx - f.bustHalf - pad, j.bustY);
      ctx.lineTo(cx - f.waistHalf - pad, j.waistL.y);
      ctx.bezierCurveTo(cx - highHipW, j.waistL.y + hr * 0.16, cx - highHipW, j.highHipL.y, cx - lowerHipW, j.hipL.y + hr * 0.35);
      ctx.quadraticCurveTo(cx, j.hipL.y + hr * 0.55, cx + lowerHipW, j.hipR.y + hr * 0.35);
      ctx.bezierCurveTo(cx + highHipW, j.highHipR.y, cx + highHipW, j.waistR.y + hr * 0.16, cx + f.waistHalf + pad, j.waistR.y);
      ctx.lineTo(cx + f.bustHalf + pad, j.bustY);
      ctx.bezierCurveTo(cx + f.bustHalf * 1.05, j.bustY - hr * 0.25, cx + f.shoulderHalf * 0.65, j.neckBase.y + hr * 0.24, cx + f.neckHalf * 1.15, j.neckBase.y + hr * 0.08);
      ctx.lineTo(cx, j.bustY + hr * 0.5);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = col.secondary;
      for (let b = 0; b < 3; b++) {
        ctx.beginPath();
        ctx.arc(cx, j.bustY + hr * 0.68 + b * hr * 0.36, hr * 0.075, 0, Math.PI * 2);
        ctx.fill();
      }

    // ---------------------------------------------------------
    // 10. CASUAL: IVORY HALTER CROP & TIERED MAXI SKIRT (Look #1)
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'boho-ivory-maxi') {
      const topGrad = ctx.createLinearGradient(cx - f.bustHalf, j.neckBase.y, cx + f.bustHalf, j.waistL.y);
      topGrad.addColorStop(0, col.trim);
      topGrad.addColorStop(0.55, col.primary);
      topGrad.addColorStop(1, col.primaryDark);

      // Halter tie strap around neck
      ctx.strokeStyle = col.primary;
      ctx.lineWidth = Math.max(1.8, hr * 0.065);
      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        ctx.moveTo(cx + side * f.bustHalf * 0.62, topY + hr * 0.1);
        ctx.lineTo(cx + side * f.neckHalf * 0.96, j.neck.y + hr * 0.18);
        ctx.stroke();
      });

      // Cowl halter crop top stopping above midriff
      const cropBotY = j.bustY + hr * 0.54;
      ctx.fillStyle = topGrad;
      ctx.beginPath();
      ctx.moveTo(cx - f.bustHalf * 0.92, topY + hr * 0.08);
      ctx.quadraticCurveTo(cx, topY + hr * 0.34, cx + f.bustHalf * 0.92, topY + hr * 0.08);
      ctx.lineTo(cx + f.waistHalf * 1.02, cropBotY);
      ctx.quadraticCurveTo(cx, cropBotY + hr * 0.14, cx - f.waistHalf * 1.02, cropBotY);
      ctx.closePath();
      ctx.fill();

      // Long tiered ivory maxi skirt with dark contrast waistband
      const skirtTopY = j.highHipL.y - hr * 0.08;
      const maxiHemY = j.ankleL.y + hr * 0.35;
      const maxiFlare = skirtHipMax * 1.56;
      const skGrad = ctx.createLinearGradient(cx - maxiFlare, skirtTopY, cx + maxiFlare, maxiHemY);
      skGrad.addColorStop(0, col.trim);
      skGrad.addColorStop(0.5, col.primary);
      skGrad.addColorStop(1, col.primaryDark);

      ctx.fillStyle = skGrad;
      ctx.beginPath();
      ctx.moveTo(cx - highHipW, skirtTopY);
      ctx.lineTo(cx + highHipW, skirtTopY);
      ctx.bezierCurveTo(cx + lowerHipW * 1.12, j.hipR.y, cx + maxiFlare * 1.05, j.kneeR.y, cx + maxiFlare, maxiHemY);
      ctx.quadraticCurveTo(cx, maxiHemY + hr * 0.28, cx - maxiFlare, maxiHemY);
      ctx.bezierCurveTo(cx - maxiFlare * 1.05, j.kneeL.y, cx - lowerHipW * 1.12, j.hipL.y, cx - highHipW, skirtTopY);
      ctx.closePath();
      ctx.fill();

      // Black waistband + waist piping + tier seams
      ctx.fillStyle = '#1b181d';
      ctx.fillRect(cx - highHipW, skirtTopY, highHipW * 2, hr * 0.22);
      ctx.strokeStyle = rgba(col.primaryDark, 0.42);
      ctx.lineWidth = Math.max(1.0, hr * 0.032);
      [0.32, 0.64].forEach(function (frac) {
        const ty = skirtTopY + (maxiHemY - skirtTopY) * frac;
        const tw = highHipW + (maxiFlare - highHipW) * frac;
        ctx.beginPath();
        ctx.moveTo(cx - tw, ty);
        ctx.quadraticCurveTo(cx, ty + hr * 0.14, cx + tw, ty);
        ctx.stroke();
      });

    // ---------------------------------------------------------
    // 11. CASUAL: PASTEL SHEARLING JACKET & FLARE JEANS (Look #2)
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'shearling-flare-jeans') {
      // Dark wash low-rise flare jeans
      const pantBotY = j.ankleL.y + hr * 0.28;
      const denGrad = ctx.createLinearGradient(cx - lowerHipW, j.highHipL.y, cx + lowerHipW, pantBotY);
      denGrad.addColorStop(0, col.secondary);
      denGrad.addColorStop(0.6, mixHex(col.secondary, '#121a2d', 0.45));
      denGrad.addColorStop(1, '#141b2c');

      ctx.fillStyle = denGrad;
      [-1, 1].forEach(function (side) {
        const knee = side < 0 ? j.kneeL : j.kneeR;
        const ank = side < 0 ? j.ankleL : j.ankleR;
        const outTop = cx + side * highHipW * 1.02;
        const outHip = cx + side * lowerHipW * 1.04;
        ctx.beginPath();
        ctx.moveTo(cx, j.highHipL.y);
        ctx.lineTo(outTop, j.highHipL.y);
        ctx.quadraticCurveTo(outHip, j.hipL.y + hr * 0.2, knee.x + side * f.armThickness * 1.15, knee.y);
        ctx.lineTo(ank.x + side * f.armThickness * 1.65, pantBotY);
        ctx.lineTo(ank.x - side * f.armThickness * 1.05, pantBotY);
        ctx.lineTo(knee.x - side * f.armThickness * 0.92, knee.y);
        ctx.lineTo(cx, j.hipL.y + f.thighHalf * 0.56);
        ctx.closePath();
        ctx.fill();
      });

      // Cream turtleneck inner top
      ctx.fillStyle = col.accent;
      ctx.beginPath();
      ctx.moveTo(cx - f.neckHalf * 1.1, j.neck.y + hr * 0.08);
      ctx.lineTo(cx + f.neckHalf * 1.1, j.neck.y + hr * 0.08);
      ctx.lineTo(cx + f.bustHalf * 0.96, j.waistR.y + hr * 0.1);
      ctx.lineTo(cx - f.bustHalf * 0.96, j.waistL.y + hr * 0.1);
      ctx.closePath();
      ctx.fill();

      // Pastel pink cropped shearling sleeves + jacket
      drawFittedSleeve(ctx, rig, -1, 0, 0.92, col.primary, col.primaryDark, col.trim);
      drawFittedSleeve(ctx, rig, 1, 0, 0.92, col.primary, col.primaryDark, col.trim);

      const jktGrad = ctx.createLinearGradient(cx - f.shoulderHalf, j.neckBase.y, cx + f.shoulderHalf, j.waistL.y);
      jktGrad.addColorStop(0, col.primaryLight);
      jktGrad.addColorStop(0.5, col.primary);
      jktGrad.addColorStop(1, col.primaryDark);
      [-1, 1].forEach(function (side) {
        ctx.fillStyle = jktGrad;
        ctx.beginPath();
        ctx.moveTo(cx + side * f.neckHalf * 0.95, j.neckBase.y + hr * 0.08);
        ctx.lineTo(cx + side * f.shoulderHalf * 0.85, j.shoulderL.y + hr * 0.08);
        ctx.lineTo(cx + side * (f.waistHalf + pad), j.waistL.y + hr * 0.06);
        ctx.lineTo(cx + side * hr * 0.1, j.waistL.y + hr * 0.06);
        ctx.lineTo(cx + side * hr * 0.12, j.neckBase.y + hr * 0.25);
        ctx.closePath();
        ctx.fill();

        // Fuzzy cream shearling lapel collar
        ctx.fillStyle = col.trim;
        ctx.beginPath();
        ctx.ellipse(cx + side * f.neckHalf * 1.38, j.neckBase.y + hr * 0.3, hr * 0.34, hr * 0.22, side * 0.38, 0, Math.PI * 2);
        ctx.fill();
      });

    // ---------------------------------------------------------
    // 12. CASUAL: ARGYLE MINI DRESS & SHEER BOLERO (Look #3)
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'argyle-mini-bolero') {
      const miniHemY = j.hipL.y + f.thighHalf * 1.48;
      const miniFlare = lowerHipW * 1.16;
      const drGrad = ctx.createLinearGradient(cx - miniFlare, topY, cx + miniFlare, miniHemY);
      drGrad.addColorStop(0, col.primary);
      drGrad.addColorStop(0.5, col.secondary);
      drGrad.addColorStop(1, mixHex(col.secondary, '#10213d', 0.35));

      ctx.fillStyle = drGrad;
      ctx.beginPath();
      ctx.moveTo(cx - f.bustHalf * 0.96, topY + hr * 0.08);
      ctx.lineTo(cx + f.bustHalf * 0.96, topY + hr * 0.08);
      ctx.lineTo(cx + f.waistHalf + pad, j.waistR.y);
      ctx.bezierCurveTo(cx + highHipW, j.highHipR.y, cx + miniFlare, j.hipR.y + hr * 0.2, cx + miniFlare, miniHemY);
      ctx.quadraticCurveTo(cx, miniHemY + hr * 0.18, cx - miniFlare, miniHemY);
      ctx.bezierCurveTo(cx - miniFlare, j.hipL.y + hr * 0.2, cx - highHipW, j.highHipL.y, cx - f.waistHalf - pad, j.waistL.y);
      ctx.closePath();
      ctx.fill();

      // Argyle diamond lattice motif
      ctx.fillStyle = col.accent;
      for (let row = 0; row < 4; row++) {
        const dy = topY + hr * 0.48 + row * hr * 0.62;
        const count = row % 2 === 0 ? 3 : 2;
        for (let ci = 0; ci < count; ci++) {
          const dx = cx + (ci - (count - 1) * 0.5) * hr * 0.68;
          ctx.beginPath();
          ctx.moveTo(dx, dy - hr * 0.26);
          ctx.lineTo(dx + hr * 0.24, dy);
          ctx.lineTo(dx, dy + hr * 0.26);
          ctx.lineTo(dx - hr * 0.24, dy);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Sheer pale blue cardigan sleeves
      drawFittedSleeve(ctx, rig, -1, 0, 0.92, rgba(col.primary, 0.72), col.secondary, col.trim);
      drawFittedSleeve(ctx, rig, 1, 0, 0.92, rgba(col.primary, 0.72), col.secondary, col.trim);

    // ---------------------------------------------------------
    // 13. CASUAL: STRIPED OFF-SHOULDER & STUDDED SHORTS (Look #4)
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'grunge-stripe-shorts') {
      // Diamond fishnet tights across legs before shorts
      ctx.strokeStyle = 'rgba(28, 25, 32, 0.42)';
      ctx.lineWidth = 0.85;
      [-1, 1].forEach(function (side) {
        const hip = side < 0 ? j.hipL : j.hipR;
        const knee = side < 0 ? j.kneeL : j.kneeR;
        for (let k = 0; k < 5; k++) {
          const y0 = hip.y + (knee.y - hip.y) * (k / 5);
          ctx.beginPath();
          ctx.moveTo(knee.x - f.armThickness * 1.1, y0);
          ctx.lineTo(knee.x + f.armThickness * 1.1, y0 + hr * 0.22);
          ctx.moveTo(knee.x + f.armThickness * 1.1, y0);
          ctx.lineTo(knee.x - f.armThickness * 1.1, y0 + hr * 0.22);
          ctx.stroke();
        }
      });

      // Off-shoulder dark striped knit + long striped sleeves
      drawFittedSleeve(ctx, rig, -1, 0.24, 0.96, col.primary, col.secondary, col.accent);
      drawFittedSleeve(ctx, rig, 1, 0.24, 0.96, col.primary, col.secondary, col.accent);

      const knitGrad = ctx.createLinearGradient(cx - f.bustHalf, topY, cx + f.bustHalf, j.waistL.y);
      knitGrad.addColorStop(0, col.primary);
      knitGrad.addColorStop(1, col.secondary);
      ctx.fillStyle = knitGrad;
      ctx.beginPath();
      ctx.moveTo(cx - f.shoulderHalf * 0.96, j.shoulderL.y + hr * 0.16);
      ctx.lineTo(cx + f.shoulderHalf * 0.96, j.shoulderR.y + hr * 0.16);
      ctx.lineTo(cx + f.waistHalf + pad, j.waistR.y + hr * 0.08);
      ctx.lineTo(cx - f.waistHalf - pad, j.waistL.y + hr * 0.08);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = rgba(col.accent, 0.42);
      ctx.lineWidth = Math.max(1.2, hr * 0.045);
      for (let s = 0; s < 4; s++) {
        const sy = topY + hr * 0.18 + s * hr * 0.34;
        ctx.beginPath();
        ctx.moveTo(cx - f.bustHalf * 0.96, sy);
        ctx.lineTo(cx + f.bustHalf * 0.96, sy);
        ctx.stroke();
      }

      // Studded low-rise black denim micro-shorts
      const shBotY = j.hipL.y + f.thighHalf * 0.85;
      ctx.fillStyle = '#151418';
      ctx.beginPath();
      ctx.moveTo(cx - highHipW, j.highHipL.y);
      ctx.lineTo(cx + highHipW, j.highHipR.y);
      ctx.lineTo(cx + lowerHipW * 1.04, shBotY);
      ctx.lineTo(cx + hr * 0.1, shBotY);
      ctx.lineTo(cx, j.hipL.y + f.thighHalf * 0.46);
      ctx.lineTo(cx - hr * 0.1, shBotY);
      ctx.lineTo(cx - lowerHipW * 1.04, shBotY);
      ctx.closePath();
      ctx.fill();

    // ---------------------------------------------------------
    // 14. CASUAL: BLACK HALTER & BUTTERFLY FLARES (Look #5)
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'midnight-butterfly-flares') {
      // Low-rise black flares with silver butterfly hip cutout accent
      const pantBotY = j.ankleL.y + hr * 0.28;
      ctx.fillStyle = '#19171d';
      [-1, 1].forEach(function (side) {
        const knee = side < 0 ? j.kneeL : j.kneeR;
        const ank = side < 0 ? j.ankleL : j.ankleR;
        const outTop = cx + side * highHipW * 1.02;
        const outHip = cx + side * lowerHipW * 1.04;
        ctx.beginPath();
        ctx.moveTo(cx, j.highHipL.y + hr * 0.05);
        ctx.lineTo(outTop, j.highHipL.y + hr * 0.05);
        ctx.quadraticCurveTo(outHip, j.hipL.y + hr * 0.22, knee.x + side * f.armThickness * 1.15, knee.y);
        ctx.lineTo(ank.x + side * f.armThickness * 1.65, pantBotY);
        ctx.lineTo(ank.x - side * f.armThickness * 1.05, pantBotY);
        ctx.lineTo(knee.x - side * f.armThickness * 0.92, knee.y);
        ctx.lineTo(cx, j.hipL.y + f.thighHalf * 0.56);
        ctx.closePath();
        ctx.fill();
      });

      // Silver butterfly hip accent on right hip
      ctx.strokeStyle = '#dbe0ec';
      ctx.lineWidth = Math.max(1.1, hr * 0.036);
      ctx.beginPath();
      ctx.ellipse(cx + highHipW * 0.68, j.highHipR.y + hr * 0.2, hr * 0.12, hr * 0.07, -0.3, 0, Math.PI * 2);
      ctx.ellipse(cx + highHipW * 0.68, j.highHipR.y + hr * 0.29, hr * 0.1, hr * 0.06, 0.3, 0, Math.PI * 2);
      ctx.stroke();

      // Black cowl halter crop top
      ctx.strokeStyle = '#19171d';
      ctx.lineWidth = Math.max(1.6, hr * 0.055);
      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        ctx.moveTo(cx + side * f.bustHalf * 0.58, topY + hr * 0.08);
        ctx.lineTo(cx + side * f.neckHalf * 0.96, j.neck.y + hr * 0.18);
        ctx.stroke();
      });
      const cropBotY = j.bustY + hr * 0.52;
      ctx.fillStyle = '#1c1920';
      ctx.beginPath();
      ctx.moveTo(cx - f.bustHalf * 0.92, topY + hr * 0.08);
      ctx.quadraticCurveTo(cx, topY + hr * 0.36, cx + f.bustHalf * 0.92, topY + hr * 0.08);
      ctx.lineTo(cx + f.waistHalf * 1.0, cropBotY);
      ctx.quadraticCurveTo(cx, cropBotY + hr * 0.14, cx - f.waistHalf * 1.0, cropBotY);
      ctx.closePath();
      ctx.fill();

    // ---------------------------------------------------------
    // 15. CASUAL: COBALT FLORAL SUNDRESS (Look #6)
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'cobalt-floral-sundress') {
      const midiHemY = j.kneeL.y + (j.ankleL.y - j.kneeL.y) * 0.34;
      const midiFlare = lowerHipW * 1.24;
      const fGrad = ctx.createLinearGradient(cx - midiFlare, topY, cx + midiFlare, midiHemY);
      fGrad.addColorStop(0, col.primaryLight);
      fGrad.addColorStop(0.55, col.primary);
      fGrad.addColorStop(1, col.primaryDark);

      ctx.strokeStyle = col.primary;
      ctx.lineWidth = Math.max(1.8, hr * 0.058);
      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        ctx.moveTo(cx + side * f.bustHalf * 0.62, topY + hr * 0.08);
        ctx.lineTo(cx + side * f.shoulderHalf * 0.56, j.neckBase.y + hr * 0.14);
        ctx.stroke();
      });

      ctx.fillStyle = fGrad;
      ctx.beginPath();
      ctx.moveTo(cx - f.bustHalf - pad, topY + hr * 0.08);
      ctx.quadraticCurveTo(cx, topY + hr * 0.24, cx + f.bustHalf + pad, topY + hr * 0.08);
      ctx.lineTo(cx + f.waistHalf + pad, j.waistR.y);
      ctx.bezierCurveTo(cx + highHipW, j.highHipR.y, cx + midiFlare, j.hipR.y + hr * 0.4, cx + midiFlare, midiHemY);
      ctx.quadraticCurveTo(cx, midiHemY + hr * 0.22, cx - midiFlare, midiHemY);
      ctx.bezierCurveTo(cx - midiFlare, j.hipL.y + hr * 0.4, cx - highHipW, j.highHipL.y, cx - f.waistHalf - pad, j.waistL.y);
      ctx.closePath();
      ctx.fill();

      // Vivid cobalt-blue botanical floral clusters
      const blooms = [
        [-0.4, 0.2], [0.42, 0.26], [-0.15, 0.45], [0.22, 0.58],
        [-0.55, 0.72], [0.05, 0.82], [0.58, 0.78], [-0.36, 1.05], [0.34, 1.1],
      ];
      blooms.forEach(function (pt, idx) {
        const bx = cx + pt[0] * hr;
        const by = topY + hr * 0.35 + pt[1] * (midiHemY - topY) * 0.78;
        ctx.fillStyle = idx % 2 === 0 ? col.secondary : col.accent;
        ctx.beginPath();
        ctx.ellipse(bx, by, hr * 0.22, hr * 0.15, idx * 0.5, 0, Math.PI * 2);
        ctx.fill();
      });

    // ---------------------------------------------------------
    // 16. CASUAL: PLAID TIE-CROP & WIDE JEANS (Look #7)
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'plaid-tiecrop-widejeans') {
      drawContouredPants(ctx, rig, gFit, col.secondary, {
        wide: true,
        flare: true,
        cargo: true,
        lowRise: true,
        waistbandHex: col.trim,
      });

      drawFittedSleeve(ctx, rig, -1, 0, 0.28, col.primary, col.trim, col.accent);
      drawFittedSleeve(ctx, rig, 1, 0, 0.28, col.primary, col.trim, col.accent);
      drawContouredTop(ctx, rig, gFit, col.primary, {
        crop: true,
        neck: 'collar',
        pattern: 'striped',
      });
      ctx.strokeStyle = rgba(col.accent, 0.55);
      ctx.lineWidth = Math.max(0.9, hr * 0.028);
      for (let p = -2; p <= 2; p++) {
        ctx.beginPath();
        ctx.moveTo(cx + p * hr * 0.24, j.clavicleY + hr * 0.2);
        ctx.lineTo(cx + p * hr * 0.20, j.bustY + hr * 0.5);
        ctx.stroke();
      }

    // ---------------------------------------------------------
    // 17. CASUAL: UTILITY CHORE JACKET & WIDE JEANS (Look #8 Male)
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'chore-jacket-widejeans') {
      drawContouredPants(ctx, rig, gFit, col.secondary, {
        wide: true,
        flare: true,
        crease: false,
      });

      // Contoured inner tee
      drawContouredTop(ctx, rig, gFit, col.accent, { neck: 'scoop', pattern: 'solid' });

      // Espresso chore jacket sleeves & contoured open-front jacket panels
      drawFittedSleeve(ctx, rig, -1, 0, 0.94, col.primary, '#261812', col.trim);
      drawFittedSleeve(ctx, rig, 1, 0, 0.94, col.primary, '#261812', col.trim);
      const jBot = j.highHipL.y + hr * 0.14;
      [-1, 1].forEach(function (side) {
        ctx.fillStyle = col.primary;
        ctx.beginPath();
        ctx.moveTo(cx + side * f.neckHalf * 0.98, j.neckBase.y + hr * 0.08);
        ctx.lineTo(cx + side * f.shoulderHalf * 0.88, j.shoulderL.y + hr * 0.06);
        ctx.lineTo(cx + side * gFit.bustW * 1.03, j.bustY - hr * 0.04);
        ctx.bezierCurveTo(cx + side * gFit.ribW * 1.04, gFit.ribY, cx + side * gFit.waistW * 1.06, j.waistL.y, cx + side * gFit.highHipW * 1.04, jBot);
        ctx.lineTo(cx + side * hr * 0.16, jBot);
        ctx.lineTo(cx + side * hr * 0.18, j.neckBase.y + hr * 0.24);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = col.trim;
        ctx.lineWidth = Math.max(0.9, hr * 0.028);
        ctx.strokeRect(cx + side * hr * 0.44 - hr * 0.15, j.bustY + hr * 0.12, hr * 0.30, hr * 0.34);
      });

    // ---------------------------------------------------------
    // 18. PAJAMAS: SILK LOUNGE PAJAMAS (Cami + Shorts)
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'silk-robe-pajamas') {
      const pjGrad = ctx.createLinearGradient(cx - skirtHipMax, topY, cx + skirtHipMax, j.hipL.y + f.thighHalf);
      pjGrad.addColorStop(0, col.primaryLight);
      pjGrad.addColorStop(0.55, col.primary);
      pjGrad.addColorStop(1, col.primaryDark);

      ctx.strokeStyle = col.trim;
      ctx.lineWidth = Math.max(1.2, hr * 0.036);
      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        ctx.moveTo(cx + side * f.bustHalf * 0.6, topY + hr * 0.08);
        ctx.lineTo(cx + side * f.shoulderHalf * 0.54, j.neckBase.y + hr * 0.14);
        ctx.stroke();
      });

      // Silk camisole
      ctx.fillStyle = pjGrad;
      ctx.beginPath();
      ctx.moveTo(cx - f.bustHalf - pad, topY + hr * 0.08);
      ctx.quadraticCurveTo(cx, topY + hr * 0.3, cx + f.bustHalf + pad, topY + hr * 0.08);
      ctx.lineTo(cx + f.waistHalf + pad, j.waistR.y + hr * 0.12);
      ctx.quadraticCurveTo(cx, j.waistL.y + hr * 0.24, cx - f.waistHalf - pad, j.waistL.y + hr * 0.12);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = col.trim;
      ctx.lineWidth = Math.max(1.0, hr * 0.032);
      ctx.stroke();

      // Satin piped pajama shorts
      const shortBotY = j.hipL.y + f.thighHalf * 1.15;
      const shortOuter = Math.max(lowerHipW * 1.04, highHipW * 1.03);
      ctx.fillStyle = pjGrad;
      ctx.beginPath();
      ctx.moveTo(cx - f.waistHalf - pad, j.waistL.y + hr * 0.15);
      ctx.lineTo(cx + f.waistHalf + pad, j.waistR.y + hr * 0.15);
      ctx.bezierCurveTo(cx + highHipW * 1.04, j.highHipR.y, cx + shortOuter * 1.08, j.hipR.y, cx + shortOuter * 1.04, shortBotY);
      ctx.lineTo(cx + hr * 0.14, shortBotY);
      ctx.lineTo(cx, j.hipL.y + f.thighHalf * 0.52);
      ctx.lineTo(cx - hr * 0.14, shortBotY);
      ctx.lineTo(cx - shortOuter * 1.04, shortBotY);
      ctx.bezierCurveTo(cx - shortOuter * 1.08, j.hipL.y, cx - highHipW * 1.04, j.highHipL.y, cx - f.waistHalf - pad, j.waistL.y + hr * 0.15);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = col.trim;
      ctx.stroke();

    // ---------------------------------------------------------
    // 11. PAJAMAS: SATIN & LACE CHEMISE NIGHTGOWN
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'lace-nightgown') {
      const hemY = (j.hipL.y + j.kneeL.y) * 0.54;
      const flareX = skirtHipMax * 1.24;
      const nGrad = ctx.createLinearGradient(cx - flareX, topY, cx + flareX, hemY);
      nGrad.addColorStop(0, col.primaryLight);
      nGrad.addColorStop(0.5, col.primary);
      nGrad.addColorStop(1, col.primaryDark);

      ctx.strokeStyle = col.secondary;
      ctx.lineWidth = Math.max(1.1, hr * 0.032);
      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        ctx.moveTo(cx + side * f.bustHalf * 0.6, topY + hr * 0.06);
        ctx.lineTo(cx + side * f.shoulderHalf * 0.54, j.neckBase.y + hr * 0.14);
        ctx.stroke();
      });

      ctx.fillStyle = nGrad;
      ctx.beginPath();
      ctx.moveTo(cx - f.bustHalf - pad, topY + hr * 0.08);
      ctx.quadraticCurveTo(cx, centerDipY + hr * 0.08, cx + f.bustHalf + pad, topY + hr * 0.08);
      ctx.lineTo(cx + f.waistHalf + pad, j.waistR.y);
      ctx.bezierCurveTo(cx + highHipW, j.highHipR.y, cx + flareX, j.hipR.y + hr * 0.3, cx + flareX, hemY);
      ctx.quadraticCurveTo(cx, hemY + hr * 0.24, cx - flareX, hemY);
      ctx.bezierCurveTo(cx - flareX, j.hipL.y + hr * 0.3, cx - highHipW, j.highHipL.y, cx - f.waistHalf - pad, j.waistL.y);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = col.trim;
      ctx.lineWidth = Math.max(1.6, hr * 0.055);
      ctx.beginPath();
      ctx.moveTo(cx - flareX, hemY);
      ctx.quadraticCurveTo(cx, hemY + hr * 0.24, cx + flareX, hemY);
      ctx.stroke();

    // ---------------------------------------------------------
    // 12. PAJAMAS: BELTED SILK MORNING ROBE
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'velvet-morning-robe') {
      const hemY = j.kneeL.y + hr * 0.45;
      const flareX = skirtHipMax * 1.38;
      const rGrad = ctx.createLinearGradient(cx - flareX, j.neckBase.y, cx + flareX, hemY);
      rGrad.addColorStop(0, col.primaryDark);
      rGrad.addColorStop(0.5, col.primary);
      rGrad.addColorStop(1, col.primaryDark);

      drawFittedSleeve(ctx, rig, -1, 0, 0.72, col.primary, col.primaryDark, col.secondary);
      drawFittedSleeve(ctx, rig, 1, 0, 0.72, col.primary, col.primaryDark, col.secondary);

      ctx.fillStyle = rGrad;
      ctx.beginPath();
      ctx.moveTo(cx - f.neckHalf * 1.1, j.neckBase.y + hr * 0.1);
      ctx.bezierCurveTo(cx - f.shoulderHalf * 0.65, j.neckBase.y + hr * 0.22, cx - f.bustHalf * 1.02, j.bustY - hr * 0.15, cx - f.bustHalf - pad, j.bustY);
      ctx.lineTo(cx - f.waistHalf - pad, j.waistL.y);
      ctx.bezierCurveTo(cx - highHipW, j.highHipL.y, cx - flareX, j.hipL.y + hr * 0.4, cx - flareX, hemY);
      ctx.quadraticCurveTo(cx, hemY + hr * 0.28, cx + flareX, hemY);
      ctx.bezierCurveTo(cx + flareX, j.hipR.y + hr * 0.4, cx + highHipW, j.highHipR.y, cx + f.waistHalf + pad, j.waistR.y);
      ctx.lineTo(cx + f.bustHalf + pad, j.bustY);
      ctx.bezierCurveTo(cx + f.bustHalf * 1.02, j.bustY - hr * 0.15, cx + f.shoulderHalf * 0.65, j.neckBase.y + hr * 0.22, cx + f.neckHalf * 1.1, j.neckBase.y + hr * 0.1);
      ctx.lineTo(cx, j.bustY + hr * 0.35);
      ctx.closePath();
      ctx.fill();

      // Satin wrap tie sash at waist
      ctx.fillStyle = col.secondary;
      ctx.fillRect(cx - f.waistHalf - pad, j.waistL.y - hr * 0.1, (f.waistHalf + pad) * 2, hr * 0.22);

    // ---------------------------------------------------------
    // 13. PILATES SHRUG & YOGA SHORTS
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'athleisure-shrug-set') {
      const topFill = col.primary === '#ece7e1' ? '#242329' : col.primary;
      drawContouredShorts(ctx, rig, gFit, topFill, { len: 'short', flare: false });
      drawFittedSleeve(ctx, rig, -1, 0.04, 0.96, rgba(topFill, 0.72), col.primaryDark, col.trim);
      drawFittedSleeve(ctx, rig, 1, 0.04, 0.96, rgba(topFill, 0.72), col.primaryDark, col.trim);
      drawContouredTop(ctx, rig, gFit, topFill, { crop: true, neck: 'halter', sleeveless: true });

    // ---------------------------------------------------------
    // 14. SEAMSTRESS LINEN ATELIER DRESS
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'seamstress-linen-apron') {
      const hemY = j.kneeL.y + hr * 0.9;
      drawFittedSleeve(ctx, rig, -1, 0, 0.44, col.trim, col.primaryDark, col.secondary, { puff: true });
      drawFittedSleeve(ctx, rig, 1, 0, 0.44, col.trim, col.primaryDark, col.secondary, { puff: true });
      drawContouredSkirt(ctx, rig, gFit, '#5e7a96', { len: 'midi', flare: true });
      drawContouredTop(ctx, rig, gFit, '#5e7a96', { neck: 'sweetheart' });
      // Tied Artisan Linen Apron overlay hugging waist & ribcage
      ctx.fillStyle = col.trim;
      ctx.beginPath();
      ctx.moveTo(cx - gFit.waistW * 0.68, topY + hr * 0.2);
      ctx.lineTo(cx + gFit.waistW * 0.68, topY + hr * 0.2);
      ctx.lineTo(cx + gFit.waistW * 0.85, j.waistR.y);
      ctx.lineTo(cx + gFit.lowerHipW * 1.12, hemY - hr * 0.16);
      ctx.quadraticCurveTo(cx, hemY, cx - gFit.lowerHipW * 1.12, hemY - hr * 0.16);
      ctx.lineTo(cx - gFit.waistW * 0.85, j.waistL.y);
      ctx.closePath();
      ctx.fill();

    // ---------------------------------------------------------
    // 15. CHANTILLY LACE BRIDAL GOWN
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'bridal-lace-gown') {
      const skirtBotY = rig.baseY - hr * 0.08;
      const skirtFlareX = Math.max(skirtHipMax * 2.0, f.shoulderHalf * 1.6);
      const bGrad = ctx.createLinearGradient(cx - skirtFlareX, j.waistL.y, cx + skirtFlareX, skirtBotY);
      bGrad.addColorStop(0, '#ebe3d8');
      bGrad.addColorStop(0.5, '#fffdf9');
      bGrad.addColorStop(1, '#e8dfd4');
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.moveTo(cx - f.waistHalf - pad, j.waistL.y);
      ctx.bezierCurveTo(cx - skirtHipMax * 1.45, j.highHipL.y, cx - skirtFlareX, j.kneeL.y, cx - skirtFlareX, skirtBotY);
      ctx.quadraticCurveTo(cx, skirtBotY + hr * 0.45, cx + skirtFlareX, skirtBotY);
      ctx.bezierCurveTo(cx + skirtFlareX, j.kneeR.y, cx + skirtHipMax * 1.45, j.highHipR.y, cx + f.waistHalf + pad, j.waistR.y);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fffcf8';
      traceFittedBodice(ctx, rig, topY, centerDipY, pad);
      ctx.fill();
      ctx.strokeStyle = col.secondary;
      ctx.lineWidth = Math.max(1.4, hr * 0.05);
      ctx.stroke();

    // ---------------------------------------------------------
    // 16. BAROQUE GOLD-TRIMMED COURT COAT
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'royal-court-baroque') {
      drawContouredPants(ctx, rig, gFit, col.trim, { skinny: true });
      drawFittedSleeve(ctx, rig, -1, 0, 0.94, col.primary, col.primaryDark, col.secondary);
      drawFittedSleeve(ctx, rig, 1, 0, 0.94, col.primary, col.primaryDark, col.secondary);
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'collar', belowWaist: true });
      ctx.fillStyle = col.trim;
      ctx.beginPath();
      ctx.moveTo(cx - f.neckHalf * 0.65, j.neckBase.y + hr * 0.16);
      ctx.lineTo(cx + f.neckHalf * 0.65, j.neckBase.y + hr * 0.16);
      ctx.lineTo(cx + gFit.waistW * 0.34, j.waistL.y);
      ctx.lineTo(cx - gFit.waistW * 0.34, j.waistL.y);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = col.secondary;
      for (let bi = 0; bi < 4; bi++) {
        ctx.beginPath();
        ctx.arc(cx, j.bustY + bi * hr * 0.38, hr * 0.072, 0, Math.PI * 2);
        ctx.fill();
      }

    // ---------------------------------------------------------
    // 17. TAILORED RIBBED BUTTON SHIRT & JEANS
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'ribbed-button-shirt') {
      drawContouredPants(ctx, rig, gFit, col.secondary, { crease: true });
      drawFittedSleeve(ctx, rig, -1, 0, 0.94, col.primary, col.primaryDark, col.trim);
      drawFittedSleeve(ctx, rig, 1, 0, 0.94, col.primary, col.primaryDark, col.trim);
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'collar', pattern: 'ribbed' });
      ctx.strokeStyle = rgba(col.primaryDark, 0.32);
      ctx.lineWidth = Math.max(0.8, hr * 0.024);
      ctx.beginPath();
      ctx.moveTo(cx, j.bustY - hr * 0.04);
      ctx.lineTo(cx, j.waistL.y + hr * 0.14);
      ctx.stroke();
      for (let bi = 0; bi < 4; bi++) {
        ctx.fillStyle = '#fffdf8';
        ctx.beginPath();
        ctx.arc(cx, j.bustY + hr * (0.08 + bi * 0.28), Math.max(1.4, hr * 0.048), 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(170, 155, 140, 0.65)';
        ctx.stroke();
      }

    // ---------------------------------------------------------
    // 18. PASTEL TEE & DAISY CUFFED DENIM
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'daisy-denim-kid') {
      drawContouredPants(ctx, rig, gFit, col.secondary, { wide: true, cuffed: true, cuffHex: '#eef4fb' });
      const pantBotY = j.ankleL.y + hr * 0.14;
      [[-0.45, 0.35], [0.48, 0.55], [-0.42, 0.72]].forEach(function (pt) {
        const dx = cx + pt[0] * hr * 1.1;
        const dy = j.hipL.y + pt[1] * (pantBotY - j.hipL.y);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(dx, dy, hr * 0.10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f2cc54';
        ctx.beginPath();
        ctx.arc(dx, dy, hr * 0.046, 0, Math.PI * 2);
        ctx.fill();
      });
      drawFittedSleeve(ctx, rig, -1, 0, 0.3, col.primary, col.primaryDark, col.trim);
      drawFittedSleeve(ctx, rig, 1, 0, 0.3, col.primary, col.primaryDark, col.trim);
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'scoop' });

    // ---------------------------------------------------------
    // 19. BUNNY SLEEP TEE & LOUNGE SHORTS
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'bunny-pajama-socks') {
      drawContouredShorts(ctx, rig, gFit, col.secondary, { len: 'short', flare: true });
      drawFittedSleeve(ctx, rig, -1, 0, 0.34, col.primary, col.primaryDark, col.trim);
      drawFittedSleeve(ctx, rig, 1, 0, 0.34, col.primary, col.primaryDark, col.trim);
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'scoop', belowWaist: true });
      ctx.fillStyle = '#fff9fc';
      ctx.beginPath();
      ctx.ellipse(cx - hr * 0.09, j.bustY - hr * 0.06, hr * 0.06, hr * 0.18, -0.15, 0, Math.PI * 2);
      ctx.ellipse(cx + hr * 0.09, j.bustY - hr * 0.06, hr * 0.06, hr * 0.18, 0.15, 0, Math.PI * 2);
      ctx.arc(cx, j.bustY + hr * 0.12, hr * 0.18, 0, Math.PI * 2);
      ctx.fill();

    // ---------------------------------------------------------
    // 20. KID BEAR KITCHEN APRON SET
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'kid-chef-apron') {
      drawContouredShorts(ctx, rig, gFit, col.secondary, { len: 'short', flare: true });
      drawFittedSleeve(ctx, rig, -1, 0, 0.3, col.primary, col.primaryDark, col.trim);
      drawFittedSleeve(ctx, rig, 1, 0, 0.3, col.primary, col.primaryDark, col.trim);
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'scoop' });
      const sBotY = j.hipL.y + f.thighHalf * 1.12;
      ctx.fillStyle = col.trim;
      ctx.beginPath();
      ctx.moveTo(cx - gFit.waistW * 0.68, topY + hr * 0.16);
      ctx.lineTo(cx + gFit.waistW * 0.68, topY + hr * 0.16);
      ctx.lineTo(cx + gFit.waistW * 0.92, j.waistR.y + hr * 0.12);
      ctx.lineTo(cx + gFit.lowerHipW * 0.86, sBotY - hr * 0.12);
      ctx.lineTo(cx - gFit.lowerHipW * 0.86, sBotY - hr * 0.12);
      ctx.lineTo(cx - gFit.waistW * 0.92, j.waistL.y + hr * 0.12);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#c88d65';
      ctx.beginPath();
      ctx.arc(cx - hr * 0.12, j.waistL.y + hr * 0.36, hr * 0.07, 0, Math.PI * 2);
      ctx.arc(cx + hr * 0.12, j.waistL.y + hr * 0.36, hr * 0.07, 0, Math.PI * 2);
      ctx.arc(cx, j.waistL.y + hr * 0.48, hr * 0.16, 0, Math.PI * 2);
      ctx.fill();

    // ---------------------------------------------------------
    // 21. ALPHA CC: SATIN SLIP & CROPPED MOTO JACKET
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'slip-moto-jacket') {
      drawContouredSkirt(ctx, rig, gFit, col.trim, { len: 'midi', flare: false, slit: true, gloss: true });
      drawContouredTop(ctx, rig, gFit, col.trim, { neck: 'scoop', sleeveless: true });
      drawFittedSleeve(ctx, rig, -1, 0, 0.94, col.primary, col.primaryDark, '#d0d7e3');
      drawFittedSleeve(ctx, rig, 1, 0, 0.94, col.primary, col.primaryDark, '#d0d7e3');
      drawContouredTop(ctx, rig, gFit, col.primary, { crop: true, neck: 'collar', pattern: 'leather', zipper: true });

    // ---------------------------------------------------------
    // 22. ALPHA CC: COQUETTE RUFFLE CORSET MINI
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'coquette-corset-mini') {
      drawContouredSkirt(ctx, rig, gFit, col.primary, { len: 'short', flare: true, ruffle: true });
      drawFittedSleeve(ctx, rig, -1, 0, 0.18, col.primaryLight, col.primaryDark, col.trim, { puff: true });
      drawFittedSleeve(ctx, rig, 1, 0, 0.18, col.primaryLight, col.primaryDark, col.trim, { puff: true });
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'sweetheart', sleeveless: false });
      ctx.fillStyle = col.trim;
      ctx.beginPath();
      ctx.arc(cx, j.bustY + hr * 0.14, hr * 0.09, 0, Math.PI * 2);
      ctx.fill();

    // ---------------------------------------------------------
    // 23. ALPHA CC: CROPPED HOODIE & CYCLE SHORTS
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'oversized-hoodie-biker') {
      drawContouredShorts(ctx, rig, gFit, col.secondary, { len: 'short', flare: false });
      drawFittedSleeve(ctx, rig, -1, 0, 0.94, col.primary, col.primaryDark, col.trim);
      drawFittedSleeve(ctx, rig, 1, 0, 0.94, col.primary, col.primaryDark, col.trim);
      drawContouredTop(ctx, rig, gFit, col.primary, { crop: true, neck: 'hoodie', zipper: true });

    // ---------------------------------------------------------
    // 24. ALPHA CC: CASHMERE TURTLENECK & LEATHER SLIT MIDI
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'turtleneck-leather-midi') {
      drawContouredSkirt(ctx, rig, gFit, col.secondary, { len: 'midi', flare: false, slit: true, gloss: true });
      drawFittedSleeve(ctx, rig, -1, 0, 0.94, col.primary, col.primaryDark, null);
      drawFittedSleeve(ctx, rig, 1, 0, 0.94, col.primary, col.primaryDark, null);
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'turtleneck', pattern: 'ribbed' });

    // ---------------------------------------------------------
    // 25. ALPHA CC: DOUBLE-BREASTED COUTURE SUIT
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'tailored-double-suit') {
      drawContouredPants(ctx, rig, gFit, col.primary, { crease: true });
      drawContouredTop(ctx, rig, gFit, col.trim, { neck: 'scoop' });
      drawFittedSleeve(ctx, rig, -1, 0, 0.95, col.primary, col.primaryDark, col.secondary);
      drawFittedSleeve(ctx, rig, 1, 0, 0.95, col.primary, col.primaryDark, col.secondary);
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'collar', belowWaist: true });
      ctx.fillStyle = col.secondary;
      [-1, 1].forEach(function (side) {
        [0, 1].forEach(function (r) {
          ctx.beginPath();
          ctx.arc(cx + side * gFit.waistW * 0.28, j.bustY + hr * (0.48 + r * 0.36), hr * 0.065, 0, Math.PI * 2);
          ctx.fill();
        });
      });

    // ---------------------------------------------------------
    // 26. ALPHA CC: CARDIGAN & PLEATED TENNIS MINI
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'preppy-cardigan-tennis') {
      drawContouredSkirt(ctx, rig, gFit, col.secondary, { len: 'short', flare: true, pleat: true });
      drawContouredTop(ctx, rig, gFit, col.trim, { neck: 'collar' });
      drawFittedSleeve(ctx, rig, -1, 0, 0.92, col.primary, col.primaryDark, col.accent);
      drawFittedSleeve(ctx, rig, 1, 0, 0.92, col.primary, col.primaryDark, col.accent);
      [-1, 1].forEach(function (side) {
        ctx.fillStyle = col.primary;
        ctx.beginPath();
        ctx.moveTo(cx + side * f.neckHalf * 1.0, j.neckBase.y + hr * 0.08);
        ctx.lineTo(cx + side * f.shoulderHalf * 0.78, j.shoulderL.y + hr * 0.05);
        ctx.lineTo(cx + side * gFit.bustW, j.bustY);
        ctx.lineTo(cx + side * gFit.waistW, j.waistL.y + hr * 0.14);
        ctx.lineTo(cx + side * hr * 0.14, j.waistL.y + hr * 0.14);
        ctx.closePath();
        ctx.fill();
      });

    // ---------------------------------------------------------
    // 27. ALPHA CC: CROPPED PUFFER & PARACHUTE CARGOS
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'parachute-cargo-puffer') {
      drawContouredPants(ctx, rig, gFit, col.secondary, { wide: true, flare: true, cargo: true });
      drawContouredTop(ctx, rig, gFit, col.trim, { crop: true, neck: 'scoop' });
      drawFittedSleeve(ctx, rig, -1, 0, 0.94, col.primary, '#111115', col.accent);
      drawFittedSleeve(ctx, rig, 1, 0, 0.94, col.primary, '#111115', col.accent);
      drawContouredTop(ctx, rig, gFit, col.primary, { crop: true, neck: 'turtleneck', pattern: 'quilted', zipper: true });

    // ---------------------------------------------------------
    // 28. ALPHA CC: ATELIER DRAPED THIGH-SLIT GOWN
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'satin-drape-slit-gown') {
      drawContouredSkirt(ctx, rig, gFit, col.primary, { len: 'maxi', flare: false, slit: true, gloss: true });
      drawFittedSleeve(ctx, rig, -1, 0, 0.94, col.primary, col.primaryDark, col.secondary);
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'sweetheart' });
      ctx.fillStyle = col.secondary;
      ctx.fillRect(cx - gFit.waistW, j.waistL.y - hr * 0.08, gFit.waistW * 2, hr * 0.18);

    // ---------------------------------------------------------
    // 29. MOCHA DRAPED OFF-SHOULDER TUNIC & GOLD BROOCH
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'mocha-tunic-slouch-boots') {
      // Balloon sleeves gathered into fitted cuffs
      drawFittedSleeve(ctx, rig, -1, 0, 0.95, col.primary, col.primaryDark, null, { bell: true, cuffTrimHex: col.primaryDark });
      drawFittedSleeve(ctx, rig, 1, 0, 0.95, col.primary, col.primaryDark, null, { bell: true, cuffTrimHex: col.primaryDark });
      // Draped tunic skirt down over upper thighs
      drawContouredSkirt(ctx, rig, gFit, col.primary, { len: 'short', flare: false });
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'offshoulder', belowWaist: true });
      // Foldover off-shoulder collar band
      ctx.fillStyle = mixHex(col.primary, '#ffffff', 0.1);
      ctx.strokeStyle = col.primaryDark;
      ctx.lineWidth = Math.max(0.9, hr * 0.025);
      ctx.beginPath();
      ctx.moveTo(cx - f.shoulderHalf * 0.88, j.deltoidL.y - hr * 0.04);
      ctx.quadraticCurveTo(cx, j.clavicleY + hr * 0.36, cx + f.shoulderHalf * 0.88, j.deltoidR.y - hr * 0.04);
      ctx.lineTo(cx + f.shoulderHalf * 0.84, j.deltoidR.y + hr * 0.18);
      ctx.quadraticCurveTo(cx, j.clavicleY + hr * 0.56, cx - f.shoulderHalf * 0.84, j.deltoidL.y + hr * 0.18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Diagonal waist ruche lines & left-hip dangling tie tail + spiral gold brooch
      ctx.strokeStyle = rgba(col.primaryDark, 0.42);
      ctx.lineWidth = Math.max(0.8, hr * 0.022);
      for (let i = 0; i < 4; i++) {
        const sy = j.waistL.y - hr * 0.05 + i * hr * 0.14;
        ctx.beginPath();
        ctx.moveTo(cx - gFit.waistW * 0.88, sy + hr * 0.12);
        ctx.quadraticCurveTo(cx, sy + hr * 0.02, cx + gFit.highHipW * 0.78, sy - hr * 0.04);
        ctx.stroke();
      }
      ctx.fillStyle = mixHex(col.primary, '#1c1510', 0.14);
      ctx.beginPath();
      ctx.moveTo(cx + gFit.highHipW * 0.62, j.highHipR.y);
      ctx.lineTo(cx + gFit.highHipW * 0.92, j.hipR.y + f.thighHalf * 1.6);
      ctx.lineTo(cx + gFit.highHipW * 0.48, j.hipR.y + f.thighHalf * 1.45);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = col.secondary;
      ctx.beginPath();
      ctx.arc(cx + gFit.highHipW * 0.72, j.highHipR.y + hr * 0.02, hr * 0.11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#6c5118';
      ctx.stroke();

    // ---------------------------------------------------------
    // 30. STRIPED PLUNGE SHIRT & CHARCOAL CARGO MINI
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'striped-shirt-cargo-mini') {
      drawContouredSkirt(ctx, rig, gFit, col.secondary, { len: 'short', flare: false });
      // Cargo pocket flaps & hanging denim strap
      const pX = cx + gFit.lowerHipW * 0.48;
      const pY = j.hipR.y + hr * 0.1;
      ctx.fillStyle = mixHex(col.secondary, '#0e1118', 0.2);
      ctx.fillRect(pX, pY, hr * 0.28, hr * 0.36);
      ctx.strokeStyle = col.secondaryDark;
      ctx.strokeRect(pX, pY, hr * 0.28, hr * 0.36);
      ctx.fillStyle = col.secondary;
      ctx.fillRect(cx + gFit.lowerHipW * 0.36, j.hipR.y + f.thighHalf * 0.85, hr * 0.08, hr * 1.35);
      // Striped plunge shirt & 3/4 cuffed sleeves
      drawFittedSleeve(ctx, rig, -1, 0, 0.72, col.primary, col.accent, col.trim);
      drawFittedSleeve(ctx, rig, 1, 0, 0.72, col.primary, col.accent, col.trim);
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'collar', belowWaist: false });
      ctx.strokeStyle = rgba(col.accent, 0.78);
      ctx.lineWidth = Math.max(1.2, hr * 0.036);
      for (let s = -4; s <= 4; s++) {
        ctx.beginPath();
        ctx.moveTo(cx + s * gFit.bustW * 0.19, j.clavicleY + hr * 0.24);
        ctx.lineTo(cx + s * gFit.waistW * 0.18, j.waistL.y + hr * 0.12);
        ctx.stroke();
      }
      // Dark sunglasses tucked into V neckline
      ctx.fillStyle = '#15151a';
      ctx.beginPath();
      ctx.ellipse(cx + hr * 0.03, j.bustY + hr * 0.18, hr * 0.1, hr * 0.16, 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + hr * 0.06, j.bustY + hr * 0.44, hr * 0.1, hr * 0.16, 0.28, 0, Math.PI * 2);
      ctx.fill();

    // ---------------------------------------------------------
    // 31. ROSE TOILE RUFFLE MERMAID GOWN
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'rose-toile-ruffle-gown') {
      drawContouredSkirt(ctx, rig, gFit, col.primary, { len: 'maxi', flare: true, ruffle: true, tiered: true });
      // Toile rose motifs & diagonal cascading hot-pink ruffles
      ctx.fillStyle = rgba(col.secondary, 0.48);
      for (let r = 0; r < 6; r++) {
        const ry = j.highHipL.y + r * hr * 0.72;
        const rx = cx + (r % 2 === 0 ? -1 : 1) * gFit.lowerHipW * 0.42;
        ctx.beginPath();
        ctx.arc(rx, ry, hr * 0.14, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = col.secondary;
      ctx.lineWidth = Math.max(1.5, hr * 0.055);
      for (let k = 0; k < 4; k++) {
        const y0 = j.highHipL.y + k * hr * 0.86;
        ctx.beginPath();
        ctx.moveTo(cx - gFit.lowerHipW * 0.92, y0);
        ctx.quadraticCurveTo(cx, y0 + hr * 0.24, cx + gFit.lowerHipW * 1.05, y0 + hr * 0.42);
        ctx.stroke();
      }
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'sweetheart' });
      // Sweetheart neckline rose trim
      ctx.strokeStyle = col.secondary;
      ctx.lineWidth = Math.max(1.1, hr * 0.032);
      ctx.beginPath();
      ctx.moveTo(cx - gFit.bustW, j.bustY - hr * 0.22);
      ctx.quadraticCurveTo(cx - gFit.bustW * 0.44, j.bustY - hr * 0.34, cx, j.bustY + hr * 0.14);
      ctx.quadraticCurveTo(cx + gFit.bustW * 0.44, j.bustY - hr * 0.34, cx + gFit.bustW, j.bustY - hr * 0.22);
      ctx.stroke();

    // ---------------------------------------------------------
    // 32. BUTTER YELLOW LEOPARD & HIBISCUS TWO-PIECE SET
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'butter-leopard-hibiscus-set') {
      drawContouredSkirt(ctx, rig, gFit, col.primary, { len: 'maxi', flare: false });
      // Leopard + hibiscus border at hip yoke & lower hem
      ctx.fillStyle = rgba(col.accent, 0.45);
      for (let sx = -3; sx <= 3; sx++) {
        ctx.beginPath();
        ctx.arc(cx + sx * hr * 0.22, j.highHipL.y + hr * 0.18, hr * 0.06, 0, Math.PI * 2);
        ctx.arc(cx + sx * hr * 0.24, rig.baseY - hr * 0.46, hr * 0.06, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = col.secondary;
      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        ctx.arc(cx + side * gFit.lowerHipW * 0.65, rig.baseY - hr * 0.42, hr * 0.12, 0, Math.PI * 2);
        ctx.fill();
      });
      // Twisted center-knot strapless crop top
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'sweetheart', crop: true });
      ctx.fillStyle = mixHex(col.primary, '#ffffff', 0.18);
      ctx.strokeStyle = col.accent;
      ctx.lineWidth = Math.max(0.8, hr * 0.02);
      ctx.beginPath();
      ctx.ellipse(cx, j.bustY + hr * 0.08, hr * 0.12, hr * 0.09, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

    // ---------------------------------------------------------
    // 33. MARIGOLD SATIN HANDKERCHIEF HALTER & CROSS FLARE JEANS
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'marigold-satin-cross-flares') {
      drawContouredPants(ctx, rig, gFit, col.secondary, { flare: true, lowRise: true });
      // White gothic cross accents near pockets
      ctx.strokeStyle = rgba(col.trim, 0.72);
      ctx.lineWidth = Math.max(1.0, hr * 0.03);
      [-1, 1].forEach(function (side) {
        const px = cx + side * gFit.lowerHipW * 0.56;
        const py = j.hipL.y + hr * 0.12;
        ctx.beginPath();
        ctx.moveTo(px, py - hr * 0.12);
        ctx.lineTo(px, py + hr * 0.14);
        ctx.moveTo(px - hr * 0.09, py - hr * 0.02);
        ctx.lineTo(px + hr * 0.09, py - hr * 0.02);
        ctx.stroke();
      });
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'halter', crop: false });
      // Split-front pointed handkerchief tunic panels
      [-1, 1].forEach(function (side) {
        ctx.fillStyle = col.primary;
        ctx.beginPath();
        ctx.moveTo(cx + side * hr * 0.03, j.bustY + hr * 0.42);
        ctx.lineTo(cx + side * gFit.waistW * 0.94, j.waistL.y + hr * 0.12);
        ctx.lineTo(cx + side * gFit.highHipW * 0.96, j.hipL.y + f.thighHalf * 0.92);
        ctx.lineTo(cx + side * hr * 0.16, j.waistL.y + hr * 0.36);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = col.primaryDark;
        ctx.stroke();
      });

    // ---------------------------------------------------------
    // 34. LEOPARD MAXI DRESS & KNOTTED PINK LACE SARONG
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'leopard-pink-lace-maxi') {
      drawContouredSkirt(ctx, rig, gFit, col.primary, { len: 'maxi', flare: false });
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'scoop', sleeveless: true });
      // Dark espresso leopard rosettes
      ctx.fillStyle = rgba(col.accent, 0.72);
      for (let i = 0; i < 16; i++) {
        const lx = cx + Math.sin(i * 2.1) * gFit.lowerHipW * 0.68;
        const ly = j.bustY + hr * 0.24 + (i / 15) * (rig.baseY - j.bustY - hr * 0.7);
        ctx.beginPath();
        ctx.arc(lx, ly, hr * 0.055, 0, Math.PI * 2);
        ctx.fill();
      }
      // Sheer pastel pink lace sarong sash knotted at left hip
      ctx.fillStyle = rgba(col.secondary, 0.78);
      ctx.beginPath();
      ctx.moveTo(cx - gFit.highHipW * 1.04, j.highHipL.y);
      ctx.quadraticCurveTo(cx, j.hipL.y + hr * 0.22, cx + gFit.highHipW * 1.04, j.highHipR.y + hr * 0.08);
      ctx.lineTo(cx + gFit.lowerHipW * 1.06, j.hipR.y + f.thighHalf * 0.9);
      ctx.quadraticCurveTo(cx, j.hipL.y + f.thighHalf * 1.32, cx - gFit.lowerHipW * 1.04, j.hipL.y + f.thighHalf * 0.45);
      ctx.closePath();
      ctx.fill();
      // Knotted side lace tail
      ctx.beginPath();
      ctx.moveTo(cx + gFit.lowerHipW * 0.85, j.hipR.y + hr * 0.14);
      ctx.lineTo(cx + gFit.lowerHipW * 1.18, j.kneeR.y + hr * 0.22);
      ctx.lineTo(cx + gFit.lowerHipW * 0.62, j.kneeR.y + hr * 0.1);
      ctx.closePath();
      ctx.fill();

    // ---------------------------------------------------------
    // 35. RED GINGHAM PEPLUM HALTER & LIGHT FLARE JEANS
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'red-gingham-peplum-flares') {
      drawContouredPants(ctx, rig, gFit, col.secondary, { flare: true });
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'halter', crop: false });
      // Flared gingham peplum ruffle skirt over waist
      ctx.fillStyle = col.primary;
      ctx.beginPath();
      ctx.moveTo(cx - gFit.waistW * 0.96, j.waistL.y + hr * 0.05);
      ctx.lineTo(cx + gFit.waistW * 0.96, j.waistR.y + hr * 0.05);
      ctx.lineTo(cx + gFit.lowerHipW * 1.08, j.hipR.y + hr * 0.16);
      ctx.quadraticCurveTo(cx, j.hipL.y + hr * 0.28, cx - gFit.lowerHipW * 1.08, j.hipL.y + hr * 0.16);
      ctx.closePath();
      ctx.fill();
      // Crisp white gingham check lines
      ctx.strokeStyle = rgba('#ffffff', 0.56);
      ctx.lineWidth = Math.max(0.8, hr * 0.024);
      for (let gx = -3; gx <= 3; gx++) {
        ctx.beginPath();
        ctx.moveTo(cx + gx * gFit.waistW * 0.24, j.bustY - hr * 0.12);
        ctx.lineTo(cx + gx * gFit.lowerHipW * 0.26, j.hipL.y + hr * 0.16);
        ctx.stroke();
      }
      // Large gingham center waist bow
      ctx.fillStyle = col.primary;
      ctx.strokeStyle = col.primaryDark;
      [-1, 1].forEach(function (side) {
        ctx.beginPath();
        ctx.moveTo(cx, j.waistL.y + hr * 0.06);
        ctx.lineTo(cx + side * hr * 0.3, j.waistL.y - hr * 0.08);
        ctx.lineTo(cx + side * hr * 0.28, j.waistL.y + hr * 0.22);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

    // ---------------------------------------------------------
    // 36. SUNSET HIBISCUS O-RING TUNIC & DENIM MICRO MINI
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'sunset-hibiscus-oring-skirt') {
      drawContouredSkirt(ctx, rig, gFit, col.secondary, { len: 'short', flare: false });
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'halter', crop: true });
      // Split-front flowing tropical panels
      [-1, 1].forEach(function (side) {
        ctx.fillStyle = col.primary;
        ctx.beginPath();
        ctx.moveTo(cx + side * hr * 0.05, j.bustY + hr * 0.34);
        ctx.lineTo(cx + side * gFit.waistW * 0.94, j.waistL.y + hr * 0.1);
        ctx.lineTo(cx + side * gFit.lowerHipW * 1.04, j.hipL.y + f.thighHalf * 1.25);
        ctx.lineTo(cx + side * hr * 0.26, j.waistL.y + hr * 0.45);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = rgba(col.accent, 0.72);
        ctx.beginPath();
        ctx.arc(cx + side * gFit.bustW * 0.48, j.bustY + hr * 0.12, hr * 0.1, 0, Math.PI * 2);
        ctx.fill();
      });
      // Center underbust gold O-ring
      ctx.strokeStyle = '#e4c15a';
      ctx.lineWidth = Math.max(1.5, hr * 0.05);
      ctx.beginPath();
      ctx.arc(cx, j.bustY + hr * 0.22, hr * 0.1, 0, Math.PI * 2);
      ctx.stroke();

    // ---------------------------------------------------------
    // 37. CHAMPAGNE COWL HALTER & FUR-CUFF DENIM SHORTS
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'champagne-cowl-fur-shorts') {
      drawContouredShorts(ctx, rig, gFit, col.secondary, { len: 'micro', lowRise: true });
      // Fluffy tan faux-fur leg cuff rings on shorts hem
      const furY = j.hipL.y + f.thighHalf * 0.85;
      [-1, 1].forEach(function (side) {
        ctx.fillStyle = col.accent;
        ctx.strokeStyle = '#8b6f4e';
        ctx.lineWidth = Math.max(0.8, hr * 0.022);
        ctx.beginPath();
        ctx.ellipse(cx + side * gFit.lowerHipW * 0.52, furY, gFit.lowerHipW * 0.46, hr * 0.15, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
      // Metallic champagne draped cowl halter
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'halter', belowWaist: false });
      ctx.strokeStyle = rgba('#fffaf0', 0.6);
      ctx.lineWidth = Math.max(1.0, hr * 0.028);
      for (let d = 0; d < 3; d++) {
        const dy = j.bustY - hr * 0.08 + d * hr * 0.14;
        ctx.beginPath();
        ctx.moveTo(cx - gFit.bustW * 0.55, dy);
        ctx.quadraticCurveTo(cx, dy + hr * 0.18, cx + gFit.bustW * 0.55, dy);
        ctx.stroke();
      }

    // ---------------------------------------------------------
    // 38. CHOCOLATE BEADED HONOLULU CHIFFON MERMAID GOWN
    // ---------------------------------------------------------
    } else if (cfg.outfitId === 'chocolate-beaded-honolulu-gown') {
      drawContouredSkirt(ctx, rig, gFit, col.primary, { len: 'maxi', flare: true, gloss: true });
      drawContouredTop(ctx, rig, gFit, col.primary, { neck: 'halter', belowWaist: false });
      // Twisted bust keyhole & tonal bronze beaded vine motifs
      ctx.fillStyle = col.trim;
      ctx.beginPath();
      ctx.ellipse(cx, j.bustY + hr * 0.06, hr * 0.09, hr * 0.07, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = rgba(col.secondary, 0.72);
      ctx.lineWidth = Math.max(1.0, hr * 0.026);
      for (let b = 0; b < 6; b++) {
        const by = j.waistL.y + b * hr * 0.48;
        ctx.beginPath();
        ctx.arc(cx + (b % 2 === 0 ? -1 : 1) * gFit.lowerHipW * 0.38, by, hr * 0.07, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  function syncActiveSlotToTop(w) {
    const cat = w.activeCategory || 'everyday';
    const slot = (w.slots && w.slots[cat]) || {};
    w.mode = slot.mode || 'fullbody';
    w.outfitId = slot.outfitId || 'versailles-ivory-gown';
    w.themeId = slot.themeId || 'signature';
    w.topId = slot.topId || TOP_ITEMS[0].id;
    w.bottomId = slot.bottomId || BOTTOM_ITEMS[0].id;
    w.topColor = slot.topColor || '#efe9e0';
    w.bottomColor = slot.bottomColor || '#2b3f63';
  }

  function switchCategory(wardrobe, categoryId) {
    const w = clampWardrobe(wardrobe);
    const target = findById(OUTFIT_CATEGORIES, categoryId, 0);
    w.activeCategory = target.id;
    syncActiveSlotToTop(w);
    return w;
  }

  function renderSelector(container, draft, onChange) {
    draft.wardrobe = clampWardrobe(draft.wardrobe);
    const w = draft.wardrobe;
    const curSlot = w.slots[w.activeCategory];

    function updateSlot(patch) {
      Object.assign(curSlot, patch);
      syncActiveSlotToTop(w);
      onChange();
    }

    function addSectionLabel(text) {
      const el = document.createElement('span');
      el.className = 'crown-label';
      el.textContent = text;
      container.appendChild(el);
    }

    // 1. Sims 4 Outfit Context Slots (Everyday / Formal / Athletic / Sleep / Party / Swim)
    addSectionLabel('Outfit Slot (Context Attire)');
    const slotRow = document.createElement('div');
    slotRow.className = 'cas-swatch-grid';
    OUTFIT_CATEGORIES.forEach(function (cat) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cas-swatch' + (cat.id === w.activeCategory ? ' active' : '');
      btn.textContent = cat.label;
      btn.addEventListener('click', function () {
        draft.wardrobe = switchCategory(w, cat.id);
        onChange();
      });
      slotRow.appendChild(btn);
    });
    container.appendChild(slotRow);

    // 2. Full Outfits vs Mix & Match Separates toggle
    addSectionLabel('Styling Mode');
    const modeRow = document.createElement('div');
    modeRow.className = 'cas-swatch-grid';
    [
      { id: 'fullbody', label: 'Full Outfits (' + OUTFITS.length + ')' },
      { id: 'separates', label: 'Mix & Match (Tops + Bottoms)' },
    ].forEach(function (m) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cas-swatch' + (m.id === w.mode ? ' active' : '');
      btn.textContent = m.label;
      btn.addEventListener('click', function () {
        updateSlot({ mode: m.id });
      });
      modeRow.appendChild(btn);
    });
    container.appendChild(modeRow);

    if (w.mode === 'separates') {
      addSectionLabel('Tops (' + TOP_ITEMS.length + ')');
      const topGrid = document.createElement('div');
      topGrid.className = 'cas-grid';
      TOP_ITEMS.forEach(function (item) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cas-choice' + (item.id === w.topId ? ' active' : '');
        btn.innerHTML = '<span>' + item.label + '</span><span class="cas-choice-sub">' + item.desc + '</span>';
        btn.addEventListener('click', function () {
          updateSlot({ topId: item.id, mode: 'separates' });
        });
        topGrid.appendChild(btn);
      });
      container.appendChild(topGrid);

      addSectionLabel('Top Color');
      const topSwatchRow = document.createElement('div');
      topSwatchRow.className = 'cas-swatch-grid';
      SEPARATE_SWATCHES.forEach(function (sw) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cas-swatch' + (sw.hex.toLowerCase() === String(w.topColor).toLowerCase() ? ' active' : '');
        btn.innerHTML = '<span class="cas-dot" style="background:' + sw.hex + '"></span><span>' + sw.label + '</span>';
        btn.addEventListener('click', function () {
          updateSlot({ topColor: sw.hex, mode: 'separates' });
        });
        topSwatchRow.appendChild(btn);
      });
      container.appendChild(topSwatchRow);

      addSectionLabel('Bottoms (' + BOTTOM_ITEMS.length + ')');
      const botGrid = document.createElement('div');
      botGrid.className = 'cas-grid';
      BOTTOM_ITEMS.forEach(function (item) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cas-choice' + (item.id === w.bottomId ? ' active' : '');
        btn.innerHTML = '<span>' + item.label + '</span><span class="cas-choice-sub">' + item.desc + '</span>';
        btn.addEventListener('click', function () {
          updateSlot({ bottomId: item.id, mode: 'separates' });
        });
        botGrid.appendChild(btn);
      });
      container.appendChild(botGrid);

      addSectionLabel('Bottom Color');
      const botSwatchRow = document.createElement('div');
      botSwatchRow.className = 'cas-swatch-grid';
      SEPARATE_SWATCHES.forEach(function (sw) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cas-swatch' + (sw.hex.toLowerCase() === String(w.bottomColor).toLowerCase() ? ' active' : '');
        btn.innerHTML = '<span class="cas-dot" style="background:' + sw.hex + '"></span><span>' + sw.label + '</span>';
        btn.addEventListener('click', function () {
          updateSlot({ bottomColor: sw.hex, mode: 'separates' });
        });
        botSwatchRow.appendChild(btn);
      });
      container.appendChild(botSwatchRow);
    } else {
      addSectionLabel('Filter Outfits');
      const cats = [
        { id: 'all', label: 'All (' + OUTFITS.length + ')' },
        { id: 'gowns', label: 'Gowns' },
        { id: 'casual', label: 'Casual' },
        { id: 'pajamas', label: 'Pajamas' },
        { id: 'lingerie', label: 'Bra & Panties' },
      ];
      const catRow = document.createElement('div');
      catRow.className = 'cas-swatch-grid';
      cats.forEach(function (cat) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cas-swatch' + (cat.id === activeCategory ? ' active' : '');
        btn.textContent = cat.label;
        btn.addEventListener('click', function () {
          activeCategory = cat.id;
          onChange();
        });
        catRow.appendChild(btn);
      });
      container.appendChild(catRow);

      const visibleOutfits =
        activeCategory === 'all'
          ? OUTFITS
          : OUTFITS.filter(function (o) {
              return o.category === activeCategory;
            });

      addSectionLabel('Full Outfits & Attire');
      const grid = document.createElement('div');
      grid.className = 'cas-grid';
      visibleOutfits.forEach(function (item) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cas-choice' + (item.id === w.outfitId ? ' active' : '');
        btn.innerHTML = '<span>' + item.label + '</span><span class="cas-choice-sub">' + item.desc + '</span>';
        btn.addEventListener('click', function () {
          const patch = { outfitId: item.id, mode: 'fullbody' };
          if (item.defaultAccessories) {
            if (item.defaultTheme) patch.themeId = item.defaultTheme;
            if (draft.accessories) {
              Object.assign(draft.accessories, item.defaultAccessories);
            }
          }
          updateSlot(patch);
        });
        grid.appendChild(btn);
      });
      container.appendChild(grid);

      addSectionLabel('Silk & Velvet Palette Swatches');
      const swatchRow = document.createElement('div');
      swatchRow.className = 'cas-swatch-grid';
      COLOR_THEMES.forEach(function (theme) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cas-swatch' + (theme.id === w.themeId ? ' active' : '');
        btn.innerHTML =
          '<span class="cas-dot" style="background:linear-gradient(135deg,' +
          theme.primary +
          ' 55%,' +
          theme.secondary +
          ' 55%)"></span><span>' +
          theme.label +
          '</span>';
        btn.addEventListener('click', function () {
          updateSlot({ themeId: theme.id });
        });
        swatchRow.appendChild(btn);
      });
      container.appendChild(swatchRow);
    }

    // Quick Socks/Tights & Footwear Strip right inside Wardrobe
    if (window.CrownAccessories && draft.accessories) {
      if (window.CrownAccessories.SOCKS) {
        addSectionLabel('Socks & Hosiery');
        const sockGrid = document.createElement('div');
        sockGrid.className = 'cas-swatch-grid';
        window.CrownAccessories.SOCKS.forEach(function (sock) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'cas-swatch' + (sock.id === (draft.accessories.socks || 'none') ? ' active' : '');
          btn.textContent = sock.label;
          btn.addEventListener('click', function () {
            draft.accessories.socks = sock.id;
            onChange();
          });
          sockGrid.appendChild(btn);
        });
        container.appendChild(sockGrid);
      }
      if (window.CrownAccessories.SHOES) {
        addSectionLabel('Footwear');
        const shoeGrid = document.createElement('div');
        shoeGrid.className = 'cas-swatch-grid';
        window.CrownAccessories.SHOES.forEach(function (shoe) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'cas-swatch' + (shoe.id === draft.accessories.shoes ? ' active' : '');
          btn.textContent = shoe.label;
          btn.addEventListener('click', function () {
            draft.accessories.shoes = shoe.id;
            onChange();
          });
          shoeGrid.appendChild(btn);
        });
        container.appendChild(shoeGrid);
      }
    }
  }

  window.CrownWardrobe = {
    OUTFITS: OUTFITS,
    COLOR_THEMES: COLOR_THEMES,
    OUTFIT_CATEGORIES: OUTFIT_CATEGORIES,
    TOP_ITEMS: TOP_ITEMS,
    BOTTOM_ITEMS: BOTTOM_ITEMS,
    SEPARATE_SWATCHES: SEPARATE_SWATCHES,
    createDefaultWardrobe: createDefaultWardrobe,
    clampWardrobe: clampWardrobe,
    switchCategory: switchCategory,
    drawOutfit: drawOutfit,
    renderSelector: renderSelector,
  };
})();
