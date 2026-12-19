(function () {
  'use strict';

  window.CrownGame = window.CrownGame || {};

  let ctx = null;
  let masterGain = null;
  let musicGain = null;
  let sfxGain = null;
  let musicTimer = null;
  let stepIndex = 0;
  let unlocked = false;

  // Versailles Baroque Minuet in D Major / B Minor (gentle chamber harp + warm strings)
  // Frequencies in Hz
  const MINUET_PATTERN = [
    // Bar 1 (D major): D4 - F#4 - A4 - D5 - A4 - F#4
    { bass: 146.83, lead: 587.33, harm: 369.99 },
    { bass: null, lead: 440.0, harm: null },
    { bass: null, lead: 493.88, harm: 369.99 },
    { bass: 220.0, lead: 523.25 * 1.05946, harm: 440.0 }, // C#5
    { bass: null, lead: 587.33, harm: null },
    { bass: null, lead: 659.25, harm: 440.0 },

    // Bar 2 (G major -> A major): G3 - B4 - D5 - A4 - C#5
    { bass: 196.0, lead: 739.99, harm: 493.88 }, // F#5
    { bass: null, lead: 587.33, harm: null },
    { bass: null, lead: 493.88, harm: 392.0 },
    { bass: 220.0, lead: 554.37, harm: 440.0 },
    { bass: null, lead: 493.88, harm: null },
    { bass: null, lead: 440.0, harm: 329.63 },

    // Bar 3 (B minor -> F# minor): B3 - D5 - C#5 - B4 - A4
    { bass: 123.47, lead: 587.33, harm: 369.99 },
    { bass: null, lead: 554.37, harm: null },
    { bass: null, lead: 493.88, harm: 369.99 },
    { bass: 185.0, lead: 440.0, harm: 329.63 },
    { bass: null, lead: 369.99, harm: null },
    { bass: null, lead: 440.0, harm: 329.63 },

    // Bar 4 (G major -> A7 -> D cadence)
    { bass: 196.0, lead: 493.88, harm: 392.0 },
    { bass: null, lead: 587.33, harm: null },
    { bass: 220.0, lead: 554.37, harm: 440.0 },
    { bass: null, lead: 659.25, harm: 440.0 },
    { bass: 146.83, lead: 587.33, harm: 369.99 },
    { bass: null, lead: null, harm: null },
  ];

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.72;
      masterGain.connect(ctx.destination);

      musicGain = ctx.createGain();
      musicGain.gain.value = 0.24;
      musicGain.connect(masterGain);

      sfxGain = ctx.createGain();
      sfxGain.gain.value = 0.42;
      sfxGain.connect(masterGain);
    } catch (_) {
      ctx = null;
    }
    return ctx;
  }

  function isMusicEnabled() {
    return Boolean(window.CrownGame && window.CrownGame.settings && window.CrownGame.settings.music);
  }

  function isSoundEnabled() {
    return Boolean(window.CrownGame && window.CrownGame.settings && window.CrownGame.settings.sound);
  }

  /**
   * Plays a warm harpsichord / chamber-harp note with gentle lowpass envelope.
   */
  function playChamberVoice(freq, duration, volume, type, targetBus, delaySec) {
    if (!ctx || !targetBus || !freq) return;
    const now = ctx.currentTime + (delaySec || 0);

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = type || 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(3400, freq * 3.8), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(480, freq * 1.4), now + duration);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(volume, now + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(targetBus);

    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  let noiseBuffer = null;
  function ensureNoiseBuffer() {
    if (noiseBuffer || !ctx) return noiseBuffer;
    const len = Math.floor(ctx.sampleRate * 1.6);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    noiseBuffer = buf;
    return noiseBuffer;
  }

  // ---- MULTI-GENRE PARTY & PALACE MUSIC SEQUENCER ----
  let musicMode = 'palace'; // 'palace' | 'party' | 'ballroom' | 'yacht' | 'sleepover' | 'off'
  let activeMusicIntervalMs = 440;

  const PARTY_TRACK_CYCLE = [
    { id: 'party', label: 'Riviera DJ Pop House' },
    { id: 'ballroom', label: 'Grand Royal Waltz' },
    { id: 'yacht', label: 'Sunset Yacht Lounge' },
    { id: 'sleepover', label: 'Midnight Sleepover Chill' },
  ];

  const MUSIC_TEMPOS = {
    palace: 440,
    party: 123,     // ~122 BPM 16th-note groove
    ballroom: 290,  // 3/4 waltz pulse
    yacht: 138,     // ~108 BPM tropical chill house
    sleepover: 230, // Cozy music-box lofi
  };

  // Party House (C minor / Eb major French-touch groove, 16 steps)
  const PARTY_BASS = [130.81, null, 130.81, null, 155.56, null, 174.61, null, 196.0, null, 174.61, null, 155.56, null, 146.83, null];
  const PARTY_LEAD = [523.25, null, 622.25, 587.33, 523.25, null, 783.99, null, 698.46, null, 622.25, 587.33, 523.25, null, 466.16, null];
  const PARTY_CHORDS = [
    [261.63, 311.13, 392.0],
    null, null, null,
    [233.08, 293.66, 349.23],
    null, null, null,
    [207.65, 261.63, 311.13],
    null, null, null,
    [196.0, 246.94, 349.23],
    null, null, null,
  ];

  // Grand Ballroom Waltz (F major / D minor 3/4, 12 steps)
  const BALLROOM_PATTERN = [
    { bass: 174.61, chord: [261.63, 349.23, 440.0], lead: 698.46 },
    { bass: null, chord: [349.23, 440.0], lead: 523.25 },
    { bass: null, chord: [349.23, 440.0], lead: 587.33 },
    { bass: 130.81, chord: [261.63, 329.63, 392.0], lead: 659.25 },
    { bass: null, chord: [329.63, 392.0], lead: 587.33 },
    { bass: null, chord: [329.63, 392.0], lead: 523.25 },
    { bass: 146.83, chord: [220.0, 293.66, 349.23], lead: 587.33 },
    { bass: null, chord: [293.66, 349.23], lead: 698.46 },
    { bass: null, chord: [293.66, 349.23], lead: 783.99 },
    { bass: 196.0, chord: [246.94, 293.66, 392.0], lead: 880.0 },
    { bass: null, chord: [261.63, 329.63, 392.0], lead: 783.99 },
    { bass: null, chord: null, lead: 659.25 },
  ];

  // Tropical Yacht Chill (G major / E minor marimba syncopation, 16 steps)
  const YACHT_BASS = [98.0, null, null, 98.0, null, null, 110.0, null, 123.47, null, null, 146.83, null, null, 130.81, null];
  const YACHT_MARIMBA = [587.33, null, 739.99, 783.99, null, 659.25, null, 587.33, 493.88, null, 587.33, null, 659.25, null, 739.99, null];

  // Sleepover Midnight Chill (celesta + lofi velvet notes, 16 steps)
  const SLEEPOVER_NOTES = [523.25, null, 659.25, null, 783.99, null, 987.77, null, 880.0, null, 783.99, null, 659.25, null, 587.33, null];
  const SLEEPOVER_BASS = [130.81, null, null, null, 146.83, null, null, null, 164.81, null, null, null, 146.83, null, null, null];

  function playDrumKick(volume) {
    if (!ctx || !musicGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(142, now);
    osc.frequency.exponentialRampToValueAtTime(46, now + 0.14);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(volume || 0.34, now + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
    osc.connect(env);
    env.connect(musicGain);
    osc.start(now);
    osc.stop(now + 0.21);
  }

  function playHatOrClap(isClap, volume) {
    if (!ctx || !musicGain) return;
    const buf = ensureNoiseBuffer();
    if (!buf) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = isClap ? 'bandpass' : 'highpass';
    filter.frequency.value = isClap ? 1550 : 6200;
    filter.Q.value = isClap ? 1.4 : 0.8;
    const env = ctx.createGain();
    const dur = isClap ? 0.12 : 0.048;
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(volume || 0.09, now + 0.005);
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(filter);
    filter.connect(env);
    env.connect(musicGain);
    src.start(now);
    src.stop(now + dur + 0.02);
  }

  function tickMusic() {
    if (!ctx || ctx.state !== 'running' || !isMusicEnabled() || document.hidden || musicMode === 'off') return;

    if (musicMode === 'party') {
      const i = stepIndex % 16;
      stepIndex++;
      if (i % 4 === 0) playDrumKick(0.32);
      if (i % 8 === 4) playHatOrClap(true, 0.14);
      if (i % 2 === 1) playHatOrClap(false, 0.065);
      const b = PARTY_BASS[i];
      if (b) {
        playChamberVoice(b, 0.22, 0.20, 'sawtooth', musicGain, 0);
        playChamberVoice(b * 0.5, 0.24, 0.18, 'sine', musicGain, 0);
      }
      const ch = PARTY_CHORDS[i];
      if (ch) {
        for (let ci = 0; ci < ch.length; ci++) {
          playChamberVoice(ch[ci], 0.36, 0.075, 'triangle', musicGain, 0.008 * ci);
        }
      }
      const ld = PARTY_LEAD[i];
      if (ld) {
        playChamberVoice(ld, 0.22, 0.13, 'triangle', musicGain, 0);
        playChamberVoice(ld * 2, 0.14, 0.035, 'sine', musicGain, 0.006);
      }
      return;
    }

    if (musicMode === 'ballroom') {
      const step = BALLROOM_PATTERN[stepIndex % BALLROOM_PATTERN.length];
      stepIndex++;
      if (step.bass) {
        playChamberVoice(step.bass, 0.82, 0.20, 'triangle', musicGain, 0);
        playChamberVoice(step.bass * 0.5, 0.88, 0.15, 'sine', musicGain, 0);
      }
      if (step.chord) {
        for (let c = 0; c < step.chord.length; c++) {
          playChamberVoice(step.chord[c], 0.38, 0.08, 'triangle', musicGain, 0.015 * c);
        }
      }
      if (step.lead) {
        playChamberVoice(step.lead, 0.52, 0.15, 'sine', musicGain, 0);
        playChamberVoice(step.lead * 2, 0.32, 0.04, 'triangle', musicGain, 0.01);
      }
      return;
    }

    if (musicMode === 'yacht') {
      const i = stepIndex % 16;
      stepIndex++;
      if (i % 4 === 0) playDrumKick(0.24);
      if (i % 2 === 1) playHatOrClap(false, 0.045);
      const yb = YACHT_BASS[i];
      if (yb) playChamberVoice(yb, 0.28, 0.18, 'sine', musicGain, 0);
      const ym = YACHT_MARIMBA[i];
      if (ym) {
        playChamberVoice(ym, 0.26, 0.14, 'sine', musicGain, 0);
        playChamberVoice(ym * 2, 0.14, 0.04, 'triangle', musicGain, 0);
      }
      if (i === 0 || i === 8) {
        playChamberVoice(i === 0 ? 196.0 : 164.81, 0.95, 0.08, 'triangle', musicGain, 0);
        playChamberVoice(i === 0 ? 293.66 : 246.94, 0.95, 0.06, 'sine', musicGain, 0.02);
      }
      return;
    }

    if (musicMode === 'sleepover') {
      const i = stepIndex % 16;
      stepIndex++;
      const sb = SLEEPOVER_BASS[i];
      if (sb) playChamberVoice(sb, 0.78, 0.14, 'sine', musicGain, 0);
      const sn = SLEEPOVER_NOTES[i];
      if (sn) {
        playChamberVoice(sn, 0.42, 0.11, 'sine', musicGain, 0);
        playChamberVoice(sn * 2, 0.24, 0.03, 'triangle', musicGain, 0.012);
      }
      if (i === 4 || i === 12) playHatOrClap(false, 0.03);
      return;
    }

    // Default: Versailles Palace Baroque Minuet
    const step = MINUET_PATTERN[stepIndex % MINUET_PATTERN.length];
    stepIndex++;

    if (step.bass) {
      playChamberVoice(step.bass, 1.35, 0.22, 'sine', musicGain, 0);
      playChamberVoice(step.bass * 2, 0.85, 0.09, 'triangle', musicGain, 0);
    }
    if (step.harm) {
      playChamberVoice(step.harm, 0.72, 0.11, 'triangle', musicGain, 0.015);
    }
    if (step.lead) {
      playChamberVoice(step.lead, 0.68, 0.16, 'triangle', musicGain, 0);
      // Soft octave harp overtone shimmer
      playChamberVoice(step.lead * 2, 0.35, 0.035, 'sine', musicGain, 0.01);
    }
  }

  function startMusicLoop() {
    if (musicMode === 'off' || !isMusicEnabled()) return;
    const wantedInterval = MUSIC_TEMPOS[musicMode] || 440;
    if (musicTimer && activeMusicIntervalMs === wantedInterval) return;
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    activeMusicIntervalMs = wantedInterval;
    tickMusic();
    musicTimer = setInterval(tickMusic, wantedInterval);
  }

  function stopMusicLoop() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function setMusicMode(mode) {
    const valid = mode === 'palace' || mode === 'party' || mode === 'ballroom' || mode === 'yacht' || mode === 'sleepover' || mode === 'off';
    const nextMode = valid ? mode : 'palace';
    if (musicMode !== nextMode) {
      musicMode = nextMode;
      stepIndex = 0;
    }
    if (musicMode === 'off') {
      stopMusicLoop();
      return musicMode;
    }
    if (isMusicEnabled() && !document.hidden) {
      startMusicLoop();
    }
    return musicMode;
  }

  function getMusicMode() {
    return musicMode;
  }

  function cyclePartyTrack() {
    let idx = PARTY_TRACK_CYCLE.findIndex(function (t) { return t.id === musicMode; });
    idx = (idx + 1) % PARTY_TRACK_CYCLE.length;
    const picked = PARTY_TRACK_CYCLE[idx];
    setMusicMode(picked.id);
    return picked;
  }

  // ---- CUSTOM ROYAL SIMLISH ("ROYALESQUE") FORMANT SPEECH SYNTHESIZER ----
  const SIMLISH_LEXICON = {
    friendly: ['sulsul', 'chavay', 'loura', 'belva', 'mishka', 'vava', 'treva', 'dore'],
    flirt: ['oohla', 'frambo', 'sasha', 'bellou', 'chériez', 'mielou', 'vavay', 'loura'],
    funny: ['bambo', 'floupy', 'shashu', 'dagdag', 'kiki', 'ploum', 'nooboo', 'zaza'],
    gossip: ['pshta', 'vavoo', 'chacha', 'marmel', 'scandou', 'tissu', 'frou', 'oohva'],
    royal: ['couron', 'majesté', 'verval', 'doré', 'regalou', 'sovraine', 'gloria', 'vaillant'],
    toast: ['vava', 'couron', 'chinqua', 'gloria', 'bravo', 'champou', 'sulsul', 'fêtou'],
    sing: ['laa', 'sula', 'voila', 'bellou', 'dore', 'miaou', 'chantez', 'gloray'],
    angry: ['grava', 'frouh', 'basta', 'krash', 'nonou', 'chava', 'zort', 'grom'],
    sad: ['oohma', 'shulou', 'melou', 'pauva', 'lourah', 'vuh', 'sigho'],
  };

  // Vowel Formant Targets (F1 Hz, F2 Hz)
  const VOWEL_FORMANTS = [
    { f1: 720, f2: 1180 }, // 'a'
    { f1: 480, f2: 1920 }, // 'e'
    { f1: 320, f2: 2280 }, // 'i'
    { f1: 500, f2: 920 },  // 'o'
    { f1: 350, f2: 780 },  // 'u'
    { f1: 590, f2: 1520 }, // 'eu'
  ];

  const VOICE_BASE_PITCH = {
    female: 215,
    male: 122,
    elder: 156,
    child: 295,
    toddler: 345,
  };

  const SING_MELODY = [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33];
  let lastInteractiveSimlishAt = 0;
  let lastAmbientSimlishAt = 0;

  function playFormantSyllable(baseHz, vowel, consType, startTime, dur, gainLevel, pitchEndMult, vibratoHz) {
    if (!ctx || !sfxGain) return;

    // Soft filtered consonant onset for authentic speech crispness
    if (consType > 0) {
      const buf = ensureNoiseBuffer();
      if (buf) {
        const nSrc = ctx.createBufferSource();
        nSrc.buffer = buf;
        const cBp = ctx.createBiquadFilter();
        cBp.type = 'bandpass';
        cBp.frequency.value = consType === 1 ? 3900 : (consType === 2 ? 2200 : 1400);
        cBp.Q.value = 1.8;
        const cEnv = ctx.createGain();
        cEnv.gain.setValueAtTime(0.0001, startTime);
        cEnv.gain.linearRampToValueAtTime(gainLevel * 0.28, startTime + 0.008);
        cEnv.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.036);
        nSrc.connect(cBp);
        cBp.connect(cEnv);
        cEnv.connect(sfxGain);
        nSrc.start(startTime);
        nSrc.stop(startTime + 0.042);
      }
    }

    // Glottal Pulse (Sawtooth + warm Triangle sub) -> Dual Vowel Formant Filters (F1 + F2)
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(baseHz, startTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(70, baseHz * (pitchEndMult || 1.0)), startTime + dur * 0.92);

    const oscSub = ctx.createOscillator();
    oscSub.type = 'triangle';
    oscSub.frequency.setValueAtTime(baseHz, startTime);
    oscSub.frequency.exponentialRampToValueAtTime(Math.max(70, baseHz * (pitchEndMult || 1.0)), startTime + dur * 0.92);

    let lfo = null;
    if (vibratoHz) {
      lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 5.4;
      lfoGain.gain.value = vibratoHz;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfoGain.connect(oscSub.frequency);
      lfo.start(startTime);
      lfo.stop(startTime + dur + 0.03);
    }

    const f1 = ctx.createBiquadFilter();
    f1.type = 'bandpass';
    f1.frequency.setValueAtTime(vowel.f1, startTime);
    f1.Q.value = 4.6;

    const f2 = ctx.createBiquadFilter();
    f2.type = 'bandpass';
    f2.frequency.setValueAtTime(vowel.f2, startTime);
    f2.Q.value = 5.8;

    const sylEnv = ctx.createGain();
    sylEnv.gain.setValueAtTime(0.0001, startTime);
    sylEnv.gain.linearRampToValueAtTime(gainLevel, startTime + Math.min(0.03, dur * 0.25));
    sylEnv.gain.setValueAtTime(gainLevel * 0.88, startTime + dur * 0.62);
    sylEnv.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    osc.connect(f1);
    osc.connect(f2);
    oscSub.connect(f1);
    f1.connect(sylEnv);
    f2.connect(sylEnv);
    sylEnv.connect(sfxGain);

    osc.start(startTime);
    oscSub.start(startTime);
    osc.stop(startTime + dur + 0.025);
    oscSub.stop(startTime + dur + 0.025);
  }

  function speakSimlish(opts) {
    if (!isSoundEnabled() || document.hidden) return null;
    const cfg = opts || {};
    const nowMs = performance.now();
    const isAmbient = Boolean(cfg.ambient);
    if (isAmbient) {
      if (nowMs - lastAmbientSimlishAt < 4400) return null;
      lastAmbientSimlishAt = nowMs;
    } else {
      if (nowMs - lastInteractiveSimlishAt < 360) return null;
      lastInteractiveSimlishAt = nowMs;
    }

    const audioCtx = ensureContext();
    if (!audioCtx) return null;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});

    const mood = SIMLISH_LEXICON[cfg.mood] ? cfg.mood : 'friendly';
    const words = SIMLISH_LEXICON[mood];
    const voice = cfg.voice || 'female';
    const baseHz = (VOICE_BASE_PITCH[voice] || 215) * (typeof cfg.pitchMult === 'number' ? cfg.pitchMult : (0.94 + Math.random() * 0.12));
    const sylCount = Math.max(2, Math.min(6, cfg.syllables || (mood === 'sing' ? 5 : mood === 'toast' ? 4 : 3 + Math.floor(Math.random() * 3))));
    const gainLevel = isAmbient ? 0.11 : (mood === 'sing' ? 0.24 : 0.26);

    const chosenWords = [];
    let tCursor = audioCtx.currentTime + 0.015;
    for (let i = 0; i < sylCount; i++) {
      const w = words[(Math.floor(Math.random() * words.length) + i) % words.length];
      if (i % 2 === 0 || mood === 'sing') chosenWords.push(w);

      const vowel = VOWEL_FORMANTS[(w.charCodeAt(0) + i) % VOWEL_FORMANTS.length];
      const consType = i === 0 ? 1 : ((w.charCodeAt(w.length - 1) + i) % 4);
      let sylDur = mood === 'sing' ? 0.20 : mood === 'royal' ? 0.14 : mood === 'funny' ? 0.105 : mood === 'sad' ? 0.17 : 0.12;
      if (i === sylCount - 1) sylDur *= 1.32;

      let pitchMult = 1.0;
      let pitchEnd = 1.02;
      let vibrato = 0;
      if (mood === 'friendly' || mood === 'gossip') {
        pitchMult = 0.96 + (i === sylCount - 1 ? 0.16 : (i % 2 === 0 ? 0.04 : 0.09));
        pitchEnd = i === sylCount - 1 ? 1.15 : 1.02;
      } else if (mood === 'flirt') {
        pitchMult = 0.95 + Math.sin(i * 1.1) * 0.08;
        pitchEnd = 0.94;
        vibrato = 5.5;
      } else if (mood === 'funny') {
        pitchMult = i % 2 === 0 ? 1.16 : 0.90;
        pitchEnd = 1.18;
      } else if (mood === 'royal') {
        pitchMult = i === 0 ? 1.04 : (0.96 - i * 0.02);
        pitchEnd = 0.92;
      } else if (mood === 'toast') {
        pitchMult = 1.0 + i * 0.06;
        pitchEnd = 1.16;
        vibrato = 4.0;
      } else if (mood === 'angry') {
        pitchMult = 1.14 - i * 0.03;
        pitchEnd = 0.84;
      } else if (mood === 'sad') {
        pitchMult = 0.96 - i * 0.04;
        pitchEnd = 0.82;
      } else if (mood === 'sing') {
        const noteHz = SING_MELODY[(i + Math.floor(Math.random() * 4)) % SING_MELODY.length];
        pitchMult = (noteHz * (voice === 'male' ? 0.5 : 1.0)) / baseHz;
        pitchEnd = 1.01;
        vibrato = 8.0;
      }

      playFormantSyllable(baseHz * pitchMult, vowel, consType, tCursor, sylDur, gainLevel, pitchEnd, vibrato);
      tCursor += sylDur + (mood === 'funny' ? 0.028 : mood === 'sing' ? 0.035 : 0.022);
    }
    return chosenWords.join(' ');
  }

  function unlockAudio() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().then(function () {
        unlocked = true;
        syncSettings();
      }).catch(function () {});
    } else {
      unlocked = true;
      syncSettings();
    }
  }

  function syncSettings() {
    if (musicGain && ctx) {
      musicGain.gain.setTargetAtTime(isMusicEnabled() ? 0.24 : 0.0001, ctx.currentTime, 0.08);
    }
    if (sfxGain && ctx) {
      sfxGain.gain.setTargetAtTime(isSoundEnabled() ? 0.42 : 0.0001, ctx.currentTime, 0.05);
    }
    if (isMusicEnabled() && musicMode !== 'off' && !document.hidden) {
      if (unlocked || (ctx && ctx.state === 'running')) {
        startMusicLoop();
      }
    } else {
      stopMusicLoop();
    }
  }

  function playClick() {
    if (!isSoundEnabled()) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
    playChamberVoice(783.99, 0.12, 0.16, 'triangle', sfxGain, 0);
  }

  function playTab() {
    if (!isSoundEnabled()) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
    playChamberVoice(659.25, 0.14, 0.14, 'sine', sfxGain, 0);
    playChamberVoice(987.77, 0.16, 0.09, 'triangle', sfxGain, 0.035);
  }

  function playSelect() {
    if (!isSoundEnabled()) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
    playChamberVoice(587.33, 0.16, 0.15, 'triangle', sfxGain, 0);
    playChamberVoice(880.0, 0.22, 0.12, 'sine', sfxGain, 0.045);
  }

  function playBack() {
    if (!isSoundEnabled()) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
    playChamberVoice(523.25, 0.14, 0.14, 'triangle', sfxGain, 0);
    playChamberVoice(392.0, 0.2, 0.12, 'sine', sfxGain, 0.05);
  }

  function playSuccess() {
    if (!isSoundEnabled()) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
    // Royal D major harp arpeggio fanfare
    playChamberVoice(587.33, 0.24, 0.16, 'triangle', sfxGain, 0);
    playChamberVoice(739.99, 0.26, 0.16, 'triangle', sfxGain, 0.07);
    playChamberVoice(880.0, 0.3, 0.17, 'triangle', sfxGain, 0.14);
    playChamberVoice(1174.66, 0.48, 0.18, 'sine', sfxGain, 0.21);
  }

  function playFlush() {
    if (!isSoundEnabled()) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
    const buf = ensureNoiseBuffer();
    if (!buf) return;
    const now = audioCtx.currentTime;
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const bp = audioCtx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 1.6;
    bp.frequency.setValueAtTime(740, now);
    bp.frequency.exponentialRampToValueAtTime(240, now + 0.65);
    bp.frequency.exponentialRampToValueAtTime(480, now + 1.25);
    const env = audioCtx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.24, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.08, now + 0.72);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.38);
    src.connect(bp);
    bp.connect(env);
    env.connect(sfxGain);
    src.start(now);
    src.stop(now + 1.42);
    playChamberVoice(440.0, 0.22, 0.05, 'sine', sfxGain, 1.05);
  }

  function playClosetWhoosh() {
    if (!isSoundEnabled()) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
    playChamberVoice(440.0, 0.16, 0.09, 'sine', sfxGain, 0);
    playChamberVoice(659.25, 0.18, 0.10, 'triangle', sfxGain, 0.04);
    playChamberVoice(880.0, 0.22, 0.09, 'sine', sfxGain, 0.09);
  }

  function playSplash() {
    if (!isSoundEnabled()) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
    const buf = ensureNoiseBuffer();
    if (buf) {
      const now = audioCtx.currentTime;
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      const lp = audioCtx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1150, now);
      lp.frequency.exponentialRampToValueAtTime(420, now + 0.34);
      const env = audioCtx.createGain();
      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(0.16, now + 0.03);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
      src.connect(lp);
      lp.connect(env);
      env.connect(sfxGain);
      src.start(now);
      src.stop(now + 0.38);
    }
    playChamberVoice(520.0, 0.12, 0.08, 'sine', sfxGain, 0.04);
  }

  function playMealChime() {
    if (!isSoundEnabled()) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
    playChamberVoice(659.25, 0.18, 0.11, 'sine', sfxGain, 0);
    playChamberVoice(987.77, 0.24, 0.10, 'triangle', sfxGain, 0.05);
  }

  function playSchoolBell() {
    if (!isSoundEnabled()) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
    // Classic bright brass school-bell double chime (E5 -> C#5 -> E5 -> A5)
    playChamberVoice(1318.51, 0.34, 0.16, 'triangle', sfxGain, 0);
    playChamberVoice(1975.53, 0.28, 0.07, 'sine', sfxGain, 0.01);
    playChamberVoice(1108.73, 0.34, 0.15, 'triangle', sfxGain, 0.22);
    playChamberVoice(1318.51, 0.38, 0.16, 'triangle', sfxGain, 0.44);
    playChamberVoice(1760.0, 0.62, 0.17, 'sine', sfxGain, 0.66);
  }

  function playPhonePing() {
    if (!isSoundEnabled()) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
    playChamberVoice(987.77, 0.14, 0.12, 'sine', sfxGain, 0);
    playChamberVoice(1318.51, 0.22, 0.13, 'triangle', sfxGain, 0.055);
  }

  function playPhoneSend() {
    if (!isSoundEnabled()) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
    playChamberVoice(659.25, 0.09, 0.10, 'sine', sfxGain, 0);
    playChamberVoice(880.0, 0.11, 0.08, 'triangle', sfxGain, 0.03);
  }

  function playPhoneRing() {
    if (!isSoundEnabled()) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
    playChamberVoice(440.0, 0.28, 0.11, 'sine', sfxGain, 0);
    playChamberVoice(480.0, 0.28, 0.10, 'sine', sfxGain, 0);
    playChamberVoice(440.0, 0.28, 0.11, 'sine', sfxGain, 0.36);
    playChamberVoice(480.0, 0.28, 0.10, 'sine', sfxGain, 0.36);
  }

  // Unlock audio cleanly on first gesture anywhere in the app
  ['pointerdown', 'touchstart', 'keydown'].forEach(function (evt) {
    window.addEventListener(
      evt,
      function firstUnlock() {
        unlockAudio();
      },
      { passive: true }
    );
  });

  // Auto-play subtle tactile feedback on native buttons if not handled explicitly
  document.addEventListener(
    'click',
    function (ev) {
      unlockAudio();
      const btn = ev.target && ev.target.closest ? ev.target.closest('button') : null;
      if (btn && !btn.disabled && isSoundEnabled()) {
        if (btn.classList.contains('cas-tab')) {
          playTab();
        } else if (btn.classList.contains('btn-primary')) {
          playSuccess();
        } else if (btn.classList.contains('cas-choice') || btn.classList.contains('cas-swatch')) {
          playSelect();
        } else {
          playClick();
        }
      }
    },
    true
  );

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      stopMusicLoop();
    } else {
      syncSettings();
    }
  });

  window.CrownAudio = {
    unlock: unlockAudio,
    syncSettings: syncSettings,
    setMusicMode: setMusicMode,
    getMusicMode: getMusicMode,
    cyclePartyTrack: cyclePartyTrack,
    speakSimlish: speakSimlish,
    playPhonePing: playPhonePing,
    playPhoneSend: playPhoneSend,
    playPhoneRing: playPhoneRing,
    playClick: playClick,
    playTab: playTab,
    playSelect: playSelect,
    playBack: playBack,
    playSuccess: playSuccess,
    playFlush: playFlush,
    playClosetWhoosh: playClosetWhoosh,
    playSplash: playSplash,
    playMealChime: playMealChime,
    playSchoolBell: playSchoolBell,
  };
})();
