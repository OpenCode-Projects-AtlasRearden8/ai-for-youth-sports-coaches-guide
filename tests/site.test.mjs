import { test, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CORE_DOCS = [
  "docs/01-ai-drill-planning.md",
  "docs/02-parent-messages-and-roster.md",
  "docs/03-injury-aware-language.md",
  "docs/04-verifying-league-rules.md",
];

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), "utf8");
}

function walk(directory, extension) {
  const results = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(fullPath, extension));
    } else if (entry.name.endsWith(extension)) {
      results.push(fullPath);
    }
  }
  return results;
}

function wordCount(markdown) {
  const text = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_|~-]/g, " ");
  return (text.match(/[A-Za-z0-9']+/g) || []).length;
}

function checkMarkdownLinks(file) {
  const text = fs.readFileSync(file, "utf8");
  const linkPattern = /\[[^\]]+\]\(([^)]+)\)/g;
  let match;
  while ((match = linkPattern.exec(text)) !== null) {
    const href = match[1].trim();
    if (/^(https?:|mailto:|tel:|#|javascript:)/i.test(href)) continue;
    const targetPart = href.split("#")[0];
    if (!targetPart) continue;
    const target = path.resolve(path.dirname(file), decodeURIComponent(targetPart));
    assert.ok(
      fs.existsSync(target),
      `Broken local link in ${path.relative(ROOT, file)}: ${href}`,
    );
  }
}

function checkHtmlLinks(file) {
  const text = fs.readFileSync(file, "utf8");
  const linkPattern = /(?:href|src)="([^"]+)"/g;
  let match;
  while ((match = linkPattern.exec(text)) !== null) {
    const href = match[1].trim();
    if (/^(https?:|mailto:|tel:|#|javascript:)/i.test(href)) continue;
    const targetPart = href.split("#")[0];
    if (!targetPart) continue;
    const target = path.resolve(path.dirname(file), decodeURIComponent(targetPart));
    assert.ok(
      fs.existsSync(target),
      `Broken local link in ${path.relative(ROOT, file)}: ${href}`,
    );
  }
}

before(() => {
  execFileSync(process.execPath, [path.join(ROOT, "tools", "build-site.mjs")], {
    cwd: ROOT,
    stdio: "pipe",
  });
});

test("required files exist", () => {
  for (const file of [
    "README.md",
    "LICENSE",
    "idea.md",
    "package.json",
    "docs/index.md",
    "docs/05-safety-checklist.md",
    "docs/06-printable-practice-cards.md",
    "templates/parent-emails.md",
    "templates/practice-cards.md",
    "templates/safety-checklist.md",
    "tools/build-site.mjs",
    "site/style.css",
  ]) {
    assert.ok(fs.existsSync(path.join(ROOT, file)), `Missing required file: ${file}`);
  }
  assert.ok(
    !fs.existsSync(path.join(ROOT, ".github", "workflows")),
    "Do not add GitHub Actions workflow files",
  );
});

test("LICENSE has the exact required copyright line", () => {
  const license = read("LICENSE");
  assert.match(license, /^MIT License$/m);
  assert.ok(
    license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE must include the exact copyright line",
  );
  assert.match(license, /Permission is hereby granted, free of charge/);
});

test("README has Usage commands and credits Asdale Dynamics, LLC", () => {
  const readme = read("README.md");
  assert.match(readme, /^## Usage$/m);
  assert.ok(readme.includes("npm test"));
  assert.ok(readme.includes("npm run build"));
  assert.ok(readme.includes("python3 -m http.server 8000 --directory site"));
  assert.ok(readme.includes("Asdale Dynamics, LLC"));
});

test("all Markdown local links resolve", () => {
  for (const file of walk(ROOT, ".md")) {
    checkMarkdownLinks(file);
  }
});

test("all generated HTML local links resolve", () => {
  for (const file of walk(path.join(ROOT, "site"), ".html")) {
    checkHtmlLinks(file);
  }
});

test("four core guides are substantive", () => {
  for (const file of CORE_DOCS) {
    const count = wordCount(read(file));
    assert.ok(count >= 3000, `${file} has only ${count} words; expected at least 3000`);
  }
});

test("printable tools and templates are complete", () => {
  const emails = read("templates/parent-emails.md");
  assert.ok(
    (emails.match(/^## \d+\./gm) || []).length >= 10,
    "Expected at least 10 parent-email templates",
  );
  const cards = read("templates/practice-cards.md");
  assert.ok(
    (cards.match(/^## Card \d+:/gm) || []).length >= 4,
    "Expected at least 4 practice cards",
  );
  const checklist = read("templates/safety-checklist.md");
  for (const section of [
    "Before practice",
    "During practice",
    "After an incident",
    "Never say",
    "Say instead",
    "Never do",
  ]) {
    assert.ok(checklist.includes(section), `Safety checklist missing section: ${section}`);
  }
});

test("no unfinished markers remain", () => {
  for (const file of walk(ROOT, ".md")) {
    const text = fs.readFileSync(file, "utf8");
    assert.doesNotMatch(text, /\bTODO\b|\bTBD\b|lorem ipsum|coming soon/i, path.relative(ROOT, file));
  }
});

test("static site contains every guide and template page", () => {
  for (const file of [
    "index.html",
    "docs/index.html",
    "docs/01-ai-drill-planning.html",
    "docs/02-parent-messages-and-roster.html",
    "docs/03-injury-aware-language.html",
    "docs/04-verifying-league-rules.html",
    "docs/05-safety-checklist.html",
    "docs/06-printable-practice-cards.html",
    "templates/parent-emails.html",
    "templates/practice-cards.html",
    "templates/safety-checklist.html",
    "LICENSE",
    "style.css",
  ]) {
    assert.ok(fs.existsSync(path.join(ROOT, "site", file)), `Missing site file: ${file}`);
  }
});

test("generated pages contain rendered content, not raw Markdown", () => {
  const html = read("site/docs/01-ai-drill-planning.html");
  assert.ok(html.includes("<h1>AI-Assisted Drill Planning for Volunteer Coaches</h1>"));
  assert.ok(html.includes("<table>") || html.includes("<ul>"));
  assert.ok(!html.includes("## Worked example"), "Markdown heading leaked into HTML");
});
