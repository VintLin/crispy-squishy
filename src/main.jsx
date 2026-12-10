import { StrictMode, useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { SQUISHY_COLLECTION, SURFACE_EFFECTS } from "./squishyCollection";
import { SquishySound } from "./squishySound";
import { CrispyThreeSimulation } from "./threeCrispySquishy";
import "./styles.css";

function ShapeThumbnail({ id }) {
  if (id === "jelly") {
    return (
      <svg viewBox="0 0 80 52" aria-hidden="true" className="shape-thumbnail">
        <path d="M10 18L25 9L69 13L69 36L53 45L10 40Z" fill="#96d5e4" />
        <path d="M10 18L25 9L69 13L53 23Z" fill="#c9eef3" />
        <path d="M53 23L69 13L69 36L53 45Z" fill="#ffffff" opacity="0.16" />
        <path d="M28 18L31 25L38 27L31 29L28 36L26 29L19 27L26 25Z" fill="#fff" />
        <circle cx="49" cy="17" r="2" fill="#fff" />
      </svg>
    );
  }
  if (id === "drop") {
    return (
      <svg viewBox="0 0 80 52" aria-hidden="true" className="shape-thumbnail">
        <path d="M40 4C36 14 17 25 18 35C19 53 61 53 62 35C63 25 44 14 40 4Z" fill="#92cde3" />
        <path d="M31 26Q23 34 29 40" fill="none" stroke="#e9fcff" strokeWidth="4" strokeLinecap="round" />
        <path d="M49 28L51 33L56 35L51 37L49 42L47 37L42 35L47 33Z" fill="#fff9ef" />
      </svg>
    );
  }
  if (id === "cheese") {
    return (
      <svg viewBox="0 0 80 52" aria-hidden="true" className="shape-thumbnail">
        <path d="M10 25L42 9L69 24V43L10 43Z" fill="#e2a83b" />
        <path d="M10 25L42 9L69 24Z" fill="#ffe087" />
        <circle cx="24" cy="33" r="5" fill="#b7802c" />
        <circle cx="51" cy="35" r="6" fill="#b7802c" />
        <ellipse cx="41" cy="21" rx="5" ry="2.7" fill="#d79730" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 52" aria-hidden="true" className="shape-thumbnail">
      <ellipse cx="40" cy="29" rx="28" ry="18" fill="#b8a5ef" />
      <ellipse cx="32" cy="21" rx="16" ry="7" fill="#d7c7ff" opacity="0.5" />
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
  const [itemId, setItemId] = useState(SQUISHY_COLLECTION[0].id);
  const [effect, setEffect] = useState("crispy");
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

  const selectedItem = SQUISHY_COLLECTION.find((item) => item.id === itemId) ?? SQUISHY_COLLECTION[0];

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
    if (!soundRef.current) return;
    if (!soundEnabled) {
      void soundRef.current.disable();
      if (simulationRef.current) simulationRef.current.soundFeedback = undefined;
    }
  }, [soundEnabled]);

  const ensureSound = useCallback(async () => {
    if (!soundEnabledRef.current) return;
    if (!soundRef.current) {
      soundRef.current = new SquishySound();
    }
    const sound = soundRef.current;
    sound.mode = effect === "crispy" ? "crunchy" : "gel";
    sound.resume();
    if (!sound.enabled) {
      const ready = await sound.enable();
      if (ready && simulationRef.current) {
        simulationRef.current.soundFeedback = (shape, pressure) => sound.update(shape, pressure);
        simulationRef.current.onCrack = (count) => sound.triggerCrack(count);
        simulationRef.current.onMergedChange = (ratio) => sound.setMergedRatio(ratio);
      }
    } else if (simulationRef.current && !simulationRef.current.soundFeedback) {
      simulationRef.current.soundFeedback = (shape, pressure) => sound.update(shape, pressure);
      simulationRef.current.onCrack = (count) => sound.triggerCrack(count);
      simulationRef.current.onMergedChange = (ratio) => sound.setMergedRatio(ratio);
    }
  }, [effect]);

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

    const simulation = new CrispyThreeSimulation(canvas, selectedItem, effect, setStatus);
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
    simulationRef.current?.setItemAndEffect(selectedItem, effect);
    void soundRef.current?.setMode(effect === "crispy" ? "crunchy" : "gel");
  }, [selectedItem, effect]);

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
          aria-label={`${selectedItem.name} (${effect}) — hold or drag to squish`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
        />
      </section>

      <nav className="options-bar" aria-label="Shapes and finishes">
        <div className="shape-picker" role="group" aria-label="Pick a shape">
          {SQUISHY_COLLECTION.map((item) => (
            <button
              className={`shape-option ${item.id === itemId ? "is-selected" : ""}`}
              type="button"
              key={item.id}
              onClick={() => setItemId(item.id)}
              title={item.note}
              aria-pressed={item.id === itemId}
            >
              <ShapeThumbnail id={item.id} />
              <span className="shape-name">{item.name}</span>
            </button>
          ))}
        </div>

        <div className="finish-picker" role="group" aria-label="Surface finish">
          {SURFACE_EFFECTS.map((mode) => (
            <button
              key={mode.id}
              type="button"
              className={`finish-option ${effect === mode.id ? "is-selected" : ""}`}
              onClick={() => setEffect(mode.id)}
              aria-pressed={effect === mode.id}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <div className="option-actions">
          <button className="icon-button" type="button" onClick={rotate} aria-label="Rotate view" title="Rotate">
            <Icon name="rotate" />
          </button>
          <button
            className="icon-button"
            type="button"
            onClick={() => setIsDark((value) => !value)}
            aria-label="Toggle theme"
            aria-pressed={isDark}
            title="Theme"
          >
            <Icon name={isDark ? "sun" : "moon"} />
          </button>
          <button
            className="icon-button"
            type="button"
            onClick={() => setSoundEnabled((value) => !value)}
            aria-label="Toggle sound"
            aria-pressed={soundEnabled}
            title="Sound"
          >
            <Icon name={soundEnabled ? "volume" : "mute"} />
          </button>
          <button className="icon-button" type="button" onClick={reset} aria-label="Reset shape" title="Reset">
            <Icon name="reset" />
          </button>
          <button
            className="icon-button"
            type="button"
            onClick={toggleFullscreen}
            aria-label="Fullscreen"
            title="Fullscreen"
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
