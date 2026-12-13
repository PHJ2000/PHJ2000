import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import {
  catalog,
  contributions,
  edition,
  dayKST,
  digest,
  picture,
  read,
  text,
  root,
} from "../gallery/catalog.mjs";
import {
  fileInstructions,
  searchIndex,
  matches,
  restore,
  fragment,
  toggleSelection,
  toMarkdown,
  htmlURL,
  repoURL,
} from "../gallery/engine.mjs";
import { escapeMD, profile } from "../gallery/profile.mjs";
import versions from "../gallery/editions.json" with { type: "json" };
import { projects } from "../gallery/projects.mjs";
const data = catalog(),
  history = contributions();
const rows = searchIndex(data.projects, data.areas, data.modes);
const ids = (items) => items.map((p) => p.repo);

test("every preview and public revision has a unique repository", () => {
  assert.equal(rows.length, 42);
  assert.equal(rows.filter((p) => p.html).length, 15);
  assert.equal(new Set(ids(rows)).size, rows.length);
  for (const p of rows) assert.equal(digest(picture(p)), p.preview.digest);
  assert.equal(
    rows.some((p) => p.repo.toLowerCase() === "phj2000"),
    false,
  );
});
test("unrecognized repositories, modes, ambiguous names and extra revisions fail the build", () => {
  const [p, ...rest] = projects;
  for (const bad of [
    { repo: "../../notes" },
    { repo: "toString" },
    { repo: "unknown" },
    { name: ["x"] },
    { mode: "web" },
    { intro: ["X\u202e", "Y"] },
    { tags: ["a", "a"] },
    { area: "constructor" },
  ])
    assert.throws(() => catalog([{ ...p, ...bad }, ...rest], versions));
  assert.throws(() => catalog([p, p, ...rest], versions));
  assert.throws(() => catalog(rest, versions));
  assert.throws(() => catalog(projects, { ...versions, new: {} }));
});
test("file names, sizes, commits and digests are checked before rendering", () => {
  const version = versions.learnGit1;
  const { html, preview } = version;
  for (const bad of [
    { revision: "main" },
    { revision: "0".repeat(40) + "?" },
    { preview: { ...preview, width: -2 } },
    { preview: { ...preview, digest: "abc" } },
  ])
    assert.throws(() => edition({ ...version, ...bad }));
  for (const bad of [
    { filename: "../a.html" },
    { filename: "two names.html" },
    { size: -1 },
    { size: 0x2000001 },
    { size: 1.1 },
    { digest: "" },
    { path: "http://example.com" },
    { path: "../secret.html" },
    { path: "/input.html" },
    { path: "a.html?redirect" },
  ])
    assert.throws(() => edition({ ...version, html: { ...html, ...bad } }));
});
test("all 299 merged links appear once and scope is split by repository", () => {
  assert.deepEqual(history.stats, { wigul: 110, beach: 79, external: 110 });
  assert.equal(history.entries.length, 299);
  assert.equal(history.repositories, 81);
  assert.equal(history.external, 79);
  const records = text("PULL_REQUESTS.md");
  for (const p of history.entries)
    assert.equal(records.split("(" + p.url + ")").length, 2);
  for (const en of [true, false]) {
    const md = profile(data, history, en);
    for (const [, url] of md.matchAll(
      /\]\((https:\/\/github\.com\/[^)]+\/pull\/\d+)\)/g,
    ))
      assert.ok(history.entries.some((e) => e.url === url));
  }
});
test("bad PR authorship scopes, timestamps, dates, numbers and duplicates cannot enter the index", () => {
  assert.equal(dayKST("2026-01-01T14:59:59Z"), "2026-01-01");
  assert.equal(dayKST("2026-01-01T15:00:00Z"), "2026-01-02");
  const p = history.entries[0];
  const build = (records) =>
    contributions({ records, through: history.through });
  for (const bad of [
    { repo: "PHJ2000/project" },
    { repo: "ApptiveDev/project" },
    { repo: "SaGongSa-404/other" },
    { repo: "../../repo" },
    { id: 0 },
    { id: 1.01 },
    { heading: "\u202eabc" },
    { merged: "2026-02-29T15:10:00Z" },
    { merged: "2026-12-12T15:00:00Z" },
  ])
    assert.throws(() => build([{ ...p, ...bad }]));
  assert.throws(() => build([p, p]));
  assert.throws(() => build([history.entries[1], p]));
});
test("Korean initials, English titles, Unicode, terms and exact tag filters", () => {
  assert.deepEqual(ids(matches(rows, { q: "ㅎㄱㄹ" })), ["Random-Receipy"]);
  assert.deepEqual(ids(matches(rows, { q: "Ｇａｌｐｉ" })), ["learnGit1"]);
  assert.deepEqual(ids(matches(rows, { q: "갈피".normalize("NFD") })), [
    "learnGit1",
  ]);
  assert.deepEqual(ids(matches(rows, { tag: "Git" })), [
    "learnGit1",
    "learnGit2",
  ]);
  assert.deepEqual(ids(matches(rows, { q: "자바가 아닌 단어" })), []);
  assert.deepEqual(ids(matches(rows, { q: "Ｃ＃", mode: "desktop" })), [
    "KakaoPrivacy",
  ]);
  assert.deepEqual(ids(matches(rows, { q: "  SoRiEuM   MIDI  " })), [
    "Ensemble_creation2",
  ]);
  assert.deepEqual(ids(matches(rows, { tag: "Git", area: "work" })), []);
  assert.deepEqual(ids(matches(rows, { q: "한칸" })), ["PCCP"]);
  assert.ok(
    matches(rows, { tag: "Java" }).every((p) => p.tags.includes("Java")),
  );
  assert.ok(
    matches(rows, { tag: "Java" }).every((p) => p.repo !== "learnGit2"),
  );
});
test("load, filter, sort and close keep the editorial order", () => {
  const base = ids(rows);
  for (const lang of ["ko", "en"])
    for (const area of Object.keys(data.areas)) {
      const actual = matches(rows, { lang, area, sort: "name" });
      assert.ok(actual.length > 0);
      assert.deepEqual(
        ids(actual).sort(),
        ids(rows.filter((p) => p.area === area)).sort(),
      );
    }
  assert.deepEqual(ids(rows), base);
});
test("picks are ordered, reversible and capped at three", () => {
  const chosen = ids(rows.slice(0, 3));
  assert.deepEqual(toggleSelection(chosen, "test"), chosen);
  assert.deepEqual(toggleSelection(chosen, chosen[0]), chosen.slice(1));
  assert.deepEqual(toggleSelection([], chosen[0]), [chosen[0]]);
  assert.equal(chosen.length, 3);
});
test("both languages can round trip URLs after combinations and reloads", () => {
  let runs = 0;
  for (const def of ["ko", "en"])
    for (const lang of ["ko", "en"])
      for (const area of ["", ...Object.keys(data.areas)])
        for (const mode of ["", ...Object.keys(data.modes)])
          for (const tag of ["", "C#", "Java"])
            for (const q of ["", "한글 # & = / 🐇 +"]) {
              const selected = ids(rows.slice(0, runs % 4));
              const item = runs % 3 === 0 ? "learnGit2" : "";
              const state = {
                lang,
                area,
                mode,
                tag,
                q,
                sort: "name",
                view: "list",
                selected,
                item,
                compare: !item && selected.length > 0,
              };
              assert.deepEqual(restore(fragment(state, def), data, def), state);
              runs++;
            }
  assert.equal(runs, 1152);
});
test("invalid filters, stale links and oversized queries recover without invalid DOM IDs", () => {
  const f = restore(
    "#lang=de&area=toString&mode=../&tag=abc&view=x&pick=test,test,NO,learnGit1,learnGit2,PCCP&project=../&q=" +
      "a".repeat(200),
    data,
  );
  assert.deepEqual(f.selected, ["test", "learnGit1", "learnGit2"]);
  assert.equal(f.q.length, 96);
  for (const k of ["mode", "area", "view", "tag", "item"])
    assert.equal(f[k], "");
  assert.equal(f.lang, "ko");
  assert.equal(restore("#compare=1&pick=no", data).compare, false);
  assert.equal(
    restore("#compare=1&pick=test&project=PCCP", data).compare,
    false,
  );
  assert.doesNotThrow(() => restore("#q=%zz%xx%00", data));
});
test("Markdown output contains only selected links and checksums", () => {
  const [p] = rows;
  const md = toMarkdown([p], "en", data.asOf);
  assert.ok(md.includes(fileInstructions(true)) && md.includes(p.html.digest));
  assert.ok(md.includes("1 project\n"));
  assert.ok(md.includes(htmlURL(p)) && md.includes(repoURL(p)));
  assert.ok(!md.includes("civic-atlas"));
  assert.equal(escapeMD("<x>|[click]"), "&lt;x&gt;\\|\\[click\\]");
});
test("directory, HTML file index and two profile languages have resolved local links", () => {
  for (const file of [
    "README.md",
    "PROFILE.en.md",
    "PROJECTS.md",
    "PROJECTS.en.md",
    "PULL_REQUESTS.md",
    "APPS.md",
    "GUIDE.md",
  ]) {
    const content = text(file);
    for (const [, href] of content.matchAll(/\]\(([^ )\n]+)\)/g)) {
      if (href.startsWith("https://")) {
        assert.ok(new URL(href).hostname);
        continue;
      }
      assert.ok(
        !href.startsWith("/") &&
          !href.includes("..") &&
          existsSync(resolve(root, href.split("#")[0])),
        href,
      );
    }
  }
  for (const p of rows) {
    for (const f of ["PROJECTS.md", "PROJECTS.en.md"])
      assert.ok(text(f).includes(repoURL(p)));
    if (p.html) assert.ok(text("APPS.md").includes(htmlURL(p)));
  }
});
test("portable page contains all images locally and a reproducible digest", () => {
  const html = text("Projects.html");
  assert.equal(html.match(/src="data:image\/png;base64,/g)?.length, 42);
  assert.doesNotMatch(
    html,
    /src="(?:https?:|file:|previews\/)|href="assets\//i,
  );
  assert.ok(html.includes("SIL OPEN FONT LICENSE"));
  assert.ok(
    text("SHA256SUMS.txt").includes(
      digest(read("Projects.html")) + "  Projects.html",
    ),
  );
});
function cli(...args) {
  return spawnSync(
    process.execPath,
    [resolve(root, "gallery/list.mjs"), ...args],
    { encoding: "utf8" },
  );
}
test("CLI filters by tag, language, PR and mode and rejects unsupported commands", () => {
  let out = cli("--tag", "git", "--json");
  assert.equal(out.status, 0);
  assert.deepEqual(ids(JSON.parse(out.stdout)), ["learnGit1", "learnGit2"]);
  out = cli("--prs", "JavaParser", "#5151", "--json");
  assert.equal(JSON.parse(out.stdout)[0].id, 5151);
  assert.match(cli("--md", "--en", "--mode", "file", "음표").stdout, /PHJ2000/);
  assert.equal(cli("--help").status, 0);
  for (const args of [
    ["--invalid"],
    ["--area", "bad"],
    ["--mode", "h"],
    ["--tag", "typo"],
    ["--json", "--md"],
    ["--prs", "--area", "learn"],
  ])
    assert.equal(cli(...args).status, 2);
});
