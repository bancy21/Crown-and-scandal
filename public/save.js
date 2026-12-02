(function () {
  'use strict';

  window.CrownGame = window.CrownGame || {};

  const STORAGE_KEY = 'crown_scandal_save_v1';
  const STORAGE_ARCHIVE_KEY = 'crown_scandal_households_v1';
  let autoSaveTimer = 0;

  function makeHouseholdId() {
    return 'hh_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
  }

  function defaultWorldState() {
    return {
      zone: 'Versailles Courtyard',
      day: 1,
      hour: 10.5,
      playerPos: { x: 0, y: 0, z: 15 },
      playerYaw: Math.PI * 0.88,
      cameraYaw: 0,
      cameraPitch: 0.24,
      cameraDist: 6.6,
      cameraMode: 'follow',
      timeScale: 1,
      season: 'spring',
      seasonOverride: null,
      securityMode: 'royal',
      hostedEventsCount: 0,
    };
  }

  function ensureStateDefaults() {
    const g = window.CrownGame;
    if (!g.household) g.household = { houseName: '', homeland: '', allowance: 0 };
    if (g.household.houseName && !g.household.id) {
      g.household.id = 'hh_' + (g.household.foundedAt || 'legacy_' + String(g.household.houseName).toLowerCase().replace(/[^a-z0-9]/g, ''));
    }
    if (!Array.isArray(g.roster)) g.roster = [];
    if (!g.needs) {
      g.needs = {
        hunger: 92,
        energy: 95,
        hygiene: 96,
        fun: 88,
        composure: 94,
        mood: 'Poised',
      };
    }
    if (!g.reputation) {
      g.reputation = {
        clout: 50,
        scandal: 0,
        rank: 'Crown Heiress',
        queenMotherFavour: 60,
      };
    }
    if (!g.dynasty) g.dynasty = { members: [], alliances: [] };
    if (!g.structures) g.structures = { customBuildings: [], routes: [] };
    if (!g.world) {
      g.world = defaultWorldState();
    } else {
      const def = defaultWorldState();
      g.world = Object.assign({}, def, g.world);
      if (!g.world.playerPos || typeof g.world.playerPos.x !== 'number') {
        g.world.playerPos = Object.assign({}, def.playerPos);
      }
    }
    if (!Array.isArray(g.gossipLog)) g.gossipLog = [];
    if (!Array.isArray(g.ownedProperties) || !g.ownedProperties.length) {
      g.ownedProperties = ['palace'];
    } else if (g.ownedProperties.indexOf('palace') === -1) {
      g.ownedProperties.unshift('palace');
    }
    if (!g.homePropertyId || g.ownedProperties.indexOf(g.homePropertyId) === -1) {
      g.homePropertyId = 'palace';
    }
    return g;
  }

  function buildPayload() {
    const g = ensureStateDefaults();
    return {
      version: g.version || '0.1.0',
      savedAt: Date.now(),
      household: g.household,
      princess: g.princess || null,
      roster: g.roster || [],
      needs: g.needs,
      money: Number(g.money || 0),
      reputation: g.reputation,
      dynasty: g.dynasty,
      structures: g.structures,
      ownedProperties: g.ownedProperties,
      homePropertyId: g.homePropertyId,
      world: g.world,
      gossipLog: (g.gossipLog || []).slice(0, 24),
    };
  }

  function readArchiveRaw() {
    try {
      const raw = localStorage.getItem(STORAGE_ARCHIVE_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.filter(function (x) { return x && x.household && x.household.houseName; }) : [];
    } catch (_) {
      return [];
    }
  }

  function writeArchiveRaw(arr) {
    try {
      localStorage.setItem(STORAGE_ARCHIVE_KEY, JSON.stringify((arr || []).slice(0, 12)));
    } catch (_) {}
  }

  function normalizeArchivedPayload(item) {
    if (!item || !item.household || !item.household.houseName) return null;
    if (!item.household.id) {
      item.household.id = 'hh_' + (item.household.foundedAt || 'legacy_' + String(item.household.houseName).toLowerCase().replace(/[^a-z0-9]/g, ''));
    }
    return item;
  }

  function upsertArchive(payload) {
    const clean = normalizeArchivedPayload(payload);
    if (!clean) return;
    const list = readArchiveRaw().map(normalizeArchivedPayload).filter(Boolean);
    const idx = list.findIndex(function (entry) {
      return entry.household.id === clean.household.id;
    });
    if (idx !== -1) {
      list.splice(idx, 1);
    }
    list.unshift(clean);
    writeArchiveRaw(list);
  }

  function applyPayloadToGame(data) {
    const g = window.CrownGame;
    g.household = data.household ? Object.assign({}, data.household) : { houseName: '', homeland: '', allowance: 0 };
    g.princess = data.princess || null;
    g.roster = Array.isArray(data.roster) ? data.roster : [];
    g.needs = data.needs ? Object.assign({}, data.needs) : { hunger: 92, energy: 95, hygiene: 96, fun: 88, composure: 94, mood: 'Poised' };
    g.money = typeof data.money === 'number' ? data.money : 0;
    g.reputation = data.reputation ? Object.assign({}, data.reputation) : { clout: 50, scandal: 0, rank: 'Crown Heiress', queenMotherFavour: 60 };
    g.dynasty = data.dynasty ? Object.assign({}, data.dynasty) : { members: [], alliances: [] };
    g.structures = data.structures ? Object.assign({}, data.structures) : { customBuildings: [], routes: [] };
    g.ownedProperties = Array.isArray(data.ownedProperties) ? data.ownedProperties.slice() : ['palace'];
    g.homePropertyId = typeof data.homePropertyId === 'string' ? data.homePropertyId : 'palace';
    g.world = data.world ? Object.assign(defaultWorldState(), data.world) : defaultWorldState();
    g.gossipLog = Array.isArray(data.gossipLog) ? data.gossipLog.slice() : [];
    g.saveExists = Boolean(g.household && g.household.houseName);
    ensureStateDefaults();
  }

  function save(silent) {
    try {
      const g = ensureStateDefaults();
      if (g.household && g.household.houseName) {
        g.saveExists = true;
      }
      const payload = buildPayload();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      if (g.saveExists) {
        upsertArchive(payload);
      }
      if (window.CrownMenu && typeof window.CrownMenu.refreshSummary === 'function') {
        window.CrownMenu.refreshSummary();
      }
      if (!silent && typeof g.toast === 'function') {
        g.toast('Dynasty saved');
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const archived = readArchiveRaw().map(normalizeArchivedPayload).filter(Boolean);
        if (archived.length > 0) {
          applyPayloadToGame(archived[0]);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(archived[0]));
          return gSaveLoaded();
        }
        ensureStateDefaults();
        return false;
      }
      const data = JSON.parse(raw);
      applyPayloadToGame(data);
      if (window.CrownGame.saveExists) {
        upsertArchive(buildPayload());
      }
      return window.CrownGame.saveExists;
    } catch (_) {
      ensureStateDefaults();
      return false;
    }
    function gSaveLoaded() {
      return Boolean(window.CrownGame.saveExists);
    }
  }

  function listHouseholds() {
    const g = ensureStateDefaults();
    if (g.saveExists && g.household && g.household.houseName) {
      upsertArchive(buildPayload());
    }
    return readArchiveRaw().map(normalizeArchivedPayload).filter(Boolean);
  }

  function switchHousehold(householdId) {
    const g = ensureStateDefaults();
    if (g.saveExists && g.household && g.household.houseName && g.household.id !== householdId) {
      save(true);
    }
    const list = readArchiveRaw().map(normalizeArchivedPayload).filter(Boolean);
    const target = list.find(function (entry) {
      return entry.household.id === householdId;
    });
    if (!target) return false;
    applyPayloadToGame(target);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(target));
    } catch (_) {}
    upsertArchive(target);
    if (window.CrownMenu && typeof window.CrownMenu.refreshSummary === 'function') {
      window.CrownMenu.refreshSummary();
    }
    return true;
  }

  function deleteHousehold(householdId) {
    const g = ensureStateDefaults();
    const nextList = readArchiveRaw()
      .map(normalizeArchivedPayload)
      .filter(function (entry) {
        return entry && entry.household.id !== householdId;
      });
    writeArchiveRaw(nextList);
    if (g.household && g.household.id === householdId) {
      if (nextList.length > 0) {
        applyPayloadToGame(nextList[0]);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList[0]));
        } catch (_) {}
      } else {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch (_) {}
        g.saveExists = false;
        g.household = { houseName: '', homeland: '', allowance: 0 };
        g.princess = null;
        g.roster = [];
        g.money = 0;
        g.ownedProperties = ['palace'];
        g.homePropertyId = 'palace';
        g.world = defaultWorldState();
        g.gossipLog = [];
        ensureStateDefaults();
      }
    }
    if (window.CrownMenu && typeof window.CrownMenu.refreshSummary === 'function') {
      window.CrownMenu.refreshSummary();
    }
    return true;
  }

  function startNewHouseholdDraft() {
    const g = ensureStateDefaults();
    if (g.saveExists && g.household && g.household.houseName) {
      save(true);
    }
    g.saveExists = false;
    g.household = { houseName: '', homeland: '', allowance: 0 };
    g.princess = null;
    g.roster = [];
    g.money = 0;
    g.reputation = {
      clout: 50,
      scandal: 0,
      rank: 'Crown Heiress',
      queenMotherFavour: 60,
    };
    g.dynasty = { members: [], alliances: [] };
    g.structures = { customBuildings: [], routes: [] };
    g.ownedProperties = ['palace'];
    g.homePropertyId = 'palace';
    g.world = defaultWorldState();
    g.gossipLog = [];
    ensureStateDefaults();
  }

  function reset() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(STORAGE_ARCHIVE_KEY);
    } catch (_) {}
    const g = window.CrownGame;
    g.saveExists = false;
    g.household = { houseName: '', homeland: '', allowance: 0 };
    g.princess = null;
    g.roster = [];
    g.money = 0;
    g.ownedProperties = ['palace'];
    g.homePropertyId = 'palace';
    g.world = defaultWorldState();
    g.gossipLog = [];
    ensureStateDefaults();
    if (window.CrownMenu && typeof window.CrownMenu.refreshSummary === 'function') {
      window.CrownMenu.refreshSummary();
    }
  }

  function formatCrowns(amount) {
    return '₡' + Math.round(Number(amount || 0)).toLocaleString('en-US');
  }

  function grantAllowanceIfNewWeek(prevDay, nextDay) {
    const g = ensureStateDefaults();
    const prevWeek = Math.floor((prevDay - 1) / 7);
    const nextWeek = Math.floor((nextDay - 1) / 7);
    if (nextWeek > prevWeek && g.household && g.household.allowance > 0) {
      g.money = Number(g.money || 0) + Number(g.household.allowance);
      if (typeof g.toast === 'function') {
        g.toast('Weekly Royal Allowance: +' + formatCrowns(g.household.allowance));
      }
      save(true);
    }
  }

  function startAutoSave() {
    if (autoSaveTimer) clearInterval(autoSaveTimer);
    autoSaveTimer = setInterval(function () {
      if (window.CrownGame && window.CrownGame.saveExists) {
        save(true);
      }
    }, 20000);
  }

  ensureStateDefaults();
  load();
  startAutoSave();

  window.addEventListener('pagehide', function () {
    if (window.CrownGame && window.CrownGame.saveExists) {
      save(true);
    }
  });

  window.CrownSave = {
    STORAGE_KEY: STORAGE_KEY,
    STORAGE_ARCHIVE_KEY: STORAGE_ARCHIVE_KEY,
    makeHouseholdId: makeHouseholdId,
    defaultWorldState: defaultWorldState,
    ensureStateDefaults: ensureStateDefaults,
    save: save,
    load: load,
    reset: reset,
    listHouseholds: listHouseholds,
    switchHousehold: switchHousehold,
    deleteHousehold: deleteHousehold,
    startNewHouseholdDraft: startNewHouseholdDraft,
    formatCrowns: formatCrowns,
    grantAllowanceIfNewWeek: grantAllowanceIfNewWeek,
  };
})();

