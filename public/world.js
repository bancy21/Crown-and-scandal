(function () {
  'use strict';

  if (!window.CrownGame || !window.CrownScreens) {
    return;
  }

  // Clean HUD styles (no backdrop-filter over WebGL canvas, no pulsating dots)
  if (!document.getElementById('crown-world-styles')) {
    const style = document.createElement('style');
    style.id = 'crown-world-styles';
    style.textContent = `
      .world-shell {
        position: fixed;
        inset: 0;
        width: 100vw;
        height: 100vh;
        overflow: hidden;
        background: #cce0f0;
        z-index: 25;
        user-select: none;
        -webkit-user-select: none;
      }

      .world-canvas-mount {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        touch-action: none;
      }

      .world-canvas-mount canvas {
        display: block;
        width: 100%;
        height: 100%;
      }

      .world-topbar {
        position: absolute;
        top: max(10px, env(safe-area-inset-top));
        left: 10px;
        right: 10px;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
        pointer-events: none;
        z-index: 5;
      }

      .world-hud-left {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
        flex: 1 1 220px;
        min-width: 0;
        pointer-events: none;
      }

      .world-pill {
        pointer-events: auto;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 11px;
        border-radius: 13px;
        background: rgba(28, 19, 24, 0.92);
        border: 1px solid rgba(212, 175, 85, 0.48);
        color: #fff8ee;
        font-family: var(--font-sans);
        font-size: 12px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        box-shadow: 0 4px 14px rgba(15, 10, 14, 0.25);
        max-width: 100%;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .world-clock-pill {
        flex-shrink: 0;
        overflow: visible;
      }

      .world-zone-pill {
        min-width: 0;
        max-width: min(320px, 60vw);
      }

      .world-pill-gold {
        color: #f3cd69;
      }

      .world-top-actions {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
        pointer-events: auto;
      }

      .world-btn-sm {
        min-height: 36px;
        padding: 6px 11px;
        border-radius: 12px;
        border: 1px solid rgba(212, 175, 85, 0.48);
        background: rgba(255, 250, 246, 0.96);
        color: var(--ink-primary);
        font-family: var(--font-sans);
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(15, 10, 14, 0.2);
      }

      .world-btn-sm:active {
        transform: scale(0.96);
      }

      .world-joy-zone {
        position: absolute;
        left: max(14px, env(safe-area-inset-left));
        bottom: calc(136px + env(safe-area-inset-bottom));
        width: 98px;
        height: 98px;
        border-radius: 50%;
        background: rgba(28, 19, 24, 0.34);
        border: 2px solid rgba(243, 205, 105, 0.65);
        touch-action: none;
        z-index: 6;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .world-joy-knob {
        width: 42px;
        height: 42px;
        border-radius: 50%;
        background: rgba(255, 248, 236, 0.95);
        border: 2px solid #b88938;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.28);
        pointer-events: none;
        transform: translate3d(0, 0, 0);
      }

      .world-dock-wrap {
        position: absolute;
        bottom: calc(8px + env(safe-area-inset-bottom));
        left: 50%;
        transform: translateX(-50%);
        width: min(760px, 95vw);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        z-index: 7;
        pointer-events: none;
        transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
      }

      .world-dock-wrap.collapsed {
        transform: translateX(-50%) translateY(calc(100% - 30px));
      }

      .world-dock-toggle {
        pointer-events: auto;
        min-height: 26px;
        padding: 3px 12px;
        border-radius: 9px;
        border: 1px solid rgba(212, 175, 85, 0.5);
        background: rgba(28, 19, 24, 0.92);
        color: #f3cd69;
        font-family: var(--font-sans);
        font-size: 10px;
        font-weight: 700;
        cursor: pointer;
      }

      .world-dock {
        pointer-events: auto;
        width: 100%;
        padding: 7px 10px;
        border-radius: 15px;
        background: rgba(255, 250, 246, 0.97);
        border: 1px solid rgba(184, 137, 56, 0.45);
        box-shadow: 0 8px 24px rgba(24, 15, 20, 0.22);
        display: flex;
        flex-direction: column;
        gap: 5px;
      }

      .world-dock-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        flex-wrap: wrap;
      }

      .world-interact-btn {
        flex: 1;
        min-width: 170px;
        min-height: 34px;
        padding: 5px 10px;
        border-radius: 10px;
        border: 1px solid #9f7328;
        background: linear-gradient(135deg, #c69742, #9e7326);
        color: #fffdf9;
        font-family: var(--font-sans);
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
        text-align: left;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
      }

      .world-interact-btn:disabled {
        background: rgba(236, 224, 212, 0.96);
        border-color: rgba(184, 137, 56, 0.28);
        color: var(--ink-muted);
        cursor: default;
      }

      .world-needs {
        display: flex;
        align-items: center;
        gap: 4px;
        flex-wrap: wrap;
      }

      .world-need-chip {
        padding: 2px 6px;
        border-radius: 7px;
        background: rgba(242, 229, 226, 0.95);
        border: 1px solid rgba(184, 137, 56, 0.24);
        font-family: var(--font-sans);
        font-size: 10px;
        font-weight: 600;
        color: var(--ink-primary);
        font-variant-numeric: tabular-nums;
      }

      .world-dock-actions {
        display: flex;
        align-items: center;
        gap: 5px;
        overflow-x: auto;
        width: 100%;
      }

      .world-dock-btn {
        min-height: 29px;
        padding: 3px 8px;
        border-radius: 8px;
        border: 1px solid var(--border-hairline);
        background: #ffffff;
        color: var(--ink-primary);
        font-family: var(--font-sans);
        font-size: 10px;
        font-weight: 700;
        white-space: nowrap;
        cursor: pointer;
      }

      .world-dock-btn.active {
        background: #fff4dd;
        border-color: var(--gold);
        color: #845916;
      }

      .world-activity-banner {
        position: absolute;
        top: calc(56px + env(safe-area-inset-top));
        left: 50%;
        transform: translateX(-50%);
        padding: 7px 14px;
        border-radius: 12px;
        background: rgba(28, 19, 24, 0.9);
        border: 1px solid rgba(212, 175, 85, 0.5);
        color: #fff6e6;
        font-family: var(--font-sans);
        font-size: 12px;
        font-weight: 600;
        display: none;
        align-items: center;
        gap: 10px;
        z-index: 6;
        max-width: 90vw;
        box-shadow: 0 6px 20px rgba(15, 10, 14, 0.28);
      }

      .world-activity-banner.visible {
        display: inline-flex;
      }

      .world-stop-btn {
        padding: 4px 10px;
        border-radius: 8px;
        border: 1px solid rgba(243, 205, 105, 0.65);
        background: linear-gradient(135deg, #c69742, #9e7326);
        color: #fffdf9;
        font-family: var(--font-sans);
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
      }

      .world-action-overlay {
        position: fixed;
        inset: 0;
        z-index: 40;
        background: rgba(22, 14, 18, 0.54);
        display: none;
        align-items: flex-end;
        justify-content: center;
        padding: 14px;
      }

      .world-action-overlay.open {
        display: flex;
      }

      @media (min-width: 640px) {
        .world-action-overlay {
          align-items: center;
        }
      }

      .world-action-sheet {
        width: 100%;
        max-width: 410px;
        max-height: 74vh;
        overflow-y: auto;
        background: #fffaf5;
        border: 1px solid rgba(184, 137, 56, 0.45);
        border-radius: 20px;
        padding: 16px;
        box-shadow: 0 22px 54px rgba(18, 10, 15, 0.36);
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .world-action-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding-bottom: 6px;
        border-bottom: 1px solid rgba(184, 137, 56, 0.22);
      }

      .world-action-title {
        margin: 0;
        font-family: var(--font-display);
        font-size: 22px;
        font-weight: 700;
        color: var(--ink-primary);
      }

      .world-action-item {
        width: 100%;
        min-height: 46px;
        padding: 9px 12px;
        border-radius: 12px;
        border: 1px solid rgba(184, 137, 56, 0.34);
        background: #ffffff;
        color: var(--ink-primary);
        font-family: var(--font-sans);
        text-align: left;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .world-action-item:active {
        background: #fff4df;
        transform: scale(0.99);
      }

      .world-action-item strong {
        font-size: 13px;
        font-weight: 700;
      }

      .world-action-item span {
        font-size: 11px;
        color: var(--ink-muted);
      }

      .world-dir-tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        padding-bottom: 4px;
      }

      .world-dir-tab {
        min-height: 32px;
        padding: 4px 10px;
        border-radius: 9px;
        border: 1px solid rgba(184, 137, 56, 0.34);
        background: #ffffff;
        color: var(--ink-primary);
        font-family: var(--font-sans);
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
      }

      .world-dir-tab.active {
        background: linear-gradient(135deg, #c69742, #9e7326);
        border-color: #9f7328;
        color: #fffdf9;
      }

      .world-converse-overlay {
        position: fixed;
        inset: 0;
        z-index: 44;
        display: none;
        align-items: flex-end;
        justify-content: center;
        padding: 14px 14px calc(18px + env(safe-area-inset-bottom));
        background: rgba(16, 10, 14, 0.28);
      }

      .world-converse-overlay.open {
        display: flex;
      }

      .world-converse-card {
        width: 100%;
        max-width: 520px;
        background: rgba(255, 250, 244, 0.98);
        border: 2px solid rgba(184, 137, 56, 0.65);
        border-radius: 20px;
        padding: 15px 16px;
        box-shadow: 0 22px 54px rgba(18, 10, 15, 0.38);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .world-converse-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }

      .world-converse-name {
        margin: 0;
        font-family: var(--font-display);
        font-size: 20px;
        font-weight: 700;
        color: var(--ink-primary);
      }

      .world-converse-badge {
        display: inline-block;
        padding: 3px 9px;
        border-radius: 8px;
        background: #fff2d6;
        border: 1px solid rgba(184, 137, 56, 0.45);
        font-family: var(--font-sans);
        font-size: 11px;
        font-weight: 700;
        color: #7c5111;
      }

      .world-converse-bubble {
        padding: 10px 12px;
        border-radius: 12px;
        background: #faf7f0;
        border: 1px solid rgba(184, 137, 56, 0.28);
        font-family: var(--font-sans);
        font-size: 13px;
        line-height: 1.42;
        color: var(--ink-primary);
        max-height: 195px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .world-converse-turn {
        padding: 7px 10px;
        border-radius: 10px;
        font-size: 12.5px;
        line-height: 1.4;
        max-width: 92%;
      }

      .world-converse-turn.you {
        align-self: flex-end;
        background: #fff3da;
        border: 1px solid rgba(184, 137, 56, 0.35);
        color: #5b3b09;
        font-weight: 600;
      }

      .world-converse-turn.npc {
        align-self: flex-start;
        background: #ffffff;
        border: 1px solid rgba(184, 137, 56, 0.22);
        color: var(--ink-primary);
      }

      .world-converse-turn strong {
        display: block;
        font-size: 10.5px;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: #8c621b;
        margin-bottom: 2px;
      }

      .world-converse-choices {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 7px;
      }

      .world-converse-btn {
        min-height: 38px;
        padding: 7px 10px;
        border-radius: 11px;
        border: 1px solid rgba(184, 137, 56, 0.4);
        background: #ffffff;
        color: var(--ink-primary);
        font-family: var(--font-sans);
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        text-align: center;
      }

      .world-converse-btn:active {
        background: #fff3da;
        transform: scale(0.98);
      }

      .world-converse-btn.bye {
        background: linear-gradient(135deg, #b8324f, #8f223a);
        border-color: #7a1c31;
        color: #fffdf9;
      }

      .s4-plumbob {
        display: inline-block;
        width: 11px;
        height: 15px;
        margin-right: 7px;
        vertical-align: -1px;
        background: linear-gradient(145deg, #6bf092, #1ea34c 60%, #0d6d2f);
        clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
        flex-shrink: 0;
      }

      .s4-cat-tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        padding: 2px 0 4px;
      }

      .s4-cat-chip {
        padding: 4px 10px;
        border-radius: 14px;
        border: 1px solid rgba(184, 137, 56, 0.34);
        background: #ffffff;
        color: var(--ink-primary);
        font-family: var(--font-sans);
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
      }

      .s4-cat-chip.active {
        background: linear-gradient(135deg, #27b364, #148342);
        border-color: #116f38;
        color: #ffffff;
      }

      .s4-action-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(168px, 1fr));
        gap: 7px;
      }

      .world-action-item.s4-card {
        border-left-width: 4px;
        position: relative;
        transition: transform 0.1s ease, background 0.12s ease;
      }

      .s4-cat-friendly { border-left-color: #24a45d !important; }
      .s4-cat-romance { border-left-color: #d64178 !important; }
      .s4-cat-funny { border-left-color: #e08d18 !important; }
      .s4-cat-meal { border-left-color: #b88938 !important; }
      .s4-cat-swim { border-left-color: #1587b8 !important; }
      .s4-cat-activity { border-left-color: #6b4cb8 !important; }

      .s4-tag-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        margin-top: 2px;
      }

      .s4-cat-pill {
        font-size: 9.5px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        padding: 1px 6px;
        border-radius: 6px;
        background: rgba(36, 164, 93, 0.12);
        color: #176c3c;
      }

      .s4-cat-romance .s4-cat-pill { background: rgba(214, 65, 120, 0.12); color: #9c204f; }
      .s4-cat-funny .s4-cat-pill { background: rgba(224, 141, 24, 0.14); color: #945507; }
      .s4-cat-meal .s4-cat-pill { background: rgba(184, 137, 56, 0.15); color: #7a5414; }
      .s4-cat-swim .s4-cat-pill { background: rgba(21, 135, 184, 0.13); color: #0e5f85; }
      .s4-cat-activity .s4-cat-pill { background: rgba(107, 76, 184, 0.12); color: #4c3191; }

      .world-converse-btn.s4-cat-friendly { border-left: 4px solid #24a45d; }
      .world-converse-btn.s4-cat-romance { border-left: 4px solid #d64178; }
      .world-converse-btn.s4-cat-funny { border-left: 4px solid #e08d18; }
      .world-converse-btn.s4-cat-activity { border-left: 4px solid #6b4cb8; }
      .world-converse-btn.s4-cat-meal { border-left: 4px solid #b88938; }

      .world-underwater-tint {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 2;
        opacity: 0;
        background: radial-gradient(circle at 50% 25%, rgba(28, 175, 224, 0.24) 0%, rgba(10, 88, 168, 0.48) 70%, rgba(6, 48, 114, 0.64) 100%);
        transition: opacity 0.25s ease;
      }

      .world-underwater-tint.visible {
        opacity: 1;
      }

      .world-invite-toast {
        position: absolute;
        top: 64px;
        right: 12px;
        z-index: 9;
        width: min(320px, calc(100vw - 24px));
        padding: 11px 13px;
        border-radius: 16px;
        background: rgba(255, 250, 245, 0.97);
        border: 1.5px solid rgba(184, 137, 56, 0.65);
        box-shadow: 0 14px 36px rgba(24, 15, 21, 0.28);
        color: #241920;
        display: none;
        flex-direction: column;
        gap: 6px;
        pointer-events: auto;
      }

      .world-invite-toast.visible {
        display: flex;
      }

      .world-invite-kicker {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: #9e6e1c;
        text-transform: uppercase;
      }

      .world-invite-msg {
        font-size: 13px;
        line-height: 1.38;
        font-weight: 600;
      }

      .world-invite-actions {
        display: flex;
        gap: 8px;
        margin-top: 2px;
      }

      .world-invite-btn {
        flex: 1;
        min-height: 36px;
        border-radius: 10px;
        border: 1px solid rgba(184, 137, 56, 0.45);
        background: #fff7eb;
        color: #241920;
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
      }

      .world-invite-btn.accept {
        background: linear-gradient(135deg, #c99a44 0%, #ad7b27 100%);
        color: #fffaf4;
        border-color: #94681c;
      }

      .world-event-hud {
        position: absolute;
        top: 64px;
        left: 12px;
        z-index: 8;
        width: min(295px, calc(100vw - 24px));
        padding: 10px 12px;
        border-radius: 14px;
        background: rgba(28, 19, 24, 0.92);
        border: 1.5px solid rgba(212, 175, 85, 0.65);
        box-shadow: 0 10px 28px rgba(15, 10, 14, 0.34);
        color: #fff8ee;
        display: none;
        flex-direction: column;
        gap: 6px;
        pointer-events: auto;
        font-family: var(--font-sans);
      }

      .world-event-hud.visible {
        display: flex;
      }

      .world-event-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 12px;
        font-weight: 700;
        color: #f3cd69;
      }

      .world-event-goals {
        display: flex;
        flex-direction: column;
        gap: 3px;
        font-size: 11px;
        color: #f3eae4;
      }

      .world-event-goal.done {
        color: #7ee3a2;
        text-decoration: line-through;
      }

      .world-event-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        margin-top: 2px;
        font-size: 11px;
        font-weight: 700;
        color: #f3cd69;
      }

      .world-event-actions-row {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        margin-top: 2px;
      }

      .world-event-quick-btn {
        border: 1px solid rgba(212, 175, 85, 0.55);
        background: rgba(243, 205, 105, 0.14);
        color: #fff6df;
        border-radius: 8px;
        padding: 4px 8px;
        font-family: inherit;
        font-size: 10.5px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
      }

      .world-event-quick-btn:hover {
        background: rgba(243, 205, 105, 0.28);
      }

      .world-planner-sec {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 8px 10px;
        border-radius: 12px;
        background: rgba(255, 250, 244, 0.92);
        border: 1px solid rgba(184, 137, 56, 0.35);
      }

      .world-planner-label {
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: #7c5222;
      }

      .world-planner-select {
        width: 100%;
        min-height: 36px;
        border-radius: 9px;
        border: 1px solid rgba(184, 137, 56, 0.45);
        background: #ffffff;
        color: #241920;
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 600;
        padding: 6px 10px;
      }

      .world-guest-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(132px, 1fr));
        gap: 6px;
        max-height: 185px;
        overflow-y: auto;
        padding-right: 2px;
      }

      .world-guest-chip {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 8px;
        border-radius: 9px;
        border: 1px solid rgba(184, 137, 56, 0.36);
        background: #fff9f2;
        color: #241920;
        font-family: inherit;
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        text-align: left;
      }

      .world-guest-chip.selected {
        background: linear-gradient(135deg, #c99a44 0%, #ad7b27 100%);
        color: #fffaf4;
        border-color: #94681c;
      }
    `;
    document.head.appendChild(style);
  }

  function detectSoftwareWebGL() {
    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2') || probe.getContext('webgl');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param) || '');
      const lose = gl.getExtension('WEBGL_lose_context');
      if (lose) lose.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch (_) {
      return true;
    }
  }

  function formatClock(hourVal) {
    const h24 = ((Math.floor(hourVal) % 24) + 24) % 24;
    const mins = Math.floor((hourVal - Math.floor(hourVal)) * 60);
    const ampm = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return h12 + ':' + String(mins).padStart(2, '0') + ' ' + ampm;
  }

  const WEEKDAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  function formatWeekday(dayNum, short) {
    const name = window.CrownSave && typeof window.CrownSave.getWeekday === 'function'
      ? window.CrownSave.getWeekday(dayNum)
      : WEEKDAY_NAMES[(Math.max(1, Math.floor(Number(dayNum || 1))) - 1) % 7];
    return short ? name.slice(0, 3) : name;
  }

  window.CrownScreens.game = {
    render: function () {
      const g = window.CrownGame;
      if (window.CrownSave) {
        window.CrownSave.ensureStateDefaults();
      }

      const shell = document.createElement('div');
      shell.className = 'world-shell';
      shell.id = 'screen-game';

      const canvasMount = document.createElement('div');
      canvasMount.className = 'world-canvas-mount';
      shell.appendChild(canvasMount);

      if (!window.THREE || !window.CrownCastle || !window.CrownPlayer || !window.CrownCamera) {
        const loadingNote = document.createElement('div');
        loadingNote.className = 'world-pill';
        loadingNote.style.position = 'absolute';
        loadingNote.style.top = '50%';
        loadingNote.style.left = '50%';
        loadingNote.style.transform = 'translate(-50%, -50%)';
        loadingNote.textContent = 'Preparing Versailles 3D Palace...';
        shell.appendChild(loadingNote);

        window.addEventListener(
          'crown:three-ready',
          function () {
            if (document.body.contains(shell)) {
              window.CrownMenu.go('game', { isBack: true });
            }
          },
          { once: true }
        );
        return shell;
      }

      const THREE = window.THREE;
      const isSoftwareGl = detectSoftwareWebGL();

      let renderer = null;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
        });
      } catch (err) {
        const errPill = document.createElement('div');
        errPill.className = 'world-pill';
        errPill.style.position = 'absolute';
        errPill.style.top = '50%';
        errPill.style.left = '50%';
        errPill.style.transform = 'translate(-50%, -50%)';
        errPill.textContent = 'WebGL unavailable: ' + (err && err.message ? err.message : 'context failed');
        shell.appendChild(errPill);
        return shell;
      }

      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.16;

      const isMobileDevice = Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
      const qualityCap = isMobileDevice
        ? (g.settings.quality === 'low' ? 0.85 : 1.0)
        : (g.settings.quality === 'low' ? 1 : g.settings.quality === 'medium' ? 1.25 : 1.5);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, qualityCap));
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFShadowMap;
      renderer.setSize(window.innerWidth || 390, window.innerHeight || 844);
      canvasMount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const skyHex = 0xcce4f8;
      scene.background = new THREE.Color(skyHex);
      scene.fog = new THREE.FogExp2(skyHex, 0.0014);

      let envRT = null;
      if (window.CrownRoomEnvironment) {
        const pmrem = new THREE.PMREMGenerator(renderer);
        envRT = pmrem.fromScene(new window.CrownRoomEnvironment(), 0.04);
        scene.environment = envRT.texture;
        pmrem.dispose();
      }

      const aspect = (window.innerWidth || 390) / Math.max(1, window.innerHeight || 844);
      const camera = new THREE.PerspectiveCamera(aspect < 0.8 ? 58 : 54, aspect, 0.34, 500);

      // Procedural Atmospheric SkyDome (Zenith gradient + Horizon glow + Sun disc + Twilight stars)
      const skyUniforms = {
        uTopColor: { value: new THREE.Color(0x7cb6ec) },
        uHorizonColor: { value: new THREE.Color(0xe6f0fa) },
        uSunDir: { value: new THREE.Vector3(0.55, 0.72, 0.42).normalize() },
        uSunColor: { value: new THREE.Color(0xfff4d6) },
        uNightMix: { value: 0.0 },
      };
      const skyGeo = new THREE.SphereGeometry(460, 20, 14);
      const skyMat = new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: skyUniforms,
        vertexShader: [
          'varying vec3 vWorldDir;',
          'void main() {',
          '  vWorldDir = normalize(position);',
          '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
          '}',
        ].join('\n'),
        fragmentShader: [
          'uniform vec3 uTopColor;',
          'uniform vec3 uHorizonColor;',
          'uniform vec3 uSunDir;',
          'uniform vec3 uSunColor;',
          'uniform float uNightMix;',
          'varying vec3 vWorldDir;',
          'void main() {',
          '  vec3 dir = normalize(vWorldDir);',
          '  float h = clamp(dir.y, 0.0, 1.0);',
          '  vec3 col = mix(uHorizonColor, uTopColor, pow(h, 0.55));',
          '  float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);',
          '  col += uSunColor * pow(sunAmt, 14.0) * 0.35 * (1.0 - uNightMix);',
          '  col += uSunColor * smoothstep(0.996, 0.9992, sunAmt) * 0.9 * (1.0 - uNightMix);',
          '  if (uNightMix > 0.05 && dir.y > 0.06) {',
          '    float starSeed = fract(sin(dot(floor(dir * 260.0), vec3(12.9898, 78.233, 37.719))) * 43758.5453);',
          '    if (starSeed > 0.994) col += vec3(0.9, 0.94, 1.0) * uNightMix * (0.4 + 0.6 * h);',
          '  }',
          '  gl_FragColor = vec4(col, 1.0);',
          '}',
        ].join('\n'),
      });
      const skyDome = new THREE.Mesh(skyGeo, skyMat);
      skyDome.frustumCulled = false;
      scene.add(skyDome);

      // Warm Golden Sunlight & Cool Riviera Sky Fill (Player-tracking shadows cover all of Town!)
      const hemiLight = new THREE.HemisphereLight(0xdaf0ff, 0x76915a, 1.18);
      hemiLight.position.set(0, 65, 0);
      scene.add(hemiLight);

      const sunLight = new THREE.DirectionalLight(0xfff1d2, 2.15);
      sunLight.position.set(36, 52, 34);
      sunLight.castShadow = !isSoftwareGl;
      const sunShadowRes = isSoftwareGl
        ? 512
        : isMobileDevice
          ? 512
          : (g.settings.quality === 'low' ? 512 : g.settings.quality === 'medium' ? 768 : 1024);
      sunLight.shadow.mapSize.width = sunShadowRes;
      sunLight.shadow.mapSize.height = sunShadowRes;
      sunLight.shadow.camera.near = 5;
      sunLight.shadow.camera.far = 140;
      const d = 28;
      sunLight.shadow.camera.left = -d;
      sunLight.shadow.camera.right = d;
      sunLight.shadow.camera.top = d;
      sunLight.shadow.camera.bottom = -d;
      sunLight.shadow.bias = -0.0006;
      sunLight.shadow.normalBias = 0.03;
      scene.add(sunLight);
      scene.add(sunLight.target);

      const rimLight = new THREE.DirectionalLight(0xd9ecff, 0.52);
      rimLight.position.set(-32, 24, -44);
      scene.add(rimLight);

      const portraitFillLight = new THREE.PointLight(0xfff1e2, 0.32, 5.8, 1.5);
      portraitFillLight.castShadow = false;
      scene.add(portraitFillLight);

      // Build French Baroque Château + Parterre Fountains + Distant Royals' Castles + Commoners' Village
      const crestHex = (g.household && g.household.crestColor) || '#b8324f';
      const castle = window.CrownCastle.buildVersaillesEstate(scene, renderer, {
        isSoftwareGl: isSoftwareGl,
        isLowQuality: g.settings.quality === 'low' || isMobileDevice,
        crestHex: crestHex,
      });

      const worldApi = {
        groundHeightAt: castle.groundHeightAt,
        resolveCollision: castle.resolveCollision,
        isInPool: castle.isInPool,
        getWaterSurfaceY: castle.getWaterSurfaceY,
        isNearWaterZone: castle.isNearWaterZone,
        getWaveHeight: castle.getWaveHeight,
        triggerWaterSplash: castle.triggerWaterSplash,
        resolveOceanBoat: castle.resolveOceanBoat,
        superyacht: castle.superyacht,
      };

      // Reset unsafe old spawn or spawn cleanly along the Parterre Promenade (preserve Hospital Campus x:20..150, z:-176..-60)
      if (!g.world) g.world = {};
      const _sp = g.world.playerPos;
      const _inHospitalBounds = Boolean(_sp && _sp.x >= 20 && _sp.x <= 150 && _sp.z >= -176 && _sp.z <= -60);
      if (!_sp || (!_inHospitalBounds && (_sp.z < -60 || _sp.z > 275 || Math.abs(_sp.x) > 290))) {
        g.world.playerPos = { x: 2.8, y: 0, z: 18 };
        g.world.playerYaw = Math.PI;
      }

      // Active Customized Princess (sculpted mesh + planar face UV + flowing hair cards + blinking eyelids)
      const P = window.CrownPlayer;
      const playerCtrl = P.createController(scene, worldApi, g.princess, g.world);
      if (window.CrownCareer && typeof window.CrownCareer.ensureCareer === 'function') {
        window.CrownCareer.ensureCareer(g);
        if (typeof window.CrownCareer.setUniformHandler === 'function') {
          window.CrownCareer.setUniformHandler(function (trackId) {
            if (playerCtrl && typeof playerCtrl.setWorkUniform === 'function') {
              playerCtrl.setWorkUniform(trackId);
            }
          });
          if (g.career && g.career.clockedIn && typeof window.CrownCareer.syncUniform === 'function') {
            window.CrownCareer.syncUniform(g);
          }
        }
      }
      if (g.carriedFood && typeof playerCtrl.setCarryingFood === 'function') {
        playerCtrl.setCarryingFood(g.carriedFood);
      }

      function tagActorMesh(rootObj, npcId) {
        rootObj.userData.interactId = 'npc_' + npcId;
        rootObj.traverse(function (ch) {
          ch.userData.interactId = 'npc_' + npcId;
        });
      }

      // -----------------------------------------------------------
      // TOWN SERVICES MODULE (Hospital & Civic Citizen Care)
      // -----------------------------------------------------------
      function initTownServices() {
        const spotsMap = (castle && castle.spots) || {};
        if (!Array.isArray(g.medicalCheckups)) g.medicalCheckups = [];
        if (!g.citizenHealthLog) g.citizenHealthLog = {};

        function tagServiceGroup(grp, spotId) {
          grp.userData.interactId = spotId;
          grp.traverse(function (ch) {
            ch.userData.interactId = spotId;
          });
          if (castle && Array.isArray(castle.interactiveMeshes)) {
            castle.interactiveMeshes.push(grp);
          }
        }

        function recordCitizenCheckup(citizenName, summaryNote) {
          const dayNum = (g.world && g.world.day) || 1;
          g.citizenHealthLog[citizenName] = { day: dayNum, status: 'Cleared (Healthy)' };
          g.medicalCheckups.unshift({
            day: dayNum,
            citizen: citizenName,
            note: summaryNote || 'Vitals normal · Clean bill of health',
          });
          if (g.medicalCheckups.length > 20) g.medicalCheckups.length = 20;
        }

        const servicesCatalog = [
          {
            id: 'hospital',
            name: 'Hospital',
            title: 'Seoul Royal University Medical Centre (서울로얄대학교병원)',
            subtitle: '19-Level Flagship Hospital (B3–15F + Helipad) & 8-Building Medical Campus (Cancer, Children, Women, Med School, Research, Rehab Pool)',
            x: 84.0,
            y: 0.12,
            z: -63.5,
            yaw: Math.PI,
            checkupSpotIds: [
              'seoul_royal_campus_nav',
              'hospital_citizen_checkup',
              'hospital_citizen_clinic',
              'hospital_er_triage',
              'hospital_nurses_station',
              'hospital_exam',
              'hospital_pharmacy',
              'hospital_garden',
              'sr_intl_centre',
              'sr_gf_cafe',
              'sr_b2_cancer_spot',
              'sr_b3_children_spot',
              'sr_b4_women_spot',
              'sr_b5_college_spot',
              'sr_b6_research_spot',
              'sr_b7_outpatient_spot',
              'sr_b8_rehab_spot',
              'sr_b8_hydrotherapy',
              'hospital_bed_1',
              'hospital_bed_2',
              'hospital_bed_3',
              'hospital_bed_4',
              'hospital_bed_5',
              'hospital_bed_6',
              'hospital_bed_7',
            ],
          },
          { id: 'farm', name: 'Farm', title: 'Greenfields Royal Farm', spotId: 'farm_harvest_crops', x: -122.0, y: 0, z: -30.5, yaw: Math.PI },
          { id: 'bakery', name: 'Bakery', title: 'Maison Brioche Bakery', spotId: 'bakery_counter', x: -81.0, y: 0, z: 34.5, yaw: Math.PI },
          { id: 'supermarket', name: 'Supermarket', title: 'Marché Royale Supermarket', spotId: 'market_checkout', x: -111.0, y: 0, z: 34.5, yaw: Math.PI },
          { id: 'pizzeria', name: 'Pizza Place', title: 'Palazzo Napoli Pizza Place', spotId: 'pizza_cashier', x: -139.0, y: 0, z: 34.5, yaw: Math.PI },
          { id: 'seamstress', name: 'Seamstress', title: 'Maison de Couture Seamstress', spotId: 'seamstress_fitting', x: 79.6, y: 0, z: 34.5, yaw: Math.PI },
          { id: 'shopping', name: 'Shopping Mall (1F)', title: 'Galerie Royale 4-Storey Shopping Mall', spotId: 'shop_cashier', x: 108.6, y: 0.14, z: 41.6, yaw: Math.PI },
          { id: 'mall_2f', name: 'Mall 2F Market', title: 'Galerie Royale 2F Supermarket & Bookstore Café', spotId: 'mall_supermarket', x: 108.6, y: 3.94, z: 36.6, yaw: Math.PI },
          { id: 'mall_3f', name: 'Mall 3F Tech & Salon', title: 'Galerie Royale 3F Tech Flagship, Sports & Beauty Salon', spotId: 'mall_tech', x: 100.8, y: 7.74, z: 39.4, yaw: -Math.PI * 0.5 },
          { id: 'mall_4f', name: 'Mall 4F Food & Cinema', title: 'Galerie Royale 4F Food Court, Arcade & Cinema', spotId: 'mall_food_court', x: 100.4, y: 11.54, z: 39.4, yaw: -Math.PI * 0.5 },
          { id: 'club', name: 'Nightclub', title: 'Club Couronne Privé', spotId: 'club_dj', x: 133.6, y: 0, z: 34.5, yaw: Math.PI },
          { id: 'stables', name: 'Horse Stables', title: 'Royal Equestrian Stables', spotId: 'horse_1', x: -131.0, y: 0, z: 9.5, yaw: -Math.PI * 0.5 },
          { id: 'pool', name: 'Swimming Pool', title: 'Villa Azure Resort Pool', spotId: 'azure_pool_swim', x: 79.6, y: 0.24, z: 22.0, yaw: Math.PI },
          { id: 'hotel', name: 'Hotel', title: 'Grand Hôtel Montieri Paris', spotId: 'hotel_concierge', x: 136.4, y: 0.14, z: 7.4, yaw: 0 },
          { id: 'bank', name: 'Crown Bank', title: 'Royal Crown Bank & Treasury', spotId: 'town_bank', x: -170.0, y: 0.12, z: 5.5, yaw: Math.PI },
          { id: 'salon', name: 'Beauty Salon', title: 'Lumina Beauty Salon & Spa', spotId: 'town_salon', x: -202.0, y: 0.12, z: 5.5, yaw: Math.PI },
          { id: 'gym', name: 'Athletic Club', title: 'Couronne Athletic Club (Gym)', spotId: 'town_gym', x: -170.0, y: 0.12, z: 29.0, yaw: Math.PI },
          { id: 'library', name: 'Public Library', title: 'Grand Royal Public Library', spotId: 'town_library', x: -202.0, y: 0.12, z: 29.0, yaw: Math.PI },
          { id: 'cinema', name: 'Cinema', title: 'Riviera Grand Public Cinema', spotId: 'town_cinema', x: 173.5, y: 0.12, z: 5.5, yaw: Math.PI },
          { id: 'offices', name: 'Civic Offices', title: 'Maison Civic & Business Offices', spotId: 'town_offices', x: 206.0, y: 0.12, z: 5.5, yaw: Math.PI },
          { id: 'community', name: 'Community Hall', title: 'Kingdom Community Centre', spotId: 'town_community', x: 173.5, y: 0.12, z: 29.0, yaw: Math.PI },
          { id: 'apartments', name: 'Apartments', title: 'Belvedere 2-Storey Luxury Apartments', spotId: 'town_apartments', x: 206.0, y: 0.12, z: 29.0, yaw: Math.PI },
          { id: 'villa_west', name: 'Beach House W', title: 'Villa Soléa Waterfront Beach House', spotId: 'beach_villa_west', x: -194.0, y: 0.12, z: 54.4, yaw: Math.PI },
          { id: 'villa_east', name: 'Beach House E', title: 'Cap d’Azur Waterfront Beach House', spotId: 'beach_villa_east', x: 194.0, y: 0.12, z: 54.4, yaw: Math.PI },
          { id: 'cliff_west', name: 'Sunset Cliff', title: 'Falaise d’Or Sunset Coastal Cliff', spotId: 'cliff_west', x: -232.0, y: 4.0, z: 65.0, yaw: 0 },
          { id: 'cliff_east', name: 'Sunrise Cliff', title: 'Cap Sapphire Sunrise Coastal Cliff', spotId: 'cliff_east', x: 232.0, y: 4.0, z: 65.0, yaw: 0 },
          { id: 'hedge_maze', name: 'Hedge Maze', title: 'Versailles Royal Hedge Maze', spotId: 'palace_hedge_maze', x: -28.0, y: 0.16, z: 38.0, yaw: Math.PI },
          { id: 'primary_school', name: 'Primary Academy', title: 'Royal Primary Academy & Playground', spotId: 'primary_classroom', x: -225.0, y: 0.12, z: 32.0, yaw: Math.PI * 0.5 },
          { id: 'playground', name: 'Playground', title: 'Junior Outdoor Playground', spotId: 'primary_playground', x: -226.0, y: 0.08, z: 9.5, yaw: Math.PI * 0.5 },
          { id: 'university', name: 'Crown University', title: 'Crown University (4-Storey Hall & Library)', spotId: 'uni_elevator', x: 106.5, y: 0.12, z: 14.5, yaw: Math.PI },
          { id: 'uni_classrooms', name: 'University Classrooms', title: '2F Classrooms 201 & 202 (Law & Economics)', spotId: 'uni_classroom_201', x: 104.3, y: 3.62, z: 8.7, yaw: Math.PI },
          { id: 'uni_science', name: 'University 3F Lab', title: '3F Applied Royal Sciences & Tech Lab', spotId: 'uni_science_lab', x: 103.9, y: 7.12, z: 10.9, yaw: Math.PI },
          { id: 'uni_4f_bistro', name: '4F Union Bistro', title: '4F Student Union Sky Bistro & Lounge', spotId: 'uni_4f_bistro', x: 104.7, y: 10.62, z: 4.7, yaw: 0 },
          { id: 'cafeteria', name: 'Cafeteria (1F)', title: 'THE ICON Bistro 1F Salad & Panini Bar', spotId: 'cafeteria_counter', x: 138.5, y: 0.12, z: 25.0, yaw: 0 },
          { id: 'cafeteria_2f', name: 'Cafeteria (2F)', title: 'THE ICON Bistro 2F International Flag Mezzanine', spotId: 'cafeteria_2f_dining', x: 136.1, y: 3.52, z: 31.05, yaw: 0 },
          { id: 'lecture_hall', name: 'Lecture Hall', title: 'Amphithéâtre Royal (2-Tier Lecture Hall)', spotId: 'lecture_podium', x: 98.8, y: 0.12, z: -38.5, yaw: Math.PI * 0.5 },
          { id: 'uni_parking', name: 'University Parking', title: 'Crown University Parking Lot (10 Bays + EV)', spotId: 'uni_parking_lot', x: 129.4, y: 0.04, z: -38.5, yaw: Math.PI * 0.5 },
          { id: 'sports', name: 'Sports Grounds', title: 'Royal Campus Track, Pitch & Courts', spotId: 'campus_sports_grounds', x: 228.0, y: 0.09, z: 34.0, yaw: -Math.PI * 0.5 },
          { id: 'airfield', name: 'Airfield Terminal', title: 'Royal Riviera Airfield & VIP Terminal', spotId: 'airfield_terminal', x: 256.5, y: 0.12, z: 34.0, yaw: -Math.PI * 0.5 },
          { id: 'private_jet', name: 'Private Jet', title: 'Crown Princess Royal Private Jet', spotId: 'royal_private_jet', x: 274.5, y: 0.04, z: 34.0, yaw: -Math.PI * 0.5 },
        ];

        return {
          locations: servicesCatalog,
          recordCitizenCheckup: recordCitizenCheckup,
          getCheckupSpots: function () {
            const out = [];
            servicesCatalog[0].checkupSpotIds.forEach(function (sid) {
              if (spotsMap[sid]) out.push(spotsMap[sid]);
            });
            return out;
          },
        };
      }

      const townServices = initTownServices();
      castle.townServices = townServices;
      g.townServices = townServices;

      // Include any extra Household Royals created by player in CAS + Guards + Staff + Townspeople
      const actors = [];
      const existingRosterNames = {};
      if (Array.isArray(g.roster)) {
        g.roster.forEach(function (rm) {
          if (rm && rm.firstName) existingRosterNames[String(rm.firstName).toLowerCase()] = true;
        });
      }
      if (Array.isArray(g.roster) && g.roster.length > 1) {
        let extraIdx = 0;
        g.roster.forEach(function (member) {
          if (!member || (g.princess && member.firstName === g.princess.firstName)) return;
          extraIdx += 1;
          const aid = 'household-' + extraIdx;
          const mesh = P.buildRoyalCharacterMesh(member, {
            name: aid,
            role: 'royal',
            showPlumbob: false,
          });
          const hx = extraIdx === 1 ? -4.2 : 4.2;
          const hz = extraIdx === 1 ? -23.0 : 12.0;
          mesh.root.position.set(hx, castle.groundHeightAt(hx, hz, 0), hz);
          mesh.root.rotation.y = extraIdx === 1 ? 0.35 : Math.PI;
          tagActorMesh(mesh.root, aid);
          scene.add(mesh.root);
          actors.push({
            id: aid,
            role: 'friend',
            actorCategory: 'friend',
            isRoyalFamily: true,
            name: (member.title || 'Princess') + ' ' + (member.firstName || 'Kin'),
            roleLabel: 'Royal Household',
            homeX: hx,
            homeY: castle.groundHeightAt(hx, hz, 0),
            homeZ: hz,
            patrolR: 1.6,
            phase: extraIdx * 1.4,
            mesh: mesh,
            prompt: 'Talk with ' + (member.title || 'Princess') + ' ' + (member.firstName || 'Kin'),
            greetLine: 'Sister! Come walk with me — what gossip have you heard around the Château today?',
            dutyLine: 'Our dynasty spans all 7 Château floors, both car pavilions, Greenfields Farm, and Riviera Town.',
            gossipLine: 'Word in the Salon is the Crown Dispatch photographers are watching Club Couronne & Grand Hôtel tonight!',
            flirtLine: 'Only someone with royal blood could look that radiant under the Versailles chandeliers.',
            isTalking: false,
            onInteract: function () {
              g.needs.fun = Math.min(100, (g.needs.fun || 85) + 12);
              g.needs.composure = Math.min(100, (g.needs.composure || 85) + 8);
            },
          });
        });
      }

      // Also welcome up to 4 visiting royals from previously founded saved dynasties!
      if (window.CrownSave && typeof window.CrownSave.listHouseholds === 'function') {
        const archivedList = window.CrownSave.listHouseholds();
        const activeHhId = g.household && g.household.id;
        const visitSpots = [
          [-7.5, 16.5],
          [7.5, 18.0],
          [-11.0, 24.5],
          [11.0, 25.0],
        ];
        let visitCount = 0;
        archivedList.forEach(function (entry) {
          if (visitCount >= visitSpots.length || !entry || !entry.household) return;
          if (activeHhId && entry.household.id === activeHhId) return;
          const archLead = entry.princess || (Array.isArray(entry.roster) && entry.roster[0]);
          if (!archLead) return;
          const lname = String(archLead.firstName || '').toLowerCase();
          if (lname && existingRosterNames[lname]) return;
          if (lname) existingRosterNames[lname] = true;
          const pt = visitSpots[visitCount];
          const vy = castle.groundHeightAt(pt[0], pt[1], 0);
          const vid = 'dynasty-visit-' + visitCount;
          const vMesh = P.buildRoyalCharacterMesh(archLead, {
            name: vid,
            role: 'royal',
            showPlumbob: false,
          });
          vMesh.root.position.set(pt[0], vy, pt[1]);
          vMesh.root.rotation.y = pt[0] < 0 ? 0.45 : -0.45;
          tagActorMesh(vMesh.root, vid);
          scene.add(vMesh.root);
          actors.push({
            id: vid,
            role: 'friend',
            actorCategory: 'friend',
            isRoyalFamily: true,
            ageGroup: archLead.ageGroup || 'young_adult',
            name: (archLead.title || 'Princess') + ' ' + (archLead.firstName || 'Royal'),
            roleLabel: 'House ' + entry.household.houseName,
            homeX: pt[0],
            homeY: vy,
            homeZ: pt[1],
            patrolR: 1.8,
            phase: visitCount * 1.7 + 0.6,
            mesh: vMesh,
            prompt: 'Greet ' + (archLead.title || 'Princess') + ' ' + (archLead.firstName || 'Royal') + ' (House ' + entry.household.houseName + ')',
            greetLine: 'Warmest greetings from House ' + entry.household.houseName + '! Our dynasties share the Riviera promenade today.',
            dutyLine: 'Visiting the Château gardens and Riviera boutiques on behalf of House ' + entry.household.houseName + '.',
            gossipLine: 'Crown Dispatch keeps photographing both of our royal houses side by side on the terrace!',
            flirtLine: 'Two rival crowns in one courtyard — no wonder every courtier is turning their head.',
            isTalking: false,
            onInteract: function () {
              g.needs.fun = Math.min(100, (g.needs.fun || 85) + 12);
              g.needs.composure = Math.min(100, (g.needs.composure || 85) + 8);
            },
          });
          visitCount += 1;
        });
      }

      // 8 Uniformed Royal Palace Guards (Portico, Courtyard Steps, 1F Hall & Ballroom, 2F Gallery, 4F Vault, 7F Penthouse)
      [
        { id: 'sentinel-left', name: 'Portico Sentinel Valmont', x: -5.6, y: 0, z: -15.5, yaw: 0, place: 'Grand Portico West' },
        { id: 'sentinel-right', name: 'Portico Sentinel DeVries', x: 5.6, y: 0, z: -15.5, yaw: 0, place: 'Grand Portico East' },
        { id: 'guard-steps-west', name: 'Courtyard Guard Moreau', x: -12.5, y: 0, z: -6.5, yaw: 0.2, place: 'Courtyard Steps West' },
        { id: 'guard-steps-east', name: 'Courtyard Guard Delacroix', x: 12.5, y: 0, z: -6.5, yaw: -0.2, place: 'Courtyard Steps East' },
        { id: 'guard-hall-1f', name: 'Captain of the Hall Laurent', x: -4.8, y: 0.65, z: -24.5, yaw: 0.4, place: '1F Hall of Mirrors' },
        { id: 'guard-ballroom-1f', name: 'Throne Guard Girard', x: 11.2, y: 0.65, z: -31.0, yaw: -0.35, place: '1F Grand Ballroom' },
        { id: 'guard-gallery-2f', name: 'Gallery Guard Chevalier', x: -6.2, y: 5.65, z: -20.5, yaw: 0.15, place: '2F State Gallery' },
        { id: 'guard-vault-4f', name: 'Treasury Vault Guard Renaud', x: -5.5, y: 15.65, z: -24.0, yaw: 0.25, place: '4F Crown Vault' },
      ].forEach(function (sDef, gi) {
        const mesh = P.buildRoyalCharacterMesh(
          {
            body: { bodyType: 'tailored-masc', sliders: { height: 1.05, shoulders: 1.12, hips: 0.90, waist: 0.92, bust: 0.72 } },
            look: { hairStyle: 'slick-gala', gender: 'male', facialHair: gi % 2 === 0 ? 'light-stubble' : 'none' },
            wardrobe: { outfitId: 'equestrian-tailored', themeId: 'signature' },
          },
          { name: sDef.id, role: 'guard', gender: 'male', dressHex: '#911d2c', trimHex: '#d9b04e', showPlumbob: false }
        );
        mesh.root.position.set(sDef.x, typeof sDef.y === 'number' ? sDef.y : castle.groundHeightAt(sDef.x, sDef.z, 0), sDef.z);
        mesh.root.rotation.y = sDef.yaw;
        tagActorMesh(mesh.root, sDef.id);
        scene.add(mesh.root);
        actors.push({
          id: sDef.id,
          role: 'guard',
          actorCategory: 'guard',
          name: sDef.name,
          roleLabel: 'Royal Guard (' + sDef.place + ')',
          homeX: sDef.x,
          homeY: sDef.y || 0,
          homeZ: sDef.z,
          patrolR: 0,
          phase: gi * 0.9,
          mesh: mesh,
          prompt: 'Talk to ' + sDef.name,
          greetLine: 'At your service, Your Highness! All security posts from 1F Portico up to 7F Penthouse & both Auto Pavilions are secure.',
          dutyLine: 'My post is the ' + sDef.place + '. Eight Royal Guards keep watch across every wing of the Château.',
          gossipLine: 'Rumour says a foreign diplomat was seen stepping out of the Obsidian Limousine near the West Pavilion!',
          flirtLine: 'Careful, Princess — flirting with a uniformed Guard of the Realm might headline tomorrow’s Crown Dispatch!',
          isTalking: false,
          onInteract: function () {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 4, fun: 4 });
          },
        });
      });

      // Palace Butlers, Maids, Chefs, Chauffeurs, Medical Doctors/Nurses, Close Friends & Citizens (each with proper uniform & NO spurious tiaras!)
      [
        {
          id: 'butler-henri', role: 'butler', name: 'Head Butler Henri', roleLabel: 'Palace Major-Domo (1F)',
          x: 2.2, z: -21.0, y: 0.65, patrolR: 1.1, dressHex: '#1b1d26', trimHex: '#d4af55', hairStyle: 'slick-gala',
          waypoints: [
            { x: 2.2, z: -21.0, pause: 3.2 },
            { x: 2.2, z: -26.5, pause: 2.4 },
            { x: -3.2, z: -26.5, pause: 2.8 },
            { x: -3.2, z: -21.0, pause: 2.5 },
          ],
          prompt: 'Speak to Head Butler Henri',
          msg: 'Good day, Your Highness! All seven Château floors, silver tea trays, and your Royal Motorcade are ready.',
          duty: 'I oversee our team of uniformed Palace Butlers, chambermaids, kitchen brigade, and evening galas.',
          gossip: 'Word reached the pantry that Lady Camille & Chloe have fresh gossip outside Maison Brioche!',
          flirt: 'You flatter an old major-domo, Your Highness — please save that dazzling smile for tonight’s waltz!',
          clout: 2, male: true,
        },
        {
          id: 'butler-sebastien', role: 'butler', name: 'Banquet Butler Sébastien', roleLabel: 'Dining & Cellar Butler (1F)',
          x: -11.4, z: -22.5, y: 0.65, patrolR: 1.0, dressHex: '#1a1e28', trimHex: '#d4af55', hairStyle: 'slick-gala',
          waypoints: [
            { x: -11.4, z: -22.5, pause: 3.0 },
            { x: -11.4, z: -27.2, pause: 2.6 },
            { x: -13.8, z: -27.2, pause: 2.4 },
            { x: -13.8, z: -22.5, pause: 2.8 },
          ],
          prompt: 'Speak to Banquet Butler Sébastien',
          msg: 'White gloves spotless and silverware aligned, Your Highness — shall I serve vintage champagne or rose macarons?',
          duty: 'I serve every banquet in the West Dining Hall, pour grand cru tastings, and supervise 1F salon guests.',
          gossip: 'A Duke tried tipping me ₡200 to ask who your mysterious guest at Club Couronne was!',
          flirt: 'At your service morning or midnight, Princess — just ring the golden bell.',
          clout: 2, male: true,
        },
        {
          id: 'butler-laurent', role: 'butler', name: 'Concierge Butler Laurent', roleLabel: 'Grand Hôtel Montieri Head Butler',
          x: 139.2, z: 7.7, y: 0.14, patrolR: 0.9, dressHex: '#1f1d29', trimHex: '#d9b04e', hairStyle: 'slick-gala',
          waypoints: [
            { x: 139.2, z: 7.7, pause: 3.0 },
            { x: 139.2, z: 11.3, pause: 2.6 },
            { x: 140.5, z: 11.3, pause: 2.8 },
            { x: 140.5, z: 7.7, pause: 2.5 },
          ],
          prompt: 'Speak to Concierge Butler Laurent (Hôtel Montieri)',
          msg: 'Good afternoon! Welcome to Grand Hôtel Montieri Paris — shall I call the glass lift or book you a table at Le Montieri?',
          duty: 'Coordinating bell service, airport transfers, Le Montieri dinner reservations, and 3F Penthouse arrivals.',
          gossip: 'A Paris travel writer stayed in Imperial Suite 201 last night and raved about the rosewater jacuzzi!',
          flirt: 'You always bring extra sparkle to our marble atrium whenever you stop by.',
          clout: 2, male: true,
        },
        {
          id: 'maid-colette', role: 'maid', name: 'Head Maid Colette', roleLabel: 'Head Palace Maid (1F)',
          x: -12.6, z: -24.0, y: 0.65, patrolR: 1.0, dressHex: '#242129', trimHex: '#faf6f0', hairStyle: 'regency-bun',
          waypoints: [
            { x: -12.6, z: -24.0, pause: 2.6 },
            { x: -7.8, z: -24.0, pause: 2.2 },
            { x: -7.8, z: -20.8, pause: 2.6 },
            { x: -7.8, z: -24.0, pause: 0.6 },
            { x: -12.6, z: -24.0, pause: 0.6 },
            { x: -12.6, z: -27.2, pause: 2.8 },
            { x: -12.6, z: -24.0, pause: 0.6 },
          ],
          prompt: 'Talk to Head Maid Colette',
          msg: 'Curtsies warmly! Every Château bed has fresh hollow goose-down blankets tucked neatly and the rose baths are drawn.',
          duty: 'Six maids keep every palace bedroom, vanity mirror, parlor sofa, and marble tub spotless.',
          gossip: 'Someone dropped pearl earrings on the 5F Spa terrace last night — the maids are whispering!',
          flirt: 'Oh! My cheeks are burning, Princess — only in Versailles would royalty tease the head maid like this!',
          clout: 1,
        },
        {
          id: 'maid-sophie', role: 'maid', name: 'Scullery Maid Sophie', roleLabel: '1F Kitchen & Parlor Maid',
          x: -13.8, z: -31.0, y: 0.65, patrolR: 0.9, dressHex: '#2b2833', trimHex: '#faf6f0', hairStyle: 'romantic-bun',
          waypoints: [
            { x: -13.8, z: -31.0, pause: 2.8 },
            { x: -16.8, z: -30.5, pause: 2.5 },
            { x: -16.8, z: -29.2, pause: 2.4 },
            { x: -13.8, z: -29.2, pause: 2.8 },
          ],
          prompt: 'Talk to Maid Sophie (1F)',
          msg: 'Just dusted the kitchen cabinets and checkered tiles with Chef Auguste! Would you like warm brioche?',
          duty: 'I polish the copper cookware, replenish bathroom towels on Floor 1, and fetch herbs from Greenfields Farm.',
          gossip: 'Chauffeur Lucien polished the Obsidian Limo chrome twice hoping you would notice!',
          flirt: 'Always so radiant, Princess — wait till you see the new satin ribbons in your 2F wardrobe!',
          clout: 1,
        },
        {
          id: 'maid-elise', role: 'maid', name: 'Chambermaid Elise', roleLabel: 'Upper Suites Maid (2F)',
          x: 16.5, z: -30.5, y: 5.65, patrolR: 1.1, dressHex: '#2c303d', trimHex: '#faf6f0', hairStyle: 'romantic-bun',
          waypoints: [
            { x: 16.5, z: -30.5, pause: 2.6 },
            { x: 11.2, z: -30.5, pause: 2.8 },
            { x: 11.2, z: -25.8, pause: 2.5 },
            { x: 16.5, z: -25.8, pause: 3.0 },
          ],
          prompt: 'Talk to Chambermaid Elise (2F)',
          msg: 'Everything in the 2F Queen Mother & State Bedrooms is freshly turned down — slip right inside any duvet!',
          duty: 'I care for the 2F State Gallery, clawfoot tubs, and silk velvet draperies.',
          gossip: 'I overheard the Queen Mother praising your poise at breakfast — though beware late returns from Club Couronne!',
          flirt: 'Such playful eyes! Let us hope nobody from the Honours Gazette sees us grinning in the corridor!',
          clout: 1,
        },
        {
          id: 'maid-camille', role: 'maid', name: 'Treasury Maid Camille', roleLabel: '4F Vault & Gala Maid',
          x: -11.5, z: -23.8, y: 15.65, patrolR: 0.9, dressHex: '#252630', trimHex: '#faf6f0', hairStyle: 'regency-bun',
          waypoints: [
            { x: -11.5, z: -23.8, pause: 2.8 },
            { x: -7.5, z: -23.8, pause: 2.5 },
            { x: -7.5, z: -21.8, pause: 2.6 },
            { x: -11.5, z: -21.8, pause: 2.8 },
          ],
          prompt: 'Talk to Maid Camille (4F)',
          msg: 'Evening gowns pressed and gala chandeliers lit on Floor 4, Your Highness!',
          duty: 'I tend the 4F Gala Salon, velvet lounges, and royal jewelry cases.',
          gossip: 'Even the guards cannot stop gossiping about the turquoise diamond tiara in the vault!',
          flirt: 'May I adjust your corsage before tonight’s ballroom entrance, Princess?',
          clout: 1,
        },
        {
          id: 'maid-claudette', role: 'maid', name: 'Penthouse Maid Claudette', roleLabel: '7F Penthouse Maid',
          x: -9.2, z: -26.0, y: 30.65, patrolR: 0.9, dressHex: '#262430', trimHex: '#f4d5e0', hairStyle: 'marie-updo',
          waypoints: [
            { x: -9.2, z: -26.0, pause: 2.8 },
            { x: -5.8, z: -26.0, pause: 2.5 },
            { x: -5.8, z: -22.4, pause: 2.5 },
            { x: -9.2, z: -22.4, pause: 2.8 },
          ],
          prompt: 'Talk to Maid Claudette (7F Penthouse)',
          msg: 'Welcome up to the 7F Imperial Penthouse! The hot springs terrace and starlight bath are ready for you.',
          duty: 'I maintain the 7F Penthouse bedrooms, diamond mirrors, and private rosewater soaking tubs.',
          gossip: 'From this sky terrace, I could spot your convertible parked outside Palazzo Napoli Pizzeria!',
          flirt: 'Up here above the clouds, everything feels a little breathless — doesn’t it, Your Highness?',
          clout: 2,
        },
        {
          id: 'maid-juliette', role: 'maid', name: 'Housekeeper Juliette', roleLabel: 'Hôtel Montieri Housekeeping',
          x: 141.6, z: 12.2, y: 0.14, patrolR: 0.85, dressHex: '#242129', trimHex: '#faf6f0', hairStyle: 'romantic-bun',
          waypoints: [
            { x: 141.6, z: 12.2, pause: 2.8 },
            { x: 145.4, z: 12.2, pause: 2.6 },
            { x: 145.4, z: 10.2, pause: 2.4 },
            { x: 139.2, z: 10.2, pause: 2.4 },
            { x: 139.2, z: 11.4, pause: 2.6 },
            { x: 139.2, z: 10.2, pause: 1.0 },
            { x: 145.4, z: 10.2, pause: 1.0 },
          ],
          prompt: 'Talk to Housekeeper Juliette (Hotel)',
          msg: 'Hey there! Fresh monogrammed towels are folded upstairs in Suite 201 and the thermal spa smells like roses.',
          duty: 'Keeping the Montieri suites, fresh floral vases, and 2F spa linens spotless for every guest.',
          gossip: 'Three couples booked our Thermal Rosewater Spa back-to-back for this weekend!',
          flirt: 'Always lovely bumping into you in the atrium — let me know if you need extra pillows upstairs!',
          clout: 1,
        },
        {
          id: 'hotel-reception-camille', role: 'staff', name: 'Receptionist Camille', roleLabel: 'Montieri Front Desk Concierge',
          x: 140.4, z: 4.35, y: 0.14, patrolR: 0.7, dressHex: '#1f1c24', trimHex: '#d4af55', hairStyle: 'regency-bun',
          waypoints: [
            { x: 139.5, z: 4.35, pause: 4.0, workPose: 'work_station', faceYaw: 0 },
            { x: 141.3, z: 4.35, pause: 4.2, workPose: 'work_station', faceYaw: 0 },
          ],
          prompt: 'Check In with Receptionist Camille',
          msg: 'Welcome to Hôtel Montieri! Would you like keycards for Crimson Suite 201, Ivory Suite 202, or our 3F Royal Penthouse?',
          duty: 'Managing hotel check-ins, restaurant bookings at Le Montieri, and concierge requests behind the crimson marble desk.',
          gossip: 'Everyone is talking about the Sunset Sky Bar up on the third floor tonight — the view over Riviera Boulevard is unreal.',
          flirt: 'We always keep our quietest penthouse key set aside just in case you feel like a spontaneous staycation.',
          clout: 2,
        },
        {
          id: 'hotel-chef-henri', role: 'chef', name: 'Hotel Chef Henri', roleLabel: 'Le Montieri Executive Chef',
          x: 149.2, z: 5.5, y: 0.14, patrolR: 0.75, dressHex: '#faf7f2', trimHex: '#912232', hairStyle: 'slick-gala',
          waypoints: [
            { x: 149.2, z: 5.5, pause: 4.4, workPose: 'cook', faceYaw: Math.PI },
            { x: 150.5, z: 5.5, pause: 3.8, workPose: 'cook', faceYaw: Math.PI },
            { x: 147.8, z: 5.5, pause: 2.8, workPose: 'serve', faceYaw: 0 },
            { x: 147.8, z: 7.6, pause: 3.0, workPose: 'work_station', faceYaw: -Math.PI * 0.5 },
            { x: 147.8, z: 5.5, pause: 1.0 },
          ],
          prompt: 'Chat with Hotel Chef Henri (Kitchen)',
          msg: 'Step right past the copper pans! I am searing herb-butter scallops and simmering lobster bisque for Le Montieri dinner service.',
          duty: 'Running the Montieri hotel kitchen brigade, prepping room service trays, and plating Le Montieri tasting menus.',
          gossip: 'Valet Damien keeps sneaking warm brioche rolls from the pass whenever a VIP sedan pulls onto the red carpet.',
          flirt: 'Pull up a stool by the kitchen pass anytime — I will plate a private tasting course with extra truffle just for you.',
          clout: 2, male: true,
        },
        {
          id: 'hotel-valet-damien', role: 'staff', name: 'Valet Damien', roleLabel: 'Montieri Forecourt Valet',
          x: 126.2, z: 10.7, y: 0.06, patrolR: 0.9, dressHex: '#1b202e', trimHex: '#d9b04e', hairStyle: 'wavy-curtain-shag',
          waypoints: [
            { x: 126.2, z: 10.7, pause: 3.8, workPose: 'work_station', faceYaw: -Math.PI * 0.5 },
            { x: 129.6, z: 10.7, pause: 2.8, workPose: 'converse', faceYaw: 0 },
            { x: 129.6, z: 8.6, pause: 2.8, workPose: 'converse', faceYaw: Math.PI },
            { x: 126.2, z: 8.6, pause: 3.4, workPose: 'work_station', faceYaw: -Math.PI * 0.5 },
          ],
          prompt: 'Talk to Valet Damien (Courtyard)',
          msg: 'Morning! We have our Midnight Executive Sedan and Champagne Convertible parked right here in the cobblestone courtyard if you fancy a drive!',
          duty: 'Greeting cars at the Montieri archway gate, handing out valet tickets, and lugging trunks up to 2F & 3F.',
          gossip: 'Your chauffeur Lucien and I swap coffee outside before the morning rush — nicest driver on the whole boulevard!',
          flirt: 'Keys to the champagne convertible are right in my pocket whenever you feel like taking the top down.',
          clout: 1, male: true,
        },
        {
          id: 'hotel-spa-ines', role: 'staff', hotelFloor: 2, name: 'Spa Therapist Inès', roleLabel: '2F Montieri Thermal Spa',
          x: 148.1, z: 10.7, y: 4.54, patrolR: 0.7, dressHex: '#f5efe6', trimHex: '#b8844c', hairStyle: 'romantic-bun',
          waypoints: [
            { x: 148.1, z: 10.7, pause: 3.4, workPose: 'work_station', faceYaw: Math.PI * 0.5 },
            { x: 148.1, z: 12.4, pause: 4.2, workPose: 'serve', faceYaw: Math.PI * 0.5 },
            { x: 148.1, z: 14.4, pause: 3.2, workPose: 'work_station', faceYaw: Math.PI * 0.5 },
          ],
          prompt: 'Speak with Spa Therapist Inès (2F Spa)',
          msg: 'Welcome up to the Thermal Rosewater Spa! The whirlpool jets are warm, candles are lit, and fresh plush robes are ready.',
          duty: 'Preparing essential oils, refilling candlelit rose baths, and pampering guests in the 2F spa lounge.',
          gossip: 'Half of the hospital nurses come straight here after long ER shifts for an hour in the jacuzzi.',
          flirt: 'Stay as long as you like — nobody rushes wellness on the second floor.',
          clout: 2,
        },
        {
          id: 'hotel-guest-julien', role: 'citizen', hotelFloor: 2, name: 'Guest Julien (Suite 201)', roleLabel: 'Hôtel Montieri Weekend Guest',
          x: 138.6, z: 13.0, y: 4.54, patrolR: 0.8, dressHex: '#4f3a42', trimHex: '#e6c373', hairStyle: 'slick-gala',
          waypoints: [
            { x: 138.6, z: 13.0, pause: 3.6, workPose: 'converse', faceYaw: 0 },
            { x: 141.0, z: 13.0, pause: 3.8, workPose: 'read', faceYaw: Math.PI },
            { x: 141.0, z: 14.0, pause: 3.0, workPose: 'converse', faceYaw: -Math.PI * 0.5 },
            { x: 138.6, z: 13.6, pause: 2.8 },
          ],
          prompt: 'Chat with Guest Julien (Suite 201)',
          msg: 'Hi! Checking in for a long weekend — honestly the tufted crimson bed and marble espresso station in Suite 201 beat my own apartment.',
          duty: 'In town visiting friends on Willow Creek Lane and taking meetings down at Le Montieri.',
          gossip: 'Heard the bakery across town added an upstairs piano salon — I am grabbing pistachio croissants there tomorrow!',
          flirt: 'Funny running into someone so stylish in the Suite 201 corridor — heading up to the Sky Bar later?',
          clout: 1, male: true, isCitizen: true,
        },
        {
          id: 'hotel-barman-hugo', role: 'staff', hotelFloor: 3, name: 'Sky Barman Hugo', roleLabel: '3F Montieri Rooftop Mixologist',
          x: 147.8, z: 11.4, y: 8.94, patrolR: 0.75, dressHex: '#1b1d24', trimHex: '#e6c373', hairStyle: 'wavy-curtain-shag',
          waypoints: [
            { x: 147.8, z: 11.4, pause: 4.2, workPose: 'serve', faceYaw: Math.PI * 0.5 },
            { x: 147.8, z: 13.0, pause: 3.4, workPose: 'work_station', faceYaw: Math.PI * 0.5 },
            { x: 147.2, z: 14.0, pause: 3.2, workPose: 'serve', faceYaw: 0 },
            { x: 147.8, z: 12.2, pause: 3.0 },
          ],
          prompt: 'Order at the 3F Sky Bar with Hugo',
          msg: 'Welcome up to the 3F Sky Terrace! Can I pour you chilled peach bellinis, espresso martinis, or sparkling rose lemonade?',
          duty: 'Mixing rooftop cocktails, chilling vintage champagne, and keeping the terrace lights glowing at sunset.',
          gossip: 'From up here on the third floor, you can watch cars cruising both avenues all the way to the park!',
          flirt: 'You have an open tab at my bar anytime — name the drink and watch the sunset.',
          clout: 2, male: true,
        },
        {
          id: 'hotel-vip-claire', role: 'friend', hotelFloor: 3, name: 'VIP Guest Claire (Penthouse)', roleLabel: '3F Penthouse Socialite Friend',
          x: 138.4, z: 10.6, y: 8.94, patrolR: 0.85, dressHex: '#7d2638', trimHex: '#f5dfb2', hairStyle: 'royal-waves',
          waypoints: [
            { x: 138.4, z: 10.6, pause: 3.8, workPose: 'converse', faceYaw: -Math.PI * 0.5 },
            { x: 138.4, z: 8.6, pause: 3.6, workPose: 'read', faceYaw: Math.PI },
            { x: 136.4, z: 12.4, pause: 3.4, workPose: 'converse', faceYaw: 0 },
          ],
          prompt: 'Hang Out with VIP Guest Claire (3F Penthouse)',
          msg: 'OMG look at the fresco dome ceiling up here in Penthouse 301! Grab a drink with me on the Sky Bar terrace in a minute!',
          duty: 'Throwing small rooftop soirées, browsing Galerie Royale couture, and carpooling down the boulevard.',
          gossip: 'Everyone at the hotel lobby was whispering about that custom champagne tourer parked in the valet courtyard!',
          flirt: 'You look straight out of a Paris editorial tonight — come sit by the terrace with me!',
          clout: 2,
        },
        {
          id: 'chef-auguste', role: 'chef', name: 'Royal Chef Auguste', roleLabel: 'Palace Master Chef',
          x: -16.2, z: -35.8, y: 0.65, patrolR: 0.7, dressHex: '#faf7f2', trimHex: '#d4af55', hairStyle: 'slick-gala',
          waypoints: [
            { x: -16.2, z: -35.8, pause: 4.2, workPose: 'cook', faceYaw: Math.PI },
            { x: -13.6, z: -35.6, pause: 2.8, workPose: 'work_station', faceYaw: Math.PI * 0.5 },
            { x: -13.6, z: -31.2, pause: 2.6, workPose: 'serve', faceYaw: 0 },
            { x: -16.5, z: -30.6, pause: 3.0, workPose: 'cook', faceYaw: Math.PI },
            { x: -13.6, z: -31.2, pause: 1.0 },
            { x: -13.6, z: -35.6, pause: 1.0 },
          ],
          prompt: 'Speak to Chef Auguste (1F Kitchen)',
          msg: 'Bonjour, Princess! I am whisking truffle velouté right on the stove — tell me anytime if you want a hot meal or breakfast in bed!',
          duty: 'Preparing six-course dinners in the kitchen, tasting sauces, and trading recipes with Chef Henri over at Hôtel Montieri.',
          gossip: 'The hospital nurses always sneak over for warm brioche tarts during shift change!',
          flirt: 'Hard to focus on my soufflé when you walk into the kitchen smiling like that!',
          clout: 1, male: true,
        },
        {
          id: 'chauffeur-lucien', role: 'chauffeur', name: 'Chauffeur Lucien', roleLabel: 'Personal Chauffeur & Friend',
          x: -34.2, z: -21.0, y: 0.0, patrolR: 0.9, dressHex: '#1e2738', trimHex: '#d4af55', hairStyle: 'slick-gala',
          waypoints: [
            { x: -34.2, z: -21.0, pause: 3.4, workPose: 'work_station', faceYaw: Math.PI * 0.5 },
            { x: -34.2, z: -16.2, pause: 2.6 },
            { x: -36.8, z: -16.2, pause: 2.4 },
            { x: -36.8, z: -18.8, pause: 3.2, workPose: 'work_station', faceYaw: 0 },
            { x: -36.8, z: -16.2, pause: 0.5 },
            { x: -34.2, z: -16.2, pause: 0.5 },
          ],
          prompt: 'Chat with Chauffeur Lucien (Cars)',
          msg: 'Hey! Good to see you — coffee is hot, the engine is purring, and I am always ready whenever you want a lift or a carpool!',
          duty: 'Driving you anywhere in town, picking up your friends to carpool in back, and keeping every car spotless.',
          gossip: 'Two neighborhood cruisers have been rolling up and down the avenues all afternoon — traffic is lively today!',
          flirt: 'No rushing today — tell me where you want to go, put on your favorite song, and let me take the wheel.',
          clout: 2, male: true,
        },
        {
          id: 'gardener-bastien', role: 'staff', name: 'Gardener Bastien', roleLabel: 'Parterre Master Gardener',
          x: -24.0, z: 22.0, y: 0.0, patrolR: 1.5, dressHex: '#46613e', trimHex: '#d8c5a0', hairStyle: 'wavy-curtain-shag',
          waypoints: [
            { x: -24.0, z: 22.0, pause: 3.5, workPose: 'toddler_watch', faceYaw: -Math.PI * 0.5 },
            { x: -16.5, z: 22.0, pause: 3.0, workPose: 'work_station', faceYaw: 0 },
            { x: -16.5, z: 12.0, pause: 3.0, workPose: 'toddler_watch', faceYaw: Math.PI * 0.5 },
            { x: -24.0, z: 12.0, pause: 3.0 },
          ],
          prompt: 'Talk to Gardener Bastien',
          msg: 'The boxwood hedges and fountain roses are in full bloom, Princess — stroll anywhere across the grass!',
          duty: 'I prune the labyrinth parterres, Green Hospital Healing Garden herbs, and Botanic Glasshouse orchids.',
          gossip: 'Two lovers dropped a velvet ribbon behind the marble gazebo around dusk!',
          flirt: 'You outshine every rose in Versailles, my lady. Careful — dew might brush your hem!',
          clout: 1, male: true,
        },
        {
          id: 'stablehand-olivier', role: 'staff', name: 'Stablehand Olivier', roleLabel: 'Royal Equestrian Groom',
          x: -127.8, z: 12.0, y: 0.0, patrolR: 1.2, dressHex: '#63432c', trimHex: '#e6c373', hairStyle: 'wavy-curtain-shag',
          waypoints: [
            { x: -127.8, z: 12.0, pause: 3.6, workPose: 'pet_horse', faceYaw: -Math.PI * 0.5 },
            { x: -124.0, z: 12.0, pause: 2.8, workPose: 'work_station', faceYaw: 0 },
            { x: -124.0, z: 6.5, pause: 3.2, workPose: 'pet_horse', faceYaw: Math.PI * 0.5 },
            { x: -127.8, z: 6.5, pause: 3.0 },
          ],
          prompt: 'Talk to Stablehand Olivier (Horses)',
          msg: 'Look how lively Vesper, Celeste, Onyx, and Aurelia are trotting around the paddock today! Mount any horse anytime!',
          duty: 'I groom the four purebred horses every morning, saddle them for you, and haul fresh oats from Greenfields Farm.',
          gossip: 'Your chestnut stallion kicked up dust racing Neighbor Claire’s sedan down the avenue yesterday!',
          flirt: 'You look breathtaking in equestrian boots, Your Highness — want to gallop out toward the hills?',
          clout: 2, male: true,
        },
        {
          id: 'doctor-moreau', role: 'doctor', name: 'Chief Physician Dr. Moreau', roleLabel: 'Seoul Royal Medical Director',
          x: 84.0, z: -65.0, y: 0.12, patrolR: 1.0, dressHex: '#f4f8fc', trimHex: '#a62639', hairStyle: 'slick-gala',
          outfitId: 'equestrian-tailored', walkSpeed: 1.38,
          waypoints: [
            { x: 84.0, z: -65.0, pause: 4.2, workPose: 'work_station', faceYaw: Math.PI },
            { x: 81.2, z: -69.5, pause: 2.0, workPose: 'work_station', faceYaw: 0 },
            { x: 78.2, z: -65.8, pause: 3.4, workPose: 'work_examine', faceYaw: 0 },
            { x: 81.2, z: -76.2, pause: 2.4, workPose: 'work_station', faceYaw: Math.PI * 0.5 },
            { x: 86.8, z: -84.0, pause: 2.6, workPose: 'work_station', faceYaw: 0 },
          ],
          prompt: 'Consult Dr. Moreau (Seoul Royal)',
          msg: 'Welcome to Seoul Royal University Medical Centre! Use any Lift Bank (B3–15F) or visit our Cancer, Children, Women, Med School & Rehab buildings!',
          duty: 'I direct surgical teams, ER trauma physicians, all 19 clinical floors (B3–15F), and citizen health check-ups.',
          gossip: 'Word came in that an heiress tested the ambulance siren outside Crown University — was that you, Princess?',
          flirt: 'My stethoscope catches a faster beat every time you visit my clinic, Your Highness.',
          clout: 2, male: true, isMedicalStaff: true, hospitalFloor: 'GF',
        },
        {
          id: 'doctor-bellamy', role: 'doctor', name: 'Botanical Physician Dr. Bellamy', roleLabel: 'Healing Courtyard Physician',
          x: 84.0, z: -98.4, y: 0.08, patrolR: 1.0, dressHex: '#f2f7fa', trimHex: '#2f7a58', hairStyle: 'wavy-curtain-shag',
          outfitId: 'equestrian-tailored', walkSpeed: 1.24,
          waypoints: [
            { x: 84.0, z: -98.4, pause: 3.4, workPose: 'work_station', faceYaw: Math.PI },
            { x: 80.5, z: -102.0, pause: 3.8, workPose: 'work_examine', faceYaw: Math.PI * 0.5 },
            { x: 87.5, z: -102.0, pause: 3.2, workPose: 'work_station', faceYaw: -Math.PI * 0.5 },
            { x: 84.0, z: -95.2, pause: 2.5 },
          ],
          prompt: 'Talk to Dr. Bellamy (Healing Courtyard)',
          msg: 'Fresh air and chamomile blooms in the Seoul Royal Healing Courtyard cure exhaustion twice as fast!',
          duty: 'I lead outdoor botanical therapy at the Healing Courtyard Gazebo and consult with the Rehabilitation Hydrotherapy Pool.',
          gossip: 'Doctors from the 4F Operating Theatres love strolling through our courtyard garden between cases!',
          flirt: 'Sunlight suits you even better than candlelight, Princess.',
          clout: 2, male: true, isMedicalStaff: true,
        },
        {
          id: 'surgeon-valmont', role: 'surgeon', name: 'Chief Surgeon Dr. Valmont', roleLabel: 'Trauma Operating Theatre Chief',
          x: 68.4, z: -78.4, y: 0.12, patrolR: 0.9, dressHex: '#1e6e8c', trimHex: '#a9dfed', hairStyle: 'slick-gala',
          outfitId: 'equestrian-tailored', walkSpeed: 1.32,
          waypoints: [
            { x: 68.4, z: -78.4, pause: 8.5, workPose: 'operate_surgery', faceYaw: -Math.PI * 0.5 },
            { x: 66.5, z: -76.2, pause: 3.2, workPose: 'work_examine', faceYaw: Math.PI },
            { x: 69.8, z: -78.2, pause: 0.6 },
            { x: 73.2, z: -77.6, pause: 2.6, workPose: 'work_station', faceYaw: 0 },
            { x: 69.8, z: -78.2, pause: 0.6 },
          ],
          prompt: 'Speak to Chief Surgeon Dr. Valmont',
          msg: 'Scrubbed in and actively operating inside our GF Trauma Operating Room! Take the lifts to 4F for all 12 surgical suites & hybrid ORs.',
          duty: 'I lead cardiac and trauma operations in the Trauma OR alongside Dr. Laurent and Scrub Nurse Sophie.',
          gossip: 'Our 11F Executive VVIP Royal Suites are booked solidly by international dignitaries demanding discretion!',
          flirt: 'Even surgical precision cannot keep my hands calm when royalty walks into the OR.',
          clout: 3, male: true, isMedicalStaff: true, hospitalFloor: 'GF',
        },
        {
          id: 'surgeon-celeste', role: 'surgeon', name: 'VIP Surgeon Dr. Celeste', roleLabel: 'VIP & Cardiothoracic Surgeon',
          x: 99.2, z: -64.8, y: 0.12, patrolR: 1.0, dressHex: '#1e6e8c', trimHex: '#d4af55', hairStyle: 'regency-bun',
          outfitId: 'equestrian-tailored', walkSpeed: 1.36,
          waypoints: [
            { x: 99.2, z: -64.8, pause: 5.5, workPose: 'work_examine', faceYaw: Math.PI * 0.5 },
            { x: 95.8, z: -66.5, pause: 2.2, workPose: 'work_station', faceYaw: Math.PI * 0.5 },
            { x: 99.2, z: -69.2, pause: 4.5, workPose: 'work_examine', faceYaw: Math.PI * 0.5 },
            { x: 96.5, z: -74.8, pause: 3.0, workPose: 'work_station', faceYaw: 0 },
          ],
          prompt: 'Consult VIP Surgeon Dr. Celeste',
          msg: 'Checking vitals on our recovering patient in VIP Arrival Suite 07 — take the lifts to 11F for the full VVIP Royal Suites!',
          duty: 'I oversee post-surgical VIP recovery rounds inside Suites 06 & 07 and consult with International Admissions.',
          gossip: 'Diplomats from five kingdoms have already requested tours of our 15F Rooftop Sky Garden and Helipad!',
          flirt: 'A clean surgical gown and royal poise — nobody wears confidence quite like you, Princess.',
          clout: 3, isMedicalStaff: true, hospitalFloor: 'GF',
        },
        {
          id: 'anesth-laurent', role: 'anesthesiologist', name: 'Anesthesiologist Dr. Laurent', roleLabel: 'Senior Surgical Anesthesiologist',
          x: 64.6, z: -78.2, y: 0.12, patrolR: 0.9, dressHex: '#235a6e', trimHex: '#94d5e3', hairStyle: 'wavy-curtain-shag',
          outfitId: 'equestrian-tailored', walkSpeed: 1.30,
          waypoints: [
            { x: 64.6, z: -78.2, pause: 8.0, workPose: 'work_station', faceYaw: Math.PI * 0.5 },
            { x: 66.5, z: -80.2, pause: 5.5, workPose: 'work_operate', faceYaw: 0 },
            { x: 68.4, z: -77.6, pause: 2.4, workPose: 'work_station', faceYaw: -Math.PI * 0.5 },
          ],
          prompt: 'Talk to Anesthesiologist Dr. Laurent',
          msg: 'Anesthesia vaporizer calibrated, corrugated oxygen lines flowing, and telemetry locked at 89/54 right here in the Trauma OR.',
          duty: 'I keep our surgical patient comfortably sedated and monitor airway telemetry beside Chief Surgeon Valmont.',
          gossip: 'Dr. Valmont insists on classical strings playing softly during morning prep — calming even for me!',
          flirt: 'Not a single sedative needed when one smile from Your Highness leaves the whole ward breathless.',
          clout: 2, male: true, isMedicalStaff: true, hospitalFloor: 'GF',
        },
        {
          id: 'er-doctor-vance', role: 'er_doctor', name: 'ER Doctor Vance', roleLabel: 'Emergency Centre Attending',
          x: 66.2, z: -71.2, y: 0.12, patrolR: 1.0, dressHex: '#f4f8fc', trimHex: '#b8283c', hairStyle: 'slick-gala',
          outfitId: 'equestrian-tailored', walkSpeed: 1.44,
          waypoints: [
            { x: 66.2, z: -71.2, pause: 5.5, workPose: 'work_examine', faceYaw: -Math.PI * 0.75 },
            { x: 72.5, z: -65.6, pause: 4.5, workPose: 'work_station', faceYaw: 0 },
            { x: 68.0, z: -70.4, pause: 3.5, workPose: 'work_examine', faceYaw: Math.PI },
            { x: 64.5, z: -70.4, pause: 3.5, workPose: 'work_examine', faceYaw: Math.PI },
            { x: 71.2, z: -67.5, pause: 1.2 },
          ],
          prompt: 'Speak to ER Attending Dr. Vance',
          msg: '24-Hour Seoul Royal Emergency Centre active! Treating our trauma bays and keeping Resuscitation ER-01 ready for ambulances.',
          duty: 'I lead rapid stabilization at the ER Triage Desk and treat trauma patients inside the West Emergency Wing.',
          gossip: 'Someone sped up the Hospital Boulevard in an Obsidian Limousine waving at our ambulance crew!',
          flirt: 'Careful around high heels on marble tile, Princess — unless you are trying to land in my ER on purpose.',
          clout: 2, male: true, isMedicalStaff: true, hospitalFloor: 'GF',
        },
        {
          id: 'er-doctor-marchetti', role: 'er_doctor', name: 'ER Physician Dr. Marchetti', roleLabel: 'ER Trauma & Triage Doctor',
          x: 72.5, z: -65.8, y: 0.12, patrolR: 1.0, dressHex: '#f4f8fc', trimHex: '#b8283c', hairStyle: 'royal-waves',
          outfitId: 'equestrian-tailored', walkSpeed: 1.42,
          waypoints: [
            { x: 72.5, z: -65.8, pause: 4.5, workPose: 'work_station', faceYaw: 0 },
            { x: 67.5, z: -63.8, pause: 3.5, workPose: 'work_examine', faceYaw: -Math.PI * 0.5 },
            { x: 75.4, z: -67.5, pause: 0.6 },
            { x: 78.2, z: -66.0, pause: 3.4, workPose: 'work_examine', faceYaw: 0 },
            { x: 75.4, z: -67.5, pause: 0.6 },
          ],
          prompt: 'Consult ER Physician Dr. Marchetti',
          msg: 'Our separated Korean Emergency Centre processes triage, trauma bays, and ambulance arrivals without crowding the Main Atrium!',
          duty: 'I cover ER triage, walk-in acute evaluations, and urgent admissions from the West ER doors.',
          gossip: 'Baker Luc sprints in here once a week swearing he burned his thumb testing caramel — mostly just for Nurse Clara’s smile!',
          flirt: 'Pulse check says you are dangerously charming today, Your Highness.',
          clout: 2, isMedicalStaff: true, hospitalFloor: 'GF',
        },
        {
          id: 'nurse-amelie', role: 'nurse', name: 'Head Nurse Amélie', roleLabel: 'Main Atrium Triage Nurse',
          x: 84.0, z: -69.5, y: 0.12, patrolR: 0.85, dressHex: '#e3eff6', trimHex: '#a62639', hairStyle: 'romantic-bun',
          outfitId: 'equestrian-tailored', walkSpeed: 1.32,
          waypoints: [
            { x: 84.0, z: -69.5, pause: 4.0, workPose: 'work_station', faceYaw: 0 },
            { x: 81.2, z: -64.5, pause: 3.2, workPose: 'work_station', faceYaw: -Math.PI * 0.5 },
            { x: 70.2, z: -68.4, pause: 4.0, workPose: 'give_meds', faceYaw: Math.PI },
            { x: 67.2, z: -68.4, pause: 3.8, workPose: 'give_shot', faceYaw: Math.PI },
            { x: 86.8, z: -83.5, pause: 3.2, workPose: 'work_station', faceYaw: 0 },
            { x: 96.5, z: -86.6, pause: 3.4, workPose: 'work_station', faceYaw: Math.PI },
            { x: 86.8, z: -76.2, pause: 0.6 },
          ],
          prompt: 'Talk to Nurse Amélie (Main Atrium)',
          msg: 'Welcome to Seoul Royal University Medical Centre! Check in at Reception, pick up ginseng tonics at the Pharmacy, or take the lifts to B3–15F.',
          duty: 'I coordinate our nursing teams across the Atrium, Express Clinic, and North Concourse Pharmacy.',
          gossip: 'A mysterious Duke checked in with "heart palpitations" right after watching you at the Villa Azure Pool!',
          flirt: 'You have the healthiest glow in the entire kingdom, Princess!',
          clout: 1, isMedicalStaff: true, hospitalFloor: 'GF',
        },
        {
          id: 'nurse-clara', role: 'nurse', name: 'Ward Nurse Clara', roleLabel: 'ER & Observation Bays Nurse',
          x: 65.8, z: -67.8, y: 0.12, patrolR: 0.9, dressHex: '#eaf3fa', trimHex: '#a62639', hairStyle: 'regency-bun',
          outfitId: 'equestrian-tailored', walkSpeed: 1.30,
          waypoints: [
            { x: 65.8, z: -67.8, pause: 5.5, workPose: 'give_shot', faceYaw: -Math.PI * 0.75 },
            { x: 67.2, z: -68.4, pause: 4.2, workPose: 'give_meds', faceYaw: Math.PI },
            { x: 70.2, z: -68.4, pause: 3.8, workPose: 'work_examine', faceYaw: Math.PI },
            { x: 69.8, z: -74.5, pause: 0.6 },
            { x: 74.8, z: -77.6, pause: 4.0, workPose: 'work_station', faceYaw: Math.PI },
            { x: 69.8, z: -74.5, pause: 0.6 },
          ],
          prompt: 'Talk to Ward Nurse Clara (Observation Bays)',
          msg: 'Administering pain-relief injections and oral medications across Patient Camille’s Bay and ER Bay 01 right now!',
          duty: 'I administer bedside shots, dispense oral medication cups, and record telemetry across ER and Observation Bays 01–03.',
          gossip: 'Even Baker Luc popped by for a check-up after carrying three wedding cakes to the Château!',
          flirt: 'Rest here as long as you need, Your Highness — nurse’s orders!',
          clout: 1, isMedicalStaff: true, hospitalFloor: 'GF',
        },
        {
          id: 'nurse-nadia', role: 'nurse', name: 'VIP Wing Nurse Nadia', roleLabel: 'VIP Arrival Suites Nurse',
          x: 99.6, z: -66.8, y: 0.12, patrolR: 0.9, dressHex: '#dfeef7', trimHex: '#2f7a58', hairStyle: 'marie-updo',
          outfitId: 'equestrian-tailored', walkSpeed: 1.32,
          waypoints: [
            { x: 99.6, z: -66.8, pause: 4.2, workPose: 'work_station', faceYaw: Math.PI * 0.5 },
            { x: 99.6, z: -64.8, pause: 4.2, workPose: 'work_examine', faceYaw: Math.PI * 0.5 },
            { x: 99.6, z: -69.2, pause: 4.5, workPose: 'give_meds', faceYaw: Math.PI * 0.5 },
            { x: 94.8, z: -75.0, pause: 3.0, workPose: 'work_station', faceYaw: -Math.PI * 0.5 },
          ],
          prompt: 'Talk to VIP Wing Nurse Nadia',
          msg: 'Step inside Private Suites VIP 06 or VIP 07! VIP 07 currently hosts Duke Armand, while Suite 06 is ready for Your Highness.',
          duty: 'I care exclusively for our VIP Arrival Suites 06–07 and assist International Patient guests.',
          gossip: 'Concierge Butler Laurent keeps sending champagne truffles to VIP 07 for our recovering courtier!',
          flirt: 'Private VIP turn-down service is always open for Your Highness.',
          clout: 2, isMedicalStaff: true, hospitalFloor: 'GF',
        },
        {
          id: 'nurse-sophie', role: 'nurse', name: 'Scrub Nurse Sophie', roleLabel: 'Surgical Operating Room Nurse',
          x: 68.4, z: -76.5, y: 0.12, patrolR: 0.9, dressHex: '#c8e4ef', trimHex: '#1e6e8c', hairStyle: 'romantic-bun',
          outfitId: 'equestrian-tailored', walkSpeed: 1.34,
          waypoints: [
            { x: 68.4, z: -76.5, pause: 6.5, workPose: 'operate_surgery', faceYaw: -Math.PI * 0.75 },
            { x: 71.2, z: -78.2, pause: 0.6 },
            { x: 74.8, z: -77.6, pause: 3.0, workPose: 'work_station', faceYaw: Math.PI },
            { x: 81.2, z: -83.5, pause: 0.6 },
            { x: 96.5, z: -86.6, pause: 3.0, workPose: 'work_station', faceYaw: Math.PI },
            { x: 81.2, z: -83.5, pause: 0.6 },
            { x: 71.2, z: -78.2, pause: 0.6 },
          ],
          prompt: 'Talk to Scrub Nurse Sophie (OR)',
          msg: 'Passing sterile instruments to Dr. Valmont inside our Trauma OR and picking up surgical trays from B1 CSSD and the Pharmacy!',
          duty: 'I assist live surgeries inside the Trauma Operating Room alongside Chief Surgeon Valmont and Dr. Laurent.',
          gossip: 'I saw Head Nurse Amélie secretly writing fan mail to a mysterious royal violinist!',
          flirt: 'Scrubbed up and still charmed — only royalty could brighten a surgical theater like this.',
          clout: 1, isMedicalStaff: true, hospitalFloor: 'GF',
        },
        {
          id: 'nurse-elodie', role: 'nurse', name: 'Rehab Nurse Élodie', roleLabel: 'Healing Courtyard & Cafe Nurse',
          x: 84.0, z: -91.0, y: 0.12, patrolR: 1.0, dressHex: '#e3f1ea', trimHex: '#2f7a58', hairStyle: 'riviera-bob',
          outfitId: 'equestrian-tailored', walkSpeed: 1.28,
          waypoints: [
            { x: 84.0, z: -91.0, pause: 1.4 },
            { x: 84.0, z: -98.4, pause: 3.4, workPose: 'work_station', faceYaw: 0 },
            { x: 81.4, z: -102.0, pause: 3.2, workPose: 'work_examine', faceYaw: Math.PI * 0.5 },
            { x: 84.0, z: -91.0, pause: 0.6 },
            { x: 76.5, z: -85.6, pause: 3.2, workPose: 'work_station', faceYaw: Math.PI },
            { x: 81.2, z: -80.2, pause: 2.2 },
          ],
          prompt: 'Talk to Rehab Nurse Élodie',
          msg: 'Patients stroll straight out the North Concourse into the Healing Courtyard Gazebo and Building 8 Hydrotherapy Pool!',
          duty: 'I escort recovering patients between the Atrium Café, Healing Courtyard, and Rehabilitation Centre.',
          gossip: 'Medical students from Building 5 sneak over to the Royal Café & Bakery for yuja tea between lectures!',
          flirt: 'Step outside into the courtyard breeze with me anytime, Princess.',
          clout: 1, isMedicalStaff: true, hospitalFloor: 'GF',
        },
        // INPATIENT & WAITING HOSPITAL PATIENTS (Real Hospital Occupancy)
        {
          id: 'patient-or-table', role: 'patient', name: 'Patient Henri (In Surgery)', roleLabel: 'Trauma OR Surgical Patient',
          x: 66.5, z: -77.40, y: 1.02, patrolR: 0, dressHex: '#6ea8c9', trimHex: '#ffffff', hairStyle: 'slick-gala',
          outfitId: 'silk-robe-pajamas',
          stationaryPose: 'sleep', stationaryYaw: 0, rigOffsetY: 0.09, occupiesSpotId: 'hospital_exam',
          vacatePos: { x: 69.2, y: 0.12, z: -78.2, yaw: Math.PI * 0.5 },
          prompt: 'Check Patient Henri (OR Table)',
          msg: 'Zzz... resting peacefully under anesthesia while Chief Surgeon Valmont and Dr. Laurent operate.',
          duty: 'Undergoing a smooth cardiac valve procedure under the Skytron boom lights.',
          gossip: 'Even while sedated, the telemetry screen reads a steady 62 BPM and 99% oxygen.',
          flirt: 'Mmm... everything feels warm and safe under these bright surgical lights.',
          clout: 1, male: true, isCitizen: true, hospitalFloor: 'GF',
        },
        {
          id: 'patient-ward-1', role: 'patient', name: 'Patient Camille (Observation 01)', roleLabel: 'Recovering Observation Patient',
          x: 64.2, z: -65.40, y: 0.74, patrolR: 0, dressHex: '#dce8f2', trimHex: '#7da183', hairStyle: 'romantic-bun',
          outfitId: 'lace-nightgown',
          stationaryPose: 'sleep', stationaryYaw: 0, rigOffsetY: 0.09,
          occupiesSpotId: 'hospital_bed_1', vacatePos: { x: 64.2, y: 0.12, z: -68.4, yaw: 0 },
          prompt: 'Visit Patient Camille (Bay 01)',
          msg: 'Nurse Clara just adjusted my blankets and IV — these sage-oak Seoul Royal bays are so calm!',
          duty: 'Recovering after a minor sprain; feel free to use Bay 02 or Bay 03 right beside me.',
          gossip: 'Word around the ward is that the Crown Heiress is touring all 19 floors today!',
          flirt: 'A visit from the Princess already made my fever vanish!',
          clout: 2, isCitizen: true, hospitalFloor: 'GF',
        },
        {
          id: 'patient-er-2', role: 'patient', name: 'Patient Lucas (ER Bay 02)', roleLabel: 'Emergency Trauma Patient',
          x: 68.0, z: -72.00, y: 0.74, patrolR: 0, dressHex: '#dce8f2', trimHex: '#a61f2e', hairStyle: 'wavy-curtain-shag',
          outfitId: 'silk-robe-pajamas',
          stationaryPose: 'sleep', stationaryYaw: 0, rigOffsetY: 0.09,
          occupiesSpotId: 'hospital_bed_5', vacatePos: { x: 68.0, y: 0.12, z: -70.4, yaw: 0 },
          prompt: 'Check on Patient Lucas (ER Bay 02)',
          msg: 'Ow—thank goodness Dr. Vance brought me straight into this separated Seoul Royal Emergency Room!',
          duty: 'Resting in ER Trauma Bay 02 after twisting an ankle racing scooters down Riviera Boulevard.',
          gossip: 'I saw someone driving a sleek Royal Convertible past the Pizza Place right before I tumbled!',
          flirt: 'Seeing Your Highness check on ER patients makes me feel lucky to be here!',
          clout: 2, male: true, isCitizen: true, hospitalFloor: 'GF',
        },
        {
          id: 'patient-vip-7', role: 'patient', name: 'Duke Armand (VIP Suite 07)', roleLabel: 'VIP Arrival Suite Inpatient',
          x: 101.20, z: -69.2, y: 0.74, patrolR: 0, dressHex: '#f5efe2', trimHex: '#d4af55', hairStyle: 'slick-gala',
          outfitId: 'silk-robe-pajamas',
          stationaryPose: 'sleep', stationaryYaw: -Math.PI * 0.5, rigOffsetY: 0.09,
          occupiesSpotId: 'hospital_bed_7', vacatePos: { x: 100.2, y: 0.12, z: -69.2, yaw: -Math.PI * 0.5 },
          prompt: 'Visit Duke Armand (VIP Suite 07)',
          msg: 'Natural oak walls, twin ICU monitors, and Nurse Nadia’s chamomile tea — Seoul Royal VIP Suite 07 beats half the villas in town!',
          duty: 'Recovering comfortably in private VIP Suite 07 under Dr. Celeste’s attentive care.',
          gossip: 'VIP Suite 06 next door and the 11F VVIP Royal Suites are spotless whenever Your Highness wants a private check-in.',
          flirt: 'Your Highness visiting my private suite is the finest remedy in the kingdom.',
          clout: 3, male: true, isCitizen: true, hospitalFloor: 'GF',
        },
        {
          id: 'patient-er-wait', role: 'patient', name: 'Citizen Claire (Atrium Waiting)', roleLabel: 'Atrium Lounge Patient',
          x: 88.6, z: -71.5, y: 0.12, patrolR: 0, dressHex: '#b27c88', trimHex: '#faf2e6', hairStyle: 'riviera-bob',
          outfitId: 'riviera-resort-midi',
          stationaryPose: 'sit', stationaryYaw: 0, rigOffsetY: -0.46,
          prompt: 'Chat with Citizen Claire (Atrium Waiting)',
          msg: 'The champagne-and-marble Seoul Royal Atrium makes waiting for my 2F specialist appointment feel like a five-star lounge!',
          duty: 'Waiting comfortably by the indoor water feature before taking the glass elevator up to 2F Outpatients.',
          gossip: 'Have you tried the warm brioche and Korean yuja tea at the Atrium Café yet?',
          flirt: 'You look dazzling beneath the 5-storey skylight atrium, Princess!',
          clout: 1, isCitizen: true, hospitalFloor: 'GF',
        },
        {
          id: 'patient-er-pain', role: 'patient', name: 'Patient So-hee (GF ER Pain)', roleLabel: 'Acute Triage Pain Patient',
          x: 71.4, z: -62.5, y: 0.12, patrolR: 0, dressHex: '#b84a5b', trimHex: '#f8fafc', hairStyle: 'romantic-bun',
          outfitId: 'riviera-resort-midi',
          stationaryPose: 'pain', stationaryYaw: Math.PI,
          prompt: 'Comfort Patient So-hee (ER Pain)',
          msg: 'Ughh... sudden stomach cramps hit right on the way here — waiting for Nurse Clara’s pain-relief shot!',
          duty: 'Waiting beside ER Triage Desk for urgent pain medication.',
          gossip: 'You can send any nurse for extra sterile gloves or outpatient meds straight from Main Pharmacy!',
          flirt: 'Even in pain, seeing the Crown Princess check on ER patients means so much...',
          clout: 1, isCitizen: true, hospitalFloor: 'GF',
        },
        {
          id: 'intern-minjun', role: 'doctor', name: 'Medical Intern Min-jun (GF)', roleLabel: 'GF Emergency & Ward Intern',
          x: 71.8, z: -68.4, y: 0.12, patrolR: 0.9, dressHex: '#f8fafc', trimHex: '#0284c7', hairStyle: 'male-curl-fringe',
          outfitId: 'equestrian-tailored', walkSpeed: 1.28,
          waypoints: [
            { x: 71.8, z: -68.4, pause: 4.2, workPose: 'intern_observe', faceYaw: 0 },
            { x: 73.2, z: -65.2, pause: 4.0, workPose: 'intern_observe', faceYaw: Math.PI },
            { x: 69.8, z: -74.5, pause: 0.6 },
            { x: 69.8, z: -78.2, pause: 4.5, workPose: 'intern_observe', faceYaw: -Math.PI * 0.5 },
            { x: 74.8, z: -77.2, pause: 3.6, workPose: 'give_meds', faceYaw: Math.PI },
            { x: 69.8, z: -74.5, pause: 0.6 },
          ],
          prompt: 'Talk to Medical Intern Min-jun (GF)',
          msg: 'Clipboard ready! I shadow Dr. Vance in ER Triage, log vitals beside Trauma OR, and deliver oral medicines on rounds.',
          duty: 'First-year resident intern shadowing senior ER physicians and surgeons across Ground Floor.',
          gossip: 'Up on 4F in OR-3, Dr. Seo and Nurse Yuna are scrubbing a live hybrid cardiovascular surgery!',
          flirt: 'Still learning every chart by heart — hope I can impress Your Highness on rounds!',
          clout: 1, male: true, isMedicalStaff: true, hospitalFloor: 'GF',
        },
        {
          id: 'patient-marc', role: 'citizen', name: 'Citizen Marc (Check-Up)', roleLabel: 'Hospital Outpatient Citizen',
          x: 82.0, z: -64.4, y: 0.12, patrolR: 0.8, dressHex: '#506478', trimHex: '#f1d08a', hairStyle: 'wavy-curtain-shag',
          walkSpeed: 1.18,
          waypoints: [
            { x: 82.0, z: -64.4, pause: 3.4, faceYaw: Math.PI },
            { x: 86.2, z: -65.2, pause: 2.8, faceYaw: Math.PI },
            { x: 86.8, z: -78.0, pause: 3.0, faceYaw: -Math.PI * 0.5 },
            { x: 76.5, z: -85.6, pause: 2.8, faceYaw: Math.PI },
          ],
          prompt: 'Speak to Citizen Marc (Check-Up)',
          msg: 'Good morning, Your Highness! I came in from Elmwood Street for my free health screening at Seoul Royal University Medical Centre!',
          duty: 'Checking in at Main Reception before grabbing coffee at the Royal Café & Bakery.',
          gossip: 'Every citizen in town is amazed by the new 8-building Seoul Royal campus and rooftop helipad!',
          flirt: 'Seeing the Crown Heiress visit town patients in person lifted my spirits more than any medicine!',
          clout: 2, male: true, isCitizen: true, hospitalFloor: 'GF',
        },
        {
          id: 'patient-elise', role: 'citizen', name: 'Citizen Élise (Triage)', roleLabel: 'Hospital Citizen Visitor',
          x: 84.0, z: -83.5, y: 0.12, patrolR: 0.9, dressHex: '#9d6b7c', trimHex: '#faf2e6', hairStyle: 'riviera-bob',
          walkSpeed: 1.2,
          waypoints: [
            { x: 84.0, z: -83.5, pause: 2.8 },
            { x: 84.0, z: -91.0, pause: 0.6 },
            { x: 86.5, z: -102.0, pause: 3.2 },
            { x: 81.5, z: -102.0, pause: 3.0 },
          ],
          prompt: 'Talk to Citizen Élise (Hospital)',
          msg: 'Head Nurse Amélie just checked my heartbeat — now I am strolling out to the Healing Courtyard Garden!',
          duty: 'Collecting my annual citizen health clearance before visiting the Healing Courtyard.',
          gossip: 'Doctors in Building 8 even let recovering patients swim inside the warm Hydrotherapy Pool!',
          flirt: 'Only you could make a hospital visit look like a royal gala, Princess!',
          clout: 1, isCitizen: true, hospitalFloor: 'GF',
        },
        {
          id: 'patient-coming-henri', role: 'citizen', name: 'Citizen Olivier (Coming & Going)', roleLabel: 'Hospital Outpatient & Resident',
          x: -18.0, z: -13.5, y: 0.0, patrolR: 1.5, dressHex: '#4f6d82', trimHex: '#f1d08a', hairStyle: 'slick-gala',
          walkSpeed: 1.38,
          waypoints: [
            { x: -18.0, z: -13.5, pause: 1.4 },
            { x: 35.0, z: -13.5, pause: 0.6 },
            { x: 79.6, z: -15.0, pause: 0.6 },
            { x: 79.6, z: -56.0, pause: 0.6 },
            { x: 84.0, z: -61.0, pause: 0.5 },
            { x: 84.0, z: -65.0, pause: 3.2, workPose: 'converse', faceYaw: Math.PI },
            { x: 75.4, z: -67.5, pause: 0.4 },
            { x: 70.2, z: -67.5, pause: 0.4 },
            { x: 70.2, z: -65.40, pause: 6.5, workPose: 'sleep', yOverride: 0.74, rigOffsetY: 0.09, faceYaw: 0, lockSpotId: 'hospital_bed_3' },
            { x: 70.2, z: -67.5, pause: 0.4 },
            { x: 75.4, z: -67.5, pause: 0.4 },
            { x: 84.0, z: -61.0, pause: 0.5 },
            { x: 79.6, z: -56.0, pause: 0.6 },
            { x: 79.6, z: -15.2, pause: 1.2 },
            { x: 32.0, z: -13.5, pause: 1.2 },
            { x: -18.0, z: -13.5, pause: 3.5 },
          ],
          prompt: 'Talk to Citizen Olivier (Outpatient)',
          msg: 'I walked up the Seoul Royal Boulevard for my check-up and bed rest in Observation Bay 03 — now heading home feeling brand new!',
          duty: 'Coming and going between the suburban blocks and Seoul Royal Main Reception.',
          gossip: 'Emergency responders at the West ER Wing stabilized three neighborhood residents this morning!',
          flirt: 'Walking down the hospital boulevard feels twice as bright when the Princess waves!',
          clout: 1, male: true, isCitizen: true, hospitalFloor: 'GF',
        },
        {
          id: 'patient-coming-noemie', role: 'citizen', name: 'Resident Noémie (Outpatient)', roleLabel: 'Riviera Outpatient Visitor',
          x: 56.0, z: 2.0, y: 0.0, patrolR: 1.5, dressHex: '#8d5b76', trimHex: '#faf2e6', hairStyle: 'royal-waves',
          walkSpeed: 1.34,
          waypoints: [
            { x: 56.0, z: 2.0, pause: 1.6 },
            { x: 79.6, z: -13.5, pause: 0.6 },
            { x: 79.6, z: -56.0, pause: 0.6 },
            { x: 84.0, z: -61.0, pause: 0.5 },
            { x: 81.2, z: -76.2, pause: 0.6 },
            { x: 84.0, z: -91.0, pause: 0.5 },
            { x: 84.0, z: -98.4, pause: 4.2, workPose: 'converse', faceYaw: 0 },
            { x: 84.0, z: -91.0, pause: 0.5 },
            { x: 81.2, z: -76.2, pause: 0.6 },
            { x: 84.0, z: -61.0, pause: 0.5 },
            { x: 79.6, z: -56.0, pause: 0.6 },
            { x: 79.6, z: -15.2, pause: 0.6 },
            { x: 56.0, z: 2.0, pause: 3.2 },
          ],
          prompt: 'Talk to Resident Noémie (Hospital Visitor)',
          msg: 'I stroll up from East Avenue through Seoul Royal’s Atrium whenever I want fresh air in the Healing Courtyard!',
          duty: 'Checking in at the Atrium, relaxing in the Healing Courtyard, then walking back into town.',
          gossip: 'Everyone in town can watch patients walking in, using the lifts across 19 floors, and discharging cured!',
          flirt: 'It is comforting knowing the Crown Heiress keeps the hospital doors open to all residents!',
          clout: 1, isCitizen: true, hospitalFloor: 'GF',
        },
        {
          id: 'patient-emergency', role: 'patient', name: 'Emergency Resident Mateo', roleLabel: 'ER Ambulance Arrival Patient',
          x: 79.6, z: -13.5, y: 0.0, patrolR: 1.2, dressHex: '#c84b59', trimHex: '#ffffff', hairStyle: 'wavy-curtain-shag',
          walkSpeed: 1.32,
          waypoints: [
            { x: 79.6, z: -13.5, pause: 3.5 },
            { x: 79.6, z: -54.0, pause: 0.6 },
            { x: 67.5, z: -58.5, pause: 0.5 },
            { x: 67.5, z: -61.0, pause: 0.4 },
            { x: 65.5, z: -69.5, pause: 0.4 },
            { x: 64.5, z: -72.00, pause: 8.0, workPose: 'sleep', yOverride: 0.74, rigOffsetY: 0.09, faceYaw: 0, lockSpotId: 'hospital_bed_4' },
            { x: 65.5, z: -69.5, pause: 0.4 },
            { x: 67.5, z: -61.0, pause: 0.4 },
            { x: 67.5, z: -58.5, pause: 0.5 },
            { x: 79.6, z: -54.0, pause: 0.6 },
            { x: 79.6, z: -13.5, pause: 4.0 },
          ],
          prompt: 'Check on ER Resident Mateo',
          msg: 'The Seoul Royal ER doctors and nurses stabilized my vitals fast — thank goodness the Emergency Centre is open 24 hours!',
          duty: 'Arriving for urgent ER Bay 01 care during ambulance calls and discharging once cleared.',
          gossip: 'Watch Dr. Vance and Nurse Clara rush right to Bay 01 whenever an emergency is called!',
          flirt: 'Seeing the Princess visit the ER wing gave me an instant recovery boost!',
          clout: 2, male: true, isCitizen: true, hospitalFloor: 'GF',
        },
        // EXPANDED GF ATRIUM, PHARMACY, CAFE & CONVENIENCE STAFF + B3-15F & CAMPUS B2-B8 / 6C POPULATIONS
        {
          id: 'pharmacist-jin', role: 'doctor', name: 'Chief Pharmacist Dr. Jin', roleLabel: 'Main Atrium Pharmacist',
          x: 96.5, z: -88.2, y: 0.12, patrolR: 0.8, dressHex: '#f4f8fc', trimHex: '#2f7d58', hairStyle: 'slick-gala',
          outfitId: 'equestrian-tailored', walkSpeed: 1.18,
          waypoints: [
            { x: 95.2, z: -88.2, pause: 4.0, workPose: 'work_station', faceYaw: 0 },
            { x: 97.8, z: -88.2, pause: 4.0, workPose: 'work_station', faceYaw: 0 },
          ],
          prompt: 'Collect Prescriptions from Pharmacist Dr. Jin',
          msg: 'All prescriptions verified! Step up to the Main Pharmacy counter for royal vitamins, antibiotics, or red ginseng tonics.',
          duty: 'I dispense clinical prescriptions and coordinate cold-chain vaccines with our B1 Pharmacy Vault.',
          gossip: 'Clinicians from Building 7 send express orders here all morning long!',
          flirt: 'Healthy and radiant as ever, Your Highness.',
          clout: 2, male: true, isMedicalStaff: true, hospitalFloor: 'GF',
        },
        {
          id: 'hosp-security-park', role: 'guard', name: 'Atrium Officer Park', roleLabel: 'Hospital Gate Security',
          x: 81.2, z: -63.6, y: 0.12, patrolR: 0.8, dressHex: '#232c38', trimHex: '#d4af55', hairStyle: 'wavy-curtain-shag',
          outfitId: 'chore-jacket-widejeans', walkSpeed: 1.18,
          waypoints: [
            { x: 81.2, z: -63.6, pause: 4.5, faceYaw: 0 },
            { x: 85.4, z: -63.6, pause: 4.5, faceYaw: 0 },
          ],
          prompt: 'Greet Hospital Officer Park',
          msg: 'Main Atrium entrances clear, lifts operating smoothly across B3–15F, and ambulance lanes open.',
          duty: 'I keep the Seoul Royal Grand Atrium, helipad access, and VIP check-in wings secure round the clock.',
          gossip: 'Use the stairwell behind the East lift bank if you ever want to walk all 19 floors on foot!',
          flirt: 'At your service anytime, Princess.',
          clout: 1, male: true, hospitalFloor: 'GF',
        },
        {
          id: 'ward-clerk-mina', role: 'staff', name: 'Ward Clerk Mina', roleLabel: 'Main Atrium Admissions Clerk',
          x: 82.5, z: -68.6, y: 0.12, patrolR: 0.8, dressHex: '#2b4d63', trimHex: '#e6cf8e', hairStyle: 'sleek-tucked-bob',
          outfitId: 'equestrian-tailored', walkSpeed: 1.15,
          waypoints: [
            { x: 82.4, z: -68.6, pause: 4.2, workPose: 'work_station', faceYaw: 0 },
            { x: 85.6, z: -68.6, pause: 4.2, workPose: 'work_station', faceYaw: 0 },
          ],
          prompt: 'Check In with Ward Clerk Mina',
          msg: 'Welcome to Reception! I can queue you for 2F Outpatients, 3F MRI, or any inpatient floor up to 14F VIP Suites.',
          duty: 'I handle digital check-in, patient chart routing, and family visitor passes across Seoul Royal.',
          gossip: 'Every floor from B3 Engineering to 15F Helipad now connects via both the lifts and our main stairwell!',
          flirt: 'Your name is always top of the royal priority list, Your Highness.',
          clout: 1, isMedicalStaff: true, hospitalFloor: 'GF',
        },
        {
          id: 'cafe-barista-hana', role: 'staff', name: 'Barista Hana (Royal Café)', roleLabel: 'Atrium Café & Bakery Barista',
          x: 76.5, z: -88.6, y: 0.12, patrolR: 0.8, dressHex: '#4f3628', trimHex: '#f5d292', hairStyle: 'romantic-bun',
          outfitId: 'riviera-resort-midi', walkSpeed: 1.16,
          waypoints: [
            { x: 74.8, z: -88.6, pause: 3.8, workPose: 'serve', faceYaw: 0 },
            { x: 78.2, z: -88.6, pause: 3.8, workPose: 'serve', faceYaw: 0 },
          ],
          prompt: 'Order at Royal Café with Hana',
          msg: 'Freshly steamed Korean yuja tea, iced americanos, and warm butter brioche right beside the Atrium!',
          duty: 'I keep doctors, nurses, students, and visiting families caffeinated between rounds.',
          gossip: 'Chief Surgeon Valmont always grabs an espresso here before heading up to 4F OR-1!',
          flirt: 'I saved the flakiest pastry just for Your Highness.',
          clout: 1, hospitalFloor: 'GF',
        },
        {
          id: 'conv-clerk-minho', role: 'staff', name: 'Clerk Minho (24H Mart)', roleLabel: '24H Atrium Convenience Clerk',
          x: 90.6, z: -86.2, y: 0.12, patrolR: 0.8, dressHex: '#1f546e', trimHex: '#f5cb5c', hairStyle: 'male-curl-fringe',
          outfitId: 'chore-jacket-widejeans', walkSpeed: 1.15,
          waypoints: [
            { x: 90.6, z: -86.2, pause: 3.8, workPose: 'work_station', faceYaw: Math.PI * 0.5 },
            { x: 90.6, z: -84.2, pause: 3.5, workPose: 'work_station', faceYaw: Math.PI * 0.5 },
          ],
          prompt: 'Shop 24H Atrium Mart with Minho',
          msg: 'Banana milk, warm hoppang buns, and bento boxes stocked 24 hours a day!',
          duty: 'I run night-shift resupply for ER doctors, inpatient families, and university dorm residents.',
          gossip: 'B1 Staff Cafeteria and our 24H Mart go through banana milk faster than anywhere in town!',
          flirt: 'Open 24/7 whenever Your Highness craves a midnight snack.',
          clout: 1, male: true, hospitalFloor: 'GF',
        },
        {
          id: 'cssd-tech-yuna', role: 'nurse', name: 'CSSD Tech Yuna (B1)', roleLabel: 'B1 Sterilization & Cold-Vault Tech',
          x: 67.5, z: -68.2, y: -3.8, patrolR: 1.0, dressHex: '#2367ad', trimHex: '#d8dfe6', hairStyle: 'sleek-ponytail',
          outfitId: 'equestrian-tailored', walkSpeed: 1.24,
          waypoints: [
            { x: 67.5, z: -68.2, pause: 3.5, workPose: 'work_station', faceYaw: 0 },
            { x: 67.5, z: -75.5, pause: 0.6 },
            { x: 80.5, z: -75.5, pause: 0.6 },
            { x: 80.5, z: -84.0, pause: 3.8, workPose: 'work_station', faceYaw: 0 },
          ],
          prompt: 'Talk to CSSD Tech Yuna (B1)',
          msg: 'Autoclaves at 134°C and Central Pharmacy cold vaults locked at 4°C — every surgical pack on 4F starts sterile down here on B1!',
          duty: 'I manage sterile surgical instrument processing, automated laundry sorting, and vaccine cold storage on B1.',
          gossip: 'B1 Staff Cafeteria serves the best galbitang in the entire district!',
          flirt: 'Even down in central logistics, seeing you makes the whole shift shine, Princess.',
          clout: 1, isMedicalStaff: true, hospitalFloor: 'B1',
        },
        {
          id: 'cafeteria-chef-jun', role: 'staff', name: 'Chef Jun (B1 Dining)', roleLabel: 'B1 Hospital Staff Chef',
          x: 93.5, z: -88.0, y: -3.8, patrolR: 0.8, dressHex: '#f8f4ec', trimHex: '#2f7d58', hairStyle: 'slick-gala',
          outfitId: 'chore-jacket-widejeans', walkSpeed: 1.15,
          waypoints: [
            { x: 92.0, z: -88.0, pause: 3.8, workPose: 'cook', faceYaw: 0 },
            { x: 95.0, z: -88.0, pause: 3.8, workPose: 'serve', faceYaw: 0 },
          ],
          prompt: 'Visit B1 Staff Cafeteria Chef Jun',
          msg: 'Hot rice bowls, braised tofu, and chilled barley tea served fresh for every nurse and surgeon on shift!',
          duty: 'I run the B1 Hospital Staff Kitchen fueling doctors across all 19 levels.',
          gossip: 'Even the 14F VIP chefs borrow our secret broth stock!',
          flirt: 'Pull up a bench anytime, Your Highness — first plate is on the house.',
          clout: 1, male: true, hospitalFloor: 'B1',
        },
        {
          id: 'b2-parking-officer', role: 'guard', name: 'Security Officer Cho (B2)', roleLabel: 'B2 Parking & Server Vault Officer',
          x: 101.2, z: -67.8, y: -7.6, patrolR: 0.9, dressHex: '#2b323b', trimHex: '#7fe6ff', hairStyle: 'slick-gala',
          outfitId: 'chore-jacket-widejeans', walkSpeed: 1.22,
          waypoints: [
            { x: 101.2, z: -67.8, pause: 3.5, workPose: 'work_station', faceYaw: Math.PI },
            { x: 95.0, z: -67.8, pause: 0.6 },
            { x: 95.0, z: -75.5, pause: 0.6 },
            { x: 86.0, z: -75.5, pause: 3.4, faceYaw: -Math.PI * 0.5 },
          ],
          prompt: 'Speak to B2 Officer Cho',
          msg: 'Underground EV fast-chargers and the Data Server Vault are all green down here on B2!',
          duty: 'I patrol the B2 underground parking garage, server racks, and basement stairwell.',
          gossip: 'Notice the subterranean ramp brings ambulances and staff straight into B2 from the west road!',
          flirt: 'Not every princess ventures down to inspect the server vaults — impressive, Your Highness.',
          clout: 1, male: true, hospitalFloor: 'B2',
        },
        {
          id: 'b3-chief-engineer', role: 'staff', name: 'Chief Engineer Kang (B3)', roleLabel: 'B3 Plant & Medical Gas Chief',
          x: 84.5, z: -68.0, y: -11.4, patrolR: 0.9, dressHex: '#3c454f', trimHex: '#ffd26e', hairStyle: 'wavy-curtain-shag',
          outfitId: 'chore-jacket-widejeans', walkSpeed: 1.22,
          waypoints: [
            { x: 84.5, z: -68.0, pause: 3.6, workPose: 'work_operate', faceYaw: 0 },
            { x: 84.5, z: -75.5, pause: 0.6 },
            { x: 75.5, z: -75.5, pause: 0.6 },
            { x: 75.5, z: -68.0, pause: 3.4, workPose: 'work_station', faceYaw: Math.PI },
          ],
          prompt: 'Meet Chief Engineer Kang (B3)',
          msg: 'Backup diesel generators, HVAC chillers, fire pumps, and medical oxygen manifolds running at 100% pressure!',
          duty: 'I keep life-support power and pure medical oxygen flowing silently up all 18 floors above us.',
          gossip: 'Three levels below ground and everything gleams — we take pride in our engineering core!',
          flirt: 'You keep the kingdom running; I keep the hospital lights glowing, Princess.',
          clout: 2, male: true, hospitalFloor: 'B3',
        },
        {
          id: 'doc-2f-cardio', role: 'doctor', name: 'Cardiologist Dr. Han (2F)', roleLabel: '2F Cardiology Specialist',
          x: 66.0, z: -83.8, y: 3.92, patrolR: 0.9, dressHex: '#f4f8fc', trimHex: '#1f4f46', hairStyle: 'slick-gala',
          outfitId: 'equestrian-tailored', walkSpeed: 1.24,
          waypoints: [
            { x: 66.0, z: -83.8, pause: 4.0, workPose: 'work_examine', faceYaw: 0 },
            { x: 66.0, z: -75.5, pause: 0.6 },
            { x: 75.2, z: -75.5, pause: 0.6 },
            { x: 75.2, z: -83.8, pause: 3.6, workPose: 'work_station', faceYaw: 0 },
          ],
          prompt: 'Consult Cardiologist Dr. Han (2F)',
          msg: 'Welcome to 2F Specialist Outpatients! Every suite from Cardiology and Neurology to Dental is open for consultations.',
          duty: 'I run echocardiograms and outpatient cardiology clinics on the 2F Outpatient Floor.',
          gossip: 'Building 7 handles fast express check-ups while 2F manages our comprehensive multi-department clinics!',
          flirt: 'Resting heart rate steady, though your arrival always raises spirits on 2F!',
          clout: 2, male: true, isMedicalStaff: true, hospitalFloor: '2F',
        },
        {
          id: 'doc-2f-ent', role: 'doctor', name: 'ENT & Eye Specialist Dr. Seo (2F)', roleLabel: '2F Ophthalmology & ENT Physician',
          x: 100.8, z: -83.8, y: 3.92, patrolR: 0.8, dressHex: '#f4f8fc', trimHex: '#5a4332', hairStyle: 'marie-updo',
          outfitId: 'equestrian-tailored', walkSpeed: 1.20,
          waypoints: [
            { x: 100.8, z: -83.8, pause: 4.2, workPose: 'work_examine', faceYaw: Math.PI },
            { x: 102.6, z: -83.8, pause: 3.4, workPose: 'work_station', faceYaw: Math.PI },
          ],
          prompt: 'Visit Ophthalmologist Dr. Seo (2F)',
          msg: 'Vision charts calibrated and slit-lamp optics gleaming — 20/20 clarity guaranteed!',
          duty: 'I examine eye health, ENT diagnostics, and outpatient micro-procedures on 2F.',
          gossip: 'The new clinical eye panels across every consultation suite look sharp!',
          flirt: 'No lens on earth captures radiance quite like Your Highness.',
          clout: 2, isMedicalStaff: true, hospitalFloor: '2F',
        },
        {
          id: 'nurse-2f-phleb', role: 'nurse', name: 'Outpatient Nurse Bora (2F)', roleLabel: '2F Phlebotomy & Triage Nurse',
          x: 75.2, z: -68.2, y: 3.92, patrolR: 0.9, dressHex: '#e3f1ea', trimHex: '#1f5446', hairStyle: 'romantic-bun',
          outfitId: 'equestrian-tailored', walkSpeed: 1.24,
          waypoints: [
            { x: 75.2, z: -68.2, pause: 4.0, workPose: 'give_shot', faceYaw: 0 },
            { x: 75.2, z: -75.5, pause: 0.6 },
            { x: 85.5, z: -75.5, pause: 0.6 },
            { x: 85.5, z: -66.8, pause: 3.8, workPose: 'give_meds', faceYaw: Math.PI },
          ],
          prompt: 'Talk to Nurse Bora (2F Phlebotomy)',
          msg: 'Painless lab draws and digital vitals straight up the pneumatic chute to 3F Pathology!',
          duty: 'I draw outpatient blood panels and coordinate clinic queues at the 2F Reception Desk.',
          gossip: 'Our digital queue screen keeps waiting times under ten minutes!',
          flirt: 'Sweetest smile on the outpatient floor belongs to you, Princess.',
          clout: 1, isMedicalStaff: true, hospitalFloor: '2F',
        },
        {
          id: 'patient-2f-wait', role: 'citizen', name: 'Citizen Ji-hoon (2F Waiting)', roleLabel: '2F Outpatient Visitor',
          x: 85.5, z: -71.2, y: 3.92, patrolR: 0.8, dressHex: '#506478', trimHex: '#e6cf8e', hairStyle: 'male-curl-fringe',
          outfitId: 'parisian-trench-chic', walkSpeed: 1.15,
          waypoints: [
            { x: 85.5, z: -71.2, pause: 4.5, faceYaw: 0 },
            { x: 85.5, z: -66.8, pause: 3.2, workPose: 'converse', faceYaw: 0 },
            { x: 81.2, z: -66.8, pause: 3.0 },
          ],
          prompt: 'Chat with Citizen Ji-hoon (2F)',
          msg: 'Waiting for my Cardiology follow-up with Dr. Han — the terrazzo lounge on 2F is peaceful.',
          duty: 'Completing my annual outpatient heart & eye check-up.',
          gossip: 'Even walking up the stairs from GF only took half a minute!',
          flirt: 'Did not expect to bump into royalty at my clinic appointment!',
          clout: 1, male: true, isCitizen: true, hospitalFloor: '2F',
        },
        {
          id: 'tech-3f-mri', role: 'doctor', name: 'MRI Tech Yoon (3F)', roleLabel: '3F 3.0T MRI Radiologic Technologist',
          x: 71.5, z: -68.2, y: 7.72, patrolR: 0.9, dressHex: '#1e4259', trimHex: '#a8e8ff', hairStyle: 'wavy-curtain-shag',
          outfitId: 'equestrian-tailored', walkSpeed: 1.24,
          waypoints: [
            { x: 71.5, z: -68.2, pause: 4.2, workPose: 'work_operate', faceYaw: 0 },
            { x: 71.5, z: -75.5, pause: 0.6 },
            { x: 67.5, z: -75.5, pause: 0.6 },
            { x: 67.5, z: -69.5, pause: 3.5, workPose: 'work_station', faceYaw: 0 },
          ],
          prompt: 'Talk to MRI Tech Yoon (3F)',
          msg: '3.0 Tesla MRI bore calibrated and high-resolution neuro scans streaming straight to PACS!',
          duty: 'I operate our shielded 3.0T MRI, PET-CT, and Ultrasound diagnostics on 3F.',
          gossip: 'Notice the copper-shielded contrast injector beside the scanner!',
          flirt: 'Zero metallic pins allowed near the magnet — though your tiara gets an honorary pass.',
          clout: 2, male: true, isMedicalStaff: true, hospitalFloor: '3F',
        },
        {
          id: 'path-3f-lab', role: 'doctor', name: 'Pathologist Dr. Baek (3F)', roleLabel: '3F Clinical Lab & Pathology Chief',
          x: 81.5, z: -83.6, y: 7.72, patrolR: 0.8, dressHex: '#f4f8fc', trimHex: '#224a3e', hairStyle: 'couture-lob',
          outfitId: 'equestrian-tailored', walkSpeed: 1.20,
          waypoints: [
            { x: 81.5, z: -83.6, pause: 4.2, workPose: 'work_station', faceYaw: Math.PI },
            { x: 77.5, z: -83.6, pause: 3.8, workPose: 'work_operate', faceYaw: Math.PI },
          ],
          prompt: 'Consult Pathologist Dr. Baek (3F)',
          msg: 'Automated PCR centrifuges and biosafety hoods process clinical panels in under fifteen minutes.',
          duty: 'I direct molecular haematology, pathology slides, and our 3F Blood Bank vault.',
          gossip: 'Every vacutainer drawn on 2F arrives here in moments.',
          flirt: 'Scientific precision meets royal elegance today.',
          clout: 2, isMedicalStaff: true, hospitalFloor: '3F',
        },
        {
          id: 'surgeon-4f-neuro', role: 'surgeon', name: 'Neurosurgeon Dr. Kwon (4F)', roleLabel: '4F OR-4 Neurosurgery Chief',
          x: 86.8, z: -82.4, y: 11.52, patrolR: 0.9, dressHex: '#165b73', trimHex: '#a9dfed', hairStyle: 'slick-gala',
          outfitId: 'equestrian-tailored', walkSpeed: 1.26,
          waypoints: [
            { x: 86.8, z: -82.4, pause: 5.0, workPose: 'work_operate', faceYaw: Math.PI },
            { x: 86.8, z: -75.5, pause: 0.6 },
            { x: 77.5, z: -75.5, pause: 0.6 },
            { x: 77.5, z: -82.4, pause: 4.2, workPose: 'work_operate', faceYaw: Math.PI },
          ],
          prompt: 'Meet Neurosurgeon Dr. Kwon (4F)',
          msg: 'Five enclosed operating theatres — from Orthopaedic Spine to Hybrid Cardiac and Robotic Surgery — all active on 4F!',
          duty: 'I lead cranial microsurgery in OR-4 and consult in our OR-3 Hybrid Cardiovascular suite.',
          gossip: 'Our sterile core lift brings sterilized cassettes straight from B1.',
          flirt: 'Steady hands, calm pulse — until royalty steps onto the surgical floor.',
          clout: 3, male: true, isMedicalStaff: true, hospitalFloor: '4F',
        },
        {
          id: 'nurse-4f-pacu', role: 'nurse', name: 'PACU Nurse Ha-eun (4F)', roleLabel: '4F Post-Anesthesia Recovery Nurse',
          x: 77.8, z: -68.4, y: 11.52, patrolR: 0.8, dressHex: '#c8e4ef', trimHex: '#165b73', hairStyle: 'romantic-bun',
          outfitId: 'equestrian-tailored', walkSpeed: 1.22,
          waypoints: [
            { x: 77.8, z: -68.4, pause: 4.0, workPose: 'work_examine', faceYaw: 0 },
            { x: 81.8, z: -68.4, pause: 4.0, workPose: 'work_examine', faceYaw: 0 },
          ],
          prompt: 'Talk to PACU Nurse Ha-eun (4F)',
          msg: 'Monitoring post-op vitals in PACU Recovery — Patient Sung is waking up gently with 100% oxygen!',
          duty: 'I care for surgical patients waking from anesthesia before transfer up to 5F ICU or 6F Wards.',
          gossip: 'Every recovery bay now has full piped oxygen headwalls and overbed telemetry.',
          flirt: 'Quiet recovery corridors look brighter with Your Highness checking in.',
          clout: 2, isMedicalStaff: true, hospitalFloor: '4F',
        },
        {
          id: 'patient-4f-pacu', role: 'patient', name: 'Patient Sung (4F PACU)', roleLabel: '4F Post-Op Recovery Patient',
          x: 79.8, z: -65.40, y: 12.14, patrolR: 0, dressHex: '#dce8f2', trimHex: '#165b73', hairStyle: 'wavy-curtain-shag',
          outfitId: 'silk-robe-pajamas',
          stationaryPose: 'sleep', stationaryYaw: 0, rigOffsetY: 0.09,
          prompt: 'Check Patient Sung (4F PACU)',
          msg: 'Resting smoothly after robotic arthroscopy — Nurse Ha-eun and Dr. Kwon were wonderful.',
          duty: 'Recovering comfortably in 4F PACU Recovery Bay 02.',
          gossip: 'I barely felt a thing with Dr. Kwon’s robotic team!',
          flirt: 'Even waking up in recovery feels regal when the Princess visits.',
          clout: 1, male: true, isCitizen: true, hospitalFloor: '4F',
        },
        {
          id: 'patient-4f-or3', role: 'patient', name: 'Patient Min-su (4F OR-3 Surgery)', roleLabel: '4F Cardiovascular OR-3 Patient',
          x: 77.5, z: -84.38, y: 12.26, patrolR: 0, dressHex: '#6ea8c9', trimHex: '#ffffff', hairStyle: 'slick-gala',
          outfitId: 'silk-robe-pajamas',
          stationaryPose: 'sleep', stationaryYaw: 0, rigOffsetY: 0.09,
          occupiesSpotId: 'sr_4f_surgery', vacatePos: { x: 75.0, y: 11.52, z: -82.8, yaw: 0 },
          prompt: 'Check Patient Min-su (4F OR-3)',
          msg: 'Zzz... sleeping serenely under general anaesthesia while Cardiac Chief Dr. Seo and Scrub Nurse Yuna operate in OR-3.',
          duty: 'Undergoing live visualized minimally invasive valve surgery under OR-3 surgical lamps.',
          gossip: 'Telemetry steady at 64 BPM and 100% SpO2 while Intern Seo-yeon observes every step.',
          flirt: 'Safe under Seoul Royal’s 4F surgical team...',
          clout: 2, male: true, isCitizen: true, hospitalFloor: '4F',
        },
        {
          id: 'surgeon-4f-cardiac', role: 'surgeon', name: 'Cardiac Chief Dr. Seo (4F OR-3)', roleLabel: '4F OR-3 Lead Cardiovascular Surgeon',
          x: 76.50, z: -84.45, y: 11.52, patrolR: 0, dressHex: '#165b73', trimHex: '#a9dfed', hairStyle: 'slick-gala',
          outfitId: 'equestrian-tailored',
          stationaryPose: 'operate_surgery', stationaryYaw: Math.PI * 0.5,
          prompt: 'Observe Surgeon Dr. Seo (4F OR-3)',
          msg: 'Steady surgical field in OR-3 Hybrid Suite — suture closure in progress with Scrub Nurse Yuna and Intern Seo-yeon.',
          duty: 'Performing live cardiac micro-surgery in 4F Operating Theatre 3.',
          gossip: 'Step up beside the surgical lights anytime if you want to scrub in or shadow as an intern!',
          flirt: 'Micro-surgical precision meets royal poise here on 4F.',
          clout: 3, male: true, isMedicalStaff: true, hospitalFloor: '4F',
        },
        {
          id: 'nurse-4f-scrub', role: 'nurse', name: 'Scrub Nurse Yuna (4F OR-3)', roleLabel: '4F OR-3 Surgical Scrub Nurse',
          x: 78.40, z: -84.45, y: 11.52, patrolR: 0, dressHex: '#c8e4ef', trimHex: '#165b73', hairStyle: 'sleek-ponytail',
          outfitId: 'equestrian-tailored',
          stationaryPose: 'operate_surgery', stationaryYaw: -Math.PI * 0.5,
          prompt: 'Talk to Scrub Nurse Yuna (4F OR-3)',
          msg: 'Passing micro-forceps and sponges cleanly to Dr. Seo right inside OR-3!',
          duty: 'Assisting Chief Surgeon Dr. Seo throughout live operations in OR-3.',
          gossip: 'All instrument trays arrived sterile straight up the B1 CSSD lift.',
          flirt: 'Thank you for visiting our operating theatres, Your Highness!',
          clout: 2, isMedicalStaff: true, hospitalFloor: '4F',
        },
        {
          id: 'intern-seoyeon', role: 'doctor', name: 'Surgical Intern Seo-yeon (4F)', roleLabel: '4F OR & PACU Surgical Intern',
          x: 77.5, z: -82.4, y: 11.52, patrolR: 0.8, dressHex: '#f8fafc', trimHex: '#0284c7', hairStyle: 'riviera-bob',
          outfitId: 'equestrian-tailored', walkSpeed: 1.24,
          waypoints: [
            { x: 77.5, z: -82.4, pause: 5.5, workPose: 'intern_observe', faceYaw: Math.PI },
            { x: 86.8, z: -82.2, pause: 4.0, workPose: 'intern_observe', faceYaw: Math.PI },
            { x: 86.8, z: -75.5, pause: 0.6 },
            { x: 79.8, z: -75.5, pause: 0.6 },
            { x: 79.8, z: -68.4, pause: 4.0, workPose: 'give_meds', faceYaw: 0 },
            { x: 77.5, z: -75.5, pause: 0.6 },
          ],
          prompt: 'Talk to Surgical Intern Seo-yeon (4F)',
          msg: 'Observing every stitch of Dr. Seo’s OR-3 surgery on my tablet and checking post-op meds in PACU!',
          duty: 'Surgical rotation intern taking operative notes in OR-3 & OR-4 and assisting Nurse Ha-eun in PACU.',
          gossip: 'Dr. Kwon lets interns observe cranial navigation cases in OR-4 once our notes are spotless.',
          flirt: 'So inspiring having the Crown Princess shadow our 4F surgical floor!',
          clout: 2, isMedicalStaff: true, hospitalFloor: '4F',
        },
        {
          id: 'doc-5f-icu', role: 'doctor', name: 'Intensivist Dr. Nam (5F)', roleLabel: '5F Critical Care Chief',
          x: 71.8, z: -68.5, y: 15.32, patrolR: 0.9, dressHex: '#f4f8fc', trimHex: '#1c424c', hairStyle: 'slick-gala',
          outfitId: 'equestrian-tailored', walkSpeed: 1.24,
          waypoints: [
            { x: 71.8, z: -68.5, pause: 4.2, workPose: 'work_examine', faceYaw: -Math.PI * 0.5 },
            { x: 71.8, z: -75.5, pause: 0.6 },
            { x: 88.0, z: -75.5, pause: 0.6 },
            { x: 88.0, z: -68.5, pause: 3.8, workPose: 'work_station', faceYaw: 0 },
          ],
          prompt: 'Consult Intensivist Dr. Nam (5F)',
          msg: 'Central ICU telemetry monitors all six critical-care bays and negative-pressure isolation suites live.',
          duty: 'I direct critical-care ventilators, haemodynamics, and rapid ICU step-down protocols on 5F.',
          gossip: 'Every bay now features a dedicated mechanical ventilator beside the telemetry tower.',
          flirt: 'Calm under pressure — just like our Crown Heiress.',
          clout: 2, male: true, isMedicalStaff: true, hospitalFloor: '5F',
        },
        {
          id: 'nurse-5f-icu', role: 'nurse', name: 'ICU Nurse Chae-rin (5F)', roleLabel: '5F Critical Care Specialist Nurse',
          x: 88.0, z: -68.8, y: 15.32, patrolR: 0.9, dressHex: '#dfeef7', trimHex: '#254a3f', hairStyle: 'sleek-ponytail',
          outfitId: 'equestrian-tailored', walkSpeed: 1.24,
          waypoints: [
            { x: 88.0, z: -68.8, pause: 3.8, workPose: 'work_station', faceYaw: 0 },
            { x: 77.5, z: -68.8, pause: 3.6, workPose: 'work_examine', faceYaw: 0 },
            { x: 69.2, z: -68.8, pause: 3.8, workPose: 'work_examine', faceYaw: 0 },
          ],
          prompt: 'Talk to ICU Nurse Chae-rin (5F)',
          msg: 'One-to-one bedside ICU nursing keeps every critical patient stable around the clock.',
          duty: 'I manage IV infusions, ventilator settings, and family updates at the 5F Telemetry Hub.',
          gossip: 'Families can rest comfortably in the quiet lounge on the Northeast corner of 5F.',
          flirt: 'You bring so much warmth to our critical care ward, Princess.',
          clout: 2, isMedicalStaff: true, hospitalFloor: '5F',
        },
        {
          id: 'patient-5f-icu', role: 'patient', name: 'Patient Tae-oh (5F ICU)', roleLabel: '5F Medical ICU Inpatient',
          x: 66.8, z: -65.40, y: 15.94, patrolR: 0, dressHex: '#dce8f2', trimHex: '#1c424c', hairStyle: 'slick-gala',
          outfitId: 'silk-robe-pajamas',
          stationaryPose: 'sleep', stationaryYaw: 0, rigOffsetY: 0.09,
          prompt: 'Check Patient Tae-oh (5F ICU)',
          msg: 'Steady vitals under Dr. Nam and Nurse Chae-rin’s watchful ICU monitoring...',
          duty: 'Resting peacefully in Medical ICU Suite 01.',
          gossip: 'Already clearing toward 6F Step-Down tomorrow morning!',
          flirt: 'Thank you for visiting everyone even on the ICU floor, Your Highness.',
          clout: 1, male: true, isCitizen: true, hospitalFloor: '5F',
        },
        {
          id: 'nurse-6f-charge', role: 'nurse', name: 'Charge Nurse So-young (6F)', roleLabel: '6F General Ward Charge Nurse',
          x: 78.5, z: -68.5, y: 19.12, patrolR: 0.9, dressHex: '#eaf3fa', trimHex: '#254438', hairStyle: 'riviera-bob',
          outfitId: 'equestrian-tailored', walkSpeed: 1.22,
          waypoints: [
            { x: 78.5, z: -68.5, pause: 4.0, workPose: 'work_station', faceYaw: 0 },
            { x: 69.5, z: -68.5, pause: 4.2, workPose: 'give_shot', faceYaw: 0 },
            { x: 75.5, z: -75.5, pause: 0.6 },
            { x: 66.0, z: -84.6, pause: 4.2, workPose: 'give_meds', faceYaw: Math.PI },
          ],
          prompt: 'Talk to Charge Nurse So-young (6F)',
          msg: '6F General Inpatient Wards feature private suites, 2-bed, and 4-bed rooms — giving Room 602 oral pain meds right now!',
          duty: 'I coordinate ward nursing rounds, bedside shots, and medication delivery on 6F.',
          gossip: 'Every bed has piped oxygen headwalls and rolling overbed dining tables!',
          flirt: 'Always lovely seeing the Princess check on our ward patients.',
          clout: 2, isMedicalStaff: true, hospitalFloor: '6F',
        },
        {
          id: 'patient-6f-ward', role: 'patient', name: 'Inpatient Dae-sung (6F)', roleLabel: '6F Room 601 Inpatient',
          x: 66.5, z: -65.70, y: 19.74, patrolR: 0, dressHex: '#dce8f2', trimHex: '#2c3d35', hairStyle: 'male-curl-fringe',
          outfitId: 'silk-robe-pajamas',
          stationaryPose: 'sleep', stationaryYaw: 0, rigOffsetY: 0.09,
          occupiesSpotId: 'sr_6F_bed', vacatePos: { x: 67.85, y: 19.12, z: -65.65, yaw: 0 },
          prompt: 'Visit Inpatient Dae-sung (6F 601)',
          msg: 'The oak woodwork and sunlit terrace views from 6F make recovering so peaceful!',
          duty: 'Recovering comfortably in Private Room 601.',
          gossip: 'Feel free to rest in this bed anytime — I can step beside it for a stretch.',
          flirt: 'You visit every floor like a true people’s princess!',
          clout: 1, male: true, isCitizen: true, hospitalFloor: '6F',
        },
        {
          id: 'patient-6f-pain', role: 'patient', name: 'Patient Joon-ho (6F Bed 602 Pain)', roleLabel: '6F Post-Op Pain Patient',
          x: 64.6, z: -85.40, y: 19.74, patrolR: 0, dressHex: '#dce8f2', trimHex: '#b8283c', hairStyle: 'wavy-curtain-shag',
          outfitId: 'silk-robe-pajamas',
          stationaryPose: 'bed_pain', stationaryYaw: 0, rigOffsetY: 0.09,
          occupiesSpotId: 'sr_6F_bed_r2', vacatePos: { x: 66.8, y: 19.12, z: -84.6, yaw: 0 },
          prompt: 'Check Patient Joon-ho (6F 602)',
          msg: 'Oww... post-op ache kicking in, thank goodness Nurse So-young and Intern Ji-hoon are bringing my pain relief.',
          duty: 'Resting in 6F Two-Bed Room 602 awaiting scheduled analgesia.',
          gossip: 'Once the oral medicine and shot kick in, I can rest smoothly tonight.',
          flirt: 'Visiting Room 602 made the pain easier to bear, Princess.',
          clout: 1, male: true, isCitizen: true, hospitalFloor: '6F',
        },
        {
          id: 'intern-jihoon', role: 'doctor', name: 'Ward Intern Ji-hoon (6F)', roleLabel: '6F Internal Medicine Intern',
          x: 68.0, z: -68.2, y: 19.12, patrolR: 0.8, dressHex: '#f8fafc', trimHex: '#0284c7', hairStyle: 'slick-gala',
          outfitId: 'equestrian-tailored', walkSpeed: 1.24,
          waypoints: [
            { x: 68.0, z: -68.2, pause: 4.0, workPose: 'intern_observe', faceYaw: 0 },
            { x: 75.5, z: -75.5, pause: 0.6 },
            { x: 66.0, z: -84.6, pause: 4.2, workPose: 'intern_observe', faceYaw: Math.PI },
            { x: 86.2, z: -88.2, pause: 3.8, workPose: 'give_meds', faceYaw: Math.PI },
            { x: 78.5, z: -75.5, pause: 0.6 },
          ],
          prompt: 'Talk to Ward Intern Ji-hoon (6F)',
          msg: 'Rounding between Private Suite 601 and Room 602 with Nurse So-young to track pain scores and oral med schedules!',
          duty: '6F inpatient ward intern shadowing charge nurses and pre-rounding patient charts.',
          gossip: 'You can send any nurse to GF Supply for gloves or Pharmacy for outpatient drug bags anytime!',
          flirt: 'Clinical rounds feel effortless when Your Highness checks in on 6F.',
          clout: 1, male: true, isMedicalStaff: true, hospitalFloor: '6F',
        },
        {
          id: 'resident-7f-med', role: 'doctor', name: 'Resident Dr. Song (7F)', roleLabel: '7F Specialist Ward Resident',
          x: 88.2, z: -68.2, y: 22.92, patrolR: 0.9, dressHex: '#f4f8fc', trimHex: '#2e3d4a', hairStyle: 'male-curl-fringe',
          outfitId: 'equestrian-tailored', walkSpeed: 1.25,
          waypoints: [
            { x: 88.2, z: -68.2, pause: 4.0, workPose: 'work_station', faceYaw: 0 },
            { x: 88.2, z: -75.5, pause: 0.6 },
            { x: 77.5, z: -75.5, pause: 0.6 },
            { x: 77.5, z: -68.2, pause: 3.5, workPose: 'work_examine', faceYaw: 0 },
          ],
          prompt: 'Talk to Resident Dr. Song (7F)',
          msg: 'Cardiology, Neurology, Resp & Ortho inpatient wards are all humming smoothly on 7F!',
          duty: 'I run morning inpatient chart rounds and consult out of the 7F Doctors’ Workroom.',
          gossip: 'Those new nursing COW carts cut chart turnaround time in half!',
          flirt: 'An honor meeting Your Highness mid-rounds on the 7th floor.',
          clout: 2, male: true, isMedicalStaff: true, hospitalFloor: '7F',
        },
        {
          id: 'patient-8f-rehab', role: 'citizen', name: 'Resident Jeong-hee (8F)', roleLabel: '8F Long-Stay Rehab Patient',
          x: 84.0, z: -75.5, y: 26.72, patrolR: 0.9, dressHex: '#7d6b8a', trimHex: '#f4eee3', hairStyle: 'regal-waves',
          outfitId: 'parisian-trench-chic', walkSpeed: 1.12,
          waypoints: [
            { x: 84.0, z: -75.5, pause: 3.5, faceYaw: Math.PI },
            { x: 74.0, z: -75.5, pause: 3.5, faceYaw: 0 },
          ],
          prompt: 'Chat with Resident Jeong-hee (8F)',
          msg: 'Walking laps along our sunlit 8F corridor keeps my strength building every day!',
          duty: 'Completing inpatient neuro-rehab mobility walks on 8F.',
          gossip: 'Next week I graduate to the Building 8 heated Hydrotherapy Pool!',
          flirt: 'Walking alongside royalty made today’s rehab milestone effortless!',
          clout: 1, isCitizen: true, hospitalFloor: '8F',
        },
        {
          id: 'midwife-9f-obgyn', role: 'nurse', name: 'Head Midwife Yeon-woo (9F)', roleLabel: '9F Maternity & Nursery Chief',
          x: 81.5, z: -68.2, y: 30.52, patrolR: 0.9, dressHex: '#f7e4ec', trimHex: '#6d3e53', hairStyle: 'braided-crown',
          outfitId: 'equestrian-tailored', walkSpeed: 1.22,
          waypoints: [
            { x: 81.5, z: -68.2, pause: 4.0, workPose: 'work_examine', faceYaw: 0 },
            { x: 81.5, z: -75.5, pause: 0.6 },
            { x: 95.5, z: -75.5, pause: 0.6 },
            { x: 98.8, z: -67.5, pause: 3.8, workPose: 'work_examine', faceYaw: Math.PI * 0.5 },
          ],
          prompt: 'Talk to Head Midwife Yeon-woo (9F)',
          msg: 'Quiet newborn nursery bassinets glowing softly under blue phototherapy — 9F Maternity is full of joy!',
          duty: 'I oversee Prenatal Ultrasound, Labour & Delivery, Postpartum Suites, and our 9F Newborn Nursery.',
          gossip: 'Every postpartum room has its own radiant baby warmer right beside mum’s bed!',
          flirt: 'Every family lights up when Your Highness visits 9F Maternity.',
          clout: 2, isMedicalStaff: true, hospitalFloor: '9F',
        },
        {
          id: 'patient-9f-mother', role: 'patient', name: 'New Mum Eun-bi (9F)', roleLabel: '9F Postpartum Suite Guest',
          x: 80.5, z: -84.20, y: 31.14, patrolR: 0, dressHex: '#f5dbe5', trimHex: '#ffffff', hairStyle: 'regal-waves',
          outfitId: 'lace-nightgown',
          stationaryPose: 'sleep', stationaryYaw: 0, rigOffsetY: 0.09,
          prompt: 'Congratulate New Mum Eun-bi (9F)',
          msg: 'Sleeping peacefully beside our baby’s radiant warmer in 9F Postpartum Suite — best maternity care in the kingdom!',
          duty: 'Resting comfortably after welcoming a healthy royal-town newborn.',
          gossip: 'Midwife Yeon-woo says the Lactation Lounge next door has herbal nursing tea on tap!',
          flirt: 'Thank you for blessing our new family, Your Highness!',
          clout: 2, isCitizen: true, hospitalFloor: '9F',
        },
        {
          id: 'doc-10f-paed', role: 'doctor', name: 'Paediatrician Dr. Cha (10F)', roleLabel: '10F Children’s Hospital Chief',
          x: 67.5, z: -82.2, y: 34.32, patrolR: 0.9, dressHex: '#f4f8fc', trimHex: '#2d5c4e', hairStyle: 'half-up-ribbon',
          outfitId: 'equestrian-tailored', walkSpeed: 1.22,
          waypoints: [
            { x: 67.5, z: -82.2, pause: 3.8, workPose: 'work_examine', faceYaw: Math.PI },
            { x: 67.5, z: -75.5, pause: 0.6 },
            { x: 83.0, z: -75.5, pause: 0.6 },
            { x: 83.0, z: -82.4, pause: 3.8, workPose: 'converse', faceYaw: Math.PI },
          ],
          prompt: 'Talk to Paediatrician Dr. Cha (10F)',
          msg: 'From our pastel Playroom & Library to the Paediatric Wards, 10F is designed so kids never feel afraid!',
          duty: 'I lead child development clinics, paediatric oncology, and play therapy rounds on 10F.',
          gossip: 'Harin in the Playroom keeps asking if the Princess brought storybooks!',
          flirt: 'You have the kindest heart in town, Your Highness.',
          clout: 2, isMedicalStaff: true, hospitalFloor: '10F',
        },
        {
          id: 'patient-10f-child', role: 'citizen', name: 'Young Harin (10F Playroom)', roleLabel: '10F Paediatric Playroom Patient',
          x: 83.0, z: -82.4, y: 34.32, patrolR: 0.7, ageGroup: 'child', dressHex: '#89c2d9', trimHex: '#f5cb5c', hairStyle: 'twin-buns-curled',
          outfitId: 'cobalt-floral-sundress', walkSpeed: 1.05,
          waypoints: [
            { x: 83.0, z: -82.4, pause: 3.6, workPose: 'play_kid', faceYaw: Math.PI },
            { x: 80.5, z: -82.4, pause: 3.2, workPose: 'play_kid', faceYaw: 0 },
          ],
          prompt: 'Say Hi to Harin (10F Playroom)',
          msg: 'Look, Princess! Building block towers and picture books on the big blue carpet!',
          duty: 'Playing blocks and reading storybooks between gentle paediatric check-ups.',
          gossip: 'Building 3 downstairs has a matching playroom too!',
          flirt: 'Yay, the real Princess came to story hour!',
          clout: 2, isCitizen: true, hospitalFloor: '10F',
        },
        {
          id: 'doc-11f-onco', role: 'doctor', name: 'Oncologist Dr. Lim (11F)', roleLabel: '11F Radiation & Medical Oncology Chief',
          x: 83.5, z: -68.2, y: 38.12, patrolR: 0.9, dressHex: '#f4f8fc', trimHex: '#2f3246', hairStyle: 'slick-gala',
          outfitId: 'equestrian-tailored', walkSpeed: 1.22,
          waypoints: [
            { x: 83.5, z: -68.2, pause: 4.0, workPose: 'work_examine', faceYaw: 0 },
            { x: 83.5, z: -75.5, pause: 0.6 },
            { x: 72.8, z: -75.5, pause: 0.6 },
            { x: 72.8, z: -68.2, pause: 3.8, workPose: 'work_operate', faceYaw: 0 },
          ],
          prompt: 'Consult Oncologist Dr. Lim (11F)',
          msg: 'Precision LINAC radiation therapy, immunotherapy infusion lounge, and ultra-pure RO dialysis water all operate right here on 11F.',
          duty: 'I direct precision oncology treatment plans and palliative care consultations on 11F.',
          gossip: 'Dual PACS monitors at the LINAC console confirm sub-millimetre beam accuracy!',
          flirt: 'Your support gives our patients extraordinary hope, Your Highness.',
          clout: 2, male: true, isMedicalStaff: true, hospitalFloor: '11F',
        },
        {
          id: 'nurse-11f-chemo', role: 'nurse', name: 'Infusion Nurse Ji-won (11F)', roleLabel: '11F Chemo & Haemodialysis Nurse',
          x: 81.5, z: -82.2, y: 38.12, patrolR: 0.9, dressHex: '#dfeef7', trimHex: '#1d4c49', hairStyle: 'pixie-coiffure',
          outfitId: 'equestrian-tailored', walkSpeed: 1.22,
          waypoints: [
            { x: 81.5, z: -82.2, pause: 3.8, workPose: 'work_station', faceYaw: Math.PI },
            { x: 81.5, z: -75.5, pause: 0.6 },
            { x: 95.5, z: -75.5, pause: 0.6 },
            { x: 97.8, z: -68.5, pause: 3.8, workPose: 'work_examine', faceYaw: Math.PI * 0.5 },
          ],
          prompt: 'Talk to Infusion Nurse Ji-won (11F)',
          msg: 'Warm blankets, calm recliners, and RO-purified dialysis stations keep our 11F guests comfortable.',
          duty: 'I administer chemotherapy infusions and haemodialysis sessions on 11F.',
          gossip: 'Freshly compounded vials arrive from our sterile compounding hood across the corridor!',
          flirt: 'So grateful you care for every specialty floor equally, Princess.',
          clout: 2, isMedicalStaff: true, hospitalFloor: '11F',
        },
        {
          id: 'exec-12f-ceo', role: 'doctor', name: 'Hospital President Dr. Ahn (12F)', roleLabel: 'Seoul Royal CEO & President',
          x: 67.5, z: -82.4, y: 41.92, patrolR: 0.9, dressHex: '#2f2924', trimHex: '#e8c87e', hairStyle: 'slick-gala',
          outfitId: 'parisian-trench-chic', walkSpeed: 1.20,
          waypoints: [
            { x: 67.5, z: -82.4, pause: 4.2, workPose: 'work_station', faceYaw: Math.PI },
            { x: 67.5, z: -75.5, pause: 0.6 },
            { x: 69.0, z: -75.5, pause: 0.6 },
            { x: 69.0, z: -69.5, pause: 4.2, workPose: 'converse', faceYaw: 0 },
          ],
          prompt: 'Meet Hospital President Dr. Ahn (12F)',
          msg: 'Welcome to the 12F Executive Boardroom! Our 8-building Seoul Royal campus leads the nation in clinical excellence.',
          duty: 'I preside over hospital strategy, international partnerships, and royal patronage grants.',
          gossip: 'Step over to the long walnut conference table anytime to chair a board resolution!',
          flirt: 'This Medical Centre shines because of your royal vision, Your Highness.',
          clout: 3, male: true, isMedicalStaff: true, hospitalFloor: '12F',
        },
        {
          id: 'exec-12f-admin', role: 'staff', name: 'Director Yoo-jin (12F)', roleLabel: '12F CFO & Quality Director',
          x: 79.0, z: -82.4, y: 41.92, patrolR: 0.8, dressHex: '#382b22', trimHex: '#e8c87e', hairStyle: 'marie-updo',
          outfitId: 'equestrian-tailored', walkSpeed: 1.18,
          waypoints: [
            { x: 79.0, z: -82.4, pause: 4.0, workPose: 'work_station', faceYaw: Math.PI },
            { x: 88.0, z: -82.4, pause: 3.8, workPose: 'work_station', faceYaw: Math.PI },
          ],
          prompt: 'Speak to Director Yoo-jin (12F)',
          msg: 'Quality assurance, HR staffing, and royal research budgets are all balanced to the Crown!',
          duty: 'I coordinate Finance, Legal, HR, and Quality Improvement across all 19 levels.',
          gossip: 'Tea service is already laid out on the Boardroom credenza!',
          flirt: 'Every spreadsheet brightens when Your Highness visits 12F.',
          clout: 2, isMedicalStaff: true, hospitalFloor: '12F',
        },
        {
          id: 'res-13f-ai', role: 'doctor', name: 'MedTech Scientist Dr. Oh (13F)', roleLabel: '13F AI Robotics & Genetics Lead',
          x: 81.5, z: -82.2, y: 45.72, patrolR: 0.9, dressHex: '#f4f8fc', trimHex: '#1d4456', hairStyle: 'wavy-curtain-shag',
          outfitId: 'chore-jacket-widejeans', walkSpeed: 1.22,
          waypoints: [
            { x: 81.5, z: -82.2, pause: 4.0, workPose: 'work_operate', faceYaw: Math.PI },
            { x: 67.5, z: -82.2, pause: 4.0, workPose: 'work_operate', faceYaw: Math.PI },
          ],
          prompt: 'Talk to AI Scientist Dr. Oh (13F)',
          msg: 'Training surgical robotics algorithms and sequencing genomic markers right above the wards!',
          duty: 'I direct AI MedTech robotics and molecular genetics laboratories on 13F.',
          gossip: 'We collaborate daily with Building 6 across the East campus skybridge!',
          flirt: 'Even an AI cannot model grace as effortlessly as Your Highness.',
          clout: 2, male: true, isMedicalStaff: true, isUniversityFaculty: true, hospitalFloor: '13F',
        },
        {
          id: 'prof-13f-med', role: 'teacher', name: 'Dean Prof. Kwon (13F)', roleLabel: '13F Academic Medicine Dean',
          x: 68.5, z: -63.4, y: 45.72, patrolR: 0.9, dressHex: '#3a2d24', trimHex: '#f2d499', hairStyle: 'couture-lob',
          outfitId: 'parisian-trench-chic', walkSpeed: 1.18,
          waypoints: [
            { x: 68.5, z: -63.4, pause: 4.2, workPose: 'read', faceYaw: 0 },
            { x: 68.5, z: -75.5, pause: 0.6 },
            { x: 82.0, z: -75.5, pause: 0.6 },
            { x: 82.0, z: -68.2, pause: 3.8, workPose: 'work_station', faceYaw: Math.PI },
          ],
          prompt: 'Meet Academic Dean Kwon (13F)',
          msg: 'Tiered medical lectures, clinical trials ethics, and our walnut Medical Library train tomorrow’s finest physicians!',
          duty: 'I teach clinical medicine seminars and mentor resident researchers on 13F and in Building 5.',
          gossip: 'Medical scholars adore your keynote lectures in Building 5!',
          flirt: 'Intellectual poise suits a Crown Princess remarkably well.',
          clout: 2, isUniversityFaculty: true, hospitalFloor: '13F',
        },
        {
          id: 'nurse-14f-vip', role: 'nurse', name: 'VIP Concierge Nurse Hye-jin (14F)', roleLabel: '14F Royal Suites Nurse',
          x: 84.5, z: -68.2, y: 49.52, patrolR: 0.9, dressHex: '#faf5eb', trimHex: '#c9a760', hairStyle: 'romantic-bun',
          outfitId: 'equestrian-tailored', walkSpeed: 1.22,
          waypoints: [
            { x: 84.5, z: -68.2, pause: 4.0, workPose: 'work_station', faceYaw: 0 },
            { x: 84.5, z: -75.5, pause: 0.6 },
            { x: 72.0, z: -75.5, pause: 0.6 },
            { x: 72.0, z: -82.5, pause: 3.8, workPose: 'work_examine', faceYaw: Math.PI },
          ],
          prompt: 'Speak to VIP Nurse Hye-jin (14F)',
          msg: 'Private chef pantry, silk spa robes, and panoramic skyline suites — welcome to 14F VIP Suites!',
          duty: 'I deliver discreet five-star clinical concierge care to VIP guests across Suites 1401–1404.',
          gossip: 'Suite 1402 and Suite 1403 are freshly prepared if Your Highness wishes to rest!',
          flirt: 'Royal hospitality tailored to every detail for you, Princess.',
          clout: 2, isMedicalStaff: true, hospitalFloor: '14F',
        },
        {
          id: 'patient-14f-vip', role: 'patient', name: 'Ambassador Bae (14F Suite 1401)', roleLabel: '14F Presidential VIP Guest',
          x: 67.5, z: -65.70, y: 50.14, patrolR: 0, dressHex: '#3a2b1d', trimHex: '#eed289', hairStyle: 'slick-gala',
          outfitId: 'velvet-morning-robe',
          stationaryPose: 'sleep', stationaryYaw: 0, rigOffsetY: 0.09,
          occupiesSpotId: 'sr_14f_presidential', vacatePos: { x: 69.0, y: 49.52, z: -65.7, yaw: 0 },
          prompt: 'Visit Ambassador Bae (14F 1401)',
          msg: 'Fresh orchard fruit, espresso service, and silent executive suites — recuperating here beats any palace hotel!',
          duty: 'Enjoying private executive recovery in Presidential Suite 1401.',
          gossip: 'Head up one more flight of stairs to see the Rooftop Helipad and Sky Healing Garden!',
          flirt: 'What an honor receiving the Crown Princess in Suite 1401!',
          clout: 3, male: true, isCitizen: true, hospitalFloor: '14F',
        },
        {
          id: 'medic-15f-heli', role: 'er_doctor', name: 'Flight Paramedic Tae (15F)', roleLabel: '15F Doctor-Heli EMS Chief',
          x: 72.8, z: -65.2, y: 53.32, patrolR: 0.9, dressHex: '#a6202e', trimHex: '#ffd452', hairStyle: 'male-curl-fringe',
          outfitId: 'chore-jacket-widejeans', walkSpeed: 1.28,
          waypoints: [
            { x: 72.8, z: -65.2, pause: 4.0, workPose: 'work_operate', faceYaw: 0 },
            { x: 74.5, z: -73.8, pause: 0.6 },
            { x: 83.0, z: -73.8, pause: 0.6 },
            { x: 83.0, z: -81.0, pause: 3.4, faceYaw: Math.PI },
          ],
          prompt: 'Talk to Flight Medic Tae (15F Helipad)',
          msg: 'Doctor-Heli fueled, trauma stretcher staged, and rooftop windsock clear — rapid air rescue ready!',
          duty: 'I crew our 15F Medical Air Helipad and hand off critical flights straight down to 4F Trauma OR.',
          gossip: 'The view over the entire kingdom and Riviera Bay from 15F is unbeatable!',
          flirt: 'Fancy a scenic helicopter tour with me sometime, Your Highness?',
          clout: 2, male: true, isMedicalStaff: true, hospitalFloor: '15F',
        },
        {
          id: 'wellness-15f-yoga', role: 'staff', name: 'Wellness Guide Sun-hi (15F)', roleLabel: '15F Sky Conservatory Instructor',
          x: 100.2, z: -82.6, y: 53.32, patrolR: 0.8, dressHex: '#e3f1ea', trimHex: '#c9a760', hairStyle: 'sleek-ponytail',
          outfitId: 'riviera-resort-midi', walkSpeed: 1.15,
          waypoints: [
            { x: 100.2, z: -82.6, pause: 4.2, workPose: 'workout', faceYaw: 0 },
            { x: 98.2, z: -86.2, pause: 3.4, workPose: 'serve', faceYaw: Math.PI },
            { x: 102.2, z: -86.2, pause: 3.4, workPose: 'converse', faceYaw: Math.PI },
          ],
          prompt: 'Unwind with Sun-hi (15F Sky Spa)',
          msg: 'Warm matcha tea, yoga mats, and the rooftop lotus fountain — welcome to the summit of Seoul Royal!',
          duty: 'I guide meditation, gentle yoga, and herbal tea rituals in our 15F Sky Wellness Conservatory.',
          gossip: 'Try meditating under the North pergola of the Sky Healing Garden!',
          flirt: 'Breathing in sky-high serenity with Your Highness.',
          clout: 2, isMedicalStaff: true, hospitalFloor: '15F',
        },
        // 7 REAL-WORLD HOSPITAL HIGHLIGHTS STAFF & PATIENTS
        {
          id: 'plaster-doc-choi', role: 'doctor', name: 'Orthopaedist Dr. Choi (GF Cast)', roleLabel: 'GF Plaster Cast & Trauma Orthopaedist',
          x: 65.1, z: -85.5, y: 0.12, patrolR: 0.8, dressHex: '#f4f8fc', trimHex: '#1f4f46', hairStyle: 'slick-gala',
          outfitId: 'equestrian-tailored', walkSpeed: 1.22,
          waypoints: [
            { x: 65.1, z: -85.5, pause: 5.0, workPose: 'work_operate', faceYaw: -Math.PI * 0.5 },
            { x: 66.2, z: -87.4, pause: 3.8, workPose: 'work_station', faceYaw: Math.PI },
          ],
          prompt: 'Watch Dr. Choi Apply GF Plaster Cast',
          msg: 'Rolling smooth fiberglass casts and padded splints right inside the GF Plaster Room!',
          duty: 'I set fractures, fit orthopaedic splints, and sign minor trauma clearances on GF.',
          gossip: 'Step beside the couch anytime to wrap a cast yourself during your shift!',
          flirt: 'Gentle hands and steady precision whenever Your Highness stops by.',
          clout: 2, male: true, isMedicalStaff: true, hospitalFloor: 'GF',
        },
        {
          id: 'patient-gf-cast', role: 'patient', name: 'Patient Min-ah (GF Plaster Cast)', roleLabel: 'GF Orthopaedic Cast Patient',
          x: 64.0, z: -85.5, y: 0.68, patrolR: 0, dressHex: '#c8dce8', trimHex: '#ffffff', hairStyle: 'sleek-tucked-bob',
          outfitId: 'riviera-resort-midi',
          stationaryPose: 'sleep', stationaryYaw: 0, rigOffsetY: 0.09,
          occupiesSpotId: 'sr_gf_plaster', vacatePos: { x: 65.8, y: 0.12, z: -84.2, yaw: 0 },
          prompt: 'Check on Patient Min-ah (GF Cast)',
          msg: 'Just a sprained ankle from cycling the promenade — Dr. Choi’s lightweight cast feels super comfy!',
          duty: 'Resting on the GF Plaster Couch while my orthopaedic splint sets.',
          gossip: 'Head upstairs to 2F Ophthalmology & Dental too — they opened a brand new diagnostic wing!',
          flirt: 'Seeing the Crown Princess check on minor patients made my day!',
          clout: 1, isCitizen: true, hospitalFloor: 'GF',
        },
        {
          id: 'patient-3f-mri', role: 'patient', name: 'Patient Ji-woo (3F 3.0T MRI)', roleLabel: '3F Active MRI Bore Scan Patient',
          x: 66.5, z: -66.15, y: 8.54, patrolR: 0, dressHex: '#d5e4f0', trimHex: '#0284c7', hairStyle: 'wavy-curtain-shag',
          outfitId: 'silk-robe-pajamas',
          stationaryPose: 'sleep', stationaryYaw: 0, rigOffsetY: 0.08,
          prompt: 'Observe Live 3.0T MRI Scan (3F)',
          msg: 'Zzz... lying completely still inside the quiet 3.0 Tesla MRI magnet while MRI Tech Yoon runs my neuro scan!',
          duty: 'Undergoing live sliding-table 3.0T MRI imaging inside 3F Radiology.',
          gossip: 'Watch the scanner cradle gently glide in and out of the copper-shielded ring!',
          flirt: 'Even an MRI scan feels peaceful with royal care.',
          clout: 1, male: true, isCitizen: true, hospitalFloor: '3F',
        },
        {
          id: 'tech-3f-blood', role: 'nurse', name: 'Blood Bank Tech Min-ji (3F)', roleLabel: '3F Crossmatch & Cold Vault Tech',
          x: 101.0, z: -82.6, y: 7.72, patrolR: 0.9, dressHex: '#f4f8fc', trimHex: '#b91c1c', hairStyle: 'sleek-ponytail',
          outfitId: 'equestrian-tailored', walkSpeed: 1.26,
          waypoints: [
            { x: 101.0, z: -82.6, pause: 4.4, workPose: 'work_operate', faceYaw: Math.PI },
            { x: 95.5, z: -75.5, pause: 0.6 },
            { x: 84.5, z: -75.5, pause: 0.6 },
            { x: 81.5, z: -83.4, pause: 3.6, workPose: 'work_station', faceYaw: Math.PI },
            { x: 95.5, z: -75.5, pause: 0.6 },
          ],
          prompt: 'Visit 3F Blood Bank Vault with Min-ji',
          msg: 'Crossmatching Type O-Negative red cell packs at 4°C and dispatching crimson packs straight to OR-3 and ER!',
          duty: 'I safeguard the 3F Blood Bank crossmatch fridges and deliver emergency blood packs.',
          gossip: 'Dispatch me anytime from the 3F Blood Vault or Showcase to watch me rush a blood bag live!',
          flirt: 'Quickest crossmatch delivery in the kingdom for Your Highness.',
          clout: 2, isMedicalStaff: true, hospitalFloor: '3F',
        },
        {
          id: 'nurse-b1-housekeeping', role: 'staff', name: 'Sanitation Lead Ji-ho (EVS)', roleLabel: 'GF & B1 Hospital Hygiene Specialist',
          x: 80.5, z: -79.2, y: 0.12, patrolR: 0.9, dressHex: '#2f6f8e', trimHex: '#e2f2fa', hairStyle: 'male-curl-fringe',
          outfitId: 'chore-jacket-widejeans', walkSpeed: 1.20,
          waypoints: [
            { x: 80.5, z: -79.2, pause: 4.8, workPose: 'mop_sanitize', faceYaw: 0 },
            { x: 75.5, z: -75.5, pause: 4.5, workPose: 'mop_sanitize', faceYaw: Math.PI * 0.5 },
            { x: 85.0, z: -75.5, pause: 4.5, workPose: 'mop_sanitize', faceYaw: -Math.PI * 0.5 },
          ],
          prompt: 'Talk to Hygiene Lead Ji-ho (EVS)',
          msg: 'Sanitizing terrazzo corridors with hospital-grade disinfectant while B1 Automated Laundry presses crisp linens!',
          duty: 'I mop and disinfect clinical corridors and restock sterile linen carts across GF and B1.',
          gossip: 'Try picking up the mop in the GF Infection Control Hub or B1 Laundry Depot anytime!',
          flirt: 'Not a speck of dust left when the Princess inspects the corridors.',
          clout: 1, male: true, isMedicalStaff: true, hospitalFloor: 'GF',
        },
        {
          id: 'nurse-9f-nursery', role: 'nurse', name: 'Nursery Nurse Su-jin (9F NICU)', roleLabel: '9F Newborn Bassinet Specialist',
          x: 99.0, z: -67.5, y: 30.52, patrolR: 0.8, dressHex: '#fce7f3', trimHex: '#be185d', hairStyle: 'romantic-bun',
          outfitId: 'equestrian-tailored', walkSpeed: 1.15,
          waypoints: [
            { x: 99.0, z: -67.5, pause: 5.5, workPose: 'tend_baby', faceYaw: Math.PI * 0.5 },
            { x: 99.0, z: -65.0, pause: 5.0, workPose: 'tend_baby', faceYaw: Math.PI * 0.5 },
            { x: 99.0, z: -70.0, pause: 5.0, workPose: 'tend_baby', faceYaw: Math.PI * 0.5 },
          ],
          prompt: 'Watch Nurse Su-jin Cradle Newborns (9F)',
          msg: 'Softly rocking and bottle-feeding our swaddled newborns beside the warm NICU bassinets on 9F!',
          duty: 'I feed, rock, and monitor heart vitals for every newborn in our 9F Nursery.',
          gossip: 'Step up to the 9F Nursery Viewing Gallery anytime to cradle and comfort a swaddled baby!',
          flirt: 'Nothing sweeter on 9F than seeing Your Highness visit the babies.',
          clout: 2, isMedicalStaff: true, hospitalFloor: '9F',
        },
        {
          id: 'patient-15f-medevac', role: 'patient', name: 'Medevac Patient Seung-ho (15F)', roleLabel: '15F Doctor-Heli Air Rescue Patient',
          x: 70.6, z: -65.2, y: 53.32, patrolR: 0.6, dressHex: '#c84b59', trimHex: '#ffd452', hairStyle: 'slick-gala',
          outfitId: 'chore-jacket-widejeans', walkSpeed: 1.26,
          waypoints: [
            { x: 70.6, z: -65.2, pause: 6.0, workPose: 'sit', yOverride: 53.32, rigOffsetY: -0.46, faceYaw: 0 },
            { x: 72.0, z: -67.4, pause: 3.5, faceYaw: 0 },
          ],
          prompt: 'Check on Medevac Patient Seung-ho (15F)',
          msg: 'Flight Paramedic Tae airlifted me straight from the coast onto the 15F Doctor-Heli pad in minutes!',
          duty: 'Awaiting rooftop medevac triage and elevator transfer down to 4F Trauma OR.',
          gossip: 'Trigger the Live 15F Doctor-Heli Medevac anytime to watch the air-ambulance handoff!',
          flirt: 'Rescued by the Doctor-Heli and greeted by the Princess — lucky day!',
          clout: 2, male: true, isCitizen: true, hospitalFloor: '15F',
        },
        // MEDICAL CAMPUS BUILDINGS B2-B8 & CROWN UNIVERSITY NORTH DORMS (6C)
        {
          id: 'b2-oncologist', role: 'doctor', name: 'Dr. Moon (B2 Cancer Centre)', roleLabel: 'B2 Radiation Oncologist',
          x: 38.0, z: -74.5, y: 0.12, patrolR: 0.9, dressHex: '#f4f8fc', trimHex: '#234a5c', hairStyle: 'slick-gala',
          outfitId: 'equestrian-tailored', walkSpeed: 1.24,
          waypoints: [
            { x: 38.0, z: -74.5, pause: 3.8, workPose: 'work_station', faceYaw: 0 },
            { x: 38.0, z: -76.0, pause: 0.6 },
            { x: 30.0, z: -76.0, pause: 0.6 },
            { x: 30.0, z: -80.2, pause: 4.0, workPose: 'work_operate', faceYaw: Math.PI },
          ],
          prompt: 'Talk to Dr. Moon (B2 Cancer Centre)',
          msg: 'Our dedicated Building 2 Cancer Centre houses LINAC radiation, CT simulation, chemotherapy bays, and sterile oncology compounding!',
          duty: 'I direct radiation therapy and multidisciplinary tumour boards inside Building 2.',
          gossip: 'We connect directly to Main Hospital GF and 2F through the West glass skybridge!',
          flirt: 'Your royal patronage brings strength to every family here.',
          clout: 2, male: true, isMedicalStaff: true,
        },
        {
          id: 'b2-patient', role: 'citizen', name: 'Visitor Grace (B2 Lounge)', roleLabel: 'B2 Cancer Centre Guest',
          x: 39.8, z: -70.8, y: 0.12, patrolR: 0, dressHex: '#8d5b76', trimHex: '#faf2e6', hairStyle: 'couture-lob',
          outfitId: 'boho-ivory-maxi', stationaryPose: 'sit', stationaryYaw: 0, rigOffsetY: -0.46,
          prompt: 'Chat with Grace (B2 Cancer Centre)',
          msg: 'The family counselling lounge and warm tea bar in Building 2 feel so welcoming and serene.',
          duty: 'Waiting comfortably during a family outpatient oncology visit.',
          gossip: 'The pharmacists across the hall mix bespoke supportive infusions all morning.',
          flirt: 'So uplifting seeing the Princess walk through Building 2!',
          clout: 1, isCitizen: true,
        },
        {
          id: 'b3-nurse', role: 'nurse', name: 'Nurse Ye-rin (B3 Children’s)', roleLabel: 'B3 Paediatric ER & NICU Nurse',
          x: 35.8, z: -105.8, y: 0.12, patrolR: 0.9, dressHex: '#e3f1fa', trimHex: '#2e6880', hairStyle: 'half-up-ribbon',
          outfitId: 'equestrian-tailored', walkSpeed: 1.24,
          waypoints: [
            { x: 35.8, z: -105.8, pause: 3.6, workPose: 'work_station', faceYaw: 0 },
            { x: 38.0, z: -110.0, pause: 0.6 },
            { x: 30.2, z: -110.0, pause: 0.6 },
            { x: 30.2, z: -114.2, pause: 3.8, workPose: 'work_examine', faceYaw: Math.PI },
          ],
          prompt: 'Talk to Nurse Ye-rin (B3 Children’s)',
          msg: 'Dedicated Paediatric ER, NICU neonatal viewing gallery, speech therapy, and toy playroom right inside Building 3!',
          duty: 'I care for young patients across Paediatric ER and our sunlit NICU gallery.',
          gossip: 'Even the walls here are sky-blue and mint so little patients smile!',
          flirt: 'You are practically a storybook hero to the kids here, Princess!',
          clout: 2, isMedicalStaff: true,
        },
        {
          id: 'b3-child', role: 'citizen', name: 'Little Min-jun (B3 Children’s)', roleLabel: 'B3 Paediatric Visitor',
          x: 38.0, z: -108.5, y: 0.12, patrolR: 0.7, ageGroup: 'child', dressHex: '#2f7ea3', trimHex: '#f5cb5c', hairStyle: 'male-curl-fringe',
          outfitId: 'chore-jacket-widejeans', walkSpeed: 1.08,
          waypoints: [
            { x: 38.0, z: -108.5, pause: 3.2, workPose: 'play_kid', faceYaw: 0 },
            { x: 38.0, z: -111.5, pause: 3.2, workPose: 'play_kid', faceYaw: Math.PI },
          ],
          prompt: 'High-five Min-jun (B3 Play Atrium)',
          msg: 'Look how huge the round blue play carpet is in Children’s Hospital Building 3!',
          duty: 'Exploring toys and cheering up friends at the Paediatric Atrium.',
          gossip: 'Next door in Building 8 there’s a huge warm swimming pool!',
          flirt: 'Hi Princess! Want to see our toy shelf?',
          clout: 1, male: true, isCitizen: true,
        },
        {
          id: 'b4-midwife', role: 'nurse', name: 'Dr. Seo-yeon (B4 Maternity)', roleLabel: 'B4 Maternal & IVF Specialist',
          x: 38.0, z: -142.2, y: 0.12, patrolR: 0.9, dressHex: '#f7e4ec', trimHex: '#6d3e53', hairStyle: 'braided-crown',
          outfitId: 'equestrian-tailored', walkSpeed: 1.22,
          waypoints: [
            { x: 38.0, z: -142.2, pause: 3.8, workPose: 'work_station', faceYaw: 0 },
            { x: 38.0, z: -144.0, pause: 0.6 },
            { x: 30.0, z: -144.0, pause: 0.6 },
            { x: 30.0, z: -148.5, pause: 4.0, workPose: 'work_examine', faceYaw: Math.PI },
          ],
          prompt: 'Meet Dr. Seo-yeon (B4 Maternity)',
          msg: 'Prenatal ultrasound, clean IVF lab, C-Section suite, and postpartum recovery suites — Building 4 covers all maternal care!',
          duty: 'I direct prenatal ultrasound screenings and clean-lab embryology inside Building 4.',
          gossip: 'Our lactation suite features cozy pastel loungers and bottle warmers.',
          flirt: 'Always heartwarming welcoming Your Highness to Women’s Hospital!',
          clout: 2, isMedicalStaff: true,
        },
        {
          id: 'b5-med-prof', role: 'teacher', name: 'Prof. Shin (B5 Med School)', roleLabel: 'B5 Anatomy & Clinical Faculty',
          x: 124.0, z: -83.2, y: 0.12, patrolR: 1.0, dressHex: '#3c3128', trimHex: '#f5d896', hairStyle: 'slick-gala',
          outfitId: 'parisian-trench-chic', walkSpeed: 1.22,
          waypoints: [
            { x: 124.0, z: -83.2, pause: 4.5, workPose: 'read', faceYaw: 0 },
            { x: 124.0, z: -76.0, pause: 0.6 },
            { x: 136.0, z: -76.0, pause: 0.6 },
            { x: 136.0, z: -72.0, pause: 4.0, workPose: 'work_examine', faceYaw: 0 },
          ],
          prompt: 'Talk to Prof. Shin (B5 Med School)',
          msg: 'Tiered lecture halls, medical encyclopedias, clinical sim wards, and anatomy labs — Building 5 trains our future doctors!',
          duty: 'I lecture medical students and run hands-on clinical simulation exams in Building 5.',
          gossip: 'Da-hye and Hyun-woo never miss an anatomy lab session!',
          flirt: 'Our Medical College podium is always open for a royal guest lecture!',
          clout: 2, male: true, isMedicalStaff: true, isUniversityFaculty: true,
        },
        {
          id: 'b5-med-student-1', role: 'student', name: 'Med Student Da-hye (B5)', roleLabel: 'Seoul Royal Medical Scholar',
          x: 123.5, z: -79.4, y: 0.12, patrolR: 0.9, dressHex: '#2f4b6e', trimHex: '#f5d896', hairStyle: 'sleek-ponytail',
          outfitId: 'argyle-mini-bolero', walkSpeed: 1.24,
          waypoints: [
            { x: 123.5, z: -79.4, pause: 4.0, workPose: 'read', faceYaw: Math.PI },
            { x: 124.0, z: -76.0, pause: 0.6 },
            { x: 122.0, z: -71.5, pause: 3.8, workPose: 'work_examine', faceYaw: 0 },
          ],
          prompt: 'Chat with Med Student Da-hye (B5)',
          msg: 'Reviewing anatomy flashcards in the Lecture Theatre before clinical simulation practice!',
          duty: 'Studying clinical cardiology and practicing sim-ward intubation in Building 5.',
          gossip: 'Sometimes we walk down to 6C University Dorms or grab yuja tea at GF Royal Café!',
          flirt: 'You inspire all of us in the College of Medicine, Your Highness!',
          clout: 1, isUniversityStudent: true,
        },
        {
          id: 'b5-med-student-2', role: 'student', name: 'Med Student Hyun-woo (B5)', roleLabel: 'Seoul Royal Medical Scholar',
          x: 133.4, z: -82.6, y: 0.12, patrolR: 0.9, dressHex: '#2f4b6e', trimHex: '#f5d896', hairStyle: 'male-curl-fringe',
          outfitId: 'chore-jacket-widejeans', walkSpeed: 1.24,
          waypoints: [
            { x: 133.4, z: -82.6, pause: 4.2, workPose: 'read', faceYaw: Math.PI * 0.5 },
            { x: 136.2, z: -76.0, pause: 0.6 },
            { x: 137.0, z: -71.8, pause: 3.8, workPose: 'work_operate', faceYaw: 0 },
          ],
          prompt: 'Talk to Med Student Hyun-woo (B5)',
          msg: 'The Medical Library archive stacks and pathology specimen hoods make studying late effortless!',
          duty: 'Researching pathology slides and practicing clinical skills inside Building 5.',
          gossip: 'Next door in Building 6 they already have surgical AI robotics!',
          flirt: 'Hope my white coat looks half as sharp as your royal wardrobe, Princess.',
          clout: 1, male: true, isUniversityStudent: true,
        },
        {
          id: 'b6-researcher', role: 'doctor', name: 'Dr. Park (B6 Innovation)', roleLabel: 'B6 Robotics & Genomics Lead',
          x: 127.9, z: -106.0, y: 0.12, patrolR: 0.9, dressHex: '#f4f8fc', trimHex: '#1d4456', hairStyle: 'couture-lob',
          outfitId: 'equestrian-tailored', walkSpeed: 1.24,
          waypoints: [
            { x: 127.9, z: -106.0, pause: 3.8, workPose: 'work_station', faceYaw: 0 },
            { x: 130.0, z: -110.0, pause: 0.6 },
            { x: 137.8, z: -110.0, pause: 0.6 },
            { x: 137.8, z: -114.0, pause: 4.2, workPose: 'work_operate', faceYaw: Math.PI },
          ],
          prompt: 'Meet Researcher Dr. Park (B6)',
          msg: 'Genomics wet labs, cryogenic biobank tanks, supercomputer racks, and AI surgical robotics all live inside Building 6!',
          duty: 'I run robotic surgical trials and genomic wet-lab assays inside Research Building 6.',
          gossip: 'Our seminar table and dual-screen robotics bay stay busy day and night.',
          flirt: 'Royal grants fund our best breakthroughs — thank you, Your Highness!',
          clout: 2, isMedicalStaff: true,
        },
        {
          id: 'b7-specialist', role: 'doctor', name: 'Dr. Ahn (B7 Outpatients)', roleLabel: 'B7 Multi-Specialty Physician',
          x: 130.0, z: -142.2, y: 0.12, patrolR: 0.9, dressHex: '#f4f8fc', trimHex: '#2c4f44', hairStyle: 'slick-gala',
          outfitId: 'equestrian-tailored', walkSpeed: 1.24,
          waypoints: [
            { x: 130.0, z: -142.2, pause: 3.8, workPose: 'work_station', faceYaw: 0 },
            { x: 130.0, z: -144.0, pause: 0.6 },
            { x: 122.0, z: -144.0, pause: 0.6 },
            { x: 122.0, z: -148.0, pause: 4.0, workPose: 'work_examine', faceYaw: Math.PI },
          ],
          prompt: 'Consult Dr. Ahn (B7 Outpatients)',
          msg: 'Express Cardiology, Eye/ENT clinics, CT screening, blood draws, and express pharmacy — all in one ground-floor stop at Building 7!',
          duty: 'I lead rapid outpatient consultations and diagnostic screenings in Building 7.',
          gossip: 'Patients love how fast Express Pharmacy fills their scripts right beside the exit!',
          flirt: 'Check-up says your health is as dazzling as your poise, Princess.',
          clout: 2, male: true, isMedicalStaff: true,
        },
        {
          id: 'b7-patient', role: 'citizen', name: 'Visitor Su-jin (B7 Lounge)', roleLabel: 'B7 Outpatient Guest',
          x: 127.8, z: -139.2, y: 0.12, patrolR: 0, dressHex: '#63806e', trimHex: '#faf2e6', hairStyle: 'riviera-bob',
          outfitId: 'riviera-resort-midi', stationaryPose: 'sit', stationaryYaw: Math.PI * 0.5, rigOffsetY: -0.46,
          prompt: 'Chat with Su-jin (B7 Outpatients)',
          msg: 'No long queues here — Building 7 gets eye exams, blood draws, and prescriptions done smoothly!',
          duty: 'Waiting briefly on the express waiting beam bench in Building 7.',
          gossip: 'Right across the walkway is the Building 8 warm Hydrotherapy Pool!',
          flirt: 'What a treat seeing the Princess visit Building 7!',
          clout: 1, isCitizen: true,
        },
        {
          id: 'b8-physio', role: 'doctor', name: 'Coach Woo (B8 Rehab)', roleLabel: 'B8 Physiotherapy & Gait Specialist',
          x: 91.5, z: -124.0, y: 0.12, patrolR: 0.9, dressHex: '#2f7d58', trimHex: '#e6f5ed', hairStyle: 'wavy-curtain-shag',
          outfitId: 'equestrian-tailored', walkSpeed: 1.24,
          waypoints: [
            { x: 91.5, z: -124.0, pause: 4.0, workPose: 'workout', faceYaw: Math.PI },
            { x: 91.5, z: -119.5, pause: 0.6 },
            { x: 84.0, z: -119.5, pause: 0.6 },
            { x: 84.0, z: -117.5, pause: 3.6, workPose: 'work_examine', faceYaw: -Math.PI * 0.5 },
          ],
          prompt: 'Train with Coach Woo (B8 Rehab)',
          msg: 'Parallel gait bars, treadmills, therapy plinths, speech OT, and a heated 34°C Hydrotherapy Pool — welcome to Building 8!',
          duty: 'I guide physical rehabilitation, exercise cycling, and aquatic recovery inside Building 8.',
          gossip: 'Hop in the heated Hydrotherapy Pool anytime — it melts fatigue instantly!',
          flirt: 'You have an athlete’s balance and a queen’s grace, Your Highness.',
          clout: 2, male: true, isMedicalStaff: true,
        },
        {
          id: 'b8-swimmer', role: 'citizen', name: 'Patient Lina (B8 Pool)', roleLabel: 'B8 Hydrotherapy Swimmer',
          x: 75.2, z: -126.0, y: 0.22, patrolR: 0, dressHex: '#45c2d4', trimHex: '#ffffff', hairStyle: 'sleek-ponytail',
          stationaryPose: 'swim', stationaryYaw: 0, rigOffsetY: -0.18,
          prompt: 'Greet Lina in the B8 Hydrotherapy Pool',
          msg: 'This 34°C indoor mineral hydrotherapy pool inside Building 8 feels incredible on tired joints!',
          duty: 'Completing aquatic physiotherapy laps in Building 8.',
          gossip: 'Warm towels and accessible wet showers are right beside the pool deck!',
          flirt: 'Jump in anytime, Princess — the water is heaven!',
          clout: 1, isCitizen: true,
        },
        {
          id: 'uni-dorm-student', role: 'student', name: 'Honors Scholar Seojun (6C)', roleLabel: 'Crown University Dorm Resident',
          x: 106.5, z: -21.2, y: 0.12, patrolR: 0.8, dressHex: '#4c2638', trimHex: '#f5d896', hairStyle: 'male-curl-fringe',
          outfitId: 'chore-jacket-widejeans', walkSpeed: 1.18,
          waypoints: [
            { x: 106.5, z: -21.2, pause: 4.0, workPose: 'read', faceYaw: Math.PI },
            { x: 109.8, z: -23.0, pause: 3.8, workPose: 'work_station', faceYaw: Math.PI * 0.5 },
            { x: 106.5, z: -24.8, pause: 3.6, workPose: 'read', faceYaw: 0 },
          ],
          prompt: 'Visit Scholar Seojun (University Dorms)',
          msg: 'Two dorm bedrooms, two bathrooms, wardrobes, library stacks, and thesis desks — living at 6C Honors Dorms is ideal!',
          duty: 'Drafting my medical ethics thesis right here in the Crown University Dorm Commons.',
          gossip: 'Most of us stroll just across the south boulevard straight into Seoul Royal Hospital!',
          flirt: 'Study breaks are ten times better when Your Highness drops by the dorms!',
          clout: 2, male: true, isUniversityStudent: true,
        },
        {
          id: 'farmer-gerard', role: 'staff', name: 'Farmer Gérard', roleLabel: 'Greenfields Farm Owner',
          x: -120.5, z: -31.5, y: 0.0, patrolR: 1.4, dressHex: '#5e733b', trimHex: '#d9a441', hairStyle: 'slick-gala',
          waypoints: [
            { x: -120.5, z: -31.5, pause: 3.6, workPose: 'cook', faceYaw: Math.PI },
            { x: -126.0, z: -31.5, pause: 3.2, workPose: 'toddler_watch', faceYaw: -Math.PI * 0.5 },
            { x: -126.0, z: -28.0, pause: 3.0, workPose: 'work_station', faceYaw: 0 },
            { x: -141.5, z: -28.0, pause: 0.5 },
            { x: -141.5, z: -36.5, pause: 0.5 },
            { x: -144.155, z: -37.8, pause: 5.8, workPose: 'sleep', yOverride: 0.70, rigOffsetY: 0.09, faceYaw: Math.PI * 0.5, lockSpotId: 'farm_bed' },
            { x: -141.5, z: -36.5, pause: 0.5 },
            { x: -141.5, z: -28.0, pause: 0.5 },
            { x: -126.0, z: -28.0, pause: 0.5 },
          ],
          prompt: 'Talk to Farmer Gérard (Farm)',
          msg: 'Hey there! Just finished checking the strawberry rows — the cows are grazing and I catch a quick afternoon nap inside the farmhouse when work slows down.',
          duty: 'Harvesting organic berries, looking after the barn animals, and delivering fresh crates to the bakery and hotel kitchen.',
          gossip: 'Neighbors in the Stone Mansionettes swear my rooster is a better alarm clock than their phones!',
          flirt: 'Fresh country air looks great on you — grab a basket of ripe strawberries before you head back!',
          clout: 2, male: true,
        },
        {
          id: 'mansionette-sophia', role: 'citizen', name: 'Lady Sophia (Mansionettes)', roleLabel: 'Stone Mansionette Resident',
          x: -95.5, z: -14.5, y: 0.0, patrolR: 1.3, dressHex: '#5c4b75', trimHex: '#f1d08a', hairStyle: 'royal-waves',
          waypoints: [
            { x: -95.5, z: -14.5, pause: 2.8 },
            { x: -95.5, z: -18.5, pause: 0.5 },
            { x: -95.4, z: -23.9, pause: 4.0, workPose: 'cook', faceYaw: Math.PI },
            { x: -95.4, z: -21.2, pause: 0.5 },
            { x: -91.5, z: -21.2, pause: 0.5 },
            { x: -90.68, z: -19.4, pause: 4.2, workPose: 'sofa', yOverride: 0.12, rigOffsetY: -0.46, faceYaw: -Math.PI * 0.5, lockSpotId: 'mansionette_2_sofa' },
            { x: -91.6, z: -17.6, pause: 0.5 },
            { x: -95.5, z: -17.6, pause: 0.5 },
            { x: -95.5, z: -14.5, pause: 0.5 },
            { x: -86.5, z: -14.5, pause: 3.0 },
          ],
          prompt: 'Chat with Lady Sophia (Mansionettes)',
          msg: 'Come tour our four 2-Bedroom Stone Mansionettes! Each has two real bedrooms, an enclosed full bath, kitchen, and lounge!',
          duty: 'I cook dinner on the stone kitchen range, curl up on the parlor sofa, and stroll the mansionette gardens.',
          gossip: 'Half of Willow Creek is buzzing about your Royal Motorcade driving down Riviera Boulevard!',
          flirt: 'Don’t stand out in the lane too long looking so glamorous — come inside Ashford or Bellevue Mansionette!',
          clout: 2,
        },
        {
          id: 'lady-camille', role: 'friend', name: 'Lady Camille (Best Friend)', roleLabel: 'Inner-Circle Bestie',
          x: -64.5, z: 14.5, y: 0, patrolR: 1.4, dressHex: '#b85d74', trimHex: '#e6c373', hairStyle: 'royal-waves',
          waypoints: [
            { x: -64.5, z: 14.5, pause: 2.8 },
            { x: -64.5, z: 24.0, pause: 3.0 },
            { x: -69.5, z: 24.0, pause: 2.8 },
            { x: -69.5, z: 14.5, pause: 2.6 },
          ],
          prompt: 'Chat & Gossip with Best Friend Camille',
          msg: 'Bestie!! Did you see the Green Hospital Garden, the Pizza booths, and the Bakeries? Invite me into your car or dine together!',
          duty: 'Your ride-or-die court confidante — I know every secret before Crown Dispatch prints a single headline.',
          gossip: 'Spotted at midnight: Chloe saved us the red VIP booth inside Palazzo Napoli Pizzeria!',
          flirt: 'Oh stop grinning like that — you know I always hype you up before any royal scandal!',
          clout: 2,
        },
        {
          id: 'friend-chloe', role: 'friend', name: 'Bestie Lady Chloe', roleLabel: 'Childhood Best Friend',
          x: -135.2, z: 33.8, y: 0.0, patrolR: 1.1, dressHex: '#4f7a9e', trimHex: '#f8e6c8', hairStyle: 'riviera-bob',
          waypoints: [
            { x: -135.2, z: 33.8, pause: 3.0 },
            { x: -129.0, z: 33.8, pause: 2.6 },
            { x: -129.0, z: 31.2, pause: 2.6 },
            { x: -135.2, z: 31.2, pause: 2.8 },
          ],
          prompt: 'Hang Out with Bestie Chloe (Pizza & Park)',
          msg: 'Heyyy girl! Grab a hot pepperoni slice with me at Palazzo Napoli — or hop in a car and ride through town together!',
          duty: 'Always down for wood-fired pizza runs, shopping bags at Galerie Royale, and midnight swims at Villa Azure!',
          gossip: 'Marquis Julian keeps wandering past the Parterre Gardens hoping to run into you!',
          flirt: 'Seriously, your outfit today deserves its own double-page spread — let’s hit Shopping Place next!',
          clout: 2,
        },
        {
          id: 'friend-vivienne', role: 'friend', name: 'Duchess Vivienne (Friend)', roleLabel: 'Atelier & Club Confidante',
          x: 73.5, z: 34.0, y: 0.0, patrolR: 1.2, dressHex: '#7e3c6b', trimHex: '#f3d49b', hairStyle: 'marie-updo',
          waypoints: [
            { x: 73.5, z: 34.0, pause: 2.8 },
            { x: 84.0, z: 34.0, pause: 2.6 },
            { x: 84.0, z: 31.2, pause: 2.6 },
            { x: 73.5, z: 31.2, pause: 3.0 },
          ],
          prompt: 'Catch Up with Friend Vivienne',
          msg: 'Darling! Seamstress Céline just finished steaming velvet ribbons — shall we browse Galerie Royale or hit Villa Azure Pool?',
          duty: 'Front-row fashion insider, Villa Azure poolside regular, and VIP Club Couronne guest.',
          gossip: 'Someone whispered that Butler Sébastien hid vintage champagne for your next celebration!',
          flirt: 'Nobody carries cashmere and confidence quite like you, Princess!',
          clout: 2,
        },
        {
          id: 'friend-julian', role: 'friend', name: 'Marquis Julian (Friend)', roleLabel: 'Close Court Friend',
          x: 19.8, z: 5.0, y: 0.0, patrolR: 1.3, dressHex: '#2f3d58', trimHex: '#d4af55', hairStyle: 'wavy-curtain-shag',
          waypoints: [
            { x: 19.8, z: 5.0, pause: 2.8 },
            { x: 19.8, z: 20.0, pause: 3.0 },
            { x: 5.2, z: 20.0, pause: 2.8 },
            { x: 5.2, z: 5.0, pause: 2.6 },
          ],
          prompt: 'Walk & Chat with Marquis Julian',
          msg: 'Your Highness! I was hoping we might share afternoon tea at the Patisserie or take a spin down Riviera Boulevard!',
          duty: 'Escort for garden walks, shared meals, car rides, and fierce chess matches.',
          gossip: 'Head Butler Henri told me the whole court bets on which sports car you will drive next!',
          flirt: 'Tell me straight — would you escape this courtyard with me to Palazzo Napoli or Club Couronne tonight?',
          clout: 2, male: true,
        },
        {
          id: 'baker-luc', role: 'chef', name: 'Master Baker Luc', roleLabel: 'Wallflour & Maison Brioche Patissier',
          x: -84.0, z: 38.5, y: 0.12, patrolR: 0.8, dressHex: '#faf7f2', trimHex: '#91424c', hairStyle: 'slick-gala',
          waypoints: [
            { x: -84.0, z: 38.5, pause: 4.5, workPose: 'cook', faceYaw: Math.PI },
            { x: -79.2, z: 38.5, pause: 3.4, workPose: 'serve', faceYaw: 0 },
            { x: -79.2, z: 39.4, pause: 2.6, workPose: 'work_station', faceYaw: 0 },
            { x: -84.0, z: 39.4, pause: 3.0, workPose: 'cook', faceYaw: Math.PI },
          ],
          prompt: 'Chat with Master Baker Luc (Patisserie)',
          msg: 'Warm croissants, fresh baguettes, and Louis XVI macaron boxes are freshly baked in our Wallflour vitrine, Your Highness!',
          duty: 'I bake artisan sourdough, croissants, and ribboned rose macarons inside Wallflour & Maison Brioche.',
          gossip: 'Honors students from University North Hall always sprint here between debates!',
          flirt: 'Sweet as powdered rosewater, Princess — may I box a special treat just for you?',
          clout: 1, male: true,
        },
        {
          id: 'baker-maya', role: 'chef', name: 'Conservatory Baker Maya', roleLabel: 'Bumblebee Glasshouse Baker',
          x: -75.2, z: 38.8, y: 0.12, patrolR: 0.75, dressHex: '#f4ebdc', trimHex: '#d99a2b', hairStyle: 'romantic-bun',
          waypoints: [
            { x: -75.2, z: 38.8, pause: 4.2, workPose: 'cook', faceYaw: Math.PI },
            { x: -71.5, z: 38.8, pause: 3.2, workPose: 'serve', faceYaw: 0 },
            { x: -71.5, z: 42.5, pause: 3.0, workPose: 'work_station', faceYaw: -Math.PI * 0.5 },
            { x: -75.2, z: 42.5, pause: 2.8 },
          ],
          prompt: 'Talk to Baker Maya (Bumblebee Glasshouse)',
          msg: 'Step inside our sunny Bumblebee Conservatory! Wildflower Honey Cake, lemon cupcakes, and bee pollen scones are glazing right now!',
          duty: 'I frost layered wildflower honey cakes, bake lemon curd cupcakes, and tend the climbing conservatory ivy.',
          gossip: 'Even the Palace Maids order our wildflower honey jars for the Princess’s Breakfast in Bed!',
          flirt: 'Golden honey sunlight suits you wonderfully, Your Highness!',
          clout: 2,
        },
        {
          id: 'waitress-gabrielle', role: 'staff', name: 'Tea Hostess Gabrielle', roleLabel: 'Gingham Salon & 2F Loft Server',
          x: -82.6, z: 39.2, y: 0.12, patrolR: 0.9, dressHex: '#92b6da', trimHex: '#fffaf5', hairStyle: 'riviera-bob',
          waypoints: [
            { x: -82.6, z: 39.2, pause: 2.6, workPose: 'work_station', faceYaw: Math.PI },
            { x: -82.6, z: 42.6, pause: 3.2, workPose: 'serve', faceYaw: -Math.PI * 0.5 },
            { x: -84.0, z: 42.6, pause: 0.5 },
            { x: -84.0, z: 45.6, pause: 3.4, workPose: 'serve', faceYaw: Math.PI },
            { x: -82.4, z: 45.6, pause: 2.4, workPose: 'serve', faceYaw: Math.PI },
            { x: -84.0, z: 45.6, pause: 0.5 },
            { x: -84.0, z: 42.6, pause: 0.5 },
            { x: -82.6, z: 42.6, pause: 0.5 },
          ],
          prompt: 'Order Tea with Hostess Gabrielle (Bakery)',
          msg: 'Take a seat at our powder-blue gingham tables, outside at the sidewalk rose bistro, or dine with a friend upstairs!',
          duty: 'I carry silver tea trays between the gingham tables and the sidewalk rose bistro.',
          gossip: 'Duchess Vivienne and Lady Camille booked the upstairs piano tasting table for this evening!',
          flirt: 'A quiet gingham table by the arched windows is always saved for you, Princess.',
          clout: 1,
        },
        {
          id: 'pizza-chef-marco', role: 'chef', name: 'Pizzaiolo Chef Marco', roleLabel: 'Palazzo Napoli Wood-Fired Chef',
          x: -140.8, z: 36.5, y: 0.12, patrolR: 0.9, dressHex: '#faf7f2', trimHex: '#a6262e', hairStyle: 'slick-gala',
          waypoints: [
            { x: -140.8, z: 36.5, pause: 5.0, workPose: 'cook', faceYaw: Math.PI },
            { x: -136.2, z: 36.5, pause: 3.2, workPose: 'serve', faceYaw: 0 },
            { x: -136.2, z: 39.2, pause: 0.5 },
            { x: -141.6, z: 39.2, pause: 3.4, workPose: 'serve', faceYaw: -Math.PI * 0.5 },
            { x: -136.2, z: 39.2, pause: 0.5 },
            { x: -136.2, z: 36.5, pause: 0.5 },
          ],
          prompt: 'Order Pizza from Chef Marco',
          msg: 'Wood-fired truffle margherita and pepperoni slices hot out of our brick oven! Grab a booth or invite friends along!',
          duty: 'I toss fresh Neapolitan dough by the stone pizza oven and serve hot slices at the red booths.',
          gossip: 'Besties Chloe and Camille always split a spicy truffle pie here every Friday!',
          flirt: 'First slice off the stone hearth is always complimentary for royalty!',
          clout: 1, male: true,
        },
        {
          id: 'market-clerk-jules', role: 'staff', name: 'Grocer Clerk Jules', roleLabel: 'Royale Fresh Market Cashier',
          x: -115.4, z: 40.2, y: 0.12, patrolR: 0.9, dressHex: '#3f6c45', trimHex: '#f4e6d2', hairStyle: 'wavy-curtain-shag',
          waypoints: [
            { x: -115.4, z: 40.2, pause: 4.5, workPose: 'work_station', faceYaw: 0 },
            { x: -109.2, z: 40.2, pause: 3.2, workPose: 'cook', faceYaw: -Math.PI * 0.5 },
            { x: -109.2, z: 42.6, pause: 3.2, workPose: 'work_station', faceYaw: Math.PI * 0.5 },
            { x: -112.4, z: 42.6, pause: 2.2 },
            { x: -112.4, z: 40.2, pause: 0.6 },
          ],
          prompt: 'Shop with Grocer Jules (Market)',
          msg: 'Fresh peaches, truffles, and iced sodas stocked neatly in Royale Fresh Market — step right up to the register!',
          duty: 'I ring up Royal Fresh Market baskets, restock orchard berries, and pack picnic hampers.',
          gossip: 'Baker Maya gets her early-morning wildflower honey crates delivered right through my shop!',
          flirt: 'Picking the ripest Riviera strawberries just for Your Highness!',
          clout: 1, male: true,
        },
        {
          id: 'boutique-stylist-rose', role: 'staff', name: 'Boutique Director Rose', roleLabel: 'Galerie Royale 1F Fashion Advisor',
          x: 104.2, z: 41.6, y: 0.14, mallFloor: 1, patrolR: 0.9, dressHex: '#2f2136', trimHex: '#e6c373', hairStyle: 'marie-updo',
          waypoints: [
            { x: 104.2, z: 41.6, pause: 4.4, workPose: 'work_station', faceYaw: 0 },
            { x: 102.8, z: 41.6, pause: 3.0, workPose: 'serve', faceYaw: -Math.PI * 0.5 },
            { x: 103.0, z: 38.6, pause: 3.4, workPose: 'work_station', faceYaw: -Math.PI * 0.5 },
            { x: 104.8, z: 39.2, pause: 3.0, workPose: 'serve', faceYaw: Math.PI * 0.5 },
            { x: 104.2, z: 41.6, pause: 0.5 },
          ],
          prompt: 'Browse with Director Rose (1F Maison Royale)',
          msg: 'Welcome to the 4-storey Galerie Royale Mall! Silk gowns are here on 1F, Gourmet Market on 2F, Tech & Salon on 3F, and Food Court & Cinema on 4F!',
          duty: 'I style 1F Maison Royale couture displays, ring up luxury bags, and greet VIP shoppers in the Grand Atrium.',
          gossip: 'A new shipment of velvet evening bags just arrived by Valet Garage on P1!',
          flirt: 'You make every silk dress on the rack look effortless, Your Highness!',
          clout: 2,
        },
        {
          id: 'mall-security-leo', role: 'staff', name: 'Concierge Officer Léo', roleLabel: 'Mall Security & Atrium Concierge',
          x: 106.4, z: 42.0, y: 0.14, mallFloor: 1, patrolR: 1.0, dressHex: '#1e283a', trimHex: '#d7b264', hairStyle: 'slick-gala', outfitId: 'equestrian-tailored',
          walkSpeed: 1.24,
          waypoints: [
            { x: 106.4, z: 42.0, pause: 4.0, workPose: 'work_station', faceYaw: 0 },
            { x: 109.4, z: 42.0, pause: 2.8, faceYaw: Math.PI },
            { x: 110.4, z: 38.6, pause: 2.8, workPose: 'converse', faceYaw: -Math.PI * 0.5 },
            { x: 108.6, z: 36.2, pause: 3.0, faceYaw: Math.PI },
            { x: 107.0, z: 38.6, pause: 2.0 },
          ],
          prompt: 'Speak with Concierge Léo (1F Atrium)',
          msg: 'The Panoramic Glass Elevator and Criss-Cross Escalators right behind the atrium fountain take you straight up to 2F Market, 3F Tech, and 4F Cinema!',
          duty: 'I oversee Galerie Royale atrium security, the Royal ATM, and VIP directions across all four storeys.',
          gossip: 'Somebody tossed a solid gold Crown into the atrium fountain wishing for an A+ at Crown University!',
          flirt: 'VIP elevator escort anytime you wish, Princess!',
          clout: 1, male: true,
        },
        {
          id: 'mall-jeweler-elodie', role: 'staff', name: 'Jeweler Élodie', roleLabel: 'Lumière Jewelry & Cosmetics Curator',
          x: 114.1, z: 37.6, y: 0.14, mallFloor: 1, patrolR: 0.9, dressHex: '#1e4245', trimHex: '#f5d98a', hairStyle: 'romantic-bun',
          walkSpeed: 1.12,
          waypoints: [
            { x: 114.1, z: 37.6, pause: 4.0, workPose: 'serve', faceYaw: Math.PI },
            { x: 112.4, z: 39.2, pause: 3.2, workPose: 'work_station', faceYaw: Math.PI * 0.5 },
            { x: 114.4, z: 41.6, pause: 3.6, workPose: 'serve', faceYaw: -Math.PI * 0.5 },
          ],
          prompt: 'Browse Gems with Jeweler Élodie (1F East)',
          msg: 'Sapphire tiaras, Swiss watches, and rose oud perfumes are curated right here in 1F East!',
          duty: 'I polish diamond vitrines at Lumière Fine Jewelry and assist guests at Aura Fragrance Bar.',
          gossip: 'A Duke reserved our diamond Riviera choker before the Porte-Cochère doors even opened!',
          flirt: 'Nothing sparkles quite like you next to the sapphire showcase.',
          clout: 2,
        },
        {
          id: 'mall-valet-theo', role: 'staff', name: 'Valet Attendant Théo', roleLabel: 'P1 Covered Garage & EV Valet',
          x: 98.4, z: 39.0, y: 0.14, mallFloor: 1, patrolR: 0.9, dressHex: '#4f1e2c', trimHex: '#e6c373', hairStyle: 'wavy-curtain-shag', outfitId: 'equestrian-tailored',
          walkSpeed: 1.2,
          waypoints: [
            { x: 98.4, z: 39.0, pause: 4.2, workPose: 'work_station', faceYaw: -Math.PI * 0.5 },
            { x: 99.8, z: 39.0, pause: 2.8, faceYaw: Math.PI * 0.5 },
            { x: 96.8, z: 39.0, pause: 3.0, faceYaw: -Math.PI * 0.5 },
          ],
          prompt: 'Chat with Valet Théo (Garage)',
          msg: 'Covered valet bays and EV fast chargers are open on P1 — feel free to take our ruby Spider Convertible for a coastal spin!',
          duty: 'I park royal convertibles, manage EV wall chargers, and keep the West Street garage entrance clear.',
          gossip: 'Half the guests come through the valet garage just to admire the ruby convertible!',
          flirt: 'Keys to the Spider Convertible are yours whenever you say the word.',
          clout: 1, male: true,
        },
        {
          id: 'mall-grocer-claire', role: 'staff', name: 'Market Manager Claire', roleLabel: '2F Le Marché Supermarket & Pharmacy',
          x: 103.4, z: 41.6, y: 3.94, mallFloor: 2, patrolR: 1.0, dressHex: '#25523b', trimHex: '#f6ebd5', hairStyle: 'riviera-bob',
          walkSpeed: 1.15,
          waypoints: [
            { x: 103.4, z: 41.6, pause: 4.0, workPose: 'work_station', faceYaw: 0 },
            { x: 100.6, z: 41.6, pause: 2.0 },
            { x: 100.6, z: 38.6, pause: 3.4, workPose: 'serve', faceYaw: Math.PI * 0.5 },
            { x: 98.4, z: 38.6, pause: 3.2, workPose: 'work_station', faceYaw: -Math.PI * 0.5 },
            { x: 100.6, z: 41.6, pause: 0.6 },
          ],
          prompt: 'Shop 2F Market with Manager Claire',
          msg: 'Organic orchard fruit, chilled beverages, and botanical pharmacy elixirs are freshly stocked here on 2F!',
          duty: 'I run Le Marché Gourmet Supermarket, pharmacy checkouts, and cold-pressed juice coolers on 2F.',
          gossip: 'The 2F Macaron & Peony Kiosk on the atrium bridge sells out before sunset every weekend!',
          flirt: 'Saving the sweetest Riviera mangoes behind the counter for you.',
          clout: 1,
        },
        {
          id: 'mall-bookseller-anne', role: 'staff', name: 'Barista Bookseller Anne', roleLabel: '2F Librairie Bookstore & Café',
          x: 113.6, z: 41.6, y: 3.94, mallFloor: 2, patrolR: 1.0, dressHex: '#5c3c28', trimHex: '#f4dfae', hairStyle: 'french-braid',
          walkSpeed: 1.1,
          waypoints: [
            { x: 113.6, z: 41.6, pause: 4.0, workPose: 'serve', faceYaw: 0 },
            { x: 114.6, z: 39.2, pause: 3.6, workPose: 'read', faceYaw: Math.PI * 0.5 },
            { x: 112.0, z: 42.0, pause: 1.0 },
            { x: 108.6, z: 42.1, pause: 3.4, workPose: 'work_station', faceYaw: 0 },
            { x: 112.0, z: 42.0, pause: 0.6 },
          ],
          prompt: 'Browse Books & Coffee with Anne (2F)',
          msg: 'Art monographs, fountain pens, iced oat lattes, and pastel macarons await across the 2F gallery!',
          duty: 'I pull espresso shots at Librairie Café, curate bestsellers, and check on the 2F florist kiosk.',
          gossip: 'Crown University professors sneak over here every afternoon for quiet espresso and rare editions.',
          flirt: 'Shall I save the emerald reading armchair and a warm latte for you?',
          clout: 1,
        },
        {
          id: 'mall-tech-adam', role: 'staff', name: 'Tech Specialist Adam', roleLabel: '3F Aether Tech & Sneaker Advisor',
          x: 99.2, z: 36.2, y: 7.74, mallFloor: 3, patrolR: 1.0, dressHex: '#1f2937', trimHex: '#7ce7ff', hairStyle: 'slick-gala', outfitId: 'equestrian-tailored',
          walkSpeed: 1.18,
          waypoints: [
            { x: 99.2, z: 36.2, pause: 4.2, workPose: 'work_station', faceYaw: Math.PI },
            { x: 100.8, z: 39.7, pause: 3.4, workPose: 'serve', faceYaw: -Math.PI * 0.5 },
            { x: 102.6, z: 39.7, pause: 3.2, workPose: 'work_station', faceYaw: 0 },
            { x: 100.8, z: 36.4, pause: 0.6 },
          ],
          prompt: 'Demo Gadgets with Adam (3F Aether Tech)',
          msg: 'Step up to the oak tables to test the new Aether Pro smartphones, studio laptops, and spatial audio!',
          duty: 'I run the 3F Aether Genius Bar and showcase flagship smartphones and OLED displays.',
          gossip: 'Crown Dispatch editors practically live on Aether Pro phones for breaking palace scoops!',
          flirt: 'Want a private VIP unboxing at the Genius Bar?',
          clout: 2, male: true,
        },
        {
          id: 'mall-stylist-nadia', role: 'staff', name: 'Beauty Stylist Nadia', roleLabel: '3F Lumina Salon & Sport Wing',
          x: 114.2, z: 41.2, y: 7.74, mallFloor: 3, patrolR: 1.0, dressHex: '#873d5e', trimHex: '#f6d8ae', hairStyle: 'regal-waves',
          walkSpeed: 1.14,
          waypoints: [
            { x: 114.2, z: 41.2, pause: 4.2, workPose: 'serve', faceYaw: Math.PI * 0.5 },
            { x: 112.0, z: 41.2, pause: 2.8, workPose: 'work_station', faceYaw: Math.PI * 0.5 },
            { x: 112.0, z: 37.6, pause: 3.2, workPose: 'converse', faceYaw: Math.PI * 0.5 },
            { x: 115.0, z: 37.6, pause: 3.0, faceYaw: Math.PI * 0.5 },
            { x: 112.0, z: 37.6, pause: 0.5 },
            { x: 112.0, z: 41.2, pause: 0.5 },
          ],
          prompt: 'Book Hair & Nails with Nadia (3F)',
          msg: 'Ready for a glossy blowout and French manicure at Lumina Salon, or checking out the 3F Sneaker Wall?',
          duty: 'I style hair blowouts, run the 3F nail bar, and coordinate athleisure looks next door.',
          gossip: 'Every single limited-edition pink Riviera sneaker on 3F has been flying off the display wall!',
          flirt: 'You already glow, Princess — let me add a touch of Riviera gloss!',
          clout: 2,
        },
        {
          id: 'mall-chef-marcus', role: 'staff', name: 'Food Court Chef Marcus', roleLabel: '4F Le Grand Food Court Chef',
          x: 98.4, z: 37.0, y: 11.54, mallFloor: 4, patrolR: 1.0, dressHex: '#2f2c33', trimHex: '#ffd166', hairStyle: 'wavy-curtain-shag', outfitId: 'equestrian-tailored',
          walkSpeed: 1.18,
          waypoints: [
            { x: 98.4, z: 37.0, pause: 4.0, workPose: 'serve', faceYaw: -Math.PI * 0.5 },
            { x: 98.4, z: 40.0, pause: 3.8, workPose: 'work_station', faceYaw: -Math.PI * 0.5 },
            { x: 102.0, z: 39.8, pause: 3.2, workPose: 'converse', faceYaw: 0 },
            { x: 98.4, z: 39.8, pause: 0.6 },
          ],
          prompt: 'Order Gourmet Food from Chef Marcus (4F)',
          msg: 'Truffle smash burgers, Kyoto tonkotsu ramen, brick-oven pizza, and brown sugar boba are hot and ready on 4F!',
          duty: 'I oversee all four gourmet kitchens and skyview dining tables in the 4F Food Court.',
          gossip: 'Movie-goers pack the food court right after the 4F Boutique Cinema credits roll!',
          flirt: 'Extra truffle fries and pistachio gelato on the house for Your Highness.',
          clout: 1, male: true,
        },
        {
          id: 'stylist-celine', role: 'staff', name: 'Couturier Céline', roleLabel: 'Maison de Couture Director',
          x: 79.6, z: 41.2, y: 0.12, patrolR: 0.9, dressHex: '#5e2b45', trimHex: '#f1d08a', hairStyle: 'marie-updo',
          waypoints: [
            { x: 79.6, z: 41.2, pause: 4.2, workPose: 'work_station', faceYaw: Math.PI },
            { x: 81.4, z: 41.2, pause: 3.2, workPose: 'serve', faceYaw: Math.PI * 0.5 },
            { x: 81.4, z: 38.6, pause: 3.0, workPose: 'work_station', faceYaw: 0 },
            { x: 79.6, z: 38.6, pause: 2.8 },
          ],
          prompt: 'Consult Couturier Céline (Seamstress)',
          msg: 'Step up to the atelier mirror anytime for custom silk embroidery or open the Atelier Wardrobe!',
          duty: 'I tailor bespoke ballgowns, gilded corsets, and equestrian jackets for court nobility.',
          gossip: 'Lady Vivienne adored the new emerald satin stitching we showcased this morning!',
          flirt: 'With a silhouette like yours, fabric practically drapes itself like liquid gold.',
          clout: 2,
        },
        {
          id: 'lifeguard-gabriel', role: 'staff', name: 'Lido Host Gabriel', roleLabel: 'Villa Azure Poolside Host',
          x: 86.6, z: 30.8, y: 0.24, patrolR: 1.1, dressHex: '#2f6f8e', trimHex: '#fff4dc', hairStyle: 'wavy-curtain-shag',
          waypoints: [
            { x: 86.6, z: 30.8, pause: 3.8, workPose: 'stargaze', faceYaw: -Math.PI * 0.5 },
            { x: 86.6, z: 21.9, pause: 3.4, workPose: 'work_station', faceYaw: -Math.PI * 0.5 },
            { x: 76.0, z: 21.9, pause: 3.0, workPose: 'serve', faceYaw: 0 },
            { x: 86.6, z: 21.9, pause: 0.5 },
          ],
          prompt: 'Greet Lido Host Gabriel (Pool)',
          msg: 'The turquoise water is crystal warm today — dive right in or recline on our resort loungers!',
          duty: 'I watch over the swimmers, fluff pool towels, and keep the floating rings drifting in Villa Azure.',
          gossip: 'Last evening someone jumped in fully clothed after winning an outdoor chess match!',
          flirt: 'Sun-kissed waves or late-night swim for two after the pool closes, Princess?',
          clout: 1, male: true,
        },
        {
          id: 'dj-vivienne', role: 'staff', name: 'DJ Vivienne (Nightclub)', roleLabel: 'Club Couronne Resident DJ',
          x: 132.2, z: 37.8, y: 0.12, patrolR: 0.5, dressHex: '#281533', trimHex: '#ff7bd5', hairStyle: 'riviera-bob',
          waypoints: [
            { x: 132.2, z: 37.8, pause: 5.5, workPose: 'club_dance', faceYaw: 0 },
            { x: 134.8, z: 37.8, pause: 4.5, workPose: 'club_dance', faceYaw: 0 },
            { x: 134.8, z: 39.8, pause: 3.2, workPose: 'serve', faceYaw: 0 },
            { x: 132.2, z: 39.8, pause: 4.0, workPose: 'club_dance', faceYaw: 0 },
          ],
          prompt: 'Talk to DJ Vivienne (Club Privé)',
          msg: 'Hit the neon dancefloor or order bottle service, Princess — the VIP booth is always yours!',
          duty: 'I spin midnight synth-baroque sets live at the neon booth while keeping the dancefloor electric.',
          gossip: 'Crown Dispatch offered my bartender ₡500 for photos of whoever sneaks into the VIP booth tonight!',
          flirt: 'Careful — one slow dance under these magenta spotlights and the whole court will talk!',
          clout: 3,
        },
        {
          id: 'neighbor-claire', role: 'citizen', name: 'Elmwood St. Neighbor Claire', roleLabel: '3-Bedroom House Neighbor',
          x: -69.5, z: 28.5, y: 0.0, patrolR: 1.4, dressHex: '#6c8b78', trimHex: '#f4e6d2', hairStyle: 'romantic-bun',
          waypoints: [
            { x: -69.5, z: 28.5, pause: 2.8 },
            { x: -65.5, z: 28.5, pause: 3.0 },
            { x: -65.5, z: 21.5, pause: 2.6 },
            { x: -69.5, z: 21.5, pause: 2.8 },
          ],
          prompt: 'Chat with Neighbor Claire',
          msg: 'Come inside our 3-Bedroom Middle-Class Houses! Kids are playing on the lawns while families cook and watch the toddlers indoors!',
          duty: 'I organize Willow Creek block parties and wave to everyone driving down Cypress Street.',
          gossip: 'Everyone noticed the new 2-Bedroom Stone Mansionettes up the block — real estate is booming!',
          flirt: 'Always lovely seeing royalty drop by our cozy suburban picket-fence block!',
          clout: 1,
        },
        {
          id: 'headmistress-laurent', role: 'staff', name: 'Headmistress Laurent', roleLabel: 'High School Principal',
          x: 79.6, z: 17.0, y: 0.04, patrolR: 0.9, dressHex: '#23324b', trimHex: '#e6c373', hairStyle: 'regency-bun',
          waypoints: [
            { x: 79.6, z: 17.0, pause: 3.4, workPose: 'work_station', faceYaw: 0 },
            { x: 79.6, z: 12.6, pause: 3.4, workPose: 'read', faceYaw: 0 },
            { x: 75.8, z: 12.6, pause: 3.0, workPose: 'work_station', faceYaw: Math.PI * 0.5 },
            { x: 79.6, z: 12.6, pause: 0.6 },
          ],
          prompt: 'Speak to Headmistress Laurent (High School)',
          msg: 'Step inside Académie Couronne High School for honors quizzes, art lab, lockers & washrooms!',
          duty: 'I uphold royal etiquette standards, academic honor rolls, and fine-arts scholarships.',
          gossip: 'A secret crimson love note was slipped inside Locker #7 before morning bell!',
          flirt: 'Such regal composure! You set the gold standard for every student on campus.',
          clout: 2,
        },
        {
          id: 'classmate-celeste', role: 'friend', name: 'Honors Rival Celeste', roleLabel: 'High School Senior Friend',
          x: 76.2, z: 12.6, y: 0.12, patrolR: 0.8, dressHex: '#a43753', trimHex: '#f8e6c8', hairStyle: 'riviera-bob',
          waypoints: [
            { x: 76.2, z: 12.6, pause: 3.2, workPose: 'read', faceYaw: Math.PI },
            { x: 83.0, z: 12.6, pause: 2.8, workPose: 'converse', faceYaw: -Math.PI * 0.5 },
            { x: 83.0, z: 13.8, pause: 2.6 },
            { x: 76.2, z: 13.8, pause: 2.8 },
          ],
          prompt: 'Swap Gossip with Celeste (High School)',
          msg: 'Bet you cannot beat my quiz score — or uncover who stashed that secret note in Locker #7!',
          duty: 'Top valedictorian contender, art studio regular, and chief high-school rumour collector.',
          gossip: 'Wait until you visit the University Clock Dorms across the avenue — huge party rumors tonight!',
          flirt: 'Don’t smile at me like that right before a pop quiz — that’s unfair distraction!',
          clout: 2,
        },
        {
          id: 'prof-beaumont', role: 'staff', isUniversityFaculty: true, name: 'Professor Beaumont', roleLabel: 'Crown University Dean',
          x: 106.5, z: 16.5, y: 0.04, patrolR: 1.2, dressHex: '#4b2839', trimHex: '#d4af55', hairStyle: 'slick-gala',
          waypoints: [
            { x: 106.5, z: 23.6, pause: 3.4, workPose: 'converse', faceYaw: 0 },
            { x: 106.5, z: 17.5, pause: 1.4 },
            { x: 106.5, z: 12.6, pause: 2.0 },
            { x: 102.1, z: 6.8, pause: 4.0, workPose: 'read', faceYaw: Math.PI },
            { x: 106.5, z: 12.6, pause: 0.8 },
          ],
          prompt: 'Consult Dean Beaumont (University)',
          msg: 'Welcome to Crown University! Our Cathedral Library, Cherry Blossom Quad, THE ICON Bistro, and 4-tier Lecture Hall are buzzing — even the Royal Family visits campus!',
          duty: 'I serve as Dean of Crown University, hosting royal seminars and guiding honors students across campus.',
          gossip: 'King Henri and Queen Mother Célestine both stopped by the Cherry Blossom Quad earlier!',
          flirt: 'True brilliance and elegance rarely meet in one person — you honour our university halls.',
          clout: 2, male: true,
        },
        // LIVELY HOUSEHOLD FAMILIES, FAMILY MEALS, SLEEPING, KIDS PLAYING & TODDLERS BEING WATCHED
        {
          id: 'hh1-dad-arthur', role: 'citizen', name: 'Arthur (Elmwood Villa)', roleLabel: '3-Bed Villa Father',
          x: -79.4, z: 6.1, y: 0.12, patrolR: 1.1, dressHex: '#455b70', trimHex: '#efe2cb', hairStyle: 'slick-gala',
          walkSpeed: 1.18,
          waypoints: [
            { x: -79.4, z: 6.1, pause: 4.2, workPose: 'cook', faceYaw: Math.PI },
            { x: -79.4, z: 8.26, pause: 4.8, workPose: 'eat', yOverride: 0.12, rigOffsetY: -0.20, faceYaw: Math.PI, lockSpotId: 'mid_house_1_island' },
            { x: -81.15, z: 8.26, pause: 0.4 },
            { x: -81.15, z: 12.0, pause: 5.0, workPose: 'toddler_watch', faceYaw: Math.PI * 0.5 },
            { x: -81.15, z: 13.38, pause: 0.4 },
            { x: -79.2, z: 13.38, pause: 0.4 },
            { x: -79.2, z: 14.28, pause: 4.0, workPose: 'sofa', yOverride: 0.12, rigOffsetY: -0.46, faceYaw: Math.PI, lockSpotId: 'mid_house_1_sofa' },
            { x: -79.2, z: 13.38, pause: 0.4 },
            { x: -81.15, z: 13.38, pause: 0.4 },
            { x: -81.15, z: 9.8, pause: 0.5 },
            { x: -85.0, z: 9.8, pause: 0.5 },
            { x: -87.455, z: 9.8, pause: 6.0, workPose: 'sleep', yOverride: 0.70, rigOffsetY: 0.09, faceYaw: Math.PI * 0.5, lockSpotId: 'mid_house_1_bed_2' },
            { x: -85.0, z: 9.8, pause: 0.5 },
            { x: -81.15, z: 9.8, pause: 0.5 },
            { x: -81.15, z: 6.1, pause: 0.4 },
          ],
          prompt: 'Visit Arthur at Elmwood Villa',
          msg: 'Come on inside! I just flipped pancakes at the stove, we are sitting down to eat at the breakfast bar while little Lily plays on the rug.',
          duty: 'Cooking family breakfast, eating together at the island, watching toddler Lily, and catching a nap.',
          gossip: 'Leo keeps trying to beat everyone down Cypress Street on his bike!',
          flirt: 'Pull up a stool at our breakfast bar whenever you want real homemade coffee!',
          clout: 1, male: true, isCitizen: true,
        },
        {
          id: 'hh1-kid-leo', role: 'citizen', ageGroup: 'child', name: 'Leo (Elmwood Kid)', roleLabel: 'Willow Creek Kid',
          x: -72.8, z: 8.6, y: 0.0, patrolR: 1.2, dressHex: '#3f76a8', trimHex: '#f8e6c8', hairStyle: 'wavy-curtain-shag',
          walkSpeed: 1.52,
          waypoints: [
            { x: -72.8, z: 8.6, pause: 4.0, workPose: 'play_kid', faceYaw: 0 },
            { x: -75.2, z: 9.8, pause: 0.5 },
            { x: -77.4, z: 9.8, pause: 0.5 },
            { x: -77.4, z: 8.26, pause: 0.4 },
            { x: -78.58, z: 8.26, pause: 4.4, workPose: 'eat', yOverride: 0.12, rigOffsetY: -0.20, faceYaw: Math.PI, lockSpotId: 'mid_house_1_island' },
            { x: -80.8, z: 8.26, pause: 0.4 },
            { x: -80.6, z: 13.4, pause: 3.8, workPose: 'play_kid', faceYaw: Math.PI },
            { x: -80.8, z: 9.8, pause: 0.5 },
            { x: -75.2, z: 9.8, pause: 0.5 },
            { x: -72.8, z: 11.2, pause: 2.2, workPose: 'play_kid', faceYaw: 0 },
          ],
          prompt: 'Wave at Kid Leo (Elmwood)',
          msg: 'Hi!! Watch how high I can hop on the lawn — right after Dad calls me inside for pancakes at the breakfast island!',
          duty: 'Playing on the Elmwood yard, eating family breakfast with Dad, and playing with baby Lily.',
          gossip: 'I saw two bright shiny cars cruising right down the boulevard earlier!',
          flirt: 'Bet you can’t beat me in a race to the corner sidewalk!',
          clout: 1, male: true, isCitizen: true,
        },
        {
          id: 'hh1-toddler-lily', role: 'citizen', ageGroup: 'toddler', name: 'Baby Lily (Elmwood Toddler)', roleLabel: 'Willow Creek Toddler',
          x: -80.6, z: 12.1, y: 0.12, patrolR: 0.5, dressHex: '#e69db2', trimHex: '#fffaf5', hairStyle: 'riviera-bob',
          walkSpeed: 0.72,
          waypoints: [
            { x: -80.6, z: 12.1, pause: 4.8, workPose: 'toddler_play', faceYaw: Math.PI },
            { x: -80.6, z: 13.3, pause: 4.0, workPose: 'toddler_play', faceYaw: Math.PI * 0.5 },
            { x: -79.8, z: 13.5, pause: 4.4, workPose: 'toddler_play', faceYaw: -Math.PI * 0.5 },
            { x: -80.6, z: 13.3, pause: 0.6 },
          ],
          prompt: 'Play with Toddler Lily (Elmwood)',
          msg: 'Giggles and claps happily on the soft pastel parlor rug while Dad watches closely!',
          duty: 'Bouncing, clapping hands, and toddling safely on the living room rug inside Elmwood Villa.',
          gossip: 'Arthur keeps plush cushions all around so Lily never bumps into the coffee table!',
          flirt: 'Yay! Yay! Peek-a-boo!',
          clout: 1, isCitizen: true,
        },
        {
          id: 'hh2-mom-eleonore', role: 'citizen', name: 'Éléonore (Lavender Gables)', roleLabel: '3-Bed Home Mother',
          x: -81.15, z: 30.7, y: 0.12, patrolR: 1.0, dressHex: '#b87088', trimHex: '#fff8ef', hairStyle: 'romantic-bun',
          walkSpeed: 1.20,
          waypoints: [
            { x: -81.15, z: 30.7, pause: 5.0, workPose: 'toddler_watch', faceYaw: Math.PI * 0.5 },
            { x: -81.15, z: 24.8, pause: 0.4 },
            { x: -79.4, z: 24.8, pause: 4.2, workPose: 'cook', faceYaw: Math.PI },
            { x: -79.4, z: 26.96, pause: 4.8, workPose: 'eat', yOverride: 0.12, rigOffsetY: -0.20, faceYaw: Math.PI, lockSpotId: 'mid_house_2_island' },
            { x: -81.15, z: 26.96, pause: 0.4 },
            { x: -81.15, z: 32.08, pause: 0.4 },
            { x: -79.2, z: 32.08, pause: 0.4 },
            { x: -79.2, z: 32.98, pause: 3.8, workPose: 'sofa', yOverride: 0.12, rigOffsetY: -0.46, faceYaw: Math.PI, lockSpotId: 'mid_house_2_sofa' },
            { x: -79.2, z: 32.08, pause: 0.4 },
            { x: -81.15, z: 32.08, pause: 0.4 },
            { x: -81.15, z: 28.5, pause: 0.5 },
            { x: -85.0, z: 28.5, pause: 0.5 },
            { x: -87.455, z: 28.5, pause: 5.8, workPose: 'sleep', yOverride: 0.70, rigOffsetY: 0.09, faceYaw: Math.PI * 0.5, lockSpotId: 'mid_house_2_bed_2' },
            { x: -85.0, z: 28.5, pause: 0.5 },
            { x: -81.15, z: 28.5, pause: 0.5 },
          ],
          prompt: 'Chat with Éléonore (Lavender Gables)',
          msg: 'Come in! Chloé-Marie and I are having honey scones at the breakfast island while little Hugo toddles right beside us.',
          duty: 'Watching toddler Hugo, cooking family meals, eating together at the island, and napping upstairs.',
          gossip: 'We walk right up the street to Wallflour Bakery for warm croissants almost every morning!',
          flirt: 'You always brighten our block — come join us for tea anytime!',
          clout: 1, isCitizen: true,
        },
        {
          id: 'hh2-toddler-hugo', role: 'citizen', ageGroup: 'toddler', name: 'Baby Hugo (Lavender Gables)', roleLabel: '3-Bed Home Toddler',
          x: -80.6, z: 30.8, y: 0.12, patrolR: 0.45, dressHex: '#7da8c9', trimHex: '#fff8ef', hairStyle: 'wavy-curtain-shag',
          walkSpeed: 0.70,
          waypoints: [
            { x: -80.6, z: 30.8, pause: 4.5, workPose: 'toddler_play', faceYaw: Math.PI },
            { x: -80.6, z: 32.0, pause: 4.2, workPose: 'toddler_play', faceYaw: -Math.PI * 0.5 },
            { x: -79.8, z: 32.2, pause: 4.0, workPose: 'toddler_play', faceYaw: Math.PI * 0.5 },
            { x: -80.6, z: 32.0, pause: 0.6 },
          ],
          prompt: 'Wave to Baby Hugo (Lavender Gables)',
          msg: 'Claps both little hands excitedly as Mom smiles and cheers him on!',
          duty: 'Toddling around the Lavender Gables rug under his mother’s watchful eyes.',
          gossip: 'Hugo took his very first steady steps right beside the rose coffee table!',
          flirt: 'Wheee! Happy baby bounces!',
          clout: 1, male: true, isCitizen: true,
        },
        {
          id: 'hh2-kid-chloemarie', role: 'citizen', ageGroup: 'child', name: 'Chloé-Marie (Lavender Kid)', roleLabel: 'Willow Creek Kid',
          x: -72.8, z: 27.2, y: 0.0, patrolR: 1.2, dressHex: '#9c6ba8', trimHex: '#fff4e4', hairStyle: 'royal-waves',
          walkSpeed: 1.48,
          waypoints: [
            { x: -72.8, z: 27.2, pause: 4.0, workPose: 'play_kid', faceYaw: 0 },
            { x: -75.2, z: 28.5, pause: 0.5 },
            { x: -77.4, z: 28.5, pause: 0.5 },
            { x: -77.4, z: 26.96, pause: 0.4 },
            { x: -78.58, z: 26.96, pause: 4.5, workPose: 'eat', yOverride: 0.12, rigOffsetY: -0.20, faceYaw: Math.PI, lockSpotId: 'mid_house_2_island' },
            { x: -80.8, z: 26.96, pause: 0.4 },
            { x: -80.6, z: 32.0, pause: 3.4, workPose: 'play_kid', faceYaw: Math.PI },
            { x: -80.8, z: 28.5, pause: 0.5 },
            { x: -75.2, z: 28.5, pause: 0.5 },
            { x: -72.8, z: 29.8, pause: 2.2, workPose: 'play_kid', faceYaw: 0 },
          ],
          prompt: 'Talk to Kid Chloé-Marie',
          msg: 'I love running outside to play, then sitting with Mom at the breakfast bar for warm cocoa and scones!',
          duty: 'Playing on the front yard, eating family supper at the island, and making baby Hugo giggle.',
          gossip: 'Wallflour Bakery just upstairs has raspberry tarts in the window right now!',
          flirt: 'Your hair looks so pretty today! Are you going out to eat with friends?',
          clout: 1, isCitizen: true,
        },
        {
          id: 'hh3-mom-nadine', role: 'citizen', name: 'Nadine (Oakridge House)', roleLabel: '3-Bed Oakridge Mother',
          x: -107.4, z: 6.1, y: 0.12, patrolR: 1.0, dressHex: '#3f7662', trimHex: '#f4e6d2', hairStyle: 'regency-bun',
          walkSpeed: 1.18,
          waypoints: [
            { x: -107.4, z: 6.1, pause: 4.2, workPose: 'cook', faceYaw: Math.PI },
            { x: -107.4, z: 8.26, pause: 4.8, workPose: 'eat', yOverride: 0.12, rigOffsetY: -0.20, faceYaw: Math.PI, lockSpotId: 'mid_house_3_island' },
            { x: -109.15, z: 8.26, pause: 0.4 },
            { x: -109.15, z: 13.38, pause: 3.4, workPose: 'read', faceYaw: Math.PI * 0.5 },
            { x: -107.2, z: 13.38, pause: 0.4 },
            { x: -107.2, z: 14.28, pause: 4.4, workPose: 'sofa', yOverride: 0.12, rigOffsetY: -0.46, faceYaw: Math.PI, lockSpotId: 'mid_house_3_sofa' },
            { x: -107.2, z: 13.38, pause: 0.4 },
            { x: -109.15, z: 13.38, pause: 0.4 },
            { x: -109.15, z: 9.8, pause: 0.5 },
            { x: -113.0, z: 9.8, pause: 0.5 },
            { x: -115.455, z: 9.8, pause: 5.8, workPose: 'sleep', yOverride: 0.70, rigOffsetY: 0.09, faceYaw: Math.PI * 0.5, lockSpotId: 'mid_house_3_bed_2' },
            { x: -113.0, z: 9.8, pause: 0.5 },
            { x: -109.15, z: 9.8, pause: 0.5 },
            { x: -109.15, z: 6.1, pause: 0.4 },
          ],
          prompt: 'Visit Nadine (Oakridge House)',
          msg: 'Stop in anytime! I have soup simmering, Lucas Jr. and I share lunch at the breakfast bar, and I catch quiet reading time on the sofa.',
          duty: 'Cooking, sharing family meals at the island, reading novels, and sleeping in the bedroom.',
          gossip: 'Everyone down the street is trying the new rooftop sky bar over at Hôtel Montieri this week!',
          flirt: 'Our kitchen door is always open if you want a quiet homemade meal away from the crowds.',
          clout: 1, isCitizen: true,
        },
        {
          id: 'hh3-kid-lucasjr', role: 'citizen', ageGroup: 'child', name: 'Lucas Jr. (Oakridge Kid)', roleLabel: 'Oakridge House Kid',
          x: -100.8, z: 8.6, y: 0.0, patrolR: 1.2, dressHex: '#4f7a58', trimHex: '#fff4e4', hairStyle: 'wavy-curtain-shag',
          walkSpeed: 1.50,
          waypoints: [
            { x: -100.8, z: 8.6, pause: 4.2, workPose: 'play_kid', faceYaw: 0 },
            { x: -103.2, z: 9.8, pause: 0.5 },
            { x: -105.4, z: 9.8, pause: 0.5 },
            { x: -105.4, z: 8.26, pause: 0.4 },
            { x: -106.58, z: 8.26, pause: 4.4, workPose: 'eat', yOverride: 0.12, rigOffsetY: -0.20, faceYaw: Math.PI, lockSpotId: 'mid_house_3_island' },
            { x: -108.8, z: 8.26, pause: 0.4 },
            { x: -108.6, z: 13.4, pause: 3.6, workPose: 'play_kid', faceYaw: Math.PI },
            { x: -108.8, z: 9.8, pause: 0.5 },
            { x: -103.2, z: 9.8, pause: 0.5 },
            { x: -100.8, z: 11.0, pause: 2.2, workPose: 'play_kid', faceYaw: 0 },
          ],
          prompt: 'Say Hi to Kid Lucas Jr.',
          msg: 'Zoom zoom! I play outside on the yard, rush inside when Mom makes sandwiches, and wave at the horses across the street!',
          duty: 'Playing hopscotch on the Oakridge yard, eating lunch with Mom, and waving at the stable horses.',
          gossip: 'Stablehand Olivier let me feed Aurelia a carrot this morning!',
          flirt: 'Want to race my bike against your sports car someday?!',
          clout: 1, male: true, isCitizen: true,
        },
        {
          id: 'hhm-mom-margaux', role: 'citizen', name: 'Margaux (Mansionette #1)', roleLabel: 'Stone Mansionette Parent',
          x: -76.1, z: -17.6, y: 0.12, patrolR: 1.0, dressHex: '#8d5368', trimHex: '#f1d08a', hairStyle: 'marie-updo',
          walkSpeed: 1.18,
          waypoints: [
            { x: -76.1, z: -17.6, pause: 5.2, workPose: 'toddler_watch', faceYaw: Math.PI },
            { x: -79.4, z: -17.6, pause: 0.4 },
            { x: -79.4, z: -23.9, pause: 4.2, workPose: 'cook', faceYaw: Math.PI },
            { x: -79.4, z: -23.3, pause: 0.4 },
            { x: -82.655, z: -23.4, pause: 5.8, workPose: 'sleep', yOverride: 0.70, rigOffsetY: 0.09, faceYaw: Math.PI * 0.5, lockSpotId: 'mansionette_1_bed_1' },
            { x: -79.4, z: -23.3, pause: 0.4 },
            { x: -79.4, z: -17.6, pause: 0.4 },
            { x: -74.7, z: -17.6, pause: 0.4 },
            { x: -74.68, z: -19.4, pause: 4.0, workPose: 'sofa', yOverride: 0.12, rigOffsetY: -0.46, faceYaw: -Math.PI * 0.5, lockSpotId: 'mansionette_1_sofa' },
            { x: -74.7, z: -17.6, pause: 0.4 },
          ],
          prompt: 'Visit Margaux (Mansionette #1)',
          msg: 'Come right in! I am keeping an eye on baby Juliette while supper simmers, then grabbing a quiet nap in the back bedroom.',
          duty: 'Watching toddler Juliette, cooking supper, lounging on the sofa, and resting in Bedroom #1.',
          gossip: 'Our front yard looks right out toward Greenfields Farm windmills!',
          flirt: 'Always lovely having good company over — stay and rest your feet for a minute!',
          clout: 1, isCitizen: true,
        },
        {
          id: 'hhm-toddler-juliette', role: 'citizen', ageGroup: 'toddler', name: 'Baby Juliette (Mansionette)', roleLabel: 'Stone Mansionette Toddler',
          x: -76.6, z: -17.6, y: 0.12, patrolR: 0.45, dressHex: '#e3b282', trimHex: '#fffaf5', hairStyle: 'riviera-bob',
          walkSpeed: 0.70,
          waypoints: [
            { x: -76.6, z: -17.6, pause: 4.6, workPose: 'toddler_play', faceYaw: -Math.PI * 0.5 },
            { x: -75.6, z: -17.6, pause: 4.0, workPose: 'toddler_play', faceYaw: Math.PI },
            { x: -76.1, z: -18.0, pause: 4.2, workPose: 'toddler_play', faceYaw: 0 },
          ],
          prompt: 'Greet Baby Juliette (Mansionette #1)',
          msg: 'Bouncing gleefully on the wool parlor rug while Mom watches proudly!',
          duty: 'Clapping and playing in the Mansionette living room while Margaux watches.',
          gossip: 'Margaux knitted that tiny cream cardigan herself!',
          flirt: 'Peek-a-boo! Happy claps!',
          clout: 1, isCitizen: true,
        },
        {
          id: 'hhf-kid-tom', role: 'citizen', ageGroup: 'child', name: 'Farm Kid Tom (Greenfields)', roleLabel: 'Greenfields Farm Kid',
          x: -139.8, z: -34.2, y: 0.12, patrolR: 1.2, dressHex: '#6c8544', trimHex: '#f4e6d2', hairStyle: 'wavy-curtain-shag',
          walkSpeed: 1.50,
          waypoints: [
            { x: -139.8, z: -34.2, pause: 3.8, workPose: 'play_kid', faceYaw: -Math.PI * 0.5 },
            { x: -141.5, z: -34.2, pause: 0.4 },
            { x: -141.5, z: -28.0, pause: 0.6 },
            { x: -134.5, z: -28.0, pause: 4.2, workPose: 'play_kid', faceYaw: Math.PI * 0.5 },
            { x: -141.5, z: -28.0, pause: 0.6 },
            { x: -141.5, z: -34.2, pause: 0.4 },
          ],
          prompt: 'Chat with Farm Kid Tom (Greenfields)',
          msg: 'Hey Your Highness!! Look at me playing beside the farmhouse and cheering on the grazing cows!',
          duty: 'Helping Farmer Gérard watch the pasture and playing outside Greenfields Farmhouse.',
          gossip: 'Chef Auguste said our farm strawberries made yesterday’s royal macarons extra sweet!',
          flirt: 'You are the coolest Princess in the whole kingdom!',
          clout: 1, male: true, isCitizen: true,
        },
        {
          id: 'captain-henri', role: 'chauffeur', name: 'Captain Henri (Royal Yacht)', roleLabel: 'Royal Riviera Yachtmaster',
          x: 7.7, z: 73.65, y: 1.02, patrolR: 0, stationaryPose: 'idle', stationaryYaw: -Math.PI * 0.35,
          dressHex: '#193558', trimHex: '#d4af55', hairStyle: 'classic-chignon',
          outfitId: 'equestrian-tailored',
          prompt: 'Speak to Captain Henri (Yacht Deck)',
          msg: 'Welcome aboard your 39m Superyacht, Your Highness! Tap to take the helm yourself or tell me where to sail across the Riviera!',
          duty: 'Commanding the Riviera Royal Superyacht, docking smoothly, and guiding royal bay excursions.',
          gossip: 'Dolphins and schools of sapphire fish have been circling Cove d’Azur all morning!',
          flirt: 'Every sunset cruise feels brighter with Your Highness on the bow sunbed.',
          clout: 3, male: true,
        },
        {
          id: 'hostess-coralie', role: 'citizen', name: 'Coralie (Paloma Beach Club)', roleLabel: 'Waterfront Bistro Hostess',
          x: -35.5, z: 54.4, y: 0.21, patrolR: 1.6, dressHex: '#1888a8', trimHex: '#fff5e4', hairStyle: 'riviera-bob',
          walkSpeed: 1.15,
          waypoints: [
            { x: -35.5, z: 54.4, pause: 4.0, faceYaw: 0 },
            { x: -32.2, z: 54.4, pause: 3.5, faceYaw: 0.3 },
          ],
          prompt: 'Visit Coralie at Paloma Beach Club',
          msg: 'Bienvenue to Paloma Beach Club! Sparkling turquoise shallows, chilled rosé, and waterfront cabanas await.',
          duty: 'Hosting Royal Beach Events, waterfront dining, and sunset music nights.',
          gossip: 'Half the court booked sunset tables for tonight’s golden ocean view!',
          flirt: 'Your cabana is always reserved right by the water’s edge, Your Highness!',
          clout: 2, isCitizen: true,
        },
        {
          id: 'diver-marco', role: 'citizen', name: 'Guide Marco (Cove d’Azur)', roleLabel: 'Reef & Snorkel Guide',
          x: 122.0, z: 63.0, y: 0.27, patrolR: 0, stationaryPose: 'idle', stationaryYaw: 0,
          dressHex: '#1b6ca8', trimHex: '#48dbfb', hairStyle: 'wavy-curtain-shag',
          outfitId: 'equestrian-tailored',
          prompt: 'Chat with Reef Guide Marco',
          msg: 'Crystal visibility down to the coral garden today! Step off the pier to snorkel or dive alongside the reef fish.',
          duty: 'Guiding snorkelers, deep-water divers, and coastal explorers at Cove d’Azur.',
          gossip: 'Rumour says Île d’Or’s lagoon glows brightest right before sunset.',
          flirt: 'Race me around the regatta buoys anytime, Your Highness!',
          clout: 2, male: true, isCitizen: true,
        },
        {
          id: 'captain-vance', role: 'chauffeur', name: 'Captain Vance (Chief Pilot)', roleLabel: 'Royal Jet Chief Pilot',
          x: 274.2, z: 30.2, y: 0.04, patrolR: 0, stationaryPose: 'idle', stationaryYaw: -Math.PI * 0.45,
          dressHex: '#152544', trimHex: '#e0b75e', hairStyle: 'wavy-curtain-shag',
          outfitId: 'equestrian-tailored',
          prompt: 'Speak with Captain Vance (Chief Pilot)',
          msg: 'Pre-flight checks complete, Your Highness! First Officer Damien is on the flight deck and Camille has the champagne chilled aboard.',
          duty: 'Piloting the Crown Princess Royal Private Jet across the Kingdom.',
          gossip: 'Clear Mediterranean skies all afternoon — gorgeous lighting over Île d’Or!',
          flirt: 'Every runway in the realm clears for your royal tail number.',
          clout: 3, male: true,
        },
        {
          id: 'jet-copilot-damien', role: 'chauffeur', name: 'First Officer Damien (Co-Pilot)', roleLabel: 'Royal Jet First Officer',
          x: 274.2, z: 26.8, y: 0.04, patrolR: 1.4, walkSpeed: 1.12,
          dressHex: '#182b4d', trimHex: '#e5be68', hairStyle: 'wavy-curtain-shag',
          outfitId: 'equestrian-tailored',
          waypoints: [
            { x: 274.2, z: 26.8, pause: 4.0, faceYaw: Math.PI * 0.45 },
            { x: 275.8, z: 24.4, pause: 3.6, faceYaw: Math.PI * 0.2 },
          ],
          prompt: 'Check Flight Plan w/ Co-Pilot Damien',
          msg: 'Avionics, twin turbofans, and hydraulics check green at 100%! Whenever you step aboard, I take the right-hand cockpit seat.',
          duty: 'Co-piloting the Royal Private Jet & inspecting twin turbofan pre-flight systems.',
          gossip: 'Captain Vance just logged the scenic Palais-to-Île d’Or flight corridor.',
          flirt: 'Sit up front in the cockpit anytime — I’ll handle the radio checklists.',
          clout: 2, male: true,
        },
        {
          id: 'jet-purser-camille', role: 'staff', name: 'Camille (Chief Purser)', roleLabel: 'Private Jet Chief Purser',
          x: 275.0, z: 27.6, y: 0.04, patrolR: 0, stationaryPose: 'idle', stationaryYaw: -Math.PI * 0.5,
          dressHex: '#1d3258', trimHex: '#e5be68', hairStyle: 'updo-bun',
          outfitId: 'parisian-trench-chic',
          prompt: 'Speak with Chief Purser Camille',
          msg: 'Bienvenue aboard Crown Airways! Our marble champagne bar is stocked with vintage flutes and warm Versailles macarons.',
          duty: 'Managing VIP cabin hospitality, galley service & passenger comfort aboard the Royal Jet.',
          gossip: 'All 14 cream-leather VIP chairs and the aft silk stateroom were polished before dawn.',
          flirt: 'Your chilled crystal flute is already poured in the forward galley, Your Highness.',
          clout: 3,
        },
        {
          id: 'jet-stewardess-amelie', role: 'staff', name: 'Amélie (Cabin Stewardess)', roleLabel: 'VIP Flight Attendant',
          x: 270.6, z: 31.2, y: 0.04, patrolR: 1.3, walkSpeed: 1.15,
          dressHex: '#8d1e37', trimHex: '#f5ead6', hairStyle: 'riviera-bob',
          outfitId: 'riviera-resort-midi',
          waypoints: [
            { x: 270.6, z: 31.2, pause: 4.0, faceYaw: Math.PI * 0.4 },
            { x: 273.6, z: 30.8, pause: 3.4, faceYaw: -Math.PI * 0.4 },
          ],
          prompt: 'Chat w/ Stewardess Amélie',
          msg: 'I’m setting up gourmet walnut dining settings & silk throws in the VIP Lounge for you and your court friends!',
          duty: 'Serving in-flight dining, macarons, champagne & stateroom turn-down aboard the Private Jet.',
          gossip: 'VIP guests love the live OLED flight tracker screen across from the burgundy velvet sofa.',
          flirt: 'Just tap the jet to summon in-flight champagne service whenever you like!',
          clout: 2,
        },
        {
          id: 'airfield-concierge-margot', role: 'staff', name: 'Margot (Gate A1 Concierge)', roleLabel: 'VIP Terminal Concierge',
          x: 262.8, z: 29.4, y: 0.12, patrolR: 0, stationaryPose: 'work_station', stationaryYaw: 0,
          dressHex: '#1b3556', trimHex: '#d8b461', hairStyle: 'updo-bun',
          outfitId: 'parisian-trench-chic',
          prompt: 'Check In w/ Margot (VIP Gate A1)',
          msg: 'Welcome to Royal Riviera Airfield VIP Terminal! Your red carpet is rolled straight to the Private Jet airstair.',
          duty: 'Welcoming royal flyers at Gate A1, issuing boarding passes & coordinating apron departures.',
          gossip: 'Paparazzi are always hoping for a glimpse near the velvet stanchions.',
          flirt: 'No security queues for Crown Royalty — straight onto the red carpet!',
          clout: 2,
        },
        {
          id: 'airfield-ground-remi', role: 'staff', name: 'Rémi (Ground Marshal)', roleLabel: 'Airfield Ground & Baggage Crew',
          x: 271.2, z: 35.6, y: 0.04, patrolR: 1.6, walkSpeed: 1.24,
          dressHex: '#d48d22', trimHex: '#1c2f4d', hairStyle: 'wavy-curtain-shag',
          outfitId: 'equestrian-tailored',
          waypoints: [
            { x: 271.2, z: 35.6, pause: 3.5, faceYaw: Math.PI * 0.5 },
            { x: 271.4, z: 25.4, pause: 3.8, faceYaw: Math.PI * 0.5 },
          ],
          prompt: 'Check w/ Ground Marshal Rémi',
          msg: 'Designer trunks loaded onto the brass trolley and Ground Power Unit connected — ready to unchock wheels on your mark!',
          duty: 'Marshaling the Private Jet apron, GPU tow tug & VIP designer luggage handling.',
          gossip: 'Those burgundy trunks weigh a ton — half of it must be couture gowns!',
          flirt: 'Give me the thumbs up and I’ll guide the jet straight onto Runway 36.',
          clout: 1, male: true,
        },
        {
          id: 'airfield-atc-lucas', role: 'staff', name: 'Lucas (Control Tower ATC)', roleLabel: 'Air Traffic Control Officer',
          x: 265.2, z: 13.8, y: 0.04, patrolR: 1.4, walkSpeed: 1.18,
          dressHex: '#233b5c', trimHex: '#9be7ff', hairStyle: 'wavy-curtain-shag',
          outfitId: 'equestrian-tailored',
          waypoints: [
            { x: 265.2, z: 13.8, pause: 4.5, faceYaw: Math.PI * 0.5 },
            { x: 266.8, z: 21.8, pause: 3.6, faceYaw: Math.PI * 0.2 },
          ],
          prompt: 'Talk w/ Tower Officer Lucas',
          msg: 'Control Tower radar shows zero traffic across Riviera Airspace — you have priority takeoff clearance anytime!',
          duty: 'Directing Airfield Control Tower radar, runway lighting & royal flight clearances.',
          gossip: 'Tower radar tracked a sunset cruise right past Lighthouse Isle this morning.',
          flirt: 'Cleared for immediate takeoff on Runway 36, Your Highness.',
          clout: 2, male: true,
        },
        {
          id: 'teacher-beatrice', role: 'citizen', name: 'Mme Béatrice (Primary Teacher)', roleLabel: 'Primary Academy Educator',
          x: -237.5, z: 31.0, y: 0.12, patrolR: 1.5, dressHex: '#5c4b8a', trimHex: '#f5e1c0', hairStyle: 'updo-bun',
          walkSpeed: 1.05,
          waypoints: [
            { x: -237.5, z: 31.0, pause: 4.5, faceYaw: Math.PI * 0.5 },
            { x: -233.5, z: 33.8, pause: 4.0, faceYaw: 0 },
          ],
          prompt: 'Chat with Mme Béatrice (Primary Academy)',
          msg: 'Welcome to Royal Primary Academy! Our young scholars love story corner and morning painting lessons.',
          duty: 'Teaching primary literature, art, and royal etiquette.',
          gossip: 'Today’s finger-painting portraits of the Château are already bound for the palace fridge!',
          flirt: 'Inspiring the next generation keeps the entire Kingdom bright.',
          clout: 2, isCitizen: true,
        },
        {
          id: 'kid-noah', role: 'citizen', ageGroup: 'child', name: 'Noah (Primary Pupil)', roleLabel: 'Junior Playground Explorer',
          x: -231.0, z: 9.5, y: 0.08, patrolR: 1.6, dressHex: '#2c7ac4', trimHex: '#ffd166', hairStyle: 'wavy-curtain-shag',
          walkSpeed: 1.25,
          waypoints: [
            { x: -231.0, z: 9.5, pause: 3.0, faceYaw: Math.PI * 0.5 },
            { x: -229.0, z: 12.2, pause: 2.5, faceYaw: 0 },
          ],
          prompt: 'Chat with Noah at the Playground',
          msg: 'Hi Princess! Bet you can’t swing higher than me on the crimson swings or beat my spin on the carousel!',
          duty: 'Testing recess slides, swings, and the spinning carousel.',
          gossip: 'Everyone cheered when you gave the grand story-circle speech!',
          flirt: 'You’re the coolest royal in the whole schoolyard!',
          clout: 1, male: true, isCitizen: true,
        },
        {
          id: 'coach-julien', role: 'citizen', name: 'Coach Julien (Campus Athletics)', roleLabel: 'Track & Tennis Coach',
          x: 230.0, z: 34.0, y: 0.09, patrolR: 1.8, dressHex: '#b5533e', trimHex: '#f7f5ef', hairStyle: 'wavy-curtain-shag',
          outfitId: 'equestrian-tailored', walkSpeed: 1.3,
          waypoints: [
            { x: 230.0, z: 34.0, pause: 4.0, faceYaw: Math.PI * 0.5 },
            { x: 230.0, z: 27.5, pause: 3.2, faceYaw: Math.PI },
          ],
          prompt: 'Talk with Coach Julien (Sports Grounds)',
          msg: 'The terracotta track is freshly swept and the tennis nets are taut — ready for a royal sprint or match?',
          duty: 'Coaching Campus Track sprints, soccer penalties, and Riviera tennis.',
          gossip: 'Scouts from the Riviera Grand Slam are watching the east courts this week!',
          flirt: 'Keep that stride up and nobody in the court will catch you, Your Highness!',
          clout: 2, male: true, isCitizen: true,
        },
        {
          id: 'barista-claire', role: 'staff', isLunchLady: true, name: 'Claire (THE ICON Bistro)', roleLabel: 'Campus Espresso Barista',
          x: 132.8, z: 28.5, y: 0.12, patrolR: 1.4, dressHex: '#6c4936', trimHex: '#e7d5bc', hairStyle: 'riviera-bob',
          walkSpeed: 1.1,
          waypoints: [
            { x: 132.8, z: 28.5, pause: 4.5, workPose: 'work_station', faceYaw: Math.PI * 0.5 },
            { x: 135.5, z: 26.8, pause: 3.5, faceYaw: 0 },
          ],
          prompt: 'Order w/ Claire (THE ICON Bistro)',
          msg: 'Fresh almond croissants, crisp salads, and iced vanilla matcha ready! Call your friends to THE ICON Bistro tables anytime.',
          duty: 'Serving artisan lunches and espresso at THE ICON Bistro.',
          gossip: 'Honors students from Amphithéâtre Royal practically live on my double espressos!',
          flirt: 'Saved the warmest brioche right behind the counter for you.',
          clout: 2,
        },
        // UNIVERSITY LECTURERS, LUNCH LADIES & STUDENTS
        {
          id: 'lecturer-morel', role: 'staff', isUniversityFaculty: true, name: 'Prof. Morel (Law Lecturer)', roleLabel: 'Constitutional Law Lecturer',
          x: 101.2, z: -38.5, y: 0.40, patrolR: 1.2, dressHex: '#25394f', trimHex: '#d8b768', hairStyle: 'slick-gala',
          walkSpeed: 1.15,
          waypoints: [
            { x: 101.2, z: -38.5, pause: 6.2, yOverride: 0.40, workPose: 'converse', faceYaw: Math.PI * 0.5 },
            { x: 101.2, z: -33.2, pause: 1.2, yOverride: 0.40 },
            { x: 98.2, z: -38.5, pause: 2.2, faceYaw: Math.PI * 0.5 },
          ],
          prompt: 'Speak with Prof. Morel (Lecture Hall)',
          msg: 'Take any emerald seat in Amphithéâtre Royal — our Crown Diplomacy lecture is about to begin!',
          duty: 'Teaching Constitutional Law & Riviera Diplomacy across all 4 tiers of Amphithéâtre Royal.',
          gossip: 'Even the Royal Family drops into the stage gallery when Constitutional Law debates heat up!',
          flirt: 'You always raise the intellectual bar whenever you join my morning seminar.',
          clout: 2, male: true,
        },
        {
          id: 'lecturer-duval', role: 'staff', isUniversityFaculty: true, name: 'Dr. Solène Duval (Sciences)', roleLabel: 'Natural Sciences Lecturer',
          x: 109.2, z: 9.8, y: 0.12, patrolR: 1.4, dressHex: '#2c5c52', trimHex: '#f1e4cc', hairStyle: 'regency-bun',
          walkSpeed: 1.18,
          waypoints: [
            { x: 109.2, z: 9.8, pause: 4.5, workPose: 'read', faceYaw: -Math.PI * 0.5 },
            { x: 106.5, z: 16.8, pause: 1.2 },
            { x: 110.2, z: 23.6, pause: 3.4, faceYaw: -Math.PI * 0.5 },
            { x: 106.5, z: 16.8, pause: 0.8 },
          ],
          prompt: 'Chat with Dr. Duval (University Faculty)',
          msg: 'The sunlight pouring through the Cathedral Library arches makes grading research theses a joy!',
          duty: 'Supervising Sciences seminars, Botanic Conservatory studies, and library research.',
          gossip: 'Students keep bringing iced matcha from THE ICON Bistro straight to the oak reading tables!',
          flirt: 'Care to co-chair today’s honors research showcase under the arches?',
          clout: 2,
        },
        {
          id: 'lunchlady-simone', role: 'staff', isLunchLady: true, name: 'Chef Simone (Bistro Lunch Lady)', roleLabel: 'Head Cafeteria Lunch Lady',
          x: 132.4, z: 31.6, y: 0.12, patrolR: 1.1, dressHex: '#8d3e42', trimHex: '#fff5eb', hairStyle: 'marie-updo',
          walkSpeed: 1.02,
          waypoints: [
            { x: 132.4, z: 31.6, pause: 5.2, workPose: 'cook', faceYaw: Math.PI },
            { x: 135.2, z: 31.6, pause: 4.0, workPose: 'serve', faceYaw: Math.PI },
            { x: 135.2, z: 28.6, pause: 3.0, workPose: 'converse', faceYaw: 0 },
          ],
          prompt: 'Chat with Lunch Lady Simone (Bistro)',
          msg: 'Eat up, sweetheart! Fresh roasted chicken salads, warm paninis, and fruit tarts are stocked right behind the glass!',
          duty: 'Prepping healthy salad bowls, hot student plates, and keeping everyone fed at THE ICON Bistro.',
          gossip: 'Prince Sebastian always asks for an extra warm honey-butter roll when he stops by after lecture!',
          flirt: 'I never let anyone leave my bistro line hungry — grab a plate anytime!',
          clout: 2,
        },
        {
          id: 'lunchlady-mireille', role: 'staff', isLunchLady: true, name: 'Mireille (Bistro Lunch Lady)', roleLabel: 'Bistro Salad & Pastry Lady',
          x: 137.8, z: 25.0, y: 0.12, patrolR: 1.3, dressHex: '#3f6e62', trimHex: '#fff8ef', hairStyle: 'romantic-bun',
          walkSpeed: 1.08,
          waypoints: [
            { x: 137.8, z: 25.0, pause: 4.0, workPose: 'work_station', faceYaw: 0 },
            { x: 142.2, z: 25.6, pause: 3.4, faceYaw: Math.PI * 0.5 },
            { x: 134.8, z: 29.2, pause: 3.2, workPose: 'serve', faceYaw: 0 },
          ],
          prompt: 'Talk with Lunch Lady Mireille (Bistro)',
          msg: 'Good afternoon! The 2F international flags look so festive today — pull up a chair with your classmates!',
          duty: 'Restocking fresh salads, clearing bistro oak tables, and chatting with students.',
          gossip: 'Word is the Dean invited the Royal Family for lunch at the communal tables later!',
          flirt: 'You always brighten the bistro whenever you walk through those glass doors.',
          clout: 1,
        },
        {
          id: 'uni-student-amelie', role: 'friend', isUniversityStudent: true, name: 'Amélie (Law Honors Student)', roleLabel: 'University Honors Student',
          x: 101.7, z: 9.8, y: 0.12, patrolR: 1.5, dressHex: '#8c3b55', trimHex: '#f6e7cf', hairStyle: 'regal-waves',
          walkSpeed: 1.24,
          waypoints: [
            { x: 101.7, z: 9.8, pause: 5.0, workPose: 'sit_read', yOverride: 0.12, rigOffsetY: -0.45, faceYaw: 0 },
            { x: 106.5, z: 16.5, pause: 0.8 },
            { x: 103.5, z: 29.2, pause: 4.5, workPose: 'sit_read', yOverride: 0.08, rigOffsetY: -0.45, faceYaw: Math.PI - 0.72 },
            { x: 106.5, z: 16.5, pause: 0.8 },
          ],
          prompt: 'Study with Amélie (University Student)',
          msg: 'Grab a seat at the oak study tables! Between Constitutional Law notes and Cherry Blossom breaks, campus life is the best.',
          duty: 'Taking honors law notes in Cathedral Library and relaxing under the Sakura Quad.',
          gossip: 'Wait until you see the new laptops & emerald seats in Amphithéâtre Royal!',
          flirt: 'Study date under the cherry blossoms after Prof. Morel’s class?',
          clout: 2,
        },
        {
          id: 'uni-student-theo', role: 'friend', isUniversityStudent: true, name: 'Théo (Architecture Student)', roleLabel: 'University Architecture Student',
          x: 136.3, z: 28.0, y: 0.12, patrolR: 1.6, dressHex: '#35536e', trimHex: '#e6d8c0', hairStyle: 'wavy-curtain-shag',
          walkSpeed: 1.28,
          waypoints: [
            { x: 136.3, z: 28.0, pause: 4.8, workPose: 'eat', yOverride: 0.12, rigOffsetY: -0.45, faceYaw: Math.PI },
            { x: 138.5, z: 20.5, pause: 1.0 },
            { x: 120.5, z: 20.5, pause: 1.0 },
            { x: 109.5, z: 26.0, pause: 3.8, workPose: 'converse', faceYaw: -0.72 },
            { x: 120.5, z: 20.5, pause: 0.8 },
            { x: 138.5, z: 20.5, pause: 0.8 },
          ],
          prompt: 'Talk with Théo (Architecture Student)',
          msg: 'Have you seen the parabolic stone vaults in the Cathedral Library?! And THE ICON Bistro paninis keep our whole studio alive!',
          duty: 'Sketching Cathedral vaults, grabbing lunch at THE ICON Bistro, and crossing Campus Ave.',
          gossip: 'Everyone says Queen Mother Célestine praised our new Octagonal Quad Fountain design!',
          flirt: 'Meet me by the cherry blossom fountain after class — I sketched something for you.',
          clout: 2, male: true,
        },
        {
          id: 'uni-student-zoe', role: 'friend', isUniversityStudent: true, name: 'Zoé (Journalism Student)', roleLabel: 'Campus Gazette Editor',
          x: 105.94, z: -35.7, y: 0.40, patrolR: 1.2, dressHex: '#63437a', trimHex: '#f5e4c8', hairStyle: 'riviera-bob',
          walkSpeed: 1.26,
          waypoints: [
            { x: 105.94, z: -35.7, pause: 6.0, workPose: 'sit_read', yOverride: 0.40, rigOffsetY: -0.45, faceYaw: -Math.PI * 0.5 },
            { x: 105.94, z: -32.8, pause: 0.6 },
            { x: 98.5, z: -33.0, pause: 1.2 },
            { x: 101.0, z: -33.0, pause: 2.5, workPose: 'read', faceYaw: 0 },
            { x: 105.94, z: -32.8, pause: 0.6 },
          ],
          prompt: 'Chat with Zoé (Campus Gazette)',
          msg: 'Typing up today’s front-page campus dispatch right from Tier 1! Every lecture with the Royal Family gets standing-room crowds.',
          duty: 'Covering Amphithéâtre Royal lectures and interviewing students across the Quad.',
          gossip: 'Rumour says the Royal Family is attending the next Honors Convocation on campus!',
          flirt: 'Care for an exclusive interview over matcha at THE ICON Bistro?',
          clout: 2,
        },
        {
          id: 'uni-student-raphael', role: 'friend', isUniversityStudent: true, name: 'Raphaël (Economics Student)', roleLabel: 'University Economics Student',
          x: 108.39, z: -41.3, y: 0.68, patrolR: 1.2, dressHex: '#284a40', trimHex: '#e4c982', hairStyle: 'slick-gala',
          walkSpeed: 1.24,
          waypoints: [
            { x: 108.39, z: -41.3, pause: 6.2, workPose: 'sit_read', yOverride: 0.68, rigOffsetY: -0.45, faceYaw: -Math.PI * 0.5 },
            { x: 108.39, z: -44.1, pause: 0.6 },
            { x: 98.5, z: -44.1, pause: 1.5, workPose: 'read', faceYaw: 0 },
            { x: 108.39, z: -44.1, pause: 0.6 },
          ],
          prompt: 'Talk with Raphaël (Economics Tier 2)',
          msg: 'Laptop charged, water bottle full, and Tier 2 gives the clearest view of the presentation screens!',
          duty: 'Studying Royal Economics in Amphithéâtre Royal Tier 2.',
          gossip: 'Chef Simone slipped extra rosemary fries onto my bistro tray at lunch today!',
          flirt: 'Save me a seat beside you for Friday’s diplomacy lecture?',
          clout: 2, male: true,
        },
        {
          id: 'uni-student-ines', role: 'friend', isUniversityStudent: true, name: 'Inès (Conservatory Music Student)', roleLabel: 'University Arts Student',
          x: 112.4, z: 7.2, y: 0.12, patrolR: 1.4, dressHex: '#b36b43', trimHex: '#fff4e3', hairStyle: 'marie-updo',
          walkSpeed: 1.22,
          waypoints: [
            { x: 112.4, z: 7.2, pause: 4.5, workPose: 'sofa', yOverride: 0.12, rigOffsetY: -0.45, faceYaw: -Math.PI * 0.5 },
            { x: 106.5, z: 16.5, pause: 0.8 },
            { x: 103.5, z: 26.0, pause: 3.8, workPose: 'converse', faceYaw: 0.72 },
            { x: 106.5, z: 16.5, pause: 0.8 },
          ],
          prompt: 'Chat with Inès (Conservatory Student)',
          msg: 'Listening to someone play the Concert Grand inside the sunlit Cathedral Library gives me chills!',
          duty: 'Practicing Chopin at the Conservatory Piano and relaxing under the Sakura trees.',
          gossip: 'Princess Aurélia applauded my piano rehearsal earlier this morning!',
          flirt: 'Play a duet with me on the Concert Grand later?',
          clout: 2,
        },
        // CORE ROYAL FAMILY MEMBERS (Attending both Royal Palace & Crown University + Town!)
        existingRosterNames['henri'] ? null : {
          id: 'royal-king-henri', role: 'friend', isRoyalFamily: true, name: 'King Henri IV', roleLabel: 'Sovereign of Riviera',
          x: 106.5, z: 23.0, y: 0.08, patrolR: 1.5, dressHex: '#1f2d4a', trimHex: '#e6c367', hairStyle: 'slick-gala',
          walkSpeed: 1.18,
          waypoints: [
            { x: 106.5, z: 23.0, pause: 4.5, workPose: 'converse', faceYaw: 0 },
            { x: 106.5, z: 16.4, pause: 1.0 },
            { x: 102.2, z: 7.4, pause: 4.5, workPose: 'read', faceYaw: 0 },
            { x: 106.5, z: 16.4, pause: 1.0 },
            { x: 109.5, z: 26.2, pause: 4.0, faceYaw: -Math.PI * 0.5 },
          ],
          prompt: 'Converse with King Henri IV',
          msg: 'Magnificent turnout on campus today! A strong kingdom begins with scholars, lively streets, and royal patronage at Crown University.',
          duty: 'Reviewing Crown University honors programs, addressing students, and overseeing the Royal Realm.',
          gossip: 'Your mother Célestine insisted on inspecting the new pink cherry blossoms in the Quad before dinner!',
          flirt: 'The entire Kingdom admires the grace you carry from the Palace to the University Quad.',
          clout: 4, male: true,
        },
        existingRosterNames['celestine'] ? null : {
          id: 'royal-queen-celestine', role: 'friend', isRoyalFamily: true, name: 'Queen Mother Célestine', roleLabel: 'Royal Matriarch',
          x: 109.2, z: 29.0, y: 0.08, patrolR: 1.4, dressHex: '#5c1f3d', trimHex: '#f0cf80', hairStyle: 'marie-updo',
          walkSpeed: 1.12,
          waypoints: [
            { x: 109.2, z: 29.0, pause: 4.4, workPose: 'converse', faceYaw: -0.72 },
            { x: 120.5, z: 20.5, pause: 0.8 },
            { x: 138.5, z: 20.5, pause: 0.8 },
            { x: 140.7, z: 26.2, pause: 4.5, workPose: 'eat', yOverride: 0.12, rigOffsetY: -0.45, faceYaw: 0 },
            { x: 138.5, z: 20.5, pause: 0.8 },
            { x: 120.5, z: 20.5, pause: 0.8 },
          ],
          prompt: 'Greet Queen Mother Célestine',
          msg: 'Darling! I came down to admire the Cherry Blossom Quad and sample Simone’s pastries at THE ICON Bistro — walk with me!',
          duty: 'Gracing Crown University events, mentoring students, and preserving royal traditions across Riviera Town.',
          gossip: 'Everyone on Campus Avenue stopped to wave as we strolled past the Cathedral Library!',
          flirt: 'You shine brighter than any diamond in the 4F Vault, my dear.',
          clout: 4,
        },
        existingRosterNames['sebastian'] ? null : {
          id: 'royal-prince-sebastian', role: 'friend', isRoyalFamily: true, name: 'Crown Prince Sebastian', roleLabel: 'Royal Heir & University Fellow',
          x: 105.94, z: -38.5, y: 0.40, patrolR: 1.3, dressHex: '#233c5c', trimHex: '#d4af55', hairStyle: 'wavy-curtain-shag',
          walkSpeed: 1.28,
          waypoints: [
            { x: 105.94, z: -38.5, pause: 5.5, workPose: 'sit_read', yOverride: 0.40, rigOffsetY: -0.45, faceYaw: -Math.PI * 0.5 },
            { x: 105.94, z: -33.0, pause: 0.6 },
            { x: 98.2, z: -33.0, pause: 0.8 },
            { x: 96.2, z: -38.5, pause: 0.8 },
            { x: 94.0, z: -38.5, pause: 1.0 },
            { x: 94.0, z: -19.2, pause: 2.8, faceYaw: Math.PI },
            { x: 94.0, z: -38.5, pause: 0.8 },
            { x: 98.2, z: -33.0, pause: 0.8 },
            { x: 105.94, z: -33.0, pause: 0.6 },
          ],
          prompt: 'Talk with Crown Prince Sebastian',
          msg: 'Caught me taking notes in Amphithéâtre Royal! Want to grab espresso at THE ICON Bistro or invite the whole crew out?',
          duty: 'Attending Crown University diplomacy seminars, jogging Campus Avenue, and representing the Palace.',
          gossip: 'Half the economics class tried to trade seats just to sit beside royalty in Tier 1!',
          flirt: 'Race me down the Riviera Promenade after lecture?',
          clout: 3, male: true,
        },
        existingRosterNames['aurelia'] ? null : {
          id: 'royal-princess-aurelia', role: 'friend', isRoyalFamily: true, name: 'Princess Aurélia', roleLabel: 'Royal Sister & Conservatory Patron',
          x: 105.2, z: 11.4, y: 0.12, patrolR: 1.4, dressHex: '#a34868', trimHex: '#f8e6c8', hairStyle: 'romantic-bun',
          walkSpeed: 1.22,
          waypoints: [
            { x: 105.2, z: 11.4, pause: 4.5, workPose: 'sit_read', yOverride: 0.12, rigOffsetY: -0.45, faceYaw: 0 },
            { x: 110.2, z: 7.4, pause: 3.4, faceYaw: -Math.PI * 0.5 },
            { x: 106.5, z: 16.5, pause: 0.8 },
            { x: 106.5, z: 22.8, pause: 3.5, faceYaw: 0 },
            { x: 106.5, z: 16.5, pause: 0.8 },
          ],
          prompt: 'Walk with Princess Aurélia',
          msg: 'The Cathedral Library ceiling and halo lights look straight out of a dream! Come study or stroll the Sakura Quad with me.',
          duty: 'Sponsoring the Conservatory Piano recitals, reading in the Cathedral Library, and mingling with students.',
          gossip: 'Wait until you hear the students chatting on Campus Avenue — everyone loves the new Quad!',
          flirt: 'Having family on campus makes every lecture twice as fun!',
          clout: 3,
        },
        // ROAD & BOULEVARD PEDESTRIANS (Walking sidewalks, greeting & talking to each other!)
        {
          id: 'ped-boulevard-camille', role: 'citizen', name: 'Camille (Boulevard Walker)', roleLabel: 'Capital Pedestrian',
          x: -22.0, z: 2.7, y: 0.0, patrolR: 2.0, dressHex: '#4f6d8a', trimHex: '#f6ebd9', hairStyle: 'riviera-bob',
          walkSpeed: 1.28,
          waypoints: [
            { x: -22.0, z: 2.7, pause: 2.0 },
            { x: 18.0, z: 2.7, pause: 2.2 },
            { x: 56.0, z: 2.7, pause: 2.4 },
            { x: 18.0, z: 2.7, pause: 1.6 },
          ],
          prompt: 'Chat with Pedestrian Camille',
          msg: 'What a gorgeous walk along Royal Boulevard! So many friends out strolling and catching up on the sidewalks today.',
          duty: 'Taking daily walks past the Royal Château Gates toward Campus Boulevard.',
          gossip: 'I just saw two university students waving at the King right by the crosswalk!',
          flirt: 'Care to walk a block together under the avenue trees?',
          clout: 1, isCitizen: true,
        },
        {
          id: 'ped-boulevard-marc', role: 'citizen', name: 'Marc (Campus Avenue Walker)', roleLabel: 'Campus Pedestrian',
          x: 90.0, z: 16.6, y: 0.0, patrolR: 2.0, dressHex: '#5c4d3c', trimHex: '#e6d7c1', hairStyle: 'slick-gala',
          walkSpeed: 1.32,
          waypoints: [
            { x: 90.0, z: 16.6, pause: 2.0 },
            { x: 122.0, z: 16.6, pause: 2.2 },
            { x: 122.0, z: 21.8, pause: 2.0 },
            { x: 90.0, z: 21.8, pause: 2.0 },
          ],
          prompt: 'Chat with Pedestrian Marc',
          msg: 'Campus Avenue is always lively — students heading between THE ICON Bistro, High School, and the Sakura Quad!',
          duty: 'Walking the Campus & Hotel district sidewalks and chatting with neighbors.',
          gossip: 'THE ICON Bistro’s international flag balcony looks amazing from across the avenue!',
          flirt: 'Walking beats driving when the Riviera breeze feels this good!',
          clout: 1, male: true, isCitizen: true,
        },
        {
          id: 'ped-west-sophie', role: 'citizen', name: 'Sophie (Elmwood Stroller)', roleLabel: 'Suburban Pedestrian',
          x: -67.0, z: 16.6, y: 0.0, patrolR: 2.0, dressHex: '#94546e', trimHex: '#f9eedf', hairStyle: 'regal-waves',
          walkSpeed: 1.24,
          waypoints: [
            { x: -67.0, z: 16.6, pause: 2.2 },
            { x: -116.0, z: 16.6, pause: 2.4 },
            { x: -116.0, z: 21.8, pause: 2.0 },
            { x: -67.0, z: 21.8, pause: 2.0 },
          ],
          prompt: 'Greet Sophie on Willow Creek Road',
          msg: 'Just out for an afternoon walk toward Wallflour Bakery — stop by if you smell fresh croissants!',
          duty: 'Strolling Willow Creek sidewalks between Elmwood, Oakridge, and the shops.',
          gossip: 'Neighbors were chatting outside Marché Royale for ten minutes straight earlier!',
          flirt: 'Walking past the pink bakery awning always puts me in a great mood.',
          clout: 1, isCitizen: true,
        },
        {
          id: 'ped-promenade-luc', role: 'citizen', name: 'Luc (Riviera Promenade)', roleLabel: 'Waterfront Walker',
          x: -32.0, z: 44.8, y: 0.0, patrolR: 2.0, dressHex: '#2f637a', trimHex: '#f4ecd8', hairStyle: 'wavy-curtain-shag',
          walkSpeed: 1.30,
          waypoints: [
            { x: -32.0, z: 44.8, pause: 2.4 },
            { x: 24.0, z: 44.8, pause: 2.6 },
            { x: 86.0, z: 44.8, pause: 2.4 },
            { x: 24.0, z: 44.8, pause: 2.0 },
          ],
          prompt: 'Talk with Luc on Beach Promenade',
          msg: 'Seeing the 39m Royal Superyacht anchored out on the bay makes this promenade walk unbeatable!',
          duty: 'Walking the Mediterranean beachfront promenade from Paloma Beach Club to Villa Azure.',
          gossip: 'Everyone’s talking about the sunset beach parties near the marina pier!',
          flirt: 'Walk down toward the yacht pier with me?',
          clout: 1, male: true, isCitizen: true,
        },
        {
          id: 'ped-civic-elise', role: 'citizen', name: 'Élise (Civic Plaza Walker)', roleLabel: 'West District Pedestrian',
          x: -156.0, z: 16.6, y: 0.0, patrolR: 2.0, dressHex: '#4b6e56', trimHex: '#f5ebd8', hairStyle: 'romantic-bun',
          walkSpeed: 1.25,
          waypoints: [
            { x: -156.0, z: 16.6, pause: 2.2 },
            { x: -198.0, z: 16.6, pause: 2.4 },
            { x: -198.0, z: 21.8, pause: 2.0 },
            { x: -156.0, z: 21.8, pause: 2.0 },
          ],
          prompt: 'Chat with Élise near the Roundabouts',
          msg: 'Between Crown Bank, Lumina Salon, and the Public Library, this plaza always has friends catching up!',
          duty: 'Walking the West Civic roundabouts between the Library, Salon, and Gym.',
          gossip: 'Saw Natalia heading into Lumina Salon for a blowout an hour ago!',
          flirt: 'Lovely seeing royalty strolling the west boulevards too!',
          clout: 1, isCitizen: true,
        },
        {
          id: 'ped-east-damien', role: 'citizen', name: 'Damien (Montieri Walk)', roleLabel: 'East Boulevard Walker',
          x: 122.0, z: 16.6, y: 0.0, patrolR: 2.0, dressHex: '#3f3d56', trimHex: '#e6c67c', hairStyle: 'marie-updo',
          walkSpeed: 1.28,
          waypoints: [
            { x: 122.0, z: 16.6, pause: 2.2 },
            { x: 173.5, z: 16.6, pause: 2.4 },
            { x: 173.5, z: 21.8, pause: 2.2 },
            { x: 122.0, z: 21.8, pause: 2.0 },
          ],
          prompt: 'Chat with Damien outside Montieri',
          msg: 'Walking past Grand Hôtel Montieri and heading toward Riviera Grand Cinema for the evening show!',
          duty: 'Strolling between Campus Avenue, Grand Hôtel Montieri, and Cinema District.',
          gossip: 'Club Couronne’s laser floor gets packed right after the Cinema premiere lets out!',
          flirt: 'Want to catch the late film after grabbing bistro coffee?',
          clout: 1, male: true, isCitizen: true,
        },
        // AUTONOMOUS VENUE PATRONS ACROSS ALL SOCIAL PLACES
        {
          id: 'patron-bakery-chloe', role: 'citizen', name: 'Chloé (Bakery Regular)', roleLabel: 'Patisserie Guest',
          x: -81.0, z: 39.2, y: 0.12, patrolR: 1.2, dressHex: '#d67c92', trimHex: '#fff6ee', hairStyle: 'romantic-bun',
          walkSpeed: 1.05,
          waypoints: [
            { x: -81.0, z: 39.2, pause: 4.5, workPose: 'eat', yOverride: 0.12, rigOffsetY: -0.45, faceYaw: Math.PI },
            { x: -75.5, z: 40.8, pause: 2.4 },
            { x: -70.6, z: 41.15, pause: 4.0, workPose: 'converse', faceYaw: -Math.PI * 0.5 },
            { x: -75.5, z: 40.8, pause: 1.2 },
          ],
          prompt: 'Chat with Chloé at Wallflour Bakery',
          msg: 'I come to Wallflour & Maison Brioche every day for strawberry macarons and honey cake in the Bumblebee Glasshouse!',
          duty: 'Enjoying afternoon tea and scones at Wallflour Bakery.',
          gossip: 'The 2F tasting loft smells like warm butter croissants all afternoon!',
          flirt: 'Save yourself a seat at the gingham tea table!',
          clout: 1, isCitizen: true,
        },
        {
          id: 'patron-pizzeria-luca', role: 'citizen', name: 'Luca (Pizzeria Diner)', roleLabel: 'Palazzo Napoli Regular',
          x: -142.6, z: 40.7, y: 0.12, patrolR: 1.1, dressHex: '#8d3629', trimHex: '#f6ebd6', hairStyle: 'wavy-curtain-shag',
          walkSpeed: 1.1,
          waypoints: [
            { x: -142.6, z: 40.7, pause: 5.5, workPose: 'eat', yOverride: 0.12, rigOffsetY: -0.45, faceYaw: Math.PI * 0.5 },
            { x: -138.1, z: 38.8, pause: 3.5, workPose: 'converse', faceYaw: Math.PI },
          ],
          prompt: 'Chat with Luca at Palazzo Napoli',
          msg: 'Best wood-fired Margherita in Riviera Town — nothing beats eating a hot slice right out of the brick oven!',
          duty: 'Dining in the red leather booths at Palazzo Napoli Pizza Place.',
          gossip: 'The truffle pizza sells out before midnight when Club Couronne lets out!',
          flirt: 'Share a brick-oven pie with me?',
          clout: 1, male: true, isCitizen: true,
        },
        {
          id: 'patron-school-emilie', role: 'citizen', name: 'Émilie (High School Scholar)', roleLabel: 'High School Senior',
          x: 82.8, z: 10.6, y: 0.12, patrolR: 1.0, dressHex: '#314f75', trimHex: '#f4e4c4', hairStyle: 'regal-waves',
          walkSpeed: 1.12,
          waypoints: [
            { x: 82.8, z: 10.6, pause: 4.5, workPose: 'read', faceYaw: Math.PI },
            { x: 76.8, z: 10.6, pause: 4.0, workPose: 'paint', faceYaw: Math.PI },
          ],
          prompt: 'Talk with Émilie (High School)',
          msg: 'Working on my honors canvas right before AP History starts at Académie Couronne!',
          duty: 'Studying and painting in the High School fine-arts wing.',
          gossip: 'Headmistress Laurent is handing out gold ribbons at assembly today!',
          flirt: 'Think my Riviera landscape painting could win first prize?',
          clout: 1, isCitizen: true,
        },
        {
          id: 'patron-primary-mila', role: 'citizen', ageGroup: 'child', name: 'Mila (Primary Pupil)', roleLabel: 'Primary Academy Pupil',
          x: -234.5, z: 30.8, y: 0.12, patrolR: 1.0, dressHex: '#c96f8b', trimHex: '#fff5eb', hairStyle: 'riviera-bob',
          walkSpeed: 1.15,
          waypoints: [
            { x: -234.5, z: 30.8, pause: 4.2, workPose: 'sit_read', yOverride: 0.12, rigOffsetY: -0.45, faceYaw: Math.PI },
            { x: -232.0, z: 33.4, pause: 3.4, workPose: 'play_kid', faceYaw: 0 },
          ],
          prompt: 'Wave at Mila (Primary Academy)',
          msg: 'Look Princess!! I drew the whole Versailles Palace and your yellow superyacht in art class today!',
          duty: 'Reading picture books and painting in Royal Primary Academy.',
          gossip: 'Recess on the junior playground slides is right after story time!',
          flirt: 'I want to grow up and go to Crown University too!',
          clout: 1, isCitizen: true,
        },
        {
          id: 'patron-library-gabriel', role: 'citizen', name: 'Gabriel (Library Scholar)', roleLabel: 'Public Library Reader',
          x: -203.02, z: 32.2, y: 0.12, patrolR: 1.0, dressHex: '#4f3a2c', trimHex: '#e6d3b3', hairStyle: 'slick-gala',
          walkSpeed: 1.08,
          waypoints: [
            { x: -203.02, z: 32.2, pause: 5.5, workPose: 'sit_read', yOverride: 0.12, rigOffsetY: -0.45, faceYaw: Math.PI * 0.5 },
            { x: -205.0, z: 34.6, pause: 3.8, workPose: 'read', faceYaw: Math.PI },
          ],
          prompt: 'Chat with Gabriel (Public Library)',
          msg: 'Quiet oak tables and illuminated Kingdom chronicles — the Grand Royal Public Library is pure peace.',
          duty: 'Researching Kingdom archives at the Public Library.',
          gossip: 'Wait until you visit the Cathedral Library over at Crown University too!',
          flirt: 'Pull up a velvet chair if you want quiet study company.',
          clout: 1, male: true, isCitizen: true,
        },
        {
          id: 'patron-salon-natalia', role: 'citizen', name: 'Natalia (Salon Guest)', roleLabel: 'Lumina Spa Patron',
          x: -204.2, z: 10.4, y: 0.12, patrolR: 1.0, dressHex: '#b34f72', trimHex: '#fff2e6', hairStyle: 'marie-updo',
          walkSpeed: 1.05,
          waypoints: [
            { x: -204.2, z: 10.4, pause: 5.0, workPose: 'powder', yOverride: 0.12, rigOffsetY: -0.46, faceYaw: Math.PI },
            { x: -198.2, z: 8.2, pause: 4.5, workPose: 'sofa', yOverride: 0.12, rigOffsetY: -0.46, faceYaw: -Math.PI * 0.5 },
          ],
          prompt: 'Gossip with Natalia (Lumina Salon)',
          msg: 'Rosewater facials and silk blowouts at Lumina Beauty Salon — never miss my Tuesday glam appointment!',
          duty: 'Getting pampered at Lumina Beauty Salon & Spa.',
          gossip: 'Everyone’s booking appointments ahead of the Grand Royal Ball!',
          flirt: 'Your hair already looks flawless — what is your secret?',
          clout: 1, isCitizen: true,
        },
        {
          id: 'patron-gym-alex', role: 'citizen', name: 'Alex (Gym Athlete)', roleLabel: 'Athletic Club Member',
          x: -170.2, z: 33.8, y: 0.12, patrolR: 1.0, dressHex: '#254a63', trimHex: '#7ad3f0', hairStyle: 'wavy-curtain-shag',
          outfitId: 'equestrian-tailored', walkSpeed: 1.25,
          waypoints: [
            { x: -170.2, z: 33.8, pause: 5.5, workPose: 'workout', yOverride: 0.28, faceYaw: Math.PI },
            { x: -167.2, z: 31.4, pause: 3.6, workPose: 'curtsy', faceYaw: Math.PI },
          ],
          prompt: 'Chat with Alex (Couronne Gym)',
          msg: 'Clocking five kilometers on the Couronne Athletic Club treadmill before hitting the Campus Track!',
          duty: 'Training cardio & Pilates inside Couronne Athletic Club.',
          gossip: 'Coach Julien says the east tennis courts are open all afternoon!',
          flirt: 'Race you on the treadmills next?',
          clout: 1, male: true, isCitizen: true,
        },
        {
          id: 'patron-market-pauline', role: 'citizen', name: 'Pauline (Market Shopper)', roleLabel: 'Marché Royale Shopper',
          x: -111.0, z: 38.8, y: 0.12, patrolR: 1.2, dressHex: '#2f6b50', trimHex: '#f6ebd5', hairStyle: 'romantic-bun',
          walkSpeed: 1.12,
          waypoints: [
            { x: -111.0, z: 38.8, pause: 3.6, workPose: 'work_station', faceYaw: Math.PI },
            { x: -114.6, z: 37.8, pause: 3.4, faceYaw: Math.PI },
            { x: -114.6, z: 41.2, pause: 3.4, workPose: 'converse', faceYaw: 0 },
          ],
          prompt: 'Chat with Pauline (Marché Royale)',
          msg: 'Picking up farm strawberries, artisanal cheeses, and chilled sparkling cider at Marché Royale!',
          duty: 'Grocery shopping along the fresh produce & beverage aisles.',
          gossip: 'Fresh Greenfields Farm berries just arrived in the produce aisle!',
          flirt: 'I never leave here without a bottle of celebratory bubbly.',
          clout: 1, isCitizen: true,
        },
        {
          id: 'patron-boutique-serena', role: 'citizen', name: 'Serena (Mall Fashionista)', roleLabel: 'Galerie Royale 1F Shopper',
          x: 103.2, z: 39.8, y: 0.14, mallFloor: 1, patrolR: 1.2, dressHex: '#7d3b5c', trimHex: '#f4d482', hairStyle: 'regal-waves',
          walkSpeed: 1.12,
          waypoints: [
            { x: 103.2, z: 39.8, pause: 3.4, faceYaw: Math.PI * 0.5 },
            { x: 106.8, z: 40.5, pause: 2.8, workPose: 'converse', faceYaw: -Math.PI * 0.5 },
            { x: 110.2, z: 40.5, pause: 0.6 },
            { x: 112.4, z: 40.5, pause: 3.2, workPose: 'powder', faceYaw: Math.PI * 0.5 },
            { x: 110.2, z: 40.5, pause: 0.6 },
            { x: 106.8, z: 40.5, pause: 0.6 },
          ],
          prompt: 'Chat with Serena (1F Galerie Royale)',
          msg: 'This 4-storey mall has everything — 1F designer gowns & jewelry, 2F gourmet market, 3F salon, and 4F boba & cinema!',
          duty: 'Shopping handbags at Maison Royale and sampling rose oud perfume at Aura Cosmetics.',
          gossip: 'Watch the panoramic glass elevator rise up to the 4F Skylight Food Court!',
          flirt: 'Let us hit the 4F neon photo booth together after browsing 1F jewelry!',
          clout: 1, isCitizen: true,
        },
        {
          id: 'mall-shopper-chloe', role: 'citizen', name: 'Chloé (Arcade & Cinema Fan)', roleLabel: '4F Mall Entertainment Guest',
          x: 112.75, z: 35.6, y: 11.54, mallFloor: 4, patrolR: 1.1, dressHex: '#5e2366', trimHex: '#7ce7ff', hairStyle: 'french-braid',
          walkSpeed: 1.16,
          waypoints: [
            { x: 112.75, z: 35.6, pause: 4.0, workPose: 'work_station', faceYaw: Math.PI },
            { x: 114.2, z: 37.6, pause: 3.0, workPose: 'stargaze', faceYaw: Math.PI * 0.5 },
            { x: 112.0, z: 37.6, pause: 0.5 },
            { x: 112.3, z: 42.6, pause: 0.4 },
            { x: 113.5, z: 42.6, pause: 4.5, workPose: 'sofa', yOverride: 11.54, rigOffsetY: -0.50, faceYaw: Math.PI * 0.5 },
            { x: 112.3, z: 42.6, pause: 0.4 },
            { x: 112.0, z: 37.6, pause: 0.5 },
          ],
          prompt: 'Hang Out with Chloé (4F Arcade & Cinema)',
          msg: 'I just beat the high score at Starlight Arcade and grabbed caramel butter popcorn outside the Boutique Cinema!',
          duty: 'Playing retro arcade cabinets, snapping neon photo strips, and catching matinees on 4F.',
          gossip: 'The 4F Food Court brown sugar boba pairs dangerously well with cinema popcorn!',
          flirt: 'Player Two slot is open anytime, Your Highness!',
          clout: 1, isCitizen: true,
        },
        {
          id: 'patron-cinema-julian', role: 'citizen', name: 'Julian (Cinema Buff)', roleLabel: 'Grand Cinema Patron',
          x: 173.5, z: 9.2, y: 0.12, patrolR: 1.0, dressHex: '#5c182a', trimHex: '#e6c373', hairStyle: 'slick-gala',
          walkSpeed: 1.15,
          waypoints: [
            { x: 173.5, z: 9.2, pause: 5.5, workPose: 'sofa', yOverride: 0.12, rigOffsetY: -0.46, faceYaw: 0 },
            { x: 175.0, z: 7.0, pause: 3.2, workPose: 'eat', faceYaw: Math.PI },
          ],
          prompt: 'Chat with Julian (Grand Cinema)',
          msg: 'Caramel butter popcorn and the Riviera Premiere on the big screen — best night in town!',
          duty: 'Watching Riviera Gala film screenings inside Grand Public Cinema.',
          gossip: 'Wait until you see the Palace Gardens cameo in tonight’s royal romance film!',
          flirt: 'Want to split a large butter caramel popcorn box?',
          clout: 1, male: true, isCitizen: true,
        },
        {
          id: 'patron-club-roxanne', role: 'citizen', name: 'Roxanne (VIP Clubber)', roleLabel: 'Club Couronne VIP',
          x: 133.6, z: 39.6, y: 0.12, patrolR: 1.0, dressHex: '#5a1e63', trimHex: '#ff96e0', hairStyle: 'riviera-bob',
          walkSpeed: 1.2,
          waypoints: [
            { x: 133.6, z: 39.6, pause: 6.0, workPose: 'club_dance', faceYaw: Math.PI },
            { x: 131.5, z: 38.2, pause: 3.4, workPose: 'converse', faceYaw: 0 },
          ],
          prompt: 'Dance with Roxanne (Club Couronne)',
          msg: 'The chandelier lasers and bass inside Club Couronne Privé never disappoint — come dance with us!',
          duty: 'Dancing under the neon lasers and sipping champagne at Club Couronne Privé.',
          gossip: 'Half the VIP lounge is heading straight to the Yacht Helipad Gala after midnight!',
          flirt: 'You own this dancefloor the second you walk in!',
          clout: 2, isCitizen: true,
        },
        {
          id: 'patron-hotel-elena', role: 'citizen', name: 'Elena (Montieri VIP Guest)', roleLabel: 'Hôtel Montieri Guest',
          x: 138.0, z: 9.8, y: 0.14, hotelFloor: 1, patrolR: 1.3, dressHex: '#4f5d7a', trimHex: '#f5e2ba', hairStyle: 'marie-updo',
          walkSpeed: 1.12,
          waypoints: [
            { x: 138.0, z: 9.8, pause: 4.5, workPose: 'converse', faceYaw: Math.PI * 0.5 },
            { x: 141.5, z: 10.6, pause: 4.0, workPose: 'read', faceYaw: 0 },
          ],
          prompt: 'Chat with Elena (Hôtel Montieri)',
          msg: 'Grand Hôtel Montieri’s lobby fountain and 3F Sky Bar have the finest views in Riviera Capital!',
          duty: 'Enjoying luxury stays at Grand Hôtel Montieri Paris.',
          gossip: 'A chauffeur fleet pulled up outside the lobby portico just twenty minutes ago!',
          flirt: 'Join me up on the 3F Sky Bar terrace later for sunset!',
          clout: 2, isCitizen: true,
        },
      ].filter(Boolean).forEach(function (npc, idx) {
        const isMaleNpc = Boolean(npc.male);
        const ageGrp = npc.ageGroup || 'adult';
        const npcRole = npc.role || 'staff';
        const isCasualAuto = !npc.outfitId && (npcRole === 'citizen' || npcRole === 'friend');
        const skinPool = ['warm-olive', 'alabaster', 'peach-ivory', 'porcelain', 'espresso', 'caramel'];
        const femOutfitPool = [
          'boho-ivory-maxi',
          'shearling-flare-jeans',
          'argyle-mini-bolero',
          'grunge-stripe-shorts',
          'midnight-butterfly-flares',
          'cobalt-floral-sundress',
          'plaid-tiecrop-widejeans',
          'riviera-resort-midi',
          'parisian-trench-chic',
          'riviera-crop-skirt',
        ];
        const femHairPool = [
          'boho-half-tendrils',
          'sleek-tucked-bob',
          'twin-buns-curled',
          'messy-high-halfbun',
          'glossy-spiral-curls',
          'regal-waves',
          'honey-curtain-shag',
        ];
        const femHairColPool = ['espresso-dark', 'golden-blonde', 'ginger-copper', 'raven-noir', 'chestnut', 'honey'];
        const femShoePool = ['riviera-sandals', 'ivory-slippers', 'white-lace-boots', 'thigh-boots', 'strappy-heels', 'chunky-sneakers'];
        const mascOutfitPool = ['chore-jacket-widejeans', 'parisian-trench-chic', 'equestrian-tailored'];
        const chosenOutfit = npc.outfitId || (
          isMaleNpc
            ? (isCasualAuto ? mascOutfitPool[idx % mascOutfitPool.length] : 'equestrian-tailored')
            : (isCasualAuto ? femOutfitPool[idx % femOutfitPool.length] : 'riviera-resort-midi')
        );
        const chosenHair = npc.hairStyle || (isMaleNpc ? 'male-curl-fringe' : femHairPool[idx % femHairPool.length]);
        const chosenHairCol = isCasualAuto ? femHairColPool[idx % femHairColPool.length] : undefined;
        const chosenSkin = isCasualAuto ? skinPool[idx % skinPool.length] : undefined;
        const chosenFacialHair = isMaleNpc ? (idx % 3 === 0 ? 'goatee-stache' : idx % 3 === 1 ? 'light-stubble' : 'none') : 'none';
        const chosenShoes = isCasualAuto ? (isMaleNpc ? 'chunky-sneakers' : femShoePool[idx % femShoePool.length]) : undefined;
        const npcBody = isMaleNpc
          ? { bodyType: 'tailored-masc', sliders: { height: 1.03, shoulders: 1.12, waist: 0.92, hips: 0.90, bust: 0.72 } }
          : { sliders: { height: 0.98 } };
        const mesh = P.buildRoyalCharacterMesh(
          {
            body: npcBody,
            look: {
              gender: isMaleNpc ? 'male' : 'female',
              hairStyle: chosenHair,
              hairColor: chosenHairCol,
              skinTone: chosenSkin,
              facialHair: chosenFacialHair,
            },
            wardrobe: { outfitId: chosenOutfit, themeId: 'signature' },
            accessories: chosenShoes ? { shoes: chosenShoes } : undefined,
          },
          {
            name: npc.id,
            role: npcRole,
            ageGroup: ageGrp,
            gender: isMaleNpc ? 'male' : 'female',
            dressHex: isCasualAuto ? undefined : npc.dressHex,
            trimHex: isCasualAuto ? undefined : npc.trimHex,
            showPlumbob: false,
          }
        );
        mesh.root.position.set(npc.x, npc.y, npc.z);
        if (typeof npc.stationaryYaw === 'number') {
          mesh.root.rotation.y = npc.stationaryYaw;
        } else if (Array.isArray(npc.waypoints) && npc.waypoints[0] && typeof npc.waypoints[0].faceYaw === 'number') {
          mesh.root.rotation.y = npc.waypoints[0].faceYaw;
        }
        tagActorMesh(mesh.root, npc.id);
        scene.add(mesh.root);
        const isMed = Boolean(
          npc.isMedicalStaff ||
            npc.role === 'doctor' ||
            npc.role === 'nurse' ||
            npc.role === 'surgeon' ||
            npc.role === 'anesthesiologist' ||
            npc.role === 'er_doctor'
        );
        const isCit = Boolean(npc.isCitizen || npc.role === 'citizen');
        const actCat = npc.role === 'friend' ? 'friend' : isMed ? 'medical' : isCit ? 'citizen' : 'staff';
        const firstWp = Array.isArray(npc.waypoints) && npc.waypoints.length >= 2 ? npc.waypoints[0] : null;
        actors.push({
          id: npc.id,
          role: npc.role || 'staff',
          ageGroup: ageGrp,
          actorCategory: actCat,
          name: npc.name,
          roleLabel: npc.roleLabel || 'Riviera Resident',
          homeX: npc.x,
          homeY: npc.y,
          origHomeY: npc.y,
          homeZ: npc.z,
          patrolR: npc.patrolR,
          walkSpeed: npc.walkSpeed || 1.28,
          stationaryPose: npc.stationaryPose || null,
          stationaryYaw: typeof npc.stationaryYaw === 'number' ? npc.stationaryYaw : 0,
          rigOffsetY: npc.rigOffsetY,
          occupiesSpotId: npc.occupiesSpotId || null,
          vacatePos: npc.vacatePos || null,
          waypoints: Array.isArray(npc.waypoints) && npc.waypoints.length >= 2 ? npc.waypoints : null,
          wpIndex: firstWp ? 1 : 0,
          pauseTimer: firstWp && firstWp.workPose ? (firstWp.pause || 4.0) : (0.4 + (idx % 5) * 0.55),
          stuckTimer: 0,
          curSpeed: 0,
          phase: idx * 1.9,
          mesh: mesh,
          prompt: npc.prompt,
          greetLine: npc.msg,
          dutyLine: npc.duty,
          gossipLine: npc.gossip,
          flirtLine: npc.flirt,
          clout: npc.clout || 1,
          hotelFloor: typeof npc.hotelFloor === 'number' ? npc.hotelFloor : null,
          mallFloor: typeof npc.mallFloor === 'number' ? npc.mallFloor : null,
          hospitalFloor: npc.hospitalFloor || null,
          isMedicalStaff: isMed,
          isCitizen: isCit,
          isUniversityFaculty: Boolean(npc.isUniversityFaculty),
          isLunchLady: Boolean(npc.isLunchLady),
          isUniversityStudent: Boolean(npc.isUniversityStudent),
          isRoyalFamily: Boolean(npc.isRoyalFamily),
          chatCooldown: (idx % 5) * 2.0,
          chatTimer: 0,
          chatPartner: null,
          isTalking: false,
          onInteract: function () {
            g.needs.fun = Math.min(100, (g.needs.fun || 85) + 10);
            g.needs.composure = Math.min(100, (g.needs.composure || 85) + 6);
            if (g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + (npc.clout || 1));
          },
        });
      });

      // Ensure every mobile NPC without explicit waypoints uses crisp straight corridor/plaza segments (never circular loops)
      actors.forEach(function (act, idx) {
        if (act.patrolR > 0 && (!Array.isArray(act.waypoints) || act.waypoints.length < 2)) {
          const span = Math.max(2.6, act.patrolR * 2.4);
          act.waypoints = [
            { x: act.homeX, z: act.homeZ, pause: 2.8 },
            { x: act.homeX + span, z: act.homeZ, pause: 2.4 },
            { x: act.homeX + span, z: act.homeZ + span * 0.75, pause: 2.6 },
            { x: act.homeX, z: act.homeZ + span * 0.75, pause: 2.4 },
          ];
          act.wpIndex = 1;
          act.walkSpeed = act.walkSpeed || 1.26;
          act.pauseTimer = 0.5 + (idx % 4) * 0.6;
          act.stuckTimer = 0;
          act.curSpeed = 0;
        }
      });

      // Camera Controller with Double-Tap Focus + Top-Down Mode
      let floorMode = 'auto';
      const camCtrl = window.CrownCamera.createController(camera, renderer.domElement, g.world, function () {
        camCtrl.resetCamera(playerCtrl.actor.root.rotation.y);
        g.toast('Focused on Princess');
      });
      camCtrl.update(0.016, playerCtrl.actor.root.position, castle.groundHeightAt, true);
      castle.updateCutaway(playerCtrl.actor.root.position, floorMode, camera.position);

      if (window.CrownNeeds) {
        window.CrownNeeds.ensureNeeds(g);
      }

      // -----------------------------------------------------------
      // HUD OVERLAYS (Step 5: Zone Pill + Floor Switcher + Collapsible Dock)
      // -----------------------------------------------------------
      const topBar = document.createElement('div');
      topBar.className = 'world-topbar';

      const hudLeft = document.createElement('div');
      hudLeft.className = 'world-hud-left';

      const clockPill = document.createElement('div');
      clockPill.className = 'world-pill world-clock-pill';
      clockPill.style.cursor = 'pointer';
      clockPill.title = 'Tap for Weekly Calendar & Schedule';
      const timeSpan = document.createElement('span');
      timeSpan.style.fontWeight = '700';
      const moneySpan = document.createElement('span');
      moneySpan.className = 'world-pill-gold';
      clockPill.appendChild(timeSpan);
      clockPill.appendChild(document.createTextNode(' · '));
      clockPill.appendChild(moneySpan);
      clockPill.addEventListener('click', function () {
        const dNum = g.world.day || 1;
        const wkNum = window.CrownSave && typeof window.CrownSave.getWeekNumber === 'function'
          ? window.CrownSave.getWeekNumber(dNum)
          : Math.floor((dNum - 1) / 7) + 1;
        const wkDay = formatWeekday(dNum);
        const isWknd = ((dNum - 1) % 7) >= 5;
        g.toast('Week ' + wkNum + ' · ' + wkDay + ' · ' + formatClock(g.world.hour || 10.5) + (isWknd ? ' (Weekend · Leisure & 24/7 Hospital)' : ' (Weekday · Schools, Uni & Hospital Active)'));
      });

      const zonePill = document.createElement('div');
      zonePill.className = 'world-pill world-zone-pill';
      const zoneSpan = document.createElement('span');
      zoneSpan.style.overflow = 'hidden';
      zoneSpan.style.textOverflow = 'ellipsis';
      zonePill.appendChild(zoneSpan);

      hudLeft.appendChild(clockPill);
      hudLeft.appendChild(zonePill);

      const topActions = document.createElement('div');
      topActions.className = 'world-top-actions';
      const btnCareer = document.createElement('button');
      btnCareer.type = 'button';
      btnCareer.className = 'world-btn-sm';
      btnCareer.textContent = 'Career';

      const btnSave = document.createElement('button');
      btnSave.type = 'button';
      btnSave.className = 'world-btn-sm';
      btnSave.textContent = 'Save';
      btnSave.addEventListener('click', function () {
        if (window.CrownSave) window.CrownSave.save(false);
      });

      const btnCommands = document.createElement('button');
      btnCommands.type = 'button';
      btnCommands.className = 'world-btn-sm';
      btnCommands.textContent = 'Call & Cmds';

      const btnMenu = document.createElement('button');
      btnMenu.type = 'button';
      btnMenu.className = 'world-btn-sm';
      btnMenu.textContent = 'Menu';
      btnMenu.addEventListener('click', function () {
        if (window.CrownSave) window.CrownSave.save(true);
        window.CrownMenu.go('menu');
      });

      topActions.appendChild(btnCareer);
      topActions.appendChild(btnCommands);
      topActions.appendChild(btnSave);
      topActions.appendChild(btnMenu);
      topBar.appendChild(hudLeft);
      topBar.appendChild(topActions);
      shell.appendChild(topBar);

      // Touch Thumbstick
      const joyZone = document.createElement('div');
      joyZone.className = 'world-joy-zone';
      const joyKnob = document.createElement('div');
      joyKnob.className = 'world-joy-knob';
      joyZone.appendChild(joyKnob);
      shell.appendChild(joyZone);

      let joyPointerId = null;
      const joyMaxR = 32;

      function updateJoyFromPoint(clientX, clientY) {
        const rect = joyZone.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        let dx = clientX - cx;
        let dy = clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > joyMaxR && dist > 0) {
          dx = (dx / dist) * joyMaxR;
          dy = (dy / dist) * joyMaxR;
        }
        joyKnob.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0)';
        playerCtrl.setJoystick(dx / joyMaxR, dy / joyMaxR, true);
      }

      joyZone.addEventListener('pointerdown', function (ev) {
        ev.stopPropagation();
        joyPointerId = ev.pointerId;
        if (joyZone.setPointerCapture) joyZone.setPointerCapture(ev.pointerId);
        updateJoyFromPoint(ev.clientX, ev.clientY);
      });

      joyZone.addEventListener('pointermove', function (ev) {
        if (ev.pointerId !== joyPointerId) return;
        updateJoyFromPoint(ev.clientX, ev.clientY);
      });

      function resetJoy(ev) {
        if (ev.pointerId !== joyPointerId) return;
        joyPointerId = null;
        joyKnob.style.transform = 'translate3d(0,0,0)';
        playerCtrl.setJoystick(0, 0, false);
      }
      joyZone.addEventListener('pointerup', resetJoy);
      joyZone.addEventListener('pointercancel', resetJoy);

      const underwaterTintEl = document.createElement('div');
      underwaterTintEl.className = 'world-underwater-tint';
      shell.appendChild(underwaterTintEl);

      // Non-blocking Sims-4 Incoming Friend Invitation Toast
      const inviteToastEl = document.createElement('div');
      inviteToastEl.className = 'world-invite-toast';
      const inviteKickerEl = document.createElement('div');
      inviteKickerEl.className = 'world-invite-kicker';
      const inviteMsgEl = document.createElement('div');
      inviteMsgEl.className = 'world-invite-msg';
      const inviteActionsEl = document.createElement('div');
      inviteActionsEl.className = 'world-invite-actions';
      const inviteAcceptBtn = document.createElement('button');
      inviteAcceptBtn.type = 'button';
      inviteAcceptBtn.className = 'world-invite-btn accept';
      inviteAcceptBtn.textContent = 'Accept & Go';
      const inviteDeclineBtn = document.createElement('button');
      inviteDeclineBtn.type = 'button';
      inviteDeclineBtn.className = 'world-invite-btn';
      inviteDeclineBtn.textContent = 'Decline';
      inviteActionsEl.appendChild(inviteAcceptBtn);
      inviteActionsEl.appendChild(inviteDeclineBtn);
      inviteToastEl.appendChild(inviteKickerEl);
      inviteToastEl.appendChild(inviteMsgEl);
      inviteToastEl.appendChild(inviteActionsEl);
      shell.appendChild(inviteToastEl);

      // Goal-Tracked Royal Social Event HUD
      const eventHudEl = document.createElement('div');
      eventHudEl.className = 'world-event-hud';
      const eventHeadEl = document.createElement('div');
      eventHeadEl.className = 'world-event-head';
      const eventTitleEl = document.createElement('span');
      const eventTimerEl = document.createElement('span');
      eventHeadEl.appendChild(eventTitleEl);
      eventHeadEl.appendChild(eventTimerEl);
      const eventGoalsEl = document.createElement('div');
      eventGoalsEl.className = 'world-event-goals';
      const eventQuickRowEl = document.createElement('div');
      eventQuickRowEl.className = 'world-event-actions-row';
      const eventFootEl = document.createElement('div');
      eventFootEl.className = 'world-event-foot';
      const eventMedalEl = document.createElement('span');
      const eventEndBtn = document.createElement('button');
      eventEndBtn.type = 'button';
      eventEndBtn.className = 'world-stop-btn';
      eventEndBtn.textContent = 'Conclude';
      eventFootEl.appendChild(eventMedalEl);
      eventFootEl.appendChild(eventEndBtn);
      eventHudEl.appendChild(eventHeadEl);
      eventHudEl.appendChild(eventGoalsEl);
      eventHudEl.appendChild(eventQuickRowEl);
      eventHudEl.appendChild(eventFootEl);
      shell.appendChild(eventHudEl);

      // Single Collapsible Bottom Dock
      const dockWrap = document.createElement('div');
      dockWrap.className = 'world-dock-wrap';

      const dockToggle = document.createElement('button');
      dockToggle.type = 'button';
      dockToggle.className = 'world-dock-toggle';
      dockToggle.textContent = '▾ Hide Controls (H)';
      dockToggle.addEventListener('click', function () {
        const collapsed = dockWrap.classList.toggle('collapsed');
        dockToggle.textContent = collapsed ? '▴ Show Controls (H)' : '▾ Hide Controls (H)';
        joyZone.style.display = collapsed ? 'none' : 'flex';
      });

      const dock = document.createElement('div');
      dock.className = 'world-dock';

      const rowTop = document.createElement('div');
      rowTop.className = 'world-dock-row';

      const interactBtn = document.createElement('button');
      interactBtn.type = 'button';
      interactBtn.className = 'world-interact-btn';
      interactBtn.disabled = true;

      const needsRow = document.createElement('div');
      needsRow.className = 'world-needs';
      const chipEnergy = document.createElement('span');
      chipEnergy.className = 'world-need-chip';
      const chipHunger = document.createElement('span');
      chipHunger.className = 'world-need-chip';
      const chipHygiene = document.createElement('span');
      chipHygiene.className = 'world-need-chip';
      const chipFun = document.createElement('span');
      chipFun.className = 'world-need-chip';
      const chipPoise = document.createElement('span');
      chipPoise.className = 'world-need-chip';
      const chipMood = document.createElement('span');
      chipMood.className = 'world-need-chip';
      needsRow.appendChild(chipEnergy);
      needsRow.appendChild(chipHunger);
      needsRow.appendChild(chipHygiene);
      needsRow.appendChild(chipFun);
      needsRow.appendChild(chipPoise);
      needsRow.appendChild(chipMood);

      rowTop.appendChild(interactBtn);
      rowTop.appendChild(needsRow);

      // Active Activity / Transport Floating Banner ("Driving Roadster... [Doors] [Honk] [Exit Car]")
      const activityBanner = document.createElement('div');
      activityBanner.className = 'world-activity-banner';
      const activityText = document.createElement('span');
      const activityDoorBtn = document.createElement('button');
      activityDoorBtn.type = 'button';
      activityDoorBtn.className = 'world-stop-btn';
      activityDoorBtn.style.display = 'none';
      activityDoorBtn.textContent = 'Doors';
      const activityExtraBtn = document.createElement('button');
      activityExtraBtn.type = 'button';
      activityExtraBtn.className = 'world-stop-btn';
      activityExtraBtn.style.display = 'none';
      const activityClimbBtn = document.createElement('button');
      activityClimbBtn.type = 'button';
      activityClimbBtn.className = 'world-stop-btn';
      activityClimbBtn.style.display = 'none';
      activityClimbBtn.textContent = 'Take Off / Climb';
      const activityDescendBtn = document.createElement('button');
      activityDescendBtn.type = 'button';
      activityDescendBtn.className = 'world-stop-btn';
      activityDescendBtn.style.display = 'none';
      activityDescendBtn.textContent = 'Descend';
      const activityStopBtn = document.createElement('button');
      activityStopBtn.type = 'button';
      activityStopBtn.className = 'world-stop-btn';
      activityStopBtn.textContent = 'Stand Up';
      activityBanner.appendChild(activityText);
      activityBanner.appendChild(activityDoorBtn);
      activityBanner.appendChild(activityClimbBtn);
      activityBanner.appendChild(activityDescendBtn);
      activityBanner.appendChild(activityExtraBtn);
      activityBanner.appendChild(activityStopBtn);
      shell.appendChild(activityBanner);

      // Sims-4 Multi-Option Action Picker Sheet (shown when tapping bed/tub/table or Palace Actions)
      const actionOverlay = document.createElement('div');
      actionOverlay.className = 'world-action-overlay';
      const actionSheet = document.createElement('div');
      actionSheet.className = 'world-action-sheet';
      const actionHead = document.createElement('div');
      actionHead.className = 'world-action-head';
      const actionTitle = document.createElement('h3');
      actionTitle.className = 'world-action-title';
      const actionCloseBtn = document.createElement('button');
      actionCloseBtn.type = 'button';
      actionCloseBtn.className = 'world-btn-sm';
      actionCloseBtn.textContent = 'Close';
      actionHead.appendChild(actionTitle);
      actionHead.appendChild(actionCloseBtn);
      const actionList = document.createElement('div');
      actionList.style.display = 'flex';
      actionList.style.flexDirection = 'column';
      actionList.style.gap = '8px';
      actionSheet.appendChild(actionHead);
      actionSheet.appendChild(actionList);
      actionOverlay.appendChild(actionSheet);
      shell.appendChild(actionOverlay);

      function closeActionSheet() {
        actionOverlay.classList.remove('open');
      }
      actionCloseBtn.addEventListener('click', closeActionSheet);
      actionOverlay.addEventListener('click', function (ev) {
        if (ev.target === actionOverlay) closeActionSheet();
      });

      // Genuine Stop-and-Talk NPC Conversation UI Overlay
      const convOverlay = document.createElement('div');
      convOverlay.className = 'world-converse-overlay';
      const convCard = document.createElement('div');
      convCard.className = 'world-converse-card';
      const convHead = document.createElement('div');
      convHead.className = 'world-converse-head';
      const convTitle = document.createElement('h3');
      convTitle.className = 'world-converse-name';
      const convRelBadge = document.createElement('span');
      convRelBadge.className = 'world-converse-badge';
      convHead.appendChild(convTitle);
      convHead.appendChild(convRelBadge);
      const convRole = document.createElement('div');
      convRole.style.fontSize = '11px';
      convRole.style.fontWeight = '700';
      convRole.style.color = '#7c5111';
      const convBubble = document.createElement('div');
      convBubble.className = 'world-converse-bubble';
      const convCatTabs = document.createElement('div');
      convCatTabs.className = 's4-cat-tabs';
      const convChoices = document.createElement('div');
      convChoices.className = 'world-converse-choices';
      convCard.appendChild(convHead);
      convCard.appendChild(convRole);
      convCard.appendChild(convBubble);
      convCard.appendChild(convCatTabs);
      convCard.appendChild(convChoices);
      convOverlay.appendChild(convCard);
      shell.appendChild(convOverlay);

      let activeConversation = null;
      if (!g.relationships) g.relationships = {};

      function getRelScore(act) {
        return Math.max(0, Math.min(100, typeof g.relationships[act.id] === 'number' ? g.relationships[act.id] : 30));
      }

      function addRelScore(act, delta) {
        const next = Math.max(0, Math.min(100, getRelScore(act) + delta));
        g.relationships[act.id] = next;
        convRelBadge.textContent = (next >= 80 ? 'Confidant' : next >= 55 ? 'Warm Friend' : 'Acquaintance') + ' · ' + next + '%';
        return next;
      }

      function closeNpcConversation() {
        if (!activeConversation) {
          convOverlay.classList.remove('open');
          return;
        }
        const act = activeConversation.actor;
        if (act) act.isTalking = false;
        activeConversation = null;
        convOverlay.classList.remove('open');
        if (playerCtrl) {
          playerCtrl.setMovementLocked(false);
          playerCtrl.clearActivityPose(false);
        }
        syncHud(playerCtrl.actor.root.position);
      }

      function appendConversationTurn(who, speaker, text) {
        if (!activeConversation) return;
        activeConversation.history.push({ who: who, speaker: speaker, text: text });
        if (activeConversation.history.length > 24) {
          activeConversation.history.shift();
        }
        convBubble.innerHTML = '';
        for (let i = 0; i < activeConversation.history.length; i++) {
          const item = activeConversation.history[i];
          const row = document.createElement('div');
          row.className = 'world-converse-turn ' + (item.who === 'you' ? 'you' : 'npc');
          const lbl = document.createElement('strong');
          lbl.textContent = item.speaker;
          const body = document.createElement('span');
          body.textContent = item.text;
          row.appendChild(lbl);
          row.appendChild(body);
          convBubble.appendChild(row);
        }
        convBubble.scrollTop = convBubble.scrollHeight;
      }

      function getEverydayTopicBank(act) {
        if (act.ageGroup === 'toddler') {
          return [
            {
              label: 'Play Peek-a-Boo',
              you: 'Peek-a-boo! Look how big you are getting today!',
              reply: '*giggles loudly and claps both tiny hands together!* "Boo!! Up, up!"',
              rel: 7,
              fun: 14,
            },
            {
              label: 'Ask About Favorite Toy',
              you: 'What is your favorite toy on the rug right now?',
              reply: '*points excitedly at a fluffy plush bear* "Bear! Soft! Mama gave bear!"',
              rel: 6,
              fun: 12,
            },
            {
              label: 'Offer Strawberry Snack',
              you: 'Want a sweet little strawberry bite?',
              reply: '*grins ear to ear and bounces on both knees* "Mmm! Berries! Yummy!"',
              rel: 8,
              fun: 12,
            },
          ];
        }
        if (act.ageGroup === 'child') {
          return [
            {
              label: 'Ask About School & Games',
              you: 'What games are you playing with your friends today?',
              reply: 'We had a relay race around the picket fence, then Mom called us inside for warm buttered toast! Wanna race next?',
              rel: 6,
              fun: 12,
            },
            {
              label: 'Talk About Favorite Snacks',
              you: 'If you could pick any treat from Wallflour Bakery, what would you get?',
              reply: 'Definitely the strawberry glazed tart — or two chocolate brioche buns if nobody is looking! What about you?',
              rel: 6,
              fun: 12,
            },
            {
              label: 'Tell a Funny Story',
              you: 'Wait until I tell you what happened down by the stables earlier!',
              reply: '*laughs out loud* No way! The horses always try to steal carrots straight out of people’s bags!',
              rel: 8,
              fun: 15,
            },
          ];
        }
        if (act.role === 'chauffeur') {
          return [
            {
              label: 'Catch Up On Town Drive',
              you: 'How has traffic been along Riviera Boulevard today, Lucien?',
              reply: 'Smooth sailing! A couple of neighbors were out carpooling past the bakery, and the new cobblestone turn-in at Hôtel Montieri drives like butter.',
              rel: 6,
              fun: 10,
            },
            {
              label: 'Ask About His Favorite Route',
              you: 'Which drive is your favorite when the sun starts setting?',
              reply: 'Definitely the coastal curve past Villa Azure up to the Montieri archway — when the golden lamps kick on, nothing beats that view. Want a ride?',
              rel: 7,
              fun: 12,
            },
            {
              label: 'Talk Music & Road Trips',
              you: 'What do you listen to while waiting between pickups?',
              reply: 'Smooth jazz and a little acoustic French pop — keeps things relaxed! Hop in anytime and pick your own playlist.',
              rel: 6,
              fun: 12,
            },
          ];
        }
        if (act.isMedicalStaff) {
          return [
            {
              label: 'Ask How Their Shift Is Going',
              you: 'Busy shift in the wing today? Have you had time for a coffee break?',
              reply: 'Steady morning! A few neighborhood check-ups, an ambulance drill in ER Bay 01, and now I am finally grabbing tea. How are you feeling today?',
              rel: 6,
              fun: 10,
            },
            {
              label: 'Swap Wellness Tips',
              you: 'Any easy tips for keeping energy up during a packed week?',
              reply: 'Fresh air in the Healing Garden, real sit-down meals instead of rushing, and plenty of water — honestly a soak at the Montieri Spa helps too!',
              rel: 6,
              composure: 10,
            },
            {
              label: 'Talk Weekend Plans',
              you: 'Doing anything relaxing once your shift wraps up?',
              reply: 'A quiet dinner at Le Montieri or grabbing wood-fired pizza with friends — nothing beats clocking out with good company.',
              rel: 7,
              fun: 12,
            },
          ];
        }
        if (act.role === 'chef') {
          return [
            {
              label: 'Ask What Is Cooking Now',
              you: 'Smells incredible over here — what are you working on today?',
              reply: 'Brown-butter croissants and slow-simmered herb sauce! I always save a warm plate on the warmer for friends dropping by.',
              rel: 6,
              fun: 12,
            },
            {
              label: 'Share Recipe Ideas',
              you: 'Have you tried pairing wildflower honey with warm fig tart?',
              reply: '*eyes light up* Now THAT is a great idea — I am testing a batch with Farm strawberries right after lunch!',
              rel: 7,
              fun: 12,
            },
            {
              label: 'Ask About Evening Rush',
              you: 'Does the dinner rush get chaotic later tonight?',
              reply: 'Wait until 7 PM when everyone walks in starving! Having good music on in the kitchen makes all the difference.',
              rel: 5,
              fun: 10,
            },
          ];
        }
        if (act.isUniversityFaculty) {
          return [
            {
              label: 'Ask About Grades & Honors',
              you: 'How are my seminar essays looking ahead of the Royal Honors Convocation?',
              reply: 'Top of the faculty list! Keep bringing that sharp poise to Amphithéâtre Royal and the Cathedral Library!',
              rel: 7,
              composure: 10,
            },
            {
              label: 'Ask About Campus & Royal Visitors',
              you: 'Has it been busy across the Quad and Lecture Hall today?',
              reply: 'Unbelievably lively! Students are filling the emerald tiers, and even the Royal Family dropped by the Cherry Blossom Quad!',
              rel: 6,
              fun: 12,
            },
            {
              label: 'Discuss Research & Seminars',
              you: 'Which lecture topic draws the biggest crowd this semester?',
              reply: 'Constitutional Diplomacy & Riviera Architecture — especially when students debate at the Cathedral podium!',
              rel: 6,
              fun: 10,
            },
          ];
        }
        if (act.isLunchLady) {
          return [
            {
              label: 'Ask What Is Fresh Today',
              you: 'Everything behind the glass looks delicious — what just came out warm?',
              reply: 'Honey-glazed chicken paninis, roasted quinoa salad bowls, and fresh almond brioche! Grab a tray right here!',
              rel: 7,
              fun: 12,
            },
            {
              label: 'Swap Bistro Kitchen Gossip',
              you: 'Who has been stopping by THE ICON Bistro most this week?',
              reply: 'Half the economics tier rushes over right after Prof. Morel lets out, and Queen Mother Célestine raved about our fruit bowls!',
              rel: 6,
              fun: 12,
            },
            {
              label: 'Ask About The Flag Mezzanine',
              you: 'I love all the colorful international flags hung along the 2F balcony!',
              reply: 'Students from across the Riviera hung them for International Honors Week — it makes the whole bistro glow!',
              rel: 6,
              fun: 10,
            },
          ];
        }
        if (act.isUniversityStudent) {
          return [
            {
              label: 'Compare Lecture Notes',
              you: 'Did you catch the second slide in Amphithéâtre Royal before Prof. Morel flipped it?',
              reply: 'Got the whole outline right on my laptop! Let’s review together at the Cathedral Library tables later.',
              rel: 7,
              composure: 10,
            },
            {
              label: 'Ask About Campus Drama',
              you: 'Hear any fun gossip around the Quad fountain or dorms today?',
              reply: 'Word is the Royal Family is attending this afternoon’s Honors Convocation — everyone is scrambling for front-row seats!',
              rel: 6,
              fun: 14,
            },
            {
              label: 'Plan Bistro Study Break',
              you: 'Want to grab matcha and salad bowls at THE ICON Bistro after class?',
              reply: 'Yes!! Save a spot at the long oak table under the flags — I’m starving!',
              rel: 8,
              fun: 12,
            },
          ];
        }
        if (act.isRoyalFamily) {
          return [
            {
              label: 'Discuss Royal Campus Visit',
              you: 'So glad to see the Royal Family attending Crown University events today!',
              reply: 'Seeing the students thrive under the Cathedral Library arches and cherry blossoms makes the whole dynasty proud!',
              rel: 8,
              composure: 12,
            },
            {
              label: 'Talk Palace & Town News',
              you: 'How is everything back at the Château and along Riviera Boulevard?',
              reply: 'Lively from dawn till dusk! Guards at the portico, families strolling Willow Creek, and ships anchored along the bay.',
              rel: 7,
              fun: 12,
            },
            {
              label: 'Suggest Dining Together',
              you: 'Should we all meet at THE ICON Bistro or back in the Royal Dining Salon tonight?',
              reply: 'Name the place and bring the whole family along — nothing beats sharing a table together!',
              rel: 8,
              fun: 14,
            },
          ];
        }
        if (act.isCitizen) {
          return [
            {
              label: 'Chat About Family & Home',
              you: 'How is everybody at home today? Keeping busy around the neighborhood?',
              reply: 'Honestly it is nonstop — cooking meals, checking on the kids, catching a quick nap when things settle down! How has your day been?',
              rel: 6,
              fun: 10,
            },
            {
              label: 'Talk About Town Spots',
              you: 'Have you checked out the new 3-storey Hôtel Montieri or the Bakery loft lately?',
              reply: 'Yes!! The conservatory pastries and the Montieri lobby fountain are gorgeous — we are planning a neighborhood dinner night soon!',
              rel: 6,
              fun: 12,
            },
            {
              label: 'Invite For Dinner / Coffee',
              you: 'We should definitely grab lunch at the breakfast bar or go for a carpool ride sometime!',
              reply: 'Count me in! Just say when — I am always up for good food and a ride down the boulevard.',
              rel: 8,
              fun: 14,
            },
          ];
        }
        return [
          {
            label: 'Catch Up On Daily Life',
            you: 'How has your day been treating you so far?',
            reply: 'Pretty good actually! Been chatting with guests, grabbing espresso between tasks, and watching the boulevard buzz outside. How about you?',
            rel: 6,
            fun: 10,
          },
          {
            label: 'Ask What Is Trending Today',
            you: 'Heard anything fun happening around town tonight?',
            reply: 'People are heading up to the Montieri 3F Sky Bar for sunset drinks, then swinging by Club Couronne or Palazzo Napoli later!',
            rel: 6,
            fun: 12,
          },
          {
            label: 'Ask About Favorite Hobbies',
            you: 'When you finally get a free evening off, what do you like doing most?',
            reply: 'Honestly? Long evening drives with the windows down, browsing Galerie Royale, or unwinding with friends over dinner.',
            rel: 7,
            fun: 12,
          },
        ];
      }

      function renderConversationChoices() {
        if (!activeConversation) return;
        const act = activeConversation.actor;
        const turn = activeConversation.turn || 0;
        const topics = getEverydayTopicBank(act);
        const curTopic = topics[turn % topics.length];
        const nextTopic = topics[(turn + 1) % topics.length];
        const curFilter = activeConversation.catFilter || 'all';
        convCatTabs.innerHTML = '';
        convChoices.innerHTML = '';

        const catDefs = [
          { id: 'all', label: 'All' },
          { id: 'friendly', label: 'Friendly' },
          { id: 'funny', label: 'Funny' },
        ];
        if (act.ageGroup !== 'child' && act.ageGroup !== 'toddler') {
          catDefs.push({ id: 'romance', label: 'Romance' });
        }
        catDefs.push({ id: 'activity', label: 'Activities & Service' });
        catDefs.forEach(function (cd) {
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 's4-cat-chip' + (curFilter === cd.id ? ' active' : '');
          chip.textContent = cd.label;
          chip.addEventListener('click', function () {
            activeConversation.catFilter = cd.id;
            renderConversationChoices();
          });
          convCatTabs.appendChild(chip);
        });

        function makeBtn(label, cat, onClick, isBye) {
          if (curFilter !== 'all' && !isBye && cat !== curFilter) return;
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'world-converse-btn' + (isBye ? ' bye' : (cat ? ' s4-cat-' + cat : ''));
          b.textContent = label;
          b.addEventListener('click', function () {
            if (window.CrownAudio) window.CrownAudio.playSelect();
            onClick();
          });
          convChoices.appendChild(b);
        }

        const ROYAL_TITLE_OPTIONS = [
          { id: 'Crown Royal', msg: 'By royal decree, you are henceforth recognized as Crown Royal!', clout: 5, scandal: 0 },
          { id: 'Noble Title', msg: 'Arise! You are hereby granted a hereditary Noble Title of the Realm.', clout: 4, scandal: 0 },
          { id: 'Royal Partner', msg: 'I name you my official Royal Partner before the entire Court!', clout: 6, scandal: 1 },
          { id: 'Illegitimate Royal', msg: 'The Court whispers... I officially acknowledge your Illegitimate Royal lineage.', clout: 2, scandal: 7 },
          { id: 'Dungeon Guard', msg: 'You are commissioned as Captain of the Palace Dungeon Guard.', clout: 3, scandal: 0 },
          { id: 'Palace Servant', msg: 'You are assigned to serve the Royal Household in livery.', clout: 1, scandal: 2 },
        ];

        const playerIsMonarch = Boolean(
          (g.princess && Array.isArray(g.princess.traits) && g.princess.traits.indexOf('monarch') !== -1) ||
          /crown|queen|king|monarch|heiress/i.test((g.reputation && g.reputation.rank) || '')
        );

        // Sims 4 Friendly category choices (continuous topic loop)
        makeBtn(curTopic.label, 'friendly', function () {
          if (window.CrownNeeds) {
            window.CrownNeeds.applyBoost({ fun: curTopic.fun || 10, composure: curTopic.composure || 6 });
          }
          addRelScore(act, curTopic.rel || 6);
          recordEventGoal('mingle', 1);
          activeConversation.turn += 1;
          appendConversationTurn('you', 'You', curTopic.you);
          appendConversationTurn('npc', act.name || 'Friend', curTopic.reply);
          renderConversationChoices();
        });

        makeBtn(nextTopic.label, 'friendly', function () {
          if (window.CrownNeeds) {
            window.CrownNeeds.applyBoost({ fun: nextTopic.fun || 10, composure: nextTopic.composure || 6 });
          }
          addRelScore(act, nextTopic.rel || 6);
          recordEventGoal('mingle', 1);
          activeConversation.turn += 1;
          appendConversationTurn('you', 'You', nextTopic.you);
          appendConversationTurn('npc', act.name || 'Friend', nextTopic.reply);
          renderConversationChoices();
        });

        makeBtn(turn % 2 === 0 ? 'Deepen Friendship · Ask Routine' : 'Share Town Gossip', 'friendly', function () {
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 12, composure: 6 });
          addRelScore(act, 5);
          recordEventGoal('mingle', 1);
          const askDuty = turn % 2 === 0;
          activeConversation.turn += 1;
          appendConversationTurn(
            'you',
            'You',
            askDuty ? 'What keeps you busiest during the day?' : 'Heard any interesting stories around town lately?'
          );
          appendConversationTurn(
            'npc',
            act.name || 'Friend',
            askDuty
              ? (act.dutyLine || 'Keeping everything organized and taking care of everyone who stops by!')
              : (act.gossipLine || 'Things have been lively from Willow Creek all the way to Hôtel Montieri!')
          );
          renderConversationChoices();
        });

        // Royalty Mod: Assign Royal Titles Submenu
        if (playerIsMonarch && act.ageGroup !== 'toddler') {
          makeBtn(activeConversation.titlesSubOpen ? 'Close Royal Titles Menu' : 'Assign Royal Titles...', 'activity', function () {
            activeConversation.titlesSubOpen = !activeConversation.titlesSubOpen;
            renderConversationChoices();
          });
          if (activeConversation.titlesSubOpen) {
            ROYAL_TITLE_OPTIONS.forEach(function (tOpt) {
              makeBtn('Title: ' + tOpt.id, 'activity', function () {
                if (!g.npcTitles) g.npcTitles = {};
                g.npcTitles[act.id] = tOpt.id;
                if (g.reputation) {
                  g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + tOpt.clout);
                  g.reputation.scandal = Math.min(100, (g.reputation.scandal || 0) + tOpt.scandal);
                }
                if (!Array.isArray(g.gossipLog)) g.gossipLog = [];
                g.gossipLog.unshift({
                  day: (g.world && g.world.day) || 1,
                  text: 'Crown Decree: ' + (act.name || 'Courtier') + ' named "' + tOpt.id + '" by the Monarch!',
                });
                addRelScore(act, tOpt.id === 'Palace Servant' ? -3 : 8);
                recordEventGoal('social', 1);
                activeConversation.turn += 1;
                activeConversation.titlesSubOpen = false;
                const healthNow = g.citizenHealthLog && g.citizenHealthLog[act.name];
                convRole.textContent = (act.roleLabel || 'Riviera Resident') + ' · [' + tOpt.id + ']' + (healthNow ? ' · Check-Up: ' + healthNow.status : '');
                appendConversationTurn('you', 'You', tOpt.msg);
                appendConversationTurn('npc', act.name || 'Courtier', '*bows deeply* Your Majesty, I accept the station of ' + tOpt.id + ' with eternal loyalty!');
                if (window.CrownSave) window.CrownSave.save(true);
                renderConversationChoices();
              });
            });
            if (g.npcTitles && g.npcTitles[act.id]) {
              makeBtn('Revoke Royal Title', 'activity', function () {
                delete g.npcTitles[act.id];
                activeConversation.titlesSubOpen = false;
                activeConversation.turn += 1;
                const healthNow = g.citizenHealthLog && g.citizenHealthLog[act.name];
                convRole.textContent = (act.roleLabel || 'Riviera Resident') + (healthNow ? ' · Check-Up: ' + healthNow.status : '');
                appendConversationTurn('you', 'You', 'Your court appointment is hereby rescinded.');
                appendConversationTurn('npc', act.name || 'Courtier', 'As Your Majesty commands...');
                if (window.CrownSave) window.CrownSave.save(true);
                renderConversationChoices();
              });
            }
          }
        }

        // Sims 4 Funny interaction
        makeBtn('Tell Joke / Playful Tease', 'funny', function () {
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 18, composure: 4 });
          addRelScore(act, 7);
          recordEventGoal('social', 1);
          activeConversation.turn += 1;
          const jokes = [
            'Wait — did you see someone try to parallel park a gilded carriage near the fountain earlier?',
            'I tried baking macaron shells at 2 AM and invented pastry frisbees instead!',
            'If our mayor adds one more golden swan statue, the ducks are going to start charging rent!',
          ];
          const replies = [
            '*laughs out loud* Stop it, I nearly spilled my espresso just picturing that!',
            'Hahaha okay that actually made my entire afternoon — you are hilarious!',
            '*giggles uncontrollably* Honestly we needed a good laugh today!',
          ];
          appendConversationTurn('you', 'You', jokes[turn % jokes.length]);
          appendConversationTurn('npc', act.name || 'Friend', replies[turn % replies.length]);
          renderConversationChoices();
        });

        // Sims 4 Romance (adults only — skip for kids/toddlers!)
        if (act.ageGroup !== 'child' && act.ageGroup !== 'toddler') {
          makeBtn('Flirt & Give Romantic Compliment', 'romance', function () {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 16, composure: 6 });
            if (g.reputation) g.reputation.scandal = Math.min(100, (g.reputation.scandal || 0) + 1);
            addRelScore(act, 8);
            recordEventGoal('social', 1);
            activeConversation.turn += 1;
            const flirts = [
              'You always know how to make my whole day — seriously, how do you look this good effortlessly?',
              'Should we sneak off for a coffee or sunset boat ride when you get a break?',
              'I always look forward to running into you more than anyone else in town.',
            ];
            appendConversationTurn('you', 'You', flirts[turn % flirts.length]);
            appendConversationTurn(
              'npc',
              act.name || 'Friend',
              act.flirtLine || '*smiles warmly* Wait until you hear how often I look for you around town too.'
            );
            renderConversationChoices();
          });
        }

        if (act.isMedicalStaff) {
          makeBtn('Run Medical Check-Up (Free)', 'activity', function () {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 65, hygiene: 50, composure: 18 });
            addRelScore(act, 10);
            if (townServices && typeof townServices.recordCitizenCheckup === 'function') {
              townServices.recordCitizenCheckup((g.princess && g.princess.firstName) || 'Crown Heiress', 'Cleared by ' + act.name);
            }
            activeConversation.turn += 1;
            appendConversationTurn('you', 'You', 'Could you give me a quick check-up while I am here?');
            appendConversationTurn('npc', act.name, 'Of course! Your pulse and vitals are strong and healthy (+65 Energy, +50 Hygiene).');
            renderConversationChoices();
          });
        } else if (act.isCitizen && act.ageGroup !== 'toddler') {
          makeBtn('Sponsor Check-Up (+₡25)', 'activity', function () {
            g.money = (g.money || 0) + 25;
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 12, fun: 8 });
            addRelScore(act, 10);
            if (townServices && typeof townServices.recordCitizenCheckup === 'function') {
              townServices.recordCitizenCheckup(act.name, 'Hospital Check-Up Logged · Healthy');
            }
            const assignedT = g.npcTitles && g.npcTitles[act.id] ? ' · [' + g.npcTitles[act.id] + ']' : '';
            convRole.textContent = (act.roleLabel || 'Riviera Resident') + assignedT + ' · Check-Up: Cleared';
            activeConversation.turn += 1;
            appendConversationTurn('you', 'You', 'Feel free to put your annual Hôpital Royal check-up on my tab today!');
            appendConversationTurn('npc', act.name, 'Thank you so much! That really helps our household out (+₡25 Grant, +10 Affinity).');
            renderConversationChoices();
          });
        }

        if (act.isUniversityFaculty || act.isRoyalFamily) {
          makeBtn('Invite Royal Family to Campus', 'activity', function () {
            closeNpcConversation();
            const campusLoc = { x: 106.5, y: 0.08, z: 24.4, yaw: 0 };
            playerCtrl.teleport(campusLoc.x, campusLoc.z, campusLoc.yaw, campusLoc.y);
            camCtrl.resetCamera(campusLoc.yaw);
            const royals = actors.filter(function (a) { return a.isRoyalFamily; });
            royals.forEach(function (rAct, ri) {
              rAct.isCompanion = true;
              rAct.venuePlan = null;
              summonActorToPlayer(rAct, {
                follow: true,
                announce: false,
                distance: 2.0 + ri * 0.85,
                sideAngle: (ri / Math.max(1, royals.length)) * Math.PI * 2,
              });
            });
            syncHud(playerCtrl.actor.root.position);
            g.toast('The Royal Family joined you at Crown University Quad!');
          });
        }
        if (act.isUniversityStudent || act.isUniversityFaculty) {
          makeBtn('Attend Lecture Together (+16 Poise)', 'activity', function () {
            closeNpcConversation();
            playerCtrl.teleport(99.6, -38.5, Math.PI * 0.5, 0.12);
            camCtrl.resetCamera(Math.PI * 0.5);
            act.isCompanion = true;
            act.venuePlan = null;
            summonActorToPlayer(act, { follow: true, announce: false, distance: 2.2, sideAngle: 0.5 });
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 16, fun: 10 });
            syncHud(playerCtrl.actor.root.position);
            g.toast('Entered Amphithéâtre Royal together with ' + act.name + '!');
          });
        }
        if (act.isLunchLady) {
          makeBtn('Serve Fresh Bistro Lunch Plate (₡18)', 'meal', function () {
            closeNpcConversation();
            addRelScore(act, 8);
            recordEventGoal('dine', 1);
            if (interactMgr && typeof interactMgr.orderFood === 'function') {
              interactMgr.orderFood({
                id: 'bistro_panini_plate',
                name: 'Hot Bistro Panini & Garden Salad',
                cost: 18,
                nutrition: 48,
                fun: 14,
                plateHex: 0xd97706,
                soupHex: 0xc2410c,
                drinkHex: 0x0ea5e9,
                mode: 'meal',
                autoSit: false,
              }, { game: g, playerCtrl: playerCtrl, toast: g.toast });
            }
          });
        }

        if (act.role === 'nurse' || act.isMedicalStaff) {
          makeBtn('Send Nurse for Sterile Gloves Box', 'activity', function () {
            closeNpcConversation();
            dispatchNurseSupplyErrand('gloves', act.role === 'nurse' ? act : null);
          });
          makeBtn('Send Nurse for Outpatient Prescription Bag', 'activity', function () {
            closeNpcConversation();
            dispatchNurseSupplyErrand('outpatient_bag', act.role === 'nurse' ? act : null);
          });
        }
        if (act.role === 'butler' || act.role === 'maid' || act.role === 'staff') {
          makeBtn('Serve Meal in Bed', 'meal', function () {
            closeNpcConversation();
            royalCommands.serveMealInBed(null, null, act);
          });
        } else if (act.role === 'chef') {
          makeBtn('Cook Meal For Me', 'meal', function () {
            closeNpcConversation();
            royalCommands.cookForMe(act);
          });
        } else if (act.role === 'chauffeur') {
          makeBtn('Drive Me Anywhere...', 'activity', function () {
            closeNpcConversation();
            openChauffeurRideSheet();
          });
          makeBtn('Carpool / Ride With Friends', 'activity', function () {
            closeNpcConversation();
            openCarPassengersSheet();
          });
        }

        if (act.id === 'captain-henri') {
          makeBtn('Sail Yacht w/ Captain Henri', 'activity', function () {
            closeNpcConversation();
            openBoatCaptainSheet('riviera_royal_yacht');
          });
          makeBtn('Ship Controls & Take Helm', 'activity', function () {
            closeNpcConversation();
            openYachtShipControlsSheet('riviera_royal_yacht');
          });
          makeBtn('Invite 16+ Guests Aboard Yacht', 'activity', function () {
            closeNpcConversation();
            openBoatPassengersSheet('riviera_royal_yacht');
          });
        } else if (
          act.id === 'captain-vance' ||
          act.id === 'jet-copilot-damien' ||
          act.id === 'jet-purser-camille' ||
          act.id === 'jet-stewardess-amelie' ||
          act.id === 'airfield-concierge-margot'
        ) {
          makeBtn('Fly Private Jet w/ Full Crew', 'activity', function () {
            closeNpcConversation();
            openJetCaptainSheet('royal_private_jet');
          });
          makeBtn('Take Jet Cockpit Controls', 'activity', function () {
            closeNpcConversation();
            const jetDef = resolveTargetJet('royal_private_jet');
            if (jetDef) {
              playerCtrl.enterJet(jetDef);
              syncHud(playerCtrl.actor.root.position);
              g.toast('In cockpit beside First Officer Damien! Space/W climbs & flies.');
            }
          });
          makeBtn('Order In-Flight Champagne & Macarons', 'meal', function () {
            closeNpcConversation();
            recordEventGoal('dine', 1);
            if (interactMgr && typeof interactMgr.orderFood === 'function') {
              interactMgr.orderFood({
                id: 'jet_champagne_macarons',
                name: 'Chilled Riviera Champagne & Macarons',
                cost: 0,
                nutrition: 36,
                fun: 24,
                plateHex: 0xf472b6,
                drinkHex: 0xfef08a,
                mode: 'drink',
                autoSit: false,
              }, { game: g, playerCtrl: playerCtrl, toast: g.toast });
            } else if (window.CrownNeeds) {
              window.CrownNeeds.applyBoost({ fun: 24, hunger: 18, composure: 12 });
            }
          });
          makeBtn('Invite 14 VIPs Aboard Jet', 'activity', function () {
            closeNpcConversation();
            openJetPassengersSheet('royal_private_jet');
          });
        } else if (act.ageGroup !== 'toddler') {
          makeBtn('Invite Yachting (Royal Superyacht)', 'activity', function () {
            closeNpcConversation();
            inviteActorToBoat(act, 'riviera_royal_yacht');
          });
          makeBtn('Invite Boating (Cedar Rowboat)', 'activity', function () {
            closeNpcConversation();
            inviteActorToBoat(act, 'riviera_rowboat_west');
          });
          makeBtn(act.isCompanion || (act.summon && act.summon.follow) ? 'Stop Walking With Me' : 'Form Group / Hang Out', 'activity', function () {
            if (act.isCompanion || (act.summon && act.summon.follow)) {
              act.isCompanion = false;
              act.summon = null;
              activeConversation.turn += 1;
              appendConversationTurn('you', 'You', 'Catch you later! I will see you around the block.');
              appendConversationTurn('npc', act.name, 'Sounds good! Catch me anytime if you want company.');
              renderConversationChoices();
            } else {
              closeNpcConversation();
              act.isCompanion = true;
              royalCommands.summonActorToPlayer(act, { follow: true });
              g.toast(act.name + ' is walking along with you!');
            }
          });
        }

        makeBtn('Give Gift (₡25)', 'friendly', function () {
          activeConversation.turn += 1;
          if ((g.money || 0) < 25) {
            appendConversationTurn('npc', 'Pocket Check', 'You need ₡25 Crowns to give a gift right now.');
            renderConversationChoices();
            return;
          }
          g.money -= 25;
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 14, fun: 10 });
          addRelScore(act, 14);
          recordEventGoal('mingle', 1);
          appendConversationTurn('you', 'You', 'Picked up a little ₡25 treat for you today!');
          appendConversationTurn('npc', act.name || 'Friend', 'Wait, for me?! That is so thoughtful of you — thank you! (+14 Affinity)');
          renderConversationChoices();
        });

        makeBtn('Say Goodbye', 'friendly', function () {
          closeNpcConversation();
        }, true);
      }

      function openNpcConversation(act) {
        if (!act) return;
        closeActionSheet();
        if (playerCtrl.getTransport()) {
          playerCtrl.exitTransport();
        }
        if (interactMgr && interactMgr.getActiveActivity()) {
          interactMgr.stopActivity(true);
        }
        if (activeConversation && activeConversation.actor && activeConversation.actor !== act) {
          activeConversation.actor.isTalking = false;
        }
        if (act.chatPartner) {
          act.chatPartner.chatPartner = null;
          act.chatPartner.chatTimer = 0;
          act.chatPartner = null;
        }
        act.chatTimer = 0;
        activeConversation = { actor: act, turn: 0, history: [], catFilter: 'all', titlesSubOpen: false };
        act.isTalking = true;
        if (typeof act.onInteract === 'function') act.onInteract();

        const pPos = playerCtrl.actor.root.position;
        const nPos = act.mesh.root.position;
        const faceYaw = Math.atan2(nPos.x - pPos.x, nPos.z - pPos.z);
        playerCtrl.actor.root.rotation.y = faceYaw;
        act.mesh.root.rotation.y = Math.atan2(pPos.x - nPos.x, pPos.z - nPos.z);
        playerCtrl.setMovementLocked(true);
        playerCtrl.setActivityPose({
          pose: 'converse',
          x: pPos.x,
          y: pPos.y,
          z: pPos.z,
          yaw: faceYaw,
          floorY: pPos.y,
          exitX: pPos.x,
          exitZ: pPos.z,
          exitYaw: faceYaw,
        });

        convTitle.innerHTML = '<span class="s4-plumbob"></span>' + (act.name || act.prompt || 'Friend');
        const healthEntry = g.citizenHealthLog && g.citizenHealthLog[act.name];
        const assignedTitle = g.npcTitles && g.npcTitles[act.id] ? ' · [' + g.npcTitles[act.id] + ']' : '';
        convRole.textContent = (act.roleLabel || 'Riviera Resident') + assignedTitle + (healthEntry ? ' · Check-Up: ' + healthEntry.status : '');
        addRelScore(act, 2);
        recordEventGoal('mingle', 1);
        appendConversationTurn('npc', act.name || 'Friend', act.greetLine || 'Hey! Good to run into you — how is your day going?');
        const repNow = g.reputation || { clout: 50, scandal: 0 };
        const secMode = (g.world && g.world.securityMode) || 'royal';
        if (act.role === 'guard') {
          const secLine = secMode === 'lockdown'
            ? 'Security Alert: Gates are on HIGH GUARD LOCKDOWN — unauthorized guests are turned away.'
            : secMode === 'public'
              ? 'Public Tour Active: Kingdom gates are open for peaceful citizens & visitors today.'
              : 'Royal Protocol: Palace checkpoints are filtering for Court guests & invited nobles.';
          appendConversationTurn('npc', act.name || 'Guard', secLine);
        } else if ((repNow.scandal || 0) >= 35) {
          appendConversationTurn('npc', act.name || 'Friend', 'Psst — did you see Crown Dispatch?! Everyone across the kingdom is buzzing about that ' + Math.round(repNow.scandal) + '% scandal!');
        } else if ((repNow.clout || 50) >= 75) {
          appendConversationTurn('npc', act.name || 'Friend', 'Your prestige precedes you today — society is endlessly impressed (' + Math.round(repNow.clout) + '% Clout)!');
        }
        renderConversationChoices();

        convOverlay.classList.add('open');
        syncHud(playerCtrl.actor.root.position);
      }

      convOverlay.addEventListener('click', function (ev) {
        if (ev.target === convOverlay) closeNpcConversation();
      });

      function resetNpcToUpright(actObj, keepProp) {
        const m = actObj && actObj.mesh;
        if (!m) return;
        if (m.rig) {
          m.rig.position.set(0, 0, 0);
          m.rig.rotation.set(0, 0, 0);
        }
        if (m.skirtMesh) {
          m.skirtMesh.rotation.set(0, 0, 0);
          m.skirtMesh.scale.set(1, 1, 1);
        }
        if (m.bodyGroup) {
          m.bodyGroup.position.y = m.baseLeg || 0.94;
          m.bodyGroup.rotation.set(0, 0, 0);
        }
        if (m.leftLeg) m.leftLeg.rotation.set(0, 0, 0);
        if (m.rightLeg) m.rightLeg.rotation.set(0, 0, 0);
        if (m.leftKnee) m.leftKnee.rotation.set(0, 0, 0);
        if (m.rightKnee) m.rightKnee.rotation.set(0, 0, 0);
        if (m.leftArm) m.leftArm.rotation.set(0, 0, 0);
        if (m.rightArm) m.rightArm.rotation.set(0, 0, 0);
        if (m.headGroup) m.headGroup.rotation.set(0, 0, 0);
        if (m.contactShadow) m.contactShadow.visible = true;
        if (!keepProp) {
          if (actObj) actObj.carriedItem = null;
          if (m) m.carriedItem = null;
          setActorPropVisible(actObj, null);
        }
      }

      function getActorById(id) {
        for (let i = 0; i < actors.length; i++) {
          if (actors[i].id === id) return actors[i];
        }
        return null;
      }

      function getActiveCompanions() {
        return actors.filter(function (a) {
          return Boolean(a.isCompanion) && a.ageGroup !== 'toddler';
        });
      }

      function autoBoardCompanionsIntoTransport(tr) {
        if (!tr || (tr.kind !== 'car' && tr.kind !== 'boat' && tr.kind !== 'jet')) return;
        const companions = getActiveCompanions();
        if (!companions.length) return;
        for (let ci = 0; ci < companions.length; ci++) {
          const c = companions[ci];
          if (!c) continue;
          if (tr.chauffeur && tr.chauffeur.id === c.id) continue;
          if (tr.captain && tr.captain.id === c.id) continue;
          if (tr.kind === 'jet' && (c.id === 'captain-vance' || c.id === 'jet-copilot-damien' || c.id === 'jet-purser-camille' || c.id === 'jet-stewardess-amelie')) continue;
          if (tr.kind === 'car' && typeof playerCtrl.addPassenger === 'function') {
            playerCtrl.addPassenger({ id: c.id, name: c.name, actor: c.mesh, npcRef: c });
          } else if (tr.kind === 'boat' && typeof playerCtrl.addBoatPassenger === 'function') {
            playerCtrl.addBoatPassenger({ id: c.id, name: c.name, actor: c.mesh, npcRef: c });
          } else if (tr.kind === 'jet' && typeof playerCtrl.addJetPassenger === 'function') {
            playerCtrl.addJetPassenger({ id: c.id, name: c.name, actor: c.mesh, npcRef: c });
          }
        }
      }

      // ---- ROYAL MOTORCADE CONVOY (UP TO 3 ESCORT SEDANS FOR 14+ PASSENGERS) ----
      let convoyKit = null;
      const convoyCars = [];
      const MAX_CAR_TRAIL = 128;
      const carTrailBuf = [];
      let carTrailHead = -1;
      let carTrailCount = 0;

      function ensureConvoyCars() {
        if (convoyCars.length) return convoyCars;
        if (window.CrownFurniture && typeof window.CrownFurniture.createSharedKit === 'function') {
          convoyKit = window.CrownFurniture.createSharedKit(THREE);
          const escortSpecs = [
            { id: 'convoy1', hex: 0x1b2232 },
            { id: 'convoy2', hex: 0xe8dfd3 },
            { id: 'convoy3', hex: 0x1c3556 },
          ];
          for (let i = 0; i < escortSpecs.length; i++) {
            const cGrp = convoyKit.buildParkedCar(escortSpecs[i].hex, false, null, false);
            cGrp.visible = false;
            cGrp.userData.noMerge = true;
            cGrp.userData.noFreeze = true;
            scene.add(cGrp);
            convoyCars.push({ id: escortSpecs[i].id, group: cGrp });
          }
        }
        return convoyCars;
      }

      function seedCarTrail(grp) {
        if (!grp) return;
        carTrailHead = -1;
        carTrailCount = 0;
        const yaw = grp.rotation.y || 0;
        const fwdX = Math.sin(yaw);
        const fwdZ = Math.cos(yaw);
        for (let k = 42; k >= 0; k--) {
          const dBack = k * 0.5;
          carTrailHead = (carTrailHead + 1) % MAX_CAR_TRAIL;
          carTrailBuf[carTrailHead] = {
            x: grp.position.x - fwdX * dBack,
            z: grp.position.z - fwdZ * dBack,
            yaw: yaw,
          };
          if (carTrailCount < MAX_CAR_TRAIL) carTrailCount++;
        }
      }

      function pushCarTrailSample(x, z, yaw) {
        if (carTrailCount > 0 && carTrailHead >= 0) {
          const prev = carTrailBuf[carTrailHead];
          if (Math.hypot(x - prev.x, z - prev.z) < 0.45) return;
        }
        carTrailHead = (carTrailHead + 1) % MAX_CAR_TRAIL;
        carTrailBuf[carTrailHead] = { x: x, z: z, yaw: yaw };
        if (carTrailCount < MAX_CAR_TRAIL) carTrailCount++;
      }

      function sampleCarTrailBack(metersBack) {
        if (carTrailCount <= 0 || carTrailHead < 0) return null;
        let accum = 0;
        let idx = carTrailHead;
        for (let step = 1; step < carTrailCount; step++) {
          const prevIdx = (idx - 1 + MAX_CAR_TRAIL) % MAX_CAR_TRAIL;
          const a = carTrailBuf[idx];
          const b = carTrailBuf[prevIdx];
          const seg = Math.hypot(a.x - b.x, a.z - b.z);
          if (accum + seg >= metersBack) {
            const t = seg > 0.001 ? (metersBack - accum) / seg : 0;
            return {
              x: a.x + (b.x - a.x) * t,
              z: a.z + (b.z - a.z) * t,
              yaw: a.yaw,
            };
          }
          accum += seg;
          idx = prevIdx;
        }
        return carTrailBuf[idx];
      }

      function resumeCompanionsFollowAfterTransport(info) {
        if (!info) return;
        for (let ci = 0; ci < convoyCars.length; ci++) {
          if (convoyCars[ci] && convoyCars[ci].group) convoyCars[ci].group.visible = false;
        }
        if (info.wasKind === 'jet') {
          const jetCrewIds = ['captain-vance', 'jet-copilot-damien', 'jet-purser-camille', 'jet-stewardess-amelie'];
          for (let ji = 0; ji < jetCrewIds.length; ji++) {
            const cAct = getActorById(jetCrewIds[ji]);
            if (cAct && cAct.mesh && cAct.mesh.root) {
              resetNpcToUpright(cAct, false);
              cAct.wasInPose = false;
              cAct.curSpeed = 0;
              cAct.pauseTimer = 0.8;
              cAct.mesh.root.position.set(
                typeof cAct.homeX === 'number' ? cAct.homeX : 274.2,
                typeof cAct.homeY === 'number' ? cAct.homeY : 0.04,
                typeof cAct.homeZ === 'number' ? cAct.homeZ : 30.2
              );
              cAct.mesh.root.rotation.set(0, typeof cAct.stationaryYaw === 'number' ? cAct.stationaryYaw : 0, 0);
              if (cAct.mesh.contactShadow) cAct.mesh.contactShadow.visible = true;
            }
          }
        }
        const passList = Array.isArray(info.passengers) ? info.passengers : [];
        for (let pi = 0; pi < passList.length; pi++) {
          const ps = passList[pi];
          const pAct = (ps && ps.npcRef) || getActorById(ps && ps.id);
          if (
            pAct &&
            pAct.id !== 'chauffeur-lucien' &&
            pAct.id !== 'captain-henri' &&
            pAct.id !== 'captain-vance' &&
            pAct.id !== 'jet-copilot-damien' &&
            pAct.id !== 'jet-purser-camille' &&
            pAct.id !== 'jet-stewardess-amelie'
          ) {
            pAct.isCompanion = true;
          }
        }
        if (info.switchingToKind) return;
        const companions = getActiveCompanions();
        for (let ci = 0; ci < companions.length; ci++) {
          const cAct = companions[ci];
          if (!cAct) continue;
          resetNpcToUpright(cAct, false);
          cAct.wasInPose = false;
          cAct.venuePlan = null;
          if (info.ontoDeck) {
            const posNow = cAct.mesh && cAct.mesh.root ? cAct.mesh.root.position : playerCtrl.actor.root.position;
            cAct.summon = {
              active: true,
              targetX: posNow.x,
              targetY: posNow.y,
              targetZ: posNow.z,
              pose: 'converse',
              holdProp: null,
              follow: true,
              timer: 24,
              arrived: true,
              firedArrive: true,
            };
          } else {
            summonActorToPlayer(cAct, {
              follow: true,
              announce: false,
              distance: 1.55 + Math.floor(ci / 2) * 0.72,
              sideAngle: (ci % 2 === 0 ? 1 : -1) * (0.48 + Math.floor(ci / 2) * 0.42),
            });
          }
        }
      }

      const interactMgr = window.CrownInteract
        ? window.CrownInteract.createManager({
            game: g,
            playerCtrl: playerCtrl,
            castle: castle,
            actors: actors,
            toast: g.toast,
            onStateChange: function () {
              const curAct = interactMgr ? interactMgr.getActiveActivity() : null;
              if (curAct) {
                const pStr = String(curAct.pose || '') + ' ' + String(curAct.id || '');
                if (/drink_toast|champagne|cocktail|cocoa/.test(pStr)) {
                  recordEventGoal('drink', 1);
                  recordEventGoal('dine', 1);
                } else if (/eat|tea|espresso|meal|pastry/.test(pStr)) {
                  recordEventGoal('dine', 1);
                } else if (/dance|club_dance|waltz/.test(pStr)) {
                  recordEventGoal('dance', 1);
                  recordEventGoal('social', 1);
                } else if (/admire_mirror|pray_chapel|bow_court|write_quill/.test(pStr)) {
                  recordEventGoal('social', 1);
                }
              }
              if (curAct && curAct.pose === 'eat' && (curAct.seats || curAct.partnerAnchor)) {
                const comps = getActiveCompanions();
                if (comps.length) {
                  const seatsList = curAct.seats || [curAct.partnerAnchor];
                  const openNow = getAvailableDiningSeats(seatsList);
                  let si = 0;
                  for (let ci = 0; ci < comps.length && si < openNow.length; ci++) {
                    const comp = comps[ci];
                    if (comp && activeDiningGroup.indexOf(comp) === -1) {
                      activeDiningGroup.push(comp);
                      seatMemberAtChair(comp, openNow[si++], false);
                    }
                  }
                }
              }
              syncHud(playerCtrl.actor.root.position);
            },
          })
        : null;

      const eventMgr = window.CrownEvents
        ? window.CrownEvents.createManager({
            scene: scene,
            castle: castle,
            interactMgr: interactMgr,
            playerCtrl: playerCtrl,
            actors: actors,
            toast: g.toast,
            game: g,
            onGoal: function (goalKey, inc) {
              recordEventGoal(goalKey, inc);
            },
          })
        : null;

      if (playerCtrl && typeof playerCtrl.setTransportListener === 'function') {
        playerCtrl.setTransportListener(function (tr, info) {
          if (info && info.action === 'exit') {
            resumeCompanionsFollowAfterTransport(info);
          } else if (info && info.action === 'enter' && tr) {
            if (tr.kind === 'car' && tr.entity && tr.entity.group) {
              seedCarTrail(tr.entity.group);
            }
            autoBoardCompanionsIntoTransport(tr);
          }
          syncHud(playerCtrl.actor.root.position);
        });
      }

      function findNearestActorByRole(roles, pxNow, pyNow, pzNow) {
        let best = null;
        let bestScore = Infinity;
        for (let i = 0; i < actors.length; i++) {
          const a = actors[i];
          if (roles.indexOf(a.role) === -1) continue;
          const pos = a.mesh.root.position;
          const floorPenalty = Math.abs(pos.y - pyNow) > 1.5 ? 900 : 0;
          const d = Math.hypot(pos.x - pxNow, pos.z - pzNow) + floorPenalty;
          if (d < bestScore) {
            bestScore = d;
            best = a;
          }
        }
        return best;
      }

      function setActorPropVisible(act, propName) {
        if (!act || !act.mesh || !act.mesh.heldProps) return;
        const hp = act.mesh.heldProps;
        Object.keys(hp).forEach(function (k) {
          if (!hp[k]) return;
          if (propName === 'give_meds') {
            hp[k].visible = k === 'medicineCup' || k === 'chart';
          } else {
            hp[k].visible = k === propName;
          }
        });
      }

      function summonActorToPlayer(actorOrId, opts) {
        const act = typeof actorOrId === 'string' ? getActorById(actorOrId) : actorOrId;
        if (!act) return null;
        const cfg = opts || {};
        const pPos = playerCtrl.actor.root.position;
        const pYaw = playerCtrl.actor.root.rotation.y || 0;
        const pxNow = pPos.x;
        const pyNow = pPos.y;
        const pzNow = pPos.z;
        const offDist = typeof cfg.distance === 'number' ? cfg.distance : 1.35;
        const sideAngle = pYaw + (typeof cfg.sideAngle === 'number' ? cfg.sideAngle : 0.42);
        const candOffsets = [0, 0.6, -0.6, 1.2, -1.2, 2.0, -2.0, 2.8];
        let tx = pxNow + Math.sin(sideAngle) * offDist;
        let tz = pzNow + Math.cos(sideAngle) * offDist;
        if (typeof castle.resolveCollision === 'function') {
          let foundSpot = false;
          for (let ci = 0; ci < candOffsets.length; ci++) {
            const ang = sideAngle + candOffsets[ci];
            const cx = pxNow + Math.sin(ang) * offDist;
            const cz = pzNow + Math.cos(ang) * offDist;
            const r = castle.resolveCollision(cx, cz, 0.28, pyNow);
            if (Math.hypot(r.x - cx, r.z - cz) <= 0.35) {
              tx = r.x;
              tz = r.z;
              foundSpot = true;
              break;
            }
          }
          if (!foundSpot) {
            const r = castle.resolveCollision(tx, tz, 0.28, pyNow);
            tx = r.x;
            tz = r.z;
          }
        }
        const nPos = act.mesh.root.position;
        const curDist = Math.hypot(nPos.x - tx, nPos.z - tz);
        const diffFloor = Math.abs(nPos.y - pyNow) > 1.4;
        if (diffFloor || curDist > 16) {
          // Bring via nearby open approach vector so they smoothly walk up without spawning inside walls
          const spawnDists = [5.8, 3.2, 1.8];
          const spawnAngles = [0.35, -0.35, 1.0, -1.0, 1.7, -1.7, 2.4, -2.4, 0];
          let spawnX = tx;
          let spawnZ = tz;
          let pickedSpawn = false;
          for (let di = 0; di < spawnDists.length && !pickedSpawn; di++) {
            for (let ai = 0; ai < spawnAngles.length; ai++) {
              const ang = sideAngle + spawnAngles[ai];
              const cx = pxNow + Math.sin(ang) * spawnDists[di];
              const cz = pzNow + Math.cos(ang) * spawnDists[di];
              if (typeof castle.resolveCollision === 'function') {
                const sr = castle.resolveCollision(cx, cz, 0.28, pyNow);
                if (Math.hypot(sr.x - cx, sr.z - cz) <= 0.35 &&
                    (!castle.hasBlockedSegment || !castle.hasBlockedSegment(sr.x, sr.z, tx, tz, 0.22, pyNow))) {
                  spawnX = sr.x;
                  spawnZ = sr.z;
                  pickedSpawn = true;
                  break;
                }
              } else {
                spawnX = cx;
                spawnZ = cz;
                pickedSpawn = true;
                break;
              }
            }
          }
          const sy = castle.groundHeightAt(spawnX, spawnZ, pyNow);
          nPos.set(spawnX, sy, spawnZ);
          act.homeY = pyNow;
        }
        act.isTalking = false;
        setActorPropVisible(act, cfg.holdProp || null);
        act.summon = {
          active: true,
          targetX: tx,
          targetY: pyNow,
          targetZ: tz,
          pose: cfg.pose || (cfg.holdProp === 'platter' ? 'serve' : 'converse'),
          holdProp: cfg.holdProp || null,
          follow: Boolean(cfg.follow),
          timer: typeof cfg.duration === 'number' ? cfg.duration : 24,
          arrived: false,
          onArrive: cfg.onArrive || null,
          firedArrive: false,
          waypoints: Array.isArray(cfg.waypoints) ? cfg.waypoints.slice() : null,
          wpIdx: 0,
        };
        if (cfg.announce !== false) {
          g.toast(cfg.announceText || (act.name + ' is walking over to you!'));
        }
        return act;
      }

      function findNearestBed(pxNow, pyNow, pzNow) {
        const allSpots = castle.spots || {};
        let bestSpot = null;
        let bestAct = null;
        let bestDist = Infinity;
        Object.keys(allSpots).forEach(function (k) {
          const sp = allSpots[k];
          if (!sp || !Array.isArray(sp.actions)) return;
          const sleepAct = sp.actions.find(function (a) {
            return a.pose === 'sleep' || a.pose === 'nap';
          });
          if (!sleepAct || !sleepAct.anchor) return;
          if (Math.abs((sp.y || 0) - pyNow) > 2.2) return;
          const d = Math.hypot((sp.x || 0) - pxNow, (sp.z || 0) - pzNow);
          if (d < bestDist) {
            bestDist = d;
            bestSpot = sp;
            bestAct = sleepAct;
          }
        });
        return bestSpot ? { spot: bestSpot, sleepAct: bestAct, dist: bestDist } : null;
      }

      function serveMealInBed(optSpot, optSleepAct, preferredActor) {
        const pPos = playerCtrl.actor.root.position;
        const activeAct = interactMgr ? interactMgr.getActiveActivity() : null;
        let targetSleep = optSleepAct;
        let targetSpot = optSpot;

        if (!targetSleep && activeAct && (activeAct.pose === 'sleep' || activeAct.pose === 'nap' || activeAct.pose === 'eat_in_bed')) {
          targetSleep = activeAct;
        }
        if (!targetSleep) {
          const nearestBed = findNearestBed(pPos.x, pPos.y, pPos.z);
          if (nearestBed && nearestBed.dist < 18) {
            targetSpot = nearestBed.spot;
            targetSleep = nearestBed.sleepAct;
          }
        }

        if (targetSleep && targetSleep.anchor && interactMgr) {
          if (playerCtrl.getTransport()) playerCtrl.exitTransport();
          interactMgr.runAction({
            id: 'royal_meal_in_bed',
            label: 'Enjoy Royal Breakfast & Tea in Bed',
            pose: 'eat_in_bed',
            anchor: targetSleep.anchor,
            rates: { hunger: 28, energy: 22, composure: 16, fun: 12 },
            statusText: 'Enjoying silver platter breakfast & rose tea inside bed!',
          });
        }

        const server =
          preferredActor ||
          findNearestActorByRole(['butler', 'maid', 'staff'], pPos.x, pPos.y, pPos.z) ||
          getActorById('butler-henri');

        const bedX = targetSleep && targetSleep.anchor ? targetSleep.anchor.x : pPos.x;
        const bedZ = targetSleep && targetSleep.anchor ? targetSleep.anchor.z : pPos.z;
        const serveX = targetSpot && targetSpot.x ? targetSpot.x : bedX;
        const serveZ = targetSpot && targetSpot.z ? targetSpot.z : bedZ;

        if (server) {
          summonActorToPlayer(server, {
            holdProp: 'platter',
            pose: 'serve',
            distance: 1.55,
            duration: 28,
            announceText: server.name + ' is bringing a silver platter meal to your bedside!',
            onArrive: function () {
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hunger: 55, energy: 35, composure: 20, fun: 16 });
              if (window.CrownAudio) window.CrownAudio.playSelect();
              g.toast(server.name + ' served warm croissants, berries & rose tea in bed! (+55 Food, +35 Energy)');
            },
          });
          if (server.summon) {
            server.summon.targetX = serveX + 1.25;
            server.summon.targetZ = serveZ + 1.1;
          }
        } else if (window.CrownNeeds) {
          window.CrownNeeds.applyBoost({ hunger: 55, energy: 35, composure: 20, fun: 16 });
          g.toast('Silver platter meal served in bed! (+55 Food)');
        }
      }

      function cookForMe(preferredChef) {
        const pPos = playerCtrl.actor.root.position;
        const chef =
          preferredChef ||
          findNearestActorByRole(['chef'], pPos.x, pPos.y, pPos.z) ||
          getActorById('chef-auguste');
        if (!chef) return;
        summonActorToPlayer(chef, {
          holdProp: 'platter',
          pose: 'serve',
          distance: 1.45,
          duration: 24,
          announceText: chef.name + ' is cooking & bringing a gourmet royal platter to you!',
          onArrive: function () {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hunger: 58, fun: 20, composure: 15 });
            if (window.CrownAudio) window.CrownAudio.playSelect();
            g.toast(chef.name + ' prepared truffle brioche & lobster medallions! (+58 Food)');
          },
        });
      }

      function serveChampagne(preferredServer) {
        const pPos = playerCtrl.actor.root.position;
        const srv =
          preferredServer ||
          findNearestActorByRole(['butler', 'maid', 'staff'], pPos.x, pPos.y, pPos.z) ||
          getActorById('butler-sebastien');
        if (!srv) return;
        summonActorToPlayer(srv, {
          holdProp: 'platter',
          pose: 'serve',
          distance: 1.4,
          duration: 24,
          announceText: srv.name + ' is pouring chilled champagne & boxed macarons!',
          onArrive: function () {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ hunger: 36, fun: 24, composure: 18 });
            if (g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 3);
            g.toast(srv.name + ' served Grand Cru champagne & rose macarons! (+36 Food, +3 Clout)');
          },
        });
      }

      function summonMyCar() {
        const vehiclesList = castle.vehicles || [];
        if (!vehiclesList.length) return;
        const pPos = playerCtrl.actor.root.position;
        let car = vehiclesList.find(function (v) { return v.id === 'royal_palace_car'; }) || vehiclesList[0];
        if (!car) return;
        if (playerCtrl.getTransport()) playerCtrl.exitTransport();
        // Deliver cleanly on nearest paved street/apron (never grass) outside or at Château Portico if indoors
        const outdoors = pPos.y < 0.8 && !castle.isInsidePalace(pPos);
        let cx = outdoors ? pPos.x + 3.6 : 0;
        let cz = outdoors ? pPos.z + 2.2 : 5.5;
        if (typeof castle.snapToDrivableSurface === 'function') {
          const snapped = castle.snapToDrivableSurface(cx, cz);
          cx = snapped.x;
          cz = snapped.z;
        }
        if (typeof castle.resolveCollision === 'function') {
          const r = castle.resolveCollision(cx, cz, 1.5, 0, { ignoreEntityId: car.id, carMode: true });
          cx = r.x;
          cz = r.z;
        }
        if (typeof castle.isDrivableSurface === 'function' && !castle.isDrivableSurface(cx, cz, 0.3) && typeof castle.snapToDrivableSurface === 'function') {
          const snapped2 = castle.snapToDrivableSurface(cx, cz);
          cx = snapped2.x;
          cz = snapped2.z;
        }
        car.x = cx;
        car.z = cz;
        car.yaw = Math.PI * 0.5;
        car.group.position.set(cx, 0.02, cz);
        car.group.rotation.y = car.yaw;
        if (car.spot) {
          car.spot.x = cx;
          car.spot.z = cz;
        }
        if (car.group.userData && car.group.userData.carDoors) {
          car.group.userData.carDoors.manualOpen = true;
          car.group.userData.carDoors.doorBurstTimer = 3.0;
        }
        const chauffeur = getActorById('chauffeur-lucien');
        if (chauffeur && outdoors) {
          let lx = cx - 1.55;
          let lz = cz + 0.65;
          if (typeof castle.resolveCollision === 'function') {
            const lr = castle.resolveCollision(lx, lz, 0.28, 0);
            lx = lr.x;
            lz = lr.z;
          }
          summonActorToPlayer(chauffeur, {
            pose: 'converse',
            distance: 2.2,
            duration: 18,
            announce: false,
          });
          if (chauffeur.summon) {
            chauffeur.summon.targetX = lx;
            chauffeur.summon.targetZ = lz;
            chauffeur.summon.targetY = 0;
          }
        }
        g.toast((car.title || 'Royal Car') + ' delivered onto paved road with doors held open!');
      }

      function dismissAllSummons() {
        for (let i = 0; i < actors.length; i++) {
          const a = actors[i];
          a.isCompanion = false;
          a.carriedItem = null;
          if (a.mesh) a.mesh.carriedItem = null;
          if (a.summon) {
            a.summon = null;
            setActorPropVisible(a, null);
            a.homeY = typeof a.origHomeY === 'number' ? a.origHomeY : a.homeY;
            a.mesh.root.position.set(a.homeX, a.homeY || 0, a.homeZ);
          }
        }
        g.toast('Staff & guests returned politely to their posts.');
      }

      // ---- LIVE DOCTOR+NURSE CHECKUP ON PRINCESS ----
      let activeCheckupTimer = 0;
      let activeCheckupLock = false;
      function startMedicalCheckup(mode, actCtx) {
        if (activeCheckupLock) {
          g.toast('A Doctor & Nurse are already finishing your examination!');
          return;
        }
        const cost = mode === 'er' ? 30 : mode === 'or' ? 40 : mode === 'vaccine' ? 15 : 0;
        if (cost > 0 && (g.money || 0) < cost) {
          g.toast('Need ₡' + cost + ' Crowns.');
          return;
        }
        if (playerCtrl.getTransport()) playerCtrl.exitTransport();
        activeCheckupLock = true;
        let doc = getActorById('doctor-moreau');
        let nurse = getActorById('nurse-amelie');
        let patientSpec = {
          id: 'checkup_desk_patient',
          label: 'Hospital Check-Up',
          pose: 'converse',
          anchor: { x: 84.0, y: 0.12, z: -65.2, yaw: Math.PI, floorY: 0.12, exitX: 84.0, exitZ: -63.8, exitYaw: 0 },
          statusText: 'Dr. Moreau & Nurse Amélie are checking your vitals...',
        };
        let docPos = { x: 83.2, y: 0.12, z: -65.2, yaw: Math.PI * 0.5 };
        let nursePos = { x: 84.8, y: 0.12, z: -65.2, yaw: -Math.PI * 0.5 };

        if (mode === 'or') {
          doc = getActorById('surgeon-valmont') || doc;
          nurse = getActorById('nurse-sophie') || nurse;
          patientSpec = {
            id: 'hospital_exam_patient',
            label: 'OR Telemetry Scan',
            pose: 'sleep',
            anchor: { x: 66.5, y: 1.02, z: -77.40, yaw: 0, rigOffsetY: 0.09, floorY: 0.12, exitX: 69.2, exitZ: -78.2, exitYaw: Math.PI * 0.5 },
            statusText: 'Surgeon Valmont & Nurse Sophie performing telemetry scan...',
          };
          docPos = { x: 68.4, y: 0.12, z: -78.6, yaw: -Math.PI * 0.5 };
          nursePos = { x: 68.4, y: 0.12, z: -77.6, yaw: -Math.PI * 0.5 };
        } else if (mode === 'er') {
          doc = getActorById('er-doctor-vance') || doc;
          nurse = getActorById('nurse-clara') || nurse;
          patientSpec = {
            id: 'hospital_bed_4_er_checkup',
            label: 'ER Doctor Check-Up',
            pose: 'sleep',
            anchor: { x: 64.5, y: 0.74, z: -72.00, yaw: 0, rigOffsetY: 0.09, floorY: 0.12, exitX: 65.7, exitZ: -71.4, exitYaw: 0 },
            statusText: 'ER Dr. Vance & Nurse Clara checking trauma vitals in ER Bay 01...',
          };
          const erPatPrev = getActorById('patient-emergency');
          if (erPatPrev && erPatPrev.summon) erPatPrev.summon = null;
          docPos = { x: 65.8, y: 0.12, z: -72.0, yaw: -Math.PI * 0.5 };
          nursePos = { x: 64.5, y: 0.12, z: -70.6, yaw: Math.PI };
        } else if (mode === 'vaccine') {
          doc = getActorById('doctor-moreau') || doc;
          nurse = getActorById('nurse-amelie') || nurse;
          patientSpec = {
            id: 'clinic_vaccine_checkup',
            label: 'Clinic Screening',
            pose: 'converse',
            anchor: { x: 78.5, y: 0.12, z: -63.3, yaw: Math.PI, floorY: 0.12, exitX: 78.5, exitZ: -62.4, exitYaw: 0 },
            statusText: 'Nurse Amélie & Dr. Moreau administering immunity screening...',
          };
          docPos = { x: 77.6, y: 0.12, z: -63.4, yaw: Math.PI * 0.5 };
          nursePos = { x: 79.4, y: 0.12, z: -63.4, yaw: -Math.PI * 0.5 };
        }

        if (interactMgr) {
          interactMgr.runAction(patientSpec);
        }
        if (doc) {
          summonActorToPlayer(doc, { pose: mode === 'or' ? 'work_operate' : 'work_examine', holdProp: 'instrument', duration: 9, announce: false });
          if (doc.summon) {
            doc.summon.targetX = docPos.x;
            doc.summon.targetY = docPos.y;
            doc.summon.targetZ = docPos.z;
          }
        }
        if (nurse) {
          summonActorToPlayer(nurse, { pose: 'work_station', holdProp: 'chart', duration: 9, announce: false });
          if (nurse.summon) {
            nurse.summon.targetX = nursePos.x;
            nurse.summon.targetY = nursePos.y;
            nurse.summon.targetZ = nursePos.z;
          }
        }
        g.toast((doc ? doc.name : 'Doctor') + ' & ' + (nurse ? nurse.name : 'Nurse') + ' are examining your vitals...');
        clearTimeout(activeCheckupTimer);
        activeCheckupTimer = window.setTimeout(function () {
          activeCheckupLock = false;
          if (!active) return;
          if (cost > 0) g.money = Math.max(0, (g.money || 0) - cost);
          const logCheckup = function (note) {
            if (townServices && typeof townServices.recordCitizenCheckup === 'function') {
              townServices.recordCitizenCheckup((g.princess && g.princess.firstName) || 'Crown Heiress', note);
            }
          };
          if (mode === 'or') {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 100, hygiene: 100, composure: 25, hunger: 25 });
            logCheckup('OR Telemetry Scan · 62 BPM · SpO2 99%');
            g.toast('Check-up & Telemetry Scan complete! 62 BPM · SpO2 99% (+100 Energy & Bath)');
          } else if (mode === 'er') {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 85, hygiene: 50, composure: 20 });
            logCheckup('ER Doctor & Nurse Stabilization Complete');
            g.toast('ER Doctor & Nurse stabilized your vitals! (+85 Energy, +50 Bath)');
          } else if (mode === 'vaccine') {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 65, hygiene: 40, composure: 12 });
            logCheckup('Annual Immunity Booster · Cleared');
            g.toast('Immunity Booster & Screening complete! (+65 Energy, +40 Hygiene)');
          } else {
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 40, hygiene: 30, composure: 18, hunger: 10 });
            logCheckup('BP 112/72 · Pulse 68 bpm · Full Clearance');
            if (g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 3);
            g.toast('Medical Check-Up complete! Vitals 112/72 · +40 Energy, +30 Hygiene, +3 Clout.');
          }
          if (interactMgr && patientSpec.pose === 'converse') {
            interactMgr.stopActivity(false);
          }
          if (doc && doc.summon) doc.summon.timer = Math.min(doc.summon.timer, 1.5);
          if (nurse && nurse.summon) nurse.summon.timer = Math.min(nurse.summon.timer, 1.5);
        }, 4200);
      }
      window.CrownHospitalCheckup = { startCheckup: startMedicalCheckup };

      // ---- LIVE ER STRETCHER GURNEY & EMERGENCY EVENT SYSTEM ----
      let erGurneyMesh = null;
      function getErGurneyMesh() {
        if (erGurneyMesh) return erGurneyMesh;
        const grp = new THREE.Group();
        grp.name = 'live-er-stretcher-gurney';
        grp.userData.noMerge = true;
        grp.userData.noFreeze = true;
        const chromeM = new THREE.MeshStandardMaterial({ color: 0xc8d4de, metalness: 0.72, roughness: 0.25 });
        const padM = new THREE.MeshStandardMaterial({ color: 0xe6eff6, roughness: 0.6 });
        const railM = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 });
        const wheelM = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
        const ivBagM = new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.86, roughness: 0.2 });

        const frame = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.06, 1.88), chromeM);
        frame.position.y = 0.48;
        const mattress = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.12, 1.82), padM);
        mattress.position.y = 0.56;
        const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, 0.28), padM);
        pillow.position.set(0, 0.65, -0.68);
        const railL = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.14, 1.10), railM);
        railL.position.set(-0.39, 0.64, 0);
        const railR = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.14, 1.10), railM);
        railR.position.set(0.39, 0.64, 0);
        const pushBar = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.04, 0.04), chromeM);
        pushBar.position.set(0, 0.86, 0.90);
        const ivPole = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.18, 8), chromeM);
        ivPole.position.set(0.34, 1.08, -0.78);
        const ivBag = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.16, 0.05), ivBagM);
        ivBag.position.set(0.34, 1.54, -0.72);
        grp.add(frame, mattress, pillow, railL, railR, pushBar, ivPole, ivBag);

        const legGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.44, 8);
        const wheelGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.035, 10);
        wheelGeo.rotateZ(Math.PI * 0.5);
        [[-0.32, -0.76], [0.32, -0.76], [-0.32, 0.76], [0.32, 0.76]].forEach(function (pt) {
          const leg = new THREE.Mesh(legGeo, chromeM);
          leg.position.set(pt[0], 0.26, pt[1]);
          const wh = new THREE.Mesh(wheelGeo, wheelM);
          wh.position.set(pt[0], 0.055, pt[1]);
          grp.add(leg, wh);
        });
        grp.visible = false;
        scene.add(grp);
        erGurneyMesh = grp;
        return grp;
      }

      let emergencyCooldown = 48;
      let emergencyActiveTimer = 0;
      function triggerEmergencyEvent(manual) {
        if (activeCheckupLock) return;
        const erPat = getActorById('patient-emergency');
        const drVance = getActorById('er-doctor-vance');
        const drMarch = getActorById('er-doctor-marchetti');
        const nurseCl = getActorById('nurse-clara');
        if (!erPat) return;
        emergencyActiveTimer = 18;
        emergencyCooldown = 78;
        window.CrownEmergencyActiveUntil = performance.now() + 18000;

        // Place patient onto rolling ER stretcher gurney at West Ambulance Entrance (x=63.6, z=-61.0)
        const epPos = erPat.mesh.root.position;
        epPos.set(63.6, 0.58, -61.0);
        erPat.homeY = 0.12;
        const gurney = getErGurneyMesh();
        gurney.position.set(63.6, 0.02, -61.0);
        gurney.rotation.y = Math.PI;
        gurney.visible = true;

        const patWps = [
          { x: 65.5, z: -69.5 },
          { x: 64.5, z: -70.6 },
        ];
        erPat.summon = {
          active: true,
          isStretcherArrival: true,
          painUntilOffset: 7.0,
          waypoints: patWps,
          wpIdx: 0,
          targetX: 64.5,
          targetY: 0.74,
          targetZ: -72.00,
          pose: 'bed_pain',
          calmPose: 'sleep',
          holdProp: null,
          follow: false,
          timer: 17.5,
          arrived: false,
          firedArrive: false,
          rigOffsetY: 0.09,
          faceYaw: 0,
          yOverride: 0.74,
        };
        function makeErStaffWps(actObj) {
          const p = actObj.mesh.root.position;
          if (p.x >= 75.6) {
            return [{ x: 75.4, z: -67.5 }, { x: 66.5, z: -69.5 }];
          }
          if (p.z < -74.0) {
            return [{ x: 69.8, z: -74.5 }, { x: 66.5, z: -71.0 }];
          }
          return null;
        }
        if (drVance) {
          drVance.summon = {
            active: true, waypoints: makeErStaffWps(drVance), wpIdx: 0,
            targetX: 65.8, targetY: 0.12, targetZ: -72.0,
            pose: 'work_examine', holdProp: 'instrument', follow: false, timer: 17.5, arrived: false, firedArrive: false,
            faceYaw: -Math.PI * 0.5,
          };
          setActorPropVisible(drVance, 'instrument');
        }
        if (drMarch) {
          drMarch.summon = {
            active: true, waypoints: makeErStaffWps(drMarch), wpIdx: 0,
            targetX: 65.8, targetY: 0.12, targetZ: -70.8,
            pose: 'intern_observe', holdProp: 'chart', follow: false, timer: 17.5, arrived: false, firedArrive: false,
            faceYaw: -Math.PI * 0.75,
          };
          setActorPropVisible(drMarch, 'chart');
        }
        if (nurseCl) {
          nurseCl.homeY = 0.12;
          nurseCl.mesh.root.position.set(63.6, 0.12, -59.9);
          nurseCl.summon = {
            active: true,
            waypoints: [{ x: 65.5, z: -68.4 }, { x: 64.5, z: -69.7 }],
            wpIdx: 0,
            targetX: 64.5, targetY: 0.12, targetZ: -70.6,
            pose: 'give_shot', holdProp: 'syringe', follow: false, timer: 17.5, arrived: false, firedArrive: false,
            faceYaw: Math.PI,
          };
          setActorPropVisible(nurseCl, 'syringe');
        }
        if (manual || Math.hypot(playerCtrl.actor.root.position.x - 75.0, playerCtrl.actor.root.position.z - -67.0) < 62) {
          g.toast('LIVE EMERGENCY: Stretcher gurney rushing patient into ER Bay 01 — Nurse Clara preparing pain shot!');
        }
      }

      // ---- NURSE SUPPLY ERRANDS (GLOVES BOX & OUTPATIENT PHARMACY BAG) ----
      function findHospitalNurseForErrand(preferredNurse) {
        if (preferredNurse && preferredNurse.role === 'nurse') return preferredNurse;
        const pPos = playerCtrl && playerCtrl.actor ? playerCtrl.actor.root.position : { x: 84, y: 0.12, z: -72 };
        let best = null;
        let bestScore = Infinity;
        for (let i = 0; i < actors.length; i++) {
          const a = actors[i];
          if (!a || (a.role !== 'nurse' && String(a.id || '').indexOf('nurse-') !== 0)) continue;
          const pos = a.mesh && a.mesh.root ? a.mesh.root.position : { x: 0, y: 0, z: 0 };
          const d = Math.hypot(pos.x - pPos.x, pos.z - pPos.z) + (a.hospitalFloor === 'GF' ? 0 : 120);
          if (d < bestScore) {
            bestScore = d;
            best = a;
          }
        }
        return best || getActorById('nurse-amelie') || getActorById('nurse-clara');
      }

      function dispatchNurseSupplyErrand(errandType, preferredNurse) {
        const nurse = findHospitalNurseForErrand(preferredNurse);
        if (!nurse) {
          g.toast('No nurse available nearby for hospital supply dispatch right now.');
          return null;
        }
        const isGloves = errandType === 'gloves';
        const pPos = playerCtrl.actor.root.position;
        const pxNow = pPos.x;
        const pyNow = pPos.y;
        const pzNow = pPos.z;
        const inB7 = !isGloves && pxNow >= 56 && pxNow <= 92 && pzNow <= -104 && pzNow >= -138 && Math.abs(pyNow - 0.12) < 1.5;

        const pickupLoc = isGloves
          ? { x: 102.4, y: 0.12, z: -83.6, yaw: Math.PI, label: 'Medical Supply Room' }
          : inB7
            ? { x: 82.4, y: 0.12, z: -119.1, yaw: 0, label: 'Outpatient Dispensary' }
            : { x: 96.5, y: 0.12, z: -85.0, yaw: Math.PI, label: 'Main Pharmacy' };
        const carryProp = isGloves ? 'gloveBox' : 'pharmacyBag';
        const itemLabel = isGloves ? 'Sterile Nitrile Gloves Box' : 'Outpatient Prescription Bag';

        const nPos = nurse.mesh.root.position;
        const nurseFarFromPickup = Math.abs(nPos.y - pickupLoc.y) > 1.5 || Math.hypot(nPos.x - pickupLoc.x, nPos.z - pickupLoc.z) > 48;
        if (nurseFarFromPickup) {
          nPos.set(84.0, pickupLoc.y, inB7 ? -119.0 : -79.5);
          nurse.homeY = pickupLoc.y;
        }

        const pickupWps = (!inB7 && nPos.x < 81.5 && nPos.z > -82.0)
          ? [{ x: 84.0, z: -79.2 }, { x: 94.0, z: -80.4 }]
          : null;

        nurse.isTalking = false;
        nurse.carriedItem = null;
        if (nurse.mesh) nurse.mesh.carriedItem = null;
        setActorPropVisible(nurse, 'chart');

        nurse.summon = {
          active: true,
          targetX: pickupLoc.x,
          targetY: pickupLoc.y,
          targetZ: pickupLoc.z,
          waypoints: pickupWps,
          wpIdx: 0,
          pose: 'work_operate',
          holdProp: 'chart',
          carryProp: null,
          pickupWait: 0.85,
          follow: false,
          timer: 32,
          arrived: false,
          firedArrive: false,
          faceYaw: pickupLoc.yaw,
          nextLeg: {
            carryProp: carryProp,
            itemLabel: itemLabel,
            pickupLabel: pickupLoc.label,
            isGloves: isGloves,
          },
        };
        g.toast(nurse.name + ' is heading to ' + pickupLoc.label + ' to collect ' + itemLabel + '!');
        return nurse;
      }

      // ---- 7 REAL-WORLD HOSPITAL HIGHLIGHTS TRIGGERS & COURIERS ----
      function triggerCodeBlueEvent(manual) {
        const erPat = getActorById('patient-emergency');
        const drVance = getActorById('er-doctor-vance');
        const drMarch = getActorById('er-doctor-marchetti');
        const nurseCl = getActorById('nurse-clara');
        const internMj = getActorById('intern-minjun');
        if (!erPat) return;
        emergencyActiveTimer = 18;
        emergencyCooldown = 78;
        window.CrownEmergencyActiveUntil = performance.now() + 18000;
        if (erGurneyMesh) erGurneyMesh.visible = false;

        erPat.homeY = 0.12;
        erPat.mesh.root.position.set(64.5, 0.74, -72.00);
        erPat.summon = {
          active: true,
          targetX: 64.5, targetY: 0.74, targetZ: -72.00,
          waypoints: null, wpIdx: 0,
          pose: 'bed_pain',
          holdProp: null,
          follow: false, timer: 18.0, arrived: true, firedArrive: false,
          rigOffsetY: 0.09, faceYaw: 0, yOverride: 0.74,
        };
        if (drVance) {
          drVance.homeY = 0.12;
          if (Math.hypot(drVance.mesh.root.position.x - 65.65, drVance.mesh.root.position.z - -72.0) > 22) {
            drVance.mesh.root.position.set(69.8, 0.12, -74.5);
          }
          drVance.summon = {
            active: true, waypoints: null, wpIdx: 0,
            targetX: 65.65, targetY: 0.12, targetZ: -72.0,
            pose: 'cpr_resus', holdProp: null, follow: false, timer: 18.0, arrived: false, firedArrive: false,
            faceYaw: -Math.PI * 0.5,
          };
          setActorPropVisible(drVance, null);
        }
        if (nurseCl) {
          nurseCl.homeY = 0.12;
          if (Math.hypot(nurseCl.mesh.root.position.x - 64.5, nurseCl.mesh.root.position.z - -70.55) > 22) {
            nurseCl.mesh.root.position.set(67.2, 0.12, -69.5);
          }
          nurseCl.summon = {
            active: true, waypoints: null, wpIdx: 0,
            targetX: 64.5, targetY: 0.12, targetZ: -70.55,
            pose: 'give_shot', holdProp: 'syringe', follow: false, timer: 18.0, arrived: false, firedArrive: false,
            faceYaw: Math.PI,
          };
          setActorPropVisible(nurseCl, 'syringe');
        }
        const obsDoc = drMarch || internMj;
        if (obsDoc) {
          obsDoc.homeY = 0.12;
          if (Math.hypot(obsDoc.mesh.root.position.x - 65.7, obsDoc.mesh.root.position.z - -70.8) > 22) {
            obsDoc.mesh.root.position.set(68.2, 0.12, -70.8);
          }
          obsDoc.summon = {
            active: true, waypoints: null, wpIdx: 0,
            targetX: 65.7, targetY: 0.12, targetZ: -70.8,
            pose: 'intern_observe', holdProp: 'chart', follow: false, timer: 18.0, arrived: false, firedArrive: false,
            faceYaw: -Math.PI * 0.75,
          };
          setActorPropVisible(obsDoc, 'chart');
        }
        if (manual || Math.hypot(playerCtrl.actor.root.position.x - 75.0, playerCtrl.actor.root.position.z - -67.0) < 62) {
          g.toast('LIVE CODE BLUE: Dr. Vance performing rapid chest compressions & defibrillation in ER Bay 01!');
        }
      }

      function triggerHeliRescueEvent(manual) {
        const medTae = getActorById('medic-15f-heli');
        const heliPat = getActorById('patient-15f-medevac');
        if (!medTae && !heliPat) return;
        window.CrownEmergencyActiveUntil = performance.now() + 16500;
        if (heliPat) {
          heliPat.homeY = 53.32;
          heliPat.mesh.root.position.set(68.5, 53.32, -75.8);
          heliPat.summon = {
            active: true,
            waypoints: [{ x: 70.6, z: -70.5 }],
            wpIdx: 0,
            targetX: 70.8, targetY: 53.32, targetZ: -65.0,
            pose: 'pain',
            holdProp: null,
            follow: false,
            timer: 16.5,
            arrived: false,
            firedArrive: false,
            faceYaw: 0,
          };
        }
        if (medTae) {
          medTae.homeY = 53.32;
          medTae.mesh.root.position.set(69.6, 53.32, -74.6);
          medTae.summon = {
            active: true,
            waypoints: [{ x: 71.8, z: -70.2 }],
            wpIdx: 0,
            targetX: 72.2, targetY: 53.32, targetZ: -65.0,
            pose: 'work_examine',
            holdProp: 'instrument',
            follow: false,
            timer: 16.5,
            arrived: false,
            firedArrive: false,
            faceYaw: -Math.PI * 0.5,
          };
          setActorPropVisible(medTae, 'instrument');
        }
        if (manual || Math.abs(playerCtrl.actor.root.position.y - 53.32) < 6) {
          g.toast('15F DOCTOR-HELI MEDEVAC: Flight Paramedic Tae rushing coastal trauma arrival off the helipad!');
        }
      }

      function dispatchHospitalCourier(kind, preferredStaff) {
        let cfg;
        if (kind === 'blood') {
          cfg = {
            staff: preferredStaff || getActorById('tech-3f-blood') || getActorById('path-3f-lab') || findHospitalNurseForErrand(),
            pickup: { x: 101.0, y: 7.72, z: -83.0, yaw: Math.PI, label: '3F Blood Bank Vault' },
            spawn: { x: 93.0, y: 7.72, z: -75.5 },
            carryProp: 'bloodPack',
            itemLabel: 'Type O-Neg Crossmatched Blood Pack',
            reward: 105,
          };
        } else if (kind === 'sterile') {
          cfg = {
            staff: preferredStaff || getActorById('cssd-tech-yuna') || getActorById('nurse-4f-scrub') || findHospitalNurseForErrand(),
            pickup: { x: 101.2, y: 11.52, z: -85.2, yaw: Math.PI, label: '4F CSSD Sterile Core Lift' },
            spawn: { x: 93.0, y: 11.52, z: -75.5 },
            carryProp: 'sterileTray',
            itemLabel: 'Autoclaved 4F Surgical Instrument Tray',
            reward: 110,
          };
        } else {
          cfg = {
            staff: preferredStaff || getActorById('cafeteria-chef-jun') || findHospitalNurseForErrand(),
            pickup: { x: 93.5, y: -3.8, z: -86.6, yaw: Math.PI, label: 'B1 Hospital Dietary Kitchen' },
            spawn: { x: 88.0, y: -3.8, z: -79.0 },
            carryProp: 'mealTray',
            itemLabel: 'Inpatient Dietary Meal Tray',
            reward: 90,
          };
        }
        const courier = cfg.staff;
        if (!courier) {
          g.toast('Hospital courier staff busy right now — try again shortly.');
          return null;
        }
        const nPos = courier.mesh.root.position;
        if (Math.abs(nPos.y - cfg.pickup.y) > 1.5 || Math.hypot(nPos.x - cfg.pickup.x, nPos.z - cfg.pickup.z) > 45) {
          nPos.set(cfg.spawn.x, cfg.spawn.y, cfg.spawn.z);
          courier.homeY = cfg.pickup.y;
        }
        courier.isTalking = false;
        courier.carriedItem = null;
        if (courier.mesh) courier.mesh.carriedItem = null;
        setActorPropVisible(courier, 'chart');
        courier.summon = {
          active: true,
          targetX: cfg.pickup.x,
          targetY: cfg.pickup.y,
          targetZ: cfg.pickup.z,
          waypoints: null,
          wpIdx: 0,
          pose: 'work_operate',
          holdProp: 'chart',
          carryProp: null,
          pickupWait: 0.9,
          follow: false,
          timer: 34,
          arrived: false,
          firedArrive: false,
          faceYaw: cfg.pickup.yaw,
          nextLeg: {
            carryProp: cfg.carryProp,
            itemLabel: cfg.itemLabel,
            pickupLabel: cfg.pickup.label,
            isGloves: false,
            reward: cfg.reward,
          },
        };
        g.toast(courier.name + ' is collecting ' + cfg.itemLabel + ' at ' + cfg.pickup.label + '!');
        return courier;
      }

      // ---- CHAUFFEUR DRIVE & CAR PASSENGERS ----
      const CHAUFFEUR_DESTINATIONS = [
        { id: 'palace', title: 'Grand Château Portico', x: 0, z: 5.5, yaw: Math.PI * 0.5 },
        { id: 'hotel', title: 'Grand Hôtel Montieri & Valet Lot', x: 125.0, z: 9.8, yaw: Math.PI * 0.5 },
        { id: 'bakery', title: 'Wallflour & Maison Brioche Bakery', x: -84.0, z: 48.0, yaw: -Math.PI * 0.5 },
        { id: 'hospital', title: 'Seoul Royal University Medical Centre', x: 79.6, z: -54.0, yaw: Math.PI * 0.5 },
        { id: 'pizza', title: 'Palazzo Napoli Pizzeria', x: -139.0, z: 48.0, yaw: -Math.PI * 0.5 },
        { id: 'club', title: 'Club Couronne Privé Nightclub', x: 133.6, z: 48.0, yaw: Math.PI * 0.5 },
        { id: 'pool', title: 'Villa Azure Resort Pool', x: 79.6, z: 19.2, yaw: Math.PI * 0.5 },
        { id: 'stables', title: 'Royal Stables & Paddock', x: -136.0, z: 0.0, yaw: -Math.PI * 0.5 },
        { id: 'farm', title: 'Greenfields Royal Farm', x: -153.5, z: -32.0, yaw: -Math.PI * 0.5 },
        { id: 'elmwood', title: 'Elmwood 3-Bedroom Houses', x: -83.0, z: 0.0, yaw: -Math.PI * 0.5 },
        { id: 'university', title: 'Crown University & High School', x: 106.5, z: 0.0, yaw: Math.PI * 0.5 },
        { id: 'bank_salon', title: 'Royal Crown Bank & Lumina Salon', x: -194.0, z: 0.0, yaw: -Math.PI * 0.5 },
        { id: 'gym_library', title: 'Couronne Athletic Club & Library', x: -194.0, z: 48.0, yaw: -Math.PI * 0.5 },
        { id: 'cinema_offices', title: 'Riviera Cinema & Business Offices', x: 198.0, z: 0.0, yaw: Math.PI * 0.5 },
        { id: 'community_apts', title: 'Community Centre & Belvedere Apts', x: 206.0, z: 19.2, yaw: Math.PI * 0.5 },
        { id: 'villa_west', title: 'Villa Soléa Waterfront (West Beach)', x: -194.0, z: 48.0, yaw: -Math.PI * 0.5 },
        { id: 'villa_east', title: 'Cap d’Azur Villa & Cliff (East Beach)', x: 206.0, z: 48.0, yaw: Math.PI * 0.5 },
        { id: 'primary_school', title: 'Royal Primary Academy & Playground', x: -218.0, z: 32.0, yaw: -Math.PI * 0.5 },
        { id: 'cafeteria', title: 'Royal Campus Bistro & Cafeteria', x: 138.5, z: 19.2, yaw: 0 },
        { id: 'lecture_hall', title: 'Amphithéâtre Royal Lecture Hall', x: 92.5, z: -38.5, yaw: Math.PI * 0.5 },
        { id: 'sports_grounds', title: 'Royal Campus Athletics & Tennis Courts', x: 222.0, z: 34.0, yaw: Math.PI * 0.5 },
        { id: 'airfield', title: 'Royal Riviera Airfield & Private Jet', x: 253.0, z: 34.0, yaw: Math.PI * 0.5 },
      ];

      let roadGraphCache = null;
      function getRoadGraph() {
        if (roadGraphCache) return roadGraphCache;
        const nodes = [];
        const edges = [];
        function addNode(x, z) {
          for (let i = 0; i < nodes.length; i++) {
            if (Math.hypot(nodes[i].x - x, nodes[i].z - z) < 0.1) return i;
          }
          nodes.push({ x: x, z: z });
          edges.push([]);
          return nodes.length - 1;
        }
        function isEdgeClean(x0, z0, x1, z1) {
          const dist = Math.hypot(x1 - x0, z1 - z0);
          const steps = Math.max(4, Math.ceil(dist / 0.8));
          for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            const x = x0 + (x1 - x0) * t;
            const z = z0 + (z1 - z0) * t;
            if (typeof castle.isDrivableSurface === 'function' && !castle.isDrivableSurface(x, z, 0.3)) return false;
          }
          if (typeof castle.hasBlockedSegment === 'function' && castle.hasBlockedSegment(x0, z0, x1, z1, 0.9, 0, { carMode: true })) return false;
          return true;
        }
        function linkIfClean(x0, z0, x1, z1) {
          if (isEdgeClean(x0, z0, x1, z1)) {
            const a = addNode(x0, z0);
            const b = addNode(x1, z1);
            const w = Math.hypot(x1 - x0, z1 - z0);
            edges[a].push({ to: b, w: w });
            edges[b].push({ to: a, w: w });
          }
        }
        function connectAxis(xs, zs) {
          for (let zi = 0; zi < zs.length; zi++) {
            const z = zs[zi];
            for (let xi = 0; xi < xs.length - 1; xi++) {
              linkIfClean(xs[xi], z, xs[xi + 1], z);
            }
          }
          for (let xi = 0; xi < xs.length; xi++) {
            const x = xs[xi];
            for (let zi = 0; zi < zs.length - 1; zi++) {
              linkIfClean(x, zs[zi], x, zs[zi + 1]);
            }
          }
        }
        // Core West, Courtyard & East Road Grid (splitting around the 3 Roundabouts!)
        connectAxis([-153.5, -123.5, -95.0, -67.0, -44.0], [-10.5, 0.0, 48.0]);
        connectAxis([-123.5, -95.0, -67.0, -44.0], [0.0, 19.2, 48.0]);
        connectAxis([-153.5, -67.0], [-32.0, -10.5]);
        connectAxis([-44.0, -20.0, 0.0, 20.0, 44.0], [4.8, 20.2, 36.5, 48.0]);
        connectAxis([0.0], [4.8, 5.5, 20.2, 36.5, 48.0]);
        connectAxis([44.0, 67.0, 92.5, 120.5, 156.5], [-10.5, 0.0, 19.2, 48.0]);
        connectAxis([67.0, 92.5, 120.5, 156.5], [-32.0, -10.5]);
        connectAxis([55.5, 67.0, 79.6, 92.5, 112.5], [-54.0, -10.5]);
        connectAxis([55.5, 112.5], [-160.0, -54.0]);
        connectAxis([92.5], [-38.5, -32.0]);
        connectAxis([120.5], [0.0, 9.8, 19.2]);
        connectAxis([120.5, 125.0], [9.8]);
        connectAxis([120.5, 138.5, 156.5], [19.2]);

        // Expanded West District Streets (-218, -186, -153.5) + Primary Academy (-218, 32)
        connectAxis([-218.0, -186.0, -153.5], [0.0, 48.0]);
        connectAxis([-218.0], [0.0, 19.2, 32.0, 48.0]);

        // Expanded East District Streets (156.5, 190.0, 222.0) + Airfield Loop (253.0)
        connectAxis([156.5, 190.0, 222.0], [0.0, 48.0]);
        connectAxis([156.5, 222.0], [0.0, 19.2, 48.0]);
        connectAxis([222.0], [19.2, 34.0, 48.0]);
        connectAxis([222.0, 253.0], [0.0, 19.2, 48.0]);
        connectAxis([253.0], [0.0, 19.2, 34.0, 48.0]);

        // Circumferential 8-Node Octagon Rings + Street Tangents for all 3 Landscaped Roundabouts
        const rbs = [
          { x: -153.5, z: 19.2, westX: -181.2, eastX: -123.5, southZ: 48.0, northZ: 0.0 },
          { x: -186.0, z: 19.2, westX: -218.0, eastX: -158.3, southZ: 48.0, northZ: 0.0 },
          { x: 190.0, z: 19.2, westX: 156.5, eastX: 222.0, southZ: 48.0, northZ: 0.0 },
        ];
        rbs.forEach(function (rb) {
          const ringR = 4.85;
          const pts = [];
          for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2;
            pts.push([rb.x + Math.cos(ang) * ringR, rb.z + Math.sin(ang) * ringR]);
          }
          for (let k = 0; k < 8; k++) {
            const n = (k + 1) % 8;
            linkIfClean(pts[k][0], pts[k][1], pts[n][0], pts[n][1]);
          }
          linkIfClean(pts[0][0], pts[0][1], rb.eastX, rb.z); // East tangent
          linkIfClean(pts[4][0], pts[4][1], rb.westX, rb.z); // West tangent
          linkIfClean(pts[2][0], pts[2][1], rb.x, rb.southZ); // South tangent
          linkIfClean(pts[6][0], pts[6][1], rb.x, rb.northZ); // North tangent
        });
        linkIfClean(-194.0, 48.0, -186.0, 48.0);
        linkIfClean(-194.0, 0.0, -186.0, 0.0);
        linkIfClean(198.0, 0.0, 190.0, 0.0);
        linkIfClean(206.0, 48.0, 190.0, 48.0);
        linkIfClean(206.0, 19.2, 194.85, 19.2);
        linkIfClean(206.0, 19.2, 222.0, 19.2);

        roadGraphCache = { nodes: nodes, edges: edges, isEdgeClean: isEdgeClean };
        return roadGraphCache;
      }

      function buildCarRoadWaypoints(sx, sz, dx, dz, endYaw) {
        const rg = getRoadGraph();
        const nodes = rg.nodes;
        const edges = rg.edges;
        const isEdgeClean = rg.isEdgeClean;
        const sSnap = typeof castle.snapToDrivableSurface === 'function' ? castle.snapToDrivableSurface(sx, sz) : { x: sx, z: sz };
        const dSnap = typeof castle.snapToDrivableSurface === 'function' ? castle.snapToDrivableSurface(dx, dz) : { x: dx, z: dz };

        function attachPt(pt) {
          const list = [];
          for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            const d = Math.hypot(n.x - pt.x, n.z - pt.z);
            if (d <= 60 && isEdgeClean(pt.x, pt.z, n.x, n.z)) list.push({ i: i, d: d });
          }
          list.sort(function (a, b) { return a.d - b.d; });
          if (!list.length) {
            let bi = 0;
            let bd = Infinity;
            for (let i = 0; i < nodes.length; i++) {
              const d = Math.hypot(nodes[i].x - pt.x, nodes[i].z - pt.z);
              if (d < bd) { bd = d; bi = i; }
            }
            list.push({ i: bi, d: bd });
          }
          return list.slice(0, 4);
        }

        const starts = attachPt(sSnap);
        const ends = attachPt(dSnap);
        const endMap = {};
        ends.forEach(function (e) { endMap[e.i] = e.d; });

        const dist = new Array(nodes.length).fill(Infinity);
        const prev = new Array(nodes.length).fill(-1);
        const vis = new Array(nodes.length).fill(false);
        starts.forEach(function (s) { dist[s.i] = s.d; });

        let bestEndNode = -1;
        let bestTotal = Infinity;
        for (let iter = 0; iter < nodes.length; iter++) {
          let u = -1;
          let ud = Infinity;
          for (let i = 0; i < nodes.length; i++) {
            if (!vis[i] && dist[i] < ud) { ud = dist[i]; u = i; }
          }
          if (u === -1) break;
          vis[u] = true;
          if (typeof endMap[u] === 'number' && ud + endMap[u] < bestTotal) {
            bestTotal = ud + endMap[u];
            bestEndNode = u;
          }
          for (let ei = 0; ei < edges[u].length; ei++) {
            const e = edges[u][ei];
            if (ud + e.w < dist[e.to]) { dist[e.to] = ud + e.w; prev[e.to] = u; }
          }
        }

        const raw = [];
        if (Math.hypot(sSnap.x - sx, sSnap.z - sz) > 0.25) raw.push({ x: sSnap.x, z: sSnap.z });
        const nodeSeq = [];
        let cur = bestEndNode;
        while (cur !== -1) {
          nodeSeq.unshift(nodes[cur]);
          cur = prev[cur];
        }
        for (let i = 0; i < nodeSeq.length; i++) raw.push({ x: nodeSeq[i].x, z: nodeSeq[i].z });
        if (Math.hypot(dSnap.x - dx, dSnap.z - dz) > 0.25) raw.push({ x: dSnap.x, z: dSnap.z });
        raw.push({ x: dx, z: dz, yaw: endYaw });

        const out = [];
        for (let i = 0; i < raw.length; i++) {
          const p = raw[i];
          if (out.length && Math.hypot(p.x - out[out.length - 1].x, p.z - out[out.length - 1].z) < 0.25 && typeof p.yaw === 'undefined') {
            continue;
          }
          out.push(p);
        }
        return out;
      }

      function resolveTargetVehicle(vehicleId) {
        const list = castle.vehicles || [];
        if (vehicleId) {
          const found = list.find(function (v) { return v.id === vehicleId; });
          if (found) return found;
        }
        const curTr = playerCtrl.getTransport();
        if (curTr && curTr.kind === 'car' && curTr.entity) return curTr.entity;
        return list.find(function (v) { return v.id === 'royal_palace_car'; }) || list[0] || null;
      }

      function openChauffeurRideSheet(vehicleId) {
        const carDef = resolveTargetVehicle(vehicleId);
        const lucien = getActorById('chauffeur-lucien');
        if (!carDef || !lucien) {
          g.toast('No vehicle or Chauffeur Lucien available right now.');
          return;
        }
        actionTitle.textContent = 'Chauffeur Lucien — Choose Destination';
        actionList.innerHTML = '';
        CHAUFFEUR_DESTINATIONS.forEach(function (dest) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'world-action-item';
          const tEl = document.createElement('strong');
          tEl.textContent = 'Drive to ' + dest.title;
          const hEl = document.createElement('span');
          hEl.textContent = 'Sit in passenger seat while Lucien drives ' + (carDef.title || 'Royal Car') + ' there';
          btn.appendChild(tEl);
          btn.appendChild(hEl);
          btn.addEventListener('click', function () {
            closeActionSheet();
            const wps = buildCarRoadWaypoints(carDef.x, carDef.z, dest.x, dest.z, dest.yaw);
            playerCtrl.setChauffeurRide(carDef, lucien, wps, dest.title, function (arrivedTitle) {
              g.toast('Chauffeur Lucien pulled up cleanly at ' + arrivedTitle + '!');
            });
            g.toast('Chauffeur Lucien is driving you to ' + dest.title + '!');
            syncHud(playerCtrl.actor.root.position);
          });
          actionList.appendChild(btn);
        });
        actionOverlay.classList.add('open');
      }

      function openCarPassengersSheet(vehicleId) {
        const carDef = resolveTargetVehicle(vehicleId);
        if (!carDef) return;
        const curTr = playerCtrl.getTransport();
        if (!curTr || curTr.kind !== 'car' || curTr.entity.id !== carDef.id) {
          playerCtrl.enterCar(carDef);
        }
        actionTitle.textContent = 'Invite Companions Into ' + (carDef.title || 'Car');
        actionList.innerHTML = '';

        const seatedList = playerCtrl.getPassengers ? playerCtrl.getPassengers() : [];
        const seatedMap = {};
        for (let i = 0; i < seatedList.length; i++) seatedMap[seatedList[i].id] = seatedList[i];

        const chaufBtn = document.createElement('button');
        chaufBtn.type = 'button';
        chaufBtn.className = 'world-action-item';
        const cTitle = document.createElement('strong');
        cTitle.textContent = 'Have Chauffeur Lucien Drive Us Instead';
        const cHint = document.createElement('span');
        cHint.textContent = 'Pick a destination while everyone rides along in back';
        chaufBtn.appendChild(cTitle);
        chaufBtn.appendChild(cHint);
        chaufBtn.addEventListener('click', function () {
          openChauffeurRideSheet(carDef.id);
        });
        actionList.appendChild(chaufBtn);

        const candidates = actors.filter(function (a) {
          return a.id !== 'chauffeur-lucien' && (a.actorCategory === 'friend' || a.actorCategory === 'staff' || a.actorCategory === 'citizen') && a.ageGroup !== 'toddler';
        }).slice(0, 24);

        const convoyBtn = document.createElement('button');
        convoyBtn.type = 'button';
        convoyBtn.className = 'world-action-item s4-card s4-cat-friendly';
        const cvT = document.createElement('strong');
        cvT.textContent = 'Invite 12+ Besties & Court (Royal Convoy · ' + seatedList.length + '/14)';
        const cvH = document.createElement('span');
        cvH.textContent = 'Fills your car plus trailing Royal Escort Sedans with up to 14 guests!';
        convoyBtn.appendChild(cvT);
        convoyBtn.appendChild(cvH);
        convoyBtn.addEventListener('click', function () {
          let added = 0;
          for (let ci = 0; ci < candidates.length; ci++) {
            const c = candidates[ci];
            if (!seatedMap[c.id] && playerCtrl.addPassenger({ id: c.id, name: c.name, actor: c.mesh, npcRef: c })) {
              c.isCompanion = true;
              added++;
            }
          }
          g.toast(added ? (added + ' guests joined your Royal Motorcade Convoy!') : 'All 14 convoy seats are already filled!');
          openCarPassengersSheet(carDef.id);
          syncHud(playerCtrl.actor.root.position);
        });
        actionList.appendChild(convoyBtn);

        candidates.forEach(function (act) {
          const isIn = Boolean(seatedMap[act.id]);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'world-action-item';
          const tEl = document.createElement('strong');
          tEl.textContent = (isIn ? '✓ Unboard ' : '+ Board ') + act.name;
          const hEl = document.createElement('span');
          hEl.textContent = isIn ? ('Seat: ' + seatedMap[act.id].seatKey.replace('convoy', 'Escort #')) : (act.roleLabel || 'Court Guest');
          btn.appendChild(tEl);
          btn.appendChild(hEl);
          btn.addEventListener('click', function () {
            if (isIn) {
              act.isCompanion = false;
              playerCtrl.removePassenger(act.id);
              g.toast(act.name + ' stepped out of the motorcade.');
            } else {
              const ok = playerCtrl.addPassenger({ id: act.id, name: act.name, actor: act.mesh, npcRef: act });
              if (!ok) g.toast('All 14 convoy passenger seats are full! Unboard someone first.');
              else {
                act.isCompanion = true;
                g.toast(act.name + ' climbed into your Royal Motorcade!');
              }
            }
            openCarPassengersSheet(carDef.id);
            syncHud(playerCtrl.actor.root.position);
          });
          actionList.appendChild(btn);
        });
        actionOverlay.classList.add('open');
      }

      // ---- MULTI-CHAIR "CALL TO MEAL" & DINE WITH SOMEONE ----
      let activeDiningGroup = [];
      function releaseDiningGroup() {
        for (let di = 0; di < activeDiningGroup.length; di++) {
          const dm = activeDiningGroup[di];
          if (!dm) continue;
          if (dm.mesh) {
            dm.mesh.carryingFood = false;
            dm.mesh.mealMode = 'meal';
          }
          setActorPropVisible(dm, null);
          if (dm.wasInPose) {
            resetNpcToUpright(dm, false);
            dm.wasInPose = false;
          }
          if (dm.isCompanion) {
            const pPos = playerCtrl.actor.root.position;
            const pyNow = pPos.y;
            if (dm.mesh && dm.mesh.root) {
              dm.mesh.root.position.y = castle.groundHeightAt(dm.mesh.root.position.x, dm.mesh.root.position.z, pyNow);
            }
            summonActorToPlayer(dm, {
              follow: true,
              announce: false,
              distance: 1.55 + Math.floor(di / 2) * 0.7,
              sideAngle: (di % 2 === 0 ? 1 : -1) * (0.48 + Math.floor(di / 2) * 0.42),
            });
          } else {
            dm.summon = null;
            if (dm.mesh && dm.mesh.root) {
              dm.mesh.root.position.set(dm.homeX, dm.homeY || 0, dm.homeZ);
            }
          }
        }
        activeDiningGroup = [];
      }

      function seatMemberAtChair(act, seat, instantSit, foodSpec) {
        if (!act || !seat) return;
        const nPos = act.mesh.root.position;
        const diffFloor = Math.abs(nPos.y - seat.y) > 1.3;
        const distFar = Math.hypot(nPos.x - seat.x, nPos.z - seat.z) > 22;
        if (diffFloor || distFar) {
          const sx = typeof seat.approachX === 'number' ? seat.approachX : seat.x;
          const sz = typeof seat.approachZ === 'number' ? seat.approachZ : seat.z;
          nPos.set(sx, seat.y, sz);
          act.homeY = seat.y;
        }
        const guestMeal = foodSpec || g.carriedFood || {
          mode: 'meal',
          plateHex: 0xd97706,
          soupHex: 0xb45309,
          drinkHex: 0x0ea5e9,
        };
        act.isTalking = false;
        act.mesh.carryingFood = true;
        act.mesh.mealMode = guestMeal.mode || 'meal';
        if (typeof act.mesh.setMealAppearance === 'function') {
          act.mesh.setMealAppearance(guestMeal);
        }
        setActorPropVisible(act, 'mealTray');
        if (instantSit) {
          nPos.set(seat.x, seat.y, seat.z);
          act.mesh.root.rotation.y = seat.yaw || 0;
        }
        act.summon = {
          active: true,
          targetX: seat.x,
          targetY: seat.y,
          targetZ: seat.z,
          pose: 'eat_meal',
          holdProp: 'eat_meal',
          follow: false,
          timer: 180,
          arrived: Boolean(instantSit),
          firedArrive: Boolean(instantSit),
          rigOffsetY: seat.rigOffsetY,
          faceYaw: seat.yaw,
          yOverride: seat.y,
          waypoints: instantSit || typeof seat.approachX !== 'number' ? null : [{ x: seat.approachX, z: seat.approachZ }],
          wpIdx: 0,
          assignedSeat: seat,
        };
      }

      function resolveDiningSeats(targetSpot, activeAct) {
        let seatsList =
          (targetSpot && targetSpot.seats) ||
          (activeAct && activeAct.seats) ||
          (activeAct && activeAct.partnerAnchor ? [activeAct.partnerAnchor] : null);
        if (!seatsList || !seatsList.length) {
          const baseEat = targetSpot && Array.isArray(targetSpot.actions)
            ? targetSpot.actions.find(function (a) { return a && (a.pose === 'eat' || a.pose === 'sit') && a.anchor; })
            : null;
          if (baseEat && baseEat.anchor) {
            if (Array.isArray(baseEat.anchor.seats) && baseEat.anchor.seats.length) {
              seatsList = baseEat.anchor.seats;
            } else {
              const a = baseEat.anchor;
              const yaw = a.yaw || 0;
              const oppYaw = yaw + Math.PI;
              const offX = Math.sin(yaw) * 1.15;
              const offZ = Math.cos(yaw) * 1.15;
              seatsList = [
                { x: a.x, y: a.y, z: a.z, yaw: yaw, rigOffsetY: a.rigOffsetY },
                { x: a.x + offX, y: a.y, z: a.z + offZ, yaw: oppYaw, rigOffsetY: a.rigOffsetY },
              ];
            }
          }
        }
        return seatsList;
      }

      function getAvailableDiningSeats(seatsList) {
        if (!Array.isArray(seatsList) || !seatsList.length) return [];
        const pPos = playerCtrl.actor.root.position;
        let playerSeatIdx = 0;
        let bestP = Infinity;
        for (let si = 0; si < seatsList.length; si++) {
          const d = Math.hypot(pPos.x - seatsList[si].x, pPos.z - seatsList[si].z);
          if (d < bestP) {
            bestP = d;
            playerSeatIdx = si;
          }
        }
        const avail = [];
        for (let si = 0; si < seatsList.length; si++) {
          if (si === playerSeatIdx) continue;
          const seat = seatsList[si];
          const taken = activeDiningGroup.some(function (dm) {
            return dm && dm.summon && dm.summon.assignedSeat &&
              Math.hypot(dm.summon.assignedSeat.x - seat.x, dm.summon.assignedSeat.z - seat.z) < 0.25;
          });
          if (!taken) avail.push(seat);
        }
        return avail;
      }

      function ensurePlayerSeatedForDining(targetSpot) {
        const cur = interactMgr ? interactMgr.getActiveActivity() : null;
        if (cur && (cur.pose === 'eat' || cur.pose === 'eat_meal')) return true;
        if (!targetSpot || !Array.isArray(targetSpot.actions) || !interactMgr) return false;
        const eatMealAct = targetSpot.actions.find(function (a) { return a && a.pose === 'eat_meal'; });
        const eatBase = targetSpot.actions.find(function (a) { return a && (a.pose === 'eat' || a.pose === 'sit') && a.anchor; });
        if (eatMealAct) {
          interactMgr.runAction(eatMealAct);
          return true;
        }
        if (g.carriedFood && eatBase && typeof interactMgr.sitAndEatNearestTable === 'function') {
          interactMgr.sitAndEatNearestTable({ game: g, playerCtrl: playerCtrl, toast: g.toast });
          return true;
        }
        if (eatBase) {
          interactMgr.runAction(eatBase);
          return true;
        }
        return false;
      }

      function isDiningMedicalPeer(a) {
        return a && (a.role === 'nurse' || a.role === 'doctor' || a.role === 'er_doctor' || a.role === 'surgeon' || a.role === 'intern' || a.actorCategory === 'medical') && a.id.indexOf('patient') !== 0;
      }

      function callGroupToMeal(spot, action, filterMode) {
        let activeAct = interactMgr ? interactMgr.getActiveActivity() : null;
        let targetSpot = spot;
        if (!targetSpot && action && action.spotId && castle && castle.spots) {
          targetSpot = castle.spots[action.spotId];
        }
        if (!targetSpot && activeAct && activeAct.spotId && castle && castle.spots) {
          targetSpot = castle.spots[activeAct.spotId];
        }
        ensurePlayerSeatedForDining(targetSpot);
        activeAct = interactMgr ? interactMgr.getActiveActivity() : null;
        const seatsList = resolveDiningSeats(targetSpot, activeAct);

        if (!seatsList || !seatsList.length) {
          g.toast('No dining chairs found nearby!');
          return;
        }

        releaseDiningGroup();
        const availSeats = getAvailableDiningSeats(seatsList);
        if (!availSeats.length) {
          g.toast('Every dining chair at this table is already filled!');
          return;
        }

        const pPos = playerCtrl.actor.root.position;
        const fMode = filterMode || (action && action.filterMode) || 'all';
        const pool = actors
          .filter(function (a) {
            if (a.ageGroup === 'toddler' || a.isTalking) return false;
            if (a.id && a.id.indexOf('patient') === 0) return false;
            if (fMode === 'medical') return isDiningMedicalPeer(a);
            if (fMode === 'friends') return a.actorCategory === 'friend' || a.isRoyalFamily || a.isCompanion;
            return a.actorCategory === 'friend' || a.actorCategory === 'medical' || a.actorCategory === 'citizen' || a.actorCategory === 'staff';
          })
          .sort(function (a, b) {
            const aComp = a.isCompanion ? -80 : 0;
            const bComp = b.isCompanion ? -80 : 0;
            const aMed = isDiningMedicalPeer(a) ? -36 : 0;
            const bMed = isDiningMedicalPeer(b) ? -36 : 0;
            const aFriend = a.actorCategory === 'friend' ? -34 : 0;
            const bFriend = b.actorCategory === 'friend' ? -34 : 0;
            const aFloor = Math.abs((a.homeY || 0) - pPos.y) < 1.5 ? 0 : 18;
            const bFloor = Math.abs((b.homeY || 0) - pPos.y) < 1.5 ? 0 : 18;
            const da = Math.hypot(a.mesh.root.position.x - pPos.x, a.mesh.root.position.z - pPos.z) + aComp + aMed + aFriend + aFloor;
            const db = Math.hypot(b.mesh.root.position.x - pPos.x, b.mesh.root.position.z - pPos.z) + bComp + bMed + bFriend + bFloor;
            return da - db;
          });

        const count = Math.min(availSeats.length, pool.length);
        const names = [];
        for (let i = 0; i < count; i++) {
          const guest = pool[i];
          const seat = availSeats[i];
          activeDiningGroup.push(guest);
          seatMemberAtChair(guest, seat, false);
          names.push(guest.name);
        }

        if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 16, composure: 10 });
        g.toast(names.length ? ('Eating together with: ' + names.join(', ') + '!') : 'No nearby guests free right now.');
      }

      function openDiningPartnerSheet(optSpot) {
        const activeAct = interactMgr ? interactMgr.getActiveActivity() : null;
        const targetSpot = optSpot || (activeAct && activeAct.spotId && castle && castle.spots ? castle.spots[activeAct.spotId] : null);
        const seatsList = resolveDiningSeats(targetSpot, activeAct);
        if (!seatsList || !seatsList.length) {
          g.toast('Walk to any dining table, café, or breakfast bar first!');
          return;
        }
        const availSeats = getAvailableDiningSeats(seatsList);
        if (!availSeats.length) {
          g.toast('All dining chairs at this table are occupied!');
          return;
        }

        actionTitle.innerHTML = '<span class="s4-plumbob"></span>Eat With Friends, Nurses & Doctors';
        actionList.innerHTML = '';

        const quickGroups = [
          {
            label: 'Eat With Friends, Nurses & Doctors (' + availSeats.length + ' Open Chairs)',
            hint: 'Seats nearby friends, nurses, doctors & family together with real food trays!',
            mode: 'all',
            cls: 'world-action-item s4-card s4-cat-meal',
          },
          {
            label: 'Invite Fellow Nurses & Doctors to Eat Together',
            hint: 'Calls Nurses & Hospital Doctors to dine beside you in their own chairs',
            mode: 'medical',
            cls: 'world-action-item s4-card s4-cat-friendly',
          },
          {
            label: 'Invite Closest Friends to Eat Together',
            hint: 'Calls your closest friends & royal family to sit and dine together',
            mode: 'friends',
            cls: 'world-action-item s4-card s4-cat-friendly',
          },
        ];

        quickGroups.forEach(function (qg) {
          const qBtn = document.createElement('button');
          qBtn.type = 'button';
          qBtn.className = qg.cls;
          qBtn.innerHTML = '<strong>' + qg.label + '</strong><span>' + qg.hint + '</span>';
          qBtn.addEventListener('click', function () {
            closeActionSheet();
            callGroupToMeal(targetSpot, null, qg.mode);
          });
          actionList.appendChild(qBtn);
        });

        const pool = actors
          .filter(function (a) {
            return a.ageGroup !== 'toddler' &&
              (!a.id || a.id.indexOf('patient') !== 0) &&
              activeDiningGroup.indexOf(a) === -1 &&
              (a.actorCategory === 'friend' || a.actorCategory === 'medical' || a.actorCategory === 'staff' || a.actorCategory === 'citizen');
          })
          .sort(function (a, b) {
            const aPri = isDiningMedicalPeer(a) ? 0 : (a.actorCategory === 'friend' ? 1 : 2);
            const bPri = isDiningMedicalPeer(b) ? 0 : (b.actorCategory === 'friend' ? 1 : 2);
            return aPri - bPri;
          })
          .slice(0, 18);

        pool.forEach(function (act) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'world-action-item s4-card s4-cat-friendly';
          const tag = act.role === 'nurse'
            ? 'Fellow Nurse'
            : (isDiningMedicalPeer(act) ? 'Doctor' : (act.actorCategory === 'friend' ? 'Friend' : 'Citizen'));
          const tEl = document.createElement('strong');
          tEl.textContent = 'Eat With ' + act.name + ' (' + tag + ')';
          const hEl = document.createElement('span');
          hEl.textContent = (act.roleLabel || tag) + ' · Sits beside you with a real food tray';
          btn.appendChild(tEl);
          btn.appendChild(hEl);
          btn.addEventListener('click', function () {
            closeActionSheet();
            ensurePlayerSeatedForDining(targetSpot);
            const openNow = getAvailableDiningSeats(seatsList);
            if (!openNow.length) {
              g.toast('All chairs are taken!');
              return;
            }
            act.isCompanion = true;
            activeDiningGroup.push(act);
            seatMemberAtChair(act, openNow[0], true);
            if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 14, composure: 8 });
            g.toast(act.name + ' sat down with a real food tray to dine with you! (+14 Fun)');
          });
          actionList.appendChild(btn);
        });
        actionOverlay.classList.add('open');
      }

      function resolveTargetBoat(boatId) {
        const list = castle.boats || [];
        if (boatId) {
          const found = list.find(function (b) { return b.id === boatId; });
          if (found) return found;
        }
        const curTr = playerCtrl.getTransport();
        if (curTr && curTr.kind === 'boat' && curTr.entity) return curTr.entity;
        return list.find(function (b) { return b.isYacht; }) || list[0] || null;
      }

      function buildMarineWaypoints(sx, sz, dx, dz, endYaw, destId) {
        const wps = [];
        // Exit sheltered pier/marina zone into open channel first if needed
        if (sz < 72.0) {
          wps.push({ x: sx < -4.0 ? -10.5 : (sx > 10.0 ? sx : 7.5), z: 76.0 });
        }
        if (destId === 'sunset_loop') {
          wps.push({ x: -24.0, z: 112.0 }, { x: 0.0, z: 148.0 }, { x: 34.0, z: 118.0 }, { x: 6.5, z: 72.0, yaw: Math.PI * 0.42 });
          return wps;
        }
        // Clear Île d'Or & Lighthouse Isle safely via central bay channel if crossing far east/west
        if (Math.abs(sx - dx) > 65 && dz > 110) {
          wps.push({ x: (sx + dx) * 0.5, z: 112.0 });
        }
        wps.push({ x: dx, z: dz, yaw: endYaw });
        return wps;
      }

      function openYachtShipControlsSheet(boatId) {
        const boatDef = resolveTargetBoat(boatId || 'riviera_royal_yacht');
        if (!boatDef) return;
        const curTr = playerCtrl.getTransport();
        const pilotingYacht = Boolean(curTr && curTr.kind === 'boat' && curTr.entity.id === boatDef.id);
        const capActive = Boolean(pilotingYacht && curTr.captainRoute && curTr.captainRoute.active);
        const passList = playerCtrl.getBoatPassengers ? playerCtrl.getBoatPassengers() : [];
        actionTitle.innerHTML = '<span class="s4-plumbob"></span>Royal Superyacht — Ship & Captain Controls';
        actionList.innerHTML = '';

        function addShipBtn(label, hint, catClass, fn) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'world-action-item s4-card ' + (catClass || 's4-cat-activity');
          const t = document.createElement('strong');
          t.textContent = label;
          const h = document.createElement('span');
          h.textContent = hint;
          b.appendChild(t);
          b.appendChild(h);
          b.addEventListener('click', fn);
          actionList.appendChild(b);
        }

        addShipBtn(
          capActive ? 'Take Manual Helm From Captain Henri' : (pilotingYacht ? 'Driving Ship (Tap to Walk Suites)' : 'Take Ship Helm & Drive Yacht'),
          pilotingYacht && !capActive ? 'Leave the wheel & explore the Infinity Pool, Salon, Bar & Canopy Bed' : 'Steer Forward, Reverse & Sail anywhere across the blue Riviera Ocean!',
          's4-cat-swim',
          function () {
            closeActionSheet();
            if (capActive && typeof playerCtrl.takeBoatControl === 'function') {
              playerCtrl.takeBoatControl();
              g.toast('Manual helm control engaged — use joystick or WASD to steer!');
            } else if (pilotingYacht) {
              playerCtrl.exitTransport({ ontoDeck: true });
              g.toast('Stepped onto your 39m Superyacht decks!');
            } else {
              playerCtrl.enterBoat(boatDef);
              g.toast('You have the ship helm — use joystick or WASD to sail!');
            }
            syncHud(playerCtrl.actor.root.position);
          }
        );

        if (pilotingYacht && !capActive && typeof playerCtrl.setBoatReverse === 'function') {
          addShipBtn(
            curTr.reverseGear ? 'Switch to Forward Gear' : 'Engage Reverse Gear (Back Up)',
            curTr.reverseGear ? 'Currently in Reverse — switch back to Forward cruise' : 'Back smoothly away from docks or beaches',
            's4-cat-activity',
            function () {
              const rev = playerCtrl.setBoatReverse();
              g.toast(rev ? 'Reverse gear engaged!' : 'Forward gear engaged!');
              openYachtShipControlsSheet(boatDef.id);
              syncHud(playerCtrl.actor.root.position);
            }
          );
        }

        addShipBtn(
          'Sail Yacht w/ Captain Henri (Autopilot)',
          'Choose Île d’Or, Lighthouse Isle, Coral Reef, Sunset Cruise or Central Pier!',
          's4-cat-activity',
          function () {
            openBoatCaptainSheet(boatDef.id);
          }
        );

        addShipBtn(
          'Invite Friends Aboard Superyacht (' + passList.length + '/16+)',
          'Seat up to 16+ friends across sunbeds, salon, crystal bar & banquet hall',
          's4-cat-friendly',
          function () {
            openBoatPassengersSheet(boatDef.id);
          }
        );

        if (boatDef.isYacht && typeof playerCtrl.walkOnYachtDeck === 'function') {
          addShipBtn(
            'Explore Superyacht Suites & Infinity Pool',
            'Step directly onto the Aft Pool, Al-Fresco Deck, Salon, Bar & Canopy Bed',
            's4-cat-activity',
            function () {
              closeActionSheet();
              if (playerCtrl.getTransport()) playerCtrl.exitTransport({ ontoDeck: true });
              else playerCtrl.walkOnYachtDeck();
              camCtrl.resetCamera(playerCtrl.actor.root.rotation.y || 0);
              syncHud(playerCtrl.actor.root.position);
            }
          );
        }

        addShipBtn(
          'Return Superyacht to Riviera Central Pier',
          'Moor smoothly back at Central Yacht Pier & step ashore',
          's4-cat-friendly',
          function () {
            closeActionSheet();
            if (playerCtrl.getTransport()) playerCtrl.exitTransport({ forceShore: true });
            if (boatDef.group) {
              boatDef.group.position.set(24.5, -0.42, 76.0);
              boatDef.group.rotation.set(0, Math.PI * 0.5, 0);
            }
            boatDef.x = 24.5;
            boatDef.z = 76.0;
            boatDef.yaw = Math.PI * 0.5;
            playerCtrl.teleport(0.0, 74.5, Math.PI * 0.5, 0.26);
            camCtrl.resetCamera(Math.PI * 0.5);
            syncHud(playerCtrl.actor.root.position);
            g.toast('Moored back at Central Yacht Pier!');
          }
        );

        actionOverlay.classList.add('open');
      }

      function openBoatCaptainSheet(boatId) {
        const boatDef = resolveTargetBoat(boatId);
        const capHenri = getActorById('captain-henri');
        const dests = (castle.ocean && castle.ocean.dockDestinations) || [
          { id: 'ile_dor', title: 'Île d’Or Private Island', x: 62, z: 141, yaw: 0 },
          { id: 'lighthouse', title: 'Sapphire Lighthouse Isle', x: -51.5, z: 145, yaw: -Math.PI * 0.5 },
          { id: 'coral_cove', title: 'Cove d’Azur Coral Reef', x: 118, z: 74, yaw: Math.PI * 0.35 },
          { id: 'marina', title: 'Royal Riviera Marina', x: -10.5, z: 75.5, yaw: Math.PI },
        ];
        if (!boatDef) return;
        actionTitle.innerHTML = '<span class="s4-plumbob"></span>Captain Henri — Sail Destination';
        actionList.innerHTML = '';

        const selfPilotBtn = document.createElement('button');
        selfPilotBtn.type = 'button';
        selfPilotBtn.className = 'world-action-item s4-card s4-cat-swim';
        const spT = document.createElement('strong');
        spT.textContent = 'Take Helm Control Yourself';
        const spH = document.createElement('span');
        spH.textContent = 'Drive forward, reverse & steer freely across the Riviera Ocean';
        selfPilotBtn.appendChild(spT);
        selfPilotBtn.appendChild(spH);
        selfPilotBtn.addEventListener('click', function () {
          closeActionSheet();
          const trNow = playerCtrl.getTransport();
          if (trNow && trNow.kind === 'boat' && trNow.entity.id === boatDef.id) {
            playerCtrl.takeBoatControl();
          } else {
            playerCtrl.enterBoat(boatDef);
          }
          g.toast('You have the helm of ' + (boatDef.title || 'Royal Superyacht') + '!');
          syncHud(playerCtrl.actor.root.position);
        });
        actionList.appendChild(selfPilotBtn);

        dests.forEach(function (dest) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'world-action-item s4-card s4-cat-activity';
          const tEl = document.createElement('strong');
          tEl.textContent = 'Captain Sail → ' + dest.title;
          const hEl = document.createElement('span');
          hEl.textContent = 'Relax on the bow sunbeds while Captain Henri steers across open waves';
          btn.appendChild(tEl);
          btn.appendChild(hEl);
          btn.addEventListener('click', function () {
            closeActionSheet();
            const wps = buildMarineWaypoints(boatDef.x, boatDef.z, dest.x, dest.z, dest.yaw, dest.id);
            playerCtrl.setYachtCaptainCruise(boatDef, capHenri, wps, dest.title, function (arrivedTitle) {
              g.toast('Captain Henri dropped anchor smoothly at ' + arrivedTitle + '!');
            });
            g.toast('Captain Henri is sailing ' + (boatDef.title || 'Yacht') + ' toward ' + dest.title + '!');
            syncHud(playerCtrl.actor.root.position);
          });
          actionList.appendChild(btn);
        });
        actionOverlay.classList.add('open');
      }

      function inviteActorToBoat(act, boatId) {
        const boatDef = resolveTargetBoat(boatId || 'riviera_royal_yacht');
        if (!boatDef) return false;
        if (act && act.id !== 'captain-henri') {
          act.isCompanion = true;
        }
        const curTr = playerCtrl.getTransport();
        if (!curTr || curTr.kind !== 'boat' || curTr.entity.id !== boatDef.id) {
          playerCtrl.enterBoat(boatDef);
        }
        if (act && act.id !== 'captain-henri') {
          const ok = playerCtrl.addBoatPassenger({ id: act.id, name: act.name, actor: act.mesh, npcRef: act });
          if (!ok) {
            g.toast('All seats on ' + (boatDef.title || 'the vessel') + ' are filled!');
          } else {
            g.toast(act.name + ' came aboard ' + (boatDef.title || 'the vessel') + ' with you!');
          }
        }
        camCtrl.resetCamera(0);
        syncHud(playerCtrl.actor.root.position);
        return true;
      }

      function getSortedBoatCandidates() {
        const vipBoost = {
          'hostess-coralie': 1,
          'diver-marco': 2,
          'mansionette-sophia': 3,
          'neighbor-claire': 4,
          'lifeguard-gabriel': 5,
        };
        return actors
          .filter(function (a) {
            return a.id !== 'captain-henri' && (a.actorCategory === 'friend' || a.actorCategory === 'citizen' || a.actorCategory === 'staff') && a.ageGroup !== 'toddler';
          })
          .sort(function (a, b) {
            const aRank = a.actorCategory === 'friend' ? 0 : (vipBoost[a.id] ? 1 : (a.actorCategory === 'citizen' ? 2 : 3));
            const bRank = b.actorCategory === 'friend' ? 0 : (vipBoost[b.id] ? 1 : (b.actorCategory === 'citizen' ? 2 : 3));
            if (aRank !== bRank) return aRank - bRank;
            if (vipBoost[a.id] || vipBoost[b.id]) return (vipBoost[a.id] || 99) - (vipBoost[b.id] || 99);
            return 0;
          });
      }

      function openBoatPassengersSheet(boatId) {
        const boatDef = resolveTargetBoat(boatId);
        if (!boatDef) return;
        const curTr = playerCtrl.getTransport();
        if (!curTr || curTr.kind !== 'boat' || curTr.entity.id !== boatDef.id) {
          playerCtrl.enterBoat(boatDef);
        }
        actionTitle.innerHTML = '<span class="s4-plumbob"></span>Friends Aboard ' + (boatDef.title || 'Vessel');
        actionList.innerHTML = '';

        const seatedList = playerCtrl.getBoatPassengers ? playerCtrl.getBoatPassengers() : [];
        const seatedMap = {};
        for (let i = 0; i < seatedList.length; i++) seatedMap[seatedList[i].id] = seatedList[i];

        const candidates = getSortedBoatCandidates();

        const inviteBestiesBtn = document.createElement('button');
        inviteBestiesBtn.type = 'button';
        inviteBestiesBtn.className = 'world-action-item s4-card s4-cat-friendly';
        const ibT = document.createElement('strong');
        ibT.textContent = boatDef.isYacht
          ? ('Invite 14+ Guests Aboard Superyacht (' + seatedList.length + '/16+)')
          : 'Invite 2 Besties Into Rowboat';
        const ibH = document.createElement('span');
        ibH.textContent = boatDef.isYacht
          ? 'Boards besties, royals & VIPs across sunbeds, salon, champagne bar & banquet hall!'
          : 'Seats Camille & Chloe on bow & stern benches!';
        inviteBestiesBtn.appendChild(ibT);
        inviteBestiesBtn.appendChild(ibH);
        inviteBestiesBtn.addEventListener('click', function () {
          const maxSeats = boatDef.isYacht ? 16 : 2;
          let added = 0;
          for (let ci = 0; ci < candidates.length && added < maxSeats; ci++) {
            const c = candidates[ci];
            if (!seatedMap[c.id] && playerCtrl.addBoatPassenger({ id: c.id, name: c.name, actor: c.mesh, npcRef: c })) {
              c.isCompanion = true;
              added += 1;
            }
          }
          g.toast((added || 'Your') + ' friends came aboard ' + (boatDef.title || 'the vessel') + '!');
          openBoatPassengersSheet(boatDef.id);
          syncHud(playerCtrl.actor.root.position);
        });
        actionList.appendChild(inviteBestiesBtn);

        const altBoatId = boatDef.isYacht ? 'riviera_rowboat_west' : 'riviera_royal_yacht';
        const switchBtn = document.createElement('button');
        switchBtn.type = 'button';
        switchBtn.className = 'world-action-item s4-card s4-cat-activity';
        const swT = document.createElement('strong');
        swT.textContent = boatDef.isYacht ? 'Switch to Cedar Rowboat Trip' : 'Switch to Royal Superyacht';
        const swH = document.createElement('span');
        swH.textContent = boatDef.isYacht ? 'Row across blue Riviera waters with up to 2 friends' : 'Cruise on the 39m superyacht with 16+ friends aboard';
        switchBtn.appendChild(swT);
        switchBtn.appendChild(swH);
        switchBtn.addEventListener('click', function () {
          openBoatPassengersSheet(altBoatId);
        });
        actionList.appendChild(switchBtn);

        if (boatDef.isYacht) {
          const capBtn = document.createElement('button');
          capBtn.type = 'button';
          capBtn.className = 'world-action-item s4-card s4-cat-swim';
          const cT = document.createElement('strong');
          cT.textContent = 'Have Captain Henri Steer Yacht';
          const cH = document.createElement('span');
          cH.textContent = 'Pick an Island, Sunset Cruise, or Marina destination';
          capBtn.appendChild(cT);
          capBtn.appendChild(cH);
          capBtn.addEventListener('click', function () {
            openBoatCaptainSheet(boatDef.id);
          });
          actionList.appendChild(capBtn);
        }

        candidates.forEach(function (act) {
          const isIn = Boolean(seatedMap[act.id]);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'world-action-item s4-card s4-cat-friendly';
          const tEl = document.createElement('strong');
          tEl.textContent = (isIn ? '✓ Disembark ' : '+ Board ') + act.name;
          const hEl = document.createElement('span');
          hEl.textContent = isIn ? ('Seated on deck: ' + seatedMap[act.id].seatKey) : (act.roleLabel || 'Court Guest');
          btn.appendChild(tEl);
          btn.appendChild(hEl);
          btn.addEventListener('click', function () {
            if (isIn) {
              act.isCompanion = false;
              playerCtrl.removeBoatPassenger(act.id);
              g.toast(act.name + ' stepped ashore.');
            } else {
              const ok = playerCtrl.addBoatPassenger({ id: act.id, name: act.name, actor: act.mesh, npcRef: act });
              if (!ok) g.toast('All deck seats are filled! Disembark someone first.');
              else {
                act.isCompanion = true;
                g.toast(act.name + ' came aboard ' + (boatDef.title || 'the vessel') + '!');
              }
            }
            openBoatPassengersSheet(boatDef.id);
            syncHud(playerCtrl.actor.root.position);
          });
          actionList.appendChild(btn);
        });
        actionOverlay.classList.add('open');
      }

      function resolveTargetJet(jetId) {
        const jList = castle && Array.isArray(castle.jets) ? castle.jets : [];
        if (!jList.length) return null;
        if (jetId) {
          const found = jList.find(function (j) { return j.id === jetId; });
          if (found) return found;
        }
        return jList[0];
      }

      const JET_TOUR_ROUTES = [
        {
          id: 'kingdom_scenic',
          title: 'Grand Royal Kingdom Scenic Tour',
          subtitle: 'Runway takeoff over Grand Château, Île d’Or & Sapphire Lighthouse',
          waypoints: [
            { x: 294.0, y: 0.04, z: 22.0, yaw: Math.PI },
            { x: 294.0, y: 8.5, z: -42.0, yaw: Math.PI },
            { x: 185.0, y: 34.0, z: -72.0, yaw: -Math.PI * 0.5 },
            { x: 0.0, y: 42.0, z: -34.0, yaw: -Math.PI * 0.5 },
            { x: -175.0, y: 38.0, z: 32.0, yaw: Math.PI * 0.15 },
            { x: -55.0, y: 36.0, z: 145.0, yaw: Math.PI * 0.5 },
            { x: 65.0, y: 34.0, z: 148.0, yaw: Math.PI * 0.5 },
            { x: 245.0, y: 24.0, z: 92.0, yaw: Math.PI },
            { x: 294.0, y: 8.0, z: 48.0, yaw: Math.PI },
            { x: 278.0, y: 0.04, z: 34.0, yaw: Math.PI },
          ],
        },
        {
          id: 'riviera_sunset',
          title: 'Riviera Coast & Lagoon Flyover',
          subtitle: 'Sweep across beaches, Royal Marina yachts, Île d’Or & eastern cliffs',
          waypoints: [
            { x: 294.0, y: 0.04, z: 22.0, yaw: Math.PI },
            { x: 294.0, y: 12.0, z: -38.0, yaw: Math.PI },
            { x: 215.0, y: 28.0, z: 112.0, yaw: -Math.PI * 0.5 },
            { x: 62.0, y: 30.0, z: 148.0, yaw: -Math.PI * 0.5 },
            { x: -55.0, y: 30.0, z: 145.0, yaw: -Math.PI * 0.5 },
            { x: -195.0, y: 26.0, z: 88.0, yaw: Math.PI * 0.5 },
            { x: 0.0, y: 24.0, z: 86.0, yaw: Math.PI * 0.5 },
            { x: 265.0, y: 14.0, z: 72.0, yaw: Math.PI },
            { x: 278.0, y: 0.04, z: 34.0, yaw: Math.PI },
          ],
        },
        {
          id: 'palace_overflight',
          title: 'Versailles Château Golden Overflight',
          subtitle: 'High ceremonial flyover past the Parterre Gardens, Maze & Campus',
          waypoints: [
            { x: 294.0, y: 0.04, z: 22.0, yaw: Math.PI },
            { x: 294.0, y: 12.0, z: -35.0, yaw: Math.PI },
            { x: 115.0, y: 32.0, z: -48.0, yaw: -Math.PI * 0.5 },
            { x: 0.0, y: 36.0, z: -26.0, yaw: -Math.PI * 0.5 },
            { x: -95.0, y: 32.0, z: 15.0, yaw: Math.PI * 0.1 },
            { x: 0.0, y: 28.0, z: 42.0, yaw: Math.PI * 0.5 },
            { x: 235.0, y: 18.0, z: 36.0, yaw: Math.PI * 0.5 },
            { x: 278.0, y: 0.04, z: 34.0, yaw: Math.PI },
          ],
        },
      ];

      function openJetCaptainSheet(jetId) {
        const jetDef = resolveTargetJet(jetId);
        const capVance = getActorById('captain-vance');
        if (!jetDef) return;
        actionTitle.innerHTML = '<span class="s4-plumbob"></span>Captain Vance — Royal Private Jet';
        actionList.innerHTML = '';

        const selfPilotBtn = document.createElement('button');
        selfPilotBtn.type = 'button';
        selfPilotBtn.className = 'world-action-item s4-card s4-cat-activity';
        const spT = document.createElement('strong');
        spT.textContent = 'Take Cockpit Controls Yourself';
        const spH = document.createElement('span');
        spH.textContent = 'Taxi onto the runway, accelerate & climb anywhere over the Kingdom';
        selfPilotBtn.appendChild(spT);
        selfPilotBtn.appendChild(spH);
        selfPilotBtn.addEventListener('click', function () {
          closeActionSheet();
          const trNow = playerCtrl.getTransport();
          if (trNow && trNow.kind === 'jet' && trNow.entity.id === jetDef.id) {
            playerCtrl.takeJetControl();
          } else {
            playerCtrl.enterJet(jetDef);
          }
          g.toast('You have full cockpit control of ' + (jetDef.title || 'Royal Private Jet') + '!');
          syncHud(playerCtrl.actor.root.position);
        });
        actionList.appendChild(selfPilotBtn);

        JET_TOUR_ROUTES.forEach(function (route) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'world-action-item s4-card s4-cat-swim';
          const tEl = document.createElement('strong');
          tEl.textContent = 'Captain Fly → ' + route.title;
          const hEl = document.createElement('span');
          hEl.textContent = route.subtitle;
          btn.appendChild(tEl);
          btn.appendChild(hEl);
          btn.addEventListener('click', function () {
            closeActionSheet();
            playerCtrl.setJetCaptainFlight(jetDef, capVance, route.waypoints, route.title, function (arrivedTitle) {
              g.toast('Captain Vance touched down smoothly after ' + arrivedTitle + '!');
            });
            g.toast('Captain Vance cleared for takeoff: ' + route.title + '!');
            syncHud(playerCtrl.actor.root.position);
          });
          actionList.appendChild(btn);
        });
        actionOverlay.classList.add('open');
      }

      function openJetPassengersSheet(jetId) {
        const jetDef = resolveTargetJet(jetId);
        if (!jetDef) return;
        const curTr = playerCtrl.getTransport();
        if (!curTr || curTr.kind !== 'jet' || curTr.entity.id !== jetDef.id) {
          playerCtrl.enterJet(jetDef);
        }
        actionTitle.innerHTML = '<span class="s4-plumbob"></span>VIP Cabin Guests — Private Jet';
        actionList.innerHTML = '';

        const seatedList = playerCtrl.getJetPassengers ? playerCtrl.getJetPassengers() : [];
        const seatedMap = {};
        for (let i = 0; i < seatedList.length; i++) seatedMap[seatedList[i].id] = seatedList[i];

        const jetCrewExclude = {
          'captain-vance': true,
          'jet-copilot-damien': true,
          'jet-purser-camille': true,
          'jet-stewardess-amelie': true,
          'airfield-concierge-margot': true,
          'airfield-ground-remi': true,
          'airfield-atc-lucas': true,
        };
        const candidates = getSortedBoatCandidates().filter(function (a) {
          return !jetCrewExclude[a.id];
        });

        const inviteBestiesBtn = document.createElement('button');
        inviteBestiesBtn.type = 'button';
        inviteBestiesBtn.className = 'world-action-item s4-card s4-cat-friendly';
        const ibT = document.createElement('strong');
        ibT.textContent = 'Invite All 14 VIPs Aboard Private Jet (' + seatedList.length + '/14)';
        const ibH = document.createElement('span');
        ibH.textContent = 'Seats 14 besties, royals & VIPs across the extended cream-leather cabin!';
        inviteBestiesBtn.appendChild(ibT);
        inviteBestiesBtn.appendChild(ibH);
        inviteBestiesBtn.addEventListener('click', function () {
          let added = 0;
          for (let ci = 0; ci < candidates.length && added < 14; ci++) {
            const c = candidates[ci];
            if (!seatedMap[c.id] && playerCtrl.addJetPassenger({ id: c.id, name: c.name, actor: c.mesh, npcRef: c })) {
              c.isCompanion = true;
              added += 1;
            }
          }
          g.toast((added || 'Your') + ' VIP guests settled into the Private Jet cabin!');
          openJetPassengersSheet(jetDef.id);
          syncHud(playerCtrl.actor.root.position);
        });
        actionList.appendChild(inviteBestiesBtn);

        const capBtn = document.createElement('button');
        capBtn.type = 'button';
        capBtn.className = 'world-action-item s4-card s4-cat-swim';
        const cT = document.createElement('strong');
        cT.textContent = 'Have Captain Vance Fly Scenic Tour';
        const cH = document.createElement('span');
        cH.textContent = 'Pick a scenic flight route while you & friends relax in the cabin';
        capBtn.appendChild(cT);
        capBtn.appendChild(cH);
        capBtn.addEventListener('click', function () {
          openJetCaptainSheet(jetDef.id);
        });
        actionList.appendChild(capBtn);

        candidates.forEach(function (act) {
          const isIn = Boolean(seatedMap[act.id]);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'world-action-item s4-card s4-cat-friendly';
          const tEl = document.createElement('strong');
          tEl.textContent = (isIn ? '✓ Disembark ' : '+ Board ') + act.name;
          const hEl = document.createElement('span');
          hEl.textContent = isIn ? ('VIP Chair: ' + seatedMap[act.id].seatKey) : (act.roleLabel || 'Court Guest');
          btn.appendChild(tEl);
          btn.appendChild(hEl);
          btn.addEventListener('click', function () {
            if (isIn) {
              act.isCompanion = false;
              playerCtrl.removeJetPassenger(act.id);
              g.toast(act.name + ' stepped down the airstair.');
            } else {
              const ok = playerCtrl.addJetPassenger({ id: act.id, name: act.name, actor: act.mesh, npcRef: act });
              if (!ok) g.toast('All 14 VIP cabin chairs are full! Disembark someone first.');
              else {
                act.isCompanion = true;
                g.toast(act.name + ' boarded the Royal Private Jet!');
              }
            }
            openJetPassengersSheet(jetDef.id);
            syncHud(playerCtrl.actor.root.position);
          });
          actionList.appendChild(btn);
        });
        actionOverlay.classList.add('open');
      }

      let lastSkyHr = -999;
      const SEASONS = ['spring', 'summer', 'autumn', 'winter'];
      const SEASON_LABELS = { spring: 'Spring', summer: 'Summer', autumn: 'Autumn', winter: 'Winter' };
      function getCurrentSeason() {
        if (g.world && g.world.seasonOverride && SEASONS.indexOf(g.world.seasonOverride) !== -1) {
          return g.world.seasonOverride;
        }
        const dayIdx = Math.max(0, (g.world && g.world.day ? g.world.day : 1) - 1);
        return SEASONS[Math.floor(dayIdx / 7) % 4];
      }
      function applySeasonEffects(forceTint) {
        const s = getCurrentSeason();
        const changed = !g.world || g.world.season !== s;
        if (g.world) g.world.season = s;
        if ((changed || forceTint) && castle && typeof castle.setSeasonTint === 'function') {
          castle.setSeasonTint(s);
          lastSkyHr = -999;
        }
        return s;
      }
      function cycleSeason() {
        const curOv = g.world && g.world.seasonOverride;
        if (!curOv) {
          const cur = getCurrentSeason();
          g.world.seasonOverride = SEASONS[(SEASONS.indexOf(cur) + 1) % SEASONS.length];
        } else {
          const idx = SEASONS.indexOf(curOv);
          g.world.seasonOverride = idx === SEASONS.length - 1 ? null : SEASONS[idx + 1];
        }
        const nextS = applySeasonEffects(true);
        if (window.CrownSave) window.CrownSave.save(true);
        syncHud(playerCtrl.actor.root.position);
        g.toast(
          g.world.seasonOverride
            ? 'Kingdom Season set to ' + SEASON_LABELS[nextS] + '!'
            : 'Seasonal Auto-Cycle restored (' + SEASON_LABELS[nextS] + ')!'
        );
      }

      const SECURITY_MODES = ['public', 'royal', 'lockdown'];
      const SECURITY_LABELS = {
        public: 'Public Open Kingdom Tour',
        royal: 'Royal Court Clearance Only',
        lockdown: 'High Guard Lockdown',
      };
      function cycleSecurityMode() {
        const cur = (g.world && g.world.securityMode) || 'royal';
        const nxt = SECURITY_MODES[(SECURITY_MODES.indexOf(cur) + 1) % SECURITY_MODES.length];
        g.world.securityMode = nxt;
        if (!Array.isArray(g.gossipLog)) g.gossipLog = [];
        g.gossipLog.unshift({
          day: (g.world && g.world.day) || 1,
          text: 'Crown Dispatch Protocol: Royal Gate Security switched to ' + SECURITY_LABELS[nxt] + '.',
        });
        if (g.gossipLog.length > 24) g.gossipLog.length = 24;
        if (window.CrownSave) window.CrownSave.save(true);
        g.toast('Palace Gate Security: ' + SECURITY_LABELS[nxt] + '!');
      }

      const REAL_ESTATE_CATALOG = [
        { id: 'palace', title: 'Grand Royal Château de Versailles', subtitle: '7 Floors · 15+ Suites, Ballroom, 4F Vault & 7F Sky Pool', price: 0, x: 0, y: 0.65, z: -20.5, yaw: Math.PI },
        { id: 'belvedere_apt', title: 'Belvedere 2-Storey Luxury Penthouse', subtitle: 'East Capital District · 2-Storey Private Loft Residence', price: 900, x: 206.0, y: 4.12, z: 32.0, yaw: Math.PI },
        { id: 'villa_solea', title: 'Villa Soléa Waterfront Beach House', subtitle: 'West Riviera Coastline · Direct Sand & Blue Ocean Access', price: 1800, x: -194.0, y: 0.12, z: 54.4, yaw: 0 },
        { id: 'cap_dazur', title: 'Cap d’Azur Waterfront Beach Villa', subtitle: 'East Riviera Coastline · Private Sea-View Terrace', price: 2200, x: 194.0, y: 0.12, z: 54.4, yaw: 0 },
        { id: 'elmwood_house', title: 'Elmwood 3-Bedroom Family Residence', subtitle: 'Willow Creek Avenue · Lawn, Car Garage & Garden Porch', price: 750, x: -83.0, y: 0.12, z: 13.0, yaw: Math.PI },
        { id: 'stone_mansionette', title: 'Willow Creek 2-Storey Mansionette', subtitle: 'North Suburb · Twin Reception Salon & Nursery Suite', price: 1350, x: -77.5, y: 0.12, z: -20.5, yaw: Math.PI },
        { id: 'village_cottage', title: 'Charming Village Hearth Cottage', subtitle: 'West Courtyard Quarter · Rustic Hearth & Cozy Study', price: 420, x: -50.8, y: 0.08, z: 9.0, yaw: Math.PI * 0.5 },
      ];

      const LOT_TRAIT_OPTIONS = ['Royal Castle', 'Peasant Home', 'Artisan Atelier', 'Wellness Sanctuary'];

      function computeDailyEstateBill() {
        const owned = Array.isArray(g.ownedProperties) && g.ownedProperties.length ? g.ownedProperties : ['palace'];
        const traitsMap = g.propertyTraits || { palace: 'Royal Castle' };
        let total = 25 + owned.length * 18;
        owned.forEach(function (pid) {
          const lt = traitsMap[pid] || 'Royal Castle';
          if (lt === 'Royal Castle') total += 20;
          else if (lt === 'Peasant Home') total = Math.max(10, total - 10);
          else if (lt === 'Artisan Atelier') total += 6;
          else if (lt === 'Wellness Sanctuary') total += 10;
        });
        return Math.max(15, Math.round(total));
      }

      function openBillsLedger() {
        if (!g.bills || typeof g.bills !== 'object') {
          g.bills = { dailyBill: 0, debtBalance: 0, lastBillDay: (g.world && g.world.day) || 1 };
        }
        const dailyEstimate = computeDailyEstateBill();
        const due = Math.max(0, Math.round(g.bills.debtBalance || 0));
        actionTitle.textContent = 'Household Bills & Estate Debt Ledger';
        actionList.innerHTML = '';

        const summaryCard = document.createElement('div');
        summaryCard.className = 'world-action-item';
        summaryCard.style.cursor = 'default';
        summaryCard.innerHTML =
          '<strong>Balance Due: ₡' + due + ' Crowns</strong>' +
          '<span>Daily Estate & Utility Upkeep: ₡' + dailyEstimate + ' / day · Owned Properties: ' +
          ((g.ownedProperties && g.ownedProperties.length) || 1) + '</span>';
        actionList.appendChild(summaryCard);

        const payAllBtn = document.createElement('button');
        payAllBtn.type = 'button';
        payAllBtn.className = 'world-action-item s4-card s4-cat-activity';
        payAllBtn.innerHTML =
          '<strong>' + (due > 0 ? ('Pay Full Household Bill (₡' + due + ')') : 'Account Clear — No Bills Due') + '</strong>' +
          '<span>Clears estate debt & restores +12 Poise (+3 Clout)</span>';
        payAllBtn.addEventListener('click', function () {
          if (due <= 0) return g.toast('All estate & utility bills are already paid!');
          if ((g.money || 0) < due) return g.toast('Need ₡' + due + ' Crowns to pay bills in full.');
          g.money -= due;
          g.bills.debtBalance = 0;
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 12 });
          if (g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 3);
          if (window.CrownSave) window.CrownSave.save(true);
          syncHud(playerCtrl.actor.root.position);
          g.toast('Settled ₡' + due + ' Household Bills! (+12 Poise, +3 Clout)');
          openBillsLedger();
        });
        actionList.appendChild(payAllBtn);

        if (due > 25) {
          const partAmt = Math.min(due, Math.max(25, Math.floor(due * 0.5)));
          const partBtn = document.createElement('button');
          partBtn.type = 'button';
          partBtn.className = 'world-action-item';
          partBtn.innerHTML =
            '<strong>Make Partial Payment (₡' + partAmt + ')</strong>' +
            '<span>Reduces overdue balance to ₡' + (due - partAmt) + '</span>';
          partBtn.addEventListener('click', function () {
            if ((g.money || 0) < partAmt) return g.toast('Need ₡' + partAmt + ' Crowns.');
            g.money -= partAmt;
            g.bills.debtBalance = Math.max(0, due - partAmt);
            if (window.CrownSave) window.CrownSave.save(true);
            syncHud(playerCtrl.actor.root.position);
            g.toast('Paid ₡' + partAmt + ' toward Household Bills!');
            openBillsLedger();
          });
          actionList.appendChild(partBtn);
        }

        const taxBtn = document.createElement('button');
        taxBtn.type = 'button';
        taxBtn.className = 'world-action-item s4-card s4-cat-friendly';
        taxBtn.innerHTML =
          '<strong>Collect Crown Treasury Tithe (+₡110)</strong>' +
          '<span>Benevolent reduces Scandal; Iron-Fisted raises extra taxes</span>';
        taxBtn.addEventListener('click', function () {
          const isIron = g.reputation && g.reputation.ruleStyle === 'iron-fisted';
          const grant = isIron ? 175 : 110;
          g.money = (g.money || 0) + grant;
          if (g.reputation) {
            if (isIron) g.reputation.scandal = Math.min(100, (g.reputation.scandal || 0) + 5);
            else g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 3);
          }
          if (window.CrownSave) window.CrownSave.save(true);
          syncHud(playerCtrl.actor.root.position);
          g.toast('Treasury Tithe collected: +₡' + grant + (isIron ? ' (+5 Scandal)' : ' (+3 Clout)') + '!');
          openBillsLedger();
        });
        actionList.appendChild(taxBtn);

        actionOverlay.classList.add('open');
      }

      function openRealEstateSheet() {
        if (!Array.isArray(g.ownedProperties)) g.ownedProperties = ['palace'];
        if (g.ownedProperties.indexOf('palace') === -1) g.ownedProperties.unshift('palace');
        if (!g.homePropertyId) g.homePropertyId = 'palace';
        if (!g.propertyTraits || typeof g.propertyTraits !== 'object') g.propertyTraits = { palace: 'Royal Castle' };
        actionTitle.textContent = 'Royal Real Estate & Lot Traits';
        actionList.innerHTML = '';
        REAL_ESTATE_CATALOG.forEach(function (prop) {
          const isOwned = g.ownedProperties.indexOf(prop.id) !== -1;
          const isPrimary = g.homePropertyId === prop.id;
          const curTrait = g.propertyTraits[prop.id] || (prop.id === 'palace' ? 'Royal Castle' : 'Peasant Home');
          const card = document.createElement('div');
          card.className = 'world-action-item';
          card.style.cursor = 'default';
          const titleEl = document.createElement('strong');
          titleEl.textContent = prop.title + (isPrimary ? ' [Primary Home]' : isOwned ? ' [Owned]' : ' · ₡' + prop.price);
          const subEl = document.createElement('span');
          subEl.textContent = prop.subtitle + (isOwned ? (' · Lot Trait: ' + curTrait) : '');
          card.appendChild(titleEl);
          card.appendChild(subEl);

          const btnRow = document.createElement('div');
          btnRow.style.display = 'flex';
          btnRow.style.gap = '6px';
          btnRow.style.marginTop = '6px';
          btnRow.style.flexWrap = 'wrap';

          if (!isOwned) {
            const buyBtn = document.createElement('button');
            buyBtn.type = 'button';
            buyBtn.className = 'world-dir-tab active';
            buyBtn.textContent = 'Buy Property (₡' + prop.price + ')';
            buyBtn.addEventListener('click', function () {
              if ((g.money || 0) < prop.price) {
                return g.toast('Need ₡' + prop.price + ' Crowns to purchase ' + prop.title + '.');
              }
              g.money -= prop.price;
              g.ownedProperties.push(prop.id);
              g.homePropertyId = prop.id;
              if (!g.propertyTraits[prop.id]) g.propertyTraits[prop.id] = 'Peasant Home';
              if (g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 6);
              if (!Array.isArray(g.gossipLog)) g.gossipLog = [];
              g.gossipLog.unshift({
                day: (g.world && g.world.day) || 1,
                text: 'Crown Dispatch Estates: Princess acquired deed to ' + prop.title + '!',
              });
              if (window.CrownSave) window.CrownSave.save(true);
              syncHud(playerCtrl.actor.root.position);
              g.toast('Congratulations! Purchased ' + prop.title + ' (+6 Clout)!');
              openRealEstateSheet();
            });
            btnRow.appendChild(buyBtn);
          } else {
            if (!isPrimary) {
              const homeBtn = document.createElement('button');
              homeBtn.type = 'button';
              homeBtn.className = 'world-dir-tab';
              homeBtn.textContent = 'Set as Primary Home';
              homeBtn.addEventListener('click', function () {
                g.homePropertyId = prop.id;
                if (window.CrownSave) window.CrownSave.save(true);
                g.toast(prop.title + ' set as your Primary Residence!');
                openRealEstateSheet();
              });
              btnRow.appendChild(homeBtn);
            }
            const traitBtn = document.createElement('button');
            traitBtn.type = 'button';
            traitBtn.className = 'world-dir-tab';
            traitBtn.textContent = 'Lot Trait: ' + curTrait;
            traitBtn.addEventListener('click', function () {
              const nextTrait = LOT_TRAIT_OPTIONS[(LOT_TRAIT_OPTIONS.indexOf(curTrait) + 1) % LOT_TRAIT_OPTIONS.length];
              g.propertyTraits[prop.id] = nextTrait;
              if (window.CrownSave) window.CrownSave.save(true);
              g.toast(prop.title + ' Lot Trait set to ' + nextTrait + '!');
              openRealEstateSheet();
            });
            btnRow.appendChild(traitBtn);
          }

          const visitBtn = document.createElement('button');
          visitBtn.type = 'button';
          visitBtn.className = 'world-dir-tab';
          visitBtn.textContent = isOwned ? 'Go Home Here' : 'Tour Exterior';
          visitBtn.addEventListener('click', function () {
            closeActionSheet();
            floorMode = 'auto';
            btnFloorCutaway.textContent = 'Cutaway: Auto';
            btnFloorCutaway.classList.remove('active');
            playerCtrl.teleport(prop.x, prop.z, prop.yaw, prop.y);
            camCtrl.resetCamera(prop.yaw);
            syncHud(playerCtrl.actor.root.position);
          });
          btnRow.appendChild(visitBtn);

          card.appendChild(btnRow);
          actionList.appendChild(card);
        });
        actionOverlay.classList.add('open');
      }

      let activeVenueEvent = null;
      function updateEventHud() {
        if (!activeVenueEvent || !activeVenueEvent.goals) {
          eventHudEl.classList.remove('visible');
          return;
        }
        eventHudEl.classList.add('visible');
        eventTitleEl.textContent = activeVenueEvent.title || 'Royal Social Event';
        const rem = Math.max(0, Math.ceil((activeVenueEvent.expiresAt || 0) - performance.now() * 0.001));
        const mins = Math.floor(rem / 60);
        const secs = rem % 60;
        eventTimerEl.textContent = mins + ':' + (secs < 10 ? '0' : '') + secs;
        eventGoalsEl.innerHTML = '';
        let completedCount = 0;
        activeVenueEvent.goals.forEach(function (gl) {
          const isDone = gl.count >= gl.target;
          if (isDone) completedCount += 1;
          const row = document.createElement('div');
          row.className = 'world-event-goal' + (isDone ? ' done' : '');
          row.textContent = (isDone ? '✓ ' : '○ ') + gl.label + ' (' + Math.min(gl.count, gl.target) + '/' + gl.target + ')';
          eventGoalsEl.appendChild(row);
        });
        const totalGoals = Math.max(1, activeVenueEvent.goals.length);
        const medal = completedCount >= totalGoals ? 'Gold Medal' : completedCount >= Math.max(2, totalGoals - 1) ? 'Silver Medal' : completedCount >= 1 ? 'Bronze Medal' : 'No Medal Yet';
        eventMedalEl.textContent = 'Tier: ' + medal + (activeVenueEvent.goldAwarded ? ' ★' : '');

        // Live One-Tap Party Activity Buttons
        eventQuickRowEl.innerHTML = '';
        if (eventMgr && eventMgr.getActiveRig && eventMgr.getActiveRig()) {
          const rigNow = eventMgr.getActiveRig();
          const quickList = [];
          if (rigNow.eventType && rigNow.eventType.hasWeddingArch) {
            quickList.push({ kind: 'vows', label: 'Vows & Kiss' });
          }
          if (rigNow.eventType && rigNow.eventType.isSleepover) {
            quickList.push({ kind: 'pajamas', label: 'Pajamas' });
            quickList.push({ kind: 'pillow_fight', label: 'Pillow Fight' });
          }
          quickList.push(
            { kind: 'cake', label: rigNow.cakeCut ? 'Cake Slice' : 'Cut Cake' },
            { kind: 'drink', label: 'Toast Drink' },
            { kind: 'gift', label: 'Gifts (' + rigNow.giftQueue.length + ')' },
            { kind: 'dance', label: 'Dance All' }
          );
          quickList.forEach(function (qb) {
            const btnQ = document.createElement('button');
            btnQ.type = 'button';
            btnQ.className = 'world-event-quick-btn';
            btnQ.textContent = qb.label;
            btnQ.addEventListener('click', function () {
              eventMgr.triggerQuickGroupAction(qb.kind);
              updateEventHud();
            });
            eventQuickRowEl.appendChild(btnQ);
          });
        }
      }

      function concludeGoalTrackedEvent(manual) {
        if (!activeVenueEvent) return;
        const ev = activeVenueEvent;
        let doneGoals = 0;
        (ev.goals || []).forEach(function (gl) {
          if (gl.count >= gl.target) doneGoals += 1;
        });
        activeVenueEvent = null;
        if (eventMgr) eventMgr.clearVenueProps();
        if (playerCtrl && typeof playerCtrl.setPajamasPreferred === 'function') {
          playerCtrl.setPajamasPreferred(false);
        }
        if (playerCtrl && typeof playerCtrl.setCarriedItem === 'function') {
          const ciNow = playerCtrl.getCarriedItem();
          if (ciNow && /champagneFlute|cocktailGlass|cakePlate|pillow|cocoaMug|giftBox/.test(ciNow.prop || '')) {
            playerCtrl.setCarriedItem(null);
          }
        }
        actors.forEach(function (a) {
          a.pajamasPreferred = false;
          a._pendingGiftDelivery = false;
          if (a.mesh && typeof a.mesh.setPajamas === 'function') a.mesh.setPajamas(false);
          if (/champagneFlute|cocktailGlass|cakePlate|pillow|cocoaMug|giftBox/.test(a.carriedItem || '')) {
            a.carriedItem = null;
            if (a.mesh) a.mesh.carriedItem = null;
            setActorPropVisible(a, null);
          }
          a.venuePlan = null;
        });
        updateEventHud();
        const totalGoals = Math.max(1, (ev.goals || []).length);
        const medal = doneGoals >= totalGoals ? 'Gold' : doneGoals >= Math.max(2, totalGoals - 1) ? 'Silver' : doneGoals >= 1 ? 'Bronze' : 'Participation';
        if (!ev.goldAwarded) {
          const bonusCrowns = doneGoals >= totalGoals ? 350 : doneGoals >= Math.max(2, totalGoals - 1) ? 180 : doneGoals >= 1 ? 90 : 30;
          const bonusClout = doneGoals >= totalGoals ? 14 : doneGoals >= Math.max(2, totalGoals - 1) ? 7 : doneGoals >= 1 ? 3 : 0;
          g.money = (g.money || 0) + bonusCrowns;
          if (g.reputation && bonusClout > 0) {
            g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + bonusClout);
          }
          if (window.CrownSave) window.CrownSave.save(true);
          syncHud(playerCtrl.actor.root.position);
          g.toast((manual ? 'Concluded ' : 'Completed ') + (ev.title || 'Event') + ': ' + medal + ' Medal! (+₡' + bonusCrowns + (bonusClout ? ', +' + bonusClout + ' Clout' : '') + ')');
        } else {
          syncHud(playerCtrl.actor.root.position);
          g.toast('Ended ' + (ev.title || 'Event') + ' — Gold Medal Rewards already banked!');
        }
      }

      function recordEventGoal(goalKey, inc) {
        if (!activeVenueEvent || !Array.isArray(activeVenueEvent.goals)) return;
        let changed = false;
        let allDone = true;
        activeVenueEvent.goals.forEach(function (gl) {
          if (gl.key === goalKey && gl.count < gl.target) {
            gl.count = Math.min(gl.target, gl.count + (inc || 1));
            changed = true;
          }
          if (gl.count < gl.target) allDone = false;
        });
        if (changed) {
          if (allDone && !activeVenueEvent.goldAwarded) {
            activeVenueEvent.goldAwarded = true;
            g.money = (g.money || 0) + 350;
            if (g.reputation) g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 14);
            if (window.CrownSave) window.CrownSave.save(true);
            g.toast('Gold Medal Achieved! (+₡350 Crowns, +14 Clout) — Keep celebrating or tap Conclude!');
          }
          updateEventHud();
        }
      }

      eventEndBtn.addEventListener('click', function () {
        concludeGoalTrackedEvent(true);
      });

      const ROYAL_EVENTS_CATALOG = (window.CrownEvents && window.CrownEvents.EVENT_TYPES) || [];

      function launchConfiguredEvent(ev, venue, guestsList, partnerActor) {
        if ((g.money || 0) < ev.cost) {
          return g.toast('Need ₡' + ev.cost + ' Crowns to host ' + ev.title + '.');
        }
        closeActionSheet();
        g.money -= ev.cost;
        g.world.hostedEventsCount = (g.world.hostedEventsCount || 0) + 1;
        floorMode = 'auto';
        btnFloorCutaway.textContent = 'Cutaway: Auto';
        btnFloorCutaway.classList.remove('active');

        const spawnX = venue.isYacht && castle.superyacht ? castle.superyacht.localToWorld(0.0, 1.94, -5.8).x : venue.x;
        const spawnY = venue.isYacht && castle.superyacht ? castle.superyacht.localToWorld(0.0, 1.94, -5.8).y : venue.y;
        const spawnZ = venue.isYacht && castle.superyacht ? castle.superyacht.localToWorld(0.0, 1.94, -5.8).z : venue.z;
        const spawnYaw = venue.yaw || Math.PI;
        playerCtrl.teleport(spawnX, spawnZ, spawnYaw, spawnY);
        camCtrl.resetCamera(spawnYaw);

        const resolvedKind = venue.isYacht ? 'yacht' : (venue.eventKindHint || ev.eventKind || 'party');
        activeVenueEvent = {
          id: ev.id,
          title: ev.title,
          kind: resolvedKind,
          drinkKind: ev.drinkKind || 'champagne',
          isSleepover: Boolean(ev.isSleepover),
          x: spawnX,
          y: spawnY,
          z: spawnZ,
          expiresAt: performance.now() * 0.001 + 300,
          goldAwarded: false,
          goals: (ev.goals || []).map(function (gl) {
            return { key: gl.key, label: gl.label, count: 0, target: gl.target || 1 };
          }),
        };

        const pickedGuests = Array.isArray(guestsList) && guestsList.length
          ? guestsList
          : actors.filter(function (a) {
              return a.ageGroup !== 'toddler' && (a.actorCategory === 'friend' || a.actorCategory === 'citizen' || a.role === 'butler');
            }).slice(0, 14);

        if (eventMgr) {
          eventMgr.spawnEventVenue({
            eventType: ev,
            venue: venue,
            guests: pickedGuests,
            partnerActor: partnerActor || null,
          });
        }
        updateEventHud();

        const giftStationTarget = eventMgr ? eventMgr.getStationTarget('gift') : null;
        pickedGuests.forEach(function (guest, gi) {
          guest.isCompanion = true;
          guest.venuePlan = null;
          guest.pajamasPreferred = false;
          guest._giftDroppedThisEvent = null;
          guest._pendingGiftDelivery = true;
          guest.carriedItem = 'giftBox';
          if (guest.mesh) {
            guest.mesh.carriedItem = 'giftBox';
            if (typeof guest.mesh.setPajamas === 'function') guest.mesh.setPajamas(false);
          }
          summonActorToPlayer(guest, {
            follow: true,
            announce: false,
            holdProp: 'giftBox',
            pose: 'converse',
            distance: 2.3 + (gi % 4) * 1.1,
            sideAngle: ((gi / Math.max(1, pickedGuests.length)) * Math.PI * 2),
          });
          if (guest.summon) {
            guest.summon.carryProp = 'giftBox';
            if (giftStationTarget) {
              const gAng = (gi / Math.max(1, pickedGuests.length)) * Math.PI * 2;
              guest.summon.targetX = giftStationTarget.x + Math.sin(gAng) * 1.15;
              guest.summon.targetZ = giftStationTarget.z + Math.cos(gAng) * 1.15;
              guest.summon.targetY = giftStationTarget.y;
            }
            guest.summon.onArrive = function () {
              if (!guest._giftDroppedThisEvent) {
                guest._giftDroppedThisEvent = ev.id + '_' + g.world.hostedEventsCount;
                guest._pendingGiftDelivery = false;
                const gLoot = eventMgr ? eventMgr.deliverGuestGift(guest) : null;
                guest.carriedItem = null;
                if (guest.mesh) guest.mesh.carriedItem = null;
                if (guest.summon) {
                  guest.summon.carryProp = null;
                  guest.summon.holdProp = null;
                }
                setActorPropVisible(guest, null);
                updateEventHud();
                if (gi < 3 && gLoot) {
                  g.toast(guest.name + ' placed a wrapped gift on the Present Table!');
                }
              }
            };
          }
        });

        if (window.CrownNeeds) {
          window.CrownNeeds.applyBoost({ fun: ev.fun, hunger: ev.hunger, composure: ev.composure });
        }
        if (!g.reputation) g.reputation = { clout: 50, scandal: 0, rank: 'Crown Heiress' };
        g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + ev.clout);
        g.reputation.scandal = Math.max(0, Math.min(100, (g.reputation.scandal || 0) + ev.scandal));
        if (!Array.isArray(g.gossipLog)) g.gossipLog = [];
        g.gossipLog.unshift({
          day: (g.world && g.world.day) || 1,
          text: 'Crown Dispatch Events: ' + ev.headline,
        });
        if (g.gossipLog.length > 24) g.gossipLog.length = 24;
        if (window.CrownSave) window.CrownSave.save(true);
        syncHud(playerCtrl.actor.root.position);
        g.toast(ev.title + ' started at ' + venue.shortLabel + '! Guests are arriving with presents!');
      }

      function openEventPlannerConfig(ev) {
        const venues = (window.CrownEvents && window.CrownEvents.EVENT_VENUES) || [];
        let selectedVenueId = ev.defaultVenueId || (venues[0] && venues[0].id);
        const guestCandidates = actors.filter(function (a) {
          return a.ageGroup !== 'toddler' && (a.actorCategory === 'friend' || a.actorCategory === 'citizen' || a.role === 'butler');
        });
        const selectedIds = {};
        guestCandidates.slice(0, 12).forEach(function (a) { selectedIds[a.id] = true; });
        let selectedPartnerId = (guestCandidates.find(function (a) { return a.ageGroup === 'adult'; }) || guestCandidates[0] || {}).id || '';

        actionTitle.textContent = 'Plan Event: ' + ev.title;
        actionList.innerHTML = '';

        const summaryEl = document.createElement('div');
        summaryEl.className = 'world-planner-sec';
        const sHead = document.createElement('strong');
        sHead.style.fontSize = '13px';
        sHead.style.color = '#241920';
        sHead.textContent = ev.title + ' · Cost ₡' + ev.cost + ' (+' + ev.clout + ' Clout)';
        const sDesc = document.createElement('span');
        sDesc.style.fontSize = '12px';
        sDesc.style.color = '#5b434b';
        sDesc.textContent = ev.summary || ev.headline;
        summaryEl.appendChild(sHead);
        summaryEl.appendChild(sDesc);
        actionList.appendChild(summaryEl);

        // Step 1: Venue Selector
        const vSec = document.createElement('div');
        vSec.className = 'world-planner-sec';
        const vLbl = document.createElement('div');
        vLbl.className = 'world-planner-label';
        vLbl.textContent = '1. Event Location & Prop Setup';
        const vSel = document.createElement('select');
        vSel.className = 'world-planner-select';
        venues.forEach(function (vn) {
          const opt = document.createElement('option');
          opt.value = vn.id;
          opt.textContent = vn.label;
          if (vn.id === selectedVenueId) opt.selected = true;
          vSel.appendChild(opt);
        });
        vSel.addEventListener('change', function () {
          selectedVenueId = vSel.value;
        });
        vSec.appendChild(vLbl);
        vSec.appendChild(vSel);
        actionList.appendChild(vSec);

        // Optional Partner / Honoree Picker for Weddings & Birthdays
        if (ev.hasWeddingArch || ev.id === 'birthday_party') {
          const pSec = document.createElement('div');
          pSec.className = 'world-planner-sec';
          const pLbl = document.createElement('div');
          pLbl.className = 'world-planner-label';
          pLbl.textContent = ev.hasWeddingArch ? '2. Wedding Partner at the Arch' : '2. VIP Co-Host / Guest of Honor';
          const pSel = document.createElement('select');
          pSel.className = 'world-planner-select';
          guestCandidates.filter(function (a) { return ev.hasWeddingArch ? a.ageGroup === 'adult' : true; }).forEach(function (a) {
            const opt = document.createElement('option');
            opt.value = a.id;
            opt.textContent = a.name + ' (' + (a.roleLabel || 'Court Guest') + ')';
            if (a.id === selectedPartnerId) opt.selected = true;
            pSel.appendChild(opt);
          });
          pSel.addEventListener('change', function () {
            selectedPartnerId = pSel.value;
            selectedIds[selectedPartnerId] = true;
          });
          pSec.appendChild(pLbl);
          pSec.appendChild(pSel);
          actionList.appendChild(pSec);
        }

        // Step 2/3: Guest List Multi-Select
        const gSec = document.createElement('div');
        gSec.className = 'world-planner-sec';
        const gHead = document.createElement('div');
        gHead.style.display = 'flex';
        gHead.style.justifyContent = 'space-between';
        gHead.style.alignItems = 'center';
        const gLbl = document.createElement('div');
        gLbl.className = 'world-planner-label';
        function refreshGuestLabel() {
          const cnt = Object.keys(selectedIds).filter(function (k) { return selectedIds[k]; }).length;
          gLbl.textContent = 'Invite Guests (' + cnt + ' bringing presents)';
        }
        refreshGuestLabel();

        const gQuickAll = document.createElement('button');
        gQuickAll.type = 'button';
        gQuickAll.className = 'world-btn-sm';
        gQuickAll.textContent = 'Select 14';
        const gGrid = document.createElement('div');
        gGrid.className = 'world-guest-grid';

        function renderChips() {
          gGrid.innerHTML = '';
          guestCandidates.forEach(function (a) {
            const chip = document.createElement('button');
            chip.type = 'button';
            const isSel = Boolean(selectedIds[a.id]);
            chip.className = 'world-guest-chip' + (isSel ? ' selected' : '');
            chip.textContent = (isSel ? '✓ ' : '+ ') + a.name;
            chip.addEventListener('click', function () {
              if (selectedIds[a.id]) {
                delete selectedIds[a.id];
              } else {
                const countNow = Object.keys(selectedIds).length;
                if (countNow >= 16) return g.toast('Up to 16 guests can be invited per event.');
                selectedIds[a.id] = true;
              }
              refreshGuestLabel();
              renderChips();
            });
            gGrid.appendChild(chip);
          });
        }
        gQuickAll.addEventListener('click', function () {
          guestCandidates.slice(0, 14).forEach(function (a) { selectedIds[a.id] = true; });
          refreshGuestLabel();
          renderChips();
        });
        gHead.appendChild(gLbl);
        gHead.appendChild(gQuickAll);
        renderChips();
        gSec.appendChild(gHead);
        gSec.appendChild(gGrid);
        actionList.appendChild(gSec);

        // Goals Preview + Launch Button
        const launchBtn = document.createElement('button');
        launchBtn.type = 'button';
        launchBtn.className = 'world-action-item s4-card s4-cat-activity';
        const lStrong = document.createElement('strong');
        lStrong.textContent = 'Start ' + ev.title + ' Now! (₡' + ev.cost + ')';
        const lSpan = document.createElement('span');
        lSpan.textContent = 'Spawns 3D Cake, Champagne/Cocktail Bar, Gift Table & Dance Floor — complete all ' + (ev.goals ? ev.goals.length : 4) + ' goals for Gold!';
        launchBtn.appendChild(lStrong);
        launchBtn.appendChild(lSpan);
        launchBtn.addEventListener('click', function () {
          const pickedVenue = window.CrownEvents.getVenueById(selectedVenueId);
          const pickedGuests = guestCandidates.filter(function (a) { return selectedIds[a.id]; });
          const partner = guestCandidates.find(function (a) { return a.id === selectedPartnerId; }) || pickedGuests[0] || null;
          launchConfiguredEvent(ev, pickedVenue, pickedGuests, partner);
        });

        const backBtn = document.createElement('button');
        backBtn.type = 'button';
        backBtn.className = 'world-action-item';
        backBtn.innerHTML = '<strong>← Back to Event Catalog</strong><span>Choose a different celebration, party, wedding or sleepover</span>';
        backBtn.addEventListener('click', openHostEventSheet);

        actionList.appendChild(launchBtn);
        actionList.appendChild(backBtn);
        actionOverlay.classList.add('open');
      }

      function openHostEventSheet() {
        actionTitle.textContent = 'Host Goaled Royal Event, Party & Sleepover';
        actionList.innerHTML = '';
        ROYAL_EVENTS_CATALOG.forEach(function (ev) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'world-action-item s4-card ' + (ev.isSleepover ? 's4-cat-friendly' : ev.eventKind === 'yacht' || ev.eventKind === 'villa_pool' ? 's4-cat-swim' : 's4-cat-activity');
          const tEl = document.createElement('strong');
          tEl.textContent = ev.title + ' (₡' + ev.cost + ')';
          const hEl = document.createElement('span');
          const defV = window.CrownEvents ? window.CrownEvents.getVenueById(ev.defaultVenueId) : { label: 'Royal Venue' };
          hEl.textContent = '[' + (ev.category || 'Event') + '] ' + defV.label + ' · ' + (ev.summary || ev.headline);
          btn.appendChild(tEl);
          btn.appendChild(hEl);
          btn.addEventListener('click', function () {
            openEventPlannerConfig(ev);
          });
          actionList.appendChild(btn);
        });
        actionOverlay.classList.add('open');
      }

      const WEATHER_MODES = ['clear', 'sunset', 'rain', 'storm'];
      const WEATHER_LABELS = { clear: 'Clear Blue', sunset: 'Golden Sunset', rain: 'Coastal Rain', storm: 'Ocean Storm' };
      function setOceanWeather(mode) {
        if (!castle || typeof castle.setWeather !== 'function') return;
        const st = castle.setWeather(mode);
        lastSkyHr = -999;
        if (typeof btnWeather !== 'undefined' && btnWeather) {
          btnWeather.textContent = 'Ocean: ' + (WEATHER_LABELS[st.mode] || 'Clear');
          btnWeather.classList.toggle('active', st.mode !== 'clear');
        }
        g.toast('Riviera Ocean weather set to ' + (WEATHER_LABELS[st.mode] || st.mode) + '!');
      }

      const NPC_INVITE_TEMPLATES = [
        {
          id: 'invite_villa_pool',
          venue: 'Villa Azure Resort Lagoon',
          kind: 'villa_pool',
          x: 79.6, y: 0.24, z: 32.0, yaw: Math.PI,
          line: 'wants to meet at the Villa Azure Resort Lagoon for a swim, sun lounging & cabana cocktails!',
        },
        {
          id: 'invite_beach_club',
          venue: 'Paloma Beach & Riviera Bay',
          kind: 'beach',
          x: -35.5, y: 0.21, z: 54.4, yaw: 0,
          line: 'invited you down to Paloma Beach for snorkeling, sunbathing & seaside music!',
        },
        {
          id: 'invite_bakery_date',
          venue: 'Crème Royale Bakery & Salon',
          kind: 'dining',
          x: -116.5, y: 0.14, z: 22.8, yaw: Math.PI,
          line: 'is craving warm croissants & espresso — care to hang out at Crème Royale Bakery?',
        },
        {
          id: 'invite_club_night',
          venue: 'Club Couronne Privé',
          kind: 'party',
          x: 79.6, y: 0.14, z: 46.5, yaw: Math.PI,
          line: 'is hosting a VIP night at Club Couronne Privé — come dance or mingle with friends!',
        },
        {
          id: 'invite_yacht_chill',
          venue: '39m Royal Superyacht',
          kind: 'yacht',
          x: 18.0, y: 1.52, z: 76.0, yaw: Math.PI * 0.5,
          line: 'asked if you want to chill by the Superyacht Infinity Pool & Crystal Champagne Bar!',
        },
        {
          id: 'invite_uni_quad',
          venue: 'Crown University Cherry Quad',
          kind: 'library',
          x: 106.5, y: 0.08, z: 24.4, yaw: 0,
          line: 'is heading to Crown University Quad for coffee & study sessions — want to join?',
        },
        {
          id: 'invite_mall_spree',
          venue: 'Galerie Royale Grand Shopping Mall',
          kind: 'mall',
          x: 108.6, y: 0.14, z: 41.4, yaw: Math.PI,
          line: 'wants to hit Galerie Royale Mall for boutique shopping, 3F beauty salon pampering & 4F Food Court boba!',
        },
      ];

      let pendingNpcInvite = null;
      let nextNpcInviteCheckAt = 32;

      function hideNpcInvite() {
        pendingNpcInvite = null;
        inviteToastEl.classList.remove('visible');
      }

      function triggerNpcInvite(forceTemplateIdx) {
        const friendCandidates = actors.filter(function (a) {
          return a.ageGroup !== 'toddler' && a.ageGroup !== 'child' && (a.actorCategory === 'friend' || a.actorCategory === 'citizen') && a.mesh;
        });
        if (!friendCandidates.length) return null;
        const inviter = friendCandidates[Math.floor(Math.random() * friendCandidates.length)];
        const tpl = typeof forceTemplateIdx === 'number'
          ? NPC_INVITE_TEMPLATES[forceTemplateIdx % NPC_INVITE_TEMPLATES.length]
          : NPC_INVITE_TEMPLATES[Math.floor(Math.random() * NPC_INVITE_TEMPLATES.length)];
        pendingNpcInvite = {
          inviter: inviter,
          template: tpl,
          expiresAt: performance.now() * 0.001 + 36,
        };
        inviteKickerEl.textContent = 'Invitation from ' + inviter.name;
        inviteMsgEl.textContent = inviter.name + ' ' + tpl.line;
        inviteToastEl.classList.add('visible');
        if (window.CrownAudio) window.CrownAudio.playSelect();
        return pendingNpcInvite;
      }

      function acceptNpcInvite() {
        if (!pendingNpcInvite) return false;
        const inv = pendingNpcInvite;
        const tpl = inv.template;
        hideNpcInvite();
        if (typeof playerCtrl.markManualInput === 'function') playerCtrl.markManualInput();
        if (interactMgr && interactMgr.getActiveActivity()) interactMgr.stopActivity(true);
        if (playerCtrl.getTransport()) playerCtrl.exitTransport();
        floorMode = 'auto';
        btnFloorCutaway.textContent = 'Cutaway: Auto';
        btnFloorCutaway.classList.remove('active');
        playerCtrl.teleport(tpl.x, tpl.z, tpl.yaw, tpl.y);
        camCtrl.resetCamera(tpl.yaw);

        activeVenueEvent = {
          id: tpl.id,
          kind: tpl.kind,
          x: tpl.x,
          y: tpl.y,
          z: tpl.z,
          expiresAt: performance.now() * 0.001 + 220,
        };

        const friendsPool = actors.filter(function (a) {
          return a !== inv.inviter && a.ageGroup !== 'toddler' && a.ageGroup !== 'child' && (a.actorCategory === 'friend' || a.actorCategory === 'citizen');
        }).slice(0, 4);
        const partyList = [inv.inviter].concat(friendsPool);
        partyList.forEach(function (guest, gi) {
          guest.isCompanion = true;
          guest.venuePlan = null;
          summonActorToPlayer(guest, {
            follow: true,
            announce: false,
            distance: 2.2 + (gi % 3) * 1.0,
            sideAngle: (gi / Math.max(1, partyList.length)) * Math.PI * 2,
          });
        });

        if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 8, composure: 5 });
        syncHud(playerCtrl.actor.root.position);
        g.toast('Joined ' + inv.inviter.name + ' at ' + tpl.venue + '!');
        return true;
      }

      inviteAcceptBtn.addEventListener('click', function () {
        acceptNpcInvite();
      });
      inviteDeclineBtn.addEventListener('click', function () {
        const who = pendingNpcInvite && pendingNpcInvite.inviter ? pendingNpcInvite.inviter.name : 'Friend';
        hideNpcInvite();
        nextNpcInviteCheckAt = performance.now() * 0.001 + 48;
        g.toast('Politely declined ' + who + '\'s invite for now.');
      });

      // Sims-4 Style Princess Autonomy ("Free Will" When Idle)
      const autonomyState = {
        enabled: true,
        phase: 'idle', // 'idle' | 'walking' | 'acting'
        label: '',
        targetX: 0,
        targetZ: 0,
        targetAct: null,
        targetNpc: null,
        timer: 0,
        cooldownUntil: 0,
      };

      function cancelAutonomy() {
        if (autonomyState.phase !== 'idle') {
          autonomyState.phase = 'idle';
          autonomyState.label = '';
          autonomyState.targetAct = null;
          autonomyState.targetNpc = null;
          autonomyState.timer = 0;
          if (typeof playerCtrl.setAutonomySteer === 'function') {
            playerCtrl.setAutonomySteer(0, 0, false);
          }
        }
      }

      function pickAutonomyGoal(pos) {
        const needs = (g && g.needs) || { energy: 80, hunger: 80, hygiene: 80, fun: 80, composure: 80 };
        let desiredCats = ['fun', 'social'];
        if ((needs.energy || 100) < 55) desiredCats = ['energy', 'fun'];
        else if ((needs.hunger || 100) < 58) desiredCats = ['hunger', 'fun'];
        else if ((needs.hygiene || 100) < 55) desiredCats = ['hygiene', 'fun'];
        else if ((needs.fun || 100) < 72) desiredCats = ['fun', 'hunger'];

        const candidates = [];
        const spotsObj = (castle && castle.spots) || {};
        const spotKeys = Object.keys(spotsObj);
        for (let i = 0; i < spotKeys.length; i++) {
          const sp = spotsObj[spotKeys[i]];
          if (!sp || !Array.isArray(sp.actions) || !sp.actions.length) continue;
          if (Math.abs((sp.y || 0) - pos.y) > 2.2) continue;
          const dist = Math.hypot(sp.x - pos.x, sp.z - pos.z);
          if (dist < 1.2 || dist > 26.0) continue;
          for (let ai = 0; ai < sp.actions.length; ai++) {
            const act = sp.actions[ai];
            if (!act || act.instant || !act.anchor || (act.cost && act.cost > 0)) continue;
            if (!act.pose || act.pose === 'swim_dive') continue;
            const rates = act.rates || {};
            let score = 10 - dist * 0.25;
            if (desiredCats[0] === 'energy' && (rates.energy || 0) > 6) score += 26;
            if (desiredCats[0] === 'hunger' && (rates.hunger || 0) > 10) score += 28;
            if (desiredCats[0] === 'hygiene' && (rates.hygiene || 0) > 6) score += 26;
            if (desiredCats[0] === 'fun' && (rates.fun || 0) > 6) score += 22;
            if (sp.id === 'azure_pool_swim' || sp.id.indexOf('pool_lounger') === 0 || sp.id === 'pool_cabana_dining') score += 8;
            candidates.push({ type: 'spot', spot: sp, action: act, x: sp.x, z: sp.z, score: score + Math.random() * 6 });
          }
        }
        // Also allow autonomous social chat with a nearby friendly NPC
        for (let ni = 0; ni < actors.length; ni++) {
          const npc = actors[ni];
          if (!npc || !npc.mesh || !npc.mesh.root.visible || npc.ageGroup === 'toddler') continue;
          const np = npc.mesh.root.position;
          if (Math.abs(np.y - pos.y) > 1.8) continue;
          const nd = Math.hypot(np.x - pos.x, np.z - pos.z);
          if (nd >= 2.0 && nd <= 16.0) {
            candidates.push({ type: 'npc', npc: npc, x: np.x, z: np.z, score: 16 - nd * 0.4 + Math.random() * 5 });
          }
        }
        if (!candidates.length) return null;
        candidates.sort(function (a, b) { return b.score - a.score; });
        return candidates[0];
      }

      function openCareerPanel() {
        if (!window.CrownCareer || typeof window.CrownCareer.renderCareerSheet !== 'function') {
          g.toast('Career system is loading...');
          return;
        }
        window.CrownCareer.renderCareerSheet({
          actionTitle: actionTitle,
          actionList: actionList,
          game: g,
          onClose: closeActionSheet,
          onRefreshHud: function () {
            if (playerCtrl && playerCtrl.actor) syncHud(playerCtrl.actor.root.position);
          },
          onGoTask: function (tk) {
            if (!tk) return;
            cancelAutonomy();
            if (interactMgr && interactMgr.getActiveActivity()) interactMgr.stopActivity(true);
            if (playerCtrl && playerCtrl.getTransport()) playerCtrl.exitTransport();
            floorMode = 'auto';
            btnFloorCutaway.textContent = 'Cutaway: Auto';
            btnFloorCutaway.classList.remove('active');
            if (castle.hospital && typeof castle.hospital.setActiveFloor === 'function') {
              castle.hospital.setActiveFloor(tk.floorKey || 'GF');
            }
            const spotObj = castle && castle.spots && tk.spotId ? castle.spots[tk.spotId] : null;
            const destX = spotObj && typeof spotObj.x === 'number' ? spotObj.x : tk.x;
            const destZ = spotObj && typeof spotObj.z === 'number' ? spotObj.z : tk.z;
            const destY = spotObj && typeof spotObj.y === 'number' ? spotObj.y : (typeof tk.y === 'number' ? tk.y : 0.12);
            playerCtrl.teleport(destX, destZ, 0, destY);
            camCtrl.resetCamera(0);
            syncHud(playerCtrl.actor.root.position);
            g.toast('Heading to: ' + (tk.label || 'Department Duty') + ' — tap Use / E!');
          },
        });
        actionOverlay.classList.add('open');
      }
      btnCareer.addEventListener('click', openCareerPanel);

      const royalCommands = {
        summonActorToPlayer: summonActorToPlayer,
        serveMealInBed: serveMealInBed,
        cookForMe: cookForMe,
        serveChampagne: serveChampagne,
        summonMyCar: summonMyCar,
        dismissAllSummons: dismissAllSummons,
        triggerEmergency: triggerEmergencyEvent,
        triggerCodeBlue: triggerCodeBlueEvent,
        triggerHeliRescue: triggerHeliRescueEvent,
        dispatchHospitalCourier: dispatchHospitalCourier,
        sendNurseForGloves: function (nurseOpt) { return dispatchNurseSupplyErrand('gloves', nurseOpt); },
        sendNurseForOutpatientBag: function (nurseOpt) { return dispatchNurseSupplyErrand('outpatient_bag', nurseOpt); },
        carryMedicalItem: function (propKey, label) {
          if (typeof playerCtrl.setCarriedItem === 'function') {
            playerCtrl.setCarriedItem(propKey ? { prop: propKey, label: label || propKey } : null);
            syncHud(playerCtrl.actor.root.position);
          }
        },
        openCareerPanel: openCareerPanel,
        openChauffeurRideSheet: openChauffeurRideSheet,
        openCarPassengersSheet: openCarPassengersSheet,
        openBoatCaptainSheet: openBoatCaptainSheet,
        openBoatPassengersSheet: openBoatPassengersSheet,
        openJetCaptainSheet: openJetCaptainSheet,
        openJetPassengersSheet: openJetPassengersSheet,
        setOceanWeather: setOceanWeather,
        openDiningPartnerSheet: openDiningPartnerSheet,
        callGroupToMeal: callGroupToMeal,
        openRealEstateSheet: openRealEstateSheet,
        openHostEventSheet: openHostEventSheet,
        cycleSecurityMode: cycleSecurityMode,
        cycleSeason: cycleSeason,
        cycleSwimStroke: function () { return cycleSwimStroke(); },
        triggerNpcInvite: triggerNpcInvite,
        acceptNpcInvite: acceptNpcInvite,
        declineNpcInvite: hideNpcInvite,
        openBillsLedger: openBillsLedger,
        setFreeWill: function (enabled) {
          autonomyState.enabled = Boolean(enabled);
          if (!autonomyState.enabled) cancelAutonomy();
          if (typeof btnFreeWill !== 'undefined' && btnFreeWill) {
            btnFreeWill.textContent = autonomyState.enabled ? 'Free Will: On' : 'Free Will: Off';
            btnFreeWill.classList.toggle('active', autonomyState.enabled);
          }
          return autonomyState.enabled;
        },
        getAutonomyState: function () {
          return {
            enabled: autonomyState.enabled,
            phase: autonomyState.phase,
            label: autonomyState.label,
          };
        },
      };
      window.CrownCommands = royalCommands;
      applySeasonEffects(true);

      const SWIM_STROKES = ['freestyle', 'backstroke', 'butterfly'];
      function getSwimStrokeLabel(st) {
        return st === 'backstroke' ? 'Stroke: Backstroke' : st === 'butterfly' ? 'Stroke: Butterfly' : 'Stroke: Normal';
      }
      function cycleSwimStroke() {
        if (!playerCtrl || typeof playerCtrl.setSwimStyle !== 'function') return 'freestyle';
        const curS = playerCtrl.getSwimStyle ? playerCtrl.getSwimStyle() : 'freestyle';
        const nxtS = SWIM_STROKES[(SWIM_STROKES.indexOf(curS) + 1) % SWIM_STROKES.length];
        playerCtrl.setSwimStyle(nxtS);
        g.toast(
          nxtS === 'backstroke'
            ? 'Swimming Backstroke!'
            : nxtS === 'butterfly'
              ? 'Swimming Butterfly!'
              : 'Swimming Normal (Freestyle)!'
        );
        syncHud(playerCtrl.actor.root.position);
        return nxtS;
      }

      activityDoorBtn.addEventListener('click', function () {
        const tr = playerCtrl.getTransport();
        if (tr && tr.kind === 'car' && typeof playerCtrl.toggleCarDoors === 'function') {
          const nowOpen = playerCtrl.toggleCarDoors(tr.entity);
          activityDoorBtn.textContent = nowOpen ? 'Close Doors' : 'Open Doors';
          g.toast(nowOpen ? 'Car doors swung open!' : 'Car doors closed!');
        } else if (tr && tr.kind === 'boat') {
          if (tr.captainRoute && tr.captainRoute.active && typeof playerCtrl.takeBoatControl === 'function') {
            playerCtrl.takeBoatControl();
            g.toast('Took manual helm control from Captain Henri!');
            syncHud(playerCtrl.actor.root.position);
          } else if (tr.entity && tr.entity.isYacht) {
            playerCtrl.exitTransport({ ontoDeck: true });
            g.toast('Stepped onto your 39m Superyacht decks — swim, dine, or sleep inside!');
            syncHud(playerCtrl.actor.root.position);
          } else if (typeof playerCtrl.setBoatReverse === 'function') {
            const rev = playerCtrl.setBoatReverse();
            g.toast(rev ? 'Reverse gear engaged!' : 'Forward gear engaged!');
            syncHud(playerCtrl.actor.root.position);
          }
        } else if (tr && tr.kind === 'jet') {
          if (tr.captainRoute && tr.captainRoute.active && typeof playerCtrl.takeJetControl === 'function') {
            playerCtrl.takeJetControl();
            g.toast('Took cockpit flight control from Captain Vance!');
            syncHud(playerCtrl.actor.root.position);
          } else {
            openJetCaptainSheet(tr.entity && tr.entity.id);
          }
        } else if (castle.superyacht && castle.superyacht.isOnDryYacht && castle.superyacht.isOnDryYacht(playerCtrl.actor.root.position)) {
          const yachtDef = resolveTargetBoat('riviera_royal_yacht');
          if (yachtDef) {
            playerCtrl.enterBoat(yachtDef);
            g.toast('You have the ship helm — use joystick or WASD to sail!');
            syncHud(playerCtrl.actor.root.position);
          }
        } else if (playerCtrl.isSwimming()) {
          cycleSwimStroke();
        } else if (g.carriedFood && interactMgr && (!interactMgr.getActiveActivity())) {
          interactMgr.sitAndEatNearestTable({ game: g, playerCtrl: playerCtrl, toast: g.toast });
          syncHud(playerCtrl.actor.root.position);
        }
      });

      activityClimbBtn.addEventListener('click', function () {
        const tr = playerCtrl.getTransport();
        if (tr && tr.kind === 'jet' && typeof playerCtrl.setJetVertical === 'function') {
          const nextV = tr.verticalHold > 0 ? 0 : 1;
          playerCtrl.setJetVertical(nextV);
          g.toast(nextV > 0 ? 'Jet engines spooling — climbing into the sky!' : 'Cruising at current altitude.');
          syncHud(playerCtrl.actor.root.position);
        }
      });

      activityDescendBtn.addEventListener('click', function () {
        const tr = playerCtrl.getTransport();
        if (tr && tr.kind === 'jet' && typeof playerCtrl.setJetVertical === 'function') {
          const nextV = tr.verticalHold < 0 ? 0 : -1;
          playerCtrl.setJetVertical(nextV);
          g.toast(nextV < 0 ? 'Descending gently toward the airfield.' : 'Leveling off at altitude.');
          syncHud(playerCtrl.actor.root.position);
        }
      });

      activityExtraBtn.addEventListener('click', function () {
        const tr = playerCtrl.getTransport();
        if (tr && tr.kind === 'car') {
          openCarPassengersSheet(tr.entity && tr.entity.id);
        } else if (tr && tr.kind === 'boat') {
          if (tr.entity && tr.entity.isYacht) {
            openYachtShipControlsSheet(tr.entity.id);
          } else {
            openBoatPassengersSheet(tr.entity && tr.entity.id);
          }
        } else if (tr && tr.kind === 'jet') {
          openJetPassengersSheet(tr.entity && tr.entity.id);
        } else if (tr && tr.kind === 'horse') {
          tr.boost = !tr.boost;
          activityExtraBtn.textContent = tr.boost ? 'Canter: Fast' : 'Trot Pace';
          g.toast(tr.boost ? 'Galloping at full canter!' : 'Relaxed equestrian trot.');
        } else if (playerCtrl.isSwimming()) {
          if (typeof playerCtrl.setSwimMode === 'function') {
            const modesSwim = ['swim', 'snorkel', 'dive'];
            const curM = playerCtrl.getSwimMode ? playerCtrl.getSwimMode() : 'swim';
            const nxtM = modesSwim[(modesSwim.indexOf(curM) + 1) % modesSwim.length];
            playerCtrl.setSwimMode(nxtM);
            g.toast(nxtM === 'dive' ? 'Free-diving underwater!' : nxtM === 'snorkel' ? 'Snorkeling along the surface!' : 'Surface swimming!');
            syncHud(playerCtrl.actor.root.position);
          } else {
            cycleSwimStroke();
          }
        } else if (castle.superyacht && castle.superyacht.isOnDryYacht && castle.superyacht.isOnDryYacht(playerCtrl.actor.root.position)) {
          openYachtShipControlsSheet('riviera_royal_yacht');
        } else {
          const activeAct = interactMgr ? interactMgr.getActiveActivity() : null;
          if (activeAct && (activeAct.pose === 'sleep' || activeAct.pose === 'nap')) {
            serveMealInBed(null, activeAct);
          } else if (activeAct && (activeAct.pose === 'eat' || activeAct.pose === 'eat_meal') && (activeAct.partnerAnchor || activeAct.seats)) {
            openDiningPartnerSheet();
          }
        }
      });

      activityStopBtn.addEventListener('click', function () {
        releaseDiningGroup();
        if (playerCtrl.getTransport()) {
          playerCtrl.exitTransport();
          syncHud(playerCtrl.actor.root.position);
          return;
        }
        if (playerCtrl.isSwimming() && (!interactMgr || !interactMgr.getActiveActivity())) {
          playerCtrl.exitPool();
          syncHud(playerCtrl.actor.root.position);
          return;
        }
        if (interactMgr && interactMgr.getActiveActivity()) {
          interactMgr.stopActivity(false);
          return;
        }
        if (castle.superyacht && castle.superyacht.isOnDryYacht && castle.superyacht.isOnDryYacht(playerCtrl.actor.root.position)) {
          openBoatCaptainSheet('riviera_royal_yacht');
          return;
        }
        if (g.carriedFood) {
          g.carriedFood = null;
          if (typeof playerCtrl.setCarryingFood === 'function') playerCtrl.setCarryingFood(null);
          g.toast('Cleared meal tray.');
          syncHud(playerCtrl.actor.root.position);
        } else if (g.carriedItem) {
          g.carriedItem = null;
          if (typeof playerCtrl.setCarriedItem === 'function') playerCtrl.setCarriedItem(null);
          g.toast('Put down medical item.');
          syncHud(playerCtrl.actor.root.position);
        }
      });

      function classifyActionSims4(act) {
        const idStr = ((act.id || '') + ' ' + (act.label || '') + ' ' + (act.pose || '')).toLowerCase();
        if (/swim|float|splash|ocean|pool|boat|row|yacht|bath|shower/.test(idStr)) {
          return { cat: 'swim', tag: 'Water & Ocean' };
        }
        if (/eat|meal|dine|cook|breakfast|feast|macaron|champagne|tea|espresso|bakery|pastry/.test(idStr)) {
          return { cat: 'meal', tag: 'Food & Drink' };
        }
        if (/flirt|kiss|romance|candle/.test(idStr)) {
          return { cat: 'romance', tag: 'Romance' };
        }
        if (/joke|play|dance|fun|game|party|carousel|toy|piano/.test(idStr)) {
          return { cat: 'funny', tag: 'Fun & Play' };
        }
        if (/drive|car|chauffeur|carpool|horse|ride|sleep|nap|sit|study|read/.test(idStr)) {
          return { cat: 'activity', tag: 'Activity' };
        }
        return { cat: 'friendly', tag: 'Social & Life' };
      }

      function openObjectSheet(target, backCategory) {
        if (!target || !interactMgr) return;
        if (target.kind === 'actor' && target.actor) {
          openNpcConversation(target.actor);
          return;
        }
        actionTitle.innerHTML = '<span class="s4-plumbob"></span>' + (target.title || 'Sims Action');
        actionList.innerHTML = '';

        if (backCategory) {
          const backBtn = document.createElement('button');
          backBtn.type = 'button';
          backBtn.className = 'world-dir-tab';
          backBtn.style.alignSelf = 'flex-start';
          backBtn.textContent = '← Back to Directory';
          backBtn.addEventListener('click', function () {
            openPalaceDirectory(backCategory);
          });
          actionList.appendChild(backBtn);
        }

        const primaryAct = target.actions && target.actions[0];
        if (target.object && primaryAct && primaryAct.anchor) {
          const anc = primaryAct.anchor;
          const walkBtn = document.createElement('button');
          walkBtn.type = 'button';
          walkBtn.className = 'world-action-item s4-card s4-cat-activity';
          const wTitle = document.createElement('strong');
          wTitle.textContent = 'Walk Over Here';
          const wHint = document.createElement('span');
          wHint.textContent = 'Go directly to ' + (target.title || 'location');
          walkBtn.appendChild(wTitle);
          walkBtn.appendChild(wHint);
          walkBtn.addEventListener('click', function () {
            closeActionSheet();
            floorMode = 'auto';
            btnFloorCutaway.textContent = 'Cutaway: Auto';
            btnFloorCutaway.classList.remove('active');
            const tx = typeof anc.exitX === 'number' ? anc.exitX : target.object.x;
            const tz = typeof anc.exitZ === 'number' ? anc.exitZ : target.object.z + 1.2;
            const ty = typeof anc.floorY === 'number' ? anc.floorY : (target.object.y || 0);
            const tyaw = typeof anc.exitYaw === 'number' ? anc.exitYaw : 0;
            playerCtrl.teleport(tx, tz, tyaw, ty);
            camCtrl.resetCamera(tyaw);
            syncHud(playerCtrl.actor.root.position);
          });
          actionList.appendChild(walkBtn);
        }

        const gridBox = document.createElement('div');
        gridBox.className = 's4-action-grid';
        actionList.appendChild(gridBox);

        (target.actions || []).forEach(function (act) {
          const cls = classifyActionSims4(act);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'world-action-item s4-card s4-cat-' + cls.cat;
          const titleEl = document.createElement('strong');
          titleEl.textContent = act.label;
          const hintEl = document.createElement('span');
          hintEl.textContent = act.hint || '';
          const tagRow = document.createElement('div');
          tagRow.className = 's4-tag-row';
          const pill = document.createElement('span');
          pill.className = 's4-cat-pill';
          pill.textContent = cls.tag;
          tagRow.appendChild(pill);
          btn.appendChild(titleEl);
          btn.appendChild(hintEl);
          btn.appendChild(tagRow);
          btn.addEventListener('click', function () {
            closeActionSheet();
            floorMode = 'auto';
            btnFloorCutaway.textContent = 'Cutaway: Auto';
            btnFloorCutaway.classList.remove('active');
            interactMgr.runAction(act);
            camCtrl.resetCamera(playerCtrl.actor.root.rotation.y);
          });
          gridBox.appendChild(btn);
        });
        actionOverlay.classList.add('open');
      }

      let activeDirTab = 'town';
      function formatFloorLabel(item, cat) {
        if (cat === 'schools') return (item.floor ? (item.floor + 1) + 'F Campus' : '1F Campus');
        if (item.floor === 7) return '7F Penthouse';
        if (item.floor === 6) return '6F Theatre';
        if (item.floor === 5) return '5F Spa & Wing';
        if (item.floor === 4) return '4F Treasury';
        if (item.floor === 3) return '3F Mansard';
        if (item.floor === 2) return '2F Suite';
        if (item.floor === 1) return '1F Palace';
        if (cat === 'town') return 'Riviera Town';
        if (cat === 'cottages') {
          if (/^mid_house/.test(item.id)) return '3BR House + Car';
          if (/^mansionette/.test(item.id)) return '2BR Mansionette';
          return 'Village Cottage';
        }
        return 'Gardens';
      }

      function renderDispatchTab(itemsBox) {
        const rep = g.reputation || { clout: 50, scandal: 0, rank: 'Crown Heiress', queenMotherFavour: 60 };
        const summaryCard = document.createElement('div');
        summaryCard.className = 'world-action-item';
        summaryCard.style.cursor = 'default';
        summaryCard.innerHTML =
          '<strong>House ' +
          ((g.household && g.household.houseName) || 'Royal Dynasty') +
          ' · ' +
          (rep.rank || 'Crown Heiress') +
          '</strong><span>Clout: ' +
          Math.round(rep.clout || 50) +
          '% · Scandal: ' +
          Math.round(rep.scandal || 0) +
          '% · Queen Mother Favour: ' +
          Math.round(rep.queenMotherFavour || 60) +
          '%</span>';
        itemsBox.appendChild(summaryCard);

        const tipBtn = document.createElement('button');
        tipBtn.type = 'button';
        tipBtn.className = 'world-action-item';
        tipBtn.innerHTML =
          '<strong>Leak Juicy Court Rumour to Crown Dispatch</strong><span>+4 Scandal, +3 Clout & +12 Fun</span>';
        tipBtn.addEventListener('click', function () {
          if (!g.reputation) g.reputation = { clout: 50, scandal: 0, rank: 'Crown Heiress', queenMotherFavour: 60 };
          g.reputation.scandal = Math.min(100, (g.reputation.scandal || 0) + 4);
          g.reputation.clout = Math.min(100, (g.reputation.clout || 50) + 3);
          if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 12 });
          if (!Array.isArray(g.gossipLog)) g.gossipLog = [];
          g.gossipLog.unshift({
            day: (g.world && g.world.day) || 1,
            text: 'Crown Dispatch: Anonymous palace whisper sparks fresh whispers across Club Couronne & the Château!',
          });
          if (g.gossipLog.length > 24) g.gossipLog.length = 24;
          itemsBox.innerHTML = '';
          renderDispatchTab(itemsBox);
          g.toast('Tip published in Crown Dispatch! (+4 Scandal, +3 Clout)');
        });
        itemsBox.appendChild(tipBtn);

        const logs = Array.isArray(g.gossipLog) && g.gossipLog.length
          ? g.gossipLog
          : [{ day: (g.world && g.world.day) || 1, text: 'Crown Dispatch: All eyes are on the Crown Heiress today. Visit Club Couronne Privé, the Stables, or Grand Hôtel to stir headlines!' }];
        logs.slice(0, 10).forEach(function (entry) {
          const row = document.createElement('div');
          row.className = 'world-action-item';
          row.style.cursor = 'default';
          const dEl = document.createElement('strong');
          dEl.textContent = formatWeekday(entry.day || 1) + ' · Day ' + (entry.day || 1) + ' Bulletin';
          const tEl = document.createElement('span');
          tEl.textContent = entry.text || '';
          row.appendChild(dEl);
          row.appendChild(tEl);
          itemsBox.appendChild(row);
        });
      }

      function openPalaceDirectory(initialTab) {
        if (!interactMgr) return;
        if (typeof initialTab === 'string') activeDirTab = initialTab;
        actionTitle.textContent = 'Palace & Town Directory';
        actionList.innerHTML = '';

        const tabsRow = document.createElement('div');
        tabsRow.className = 'world-dir-tabs';
        const tabs = [
          { id: 'services', label: 'Town Services & Hospital' },
          { id: 'town', label: 'All Town, Farm & Cars' },
          { id: 'properties', label: 'Real Estate & Homes' },
          { id: 'schools', label: 'Schools & University' },
          { id: 'floors', label: '1F–7F Lifts' },
          { id: 'living', label: 'Salons & Theatre' },
          { id: 'bedrooms', label: '22 Bedrooms + Hotel' },
          { id: 'toilets', label: 'Baths & Pool' },
          { id: 'cottages', label: 'Houses, Villas & Cottages' },
          { id: 'gardens', label: 'Gardens & Cliffs' },
          { id: 'dispatch', label: 'Crown Dispatch' },
        ];

        const itemsBox = document.createElement('div');
        itemsBox.style.display = 'flex';
        itemsBox.style.flexDirection = 'column';
        itemsBox.style.gap = '7px';

        function renderTownServicesTab(targetBox) {
          const hospService = townServices.locations[0];
          const hospCard = document.createElement('div');
          hospCard.className = 'world-action-item';
          hospCard.style.cursor = 'default';
          hospCard.innerHTML =
            '<strong>Hospital · ' + hospService.title + '</strong>' +
            '<span>' + hospService.subtitle + '</span>';
          targetBox.appendChild(hospCard);

          const hospNavBtn = document.createElement('button');
          hospNavBtn.type = 'button';
          hospNavBtn.className = 'world-action-item s4-card s4-cat-activity';
          hospNavBtn.innerHTML =
            '<strong>Open 19-Floor &amp; 8-Building Campus Navigator (B3–15F)</strong>' +
            '<span>Instant lift &amp; campus jump to every floor (B3–15F + Helipad) and all 8 Medical Buildings</span>';
          hospNavBtn.addEventListener('click', function () {
            closeActionSheet();
            floorMode = 'auto';
            btnFloorCutaway.textContent = 'Cutaway: Auto';
            btnFloorCutaway.classList.remove('active');
            if (castle.hospital && typeof castle.hospital.openNavigator === 'function') {
              castle.hospital.openNavigator({ playerCtrl: playerCtrl }, castle.hospital.getActiveFloorKey());
            }
          });
          targetBox.appendChild(hospNavBtn);

          const visitHospBtn = document.createElement('button');
          visitHospBtn.type = 'button';
          visitHospBtn.className = 'world-action-item';
          visitHospBtn.innerHTML =
            '<strong>Go Inside Seoul Royal Grand Atrium (GF Check-In Lobby)</strong>' +
            '<span>Step straight into the 5-storey Grand Atrium, Water Feature, Reception &amp; ER Wing</span>';
          visitHospBtn.addEventListener('click', function () {
            closeActionSheet();
            floorMode = 'auto';
            btnFloorCutaway.textContent = 'Cutaway: Auto';
            btnFloorCutaway.classList.remove('active');
            if (castle.hospital && typeof castle.hospital.setActiveFloor === 'function') {
              castle.hospital.setActiveFloor('GF');
            }
            playerCtrl.teleport(hospService.x, hospService.z, hospService.yaw, hospService.y);
            camCtrl.resetCamera(hospService.yaw);
            syncHud(playerCtrl.actor.root.position);
          });
          targetBox.appendChild(visitHospBtn);

          townServices.getCheckupSpots().forEach(function (spot) {
            const primary = spot.actions && spot.actions[0];
            if (!primary) return;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'world-action-item';
            const titleEl = document.createElement('strong');
            titleEl.textContent = spot.title;
            const hintEl = document.createElement('span');
            hintEl.textContent = 'Hospital Check-Up Point · ' + primary.label;
            btn.appendChild(titleEl);
            btn.appendChild(hintEl);
            btn.addEventListener('click', function () {
              openObjectSheet({ title: spot.title, actions: spot.actions, object: spot }, 'services');
            });
            targetBox.appendChild(btn);
          });

          townServices.locations.slice(1).forEach(function (svc) {
            const spot = castle && castle.spots ? castle.spots[svc.spotId] : null;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'world-action-item';
            const titleEl = document.createElement('strong');
            titleEl.textContent = svc.name + ' · ' + svc.title;
            const hintEl = document.createElement('span');
            hintEl.textContent = spot && spot.actions && spot.actions[0]
              ? 'Town Service · ' + spot.actions[0].label
              : 'Visit ' + svc.title;
            btn.appendChild(titleEl);
            btn.appendChild(hintEl);
            btn.addEventListener('click', function () {
              if (spot && spot.actions && spot.actions.length) {
                openObjectSheet({ title: spot.title, actions: spot.actions, object: spot }, 'services');
              } else {
                closeActionSheet();
                playerCtrl.teleport(svc.x, svc.z, svc.yaw, svc.y || 0);
                camCtrl.resetCamera(svc.yaw || Math.PI);
                syncHud(playerCtrl.actor.root.position);
              }
            });
            targetBox.appendChild(btn);
          });
        }

        function renderTab(cat) {
          activeDirTab = cat;
          Array.prototype.forEach.call(tabsRow.children, function (el) {
            el.classList.toggle('active', el.dataset.cat === cat);
          });
          itemsBox.innerHTML = '';
          if (cat === 'services') {
            renderTownServicesTab(itemsBox);
            return;
          }
          if (cat === 'properties') {
            openRealEstateSheet();
            return;
          }
          if (cat === 'dispatch') {
            renderDispatchTab(itemsBox);
            return;
          }
          const list = interactMgr.listByCategory(cat);
          list.forEach(function (item) {
            const primary = item.actions && item.actions[0];
            if (!primary) return;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'world-action-item';
            const titleEl = document.createElement('strong');
            titleEl.textContent = item.title;
            const hintEl = document.createElement('span');
            hintEl.textContent = formatFloorLabel(item, cat) + ' · ' + primary.label;
            btn.appendChild(titleEl);
            btn.appendChild(hintEl);
            btn.addEventListener('click', function () {
              openObjectSheet({ title: item.title, actions: item.actions, object: item }, cat);
            });
            itemsBox.appendChild(btn);
          });
        }

        tabs.forEach(function (t) {
          const tb = document.createElement('button');
          tb.type = 'button';
          tb.className = 'world-dir-tab' + (t.id === activeDirTab ? ' active' : '');
          tb.dataset.cat = t.id;
          tb.textContent = t.label;
          tb.addEventListener('click', function () {
            renderTab(t.id);
          });
          tabsRow.appendChild(tb);
        });

        actionList.appendChild(tabsRow);
        actionList.appendChild(itemsBox);
        renderTab(activeDirTab);
        actionOverlay.classList.add('open');
      }

      let activeCmdTab = 'commands';
      function openCallAndCommandsSheet(initialTab) {
        if (typeof initialTab === 'string') activeCmdTab = initialTab;
        actionTitle.textContent = 'Royal Commands & Call Anyone';
        actionList.innerHTML = '';

        const tabsRow = document.createElement('div');
        tabsRow.className = 'world-dir-tabs';
        const tabs = [
          { id: 'commands', label: 'Royal Commands' },
          { id: 'friends', label: 'Call Friends & Kin' },
          { id: 'staff', label: 'Butlers, Maids & Staff' },
        ];
        const itemsBox = document.createElement('div');
        itemsBox.style.display = 'flex';
        itemsBox.style.flexDirection = 'column';
        itemsBox.style.gap = '7px';

        function addCmdItem(title, hint, fn) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'world-action-item';
          const tEl = document.createElement('strong');
          tEl.textContent = title;
          const hEl = document.createElement('span');
          hEl.textContent = hint;
          btn.appendChild(tEl);
          btn.appendChild(hEl);
          btn.addEventListener('click', function () {
            if (window.CrownAudio) window.CrownAudio.playSelect();
            closeActionSheet();
            fn();
          });
          itemsBox.appendChild(btn);
        }

        function renderCmdTab(tabId) {
          activeCmdTab = tabId;
          Array.prototype.forEach.call(tabsRow.children, function (el) {
            el.classList.toggle('active', el.dataset.tab === tabId);
          });
          itemsBox.innerHTML = '';
          if (tabId === 'commands') {
            addCmdItem('Sims Career Panel & Hospital Shifts (J)', 'Clock In, complete medical/campus duties for Crowns & earn promotions', function () {
              openCareerPanel();
            });
            addCmdItem('Serve Meal in Bed', 'Tuck into nearest bed & summon Butler/Maid with silver breakfast platter', function () {
              serveMealInBed();
            });
            addCmdItem('Cook Gourmet Meal For Me', 'Summon Chef Auguste or Master Baker to prepare & serve truffle brioche', function () {
              cookForMe();
            });
            addCmdItem('Serve Champagne & Macarons', 'Summon Butler/Waitress with Grand Cru champagne & rose macarons', function () {
              serveChampagne();
            });
            addCmdItem('Summon My Royal Car Here', 'Deliver Royal Roadster nearby with doors held open & Chauffeur Lucien', function () {
              summonMyCar();
            });
            addCmdItem('Have Chauffeur Lucien Drive Me...', 'Pick any Palace, Montieri Hotel or Riviera destination while Lucien drives', function () {
              openChauffeurRideSheet();
            });
            addCmdItem('Carpool / Royal Convoy With 12+ Friends', 'Invite up to 14 friends & court guests into your car & Royal Escort Convoy', function () {
              openCarPassengersSheet();
            });
            const curTrCmd = playerCtrl.getTransport();
            const nearWaterCmd = Boolean(
              (curTrCmd && curTrCmd.kind === 'boat') ||
              (castle.isNearWaterZone && castle.isNearWaterZone(playerCtrl.actor.root.position))
            );
            if (nearWaterCmd && typeof playerCtrl.setSwimwearPreferred === 'function') {
              const wearingSwim = Boolean(playerCtrl.isInSwimwear && playerCtrl.isInSwimwear());
              addCmdItem(
                wearingSwim ? 'Change Back Into Royal Outfit' : 'Wear Swimming Costume',
                wearingSwim ? 'Switch out of swimwear while poolside, on beach or yacht' : 'Put on your swimming costume for the pool, beach or yacht',
                function () {
                  playerCtrl.setSwimwearPreferred(!wearingSwim);
                  g.toast(!wearingSwim ? 'Changed into your swimming costume!' : 'Changed back into your outfit!');
                }
              );
            }
            addCmdItem('Walk Inside 39m Royal Superyacht & Suites', 'Explore the Infinity Pool, Salon, Crystal Bar, Banquet & Canopy Bed!', function () {
              if (playerCtrl.getTransport()) playerCtrl.exitTransport({ ontoDeck: true });
              if (typeof playerCtrl.walkOnYachtDeck === 'function') playerCtrl.walkOnYachtDeck();
              camCtrl.resetCamera(playerCtrl.actor.root.rotation.y || 0);
              syncHud(playerCtrl.actor.root.position);
            });
            addCmdItem('Sail Yacht w/ Captain Henri', 'Relax on bow sunbeds while Captain Henri sails to Islands or Sunset Cruise', function () {
              openBoatCaptainSheet('riviera_royal_yacht');
            });
            addCmdItem('Invite 14+ Guests Aboard Superyacht', 'Board up to 16 friends across sunbeds, salon, champagne bar & banquet hall', function () {
              openBoatPassengersSheet('riviera_royal_yacht');
            });
            addCmdItem('Go Boating w/ Friends (Cedar Rowboat)', 'Invite up to 2 friends into a Cedar Rowboat to paddle across Riviera Bay', function () {
              openBoatPassengersSheet('riviera_rowboat_west');
            });
            addCmdItem('Fly Private Jet w/ Captain Vance', 'Board the Royal Private Jet & fly over the Kingdom or take cockpit controls', function () {
              openJetCaptainSheet('royal_private_jet');
            });
            addCmdItem('Invite 14 VIPs Aboard Private Jet', 'Seat up to 14 VIP guests in the extended cream leather cabin & fly together', function () {
              openJetPassengersSheet('royal_private_jet');
            });
            addCmdItem('Host Goaled Royal Event (Debutant Ball / Coronation / Gala)', 'Timed social event with Bronze/Silver/Gold medal Crowns & 14 guests', function () {
              openHostEventSheet();
            });
            addCmdItem('Dispatch: Nobility Assembly (Rabbithole)', 'Attend high-court council away from court (+22 Clout, +₡120, +16 Poise)', function () {
              const rep = g.reputation || (g.reputation = { clout: 50, scandal: 0, rank: 'Crown Heiress' });
              const isIron = rep.ruleStyle === 'iron-fisted';
              g.money = (g.money || 0) + (isIron ? 185 : 120);
              rep.clout = Math.min(100, (rep.clout || 50) + 22);
              if (isIron) rep.scandal = Math.min(100, (rep.scandal || 0) + 5);
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: 16, energy: -8 });
              if (!Array.isArray(g.gossipLog)) g.gossipLog = [];
              g.gossipLog.unshift({
                day: (g.world && g.world.day) || 1,
                text: 'Crown Nobility Dispatch: Addressed the Chamber of Peers (' + (isIron ? 'Iron-Fisted Decree' : 'Benevolent Accord') + ').',
              });
              if (window.CrownSave) window.CrownSave.save(true);
              syncHud(playerCtrl.actor.root.position);
              g.toast('Nobility Assembly complete! (+22 Clout, +₡' + (isIron ? 185 : 120) + ')');
            });
            addCmdItem('Dispatch: Royal Charity Drive (Rabbithole)', 'Sponsor Riviera orphanages & clinics (-₡80, -12 Scandal, +15 Clout)', function () {
              if ((g.money || 0) < 80) return g.toast('Need ₡80 Crowns to fund the Royal Charity Drive.');
              g.money -= 80;
              const rep = g.reputation || (g.reputation = { clout: 50, scandal: 0, rank: 'Crown Heiress' });
              rep.scandal = Math.max(0, (rep.scandal || 0) - 12);
              rep.clout = Math.min(100, (rep.clout || 50) + 15);
              if (window.CrownNeeds) window.CrownNeeds.applyBoost({ fun: 16, composure: 18 });
              if (!Array.isArray(g.gossipLog)) g.gossipLog = [];
              g.gossipLog.unshift({
                day: (g.world && g.world.day) || 1,
                text: 'Crown Charity Dispatch: Philanthropic endowment cheered across Riviera Town!',
              });
              if (window.CrownSave) window.CrownSave.save(true);
              syncHud(playerCtrl.actor.root.position);
              g.toast('Royal Charity Drive cheered! (-12 Scandal, +15 Clout)');
            });
            addCmdItem('Household Bills & Debt Ledger (Due: ₡' + Math.round((g.bills && g.bills.debtBalance) || 0) + ')', 'Inspect daily estate upkeep, settle overdue bills or collect treasury tithe', function () {
              openBillsLedger();
            });
            addCmdItem('Visit 6F Versailles Royal Chapel', 'Pray beneath stained-glass rose window or renew wedding vows', function () {
              playerCtrl.teleport(-0.5, -31.8, Math.PI, 25.67);
              floorMode = 'auto';
              btnFloorCutaway.textContent = 'Cutaway: Auto';
              btnFloorCutaway.classList.remove('active');
              camCtrl.resetCamera(Math.PI);
              syncHud(playerCtrl.actor.root.position);
            });
            addCmdItem('Check Friend Invitations', 'Receive a live hangout invite from a friend around the Kingdom or Lagoon', function () {
              const inv = triggerNpcInvite();
              if (!inv) g.toast('All your friends are relaxing nearby.');
            });
            addCmdItem('Royal Real Estate & Lot Traits', 'Buy beachfront villas, toggle Castle/Peasant/Atelier/Wellness traits or go home', function () {
              openRealEstateSheet();
            });
            addCmdItem('Cycle Estate Gate Security (' + (SECURITY_LABELS[(g.world && g.world.securityMode) || 'royal']) + ')', 'Switch Kingdom Gate Checkpoints between Public, Royal Court or Lockdown', function () {
              cycleSecurityMode();
            });
            addCmdItem('Cycle Kingdom Season (' + (SEASON_LABELS[getCurrentSeason()]) + ')', 'Switch between Spring, Summer, Autumn, Winter or Auto-Cycle', function () {
              cycleSeason();
            });
            addCmdItem('Cycle Ocean Weather (Clear / Sunset / Rain / Storm)', 'Change live waves, reflections, sunset light & coastal rain', function () {
              const curW = (castle.ocean && castle.ocean.weatherState && castle.ocean.weatherState.mode) || 'clear';
              const nxtW = WEATHER_MODES[(WEATHER_MODES.indexOf(curW) + 1) % WEATHER_MODES.length];
              setOceanWeather(nxtW);
            });
            addCmdItem('Visit Île d’Or Private Royal Island', 'Arrive on the sandy lagoon dock & sunset champagne pergola', function () {
              playerCtrl.teleport(62.0, 152.5, 0, 0.37);
              camCtrl.resetCamera(0);
              syncHud(playerCtrl.actor.root.position);
            });
            addCmdItem('Call Live Hospital ER Emergency', 'Trigger stretcher gurney arrival with ER doctors & nurses treating live', function () {
              triggerEmergencyEvent(true);
            });
            addCmdItem('Call Live Code Blue CPR & Defib Drill', 'Watch Dr. Vance perform chest compressions & defibrillation in ER Bay 01', function () {
              triggerCodeBlueEvent(true);
            });
            addCmdItem('Launch 15F Doctor-Heli Rooftop Medevac', 'Watch Flight Paramedic Tae & medevac arrival beside spinning rotor', function () {
              triggerHeliRescueEvent(true);
            });
            addCmdItem('Send Nurse for Sterile Gloves Box', 'Dispatch a nurse to Medical Supply to collect & visibly carry back nitrile gloves', function () {
              dispatchNurseSupplyErrand('gloves');
            });
            addCmdItem('Send Nurse for Outpatient Prescription Bag', 'Dispatch a nurse to Pharmacy to collect & carry back outpatient meds in a bag', function () {
              dispatchNurseSupplyErrand('outpatient_bag');
            });
            addCmdItem('Dispatch 3F Blood Bank IV Pack Courier', 'Send Blood Tech to cold fridge to deliver crimson Type O-Neg blood pack (+₡105)', function () {
              dispatchHospitalCourier('blood');
            });
            addCmdItem('Dispatch 4F CSSD Sterile Instrument Tray', 'Deliver autoclaved metallic surgical kit tray from Sterile Core (+₡110)', function () {
              dispatchHospitalCourier('sterile');
            });
            addCmdItem('Dispatch B1 Inpatient Dietary Meal Tray', 'Send hospital kitchen courier with covered patient meal tray (+₡90)', function () {
              dispatchHospitalCourier('meal');
            });
            addCmdItem('Summon Medical House Call', 'Call Chief Physician Dr. Moreau or Nurse Amélie for check-up (+65 Energy)', function () {
              const pPos = playerCtrl.actor.root.position;
              const doc = findNearestActorByRole(['doctor', 'nurse', 'er_doctor'], pPos.x, pPos.y, pPos.z) || getActorById('doctor-moreau');
              if (doc) {
                summonActorToPlayer(doc, {
                  distance: 1.5,
                  announceText: doc.name + ' is rushing over for a private royal check-up!',
                  onArrive: function () {
                    if (window.CrownNeeds) window.CrownNeeds.applyBoost({ energy: 60, hygiene: 40, composure: 18 });
                    g.toast(doc.name + ' completed your royal medical check-up! (+60 Energy)');
                  },
                });
              }
            });
            addCmdItem('Summon Royal Guard Escort', 'Have a uniformed Royal Guard follow & protect you wherever you go', function () {
              const gAct = getActorById('sentinel-left') || getActorById('guard-hall-1f');
              if (gAct) {
                gAct.isCompanion = true;
                summonActorToPlayer(gAct, { follow: true, distance: 1.75, announceText: gAct.name + ' is escorting you!' });
              }
            });
            addCmdItem('Dismiss Guests & Return Staff to Posts', 'Politely release summoned companions & staff back to normal duties', function () {
              dismissAllSummons();
            });
            return;
          }

          const wantFriend = tabId === 'friends';
          const matches = actors.filter(function (a) {
            return wantFriend ? a.actorCategory === 'friend' || a.actorCategory === 'citizen' : a.actorCategory === 'staff' || a.actorCategory === 'medical' || a.actorCategory === 'guard';
          });
          matches.forEach(function (act) {
            addCmdItem(
              'Call Over: ' + act.name,
              (act.roleLabel || 'Court Member') + ' · Walks directly to wherever you are',
              function () {
                if (wantFriend) act.isCompanion = true;
                summonActorToPlayer(act, { follow: wantFriend, distance: 1.45 });
              }
            );
          });
        }

        tabs.forEach(function (t) {
          const tb = document.createElement('button');
          tb.type = 'button';
          tb.className = 'world-dir-tab' + (t.id === activeCmdTab ? ' active' : '');
          tb.dataset.tab = t.id;
          tb.textContent = t.label;
          tb.addEventListener('click', function () {
            renderCmdTab(t.id);
          });
          tabsRow.appendChild(tb);
        });

        actionList.appendChild(tabsRow);
        actionList.appendChild(itemsBox);
        renderCmdTab(activeCmdTab);
        actionOverlay.classList.add('open');
      }

      btnCommands.addEventListener('click', function () {
        openCallAndCommandsSheet('commands');
      });

      const rowActions = document.createElement('div');
      rowActions.className = 'world-dock-actions';

      const btnDockCareer = document.createElement('button');
      btnDockCareer.type = 'button';
      btnDockCareer.className = 'world-dock-btn active';
      btnDockCareer.textContent = 'Career & Shifts (J)';
      btnDockCareer.addEventListener('click', openCareerPanel);

      const btnPalaceMenu = document.createElement('button');
      btnPalaceMenu.type = 'button';
      btnPalaceMenu.className = 'world-dock-btn active';
      btnPalaceMenu.textContent = 'Town Services & 7F';
      btnPalaceMenu.addEventListener('click', function () {
        openPalaceDirectory('services');
      });

      const btnDockCommands = document.createElement('button');
      btnDockCommands.type = 'button';
      btnDockCommands.className = 'world-dock-btn active';
      btnDockCommands.textContent = 'Call & Cmds (C)';
      btnDockCommands.addEventListener('click', function () {
        openCallAndCommandsSheet('commands');
      });

      const btnDispatch = document.createElement('button');
      btnDispatch.type = 'button';
      btnDispatch.className = 'world-dock-btn';
      btnDispatch.textContent = 'Crown Dispatch';
      btnDispatch.addEventListener('click', function () {
        openPalaceDirectory('dispatch');
      });

      const btnCas = document.createElement('button');
      btnCas.type = 'button';
      btnCas.className = 'world-dock-btn';
      btnCas.textContent = 'Atelier (CAS)';
      btnCas.addEventListener('click', function () {
        if (window.CrownSave) window.CrownSave.save(true);
        window.CrownMenu.go('creator');
      });

      const btnGardens = document.createElement('button');
      btnGardens.type = 'button';
      btnGardens.className = 'world-dock-btn';
      btnGardens.textContent = 'Gardens';
      btnGardens.addEventListener('click', function () {
        playerCtrl.teleport(2.8, 18, Math.PI, 0);
        floorMode = 'auto';
        btnFloorCutaway.textContent = 'Cutaway: Auto';
        btnFloorCutaway.classList.remove('active');
        camCtrl.resetCamera(0);
      });

      const btnEnterHall = document.createElement('button');
      btnEnterHall.type = 'button';
      btnEnterHall.className = 'world-dock-btn';
      btnEnterHall.textContent = '1F Palace';
      btnEnterHall.addEventListener('click', function () {
        playerCtrl.teleport(0, -20.5, Math.PI, 0.65);
        floorMode = 'auto';
        btnFloorCutaway.textContent = 'Cutaway: Auto';
        btnFloorCutaway.classList.remove('active');
        camCtrl.resetCamera(0);
      });

      const btnGo4F = document.createElement('button');
      btnGo4F.type = 'button';
      btnGo4F.className = 'world-dock-btn';
      btnGo4F.textContent = '4F Treasury';
      btnGo4F.addEventListener('click', function () {
        playerCtrl.teleport(0, -21.2, Math.PI, 15.65);
        floorMode = 'auto';
        btnFloorCutaway.textContent = 'Cutaway: Auto';
        btnFloorCutaway.classList.remove('active');
        camCtrl.resetCamera(0);
      });

      const btnGo7F = document.createElement('button');
      btnGo7F.type = 'button';
      btnGo7F.className = 'world-dock-btn';
      btnGo7F.textContent = '7F Penthouse';
      btnGo7F.addEventListener('click', function () {
        playerCtrl.teleport(0, -21.2, Math.PI, 30.65);
        floorMode = 'auto';
        btnFloorCutaway.textContent = 'Cutaway: Auto';
        btnFloorCutaway.classList.remove('active');
        camCtrl.resetCamera(0);
      });

      const btnGoWestTown = document.createElement('button');
      btnGoWestTown.type = 'button';
      btnGoWestTown.className = 'world-dock-btn';
      btnGoWestTown.textContent = '3BR Houses & Stables';
      btnGoWestTown.addEventListener('click', function () {
        playerCtrl.teleport(-72.0, 19.2, -Math.PI * 0.5, 0);
        floorMode = 'auto';
        btnFloorCutaway.textContent = 'Cutaway: Auto';
        btnFloorCutaway.classList.remove('active');
        camCtrl.resetCamera(-Math.PI * 0.5);
      });

      const btnGoMansionettes = document.createElement('button');
      btnGoMansionettes.type = 'button';
      btnGoMansionettes.className = 'world-dock-btn';
      btnGoMansionettes.textContent = 'Mansionettes';
      btnGoMansionettes.addEventListener('click', function () {
        playerCtrl.teleport(-95.5, -12.5, Math.PI, 0);
        floorMode = 'auto';
        btnFloorCutaway.textContent = 'Cutaway: Auto';
        btnFloorCutaway.classList.remove('active');
        camCtrl.resetCamera(Math.PI);
      });

      const btnGoFarm = document.createElement('button');
      btnGoFarm.type = 'button';
      btnGoFarm.className = 'world-dock-btn';
      btnGoFarm.textContent = 'Farm';
      btnGoFarm.addEventListener('click', function () {
        playerCtrl.teleport(-122.0, -30.5, Math.PI, 0);
        floorMode = 'auto';
        btnFloorCutaway.textContent = 'Cutaway: Auto';
        btnFloorCutaway.classList.remove('active');
        camCtrl.resetCamera(Math.PI);
      });

      const btnGoHospital = document.createElement('button');
      btnGoHospital.type = 'button';
      btnGoHospital.className = 'world-dock-btn';
      btnGoHospital.textContent = 'Hospital';
      btnGoHospital.addEventListener('click', function () {
        if (castle.hospital && typeof castle.hospital.setActiveFloor === 'function') {
          castle.hospital.setActiveFloor('GF');
        }
        playerCtrl.teleport(84.0, -63.5, Math.PI, 0.12);
        floorMode = 'auto';
        btnFloorCutaway.textContent = 'Cutaway: Auto';
        btnFloorCutaway.classList.remove('active');
        camCtrl.resetCamera(Math.PI);
        syncHud(playerCtrl.actor.root.position);
      });

      const btnHospitalNav = document.createElement('button');
      btnHospitalNav.type = 'button';
      btnHospitalNav.className = 'world-dock-btn';
      btnHospitalNav.textContent = 'Hospital B3–15F';
      btnHospitalNav.addEventListener('click', function () {
        floorMode = 'auto';
        btnFloorCutaway.textContent = 'Cutaway: Auto';
        btnFloorCutaway.classList.remove('active');
        if (castle.hospital && typeof castle.hospital.openNavigator === 'function') {
          castle.hospital.openNavigator({ playerCtrl: playerCtrl }, castle.hospital.getActiveFloorKey());
        } else {
          openPalaceDirectory('services');
        }
      });

      const btnGoCars = document.createElement('button');
      btnGoCars.type = 'button';
      btnGoCars.className = 'world-dock-btn';
      btnGoCars.textContent = 'Royal Cars';
      btnGoCars.addEventListener('click', function () {
        playerCtrl.teleport(-34.0, -22.5, -Math.PI * 0.5, 0);
        floorMode = 'auto';
        btnFloorCutaway.textContent = 'Cutaway: Auto';
        btnFloorCutaway.classList.remove('active');
        camCtrl.resetCamera(-Math.PI * 0.5);
      });

      const btnGoSchools = document.createElement('button');
      btnGoSchools.type = 'button';
      btnGoSchools.className = 'world-dock-btn';
      btnGoSchools.textContent = 'Schools & Uni';
      btnGoSchools.addEventListener('click', function () {
        playerCtrl.teleport(106.5, 19.2, Math.PI, 0);
        floorMode = 'auto';
        btnFloorCutaway.textContent = 'Cutaway: Auto';
        btnFloorCutaway.classList.remove('active');
        camCtrl.resetCamera(Math.PI);
      });

      const btnGoEastTown = document.createElement('button');
      btnGoEastTown.type = 'button';
      btnGoEastTown.className = 'world-dock-btn';
      btnGoEastTown.textContent = 'Pool, Hotel & Club';
      btnGoEastTown.addEventListener('click', function () {
        playerCtrl.teleport(79.6, 34.5, Math.PI, 0);
        floorMode = 'auto';
        btnFloorCutaway.textContent = 'Cutaway: Auto';
        btnFloorCutaway.classList.remove('active');
        camCtrl.resetCamera(Math.PI);
      });

      const btnGoJet = document.createElement('button');
      btnGoJet.type = 'button';
      btnGoJet.className = 'world-dock-btn';
      btnGoJet.textContent = 'Private Jet';
      btnGoJet.addEventListener('click', function () {
        playerCtrl.teleport(271.5, 29.0, -Math.PI * 0.5, 0.04);
        floorMode = 'auto';
        btnFloorCutaway.textContent = 'Cutaway: Auto';
        btnFloorCutaway.classList.remove('active');
        camCtrl.resetCamera(-Math.PI * 0.5);
      });

      const btnFloorCutaway = document.createElement('button');
      btnFloorCutaway.type = 'button';
      btnFloorCutaway.className = 'world-dock-btn';
      btnFloorCutaway.textContent = 'Cutaway: Auto';
      const modes = ['auto', '1f', '2f', '3f', '4f', '5f', '6f', '7f', 'exterior'];
      const modeLabels = {
        auto: 'Cutaway: Auto',
        '1f': 'Floor View: 1F',
        '2f': 'Floor View: 2F',
        '3f': 'Floor View: 3F',
        '4f': 'Floor View: 4F',
        '5f': 'Floor View: 5F',
        '6f': 'Floor View: 6F',
        '7f': 'Floor View: 7F',
        exterior: 'Exterior Roof',
      };
      btnFloorCutaway.addEventListener('click', function () {
        const nextIdx = (modes.indexOf(floorMode) + 1) % modes.length;
        floorMode = modes[nextIdx];
        btnFloorCutaway.textContent = modeLabels[floorMode];
        btnFloorCutaway.classList.toggle('active', floorMode !== 'auto');
        castle.updateCutaway(playerCtrl.actor.root.position, floorMode, camera.position);
      });

      const btnCamMode = document.createElement('button');
      btnCamMode.type = 'button';
      btnCamMode.className = 'world-dock-btn';
      btnCamMode.textContent = 'Cam: Follow';
      const camModes = ['follow', 'topdown', 'scenic'];
      const camLabels = { follow: 'Cam: Follow', topdown: 'Cam: Top-Down', scenic: 'Cam: Scenic' };
      btnCamMode.addEventListener('click', function () {
        const nextCam = camModes[(camModes.indexOf(camCtrl.state.mode) + 1) % camModes.length];
        camCtrl.setMode(nextCam);
        btnCamMode.textContent = camLabels[nextCam];
        btnCamMode.classList.toggle('active', nextCam !== 'follow');
      });

      const btnGoBeach = document.createElement('button');
      btnGoBeach.type = 'button';
      btnGoBeach.className = 'world-dock-btn';
      btnGoBeach.textContent = 'Riviera Yacht & Beach';
      btnGoBeach.addEventListener('click', function () {
        playerCtrl.teleport(-10.5, 58.6, 0, 0.26);
        floorMode = 'auto';
        btnFloorCutaway.textContent = 'Cutaway: Auto';
        btnFloorCutaway.classList.remove('active');
        camCtrl.resetCamera(0);
      });

      const btnGoIsland = document.createElement('button');
      btnGoIsland.type = 'button';
      btnGoIsland.className = 'world-dock-btn';
      btnGoIsland.textContent = 'Île d’Or Island';
      btnGoIsland.addEventListener('click', function () {
        playerCtrl.teleport(62.0, 152.5, 0, 0.37);
        floorMode = 'auto';
        btnFloorCutaway.textContent = 'Cutaway: Auto';
        btnFloorCutaway.classList.remove('active');
        camCtrl.resetCamera(0);
      });

      const btnWeather = document.createElement('button');
      btnWeather.type = 'button';
      btnWeather.className = 'world-dock-btn';
      btnWeather.textContent = 'Ocean: Clear Blue';
      btnWeather.addEventListener('click', function () {
        const curW = (castle.ocean && castle.ocean.weatherState && castle.ocean.weatherState.mode) || 'clear';
        const nxtW = WEATHER_MODES[(WEATHER_MODES.indexOf(curW) + 1) % WEATHER_MODES.length];
        setOceanWeather(nxtW);
      });

      const btnSpeed = document.createElement('button');
      btnSpeed.type = 'button';
      btnSpeed.className = 'world-dock-btn';
      btnSpeed.textContent = 'Time: 1×';
      btnSpeed.addEventListener('click', function () {
        g.world.timeScale = g.world.timeScale === 1 ? 4 : 1;
        btnSpeed.textContent = 'Time: ' + g.world.timeScale + '×';
        btnSpeed.classList.toggle('active', g.world.timeScale > 1);
      });

      const btnFreeWill = document.createElement('button');
      btnFreeWill.type = 'button';
      btnFreeWill.className = 'world-dock-btn active';
      btnFreeWill.textContent = 'Free Will: On';
      btnFreeWill.addEventListener('click', function () {
        const nextFw = !autonomyState.enabled;
        royalCommands.setFreeWill(nextFw);
        g.toast(nextFw ? 'Sims-4 Free Will enabled (Princess acts naturally when idle).' : 'Free Will paused (Full manual control).');
      });

      rowActions.appendChild(btnDockCareer);
      rowActions.appendChild(btnPalaceMenu);
      rowActions.appendChild(btnDockCommands);
      rowActions.appendChild(btnDispatch);
      rowActions.appendChild(btnCas);
      rowActions.appendChild(btnGardens);
      rowActions.appendChild(btnGoBeach);
      rowActions.appendChild(btnGoIsland);
      rowActions.appendChild(btnWeather);
      rowActions.appendChild(btnEnterHall);
      rowActions.appendChild(btnGo4F);
      rowActions.appendChild(btnGo7F);
      rowActions.appendChild(btnGoCars);
      rowActions.appendChild(btnGoWestTown);
      rowActions.appendChild(btnGoMansionettes);
      rowActions.appendChild(btnGoFarm);
      rowActions.appendChild(btnGoHospital);
      rowActions.appendChild(btnHospitalNav);
      rowActions.appendChild(btnGoSchools);
      rowActions.appendChild(btnGoEastTown);
      rowActions.appendChild(btnGoJet);
      rowActions.appendChild(btnFloorCutaway);
      rowActions.appendChild(btnCamMode);
      rowActions.appendChild(btnSpeed);
      rowActions.appendChild(btnFreeWill);

      dock.appendChild(rowTop);
      dock.appendChild(rowActions);
      dockWrap.appendChild(dockToggle);
      dockWrap.appendChild(dock);
      shell.appendChild(dockWrap);

      // Direct 3D Tap Raycasting on Furniture (tap bed, tub, shower, chairs, thrones, mirror, benches, fountains!)
      const raycaster = new THREE.Raycaster();
      const tapNdc = new THREE.Vector2();
      let tapDownX = 0;
      let tapDownY = 0;
      let tapDownTime = 0;

      function onCanvasPointerDown(ev) {
        if (ev.target !== renderer.domElement) return;
        tapDownX = ev.clientX;
        tapDownY = ev.clientY;
        tapDownTime = performance.now();
      }

      const actorRoots = actors.map(function (a) { return a.mesh.root; });
      let raycastTargets = (castle.interactiveMeshes || []).concat(actorRoots);
      let lastInteractiveCount = (castle.interactiveMeshes || []).length;

      function onCanvasPointerUp(ev) {
        if (ev.target !== renderer.domElement) return;
        const curIntLen = (castle.interactiveMeshes || []).length;
        if (curIntLen !== lastInteractiveCount) {
          lastInteractiveCount = curIntLen;
          raycastTargets = (castle.interactiveMeshes || []).concat(actorRoots);
        }
        const dist = Math.hypot(ev.clientX - tapDownX, ev.clientY - tapDownY);
        const dtMs = performance.now() - tapDownTime;
        if (dist > 18 || dtMs > 450 || !interactMgr || !raycastTargets.length) return;

        const rect = renderer.domElement.getBoundingClientRect();
        tapNdc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        tapNdc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(tapNdc, camera);
        const hits = raycaster.intersectObjects(raycastTargets, true);
        for (let i = 0; i < hits.length; i++) {
          const hitObj = hits[i].object;
          if (!hitObj.visible) continue;
          let cur = hitObj;
          let foundId = null;
          while (cur) {
            if (cur.userData && cur.userData.interactId) {
              foundId = cur.userData.interactId;
              break;
            }
            cur = cur.parent;
          }
          if (foundId) {
            if (typeof playerCtrl.markManualInput === 'function') playerCtrl.markManualInput();
            cancelAutonomy();
            if (foundId.indexOf('door_') === 0 && typeof castle.toggleDoor === 'function') {
              const toggled = castle.toggleDoor(foundId);
              if (toggled) {
                if (window.CrownAudio) window.CrownAudio.playSelect();
                g.toast((toggled.title || 'Doors') + (toggled.manualOpen ? ' held open' : ' returned to auto'));
                break;
              }
            }
            const resolvedTarget = interactMgr.getById(foundId);
            if (resolvedTarget) {
              openObjectSheet(resolvedTarget);
              break;
            }
          }
        }
      }
      renderer.domElement.addEventListener('pointerdown', onCanvasPointerDown);
      renderer.domElement.addEventListener('pointerup', onCanvasPointerUp);

      function findNearestBoardableBoat(pos) {
        if (!pos || !castle || !Array.isArray(castle.boats)) return null;
        let bestBoat = null;
        let bestDist = Infinity;
        for (let bi = 0; bi < castle.boats.length; bi++) {
          const bt = castle.boats[bi];
          if (!bt) continue;
          let d = Math.hypot(pos.x - bt.x, pos.z - bt.z);
          let maxRange = 5.6;
          if (bt.isYacht && bt.superyacht && typeof bt.superyacht.worldToLocal === 'function') {
            const loc = bt.superyacht.worldToLocal(pos.x, pos.z);
            const dx = Math.max(0, Math.abs(loc.x) - 5.9);
            const dz = Math.max(0, Math.abs(loc.z) - 19.6);
            d = Math.hypot(dx, dz);
            maxRange = 5.2;
          } else if (bt.isYacht) {
            maxRange = 23.0;
          }
          if (d <= maxRange && d < bestDist) {
            bestDist = d;
            bestBoat = bt;
          }
        }
        return bestBoat;
      }

      let currentTarget = null;
      function triggerPrimaryInteract() {
        if (typeof playerCtrl.markManualInput === 'function') playerCtrl.markManualInput();
        cancelAutonomy();
        if (activeConversation) {
          closeNpcConversation();
          return;
        }
        if (playerCtrl.getTransport()) {
          playerCtrl.exitTransport();
          syncHud(playerCtrl.actor.root.position);
          return;
        }
        if (interactMgr && interactMgr.getActiveActivity()) {
          interactMgr.stopActivity(false);
          return;
        }
        if (playerCtrl.isSwimming()) {
          if (currentTarget && currentTarget.object && currentTarget.object.isBoatSpot) {
            if (window.CrownAudio) window.CrownAudio.playSelect();
            if (currentTarget.actions && currentTarget.actions.length === 1) {
              interactMgr.runAction(currentTarget.actions[0]);
            } else {
              openObjectSheet(currentTarget);
            }
            return;
          }
          playerCtrl.exitPool();
          syncHud(playerCtrl.actor.root.position);
          return;
        }
        if (currentTarget) {
          if (window.CrownAudio) window.CrownAudio.playSelect();
          if (currentTarget.kind === 'actor' && currentTarget.actor) {
            openNpcConversation(currentTarget.actor);
            return;
          }
          if (currentTarget.actions && currentTarget.actions.length === 1) {
            interactMgr.runAction(currentTarget.actions[0]);
          } else {
            openObjectSheet(currentTarget);
          }
        } else if (castle.superyacht && castle.superyacht.isOnDryYacht && castle.superyacht.isOnDryYacht(playerCtrl.actor.root.position)) {
          if (window.CrownAudio) window.CrownAudio.playSelect();
          openYachtShipControlsSheet('riviera_royal_yacht');
        } else {
          openPalaceDirectory();
        }
      }

      interactBtn.addEventListener('click', triggerPrimaryInteract);

      function onWorldKeyDown(ev) {
        if (ev.code === 'KeyE') {
          triggerPrimaryInteract();
        } else if (ev.code === 'KeyC') {
          const trNow = playerCtrl.getTransport();
          if (!trNow || trNow.kind !== 'jet') {
            openCallAndCommandsSheet('commands');
          }
        } else if (ev.code === 'KeyJ') {
          openCareerPanel();
        } else if (ev.code === 'KeyH') {
          dockToggle.click();
        } else if (ev.code === 'Escape') {
          closeNpcConversation();
          closeActionSheet();
          if (playerCtrl.getTransport()) {
            playerCtrl.exitTransport();
            syncHud(playerCtrl.actor.root.position);
          } else if (interactMgr) {
            interactMgr.stopActivity(false);
          }
        }
      }
      window.addEventListener('keydown', onWorldKeyDown);

      const _hudCache = Object.create(null);
      function setTextCached(el, key, val) {
        if (_hudCache[key] !== val) {
          _hudCache[key] = val;
          el.textContent = val;
        }
      }
      function setHtmlCached(el, key, val) {
        if (_hudCache[key] !== val) {
          _hudCache[key] = val;
          el.innerHTML = val;
        }
      }
      function setBannerVisible(vis) {
        if (_hudCache.bannerVis !== vis) {
          _hudCache.bannerVis = vis;
          activityBanner.classList.toggle('visible', vis);
        }
      }
      function setDoorBtnDisplay(disp) {
        if (_hudCache.doorDisp !== disp) {
          _hudCache.doorDisp = disp;
          activityDoorBtn.style.display = disp;
        }
      }
      function setExtraBtnDisplay(disp) {
        if (_hudCache.extraDisp !== disp) {
          _hudCache.extraDisp = disp;
          activityExtraBtn.style.display = disp;
        }
      }
      function setJetFlightBtnsDisplay(climbDisp, descendDisp) {
        if (_hudCache.climbDisp !== climbDisp) {
          _hudCache.climbDisp = climbDisp;
          activityClimbBtn.style.display = climbDisp;
        }
        if (_hudCache.descendDisp !== descendDisp) {
          _hudCache.descendDisp = descendDisp;
          activityDescendBtn.style.display = descendDisp;
        }
      }

      function syncHud(pos) {
        g.world.zone = castle.detectZone(pos);
        setTextCached(zoneSpan, 'zone', g.world.zone);
        const sLbl = SEASON_LABELS[getCurrentSeason()] || 'Spring';
        const dNum = g.world.day || 1;
        setTextCached(timeSpan, 'time', formatWeekday(dNum) + ' · ' + formatClock(g.world.hour || 10.5) + ' · Day ' + dNum + ' (' + sLbl + ')');
        setTextCached(moneySpan, 'money', window.CrownSave ? window.CrownSave.formatCrowns(g.money) : '₡' + g.money);

        setTextCached(chipEnergy, 'energy', 'Energy ' + Math.round(g.needs.energy) + '%');
        setTextCached(chipHunger, 'hunger', 'Food ' + Math.round(g.needs.hunger) + '%');
        setTextCached(chipHygiene, 'hygiene', 'Bath ' + Math.round(g.needs.hygiene) + '%');
        setTextCached(chipFun, 'fun', 'Fun ' + Math.round(g.needs.fun || 100) + '%');
        setTextCached(chipPoise, 'poise', 'Poise ' + Math.round(g.needs.composure) + '%');
        setTextCached(chipMood, 'mood', 'Mood: ' + (g.needs.mood || 'Poised'));

        const tr = playerCtrl.getTransport();
        const activeAct = interactMgr ? interactMgr.getActiveActivity() : null;
        const swimmingNow = playerCtrl.isSwimming();

        if (tr) {
          setJetFlightBtnsDisplay('none', 'none');
          if (tr.kind === 'car') {
            setExtraBtnDisplay('inline-block');
            setDoorBtnDisplay('inline-block');
            const cd = tr.entity && tr.entity.group && tr.entity.group.userData && tr.entity.group.userData.carDoors;
            setTextCached(activityDoorBtn, 'doorText', cd && cd.manualOpen ? 'Close Doors' : 'Open Doors');
            const passCount = Array.isArray(tr.passengers) ? tr.passengers.length : 0;
            const autoActive = Boolean(tr.chauffeur && tr.chauffeurRoute && tr.chauffeurRoute.active);
            const carStatus = autoActive
              ? ('Chauffeur Lucien → ' + (tr.chauffeurRoute.destTitle || 'Destination'))
              : (tr.chauffeur ? 'Chauffeur Parked' : 'Driving ' + (tr.entity.title || 'Car')) +
                (passCount > 3 ? (' · Convoy (' + passCount + ' guests)') : (passCount ? (' · ' + passCount + ' w/ you') : ''));
            setTextCached(activityText, 'actText', carStatus);
            setTextCached(activityExtraBtn, 'extraText', 'Convoy (' + passCount + ')');
            setTextCached(activityStopBtn, 'stopText', 'Exit Car');
            setHtmlCached(interactBtn, 'interactHtml', '<span>Park & Exit Car</span><span>Tap / E</span>');
          } else if (tr.kind === 'boat') {
            setDoorBtnDisplay('inline-block');
            setExtraBtnDisplay('inline-block');
            const capActive = Boolean(tr.captainRoute && tr.captainRoute.active);
            const isYachtTr = Boolean(tr.entity && tr.entity.isYacht);
            const boatPassCount = Array.isArray(tr.passengers) ? tr.passengers.length : 0;
            setTextCached(activityDoorBtn, 'doorText', capActive ? 'Take Helm' : (isYachtTr ? 'Walk Deck' : (tr.reverseGear ? 'Gear: Reverse' : 'Gear: Forward')));
            setTextCached(activityExtraBtn, 'extraText', isYachtTr ? ('Ship & Guests (' + boatPassCount + ')') : ('Guests (' + boatPassCount + ')'));
            const boatVerb = capActive
              ? ('Captain Henri → ' + (tr.captainRoute.destTitle || 'Bay'))
              : (isYachtTr ? 'Piloting ' : 'Rowing ') + (tr.entity.title || 'Boat') + (tr.reverseGear ? ' [REV]' : '');
            setTextCached(activityText, 'actText', boatVerb + (boatPassCount ? (' · ' + boatPassCount + ' aboard') : ''));
            setTextCached(activityStopBtn, 'stopText', 'Dock & Disembark');
            setHtmlCached(interactBtn, 'interactHtml', '<span>Dock &amp; Disembark</span><span>Tap / E</span>');
          } else if (tr.kind === 'jet') {
            setDoorBtnDisplay('inline-block');
            setExtraBtnDisplay('inline-block');
            const jetAuto = Boolean(tr.captainRoute && tr.captainRoute.active);
            setJetFlightBtnsDisplay(jetAuto ? 'none' : 'inline-block', !jetAuto && tr.airborne ? 'inline-block' : 'none');
            setTextCached(activityClimbBtn, 'climbText', tr.verticalHold > 0 ? 'Level Off' : (tr.airborne ? 'Climb Higher' : 'Take Off / Climb'));
            setTextCached(activityDescendBtn, 'descendText', tr.verticalHold < 0 ? 'Hold Altitude' : 'Descend');
            const jetPassCount = Array.isArray(tr.passengers) ? tr.passengers.length : 0;
            const altMeters = Math.max(0, Math.round(tr.entity && tr.entity.group ? tr.entity.group.position.y : 0));
            setTextCached(activityDoorBtn, 'doorText', jetAuto ? 'Take Controls' : 'Captain Flight');
            setTextCached(activityExtraBtn, 'extraText', 'VIP Guests (' + jetPassCount + ')');
            const jetVerb = jetAuto
              ? ('Captain Vance → ' + (tr.captainRoute.destTitle || 'Kingdom Tour'))
              : (tr.airborne ? ('Flying Private Jet · Alt ' + altMeters + 'm') : 'Driving / Taxiing Jet (Space/Climb flies)');
            setTextCached(activityText, 'actText', jetVerb + (jetPassCount ? (' · ' + jetPassCount + ' VIPs') : ''));
            setTextCached(activityStopBtn, 'stopText', 'Land & Disembark');
            setHtmlCached(interactBtn, 'interactHtml', '<span>Land &amp; Disembark Jet</span><span>Tap / E</span>');
          } else {
            setDoorBtnDisplay('none');
            setExtraBtnDisplay('inline-block');
            setTextCached(activityText, 'actText', 'Riding ' + (tr.entity.title || 'Steed'));
            setTextCached(activityExtraBtn, 'extraText', tr.boost ? 'Canter: Fast' : 'Trot Pace');
            setTextCached(activityStopBtn, 'stopText', 'Dismount');
            setHtmlCached(interactBtn, 'interactHtml', '<span>Dismount Horse</span><span>Tap / E</span>');
          }
          setBannerVisible(true);
          if (interactBtn.disabled) interactBtn.disabled = false;
          currentTarget = null;
          underwaterTintEl.classList.remove('visible');
          return;
        }

        setDoorBtnDisplay('none');
        setJetFlightBtnsDisplay('none', 'none');
        if (activeAct) {
          const isInBed = activeAct.pose === 'sleep' || activeAct.pose === 'nap';
          const canDinePartner = (activeAct.pose === 'eat' || activeAct.pose === 'eat_meal') && Boolean(activeAct.partnerAnchor || activeAct.seats);
          setExtraBtnDisplay(isInBed || canDinePartner ? 'inline-block' : 'none');
          if (isInBed) {
            setTextCached(activityExtraBtn, 'extraText', 'Meal in Bed');
          } else if (canDinePartner) {
            setTextCached(activityExtraBtn, 'extraText', 'Call to Meal');
          }
          setTextCached(activityText, 'actText', activeAct.statusText || activeAct.label);
          setTextCached(activityStopBtn, 'stopText', isInBed || activeAct.pose === 'eat_in_bed' ? 'Wake Up' : 'Stand Up');
          setBannerVisible(true);
          if (interactBtn.disabled) interactBtn.disabled = false;
          setHtmlCached(
            interactBtn,
            'interactHtml',
            '<span>' +
            (isInBed || activeAct.pose === 'eat_in_bed' ? 'Wake Up From Bed' : 'Stand Up (' + activeAct.label + ')') +
            '</span><span>Tap / E</span>'
          );
          currentTarget = null;
          underwaterTintEl.classList.toggle('visible', Boolean(playerCtrl.isUnderwater && playerCtrl.isUnderwater()));
          return;
        }

        if (swimmingNow) {
          const inOcean = pos.z >= 58.6 && !(castle.superyacht && castle.superyacht.isInYachtPool && castle.superyacht.isInYachtPool(pos));
          const curStroke = playerCtrl.getSwimStyle ? playerCtrl.getSwimStyle() : 'freestyle';
          const strokeLabel = getSwimStrokeLabel(curStroke);
          const sm = playerCtrl.getSwimMode ? playerCtrl.getSwimMode() : 'swim';
          setDoorBtnDisplay('inline-block');
          setTextCached(activityDoorBtn, 'doorText', strokeLabel);
          setExtraBtnDisplay('inline-block');
          setTextCached(activityExtraBtn, 'extraText', sm === 'dive' ? 'Mode: Dive' : sm === 'snorkel' ? 'Mode: Snorkel' : 'Mode: Swim');
          const modeNote = sm === 'dive'
            ? ' — Diving'
            : sm === 'snorkel'
              ? ' — Snorkeling'
              : ' — ' + strokeLabel;
          underwaterTintEl.classList.toggle('visible', Boolean(playerCtrl.isUnderwater && playerCtrl.isUnderwater()));
          setTextCached(activityText, 'actText', (inOcean ? 'Swimming in Riviera Ocean' : 'Swimming in Pool') + modeNote + ' — stick/WASD!');
          setTextCached(activityStopBtn, 'stopText', 'Exit Water');
          setBannerVisible(true);
          if (interactBtn.disabled) interactBtn.disabled = false;
          const nearBoat = inOcean && interactMgr ? findNearestBoardableBoat(pos) : null;
          const nearBoatTarget = nearBoat ? interactMgr.getById(nearBoat.id) : null;
          if (nearBoatTarget) {
            currentTarget = nearBoatTarget;
            setHtmlCached(interactBtn, 'interactHtml', '<span>Board ' + nearBoat.title + '</span><span>Tap / E</span>');
          } else {
            currentTarget = null;
            setHtmlCached(interactBtn, 'interactHtml', '<span>' + (inOcean ? 'Return to Shore/Dock' : 'Climb Out of Pool') + '</span><span>Tap / E</span>');
          }
          return;
        }

        const onYachtDeckNow = Boolean(castle.superyacht && castle.superyacht.isOnDryYacht && castle.superyacht.isOnDryYacht(pos));
        underwaterTintEl.classList.remove('visible');
        if (onYachtDeckNow) {
          setDoorBtnDisplay('inline-block');
          setExtraBtnDisplay('inline-block');
          setTextCached(activityDoorBtn, 'doorText', 'Take Helm');
          setTextCached(activityExtraBtn, 'extraText', 'Ship Controls');
          setTextCached(activityStopBtn, 'stopText', 'Captain Henri');
          setTextCached(activityText, 'actText', 'Aboard 39m Royal Superyacht — Take Helm, Captain Sail or Suites');
          setBannerVisible(true);
        } else if (g.carriedFood) {
          setDoorBtnDisplay('inline-block');
          setExtraBtnDisplay('none');
          setTextCached(activityDoorBtn, 'doorText', 'Sit & Eat at Table');
          setTextCached(activityStopBtn, 'stopText', 'Drop Tray');
          setTextCached(activityText, 'actText', 'Carrying: ' + (g.carriedFood.name || 'Cafeteria Meal') + ' — walk to any table or tap Sit & Eat!');
          setBannerVisible(true);
        } else if (g.carriedItem) {
          setDoorBtnDisplay('none');
          setExtraBtnDisplay('none');
          setTextCached(activityStopBtn, 'stopText', 'Drop Item');
          setTextCached(activityText, 'actText', 'Carrying: ' + (g.carriedItem.label || 'Hospital Supply') + ' — visible in your hand!');
          setBannerVisible(true);
        } else {
          setExtraBtnDisplay('none');
          setBannerVisible(false);
        }

        const nearest = interactMgr ? interactMgr.getNearest(pos) : null;
        currentTarget = nearest;
        if (interactBtn.disabled) interactBtn.disabled = false;
        if (nearest) {
          setHtmlCached(interactBtn, 'interactHtml', '<span>' + nearest.title + '</span><span>Use / E</span>');
        } else if (onYachtDeckNow) {
          setHtmlCached(interactBtn, 'interactHtml', '<span>Ship Helm &amp; Captain Controls</span><span>Controls</span>');
        } else {
          setHtmlCached(interactBtn, 'interactHtml', '<span>Tap Bed, Car, Horse, Pool or Palace Actions</span><span>Actions</span>');
        }
      }

      syncHud(playerCtrl.actor.root.position);
      if (castle.hospital && typeof castle.hospital.setPlayerRefs === 'function') {
        castle.hospital.setPlayerRefs(playerCtrl, camCtrl, syncHud);
      }

      const _daySky = new THREE.Color(0xcce4f8);
      const _sunsetSky = new THREE.Color(0xf2cfb8);
      const _nightSky = new THREE.Color(0x1f2840);
      const _curSky = new THREE.Color();

      let lastTimeMs = performance.now();
      let hudTickAccum = 0;
      let mealEatElapsed = 0;
      let frameHandle = 0;
      let active = true;
      let hasMounted = false;

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      function afterDraw(cb) {
        const gl = renderer.getContext();
        const sync = gl && gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
        if (!sync || !gl.getSyncParameter) {
          frameHandle = window.setTimeout(cb, 22);
          return;
        }
        gl.flush();
        function poll() {
          if (!active) {
            gl.deleteSync(sync);
            return;
          }
          const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameHandle = window.setTimeout(poll, 4);
          } else {
            gl.deleteSync(sync);
            frameHandle = window.setTimeout(cb, 22);
          }
        }
        frameHandle = window.setTimeout(poll, 4);
      }

      function onResize() {
        const w = Math.max(1, window.innerWidth || shell.clientWidth || 390);
        const h = Math.max(1, window.innerHeight || shell.clientHeight || 844);
        const asp = w / h;
        camera.aspect = asp;
        camera.fov = asp < 0.8 ? 58 : 54;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, qualityCap));
      }
      window.addEventListener('resize', onResize);

      function cleanup() {
        if (!active && !envRT) return;
        active = false;
        cancelAnimationFrame(frameHandle);
        clearTimeout(frameHandle);
        clearTimeout(activeCheckupTimer);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('keydown', onWorldKeyDown);
        renderer.domElement.removeEventListener('pointerdown', onCanvasPointerDown);
        renderer.domElement.removeEventListener('pointerup', onCanvasPointerUp);
        if (interactMgr) interactMgr.stopActivity(true);
        if (eventMgr) eventMgr.clearVenueProps();
        camCtrl.dispose();
        playerCtrl.dispose();
        castle.dispose();
        if (convoyKit && typeof convoyKit.dispose === 'function') convoyKit.dispose();
        actors.forEach(function (a) {
          a.mesh.dispose();
        });
        if (chatBubbleTex && chatBubbleTex.dispose) {
          chatBubbleTex.dispose();
          chatBubbleTex = null;
        }
        if (sleepZTex && sleepZTex.dispose) {
          sleepZTex.dispose();
          sleepZTex = null;
        }
        scene.traverse(function (obj) {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) {
              obj.material.forEach(function (m) {
                m.dispose();
              });
            } else {
              obj.material.dispose();
            }
          }
        });
        if (envRT) {
          envRT.dispose();
          envRT = null;
        }
        if (P && typeof P.clearSharedCaches === 'function') {
          P.clearSharedCaches();
        }
        renderer.dispose();
      }

      window.addEventListener('crowngame:screenchange', function onLeave(ev) {
        if (ev.detail && ev.detail.screen !== 'game') {
          window.removeEventListener('crowngame:screenchange', onLeave);
          cleanup();
        }
      });

      const _swimPassiveAct = { rates: { fun: 12, hygiene: 10, energy: 2 } };
      const _topDay = new THREE.Color(0x74b2eb);
      const _topSunset = new THREE.Color(0x4b4776);
      const _topNight = new THREE.Color(0x0b1224);

      let lastCutX = Infinity;
      let lastCutY = Infinity;
      let lastCutZ = Infinity;
      let lastCutMode = '';
      let lastCutYaw = Infinity;
      let lastCutPitch = Infinity;
      let lastCutDist = Infinity;
      let lastSunX = Infinity;
      let lastSunZ = Infinity;

      function getPalaceFloorFromY(yVal) {
        if (yVal >= 28.2) return 7;
        if (yVal >= 23.2) return 6;
        if (yVal >= 18.2) return 5;
        if (yVal >= 13.2) return 4;
        if (yVal >= 8.2) return 3;
        if (yVal >= 3.2) return 2;
        return 1;
      }

      const _stormSky = new THREE.Color(0x6b92bd);
      const _topStorm = new THREE.Color(0x304c75);
      const _envInfo = {
        sunDir: new THREE.Vector3(0.45, 0.72, 0.52).normalize(),
        skyColor: new THREE.Color(0x88c7f8),
        fogColor: new THREE.Color(0xcce4f8),
        fogDensity: 0.0014,
        moonMix: 0.0,
        sunsetMix: 0.0,
      };
      let npcFrameCount = 0;

      // Zero-GC Pooled 3D Speech Bubbles for autonomous NPC-to-NPC sidewalk & venue conversations
      const chatBubblePool = [];
      let chatBubbleTex = null;
      let chatScanAccum = 0;
      (function initChatBubblePool() {
        const cv = document.createElement('canvas');
        cv.width = 128;
        cv.height = 96;
        const g2 = cv.getContext('2d');
        if (g2) {
          g2.clearRect(0, 0, 128, 96);
          g2.fillStyle = '#fffdf8';
          g2.strokeStyle = '#c4963e';
          g2.lineWidth = 6;
          g2.beginPath();
          g2.moveTo(26, 12);
          g2.lineTo(102, 12);
          g2.quadraticCurveTo(118, 12, 118, 28);
          g2.lineTo(118, 58);
          g2.quadraticCurveTo(118, 74, 102, 74);
          g2.lineTo(54, 74);
          g2.lineTo(36, 90);
          g2.lineTo(42, 74);
          g2.lineTo(26, 74);
          g2.quadraticCurveTo(10, 74, 10, 58);
          g2.lineTo(10, 28);
          g2.quadraticCurveTo(10, 12, 26, 12);
          g2.closePath();
          g2.fill();
          g2.stroke();
          g2.fillStyle = '#5c3144';
          g2.beginPath(); g2.arc(44, 43, 6, 0, Math.PI * 2); g2.fill();
          g2.beginPath(); g2.arc(64, 43, 6, 0, Math.PI * 2); g2.fill();
          g2.beginPath(); g2.arc(84, 43, 6, 0, Math.PI * 2); g2.fill();
        }
        chatBubbleTex = new THREE.CanvasTexture(cv);
        chatBubbleTex.colorSpace = THREE.SRGBColorSpace;
        const mat = new THREE.SpriteMaterial({ map: chatBubbleTex, transparent: true, depthWrite: false });
        for (let bi = 0; bi < 6; bi++) {
          const sp = new THREE.Sprite(mat);
          sp.scale.set(0.56, 0.42, 1);
          sp.visible = false;
          scene.add(sp);
          chatBubblePool.push({ sprite: sp, owner: null });
        }
      })();

      // Zero-GC Pooled 3D "Zzz" Floating Sleep Bubbles for sleeping actors & princess
      const sleepZPool = [];
      let sleepZTex = null;
      (function initSleepZPool() {
        const cv = document.createElement('canvas');
        cv.width = 128;
        cv.height = 96;
        const g2 = cv.getContext('2d');
        if (g2) {
          g2.clearRect(0, 0, 128, 96);
          g2.font = 'bold 42px Georgia, serif';
          g2.textAlign = 'center';
          g2.fillStyle = '#a5d8ff';
          g2.strokeStyle = '#1f365c';
          g2.lineWidth = 4;
          g2.strokeText('Z', 36, 70);
          g2.fillText('Z', 36, 70);
          g2.font = 'bold 34px Georgia, serif';
          g2.strokeText('z', 68, 48);
          g2.fillText('z', 68, 48);
          g2.font = 'bold 26px Georgia, serif';
          g2.strokeText('z', 94, 30);
          g2.fillText('z', 94, 30);
        }
        sleepZTex = new THREE.CanvasTexture(cv);
        sleepZTex.colorSpace = THREE.SRGBColorSpace;
        const sMat = new THREE.SpriteMaterial({ map: sleepZTex, transparent: true, depthWrite: false });
        for (let zi = 0; zi < 5; zi++) {
          const zSp = new THREE.Sprite(sMat);
          zSp.scale.set(0.62, 0.46, 1);
          zSp.visible = false;
          scene.add(zSp);
          sleepZPool.push({ sprite: zSp });
        }
      })();

      const _npcColOpts = { prevX: 0, prevZ: 0, wallsOnly: false };
      const _npcCarPoseOpts = { steer: 0, rigOffsetY: -0.54 };
      const _npcWpPoseOpts = { rigOffsetY: 0 };
      const _npcStPoseOpts = { rigOffsetY: 0 };

      function tick() {
        if (!active) return;

        if (document.body.contains(shell)) {
          if (!hasMounted) {
            hasMounted = true;
            onResize();
          }
        } else if (hasMounted) {
          cleanup();
          return;
        } else {
          frameHandle = requestAnimationFrame(tick);
          return;
        }

        const nowMs = performance.now();
        const delta = Math.min((nowMs - lastTimeMs) / 1000, 0.1);
        lastTimeMs = nowMs;
        const elapsed = nowMs * 0.001;
        npcFrameCount = (npcFrameCount + 1) & 1023;

        const pInfo = playerCtrl.update(delta, camCtrl.state.yaw, elapsed);
        camCtrl.update(delta, pInfo.position, castle.groundHeightAt, false, pInfo.transport && pInfo.transport.kind);
        const px = pInfo.position.x;
        const py = pInfo.position.y;
        const pz = pInfo.position.z;

        if (
          floorMode !== lastCutMode ||
          Math.abs(px - lastCutX) > 0.25 ||
          Math.abs(pz - lastCutZ) > 0.25 ||
          Math.abs(py - lastCutY) > 0.15 ||
          Math.abs(camCtrl.state.yaw - lastCutYaw) > 0.08 ||
          Math.abs(camCtrl.state.pitch - lastCutPitch) > 0.08 ||
          Math.abs(camCtrl.state.distance - lastCutDist) > 0.45
        ) {
          castle.updateCutaway(pInfo.position, floorMode, camera.position);
          lastCutX = px;
          lastCutY = py;
          lastCutZ = pz;
          lastCutMode = floorMode;
          lastCutYaw = camCtrl.state.yaw;
          lastCutPitch = camCtrl.state.pitch;
          lastCutDist = camCtrl.state.distance;
        }

        // Day / Sunset / Night / Weather Cycle (5x slower clock for natural daytime & evening pacing)
        const prevDay = g.world.day || 1;
        g.world.hour = (g.world.hour || 10.5) + delta * 0.014 * (g.world.timeScale || 1);
        if (g.world.hour >= 24) {
          g.world.hour -= 24;
          g.world.day = prevDay + 1;
          if (window.CrownSave) window.CrownSave.grantAllowanceIfNewWeek(prevDay, g.world.day);
          if (!g.bills || typeof g.bills !== 'object') g.bills = { dailyBill: 0, debtBalance: 0, lastBillDay: prevDay };
          const dayBill = computeDailyEstateBill();
          g.bills.dailyBill = dayBill;
          g.bills.debtBalance = Math.round((g.bills.debtBalance || 0) + dayBill);
          g.bills.lastBillDay = g.world.day;
          applySeasonEffects(false);
          if (window.CrownCareer && typeof window.CrownCareer.syncUniform === 'function') {
            window.CrownCareer.syncUniform(g);
          }
          g.toast(
            formatWeekday(g.world.day) +
            ' (Day ' + g.world.day + ')! Daily Bills +₡' + dayBill +
            (g.bills.debtBalance >= 120 ? (' · Overdue: ₡' + g.bills.debtBalance + ' (Pay at Desk!)') : '')
          );
        }
        g._lastElapsedSec = elapsed;
        if (eventMgr) eventMgr.update(elapsed);
        if (activeVenueEvent) {
          if (performance.now() * 0.001 >= activeVenueEvent.expiresAt) {
            concludeGoalTrackedEvent(false);
          } else if (npcFrameCount % 30 === 0) {
            updateEventHud();
          }
        }

        const hr = g.world.hour;
        const curSeason = getCurrentSeason();
        const wState = (castle.ocean && castle.ocean.weatherState) || { mode: 'clear', stormDark: 0, sunsetMix: 0 };
        if (Math.abs(hr - lastSkyHr) > 0.003 || hr < lastSkyHr) {
          lastSkyHr = hr;
          let moonMix = 0.0;
          let sunsetMix = wState.sunsetMix || 0.0;
          if (wState.mode === 'sunset') {
            _curSky.copy(_sunsetSky);
            skyUniforms.uTopColor.value.copy(_topSunset);
            skyUniforms.uNightMix.value = 0.18;
            sunLight.intensity = 1.65;
            hemiLight.intensity = 0.92;
            _envInfo.sunDir.set(0.35, 0.24, 0.90).normalize();
            sunsetMix = 1.0;
          } else if (hr >= 6 && hr < 17) {
            _curSky.copy(_daySky);
            skyUniforms.uTopColor.value.copy(_topDay);
            skyUniforms.uNightMix.value = 0.0;
            sunLight.intensity = 2.08;
            hemiLight.intensity = 1.08;
            _envInfo.sunDir.set(0.45, 0.72, 0.52).normalize();
          } else if (hr >= 17 && hr < 20) {
            const t = (hr - 17) / 3;
            sunsetMix = Math.max(sunsetMix, Math.sin(t * Math.PI));
            _curSky.copy(_daySky).lerp(_sunsetSky, sunsetMix);
            skyUniforms.uTopColor.value.copy(_topDay).lerp(_topSunset, t);
            skyUniforms.uNightMix.value = t * 0.35;
            sunLight.intensity = 2.08 - t * 0.92;
            hemiLight.intensity = 0.98 - t * 0.32;
            _envInfo.sunDir.set(0.35, Math.max(0.18, 0.65 - t * 0.45), 0.75).normalize();
          } else {
            moonMix = 1.0;
            _curSky.copy(_nightSky);
            skyUniforms.uTopColor.value.copy(_topNight);
            skyUniforms.uNightMix.value = 1.0;
            sunLight.intensity = 0.72;
            hemiLight.intensity = 0.52;
            _envInfo.sunDir.set(-0.3, 0.55, 0.78).normalize();
          }
          if (wState.stormDark > 0.05) {
            _curSky.lerp(_stormSky, wState.stormDark * 0.68);
            skyUniforms.uTopColor.value.lerp(_topStorm, wState.stormDark * 0.65);
            sunLight.intensity *= (1.0 - wState.stormDark * 0.45);
          }
          if (curSeason === 'autumn') {
            _curSky.offsetHSL(-0.02, 0.04, -0.02);
          } else if (curSeason === 'winter') {
            _curSky.offsetHSL(0.01, -0.14, 0.03);
          } else if (curSeason === 'summer') {
            sunLight.intensity *= 1.05;
          }
          skyUniforms.uHorizonColor.value.copy(_curSky);
          scene.background.copy(_curSky);
          scene.fog.color.copy(_curSky);
          scene.fog.density = 0.0014 + (wState.stormDark || 0) * 0.0012 + (curSeason === 'winter' ? 0.0002 : 0);
          _envInfo.skyColor.copy(skyUniforms.uTopColor.value);
          _envInfo.fogColor.copy(_curSky);
          _envInfo.fogDensity = scene.fog.density;
          _envInfo.moonMix = moonMix;
          _envInfo.sunsetMix = sunsetMix;
        }

        castle.update(elapsed, pInfo.transport, pInfo.position, _envInfo, floorMode);

        // Keep SkyDome & Player-Tracking Sun Shadows synced cleanly (texel-snapped to prevent shadow shimmer)
        const sunStepThresh = pInfo.transport ? 1.35 : 0.85;
        if (Math.abs(px - lastSunX) > sunStepThresh || Math.abs(pz - lastSunZ) > sunStepThresh) {
          skyDome.position.set(px, 0, pz);
          const texelWorld = (d * 2) / sunShadowRes;
          const snapX = Math.round(px / texelWorld) * texelWorld;
          const snapZ = Math.round(pz / texelWorld) * texelWorld;
          sunLight.target.position.set(snapX, 0, snapZ);
          sunLight.position.set(snapX + 36, 52, snapZ + 32);
          sunLight.target.updateMatrixWorld();
          lastSunX = px;
          lastSunZ = pz;
        }

        // Soft Alpha CC Portrait Beauty-Fill Light (non-shadow-casting, zero-alloc wrap light toward camera)
        const fDx = camera.position.x - px;
        const fDz = camera.position.z - pz;
        const fDist = Math.hypot(fDx, fDz) || 1;
        const fNx = fDx / fDist;
        const fNz = fDz / fDist;
        portraitFillLight.position.set(
          px + fNx * 1.15 - fNz * 0.42,
          py + 1.64,
          pz + fNz * 1.15 + fNx * 0.42
        );
        const portraitCloseBoost = camCtrl.state.distance < 4.2 ? 1.12 : 0.92;
        const portraitNightFade = 1.0 - (_envInfo.moonMix || 0) * 0.42;
        portraitFillLight.intensity = 0.32 * portraitCloseBoost * portraitNightFade;

        if (window.CrownNeeds) {
          const curNeedAct =
            interactMgr && interactMgr.getActiveActivity()
              ? interactMgr.getActiveActivity()
              : pInfo.inWater
                ? _swimPassiveAct
                : null;
          window.CrownNeeds.tick(delta, curNeedAct, g);
        }

        // Periodic NPC-to-Princess Hangout Invitation Scheduler
        const nowSecWorld = performance.now() * 0.001;
        if (pendingNpcInvite && nowSecWorld > pendingNpcInvite.expiresAt) {
          hideNpcInvite();
          nextNpcInviteCheckAt = nowSecWorld + 55;
        } else if (
          !pendingNpcInvite &&
          nowSecWorld >= nextNpcInviteCheckAt &&
          !pInfo.transport &&
          !activeConversation &&
          !actionOverlay.classList.contains('open')
        ) {
          nextNpcInviteCheckAt = nowSecWorld + 62;
          triggerNpcInvite();
        }

        // Sims-4 Princess Free Will Autonomy Engine + Seated Human Eating Completion
        const idleSec = typeof playerCtrl.getIdleDurationSec === 'function' ? playerCtrl.getIdleDurationSec() : 0;
        const curAutoAct = interactMgr ? interactMgr.getActiveActivity() : null;
        if (curAutoAct && curAutoAct.isMealConsumption && curAutoAct.pose === 'eat_meal') {
          mealEatElapsed += delta;
          if (mealEatElapsed >= (curAutoAct.mealDuration || 10)) {
            mealEatElapsed = 0;
            const eaten = g.carriedFood;
            const dishTitle = (eaten && eaten.name) || 'Cafeteria Meal';
            if (window.CrownNeeds && eaten) {
              window.CrownNeeds.applyBoost({
                hunger: Number(eaten.nutrition || 48),
                fun: Number(eaten.fun || 14),
                composure: 8,
              });
            }
            g.carriedFood = null;
            if (typeof playerCtrl.setCarryingFood === 'function') playerCtrl.setCarryingFood(null);
            if (interactMgr) interactMgr.stopActivity(false);
            g.toast('Finished eating ' + dishTitle + '! Feeling nourished.');
            if (window.CrownSave) window.CrownSave.save(true);
          }
        } else {
          mealEatElapsed = 0;
        }
        if (idleSec < 0.35 || pInfo.transport || activeConversation || actionOverlay.classList.contains('open')) {
          cancelAutonomy();
        } else if (autonomyState.enabled) {
          if (autonomyState.phase === 'acting') {
            autonomyState.timer -= delta;
            if (!curAutoAct && autonomyState.targetNpc && window.CrownAnim) {
              window.CrownAnim.applyPose(playerCtrl.actor, 'converse', delta, elapsed);
              playerCtrl.actor.root.rotation.y = Math.atan2(
                autonomyState.targetNpc.mesh.root.position.x - px,
                autonomyState.targetNpc.mesh.root.position.z - pz
              );
            }
            if (autonomyState.timer <= 0) {
              if (curAutoAct && interactMgr) interactMgr.stopActivity(false);
              cancelAutonomy();
              autonomyState.cooldownUntil = nowSecWorld + 5.5;
            }
          } else if (autonomyState.phase === 'walking') {
            autonomyState.timer -= delta;
            const dGoal = Math.hypot(autonomyState.targetX - px, autonomyState.targetZ - pz);
            if (dGoal <= 2.15) {
              if (typeof playerCtrl.setAutonomySteer === 'function') playerCtrl.setAutonomySteer(0, 0, false);
              if (autonomyState.targetAct && interactMgr) {
                interactMgr.runAction(autonomyState.targetAct);
                autonomyState.phase = 'acting';
                autonomyState.timer = 11.5;
              } else if (autonomyState.targetNpc) {
                autonomyState.phase = 'acting';
                autonomyState.timer = 7.5;
              } else {
                cancelAutonomy();
              }
            } else if (autonomyState.timer <= 0) {
              cancelAutonomy();
              autonomyState.cooldownUntil = nowSecWorld + 4.0;
            } else if (typeof playerCtrl.setAutonomySteer === 'function') {
              playerCtrl.setAutonomySteer(autonomyState.targetX, autonomyState.targetZ, true);
            }
          } else if (
            idleSec >= 6.5 &&
            nowSecWorld >= autonomyState.cooldownUntil &&
            !curAutoAct &&
            !pInfo.inWater
          ) {
            const goal = pickAutonomyGoal(pInfo.position);
            if (goal) {
              autonomyState.phase = 'walking';
              autonomyState.targetX = goal.x;
              autonomyState.targetZ = goal.z;
              autonomyState.targetAct = goal.action || null;
              autonomyState.targetNpc = goal.npc || null;
              autonomyState.label = goal.spot ? goal.spot.title : (goal.npc ? 'Chatting with ' + goal.npc.name : 'Strolling');
              autonomyState.timer = 14.0;
              if (typeof playerCtrl.setAutonomySteer === 'function') {
                playerCtrl.setAutonomySteer(goal.x, goal.z, true);
              }
            } else {
              autonomyState.cooldownUntil = nowSecWorld + 6.0;
            }
          }
        }

        const insidePalaceNow = castle.isInsidePalace(pInfo.position);
        let visiblePalaceMaxFloor = 7;
        if (floorMode !== 'exterior' && !(floorMode === 'auto' && !insidePalaceNow)) {
          visiblePalaceMaxFloor =
            floorMode !== 'auto' && /^[1-7]f$/.test(floorMode)
              ? parseInt(floorMode.charAt(0), 10)
              : getPalaceFloorFromY(py);
        }
        const updateSkinFn = typeof playerCtrl.updateLivingSkin === 'function' ? playerCtrl.updateLivingSkin : null;

        // Autonomous Hospital ER Emergency Cycle (~78s cadence)
        if (emergencyActiveTimer > 0) {
          emergencyActiveTimer -= delta;
        } else {
          emergencyCooldown -= delta;
          if (emergencyCooldown <= 0) {
            emergencyCooldown = 78;
            if (Math.hypot(px - 79.6, pz - -21.0) < 62) {
              triggerEmergencyEvent(false);
            }
          }
        }

        // Release all seated dining companions cleanly if Princess stood up via WASD
        const curPlayerAct = interactMgr && typeof interactMgr.getActiveActivity === 'function' ? interactMgr.getActiveActivity() : null;
        if (activeDiningGroup.length && (!curPlayerAct || (curPlayerAct.pose !== 'eat' && curPlayerAct.pose !== 'eat_meal'))) {
          releaseDiningGroup();
        }

        // Map any actors currently seated inside the active car/convoy, yacht/boat, or jet
        const carOccupantsMap = {};
        if (pInfo.transport && pInfo.transport.kind === 'car' && pInfo.transport.entity && pInfo.transport.entity.group) {
          const trCar = pInfo.transport;
          const grpCar = trCar.entity.group;
          const cUd = grpCar.userData || {};
          const seatsMap = cUd.seats || {
            driver: { x: cUd.seatX || -0.35, y: cUd.seatY || 0.44, z: cUd.seatZ || -0.14 },
            frontPass: { x: 0.35, y: cUd.seatY || 0.44, z: cUd.seatZ || -0.14 },
            rearLeft: { x: -0.35, y: 0.42, z: -0.78 },
            rearRight: { x: 0.35, y: 0.42, z: -0.78 },
          };
          pushCarTrailSample(grpCar.position.x, grpCar.position.z, grpCar.rotation.y);
          const cCos = Math.cos(grpCar.rotation.y);
          const cSin = Math.sin(grpCar.rotation.y);
          if (trCar.chauffeur && trCar.chauffeur.id) {
            carOccupantsMap[trCar.chauffeur.id] = { grp: grpCar, seat: seatsMap.driver, pose: 'drive', steer: trCar.steer, cos: cCos, sin: cSin, yOff: -0.28 };
          }
          const needConvoy = { convoy1: false, convoy2: false, convoy3: false };
          if (Array.isArray(trCar.passengers)) {
            for (let pi = 0; pi < trCar.passengers.length; pi++) {
              const pass = trCar.passengers[pi];
              if (!pass || !pass.seatKey) continue;
              if (pass.seatKey.indexOf('convoy1_') === 0) needConvoy.convoy1 = true;
              else if (pass.seatKey.indexOf('convoy2_') === 0) needConvoy.convoy2 = true;
              else if (pass.seatKey.indexOf('convoy3_') === 0) needConvoy.convoy3 = true;
            }
          }
          const hasAnyConvoy = needConvoy.convoy1 || needConvoy.convoy2 || needConvoy.convoy3;
          const cCars = hasAnyConvoy ? ensureConvoyCars() : convoyCars;
          const convoyMats = {};
          for (let ci = 0; ci < cCars.length; ci++) {
            const cc = cCars[ci];
            if (!cc || !cc.group) continue;
            const activeEscort = Boolean(needConvoy[cc.id]);
            cc.group.visible = activeEscort;
            if (!activeEscort) continue;
            const pt = sampleCarTrailBack((ci + 1) * 6.2) || {
              x: grpCar.position.x - cSin * ((ci + 1) * 6.2),
              z: grpCar.position.z - cCos * ((ci + 1) * 6.2),
              yaw: grpCar.rotation.y,
            };
            cc.group.position.set(pt.x, 0.02, pt.z);
            cc.group.rotation.y = pt.yaw;
            const wList = cc.group.userData && cc.group.userData.wheels;
            if (Array.isArray(wList)) {
              const spinInc = (trCar.speed || 0) * delta * 2.1;
              for (let wi = 0; wi < wList.length; wi++) wList[wi].rotation.x += spinInc;
            }
            convoyMats[cc.id] = {
              grp: cc.group,
              seats: (cc.group.userData && cc.group.userData.seats) || seatsMap,
              cos: Math.cos(pt.yaw),
              sin: Math.sin(pt.yaw),
            };
          }
          if (Array.isArray(trCar.passengers)) {
            for (let pi = 0; pi < trCar.passengers.length; pi++) {
              const pass = trCar.passengers[pi];
              if (!pass || !pass.id || !pass.seatKey) continue;
              const usIdx = pass.seatKey.indexOf('_');
              if (usIdx !== -1) {
                const cId = pass.seatKey.slice(0, usIdx);
                const subKey = pass.seatKey.slice(usIdx + 1);
                const cm = convoyMats[cId];
                if (cm && cm.seats[subKey]) {
                  carOccupantsMap[pass.id] = {
                    grp: cm.grp,
                    seat: cm.seats[subKey],
                    pose: subKey === 'driver' ? 'drive' : 'drive_passenger',
                    steer: subKey === 'driver' ? trCar.steer * 0.65 : 0,
                    cos: cm.cos,
                    sin: cm.sin,
                    yOff: -0.28,
                  };
                }
              } else if (seatsMap[pass.seatKey]) {
                carOccupantsMap[pass.id] = { grp: grpCar, seat: seatsMap[pass.seatKey], pose: 'drive_passenger', steer: trCar.steer, cos: cCos, sin: cSin, yOff: -0.28 };
              }
            }
          }
        } else {
          for (let ci = 0; ci < convoyCars.length; ci++) {
            if (convoyCars[ci] && convoyCars[ci].group && convoyCars[ci].group.visible) convoyCars[ci].group.visible = false;
          }
        }
        if (pInfo.transport && pInfo.transport.kind === 'boat' && pInfo.transport.entity && pInfo.transport.entity.group) {
          const trBoat = pInfo.transport;
          const grpBoat = trBoat.entity.group;
          const bUd = grpBoat.userData || {};
          const bSeats = bUd.seats || {
            captain: { x: 0, y: 2.25, z: -0.2 },
            sunbedL: { x: -0.78, y: 1.56, z: 3.1 },
            sunbedR: { x: 0.78, y: 1.56, z: 3.1 },
            loungeL: { x: -0.95, y: 1.48, z: -3.2 },
            loungeR: { x: 0.95, y: 1.48, z: -3.2 },
            stern: { x: 0, y: 0.46, z: -0.82 },
          };
          const bCos = Math.cos(grpBoat.rotation.y);
          const bSin = Math.sin(grpBoat.rotation.y);
          if (trBoat.captain && trBoat.captain.id) {
            const capSeat = bSeats.captain || bSeats.helm;
            if (capSeat) {
              carOccupantsMap[trBoat.captain.id] = { grp: grpBoat, seat: capSeat, pose: 'drive', steer: trBoat.steer, cos: bCos, sin: bSin, yOff: -0.16 };
            }
          }
          if (Array.isArray(trBoat.passengers)) {
            for (let pi = 0; pi < trBoat.passengers.length; pi++) {
              const pass = trBoat.passengers[pi];
              const pSeat = pass && (bSeats[pass.seatKey] || bSeats.stern || bSeats.loungeL);
              if (pass && pass.id && pSeat) {
                carOccupantsMap[pass.id] = { grp: grpBoat, seat: pSeat, pose: 'sofa', steer: 0, cos: bCos, sin: bSin, yOff: -0.16 };
              }
            }
          }
        } else if (pInfo.transport && pInfo.transport.kind === 'jet' && pInfo.transport.entity && pInfo.transport.entity.group) {
          const trJet = pInfo.transport;
          const grpJet = trJet.entity.group;
          const jUd = grpJet.userData || {};
          const jSeats = jUd.seats || {
            cockpit: { x: -0.44, y: 1.06, z: 5.95, yawOffset: 0 },
            copilot: { x: 0.44, y: 1.06, z: 5.95, yawOffset: 0 },
            purser: { x: -0.22, y: 1.02, z: 4.45, yawOffset: Math.PI },
            stewardess: { x: 0.20, y: 1.02, z: 1.80, yawOffset: Math.PI },
            vip1: { x: -0.82, y: 1.14, z: 3.12, yawOffset: Math.PI },
            vip2: { x: 0.82, y: 1.14, z: 3.12, yawOffset: Math.PI },
          };
          const jCos = Math.cos(grpJet.rotation.y);
          const jSin = Math.sin(grpJet.rotation.y);
          if (trJet.captain && trJet.captain.id && jSeats.cockpit) {
            carOccupantsMap[trJet.captain.id] = { grp: grpJet, seat: jSeats.cockpit, pose: 'drive', steer: trJet.steer || 0, cos: jCos, sin: jSin, yOff: -0.18, yawOffset: jSeats.cockpit.yawOffset || 0 };
          }
          if (jSeats.copilot) {
            carOccupantsMap['jet-copilot-damien'] = { grp: grpJet, seat: jSeats.copilot, pose: 'drive', steer: (trJet.steer || 0) * 0.6, cos: jCos, sin: jSin, yOff: -0.18, yawOffset: jSeats.copilot.yawOffset || 0 };
          }
          if (jSeats.purser) {
            carOccupantsMap['jet-purser-camille'] = { grp: grpJet, seat: jSeats.purser, pose: 'serve', steer: 0, cos: jCos, sin: jSin, yOff: -0.02, rigOffsetY: 0, yawOffset: jSeats.purser.yawOffset || 0 };
          }
          if (jSeats.stewardess) {
            carOccupantsMap['jet-stewardess-amelie'] = { grp: grpJet, seat: jSeats.stewardess, pose: 'serve', steer: 0, cos: jCos, sin: jSin, yOff: -0.02, rigOffsetY: 0, yawOffset: jSeats.stewardess.yawOffset || 0 };
          }
          if (Array.isArray(trJet.passengers)) {
            for (let pi = 0; pi < trJet.passengers.length; pi++) {
              const pass = trJet.passengers[pi];
              const pSeat = pass && (jSeats[pass.seatKey] || jSeats.vip2);
              if (pass && pass.id && pSeat) {
                carOccupantsMap[pass.id] = { grp: grpJet, seat: pSeat, pose: 'sofa', steer: 0, cos: jCos, sin: jSin, yOff: -0.18, yawOffset: pSeat.yawOffset || 0 };
              }
            }
          }
        }

        // Throttled Autonomous NPC-to-NPC Proximity Chat Pairing (zero allocations in tick)
        chatScanAccum += delta;
        if (chatScanAccum >= 0.42) {
          chatScanAccum = 0;
          for (let ai = 0; ai < actors.length; ai++) {
            const a1 = actors[ai];
            if (!a1.mesh || !a1.mesh.root.visible || a1.isTalking || (a1.summon && a1.summon.active)) continue;
            if (a1.stationaryPose || a1.ageGroup === 'toddler' || a1.chatPartner || (a1.chatCooldown || 0) > 0) continue;
            if ((a1.curSpeed || 0) < 0.25) continue;
            const p1 = a1.mesh.root.position;
            const dP1 = (p1.x - px) * (p1.x - px) + (p1.z - pz) * (p1.z - pz);
            if (dP1 > 2025) continue;
            for (let aj = ai + 1; aj < actors.length; aj++) {
              const a2 = actors[aj];
              if (!a2.mesh || !a2.mesh.root.visible || a2.isTalking || (a2.summon && a2.summon.active)) continue;
              if (a2.stationaryPose || a2.ageGroup === 'toddler' || a2.chatPartner || (a2.chatCooldown || 0) > 0) continue;
              if ((a2.curSpeed || 0) < 0.25) continue;
              const p2 = a2.mesh.root.position;
              if (Math.abs(p1.y - p2.y) > 0.7) continue;
              const dx12 = p1.x - p2.x;
              const dz12 = p1.z - p2.z;
              const dSq12 = dx12 * dx12 + dz12 * dz12;
              if (dSq12 >= 0.65 && dSq12 <= 5.6) {
                const dur = 4.5 + ((ai + aj) % 3) * 0.9;
                a1.chatPartner = a2;
                a2.chatPartner = a1;
                a1.chatTimer = dur;
                a2.chatTimer = dur;
                break;
              }
            }
          }
        }
        for (let bi = 0; bi < chatBubblePool.length; bi++) {
          chatBubblePool[bi].sprite.visible = false;
          chatBubblePool[bi].owner = null;
        }
        for (let zi = 0; zi < sleepZPool.length; zi++) {
          sleepZPool[zi].sprite.visible = false;
        }
        let bubbleIdx = 0;
        let sleepZIdx = 0;

        if (curPlayerAct && (curPlayerAct.pose === 'sleep' || curPlayerAct.pose === 'nap') && sleepZIdx < sleepZPool.length) {
          const pzSp = sleepZPool[sleepZIdx++].sprite;
          const bobZ = (elapsed * 0.45) % 1;
          pzSp.position.set(px, py + 0.85 + bobZ * 0.42, pz);
          pzSp.visible = true;
        }

        const monarchOnThrone = Boolean(
          curPlayerAct &&
          curPlayerAct.pose === 'sit' &&
          (curPlayerAct.id || '').indexOf('throne') !== -1 &&
          g.princess &&
          Array.isArray(g.princess.traits) &&
          g.princess.traits.indexOf('monarch') !== -1
        );

        // Natural Waypoint Pedestrian Walking + Arrival Pauses + Summoned Staff/Friends + Vehicle/Vessel Occupants + Work/Home Poses
        let followSlotCounter = 0;
        for (let actIdx = 0; actIdx < actors.length; actIdx++) {
          const act = actors[actIdx];
          const rootObj = act.mesh.root;
          const posNow = rootObj.position;
          const carSeatInfo = carOccupantsMap[act.id];

          if (carSeatInfo) {
            rootObj.visible = true;
            const sg = carSeatInfo.grp;
            const st = carSeatInfo.seat;
            const yOff = typeof carSeatInfo.yOff === 'number' ? carSeatInfo.yOff : -0.28;
            posNow.set(
              sg.position.x + st.x * carSeatInfo.cos + st.z * carSeatInfo.sin,
              sg.position.y + st.y + yOff,
              sg.position.z - st.x * carSeatInfo.sin + st.z * carSeatInfo.cos
            );
            rootObj.rotation.y = sg.rotation.y + (carSeatInfo.yawOffset || 0);
            if (window.CrownAnim) {
              const aBaseLeg = act.mesh.baseLeg || 0.94;
              _npcCarPoseOpts.steer = carSeatInfo.steer || 0;
              _npcCarPoseOpts.rigOffsetY = typeof carSeatInfo.rigOffsetY === 'number' ? carSeatInfo.rigOffsetY : -aBaseLeg * 0.58;
              window.CrownAnim.applyPose(act.mesh, carSeatInfo.pose, delta, elapsed + act.phase, _npcCarPoseOpts);
              act.wasInPose = true;
            }
            if (act.mesh.contactShadow) act.mesh.contactShadow.visible = carSeatInfo.pose === 'serve';
            if (updateSkinFn) updateSkinFn(act.mesh, elapsed + act.phase, null, false, 0);
            continue;
          }

          const sum = act.summon;
          const isSummoned = Boolean(sum && sum.active);

          const maxNpcCullSq = (isMobileDevice || g.settings.quality === 'low') ? 1024 : 1681;
          let npcDt = delta;
          let npcDistSq = 0;
          const isBedtimeHours = hr >= 21 || hr < 6;
          const isWeekendDay = (((Math.max(1, Math.floor(Number(g.world.day || 1))) - 1) % 7) >= 5);
          if (!act._checkedSleepWp) {
            act._checkedSleepWp = true;
            if (Array.isArray(act.waypoints)) {
              for (let wi = 0; wi < act.waypoints.length; wi++) {
                if (act.waypoints[wi] && act.waypoints[wi].workPose === 'sleep') {
                  act.sleepWp = act.waypoints[wi];
                  break;
                }
              }
            }
          }
          if (act.id === 'patient-3f-mri' && !act.isTalking) {
            act.homeZ = -66.15 - Math.sin(elapsed * 0.55) * 0.65;
          }
          if (!act.isTalking && !isSummoned) {
            const dxP = posNow.x - px;
            const dzP = posNow.z - pz;
            const distSqP = dxP * dxP + dzP * dzP;
            npcDistSq = distSqP;
            const isNightActive = Boolean(
              act.isMedicalStaff || act.hospitalFloor || act.isCompanion ||
              act.role === 'doctor' || act.role === 'er_doctor' || act.role === 'surgeon' ||
              act.role === 'nurse' || act.role === 'guard' || act.role === 'patient' ||
              act.role === 'chauffeur' || act.role === 'butler' ||
              act.id === 'conv-clerk-minho' || act.id === 'dj-vivienne' || act.id === 'patron-club-roxanne' ||
              act.id === 'hotel-barman-hugo' || act.id === 'receptionist-camille' ||
              act.id === 'airfield-atc-lucas'
            );
            const hiddenByBedtime = Boolean(isBedtimeHours && !isNightActive && !act.sleepWp && act.stationaryPose !== 'sleep' && act.stationaryPose !== 'bed_pain');
            const hiddenByWeekendSchool = Boolean(
              isWeekendDay && !act.hospitalFloor && !act.isCompanion &&
              (act.isUniversityFaculty || act.role === 'teacher' || act.id === 'teacher-beatrice' || act.id === 'headmistress-laurent' || act.id === 'kid-noah' || act.id === 'patron-school-emilie' || act.id === 'patron-primary-mila')
            );
            const actorInPalace = Math.abs(posNow.x) <= 30.8 && posNow.z <= -17.2 && posNow.z >= -38.8;
            const hiddenByCutaway = actorInPalace && getPalaceFloorFromY(typeof act.homeY === 'number' ? act.homeY : posNow.y) > visiblePalaceMaxFloor;
            const insideHotelNow = px >= 133.2 && px <= 152.4 && pz >= 3.5 && pz <= 16.1;
            const hiddenByHotelCutaway = typeof act.hotelFloor === 'number' && insideHotelNow && (
              (act.hotelFloor >= 3 && py < 7.2) || (act.hotelFloor >= 2 && py < 2.2)
            );
            const insideMallNow = px >= 95.4 && px <= 117.6 && pz >= 33.1 && pz <= 44.9;
            const hiddenByMallCutaway = typeof act.mallFloor === 'number' && insideMallNow && (
              (act.mallFloor >= 4 && py < 9.8) || (act.mallFloor >= 3 && py < 6.1) || (act.mallFloor >= 2 && py < 2.3)
            );
            const activeHospFloor = (castle.hospital && typeof castle.hospital.getActiveFloorKey === 'function')
              ? castle.hospital.getActiveFloorKey()
              : 'GF';
            const actorInHospitalB1 = posNow.x >= 60.5 && posNow.x <= 107.5 && posNow.z >= -92.5 && posNow.z <= -59.5;
            const hiddenByHospitalCutaway = Boolean(
              actorInHospitalB1 && act.hospitalFloor && activeHospFloor && act.hospitalFloor !== activeHospFloor
            );
            const showActor = !hiddenByBedtime && !hiddenByWeekendSchool && !hiddenByCutaway && !hiddenByHotelCutaway && !hiddenByMallCutaway && !hiddenByHospitalCutaway && distSqP <= maxNpcCullSq;
            if (rootObj.visible !== showActor) rootObj.visible = showActor;
            if (!showActor) continue;
            // Distant NPC cadence throttling so mobile & laptops stay smooth
            if (distSqP > 361) {
              if (((actIdx + npcFrameCount) & 1) === 1) continue;
              npcDt = delta * 2;
              if (distSqP > 841) {
                if (((actIdx + npcFrameCount) & 3) !== 0) continue;
                npcDt = delta * 4;
              }
            }
          } else if (!rootObj.visible) {
            rootObj.visible = true;
          }
          if (!act.isTalking && !isSummoned && isBedtimeHours && act.sleepWp) {
            const swp = act.sleepWp;
            const curActBedStr = curPlayerAct && curPlayerAct.id ? curPlayerAct.id : '';
            if (!(swp.lockSpotId && curActBedStr.indexOf(swp.lockSpotId) === 0)) {
              posNow.set(swp.x, typeof swp.yOverride === 'number' ? swp.yOverride : (act.homeY || 0), swp.z);
              rootObj.rotation.y = swp.faceYaw || 0;
              if (window.CrownAnim) {
                _npcWpPoseOpts.rigOffsetY = swp.rigOffsetY;
                window.CrownAnim.applyPose(act.mesh, 'sleep', delta, elapsed + act.phase, _npcWpPoseOpts);
                act.wasInPose = true;
              }
              if (npcDistSq <= 256 && sleepZIdx < sleepZPool.length) {
                const zSpB = sleepZPool[sleepZIdx++].sprite;
                zSpB.position.set(posNow.x, posNow.y + 0.82 + ((elapsed * 0.42 + act.phase) % 1) * 0.4, posNow.z);
                zSpB.visible = true;
              }
              if (npcDistSq <= 256 && updateSkinFn) {
                updateSkinFn(act.mesh, elapsed + act.phase, null, false, 0);
              }
              continue;
            }
          }

          if (typeof act.mesh.setSwimwear === 'function') {
            const nearAnyWaterBox = act.swimwearPreferred || posNow.z > 48 || (posNow.x > 66 && posNow.x < 94 && posNow.z > 16 && posNow.z < 36) || (posNow.x >= 70 && posNow.x <= 80 && posNow.z >= -131 && posNow.z <= -121) || (posNow.y > 18 && posNow.y < 24);
            if (nearAnyWaterBox) {
              const npcInPool = Boolean(castle.isInPool && castle.isInPool(posNow));
              if (npcInPool) {
                act.swimwearPreferred = true;
                act.pajamasPreferred = false;
              } else if (!castle.isNearWaterZone || !castle.isNearWaterZone(posNow)) {
                act.swimwearPreferred = false;
              }
              if (!act.pajamasPreferred || npcInPool) {
                act.mesh.setSwimwear(Boolean(npcInPool || act.swimwearPreferred));
              }
            }
          }

          if (act.isTalking) {
            const stPose = act.stationaryPose;
            const curWpPose = Array.isArray(act.waypoints) && act.waypoints.length >= 2 && (act.pauseTimer || 0) > 0
              ? (act.waypoints[(act.wpIndex - 1 + act.waypoints.length) % act.waypoints.length] || {}).workPose
              : null;
            const activeRestPose = (isSummoned && sum.arrived && sum.pose) || stPose || curWpPose;
            const keepRestingPose = Boolean(
              activeRestPose && (
                activeRestPose === 'sleep' || activeRestPose === 'nap' || activeRestPose === 'sit' ||
                activeRestPose === 'sofa' || activeRestPose === 'eat' || activeRestPose === 'eat_meal' ||
                activeRestPose === 'eat_in_bed' || activeRestPose === 'sit_read' ||
                activeRestPose === 'pain' || activeRestPose === 'bed_pain' ||
                activeRestPose === 'give_shot' || activeRestPose === 'give_meds' ||
                activeRestPose === 'operate_surgery' || activeRestPose === 'intern_observe'
              )
            );
            if (keepRestingPose && window.CrownAnim) {
              window.CrownAnim.applyPose(act.mesh, activeRestPose, delta, elapsed + act.phase, { rigOffsetY: act.rigOffsetY });
              act.mesh.headGroup.rotation.x = Math.sin(elapsed * 2.1 + act.phase) * 0.06;
              act.mesh.headGroup.rotation.y = Math.sin(elapsed * 1.4 + act.phase) * 0.08;
              act.wasInPose = true;
              if (updateSkinFn) updateSkinFn(act.mesh, elapsed + act.phase, null, false, 0);
              continue;
            }
            if (act.wasInPose) {
              resetNpcToUpright(act, Boolean(isSummoned && sum.holdProp));
              act.wasInPose = false;
              posNow.y = castle.groundHeightAt(posNow.x, posNow.z, typeof act.homeY === 'number' ? act.homeY : posNow.y);
            }
            if (updateSkinFn) {
              updateSkinFn(act.mesh, elapsed + act.phase, null, false, 0);
            }
            rootObj.rotation.y = Math.atan2(px - posNow.x, pz - posNow.z);
            act.mesh.leftLeg.rotation.x = 0;
            act.mesh.rightLeg.rotation.x = 0;
            if (act.mesh.leftKnee) act.mesh.leftKnee.rotation.x = 0;
            if (act.mesh.rightKnee) act.mesh.rightKnee.rotation.x = 0;
            if (act.mesh.bodyGroup) act.mesh.bodyGroup.rotation.set(0, 0, 0);
            act.mesh.leftArm.rotation.x = -0.22 + Math.sin(elapsed * 2.8 + act.phase) * 0.10;
            act.mesh.rightArm.rotation.x = -0.32 + Math.cos(elapsed * 3.1 + act.phase) * 0.14;
            act.mesh.leftArm.rotation.z = -0.08;
            act.mesh.rightArm.rotation.z = 0.08;
            act.mesh.headGroup.rotation.x = Math.sin(elapsed * 2.1 + act.phase) * 0.08;
            act.mesh.headGroup.rotation.y = Math.sin(elapsed * 1.4 + act.phase) * 0.1;
            continue;
          }

          if (isSummoned) {
            if (sum.follow) {
              const distFromPlayer = Math.hypot(px - posNow.x, pz - posNow.z);
              const sameVenueNow = distFromPlayer < 28.0 && Math.abs(py - posNow.y) < 4.2;
              const nowSecEvent = performance.now() * 0.001;
              const eventActiveHere = Boolean(
                activeVenueEvent && nowSecEvent < activeVenueEvent.expiresAt &&
                Math.hypot(px - activeVenueEvent.x, pz - activeVenueEvent.z) < 32 &&
                Math.abs(py - activeVenueEvent.y) < 4.2
              );
              const onYachtNow = Boolean(castle.superyacht && castle.superyacht.isOnYachtFootprint(px, pz) && py >= 0.4);
              const inVillaPoolNow = Boolean(py < 2.2 && px >= 70.0 && px <= 89.2 && pz >= 22.0 && pz <= 34.4);
              const nearWaterNow = Boolean(pInfo.inWater || (castle.isNearWaterZone && castle.isNearWaterZone(pInfo.position)));

              if (!sameVenueNow && !onYachtNow) {
                act.venuePlan = null;
                act.venueIdleSec = 0;
              } else {
                act.venueIdleSec = (act.venueIdleSec || 0) + delta;
              }

              // Let guests walk over & deliver their wrapped gift box before mingling
              if (act._pendingGiftDelivery && sum.carryProp === 'giftBox' && (act.venueIdleSec || 0) >= 9.5) {
                act._pendingGiftDelivery = false;
                if (!act._giftDroppedThisEvent && activeVenueEvent) {
                  act._giftDroppedThisEvent = (activeVenueEvent.id || 'ev') + '_' + ((g.world && g.world.hostedEventsCount) || 1);
                  if (eventMgr) eventMgr.deliverGuestGift(act);
                  updateEventHud();
                }
                sum.carryProp = null;
                sum.holdProp = null;
                act.carriedItem = null;
                if (act.mesh) act.mesh.carriedItem = null;
                setActorPropVisible(act, null);
              }
              const waitingGiftDrop = Boolean(act._pendingGiftDelivery && sum.carryProp === 'giftBox' && (act.venueIdleSec || 0) < 9.5);

              const fIdx = followSlotCounter++;
              const shouldDoVenueActivity = Boolean(
                !waitingGiftDrop &&
                (onYachtNow || inVillaPoolNow || eventActiveHere || nearWaterNow || curPlayerAct || (act.venueIdleSec || 0) > 0.8) &&
                distFromPlayer < 28.0 &&
                Math.abs(py - posNow.y) < 4.5
              );

              if (shouldDoVenueActivity) {
                if (!act.venuePlan || elapsed > act.venuePlan.until) {
                  let vPose = 'converse';
                  let vProp = null;
                  let vTx = px;
                  let vTy = py;
                  let vTz = pz;
                  let vYaw = null;
                  let vSwim = false;
                  let vRigY = undefined;
                  const evDrinkProp = activeVenueEvent && activeVenueEvent.drinkKind === 'cocoa'
                    ? 'cocoaMug'
                    : (activeVenueEvent && activeVenueEvent.drinkKind === 'cocktail' ? 'cocktailGlass' : 'champagneFlute');
                  const evIsSleepover = Boolean(activeVenueEvent && activeVenueEvent.isSleepover);

                  if (onYachtNow && castle.superyacht) {
                    const ySpots = evIsSleepover
                      ? [
                          { lx: -1.4, ly: 1.94, lz: -5.2, pose: 'pillow_fight', prop: 'pillow' },
                          { lx: 1.4, ly: 1.94, lz: -5.2, pose: 'pillow_fight', prop: 'pillow' },
                          { lx: -2.0, ly: 2.00, lz: 2.1, pose: 'drink_toast', prop: 'cocoaMug' },
                          { lx: 2.0, ly: 2.00, lz: 1.7, pose: 'converse', prop: 'cocoaMug' },
                          { lx: -1.0, ly: 1.94, lz: -6.9, pose: 'club_dance' },
                          { lx: 1.0, ly: 1.94, lz: -6.9, pose: 'converse', prop: 'cakePlate' },
                          { lx: -2.4, ly: 2.02, lz: 5.0, pose: 'nap', rigY: 0.08 },
                          { lx: 2.4, ly: 2.02, lz: 6.8, pose: 'eat', prop: 'cakePlate', rigY: -0.45 },
                          { lx: 2.5, ly: 1.98, lz: -2.1, pose: 'sofa', rigY: -0.42 },
                          { lx: -1.5, ly: 2.02, lz: 15.0, pose: 'sofa', rigY: -0.35 },
                          { lx: 1.5, ly: 2.02, lz: 15.0, pose: 'stargaze' },
                        ]
                      : [
                          { lx: -1.1, ly: 0.96, lz: -12.4, pose: 'swim', swim: true },
                          { lx: 1.1, ly: 0.96, lz: -11.6, pose: 'swim_float', swim: true, rigY: -0.22 },
                          { lx: -1.3, ly: 1.94, lz: -6.8, pose: 'club_dance' },
                          { lx: 1.3, ly: 1.94, lz: -6.8, pose: 'drink_toast', prop: 'cocktailGlass' },
                          { lx: 0.2, ly: 1.94, lz: -5.8, pose: 'club_dance', prop: 'champagneFlute' },
                          { lx: -2.0, ly: 2.00, lz: 2.1, pose: 'drink_toast', prop: 'champagneFlute' },
                          { lx: 2.0, ly: 2.00, lz: 1.7, pose: 'converse', prop: 'cocktailGlass' },
                          { lx: -2.4, ly: 2.02, lz: 5.0, pose: 'eat', prop: 'cakePlate', rigY: -0.45 },
                          { lx: 2.4, ly: 2.02, lz: 6.8, pose: 'eat', prop: 'cocktailGlass', rigY: -0.45 },
                          { lx: 2.5, ly: 1.98, lz: -2.1, pose: 'sofa', rigY: -0.42 },
                          { lx: -2.4, ly: 1.94, lz: -6.9, pose: 'converse', prop: 'cakePlate' },
                          { lx: 2.4, ly: 1.94, lz: -6.9, pose: 'converse', prop: 'champagneFlute' },
                          { lx: -1.5, ly: 2.02, lz: 15.0, pose: 'sofa', rigY: -0.35 },
                          { lx: 1.5, ly: 2.02, lz: 15.0, pose: 'stargaze' },
                          { lx: -2.2, ly: 4.77, lz: -6.8, pose: 'stargaze' },
                          { lx: 2.2, ly: 4.77, lz: -6.8, pose: 'drink_toast', prop: 'champagneFlute' },
                          { lx: 0.0, ly: 1.44, lz: -16.8, pose: 'stargaze' },
                          { lx: -3.2, ly: 1.44, lz: -12.5, pose: 'converse', prop: 'cocktailGlass' },
                        ];
                    const chosen = ySpots[(fIdx + Math.floor(elapsed * 0.06 + act.phase)) % ySpots.length];
                    const wpYacht = castle.superyacht.localToWorld(chosen.lx, chosen.ly, chosen.lz);
                    vTx = wpYacht.x;
                    vTy = wpYacht.y;
                    vTz = wpYacht.z;
                    vPose = chosen.pose;
                    vProp = chosen.prop || null;
                    vSwim = Boolean(chosen.swim);
                    vRigY = chosen.rigY;
                  } else if (inVillaPoolNow || (eventActiveHere && activeVenueEvent.kind === 'villa_pool' && !evIsSleepover)) {
                    const lagoonSpots = [
                      { x: 78.6, z: 26.8, y: 0.20, pose: 'swim', swim: true },
                      { x: 81.8, z: 28.4, y: 0.20, pose: 'swim_float', swim: true, rigY: -0.22 },
                      { x: 80.2, z: 30.8, y: 0.20, pose: 'swim_splash', swim: true, rigY: -0.96 },
                      { x: 80.8, z: 22.78, y: 0.66, yaw: 0, pose: 'daydream', rigY: 0.08 },
                      { x: 83.8, z: 22.78, y: 0.66, yaw: 0, pose: 'daydream', rigY: 0.08 },
                      { x: 86.7, z: 22.78, y: 0.66, yaw: 0, pose: 'daydream', rigY: 0.08 },
                      { x: 72.3, z: 25.8, y: 0.42, yaw: Math.PI, pose: 'eat', prop: 'cocktailGlass', rigY: -0.46 },
                      { x: 73.5, z: 24.2, y: 0.42, yaw: 0, pose: 'drink_toast', prop: 'cocktailGlass', rigY: -0.46 },
                      { x: 78.4, z: 33.1, y: 0.24, pose: 'club_dance' },
                      { x: 81.2, z: 33.1, y: 0.24, pose: 'drink_toast', prop: 'cocktailGlass' },
                      { x: 83.4, z: 25.4, y: 0.20, pose: 'swim', swim: true },
                    ];
                    const lPick = lagoonSpots[(fIdx + Math.floor(elapsed * 0.05 + act.phase)) % lagoonSpots.length];
                    vTx = lPick.x;
                    vTz = lPick.z;
                    vTy = lPick.y;
                    vYaw = typeof lPick.yaw === 'number' ? lPick.yaw : null;
                    vPose = lPick.pose;
                    vProp = lPick.prop || null;
                    vSwim = Boolean(lPick.swim);
                    vRigY = lPick.rigY;
                  } else if ((nearWaterNow || (eventActiveHere && activeVenueEvent.kind === 'beach')) && !evIsSleepover) {
                    const roleMod = fIdx % 6;
                    const angW = ((fIdx * 1.17 + act.phase) % (Math.PI * 2));
                    const radW = 2.6 + (fIdx % 3) * 1.3;
                    if (roleMod <= 1) {
                      vTx = THREE.MathUtils.clamp(px + Math.sin(angW) * radW, -162, 162);
                      vTz = Math.max(60.5, pz + Math.abs(Math.cos(angW)) * 3.8);
                      vTy = -0.35;
                      vPose = roleMod === 0 ? 'swim' : 'swim_float';
                      vSwim = true;
                      vRigY = roleMod === 1 ? -0.22 : undefined;
                    } else {
                      vTx = THREE.MathUtils.clamp(px + Math.sin(angW) * radW, -162, 162);
                      vTz = Math.min(57.2, pz - 1.5 - (fIdx % 3) * 0.8);
                      vTy = castle.groundHeightAt(vTx, vTz, py);
                      vPose = roleMod === 2 ? 'daydream' : roleMod === 3 ? 'club_dance' : roleMod === 4 ? 'drink_toast' : 'converse';
                      vProp = roleMod >= 4 ? 'cocktailGlass' : null;
                    }
                  } else {
                    const zStr = ((g.world && g.world.zone) || '') + ' ' + (activeVenueEvent ? activeVenueEvent.kind : '');
                    const angV = ((fIdx / Math.max(2, followSlotCounter + 3)) * Math.PI * 2) + act.phase * 0.2;
                    const radV = 2.2 + (fIdx % 3) * 1.1;
                    vTx = (eventActiveHere ? activeVenueEvent.x : px) + Math.sin(angV) * radV;
                    vTz = (eventActiveHere ? activeVenueEvent.z : pz) + Math.cos(angV) * radV;
                    if (typeof castle.resolveCollision === 'function') {
                      const vr = castle.resolveCollision(vTx, vTz, 0.28, py, { prevX: px, prevZ: pz });
                      vTx = vr.x;
                      vTz = vr.z;
                    }
                    vTy = castle.groundHeightAt(vTx, vTz, py);
                    if (eventActiveHere && evIsSleepover) {
                      const slMod = fIdx % 5;
                      if (slMod === 0 || slMod === 1) {
                        vPose = 'pillow_fight';
                        vProp = 'pillow';
                      } else if (slMod === 2) {
                        vPose = 'drink_toast';
                        vProp = 'cocoaMug';
                      } else if (slMod === 3) {
                        vPose = 'converse';
                        vProp = 'cakePlate';
                      } else {
                        vPose = 'club_dance';
                        vProp = null;
                      }
                    } else if (eventActiveHere) {
                      const pMod = fIdx % 5;
                      if (pMod === 0) {
                        vPose = /ball|wedding/i.test(zStr) ? 'dance' : 'club_dance';
                        vProp = null;
                      } else if (pMod === 1) {
                        vPose = 'drink_toast';
                        vProp = evDrinkProp;
                      } else if (pMod === 2) {
                        vPose = 'converse';
                        vProp = 'cakePlate';
                      } else if (pMod === 3) {
                        vPose = 'club_dance';
                        vProp = evDrinkProp;
                      } else {
                        vPose = 'cheer_clap';
                        vProp = null;
                      }
                    } else if (/ball|club|party|wedding/i.test(zStr)) {
                      vPose = fIdx % 4 === 0 ? 'club_dance' : (fIdx % 4 === 1 ? 'dance' : (fIdx % 4 === 2 ? 'drink_toast' : 'stargaze'));
                      vProp = vPose === 'drink_toast' ? evDrinkProp : null;
                    } else if (/mall|galerie|supermarket|tech|salon|arcade|cinema|food court/i.test(zStr)) {
                      vPose = fIdx % 4 === 0 ? 'eat' : (fIdx % 4 === 1 ? 'converse' : (fIdx % 4 === 2 ? 'read' : 'converse'));
                      vProp = vPose === 'eat' ? 'teacup' : (vPose === 'read' ? 'book' : null);
                    } else if (/dinner|dining|bakery|cafe|bistro|pizz/i.test(zStr)) {
                      vPose = fIdx % 3 === 0 ? 'eat' : 'converse';
                      vProp = 'teacup';
                    } else if (/library|school|university|lecture/i.test(zStr)) {
                      vPose = fIdx % 2 === 0 ? 'read' : 'converse';
                      vProp = fIdx % 2 === 0 ? 'book' : null;
                    } else if (/gym|athletic|spa/i.test(zStr)) {
                      vPose = fIdx % 2 === 0 ? 'workout' : 'converse';
                    } else {
                      const casualPoses = ['converse', 'read', 'converse', 'stargaze'];
                      vPose = casualPoses[fIdx % casualPoses.length];
                      vProp = vPose === 'read' ? 'book' : (vPose === 'converse' && fIdx % 2 === 1 ? 'teacup' : null);
                    }
                  }

                  act.venuePlan = {
                    x: vTx, y: vTy, z: vTz, yaw: vYaw,
                    pose: vPose, prop: vProp, swim: vSwim, rigY: vRigY,
                    until: elapsed + 14 + (fIdx % 5) * 3.5,
                  };
                  setActorPropVisible(act, vProp);
                }

                sum.targetX = act.venuePlan.x;
                sum.targetY = act.venuePlan.y;
                sum.targetZ = act.venuePlan.z;
                sum.pose = act.venuePlan.pose;
                sum.holdProp = act.venuePlan.prop;
                sum.rigOffsetY = act.venuePlan.rigY;
                sum.faceYaw = act.venuePlan.yaw;
                sum.yOverride = (act.venuePlan.swim || onYachtNow || inVillaPoolNow) && typeof act.venuePlan.y === 'number' ? act.venuePlan.y : null;
                sum.waypoints = null;
              } else if (!waitingGiftDrop) {
                const pYaw = playerCtrl.actor.root.rotation.y || 0;
                const fSide = fIdx % 2 === 0 ? 1 : -1;
                const fAng = pYaw + Math.PI + fSide * (0.48 + Math.floor(fIdx / 2) * 0.36);
                const fDist = 1.65 + Math.floor(fIdx / 2) * 0.65;
                sum.targetX = px + Math.sin(fAng) * fDist;
                sum.targetZ = pz + Math.cos(fAng) * fDist;
                sum.targetY = py;
                sum.pose = 'converse';
                sum.holdProp = null;
                sum.rigOffsetY = undefined;
                sum.faceYaw = null;
                sum.yOverride = null;
                sum.waypoints = null;
                setActorPropVisible(act, null);
                if (Math.hypot(sum.targetX - posNow.x, sum.targetZ - posNow.z) > 18 || Math.abs(posNow.y - py) > 2.2) {
                  let fx = sum.targetX;
                  let fz = sum.targetZ;
                  if (typeof castle.resolveCollision === 'function') {
                    const fr = castle.resolveCollision(fx, fz, 0.28, py);
                    fx = fr.x;
                    fz = fr.z;
                  }
                  const fInWater = Boolean(castle.isInPool && castle.isInPool({ x: fx, y: py, z: fz }));
                  const fSurf = fInWater && typeof castle.getWaterSurfaceY === 'function' ? castle.getWaterSurfaceY({ x: fx, y: py, z: fz }, elapsed) : null;
                  const fy = typeof fSurf === 'number' ? fSurf : castle.groundHeightAt(fx, fz, py);
                  posNow.set(fx, fy, fz);
                }
              }
            } else {
              sum.timer -= delta;
              if (sum.timer <= 0) {
                if (sum.isStretcherArrival && erGurneyMesh) erGurneyMesh.visible = false;
                act.summon = null;
                act.carriedItem = null;
                if (act.mesh) act.mesh.carriedItem = null;
                if (act.wasInPose) {
                  resetNpcToUpright(act, false);
                  act.wasInPose = false;
                } else {
                  setActorPropVisible(act, null);
                }
                posNow.y = castle.groundHeightAt(posNow.x, posNow.z, typeof act.homeY === 'number' ? act.homeY : 0);
                continue;
              }
            }

            if (sum.carryProp) {
              act.carriedItem = sum.carryProp;
              if (act.mesh) act.mesh.carriedItem = sum.carryProp;
            }

            let goalX = sum.targetX;
            let goalZ = sum.targetZ;
            let viaWaypoint = false;
            if (Array.isArray(sum.waypoints) && (sum.wpIdx || 0) < sum.waypoints.length) {
              const swp = sum.waypoints[sum.wpIdx || 0];
              if (Math.hypot(swp.x - posNow.x, swp.z - posNow.z) < 0.35) {
                sum.wpIdx = (sum.wpIdx || 0) + 1;
              }
              if ((sum.wpIdx || 0) < sum.waypoints.length) {
                goalX = sum.waypoints[sum.wpIdx || 0].x;
                goalZ = sum.waypoints[sum.wpIdx || 0].z;
                viaWaypoint = true;
              }
            }

            const sdx = goalX - posNow.x;
            const sdz = goalZ - posNow.z;
            const sDist = Math.hypot(sdx, sdz);
            const arrivedThreshold = viaWaypoint ? 0.25 : 0.34;
            const followInWaterNow = Boolean(sum.follow && castle.isInPool && castle.isInPool(posNow));
            if (followInWaterNow && typeof act.mesh.setSwimwear === 'function') {
              act.swimwearPreferred = true;
              act.mesh.setSwimwear(true);
            }
            if (sDist > arrivedThreshold || viaWaypoint) {
              sum.arrived = false;
              if (act.wasInPose) {
                resetNpcToUpright(act, Boolean(sum.holdProp || sum.carryProp));
                act.wasInPose = false;
              }
              const spd = (act.walkSpeed || 1.32) * (sum.follow ? 1.75 : 1.48);
              act.curSpeed = spd;
              const step = Math.min(Math.max(0.01, sDist), spd * delta);
              const baseAng = Math.atan2(sdx, sdz);
              let bestX = posNow.x + (sdx / Math.max(0.001, sDist)) * step;
              let bestZ = posNow.z + (sdz / Math.max(0.001, sDist)) * step;
              let chosenAng = baseAng;
              const nearFinalBed = !viaWaypoint && (typeof sum.yOverride === 'number' || sum.pose === 'sleep' || sum.pose === 'bed_pain') && sDist < 1.55;
              if (typeof castle.resolveCollision === 'function') {
                const res = castle.resolveCollision(bestX, bestZ, 0.24, sum.targetY, {
                  prevX: posNow.x,
                  prevZ: posNow.z,
                  wallsOnly: nearFinalBed || Boolean(sum.isStretcherArrival),
                });
                let moved = Math.hypot(res.x - posNow.x, res.z - posNow.z);
                bestX = res.x;
                bestZ = res.z;
                if (moved < step * 0.35 && !nearFinalBed && !sum.isStretcherArrival) {
                  const steerOffsets = [0.78, -0.78, 1.35, -1.35, 1.75, -1.75];
                  for (let si = 0; si < steerOffsets.length; si++) {
                    const ang = baseAng + steerOffsets[si];
                    const cx = posNow.x + Math.sin(ang) * step;
                    const cz = posNow.z + Math.cos(ang) * step;
                    const sr = castle.resolveCollision(cx, cz, 0.24, sum.targetY, {
                      prevX: posNow.x,
                      prevZ: posNow.z,
                    });
                    const mDist = Math.hypot(sr.x - posNow.x, sr.z - posNow.z);
                    if (mDist > moved + 0.001) {
                      moved = mDist;
                      bestX = sr.x;
                      bestZ = sr.z;
                      chosenAng = ang;
                    }
                  }
                }
              }
              const stepInPool = Boolean(castle.isInPool && castle.isInPool({ x: bestX, y: py, z: bestZ }));
              const stepWaterY = stepInPool && typeof castle.getWaterSurfaceY === 'function' ? castle.getWaterSurfaceY({ x: bestX, y: py, z: bestZ }, elapsed) : null;
              const stepInWater = Boolean(sum.follow && stepInPool && typeof stepWaterY === 'number');
              if (!stepInWater && act.wasSwimming) {
                resetNpcToUpright(act, Boolean(sum.holdProp || sum.carryProp));
                act.wasSwimming = false;
              }
              const nextPosY = sum.isStretcherArrival
                ? 0.58
                : (stepInWater && typeof stepWaterY === 'number'
                  ? stepWaterY
                  : castle.groundHeightAt(bestX, bestZ, sum.targetY));
              posNow.set(bestX, nextPosY, bestZ);
              let yawDiff = ((chosenAng - rootObj.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
              if (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
              rootObj.rotation.y += yawDiff * Math.min(1, delta * 9.0);
              act.phase += delta * 6.0;
              if (sum.isStretcherArrival && window.CrownAnim) {
                const gurney = getErGurneyMesh();
                gurney.position.set(bestX, 0.02, bestZ);
                gurney.rotation.y = rootObj.rotation.y;
                gurney.visible = true;
                window.CrownAnim.applyPose(act.mesh, 'bed_pain', delta, elapsed + act.phase, { rigOffsetY: 0.09 });
                act.wasInPose = true;
              } else if (stepInWater && window.CrownAnim && typeof window.CrownAnim.applySwimLocomotion === 'function') {
                const npcStroke = ['freestyle', 'backstroke', 'butterfly'][actIdx % 3];
                window.CrownAnim.applySwimLocomotion(act.mesh, delta, elapsed + act.phase, act.phase, 0.9, act.mesh.baseLeg || 0.94, npcStroke);
                act.wasSwimming = true;
              } else if (window.CrownAnim) {
                window.CrownAnim.applyLocomotion(act.mesh, delta, elapsed, act.phase, 1.0, act.mesh.baseLeg || 0.94);
              } else {
                const swing = Math.sin(act.phase) * 0.38;
                act.mesh.leftLeg.rotation.x = swing;
                act.mesh.rightLeg.rotation.x = -swing;
                if (act.mesh.leftKnee) act.mesh.leftKnee.rotation.x = Math.max(0, Math.sin(act.phase + 0.45) * 0.3);
                if (act.mesh.rightKnee) act.mesh.rightKnee.rotation.x = Math.max(0, Math.sin(-act.phase + 0.45) * 0.3);
                act.mesh.leftArm.rotation.x = -swing * 0.6;
                act.mesh.rightArm.rotation.x = swing * 0.6;
              }
              if (sum.pose === 'serve' && !sum.isStretcherArrival) {
                act.mesh.rightArm.rotation.x = -1.18;
                act.mesh.rightArm.rotation.z = -0.14;
                act.mesh.leftArm.rotation.x = -0.35;
              }
            } else {
              sum.arrived = true;
              act.curSpeed = 0;
              if (sum.isStretcherArrival && erGurneyMesh && erGurneyMesh.visible) {
                erGurneyMesh.visible = false;
              }
              if (sum.nextLeg) {
                sum.pickupWait = (typeof sum.pickupWait === 'number' ? sum.pickupWait : 0.85) - delta;
                rootObj.rotation.y = typeof sum.faceYaw === 'number' ? sum.faceYaw : rootObj.rotation.y;
                if (window.CrownAnim) {
                  window.CrownAnim.applyPose(act.mesh, 'work_operate', delta, elapsed + act.phase);
                  act.wasInPose = true;
                }
                if (sum.pickupWait <= 0) {
                  const nl = sum.nextLeg;
                  sum.nextLeg = null;
                  sum.arrived = false;
                  sum.firedArrive = false;
                  sum.waypoints = null;
                  sum.wpIdx = 0;
                  sum.holdProp = nl.carryProp;
                  sum.carryProp = nl.carryProp;
                  act.carriedItem = nl.carryProp;
                  if (act.mesh) act.mesh.carriedItem = nl.carryProp;
                  setActorPropVisible(act, nl.carryProp);
                  const destAng = (playerCtrl.actor.root.rotation.y || 0) + 0.32;
                  let dX = px + Math.sin(destAng) * 1.45;
                  let dZ = pz + Math.cos(destAng) * 1.45;
                  if (typeof castle.resolveCollision === 'function') {
                    const dr = castle.resolveCollision(dX, dZ, 0.28, py);
                    dX = dr.x;
                    dZ = dr.z;
                  }
                  if (Math.abs(posNow.y - py) > 1.4 || Math.hypot(posNow.x - dX, posNow.z - dZ) > 36) {
                    const spawnA = destAng + 0.25;
                    let sx = px + Math.sin(spawnA) * 6.5;
                    let sz = pz + Math.cos(spawnA) * 6.5;
                    if (typeof castle.resolveCollision === 'function') {
                      const sr = castle.resolveCollision(sx, sz, 0.28, py);
                      sx = sr.x;
                      sz = sr.z;
                    }
                    posNow.set(sx, castle.groundHeightAt(sx, sz, py), sz);
                    act.homeY = py;
                  }
                  if (!nl.isGloves && posNow.y < 1.0 && px < 81.5 && pz > -82.0 && posNow.x > 83.0 && posNow.z < -81.0) {
                    sum.waypoints = [{ x: 84.0, z: -79.2 }];
                  }
                  sum.targetX = dX;
                  sum.targetY = py;
                  sum.targetZ = dZ;
                  sum.pose = 'converse';
                  sum.faceYaw = null;
                  sum.timer = 26;
                  sum.onArrive = function () {
                    sum.timer = Math.min(sum.timer, 7.0);
                    const rwd = typeof nl.reward === 'number' ? nl.reward : (nl.isGloves ? 85 : 95);
                    g.money = (g.money || 0) + rwd;
                    if (window.CrownNeeds) window.CrownNeeds.applyBoost({ composure: nl.isGloves ? 20 : 22, fun: 8 });
                    addRelScore(act, 6);
                    g.toast(act.name + ' picked up ' + nl.itemLabel + ' from ' + nl.pickupLabel + ' & delivered it! (+₡' + rwd + ')');
                  };
                  g.toast(act.name + ' collected the ' + nl.itemLabel + ' and is carrying it over!');
                }
                if (updateSkinFn) updateSkinFn(act.mesh, elapsed + act.phase, null, false, 0);
                continue;
              }
              if (sum.isStretcherArrival && sum.calmPose && sum.timer < (17.5 - (sum.painUntilOffset || 7.0))) {
                sum.pose = sum.calmPose;
              }
              if (!sum.firedArrive) {
                sum.firedArrive = true;
                if (typeof sum.onArrive === 'function') sum.onArrive();
              }
              const arrWaterY = followInWaterNow && typeof castle.getWaterSurfaceY === 'function' ? castle.getWaterSurfaceY(posNow, elapsed) : null;
              if (typeof sum.yOverride === 'number' || sum.pose === 'sleep' || sum.pose === 'bed_pain') {
                posNow.set(sum.targetX, sum.targetY, sum.targetZ);
              } else if (followInWaterNow && typeof arrWaterY === 'number') {
                posNow.y = arrWaterY;
              }
              rootObj.rotation.y = typeof sum.faceYaw === 'number' ? sum.faceYaw : Math.atan2(px - posNow.x, pz - posNow.z);
              act.mesh.leftLeg.rotation.x = 0;
              act.mesh.rightLeg.rotation.x = 0;
              if (followInWaterNow && sum.pose === 'swim' && window.CrownAnim && typeof window.CrownAnim.applySwimLocomotion === 'function') {
                act.phase += delta * 2.4;
                const npcIdleStroke = ['freestyle', 'backstroke', 'butterfly'][actIdx % 3];
                window.CrownAnim.applySwimLocomotion(act.mesh, delta, elapsed + act.phase, act.phase, 0.22, act.mesh.baseLeg || 0.94, npcIdleStroke);
                act.wasSwimming = true;
              } else if (window.CrownAnim && sum.pose && (followInWaterNow || (sum.pose !== 'swim' && sum.pose !== 'swim_float' && sum.pose !== 'swim_splash'))) {
                window.CrownAnim.applyPose(act.mesh, sum.pose, delta, elapsed + act.phase, { rigOffsetY: sum.rigOffsetY });
                act.wasInPose = true;
                act.wasSwimming = false;
              } else {
                if (act.wasInPose || act.wasSwimming) {
                  resetNpcToUpright(act, Boolean(sum.holdProp || sum.carryProp));
                  act.wasInPose = false;
                  act.wasSwimming = false;
                }
                act.mesh.leftArm.rotation.x = -0.24 + Math.sin(elapsed * 2.2 + act.phase) * 0.08;
                act.mesh.rightArm.rotation.x = -0.32 + Math.cos(elapsed * 2.4 + act.phase) * 0.08;
                act.mesh.headGroup.rotation.y = Math.sin(elapsed * 1.1 + act.phase) * 0.1;
              }
            }
            if (updateSkinFn) updateSkinFn(act.mesh, elapsed + act.phase, null, followInWaterNow, sDist > arrivedThreshold || viaWaypoint ? 1 : 0);
            continue;
          }

          const nearDetail = npcDistSq <= 256;

          // Autonomous NPC-to-NPC Roadside & Social Venue Conversations
          if ((act.chatCooldown || 0) > 0) {
            act.chatCooldown = Math.max(0, act.chatCooldown - delta);
          }
          if (act.chatPartner && (act.chatTimer || 0) > 0) {
            const partner = act.chatPartner;
            if (!partner.mesh || partner.isTalking || (partner.summon && partner.summon.active)) {
              act.chatPartner = null;
              act.chatTimer = 0;
            } else {
              act.chatTimer -= delta;
              if (act.chatTimer <= 0) {
                act.chatPartner = null;
                act.chatCooldown = 22 + ((actIdx * 5) % 12);
                partner.chatPartner = null;
                partner.chatTimer = 0;
                partner.chatCooldown = 22 + ((actIdx * 7) % 12);
                if (act.wasInPose) {
                  resetNpcToUpright(act, false);
                  act.wasInPose = false;
                }
              } else {
                const pPos = partner.mesh.root.position;
                const faceYaw = Math.atan2(pPos.x - posNow.x, pPos.z - posNow.z);
                let yDiff = ((faceYaw - rootObj.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
                if (yDiff < -Math.PI) yDiff += Math.PI * 2;
                rootObj.rotation.y += yDiff * Math.min(1, delta * 8.0);
                act.curSpeed = 0;
                if (window.CrownAnim) {
                  window.CrownAnim.applyPose(act.mesh, 'converse', delta, elapsed + act.phase);
                  act.wasInPose = true;
                }
                if (nearDetail && updateSkinFn) {
                  updateSkinFn(act.mesh, elapsed + act.phase, null, false, 0);
                }
                if (act.id < partner.id && bubbleIdx < chatBubblePool.length) {
                  const slot = chatBubblePool[bubbleIdx++];
                  const speakerPos = (Math.floor(elapsed * 0.55) % 2 === 0) ? posNow : pPos;
                  slot.sprite.position.set(speakerPos.x, speakerPos.y + 2.18 + Math.sin(elapsed * 4.2) * 0.04, speakerPos.z);
                  slot.sprite.visible = true;
                  slot.owner = act.id;
                }
                continue;
              }
            }
          }

          if (!Array.isArray(act.waypoints) || act.waypoints.length < 2 || act.patrolR <= 0) {
            if (act.id === 'captain-henri' && castle.superyacht) {
              const capDeck = castle.superyacht.localToWorld(2.35, 1.44, -16.8);
              act.homeX = capDeck.x;
              act.homeY = capDeck.y;
              act.homeZ = capDeck.z;
              act.stationaryYaw = (castle.superyacht.group ? castle.superyacht.group.rotation.y : 0) - Math.PI * 0.82;
            }
            if (act.stationaryPose && window.CrownAnim) {
              const curActIdStr = curPlayerAct && curPlayerAct.id ? curPlayerAct.id : '';
              const vacatedByPlayer = Boolean(
                act.occupiesSpotId && act.vacatePos && curActIdStr.indexOf(act.occupiesSpotId) === 0
              );
              if (vacatedByPlayer) {
                if (act.wasInPose) {
                  resetNpcToUpright(act, false);
                  act.wasInPose = false;
                }
                posNow.set(act.vacatePos.x, act.vacatePos.y, act.vacatePos.z);
                rootObj.rotation.y = act.vacatePos.yaw || 0;
                window.CrownAnim.applyLocomotion(act.mesh, delta, elapsed + act.phase, 0, 0, act.mesh.baseLeg || 0.94);
              } else {
                posNow.set(act.homeX, act.homeY, act.homeZ);
                rootObj.rotation.y = act.stationaryYaw || 0;
              _npcStPoseOpts.rigOffsetY = act.rigOffsetY;
                window.CrownAnim.applyPose(act.mesh, act.stationaryPose, delta, elapsed + act.phase, _npcStPoseOpts);
                act.wasInPose = true;
                if ((act.stationaryPose === 'sleep' || act.stationaryPose === 'nap') && npcDistSq <= 256 && sleepZIdx < sleepZPool.length) {
                  const zSpS = sleepZPool[sleepZIdx++].sprite;
                  zSpS.position.set(posNow.x, posNow.y + 0.82 + ((elapsed * 0.42 + act.phase) % 1) * 0.4, posNow.z);
                  zSpS.visible = true;
                }
              }
              if (nearDetail && updateSkinFn) {
                updateSkinFn(act.mesh, elapsed + act.phase, null, false, 0);
              }
              continue;
            }
            if (monarchOnThrone && act.ageGroup !== 'toddler' && Math.abs(posNow.y - py) < 1.2 && npcDistSq < 32.0) {
              rootObj.rotation.y = Math.atan2(px - posNow.x, pz - posNow.z);
              if (window.CrownAnim) {
                window.CrownAnim.applyPose(act.mesh, 'bow_court', delta, elapsed + act.phase);
                act.wasInPose = true;
              }
              if (nearDetail && updateSkinFn) {
                updateSkinFn(act.mesh, elapsed + act.phase, null, false, 0);
              }
              continue;
            }
            if (act.wasInPose) {
              resetNpcToUpright(act, false);
              act.wasInPose = false;
              posNow.set(act.homeX, act.homeY, act.homeZ);
              rootObj.rotation.y = act.stationaryYaw || 0;
            }
            if (nearDetail && updateSkinFn) {
              updateSkinFn(act.mesh, elapsed + act.phase, null, false, 0);
            }
            act.mesh.leftArm.rotation.z = 0;
            act.mesh.rightArm.rotation.z = 0;
            act.mesh.leftArm.rotation.x = 0;
            act.mesh.rightArm.rotation.x = 0;
            act.mesh.leftLeg.rotation.x = 0;
            act.mesh.rightLeg.rotation.x = 0;
            act.mesh.headGroup.rotation.y = Math.sin(elapsed * 0.85 + act.phase) * 0.12;
            continue;
          }

          const baseY = typeof act.homeY === 'number' ? act.homeY : 0;
          const targetWp = act.waypoints[act.wpIndex % act.waypoints.length];
          const prevWp = act.waypoints[(act.wpIndex - 1 + act.waypoints.length) % act.waypoints.length];
          let speedTarget = 0;

          if ((act.pauseTimer || 0) > 0) {
            act.pauseTimer = Math.max(0, act.pauseTimer - delta);
            act.curSpeed = Math.max(0, (act.curSpeed || 0) - delta * 4.5);
            const curActStr = curPlayerAct && curPlayerAct.id ? curPlayerAct.id : '';
            const wpBlockedByPlayer = Boolean(prevWp && prevWp.lockSpotId && curActStr.indexOf(prevWp.lockSpotId) === 0);
            if (prevWp && typeof prevWp.faceYaw === 'number' && !wpBlockedByPlayer) {
              let fDiff = ((prevWp.faceYaw - rootObj.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
              if (fDiff < -Math.PI) fDiff += Math.PI * 2;
              rootObj.rotation.y += fDiff * Math.min(1, delta * 6.5);
            }
            if (prevWp && prevWp.workPose && window.CrownAnim && !wpBlockedByPlayer) {
              if (typeof prevWp.yOverride === 'number') {
                posNow.set(prevWp.x, prevWp.yOverride, prevWp.z);
              }
              _npcWpPoseOpts.rigOffsetY = prevWp.rigOffsetY;
              window.CrownAnim.applyPose(act.mesh, prevWp.workPose, delta, elapsed + act.phase, _npcWpPoseOpts);
              act.wasInPose = true;
              if ((prevWp.workPose === 'sleep' || prevWp.workPose === 'nap') && nearDetail && sleepZIdx < sleepZPool.length) {
                const zSpW = sleepZPool[sleepZIdx++].sprite;
                zSpW.position.set(posNow.x, posNow.y + 0.82 + ((elapsed * 0.42 + act.phase) % 1) * 0.4, posNow.z);
                zSpW.visible = true;
              }
              if (nearDetail && updateSkinFn) {
                updateSkinFn(act.mesh, elapsed + act.phase, null, false, 0);
              }
              continue;
            } else {
              if (monarchOnThrone && act.ageGroup !== 'toddler' && Math.abs(posNow.y - py) < 1.2 && npcDistSq < 32.0) {
                rootObj.rotation.y = Math.atan2(px - posNow.x, pz - posNow.z);
                if (window.CrownAnim) {
                  window.CrownAnim.applyPose(act.mesh, 'bow_court', delta, elapsed + act.phase);
                  act.wasInPose = true;
                }
                if (nearDetail && updateSkinFn) {
                  updateSkinFn(act.mesh, elapsed + act.phase, null, false, 0);
                }
                continue;
              }
              if (act.wasInPose) {
                resetNpcToUpright(act, false);
                act.wasInPose = false;
              } else {
                setActorPropVisible(act, null);
              }
              act.mesh.headGroup.rotation.x = Math.sin(elapsed * 1.1 + act.phase) * 0.04;
              act.mesh.headGroup.rotation.y = Math.sin(elapsed * 0.8 + act.phase) * 0.16;
            }
          } else {
            if (act.wasInPose) {
              resetNpcToUpright(act, false);
              act.wasInPose = false;
              posNow.y = castle.groundHeightAt(posNow.x, posNow.z, baseY);
            } else if (prevWp && typeof prevWp.yOverride === 'number') {
              posNow.y = castle.groundHeightAt(posNow.x, posNow.z, baseY);
            }
            setActorPropVisible(act, null);
            const dx = targetWp.x - posNow.x;
            const dz = targetWp.z - posNow.z;
            const dist = Math.hypot(dx, dz);

            if (dist < 0.24) {
              act.wpIndex = (act.wpIndex + 1) % act.waypoints.length;
              act.pauseTimer = targetWp.pause || (2.0 + ((actIdx + act.wpIndex) % 4) * 0.75);
              act.stuckTimer = 0;
              act.curSpeed = Math.max(0, (act.curSpeed || 0) - delta * 4.5);
            } else {
              const walkSpd = act.walkSpeed || 1.28;
              speedTarget = walkSpd;
              act.curSpeed = (act.curSpeed || 0) + (speedTarget - (act.curSpeed || 0)) * Math.min(1, delta * 6.5);
              const moveStep = Math.min(dist, act.curSpeed * npcDt);
              const dirX = dx / dist;
              const dirZ = dz / dist;
              let nx = posNow.x + dirX * moveStep;
              let nz = posNow.z + dirZ * moveStep;

              const nearFurnitureTarget =
                (typeof targetWp.yOverride === 'number' && dist < 1.55) ||
                (prevWp && typeof prevWp.yOverride === 'number' && Math.hypot(posNow.x - prevWp.x, posNow.z - prevWp.z) < 1.55);

              if (nearDetail && typeof castle.resolveCollision === 'function') {
                _npcColOpts.prevX = posNow.x;
                _npcColOpts.prevZ = posNow.z;
                _npcColOpts.wallsOnly = nearFurnitureTarget;
                const resolved = castle.resolveCollision(nx, nz, 0.26, baseY, _npcColOpts);
                nx = resolved.x;
                nz = resolved.z;
              }

              const movedDist = Math.hypot(nx - posNow.x, nz - posNow.z);
              posNow.set(nx, castle.groundHeightAt(nx, nz, baseY), nz);

              if (movedDist < moveStep * 0.25) {
                act.stuckTimer = (act.stuckTimer || 0) + npcDt;
                if (act.stuckTimer > 1.35) {
                  act.wpIndex = (act.wpIndex + 1) % act.waypoints.length;
                  act.pauseTimer = 0.75;
                  act.stuckTimer = 0;
                }
              } else {
                act.stuckTimer = 0;
              }

              // Smooth natural human yaw turn toward travel heading
              const targetYaw = Math.atan2(dirX, dirZ);
              let yawDiff = ((targetYaw - rootObj.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
              if (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
              rootObj.rotation.y += yawDiff * Math.min(1, npcDt * 7.5);
              act.mesh.headGroup.rotation.x = 0;
              act.mesh.headGroup.rotation.y = yawDiff * 0.18;
            }
          }

          const spdNorm = Math.min(1.15, (act.curSpeed || 0) / 1.3);
          if (nearDetail && updateSkinFn) {
            updateSkinFn(act.mesh, elapsed + act.phase, null, false, spdNorm > 0.12 ? 1 : 0);
          }

          if (window.CrownAnim) {
            if (spdNorm > 0.04) {
              act.phase += npcDt * (4.35 * Math.max(0.45, spdNorm));
            }
            window.CrownAnim.applyLocomotion(act.mesh, npcDt, elapsed, act.phase, Math.min(1, spdNorm), act.mesh.baseLeg || 0.94);
          } else if (spdNorm > 0.04) {
            act.phase += delta * (4.35 * Math.max(0.45, spdNorm));
            const swing = Math.sin(act.phase) * 0.34 * spdNorm;
            act.mesh.leftLeg.rotation.x = swing;
            act.mesh.rightLeg.rotation.x = -swing;
            if (nearDetail) {
              if (act.mesh.leftKnee) act.mesh.leftKnee.rotation.x = Math.max(0, Math.sin(act.phase + 0.45) * 0.28 * spdNorm);
              if (act.mesh.rightKnee) act.mesh.rightKnee.rotation.x = Math.max(0, Math.sin(-act.phase + 0.45) * 0.28 * spdNorm);
            }
            act.mesh.leftArm.rotation.x = -swing * 0.62;
            act.mesh.rightArm.rotation.x = swing * 0.62;
            act.mesh.leftArm.rotation.z = 0;
            act.mesh.rightArm.rotation.z = 0;
            act.mesh.bodyGroup.rotation.x = 0;
            act.mesh.bodyGroup.rotation.z = 0;
          } else {
            act.mesh.leftLeg.rotation.x *= 0.82;
            act.mesh.rightLeg.rotation.x *= 0.82;
            if (nearDetail) {
              if (act.mesh.leftKnee) act.mesh.leftKnee.rotation.x *= 0.82;
              if (act.mesh.rightKnee) act.mesh.rightKnee.rotation.x *= 0.82;
            }
            act.mesh.leftArm.rotation.x *= 0.82;
            act.mesh.rightArm.rotation.x *= 0.82;
            act.mesh.leftArm.rotation.z = 0;
            act.mesh.rightArm.rotation.z = 0;
            act.mesh.bodyGroup.rotation.x *= 0.82;
            act.mesh.bodyGroup.rotation.z *= 0.82;
          }
        }

        hudTickAccum += delta;
        if (hudTickAccum >= 0.18) {
          hudTickAccum = 0;
          syncHud(pInfo.position);
        }

        renderer.render(scene, camera);

        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameHandle = requestAnimationFrame(tick);
        }
      }

      frameHandle = requestAnimationFrame(tick);
      return shell;
    },
  };
})();
