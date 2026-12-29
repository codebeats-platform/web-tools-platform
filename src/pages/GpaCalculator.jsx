import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import usePageMeta from "../usePageMeta";
import "./gpa.css";

const GRADES = [
  { label: "A+", points: 4.0 }, { label: "A", points: 4.0 }, { label: "A-", points: 3.7 },
  { label: "B+", points: 3.3 }, { label: "B", points: 3.0 }, { label: "B-", points: 2.7 },
  { label: "C+", points: 2.3 }, { label: "C", points: 2.0 }, { label: "C-", points: 1.7 },
  { label: "D+", points: 1.3 }, { label: "D", points: 1.0 }, { label: "F", points: 0.0 },
];

/* Common percentage-to-4.0 conversion. Edit to match your institution. */
const PERCENT_SCALE = [
  { min: 93, points: 4.0, range: "93–100" },
  { min: 90, points: 3.7, range: "90–92" },
  { min: 87, points: 3.3, range: "87–89" },
  { min: 83, points: 3.0, range: "83–86" },
  { min: 80, points: 2.7, range: "80–82" },
  { min: 77, points: 2.3, range: "77–79" },
  { min: 73, points: 2.0, range: "73–76" },
  { min: 70, points: 1.7, range: "70–72" },
  { min: 67, points: 1.3, range: "67–69" },
  { min: 65, points: 1.0, range: "65–66" },
  { min: 0, points: 0.0, range: "Below 65" },
];

const pointsFor = (label) => GRADES.find((g) => g.label === label)?.points ?? 0;
const pointsFromPercent = (p) => PERCENT_SCALE.find((s) => p >= s.min).points;
const newCourse = (id) => ({ id, name: "", credits: "3", grade: "A", percent: "" });

