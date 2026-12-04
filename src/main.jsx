import { StrictMode, useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { CrispyThreeSimulation } from "./threeCrispySquishy";
import "./styles.css";

const shapes = [
  {
    id: "rice-cake",
    emoji: "🍘",
    name: { zh: "脆米团", en: "Rice puff" },
    note: { zh: "轻轻一捏，先脆后软。", en: "Crisp first, soft after." },
    color: "#f3ba65",
    colorDark: "#b7683c",
    highlight: "#fff1c9",
    face: "·ᴗ·"
  },
  {
    id: "strawberry",
    emoji: "🍓",
    name: { zh: "草莓软糖", en: "Berry gummy" },
    note: { zh: "圆滚滚的果香外壳。", en: "A round berry shell." },
    color: "#f7837c",
    colorDark: "#9d3f56",
    highlight: "#ffd6b7",
    face: "˶ᵔ ᵕ ᵔ˶"
  },
  {
    id: "bear",
    emoji: "🐻",
    name: { zh: "焦糖小熊", en: "Caramel bear" },
    note: { zh: "耳朵会随着压力摇晃。", en: "Its ears wobble with pressure." },
    color: "#c98158",
    colorDark: "#704239",
    highlight: "#f7d59f",
    face: "ᵔᴥᵔ"
  },
  {
    id: "cream-bun",
    emoji: "🥯",
    name: { zh: "奶油圈圈", en: "Cream ring" },
    note: { zh: "软软的中心正在回弹。", en: "The soft center bounces back." },
    color: "#d9a77b",
    colorDark: "#765047",
    highlight: "#fff0c9",
    face: "◡̈"
  }
];

const messages = {
  zh: {
    language: "中文",
    languageAction: "切换到英文",
    eyebrow: "一个小小的触感实验",
    title: "脆皮捏捏",
    subtitle: "长按，让面团在指尖下慢慢下陷。",
    stageLabel: "脆皮捏捏互动区",
    stageHint: "长按并拖动，放开后保留部分形变",
    reset: "复原",
    theme: "夜间模式",
    sound: "声音",
    fullscreen: "全屏",
    collection: "选择一个捏捏",
    collectionNote: "每一种都有自己的脆响和回弹手感。",
    status: {
      idle: "等你来捏",
      pressing: "正在下陷",
      cracked: "正在下陷",
      released: "形变保留"
    },
    pressure: "压力",
    count: "捏捏次数",
    instruction: "按住主体，面团会随着时间逐渐下陷。",
    made: "一款本地运行的小实验",
    footer: "Crispy Squishy / 2026"
  },
  en: {
    language: "EN",
    languageAction: "Switch to Chinese",
    eyebrow: "A tiny tactile experiment",
    title: "Crispy Squishy",
    subtitle: "Hold it down and let the dough slowly sink under your finger.",
    stageLabel: "Crispy squishy play area",
    stageHint: "Press and drag. Part of the shape stays deformed.",
    reset: "Reset",
    theme: "Night mode",
    sound: "Sound",
    fullscreen: "Fullscreen",
    collection: "Choose a squishy",
    collectionNote: "Each one has its own crunch and bounce.",
    status: {
      idle: "Ready to squish",
      pressing: "Sinking under pressure",
      cracked: "Sinking under pressure",
      released: "The shape stays"
    },
    pressure: "Pressure",
    count: "Squeezes",
    instruction: "Hold the body and let the dough slowly deform.",
    made: "A small local experiment",
    footer: "Crispy Squishy / 2026"
  }
};

function getInitialLanguage() {
  const lang = new URLSearchParams(window.location.search).get("lang");
  return lang === "en" ? "en" : "zh";
}

function Icon({ name }) {
  const paths = {
    moon: "M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z",
    sun: "M12 3V1m0 22v-2M4.22 4.22 2.8 2.8m18.4 18.4-1.42-1.42M3 12H1m22 0h-2M4.22 19.78 2.8 21.2M21.2 2.8l-1.42 1.42M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z",
    volume: "M11 5 6 9H3v6h3l5 4V5Zm4.5 3.5a5 5 0 0 1 0 7M18 5a9 9 0 0 1 0 14",
    mute: "M11 5 6 9H3v6h3l5 4V5Zm5 6 5 5m0-5-5 5",
    fullscreen: "M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5",
    arrow: "M5 12h14m-6-6 6 6-6 6",
    rotate: "M20 11a8 8 0 1 0 1 4m-1-10v6h-6",
    soundWave: "M4 10v4m4-7v10m4-13v16m4-13v10m4-7v4"
  };

  return (
    <svg aria-hidden="true" className="icon" viewBox="0 0 24 24" fill="none">
      <path d={paths[name]} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  );
}

function App() {
  const [language, setLanguage] = useState(getInitialLanguage);
  const [shapeId, setShapeId] = useState(shapes[0].id);
  const [status, setStatus] = useState("idle");
  const [pressure, setPressure] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isInteracting, setIsInteracting] = useState(false);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const simulationRef = useRef(null);
  const releaseTimerRef = useRef(null);
  const audioContextRef = useRef(null);
  const soundEnabledRef = useRef(soundEnabled);
  const isInteractingRef = useRef(false);
  const activePointerIdRef = useRef(null);

  const text = messages[language];
  const selectedShape = shapes.find((shape) => shape.id === shapeId) ?? shapes[0];

  const playSound = useCallback((kind) => {
    if (!soundEnabledRef.current) {
      return;
    }

    const AudioContext = window.AudioContext || window.webkitAudioContext;

    if (!AudioContext) {
      return;
    }

    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext();
    }

    const context = audioContextRef.current;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime;

    oscillator.type = kind === "crack" ? "square" : "sine";
    oscillator.frequency.setValueAtTime(kind === "crack" ? 120 : 210, now);
    oscillator.frequency.exponentialRampToValueAtTime(kind === "crack" ? 52 : 150, now + 0.12);
    gain.gain.setValueAtTime(kind === "crack" ? 0.045 : 0.018, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.16);
  }, []);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const getRelativePoint = useCallback((clientX, clientY) => {
    return { x: clientX, y: clientY };
  }, []);

  const startPress = useCallback((clientX, clientY) => {
    window.clearTimeout(releaseTimerRef.current);
    const point = getRelativePoint(clientX, clientY);
    const started = simulationRef.current?.pointerDown(point.x, point.y);

    if (!started) {
      return false;
    }

    isInteractingRef.current = true;
    setIsInteracting(true);
    setStatus("pressing");
    setPressure(0);
    playSound("press");
    return true;
  }, [getRelativePoint, playSound]);

  const movePress = useCallback((clientX, clientY) => {
    const point = getRelativePoint(clientX, clientY);
    simulationRef.current?.pointerMove(point.x, point.y);
    setPressure(Math.round((simulationRef.current?.pointer.pressure ?? 0) * 100));
  }, [getRelativePoint]);

  const releasePress = useCallback(() => {
    if (!isInteractingRef.current) {
      return;
    }

    simulationRef.current?.pointerUp();
    isInteractingRef.current = false;
    setIsInteracting(false);
    setStatus("released");
    releaseTimerRef.current = window.setTimeout(() => {
      setStatus("idle");
      setPressure(0);
    }, 760);
  }, [isInteracting]);

  const reset = useCallback(() => {
    window.clearTimeout(releaseTimerRef.current);
    simulationRef.current?.reset();
    isInteractingRef.current = false;
    setStatus("idle");
    setPressure(0);
  }, []);

  const handlePointerDown = (event) => {
    activePointerIdRef.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    startPress(event.clientX, event.clientY);
  };

  const handlePointerMove = (event) => {
    if (!isInteractingRef.current || activePointerIdRef.current !== event.pointerId) {
      return;
    }

    movePress(event.clientX, event.clientY);
  };

  const handlePointerUp = (event) => {
    if (activePointerIdRef.current !== event.pointerId) {
      return;
    }

    activePointerIdRef.current = null;
    releasePress();
  };

  const handleKeyDown = (event) => {
    if ((event.key === " " || event.key === "Enter") && !isInteracting) {
      event.preventDefault();
      startPress(window.innerWidth / 2, window.innerHeight / 2);
    }
  };

  const handleKeyUp = (event) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      releasePress();
    }
  };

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

    if (!canvas || !stage) {
      return undefined;
    }

    const simulation = new CrispyThreeSimulation(canvas, selectedShape);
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
      const delta = Math.min(0.032, (time - previousTime) / 1000);
      previousTime = time;
      simulation.update(delta);
      animationFrame = requestAnimationFrame(render);
    };

    animationFrame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      simulation.dispose();
      if (simulationRef.current === simulation) {
        simulationRef.current = null;
      }
    };
  }, [selectedShape]);

  useEffect(() => {
    simulationRef.current?.setTheme(isDark);
  }, [isDark]);

  useEffect(() => () => window.clearTimeout(releaseTimerRef.current), []);

  return (
    <main className={`app-shell ${isDark ? "is-dark" : ""}`}>
      <section
        ref={stageRef}
        className={`stage-shell status-${status}`}
      >
        <canvas
          ref={canvasRef}
          className="stage-surface simulation-canvas"
          role="button"
          tabIndex="0"
          aria-label={`${text.stageLabel} · ${text.stageHint}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
        />
      </section>

      <nav className="options-bar" aria-label={text.collection}>
        <div className="shape-picker" role="list">
          {shapes.map((shape) => (
            <button
              className={`shape-option ${shape.id === shapeId ? "is-selected" : ""}`}
              type="button"
              key={shape.id}
              onClick={() => {
                setShapeId(shape.id);
                reset();
              }}
              aria-label={shape.name[language]}
              aria-pressed={shape.id === shapeId}
            >
              <span className={`mini-squishy mini-${shape.id}`} style={{ "--shape-color": shape.color, "--shape-dark": shape.colorDark }}>
                <i>{shape.emoji}</i>
              </span>
            </button>
          ))}
        </div>
        <div className="option-actions">
          <button className="icon-button" type="button" onClick={() => setIsDark((value) => !value)} aria-label={text.theme} aria-pressed={isDark}>
            <Icon name={isDark ? "sun" : "moon"} />
          </button>
          <button className="icon-button" type="button" onClick={() => setSoundEnabled((value) => !value)} aria-label={text.sound} aria-pressed={soundEnabled}>
            <Icon name={soundEnabled ? "volume" : "mute"} />
          </button>
          <button className="icon-button" type="button" onClick={reset} aria-label={text.reset}>
            <Icon name="rotate" />
          </button>
          <button className="icon-button" type="button" onClick={toggleFullscreen} aria-label={text.fullscreen}>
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
