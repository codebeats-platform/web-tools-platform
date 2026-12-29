
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const SITE = "https://www.codebeats.app";
const DIST = resolve("dist");

const pages = [
  {
    path: "/",
    title: "CodeBeats Tools | Free Browser Tools for Study, Work, and Life",
    description:
      "Fast browser tools for study, work, and daily life, including a GPA calculator.",
  },
  {
    path: "/gpacalculator",
    title: "GPA Calculator | CodeBeats Tools",
    description:
      "Free GPA calculator. Calculate semester and cumulative GPA from letter grades or percentages, right in your browser.",
  },
  {
    path: "/pomodorotimer",
    title: "Pomodoro Timer | CodeBeats Tools",
    description:
      "Free Pomodoro timer with focus sessions, short and long breaks, and custom durations. Runs in your browser.",
  },
];

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);

const template = await readFile(
  resolve(DIST, "index.html"),
  "utf8"
);

if (!template.includes("</head>") ||
    !/<title>.*?<\/title>/s.test(template)) {
  throw new Error("Invalid HTML build template");
}

for (const page of pages) {
  const canonical = SITE + page.path;

  const html = template
    .replace(
      /<title>.*?<\/title>/s,
      `<title>${escapeHtml(page.title)}</title>`
    )
    .replace(
      "</head>",
      `  <meta name="description" content="${escapeHtml(page.description)}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:url" content="${canonical}" />
  </head>`
    );

  const directory = resolve(
    DIST,
    page.path.slice(1)
  );

  await mkdir(directory, { recursive: true });

  await writeFile(
    resolve(directory, "index.html"),
    html,
    "utf8"
  );

  console.log(`STATIC PAGE GENERATED: ${page.path}`);
}

console.log("STATIC PAGE GENERATION: PASS");
