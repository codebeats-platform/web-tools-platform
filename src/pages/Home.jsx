import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import usePageMeta from "../usePageMeta";
import "./home.css";

const studyTools = [
  { title: "GPA Calculator", description: "Calculate semester and cumulative GPA quickly in your browser.", to: "/gpacalculator" },
  { title: "Pomodoro Timer", description: "Stay focused during study sessions with structured work and break intervals.", to: "/pomodoro-timer" },
  { title: "Citation Formatter", description: "Format references cleanly for assignments and academic notes.", to: "/citation-formatter" },
];

const workTools = [
  { title: "Meeting Notes Generator", description: "Organize action items, decisions, and summaries from raw notes.", to: "/meeting-notes" },
  { title: "Task Prioritizer", description: "Rank daily tasks by urgency and impact to plan your workday.", to: "/task-prioritizer" },
  { title: "JSON & Text Formatter", description: "Clean, format, and inspect text or structured data in seconds.", to: "/text-formatter" },
];

const lifeTools = [
  { title: "Daily Expense Tracker", description: "Track everyday spending and keep a simple personal budget.", to: "/expense-tracker" },
  { title: "Unit & Currency Converter", description: "Convert common measurements, time zones, and daily values fast.", to: "/unit-converter" },
  { title: "Decision Wheel", description: "Pick quickly between daily options when you cannot decide.", to: "/decision-wheel" },
];

const sections = [
  { id: "study", num: "01", label: "Study", title: "Tools for Study", description: "Practical utilities for students, focus sessions, grades, and coursework.", tools: studyTools },
  { id: "work", num: "02", label: "Work", title: "Tools for Work", description: "Fast helpers for daily tasks, notes, planning, and text or data formatting.", tools: workTools },
  { id: "life", num: "03", label: "Life", title: "Tools for Life", description: "Everyday calculators, converters, and quick helpers for personal routines.", tools: lifeTools },
];

/* Adds `.in` when element enters the viewport (once). */
function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

function ToolCard({ tool, index, delay }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Reveal delay={delay}>
      <Link to={tool.to} className="hm-card" onPointerMove={onMove}>
        <span className="hm-idx">{String(index + 1).padStart(2, "0")}</span>
        <div>
          <h3>{tool.title}</h3>
          <p>{tool.description}</p>
        </div>
        <span className="hm-arrow" aria-hidden="true">→</span>
      </Link>
    </Reveal>
  );
}

function ToolSection({ id, num, label, title, description, tools }) {
  return (
    <section id={id} className="hm-section" data-section>
      <Reveal className="hm-side" as="div">
        <span className="hm-num" aria-hidden="true">{num}</span>
        <p className="hm-kicker">{label}</p>
        <h2 className="hm-h2">{title}</h2>
        <p className="hm-desc">{description}</p>
      </Reveal>
      <div className="hm-list">
        {tools.map((t, i) => (
          <ToolCard key={t.to} tool={t} index={i} delay={i * 90} />
        ))}
      </div>
    </section>
  );
}

function Home() {
    usePageMeta({
    title: "CodeBeats Tools | Free Browser Tools for Study, Work, and Life",
    description:
      "Fast browser tools for study, work, and daily life, including a GPA calculator.",
    path: "/",
  });
  const coverRef = useRef(null);
  const [active, setActive] = useState("");
  
  /* Scroll-linked cover fade: writes CSS variables directly (no React re-render). */
  useEffect(() => {
    const el = coverRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const p = Math.min(1, window.scrollY / (window.innerHeight * 0.85));
      const eased = p * p * (3 - 2 * p); // smoothstep
      el.style.setProperty("--c-o", String(1 - eased));
      if (!reduce) {
        el.style.setProperty("--c-s", String(1 + eased * 0.08));
        el.style.setProperty("--c-b", `${(eased * 10).toFixed(2)}px`);
      }
      el.style.visibility = eased >= 1 ? "hidden" : "visible";
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* Active nav state */
  useEffect(() => {
    const els = document.querySelectorAll("[data-section]");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    
    <div className="hm">
      {/* Gradually fading logoCover backdrop (non-blocking) */}
      <div ref={coverRef} className="hm-cover" aria-hidden="true">
        <img src="/images/logoCover.png" alt="" />
      </div>

      <nav className="hm-nav" aria-label="Tool categories">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} aria-current={active === s.id}>
            {s.label}
          </a>
        ))}
      </nav>

      <header className="hm-hero">
        <div className="hm-hero-inner">
          <h1 className="hm-title rise d2">
            Fast browser tools for <em>study, work,</em> and daily life
          </h1>
          <p className="hm-lead rise d3">
            A clean collection of practical online utilities built to save time every day without complicated setup.
          </p>
          <a href="#study" className="hm-cta rise d4">
            Explore All Tools <span aria-hidden="true">↓</span>
          </a>
        </div>
        <span className="hm-scroll" aria-hidden="true">SCROLL</span>
      </header>

      <main className="hm-main">
        {sections.map((s) => (
          <ToolSection key={s.id} {...s} />
        ))}
        {/* Footer */}
        <footer className="relative z-10 border-t border-gray-800/80 bg-gray-950 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 text-sm text-indigo-200/65">
          <div className="flex items-center gap-2">
            <img src="/images/logo.png" alt="Logo" width="24" height="24" />
            <span>CodeBeats &#169;</span>
          </div>
          <div className="flex gap-6">
            <a href="#study" className="hover:text-indigo-400">Study</a>
            <a href="#work" className="hover:text-indigo-400">Work</a>
            <a href="#life" className="hover:text-indigo-400">Life</a>
          </div>
        </div>
      </footer>
      </main>
    </div>
  );
}


export default Home;