export default function GpaCalculator() {
  usePageMeta({
    title: "GPA Calculator | CodeBeats Tools",
    description:
      "Free GPA calculator. Calculate semester and cumulative GPA from letter grades or percentages, right in your browser.",
    path: "/gpacalculator",
  });

  const nextId = useRef(4);
  const [mode, setMode] = useState("letter"); // "letter" | "percent"
  const [courses, setCourses] = useState([newCourse(1), newCourse(2), newCourse(3)]);
  const [prevGpa, setPrevGpa] = useState("");
  const [prevCredits, setPrevCredits] = useState("");

  const update = (id, key, value) =>
    setCourses((l) => l.map((c) => (c.id === id ? { ...c, [key]: value } : c)));
  const add = () => setCourses((l) => [...l, newCourse(nextId.current++)]);
  const remove = (id) => setCourses((l) => l.filter((c) => c.id !== id));
  const reset = () => {
    setCourses([newCourse(nextId.current++)]);
    setPrevGpa("");
    setPrevCredits("");
  };

  const result = useMemo(() => {
    let credits = 0, points = 0, pctSum = 0, counted = 0;

    courses.forEach((c) => {
      const cr = parseFloat(c.credits);
      if (!Number.isFinite(cr) || cr <= 0) return;

      let pts;
      if (mode === "letter") {
        pts = pointsFor(c.grade);
      } else {
        const pct = parseFloat(c.percent);
        if (!Number.isFinite(pct) || pct < 0 || pct > 100) return;
        pts = pointsFromPercent(pct);
        pctSum += cr * pct;
      }
      credits += cr;
      points += cr * pts;
      counted += 1;
    });

    const semester = credits > 0 ? points / credits : null;
    const avgPercent = mode === "percent" && credits > 0 ? pctSum / credits : null;

    const pg = parseFloat(prevGpa);
    const pc = parseFloat(prevCredits);
    const hasPrev = Number.isFinite(pg) && Number.isFinite(pc) && pc > 0 && pg >= 0 && pg <= 4;
    const totalCredits = credits + (hasPrev ? pc : 0);
    const totalPoints = points + (hasPrev ? pg * pc : 0);
    const cumulative = totalCredits > 0 ? totalPoints / totalCredits : null;

    return { semester, credits, cumulative, totalCredits, hasPrev, counted, avgPercent };
  }, [courses, mode, prevGpa, prevCredits]);

  const fmt = (n) => (n === null ? "—" : n.toFixed(2));
  const shown = result.hasPrev ? result.cumulative : result.semester;
  const pct = shown === null ? 0 : Math.min(100, (shown / 4) * 100);

  return (
    <div className="gp">
      <div className="gp-cover" aria-hidden="true">
        <img src="/images/logoCover.png" alt="" />
      </div>

      <nav className="gp-bar" aria-label="Primary">
        <Link to="/">← All tools</Link>
        <Link to="/gpacalculator" className="on" aria-current="page">GPA</Link>
      </nav>

      <div className="gp-wrap">
        <header className="gp-head">
          <p className="gp-kicker gp-rise gp-d1">Study · GPA Calculator</p>
          <h1 className="gp-title gp-rise gp-d2"><em>GPA</em> Calculator</h1>
          <p className="gp-lead gp-rise gp-d3">
            Calculate semester and cumulative GPA quickly in your browser.
          </p>
        </header>

        <div className="gp-grid">
          <div>
            <section className="gp-panel gp-rise gp-d3" aria-labelledby="how">
              <h2 className="gp-h3" id="how">How to use</h2>
              <ol className="gp-steps">
                <li>Choose your grade type: <b>Letter</b> or <b>Percentage</b>.</li>
                <li>For each course, enter the credits and the grade (or percentage).</li>
                <li>Optional: add your previous GPA and credits for a cumulative GPA.</li>
                <li>Your result updates automatically on the right.</li>
              </ol>
            </section>

            <section className="gp-panel gp-rise gp-d3" aria-labelledby="sem">
              <div className="gp-panel-top">
                <div>
                  <h2 className="gp-h3" id="sem">Semester courses</h2>
                  <p className="gp-sub">Rows with empty credits or an empty percentage are ignored.</p>
                </div>
                <div className="gp-seg" role="radiogroup" aria-label="Grade type">
                  {[["letter", "Letter"], ["percent", "Percentage"]].map(([val, text]) => (
                    <button
                      key={val} type="button" role="radio" aria-checked={mode === val}
                      className={mode === val ? "active" : ""} onClick={() => setMode(val)}
                    >
                      {text}
                    </button>
                  ))}
                </div>
              </div>

              <div className="gp-cols" aria-hidden="true">
                <span>#</span><span>Course</span><span>Credits</span>
                <span>{mode === "letter" ? "Grade" : "Percent"}</span><span />
              </div>

              {courses.map((c, i) => (
                <div className="gp-row" key={c.id}>
                  <span className="gp-n">{String(i + 1).padStart(2, "0")}</span>
                  <input
                    className="gp-input gp-name" placeholder={`Course ${i + 1} (optional)`}
                    value={c.name} onChange={(e) => update(c.id, "name", e.target.value)}
                    aria-label={`Course ${i + 1} name`}
                  />
                  <input
                    className="gp-input" type="number" inputMode="decimal" min="0" step="0.5" placeholder="3"
                    value={c.credits} onChange={(e) => update(c.id, "credits", e.target.value)}
                    aria-label={`Course ${i + 1} credits`}
                  />
                  {mode === "letter" ? (
                    <select
                      className="gp-select" value={c.grade}
                      onChange={(e) => update(c.id, "grade", e.target.value)}
                      aria-label={`Course ${i + 1} grade`}
                    >
                      {GRADES.map((g) => (
                        <option key={g.label} value={g.label}>{g.label} ({g.points.toFixed(1)})</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      className="gp-input" type="number" inputMode="decimal" min="0" max="100" step="0.1"
                      placeholder="85" value={c.percent}
                      onChange={(e) => update(c.id, "percent", e.target.value)}
                      aria-label={`Course ${i + 1} percentage`}
                    />
                  )}
                  <button
                    type="button" className="gp-icon" onClick={() => remove(c.id)}
                    disabled={courses.length === 1} aria-label={`Remove course ${i + 1}`}
                  >×</button>
                </div>
              ))}

              <div className="gp-actions">
                <button type="button" className="gp-btn primary" onClick={add}>+ Add course</button>
                <button type="button" className="gp-btn ghost" onClick={reset}>Reset</button>
              </div>

              {mode === "percent" && (
                <details className="gp-details">
                  <summary>Percentage conversion scale</summary>
                  <div className="gp-scale-table">
                    {PERCENT_SCALE.map((s) => (
                      <div key={s.range}><span>{s.range}%</span><b>{s.points.toFixed(1)}</b></div>
                    ))}
                  </div>
                  <p className="gp-note">
                    A common conversion. Your institution may use a different scale; adjust
                    <code> PERCENT_SCALE </code> in the code if needed.
                  </p>
                </details>
              )}
            </section>

            <section className="gp-panel gp-rise gp-d3" aria-labelledby="cum">
              <h2 className="gp-h3" id="cum">Previous record (optional)</h2>
              <p className="gp-sub">Add your current GPA and completed credits to get a cumulative GPA.</p>
              <div className="gp-prev">
                <div>
                  <label className="gp-label" htmlFor="pg">Current GPA (0–4)</label>
                  <input
                    id="pg" className="gp-input" type="number" inputMode="decimal" min="0" max="4" step="0.01"
                    placeholder="3.40" value={prevGpa} onChange={(e) => setPrevGpa(e.target.value)}
                  />
                </div>
                <div>
                  <label className="gp-label" htmlFor="pc">Completed credits</label>
                  <input
                    id="pc" className="gp-input" type="number" inputMode="decimal" min="0" step="0.5"
                    placeholder="60" value={prevCredits} onChange={(e) => setPrevCredits(e.target.value)}
                  />
                </div>
              </div>
            </section>
          </div>

          <aside className="gp-panel gp-result gp-rise gp-d3" aria-live="polite">
            <p className="gp-label">{result.hasPrev ? "Cumulative GPA" : "Semester GPA"}</p>
            <div className="gp-big">{fmt(shown)}</div>

            {shown === null && (
              <p className="gp-hint">
                {mode === "letter"
                  ? "Enter credits for at least one course to see your GPA."
                  : "Enter credits and a percentage for at least one course to see your GPA."}
              </p>
            )}

            <div className="gp-bar-track" role="progressbar" aria-valuemin={0} aria-valuemax={4} aria-valuenow={shown ?? 0}>
              <div className="gp-bar-fill" style={{ width: `${pct}%` }} />
            </div>
            <div className="gp-scale"><span>0.0</span><span>2.0</span><span>4.0</span></div>

            <div className="gp-stats">
              <div className="gp-stat hl"><span className="gp-label">Semester GPA</span><b>{fmt(result.semester)}</b></div>
              <div className="gp-stat"><span className="gp-label">Semester credits</span><b>{result.credits || "—"}</b></div>
              <div className="gp-stat"><span className="gp-label">Cumulative GPA</span><b>{result.hasPrev ? fmt(result.cumulative) : "—"}</b></div>
              <div className="gp-stat"><span className="gp-label">Total credits</span><b>{result.hasPrev ? result.totalCredits : "—"}</b></div>
              {mode === "percent" && (
                <div className="gp-stat wide">
                  <span className="gp-label">Weighted average percentage</span>
                  <b>{result.avgPercent === null ? "—" : `${result.avgPercent.toFixed(1)}%`}</b>
                </div>
              )}
            </div>

            <p className="gp-note">
              Uses a 4.0 scale (A+ and A = 4.0). Your institution's scale may differ.
              Calculations run locally in your browser; nothing is sent or stored.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
