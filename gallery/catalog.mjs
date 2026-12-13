import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { projects, areas, modes } from "./projects.mjs";
import versions from "./editions.json" with { type: "json" };
import history from "./merged.json" with { type: "json" };

export const root = fileURLToPath(new URL("../", import.meta.url));
export const asOf = "2026-12-13";
export const read = (file) => readFileSync(resolve(root, file));
export const text = (file) => read(file).toString("utf8");
export const digest = (buf) => createHash("sha256").update(buf).digest("hex");
export const slug = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,99}$/;
export const safeText = (value) =>
  typeof value === "string" &&
  value.trim() === value &&
  value.length > 0 &&
  value.length <= 512 &&
  !/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/u.test(value);
const validHash = (hash, n) =>
  typeof hash === "string" && hash.length === n && /^[a-f0-9]+$/.test(hash);
function check(condition, label) {
  if (!condition) throw Error("Invalid " + label);
}
function localized(pair, label) {
  check(
    Array.isArray(pair) && pair.length === 2 && pair.every(safeText),
    label,
  );
}
export function edition(item) {
  const { preview, revision, html } = item;
  check(validHash(revision, 40), "commit");
  check(
    preview &&
      validHash(preview.digest, 64) &&
      [preview.width, preview.height].every(
        (x) => Number.isSafeInteger(x) && x > 0 && x <= 8192,
      ),
    "preview",
  );
  if (html) {
    check(
      typeof html.path === "string" &&
        /^(?:portable\/)?[A-Za-z0-9_-]+\.html$/.test(html.path),
      "HTML path",
    );
    check(
      typeof html.filename === "string" &&
        /^[A-Za-z0-9_-]+\.html$/.test(html.filename),
      "file name",
    );
    check(
      validHash(html.digest, 64) &&
        Number.isSafeInteger(html.size) &&
        html.size >= 1 &&
        html.size <= 33554432,
      "HTML size or hash",
    );
  }
}
export function catalog(items = projects, revisions = versions) {
  for (const pair of [...Object.values(areas), ...Object.values(modes)])
    localized(pair, "label");
  const unique = new Set(),
    files = new Set();
  const entries = items.map((p) => {
    check(
      slug.test(p.repo) &&
        !unique.has(p.repo.toLowerCase()) &&
        Object.hasOwn(revisions, p.repo),
      "repository " + p.repo,
    );
    unique.add(p.repo.toLowerCase());
    const record = revisions[p.repo];
    edition(record);
    check(
      Object.hasOwn(areas, p.area) && Object.hasOwn(modes, p.mode),
      "filter",
    );
    check((p.mode === "file") === !!record.html, "launch mode");
    if (record.html) {
      const key = record.html.filename.toLowerCase();
      check(!files.has(key), "duplicate HTML file");
      files.add(key);
    }
    for (const key of ["name", "intro", "start", "limits"])
      localized(p[key], key);
    check(
      p.tags?.length > 0 &&
        p.tags.length <= 5 &&
        p.tags.every(safeText) &&
        new Set(p.tags).size === p.tags.length,
      "tags",
    );
    return { ...p, ...record };
  });
  check(unique.size === Object.keys(revisions).length, "unexpected edition");
  return { projects: entries, modes, areas, asOf };
}
export function picture(p) {
  const buf = read("previews/" + p.repo + ".png");
  const { width, height, digest: hash } = p.preview;
  check(
    digest(buf) === hash &&
      buf.subarray(0, 8).toString("hex") === "89504e470d0a1a0a" &&
      buf.readUInt32BE(16) === width &&
      buf.readUInt32BE(20) === height,
    "preview " + p.repo,
  );
  return buf;
}

const teams = {
  "sagongsa-404/404_be": "wigul",
  "beach-complex/beach_complex": "beach",
};
const omit = new Set([
  "phj2000",
  "apptivedev",
  "2025-pulse",
  "sagongsa-404",
  "beach-complex",
]);
export function dayKST(utc) {
  const date = new Date(utc);
  check(
    Number.isFinite(+date) && date.toISOString() === utc.replace(/Z$/, ".000Z"),
    "timestamp",
  );
  return new Date(+date + 9 * 3600000).toISOString().slice(0, 10);
}
export function contributions(snapshot = history) {
  const { through, records } = snapshot;
  check(
    dayKST(through + "T00:00:00Z") === through && through <= asOf,
    "cutoff date",
  );
  const seen = new Set(),
    repos = new Set(),
    external = new Set();
  const stats = { wigul: 0, beach: 0, external: 0 };
  let last;
  const entries = records.map((p) => {
    const parts = p.repo.split("/");
    check(
      parts.length === 2 &&
        parts.every((k) => slug.test(k)) &&
        Number.isSafeInteger(p.id) &&
        p.id > 0 &&
        typeof p.heading === "string" &&
        safeText(p.heading.replace(/^ +| +$/gu, "")),
      "pull request",
    );
    const key = p.repo.toLowerCase(),
      id = key + "#" + p.id;
    const group = Object.hasOwn(teams, key) ? teams[key] : "external";
    if (group === "external") {
      check(!omit.has(parts[0].toLowerCase()), "repository outside scope");
      external.add(key);
    }
    const day = dayKST(p.merged);
    check(
      day <= through && !seen.has(id) && (!last || p.merged <= last),
      "snapshot order, date or duplicate",
    );
    seen.add(id);
    repos.add(key);
    last = p.merged;
    stats[group]++;
    return {
      ...p,
      day,
      group,
      url: "https://github.com/" + p.repo + "/pull/" + p.id,
    };
  });
  return {
    through,
    entries,
    stats,
    external: external.size,
    repositories: repos.size,
  };
}
