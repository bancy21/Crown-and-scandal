/* Crown & Scandal — Royal Succession Campaign, Court Petitions & Dynasty Family Tree */
(function () {
  'use strict';

  window.CrownGame = window.CrownGame || {};
  window.CrownScreens = window.CrownScreens || {};

  const RULE_STYLES = [
    {
      id: 'benevolent',
      label: 'Benevolent Grace',
      desc: 'Lower scandal risk & stronger Queen Mother favour',
    },
    {
      id: 'diplomatic',
      label: 'Velvet Diplomacy',
      desc: 'Balanced clout gains & foreign house alliances',
    },
    {
      id: 'iron-fisted',
      label: 'Iron-Fisted Crown',
      desc: 'Higher treasury levies with sharper court gossip',
    },
  ];

  const ROYAL_LAWS = [
    {
      id: 'taxRate',
      title: 'Crown Taxation & Treasury',
      options: [
        { id: 'charitable', label: 'Charitable Tax Relief', desc: '+₡60 daily Crown Tax, -2% Scandal/day & popular goodwill' },
        { id: 'standard', label: 'Balanced Crown Charter', desc: '+₡140 daily Crown Tax & steady Kingdom standing' },
        { id: 'heavy', label: 'Heavy Treasury Levy', desc: '+₡260 daily Crown Tax, +3% Scandal/day across Riviera' },
      ],
    },
    {
      id: 'marriageLaw',
      title: 'Royal Betrothal & Marriage Statute',
      options: [
        { id: 'free_choice', label: 'Free Heart Marriage', desc: 'Royal heirs and nobles may wed by personal affection' },
        { id: 'royal_assent', label: 'Royal Assent Statute', desc: 'House unions require Sovereign sanction (+2 Clout on pacts)' },
      ],
    },
    {
      id: 'judiciaryMode',
      title: 'High Court & Justice Policy',
      options: [
        { id: 'clemency', label: 'Royal Clemency & Mercy', desc: '+1 bonus Queen Mother Favour on benevolent court rulings' },
        { id: 'statutory', label: 'Strict Statutory Code', desc: '+1 bonus Clout when enforcing rigid High Court justice' },
      ],
    },
    {
      id: 'pressCensorship',
      title: 'Crown Dispatch & Press Edict',
      options: [
        { id: 'free_gazette', label: 'Free Press Gazette', desc: 'Unfettered Riviera society reporting & lively gossip' },
        { id: 'crown_approved', label: 'Crown Approved Releases', desc: 'Dampens court scandal spikes from disputed rulings' },
      ],
    },
  ];

  const STAFF_DIRECTIVES = [
    { id: 'banquet_service', label: 'Silver Dining & Tea Watch', desc: '1F Scullery & State Banquet readiness (+Poise on palace dining)' },
    { id: 'estate_maintenance', label: 'Wings & Gardens Upkeep', desc: 'Tight steward rationing (-20% daily palace & estate bills)' },
    { id: 'high_security', label: 'Royal Guard Patrols', desc: 'Heightened Watch patrols across the 4F Vault & Cour d’Honneur' },
    { id: 'public_tours', label: 'Heritage Wing Tours', desc: 'Opens West State Galleries by day (+₡75 daily ticket revenue)' },
  ];

  const NOBLE_TITLES = ['Duke/Duchess', 'Marquis/Marquise', 'Count/Countess', 'Baron/Baroness'];

  const PEERAGE_CANDIDATES = [
    'Lord Chancellor Armitage',
    'Duke Alexandre',
    'Captain Henri',
    'Lady Vivienne',
    'Admiral St. Claire',
  ];

  const SAGA_CHAPTERS = [
    {
      num: 1,
      title: 'Chapter I · Eyes of the Court',
      summary: 'Reclaim your standing at Versailles Château by greeting the Crown and holding court from the Throne.',
      rewardText: '+₡250 Crowns, +4 Clout, +6 Queen Mother Favour',
      goals: [
        { key: 'greetedMonarch', label: 'Speak with King Henri IV or Queen Mother Célestine in the Palace' },
        { key: 'heldThroneCourt', label: 'Hold Royal Court or hear a Petition at the 1F Ballroom Throne' },
        { key: 'clout58', label: 'Reach 58+ Crown Clout', check: function (g) { return ((g.reputation && g.reputation.clout) || 0) >= 58; } },
      ],
      reward: { money: 250, clout: 4, favour: 6, scandal: 0 },
      headline: 'Crown Dispatch: Crown Princess commands the Hall of Mirrors as courtiers rally to House %HOUSE%!',
    },
    {
      num: 2,
      title: 'Chapter II · Whispers & Rivalries',
      summary: 'Address Lady Vivienne’s court intrigue and keep royal scandal below 20% across Riviera society.',
      rewardText: '+₡350 Crowns, +5 Clout, -5% Scandal',
      goals: [
        { key: 'confrontedVivienne', label: 'Confront Scheming Cousin Lady Vivienne in the 1F Palace' },
        { key: 'scandalLow', label: 'Keep Court Scandal at 20% or lower', check: function (g) { return ((g.reputation && g.reputation.scandal) || 0) <= 20; } },
      ],
      reward: { money: 350, clout: 5, favour: 4, scandal: -5 },
      headline: 'Crown Dispatch: Whispers silenced! Lady Vivienne’s rumors backfire as House %HOUSE% stands unshaken.',
    },
    {
      num: 3,
      title: 'Chapter III · Alliances & Grandeur',
      summary: 'Inspect the 4F Crown Jewels, host a royal celebration, and seal a diplomatic alliance.',
      rewardText: '+₡500 Crowns, +6 Clout, +6 Queen Mother Favour',
      goals: [
        { key: 'inspectedCrownJewels', label: 'Inspect Dynasty Crown Jewels in the 4F Royal Treasury Vault' },
        { key: 'hostedRoyalEvent', label: 'Host any Royal Event (Banquet, Ball, Wedding or Gala)' },
        { key: 'sealedAlliance', label: 'Seal a Diplomatic Alliance (via Court Petitions or Alliance Charter)' },
      ],
      reward: { money: 500, clout: 6, favour: 6, scandal: 0 },
      headline: 'Crown Dispatch: Grand banners unite Versailles and Montclair under a landmark Royal Alliance!',
    },
    {
      num: 4,
      title: 'Chapter IV · Sovereign Justice & Decrees',
      summary: 'Exercise royal authority in the 4F Advisory Office and the Royal High Courthouse.',
      rewardText: '+₡750 Crowns, +8 Clout, +6 Queen Mother Favour',
      goals: [
        { key: 'signedDecree', label: 'Sign a State Decree or Stipend in the 4F Private Royal Office' },
        { key: 'presidedJustice', label: 'Resolve a Royal Court Petition or High Court Case' },
        { key: 'courtStanding', label: 'Reach 72+ Clout & 65+ Queen Mother Favour', check: function (g) {
          const r = g.reputation || {};
          return (r.clout || 0) >= 72 && (r.queenMotherFavour || 60) >= 65;
        } },
      ],
      reward: { money: 750, clout: 8, favour: 6, scandal: -3 },
      headline: 'Crown Dispatch: Sovereign decrees and High Court wisdom earn unanimous applause from the Peers!',
    },
    {
      num: 5,
      title: 'Chapter V · The Royal Coronation',
      summary: 'Ascend the gilded dais in the 1F Grand Ballroom to be crowned Sovereign Monarch.',
      rewardText: 'Rank: Queen Sovereign, +₡2,500 Treasury Grant & Clout 100',
      goals: [
        { key: 'coronationReady', label: 'Stand ready: 80+ Clout, 65+ Queen Mother Favour & Scandal <= 25%', check: function (g) {
          const r = g.reputation || {};
          return (r.clout || 0) >= 80 && (r.queenMotherFavour || 60) >= 65 && (r.scandal || 0) <= 25;
        } },
        { key: 'coronationComplete', label: 'Proclaim the Royal Coronation Ceremony at the 1F Ballroom Thrones' },
      ],
      reward: { money: 0, clout: 0, favour: 0, scandal: 0 },
      headline: 'CORONATION EXTRA: Long live Her Majesty! House %HOUSE% ascends the Golden Throne of Riviera!',
    },
  ];

  const COURT_PETITIONS = [
    {
      id: 'vivienne_leak',
      speaker: 'Lady Vivienne (Court Rival)',
      title: 'Leaked Palace Guest List',
      prompt: 'Rumors swirl that Lady Vivienne slipped an unapproved palace guest ledger to Crown Dispatch columnists before tonight’s salon.',
      choices: [
        {
          label: 'Publish the Official Court Chronicle First (-₡60)',
          cost: 60,
          clout: 6,
          scandal: -8,
          favour: 5,
          headline: 'Crown Dispatch: Official Versailles chronicle steals the spotlight, disarming salon rumors!',
          outcome: 'Your dignified transparency outshines the leak (-8% Scandal, +6 Clout).',
        },
        {
          label: 'Summon Vivienne Before the Council',
          cost: 0,
          clout: 5,
          scandal: 2,
          favour: 3,
          milestone: 'confrontedVivienne',
          headline: 'Crown Dispatch: Sharp words exchanged inside Versailles Chambers as cousin rivalry heats up!',
          outcome: 'Vivienne retreats under council scrutiny (+5 Clout, +2% Scandal).',
        },
        {
          label: 'Banquet & Charm the Press Syndicate (+₡110 Gift)',
          cost: 0,
          moneyGain: 110,
          clout: 3,
          scandal: 4,
          favour: -2,
          headline: 'Crown Dispatch: Champagne hampers silence whispers — though gossips raise eyebrows.',
          outcome: 'Columnists pocket the tribute (+₡110 Crowns, +4% Scandal).',
        },
      ],
    },
    {
      id: 'montclair_alliance',
      speaker: 'Duke Alexandre of Montclair',
      title: 'House Montclair Diplomatic Charter',
      prompt: 'Duke Alexandre petitions the Crown for a mutual coastal trade and maritime ceremony alliance between House Montclair and Versailles.',
      choices: [
        {
          label: 'Seal the Grand Diplomatic Alliance (-₡120)',
          cost: 120,
          clout: 9,
          scandal: -3,
          favour: 8,
          milestone: 'sealedAlliance',
          allianceHouse: 'House Montclair',
          alliancePact: 'Riviera Maritime & Court Accord',
          headline: 'Crown Dispatch: Royal Seal affixed! House Montclair & the Crown proclaim an enduring alliance!',
          outcome: 'Alliance sealed! (+9 Clout, +8 Queen Mother Favour).',
        },
        {
          label: 'Ratify Selective Harbour Tariffs (+₡220)',
          cost: 0,
          moneyGain: 220,
          clout: 4,
          scandal: 1,
          favour: 2,
          milestone: 'sealedAlliance',
          allianceHouse: 'House Montclair',
          alliancePact: 'Coastal Trade Treaty',
          headline: 'Crown Dispatch: Crown Treasury collects new Montclair harbour duties under selective accord.',
          outcome: 'Treasury enriched & trade pact signed (+₡220, +4 Clout).',
        },
        {
          label: 'Defer to King Henri IV for Review',
          cost: 0,
          clout: 2,
          scandal: -2,
          favour: 4,
          headline: 'Crown Dispatch: Crown Princess consults King Henri IV on Montclair diplomatic protocol.',
          outcome: 'Prudent deference pleases the Dowager Queen (+4 Favour).',
        },
      ],
    },
    {
      id: 'high_court_pardon',
      speaker: 'Lord Chancellor Armitage',
      title: 'Royal Prerogative & High Court Appeal',
      prompt: 'A Riviera merchant family appeals an old customs fine before the Crown and Royal High Courthouse.',
      choices: [
        {
          label: 'Issue a Benevolent Royal Pardon (-₡50)',
          cost: 50,
          clout: 7,
          scandal: -6,
          favour: 6,
          headline: 'Crown Dispatch: Cheers erupt outside the High Courthouse as the Crown grants mercy!',
          outcome: 'Public goodwill surges (-6% Scandal, +7 Clout, +6 Favour).',
        },
        {
          label: 'Remand for Formal High Court Verdict (+₡180)',
          cost: 0,
          moneyGain: 180,
          clout: 5,
          scandal: 0,
          favour: 4,
          headline: 'Crown Dispatch: High Court upholds Crown statutory law with impeccable composure.',
          outcome: 'Lawful authority reinforced (+₡180, +5 Clout).',
        },
        {
          label: 'Double the Fine for Royal Treasury (+₡340)',
          cost: 0,
          moneyGain: 340,
          clout: 2,
          scandal: 7,
          favour: -4,
          headline: 'Crown Dispatch: Crown levies steep customs penalty — merchants mutter of iron-fisted rule.',
          outcome: 'Treasury swells, though court gossips stir (+₡340, +7% Scandal).',
        },
      ],
    },
    {
      id: 'hospital_charter',
      speaker: 'Queen Mother Célestine',
      title: 'Seoul Royal Medical Patronage Charter',
      prompt: 'Queen Mother Célestine asks how the Crown should support Seoul Royal Medical Centre & the Children’s Wing this season.',
      choices: [
        {
          label: 'Endow the Children’s & Maternity Ward (-₡140)',
          cost: 140,
          clout: 10,
          scandal: -7,
          favour: 10,
          headline: 'Crown Dispatch: Royal Endowment illuminates the Children’s Wing — Queen Mother beams with pride!',
          outcome: 'Beloved across the Kingdom (+10 Clout, +10 Queen Mother Favour, -7% Scandal).',
        },
        {
          label: 'Deliver Personal Royalty Keynote (+₡80 Grant)',
          cost: 0,
          moneyGain: 80,
          clout: 5,
          scandal: -2,
          favour: 5,
          headline: 'Crown Dispatch: Crown Princess addresses physicians and scholars at the Grand Atrium.',
          outcome: 'Graceful leadership wins respect (+5 Clout, +5 Favour).',
        },
        {
          label: 'Audit Hospital Fees for Treasury Cut (+₡240)',
          cost: 0,
          moneyGain: 240,
          clout: -2,
          scandal: 6,
          favour: -6,
          headline: 'Crown Dispatch: Budget tightening sparks debate among Riviera nobles.',
          outcome: 'Crowns saved, but Queen Mother frowns (-6 Favour, +6% Scandal).',
        },
      ],
    },
    {
      id: 'yacht_berth_dispute',
      speaker: 'Captain Henri & Riviera Harbourmaster',
      title: 'Mediterranean Royal Harbour Charter',
      prompt: 'Foreign yachts request sovereign mooring rights beside the 39m Riviera Royal Superyacht before the sunset season.',
      choices: [
        {
          label: 'Host Visiting Envoys With Champagne Toast (-₡90)',
          cost: 90,
          clout: 8,
          scandal: -2,
          favour: 5,
          milestone: 'sealedAlliance',
          allianceHouse: 'House Aurelia',
          alliancePact: 'Mediterranean Yacht & Envoy Accord',
          headline: 'Crown Dispatch: Crystal flutes clink by Riviera Pier as House Aurelia joins the Royal Pact!',
          outcome: 'Maritime alliance sealed (+8 Clout, +5 Favour).',
        },
        {
          label: 'Charge Sovereign Pier Docking Dues (+₡260)',
          cost: 0,
          moneyGain: 260,
          clout: 4,
          scandal: 1,
          favour: 2,
          headline: 'Crown Dispatch: Riviera Marina enforces strict Crown docking tariffs (+₡260 Crowns).',
          outcome: 'Harbour revenue rises (+₡260, +4 Clout).',
        },
        {
          label: 'Reserve the Whole Pier Exclusively for the Crown',
          cost: 0,
          clout: 6,
          scandal: 3,
          favour: 1,
          headline: 'Crown Dispatch: Royal Superyacht commands sole sanctuary along the Riviera waterfront.',
          outcome: 'Unmatched exclusivity (+6 Clout, +3% Scandal).',
        },
      ],
    },
    {
      id: 'royal_gala_patronage',
      speaker: 'Grand Chamberlain',
      title: 'Versailles Ballroom Restoration & Gala',
      prompt: 'Artisans ask whether to gild the 1F Ballroom chandeliers ahead of the upcoming royal season.',
      choices: [
        {
          label: 'Commission Pure Gold Gilding (-₡150)',
          cost: 150,
          clout: 9,
          scandal: -2,
          favour: 8,
          headline: 'Crown Dispatch: Versailles Hall of Mirrors & East Ballroom shimmer under newly gilded chandeliers!',
          outcome: 'Palace prestige soars (+9 Clout, +8 Favour).',
        },
        {
          label: 'Open Public Palace Heritage Tour (+₡190)',
          cost: 0,
          moneyGain: 190,
          clout: 6,
          scandal: -4,
          favour: 4,
          headline: 'Crown Dispatch: Citizens marvel at Versailles tapestries on Royal Heritage Day!',
          outcome: 'Beloved by town & court alike (+₡190, +6 Clout, -4% Scandal).',
        },
        {
          label: 'Reallocate Artisan Funds to Treasury (+₡290)',
          cost: 0,
          moneyGain: 290,
          clout: 1,
          scandal: 4,
          favour: -3,
          headline: 'Crown Dispatch: Ballroom refurbishment postponed; palace purists whisper in salons.',
          outcome: 'Budget bolstered (+₡290, +4% Scandal).',
        },
      ],
    },
    {
      id: 'staff_guild_petition',
      speaker: 'Head Butler Henri & Palace Stewards',
      title: 'Palace Household Guild Petition',
      prompt: 'Head Butler Henri presents a petition from the scullery chefs, footmen, and chambermaids requesting seasonal wage parity and replenished silver dining sets.',
      choices: [
        {
          label: 'Approve Wage Parity & Silver Service (-₡100)',
          cost: 100,
          clout: 7,
          scandal: -4,
          favour: 6,
          headline: 'Crown Dispatch: Versailles household staff cheer Sovereign generosity across every wing!',
          outcome: 'Palace morale shines (+7 Clout, +6 Favour, -4% Scandal).',
        },
        {
          label: 'Fund Kitchen Scullery Upgrades Only (-₡60)',
          cost: 60,
          clout: 5,
          scandal: -1,
          favour: 4,
          headline: 'Crown Dispatch: Royal Bakehouse & Copper Scullery receive gleaming new cookware.',
          outcome: 'Kitchen guild satisfied (+5 Clout, +4 Favour).',
        },
        {
          label: 'Defer to Treasury Steward Audit (+₡130)',
          cost: 0,
          moneyGain: 130,
          clout: -2,
          scandal: 3,
          favour: -3,
          headline: 'Crown Dispatch: Palace servants grumble as Crown stewards freeze seasonal allowances.',
          outcome: 'Crowns saved, though staff mutter (+₡130, +3% Scandal).',
        },
      ],
    },
    {
      id: 'midnight_dispatch_scandal',
      speaker: 'Crown Dispatch Chief Editor',
      title: 'Midnight Palace Corridor Rumor',
      prompt: 'An anonymous broadsheet alleges secret treasury ledger transfers between the 4F Vault and Montclair envoys. Morning editions go to press within the hour.',
      choices: [
        {
          label: 'Release Full Privy Council Audit (-₡70)',
          cost: 70,
          clout: 8,
          scandal: -7,
          favour: 5,
          headline: 'Crown Dispatch: Open Privy Ledger dispels midnight broadsheet rumors with impeccable proof!',
          outcome: 'Rumors crushed with transparency (+8 Clout, -7% Scandal).',
        },
        {
          label: 'Settle & Suppress Pamphlet Printers (-₡120)',
          cost: 120,
          clout: 3,
          scandal: -5,
          favour: 2,
          headline: 'Crown Dispatch: Rival pamphlet presses close quietly before dawn.',
          outcome: 'Paperwork vanishes (-5% Scandal, +3 Clout).',
        },
        {
          label: 'Dismiss Broadsheet & Fine Publishers (+₡90)',
          cost: 0,
          moneyGain: 90,
          clout: 4,
          scandal: 5,
          favour: -2,
          headline: 'Crown Dispatch: Sovereign fines rebellious broadsheet — salon whispers linger.',
          outcome: 'Treasury collects fine, gossips talk (+₡90, +5% Scandal).',
        },
      ],
    },
    {
      id: 'maritime_succession_summit',
      speaker: 'Admiral St. Claire & Foreign Envoys',
      title: 'Foreign Succession & Maritime Summit',
      prompt: 'Mediterranean envoys convene in the 5F Diplomatic Council Room to sign a joint Crown Sea Lane & Royal Succession Recognition Pact.',
      choices: [
        {
          label: 'Ratify Grand Riviera Treaty (-₡110)',
          cost: 110,
          clout: 9,
          scandal: -3,
          favour: 7,
          milestone: 'sealedAlliance',
          allianceHouse: 'Grand Riviera League',
          alliancePact: 'Crown Maritime & Succession Accord',
          headline: 'Crown Dispatch: Neighboring duchies ratify Versailles Succession & Sea Lane Treaty!',
          outcome: 'Historic pact sealed (+9 Clout, +7 Favour, -3% Scandal).',
        },
        {
          label: 'Exact Sovereign Channel Tolls (+₡240)',
          cost: 0,
          moneyGain: 240,
          clout: 5,
          scandal: 2,
          favour: 2,
          milestone: 'sealedAlliance',
          allianceHouse: 'Mediterranean Guilds',
          alliancePact: 'Crown Shipping Tariff Charter',
          headline: 'Crown Dispatch: Foreign merchant fleets pledge annual Crown shipping dues.',
          outcome: 'Harbour charter signed (+₡240, +5 Clout).',
        },
        {
          label: 'Adjourn Summit for Further Deliberation',
          cost: 0,
          clout: 3,
          scandal: -2,
          favour: 4,
          headline: 'Crown Dispatch: Crown Princess weighs maritime treaties inside the 5F Diplomatic Chamber.',
          outcome: 'Measured diplomacy respected (+3 Clout, +4 Favour).',
        },
      ],
    },
  ];

  if (!document.getElementById('crown-dynasty-styles')) {
    const style = document.createElement('style');
    style.id = 'crown-dynasty-styles';
    style.textContent = `
      .dyn-sec-title {
        font-family: var(--font-display);
        font-size: 18px;
        font-weight: 700;
        color: var(--ink-primary);
        margin: 0 0 6px;
      }
      .dyn-meta-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 10px;
        font-size: 12.5px;
        color: var(--ink-muted);
        font-variant-numeric: tabular-nums;
      }
      .dyn-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 8px;
      }
      @media (min-width: 500px) {
        .dyn-grid.two {
          grid-template-columns: 1fr 1fr;
        }
      }
      .dyn-card {
        padding: 11px 13px;
        border-radius: 13px;
        border: 1px solid rgba(184, 137, 56, 0.28);
        background: rgba(255, 252, 247, 0.86);
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .dyn-card-head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 8px;
        font-size: 13.5px;
        font-weight: 700;
        color: var(--ink-primary);
      }
      .dyn-card-sub {
        font-size: 12px;
        line-height: 1.45;
        color: var(--ink-muted);
      }
      .dyn-bar {
        height: 6px;
        border-radius: 99px;
        background: rgba(45, 26, 36, 0.1);
        overflow: hidden;
        margin-top: 3px;
      }
      .dyn-bar-fill {
        height: 100%;
        border-radius: 99px;
        background: linear-gradient(90deg, #b88938, #e6c367);
      }
      .dyn-goal-row {
        font-size: 12.5px;
        line-height: 1.45;
        color: var(--ink-primary);
        display: flex;
        gap: 7px;
        align-items: flex-start;
      }
      .dyn-goal-row.done {
        color: #1f6b48;
      }
      .dyn-crest-bar {
        height: 4px;
        border-radius: 99px;
        width: 100%;
      }
    `;
    document.head.appendChild(style);
  }

  function ensureStory(game) {
    const g = game || (window.CrownGame = window.CrownGame || {});
    if (!g.reputation) {
      g.reputation = {
        clout: 50,
        scandal: 0,
        rank: 'Crown Heiress',
        queenMotherFavour: 60,
        ruleStyle: 'benevolent',
      };
    }
    if (typeof g.reputation.queenMotherFavour !== 'number') {
      g.reputation.queenMotherFavour = 60;
    }
    if (!g.reputation.ruleStyle) {
      g.reputation.ruleStyle = 'benevolent';
    }
    if (!g.story || typeof g.story !== 'object') {
      g.story = {
        chapter: 1,
        completedChapters: {},
        milestones: {},
        resolvedPetitions: [],
        petitionsHeard: 0,
        coronationUnlockedAt: null,
      };
    }
    if (typeof g.story.chapter !== 'number' || g.story.chapter < 1) g.story.chapter = 1;
    if (!g.story.completedChapters || typeof g.story.completedChapters !== 'object') g.story.completedChapters = {};
    if (!g.story.milestones || typeof g.story.milestones !== 'object') g.story.milestones = {};
    if (!Array.isArray(g.story.resolvedPetitions)) g.story.resolvedPetitions = [];
    if (typeof g.story.petitionsHeard !== 'number') g.story.petitionsHeard = 0;

    if (!g.dynasty || !Array.isArray(g.dynasty.members) || !g.dynasty.members.length) {
      const hName = (g.household && g.household.houseName) || 'Valois';
      const hmName = (g.household && g.household.homeland) || "Côte d'Azur Riviera";
      g.dynasty = {
        houseName: hName,
        homeland: hmName,
        members: [
          { id: 'queen-mother', name: 'Dowager Queen Celestine of ' + hName, role: 'Queen Mother', generation: 1, relation: 'Grandmother · Matriarch', status: 'Living', favour: g.reputation.queenMotherFavour || 65 },
          { id: 'sovereign-parent', name: 'King Henri of ' + hName, role: 'Reigning Monarch', generation: 2, relation: 'Father · Sovereign', status: 'Living', favour: 70 },
          { id: 'player-heir', name: (g.princess && g.princess.firstName) ? (g.princess.firstName + ' (You)') : 'Crown Princess (You)', role: g.reputation.rank || 'Heir Apparent', generation: 3, relation: 'Player · House ' + hName, status: 'Active', favour: 100 },
          { id: 'scheming-cousin', name: 'Lady Vivienne of ' + hName, role: 'Royal Cousin', generation: 3, relation: 'Cousin · Court Rival', status: 'Living', favour: 38 },
        ],
        alliances: [{ house: hmName, pact: 'Sovereign Charter', strength: 'Active' }],
      };
    }
    return g.story;
  }

  function isGoalMet(goal, g, story) {
    if (!goal) return false;
    if (typeof goal.check === 'function') return Boolean(goal.check(g, story));
    return Boolean(story && story.milestones && story.milestones[goal.key]);
  }

  function pushDispatch(g, text) {
    if (!g) return;
    if (!Array.isArray(g.gossipLog)) g.gossipLog = [];
    const houseName = (g.household && g.household.houseName) || 'Valois';
    const clean = String(text || '').replace(/%HOUSE%/g, houseName);
    g.gossipLog.unshift({
      day: (g.world && g.world.day) || 1,
      text: clean,
    });
    if (g.gossipLog.length > 24) g.gossipLog.length = 24;
  }

  function updateDerivedRank(g) {
    if (!g || !g.reputation) return;
    const st = ensureStory(g);
    const rep = g.reputation;
    if (st.milestones.coronationComplete) {
      rep.rank = 'Queen Sovereign';
      return;
    }
    const clout = Number(rep.clout || 50);
    if (clout >= 85 && st.chapter >= 4) rep.rank = 'Princess Regent';
    else if (clout >= 72) rep.rank = 'Her Royal Highness';
    else if (clout >= 60) rep.rank = 'Crown Princess';
    else rep.rank = 'Crown Heiress';
  }

  function syncStoryProgress(game) {
    const g = game || window.CrownGame;
    const st = ensureStory(g);
    let advanced = false;

    // Advance sequentially while active chapter's goals are satisfied (Chapters 1..4 auto-advance; Chapter 5 concludes via Coronation!)
    while (st.chapter <= 5) {
      const ch = SAGA_CHAPTERS[st.chapter - 1];
      if (!ch) break;
      const allDone = ch.goals.every(function (gl) {
        return isGoalMet(gl, g, st);
      });
      if (!allDone) break;
      if (!st.completedChapters[ch.num]) {
        st.completedChapters[ch.num] = true;
        if (ch.reward) {
          g.money = Number(g.money || 0) + (ch.reward.money || 0);
          g.reputation.clout = Math.max(0, Math.min(100, (g.reputation.clout || 50) + (ch.reward.clout || 0)));
          g.reputation.queenMotherFavour = Math.max(0, Math.min(100, (g.reputation.queenMotherFavour || 60) + (ch.reward.favour || 0)));
          g.reputation.scandal = Math.max(0, Math.min(100, (g.reputation.scandal || 0) + (ch.reward.scandal || 0)));
        }
        if (ch.headline) pushDispatch(g, ch.headline);
        if (g.toast) {
          g.toast('Saga Complete: ' + ch.title + '! (' + ch.rewardText + ')');
        }
        if (window.CrownAudio && typeof window.CrownAudio.playSelect === 'function') {
          window.CrownAudio.playSelect();
        }
        advanced = true;
      }
      if (st.chapter < 6) {
        st.chapter += 1;
      } else {
        break;
      }
    }

    updateDerivedRank(g);
    if (g.dynasty && Array.isArray(g.dynasty.members)) {
      const qm = g.dynasty.members.find(function (m) { return m.id === 'queen-mother'; });
      if (qm) qm.favour = Math.round(g.reputation.queenMotherFavour || 60);
      const pl = g.dynasty.members.find(function (m) { return m.id === 'player-heir'; });
      if (pl) {
        pl.role = g.reputation.rank || 'Crown Heiress';
        if (g.princess && g.princess.firstName) pl.name = g.princess.firstName + ' (You)';
      }
    }
    if (advanced && window.CrownSave && typeof window.CrownSave.save === 'function') {
      window.CrownSave.save(true);
    }
    return getChapterInfo(g);
  }

  function recordMilestone(key, game) {
    const g = game || window.CrownGame;
    if (!g) return null;
    const st = ensureStory(g);
    if (key) st.milestones[key] = true;
    const info = syncStoryProgress(g);
    if (window.CrownSave && typeof window.CrownSave.save === 'function') {
      window.CrownSave.save(true);
    }
    return info;
  }

  function getChapterInfo(game) {
    const g = game || window.CrownGame;
    const st = ensureStory(g);
    const rep = g.reputation || {};
    const crowned = Boolean(st.milestones.coronationComplete);
    const activeIdx = Math.min(SAGA_CHAPTERS.length - 1, Math.max(0, (st.chapter || 1) - 1));
    const chapterObj = SAGA_CHAPTERS[activeIdx];
    const goalsState = chapterObj.goals.map(function (gl) {
      return {
        key: gl.key,
        label: gl.label,
        done: isGoalMet(gl, g, st),
      };
    });
    const completedCount = Object.keys(st.completedChapters || {}).length;
    return {
      crowned: crowned,
      chapterNumber: crowned ? 6 : chapterObj.num,
      chapterTitle: crowned ? 'Reign of Her Majesty' : chapterObj.title,
      chapterSummary: crowned
        ? 'You hold the Golden Throne of Versailles & Riviera. Sign Sovereign Decrees, appoint Nobles, or host Grand State Galas.'
        : chapterObj.summary,
      rewardText: crowned ? 'Full Sovereign Privileges Active' : chapterObj.rewardText,
      goals: goalsState,
      completedCount: completedCount,
      totalChapters: SAGA_CHAPTERS.length,
      rank: rep.rank || 'Crown Heiress',
      clout: Math.round(rep.clout || 50),
      scandal: Math.round(rep.scandal || 0),
      queenMotherFavour: Math.round(rep.queenMotherFavour || 60),
      ruleStyle: rep.ruleStyle || 'benevolent',
    };
  }

  function ensureGovernance(game) {
    const g = game || (window.CrownGame = window.CrownGame || {});
    if (!g.kingdomGovernance || typeof g.kingdomGovernance !== 'object') {
      g.kingdomGovernance = {
        taxRate: 'standard',
        marriageLaw: 'free_choice',
        judiciaryMode: 'clemency',
        pressCensorship: 'free_gazette',
        staffDirective: 'banquet_service',
        titlesGranted: {},
        lawsEnactedCount: 0,
      };
    }
    const gov = g.kingdomGovernance;
    if (!gov.taxRate) gov.taxRate = 'standard';
    if (!gov.marriageLaw) gov.marriageLaw = 'free_choice';
    if (!gov.judiciaryMode) gov.judiciaryMode = 'clemency';
    if (!gov.pressCensorship) gov.pressCensorship = 'free_gazette';
    if (!gov.staffDirective) gov.staffDirective = 'banquet_service';
    if (!gov.titlesGranted || typeof gov.titlesGranted !== 'object') gov.titlesGranted = {};
    if (typeof gov.lawsEnactedCount !== 'number') gov.lawsEnactedCount = 0;
    return gov;
  }

  function enactKingdomLaw(category, optionId, game) {
    const g = game || window.CrownGame;
    const st = ensureStory(g);
    const gov = ensureGovernance(g);
    const lawCat = ROYAL_LAWS.find(function (l) { return l.id === category; });
    if (!lawCat) return false;
    const opt = lawCat.options.find(function (o) { return o.id === optionId; });
    if (!opt) return false;
    if (gov[category] === opt.id) {
      if (g.toast) g.toast(lawCat.title + ' already set to ' + opt.label + '.');
      return true;
    }
    gov[category] = opt.id;
    gov.lawsEnactedCount = (gov.lawsEnactedCount || 0) + 1;
    st.milestones.signedDecree = true;
    if (g.reputation) {
      if (category === 'taxRate' && opt.id === 'charitable') {
        g.reputation.scandal = Math.max(0, (g.reputation.scandal || 0) - 2);
        g.reputation.queenMotherFavour = Math.min(100, (g.reputation.queenMotherFavour || 60) + 2);
      } else if (category === 'taxRate' && opt.id === 'heavy') {
        g.reputation.scandal = Math.min(100, (g.reputation.scandal || 0) + 2);
      } else {
        g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 1);
      }
    }
    pushDispatch(g, 'Royal Statute Enacted: House %HOUSE% proclaims "' + opt.label + '" under ' + lawCat.title + '.');
    syncStoryProgress(g);
    if (window.CrownAudio && typeof window.CrownAudio.speakSimlish === 'function') {
      window.CrownAudio.speakSimlish({ mood: 'royal', voice: 'female', syllables: 4 });
    }
    if (window.CrownSave && typeof window.CrownSave.save === 'function') {
      window.CrownSave.save(true);
    }
    if (g.toast) g.toast('Law Enacted: ' + opt.label + ' (' + lawCat.title + ')');
    return true;
  }

  function setStaffDirective(dirId, game) {
    const g = game || window.CrownGame;
    ensureStory(g);
    const gov = ensureGovernance(g);
    const dir = STAFF_DIRECTIVES.find(function (d) { return d.id === dirId; });
    if (!dir) return false;
    gov.staffDirective = dir.id;
    pushDispatch(g, 'Palace Steward Order: Head Butler Henri executes "' + dir.label + '" across Versailles wings.');
    if (window.CrownAudio && typeof window.CrownAudio.speakSimlish === 'function') {
      window.CrownAudio.speakSimlish({ mood: 'royal', voice: 'male', syllables: 4 });
    }
    if (window.CrownSave && typeof window.CrownSave.save === 'function') {
      window.CrownSave.save(true);
    }
    if (g.toast) g.toast('Palace Staff Order: ' + dir.label);
    return true;
  }

  function grantNobleTitle(personName, title, game) {
    const g = game || window.CrownGame;
    const st = ensureStory(g);
    const gov = ensureGovernance(g);
    if (!personName || NOBLE_TITLES.indexOf(title) === -1) return false;
    gov.titlesGranted[personName] = title;
    st.milestones.signedDecree = true;
    if (g.reputation) {
      g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 2);
      g.reputation.queenMotherFavour = Math.min(100, (g.reputation.queenMotherFavour || 60) + 1);
    }
    if (g.dynasty && Array.isArray(g.dynasty.members)) {
      const pLower = String(personName).toLowerCase();
      g.dynasty.members.forEach(function (m) {
        if (m && m.name && m.name.toLowerCase().indexOf(pLower.split(' ').slice(-1)[0]) !== -1) {
          m.favour = Math.min(100, (m.favour || 50) + 6);
        }
      });
    }
    pushDispatch(g, 'Royal Peerage Patent: Sovereign of House %HOUSE% confers ' + title + ' upon ' + personName + '!');
    syncStoryProgress(g);
    if (window.CrownAudio && typeof window.CrownAudio.speakSimlish === 'function') {
      window.CrownAudio.speakSimlish({ mood: 'royal', voice: 'female', syllables: 5 });
    }
    if (window.CrownSave && typeof window.CrownSave.save === 'function') {
      window.CrownSave.save(true);
    }
    if (g.toast) g.toast('Conferred ' + title + ' upon ' + personName + '! (+2 Clout)');
    return true;
  }

  function setRuleStyle(styleId, game) {
    const g = game || window.CrownGame;
    const st = ensureStory(g);
    const found = RULE_STYLES.find(function (s) { return s.id === styleId; });
    if (!found) return false;
    g.reputation.ruleStyle = found.id;
    st.ruleStyle = found.id;
    if (window.CrownSave) window.CrownSave.save(true);
    if (g.toast) g.toast('Court Governance Style: ' + found.label);
    return true;
  }

  function attemptCoronation(game, onDone) {
    const g = game || window.CrownGame;
    const st = ensureStory(g);
    const rep = g.reputation || {};
    if (st.milestones.coronationComplete) {
      g.money = Number(g.money || 0) + 220;
      if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 22, fun: 16 });
      if (g.toast) g.toast('Your Majesty receives the Royal Salute! (+₡220 Treasury Greeting, +22 Poise)');
      if (typeof onDone === 'function') onDone(true);
      return true;
    }

    const prereqReady =
      (rep.clout || 0) >= 80 &&
      (rep.queenMotherFavour || 60) >= 65 &&
      (rep.scandal || 0) <= 25 &&
      Boolean(st.milestones.heldThroneCourt) &&
      Boolean(st.milestones.sealedAlliance);

    if (!prereqReady) {
      const missing = [];
      if ((rep.clout || 0) < 80) missing.push('80+ Clout (now ' + Math.round(rep.clout || 50) + ')');
      if ((rep.queenMotherFavour || 60) < 65) missing.push('65+ Queen Mother Favour (now ' + Math.round(rep.queenMotherFavour || 60) + ')');
      if ((rep.scandal || 0) > 25) missing.push('Scandal <= 25% (now ' + Math.round(rep.scandal || 0) + '%)');
      if (!st.milestones.heldThroneCourt) missing.push('Hold Court at 1F Throne');
      if (!st.milestones.sealedAlliance) missing.push('Seal a Diplomatic Alliance');
      if (g.toast) g.toast('Coronation requires: ' + missing.slice(0, 3).join(' · '));
      return false;
    }

    st.milestones.coronationComplete = true;
    st.coronationUnlockedAt = Date.now();
    rep.rank = 'Queen Sovereign';
    rep.clout = 100;
    rep.scandal = 0;
    rep.queenMotherFavour = Math.min(100, (rep.queenMotherFavour || 65) + 15);
    g.money = Number(g.money || 0) + 2500;
    if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 45, fun: 40, energy: 25 });
    pushDispatch(g, 'CORONATION EXTRA: Trumpets sound across Versailles! House %HOUSE% ascends as Queen Sovereign!');
    syncStoryProgress(g);
    if (window.CrownAudio && typeof window.CrownAudio.playSelect === 'function') {
      window.CrownAudio.playSelect();
    }
    if (window.CrownSave) window.CrownSave.save(true);
    if (g.toast) {
      g.toast('LONG LIVE HER MAJESTY! Crowned Queen Sovereign (+₡2,500 Crowns, 100 Clout)!');
    }
    if (typeof onDone === 'function') onDone(true);
    return true;
  }

  function nextPetitionForGame(g) {
    const st = ensureStory(g);
    const unresolved = COURT_PETITIONS.filter(function (p) {
      return st.resolvedPetitions.indexOf(p.id) === -1;
    });
    const pool = unresolved.length ? unresolved : COURT_PETITIONS;
    return pool[(st.petitionsHeard || 0) % pool.length];
  }

  function openPetitionSheet(opts) {
    const cfg = opts || {};
    const actionTitle = cfg.actionTitle;
    const actionList = cfg.actionList;
    const actionOverlay = cfg.actionOverlay;
    const g = cfg.game || window.CrownGame;
    const onRefreshHud = cfg.onRefreshHud || function () {};
    const onBackToHub = cfg.onBackToHub || null;
    if (!actionTitle || !actionList || !actionOverlay) return false;

    const st = ensureStory(g);
    const pet = cfg.petition || nextPetitionForGame(g);
    actionTitle.innerHTML = '<span class="s4-plumbob"></span>Royal Court Petition · ' + pet.title;
    actionList.innerHTML = '';

    const card = document.createElement('div');
    card.className = 'dyn-card';
    card.innerHTML =
      '<div class="dyn-card-head"><span>' + pet.speaker + '</span><span>Court Audience</span></div>' +
      '<div class="dyn-card-sub" style="color:#2b1b24;font-size:13px;">' + pet.prompt + '</div>';
    actionList.appendChild(card);
    if (window.CrownAudio && typeof window.CrownAudio.speakSimlish === 'function') {
      const spLower = String(pet.speaker || '').toLowerCase();
      const petVoice = /lady|queen|duchess|countess|princess/.test(spLower) ? 'female' : 'male';
      window.CrownAudio.speakSimlish({ mood: 'royal', voice: petVoice, syllables: 4 });
    }

    pet.choices.forEach(function (ch) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'world-action-item s4-card ' + (ch.scandal && ch.scandal > 3 ? 's4-cat-romantic' : 's4-cat-friendly');
      const effects = [];
      if (ch.cost) effects.push('-₡' + ch.cost);
      if (ch.moneyGain) effects.push('+₡' + ch.moneyGain);
      if (ch.clout) effects.push((ch.clout > 0 ? '+' : '') + ch.clout + ' Clout');
      if (ch.scandal) effects.push((ch.scandal > 0 ? '+' : '') + ch.scandal + '% Scandal');
      if (ch.favour) effects.push((ch.favour > 0 ? '+' : '') + ch.favour + ' Queen Mother');

      const sEl = document.createElement('strong');
      sEl.textContent = ch.label;
      const hEl = document.createElement('span');
      hEl.textContent = effects.join(' · ');
      btn.appendChild(sEl);
      btn.appendChild(hEl);

      btn.addEventListener('click', function () {
        if (ch.cost && (g.money || 0) < ch.cost) {
          if (g.toast) g.toast('Need ₡' + ch.cost + ' Crowns for this decree.');
          return;
        }
        if (ch.cost) g.money = (g.money || 0) - ch.cost;
        if (ch.moneyGain) g.money = (g.money || 0) + ch.moneyGain;

        const gov = ensureGovernance(g);
        const styleMod = g.reputation.ruleStyle === 'iron-fisted' ? 1 : 0;
        let scandalDelta = Number(ch.scandal || 0) + (ch.scandal > 0 ? styleMod : 0);
        if (gov.pressCensorship === 'crown_approved' && scandalDelta > 0) {
          scandalDelta = Math.max(0, scandalDelta - Math.min(2, Math.max(1, Math.floor(scandalDelta / 2))));
        }
        const cloutBonus = (gov.judiciaryMode === 'statutory' ? 1 : 0) + (gov.marriageLaw === 'royal_assent' && ch.allianceHouse ? 2 : 0);
        const favourBonus = (gov.judiciaryMode === 'clemency' && (ch.favour || 0) >= 0) ? 1 : 0;
        g.reputation.clout = Math.max(0, Math.min(100, (g.reputation.clout || 50) + (ch.clout || 0) + cloutBonus));
        g.reputation.scandal = Math.max(0, Math.min(100, (g.reputation.scandal || 0) + scandalDelta));
        g.reputation.queenMotherFavour = Math.max(0, Math.min(100, (g.reputation.queenMotherFavour || 60) + (ch.favour || 0) + favourBonus));

        st.petitionsHeard = (st.petitionsHeard || 0) + 1;
        if (st.resolvedPetitions.indexOf(pet.id) === -1) {
          st.resolvedPetitions.push(pet.id);
        }
        st.milestones.presidedJustice = true;
        st.milestones.heldThroneCourt = true;
        if (ch.milestone) st.milestones[ch.milestone] = true;

        if (ch.allianceHouse && g.dynasty && Array.isArray(g.dynasty.alliances)) {
          const exists = g.dynasty.alliances.some(function (a) { return a.house === ch.allianceHouse; });
          if (!exists) {
            g.dynasty.alliances.push({
              house: ch.allianceHouse,
              pact: ch.alliancePact || 'Royal Alliance',
              strength: 'Active',
            });
          }
        }

        if (ch.headline) pushDispatch(g, ch.headline);
        if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 12, fun: 8 });
        if (window.CrownCareer && typeof window.CrownCareer.recordTask === 'function') {
          window.CrownCareer.recordTask('throne_court');
        }
        syncStoryProgress(g);
        if (window.CrownSave) window.CrownSave.save(true);
        onRefreshHud();
        if (window.CrownAudio && typeof window.CrownAudio.speakSimlish === 'function') {
          window.CrownAudio.speakSimlish({ mood: (ch.scandal && ch.scandal > 3) ? 'gossip' : 'royal', voice: 'female', syllables: 5 });
        }
        if (g.toast) g.toast(ch.outcome);

        if (typeof onBackToHub === 'function') {
          onBackToHub();
        } else {
          actionOverlay.classList.remove('open');
        }
      });

      actionList.appendChild(btn);
    });

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'world-action-item';
    backBtn.innerHTML = '<strong>' + (onBackToHub ? 'Back to Royal Court Ledger' : 'Adjourn Court Audience') + '</strong><span>Return without ruling on this petition</span>';
    backBtn.addEventListener('click', function () {
      if (typeof onBackToHub === 'function') onBackToHub();
      else actionOverlay.classList.remove('open');
    });
    actionList.appendChild(backBtn);

    actionOverlay.classList.add('open');
    return true;
  }

  function openCourtHubSheet(opts) {
    const cfg = opts || {};
    const actionTitle = cfg.actionTitle;
    const actionList = cfg.actionList;
    const actionOverlay = cfg.actionOverlay;
    const g = cfg.game || window.CrownGame;
    const royalCommands = cfg.royalCommands || null;
    const onClose = cfg.onClose || function () { if (actionOverlay) actionOverlay.classList.remove('open'); };
    const onRefreshHud = cfg.onRefreshHud || function () {};
    const onTeleport = cfg.onTeleport || function () {};
    if (!actionTitle || !actionList || !actionOverlay) return false;

    const info = syncStoryProgress(g);
    const houseName = (g.household && g.household.houseName) || 'Valois';
    const tabs = [
      { id: 'saga', label: 'Crown Saga' },
      { id: 'petitions', label: 'Court Petitions' },
      { id: 'governance', label: 'Laws & Staff' },
      { id: 'lineage', label: 'Lineage & Rivals' },
      { id: 'dispatch', label: 'Crown Dispatch' },
    ];
    let activeTab = cfg.initialTab || 'saga';

    function render() {
      const cur = syncStoryProgress(g);
      actionTitle.innerHTML = '<span class="s4-plumbob"></span>House ' + houseName + ' · ' + cur.rank;
      actionList.innerHTML = '';

      const tabsRow = document.createElement('div');
      tabsRow.className = 'world-dir-tabs';
      tabs.forEach(function (t) {
        const tb = document.createElement('button');
        tb.type = 'button';
        tb.className = 'world-dir-tab' + (t.id === activeTab ? ' active' : '');
        tb.textContent = t.label;
        tb.addEventListener('click', function () {
          activeTab = t.id;
          render();
        });
        tabsRow.appendChild(tb);
      });
      actionList.appendChild(tabsRow);

      // Compact Kingdom Standing Strip
      const statCard = document.createElement('div');
      statCard.className = 'dyn-card';
      statCard.innerHTML =
        '<div class="dyn-card-head"><span>' + cur.rank + '</span><span>Chapter ' + Math.min(5, cur.chapterNumber) + ' of 5</span></div>' +
        '<div class="dyn-meta-row">' +
        '<span>Clout: <strong>' + cur.clout + '%</strong></span>' +
        '<span>·</span>' +
        '<span>Scandal: <strong>' + cur.scandal + '%</strong></span>' +
        '<span>·</span>' +
        '<span>Queen Mother Favour: <strong>' + cur.queenMotherFavour + '%</strong></span>' +
        '</div>' +
        '<div class="dyn-bar"><div class="dyn-bar-fill" style="width:' + Math.min(100, cur.clout) + '%"></div></div>';
      actionList.appendChild(statCard);

      if (activeTab === 'saga') {
        const chCard = document.createElement('div');
        chCard.className = 'dyn-card';
        let goalsHtml = '';
        cur.goals.forEach(function (gl) {
          goalsHtml +=
            '<div class="dyn-goal-row' + (gl.done ? ' done' : '') + '">' +
            '<span>' + (gl.done ? '✓' : '○') + '</span>' +
            '<span>' + gl.label + '</span>' +
            '</div>';
        });
        chCard.innerHTML =
          '<div class="dyn-card-head"><span>' + cur.chapterTitle + '</span><span>' + cur.completedCount + '/' + cur.totalChapters + ' Cleared</span></div>' +
          '<div class="dyn-card-sub">' + cur.chapterSummary + '</div>' +
          goalsHtml +
          '<div class="dyn-card-sub" style="margin-top:4px;color:#8e6420;font-weight:600;">Reward: ' + cur.rewardText + '</div>';
        actionList.appendChild(chCard);

        const petBtn = document.createElement('button');
        petBtn.type = 'button';
        petBtn.className = 'world-action-item s4-card s4-cat-activity';
        petBtn.innerHTML = '<strong>Hear Royal Court Petition</strong><span>Decide state petitions, seal foreign alliances & shape public scandal</span>';
        petBtn.addEventListener('click', function () {
          openPetitionSheet({
            actionTitle: actionTitle,
            actionList: actionList,
            actionOverlay: actionOverlay,
            game: g,
            onRefreshHud: onRefreshHud,
            onBackToHub: render,
          });
        });
        actionList.appendChild(petBtn);

        const throneBtn = document.createElement('button');
        throneBtn.type = 'button';
        throneBtn.className = 'world-action-item s4-card s4-cat-friendly';
        throneBtn.innerHTML = '<strong>Go to 1F Versailles Ballroom Thrones</strong><span>Preside on the gilded dais, summon the Royal Court, or proclaim your Coronation</span>';
        throneBtn.addEventListener('click', function () {
          onClose();
          onTeleport(16.0, -32.8, Math.PI, 0.67);
        });
        actionList.appendChild(throneBtn);

        const corBtn = document.createElement('button');
        corBtn.type = 'button';
        corBtn.className = 'world-action-item s4-card s4-cat-romantic';
        corBtn.innerHTML = cur.crowned
          ? '<strong>Receive Sovereign Royal Salute (+₡220)</strong><span>Reaffirm your reign as Queen Sovereign of Riviera & Versailles</span>'
          : '<strong>Proclaim Royal Coronation Ceremony</strong><span>Requires 80+ Clout, 65+ Queen Mother Favour, Scandal <= 25%, Throne & Alliance</span>';
        corBtn.addEventListener('click', function () {
          attemptCoronation(g, function () {
            onRefreshHud();
            render();
          });
        });
        actionList.appendChild(corBtn);

        const styleCard = document.createElement('div');
        styleCard.className = 'dyn-card';
        styleCard.innerHTML = '<div class="dyn-card-head"><span>Sovereign Ruling Style</span><span>Active Policy</span></div>';
        const styleBtns = document.createElement('div');
        styleBtns.className = 'world-dir-tabs';
        RULE_STYLES.forEach(function (rs) {
          const sb = document.createElement('button');
          sb.type = 'button';
          sb.className = 'world-dir-tab' + (cur.ruleStyle === rs.id ? ' active' : '');
          sb.textContent = rs.label;
          sb.title = rs.desc;
          sb.addEventListener('click', function () {
            setRuleStyle(rs.id, g);
            onRefreshHud();
            render();
          });
          styleBtns.appendChild(sb);
        });
        styleCard.appendChild(styleBtns);
        actionList.appendChild(styleCard);
      } else if (activeTab === 'petitions') {
        const launchBtn = document.createElement('button');
        launchBtn.type = 'button';
        launchBtn.className = 'world-action-item s4-card s4-cat-activity';
        launchBtn.innerHTML = '<strong>Call Next Petitioner Before the Crown</strong><span>Open active court dilemma (' + (ensureStory(g).resolvedPetitions.length) + '/' + COURT_PETITIONS.length + ' historic dockets heard)</span>';
        launchBtn.addEventListener('click', function () {
          openPetitionSheet({
            actionTitle: actionTitle,
            actionList: actionList,
            actionOverlay: actionOverlay,
            game: g,
            onRefreshHud: onRefreshHud,
            onBackToHub: render,
          });
        });
        actionList.appendChild(launchBtn);

        COURT_PETITIONS.forEach(function (pet) {
          const heard = ensureStory(g).resolvedPetitions.indexOf(pet.id) !== -1;
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'world-action-item s4-card ' + (heard ? 's4-cat-sleep' : 's4-cat-friendly');
          b.innerHTML =
            '<strong>' + (heard ? 'Heard · ' : 'Docket · ') + pet.title + '</strong>' +
            '<span>' + pet.speaker + '</span>';
          b.addEventListener('click', function () {
            openPetitionSheet({
              actionTitle: actionTitle,
              actionList: actionList,
              actionOverlay: actionOverlay,
              game: g,
              petition: pet,
              onRefreshHud: onRefreshHud,
              onBackToHub: render,
            });
          });
          actionList.appendChild(b);
        });
      } else if (activeTab === 'lineage') {
        const members = (g.dynasty && g.dynasty.members) || [];
        members.forEach(function (m) {
          const card = document.createElement('div');
          card.className = 'dyn-card';
          card.innerHTML =
            '<div class="dyn-card-head"><span>' + m.name + '</span><span>Gen ' + m.generation + ' · ' + m.role + '</span></div>' +
            '<div class="dyn-card-sub">' + m.relation + ' · Court Favour ' + Math.round(m.favour || 50) + '%</div>';
          actionList.appendChild(card);
        });

        const alliances = (g.dynasty && g.dynasty.alliances) || [];
        if (alliances.length) {
          const alCard = document.createElement('div');
          alCard.className = 'dyn-card';
          alCard.innerHTML =
            '<div class="dyn-card-head"><span>Diplomatic Alliances</span><span>' + alliances.length + ' Active</span></div>' +
            alliances.map(function (a) {
              return '<div class="dyn-card-sub">' + a.house + ' — ' + a.pact + ' (' + a.strength + ')</div>';
            }).join('');
          actionList.appendChild(alCard);
        }

        if (royalCommands && typeof royalCommands.summonRoyalCourt === 'function') {
          const sumBtn = document.createElement('button');
          sumBtn.type = 'button';
          sumBtn.className = 'world-action-item s4-card s4-cat-friendly';
          sumBtn.innerHTML = '<strong>Summon Royal Family & Envoys Here</strong><span>Bring King Henri IV, Queen Mother Célestine, Lady Vivienne & Duke Alexandre to you</span>';
          sumBtn.addEventListener('click', function () {
            onClose();
            royalCommands.summonRoyalCourt();
          });
          actionList.appendChild(sumBtn);
        }
      } else if (activeTab === 'governance') {
        const gov = ensureGovernance(g);
        const govIntro = document.createElement('div');
        govIntro.className = 'dyn-card';
        govIntro.innerHTML =
          '<div class="dyn-card-head"><span>Privy Council & Sovereign Statutes</span><span>' + (gov.lawsEnactedCount || 0) + ' Decrees Passed</span></div>' +
          '<div class="dyn-card-sub">Shape national taxation, marriage statutes, High Court justice, press rules, palace staff orders & noble peerage titles.</div>';
        actionList.appendChild(govIntro);

        ROYAL_LAWS.forEach(function (law) {
          const activeOpt = law.options.find(function (o) { return o.id === gov[law.id]; }) || law.options[0];
          const card = document.createElement('div');
          card.className = 'dyn-card';
          card.innerHTML =
            '<div class="dyn-card-head"><span>' + law.title + '</span><span>' + activeOpt.label + '</span></div>' +
            '<div class="dyn-card-sub">' + activeOpt.desc + '</div>';
          const btnRow = document.createElement('div');
          btnRow.className = 'world-dir-tabs';
          law.options.forEach(function (opt) {
            const lb = document.createElement('button');
            lb.type = 'button';
            lb.className = 'world-dir-tab' + (gov[law.id] === opt.id ? ' active' : '');
            lb.textContent = opt.label;
            lb.title = opt.desc;
            lb.addEventListener('click', function () {
              enactKingdomLaw(law.id, opt.id, g);
              onRefreshHud();
              render();
            });
            btnRow.appendChild(lb);
          });
          card.appendChild(btnRow);
          actionList.appendChild(card);
        });

        const activeDir = STAFF_DIRECTIVES.find(function (d) { return d.id === gov.staffDirective; }) || STAFF_DIRECTIVES[0];
        const staffCard = document.createElement('div');
        staffCard.className = 'dyn-card';
        staffCard.innerHTML =
          '<div class="dyn-card-head"><span>Palace Staff & Steward Directives</span><span>' + activeDir.label + '</span></div>' +
          '<div class="dyn-card-sub">' + activeDir.desc + '</div>';
        const staffRow = document.createElement('div');
        staffRow.className = 'world-dir-tabs';
        STAFF_DIRECTIVES.forEach(function (dir) {
          const db = document.createElement('button');
          db.type = 'button';
          db.className = 'world-dir-tab' + (gov.staffDirective === dir.id ? ' active' : '');
          db.textContent = dir.label;
          db.title = dir.desc;
          db.addEventListener('click', function () {
            setStaffDirective(dir.id, g);
            onRefreshHud();
            render();
          });
          staffRow.appendChild(db);
        });
        staffCard.appendChild(staffRow);
        actionList.appendChild(staffCard);

        const peerCard = document.createElement('div');
        peerCard.className = 'dyn-card';
        peerCard.innerHTML =
          '<div class="dyn-card-head"><span>Royal Peerage & Noble Patents</span><span>' + Object.keys(gov.titlesGranted || {}).length + ' Granted</span></div>' +
          '<div class="dyn-card-sub">Bestow hereditary ranks upon court figures to strengthen House prestige and favour.</div>';
        PEERAGE_CANDIDATES.forEach(function (cand) {
          const granted = gov.titlesGranted && gov.titlesGranted[cand];
          const row = document.createElement('div');
          row.style.marginTop = '6px';
          row.innerHTML = '<div class="dyn-card-sub" style="color:#2b1b24;font-weight:700;">' + cand + (granted ? (' — Rank: ' + granted) : '') + '</div>';
          const titleRow = document.createElement('div');
          titleRow.className = 'world-dir-tabs';
          NOBLE_TITLES.forEach(function (tName) {
            const tb = document.createElement('button');
            tb.type = 'button';
            tb.className = 'world-dir-tab' + (granted === tName ? ' active' : '');
            tb.textContent = tName;
            tb.addEventListener('click', function () {
              grantNobleTitle(cand, tName, g);
              onRefreshHud();
              render();
            });
            titleRow.appendChild(tb);
          });
          row.appendChild(titleRow);
          peerCard.appendChild(row);
        });
        actionList.appendChild(peerCard);
      } else if (activeTab === 'dispatch') {
        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'world-action-item s4-card s4-cat-friendly';
        clearBtn.innerHTML = '<strong>Issue Official Palace Press Statement (-₡60)</strong><span>Calm town rumors (-8% Scandal, +4 Clout & +5 Queen Mother Favour)</span>';
        clearBtn.addEventListener('click', function () {
          if ((g.money || 0) < 60) {
            if (g.toast) g.toast('Need ₡60 Crowns to issue an Official Statement.');
            return;
          }
          g.money -= 60;
          g.reputation.scandal = Math.max(0, (g.reputation.scandal || 0) - 8);
          g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 4);
          g.reputation.queenMotherFavour = Math.min(100, (g.reputation.queenMotherFavour || 60) + 5);
          pushDispatch(g, 'Official Versailles Communiqué: House %HOUSE% reaffirms royal dignity across the Riviera.');
          syncStoryProgress(g);
          if (window.CrownSave) window.CrownSave.save(true);
          onRefreshHud();
          if (g.toast) g.toast('Palace Communiqué published! (-8% Scandal, +4 Clout)');
          render();
        });
        actionList.appendChild(clearBtn);

        const logs = Array.isArray(g.gossipLog) && g.gossipLog.length
          ? g.gossipLog
          : [{ day: (g.world && g.world.day) || 1, text: 'Crown Dispatch: Court observers await House ' + houseName + ' inside the Hall of Mirrors.' }];
        logs.slice(0, 8).forEach(function (entry) {
          const row = document.createElement('div');
          row.className = 'dyn-card';
          row.innerHTML =
            '<div class="dyn-card-head"><span>Day ' + (entry.day || 1) + ' Bulletin</span></div>' +
            '<div class="dyn-card-sub">' + (entry.text || '') + '</div>';
          actionList.appendChild(row);
        });
      }
    }

    render();
    actionOverlay.classList.add('open');
    return true;
  }

  // Main Menu / Pause Screen: Dynasty Family Tree & Succession Ledger
  window.CrownScreens.dynasty = {
    render: function (_opts, createFrame) {
      const g = window.CrownGame;
      const info = syncStoryProgress(g);
      const houseName = (g.household && g.household.houseName) || 'Unclaimed';
      const homeland = (g.household && g.household.homeland) || "Côte d'Azur Riviera";
      const crestHex = (g.household && g.household.crestColor) || '#B88938';

      const frame = createFrame(
        'dynasty',
        houseName !== 'Unclaimed'
          ? ('House ' + houseName + ' · ' + homeland + ' · ' + info.rank)
          : 'Found a Royal House first or inspect the Versailles line of succession.'
      );

      const crestStrip = document.createElement('div');
      crestStrip.className = 'dyn-crest-bar';
      crestStrip.style.background = crestHex;
      frame.body.appendChild(crestStrip);

      // Sovereign Standing, Laws & Current Chapter
      const gov = ensureGovernance(g);
      const taxOpt = ROYAL_LAWS[0].options.find(function (o) { return o.id === gov.taxRate; }) || ROYAL_LAWS[0].options[1];
      const staffOpt = STAFF_DIRECTIVES.find(function (d) { return d.id === gov.staffDirective; }) || STAFF_DIRECTIVES[0];
      const pressOpt = ROYAL_LAWS[3].options.find(function (o) { return o.id === gov.pressCensorship; }) || ROYAL_LAWS[3].options[0];
      const standingCard = document.createElement('div');
      standingCard.className = 'dyn-card';
      standingCard.innerHTML =
        '<div class="dyn-card-head"><span>' + info.chapterTitle + '</span><span>' + info.rank + '</span></div>' +
        '<div class="dyn-meta-row">' +
        '<span>Clout ' + info.clout + '%</span><span>·</span>' +
        '<span>Scandal ' + info.scandal + '%</span><span>·</span>' +
        '<span>Queen Mother Favour ' + info.queenMotherFavour + '%</span>' +
        '</div>' +
        '<div class="dyn-card-sub" style="margin-top:4px;">' + info.chapterSummary + '</div>' +
        '<div class="dyn-card-sub" style="margin-top:4px;color:#724e16;font-weight:600;">Active Laws: ' +
        taxOpt.label + ' · ' + pressOpt.label + ' · Staff Order: ' + staffOpt.label +
        ' · Noble Titles: ' + Object.keys(gov.titlesGranted || {}).length + '</div>';
      frame.body.appendChild(standingCard);

      // Family Lineage Tree Grouped by Generation
      const lineageHdr = document.createElement('h3');
      lineageHdr.className = 'dyn-sec-title';
      lineageHdr.textContent = 'Royal House Lineage';
      frame.body.appendChild(lineageHdr);

      const members = (g.dynasty && g.dynasty.members) || [];
      const treeGrid = document.createElement('div');
      treeGrid.className = 'dyn-grid two';
      members.forEach(function (m) {
        const card = document.createElement('div');
        card.className = 'dyn-card';
        card.innerHTML =
          '<div class="dyn-card-head"><span>' + m.name + '</span><span>Gen ' + m.generation + '</span></div>' +
          '<div class="dyn-card-sub">' + m.role + ' · ' + m.relation + '</div>' +
          '<div class="dyn-bar"><div class="dyn-bar-fill" style="width:' + Math.min(100, Math.max(8, Math.round(m.favour || 50))) + '%"></div></div>';
        treeGrid.appendChild(card);
      });
      frame.body.appendChild(treeGrid);

      // Active Alliances
      const alliances = (g.dynasty && g.dynasty.alliances) || [];
      if (alliances.length) {
        const alHdr = document.createElement('h3');
        alHdr.className = 'dyn-sec-title';
        alHdr.textContent = 'Diplomatic Alliances (' + alliances.length + ')';
        frame.body.appendChild(alHdr);

        const alList = document.createElement('div');
        alList.className = 'dyn-grid';
        alliances.forEach(function (al) {
          const card = document.createElement('div');
          card.className = 'dyn-card';
          card.innerHTML =
            '<div class="dyn-card-head"><span>' + al.house + '</span><span>' + al.strength + '</span></div>' +
            '<div class="dyn-card-sub">' + al.pact + '</div>';
          alList.appendChild(card);
        });
        frame.body.appendChild(alList);
      }

      // Primary Footer Action
      const enterBtn = document.createElement('button');
      enterBtn.type = 'button';
      enterBtn.className = 'btn-primary';
      if (g.saveExists && g.princess) {
        enterBtn.innerHTML = '<span>Enter Versailles Court</span><span aria-hidden="true">&#8594;</span>';
        enterBtn.addEventListener('click', function () {
          g.setScreen('game');
        });
      } else {
        enterBtn.innerHTML = '<span>Found Your Royal House</span><span aria-hidden="true">&#8594;</span>';
        enterBtn.addEventListener('click', function () {
          g.setScreen('household');
        });
      }
      frame.foot.appendChild(enterBtn);

      return frame.panel;
    },
  };

  window.CrownDynasty = {
    RULE_STYLES: RULE_STYLES,
    ROYAL_LAWS: ROYAL_LAWS,
    STAFF_DIRECTIVES: STAFF_DIRECTIVES,
    NOBLE_TITLES: NOBLE_TITLES,
    PEERAGE_CANDIDATES: PEERAGE_CANDIDATES,
    SAGA_CHAPTERS: SAGA_CHAPTERS,
    COURT_PETITIONS: COURT_PETITIONS,
    ensureStory: ensureStory,
    ensureGovernance: ensureGovernance,
    syncStoryProgress: syncStoryProgress,
    recordMilestone: recordMilestone,
    getChapterInfo: getChapterInfo,
    setRuleStyle: setRuleStyle,
    enactKingdomLaw: enactKingdomLaw,
    setStaffDirective: setStaffDirective,
    grantNobleTitle: grantNobleTitle,
    attemptCoronation: attemptCoronation,
    openPetitionSheet: openPetitionSheet,
    openCourtHubSheet: openCourtHubSheet,
  };
})();
