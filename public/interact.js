(function () {
  'use strict';

  const STORE_BRANDS = {
    target: { name: 'Target', bagHex: '#cc0000', cuffHex: '#ffffff', trimHex: '#ffffff' },
    walmart: { name: 'Walmart', bagHex: '#0071ce', cuffHex: '#ffc220', trimHex: '#ffc220' },
    marche: { name: 'Marché Royale', bagHex: '#25523b', cuffHex: '#f8f2e4', trimHex: '#86efac' },
    le_marche: { name: 'Le Marché', bagHex: '#1b3d2b', cuffHex: '#f8f2e4', trimHex: '#86efac' },
    maison_royale: { name: 'Maison Royale', bagHex: '#f4a6b8', cuffHex: '#fcf5f7', trimHex: '#d9b25f' },
    lumiere: { name: 'Lumière Jewelry', bagHex: '#1c3234', cuffHex: '#f8e2a8', trimHex: '#c8a464' },
    sephora: { name: 'Aura Sephora', bagHex: '#141417', cuffHex: '#ffffff', trimHex: '#e5e7eb' },
    macaron: { name: 'Macaron Kiosk', bagHex: '#f9a8d4', cuffHex: '#ffffff', trimHex: '#c8a464' },
    bookstore: { name: 'Books & Coffee', bagHex: '#5c3a21', cuffHex: '#f7e5be', trimHex: '#c8a464' },
    coffeehouse: { name: 'Couronne Coffee', bagHex: '#15803d', cuffHex: '#ffffff', trimHex: '#fde68a' },
    aether: { name: 'Aether Tech', bagHex: '#1f2937', cuffHex: '#38bdf8', trimHex: '#94a3b8' },
    vinyl: { name: 'Vinyl & Records', bagHex: '#7c2d12', cuffHex: '#fde68a', trimHex: '#f59e0b' },
    toys: { name: 'Royal Toybox', bagHex: '#38bdf8', cuffHex: '#fde68a', trimHex: '#f472b6' },
    sports: { name: 'Atelier Sport', bagHex: '#0284c7', cuffHex: '#ffffff', trimHex: '#facc15' },
    salon: { name: 'Lumina Salon', bagHex: '#be185d', cuffHex: '#fce7f3', trimHex: '#f472b6' },
    bakery: { name: 'Maison Brioche', bagHex: '#d97706', cuffHex: '#fff7ed', trimHex: '#f472b6' },
    pizza: { name: 'Palazzo Napoli', bagHex: '#8d2f23', cuffHex: '#fef3c7', trimHex: '#f59e0b' },
    seamstress: { name: 'Seamstress Couture', bagHex: '#7f3c5c', cuffHex: '#fce7f3', trimHex: '#d9b25f' },
  };

  function resolveBrand(storeId, override) {
    const b = STORE_BRANDS[storeId] || { name: 'Boutique', bagHex: '#f4a6b8', cuffHex: '#ffffff', trimHex: '#d9b25f' };
    return override ? Object.assign({}, b, override) : b;
  }

  function formatBagsLabel(bags) {
    if (!Array.isArray(bags) || !bags.length) return '';
    const last = bags[bags.length - 1] || {};
    const names = [];
    for (let i = 0; i < bags.length; i++) {
      const n = bags[i] && bags[i].storeName;
      if (n && names.indexOf(n) === -1) names.push(n);
    }
    const prefix = names.length > 1 ? (names.slice(-2).join(' + ') + (names.length > 2 ? '…' : '')) : (last.storeName || 'Store');
    return prefix + ' (' + bags.length + (bags.length === 1 ? ' Bag)' : ' Bags)');
  }

  function syncPlayerShoppingProps(gameRef, actorRef) {
    const gRef = gameRef || window.CrownGame || {};
    if (!Array.isArray(gRef.shoppingBags)) gRef.shoppingBags = [];
    if (gRef.shoppingBasket && Array.isArray(gRef.shoppingBasket.items)) {
      const b = gRef.shoppingBasket;
      const isCart = b.mode === 'cart';
      const propKey = isCart ? 'shoppingCart' : 'shoppingBasket';
      const total = b.items.reduce(function (s, it) { return s + Number(it.price || 0); }, 0);
      const bBrand = resolveBrand(b.storeId, b);
      gRef.carriedItem = {
        prop: propKey,
        label: bBrand.name + (isCart ? ' Trolley (' : ' Basket (') + b.items.length + (b.items.length === 1 ? ' item' : ' items') + (total > 0 ? ' · ₡' + total : '') + ')',
      };
      if (actorRef) {
        if (isCart && typeof actorRef.setShoppingCartBrand === 'function') {
          actorRef.setShoppingCartBrand(bBrand.bagHex, b.items.length);
        } else if (typeof actorRef.setShoppingBasketBrand === 'function') {
          actorRef.setShoppingBasketBrand(bBrand.bagHex, b.items.length);
        }
        actorRef.carriedItem = propKey;
      }
      return;
    }
    if (gRef.shoppingBags.length > 0) {
      if (actorRef && typeof actorRef.setShoppingBags === 'function') {
        actorRef.setShoppingBags(gRef.shoppingBags);
      }
      gRef.carriedItem = {
        prop: 'shoppingBag',
        label: formatBagsLabel(gRef.shoppingBags),
      };
      if (actorRef) actorRef.carriedItem = 'shoppingBag';
      return;
    }
    if (actorRef && typeof actorRef.setShoppingBags === 'function') {
      actorRef.setShoppingBags([]);
    }
    if (gRef.carriedItem && (gRef.carriedItem.prop === 'shoppingBag' || gRef.carriedItem.prop === 'shoppingBasket' || gRef.carriedItem.prop === 'shoppingCart')) {
      gRef.carriedItem = null;
      if (actorRef && (actorRef.carriedItem === 'shoppingBag' || actorRef.carriedItem === 'shoppingBasket' || actorRef.carriedItem === 'shoppingCart')) {
        actorRef.carriedItem = null;
      }
    }
  }

  function createShoppingHelper(getContextFn) {
    function getCtx(actCtx) {
      const base = getContextFn ? getContextFn() : {};
      const gRef = (actCtx && actCtx.game) || base.game || window.CrownGame || {};
      const pCtrl = (actCtx && actCtx.playerCtrl) || base.playerCtrl || null;
      const actor = pCtrl && pCtrl.actor ? pCtrl.actor : null;
      const toastFn = (actCtx && actCtx.toast) || base.toast || function (m) { if (gRef.toast) gRef.toast(m); };
      return {
        game: gRef,
        playerCtrl: pCtrl,
        actor: actor,
        actors: base.actors || [],
        toast: toastFn,
        onStateChange: base.onStateChange || function () {},
      };
    }

    function pickBasket(storeId, actCtx, opts) {
      const c = getCtx(actCtx);
      const brand = resolveBrand(storeId, opts);
      const nextMode = (opts && opts.mode === 'cart') ? 'cart' : 'basket';
      const prevBasket = c.game.shoppingBasket;
      const prevItems = (prevBasket && Array.isArray(prevBasket.items)) ? prevBasket.items.slice() : [];
      const prevMode = (prevBasket && prevBasket.mode === 'cart') ? 'cart' : 'basket';
      if (prevBasket && prevBasket.storeId === storeId && prevMode === nextMode && prevItems.length === 0) {
        c.game.shoppingBasket = null;
        syncPlayerShoppingProps(c.game, c.actor);
        c.toast('Returned empty ' + brand.name + (nextMode === 'cart' ? ' shopping trolley to the bay.' : ' shopping basket to the bay.'));
        c.onStateChange(null);
        return false;
      }
      c.game.shoppingBasket = {
        storeId: storeId || 'target',
        storeName: brand.name,
        brandHex: brand.bagHex,
        cuffHex: brand.cuffHex,
        trimHex: brand.trimHex,
        mode: nextMode,
        items: prevItems,
      };
      syncPlayerShoppingProps(c.game, c.actor);
      if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 8, composure: 4 });
      if (prevItems.length > 0 && prevMode !== nextMode) {
        c.toast('Moved ' + prevItems.length + ' item(s) into your ' + brand.name + (nextMode === 'cart' ? ' Shopping Trolley!' : ' Shopping Basket!'));
      } else if (nextMode === 'cart') {
        c.toast('Wheeling a ' + brand.name + ' Shopping Trolley! Tap shelves & aisles to load items, then pay at Checkout.');
      } else {
        c.toast('Picked up a ' + brand.name + ' shopping basket! Tap any shelf or aisle to add items, then pay at Checkout.');
      }
      c.onStateChange(null);
      return true;
    }

    function pickCart(storeId, actCtx, opts) {
      return pickBasket(storeId, actCtx, Object.assign({}, opts, { mode: 'cart' }));
    }

    function addToBasket(storeId, itemSpec, actCtx) {
      const c = getCtx(actCtx);
      const brand = resolveBrand(storeId);
      const spec = itemSpec || {};
      const prevMode = (c.game.shoppingBasket && c.game.shoppingBasket.mode) || (spec && spec.mode) || 'basket';
      if (!c.game.shoppingBasket || !Array.isArray(c.game.shoppingBasket.items)) {
        c.game.shoppingBasket = {
          storeId: storeId,
          storeName: brand.name,
          brandHex: brand.bagHex,
          cuffHex: brand.cuffHex,
          trimHex: brand.trimHex,
          mode: prevMode,
          items: [],
        };
      }
      if (c.game.shoppingBasket.items.length >= 20) {
        c.toast('Your ' + (c.game.shoppingBasket.mode === 'cart' ? 'trolley' : 'basket') + ' is full (20 items) — head to Checkout to pay & bag!');
        return false;
      }
      c.game.shoppingBasket.items.push({
        id: spec.id || ('item_' + Date.now()),
        name: spec.name || (brand.name + ' Good'),
        price: Number(spec.price || 10),
        category: spec.category || 'grocery',
        nutrition: Number(spec.nutrition || 18),
      });
      if (c.game.shoppingBasket.storeId !== storeId) {
        c.game.shoppingBasket.storeId = storeId;
        c.game.shoppingBasket.storeName = brand.name;
        c.game.shoppingBasket.brandHex = brand.bagHex;
        c.game.shoppingBasket.cuffHex = brand.cuffHex;
        c.game.shoppingBasket.trimHex = brand.trimHex;
      }
      syncPlayerShoppingProps(c.game, c.actor);
      if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 6 });
      const items = c.game.shoppingBasket.items;
      const total = items.reduce(function (s, it) { return s + Number(it.price || 0); }, 0);
      const vesselWord = c.game.shoppingBasket.mode === 'cart' ? 'trolley' : 'basket';
      c.toast('Put ' + (spec.name || 'item') + ' in ' + brand.name + ' ' + vesselWord + ' (' + items.length + ' · ₡' + total + ') — add more or pay at Checkout!');
      c.onStateChange(null);
      return true;
    }

    function removeLastBasketItem(actCtx) {
      const c = getCtx(actCtx);
      const b = c.game.shoppingBasket;
      if (!b || !Array.isArray(b.items) || !b.items.length) {
        c.toast('Your basket/trolley is already empty.');
        return false;
      }
      const removed = b.items.pop();
      syncPlayerShoppingProps(c.game, c.actor);
      c.toast('Put back ' + (removed && removed.name ? removed.name : 'last item') + ' (' + b.items.length + ' left).');
      c.onStateChange(null);
      return true;
    }

    function clearBasket(actCtx) {
      const c = getCtx(actCtx);
      const wasCart = Boolean(c.game.shoppingBasket && c.game.shoppingBasket.mode === 'cart');
      c.game.shoppingBasket = null;
      syncPlayerShoppingProps(c.game, c.actor);
      c.toast(wasCart ? 'Returned shopping trolley.' : 'Returned shopping basket.');
      c.onStateChange(null);
      return true;
    }

    function awardStoreBag(storeId, itemName, cost, category, actCtx, itemsArr, alreadyPaid) {
      const c = getCtx(actCtx);
      const brand = resolveBrand(storeId);
      const charge = alreadyPaid ? 0 : Number(cost || 0);
      if (charge > 0 && (c.game.money || 0) < charge) {
        c.toast('Need ₡' + charge + ' Crowns for ' + (itemName || brand.name) + '.');
        return false;
      }
      if (charge > 0) c.game.money = Math.max(0, (c.game.money || 0) - charge);
      if (!Array.isArray(c.game.shoppingBags)) c.game.shoppingBags = [];
      const itemList = Array.isArray(itemsArr) && itemsArr.length
        ? itemsArr.slice()
        : [{ name: itemName || (brand.name + ' Purchase'), price: Number(cost || 0), category: category || 'retail', nutrition: 22 }];
      c.game.shoppingBags.push({
        id: 'bag_' + storeId + '_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        storeId: storeId,
        storeName: brand.name,
        bagHex: brand.bagHex,
        cuffHex: brand.cuffHex,
        trimHex: brand.trimHex,
        items: itemList,
      });
      if (c.game.shoppingBags.length > 14) {
        c.game.shoppingBags = c.game.shoppingBags.slice(-14);
      }
      syncPlayerShoppingProps(c.game, c.actor);
      if (window.CrownAudio && typeof window.CrownAudio.playSelect === 'function') {
        window.CrownAudio.playSelect();
      }
      c.onStateChange(null);
      return true;
    }

    function checkoutBasket(storeId, actCtx, fallbackSpec) {
      const c = getCtx(actCtx);
      const b = c.game.shoppingBasket;
      const targetBrand = resolveBrand(storeId);
      if (b && Array.isArray(b.items) && b.items.length > 0) {
        const useBrand = resolveBrand(b.storeId || storeId, b);
        const total = b.items.reduce(function (s, it) { return s + Number(it.price || 0); }, 0);
        if (total > 0 && (c.game.money || 0) < total) {
          c.toast('Need ₡' + total + ' Crowns to pay for your ' + b.items.length + ' items!');
          return false;
        }
        if (total > 0) c.game.money = Math.max(0, (c.game.money || 0) - total);
        const bought = b.items.slice();
        c.game.shoppingBasket = null;
        let bagCountWords = '';
        if (bought.length >= 8) {
          const third = Math.ceil(bought.length / 3);
          awardStoreBag(b.storeId || storeId, useBrand.name + ' Haul', total, 'mixed', actCtx, bought.slice(0, third), true);
          awardStoreBag(b.storeId || storeId, useBrand.name + ' Bag #2', 0, 'mixed', actCtx, bought.slice(third, third * 2), true);
          awardStoreBag(b.storeId || storeId, useBrand.name + ' Bag #3', 0, 'mixed', actCtx, bought.slice(third * 2), true);
          bagCountWords = 'three ';
        } else if (bought.length >= 4) {
          const mid = Math.ceil(bought.length / 2);
          awardStoreBag(b.storeId || storeId, useBrand.name + ' Haul', total, 'mixed', actCtx, bought.slice(0, mid), true);
          awardStoreBag(b.storeId || storeId, useBrand.name + ' Bag #2', 0, 'mixed', actCtx, bought.slice(mid), true);
          bagCountWords = 'two ';
        } else {
          awardStoreBag(b.storeId || storeId, useBrand.name + ' Haul', total, 'mixed', actCtx, bought, true);
        }
        if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 24, composure: 16 });
        if (window.CrownAudio && typeof window.CrownAudio.playMealChime === 'function') {
          window.CrownAudio.playMealChime();
        }
        c.toast('Paid ₡' + total + ' at ' + useBrand.name + '! Leaving with ' + bagCountWords + useBrand.name + ' shopping bags! (Total: ' + c.game.shoppingBags.length + ')');
        c.onStateChange(null);
        return true;
      }
      if (fallbackSpec) {
        const fbCost = Number(fallbackSpec.cost || 22);
        const ok = awardStoreBag(storeId, fallbackSpec.name || (targetBrand.name + ' Bundle'), fbCost, fallbackSpec.category || 'mixed', actCtx, fallbackSpec.items || null, false);
        if (!ok) return false;
        if (c.game.shoppingBasket) {
          c.game.shoppingBasket = null;
          syncPlayerShoppingProps(c.game, c.actor);
        }
        if (window.CrownNeeds) window.CrownNeeds.applyBoost(fallbackSpec.boost || { fun: 20, composure: 14 });
        c.toast(fallbackSpec.toast || ('Checked out at ' + targetBrand.name + '! Carrying your ' + targetBrand.name + ' shopping bag.'));
        c.onStateChange(null);
        return true;
      }
      c.toast('Your ' + targetBrand.name + ' basket/trolley is empty — tap shelves & coolers to add items first!');
      return false;
    }

    function countAvailableBags(gRef, actorList) {
      const pBags = (gRef && Array.isArray(gRef.shoppingBags)) ? gRef.shoppingBags.length : 0;
      let npcBags = 0;
      const list = actorList || [];
      for (let i = 0; i < list.length; i++) {
        if (list[i] && Array.isArray(list[i].heldBags) && list[i].heldBags.length) {
          npcBags += list[i].heldBags.length;
        }
      }
      return pBags + npcBags;
    }

    function handBagsToNpc(npcAct) {
      const c = getCtx();
      if (!npcAct || !Array.isArray(c.game.shoppingBags) || !c.game.shoppingBags.length) return false;
      if (!Array.isArray(npcAct.heldBags)) npcAct.heldBags = [];
      for (let i = 0; i < c.game.shoppingBags.length; i++) {
        npcAct.heldBags.push(c.game.shoppingBags[i]);
      }
      c.game.shoppingBags = [];
      syncPlayerShoppingProps(c.game, c.actor);
      if (npcAct.mesh && typeof npcAct.mesh.setShoppingBags === 'function') {
        npcAct.mesh.setShoppingBags(npcAct.heldBags);
      }
      npcAct.carriedItem = 'shoppingBag';
      npcAct.defaultCarryProp = 'shoppingBag';
      if (npcAct.mesh) npcAct.mesh.carriedItem = 'shoppingBag';
      c.onStateChange(null);
      return true;
    }

    function takeBagsFromNpc(npcAct) {
      const c = getCtx();
      if (!npcAct || !Array.isArray(npcAct.heldBags) || !npcAct.heldBags.length) return false;
      if (!Array.isArray(c.game.shoppingBags)) c.game.shoppingBags = [];
      for (let i = 0; i < npcAct.heldBags.length; i++) {
        c.game.shoppingBags.push(npcAct.heldBags[i]);
      }
      npcAct.heldBags = [];
      if (npcAct.mesh && typeof npcAct.mesh.setShoppingBags === 'function') {
        npcAct.mesh.setShoppingBags([]);
      }
      if (npcAct.defaultCarryProp === 'shoppingBag') npcAct.defaultCarryProp = null;
      if (npcAct.carriedItem === 'shoppingBag') npcAct.carriedItem = null;
      if (npcAct.mesh && npcAct.mesh.heldProps) {
        if (npcAct.mesh.heldProps.shoppingBag) npcAct.mesh.heldProps.shoppingBag.visible = false;
        if (npcAct.mesh.heldProps.shoppingBagR) npcAct.mesh.heldProps.shoppingBagR.visible = false;
      }
      syncPlayerShoppingProps(c.game, c.actor);
      c.onStateChange(null);
      return true;
    }

    function unpackAtHome(mode, spotId, actCtx) {
      const c = getCtx(actCtx);
      const collected = [];
      if (Array.isArray(c.game.shoppingBags) && c.game.shoppingBags.length) {
        while (c.game.shoppingBags.length) collected.push(c.game.shoppingBags.shift());
      }
      for (let i = 0; i < c.actors.length; i++) {
        const a = c.actors[i];
        if (a && Array.isArray(a.heldBags) && a.heldBags.length) {
          while (a.heldBags.length) collected.push(a.heldBags.shift());
          if (a.mesh && typeof a.mesh.setShoppingBags === 'function') a.mesh.setShoppingBags([]);
          if (a.defaultCarryProp === 'shoppingBag') a.defaultCarryProp = null;
          if (a.carriedItem === 'shoppingBag') a.carriedItem = null;
          if (a.mesh && a.mesh.heldProps) {
            if (a.mesh.heldProps.shoppingBag) a.mesh.heldProps.shoppingBag.visible = false;
            if (a.mesh.heldProps.shoppingBagR) a.mesh.heldProps.shoppingBagR.visible = false;
          }
        }
      }
      if (!collected.length) {
        c.toast('No shopping bags to unpack yet — buy items at Target, Walmart, Marché Royale or the Mall!');
        return false;
      }
      syncPlayerShoppingProps(c.game, c.actor);
      let totalItems = 0;
      const storeNames = [];
      let totalNutrition = 0;
      for (let bi = 0; bi < collected.length; bi++) {
        const bg = collected[bi];
        if (bg.storeName && storeNames.indexOf(bg.storeName) === -1) storeNames.push(bg.storeName);
        const its = Array.isArray(bg.items) ? bg.items : [];
        totalItems += Math.max(1, its.length);
        for (let ii = 0; ii < its.length; ii++) {
          totalNutrition += Number(its[ii].nutrition || 16);
        }
      }
      if (window.CrownNeeds) {
        window.CrownNeeds.applyBoost({
          hunger: Math.min(65, Math.max(24, Math.round(totalNutrition * 0.65))),
          composure: 20,
          fun: 22,
          energy: 14,
        });
      }
      if (window.CrownAudio && typeof window.CrownAudio.playMealChime === 'function') {
        window.CrownAudio.playMealChime();
      }
      if (typeof window.CrownShoppingHomeDisplay === 'function') {
        window.CrownShoppingHomeDisplay(spotId, mode, collected);
      }
      const fromText = storeNames.slice(0, 3).join(', ');
      if (mode === 'set_out') {
        c.toast('Unpacked ' + collected.length + ' bag' + (collected.length > 1 ? 's' : '') + ' (' + totalItems + ' items from ' + fromText + ') onto the counter!');
      } else {
        c.toast('Put away ' + collected.length + ' bag' + (collected.length > 1 ? 's' : '') + ' (' + totalItems + ' items from ' + fromText + ') — kitchen & wardrobe restocked!');
      }
      c.onStateChange(null);
      return true;
    }

    return {
      pickBasket: pickBasket,
      pickCart: pickCart,
      addToBasket: addToBasket,
      removeLastBasketItem: removeLastBasketItem,
      clearBasket: clearBasket,
      awardStoreBag: awardStoreBag,
      checkoutBasket: checkoutBasket,
      syncPlayerProps: function () {
        const c = getCtx();
        syncPlayerShoppingProps(c.game, c.actor);
      },
      countAvailableBags: function () {
        const c = getCtx();
        return countAvailableBags(c.game, c.actors);
      },
      handBagsToNpc: handBagsToNpc,
      takeBagsFromNpc: takeBagsFromNpc,
      unpackAtHome: unpackAtHome,
      resolveBrand: resolveBrand,
    };
  }

  function createInteractionManager(opts) {
    const game = opts.game || window.CrownGame;
    const playerCtrl = opts.playerCtrl;
    const castle = opts.castle;
    const actors = opts.actors || [];
    const onStateChange = opts.onStateChange || function () {};
    const onActivityStop = opts.onActivityStop || function () {};
    const toast = opts.toast || function (m) { if (game && game.toast) game.toast(m); };
    const shopping = createShoppingHelper(function () {
      return { game: game, playerCtrl: playerCtrl, actors: actors, toast: toast, onStateChange: onStateChange };
    });
    window.CrownShopping = shopping;

    // Build dynamic interactive catalog directly from built 3D castle & cottage props
    const catalog = {};
    let catalogList = [];
    let lastSyncedSpotCount = -1;
    function syncCastleSpots() {
      if (!castle || !castle.spots) return;
      const keys = Object.keys(castle.spots);
      if (keys.length === lastSyncedSpotCount) return;
      lastSyncedSpotCount = keys.length;
      let added = false;
      for (let ki = 0; ki < keys.length; ki++) {
        const k = keys[ki];
        if (catalog[k]) continue;
        const spot = castle.spots[k];
        catalog[k] = spot;
        added = true;
        if (spot && Array.isArray(spot.actions)) {
          const sleepAct = spot.actions.find(function (a) { return a && a.pose === 'sleep'; });
          const hasServeBed = spot.actions.some(function (a) { return a && a.id && a.id.indexOf('serve_bed') !== -1; });
          if (sleepAct && !hasServeBed) {
            spot.actions.push({
              id: spot.id + '_serve_bed',
              label: 'Order Butler/Maid: Serve Meal in Bed',
              hint: '+55 Food, +35 Energy, +20 Poise · Staff brings silver cloche tray to bedside!',
              instant: true,
              onInstant: function (actCtx) {
                if (window.CrownCommands && typeof window.CrownCommands.serveMealInBed === 'function') {
                  window.CrownCommands.serveMealInBed(spot, sleepAct);
                } else {
                  if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hunger: 55, energy: 35, composure: 20, fun: 16 });
                  if (actCtx && actCtx.startPose) {
                    actCtx.startPose({
                      id: spot.id + '_eat_in_bed',
                      label: 'Breakfast Served in Bed',
                      pose: 'eat_in_bed',
                      bedId: spot.id,
                      statusText: 'Enjoying royal breakfast served in bed (' + spot.title + ')...',
                      anchor: sleepAct.anchor,
                      rates: { hunger: 16, energy: 10, composure: 6, fun: 6 },
                    });
                  }
                }
              },
            });
          }
        }
      }
      if (added || catalogList.length === 0) {
        catalogList = Object.values(catalog);
      }
    }

    function upsertDynamicSpot(spot) {
      if (!spot || !spot.id) return null;
      if (!spot.title && spot.prompt) spot.title = spot.prompt;
      if (castle && castle.spots) {
        castle.spots[spot.id] = spot;
      }
      catalog[spot.id] = spot;
      lastSyncedSpotCount = castle && castle.spots ? Object.keys(castle.spots).length : lastSyncedSpotCount;
      catalogList = Object.values(catalog);
      return spot;
    }

    function removeDynamicSpot(spotId) {
      if (!spotId) return false;
      if (castle && castle.spots && castle.spots[spotId]) {
        delete castle.spots[spotId];
      }
      if (catalog[spotId]) {
        delete catalog[spotId];
      }
      lastSyncedSpotCount = castle && castle.spots ? Object.keys(castle.spots).length : lastSyncedSpotCount;
      catalogList = Object.values(catalog);
      return true;
    }
    syncCastleSpots();

    // Add walk-to action for all 10 enterable cottages if castle exposes them
    if (castle && Array.isArray(castle.cottages)) {
      castle.cottages.forEach(function (ct) {
        const entryKey = ct.id + '_dir';
        if (!catalog[entryKey]) {
          catalog[entryKey] = {
            id: entryKey,
            title: ct.title,
            floor: 0,
            category: 'cottages_list',
            x: ct.cx,
            y: 0.08,
            z: ct.cz,
            radius: 2.2,
            isDirectoryOnly: true,
            actions: [
              {
                id: 'enter_' + ct.id,
                label: 'Walk Inside ' + ct.title,
                hint: 'Enter furnished cottage (Bed, Stove, Table, Toilet)',
                instant: true,
                onInstant: function (ctx) {
                  const yawIn = ct.doorX > ct.cx ? -Math.PI * 0.5 : Math.PI * 0.5;
                  ctx.playerCtrl.teleport(ct.cx, ct.cz + 0.1, yawIn, 0.08);
                  ctx.toast('Inside ' + ct.title + ' — tap Bed, Stove, Table or Toilet to use!');
                },
              },
            ],
          };
        }
      });
    }

    let activeActivity = null;

    function stopActivity(silent, nextSpec) {
      if (!activeActivity) return;
      const prevAct = activeActivity;
      if (castle && typeof castle.setShowerActive === 'function') {
        castle.setShowerActive(false);
      }
      activeActivity = null;
      if (playerCtrl) {
        playerCtrl.clearActivityPose(!nextSpec);
      }
      onActivityStop(prevAct, { replacing: Boolean(nextSpec), nextSpec: nextSpec || null });
      if (!silent) {
        onStateChange(null);
      }
    }

    function startPose(spec) {
      if (!spec || !playerCtrl) return;
      stopActivity(true, spec);
      const anc = spec.anchor || {};
      if (castle && typeof castle.setShowerActive === 'function') {
        castle.setShowerActive(Boolean(spec.usesShowerSpray));
      }
      const spotSeats = anc.seats || spec.seats || (spec.spotId && castle && castle.spots && castle.spots[spec.spotId] && castle.spots[spec.spotId].seats) || null;
      activeActivity = {
        id: spec.id || spec.pose,
        label: spec.label || 'Activity',
        pose: spec.pose,
        statusText: spec.statusText || '',
        rates: spec.rates || {},
        usesShowerSpray: Boolean(spec.usesShowerSpray),
        partnerAnchor: anc.partnerAnchor || spec.partnerAnchor || null,
        seats: spotSeats,
        spotId: spec.spotId || null,
        bedId: spec.bedId || anc.bedId || null,
        anchor: anc,
        mealMode: spec.mealMode || (playerCtrl.actor && playerCtrl.actor.mealMode) || 'meal',
        isMealConsumption: Boolean(spec.isMealConsumption),
        mealDuration: typeof spec.mealDuration === 'number' ? spec.mealDuration : 10,
      };
      playerCtrl.setActivityPose({
        pose: spec.pose,
        x: anc.x,
        y: anc.y,
        z: anc.z,
        yaw: anc.yaw,
        rigOffsetY: anc.rigOffsetY,
        floorY: anc.floorY,
        exitX: anc.exitX,
        exitZ: anc.exitZ,
        exitYaw: anc.exitYaw,
        mealMode: activeActivity.mealMode,
        onCancel: function () {
          const prevAct = activeActivity;
          if (castle && typeof castle.setShowerActive === 'function') {
            castle.setShowerActive(false);
          }
          activeActivity = null;
          if (prevAct) {
            onActivityStop(prevAct, { replacing: false, nextSpec: null });
          }
          onStateChange(null);
        },
      });
      if (typeof spec.onStart === 'function') {
        spec.onStart({ game: game, playerCtrl: playerCtrl, castle: castle, activity: activeActivity });
      }
      onStateChange(activeActivity);
    }

    function findNearestDiningSpot(refPos) {
      syncCastleSpots();
      const pos = refPos || (playerCtrl && playerCtrl.actor && playerCtrl.actor.root ? playerCtrl.actor.root.position : null);
      if (!pos) return null;
      let bestSpot = null;
      let bestAction = null;
      let bestDist = Infinity;
      for (let i = 0; i < catalogList.length; i++) {
        const item = catalogList[i];
        if (!item || !Array.isArray(item.actions)) continue;
        if (Math.abs((item.y || 0) - pos.y) > 2.4) continue;
        const diningAct = item.actions.find(function (a) {
          return a && (a.pose === 'eat' || a.pose === 'sit' || a.pose === 'sofa') && a.anchor;
        });
        if (!diningAct) continue;
        const d = Math.hypot((item.x || 0) - pos.x, (item.z || 0) - pos.z);
        if (d < bestDist) {
          bestDist = d;
          bestSpot = item;
          bestAction = diningAct;
        }
      }
      if (!bestSpot || !bestAction) return null;
      return { spot: bestSpot, action: bestAction, dist: bestDist };
    }

    function makeCarriedMealAction(spot, baseAct, carried) {
      const dishName = carried && carried.name ? carried.name : 'Meal';
      const mMode = (carried && carried.mode) || 'meal';
      const isDrink = mMode === 'drink';
      const seatsList = (baseAct && baseAct.anchor && baseAct.anchor.seats) || (spot && spot.seats) || null;
      const pAnc = (baseAct && baseAct.anchor && baseAct.anchor.partnerAnchor) || null;
      return {
        id: spot.id + '_eat_carried_meal',
        label: (isDrink ? 'Sit & Sip Your ' : 'Sit & Eat Your ') + dishName,
        hint: isDrink
          ? ('Sit comfortably here and sip ' + dishName + ' (+' + (carried && carried.fun ? carried.fun : 14) + ' Fun)')
          : ('Sit cleanly at this table and eat bite-by-bite like a human (+' + (carried && carried.nutrition ? carried.nutrition : 48) + ' Food)'),
        pose: 'eat_meal',
        mealMode: mMode,
        isMealConsumption: true,
        mealDuration: isDrink ? 8 : 10,
        anchor: baseAct.anchor,
        seats: seatsList,
        partnerAnchor: pAnc,
        spotId: spot.id,
        rates: { hunger: isDrink ? 4.2 : 8.5, fun: 4.5, energy: 2.2 },
        statusText: (isDrink ? 'Sitting at ' : 'Dining at ') + (spot.title || 'Table') + (isDrink ? ' sipping ' : ' eating ') + dishName + '...',
        careerTask: 'eat_meal',
      };
    }

    function sitAndEatNearestTable(actCtx) {
      const carried = (game && game.carriedFood) || (playerCtrl && playerCtrl.getCarryingFood ? playerCtrl.getCarryingFood() : null);
      if (!carried) {
        toast('Order a meal, drink, pastry, or plate home food first!');
        return false;
      }
      const nearest = findNearestDiningSpot(playerCtrl && playerCtrl.actor ? playerCtrl.actor.root.position : null);
      if (!nearest) {
        toast('Walk to any dining table, café seat, or sofa on this floor and tap Use / E to sit!');
        return false;
      }
      const mealAct = makeCarriedMealAction(nearest.spot, nearest.action, carried);
      if (actCtx && typeof actCtx.startPose === 'function') {
        actCtx.startPose(mealAct);
      } else {
        startPose(mealAct);
      }
      if (window.CrownCareer && typeof window.CrownCareer.recordTask === 'function') {
        window.CrownCareer.recordTask('eat_meal');
      }
      return true;
    }

    function drinkSipHere(actCtx) {
      const carried = (game && game.carriedFood) || (playerCtrl && playerCtrl.getCarryingFood ? playerCtrl.getCarryingFood() : null);
      if (!carried) {
        toast('Pick up a drink or beverage first!');
        return false;
      }
      const sipAct = {
        id: 'standing_drink_sip',
        label: 'Sip ' + (carried.name || 'Drink'),
        pose: 'drink_sip',
        mealMode: carried.mode || 'drink',
        isMealConsumption: true,
        mealDuration: 7,
        rates: { hunger: 3.5, fun: 4.5, energy: 2.0 },
        statusText: 'Sipping ' + (carried.name || 'Chilled Drink') + '...',
      };
      if (actCtx && typeof actCtx.startPose === 'function') {
        actCtx.startPose(sipAct);
      } else {
        startPose(sipAct);
      }
      return true;
    }

    function orderFood(dishSpec, actCtx) {
      const gRef = (actCtx && actCtx.game) || game;
      const spec = dishSpec || {};
      const cost = Number(spec.cost || 0);
      if (cost > 0 && (gRef.money || 0) < cost) {
        toast('Need ₡' + cost + ' Crowns for ' + (spec.name || 'this item') + '.');
        return false;
      }
      if (cost > 0) gRef.money = Math.max(0, (gRef.money || 0) - cost);
      const mMode = spec.mode || 'meal';
      const trayObj = {
        id: spec.id || 'meal_dish',
        name: spec.name || (mMode === 'drink' ? 'Craft Beverage' : 'Hot Café Meal'),
        mode: mMode,
        nutrition: Number(spec.nutrition || (mMode === 'drink' ? 18 : 48)),
        fun: Number(spec.fun || 14),
        plateHex: spec.plateHex || 0xd97706,
        soupHex: spec.soupHex || 0xb45309,
        drinkHex: spec.drinkHex || 0x92400e,
        purchasedAt: Date.now(),
      };
      gRef.carriedFood = trayObj;
      if (playerCtrl && typeof playerCtrl.setCarryingFood === 'function') {
        playerCtrl.setCarryingFood(trayObj);
      }
      if (window.CrownCareer && typeof window.CrownCareer.recordTask === 'function') {
        if (spec.careerTask) window.CrownCareer.recordTask(spec.careerTask);
        else window.CrownCareer.recordTask('buy_cafeteria_meal');
      }
      if (spec.autoSit) {
        sitAndEatNearestTable(actCtx);
      } else if (mMode === 'drink') {
        toast('Picked up ' + trayObj.name + '! Carry it anywhere or sit at any table/lounge to sip.');
      } else if (mMode === 'home') {
        toast('Plated warm ' + trayObj.name + '! Carry it to your dining table and sit to eat.');
      } else if (mMode === 'pastry') {
        toast('Picked up ' + trayObj.name + '! Walk with your tray to any café table and sit to enjoy.');
      } else {
        toast('Picked up ' + trayObj.name + '! Walk with your tray to any dining table and sit to eat.');
      }
      onStateChange(activeActivity);
      return true;
    }

    function getStoreIdForCheckoutSpot(spotId) {
      const s = String(spotId || '').toLowerCase();
      if (s.indexOf('target_') === 0) return 'target';
      if (s.indexOf('walmart_') === 0) return 'walmart';
      if (s.indexOf('market_') === 0) return 'marche';
      if (s.indexOf('mall_supermarket') === 0) return 'le_marche';
      if (s.indexOf('shop_cashier') === 0) return 'maison_royale';
      if (s.indexOf('mall_cosmetics') === 0) return 'sephora';
      if (s.indexOf('mall_jewelry') === 0) return 'lumiere';
      if (s.indexOf('mall_tech') === 0) return 'aether';
      if (s.indexOf('mall_vinyl') === 0) return 'vinyl';
      if (s.indexOf('mall_toys') === 0) return 'toys';
      if (s.indexOf('mall_sports') === 0) return 'sports';
      if (s.indexOf('mall_bookstore') === 0) return 'bookstore';
      if (s.indexOf('bakery') === 0) return 'bakery';
      if (s.indexOf('pizza_') === 0) return 'pizza';
      return null;
    }

    function isHomeUnpackSpot(item) {
      if (!item || !item.id) return false;
      const idLow = String(item.id).toLowerCase();
      if (/^(target_|walmart_|mall_|market_|bakery_|pizza_)/.test(idLow)) return false;
      return /(fridge|stove|kitchen|dining|table|island|counter|wardrobe|closet|vanity|pantry|breakfast|^cot_|^mid_house_|^mansionette_|^farm_)/.test(idLow);
    }

    function decorateDiningActions(item) {
      if (!item || !Array.isArray(item.actions)) return item ? item.actions : [];
      const carried = (game && game.carriedFood) || (playerCtrl && playerCtrl.getCarryingFood ? playerCtrl.getCarryingFood() : null);
      const baseDining = item.actions.find(function (a) {
        return a && (a.pose === 'eat' || a.pose === 'sit' || a.pose === 'sofa') && a.anchor;
      });
      let list = item.actions;
      if (game && game.shoppingBasket && Array.isArray(game.shoppingBasket.items) && game.shoppingBasket.items.length > 0) {
        const chkStore = getStoreIdForCheckoutSpot(item.id);
        const isChk = Boolean(chkStore) && /(checkout|cashier|guest_service|customer_service|supermarket|bakery_counter)/.test(String(item.id).toLowerCase());
        if (isChk) {
          const bkt = game.shoppingBasket;
          const total = bkt.items.reduce(function (s, it) { return s + Number(it.price || 0); }, 0);
          list = [{
            id: item.id + '_pay_basket_dyn',
            label: 'Pay & Bag Your ' + (bkt.storeName || 'Store') + (bkt.mode === 'cart' ? ' Trolley (' : ' Basket (') + bkt.items.length + ' items · ₡' + total + ')',
            hint: 'Checkout all items in your ' + (bkt.mode === 'cart' ? 'trolley' : 'basket') + ' and carry branded shopping bag(s) home',
            instant: true,
            onInstant: function (actCtx) {
              shopping.checkoutBasket(bkt.storeId || chkStore, actCtx);
            },
          }].concat(list);
        }
      }
      if (carried && baseDining && !list.some(function (a) { return a && a.pose === 'eat_meal'; })) {
        list = [makeCarriedMealAction(item, baseDining, carried)].concat(list);
      }
      if (
        (baseDining || (Array.isArray(item.seats) && item.seats.length)) &&
        !list.some(function (a) { return a && a.type === 'call_to_meal'; })
      ) {
        list = list.concat([
          {
            id: item.id + '_invite_group',
            label: 'Eat With Friends, Nurses & Doctors...',
            hint: 'Invite friends, fellow nurses, or doctors to sit here and eat real food/drinks together',
            type: 'call_to_meal',
            openSheet: true,
            spotId: item.id,
          },
        ]);
      }
      const totalBags = shopping.countAvailableBags();
      if (totalBags > 0 && isHomeUnpackSpot(item)) {
        list = [
          {
            id: item.id + '_unpack_put_away',
            label: 'Put Away & Stock Shopping Bags (' + totalBags + (totalBags === 1 ? ' Bag)' : ' Bags)'),
            hint: 'Put groceries, fashion & goods neatly away at home (+Food, +Poise, +Fun)',
            instant: true,
            onInstant: function (actCtx) {
              shopping.unpackAtHome('put_away', item.id, actCtx);
            },
          },
          {
            id: item.id + '_unpack_set_out',
            label: 'Unpack & Set Shopping Out on Counter (' + totalBags + (totalBags === 1 ? ' Bag)' : ' Bags)'),
            hint: 'Display unpacked shopping bags, fruit & bread right on the home table/counter',
            instant: true,
            onInstant: function (actCtx) {
              shopping.unpackAtHome('set_out', item.id, actCtx);
            },
          },
        ].concat(list);
      }
      if (window.CrownHospitalGameplay && typeof window.CrownHospitalGameplay.decorateSpotActions === 'function') {
        list = window.CrownHospitalGameplay.decorateSpotActions(item, list) || list;
      }
      return list;
    }

    function runAction(action) {
      if (!action) return;
      if (window.CrownAudio) window.CrownAudio.playSelect();
      if (action.type === 'drive_vehicle' && playerCtrl && castle && Array.isArray(castle.vehicles)) {
        const vh = castle.vehicles.find(function (v) { return v.id === action.vehicleId; });
        if (vh) {
          playerCtrl.enterCar(vh);
          toast('Driving ' + vh.title + ' — use stick or WASD to drive around town!');
        }
        return;
      }
      if (action.type === 'chauffeur_drive' && window.CrownCommands && typeof window.CrownCommands.openChauffeurRideSheet === 'function') {
        window.CrownCommands.openChauffeurRideSheet(action.vehicleId);
        return;
      }
      if (action.type === 'invite_car_passengers' && window.CrownCommands && typeof window.CrownCommands.openCarPassengersSheet === 'function') {
        window.CrownCommands.openCarPassengersSheet(action.vehicleId);
        return;
      }
      if (action.type === 'toggle_car_doors' && playerCtrl && castle && Array.isArray(castle.vehicles)) {
        const vh = castle.vehicles.find(function (v) { return v.id === action.vehicleId; });
        if (vh && typeof playerCtrl.toggleCarDoors === 'function') {
          const isOpen = playerCtrl.toggleCarDoors(vh);
          toast(isOpen ? (vh.title + ' doors swung open!') : (vh.title + ' doors closed.'));
        }
        return;
      }
      if (action.type === 'toggle_car_headlights' && playerCtrl && castle && Array.isArray(castle.vehicles)) {
        const vh = castle.vehicles.find(function (v) { return v.id === action.vehicleId; });
        if (vh && typeof playerCtrl.toggleCarHeadlights === 'function') {
          const isOn = playerCtrl.toggleCarHeadlights(vh);
          toast(isOn ? (vh.title + ' headlights switched ON!') : (vh.title + ' headlights switched OFF.'));
        }
        return;
      }
      if (action.type === 'park_nearest_bay' && playerCtrl && castle) {
        const vh = Array.isArray(castle.vehicles) && castle.vehicles.find(function (v) { return v.id === action.vehicleId; });
        if (vh) {
          const curTr = playerCtrl.getTransport();
          if (!curTr || curTr.kind !== 'car' || curTr.entity.id !== vh.id) {
            playerCtrl.enterCar(vh);
          }
          const est = castle.town && castle.town.estates;
          const bay = est && typeof est.findNearestParkingBay === 'function'
            ? est.findNearestParkingBay(vh.x, vh.z, 36)
            : null;
          if (bay && typeof playerCtrl.parkCarInBay === 'function') {
            playerCtrl.parkCarInBay(bay);
            toast('Parked cleanly in ' + bay.label + ' (' + bay.lotName + ')!');
          } else {
            toast('Drive near a Hospital Parking Lot stall or residential driveway to park!');
          }
        }
        return;
      }
      if (action.type === 'mount_horse' && playerCtrl && castle && Array.isArray(castle.horses)) {
        const hr = castle.horses.find(function (h) { return h.id === action.horseId; });
        if (hr) {
          playerCtrl.mountHorse(hr);
          toast('Mounted ' + hr.title + ' — ride through the stables, avenues & gardens!');
        }
        return;
      }
      if (action.type === 'walk_yacht' && playerCtrl && castle) {
        if (playerCtrl.getTransport && playerCtrl.getTransport()) {
          playerCtrl.exitTransport({ ontoDeck: true });
        }
        if (typeof playerCtrl.walkOnYachtDeck === 'function') {
          playerCtrl.walkOnYachtDeck();
        } else if (castle.superyacht && typeof castle.superyacht.localToWorld === 'function') {
          const deckPt = castle.superyacht.localToWorld(0, 1.94, -6.5);
          playerCtrl.teleport(deckPt.x, deckPt.z, castle.superyacht.group.rotation.y || 0, deckPt.y);
        }
        toast('Welcome aboard your 39m Royal Superyacht — explore the pool, salon, bar, banquet & canopy bed!');
        return;
      }
      if (action.type === 'board_boat' && playerCtrl && castle && Array.isArray(castle.boats)) {
        const bt = castle.boats.find(function (b) { return b.id === action.boatId; });
        if (bt && typeof playerCtrl.enterBoat === 'function') {
          playerCtrl.enterBoat(bt);
          toast((bt.isYacht ? 'Piloting ' : 'Rowing ') + bt.title + ' — steer with stick or WASD!');
        }
        return;
      }
      if (action.type === 'boat_passenger_activity' && window.CrownCommands && typeof window.CrownCommands.openYachtPassengerSeatSheet === 'function') {
        window.CrownCommands.openYachtPassengerSeatSheet(action.boatId);
        return;
      }
      if (action.type === 'boat_captain_cruise' && window.CrownCommands && typeof window.CrownCommands.openBoatCaptainSheet === 'function') {
        window.CrownCommands.openBoatCaptainSheet(action.boatId);
        return;
      }
      if (action.type === 'boat_passengers' && window.CrownCommands && typeof window.CrownCommands.openBoatPassengersSheet === 'function') {
        window.CrownCommands.openBoatPassengersSheet(action.boatId);
        return;
      }
      if (action.type === 'board_jet' && playerCtrl && castle && Array.isArray(castle.jets)) {
        const jt = castle.jets.find(function (j) { return j.id === action.jetId; }) || castle.jets[0];
        if (jt && typeof playerCtrl.enterJet === 'function') {
          playerCtrl.enterJet(jt);
          toast('Piloting ' + jt.title + ' — stick/WASD to taxi & climb into the sky!');
        }
        return;
      }
      if (action.type === 'jet_cabin_activity' && window.CrownCommands && typeof window.CrownCommands.openJetCabinSheet === 'function') {
        window.CrownCommands.openJetCabinSheet(action.jetId);
        return;
      }
      if ((action.type === 'jet_captain_flight' || action.type === 'jet_charter') && window.CrownCommands && typeof window.CrownCommands.openJetCaptainSheet === 'function') {
        window.CrownCommands.openJetCaptainSheet(action.jetId);
        return;
      }
      if (action.type === 'jet_passengers' && window.CrownCommands && typeof window.CrownCommands.openJetPassengersSheet === 'function') {
        window.CrownCommands.openJetPassengersSheet(action.jetId);
        return;
      }
      if (action.type === 'call_to_meal' && window.CrownCommands) {
        const spot = action.spotId ? catalog[action.spotId] : null;
        if (action.openSheet && typeof window.CrownCommands.openDiningPartnerSheet === 'function') {
          window.CrownCommands.openDiningPartnerSheet(spot);
          return;
        }
        if (typeof window.CrownCommands.callGroupToMeal === 'function') {
          window.CrownCommands.callGroupToMeal(spot, action);
          return;
        }
      }
      if (action.careerTask && window.CrownCareer && typeof window.CrownCareer.recordTask === 'function') {
        window.CrownCareer.recordTask(action.careerTask);
      }
      if (typeof action.run === 'function') {
        action.run({
          game: game,
          playerCtrl: playerCtrl,
          castle: castle,
          toast: toast,
          startPose: startPose,
        });
        return;
      }
      if (action.instant && typeof action.onInstant === 'function') {
        action.onInstant({
          game: game,
          playerCtrl: playerCtrl,
          castle: castle,
          toast: toast,
          startPose: startPose,
          orderFood: orderFood,
          sitAndEatNearestTable: sitAndEatNearestTable,
          shopping: shopping,
        });
        return;
      }
      if (typeof action.onStart === 'function') {
        action.onStart({
          game: game,
          playerCtrl: playerCtrl,
          castle: castle,
          toast: toast,
        });
      }
      startPose(action);
    }

    function getNearest(pos) {
      if (!pos) return null;
      syncCastleSpots();
      let best = null;
      let bestPriority = -1;
      let bestDist = Infinity;

      for (let i = 0; i < actors.length; i++) {
        const act = actors[i];
        const dA = Math.hypot(pos.x - act.mesh.root.position.x, pos.z - act.mesh.root.position.z);
        const actorPrio = 1;
        if (
          Math.abs(pos.y - act.mesh.root.position.y) < 2.2 &&
          dA < 3.4 &&
          (actorPrio > bestPriority || (actorPrio === bestPriority && dA < bestDist))
        ) {
          bestPriority = actorPrio;
          bestDist = dA;
          best = {
            kind: 'actor',
            id: act.id,
            actor: act,
            title: act.prompt,
            actions: [
              {
                id: 'talk_' + act.id,
                label: act.prompt,
                hint: 'Stop and hold genuine conversation',
                instant: true,
                onInstant: act.onInteract,
              },
            ],
          };
        }
      }

      for (let j = 0; j < catalogList.length; j++) {
        const item = catalogList[j];
        if (item.isDirectoryOnly || /_entry$|_plot_visit$|_dir$/.test(item.id)) continue;
        if (typeof item.getWorldPos === 'function') {
          const wp = item.getWorldPos();
          if (wp) {
            item.x = wp.x;
            item.y = wp.y;
            item.z = wp.z;
          }
        }
        const dy = Math.abs(pos.y - (item.y || 0));
        const maxDy = (item.isBoatSpot || item.isJetSpot || item.isDynamicEventSpot) ? 3.2 : 2.4;
        if (dy >= maxDy) continue;
        const rad = item.radius || 3.4;
        let d;
        if (item.bounds) {
          const b = item.bounds;
          if (pos.x < b.minX - rad || pos.x > b.maxX + rad || pos.z < b.minZ - rad || pos.z > b.maxZ + rad) continue;
          const cx = Math.max(b.minX, Math.min(b.maxX, pos.x));
          const cz = Math.max(b.minZ, Math.min(b.maxZ, pos.z));
          d = Math.hypot(pos.x - cx, pos.z - cz);
        } else {
          const dx = pos.x - item.x;
          const dz = pos.z - item.z;
          if (Math.abs(dx) >= rad || Math.abs(dz) >= rad) continue;
          d = Math.hypot(dx, dz);
        }
        const prio = item.isDynamicEventSpot ? 2 : (item.isZoneFallback ? 0 : 1);
        if (
          d < rad &&
          (prio > bestPriority || (prio === bestPriority && d < bestDist))
        ) {
          bestPriority = prio;
          bestDist = d;
          best = {
            kind: 'object',
            id: item.id,
            title: item.title || item.prompt || 'Interact',
            actions: decorateDiningActions(item),
            object: item,
          };
        }
      }
      return best;
    }

    function getById(interactId) {
      syncCastleSpots();
      if (typeof interactId === 'string' && interactId.indexOf('npc_') === 0) {
        const npcId = interactId.slice(4);
        for (let i = 0; i < actors.length; i++) {
          const act = actors[i];
          if (act.id === npcId) {
            return {
              kind: 'actor',
              id: act.id,
              actor: act,
              title: act.prompt,
              actions: [
                {
                  id: 'talk_' + act.id,
                  label: act.prompt,
                  hint: 'Stop and hold genuine conversation',
                  instant: true,
                  onInstant: act.onInteract,
                },
              ],
            };
          }
        }
      }
      const item = catalog[interactId];
      if (!item) return null;
      return {
        kind: 'object',
        id: item.id,
        title: item.title || item.prompt || 'Interact',
        actions: decorateDiningActions(item),
        object: item,
      };
    }

    function listQuickShortcuts() {
      if (castle && Array.isArray(castle.shortcuts) && castle.shortcuts.length) {
        return castle.shortcuts;
      }
      return Object.values(catalog).slice(0, 12);
    }

    function extractBedNumber(item) {
      if (item.id === 'canopy_bed') return 4;
      const m = item.id.match(/^bed_(\d+)$/);
      return m ? parseInt(m[1], 10) : 99;
    }

    function extractNumSuffix(id) {
      const m = String(id).match(/(\d+)$/);
      return m ? parseInt(m[1], 10) : 99;
    }

    function listByCategory(category) {
      syncCastleSpots();
      const all = Object.values(catalog);
      if (category === 'bedrooms') {
        return all
          .filter(function (it) {
            return it.category === 'bedrooms' && (it.id === 'canopy_bed' || /^bed_\d+$/.test(it.id) || it.id === 'bed_hotel_vip');
          })
          .sort(function (a, b) {
            return extractBedNumber(a) - extractBedNumber(b);
          });
      }
      if (category === 'toilets') {
        return all
          .filter(function (it) {
            return it.category === 'toilets' && !/^cot_|^mid_house_|^mansionette_|^farm_/.test(it.id);
          })
          .sort(function (a, b) {
            if ((a.floor || 0) !== (b.floor || 0)) return (a.floor || 0) - (b.floor || 0);
            return extractNumSuffix(a.id) - extractNumSuffix(b.id);
          });
      }
      if (category === 'living') {
        return all
          .filter(function (it) {
            return it.category === 'living';
          })
          .sort(function (a, b) {
            return (a.floor || 0) - (b.floor || 0);
          });
      }
      if (category === 'floors') {
        return all
          .filter(function (it) {
            return it.category === 'floors';
          })
          .sort(function (a, b) {
            return (a.floor || 0) - (b.floor || 0);
          });
      }
      if (category === 'schools') {
        return all.filter(function (it) {
          return it.category === 'schools';
        });
      }
      if (category === 'town') {
        const dir = castle && Array.isArray(castle.townDirectory) ? castle.townDirectory : [];
        const civic = dir.filter(function (it) {
          return it && (it.category === 'town' || it.id === 'azure_pool_swim');
        });
        const oceanIds = {
          riviera_royal_yacht: true,
          riviera_marina_dock: true,
          riviera_beach_club: true,
          riviera_coral_cove: true,
          ile_dor_island: true,
          lighthouse_island: true,
          riviera_ocean_swim: true,
          riviera_rowboat_west: true,
        };
        const marine = all.filter(function (it) {
          return Boolean(oceanIds[it.id]);
        });
        const cars = all.filter(function (it) {
          return /_car$/.test(it.id);
        });
        const seen = new Set();
        return civic.concat(marine, cars).filter(function (it) {
          if (!it || seen.has(it.id)) return false;
          seen.add(it.id);
          return true;
        });
      }
      if (category === 'cottages') {
        const midHouses = all
          .filter(function (it) {
            return /^mid_house_\d+_plot_visit$/.test(it.id);
          })
          .sort(function (a, b) {
            return extractNumSuffix(a.id.replace('_plot_visit', '')) - extractNumSuffix(b.id.replace('_plot_visit', ''));
          });
        const mans = all
          .filter(function (it) {
            return /^mansionette_\d+_plot_visit$/.test(it.id);
          })
          .sort(function (a, b) {
            return extractNumSuffix(a.id.replace('_plot_visit', '')) - extractNumSuffix(b.id.replace('_plot_visit', ''));
          });
        const cots = all
          .filter(function (it) {
            return it.category === 'cottages_list';
          })
          .sort(function (a, b) {
            return extractNumSuffix(a.id.replace('_dir', '')) - extractNumSuffix(b.id.replace('_dir', ''));
          });
        return midHouses.concat(mans, cots);
      }
      if (category === 'gardens') {
        return all.filter(function (it) {
          return it.category === 'gardens';
        });
      }
      return listQuickShortcuts();
    }

    return {
      getNearest: getNearest,
      getById: getById,
      runAction: runAction,
      stopActivity: stopActivity,
      getActiveActivity: function () {
        return activeActivity;
      },
      listQuickShortcuts: listQuickShortcuts,
      listByCategory: listByCategory,
      orderFood: orderFood,
      sitAndEatNearestTable: sitAndEatNearestTable,
      drinkSipHere: drinkSipHere,
      upsertDynamicSpot: upsertDynamicSpot,
      removeDynamicSpot: removeDynamicSpot,
      shopping: shopping,
      getCatalogCount: function () {
        return Object.keys(catalog).length;
      },
    };
  }

  function buildFridgeActions(spotId, fridgeName) {
    const idPrefix = String(spotId || 'fridge');
    const title = fridgeName || 'Refrigerator';
    return [
      {
        id: idPrefix + '_leftovers',
        label: 'Grab Leftover Herb Roast & Brioche',
        hint: 'Carry hot leftover plate to any dining table or sofa (+52 Food, +10 Fun)',
        instant: true,
        onInstant: function (actCtx) {
          if (actCtx && actCtx.orderFood) {
            actCtx.orderFood({
              id: idPrefix + '_roast',
              name: 'Leftover Herb Roast & Brioche',
              cost: 0,
              nutrition: 52,
              fun: 10,
              plateHex: 0xd97706,
              soupHex: 0x92400e,
              drinkHex: 0xb45309,
              mode: 'home',
            }, actCtx);
          }
        },
      },
      {
        id: idPrefix + '_parfait',
        label: 'Grab Chilled Berry Yogurt Parfait',
        hint: 'Carry fresh cold bowl in hand & eat seated anywhere (+32 Food, +12 Fun)',
        instant: true,
        onInstant: function (actCtx) {
          if (actCtx && actCtx.orderFood) {
            actCtx.orderFood({
              id: idPrefix + '_parfait_tray',
              name: 'Berry Yogurt Parfait',
              cost: 0,
              nutrition: 32,
              fun: 12,
              plateHex: 0xf472b6,
              soupHex: 0xfef3c7,
              drinkHex: 0xfb7185,
              mode: 'pastry',
            }, actCtx);
          }
        },
      },
      {
        id: idPrefix + '_smoothie',
        label: 'Pour Chilled Orchard Berry Smoothie',
        hint: 'Carry frosty cup — sip standing or seated at table (+22 Food, +14 Fun)',
        instant: true,
        onInstant: function (actCtx) {
          if (actCtx && actCtx.orderFood) {
            actCtx.orderFood({
              id: idPrefix + '_smoothie_cup',
              name: 'Orchard Berry Smoothie',
              cost: 0,
              nutrition: 22,
              fun: 14,
              drinkHex: 0xe11d48,
              mode: 'drink',
            }, actCtx);
          }
        },
      },
      {
        id: idPrefix + '_iced_coffee',
        label: 'Pour Iced Vanilla Espresso',
        hint: 'Carry chilled glass & sip anywhere (+16 Food, +16 Fun)',
        instant: true,
        onInstant: function (actCtx) {
          if (actCtx && actCtx.orderFood) {
            actCtx.orderFood({
              id: idPrefix + '_iced_coffee_cup',
              name: 'Iced Vanilla Espresso',
              cost: 0,
              nutrition: 16,
              fun: 16,
              drinkHex: 0x78350f,
              mode: 'drink',
            }, actCtx);
          }
        },
      },
      {
        id: idPrefix + '_quick_snack',
        label: 'Have Quick Snack by ' + title,
        hint: 'Instant hunger boost (+22 Food, +6 Fun)',
        instant: true,
        onInstant: function (actCtx) {
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hunger: 22, fun: 6 });
          if (window.CrownAudio) window.CrownAudio.playMealChime && window.CrownAudio.playMealChime();
          if (actCtx && actCtx.toast) actCtx.toast('Had a quick snack from the fridge! (+22 Food)');
        },
      },
    ];
  }

  window.CrownInteract = {
    createManager: createInteractionManager,
    buildFridgeActions: buildFridgeActions,
  };
})();
