import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const studyTools = [
  {
    title: "GPA Calculator",
    description: "Calculate semester and cumulative GPA quickly in your browser.",
    to: "/gpa-calculator",
  },
  {
    title: "Pomodoro Timer",
    description: "Stay focused during study sessions with structured work and break intervals.",
    to: "/pomodoro-timer",
  },
  {
    title: "Citation Formatter",
    description: "Format references cleanly for assignments and academic notes.",
    to: "/citation-formatter",
  },
];

const workTools = [
  {
    title: "Meeting Notes Generator",
    description: "Organize action items, decisions, and summaries from raw notes.",
    to: "/meeting-notes",
  },
  {
    title: "Task Prioritizer",
    description: "Rank daily tasks by urgency and impact to plan your workday.",
    to: "/task-prioritizer",
  },
  {
    title: "JSON & Text Formatter",
    description: "Clean, format, and inspect text or structured data in seconds.",
    to: "/text-formatter",
  },
];

const lifeTools = [
  {
    title: "Daily Expense Tracker",
    description: "Track everyday spending and keep a simple personal budget.",
    to: "/expense-tracker",
  },
  {
    title: "Unit & Currency Converter",
    description: "Convert common measurements, time zones, and daily values fast.",
    to: "/unit-converter",
  },
  {
    title: "Decision Wheel",
    description: "Pick quickly between daily options when you cannot decide.",
    to: "/decision-wheel",
  },
];

function ToolSection({ id, label, title, description, tools }) {
  return (
    <section id={id} className="relative z-10 border-t border-gray-800/80 bg-gray-950/90 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl pb-12 text-center">
          <p className="pb-2 text-sm font-medium text-indigo-400">{label}</p>
          <h2 className="pb-4 text-3xl font-semibold text-white md:text-4xl">{title}</h2>
          <p className="text-lg text-indigo-200/70">{description}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <Link
              key={tool.to}
              to={tool.to}
              className="group rounded-2xl border border-gray-800 bg-gray-900/60 p-6 transition hover:border-indigo-500/50 hover:bg-gray-900"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-block rounded-full bg-gray-800 px-3 py-1 text-xs text-indigo-300">
                  {label}
                </span>
                <span className="text-sm text-indigo-400 transition group-hover:translate-x-1">
                  -&gt;
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">{tool.title}</h3>
              <p className="text-sm text-indigo-200/70">{tool.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Home() {
  const [coverOpacity, setCoverOpacity] = useState(1);

  useEffect(() => {
    const onScroll = () => {
      const nextOpacity = Math.max(0, 1 - window.scrollY / 420);
      setCoverOpacity(nextOpacity);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Fixed Cover Background */}
      <div
        style={{ opacity: coverOpacity }}
        className="pointer-events-none fixed inset-x-0 top-0 z-0 flex h-[540px] items-start justify-center overflow-hidden transition-opacity duration-100"
      >
        <img
          src="/images/logoCover.png"
          alt="Cover Logo"
          className="max-h-full w-full object-contain object-top"
        />
        <div className="absolute inset-0 bg-gray-950/35" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-gray-950 to-transparent" />
      </div>

      <main className="relative z-10 flex-1">
        {/* Hero */}
        <section className="pt-50 pb-20 md:pt-60 md:pb-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
            <h1 className="mx-auto max-w-4xl pb-5 text-4xl font-semibold text-white md:text-5xl">
              Fast browser tools for study, work, and daily life
            </h1>
            <p className="mx-auto mb-8 max-w-3xl text-lg text-indigo-100/85">
              A clean collection of practical online utilities built to save time every day without complicated setup.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#study"
                className="w-full rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 sm:w-auto"
              >
                Explore All Tools
              </a>
            </div>
          </div>
        </section>

        <ToolSection
          id="study"
          label="Study"
          title="Tools for Study"
          description="Practical utilities for students, focus sessions, grades, and coursework."
          tools={studyTools}
        />

        <ToolSection
          id="work"
          label="Work"
          title="Tools for Work"
          description="Fast helpers for daily tasks, notes, planning, and text or data formatting."
          tools={workTools}
        />

        <ToolSection
          id="life"
          label="Life"
          title="Tools for Life"
          description="Everyday calculators, converters, and quick helpers for personal routines."
          tools={lifeTools}
        />
      </main>


    </div>
  );
}

export default Home;