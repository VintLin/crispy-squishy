import { StrictMode, useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { FINISH_MODES, INCLUSION_MODES, SQUISHY_CATALOG } from "./catalog";
import { SoundEngine } from "./soundEngine";
import { SquishyStage } from "./squishyStage";
import "./styles.css";

function ShapeGlyph({ id }) {
  if (id === "sugar-cube") {
    return (
      <svg viewBox="0 0 64 44" aria-hidden="true" className="shape-thumbnail">
        <rect x="14" y="8" width="36" height="28" rx="9" fill="#5ccae2" />
        <rect x="19" y="12" width="16" height="7" rx="3.5" fill="#d8f7ff" opacity="0.72" />
        <path d="M36 16 L41 24 L34 31" fill="none" stroke="#eefcff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === "berry-drop") {
    return (
      <svg viewBox="0 0 64 44" aria-hidden="true" className="shape-thumbnail">
        <path d="M32 4 C24 14 16 21 16 29 C16 36.5 23 41 32 41 C41 41 48 36.5 48 29 C48 21 40 14 32 4 Z" fill="#f27a96" />
        <path d="M24 23 C22 28 24 33 28 34" fill="none" stroke="#ffe5ed" strokeWidth="3" strokeLinecap="round" />
        <circle cx="38" cy="24" r="2.2" fill="#fff4f8" />
      </svg>
    );
  }
  if (id === "cheese-wedge") {
    return (
      <svg viewBox="0 0 64 44" aria-hidden="true" className="shape-thumbnail">
        <path d="M10 34 L34 9 L54 22 L54 36 L10 36 Z" fill="#ef9e24" />
        <path d="M10 23 L34 9 L54 22 L32 27 Z" fill="#ffdf7d" />
        <circle cx="23" cy="30" r="3.4" fill="#c97b14" />
        <circle cx="42" cy="31" r="4" fill="#c97b14" />
      </svg>
    );
  }
  if (id === "caramel-pudding") {
    return (
      <svg viewBox="0 0 64 44" aria-hidden="true" className="shape-thumbnail">
        <path d="M13 36 L19 14 Q32 7 45 14 L51 36 Q32 42 13 36 Z" fill="#f5cc68" />
        <path d="M18 16 Q32 7 46 16 Q42 22 36 19 Q31 23 26 19 Q21 22 18 16 Z" fill="#c76c27" />
        <ellipse cx="29" cy="13" rx="6" ry="2.2" fill="#f9d89c" opacity="0.55" />
      </svg>
    );
  }
  if (id === "kitty-paw") {
    return (
      <svg viewBox="0 0 64 44" aria-hidden="true" className="shape-thumbnail">
        <ellipse cx="32" cy="29" rx="15" ry="11" fill="#f4b3c4" />
        <circle cx="17" cy="17" r="5.5" fill="#f4b3c4" />
        <circle cx="27" cy="11.5" r="5.5" fill="#f4b3c4" />
        <circle cx="37" cy="11.5" r="5.5" fill="#f4b3c4" />
        <circle cx="47" cy="17" r="5.5" fill="#f4b3c4" />
        <ellipse cx="32" cy="30" rx="8.5" ry="6" fill="#ff8fab" opacity="0.7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 44" aria-hidden="true" className="shape-thumbnail">
      <ellipse cx="32" cy="24" rx="22" ry="15" fill="#9c7ef0" />
      <ellipse cx="26" cy="17" rx="10" ry="4.5" fill="#ede4ff" opacity="0.55" />
      <circle cx="25" cy="24" r="2" fill="#2e233b" />
      <circle cx="39" cy="24" r="2" fill="#2e233b" />
      <path d="M29 27 Q32 30.5 35 27" fill="none" stroke="#2e233b" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function Icon({ name }) {
  const paths = {
    moon: "M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z",
    sun: "M12 3V1m0 22v-2M4.22 4.22 2.8 2.8m18.4 18.4-1.42-1.42M3 12H1m22 0h-2M4.22 19.78 2.8 21.2M21.2 2.8l-1.42 1.42M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z",
    volume: "M11 5 6 9H3v6h3l5 4V5Zm4.5 3.5a5 5 0 0 1 0 7M18 5a9 9 0 0 1 0 14",
    mute: "M11 5 6 9H3v6h3l5 4V5Zm5 6 5 5m0-5-5 5",
    fullscreen: "M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5",
    reset: "M4 10a8 8 0 1 1 2 7M4 4v6h6",
    rotate: "M19 9c-1-3-13-3-14 0s12 6 14 2M16 7l3 2-3 3M5 15v2c0 4 14 4 14 0v-2",
  };

  return (
    <svg aria-hidden="true" className="icon" viewBox="0 0 24 24" fill="none">
      <path d={paths[name]} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  );
}

function App() {
  const [itemId, setItemId] = useState(SQUISHY_CATALOG[0].id);
  const [mode, setMode] = useState("crispy");
  const [inclusion, setInclusion] = useState("beads");
  const [status, setStatus] = useState("idle");
  const [isDark, setIsDark] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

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
        simulationRef.current.onMergedChange = (ratio) => sound.setMergedRatio(ratio);
      }
    } else if (simulationRef.current && !simulationRef.current.soundFeedback) {
      simulationRef.current.soundFeedback = (pressure) => sound.update(pressure);
      simulationRef.current.onCrack = (count) => sound.triggerCrack(count);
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
  }, [isDark]);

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

        <div className="option-actions">
          <button className="icon-button" type="button" onClick={rotate} aria-label="旋转视角" title="旋转">
            <Icon name="rotate" />
          </button>
          <button
            className="icon-button"
            type="button"
            onClick={() => setIsDark((value) => !value)}
            aria-label="切换明暗主题"
            aria-pressed={isDark}
            title="主题"
          >
            <Icon name={isDark ? "sun" : "moon"} />
          </button>
          <button
            className="icon-button"
            type="button"
            onClick={() => setSoundEnabled((value) => !value)}
            aria-label="切换音效"
            aria-pressed={soundEnabled}
            title="音效"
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
            aria-label="全屏显示"
            title="全屏"
          >
            <Icon name="fullscreen" />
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
