import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./gpa.css";

const GRADES = [
  { label: "A+", points: 4.0 },
  { label: "A", points: 4.0 },
  { label: "A-", points: 3.7 },
  { label: "B+", points: 3.3 },
  { label: "B", points: 3.0 },
  { label: "B-", points: 2.7 },
  { label: "C+", points: 2.3 },
  { label: "C", points: 2.0 },
  { label: "C-", points: 1.7 },
  { label: "D+", points: 1.3 },
  { label: "D", points: 1.0 },
  { label: "F", points: 0.0 },
];

const pointsFor = (label) => GRADES.find((g) => g.label === label)?.points ?? 0;

export default function GpaCalculator() {
  useEffect(() => {
    document.title = "GPA Calculator | CodeBeats Tools";
  }, []);
  const nextId = useRef(4);
  const [courses, setCourses] = useState([
    { id: 1, name: "", credits: "", grade: "A" },
    { id: 2, name: "", credits: "", grade: "A" },
    { id: 3, name: "", credits: "", grade: "A" },
  ]);
  const [prevGpa, setPrevGpa] = useState("");
  const [prevCredits, setPrevCredits] = useState("");

  const update = (id, key, value) =>
    setCourses((list) => list.map((c) => (c.id === id ? { ...c, [key]: value } : c)));
  const add = () =>
    setCourses((list) => [...list, { id: nextId.current++, name: "", credits: "", grade: "A" }]);
  const remove = (id) => setCourses((list) => list.filter((c) => c.id !== id));
  const reset = () => {
    setCourses([{ id: nextId.current++, name: "", credits: "", grade: "A" }]);
    setPrevGpa("");
    setPrevCredits("");
  };

  const result = useMemo(() => {
    let credits = 0;
    let points = 0;
    courses.forEach((c) => {
      const cr = parseFloat(c.credits);
      if (!Number.isFinite(cr) || cr <= 0) return;
      credits += cr;
      points += cr * pointsFor(c.grade);
    });
    const semester = credits > 0 ? points / credits : null;

    const pg = parseFloat(prevGpa);
    const pc = parseFloat(prevCredits);
    const hasPrev = Number.isFinite(pg) && Number.isFinite(pc) && pc > 0 && pg >= 0 && pg <= 4;
    const totalCredits = credits + (hasPrev ? pc : 0);
    const totalPoints = points + (hasPrev ? pg * pc : 0);
    const cumulative = totalCredits > 0 ? totalPoints / totalCredits : null;

    return { semester, credits, cumulative, totalCredits, hasPrev };
  }, [courses, prevGpa, prevCredits]);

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
          <h1 className="gp-title gp-rise gp-d2">
            <em>GPA</em> Calculator
          </h1>
          <p className="gp-lead gp-rise gp-d3">
            Calculate semester and cumulative GPA quickly in your browser.
          </p>
        </header>

        <div className="gp-grid">
          <div>
            <section className="gp-panel gp-rise gp-d3" aria-labelledby="sem">
              <h2 className="gp-h3" id="sem">Semester courses</h2>
              <p className="gp-sub">Enter credits and grade for each course. Rows without credits are ignored.</p>

              <div className="gp-cols" aria-hidden="true">
                <span>#</span><span>Course</span><span>Credits</span><span>Grade</span><span />
              </div>

              {courses.map((c, i) => (
                <div className="gp-row" key={c.id}>
                  <span className="gp-n">{String(i + 1).padStart(2, "0")}</span>
                  <input
                    className="gp-input gp-name"
                    placeholder={`Course ${i + 1} (optional)`}
                    value={c.name}
                    onChange={(e) => update(c.id, "name", e.target.value)}
                    aria-label={`Course ${i + 1} name`}
                  />
                  <input
                    className="gp-input"
                    type="number" inputMode="decimal" min="0" step="0.5" placeholder="3"
                    value={c.credits}
                    onChange={(e) => update(c.id, "credits", e.target.value)}
                    aria-label={`Course ${i + 1} credits`}
                  />
                  <select
                    className="gp-select"
                    value={c.grade}
                    onChange={(e) => update(c.id, "grade", e.target.value)}
                    aria-label={`Course ${i + 1} grade`}
                  >
                    {GRADES.map((g) => (
                      <option key={g.label} value={g.label}>{g.label} ({g.points.toFixed(1)})</option>
                    ))}
                  </select>
                  <button
                    type="button" className="gp-icon" onClick={() => remove(c.id)}
                    disabled={courses.length === 1} aria-label={`Remove course ${i + 1}`}
                  >
                    ×
                  </button>
                </div>
              ))}

              <div className="gp-actions">
                <button type="button" className="gp-btn primary" onClick={add}>+ Add course</button>
                <button type="button" className="gp-btn ghost" onClick={reset}>Reset</button>
              </div>
            </section>

            <section className="gp-panel gp-rise gp-d3" aria-labelledby="cum">
              <h2 className="gp-h3" id="cum">Previous record (optional)</h2>
              <p className="gp-sub">Add your current GPA and completed credits to get a cumulative GPA.</p>
              <div className="gp-prev">
                <div>
                  <label className="gp-label" htmlFor="pg">Current GPA</label>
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

            <div className="gp-bar-track" role="progressbar" aria-valuemin={0} aria-valuemax={4} aria-valuenow={shown ?? 0}>
              <div className="gp-bar-fill" style={{ width: `${pct}%` }} />
            </div>
            <div className="gp-scale"><span>0.0</span><span>2.0</span><span>4.0</span></div>

            <div className="gp-stats">
              <div className="gp-stat hl">
                <span className="gp-label">Semester GPA</span>
                <b>{fmt(result.semester)}</b>
              </div>
              <div className="gp-stat">
                <span className="gp-label">Semester credits</span>
                <b>{result.credits || "—"}</b>
              </div>
              <div className="gp-stat">
                <span className="gp-label">Cumulative GPA</span>
                <b>{result.hasPrev ? fmt(result.cumulative) : "—"}</b>
              </div>
              <div className="gp-stat">
                <span className="gp-label">Total credits</span>
                <b>{result.hasPrev ? result.totalCredits : "—"}</b>
              </div>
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
