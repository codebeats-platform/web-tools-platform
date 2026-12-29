import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import usePageMeta from "../usePageMeta";
import "./pomodoro.css";

const DEFAULTS = { focus: 25, short: 5, long: 15, every: 4, auto: false, sound: true };
const LABELS = { focus: "Focus", short: "Short break", long: "Long break" };
const R = 120;
const C = 2 * Math.PI * R;

function loadSettings() {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem("pomodoro-settings") || "{}") };
  } catch {
    return DEFAULTS;
  }
}

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.25, 0.5].forEach((t) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.2);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + t);
      o.stop(ctx.currentTime + t + 0.22);
    });
    setTimeout(() => ctx.close(), 1200);
  } catch {
    /* audio unavailable */
  }
}

const fmtTime = (ms) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

export default function PomodoroTimer() {
  usePageMeta({
    title: "Pomodoro Timer | CodeBeats Tools",
    description:
      "Free Pomodoro timer with focus sessions, short and long breaks, and custom durations. Runs in your browser.",
    path: "/pomodorotimer",
  });

  const [settings, setSettings] = useState(loadSettings);
  const [mode, setMode] = useState("focus");
  const [remaining, setRemaining] = useState(() => loadSettings().focus * 60000);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const endRef = useRef(0);
  const finishRef = useRef(() => {});

  const duration = useCallback((m, s = settings) => s[m] * 60000, [settings]);

  useEffect(() => {
    localStorage.setItem("pomodoro-settings", JSON.stringify(settings));
  }, [settings]);

  const switchMode = (m, run = false) => {
    setMode(m);
    setRemaining(duration(m));
    setRunning(run);
  };

  finishRef.current = () => {
    if (settings.sound) beep();
    let next = "focus";
    if (mode === "focus") {
      const count = sessions + 1;
      setSessions(count);
      next = count % settings.every === 0 ? "long" : "short";
    }
    switchMode(next, settings.auto);
  };

  /* Timestamp-based countdown: stays accurate in background tabs. */
  useEffect(() => {
    if (!running) return;
    endRef.current = Date.now() + remaining;
    const id = setInterval(() => {
      const left = endRef.current - Date.now();
      if (left <= 0) {
        clearInterval(id);
        finishRef.current();
      } else {
        setRemaining(left);
      }
    }, 200);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, mode]);

  /* Tab title */
  useEffect(() => {
    const prev = document.title;
    if (running) document.title = `${fmtTime(remaining)} · ${LABELS[mode]}`;
    return () => { document.title = prev; };
  }, [remaining, running, mode]);

  const toggle = useCallback(() => setRunning((r) => !r), []);
  const reset = () => { setRunning(false); setRemaining(duration(mode)); };
  const skip = () => {
    setRunning(false);
    if (mode === "focus") {
      switchMode((sessions + 1) % settings.every === 0 ? "long" : "short");
    } else {
      switchMode("focus");
    }
  };
  const fullReset = () => { setSessions(0); switchMode("focus"); };

  /* Space = start/pause */
  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Space" && e.target === document.body) {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  const setNum = (key, min, max) => (e) => {
    const v = Math.min(max, Math.max(min, parseInt(e.target.value, 10) || min));
    const next = { ...settings, [key]: v };
    setSettings(next);
    if (!running && key === mode) setRemaining(v * 60000);
  };
  const setFlag = (key) => (e) => setSettings({ ...settings, [key]: e.target.checked });

  const total = duration(mode);
  const progress = 1 - remaining / total;
  const cycle = sessions % settings.every;
  const dots = Array.from({ length: settings.every }, (_, i) => i < cycle || (cycle === 0 && sessions > 0 && mode === "long" && running === false && i < settings.every && false));

  return (
    <div className="pm">
      <div className="pm-cover" aria-hidden="true">
        <img src="/images/logoCover.png" alt="" />
      </div>

      <nav className="pm-bar" aria-label="Primary">
        <Link to="/">← All tools</Link>
        <Link to="/pomodorotimer" className="on" aria-current="page">Pomodoro</Link>
      </nav>

      <div className="pm-wrap">
        <header className="pm-head">
          <p className="pm-kicker pm-rise pm-d1">Study · Pomodoro Timer</p>
          <h1 className="pm-title pm-rise pm-d2"><em>Pomodoro</em> Timer</h1>
          <p className="pm-lead pm-rise pm-d3">
            Stay focused during study sessions with structured work and break intervals.
          </p>
        </header>

        <div className="pm-grid">
          <section className="pm-panel pm-rise pm-d3" aria-label="Timer">
            <div className="pm-seg" role="radiogroup" aria-label="Session type">
              {Object.keys(LABELS).map((m) => (
                <button
                  key={m} type="button" role="radio" aria-checked={mode === m}
                  className={mode === m ? "active" : ""} onClick={() => switchMode(m)}
                >
                  {LABELS[m]}
                </button>
              ))}
            </div>

            <div className={`pm-ring ${running ? "running" : ""}`}>
              <svg viewBox="0 0 260 260" aria-hidden="true">
                <defs>
                  <linearGradient id="pm-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#5ee3f2" />
                    <stop offset="100%" stopColor="#1f72a6" />
                  </linearGradient>
                </defs>
                <circle className="track" cx="130" cy="130" r={R} />
                <circle
                  className="prog" cx="130" cy="130" r={R}
                  strokeDasharray={C} strokeDashoffset={C * (1 - progress)}
                />
              </svg>
              <div className="pm-time" role="timer" aria-live="off">
                <b>{fmtTime(remaining)}</b>
                <span>{LABELS[mode]}</span>
              </div>
            </div>

            <div className="pm-actions">
              <button type="button" className="pm-btn primary" onClick={toggle}>
                {running ? "Pause" : remaining < total ? "Resume" : "Start"}
              </button>
              <button type="button" className="pm-btn ghost" onClick={reset}>Reset</button>
              <button type="button" className="pm-btn ghost" onClick={skip}>Skip →</button>
            </div>
            <p className="pm-hintkeys">Press <kbd>Space</kbd> to start or pause.</p>
          </section>

          <div className="pm-side">
            <section className="pm-panel pm-rise pm-d3" aria-labelledby="prog">
              <h2 className="pm-h3" id="prog">Progress</h2>
              <p className="pm-sub">A long break comes after every {settings.every} focus sessions.</p>
              <div className="pm-dots" aria-hidden="true">
                {Array.from({ length: settings.every }, (_, i) => (
                  <span key={i} className={`pm-dot ${i < cycle ? "done" : ""}`} />
                ))}
              </div>
              <div className="pm-stats">
                <div className="pm-stat hl"><span className="pm-label">Sessions done</span><b>{sessions}</b></div>
                <div className="pm-stat"><span className="pm-label">Focus time</span><b>{sessions * settings.focus} min</b></div>
              </div>
              <div className="pm-actions" style={{ justifyContent: "flex-start", marginTop: 18 }}>
                <button type="button" className="pm-btn ghost" onClick={fullReset}>Reset progress</button>
              </div>
            </section>

            <section className="pm-panel pm-rise pm-d3" aria-labelledby="set">
              <h2 className="pm-h3" id="set">Settings</h2>
              <p className="pm-sub">Durations are in minutes and are saved in this browser.</p>
              <div className="pm-fields">
                <div>
                  <label className="pm-label" htmlFor="s-focus">Focus</label>
                  <input id="s-focus" className="pm-input" type="number" min="1" max="120" value={settings.focus} onChange={setNum("focus", 1, 120)} />
                </div>
                <div>
                  <label className="pm-label" htmlFor="s-short">Short break</label>
                  <input id="s-short" className="pm-input" type="number" min="1" max="60" value={settings.short} onChange={setNum("short", 1, 60)} />
                </div>
                <div>
                  <label className="pm-label" htmlFor="s-long">Long break</label>
                  <input id="s-long" className="pm-input" type="number" min="1" max="90" value={settings.long} onChange={setNum("long", 1, 90)} />
                </div>
                <div>
                  <label className="pm-label" htmlFor="s-every">Sessions per cycle</label>
                  <input id="s-every" className="pm-input" type="number" min="2" max="10" value={settings.every} onChange={setNum("every", 2, 10)} />
                </div>
              </div>
              <label className="pm-toggle">
                <span>Auto-start next session</span>
                <input type="checkbox" checked={settings.auto} onChange={setFlag("auto")} />
                <span className="pm-switch" />
              </label>
              <label className="pm-toggle">
                <span>Play sound when a session ends</span>
                <input type="checkbox" checked={settings.sound} onChange={setFlag("sound")} />
                <span className="pm-switch" />
              </label>
            </section>

            <section className="pm-panel pm-rise pm-d3" aria-labelledby="how">
              <h2 className="pm-h3" id="how">How to use</h2>
              <ol className="pm-steps">
                <li>Press <b>Start</b> and work on one task until the timer ends.</li>
                <li>Take the <b>short break</b> that follows.</li>
                <li>After each cycle of sessions, take a <b>long break</b>.</li>
                <li>Adjust durations in <b>Settings</b> to fit your routine.</li>
              </ol>
              <p className="pm-note">
                Defaults are 25 / 5 / 15 minutes. The timer uses the system clock, so it stays accurate if the tab is in the background.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
