(function () {
  'use strict';

  window.CrownGame = window.CrownGame || {};

  function injectPhoneStyles() {
    if (document.getElementById('crown-phone-styles')) return;
    const st = document.createElement('style');
    st.id = 'crown-phone-styles';
    st.textContent = `
      .cphone-overlay {
        position: fixed;
        inset: 0;
        z-index: 48;
        display: none;
        align-items: center;
        justify-content: flex-end;
        padding: 14px 16px calc(16px + env(safe-area-inset-bottom));
        background: rgba(12, 8, 14, 0.36);
        backdrop-filter: blur(4px);
      }
      .cphone-overlay.open {
        display: flex;
      }
      @media (max-width: 640px) {
        .cphone-overlay {
          justify-content: center;
          padding: 10px;
        }
      }
      .cphone-device {
        width: min(362px, 95vw);
        height: min(675px, 88vh);
        border-radius: 42px;
        padding: 11px;
        background: linear-gradient(155deg, #2b2229 0%, #140f13 55%, #342830 100%);
        border: 2.5px solid #d4af55;
        box-shadow: 0 28px 68px rgba(10, 6, 12, 0.58), inset 0 0 0 2px rgba(255, 240, 195, 0.16);
        display: flex;
        flex-direction: column;
        position: relative;
        font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
        user-select: none;
      }
      .cphone-screen {
        flex: 1;
        min-height: 0;
        border-radius: 32px;
        overflow: hidden;
        background: linear-gradient(180deg, #fff9f2 0%, #f7efe5 100%);
        display: flex;
        flex-direction: column;
        position: relative;
        color: #1f161b;
      }
      .cphone-screen.dark-mode {
        background: linear-gradient(180deg, #1b141b 0%, #110c12 100%);
        color: #fdf7ef;
      }
      .cphone-statusbar {
        height: 30px;
        padding: 6px 18px 2px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 11px;
        font-weight: 700;
        flex-shrink: 0;
        position: relative;
      }
      .cphone-island {
        position: absolute;
        left: 50%;
        top: 6px;
        transform: translateX(-50%);
        width: 92px;
        height: 19px;
        border-radius: 12px;
        background: #0d090b;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding-right: 7px;
      }
      .cphone-cam-lens {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 35%, #3b82f6, #0f172a 70%);
      }
      .cphone-toprow {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 8px 14px 7px;
        border-bottom: 1px solid rgba(184, 137, 56, 0.22);
        background: rgba(255, 252, 247, 0.86);
        flex-shrink: 0;
      }
      .cphone-screen.dark-mode .cphone-toprow {
        background: rgba(28, 20, 26, 0.86);
        border-bottom-color: rgba(212, 175, 85, 0.24);
      }
      .cphone-title {
        font-size: 14.5px;
        font-weight: 800;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .cphone-icon-btn {
        border: 1px solid rgba(184, 137, 56, 0.36);
        background: #ffffff;
        color: #241920;
        border-radius: 10px;
        padding: 4px 9px;
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
        flex-shrink: 0;
      }
      .cphone-screen.dark-mode .cphone-icon-btn {
        background: rgba(255, 255, 255, 0.12);
        color: #fff6e6;
      }
      .cphone-body {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        padding: 10px 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .cphone-dock {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 4px;
        padding: 6px 8px 8px;
        border-top: 1px solid rgba(184, 137, 56, 0.22);
        background: rgba(255, 251, 245, 0.94);
        flex-shrink: 0;
      }
      .cphone-screen.dark-mode .cphone-dock {
        background: rgba(24, 17, 22, 0.96);
        border-top-color: rgba(212, 175, 85, 0.22);
      }
      .cphone-tab-btn {
        position: relative;
        border: none;
        background: transparent;
        color: #6b5660;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        padding: 4px 2px;
        border-radius: 10px;
        font-size: 9.5px;
        font-weight: 700;
        cursor: pointer;
      }
      .cphone-tab-btn.active {
        color: #9e6e1c;
        background: rgba(212, 175, 85, 0.16);
      }
      .cphone-tab-ico {
        font-size: 15px;
        line-height: 1;
      }
      .cphone-badge {
        position: absolute;
        top: 1px;
        right: 8px;
        min-width: 15px;
        height: 15px;
        padding: 0 4px;
        border-radius: 8px;
        background: #e11d48;
        color: #ffffff;
        font-size: 9px;
        font-weight: 800;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .cphone-homebar-wrap {
        padding: 4px 0 6px;
        display: flex;
        justify-content: center;
        flex-shrink: 0;
        background: rgba(255, 251, 245, 0.94);
      }
      .cphone-screen.dark-mode .cphone-homebar-wrap {
        background: rgba(24, 17, 22, 0.96);
      }
      .cphone-homebar {
        width: 108px;
        height: 4px;
        border-radius: 4px;
        background: rgba(55, 42, 48, 0.34);
      }
      .cphone-screen.dark-mode .cphone-homebar {
        background: rgba(255, 245, 225, 0.34);
      }
      .cphone-hero-clock {
        text-align: center;
        padding: 10px 8px 6px;
        background: linear-gradient(135deg, #2a1d26 0%, #4b2d3c 100%);
        color: #fff6e8;
        border-radius: 18px;
        border: 1px solid rgba(212, 175, 85, 0.48);
      }
      .cphone-hero-time {
        font-size: 28px;
        font-weight: 800;
        letter-spacing: -0.02em;
      }
      .cphone-hero-sub {
        font-size: 11px;
        color: #f3cd69;
        font-weight: 600;
      }
      .cphone-app-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 9px;
      }
      .cphone-app-tile {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        padding: 10px 6px;
        border-radius: 15px;
        background: #ffffff;
        border: 1px solid rgba(184, 137, 56, 0.28);
        box-shadow: 0 4px 12px rgba(32, 18, 24, 0.06);
        cursor: pointer;
        font-size: 11px;
        font-weight: 700;
        color: #241920;
      }
      .cphone-app-ico {
        width: 38px;
        height: 38px;
        border-radius: 11px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 19px;
        color: #ffffff;
      }
      .cphone-card {
        padding: 10px 11px;
        border-radius: 14px;
        background: #ffffff;
        border: 1px solid rgba(184, 137, 56, 0.26);
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .cphone-thread-row {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 9px 10px;
        border-radius: 14px;
        background: #ffffff;
        border: 1px solid rgba(184, 137, 56, 0.24);
        cursor: pointer;
        text-align: left;
      }
      .cphone-avatar {
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: linear-gradient(135deg, #c99a44, #8b5d1e);
        color: #fffaf2;
        font-weight: 800;
        font-size: 13px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .cphone-thread-meta {
        flex: 1;
        min-width: 0;
      }
      .cphone-thread-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 6px;
      }
      .cphone-thread-name {
        font-size: 12.5px;
        font-weight: 800;
        color: #241920;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .cphone-thread-time {
        font-size: 10px;
        color: #826d77;
        flex-shrink: 0;
      }
      .cphone-thread-prev {
        font-size: 11px;
        color: #5f4c55;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        margin-top: 2px;
      }
      .cphone-unread-dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #2563eb;
        flex-shrink: 0;
      }
      .cphone-chat-msgs {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 7px;
        padding-right: 2px;
      }
      .cphone-bubble {
        max-width: 84%;
        padding: 8px 11px;
        border-radius: 16px;
        font-size: 12px;
        line-height: 1.38;
        word-break: break-word;
        user-select: text;
      }
      .cphone-bubble.me {
        align-self: flex-end;
        background: linear-gradient(135deg, #c6933b, #9c6b1c);
        color: #fffdf9;
        border-bottom-right-radius: 4px;
      }
      .cphone-bubble.them {
        align-self: flex-start;
        background: #ffffff;
        color: #241920;
        border: 1px solid rgba(184, 137, 56, 0.28);
        border-bottom-left-radius: 4px;
      }
      .cphone-bubble-time {
        font-size: 9px;
        opacity: 0.72;
        margin-top: 3px;
      }
      .cphone-invite-inline {
        margin-top: 6px;
        padding: 8px 9px;
        border-radius: 12px;
        background: #fff7e6;
        border: 1px solid rgba(184, 137, 56, 0.48);
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .cphone-quick-chips {
        display: flex;
        gap: 5px;
        overflow-x: auto;
        padding: 3px 0;
        flex-shrink: 0;
      }
      .cphone-chip-btn {
        border: 1px solid rgba(184, 137, 56, 0.36);
        background: #ffffff;
        color: #5b3f16;
        border-radius: 12px;
        padding: 4px 8px;
        font-size: 10.5px;
        font-weight: 700;
        white-space: nowrap;
        cursor: pointer;
      }
      .cphone-composer {
        display: flex;
        gap: 6px;
        align-items: center;
        padding-top: 4px;
        flex-shrink: 0;
      }
      .cphone-input {
        flex: 1;
        min-width: 0;
        min-height: 35px;
        border-radius: 18px;
        border: 1px solid rgba(184, 137, 56, 0.45);
        background: #ffffff;
        color: #241920;
        padding: 6px 12px;
        font-size: 12.5px;
        font-family: inherit;
        outline: none;
      }
      .cphone-input:focus {
        border-color: #9e6e1c;
        box-shadow: 0 0 0 2px rgba(212, 175, 85, 0.25);
      }
      .cphone-send-btn {
        min-height: 35px;
        padding: 0 13px;
        border-radius: 18px;
        border: none;
        background: linear-gradient(135deg, #c6933b, #9c6b1c);
        color: #fffdf9;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
      }
      .cphone-btn-sm {
        padding: 5px 10px;
        border-radius: 9px;
        border: 1px solid rgba(184, 137, 56, 0.42);
        background: #fff9ef;
        color: #241920;
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
      }
      .cphone-btn-sm.primary {
        background: linear-gradient(135deg, #c6933b, #9c6b1c);
        border-color: #8f6219;
        color: #fffdf9;
      }
      .cphone-btn-sm.danger {
        background: #e11d48;
        border-color: #be123c;
        color: #ffffff;
      }
      .cphone-call-stage {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        padding: 20px 14px 16px;
        text-align: center;
      }
      .cphone-call-pulse {
        width: 78px;
        height: 78px;
        border-radius: 50%;
        background: linear-gradient(135deg, #d4af55, #9c6b1c);
        color: #ffffff;
        font-size: 26px;
        font-weight: 800;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 0 0 10px rgba(212, 175, 85, 0.22);
      }
      .cphone-keypad {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 7px;
      }
      .cphone-key {
        min-height: 40px;
        border-radius: 12px;
        border: 1px solid rgba(184, 137, 56, 0.34);
        background: #ffffff;
        color: #241920;
        font-size: 14px;
        font-weight: 800;
        cursor: pointer;
      }
      .cphone-hud-badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 16px;
        height: 16px;
        padding: 0 4px;
        margin-left: 4px;
        border-radius: 9px;
        background: #e11d48;
        color: #ffffff;
        font-size: 9.5px;
        font-weight: 800;
      }
    `;
    document.head.appendChild(st);
  }

  function createPhoneController(opts) {
    injectPhoneStyles();
    const cfg = opts || {};
    const game = cfg.game || window.CrownGame;
    const actors = cfg.actors || [];
    const shell = cfg.shell || document.body;
    const getRelScore = cfg.getRelScore || function () { return 50; };
    const addRelScore = cfg.addRelScore || function () {};
    const summonActor = cfg.summonActor || function () {};
    const acceptInviteCallback = cfg.onAcceptInvite || function () {};
    const openEventPlanner = cfg.onOpenEventPlanner || function () {};
    const launchPartyHere = cfg.onLaunchPartyHere || function () {};
    const openChauffeur = cfg.onOpenChauffeur || function () {};
    const runSelfiePose = cfg.onRunSelfie || function () {};
    const onUnreadChanged = cfg.onUnreadChanged || function () {};
    const toast = cfg.toast || function () {};
    const formatClockFn = cfg.formatClock || function (h) {
      const h24 = ((Math.floor(h) % 24) + 24) % 24;
      const mins = Math.floor((h - Math.floor(h)) * 60);
      const ampm = h24 >= 12 ? 'PM' : 'AM';
      const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
      return h12 + ':' + (mins < 10 ? '0' : '') + mins + ' ' + ampm;
    };

    function ensureData() {
      if (!game.phoneData || typeof game.phoneData !== 'object') {
        game.phoneData = { contacts: [], threads: {}, callLog: [], invites: [], seeded: false };
      }
      if (!Array.isArray(game.phoneData.contacts)) game.phoneData.contacts = [];
      if (!game.phoneData.threads || typeof game.phoneData.threads !== 'object') game.phoneData.threads = {};
      if (!Array.isArray(game.phoneData.callLog)) game.phoneData.callLog = [];
      if (!Array.isArray(game.phoneData.invites)) game.phoneData.invites = [];
      return game.phoneData;
    }

    function nowTag() {
      const d = (game.world && game.world.day) || 1;
      const h = (game.world && typeof game.world.hour === 'number') ? game.world.hour : 10.5;
      return 'Day ' + d + ' · ' + formatClockFn(h);
    }

    function makePhoneNumber(seedStr) {
      let hash = 0;
      const s = String(seedStr || 'royal');
      for (let i = 0; i < s.length; i++) hash = (hash * 31 + s.charCodeAt(i)) % 9000;
      const num = 1000 + Math.abs(hash);
      return '+33 6 55-' + String(num).padStart(4, '0');
    }

    function findActor(contactId) {
      return actors.find(function (a) { return a && a.id === contactId; }) || null;
    }

    function ensureContactForActor(act) {
      if (!act) return null;
      const pd = ensureData();
      let existing = pd.contacts.find(function (c) { return c.id === act.id; });
      if (!existing) {
        existing = {
          id: act.id,
          name: act.name || 'Friend',
          role: act.roleLabel || 'Riviera Resident',
          number: makePhoneNumber(act.id),
          gender: act.gender || 'female',
          ageGroup: act.ageGroup || 'adult',
          note: act.greetLine || '',
          custom: false,
          addedAt: Date.now(),
        };
        pd.contacts.push(existing);
      }
      return existing;
    }

    function addThreadMsg(contactId, msgObj) {
      const pd = ensureData();
      if (!Array.isArray(pd.threads[contactId])) pd.threads[contactId] = [];
      const entry = {
        id: 'm_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
        from: msgObj.from || 'them', // 'me' | 'them'
        text: msgObj.text || '',
        time: msgObj.time || nowTag(),
        unread: typeof msgObj.unread === 'boolean' ? msgObj.unread : (msgObj.from !== 'me'),
        inviteId: msgObj.inviteId || null,
        inviteVenue: msgObj.inviteVenue || null,
        actionBtn: msgObj.actionBtn || null, // { type: 'summon'|'party'|'chauffeur', label: string }
      };
      pd.threads[contactId].push(entry);
      if (pd.threads[contactId].length > 50) {
        pd.threads[contactId].shift();
      }
      return entry;
    }

    function seedInitialContactsAndTexts() {
      const pd = ensureData();
      if (pd.seeded) return;
      pd.seeded = true;

      const preferredIds = ['bff-camille', 'socialite-celeste', 'queen-mother-celestine', 'chauffeur-lucien', 'doctor-moreau', 'duke-alexandre', 'lady-vivienne'];
      const picked = [];
      preferredIds.forEach(function (pid) {
        const a = findActor(pid);
        if (a && picked.indexOf(a) === -1) picked.push(a);
      });
      if (picked.length < 6) {
        actors.forEach(function (a) {
          if (picked.length < 7 && a && a.ageGroup !== 'toddler' && (a.actorCategory === 'friend' || a.isRoyalFamily || a.role === 'chauffeur')) {
            if (picked.indexOf(a) === -1) picked.push(a);
          }
        });
      }
      picked.forEach(ensureContactForActor);

      const camille = picked[0];
      if (camille) {
        addThreadMsg(camille.id, {
          from: 'them',
          text: 'Sulsul! Wait till you hear what happened by the Riviera pier today. Text me anytime or tell me when you want to hang out!',
          unread: true,
        });
      }
      const celeste = picked[1];
      if (celeste) {
        addThreadMsg(celeste.id, {
          from: 'them',
          text: 'Are we hitting Villa Azure pool or Club Couronne tonight? Just text me "party" or "come over" whenever you\'re ready!',
          unread: true,
        });
      }
      const queenMother = picked[2];
      if (queenMother) {
        addThreadMsg(queenMother.id, {
          from: 'them',
          text: 'Courtiers await in the Throne Room whenever you choose to hear petitions today, darling. Do not forget your composure.',
          unread: false,
        });
      }
      if (window.CrownSave) window.CrownSave.save(true);
    }

    function getContactById(cid) {
      const pd = ensureData();
      let c = pd.contacts.find(function (x) { return x.id === cid; });
      if (!c) {
        const a = findActor(cid);
        if (a) c = ensureContactForActor(a);
      }
      return c || null;
    }

    function describeActorZone(act) {
      if (!act || !act.mesh) return 'out strolling the boulevard';
      const p = act.mesh.root.position;
      if (p.z < -85 && p.x < 0) return 'at the Royal High Courthouse';
      if (p.z < -85 && p.x >= 0) return 'at Police Precinct 1';
      if (p.x > 55 && p.z < -45) return 'over at Seoul Royal Medical Centre';
      if (p.x > 65 && p.z > 20 && p.z < 52) return 'around Club Couronne & Villa Azure';
      if (p.x > 92 && p.z > 28) return 'shopping inside Galerie Royale Mall';
      if (p.x > 90 && p.z >= -35 && p.z <= 28) return 'near Crown University & Hôtel Montieri';
      if (p.z > 58) return 'down by the Superyacht & Marina';
      if (p.x < -70) return 'out by Elmwood, Bakery Row & West Boulevard';
      return 'inside the Versailles Château Grounds';
    }

    function generateContextualReply(contact, userText) {
      const raw = String(userText || '').trim();
      const lower = raw.toLowerCase();
      const act = findActor(contact.id);
      const pd = ensureData();
      const pName = (game.princess && game.princess.firstName) || 'Your Highness';
      const rep = game.reputation || { clout: 50, scandal: 0 };
      const rel = act ? getRelScore(act) : 60;

      // Check if there is a pending invite from this contact
      const pendingInv = pd.invites.find(function (inv) { return inv.fromId === contact.id && inv.status === 'pending'; });

      let mood = 'friendly';
      let replyText = '';
      let actionBtn = null;
      let relDelta = 2;

      if (pendingInv && /\b(yes|yeah|yep|sure|ok|okay|omw|on my way|let'?s go|i'?m coming|accept|down)\b/.test(lower)) {
        pendingInv.status = 'accepted';
        mood = 'toast';
        relDelta = 6;
        replyText = 'Yay!! Grabbed a front table at ' + pendingInv.venue + ' — tap Accept & Go right here whenever you want me to whisk you over!';
        actionBtn = { type: 'accept_invite', inviteId: pendingInv.id, label: 'Go to ' + pendingInv.venue + ' Now' };
      } else if (pendingInv && /\b(no|nah|can'?t|cant|busy|later|pass|decline|sorry)\b/.test(lower)) {
        pendingInv.status = 'declined';
        mood = 'friendly';
        replyText = 'Totally fine! Rain check on ' + pendingInv.venue + ' — text me whenever you\'re free later.';
      } else if (/\b(come over|pull up|walk over|visit me|hang out|hangout|meet me|over here|join me|link up)\b/.test(lower)) {
        mood = 'toast';
        relDelta = 5;
        if (act) {
          act.isCompanion = true;
          summonActor(act, { follow: true, announce: true, distance: 1.65 });
          replyText = 'Say less, ' + pName + '! I am walking straight over to you right now!';
        } else {
          replyText = 'On my way to link up with you right now!';
        }
      } else if (/\b(party|dj|dance|karaoke|drinks|champagne|celebrate|turn up|bash|sleepover)\b/.test(lower)) {
        mood = 'toast';
        relDelta = 5;
        if (act) {
          act.isCompanion = true;
          summonActor(act, { follow: true, announce: false, distance: 1.8 });
        }
        replyText = 'Ooh yes, count me in!! Turn on the DJ music and tap Start Party Here — I\'m bringing champagne & gifts!';
        actionBtn = { type: 'party', label: 'Start Party & DJ Music Here' };
      } else if (/\b(car|ride|drive|chauffeur|pick me up|pickup|limo|roadster)\b/.test(lower)) {
        mood = 'royal';
        replyText = act && act.role === 'chauffeur'
          ? 'Your Royal Roadster is gleaming and ready, ' + pName + '! Where shall I drive you today?'
          : 'Just ping Chauffeur Lucien or tap Chauffeur Ride below if you want a luxury pickup!';
        actionBtn = { type: 'chauffeur', label: 'Call Chauffeur Ride' };
      } else if (/\b(tea|gossip|secret|scandal|drama|news|rumor|vivienne|court|petition|queen)\b/.test(lower)) {
        mood = 'gossip';
        relDelta = 3;
        const latestGossip = Array.isArray(game.gossipLog) && game.gossipLog[0] ? game.gossipLog[0].text : null;
        if ((rep.scandal || 0) >= 25) {
          replyText = 'Okay, just between us... the whole Riviera is talking about that ' + Math.round(rep.scandal) + '% scandal! ' + (act && act.gossipLine ? act.gossipLine : '');
        } else if (latestGossip) {
          replyText = 'Wait, did you see Crown Dispatch? "' + latestGossip + '" Everyone is buzzing about it!';
        } else {
          replyText = (act && act.gossipLine) || 'Word in the Grand Hall is everyone loves your ' + Math.round(rep.clout || 50) + '% Clout right now!';
        }
      } else if (/\b(love|miss|cute|pretty|handsome|gorgeous|crush|date|kiss|babe|honey|heart)\b/.test(lower)) {
        if (contact.ageGroup === 'child' || contact.ageGroup === 'toddler') {
          mood = 'friendly';
          replyText = 'Aww thank you! You\'re the coolest ever!';
        } else {
          mood = 'flirt';
          relDelta = 6;
          replyText = (act && act.flirtLine)
            ? 'Stop making me smile at my phone!! ' + act.flirtLine.replace(/\*[^*]+\*\s*/g, '')
            : 'Honestly you just made my whole day, ' + pName + '. When are we sneaking off together?';
        }
      } else if (/\b(where|location|spot|you at)\b/.test(lower)) {
        mood = 'friendly';
        replyText = 'Right now I\'m ' + describeActorZone(act) + '! Want me to come meet up with you?';
        if (act) actionBtn = { type: 'summon', label: 'Invite ' + contact.name.split('(')[0].trim() + ' Here' };
      } else if (/\b(how are you|wyd|what are you doing|up to|hows life|how\'s it going|sup|hey|hi|hello|morning|evening)\b/.test(lower)) {
        mood = 'friendly';
        const place = describeActorZone(act);
        const duty = (act && act.dutyLine) || 'just soaking in the Riviera breeze';
        replyText = 'Hey ' + pName + '! Currently ' + place + ' — ' + duty.charAt(0).toLowerCase() + duty.slice(1) + ' What about you?';
      } else if (/\b(thank|thanks|ty|thx|appreciate)\b/.test(lower)) {
        mood = 'friendly';
        relDelta = 3;
        replyText = 'Anytime for you, ' + pName + '! Always got your back.';
      } else if (/\b(bye|later|night|sleep|gn|cya)\b/.test(lower)) {
        mood = 'friendly';
        replyText = 'Talk soon, ' + pName + '! Text me anytime!';
      } else if (raw.indexOf('?') !== -1) {
        const cleanSnippet = raw.replace(/\?/g, '').split(/\s+/).slice(-4).join(' ');
        mood = 'friendly';
        replyText = rel >= 65
          ? 'Hmm about "' + cleanSnippet + '" — honestly I\'m totally with you on that! Want to catch up in person?'
          : 'Good question about "' + cleanSnippet + '"! I was actually just thinking about that near ' + describeActorZone(act).replace(/^at |^inside |^over at /, '') + '.';
      } else {
        const shortEcho = raw.split(/\s+/).slice(0, 6).join(' ');
        mood = 'friendly';
        replyText = rel >= 70
          ? 'Haha literally!! "' + shortEcho + '" — only you would text me that! Miss hanging with you!'
          : 'Got your text ("' + shortEcho + '")! Let me know if you want to grab drinks or hang out soon!';
      }

      if (act && relDelta) addRelScore(act, relDelta);
      return { text: replyText, mood: mood, actionBtn: actionBtn };
    }

    // ---- BUILD REALISTIC PHONE DOM ----
    const overlay = document.createElement('div');
    overlay.className = 'cphone-overlay';

    const device = document.createElement('div');
    device.className = 'cphone-device';

    const screen = document.createElement('div');
    screen.className = 'cphone-screen';

    const statusBar = document.createElement('div');
    statusBar.className = 'cphone-statusbar';
    const sbTime = document.createElement('span');
    sbTime.textContent = '10:30 AM';
    const island = document.createElement('div');
    island.className = 'cphone-island';
    const lens = document.createElement('div');
    lens.className = 'cphone-cam-lens';
    island.appendChild(lens);
    const sbRight = document.createElement('span');
    sbRight.textContent = '5G · 94%';
    statusBar.appendChild(sbTime);
    statusBar.appendChild(island);
    statusBar.appendChild(sbRight);

    const topRow = document.createElement('div');
    topRow.className = 'cphone-toprow';
    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'cphone-icon-btn';
    backBtn.textContent = '←';
    const topTitle = document.createElement('div');
    topTitle.className = 'cphone-title';
    topTitle.textContent = 'CouronnePhone';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'cphone-icon-btn';
    closeBtn.textContent = 'Close';
    topRow.appendChild(backBtn);
    topRow.appendChild(topTitle);
    topRow.appendChild(closeBtn);

    const body = document.createElement('div');
    body.className = 'cphone-body';

    const dock = document.createElement('div');
    dock.className = 'cphone-dock';

    const homeBarWrap = document.createElement('div');
    homeBarWrap.className = 'cphone-homebar-wrap';
    const homeBar = document.createElement('div');
    homeBar.className = 'cphone-homebar';
    homeBarWrap.appendChild(homeBar);

    screen.appendChild(statusBar);
    screen.appendChild(topRow);
    screen.appendChild(body);
    screen.appendChild(dock);
    screen.appendChild(homeBarWrap);
    device.appendChild(screen);
    overlay.appendChild(device);
    shell.appendChild(overlay);

    let isOpen = false;
    let currentView = 'home'; // 'home' | 'messages' | 'thread' | 'calls' | 'incall' | 'contacts' | 'addcontact' | 'invites' | 'music'
    let activeThreadId = null;
    let typingContactId = null;
    let activeCallState = null; // { contactId, name, number, phase: 'dialing'|'connected', sec: 0, muted: false, speaker: true, caption: '', timer: null }
    let dialDigits = '';

    function countUnreadMessages() {
      const pd = ensureData();
      let n = 0;
      Object.keys(pd.threads).forEach(function (cid) {
        const list = pd.threads[cid];
        if (Array.isArray(list)) {
          list.forEach(function (m) { if (m && m.unread) n++; });
        }
      });
      return n;
    }

    function countPendingInvites() {
      const pd = ensureData();
      return pd.invites.filter(function (i) { return i && i.status === 'pending'; }).length;
    }

    function getTotalUnreadCount() {
      return countUnreadMessages() + countPendingInvites();
    }

    function syncUnread() {
      onUnreadChanged(getTotalUnreadCount());
      renderDock();
    }

    function markThreadRead(cid) {
      const pd = ensureData();
      const list = pd.threads[cid];
      if (!Array.isArray(list)) return;
      let changed = false;
      list.forEach(function (m) {
        if (m && m.unread) {
          m.unread = false;
          changed = true;
        }
      });
      if (changed) {
        if (window.CrownSave) window.CrownSave.save(true);
        syncUnread();
      }
    }

    function renderDock() {
      dock.innerHTML = '';
      const msgBadge = countUnreadMessages();
      const invBadge = countPendingInvites();
      const tabs = [
        { id: 'home', ico: '⌂', label: 'Home' },
        { id: 'messages', ico: '💬', label: 'Texts', badge: msgBadge },
        { id: 'calls', ico: '📞', label: 'Call' },
        { id: 'contacts', ico: '👤', label: 'Contacts' },
        { id: 'invites', ico: '✉️', label: 'Invites', badge: invBadge },
      ];
      tabs.forEach(function (t) {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isActive = currentView === t.id ||
          (t.id === 'messages' && currentView === 'thread') ||
          (t.id === 'calls' && currentView === 'incall') ||
          (t.id === 'contacts' && currentView === 'addcontact');
        btn.className = 'cphone-tab-btn' + (isActive ? ' active' : '');
        const ico = document.createElement('span');
        ico.className = 'cphone-tab-ico';
        ico.textContent = t.ico;
        const lbl = document.createElement('span');
        lbl.textContent = t.label;
        btn.appendChild(ico);
        btn.appendChild(lbl);
        if (t.badge && t.badge > 0) {
          const b = document.createElement('span');
          b.className = 'cphone-badge';
          b.textContent = t.badge > 9 ? '9+' : String(t.badge);
          btn.appendChild(b);
        }
        btn.addEventListener('click', function () {
          if (activeCallState && t.id === 'calls') {
            currentView = 'incall';
          } else {
            currentView = t.id;
          }
          render();
        });
        dock.appendChild(btn);
      });
    }

    function startVoiceCall(contactOrNumber) {
      const pd = ensureData();
      let cid = null;
      let cName = '';
      let cNum = '';
      if (typeof contactOrNumber === 'string') {
        cNum = contactOrNumber;
        const found = pd.contacts.find(function (c) { return c.number.replace(/\D/g, '').endsWith(cNum.replace(/\D/g, '')) && cNum.length >= 4; });
        if (found) {
          cid = found.id;
          cName = found.name;
          cNum = found.number;
        } else if (cNum === '999' || cNum === '911') {
          cName = 'Royal Precinct & Hospital Dispatch';
        } else {
          cName = cNum || 'Royal Line';
        }
      } else if (contactOrNumber) {
        cid = contactOrNumber.id;
        cName = contactOrNumber.name;
        cNum = contactOrNumber.number || makePhoneNumber(cid);
      }
      if (!cName) return;

      if (activeCallState && activeCallState.timer) {
        clearInterval(activeCallState.timer);
      }
      activeCallState = {
        contactId: cid,
        name: cName,
        number: cNum,
        phase: 'dialing',
        sec: 0,
        muted: false,
        speaker: true,
        caption: 'Ringing ' + cName + '...',
        timer: null,
      };
      pd.callLog.unshift({
        id: 'call_' + Date.now().toString(36),
        contactId: cid,
        name: cName,
        number: cNum,
        dir: 'outgoing',
        time: nowTag(),
      });
      if (pd.callLog.length > 25) pd.callLog.length = 25;
      if (window.CrownSave) window.CrownSave.save(true);

      if (window.CrownAudio && typeof window.CrownAudio.playPhoneRing === 'function') {
        window.CrownAudio.playPhoneRing();
      }
      currentView = 'incall';
      render();

      window.setTimeout(function () {
        if (!activeCallState || activeCallState.name !== cName) return;
        activeCallState.phase = 'connected';
        const act = cid ? findActor(cid) : null;
        const pName = (game.princess && game.princess.firstName) || 'Your Highness';
        const line = cid === null && (cNum === '999' || cNum === '911')
          ? 'Royal Dispatch here! Police & Hospital units are standing by.'
          : (act && act.greetLine) || ('Hey ' + pName + '! So good to hear your voice — what is going on?');
        activeCallState.caption = '"' + line + '"';
        if (window.CrownAudio && typeof window.CrownAudio.speakSimlish === 'function') {
          const vType = act && act.gender === 'male' ? 'male' : 'female';
          window.CrownAudio.speakSimlish({ mood: 'friendly', voice: vType, syllables: 4 });
        }
        if (act) addRelScore(act, 3);
        if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 8, composure: 4 });
        if (isOpen && currentView === 'incall') render();

        activeCallState.timer = setInterval(function () {
          if (!activeCallState) return;
          activeCallState.sec += 1;
          const tEl = document.getElementById('cphone-live-timer');
          if (tEl) {
            const mm = String(Math.floor(activeCallState.sec / 60)).padStart(2, '0');
            const ss = String(activeCallState.sec % 60).padStart(2, '0');
            tEl.textContent = mm + ':' + ss;
          }
        }, 1000);
      }, 1250);
    }

    function endVoiceCall() {
      if (activeCallState && activeCallState.timer) {
        clearInterval(activeCallState.timer);
      }
      activeCallState = null;
      if (window.CrownAudio) window.CrownAudio.playBack();
      currentView = 'calls';
      render();
    }

    function sendUserText(contact, rawText) {
      const text = String(rawText || '').trim();
      if (!text || !contact) return;
      addThreadMsg(contact.id, { from: 'me', text: text, unread: false });
      if (window.CrownAudio && typeof window.CrownAudio.playPhoneSend === 'function') {
        window.CrownAudio.playPhoneSend();
      }
      typingContactId = contact.id;
      if (window.CrownSave) window.CrownSave.save(true);
      render();

      const delayMs = 700 + Math.min(600, text.length * 14);
      window.setTimeout(function () {
        typingContactId = null;
        const reply = generateContextualReply(contact, text);
        const keepUnread = !(isOpen && currentView === 'thread' && activeThreadId === contact.id);
        addThreadMsg(contact.id, {
          from: 'them',
          text: reply.text,
          unread: keepUnread,
          actionBtn: reply.actionBtn || null,
        });
        if (window.CrownAudio) {
          if (typeof window.CrownAudio.playPhonePing === 'function') window.CrownAudio.playPhonePing();
          if (typeof window.CrownAudio.speakSimlish === 'function') {
            window.CrownAudio.speakSimlish({
              mood: reply.mood || 'friendly',
              voice: contact.gender === 'male' ? 'male' : 'female',
              syllables: 3,
              ambient: true,
            });
          }
        }
        if (window.CrownSave) window.CrownSave.save(true);
        syncUnread();
        if (isOpen && (currentView === 'thread' || currentView === 'messages' || currentView === 'home')) {
          render();
        }
      }, delayMs);
    }

    function deliverInvite(inviter, template) {
      if (!inviter || !template) return null;
      const pd = ensureData();
      const contact = ensureContactForActor(inviter);
      const invId = 'inv_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 5);
      const invObj = {
        id: invId,
        fromId: contact.id,
        fromName: contact.name,
        template: template,
        venue: template.venue,
        line: template.line,
        time: nowTag(),
        status: 'pending', // 'pending' | 'accepted' | 'declined'
      };
      pd.invites.unshift(invObj);
      if (pd.invites.length > 16) pd.invites.length = 16;

      addThreadMsg(contact.id, {
        from: 'them',
        text: 'Hey!! Want to meet at ' + template.venue + '? ' + template.line.replace(/^wants to |^invited you down to |^is craving |^is hosting |^asked if you want to |^is heading to /, ''),
        unread: true,
        inviteId: invId,
        inviteVenue: template.venue,
      });

      if (window.CrownSave) window.CrownSave.save(true);
      syncUnread();
      if (window.CrownAudio && typeof window.CrownAudio.playPhonePing === 'function') {
        window.CrownAudio.playPhonePing();
      }
      if (isOpen) render();
      return invObj;
    }

    function acceptInviteById(invId) {
      const pd = ensureData();
      const inv = pd.invites.find(function (x) { return x.id === invId; });
      if (!inv) return false;
      inv.status = 'accepted';
      markThreadRead(inv.fromId);
      if (window.CrownSave) window.CrownSave.save(true);
      close();
      const act = findActor(inv.fromId);
      acceptInviteCallback(act, inv.template);
      syncUnread();
      return true;
    }

    function declineInviteById(invId) {
      const pd = ensureData();
      const inv = pd.invites.find(function (x) { return x.id === invId; });
      if (!inv) return false;
      inv.status = 'declined';
      addThreadMsg(inv.fromId, { from: 'me', text: 'I can\'t make it right now, maybe next time!', unread: false });
      addThreadMsg(inv.fromId, { from: 'them', text: 'No worries at all! Text me when you\'re free later.', unread: false });
      if (window.CrownSave) window.CrownSave.save(true);
      syncUnread();
      render();
      return true;
    }

    function renderHome() {
      topTitle.textContent = 'CouronneOS';
      backBtn.style.visibility = 'hidden';
      screen.classList.remove('dark-mode');

      const hero = document.createElement('div');
      hero.className = 'cphone-hero-clock';
      const curH = (game.world && typeof game.world.hour === 'number') ? game.world.hour : 10.5;
      const curDay = (game.world && game.world.day) || 1;
      hero.innerHTML =
        '<div class="cphone-hero-time">' + formatClockFn(curH) + '</div>' +
        '<div class="cphone-hero-sub">Day ' + curDay + ' · ' + ((game.world && game.world.zone) || 'Riviera Kingdom') + '</div>';
      body.appendChild(hero);

      const grid = document.createElement('div');
      grid.className = 'cphone-app-grid';
      const msgBadge = countUnreadMessages();
      const invBadge = countPendingInvites();
      const apps = [
        { label: 'Messages', ico: '💬', bg: '#16a34a', badge: msgBadge, onTap: function () { currentView = 'messages'; render(); } },
        { label: 'Phone Call', ico: '📞', bg: '#2563eb', badge: 0, onTap: function () { currentView = activeCallState ? 'incall' : 'calls'; render(); } },
        { label: 'Contacts', ico: '👤', bg: '#b45309', badge: 0, onTap: function () { currentView = 'contacts'; render(); } },
        { label: 'Invites', ico: '✉️', bg: '#db2777', badge: invBadge, onTap: function () { currentView = 'invites'; render(); } },
        { label: 'DJ Tunes', ico: '🎵', bg: '#7c3aed', badge: 0, onTap: function () { currentView = 'music'; render(); } },
        { label: 'Selfie Cam', ico: '📸', bg: '#0891b2', badge: 0, onTap: function () { close(); runSelfiePose(); } },
      ];
      apps.forEach(function (ap) {
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'cphone-app-tile';
        const iconBox = document.createElement('div');
        iconBox.className = 'cphone-app-ico';
        iconBox.style.background = ap.bg;
        iconBox.textContent = ap.ico;
        const lbl = document.createElement('span');
        lbl.textContent = ap.label;
        tile.appendChild(iconBox);
        tile.appendChild(lbl);
        if (ap.badge > 0) {
          const bd = document.createElement('span');
          bd.className = 'cphone-badge';
          bd.style.top = '6px';
          bd.style.right = '12px';
          bd.textContent = String(ap.badge);
          tile.appendChild(bd);
        }
        tile.addEventListener('click', ap.onTap);
        grid.appendChild(tile);
      });
      body.appendChild(grid);

      // Recent Notifications / Invites Preview inside Phone
      const pd = ensureData();
      const pendingList = pd.invites.filter(function (i) { return i.status === 'pending'; });
      const notifCard = document.createElement('div');
      notifCard.className = 'cphone-card';
      const nHead = document.createElement('strong');
      nHead.style.fontSize = '12px';
      nHead.textContent = pendingList.length ? ('Pending Invitations (' + pendingList.length + ')') : 'Notification Center';
      notifCard.appendChild(nHead);

      if (pendingList.length) {
        const topInv = pendingList[0];
        const sub = document.createElement('div');
        sub.style.fontSize = '11.5px';
        sub.style.color = '#4a363f';
        sub.textContent = topInv.fromName + ' invited you to ' + topInv.venue + '!';
        const rowBtns = document.createElement('div');
        rowBtns.style.display = 'flex';
        rowBtns.style.gap = '6px';
        const goB = document.createElement('button');
        goB.type = 'button';
        goB.className = 'cphone-btn-sm primary';
        goB.textContent = 'Accept & Go';
        goB.addEventListener('click', function () { acceptInviteById(topInv.id); });
        const chatB = document.createElement('button');
        chatB.type = 'button';
        chatB.className = 'cphone-btn-sm';
        chatB.textContent = 'Reply in Chat';
        chatB.addEventListener('click', function () {
          activeThreadId = topInv.fromId;
          currentView = 'thread';
          render();
        });
        rowBtns.appendChild(goB);
        rowBtns.appendChild(chatB);
        notifCard.appendChild(sub);
        notifCard.appendChild(rowBtns);
      } else {
        const quiet = document.createElement('div');
        quiet.style.fontSize = '11.5px';
        quiet.style.color = '#6e5a63';
        quiet.textContent = 'All party invites and friend messages stay right here in your phone.';
        notifCard.appendChild(quiet);
      }
      body.appendChild(notifCard);

      const quickPartyCard = document.createElement('div');
      quickPartyCard.className = 'cphone-card';
      quickPartyCard.innerHTML = '<strong style="font-size:12px;">Party & Hangout Shortcuts</strong>';
      const qpBtns = document.createElement('div');
      qpBtns.style.display = 'flex';
      qpBtns.style.gap = '6px';
      const bHere = document.createElement('button');
      bHere.type = 'button';
      bHere.className = 'cphone-btn-sm primary';
      bHere.textContent = 'Start Party Here';
      bHere.addEventListener('click', function () { close(); launchPartyHere(); });
      const bPlan = document.createElement('button');
      bPlan.type = 'button';
      bPlan.className = 'cphone-btn-sm';
      bPlan.textContent = 'Host Gala / Wedding';
      bPlan.addEventListener('click', function () { close(); openEventPlanner(); });
      qpBtns.appendChild(bHere);
      qpBtns.appendChild(bPlan);
      quickPartyCard.appendChild(qpBtns);
      body.appendChild(quickPartyCard);
    }

    function renderMessagesList() {
      topTitle.textContent = 'Messages';
      backBtn.style.visibility = 'visible';
      backBtn.onclick = function () { currentView = 'home'; render(); };
      screen.classList.remove('dark-mode');

      const pd = ensureData();
      const newRow = document.createElement('div');
      newRow.style.display = 'flex';
      newRow.style.justifyContent = 'space-between';
      newRow.style.alignItems = 'center';
      newRow.innerHTML = '<span style="font-size:11px;color:#6b5660;font-weight:700;">TAP ANY THREAD TO TEXT OR CALL</span>';
      const addB = document.createElement('button');
      addB.type = 'button';
      addB.className = 'cphone-btn-sm primary';
      addB.textContent = '+ Contact';
      addB.addEventListener('click', function () { currentView = 'addcontact'; render(); });
      newRow.appendChild(addB);
      body.appendChild(newRow);

      const contactsCopy = pd.contacts.slice().sort(function (a, b) {
        const ta = pd.threads[a.id] || [];
        const tb = pd.threads[b.id] || [];
        const ua = ta.some(function (m) { return m.unread; }) ? 1 : 0;
        const ub = tb.some(function (m) { return m.unread; }) ? 1 : 0;
        if (ua !== ub) return ub - ua;
        return tb.length - ta.length;
      });

      contactsCopy.forEach(function (c) {
        const msgs = pd.threads[c.id] || [];
        const last = msgs[msgs.length - 1];
        const hasUnread = msgs.some(function (m) { return m.unread; });
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'cphone-thread-row';

        const av = document.createElement('div');
        av.className = 'cphone-avatar';
        av.textContent = (c.name || 'F').slice(0, 2).toUpperCase();

        const meta = document.createElement('div');
        meta.className = 'cphone-thread-meta';
        meta.innerHTML =
          '<div class="cphone-thread-top"><span class="cphone-thread-name">' + c.name + '</span>' +
          '<span class="cphone-thread-time">' + (last ? last.time : c.role) + '</span></div>' +
          '<div class="cphone-thread-prev">' + (last ? (last.from === 'me' ? 'You: ' : '') + last.text : ('Tap to start texting ' + c.name)) + '</div>';

        row.appendChild(av);
        row.appendChild(meta);
        if (hasUnread) {
          const dot = document.createElement('span');
          dot.className = 'cphone-unread-dot';
          row.appendChild(dot);
        }
        row.addEventListener('click', function () {
          activeThreadId = c.id;
          markThreadRead(c.id);
          currentView = 'thread';
          render();
        });
        body.appendChild(row);
      });
    }

    function renderThread() {
      const contact = getContactById(activeThreadId);
      if (!contact) {
        currentView = 'messages';
        render();
        return;
      }
      markThreadRead(contact.id);
      topTitle.textContent = contact.name;
      backBtn.style.visibility = 'visible';
      backBtn.onclick = function () { currentView = 'messages'; render(); };
      screen.classList.remove('dark-mode');

      // Mini Contact Action Header inside Thread
      const actBar = document.createElement('div');
      actBar.style.display = 'flex';
      actBar.style.justifyContent = 'space-between';
      actBar.style.alignItems = 'center';
      actBar.style.gap = '6px';
      actBar.style.flexShrink = '0';
      const roleSpan = document.createElement('span');
      roleSpan.style.fontSize = '10.5px';
      roleSpan.style.color = '#6b5660';
      roleSpan.style.fontWeight = '700';
      roleSpan.textContent = contact.role + ' · ' + contact.number;
      const callNowBtn = document.createElement('button');
      callNowBtn.type = 'button';
      callNowBtn.className = 'cphone-btn-sm primary';
      callNowBtn.textContent = '📞 Call';
      callNowBtn.addEventListener('click', function () { startVoiceCall(contact); });
      actBar.appendChild(roleSpan);
      actBar.appendChild(callNowBtn);
      body.appendChild(actBar);

      // Chat Bubbles
      const pd = ensureData();
      const msgs = pd.threads[contact.id] || [];
      const msgsWrap = document.createElement('div');
      msgsWrap.className = 'cphone-chat-msgs';

      if (!msgs.length) {
        const emptyHint = document.createElement('div');
        emptyHint.style.textAlign = 'center';
        emptyHint.style.fontSize = '11.5px';
        emptyHint.style.color = '#7c6770';
        emptyHint.style.margin = '24px 8px';
        emptyHint.textContent = 'Type a message below to chat with ' + contact.name + ', ask where they are, or invite them over!';
        msgsWrap.appendChild(emptyHint);
      }

      msgs.forEach(function (m) {
        const b = document.createElement('div');
        b.className = 'cphone-bubble ' + (m.from === 'me' ? 'me' : 'them');
        const txt = document.createElement('div');
        txt.textContent = m.text;
        b.appendChild(txt);

        if (m.inviteId) {
          const invObj = pd.invites.find(function (x) { return x.id === m.inviteId; });
          const invBox = document.createElement('div');
          invBox.className = 'cphone-invite-inline';
          const lbl = document.createElement('strong');
          lbl.style.fontSize = '11px';
          lbl.style.color = '#6e4911';
          lbl.textContent = 'Invite: ' + (m.inviteVenue || (invObj && invObj.venue) || 'Hangout') + (invObj ? ' (' + invObj.status.toUpperCase() + ')' : '');
          invBox.appendChild(lbl);
          if (!invObj || invObj.status === 'pending') {
            const btnRow = document.createElement('div');
            btnRow.style.display = 'flex';
            btnRow.style.gap = '6px';
            const acc = document.createElement('button');
            acc.type = 'button';
            acc.className = 'cphone-btn-sm primary';
            acc.textContent = 'Accept & Go';
            acc.addEventListener('click', function () { acceptInviteById(m.inviteId); });
            const dec = document.createElement('button');
            dec.type = 'button';
            dec.className = 'cphone-btn-sm';
            dec.textContent = 'Decline';
            dec.addEventListener('click', function () { declineInviteById(m.inviteId); });
            btnRow.appendChild(acc);
            btnRow.appendChild(dec);
            invBox.appendChild(btnRow);
          }
          b.appendChild(invBox);
        }

        if (m.actionBtn) {
          const abWrap = document.createElement('div');
          abWrap.style.marginTop = '6px';
          const ab = document.createElement('button');
          ab.type = 'button';
          ab.className = 'cphone-btn-sm primary';
          ab.textContent = m.actionBtn.label;
          ab.addEventListener('click', function () {
            if (m.actionBtn.type === 'accept_invite' && m.actionBtn.inviteId) {
              acceptInviteById(m.actionBtn.inviteId);
            } else if (m.actionBtn.type === 'party') {
              close();
              launchPartyHere();
            } else if (m.actionBtn.type === 'chauffeur') {
              close();
              openChauffeur();
            } else if (m.actionBtn.type === 'summon') {
              const a = findActor(contact.id);
              if (a) {
                a.isCompanion = true;
                summonActor(a, { follow: true, announce: true, distance: 1.55 });
                close();
              }
            }
          });
          abWrap.appendChild(ab);
          b.appendChild(abWrap);
        }

        const ts = document.createElement('div');
        ts.className = 'cphone-bubble-time';
        ts.textContent = m.time || '';
        b.appendChild(ts);
        msgsWrap.appendChild(b);
      });

      if (typingContactId === contact.id) {
        const typ = document.createElement('div');
        typ.className = 'cphone-bubble them';
        typ.style.fontStyle = 'italic';
        typ.style.opacity = '0.82';
        typ.textContent = contact.name.split('(')[0].trim() + ' is typing...';
        msgsWrap.appendChild(typ);
      }

      body.appendChild(msgsWrap);

      // Quick Reply Chips
      const chips = document.createElement('div');
      chips.className = 'cphone-quick-chips';
      ['Hey! Wyd right now?', 'Come over to me!', 'Want to throw a party?', 'Any royal gossip?', 'Miss you!'].forEach(function (q) {
        const cb = document.createElement('button');
        cb.type = 'button';
        cb.className = 'cphone-chip-btn';
        cb.textContent = q;
        cb.addEventListener('click', function () { sendUserText(contact, q); });
        chips.appendChild(cb);
      });
      body.appendChild(chips);

      // Composer Input
      const comp = document.createElement('div');
      comp.className = 'cphone-composer';
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'cphone-input';
      inp.placeholder = 'Text ' + contact.name.split('(')[0].trim() + '...';
      inp.maxLength = 180;
      const sendB = document.createElement('button');
      sendB.type = 'button';
      sendB.className = 'cphone-send-btn';
      sendB.textContent = 'Send';
      function submitMsg() {
        const val = inp.value;
        if (!val.trim()) return;
        inp.value = '';
        sendUserText(contact, val);
      }
      sendB.addEventListener('click', submitMsg);
      inp.addEventListener('keydown', function (ev) {
        ev.stopPropagation();
        if (ev.key === 'Enter') {
          ev.preventDefault();
          submitMsg();
        }
      });
      comp.appendChild(inp);
      comp.appendChild(sendB);
      body.appendChild(comp);

      requestAnimationFrame(function () {
        msgsWrap.scrollTop = msgsWrap.scrollHeight;
      });
    }

    function renderCalls() {
      topTitle.textContent = 'Phone & Keypad';
      backBtn.style.visibility = 'visible';
      backBtn.onclick = function () { currentView = 'home'; render(); };
      screen.classList.remove('dark-mode');

      // Keypad Card
      const kpCard = document.createElement('div');
      kpCard.className = 'cphone-card';
      const disp = document.createElement('div');
      disp.style.display = 'flex';
      disp.style.justifyContent = 'space-between';
      disp.style.alignItems = 'center';
      disp.style.padding = '4px 6px';
      disp.style.fontSize = '16px';
      disp.style.fontWeight = '800';
      disp.textContent = dialDigits || 'Enter number or pick contact';
      kpCard.appendChild(disp);

      const grid = document.createElement('div');
      grid.className = 'cphone-keypad';
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '⌫'].forEach(function (k) {
        const kb = document.createElement('button');
        kb.type = 'button';
        kb.className = 'cphone-key';
        kb.textContent = k;
        kb.addEventListener('click', function () {
          if (k === '⌫') dialDigits = dialDigits.slice(0, -1);
          else if (dialDigits.length < 14) dialDigits += k;
          disp.textContent = dialDigits || 'Enter number or pick contact';
        });
        grid.appendChild(kb);
      });
      kpCard.appendChild(grid);

      const dialBtn = document.createElement('button');
      dialBtn.type = 'button';
      dialBtn.className = 'cphone-btn-sm primary';
      dialBtn.style.width = '100%';
      dialBtn.style.minHeight = '36px';
      dialBtn.textContent = '📞 Call Number';
      dialBtn.addEventListener('click', function () {
        if (!dialDigits) return toast('Enter a number or tap a contact below to call!');
        const num = dialDigits;
        dialDigits = '';
        startVoiceCall(num);
      });
      kpCard.appendChild(dialBtn);
      body.appendChild(kpCard);

      // Recent Calls
      const pd = ensureData();
      const recHead = document.createElement('div');
      recHead.style.fontSize = '11px';
      recHead.style.fontWeight = '800';
      recHead.style.color = '#6b5660';
      recHead.textContent = 'RECENT CALLS';
      body.appendChild(recHead);

      if (!pd.callLog.length) {
        const c = document.createElement('div');
        c.className = 'cphone-card';
        c.style.fontSize = '11.5px';
        c.style.color = '#6b5660';
        c.textContent = 'No calls yet — call any friend or dial 999 for Royal Dispatch.';
        body.appendChild(c);
      } else {
        pd.callLog.slice(0, 8).forEach(function (cl) {
          const row = document.createElement('button');
          row.type = 'button';
          row.className = 'cphone-thread-row';
          row.innerHTML =
            '<div class="cphone-avatar">' + (cl.name || 'C').slice(0, 2).toUpperCase() + '</div>' +
            '<div class="cphone-thread-meta"><div class="cphone-thread-top"><span class="cphone-thread-name">' + cl.name + '</span>' +
            '<span class="cphone-thread-time">' + cl.time + '</span></div>' +
            '<div class="cphone-thread-prev">↗ ' + cl.dir + ' · ' + cl.number + '</div></div>';
          row.addEventListener('click', function () {
            const cObj = cl.contactId ? getContactById(cl.contactId) : null;
            startVoiceCall(cObj || cl.number);
          });
          body.appendChild(row);
        });
      }
    }

    function renderInCall() {
      if (!activeCallState) {
        currentView = 'calls';
        render();
        return;
      }
      topTitle.textContent = 'Live Call';
      backBtn.style.visibility = 'visible';
      backBtn.onclick = function () { currentView = 'home'; render(); };
      screen.classList.add('dark-mode');

      const stage = document.createElement('div');
      stage.className = 'cphone-call-stage';

      const topInfo = document.createElement('div');
      topInfo.style.display = 'flex';
      topInfo.style.flexDirection = 'column';
      topInfo.style.alignItems = 'center';
      topInfo.style.gap = '10px';
      const mm = String(Math.floor(activeCallState.sec / 60)).padStart(2, '0');
      const ss = String(activeCallState.sec % 60).padStart(2, '0');
      topInfo.innerHTML =
        '<div class="cphone-call-pulse">' + activeCallState.name.slice(0, 2).toUpperCase() + '</div>' +
        '<div style="font-size:18px;font-weight:800;">' + activeCallState.name + '</div>' +
        '<div id="cphone-live-timer" style="font-size:13px;color:#f3cd69;font-weight:700;">' + (activeCallState.phase === 'dialing' ? 'Calling...' : (mm + ':' + ss)) + '</div>' +
        '<div style="font-size:12px;color:#e5d9df;max-width:260px;line-height:1.4;background:rgba(255,255,255,0.08);padding:8px 12px;border-radius:12px;">' + activeCallState.caption + '</div>';
      stage.appendChild(topInfo);

      const midBtns = document.createElement('div');
      midBtns.style.display = 'grid';
      midBtns.style.gridTemplateColumns = 'repeat(2, 1fr)';
      midBtns.style.gap = '8px';
      midBtns.style.width = '100%';

      const bInviteHere = document.createElement('button');
      bInviteHere.type = 'button';
      bInviteHere.className = 'cphone-btn-sm';
      bInviteHere.textContent = 'Ask to Come Over';
      bInviteHere.addEventListener('click', function () {
        const act = activeCallState.contactId ? findActor(activeCallState.contactId) : null;
        if (act) {
          act.isCompanion = true;
          summonActor(act, { follow: true, announce: false, distance: 1.6 });
        }
        activeCallState.caption = '"Walking straight over to you right now!"';
        if (window.CrownAudio && typeof window.CrownAudio.speakSimlish === 'function') {
          window.CrownAudio.speakSimlish({ mood: 'toast', voice: act && act.gender === 'male' ? 'male' : 'female', syllables: 4 });
        }
        render();
      });

      const bGossip = document.createElement('button');
      bGossip.type = 'button';
      bGossip.className = 'cphone-btn-sm';
      bGossip.textContent = 'Chat & Spill Tea';
      bGossip.addEventListener('click', function () {
        const act = activeCallState.contactId ? findActor(activeCallState.contactId) : null;
        if (act) addRelScore(act, 4);
        if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 12, composure: 4 });
        activeCallState.caption = '"' + ((act && act.gossipLine) || 'Wait until you hear the latest Palace gossip!') + '"';
        if (window.CrownAudio && typeof window.CrownAudio.speakSimlish === 'function') {
          window.CrownAudio.speakSimlish({ mood: 'gossip', voice: act && act.gender === 'male' ? 'male' : 'female', syllables: 4 });
        }
        render();
      });

      const bMute = document.createElement('button');
      bMute.type = 'button';
      bMute.className = 'cphone-btn-sm';
      bMute.textContent = activeCallState.muted ? 'Unmute Mic' : 'Mute Mic';
      bMute.addEventListener('click', function () {
        activeCallState.muted = !activeCallState.muted;
        render();
      });

      const bParty = document.createElement('button');
      bParty.type = 'button';
      bParty.className = 'cphone-btn-sm';
      bParty.textContent = 'Start Party Here';
      bParty.addEventListener('click', function () {
        const act = activeCallState.contactId ? findActor(activeCallState.contactId) : null;
        if (act) act.isCompanion = true;
        endVoiceCall();
        close();
        launchPartyHere();
      });

      midBtns.appendChild(bInviteHere);
      midBtns.appendChild(bGossip);
      midBtns.appendChild(bMute);
      midBtns.appendChild(bParty);
      stage.appendChild(midBtns);

      const hangBtn = document.createElement('button');
      hangBtn.type = 'button';
      hangBtn.className = 'cphone-btn-sm danger';
      hangBtn.style.width = '100%';
      hangBtn.style.minHeight = '40px';
      hangBtn.textContent = 'End Call';
      hangBtn.addEventListener('click', endVoiceCall);
      stage.appendChild(hangBtn);

      body.appendChild(stage);
    }

    function renderContacts() {
      topTitle.textContent = 'Contacts';
      backBtn.style.visibility = 'visible';
      backBtn.onclick = function () { currentView = 'home'; render(); };
      screen.classList.remove('dark-mode');

      const headBar = document.createElement('div');
      headBar.style.display = 'flex';
      headBar.style.justifyContent = 'space-between';
      headBar.style.alignItems = 'center';
      headBar.innerHTML = '<span style="font-size:11px;font-weight:800;color:#6b5660;">MY PHONEBOOK</span>';
      const addB = document.createElement('button');
      addB.type = 'button';
      addB.className = 'cphone-btn-sm primary';
      addB.textContent = '+ Add Contact';
      addB.addEventListener('click', function () { currentView = 'addcontact'; render(); });
      headBar.appendChild(addB);
      body.appendChild(headBar);

      const pd = ensureData();
      pd.contacts.forEach(function (c) {
        const card = document.createElement('div');
        card.className = 'cphone-card';
        const act = findActor(c.id);
        const rel = act ? getRelScore(act) : 55;
        const tier = rel >= 80 ? 'Confidant' : rel >= 60 ? 'Close Friend' : 'Friend';

        const top = document.createElement('div');
        top.style.display = 'flex';
        top.style.justifyContent = 'space-between';
        top.style.alignItems = 'center';
        top.innerHTML =
          '<div><strong style="font-size:12.5px;">' + c.name + '</strong>' +
          '<div style="font-size:10.5px;color:#6b5660;">' + c.role + ' · ' + c.number + '</div></div>' +
          '<span style="font-size:10px;font-weight:700;color:#9e6e1c;background:#fff4dd;padding:2px 6px;border-radius:7px;">' + tier + '</span>';
        card.appendChild(top);

        const row = document.createElement('div');
        row.style.display = 'flex';
        row.style.gap = '6px';
        row.style.flexWrap = 'wrap';
        const bText = document.createElement('button');
        bText.type = 'button';
        bText.className = 'cphone-btn-sm primary';
        bText.textContent = 'Text';
        bText.addEventListener('click', function () {
          activeThreadId = c.id;
          currentView = 'thread';
          render();
        });
        const bCall = document.createElement('button');
        bCall.type = 'button';
        bCall.className = 'cphone-btn-sm';
        bCall.textContent = 'Call';
        bCall.addEventListener('click', function () { startVoiceCall(c); });

        row.appendChild(bText);
        row.appendChild(bCall);
        if (act) {
          const bCome = document.createElement('button');
          bCome.type = 'button';
          bCome.className = 'cphone-btn-sm';
          bCome.textContent = 'Invite Here';
          bCome.addEventListener('click', function () {
            act.isCompanion = true;
            summonActor(act, { follow: true, announce: true, distance: 1.5 });
            close();
          });
          row.appendChild(bCome);
        }
        card.appendChild(row);
        body.appendChild(card);
      });
    }

    function renderAddContact() {
      topTitle.textContent = 'Add Contact';
      backBtn.style.visibility = 'visible';
      backBtn.onclick = function () { currentView = 'contacts'; render(); };
      screen.classList.remove('dark-mode');

      const pd = ensureData();

      // Create Custom Contact Form
      const form = document.createElement('div');
      form.className = 'cphone-card';
      form.innerHTML = '<strong style="font-size:12px;">Create Custom Contact</strong>';
      const nameIn = document.createElement('input');
      nameIn.type = 'text';
      nameIn.className = 'cphone-input';
      nameIn.placeholder = 'Name (e.g. Duchess Léa)';
      const roleIn = document.createElement('input');
      roleIn.type = 'text';
      roleIn.className = 'cphone-input';
      roleIn.placeholder = 'Tag / Role (e.g. Bestie, Stylist, VIP)';
      const numIn = document.createElement('input');
      numIn.type = 'text';
      numIn.className = 'cphone-input';
      numIn.placeholder = 'Phone Number (optional)';

      [nameIn, roleIn, numIn].forEach(function (el) {
        el.addEventListener('keydown', function (ev) { ev.stopPropagation(); });
      });

      const saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.className = 'cphone-btn-sm primary';
      saveBtn.style.minHeight = '34px';
      saveBtn.textContent = 'Save New Contact';
      saveBtn.addEventListener('click', function () {
        const nm = nameIn.value.trim();
        if (!nm) return toast('Enter a contact name first.');
        const newId = 'custom_' + Date.now().toString(36);
        const newC = {
          id: newId,
          name: nm,
          role: roleIn.value.trim() || 'Phone Contact',
          number: numIn.value.trim() || makePhoneNumber(nm),
          gender: 'female',
          ageGroup: 'adult',
          custom: true,
          addedAt: Date.now(),
        };
        pd.contacts.unshift(newC);
        addThreadMsg(newId, { from: 'them', text: 'Hey! Saved your number — text or call me anytime!', unread: false });
        if (window.CrownSave) window.CrownSave.save(true);
        toast('Added ' + nm + ' to Contacts!');
        activeThreadId = newId;
        currentView = 'thread';
        render();
      });

      form.appendChild(nameIn);
      form.appendChild(roleIn);
      form.appendChild(numIn);
      form.appendChild(saveBtn);
      body.appendChild(form);

      // Quick-Add Kingdom NPCs Not Yet in Phonebook
      const addHead = document.createElement('div');
      addHead.style.fontSize = '11px';
      addHead.style.fontWeight = '800';
      addHead.style.color = '#6b5660';
      addHead.textContent = 'ADD PEOPLE FROM RIVIERA KINGDOM';
      body.appendChild(addHead);

      const savedIds = {};
      pd.contacts.forEach(function (c) { savedIds[c.id] = true; });
      const avail = actors.filter(function (a) {
        return a && a.ageGroup !== 'toddler' && !savedIds[a.id];
      }).slice(0, 24);

      avail.forEach(function (a) {
        const row = document.createElement('div');
        row.className = 'cphone-thread-row';
        row.style.cursor = 'default';
        row.innerHTML =
          '<div class="cphone-avatar">' + (a.name || 'A').slice(0, 2).toUpperCase() + '</div>' +
          '<div class="cphone-thread-meta"><div class="cphone-thread-name">' + a.name + '</div>' +
          '<div class="cphone-thread-prev">' + (a.roleLabel || 'Resident') + '</div></div>';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cphone-btn-sm primary';
        btn.textContent = '+ Add';
        btn.addEventListener('click', function () {
          const c = ensureContactForActor(a);
          if (window.CrownSave) window.CrownSave.save(true);
          toast('Saved ' + c.name + ' to Contacts!');
          renderAddContact();
          currentView = 'addcontact';
          render();
        });
        row.appendChild(btn);
        body.appendChild(row);
      });
    }

    function renderInvites() {
      topTitle.textContent = 'Party Invites';
      backBtn.style.visibility = 'visible';
      backBtn.onclick = function () { currentView = 'home'; render(); };
      screen.classList.remove('dark-mode');

      const pd = ensureData();
      const topBar = document.createElement('div');
      topBar.className = 'cphone-card';
      topBar.innerHTML = '<strong style="font-size:12px;">Invitations Stay in Your Phone</strong>' +
        '<span style="font-size:11px;color:#5f4c55;">Accept when you are ready, reply with a text, or throw your own party!</span>';
      const topBtns = document.createElement('div');
      topBtns.style.display = 'flex';
      topBtns.style.gap = '6px';
      const bParty = document.createElement('button');
      bParty.type = 'button';
      bParty.className = 'cphone-btn-sm primary';
      bParty.textContent = 'Start Instant Party Here';
      bParty.addEventListener('click', function () { close(); launchPartyHere(); });
      const bHost = document.createElement('button');
      bHost.type = 'button';
      bHost.className = 'cphone-btn-sm';
      bHost.textContent = 'Plan Event';
      bHost.addEventListener('click', function () { close(); openEventPlanner(); });
      topBtns.appendChild(bParty);
      topBtns.appendChild(bHost);
      topBar.appendChild(topBtns);
      body.appendChild(topBar);

      if (!pd.invites.length) {
        const em = document.createElement('div');
        em.className = 'cphone-card';
        em.style.fontSize = '12px';
        em.style.color = '#6b5660';
        em.textContent = 'No incoming invitations yet. Text friends or check back later as friends reach out!';
        body.appendChild(em);
        return;
      }

      pd.invites.forEach(function (inv) {
        const card = document.createElement('div');
        card.className = 'cphone-card';
        card.innerHTML =
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<strong style="font-size:12.5px;">' + inv.fromName + '</strong>' +
          '<span style="font-size:10px;font-weight:800;color:' + (inv.status === 'pending' ? '#be123c' : '#15803d') + ';">' + inv.status.toUpperCase() + '</span></div>' +
          '<div style="font-size:11.5px;color:#3d2b33;">' + inv.venue + ' — ' + inv.line + '</div>' +
          '<div style="font-size:10px;color:#7c6770;">' + inv.time + '</div>';

        const row = document.createElement('div');
        row.style.display = 'flex';
        row.style.gap = '6px';
        if (inv.status === 'pending') {
          const bGo = document.createElement('button');
          bGo.type = 'button';
          bGo.className = 'cphone-btn-sm primary';
          bGo.textContent = 'Accept & Go';
          bGo.addEventListener('click', function () { acceptInviteById(inv.id); });
          const bNo = document.createElement('button');
          bNo.type = 'button';
          bNo.className = 'cphone-btn-sm';
          bNo.textContent = 'Decline';
          bNo.addEventListener('click', function () { declineInviteById(inv.id); });
          row.appendChild(bGo);
          row.appendChild(bNo);
        }
        const bMsg = document.createElement('button');
        bMsg.type = 'button';
        bMsg.className = 'cphone-btn-sm';
        bMsg.textContent = 'Message';
        bMsg.addEventListener('click', function () {
          activeThreadId = inv.fromId;
          currentView = 'thread';
          render();
        });
        row.appendChild(bMsg);
        card.appendChild(row);
        body.appendChild(card);
      });
    }

    function renderMusicApp() {
      topTitle.textContent = 'Crown DJ Tunes';
      backBtn.style.visibility = 'visible';
      backBtn.onclick = function () { currentView = 'home'; render(); };
      screen.classList.remove('dark-mode');

      const curMode = (window.CrownAudio && typeof window.CrownAudio.getMusicMode === 'function')
        ? window.CrownAudio.getMusicMode()
        : 'palace';
      const tracks = [
        { id: 'party', title: 'Riviera DJ Pop House', sub: '122 BPM · Upbeat dance & club groove' },
        { id: 'ballroom', title: 'Grand Royal Waltz', sub: '3/4 Strings & harp ballroom gala' },
        { id: 'yacht', title: 'Sunset Yacht Lounge', sub: 'Tropical chill marimba & warm bass' },
        { id: 'sleepover', title: 'Midnight Sleepover Chill', sub: 'Dreamy celesta & cozy lo-fi' },
        { id: 'palace', title: 'Versailles Chamber Minuet', sub: 'Classic royal harpsichord ambiance' },
        { id: 'off', title: 'Mute Background Music', sub: 'Quiet ambient mode (keeps voices & SFX)' },
      ];
      tracks.forEach(function (tr) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'cphone-thread-row';
        card.style.borderColor = curMode === tr.id ? '#9e6e1c' : 'rgba(184, 137, 56, 0.24)';
        card.style.background = curMode === tr.id ? '#fff4dd' : '#ffffff';
        card.innerHTML =
          '<div class="cphone-avatar">' + (curMode === tr.id ? '▶' : '♪') + '</div>' +
          '<div class="cphone-thread-meta"><div class="cphone-thread-name">' + tr.title + '</div>' +
          '<div class="cphone-thread-prev">' + tr.sub + '</div></div>';
        card.addEventListener('click', function () {
          if (window.CrownAudio && typeof window.CrownAudio.setMusicMode === 'function') {
            window.CrownAudio.setMusicMode(tr.id);
          }
          toast('Now playing: ' + tr.title);
          render();
        });
        body.appendChild(card);
      });
    }

    function render() {
      seedInitialContactsAndTexts();
      const curH = (game.world && typeof game.world.hour === 'number') ? game.world.hour : 10.5;
      sbTime.textContent = formatClockFn(curH);
      body.innerHTML = '';

      if (currentView === 'home') renderHome();
      else if (currentView === 'messages') renderMessagesList();
      else if (currentView === 'thread') renderThread();
      else if (currentView === 'calls') renderCalls();
      else if (currentView === 'incall') renderInCall();
      else if (currentView === 'contacts') renderContacts();
      else if (currentView === 'addcontact') renderAddContact();
      else if (currentView === 'invites') renderInvites();
      else if (currentView === 'music') renderMusicApp();

      renderDock();
    }

    function open(viewName, contactId) {
      seedInitialContactsAndTexts();
      isOpen = true;
      if (viewName) currentView = viewName;
      if (contactId) activeThreadId = contactId;
      overlay.classList.add('open');
      render();
      if (window.CrownAudio) window.CrownAudio.playTab();
    }

    function close() {
      isOpen = false;
      overlay.classList.remove('open');
      if (window.CrownAudio) window.CrownAudio.playBack();
    }

    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', function (ev) {
      if (ev.target === overlay) close();
    });

    seedInitialContactsAndTexts();

    return {
      open: open,
      close: close,
      isOpen: function () { return isOpen; },
      deliverInvite: deliverInvite,
      ensureContactForActor: ensureContactForActor,
      getTotalUnreadCount: getTotalUnreadCount,
      openChatWithActor: function (act) {
        if (!act) return open('messages');
        const c = ensureContactForActor(act);
        open('thread', c.id);
      },
      callActor: function (act) {
        if (!act) return open('calls');
        const c = ensureContactForActor(act);
        open('calls');
        startVoiceCall(c);
      },
      syncClock: function () {
        if (!isOpen) return;
        const curH = (game.world && typeof game.world.hour === 'number') ? game.world.hour : 10.5;
        sbTime.textContent = formatClockFn(curH);
      },
    };
  }

  window.CrownPhone = {
    createController: createPhoneController,
  };
})();
