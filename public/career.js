/* Crown & Scandal 3D — Sims-Style Career Tracks, Hospital Shifts, Tasks & Promotions */
(function () {
  'use strict';

  const TRACKS = [
    {
      id: 'monarch',
      title: 'Crown Princess & Sovereign Regent',
      department: 'Versailles Throne (1F), Royal Office & Vault (4F) & High Court',
      icon: '👑',
      ranks: [
        { title: 'Crown Heiress', pay: 160, xpNeed: 100 },
        { title: 'Her Royal Highness', pay: 240, xpNeed: 220 },
        { title: 'Princess Regent', pay: 340, xpNeed: 360 },
        { title: 'Queen Consort / Regent', pay: 480, xpNeed: 540 },
        { title: 'Sovereign Empress of Riviera', pay: 700, xpNeed: 800 },
      ],
      tasks: [
        { id: 'throne_court', label: 'Hold Royal Court at Ballroom Throne (1F)', spotId: 'throne_left', floorKey: null, x: 14.6, y: 1.0, z: -34.2 },
        { id: 'royal_decree', label: 'Sign State Decree in Private Royal Office (4F)', spotId: 'royal_office_4f', floorKey: null, x: 5.8, y: 15.65, z: -21.2 },
        { id: 'crown_vault', label: 'Inspect Dynasty Crown Jewels in Vault (4F)', spotId: 'crown_vault_4f', floorKey: null, x: -22.0, y: 15.65, z: -33.0 },
        { id: 'preside_verdict', label: 'Deliver Royal Verdict at High Courthouse (1F)', spotId: 'court_judge_bench', floorKey: null, x: -17.5, y: 0.24, z: -129.0 },
      ],
    },
    {
      id: 'physician',
      title: 'Attending Physician & Surgeon',
      department: 'Surgery (4F), ER (GF) & Outpatient (2F)',
      icon: '🩺',
      ranks: [
        { title: 'Medical Intern', pay: 120, xpNeed: 100 },
        { title: 'Surgical Resident', pay: 190, xpNeed: 220 },
        { title: 'Fellow Physician', pay: 280, xpNeed: 360 },
        { title: 'Attending Surgeon', pay: 390, xpNeed: 540 },
        { title: 'Chief of Surgery', pay: 540, xpNeed: 800 },
      ],
      tasks: [
        { id: 'triage_er', label: 'Lead ER Trauma Triage (GF)', spotId: 'hospital_er_triage', floorKey: 'GF', x: 73.2, y: 0.12, z: -65.2 },
        { id: 'consult_2f', label: 'Specialist Heart/Neuro Consult (2F)', spotId: 'sr_2f_cardio_clinic', floorKey: '2F', x: 66.0, y: 7.32, z: -83.8 },
        { id: 'scrub_or', label: 'Surgical Scrub & OR Micro-Surgery (4F)', spotId: 'sr_4f_surgery', floorKey: '4F', x: 77.5, y: 14.52, z: -82.6 },
        { id: 'icu_rounds', label: 'Critical Care ICU Telemetry Rounds (5F)', spotId: 'sr_5f_icu', floorKey: '5F', x: 88.0, y: 18.12, z: -68.2 },
      ],
    },
    {
      id: 'nurse',
      title: 'Registered & Critical Care Nurse',
      department: 'ICU (5F), Inpatient Wards (6F–8F) & NICU (9F–10F)',
      icon: '💉',
      ranks: [
        { title: 'Graduate Ward Nurse RN', pay: 110, xpNeed: 100 },
        { title: 'ER Triage Charge Nurse', pay: 175, xpNeed: 220 },
        { title: 'ICU Critical Care Specialist', pay: 255, xpNeed: 360 },
        { title: 'NICU & Paediatric Matron', pay: 350, xpNeed: 540 },
        { title: 'Chief Nursing Officer (CNO)', pay: 480, xpNeed: 800 },
      ],
      tasks: [
        { id: 'nursing_chart', label: 'Update Telemetry Charts at Nurses Hub (GF / 6F)', spotId: 'hospital_nurses_station', floorKey: 'GF', x: 74.8, y: 0.12, z: -77.6 },
        { id: 'triage_er', label: 'ER Patient Stabilization & Vitals (GF)', spotId: 'hospital_er_triage', floorKey: 'GF', x: 73.2, y: 0.12, z: -65.2 },
        { id: 'ward_care', label: 'Inpatient Ward Rounding & Care (6F)', spotId: 'sr_6F_nurse_hub', floorKey: '6F', x: 78.5, y: 21.72, z: -68.2 },
        { id: 'chemo_dialysis', label: 'Monitor Chemo Infusion & Dialysis (11F)', spotId: 'sr_11f_infusion', floorKey: '11F', x: 81.5, y: 39.72, z: -83.2 },
      ],
    },
    {
      id: 'researcher',
      title: 'Biomedical Scientist & Professor',
      department: 'Imaging/Labs (3F), Academic Labs (13F) & Med College (B5–B6)',
      icon: '🔬',
      ranks: [
        { title: 'Clinical Research Fellow', pay: 125, xpNeed: 100 },
        { title: 'Molecular Pathology Analyst', pay: 195, xpNeed: 220 },
        { title: 'Genomics Principal Investigator', pay: 290, xpNeed: 360 },
        { title: 'AI Surgical Robotics Director', pay: 400, xpNeed: 540 },
        { title: 'Dean of Seoul Royal Medicine', pay: 560, xpNeed: 800 },
      ],
      tasks: [
        { id: 'imaging_lab', label: 'Run 3.0T MRI & Pathology Panel (3F)', spotId: 'sr_3f_labs', floorKey: '3F', x: 81.0, y: 10.92, z: -83.4 },
        { id: 'genomics_lab', label: 'Genomics Wet-Lab & AI Robotics Test (13F)', spotId: 'sr_13f_research', floorKey: '13F', x: 81.5, y: 46.92, z: -83.4 },
        { id: 'med_lecture', label: 'Teach Medical Lecture & Sim Lab (B5 / 13F)', spotId: 'sr_13f_lecture', floorKey: '13F', x: 68.5, y: 46.92, z: -63.4 },
        { id: 'board_exec', label: 'Present Grant Findings to Board (12F)', spotId: 'sr_12f_exec', floorKey: '12F', x: 69.0, y: 43.32, z: -69.5 },
      ],
    },
    {
      id: 'paramedic',
      title: 'Paramedic & Doctor-Heli EMS',
      department: 'Ambulance Bay (GF), Helipad (15F) & Rehab (B8)',
      icon: '🚁',
      ranks: [
        { title: 'EMT Rapid Responder', pay: 115, xpNeed: 100 },
        { title: 'ER Trauma Paramedic', pay: 180, xpNeed: 220 },
        { title: 'Critical Transfer Lead', pay: 265, xpNeed: 360 },
        { title: 'Doctor-Heli Flight Medic', pay: 365, xpNeed: 540 },
        { title: 'Air Rescue EMS Commander', pay: 500, xpNeed: 800 },
      ],
      tasks: [
        { id: 'ems_ambulance', label: 'Coordinate ER Ambulance Arrival (GF)', spotId: 'sr_gf_ambulance_bay', floorKey: 'GF', x: 66.5, y: 0.12, z: -61.8 },
        { id: 'triage_er', label: 'Hand Off Trauma Vitals at ER Triage (GF)', spotId: 'hospital_er_triage', floorKey: 'GF', x: 73.2, y: 0.12, z: -65.2 },
        { id: 'ems_heli', label: 'Doctor-Heli Rooftop Air Rescue (15F)', spotId: 'sr_15f_helipad', floorKey: '15F', x: 68.5, y: 54.12, z: -72.8 },
        { id: 'hydro_rehab', label: 'Rehab & Mobility Recovery Session (B8)', spotId: 'sr_b8_rehab_spot', floorKey: null, x: 91.5, y: 0.12, z: -124.0 },
      ],
    },
    {
      id: 'pharmacist',
      title: 'Clinical Pharmacist & Dietitian',
      department: 'Main Pharmacy (GF), Cold Vault (B1), Mixing (11F) & Cafeteria',
      icon: '💊',
      ranks: [
        { title: 'Dispensary Pharmacist', pay: 110, xpNeed: 100 },
        { title: 'Sterile Compounding Specialist', pay: 175, xpNeed: 220 },
        { title: 'Oncology Rx Lead', pay: 255, xpNeed: 360 },
        { title: 'Chief Clinical Nutritionist', pay: 345, xpNeed: 540 },
        { title: 'Director of Hospital Pharmacy', pay: 470, xpNeed: 800 },
      ],
      tasks: [
        { id: 'pharmacy_dispense', label: 'Dispense Prescriptions at Main Pharmacy (GF)', spotId: 'hospital_pharmacy', floorKey: 'GF', x: 96.5, y: 0.12, z: -85.2 },
        { id: 'onco_mix', label: 'Compound Oncology Therapy under Hood (11F)', spotId: 'sr_11f_onco_pharm', floorKey: '11F', x: 67.5, y: 39.72, z: -83.8 },
        { id: 'nutrition_cafe', label: 'Inspect Balanced Meals at Cafeteria (B1)', spotId: 'sr_b1_cafeteria_counter', floorKey: 'B1', x: 93.5, y: -3.48, z: -87.8 },
        { id: 'ward_care', label: 'Verify Inpatient Med Carts (6F)', spotId: 'sr_6F_nurse_hub', floorKey: '6F', x: 78.5, y: 21.72, z: -68.2 },
      ],
    },
    {
      id: 'patron',
      title: 'Royal Health Patron & Hospital CEO',
      department: 'Boardroom (12F), Children (10F), Maternity (9F) & Sky Garden (15F)',
      icon: '👑',
      ranks: [
        { title: 'Civic Health Envoy', pay: 150, xpNeed: 100 },
        { title: 'Hospital Foundation Fellow', pay: 230, xpNeed: 220 },
        { title: 'Maternal & Child Care Patron', pay: 325, xpNeed: 360 },
        { title: 'Executive Vice Chair', pay: 440, xpNeed: 540 },
        { title: 'Royal Chancellor of Health', pay: 620, xpNeed: 800 },
      ],
      tasks: [
        { id: 'board_exec', label: 'Chair Executive Board Meeting (12F)', spotId: 'sr_12f_exec', floorKey: '12F', x: 69.0, y: 43.32, z: -69.5 },
        { id: 'paed_charity', label: 'Read Storybooks at Children’s Playroom (10F)', spotId: 'sr_10f_paeds', floorKey: '10F', x: 83.0, y: 36.12, z: -82.8 },
        { id: 'maternity_tour', label: 'Visit Maternity & NICU Nursery (9F)', spotId: 'sr_9f_nicu', floorKey: '9F', x: 99.2, y: 32.52, z: -67.5 },
        { id: 'sky_wellness', label: 'Host Wellness & Yoga Hour on Sky Garden (15F)', spotId: 'sr_15f_healing_garden', floorKey: '15F', x: 83.0, y: 54.12, z: -84.0 },
      ],
    },
    {
      id: 'police',
      title: 'Royal Police Inspector & Chief',
      department: 'Precinct 1 Lobby (GF), Holding Cells, 999 Dispatch & Forensics (2F)',
      icon: '🚓',
      ranks: [
        { title: 'Cadet Patrol Constable', pay: 130, xpNeed: 100 },
        { title: 'Booking & Precinct Sergeant', pay: 205, xpNeed: 220 },
        { title: 'Forensics & Interrogation Detective', pay: 300, xpNeed: 360 },
        { title: 'Captain of Highway Cruisers', pay: 410, xpNeed: 540 },
        { title: 'Commissioner of Royal Police', pay: 580, xpNeed: 800 },
      ],
      tasks: [
        { id: 'police_booking', label: 'Process Mugshot & Fingerprints in Booking (1F)', spotId: 'police_booking_station', floorKey: null, x: 7.4, y: 0.14, z: -121.6 },
        { id: 'police_patrol_brief', label: 'Lead Roll-Call Briefing & Armory Check (1F)', spotId: 'police_briefing_armory', floorKey: null, x: 8.2, y: 0.14, z: -131.5 },
        { id: 'police_dispatch', label: 'Trigger 999 CCTV Dispatch & Patrol Alert (2F)', spotId: 'police_dispatch_command', floorKey: null, x: 14.0, y: 4.14, z: -116.2 },
        { id: 'police_forensics', label: 'Analyze Trace DNA Evidence in Crime Lab (2F)', spotId: 'police_forensics_lab', floorKey: null, x: 16.8, y: 4.14, z: -129.0 },
      ],
    },
    {
      id: 'magistrate',
      title: 'Royal High Court Magistrate',
      department: 'Grand Courtroom (1F), Docket Clerk, Law Library & Chambers (2F)',
      icon: '⚖️',
      ranks: [
        { title: 'Judicial Law Clerk', pay: 140, xpNeed: 100 },
        { title: 'Crown Advocate & Counsel', pay: 220, xpNeed: 220 },
        { title: 'Senior Trial Justice', pay: 320, xpNeed: 360 },
        { title: 'Appellate Lord Magistrate', pay: 450, xpNeed: 540 },
        { title: 'Lord Chief Justice of the Realm', pay: 640, xpNeed: 800 },
      ],
      tasks: [
        { id: 'docket_clerk', label: 'Review High Court Docket at Clerk Counter (1F)', spotId: 'court_clerk_counter', floorKey: null, x: -22.6, y: 0.24, z: -116.2 },
        { id: 'argue_case', label: 'Argue Trial Case at Counsel Tables (1F)', spotId: 'court_prosecution_tbl', floorKey: null, x: -20.6, y: 0.24, z: -124.8 },
        { id: 'preside_verdict', label: 'Preside Over Trial & Strike Judge Gavel (1F)', spotId: 'court_judge_bench', floorKey: null, x: -17.5, y: 0.24, z: -129.0 },
        { id: 'chambers_brief', label: 'Draft Constitutional Brief in Justice Chambers (2F)', spotId: 'court_judge_chambers', floorKey: null, x: -22.2, y: 4.64, z: -132.2 },
      ],
    },
  ];

  function getTrack(trackId) {
    return TRACKS.find(function (t) { return t.id === trackId; }) || TRACKS[0];
  }

  function ensureCareer(game) {
    const g = game || (window.CrownGame = window.CrownGame || {});
    const dayNow = (g.world && g.world.day) || 1;
    if (!g.career || typeof g.career !== 'object') {
      g.career = {
        trackId: 'physician',
        rankIndex: 0,
        xp: 0,
        shiftsCompleted: 0,
        lifetimeEarnings: 0,
        tasksCompletedToday: {},
        taskDay: dayNow,
        clockedIn: false,
      };
    }
    if (!getTrack(g.career.trackId)) g.career.trackId = 'physician';
    g.career.rankIndex = Math.max(0, Math.min(4, Number(g.career.rankIndex || 0)));
    g.career.xp = Math.max(0, Number(g.career.xp || 0));
    g.career.shiftsCompleted = Math.max(0, Number(g.career.shiftsCompleted || 0));
    g.career.lifetimeEarnings = Math.max(0, Number(g.career.lifetimeEarnings || 0));
    if (!g.career.tasksCompletedToday || typeof g.career.tasksCompletedToday !== 'object') {
      g.career.tasksCompletedToday = {};
    }
    if (g.career.taskDay !== dayNow) {
      g.career.tasksCompletedToday = {};
      g.career.taskDay = dayNow;
    }
    return g.career;
  }

  function getCurrentSummary(game) {
    const c = ensureCareer(game);
    const track = getTrack(c.trackId);
    const rank = track.ranks[c.rankIndex] || track.ranks[0];
    const nextRank = track.ranks[c.rankIndex + 1] || null;
    const doneCount = track.tasks.reduce(function (acc, tk) {
      return acc + (c.tasksCompletedToday[tk.id] ? 1 : 0);
    }, 0);
    return {
      state: c,
      track: track,
      rank: rank,
      nextRank: nextRank,
      doneCount: doneCount,
      totalTasks: track.tasks.length,
    };
  }

  let uniformHandler = null;
  function setUniformHandler(fn) {
    uniformHandler = typeof fn === 'function' ? fn : null;
  }
  function syncUniform(game) {
    const g = game || window.CrownGame;
    const c = ensureCareer(g);
    if (uniformHandler) {
      uniformHandler(c.clockedIn ? c.trackId : null, g);
    }
  }

  function selectTrack(trackId, game) {
    const g = game || window.CrownGame;
    const c = ensureCareer(g);
    const nxt = getTrack(trackId);
    if (!nxt) return false;
    if (c.trackId !== nxt.id) {
      c.trackId = nxt.id;
      c.rankIndex = 0;
      c.xp = 0;
      c.tasksCompletedToday = {};
      c.clockedIn = false;
      if (g && g.toast) g.toast('Joined Career: ' + nxt.title + ' (' + nxt.ranks[0].title + ')!');
    }
    syncUniform(g);
    return true;
  }

  function recordTask(taskId, label, bonusXp, game) {
    const g = game || window.CrownGame;
    if (!g) return null;
    const c = ensureCareer(g);
    const track = getTrack(c.trackId);
    const wasDone = Boolean(c.tasksCompletedToday[taskId]);
    const matchesCurrentTrack = track.tasks.some(function (t) { return t.id === taskId; });
    if (taskId) c.tasksCompletedToday[taskId] = true;

    const xpGain = typeof bonusXp === 'number'
      ? bonusXp
      : (matchesCurrentTrack ? (wasDone ? 20 : 45) : 18);
    c.xp += xpGain;

    let promoted = false;
    while (c.rankIndex < track.ranks.length - 1) {
      const curRank = track.ranks[c.rankIndex];
      if (c.xp >= curRank.xpNeed) {
        c.xp -= curRank.xpNeed;
        c.rankIndex += 1;
        promoted = true;
        const promoBonus = Math.round(track.ranks[c.rankIndex].pay * 0.5);
        g.money = (g.money || 0) + promoBonus;
        c.lifetimeEarnings += promoBonus;
        if (g.toast) {
          g.toast('PROMOTED! ' + track.ranks[c.rankIndex].title + ' (+₡' + promoBonus + ' Promotion Bonus!)');
        }
      } else {
        break;
      }
    }
    return { xpGain: xpGain, promoted: promoted, matchesTrack: matchesCurrentTrack, label: label || taskId };
  }

  function toggleShift(game) {
    const g = game || window.CrownGame;
    const sum = getCurrentSummary(g);
    const c = sum.state;
    if (!c.clockedIn) {
      c.clockedIn = true;
      syncUniform(g);
      if (g.toast) {
        const placeTxt = c.trackId === 'monarch'
          ? 'Versailles Palace & Royal High Court'
          : (c.trackId === 'police' || c.trackId === 'magistrate')
            ? 'Justice Plaza Precinct & High Court'
            : 'Seoul Royal Medical Centre';
        g.toast('Clocked In as ' + sum.rank.title + ' — Complete duties across ' + placeTxt + '!');
      }
      return { clockedIn: true };
    }
    const basePay = sum.rank.pay;
    const taskBonus = sum.doneCount * 45;
    const totalPay = basePay + taskBonus;
    c.clockedIn = false;
    c.shiftsCompleted += 1;
    c.lifetimeEarnings += totalPay;
    g.money = (g.money || 0) + totalPay;
    const shiftRec = recordTask('__shift_complete', 'Completed Hospital Shift', 35 + sum.doneCount * 15, g);
    if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 14, fun: 8 });
    syncUniform(g);
    if (g.toast) {
      g.toast('Shift Complete! Earned +₡' + totalPay + ' (' + sum.doneCount + ' daily tasks bonus)');
    }
    return { clockedIn: false, pay: totalPay, promoted: shiftRec && shiftRec.promoted };
  }

  function renderCareerSheet(opts) {
    const actionTitle = opts.actionTitle;
    const actionList = opts.actionList;
    const game = opts.game || window.CrownGame;
    const onClose = opts.onClose || function () {};
    const onGoTask = opts.onGoTask || function () {};
    const onRefreshHud = opts.onRefreshHud || function () {};

    const sum = getCurrentSummary(game);
    const c = sum.state;
    const track = sum.track;
    const pct = sum.nextRank ? Math.min(100, Math.round((c.xp / sum.rank.xpNeed) * 100)) : 100;

    actionTitle.innerHTML = '<span class="s4-plumbob"></span>Sims Career Panel · ' + track.icon + ' ' + track.ranks[c.rankIndex].title;
    actionList.innerHTML = '';

    // Active Career Summary Card
    const card = document.createElement('div');
    card.style.cssText = 'padding:12px;border-radius:14px;background:rgba(244,249,252,0.96);border:1.5px solid #c6dce7;margin-bottom:4px;';
    card.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
      '<div><div style="font-size:11px;font-weight:800;color:#2b6c88;text-transform:uppercase;letter-spacing:0.05em;">' + track.title + '</div>' +
      '<div style="font-size:15px;font-weight:800;color:#173242;">Rank ' + (c.rankIndex + 1) + '/5 · ' + sum.rank.title + '</div>' +
      '<div style="font-size:11px;color:#4a6778;">' + track.department + '</div></div>' +
      '<div style="text-align:right;"><div style="font-size:15px;font-weight:800;color:#1c7c54;">₡' + sum.rank.pay + '/shift</div>' +
      '<div style="font-size:11px;color:#556f7d;">Shifts: ' + c.shiftsCompleted + '</div></div></div>' +
      '<div style="margin-top:8px;height:8px;border-radius:99px;background:#d8e6ee;overflow:hidden;">' +
      '<div style="width:' + pct + '%;height:100%;background:linear-gradient(90deg,#2d9e6b,#3db5d8);"></div></div>' +
      '<div style="display:flex;justify-content:space-between;font-size:11px;color:#466575;margin-top:4px;">' +
      '<span>Promotion XP: ' + c.xp + (sum.nextRank ? (' / ' + sum.rank.xpNeed + ' → ' + sum.nextRank.title) : ' (Max Rank)') + '</span>' +
      '<span>' + (window.CrownSave && window.CrownSave.getWeekday ? window.CrownSave.getWeekday((game.world && game.world.day) || 1) + ' · ' : '') + 'Today: ' + sum.doneCount + '/' + sum.totalTasks + ' tasks</span></div>';
    actionList.appendChild(card);

    // Clock In / Collect Shift Pay button
    const shiftBtn = document.createElement('button');
    shiftBtn.type = 'button';
    shiftBtn.className = 'world-action-item s4-card ' + (c.clockedIn ? 's4-cat-meal' : 's4-cat-skill');
    const shiftStrong = document.createElement('strong');
    shiftStrong.textContent = c.clockedIn
      ? ('Finish Shift & Collect +₡' + (sum.rank.pay + sum.doneCount * 45) + ' Crowns')
      : ('Clock In For Shift (' + sum.rank.title + ' · Base ₡' + sum.rank.pay + ')');
    const shiftHint = document.createElement('span');
    shiftHint.textContent = c.clockedIn
      ? ('Each completed duty today adds +₡45 bonus & promotion XP (' + sum.doneCount + ' done)')
      : 'Start work shift — any clinical, lab, EMS, pharmacy, or hospital duty counts!';
    shiftBtn.appendChild(shiftStrong);
    shiftBtn.appendChild(shiftHint);
    shiftBtn.addEventListener('click', function () {
      toggleShift(game);
      onRefreshHud();
      renderCareerSheet(opts);
    });
    actionList.appendChild(shiftBtn);

    // Daily Shift Tasks with Direct Go buttons
    const tasksHdr = document.createElement('div');
    tasksHdr.style.cssText = 'font-size:11px;font-weight:800;color:#4a5d68;text-transform:uppercase;letter-spacing:0.06em;margin:6px 2px 2px;';
    tasksHdr.textContent = 'Daily Shift Tasks (Tap Go to Travel Directly to Duty)';
    actionList.appendChild(tasksHdr);

    track.tasks.forEach(function (tk) {
      const done = Boolean(c.tasksCompletedToday[tk.id]);
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'world-action-item s4-card ' + (done ? 's4-cat-sleep' : 's4-cat-friendly');
      const tEl = document.createElement('strong');
      tEl.textContent = (done ? '✅ ' : '⬜ ') + tk.label;
      const hEl = document.createElement('span');
      hEl.textContent = done
        ? 'Completed today (+₡45 shift bonus unlocked · Tap to visit again)'
        : 'Go straight to department duty to perform animated medical task (+45 XP)';
      row.appendChild(tEl);
      row.appendChild(hEl);
      row.addEventListener('click', function () {
        onClose();
        onGoTask(tk);
      });
      actionList.appendChild(row);
    });

    // Switch Career Track Section
    const switchHdr = document.createElement('div');
    switchHdr.style.cssText = 'font-size:11px;font-weight:800;color:#4a5d68;text-transform:uppercase;letter-spacing:0.06em;margin:8px 2px 2px;';
    switchHdr.textContent = 'Choose or Switch Career Track (' + TRACKS.length + ' Royal, Hospital & Civic Tracks)';
    actionList.appendChild(switchHdr);

    TRACKS.forEach(function (tr) {
      const active = tr.id === c.trackId;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'world-action-item s4-card ' + (active ? 's4-cat-care' : '');
      const tEl = document.createElement('strong');
      tEl.textContent = tr.icon + ' ' + tr.title + (active ? ' · [Active]' : '');
      const hEl = document.createElement('span');
      hEl.textContent = tr.department + ' · ₡' + tr.ranks[0].pay + '–₡' + tr.ranks[tr.ranks.length - 1].pay + '/shift';
      btn.appendChild(tEl);
      btn.appendChild(hEl);
      btn.addEventListener('click', function () {
        if (!active) {
          selectTrack(tr.id, game);
          onRefreshHud();
          renderCareerSheet(opts);
        }
      });
      actionList.appendChild(btn);
    });
  }

  window.CrownCareer = {
    TRACKS: TRACKS,
    ensureCareer: ensureCareer,
    getCurrentSummary: getCurrentSummary,
    selectTrack: selectTrack,
    recordTask: recordTask,
    toggleShift: toggleShift,
    setUniformHandler: setUniformHandler,
    syncUniform: syncUniform,
    renderCareerSheet: renderCareerSheet,
  };
})();
