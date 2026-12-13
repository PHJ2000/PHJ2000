import { parseArgs } from "node:util";
import { catalog, contributions } from "./catalog.mjs";
import { matches, searchIndex, repoURL, toMarkdown } from "./engine.mjs";

function main() {
  const { values, positionals } = parseArgs({
    options: {
      area: { type: "string" },
      mode: { type: "string" },
      tag: { type: "string" },
      en: { type: "boolean" },
      md: { type: "boolean" },
      json: { type: "boolean" },
      help: { type: "boolean" },
      prs: { type: "boolean" },
    },
    allowPositionals: true,
  });
  const data = catalog();
  const keys = Object.keys(data.areas),
    modes = Object.keys(data.modes);
  if (values.help) {
    console.log(
      "node gallery/list.mjs [--area " +
        keys.join("|") +
        "] [--mode " +
        modes.join("|") +
        "] [--tag Git] [--en] [--md | --json] [words ...]\nnode gallery/list.mjs --prs [--json] [words ...]",
    );
    return;
  }
  if (values.md && values.json) throw Error("Choose --md or --json");
  if (values.prs) {
    if (values.md || values.area || values.mode || values.tag || values.en)
      throw Error("PR search supports --json and search terms");
    const rows = contributions().entries.filter((p) =>
      positionals.every((term) =>
        [p.repo, "#" + p.id, p.heading, p.day]
          .join(" ")
          .toLowerCase()
          .includes(term.toLowerCase()),
      ),
    );
    console.log(
      values.json
        ? JSON.stringify(rows, null, 2)
        : rows
            .map((p) =>
              [p.day, p.repo + "#" + p.id, p.heading, p.url].join("\t"),
            )
            .join("\n"),
    );
    return;
  }
  if (values.area !== undefined && !keys.includes(values.area))
    throw Error("Unknown area");
  if (values.mode !== undefined && !modes.includes(values.mode))
    throw Error("Unknown launch mode");
  const tag =
    values.tag === undefined
      ? undefined
      : data.projects
          .flatMap((p) => p.tags)
          .find((t) => t.toLowerCase() === values.tag.toLowerCase());
  if (values.tag !== undefined && !tag) throw Error("Unknown tag");
  const entries = matches(searchIndex(data.projects, data.areas, data.modes), {
    ...values,
    tag,
    q: positionals.join(" "),
  }).map(({ lookup, ...p }) => p);
  if (values.json) console.log(JSON.stringify(entries, null, 2));
  else if (values.md)
    process.stdout.write(
      toMarkdown(entries, values.en ? "en" : "ko", data.asOf),
    );
  else
    console.log(
      entries
        .map((p) =>
          [
            p.name[Number(!!values.en)],
            p.mode,
            p.tags.join(", "),
            repoURL(p),
          ].join("\t"),
        )
        .join("\n"),
    );
}
try {
  main();
} catch (e) {
  console.error(e.message);
  process.exitCode = 2;
}
