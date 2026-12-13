/**
 * Zero-dependency interactive parameter HUD & PNG/WebM exporter for shader-garden.
 */

export function createHud({
  title,
  subtitle = "",
  canvas,
  controls = [],
  palettes = [],
  initialPalette = 0,
  onChange = () => {},
  onReseed = null,
  onTogglePause = null,
}) {
  const style = document.createElement("style");
  style.textContent = `
    .sg-topbar {
      position: fixed; top: 16px; left: 16px; right: 16px; z-index: 40;
      display: flex; justify-content: space-between; align-items: center; pointer-events: none;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif;
      font-variant-numeric: tabular-nums;
    }
    .sg-pill {
      pointer-events: auto; display: inline-flex; align-items: center; gap: 8px;
      height: 32px; padding: 0 12px; border-radius: 8px; text-decoration: none;
      background: rgba(17, 19, 26, 0.82); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(226, 232, 240, 0.1); color: #e2e8f0; font-size: 12px; font-weight: 500;
      cursor: pointer; transition: border-color 0.15s;
    }
    .sg-pill:hover { border-color: rgba(226, 232, 240, 0.24); }
    .sg-fps { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; color: #8b98ad; }
    .sg-hud {
      position: fixed; bottom: 16px; right: 16px; z-index: 40; width: 272px;
      padding: 16px; border-radius: 12px;
      background: rgba(17, 19, 26, 0.84); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(226, 232, 240, 0.1); color: #e2e8f0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif; font-size: 12px;
      font-variant-numeric: tabular-nums;
    }
    .sg-hud.sg-hidden { display: none; }
    .sg-hud h3 { margin: 0 0 4px; font-size: 13px; font-weight: 500; }
    .sg-hud p { margin: 0 0 12px; color: #8b98ad; font-size: 12px; }
    .sg-row { display: flex; flex-direction: column; gap: 4px; margin-bottom: 12px; }
    .sg-row label { display: flex; justify-content: space-between; color: #cbd5e1; font-size: 12px; }
    .sg-row span { font-family: ui-monospace, monospace; color: #e2e8f0; }
    .sg-row input[type="range"] { width: 100%; accent-color: #e2e8f0; cursor: pointer; }
    .sg-row select {
      width: 100%; height: 32px; padding: 0 8px; border-radius: 8px; border: 1px solid rgba(226,232,240,0.12);
      background: #0b0d12; color: #e2e8f0; font-size: 12px;
    }
    .sg-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 8px; }
    .sg-btn {
      height: 32px; padding: 0 8px; border-radius: 8px; border: 1px solid rgba(226,232,240,0.12);
      background: rgba(255,255,255,0.04); color: #e2e8f0; font-size: 12px; font-weight: 500;
      cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    }
    .sg-btn:hover { background: rgba(255,255,255,0.1); }
    .sg-btn.recording::before {
      content: ""; width: 6px; height: 6px; border-radius: 50%; background: #f87171; display: inline-block;
    }
  `;
  document.head.appendChild(style);

  const topbar = document.createElement("div");
  topbar.className = "sg-topbar";
  topbar.innerHTML = `
    <a class="sg-pill" href="../index.html">← Gallery</a>
    <div style="display:flex;gap:8px;align-items:center;">
      <span class="sg-pill sg-fps" id="sgFps">-- FPS</span>
      <button class="sg-pill" id="sgHudToggle" type="button" title="Toggle HUD (H)">HUD</button>
    </div>
  `;
  document.body.appendChild(topbar);

  const hud = document.createElement("aside");
  hud.className = "sg-hud";
  hud.innerHTML = `<h3>${title}</h3>${subtitle ? `<p>${subtitle}</p>` : ""}<div id="sgControls"></div>`;
  document.body.appendChild(hud);

  const ctrlBox = hud.querySelector("#sgControls");
  const state = { palette: initialPalette };

  if (palettes.length) {
    const row = document.createElement("div");
    row.className = "sg-row";
    const sel = document.createElement("select");
    palettes.forEach((p, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = p.name;
      if (idx === initialPalette) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.addEventListener("change", () => {
      state.palette = Number(sel.value);
      onChange("palette", state.palette, state);
    });
    const lbl = document.createElement("label");
    lbl.textContent = "Palette";
    row.append(lbl, sel);
    ctrlBox.appendChild(row);
  }

  for (const c of controls) {
    state[c.key] = c.value;
    const row = document.createElement("div");
    row.className = "sg-row";
    const lbl = document.createElement("label");
    const valSpan = document.createElement("span");
    valSpan.textContent = String(c.value);
    lbl.append(document.createTextNode(c.label), valSpan);

    const input = document.createElement("input");
    input.type = "range";
    input.min = String(c.min);
    input.max = String(c.max);
    input.step = String(c.step ?? 0.01);
    input.value = String(c.value);
    input.addEventListener("input", () => {
      const num = Number(input.value);
      state[c.key] = num;
      valSpan.textContent = String(num);
      onChange(c.key, num, state);
    });
    row.append(lbl, input);
    ctrlBox.appendChild(row);
  }

  const actions = document.createElement("div");
  actions.className = "sg-actions";

  if (onTogglePause) {
    const pauseBtn = document.createElement("button");
    pauseBtn.className = "sg-btn";
    pauseBtn.type = "button";
    pauseBtn.textContent = "Pause (Space)";
    pauseBtn.addEventListener("click", () => {
      const paused = onTogglePause();
      pauseBtn.textContent = paused ? "Play (Space)" : "Pause (Space)";
    });
    actions.appendChild(pauseBtn);
  }

  if (onReseed) {
    const seedBtn = document.createElement("button");
    seedBtn.className = "sg-btn";
    seedBtn.type = "button";
    seedBtn.textContent = "Reseed (R)";
    seedBtn.addEventListener("click", () => onReseed());
    actions.appendChild(seedBtn);
  }

  const pngBtn = document.createElement("button");
  pngBtn.className = "sg-btn";
  pngBtn.type = "button";
  pngBtn.textContent = "Export PNG";
  pngBtn.addEventListener("click", () => {
    const target = typeof canvas === "function" ? canvas() : canvas;
    if (!target) return;
    const a = document.createElement("a");
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    a.href = target.toDataURL("image/png");
    a.click();
  });
  actions.appendChild(pngBtn);

  const webmBtn = document.createElement("button");
  webmBtn.className = "sg-btn";
  webmBtn.type = "button";
  webmBtn.textContent = "Record WebM";
  let recorder = null;
  webmBtn.addEventListener("click", () => {
    if (recorder && recorder.state === "recording") {
      recorder.stop();
      return;
    }
    const target = typeof canvas === "function" ? canvas() : canvas;
    if (!target || typeof target.captureStream !== "function" || typeof MediaRecorder === "undefined") {
      webmBtn.textContent = "WebM unsupported";
      return;
    }
    const chunks = [];
    const stream = target.captureStream(60);
    const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9") ? "video/webm;codecs=vp9" : "video/webm";
    recorder = new MediaRecorder(stream, { mimeType: mime });
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: "video/webm" });
      const a = document.createElement("a");
      a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.webm`;
      a.href = URL.createObjectURL(blob);
      a.click();
      webmBtn.classList.remove("recording");
      webmBtn.textContent = "Record WebM";
    };
    recorder.start();
    webmBtn.classList.add("recording");
    webmBtn.textContent = "Stop Rec";
  });
  actions.appendChild(webmBtn);
  ctrlBox.appendChild(actions);

  const toggleBtn = topbar.querySelector("#sgHudToggle");
  toggleBtn.addEventListener("click", () => hud.classList.toggle("sg-hidden"));
  window.addEventListener("keydown", (e) => {
    if (e.target && ["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName)) return;
    if (e.key === "h" || e.key === "H") hud.classList.toggle("sg-hidden");
    if (e.key === " " && onTogglePause) {
      e.preventDefault();
      const pauseBtn = actions.querySelector("button");
      if (pauseBtn) pauseBtn.click();
    }
    if ((e.key === "r" || e.key === "R") && onReseed) onReseed();
  });

  const fpsEl = topbar.querySelector("#sgFps");
  let frames = 0;
  let lastFpsTime = performance.now();
  function tickFps(extra = "") {
    frames += 1;
    const now = performance.now();
    if (now - lastFpsTime >= 500) {
      const fps = Math.round((frames * 1000) / (now - lastFpsTime));
      fpsEl.textContent = extra ? `${fps} FPS · ${extra}` : `${fps} FPS`;
      frames = 0;
      lastFpsTime = now;
    }
  }

  return { state, tickFps };
}
