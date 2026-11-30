// Rewrites the "Writing" section of each README from the blog feed.
// No dependencies: Node 20 has fetch built in.
//
//   node scripts/feed.mjs            # writes the files
//   node scripts/feed.mjs --dry-run  # prints what it would write

import { readFile, writeFile } from "node:fs/promises";

const MAX_ITEMS = 5;
const DRY = process.argv.includes("--dry-run");

const TARGETS = [
  { feed: "https://starsec.io/en/feed.xml", file: "README.md",    locale: "en-US", empty: "Nothing published yet." },
  { feed: "https://starsec.io/es/feed.xml", file: "README.es.md", locale: "es-CR", empty: "Todavia no hay nada publicado." },
];

const START = "<!-- feed:start -->";
const END = "<!-- feed:end -->";

function decode(s) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .trim();
}

function field(block, tag) {
  const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? decode(m[1]) : "";
}

// A title can carry a pipe, which would break out of the markdown table cell.
const cell = (s) => s.replace(/\|/g, "\\|");

function parse(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    .map((m) => ({
      title: field(m[1], "title"),
      link: field(m[1], "link"),
      date: field(m[1], "pubDate"),
    }))
    .filter((it) => it.title && it.link);
}

function render(items, locale, empty) {
  if (!items.length) return empty;
  return items.slice(0, MAX_ITEMS).map((it) => {
    const d = new Date(it.date);
    const when = Number.isNaN(d.getTime())
      ? ""
      : ` <sub>${d.toLocaleDateString(locale, { year: "numeric", month: "short", timeZone: "UTC" })}</sub>`;
    return `- [${cell(it.title)}](${it.link})${when}`;
  }).join("\n");
}

let failed = false;

for (const t of TARGETS) {
  try {
    const res = await fetch(t.feed, { headers: { accept: "application/rss+xml, application/xml" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const items = parse(await res.text());
    const body = `${START}\n\n${render(items, t.locale, t.empty)}\n\n${END}`;

    const current = await readFile(t.file, "utf8");
    if (!current.includes(START) || !current.includes(END)) {
      throw new Error(`markers missing in ${t.file}`);
    }
    const next = current.replace(
      new RegExp(`${START}[\\s\\S]*?${END}`),
      () => body,
    );

    if (DRY) {
      console.log(`--- ${t.file} (${items.length} items) ---\n${body}\n`);
    } else if (next !== current) {
      await writeFile(t.file, next);
      console.log(`updated ${t.file} (${items.length} items)`);
    } else {
      console.log(`${t.file} already current`);
    }
  } catch (err) {
    // A feed that is down must not rewrite the README with an empty list.
    console.error(`FAILED ${t.file}: ${err.message}`);
    failed = true;
  }
}

process.exit(failed ? 1 : 0);
