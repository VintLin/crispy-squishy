import { StrictMode, useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { FINISH_MODES, INCLUSION_MODES, SQUISHY_CATALOG } from "./catalog";
import { SoundEngine } from "./soundEngine";
import { SquishyStage } from "./squishyStage";
import "./styles.css";

function ShapeGlyph({ id }) {
  if (id === "sugar-cube") {
    return (
      <svg viewBox="0 0 64 48" aria-hidden="true" className="shape-thumbnail">
        <defs>
          <linearGradient id="g-cube-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#baf1fc" />
            <stop offset="100%" stopColor="#7ad9ec" />
          </linearGradient>
          <linearGradient id="g-cube-left" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#65cce2" />
            <stop offset="100%" stopColor="#41acc5" />
          </linearGradient>
          <linearGradient id="g-cube-right" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#47b3cc" />
            <stop offset="100%" stopColor="#2e8fa8" />
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="42" rx="19" ry="4" fill="rgba(40,35,55,0.11)" />
        {/* 3/4 isometric rounded cube */}
        <path d="M13 17 Q32 7 51 17 Q53 18 52 20 L34 28 Q32 29 30 28 L12 20 Q11 18 13 17 Z" fill="url(#g-cube-top)" />
        <path d="M12 19.5 L31 28.2 L31 41.5 Q31 42.5 29.5 42 L13.5 34.5 Q12 33.5 12 31.5 Z" fill="url(#g-cube-left)" />
        <path d="M52 19.5 L31 28.2 L31 41.5 Q31 42.5 32.5 42 L50.5 34.5 Q52 33.5 52 31.5 Z" fill="url(#g-cube-right)" />
        {/* Specular highlight + delicate crack accent */}
        <path d="M21 15 Q31 11 40 15" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.78" />
        <path d="M31 28 L35 23 L41 21" fill="none" stroke="#eefcff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
      </svg>
    );
  }
  if (id === "berry-drop") {
    return (
      <svg viewBox="0 0 64 48" aria-hidden="true" className="shape-thumbnail">
        <defs>
          <radialGradient id="g-drop" cx="38%" cy="34%" r="68%">
            <stop offset="0%" stopColor="#ffb7c9" />
            <stop offset="48%" stopColor="#f27a96" />
            <stop offset="100%" stopColor="#c94b6b" />
          </radialGradient>
        </defs>
        <ellipse cx="32" cy="42.5" rx="15" ry="3.6" fill="rgba(40,35,55,0.12)" />
        <path d="M32 5 C28 13 16 21 16 30.5 C16 38.5 23 42.5 32 42.5 C41 42.5 48 38.5 48 30.5 C48 21 36 13 32 5 Z" fill="url(#g-drop)" />
        <path d="M24.5 23.5 C21.5 28.5 22.5 34 26.5 36.2" fill="none" stroke="#fff3f7" strokeWidth="3.2" strokeLinecap="round" opacity="0.82" />
        <circle cx="27.5" cy="18.5" r="2" fill="#ffffff" opacity="0.75" />
      </svg>
    );
  }
  if (id === "cheese-wedge") {
    return (
      <svg viewBox="0 0 64 48" aria-hidden="true" className="shape-thumbnail">
        <defs>
          <linearGradient id="g-ch-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffec99" />
            <stop offset="100%" stopColor="#f5c542" />
          </linearGradient>
          <linearGradient id="g-ch-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f2aa24" />
            <stop offset="100%" stopColor="#d48011" />
          </linearGradient>
        </defs>
        <ellipse cx="34" cy="41.5" rx="22" ry="4" fill="rgba(40,35,55,0.11)" />
        {/* Proper 3D isometric triangular wedge: top face + front vertical face */}
        <path d="M9 24 L37 9 L55 21 L55 37 L9 39 Z" fill="url(#g-ch-front)" stroke="#c7750e" strokeWidth="0.6" strokeLinejoin="round" />
        <path d="M9 24 L37 9 L55 21 L9 24 Z" fill="url(#g-ch-top)" />
        {/* Crisp top-edge highlight along front ridge */}
        <path d="M10.5 23.9 L53.5 21.1" fill="none" stroke="#fff5cc" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
        {/* Perspective-foreshortened hole on top face */}
        <ellipse cx="35" cy="17.5" rx="4.6" ry="2.2" transform="rotate(-10 35 17.5)" fill="#d68b19" />
        <ellipse cx="35.3" cy="17.9" rx="3.5" ry="1.4" transform="rotate(-10 35.3 17.9)" fill="#e8a42b" />
        {/* 3D recessed holes on front face (dark upper shadow + lighter lower rim) */}
        <circle cx="21.5" cy="31" r="4.2" fill="#ba6a0c" />
        <circle cx="22.1" cy="31.7" r="3.4" fill="#d98718" />
        <circle cx="38.5" cy="30" r="5" fill="#ba6a0c" />
        <circle cx="39.2" cy="30.8" r="4.1" fill="#d98718" />
        <circle cx="49" cy="27.5" r="2.4" fill="#ba6a0c" />
        <circle cx="49.4" cy="27.9" r="1.9" fill="#d98718" />
      </svg>
    );
  }
  if (id === "caramel-pudding") {
    return (
      <svg viewBox="0 0 64 48" aria-hidden="true" className="shape-thumbnail">
        <defs>
          <linearGradient id="g-pud-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff0a8" />
            <stop offset="60%" stopColor="#f5c95d" />
            <stop offset="100%" stopColor="#dfa436" />
          </linearGradient>
          <linearGradient id="g-pud-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d97a2b" />
            <stop offset="100%" stopColor="#9e4914" />
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="41.5" rx="20" ry="4" fill="rgba(40,35,55,0.11)" />
        {/* 3D tapered pudding body */}
        <path d="M13 36.5 L18.5 16 Q32 10 45.5 16 L51 36.5 Q32 43.5 13 36.5 Z" fill="url(#g-pud-body)" />
        {/* Glossy caramel dome cap with scalloped drips */}
        <path d="M18.2 17.5 C19.5 10.5 44.5 10.5 45.8 17.5 C44 21.5 40 18.5 37.5 21.5 C34.5 24.2 31.5 19.5 28.5 22 C25.5 24 22.5 19.5 19.8 21 C18.5 20 18 19 18.2 17.5 Z" fill="url(#g-pud-top)" />
        <ellipse cx="28.5" cy="14.5" rx="6.5" ry="2.2" fill="#ffe1b0" opacity="0.65" />
      </svg>
    );
  }
  if (id === "kitty-paw") {
    return (
      <svg viewBox="0 0 64 48" aria-hidden="true" className="shape-thumbnail">
        <defs>
          <radialGradient id="g-paw-base" cx="42%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#ffdbe5" />
            <stop offset="65%" stopColor="#f4acc0" />
            <stop offset="100%" stopColor="#da7e98" />
          </radialGradient>
        </defs>
        <ellipse cx="32" cy="42" rx="18" ry="3.8" fill="rgba(40,35,55,0.11)" />
        {/* Four 3D rounded toes */}
        <ellipse cx="16.5" cy="21" rx="5.6" ry="6.8" transform="rotate(-18 16.5 21)" fill="url(#g-paw-base)" />
        <ellipse cx="26.5" cy="14" rx="5.8" ry="7.2" transform="rotate(-7 26.5 14)" fill="url(#g-paw-base)" />
        <ellipse cx="37.5" cy="14" rx="5.8" ry="7.2" transform="rotate(7 37.5 14)" fill="url(#g-paw-base)" />
        <ellipse cx="47.5" cy="21" rx="5.6" ry="6.8" transform="rotate(18 47.5 21)" fill="url(#g-paw-base)" />
        {/* Plump main palm */}
        <path d="M16 32 C16 23 24 20 32 20 C40 20 48 23 48 32 C48 39.5 41 42 32 42 C23 42 16 39.5 16 32 Z" fill="url(#g-paw-base)" />
        {/* Soft inner toe cushions + palm cushion */}
        <ellipse cx="16.8" cy="21.5" rx="3" ry="3.8" transform="rotate(-18 16.8 21.5)" fill="#ff85a6" opacity="0.72" />
        <ellipse cx="26.6" cy="14.6" rx="3.1" ry="4" transform="rotate(-7 26.6 14.6)" fill="#ff85a6" opacity="0.72" />
        <ellipse cx="37.4" cy="14.6" rx="3.1" ry="4" transform="rotate(7 37.4 14.6)" fill="#ff85a6" opacity="0.72" />
        <ellipse cx="47.2" cy="21.5" rx="3" ry="3.8" transform="rotate(18 47.2 21.5)" fill="#ff85a6" opacity="0.72" />
        <path d="M23.5 33.5 C23.5 28.5 27.5 26 32 26 C36.5 26 40.5 28.5 40.5 33.5 C40.5 37 36.8 38.2 32 37.4 C27.2 38.2 23.5 37 23.5 33.5 Z" fill="#ff85a6" opacity="0.78" />
        <ellipse cx="29" cy="29.5" rx="3.5" ry="1.4" fill="#ffffff" opacity="0.55" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 48" aria-hidden="true" className="shape-thumbnail">
      <defs>
        <radialGradient id="g-taro" cx="38%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#d6c8ff" />
          <stop offset="52%" stopColor="#a388f0" />
          <stop offset="100%" stopColor="#7758cc" />
        </radialGradient>
      </defs>
      <ellipse cx="32" cy="41.5" rx="20" ry="4" fill="rgba(40,35,55,0.12)" />
      <ellipse cx="32" cy="26.5" rx="22" ry="15.5" fill="url(#g-taro)" />
      <ellipse cx="25" cy="18" rx="9" ry="3.8" transform="rotate(-12 25 18)" fill="#ffffff" opacity="0.5" />
      <ellipse cx="20.5" cy="29.5" rx="3.2" ry="1.5" fill="#f79cb8" opacity="0.75" />
      <ellipse cx="43.5" cy="29.5" rx="3.2" ry="1.5" fill="#f79cb8" opacity="0.75" />
      <circle cx="25" cy="27" r="2.1" fill="#2e233b" />
      <circle cx="39" cy="27" r="2.1" fill="#2e233b" />
      <circle cx="24.3" cy="26.3" r="0.7" fill="#ffffff" />
      <circle cx="38.3" cy="26.3" r="0.7" fill="#ffffff" />
      <path d="M29.2 30 Q32 33 34.8 30" fill="none" stroke="#2e233b" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

const THEME_STORAGE_KEY = "crispy-squishy:theme";

function loadInitialIsDark() {
  try {
    const datasetTheme = document.documentElement.dataset.theme;
    if (datasetTheme === "dark" || datasetTheme === "light") {
      return datasetTheme === "dark";
    }
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") {
      return saved === "dark";
    }
    return Boolean(
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
    );
  } catch {
    return false;
  }
}

function Icon({ name }) {
  const paths = {
    back: "m12 19-7-7 7-7M19 12H5",
    moon: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",
    sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41",
    volume: "M11 5 6 9H2v6h4l5 4V5Zm4.54 3.46a5 5 0 0 1 0 7.07m3.53-10.6a10 10 0 0 1 0 14.14",
    mute: "M11 5 6 9H2v6h4l5 4V5Zm11 4-6 6m0-6 6 6",
    fullscreen: "M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3",
    minimize: "M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3",
    reset: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8m0-5v5h5",
    rotate: "M21 12c0 1.66-4 3-9 3s-9-1.34-9-3 4-3 9-3c2.5 0 4.76.34 6.39.89M16 7l3 2.89L16 12.5",
    github:
      "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4M9 18c-4.51 2-5-2-7-2",
  };

  return (
    <svg aria-hidden="true" className="icon" viewBox="0 0 24 24" fill="none">
      <path d={paths[name]} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  );
}

function App() {
  const [itemId, setItemId] = useState(SQUISHY_CATALOG[0].id);
  const [mode, setMode] = useState("crispy");
  const [inclusion, setInclusion] = useState("beads");
  const [status, setStatus] = useState("idle");
  const [isDark, setIsDark] = useState(loadInitialIsDark);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const simulationRef = useRef(null);
  const soundRef = useRef(null);
  const soundEnabledRef = useRef(soundEnabled);
  const isInteractingRef = useRef(false);
  const activePointerIdRef = useRef(null);

  const selectedItem = SQUISHY_CATALOG.find((item) => item.id === itemId) ?? SQUISHY_CATALOG[0];

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
    if (!soundRef.current) return;
    if (!soundEnabled) {
      void soundRef.current.disable();
      if (simulationRef.current) {
        simulationRef.current.soundFeedback = undefined;
        simulationRef.current.onCrack = undefined;
      }
    }
  }, [soundEnabled]);

  const ensureSound = useCallback(async () => {
    if (!soundEnabledRef.current) return;
    if (!soundRef.current) {
      soundRef.current = new SoundEngine();
    }
    const sound = soundRef.current;
    sound.setMode(mode);
    sound.resume();
    if (!sound.enabled) {
      const ready = await sound.enable();
      if (ready && simulationRef.current) {
        simulationRef.current.soundFeedback = (pressure) => sound.update(pressure);
        simulationRef.current.onCrack = (count) => sound.triggerCrack(count);
        simulationRef.current.onMicroCreak = () => sound.triggerMicroCreak();
        simulationRef.current.onMergedChange = (ratio) => sound.setMergedRatio(ratio);
      }
    } else if (simulationRef.current && !simulationRef.current.soundFeedback) {
      simulationRef.current.soundFeedback = (pressure) => sound.update(pressure);
      simulationRef.current.onCrack = (count) => sound.triggerCrack(count);
      simulationRef.current.onMicroCreak = () => sound.triggerMicroCreak();
      simulationRef.current.onMergedChange = (ratio) => sound.setMergedRatio(ratio);
    }
  }, [mode]);

  const handlePointerDown = (event) => {
    if (event.button !== 0) return;
    void ensureSound();
    const started = simulationRef.current?.pointerDown(event.clientX, event.clientY);
    if (!started) return;
    activePointerIdRef.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    isInteractingRef.current = true;
  };

  const handlePointerMove = (event) => {
    if (!isInteractingRef.current || activePointerIdRef.current !== event.pointerId) return;
    simulationRef.current?.pointerMove(event.clientX, event.clientY);
  };

  const handlePointerUp = (event) => {
    if (activePointerIdRef.current !== event.pointerId) return;
    activePointerIdRef.current = null;
    isInteractingRef.current = false;
    simulationRef.current?.pointerUp();
  };

  const handleKeyDown = (event) => {
    if ((event.key === " " || event.key === "Enter") && !event.repeat && !isInteractingRef.current) {
      event.preventDefault();
      void ensureSound();
      isInteractingRef.current = true;
      simulationRef.current?.beginStandardPress();
    } else if (event.key === "Escape") {
      simulationRef.current?.reset();
    }
  };

  const handleKeyUp = (event) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      isInteractingRef.current = false;
      simulationRef.current?.pointerUp();
    }
  };

  const reset = useCallback(() => {
    isInteractingRef.current = false;
    activePointerIdRef.current = null;
    simulationRef.current?.reset();
  }, []);

  const rotate = useCallback(() => {
    simulationRef.current?.rotate();
  }, []);

  const toggleFullscreen = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    await document.documentElement.requestFullscreen?.();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return undefined;

    const simulation = new SquishyStage(canvas, selectedItem, mode, inclusion, setStatus);
    simulation.setTheme(isDark);
    simulationRef.current = simulation;

    const resize = () => {
      const bounds = stage.getBoundingClientRect();
      simulation.resize(bounds.width, bounds.height);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    resize();

    let animationFrame;
    let previousTime = performance.now();
    const render = (time) => {
      const delta = (time - previousTime) / 1000;
      previousTime = time;
      simulation.update(delta);
      animationFrame = requestAnimationFrame(render);
    };
    animationFrame = requestAnimationFrame(render);

    const onVisibility = () => {
      if (document.hidden) {
        soundRef.current?.quiet();
        simulation.pointerUp();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      soundRef.current?.quiet();
      simulation.dispose();
      if (simulationRef.current === simulation) {
        simulationRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    simulationRef.current?.setConfig(selectedItem, mode, inclusion);
    soundRef.current?.setMode(mode);
  }, [selectedItem, mode, inclusion]);

  useEffect(() => {
    simulationRef.current?.setTheme(isDark);
    const theme = isDark ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("dark", isDark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", isDark ? "#050505" : "#ffffff");
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in private browsing modes
    }
  }, [isDark]);

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  return (
    <main className={`app-shell ${isDark ? "is-dark" : ""}`}>
      <section ref={stageRef} className={`stage-shell status-${status}`}>
        <canvas
          ref={canvasRef}
          className="stage-surface simulation-canvas"
          role="application"
          tabIndex="0"
          aria-label={`${selectedItem.name} (${mode}) — 按住或拖动捏捏`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
        />
      </section>

      <nav className="options-bar" aria-label="造型与材质选择">
        <div className="dock-nav-start">
          <a
            className="icon-button"
            href="https://vintlin.com/"
            aria-label="返回 vintlin.com"
            title="vintlin.com"
          >
            <Icon name="back" />
          </a>
          <span className="dock-divider" aria-hidden="true" />
        </div>

        <div className="shape-picker" role="group" aria-label="选择造型">
          {SQUISHY_CATALOG.map((item) => (
            <button
              className={`shape-option ${item.id === itemId ? "is-selected" : ""}`}
              type="button"
              key={item.id}
              onClick={() => setItemId(item.id)}
              title={item.note}
              aria-pressed={item.id === itemId}
            >
              <ShapeGlyph id={item.id} />
              <span className="shape-name">{item.name}</span>
            </button>
          ))}
        </div>

        <span className="dock-divider dock-divider-shapes" aria-hidden="true" />

        <div className="mode-pickers">
          <div className="finish-picker" role="group" aria-label="选择材质形态">
            {FINISH_MODES.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className={`finish-option ${mode === entry.id ? "is-selected" : ""}`}
                onClick={() => setMode(entry.id)}
                aria-pressed={mode === entry.id}
              >
                {entry.label}
              </button>
            ))}
          </div>

          <span className="dock-divider" aria-hidden="true" />

          <div className="finish-picker inclusion-picker" role="group" aria-label="选择内部夹心">
            {INCLUSION_MODES.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className={`finish-option ${inclusion === entry.id ? "is-selected" : ""}`}
                onClick={() => setInclusion(entry.id)}
                aria-pressed={inclusion === entry.id}
              >
                {entry.label}
              </button>
            ))}
          </div>
        </div>

        <span className="dock-divider dock-divider-modes" aria-hidden="true" />

        <div className="option-actions" role="group" aria-label="画布操作">
          <button className="icon-button" type="button" onClick={rotate} aria-label="旋转视角" title="旋转">
            <Icon name="rotate" />
          </button>
          <button
            className="icon-button"
            type="button"
            onClick={() => setSoundEnabled((value) => !value)}
            aria-label={soundEnabled ? "关闭音效" : "开启音效"}
            aria-pressed={soundEnabled}
            title={soundEnabled ? "静音" : "开启音效"}
          >
            <Icon name={soundEnabled ? "volume" : "mute"} />
          </button>
          <button className="icon-button" type="button" onClick={reset} aria-label="复原造型" title="复原">
            <Icon name="reset" />
          </button>
          <button
            className="icon-button"
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "退出全屏" : "全屏显示"}
            title={isFullscreen ? "退出全屏" : "全屏"}
          >
            <Icon name={isFullscreen ? "minimize" : "fullscreen"} />
          </button>
        </div>

        <div className="dock-nav-end">
          <span className="dock-divider" aria-hidden="true" />
          <a
            className="icon-button"
            href="https://github.com/VintLin/crispy-squishy"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="在 GitHub 查看 Crispy Squishy"
            title="GitHub"
          >
            <Icon name="github" />
          </a>
          <button
            className="icon-button"
            type="button"
            onClick={() => setIsDark((value) => !value)}
            aria-label={isDark ? "切换到浅色主题" : "切换到深色主题"}
            title={isDark ? "切换到浅色主题" : "切换到深色主题"}
          >
            <Icon name={isDark ? "sun" : "moon"} />
          </button>
        </div>
      </nav>
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
