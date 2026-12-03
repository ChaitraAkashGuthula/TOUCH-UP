(() => {
  if (window.__TOUCHUP_LOADED__) return;
  window.__TOUCHUP_LOADED__ = true;

  const TOKEN = '__TOUCHUP_TOKEN__';
  const ICONS = {
    sparkles: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
    zap: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    rocket: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    layers: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    code: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    terminal: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    settings: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  };

  const state = {
    enabled: true,
    selected: null,
    edits: [],
    undoStack: [],
    dragging: null,
    viewport: 'desktop',
  };

  // Detect all fonts used on the current website + distinct fallback fonts
  function detectSiteFonts() {
    const fonts = new Set(['Georgia', 'Courier New', 'Trebuchet MS', 'Verdana', 'Impact']);
    if (document.fonts) {
      for (const f of document.fonts) {
        if (f.family) fonts.add(f.family.replace(/['"]/g, ''));
      }
    }
    const sample = document.querySelectorAll('h1,h2,h3,p,button,a,span,div');
    for (let i = 0; i < Math.min(sample.length, 40); i++) {
      const ff = getComputedStyle(sample[i]).fontFamily;
      if (ff) ff.split(',').forEach((f) => fonts.add(f.trim().replace(/['"]/g, '')));
    }
    return Array.from(fonts).filter(Boolean).slice(0, 16);
  }

  const host = document.createElement('div');
  host.id = 'touchup-host';
  host.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483647;';
  document.documentElement.appendChild(host);
  const shadow = host.attachShadow({ mode: 'open' });

  shadow.innerHTML = `
    <style>
      * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif; }
      .hover-box {
        position: fixed; pointer-events: none; border: 1.5px dashed #38bdf8;
        background: rgba(56, 189, 248, 0.06); border-radius: 6px; display: none;
      }
      .select-box {
        position: fixed; pointer-events: none; border: 2px solid #2563eb;
        background: rgba(37, 99, 235, 0.05); border-radius: 6px; display: none;
      }
      .badge {
        position: absolute; top: -22px; left: -2px; background: #2563eb; color: #fff;
        font-size: 11px; font-weight: 600; padding: 2px 7px; border-radius: 5px 5px 0 0;
        white-space: nowrap;
      }
      .toolbar {
        position: fixed; pointer-events: auto; display: none; flex-wrap: wrap; align-items: center; gap: 3px;
        max-width: min(560px, 92vw);
        background: rgba(255, 255, 255, 0.96); backdrop-filter: blur(12px); color: #18181b;
        padding: 5px 7px; border-radius: 14px;
        box-shadow: 0 12px 32px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.08);
        font-size: 12px; z-index: 25;
      }
      .toolbar button {
        background: transparent; border: none; color: #3f3f46; cursor: pointer;
        padding: 5px 9px; border-radius: 8px; font-size: 11.5px; font-weight: 600;
        display: inline-flex; align-items: center; gap: 4px; transition: background 120ms, color 120ms;
      }
      .toolbar button:hover { background: #f4f4f5; color: #09090b; }
      .toolbar button.danger { color: #dc2626; }
      .toolbar button.danger:hover { background: #fee2e2; color: #b91c1c; }
      .toolbar .sep { width: 1px; height: 16px; background: #e4e4e7; margin: 0 2px; }

      /* Two-tier Soft-Neumorphic Pill Bar (compact when idle, full on hover) */
      .dock {
        position: fixed; bottom: 14px; left: 50%; transform: translateX(-50%);
        pointer-events: auto; display: flex; flex-direction: column; gap: 8px;
        background: rgba(236, 237, 240, 0.92); backdrop-filter: blur(18px);
        padding: 10px 12px; border-radius: 26px;
        box-shadow: 0 18px 45px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.85), 0 0 0 1px rgba(0,0,0,0.06);
        opacity: 0.72; transition: opacity 180ms ease, transform 180ms ease;
      }
      .dock:hover { opacity: 1; transform: translateX(-50%) translateY(-2px); }
      .dock-row-top {
        position: relative; display: grid; grid-template-columns: repeat(2, 1fr);
        align-items: center; background: #d4d6db; padding: 3px; border-radius: 999px;
        box-shadow: inset 0 1px 3px rgba(0,0,0,0.12);
      }
      .seg-slider {
        position: absolute; top: 3px; left: 3px; bottom: 3px;
        width: calc((100% - 6px) / 2); border-radius: 999px;
        background: linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%);
        box-shadow: 0 2px 8px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.95);
        transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
        pointer-events: none;
      }
      .dock-seg {
        position: relative; z-index: 1; border: none; background: transparent; color: #52525b;
        padding: 5px 14px; border-radius: 999px; font-size: 12px; font-weight: 600;
        cursor: pointer; transition: color 180ms ease; white-space: nowrap; text-align: center;
      }
      .dock-seg.active { color: #18181b; }
      .dock-row-bot {
        position: relative; display: grid; grid-template-columns: repeat(4, 1fr);
        align-items: center; background: #c9ccd2;
        padding: 4px; border-radius: 999px;
        box-shadow: inset 0 2px 4px rgba(0,0,0,0.14);
      }
      .bot-slider {
        position: absolute; top: 4px; left: 4px; bottom: 4px;
        width: calc((100% - 8px) / 4); border-radius: 999px;
        background: linear-gradient(180deg, #f8f8fa 0%, #e4e5e9 100%);
        box-shadow: 0 4px 10px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.95);
        transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
        pointer-events: none;
      }
      .dock-tab {
        position: relative; z-index: 1;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        gap: 2px; min-width: 66px; padding: 7px 12px; border-radius: 999px;
        border: none; background: transparent; color: #3f3f46; cursor: pointer;
        font-size: 11px; font-weight: 600; transition: color 180ms ease;
      }
      .dock-tab:hover, .dock-tab.active { color: #09090b; }

      .popover {
        position: fixed; pointer-events: auto; display: none; flex-direction: column; gap: 10px;
        background: #ffffff; color: #18181b; padding: 14px; border-radius: 14px;
        box-shadow: 0 16px 40px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.08);
        min-width: 260px; max-width: 320px; font-size: 12px;
      }
      .icon-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
      .icon-btn {
        background: #f4f4f5; border: 1px solid #e4e4e7; color: #18181b;
        border-radius: 8px; padding: 8px; cursor: pointer;
        display: flex; align-items: center; justify-content: center;
      }
      .icon-btn:hover { background: #2563eb; color: #fff; border-color: #2563eb; }
      .field { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .field label { color: #52525b; font-weight: 500; }
      .field input, .field select {
        background: #f4f4f5; color: #18181b; border: 1px solid #d4d4d8;
        border-radius: 7px; padding: 5px 8px; font-size: 12px; width: 130px;
      }
      .dropzone {
        border: 1.5px dashed #a1a1aa; border-radius: 10px; padding: 14px;
        text-align: center; color: #52525b; cursor: pointer; background: #fafafa;
      }
      .dropzone:hover { border-color: #2563eb; color: #2563eb; background: #eff6ff; }
      .toast {
        position: fixed; bottom: 76px; right: 18px; pointer-events: auto;
        background: #18181b; color: #fafafa; padding: 10px 14px; border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.25); font-size: 12px; display: none;
      }
    </style>

    <div class="hover-box" id="hoverBox"></div>
    <div class="select-box" id="selectBox">
      <span class="badge" id="selectBadge">Element</span>
      <div id="resizeHandle" title="Drag to resize" style="position:absolute;right:-6px;bottom:-6px;width:12px;height:12px;background:#2563eb;border:2px solid #fff;border-radius:3px;cursor:nwse-resize;pointer-events:auto;box-shadow:0 1px 4px rgba(0,0,0,0.3);"></div>
    </div>

    <div class="toolbar" id="toolbar">
      <button data-act="parent" title="Parent">↑</button>
      <button data-act="child" title="Child">↓</button>
      <div class="sep"></div>
      <button data-act="text">Text &amp; Font</button>
      <button data-act="duplicate">Duplicate</button>
      <button data-act="moveUp" title="Move Earlier">◀</button>
      <button data-act="moveDown" title="Move Later">▶</button>
      <button data-act="icons">Assets / Icons</button>
      <button data-act="layout">Px &amp; Place</button>
      <button data-act="delete" class="danger">Delete</button>
    </div>

    <div class="popover" id="fontPopover" style="z-index:20;">
      <div style="font-weight:600;display:flex;justify-content:space-between;">
        <span>Website Fonts &amp; Text</span>
        <span style="opacity:.5;cursor:pointer" id="closeFonts">✕</span>
      </div>
      <div id="fontList" style="display:flex;flex-direction:column;gap:4px;max-height:170px;overflow-y:auto;padding-right:2px;"></div>
      <div class="field"><label>Size (px)</label><input id="fontSizePx" placeholder="e.g. 24px" /></div>
      <button id="inlineEditBtn" style="background:#18181b;color:#fff;border:none;padding:8px;border-radius:8px;cursor:pointer;font-weight:600;">Edit Text Inline</button>
    </div>

    <div class="popover" id="iconPopover">
      <div style="font-weight:600;display:flex;justify-content:space-between;">
        <span>Assets &amp; Icons</span>
        <span style="opacity:.5;cursor:pointer" id="closeIcons">✕</span>
      </div>
      <div class="icon-grid" id="iconGrid"></div>
      <label class="dropzone" id="assetDrop">
        Drop image/SVG here or click to replace
        <input type="file" id="assetInput" accept="image/*,.svg" style="display:none" />
      </label>
    </div>

    <div class="popover" id="layoutPopover">
      <div style="font-weight:600;display:flex;justify-content:space-between;">
        <span>Exact Px &amp; Placement</span>
        <span style="opacity:.5;cursor:pointer" id="closeLayout">✕</span>
      </div>
      <div class="field"><label>Width (px)</label><input id="layW" placeholder="e.g. 320px" /></div>
      <div class="field"><label>Height (px)</label><input id="layH" placeholder="e.g. 180px" /></div>
      <div class="field"><label>Padding (px)</label><input id="layPad" placeholder="e.g. 16px" /></div>
      <div class="field"><label>Margin (px)</label><input id="layMar" placeholder="e.g. 12px" /></div>
      <div class="field"><label>Gap (px)</label><input id="layGap" placeholder="e.g. 16px" /></div>
      <div class="field"><label>Radius (px)</label><input id="layRad" placeholder="e.g. 12px" /></div>
      <div class="field"><label>Background</label><input id="layBg" type="color" value="#111827" style="height:28px;padding:2px;cursor:pointer;" /></div>
    </div>

    <!-- Two-tier Soft-Neumorphic Pill Bar -->
    <div class="dock">
      <div class="dock-row-top">
        <div class="seg-slider" id="segSlider" style="transform:translateX(0%)"></div>
        <button class="dock-seg active" id="editOnBtn">Edit: ON</button>
        <button class="dock-seg" id="previewBtn">Preview</button>
      </div>
      <div class="dock-row-bot">
        <div class="bot-slider" id="botSlider" style="transform:translateX(0%)"></div>
        <button class="dock-tab active" id="dockAssets">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><line x1="17.5" y1="14" x2="17.5" y2="21"/><line x1="14" y1="17.5" x2="21" y2="17.5"/></svg>
          <span>Assets</span>
        </button>
        <button class="dock-tab" id="undoBtn">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>
          <span>Undo</span>
        </button>
        <button class="dock-tab" id="discardBtn">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
          <span>Discard</span>
        </button>
        <button class="dock-tab primary" id="saveBtn">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
          <span>Save</span>
        </button>
      </div>
    </div>

    <div class="toast" id="toast"></div>
    <div id="mobileFixBanner" style="position:fixed;top:16px;left:50%;transform:translateX(-50%);pointer-events:auto;display:none;align-items:center;gap:10px;background:#18181b;color:#fafafa;padding:8px 14px;border-radius:999px;box-shadow:0 12px 30px rgba(0,0,0,0.35),0 0 0 1px rgba(255,255,255,0.12);font-size:12px;font-weight:600;z-index:30;">
      <span id="mobileFixText">⚠ Found mobile UI/UX issues</span>
      <button id="mobileFixBtn" style="background:#2563eb;color:#fff;border:none;padding:5px 12px;border-radius:999px;font-size:12px;font-weight:600;cursor:pointer;">Tap to Fix</button>
      <span id="mobileFixClose" style="opacity:.6;cursor:pointer;padding:0 4px;">✕</span>
    </div>
  `;

  const $ = (id) => shadow.getElementById(id);
  const hoverBox = $('hoverBox');
  const selectBox = $('selectBox');
  const selectBadge = $('selectBadge');
  const toolbar = $('toolbar');
  const fontPopover = $('fontPopover');
  const iconPopover = $('iconPopover');
  const layoutPopover = $('layoutPopover');
  const toast = $('toast');

  function showToast(msg) {
    toast.textContent = msg;
    toast.style.display = 'block';
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => (toast.style.display = 'none'), 3200);
  }

  function getSelector(el) {
    if (!el || el === document.body) return 'body';
    if (el.id) return `#${el.id}`;
    const cls = typeof el.className === 'string' && el.className.trim()
      ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.')
      : '';
    return `${el.tagName.toLowerCase()}${cls}`;
  }

  function recordEdit(edit, undoFn) {
    state.edits.push({
      id: `sc_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      breakpoint: state.viewport,
      ...edit,
    });
    state.undoStack.push(undoFn || (() => {}));
  }

  function discardAll() {
    if (state.edits.length === 0) return showToast('No unsaved changes to discard.');
    while (state.undoStack.length > 0) {
      const fn = state.undoStack.pop();
      if (fn) fn();
    }
    state.edits = [];
    updateSelectionUI();
    showToast('Discarded all unsaved changes');
  }

  function undoLast() {
    if (state.edits.length === 0) return showToast('Nothing to undo.');
    state.edits.pop();
    const fn = state.undoStack.pop();
    if (fn) fn();
    updateSelectionUI();
    showToast('Undid last change');
  }

  function positionBox(box, el) {
    if (!el || !el.isConnected) return (box.style.display = 'none');
    const r = el.getBoundingClientRect();
    box.style.display = 'block';
    box.style.top = `${r.top}px`;
    box.style.left = `${r.left}px`;
    box.style.width = `${r.width}px`;
    box.style.height = `${r.height}px`;
  }

  function updateSelectionUI() {
    if (!state.selected || !state.enabled) {
      selectBox.style.display = 'none';
      toolbar.style.display = 'none';
      fontPopover.style.display = 'none';
      iconPopover.style.display = 'none';
      layoutPopover.style.display = 'none';
      return;
    }
    positionBox(selectBox, state.selected);
    selectBadge.textContent = getSelector(state.selected);
    const r = state.selected.getBoundingClientRect();
    toolbar.style.display = 'flex';
    toolbar.style.top = `${Math.max(8, r.top - 44)}px`;
    toolbar.style.left = `${Math.min(window.innerWidth - 480, Math.max(8, r.left))}px`;
  }

  // Populate Website Fonts with custom live-preview list
  const fontList = $('fontList');
  detectSiteFonts().forEach((f) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.style.cssText = `
      display:flex;align-items:center;justify-content:space-between;gap:8px;
      background:#f4f4f5;border:1px solid #e4e4e7;color:#18181b;
      padding:6px 10px;border-radius:8px;cursor:pointer;text-align:left;width:100%;
    `;
    item.innerHTML = `<span style="font-family:'${f}',sans-serif;font-size:13px;font-weight:600;">${f}</span><span style="font-family:'${f}',sans-serif;font-size:12px;color:#71717a;">Aa Bb</span>`;
    item.onclick = () => {
      if (!state.selected) return;
      const prev = state.selected.style.fontFamily;
      state.selected.style.setProperty('font-family', `"${f}", ${f}`, 'important');
      recordEdit({ type: 'font', selector: getSelector(state.selected), font: f }, () => (state.selected.style.fontFamily = prev));
      updateSelectionUI();
      showToast(`Font set to ${f}`);
    };
    fontList.appendChild(item);
  });
  $('fontSizePx').addEventListener('change', (e) => {
    if (!state.selected) return;
    const val = e.target.value.endsWith('px') ? e.target.value : `${e.target.value}px`;
    const prev = state.selected.style.fontSize;
    state.selected.style.fontSize = val;
    recordEdit({ type: 'style', selector: getSelector(state.selected), prop: 'fontSize', value: val }, () => (state.selected.style.fontSize = prev));
    updateSelectionUI();
  });
  $('inlineEditBtn').onclick = () => {
    fontPopover.style.display = 'none';
    startInlineEdit(state.selected);
  };

  // Populate Icons & Asset Dropzone
  const iconGrid = $('iconGrid');
  Object.entries(ICONS).forEach(([name, svg]) => {
    const btn = document.createElement('button');
    btn.className = 'icon-btn';
    btn.title = name;
    btn.innerHTML = svg;
    btn.onclick = () => {
      if (!state.selected) return showToast('Select an element first');
      const targetSvg = state.selected.tagName.toLowerCase() === 'svg' ? state.selected : state.selected.querySelector('svg');
      if (targetSvg) {
        const prev = targetSvg.cloneNode(true);
        const w = document.createElement('div');
        w.innerHTML = svg;
        const nextSvg = w.firstElementChild;
        targetSvg.replaceWith(nextSvg);
        recordEdit({ type: 'icon', selector: getSelector(state.selected), icon: name }, () => nextSvg.replaceWith(prev));
        showToast(`Swapped icon to "${name}"`);
      } else {
        const w = document.createElement('span');
        w.innerHTML = svg;
        w.style.cssText = 'display:inline-flex;align-items:center;margin-right:6px;';
        state.selected.prepend(w);
        recordEdit({ type: 'icon-insert', selector: getSelector(state.selected), icon: name }, () => w.remove());
        showToast(`Inserted "${name}" icon`);
      }
      iconPopover.style.display = 'none';
      updateSelectionUI();
    };
    iconGrid.appendChild(btn);
  });

  function handleAssetFile(file) {
    if (!file || !state.selected) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = document.createElement('img');
      img.src = reader.result;
      img.style.cssText = 'max-width:100%;height:auto;border-radius:8px;';
      const prev = state.selected.innerHTML;
      state.selected.innerHTML = '';
      state.selected.appendChild(img);
      recordEdit({ type: 'asset-replace', selector: getSelector(state.selected), fileName: file.name }, () => (state.selected.innerHTML = prev));
      iconPopover.style.display = 'none';
      updateSelectionUI();
      showToast(`Replaced with ${file.name}`);
    };
    reader.readAsDataURL(file);
  }
  $('assetInput').addEventListener('change', (e) => handleAssetFile(e.target.files[0]));
  $('assetDrop').addEventListener('dragover', (e) => e.preventDefault());
  $('assetDrop').addEventListener('drop', (e) => {
    e.preventDefault();
    handleAssetFile(e.dataTransfer.files[0]);
  });

  // Hold & Drag to Reorder Siblings OR Place Anywhere on Empty Space
  let justDragged = false;
  document.addEventListener('mousedown', (e) => {
    if (!state.enabled || e.target === host || host.contains(e.target) || e.target.isContentEditable) return;
    if (e.button !== 0) return;
    const el = e.target;
    const startX = e.clientX, startY = e.clientY;
    const baseLeft = parseFloat(el.style.left) || 0;
    const baseTop = parseFloat(el.style.top) || 0;
    const prevPos = el.style.position;
    let active = false;
    let reordered = false;
    const prevUserSelect = document.body.style.userSelect;

    const onMove = (mv) => {
      const dx = mv.clientX - startX;
      const dy = mv.clientY - startY;
      if (!active && (Math.abs(dx) > 4 || Math.abs(dy) > 4)) {
        active = true;
        state.dragging = el;
        document.body.style.userSelect = 'none';
        el.style.opacity = '0.65';
        el.style.outline = '2px solid #2563eb';
        el.style.cursor = 'grabbing';
        if (!el.style.position || el.style.position === 'static') {
          el.style.position = 'relative';
        }
      }
      if (!active) return;

      el.style.pointerEvents = 'none';
      const under = document.elementFromPoint(mv.clientX, mv.clientY);
      el.style.pointerEvents = '';

      if (under && under !== el && under.parentElement === el.parentElement) {
        const r = under.getBoundingClientRect();
        const before = mv.clientX < r.left + r.width / 2 || mv.clientY < r.top + r.height / 2;
        if (before) under.before(el);
        else under.after(el);
        el.style.left = `${baseLeft}px`;
        el.style.top = `${baseTop}px`;
        reordered = true;
      } else {
        el.style.left = `${baseLeft + dx}px`;
        el.style.top = `${baseTop + dy}px`;
      }
      updateSelectionUI();
    };

    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      document.body.style.userSelect = prevUserSelect;
      if (active) {
        justDragged = true;
        setTimeout(() => (justDragged = false), 50);
        el.style.opacity = '';
        el.style.outline = '';
        el.style.cursor = '';
        state.dragging = null;
        state.selected = el;
        updateSelectionUI();
        const finalLeft = el.style.left;
        const finalTop = el.style.top;
        recordEdit(
          { type: reordered ? 'reorder-drag' : 'move-px', selector: getSelector(el), left: finalLeft, top: finalTop },
          () => {
            el.style.position = prevPos;
            el.style.left = baseLeft ? `${baseLeft}px` : '';
            el.style.top = baseTop ? `${baseTop}px` : '';
          }
        );
        showToast(reordered ? 'Reordered element' : `Moved to (${finalLeft}, ${finalTop})`);
      }
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, true);

  document.addEventListener('mousemove', (e) => {
    if (!state.enabled || state.dragging || e.target === host || host.contains(e.target)) return;
    positionBox(hoverBox, e.target);
  }, true);

  document.addEventListener('click', (e) => {
    if (justDragged) { e.preventDefault(); e.stopPropagation(); return; }
    if (!state.enabled || e.target === host || host.contains(e.target) || e.target.isContentEditable) return;
    e.preventDefault();
    e.stopPropagation();
    state.selected = e.target;
    updateSelectionUI();
  }, true);

  document.addEventListener('dblclick', (e) => {
    if (!state.enabled || e.target === host || host.contains(e.target)) return;
    e.preventDefault();
    e.stopPropagation();
    startInlineEdit(e.target);
  }, true);

  function startInlineEdit(el) {
    if (!el) return;
    const oldText = el.innerText;
    el.contentEditable = 'true';
    el.focus();
    const finish = (commit) => {
      el.contentEditable = 'false';
      el.removeEventListener('blur', onBlur);
      el.removeEventListener('keydown', onKey);
      if (commit && el.innerText !== oldText) {
        const newText = el.innerText;
        recordEdit({ type: 'text', selector: getSelector(el), oldText, newText }, () => (el.innerText = oldText));
        showToast('Text updated');
      } else if (!commit) {
        el.innerText = oldText;
      }
      updateSelectionUI();
    };
    const onBlur = () => finish(true);
    const onKey = (ev) => {
      if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); finish(true); }
      else if (ev.key === 'Escape') { ev.preventDefault(); finish(false); }
    };
    el.addEventListener('blur', onBlur);
    el.addEventListener('keydown', onKey);
  }

  function openPopover(pop) {
    [fontPopover, iconPopover, layoutPopover].forEach((p) => {
      if (p !== pop) p.style.display = 'none';
    });
    pop.style.display = pop.style.display === 'flex' ? 'none' : 'flex';
    pop.style.top = `${parseFloat(toolbar.style.top || 80) + 42}px`;
    pop.style.left = toolbar.style.left || '24px';
  }

  toolbar.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn || !state.selected) return;
    const act = btn.dataset.act;
    const el = state.selected;

    if (act === 'parent' && el.parentElement && el.parentElement !== document.body) {
      state.selected = el.parentElement;
      updateSelectionUI();
    } else if (act === 'child' && el.firstElementChild) {
      state.selected = el.firstElementChild;
      updateSelectionUI();
    } else if (act === 'text') {
      openPopover(fontPopover);
    } else if (act === 'duplicate') {
      const clone = el.cloneNode(true);
      el.after(clone);
      recordEdit({ type: 'duplicate', selector: getSelector(el), html: el.outerHTML.slice(0, 300) }, () => clone.remove());
      state.selected = clone;
      updateSelectionUI();
      showToast('Duplicated element');
    } else if (act === 'delete') {
      const parent = el.parentElement, next = el.nextSibling, sel = getSelector(el);
      recordEdit({ type: 'delete', selector: sel, html: el.outerHTML.slice(0, 300) }, () => parent.insertBefore(el, next));
      el.remove();
      state.selected = null;
      updateSelectionUI();
      showToast(`Deleted ${sel}`);
    } else if (act === 'moveUp' && el.previousElementSibling) {
      const prev = el.previousElementSibling;
      prev.before(el);
      recordEdit({ type: 'reorder', direction: 'earlier', selector: getSelector(el) }, () => prev.after(el));
      updateSelectionUI();
    } else if (act === 'moveDown' && el.nextElementSibling) {
      const next = el.nextElementSibling;
      next.after(el);
      recordEdit({ type: 'reorder', direction: 'later', selector: getSelector(el) }, () => next.before(el));
      updateSelectionUI();
    } else if (act === 'icons') {
      openPopover(iconPopover);
    } else if (act === 'layout') {
      openPopover(layoutPopover);
    }
  });

  $('closeFonts').onclick = () => (fontPopover.style.display = 'none');
  $('closeIcons').onclick = () => (iconPopover.style.display = 'none');
  $('closeLayout').onclick = () => (layoutPopover.style.display = 'none');

  const bindPx = (id, prop) => {
    $(id).addEventListener('change', (e) => {
      if (!state.selected) return;
      const el = state.selected;
      const raw = e.target.value.trim();
      const val = raw && !isNaN(raw) ? `${raw}px` : raw;
      const prev = el.style[prop];
      el.style[prop] = val;
      recordEdit({ type: 'style', selector: getSelector(el), prop, value: val }, () => (el.style[prop] = prev));
      updateSelectionUI();
    });
  };
  bindPx('layW', 'width');
  bindPx('layH', 'height');
  bindPx('layPad', 'padding');
  bindPx('layMar', 'margin');
  bindPx('layGap', 'gap');
  bindPx('layRad', 'borderRadius');
  $('layBg').addEventListener('input', (e) => {
    if (!state.selected) return;
    const el = state.selected;
    const prev = el.style.backgroundColor;
    el.style.setProperty('background-color', e.target.value, 'important');
    recordEdit({ type: 'style', selector: getSelector(el), prop: 'backgroundColor', value: e.target.value }, () => (el.style.backgroundColor = prev));
    updateSelectionUI();
  });

  // Dock buttons
  const segSlider = $('segSlider');
  const botSlider = $('botSlider');
  function moveSlider(idx, activeBtn) {
    segSlider.style.transform = `translateX(${idx * 100}%)`;
    [$('editOnBtn'), $('previewBtn')].forEach((b) => b.classList.remove('active'));
    activeBtn.classList.add('active');
  }
  function moveBotSlider(idx, activeBtn) {
    botSlider.style.transform = `translateX(${idx * 100}%)`;
    [$('dockAssets'), $('undoBtn'), $('discardBtn'), $('saveBtn')].forEach((b) => b.classList.remove('active'));
    activeBtn.classList.add('active');
  }

  $('editOnBtn').onclick = () => {
    state.enabled = true;
    moveSlider(0, $('editOnBtn'));
    updateSelectionUI();
  };
  $('previewBtn').onclick = () => {
    state.enabled = false;
    moveSlider(1, $('previewBtn'));
    hoverBox.style.display = 'none';
    updateSelectionUI();
  };
  $('undoBtn').onclick = () => { moveBotSlider(1, $('undoBtn')); undoLast(); };
  $('discardBtn').onclick = () => { moveBotSlider(2, $('discardBtn')); discardAll(); };
  $('dockAssets').onclick = () => { moveBotSlider(0, $('dockAssets')); openPopover(iconPopover); };

  async function saveToCode() {
    if (state.edits.length === 0) return showToast('No pending edits to save.');
    try {
      const res = await fetch('/__touchup/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-touchup-token': TOKEN },
        body: JSON.stringify({ edits: state.edits }),
      });
      const data = await res.json();
      if (data.ok) {
        const written = data.results.filter((r) => r.status === 'written').length;
        const queued = data.results.filter((r) => r.status === 'queued').length;
        state.edits = [];
        state.undoStack = [];
        showToast(
          queued > 0
            ? `Saved! ${written} written, ${queued} queued — type "apply changes" in Antigravity.`
            : `Saved! ${written} written to source.`
        );
      } else {
        showToast(`Save failed: ${data.error || 'unknown error'}`);
      }
    } catch (err) {
      showToast(`Save failed: ${err.message}`);
    }
  }

  // Smart Resize / Scale Handle on selected element
  $('resizeHandle').addEventListener('mousedown', (e) => {
    if (!state.selected) return;
    e.preventDefault();
    e.stopPropagation();
    const el = state.selected;
    const startX = e.clientX, startY = e.clientY;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const isTextOrTab = /^(H[1-6]|P|SPAN|A|LABEL|BUTTON)$/.test(el.tagName) || el.getAttribute('role') === 'tab';

    if (isTextOrTab) {
      const startFs = parseFloat(cs.fontSize) || 16;
      const prevFs = el.style.fontSize;
      const onMove = (mv) => {
        const delta = (mv.clientX - startX + (mv.clientY - startY)) * 0.25;
        const nextFs = Math.max(10, Math.min(96, Math.round(startFs + delta)));
        el.style.setProperty('font-size', `${nextFs}px`, 'important');
        updateSelectionUI();
      };
      const onUp = () => {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
        recordEdit(
          { type: 'style', selector: getSelector(el), prop: 'fontSize', value: el.style.fontSize },
          () => { el.style.fontSize = prevFs; }
        );
        showToast(`Font size: ${el.style.fontSize}`);
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    } else {
      const prevW = el.style.width, prevH = el.style.height;
      const onMove = (mv) => {
        el.style.width = `${Math.max(40, Math.round(r.width + (mv.clientX - startX)))}px`;
        el.style.height = `${Math.max(24, Math.round(r.height + (mv.clientY - startY)))}px`;
        updateSelectionUI();
      };
      const onUp = () => {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
        recordEdit(
          { type: 'resize', selector: getSelector(el), width: el.style.width, height: el.style.height },
          () => { el.style.width = prevW; el.style.height = prevH; }
        );
        showToast(`Resized to ${el.style.width} × ${el.style.height}`);
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    }
  });

  $('saveBtn').onclick = () => { moveBotSlider(3, $('saveBtn')); saveToCode(); };
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') { e.preventDefault(); saveToCode(); }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) { e.preventDefault(); undoLast(); }
  });
  window.addEventListener('scroll', updateSelectionUI, true);
  window.addEventListener('resize', updateSelectionUI);
})();
