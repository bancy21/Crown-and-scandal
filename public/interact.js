(function () {
  'use strict';

  function createInteractionManager(opts) {
    const game = opts.game || window.CrownGame;
    const playerCtrl = opts.playerCtrl;
    const castle = opts.castle;
    const actors = opts.actors || [];
    const onStateChange = opts.onStateChange || function () {};
    const toast = opts.toast || function (m) { if (game && game.toast) game.toast(m); };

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

    function stopActivity(silent) {
      if (!activeActivity) return;
      if (castle && typeof castle.setShowerActive === 'function') {
        castle.setShowerActive(false);
      }
      activeActivity = null;
      if (playerCtrl) {
        playerCtrl.clearActivityPose(true);
      }
      if (!silent) {
        onStateChange(null);
      }
    }

    function startPose(spec) {
      if (!spec || !playerCtrl) return;
      stopActivity(true);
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
          if (castle && typeof castle.setShowerActive === 'function') {
            castle.setShowerActive(false);
          }
          activeActivity = null;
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

    function decorateDiningActions(item) {
      if (!item || !Array.isArray(item.actions)) return item ? item.actions : [];
      const carried = (game && game.carriedFood) || (playerCtrl && playerCtrl.getCarryingFood ? playerCtrl.getCarryingFood() : null);
      const baseDining = item.actions.find(function (a) {
        return a && (a.pose === 'eat' || a.pose === 'sit') && a.anchor;
      });
      let list = item.actions;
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
      if (action.instant && typeof action.onInstant === 'function') {
        action.onInstant({
          game: game,
          playerCtrl: playerCtrl,
          castle: castle,
          toast: toast,
          startPose: startPose,
          orderFood: orderFood,
          sitAndEatNearestTable: sitAndEatNearestTable,
        });
        return;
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
            title: item.title,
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
        title: item.title,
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
      upsertDynamicSpot: upsertDynamicSpot,
      removeDynamicSpot: removeDynamicSpot,
      getCatalogCount: function () {
        return Object.keys(catalog).length;
      },
    };
  }

  window.CrownInteract = {
    createManager: createInteractionManager,
  };
})();
