import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DOCS_DIR = path.join(ROOT, "docs");
const TEMPLATES_DIR = path.join(ROOT, "templates");
const SITE_DIR = path.join(ROOT, "site");

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function rewriteHref(href) {
  if (/^(https?:|mailto:|tel:|#|javascript:)/i.test(href)) return href;
  const hashIndex = href.indexOf("#");
  let target = hashIndex === -1 ? href : href.slice(0, hashIndex);
  const hash = hashIndex === -1 ? "" : href.slice(hashIndex);
  if (target.endsWith(".md")) target = `${target.slice(0, -3)}.html`;
  return `${target}${hash}`;
}

function inline(text, linkRewrite = true) {
  const codeSpans = [];
  let value = text.replace(/`([^`]+)`/g, (_, code) => {
    codeSpans.push(code);
    return `\u0000CODE${codeSpans.length - 1}\u0000`;
  });

  value = escapeHtml(value);
  value = value.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    const target = linkRewrite ? rewriteHref(href) : href;
    return `<a href="${target}">${label}</a>`;
  });
  value = value.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  value = value.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  value = value.replace(/\u0000CODE(\d+)\u0000/g, (_, index) => {
    return `<code>${escapeHtml(codeSpans[Number(index)])}</code>`;
  });
  return value;
}

function splitRow(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function markdownToHtml(markdown, linkRewrite = true) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const output = [];
  let paragraph = [];
  let list = null;
  let quote = [];
  let index = 0;

  const flushParagraph = () => {
    if (paragraph.length) {
      output.push(`<p>${inline(paragraph.join(" "), linkRewrite)}</p>`);
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list) {
      const tag = list.type === "ol" ? "ol" : "ul";
      const items = list.items
        .map((item) => `<li>${inline(item, linkRewrite)}</li>`)
        .join("\n");
      output.push(`<${tag}>\n${items}\n</${tag}>`);
      list = null;
    }
  };
  const flushQuote = () => {
    if (quote.length) {
      const body = quote
        .map((line) => `<p>${inline(line, linkRewrite)}</p>`)
        .join("\n");
      output.push(`<blockquote>\n${body}\n</blockquote>`);
      quote = [];
    }
  };
  const flushAll = () => {
    flushParagraph();
    flushList();
    flushQuote();
  };

  while (index < lines.length) {
    const line = lines[index];

    if (/^```/.test(line)) {
      flushAll();
      const language = line.slice(3).trim();
      index += 1;
      const code = [];
      while (index < lines.length && !/^```/.test(lines[index])) {
        code.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      const classAttr = language ? ` class="language-${escapeHtml(language)}"` : "";
      output.push(`<pre><code${classAttr}>${escapeHtml(code.join("\n"))}</code></pre>`);
      continue;
    }

    if (/^\s*$/.test(line)) {
      flushAll();
      index += 1;
      continue;
    }

    const nextLine = lines[index + 1] || "";
    if (
      line.includes("|") &&
      /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(nextLine)
    ) {
      flushAll();
      const header = splitRow(line);
      index += 2;
      const rows = [];
      while (
        index < lines.length &&
        lines[index].includes("|") &&
        !/^\s*$/.test(lines[index])
      ) {
        rows.push(splitRow(lines[index]));
        index += 1;
      }
      const headHtml = header
        .map((cell) => `<th>${inline(cell, linkRewrite)}</th>`)
        .join("");
      const bodyHtml = rows
        .map(
          (row) =>
            `<tr>${row
              .map((cell) => `<td>${inline(cell, linkRewrite)}</td>`)
              .join("")}</tr>`,
        )
        .join("\n");
      output.push(
        `<table>\n<thead>\n<tr>${headHtml}</tr>\n</thead>\n<tbody>\n${bodyHtml}\n</tbody>\n</table>`,
      );
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      flushAll();
      const level = heading[1].length;
      output.push(`<h${level}>${inline(heading[2].trim(), linkRewrite)}</h${level}>`);
      index += 1;
      continue;
    }

    if (/^\s*(---|\*\*\*+)\s*$/.test(line)) {
      flushAll();
      output.push("<hr>");
      index += 1;
      continue;
    }

    const quoted = line.match(/^>\s?(.*)$/);
    if (quoted) {
      flushParagraph();
      flushList();
      quote.push(quoted[1]);
      index += 1;
      continue;
    }

    const listItem = line.match(/^(\s*)([-*+]|\d+\.)\s+(.*)$/);
    if (listItem) {
      flushParagraph();
      flushQuote();
      const type = /\d+\./.test(listItem[2]) ? "ol" : "ul";
      if (!list || list.type !== type) {
        flushList();
        list = { type, items: [] };
      }
      list.items.push(listItem[3]);
      index += 1;
      continue;
    }

    flushList();
    flushQuote();
    paragraph.push(line.trim());
    index += 1;
  }

  flushAll();
  return output.join("\n");
}

function titleFor(markdown, fallback) {
  const heading = markdown.match(/^#\s+(.+)$/m);
  return heading ? heading[1].trim() : fallback;
}

function pageHtml({ title, content, base }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)} | AI for Youth-Sports Coaches</title>
<link rel="stylesheet" href="${base}style.css">
</head>
<body>
<header class="site-header no-print">
  <a class="brand" href="${base}index.html">AI for Youth-Sports Coaches</a>
  <nav aria-label="Main navigation">
    <a href="${base}index.html">Home</a>
    <a href="${base}docs/index.html">Start here</a>
    <a href="${base}docs/01-ai-drill-planning.html">Drill planning</a>
    <a href="${base}docs/02-parent-messages-and-roster.html">Parent messages</a>
    <a href="${base}docs/03-injury-aware-language.html">Injury language</a>
    <a href="${base}docs/04-verifying-league-rules.html">Rules</a>
    <a href="${base}templates/practice-cards.html">Practice cards</a>
    <a href="${base}templates/safety-checklist.html">Safety checklist</a>
  </nav>
</header>
<main>
${content}
<button class="print-btn no-print" type="button" onclick="window.print()">Print this page</button>
</main>
<footer class="no-print">
  <p>An educational manual by Asdale Dynamics, LLC. This is not medical advice. Always follow your league's handbook and emergency plan.</p>
  <p><a href="${base}LICENSE">MIT License</a> | Copyright (c) 2026 Asdale Dynamics, LLC</p>
</footer>
</body>
</html>
`;
}

function writePage(relativePath, markdown, base) {
  const target = path.join(SITE_DIR, relativePath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const title = titleFor(markdown, path.basename(relativePath, ".md"));
  const content = markdownToHtml(markdown, true);
  fs.writeFileSync(target, pageHtml({ title, content, base }), "utf8");
  return target;
}

function main() {
  fs.mkdirSync(SITE_DIR, { recursive: true });

  const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
  writePage("index.html", readme, "");

  for (const file of fs.readdirSync(DOCS_DIR).filter((name) => name.endsWith(".md")).sort()) {
    const markdown = fs.readFileSync(path.join(DOCS_DIR, file), "utf8");
    writePage(path.join("docs", file.replace(/\.md$/, ".html")), markdown, "../");
  }

  for (const file of fs
    .readdirSync(TEMPLATES_DIR)
    .filter((name) => name.endsWith(".md"))
    .sort()) {
    const markdown = fs.readFileSync(path.join(TEMPLATES_DIR, file), "utf8");
    writePage(path.join("templates", file.replace(/\.md$/, ".html")), markdown, "../");
  }

  fs.copyFileSync(path.join(ROOT, "LICENSE"), path.join(SITE_DIR, "LICENSE"));
  console.log("Built static site in site/");
  console.log("Open site/index.html or run: python3 -m http.server 8000 --directory site");
}

main();
