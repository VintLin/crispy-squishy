import { StrictMode, useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft,
  Maximize2,
  Minimize2,
  Moon,
  RotateCcw,
  RotateCw,
  Sun,
  Volume2,
  VolumeX,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { FINISH_MODES, INCLUSION_MODES, SQUISHY_CATALOG } from "./catalog";
import { ShapeGlyph } from "./components/ShapeGlyph";
import { SoundEngine } from "./soundEngine";
import { SquishyStage } from "./squishyStage";
import "./styles.css";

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

const DOCK_ICONS = {
  back: ArrowLeft,
  rotate: RotateCw,
  volume: Volume2,
  mute: VolumeX,
  reset: RotateCcw,
  fullscreen: Maximize2,
  minimize: Minimize2,
  sun: Sun,
  moon: Moon,
  "chevron-down": ChevronDown,
  "chevron-up": ChevronUp,
};

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      className="icon"
      width={15}
      height={15}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function Icon({ name }) {
  if (name === "github") {
    return <GitHubIcon />;
  }
  const LucideIcon = DOCK_ICONS[name];
  if (!LucideIcon) return null;
  return (
    <LucideIcon
      aria-hidden="true"
      className="icon"
      size={15}
      strokeWidth={1.5}
      color="currentColor"
    />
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
  const [mobileControlsOpen, setMobileControlsOpen] = useState(false);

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
    const started = simulationRef.current?.pointerDown(event.clientX, event.clientY, event.pointerId);
    if (!started) return;
    activePointerIdRef.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    isInteractingRef.current = true;
  };

  const handlePointerMove = (event) => {
    if (!isInteractingRef.current) return;
    simulationRef.current?.pointerMove(event.clientX, event.clientY, event.pointerId);
  };

  const handlePointerUp = (event) => {
    simulationRef.current?.pointerUp(event.pointerId);
    if (activePointerIdRef.current === event.pointerId) activePointerIdRef.current = null;
    isInteractingRef.current = Boolean(simulationRef.current?.held);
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

      <nav className={`options-bar ${mobileControlsOpen ? "is-open" : "is-collapsed"}`} aria-label="造型与材质选择">
        <button
          className="mobile-drawer-toggle"
          type="button"
          onClick={() => setMobileControlsOpen((value) => !value)}
          aria-expanded={mobileControlsOpen}
          aria-label={mobileControlsOpen ? "收起工具面板" : "展开工具面板"}
        >
          <span>{mobileControlsOpen ? "收起工具" : "工具"}</span>
          <Icon name={mobileControlsOpen ? "chevron-up" : "chevron-down"} />
        </button>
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
